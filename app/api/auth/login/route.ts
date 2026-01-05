import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

interface Worker extends RowDataPacket {
  id: number;
  worker_code: string;
  first_name: string;
  last_name: string;
  email: string;
  password_hash: string | null;
  phone: string;
  photo_url: string | null;
  approved_at: Date | null;
  approved_by: number | null;
  status: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validate input
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Step 1: Check if email exists
    const [rows] = await pool.execute<Worker[]>(
      'SELECT * FROM workers WHERE email = ?',
      [email]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    const worker = rows[0];

    // Step 2: Check password
    if (!worker.password_hash) {
      return NextResponse.json(
        { success: false, message: 'Password not set. Please contact support.' },
        { status: 401 }
      );
    }

    const isPasswordValid = await bcrypt.compare(password, worker.password_hash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid email or password' },
        { status: 401 }
      );
    }

    // Step 3: Check if account is approved
    if (worker.approved_at === null || worker.approved_by === null) {
      return NextResponse.json(
        { success: false, message: 'Your account is pending approval. Please wait for admin approval.' },
        { status: 403 }
      );
    }

    // Login successful - return worker data (excluding sensitive info)
    const workerData = {
      id: worker.id,
      worker_code: worker.worker_code,
      first_name: worker.first_name,
      last_name: worker.last_name,
      email: worker.email,
      phone: worker.phone,
      photo_url: worker.photo_url,
      status: worker.status,
    };

    return NextResponse.json({
      success: true,
      message: 'Login successful',
      worker: workerData,
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred during login' },
      { status: 500 }
    );
  }
}
