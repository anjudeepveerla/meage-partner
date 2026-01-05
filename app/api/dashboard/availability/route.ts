import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'
import { RowDataPacket, ResultSetHeader } from 'mysql2'

// GET - Fetch worker availability status
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const workerId = searchParams.get('workerId')

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID is required' }, { status: 400 })
    }

    const [rows] = await pool.execute<RowDataPacket[]>(
      'SELECT is_available FROM workers WHERE id = ?',
      [workerId]
    )

    if (rows.length === 0) {
      return NextResponse.json({ error: 'Worker not found' }, { status: 404 })
    }

    return NextResponse.json({
      isAvailable: Boolean(rows[0].is_available)
    })
  } catch (error) {
    console.error('Error fetching availability:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

// PATCH - Update worker availability status
export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json()
    const { workerId, isAvailable } = body

    if (!workerId) {
      return NextResponse.json({ error: 'Worker ID is required' }, { status: 400 })
    }

    if (typeof isAvailable !== 'boolean') {
      return NextResponse.json({ error: 'isAvailable must be a boolean' }, { status: 400 })
    }

    const [result] = await pool.execute<ResultSetHeader>(
      'UPDATE workers SET is_available = ? WHERE id = ?',
      [isAvailable ? 1 : 0, workerId]
    )

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'Worker not found' }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      isAvailable
    })
  } catch (error) {
    console.error('Error updating availability:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
