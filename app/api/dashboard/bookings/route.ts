import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');
    const status = request.nextUrl.searchParams.get('status');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    let query = `
      SELECT
        sb.id,
        sb.booking_code,
        sb.customer_name,
        sb.customer_phone,
        sb.customer_email,
        sb.customer_address,
        sb.service_address,
        sb.preferred_date,
        sb.preferred_time,
        sb.urgency_level,
        sb.status,
        sb.payment_status,
        sb.estimated_cost,
        sb.final_cost,
        sb.special_instructions,
        sb.customer_rating,
        sb.customer_feedback,
        sb.created_at,
        sb.completed_at,
        s.name as service_name,
        s.category as service_category,
        ss.name as subcategory_name,
        ss.base_price
      FROM service_bookings sb
      LEFT JOIN services s ON sb.service_id = s.id
      LEFT JOIN service_subcategories ss ON sb.subcategory_id = ss.id
      WHERE sb.assigned_worker_id = ?
    `;

    const params: any[] = [workerId];

    if (status && status !== 'all') {
      query += ' AND sb.status = ?';
      params.push(status);
    }

    query += ' ORDER BY sb.preferred_date DESC, sb.preferred_time DESC';

    const [rows] = await pool.execute<RowDataPacket[]>(query, params);

    return NextResponse.json({ bookings: rows });
  } catch (error) {
    console.error('Bookings error:', error);
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { bookingId, status, workerId } = body;

    if (!bookingId || !status) {
      return NextResponse.json({ error: 'Booking ID and status required' }, { status: 400 });
    }

    let updateQuery = 'UPDATE service_bookings SET status = ?, updated_at = NOW()';
    const params: any[] = [status];

    if (status === 'Completed') {
      updateQuery += ', completed_at = NOW()';
    } else if (status === 'Cancelled') {
      updateQuery += ', cancelled_at = NOW()';
    }

    updateQuery += ' WHERE id = ?';
    params.push(bookingId);

    if (workerId) {
      updateQuery = updateQuery.replace(' WHERE id = ?', ' WHERE id = ? AND assigned_worker_id = ?');
      params.push(workerId);
    }

    await pool.execute(updateQuery, params);

    return NextResponse.json({ success: true, message: 'Booking updated successfully' });
  } catch (error) {
    console.error('Update booking error:', error);
    return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 });
  }
}
