"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { DollarSign, TrendingUp, Calendar } from "lucide-react"

const earningsData = [
  { month: "Jan", earnings: 4200, jobs: 12 },
  { month: "Feb", earnings: 5100, jobs: 15 },
  { month: "Mar", earnings: 3800, jobs: 10 },
  { month: "Apr", earnings: 6200, jobs: 18 },
  { month: "May", earnings: 7100, jobs: 21 },
  { month: "Jun", earnings: 6800, jobs: 19 },
]

const serviceBreakdown = [
  { name: "AC Maintenance", value: 4500, jobs: 18 },
  { name: "Repair Services", value: 8200, jobs: 24 },
  { name: "Installation", value: 12000, jobs: 8 },
  { name: "Emergency", value: 6300, jobs: 14 },
]

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"]

const transactions = [
  {
    id: "TXN001",
    date: "2025-01-15",
    service: "AC Unit Maintenance",
    customer: "John Smith",
    amount: "+$150",
    status: "completed",
  },
  {
    id: "TXN002",
    date: "2025-01-15",
    service: "Refrigerator Repair",
    customer: "Sarah Johnson",
    amount: "+$200",
    status: "completed",
  },
  {
    id: "TXN003",
    date: "2025-01-14",
    service: "AC Installation",
    customer: "Mike Davis",
    amount: "+$500",
    status: "completed",
  },
  {
    id: "TXN004",
    date: "2025-01-14",
    service: "Maintenance Package",
    customer: "Emily Brown",
    amount: "+$120",
    status: "pending",
  },
]

export default function EarningsPage() {
  const [timeRange, setTimeRange] = useState("6months")

  const totalEarnings = earningsData.reduce((sum, month) => sum + month.earnings, 0)
  const averageEarnings = Math.round(totalEarnings / earningsData.length)
  const totalJobs = earningsData.reduce((sum, month) => sum + month.jobs, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Earnings</h1>
        <p className="text-muted-foreground mt-1">Track your income and service breakdown</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Earnings</p>
              <p className="text-2xl font-bold text-foreground mt-2">${totalEarnings.toLocaleString()}</p>
              <p className="text-xs text-green-600 mt-2">+8.2% from last period</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Average per Month</p>
              <p className="text-2xl font-bold text-foreground mt-2">${averageEarnings.toLocaleString()}</p>
              <p className="text-xs text-green-600 mt-2">Based on 6 months</p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Jobs</p>
              <p className="text-2xl font-bold text-foreground mt-2">{totalJobs}</p>
              <p className="text-xs text-green-600 mt-2">Completed in 6 months</p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <Calendar className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earnings Trend */}
        <Card className="p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Earnings Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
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
              <Bar dataKey="earnings" fill="#3b82f6" name="Earnings ($)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Service Breakdown */}
        <Card className="p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Service Breakdown</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {serviceBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "var(--color-foreground)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="border border-border">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Transaction ID</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Date</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Service</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Customer</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Amount</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {transactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{txn.id}</td>
                  <td className="px-6 py-4 text-foreground">{txn.date}</td>
                  <td className="px-6 py-4 text-foreground">{txn.service}</td>
                  <td className="px-6 py-4 text-foreground">{txn.customer}</td>
                  <td className="px-6 py-4 font-semibold text-green-600">{txn.amount}</td>
                  <td className="px-6 py-4">
                    <Badge
                      className={
                        txn.status === "completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                      }
                    >
                      {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
