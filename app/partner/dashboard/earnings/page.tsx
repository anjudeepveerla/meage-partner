"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Loader2 } from "lucide-react"

interface EarningsData {
  dailyEarnings: { day: string; date: string; earnings: number }[]
  serviceBreakdown: { name: string; value: number; total: number }[]
  transactions: {
    id: number
    booking_code: string
    date: string
    service: string
    amount: number
    payment_status: string
    payment_method: string
  }[]
  summary: {
    total: number
    thisMonth: number
    thisWeek: number
  }
}

const COLORS = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#bfdbfe"]

export default function EarningsPage() {
  const [tab, setTab] = useState("week")
  const [data, setData] = useState<EarningsData | null>(null)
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

    const fetchEarnings = async () => {
      try {
        const res = await fetch(`/api/dashboard/earnings?workerId=${workerId}`)
        const earningsData = await res.json()
        setData(earningsData)
      } catch (error) {
        console.error('Error fetching earnings:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchEarnings()
  }, [workerId])

  const formatDate = (date: string) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const summary = data?.summary || { total: 0, thisMonth: 0, thisWeek: 0 }
  const displayAmount = tab === 'week' ? summary.thisWeek : tab === 'month' ? summary.thisMonth : summary.total

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Earnings</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your income and payouts</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {["week", "month", "total"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border ${
              tab === t
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground hover:bg-gray-50"
            }`}
          >
            {t === 'week' ? 'This Week' : t === 'month' ? 'This Month' : 'All Time'}
          </button>
        ))}
      </div>

      {/* Main Earnings Display */}
      <Card className="border border-border p-8 bg-white text-center">
        <p className="text-sm text-muted-foreground mb-2">
          {tab === 'week' ? 'Earnings This Week' : tab === 'month' ? 'Earnings This Month' : 'Total Earnings'}
        </p>
        <p className="text-5xl font-bold text-primary">₹{displayAmount.toLocaleString()}</p>
      </Card>

      {/* Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">This Week</p>
          <p className="text-2xl font-bold text-foreground">₹{summary.thisWeek.toLocaleString()}</p>
        </Card>
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">This Month</p>
          <p className="text-2xl font-bold text-foreground">₹{summary.thisMonth.toLocaleString()}</p>
        </Card>
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">All Time</p>
          <p className="text-2xl font-bold text-success">₹{summary.total.toLocaleString()}</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="border border-border p-6 bg-white">
          <h3 className="font-semibold text-foreground mb-4">Daily Earnings (Last 7 Days)</h3>
          {data?.dailyEarnings && data.dailyEarnings.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.dailyEarnings}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip
                  contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb" }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Earnings']}
                />
                <Bar dataKey="earnings" fill="#2563eb" radius={0} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              No earnings data for the last 7 days
            </div>
          )}
        </Card>

        {/* Pie Chart */}
        <Card className="border border-border p-6 bg-white">
          <h3 className="font-semibold text-foreground mb-4">Service Type Breakdown</h3>
          {data?.serviceBreakdown && data.serviceBreakdown.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.serviceBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.serviceBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-[300px] text-muted-foreground">
              No service breakdown data available
            </div>
          )}
        </Card>
      </div>

      {/* Transactions */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Recent Transactions</h3>
        {data?.transactions && data.transactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left py-2 text-muted-foreground font-medium">Date</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Booking ID</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Service</th>
                  <th className="text-right py-2 text-muted-foreground font-medium">Amount</th>
                  <th className="text-right py-2 text-muted-foreground font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.transactions.map((txn) => (
                  <tr key={txn.id} className="border-b border-border hover:bg-gray-50">
                    <td className="py-3 text-foreground">{formatDate(txn.date)}</td>
                    <td className="py-3 text-foreground font-medium">{txn.booking_code}</td>
                    <td className="py-3 text-muted-foreground">{txn.service}</td>
                    <td className="py-3 text-right font-medium text-foreground">₹{(txn.amount || 0).toLocaleString()}</td>
                    <td className="py-3 text-right">
                      <span className={`px-2 py-1 text-xs rounded ${
                        txn.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {txn.payment_status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-4">No transactions yet</p>
        )}
      </Card>
    </div>
  )
}
