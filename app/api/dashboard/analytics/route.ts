import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get weekly bookings for the last 4 weeks
    const [weeklyBookings] = await pool.execute<RowDataPacket[]>(
      `SELECT
        CONCAT('Week ', WEEK(created_at) - WEEK(DATE_SUB(CURDATE(), INTERVAL 4 WEEK)) + 1) as week,
        COUNT(*) as bookings
      FROM service_bookings
      WHERE assigned_worker_id = ?
        AND created_at >= DATE_SUB(CURDATE(), INTERVAL 4 WEEK)
      GROUP BY WEEK(created_at)
      ORDER BY WEEK(created_at) ASC`,
      [workerId]
    );

    // Get rating trend
    const [ratingTrend] = await pool.execute<RowDataPacket[]>(
      `SELECT
        DATE_FORMAT(completed_at, '%b %d') as date,
        AVG(customer_rating) as rating
      FROM service_bookings
      WHERE assigned_worker_id = ?
        AND status = 'Completed'
        AND customer_rating IS NOT NULL
        AND completed_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
      GROUP BY DATE(completed_at)
      ORDER BY completed_at ASC`,
      [workerId]
    );

    // Get KPIs
    const [kpis] = await pool.execute<RowDataPacket[]>(
      `SELECT
        COUNT(*) as totalBookings,
        SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END) as completedBookings,
        SUM(CASE WHEN status = 'Cancelled' THEN 1 ELSE 0 END) as cancelledBookings,
        AVG(CASE WHEN status = 'Completed' AND customer_rating IS NOT NULL THEN customer_rating ELSE NULL END) as avgRating,
        SUM(CASE WHEN status = 'Completed' THEN final_cost ELSE 0 END) as totalRevenue
      FROM service_bookings
      WHERE assigned_worker_id = ?`,
      [workerId]
    );

    // Calculate acceptance rate
    const [acceptanceData] = await pool.execute<RowDataPacket[]>(
      `SELECT
        COUNT(*) as assigned,
        SUM(CASE WHEN status != 'Rejected' THEN 1 ELSE 0 END) as accepted
      FROM service_bookings
      WHERE assigned_worker_id = ?`,
      [workerId]
    );

    const kpiData = kpis[0] || {};
    const acceptance = acceptanceData[0] || { assigned: 0, accepted: 0 };
    const acceptanceRate = acceptance.assigned > 0
      ? Math.round((acceptance.accepted / acceptance.assigned) * 100)
      : 100;

    return NextResponse.json({
      weeklyBookings: weeklyBookings.length > 0 ? weeklyBookings : [
        { week: 'Week 1', bookings: 0 },
        { week: 'Week 2', bookings: 0 },
        { week: 'Week 3', bookings: 0 },
        { week: 'Week 4', bookings: 0 }
      ],
      ratingTrend: ratingTrend.map((r: any) => ({
        date: r.date,
        rating: parseFloat(r.rating).toFixed(1)
      })),
      kpis: {
        totalBookings: kpiData.totalBookings || 0,
        completedBookings: kpiData.completedBookings || 0,
        acceptanceRate: `${acceptanceRate}%`,
        avgRating: kpiData.avgRating ? parseFloat(kpiData.avgRating).toFixed(1) : '0.0',
        totalRevenue: kpiData.totalRevenue || 0
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
