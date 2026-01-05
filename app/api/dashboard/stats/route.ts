import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { RowDataPacket } from 'mysql2';

export async function GET(request: NextRequest) {
  try {
    const workerId = request.nextUrl.searchParams.get('workerId');

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID required' }, { status: 400 });
    }

    // Get worker stats
    const [workerRows] = await pool.execute<RowDataPacket[]>(
      'SELECT total_jobs_completed, average_rating, total_earnings FROM workers WHERE id = ?',
      [workerId]
    );

    // Get active jobs count (assigned to worker, not completed)
    const [activeJobsRows] = await pool.execute<RowDataPacket[]>(
      `SELECT COUNT(*) as count FROM service_bookings
       WHERE assigned_worker_id = ? AND status IN ('Assigned', 'In Progress')`,
      [workerId]
    );

    // Get today's earnings
    const [todayEarningsRows] = await pool.execute<RowDataPacket[]>(
      `SELECT COALESCE(SUM(final_cost), 0) as earnings FROM service_bookings
       WHERE assigned_worker_id = ? AND status = 'Completed'
       AND DATE(completed_at) = CURDATE()`,
      [workerId]
    );

    // Get pending jobs count
    const [pendingJobsRows] = await pool.execute<RowDataPacket[]>(
      `SELECT COUNT(*) as count FROM service_bookings
       WHERE assigned_worker_id = ? AND status = 'Pending'`,
      [workerId]
    );

    const worker = workerRows[0] || { total_jobs_completed: 0, average_rating: 0, total_earnings: 0 };

    return NextResponse.json({
      activeJobs: activeJobsRows[0]?.count || 0,
      todayEarnings: todayEarningsRows[0]?.earnings || 0,
      averageRating: worker.average_rating || 0,
      totalJobsCompleted: worker.total_jobs_completed || 0,
      totalEarnings: worker.total_earnings || 0,
      pendingJobs: pendingJobsRows[0]?.count || 0,
    });
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
