import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');
    const date = request.nextUrl.searchParams.get('date');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get scheduled jobs for the worker
    let query = `
      SELECT
        sb.id,
        sb.booking_code,
        sb.customer_name,
        sb.customer_phone,
        sb.service_address,
        sb.preferred_date,
        sb.preferred_time,
        sb.status,
        sb.urgency_level,
        s.name as service_name
      FROM service_bookings sb
      JOIN services s ON sb.service_id = s.id
      WHERE sb.assigned_worker_id = ?
        AND sb.status IN ('Assigned', 'In Progress', 'Pending')
    `;

    const params: any[] = [workerId];

    if (date) {
      query += ' AND sb.preferred_date = ?';
      params.push(date);
    } else {
      query += ' AND sb.preferred_date >= CURDATE()';
    }

    query += ' ORDER BY sb.preferred_date ASC, sb.preferred_time ASC';

    const [schedules] = await pool.execute<RowDataPacket[]>(query, params);

    // Get dates that have bookings (for calendar highlighting)
    const [bookedDates] = await pool.execute<RowDataPacket[]>(
      `SELECT DISTINCT DATE(preferred_date) as date, COUNT(*) as count
       FROM service_bookings
       WHERE assigned_worker_id = ?
         AND status IN ('Assigned', 'In Progress', 'Pending')
         AND preferred_date >= CURDATE()
       GROUP BY DATE(preferred_date)`,
      [workerId]
    );

    return NextResponse.json({
      schedules,
      bookedDates: bookedDates.map((d: any) => ({
        date: d.date,
        count: d.count
      }))
    });
  } catch (error) {
    console.error('Schedule error:', error);
    return NextResponse.json({ error: 'Failed to fetch schedule' }, { status: 500 });
  }
}
