"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Loader2 } from "lucide-react"

interface AnalyticsData {
  weeklyBookings: { week: string; bookings: number }[]
  ratingTrend: { date: string; rating: string }[]
  kpis: {
    totalBookings: number
    completedBookings: number
    acceptanceRate: string
    avgRating: string
    totalRevenue: number
  }
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [workerId, setWorkerId] = useState<number | null>(null)

  useEffect(() => {
    const workerData = localStorage.getItem('workerData')
    if (workerData) {
      const worker = JSON.parse(workerData)
      setWorkerId(worker.id)
    }
  }, [])

  useEffect(() => {
    if (!workerId) return

    const fetchAnalytics = async () => {
      try {
        const res = await fetch(`/api/dashboard/analytics?workerId=${workerId}`)
        const analyticsData = await res.json()
        setData(analyticsData)
      } catch (error) {
        console.error('Error fetching analytics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchAnalytics()
  }, [workerId])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const kpis = data?.kpis || { totalBookings: 0, completedBookings: 0, acceptanceRate: '0%', avgRating: '0.0', totalRevenue: 0 }
  const completionRate = kpis.totalBookings > 0
    ? Math.round((kpis.completedBookings / kpis.totalBookings) * 100)
    : 0

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your performance metrics</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Bookings", value: kpis.totalBookings.toString(), trend: `${kpis.completedBookings} completed` },
          { label: "Acceptance Rate", value: kpis.acceptanceRate, trend: "Based on assignments" },
          { label: "Completion Rate", value: `${completionRate}%`, trend: "Of accepted jobs" },
          { label: "Avg. Rating", value: `${kpis.avgRating}/5`, trend: "Customer feedback" },
        ].map((kpi, idx) => (
          <Card key={idx} className="border border-border p-4 bg-white">
            <p className="text-xs text-muted-foreground mb-1">{kpi.label}</p>
            <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
            <p className="text-xs text-success mt-2">{kpi.trend}</p>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border border-border p-6 bg-white">
          <h3 className="font-semibold text-foreground mb-4">Bookings Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data?.weeklyBookings || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="week" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb" }} />
              <Bar dataKey="bookings" fill="#2563eb" radius={0} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="border border-border p-6 bg-white">
          <h3 className="font-semibold text-foreground mb-4">Rating Progress</h3>
          {data?.ratingTrend && data.ratingTrend.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data.ratingTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[0, 5]} />
                <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb" }} />
                <Line type="monotone" dataKey="rating" stroke="#2563eb" dot={{ fill: "#2563eb" }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              No rating data available yet
            </div>
          )}
        </Card>
      </div>

      {/* Revenue Card */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-2">Total Revenue</h3>
        <p className="text-3xl font-bold text-primary">₹{kpis.totalRevenue.toLocaleString()}</p>
        <p className="text-sm text-muted-foreground mt-2">Lifetime earnings from completed jobs</p>
      </Card>
    </div>
  )
}
