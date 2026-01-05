import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get unique customers from completed bookings for this worker
    const [customers] = await pool.execute<RowDataPacket[]>(
      `SELECT
        sb.customer_name as name,
        sb.customer_phone as phone,
        sb.customer_email as email,
        sb.customer_address as location,
        COUNT(*) as bookings,
        AVG(sb.customer_rating) as rating,
        MAX(sb.completed_at) as lastService,
        GROUP_CONCAT(DISTINCT s.name) as services
      FROM service_bookings sb
      JOIN services s ON sb.service_id = s.id
      WHERE sb.assigned_worker_id = ?
        AND sb.status = 'Completed'
      GROUP BY sb.customer_phone, sb.customer_name, sb.customer_email, sb.customer_address
      ORDER BY lastService DESC`,
      [workerId]
    );

    return NextResponse.json({
      customers: customers.map((c: any, index: number) => ({
        id: index + 1,
        name: c.name,
        phone: c.phone,
        email: c.email || 'N/A',
        location: c.location || 'N/A',
        bookings: c.bookings,
        rating: c.rating ? parseFloat(c.rating).toFixed(1) : 'N/A',
        lastService: c.lastService,
        services: c.services
      }))
    });
  } catch (error) {
    console.error('Customers error:', error);
    return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}
