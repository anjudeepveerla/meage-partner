import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get worker profile
    const [workerRows] = await pool.execute<RowDataPacket[]>(
      `SELECT
        w.*,
        GROUP_CONCAT(DISTINCT s.name) as services
      FROM workers w
      LEFT JOIN worker_services ws ON w.id = ws.worker_id
      LEFT JOIN services s ON ws.service_id = s.id
      WHERE w.id = ?
      GROUP BY w.id`,
      [workerId]
    );

    if (workerRows.length === 0) {
      return NextResponse.json({ error: 'Worker not found' }, { status: 404 });
    }

    // Get worker services with details
    const [workerServices] = await pool.execute<RowDataPacket[]>(
      `SELECT
        ws.id,
        ws.service_id,
        ws.skill_level,
        ws.is_active,
        s.name as service_name,
        s.category
      FROM worker_services ws
      JOIN services s ON ws.service_id = s.id
      WHERE ws.worker_id = ?`,
      [workerId]
    );

    const worker = workerRows[0];
    // Remove sensitive data
    delete worker.password_hash;

    return NextResponse.json({
      profile: worker,
      services: workerServices
    });
  } catch (error) {
    console.error('Profile error:', error);
    return NextResponse.json({ error: 'Failed to fetch profile' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { workerId, ...updates } = body;

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Build update query dynamically
    const allowedFields = [
      'phone', 'email', 'address_line1', 'address_line2', 'city', 'state', 'pincode',
      'shop_name', 'shop_address', 'shop_phone', 'is_available'
    ];

    const updateFields: string[] = [];
    const values: any[] = [];

    for (const [key, value] of Object.entries(updates)) {
      if (allowedFields.includes(key)) {
        updateFields.push(`${key} = ?`);
        values.push(value);
      }
    }

    if (updateFields.length === 0) {
      return NextResponse.json({ error: 'No valid fields to update' }, { status: 400 });
    }

    values.push(workerId);

    await pool.execute(
      `UPDATE workers SET ${updateFields.join(', ')}, updated_at = NOW() WHERE id = ?`,
      values
    );

    return NextResponse.json({ success: true, message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}
