"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Calendar, MapPin, Phone } from "lucide-react"

const bookings = [
  {
    id: "BK001",
    customer: "John Smith",
    service: "AC Unit Maintenance",
    date: "2025-01-15",
    time: "10:00 AM",
    address: "123 Main St, Downtown",
    phone: "+1 (555) 123-4567",
    status: "confirmed",
    amount: "$150",
  },
  {
    id: "BK002",
    customer: "Sarah Johnson",
    service: "Refrigerator Repair",
    date: "2025-01-15",
    time: "2:00 PM",
    address: "456 Oak Ave, Midtown",
    phone: "+1 (555) 234-5678",
    status: "confirmed",
    amount: "$200",
  },
  {
    id: "BK003",
    customer: "Mike Davis",
    service: "Emergency AC Repair",
    date: "2025-01-15",
    time: "4:30 PM",
    address: "789 Pine Rd, Uptown",
    phone: "+1 (555) 345-6789",
    status: "pending",
    amount: "$250",
  },
  {
    id: "BK004",
    customer: "Emily Brown",
    service: "Preventive Maintenance",
    date: "2025-01-16",
    time: "9:00 AM",
    address: "321 Elm St, Suburbs",
    phone: "+1 (555) 456-7890",
    status: "confirmed",
    amount: "$120",
  },
  {
    id: "BK005",
    customer: "David Wilson",
    service: "AC Installation",
    date: "2025-01-16",
    time: "11:00 AM",
    address: "654 Maple Dr, Hills",
    phone: "+1 (555) 567-8901",
    status: "completed",
    amount: "$500",
  },
]

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = filterStatus === "all" || booking.status === filterStatus

    return matchesSearch && matchesStatus
  })

  function getStatusColor(status: string) {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Bookings</h1>
          <p className="text-muted-foreground mt-1">Manage all your service bookings</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          New Booking
        </Button>
      </div>

      {/* Filters */}
      <Card className="p-4 border border-border">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search by customer, service, or booking ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-border rounded-lg bg-background text-foreground"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </Card>

      {/* Bookings Table */}
      <Card className="border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Booking ID</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Customer</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Service</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Date & Time</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Address</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Amount</th>
                <th className="px-6 py-3 text-left font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{booking.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-medium text-foreground">{booking.customer}</span>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                        <Phone className="w-3 h-3" />
                        {booking.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-foreground">{booking.service}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-1 text-foreground">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        {booking.date}
                      </div>
                      <span className="text-xs text-muted-foreground">{booking.time}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-1 text-foreground">
                      <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                      <span>{booking.address}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className={getStatusColor(booking.status)}>
                      {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 font-medium text-foreground">{booking.amount}</td>
                  <td className="px-6 py-4">
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Empty State */}
      {filteredBookings.length === 0 && (
        <Card className="p-12 border border-border text-center">
          <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No bookings found</p>
        </Card>
      )}
    </div>
  )
}
