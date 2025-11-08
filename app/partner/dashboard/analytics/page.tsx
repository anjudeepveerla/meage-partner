"use client"

import { Card } from "@/components/ui/card"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const bookingsData = [
  { week: "Week 1", bookings: 15 },
  { week: "Week 2", bookings: 22 },
  { week: "Week 3", bookings: 18 },
  { week: "Week 4", bookings: 28 },
]

const ratingData = [
  { date: "1 Nov", rating: 4.6 },
  { date: "5 Nov", rating: 4.7 },
  { date: "8 Nov", rating: 4.8 },
]

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your performance metrics</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Total Bookings", value: "83", trend: "+12%" },
          { label: "Acceptance Rate", value: "94%", trend: "+3%" },
          { label: "Completion Rate", value: "98%", trend: "Stable" },
          { label: "Avg. Rating", value: "4.8/5", trend: "+0.2" },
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
            <BarChart data={bookingsData}>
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
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ratingData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[0, 5]} />
              <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb" }} />
              <Line type="monotone" dataKey="rating" stroke="#2563eb" dot={{ fill: "#2563eb" }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
