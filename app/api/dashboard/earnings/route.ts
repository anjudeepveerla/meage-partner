import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get daily earnings for the last 7 days
    const [dailyEarnings] = await pool.execute<RowDataPacket[]>(
      `SELECT
        DATE_FORMAT(completed_at, '%a') as day,
        DATE(completed_at) as date,
        SUM(final_cost) as earnings
      FROM service_bookings
      WHERE assigned_worker_id = ?
        AND status = 'Completed'
        AND completed_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY DATE(completed_at)
      ORDER BY date ASC`,
      [workerId]
    );

    // Get service breakdown
    const [serviceBreakdown] = await pool.execute<RowDataPacket[]>(
      `SELECT
        s.name,
        COUNT(*) as count,
        SUM(sb.final_cost) as total
      FROM service_bookings sb
      JOIN services s ON sb.service_id = s.id
      WHERE sb.assigned_worker_id = ? AND sb.status = 'Completed'
      GROUP BY s.id, s.name
      ORDER BY total DESC`,
      [workerId]
    );

    // Get recent transactions
    const [transactions] = await pool.execute<RowDataPacket[]>(
      `SELECT
        sb.id,
        sb.booking_code,
        sb.completed_at as date,
        s.name as service,
        sb.final_cost as amount,
        sb.payment_status,
        sb.payment_method
      FROM service_bookings sb
      JOIN services s ON sb.service_id = s.id
      WHERE sb.assigned_worker_id = ? AND sb.status = 'Completed'
      ORDER BY sb.completed_at DESC
      LIMIT 10`,
      [workerId]
    );

    // Get total earnings
    const [totalEarnings] = await pool.execute<RowDataPacket[]>(
      `SELECT
        COALESCE(SUM(final_cost), 0) as total,
        COALESCE(SUM(CASE WHEN MONTH(completed_at) = MONTH(CURDATE()) THEN final_cost ELSE 0 END), 0) as thisMonth,
        COALESCE(SUM(CASE WHEN WEEK(completed_at) = WEEK(CURDATE()) THEN final_cost ELSE 0 END), 0) as thisWeek
      FROM service_bookings
      WHERE assigned_worker_id = ? AND status = 'Completed'`,
      [workerId]
    );

    // Calculate service percentages
    const totalServiceCount = serviceBreakdown.reduce((sum: number, s: any) => sum + s.count, 0);
    const serviceWithPercentage = serviceBreakdown.map((s: any) => ({
      name: s.name,
      value: totalServiceCount > 0 ? Math.round((s.count / totalServiceCount) * 100) : 0,
      total: s.total
    }));

    return NextResponse.json({
      dailyEarnings,
      serviceBreakdown: serviceWithPercentage,
      transactions,
      summary: totalEarnings[0] || { total: 0, thisMonth: 0, thisWeek: 0 }
    });
  } catch (error) {
    console.error('Earnings error:', error);
    return NextResponse.json({ error: 'Failed to fetch earnings' }, { status: 500 });
  }
}
