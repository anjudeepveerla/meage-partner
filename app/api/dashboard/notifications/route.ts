import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get communications/notifications for the worker
    const [communications] = await pool.execute<RowDataPacket[]>(
      `SELECT
        c.id,
        c.communication_type as type,
        c.subject as title,
        c.message_content as message,
        c.status,
        c.created_at as time,
        c.booking_id,
        sb.booking_code
      FROM communications c
      LEFT JOIN service_bookings sb ON c.booking_id = sb.id
      WHERE c.recipient_type = 'Worker' AND c.recipient_id = ?
      ORDER BY c.created_at DESC
      LIMIT 20`,
      [workerId]
    );

    // Also get recent booking notifications (new assignments, etc.)
    const [bookingNotifications] = await pool.execute<RowDataPacket[]>(
      `SELECT
        sb.id,
        sb.booking_code,
        sb.status,
        sb.assigned_at as time,
        s.name as service_name,
        sb.customer_name,
        CASE
          WHEN sb.status = 'Assigned' AND sb.assigned_at > DATE_SUB(NOW(), INTERVAL 24 HOUR)
            THEN 'New booking assigned'
          WHEN sb.status = 'Completed' THEN 'Booking completed'
          ELSE NULL
        END as notification_type
      FROM service_bookings sb
      JOIN services s ON sb.service_id = s.id
      WHERE sb.assigned_worker_id = ?
        AND (
          (sb.status = 'Assigned' AND sb.assigned_at > DATE_SUB(NOW(), INTERVAL 7 DAY))
          OR (sb.status = 'Completed' AND sb.completed_at > DATE_SUB(NOW(), INTERVAL 7 DAY))
        )
      ORDER BY COALESCE(sb.assigned_at, sb.completed_at) DESC
      LIMIT 10`,
      [workerId]
    );

    // Combine and format notifications
    const notifications = [
      ...communications.map((c: any) => ({
        id: `comm-${c.id}`,
        type: c.type.toLowerCase(),
        title: c.title || 'Notification',
        message: c.message,
        time: c.time,
        read: c.status === 'Delivered',
        bookingCode: c.booking_code
      })),
      ...bookingNotifications
        .filter((b: any) => b.notification_type)
        .map((b: any) => ({
          id: `booking-${b.id}`,
          type: 'booking',
          title: b.notification_type,
          message: `${b.service_name} for ${b.customer_name}`,
          time: b.time,
          read: false,
          bookingCode: b.booking_code
        }))
    ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

    return NextResponse.json({ notifications });
  } catch (error) {
    console.error('Notifications error:', error);
    return NextResponse.json({ error: 'Failed to fetch notifications' }, { status: 500 });
  }
}
