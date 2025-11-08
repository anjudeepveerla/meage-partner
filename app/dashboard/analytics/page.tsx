"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { TrendingUp, Target, Clock, UserCheck } from "lucide-react"

const performanceData = [
  { week: "Week 1", jobs: 12, earnings: 1200, rating: 4.7 },
  { week: "Week 2", jobs: 15, earnings: 1500, rating: 4.8 },
  { week: "Week 3", jobs: 10, earnings: 1000, rating: 4.6 },
  { week: "Week 4", jobs: 18, earnings: 1800, rating: 4.9 },
]

const metricsData = [
  { name: "Completion Rate", value: "98%", icon: Target, change: "+2%" },
  { name: "Avg Response Time", value: "15 min", icon: Clock, change: "-3 min" },
  { name: "Customer Satisfaction", value: "4.8/5", icon: UserCheck, change: "+0.2" },
  { name: "Monthly Growth", value: "+12%", icon: TrendingUp, change: "vs last month" },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("month")

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your performance metrics</p>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {["week", "month", "quarter"].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors ${
              timeRange === range ? "bg-primary text-white" : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            {range.charAt(0).toUpperCase() + range.slice(1)}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 gap-3">
        {metricsData.map((metric, idx) => {
          const Icon = metric.icon
          return (
            <Card key={idx} className="p-4 border border-border">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.name}</p>
                    <p className="text-lg font-bold text-foreground mt-1">{metric.value}</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-800 text-xs">{metric.change}</Badge>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Performance Chart */}
      <Card className="p-4 border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Jobs & Earnings</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Legend />
            <Bar dataKey="jobs" fill="#3b82f6" name="Jobs" />
            <Bar dataKey="earnings" fill="#10b981" name="Earnings ($)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Rating Trend */}
      <Card className="p-4 border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Rating Trend</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={performanceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
            <YAxis stroke="var(--color-muted-foreground)" domain={[4, 5]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "8px",
              }}
              labelStyle={{ color: "var(--color-foreground)" }}
            />
            <Line
              type="monotone"
              dataKey="rating"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={{ fill: "#f59e0b", r: 4 }}
              name="Rating"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
