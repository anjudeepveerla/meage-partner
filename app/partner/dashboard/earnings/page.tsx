"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const earningsData = [
  { day: "Mon", earnings: 1800 },
  { day: "Tue", earnings: 2100 },
  { day: "Wed", earnings: 1900 },
  { day: "Thu", earnings: 2450 },
  { day: "Fri", earnings: 2800 },
  { day: "Sat", earnings: 3200 },
  { day: "Sun", earnings: 2400 },
]

const serviceBreakdown = [
  { name: "AC Services", value: 65 },
  { name: "Refrigerator Services", value: 35 },
]

const COLORS = ["#2563eb", "#bfdbfe"]

const transactions = [
  {
    id: "TXN001",
    date: "2024-11-08",
    bookingId: "BK001",
    service: "AC Repair",
    amount: 600,
    commission: -90,
    net: 510,
  },
  {
    id: "TXN002",
    date: "2024-11-07",
    bookingId: "BK004",
    service: "AC Chemical Wash",
    amount: 1200,
    commission: -180,
    net: 1020,
  },
]

export default function EarningsPage() {
  const [tab, setTab] = useState("today")

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Earnings</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your income and payouts</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {["today", "week", "month"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium border ${
              tab === t
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground hover:bg-gray-50"
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Main Earnings Display */}
      <Card className="border border-border p-8 bg-white text-center">
        <p className="text-sm text-muted-foreground mb-2">Total Earnings This {tab}</p>
        <p className="text-5xl font-bold text-primary">₹8,750</p>
      </Card>

      {/* Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">Total Earnings</p>
          <p className="text-2xl font-bold text-foreground">₹8,750</p>
        </Card>
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">Platform Fee (15%)</p>
          <p className="text-2xl font-bold text-destructive">-₹1,312</p>
        </Card>
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">Net Earnings</p>
          <p className="text-2xl font-bold text-success">₹7,438</p>
        </Card>
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground mb-1">Pending Payout</p>
          <p className="text-2xl font-bold text-foreground">₹3,500</p>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <Card className="border border-border p-6 bg-white">
          <h3 className="font-semibold text-foreground mb-4">Daily Earnings (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={earningsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb" }} />
              <Bar dataKey="earnings" fill="#2563eb" radius={0} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie Chart */}
        <Card className="border border-border p-6 bg-white">
          <h3 className="font-semibold text-foreground mb-4">Service Type Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceBreakdown}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {serviceBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Transactions */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Recent Transactions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left py-2 text-muted-foreground font-medium">Date</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Booking ID</th>
                <th className="text-left py-2 text-muted-foreground font-medium">Service</th>
                <th className="text-right py-2 text-muted-foreground font-medium">Amount</th>
                <th className="text-right py-2 text-muted-foreground font-medium">Commission</th>
                <th className="text-right py-2 text-muted-foreground font-medium">Net</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id} className="border-b border-border hover:bg-gray-50">
                  <td className="py-3 text-foreground">{txn.date}</td>
                  <td className="py-3 text-foreground font-medium">{txn.bookingId}</td>
                  <td className="py-3 text-muted-foreground">{txn.service}</td>
                  <td className="py-3 text-right font-medium text-foreground">₹{txn.amount}</td>
                  <td className="py-3 text-right text-destructive">₹{Math.abs(txn.commission)}</td>
                  <td className="py-3 text-right font-medium text-success">₹{txn.net}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Payout Section */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Bank Account & Payout Schedule</h3>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Account: ***45678 (HDFC Bank)</p>
          <p className="text-sm text-muted-foreground">Next Payout: Monday, 11 Nov 2024</p>
          <button className="text-sm text-primary hover:underline font-medium">Download Invoice</button>
        </div>
      </Card>
    </div>
  )
}
