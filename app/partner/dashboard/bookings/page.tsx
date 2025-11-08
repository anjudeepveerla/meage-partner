"use client"

import { useState } from "react"
import { MapPin, Phone, Clock, MoreVertical } from "lucide-react"
import { Card } from "@/components/ui/card"

const mockBookings = [
  {
    id: "BK001",
    service: "AC Repair - Blower Service",
    customer: "Amit Sharma",
    phone: "+91 98765 43210",
    date: "2024-11-08",
    time: "2:00 PM - 3:00 PM",
    address: "123 Banjara Hills, Hyderabad",
    amount: "₹600 + ₹450 inspection",
    status: "pending",
  },
  {
    id: "BK002",
    service: "Refrigerator Repair - 200-400L",
    customer: "Priya Patel",
    phone: "+91 87654 32109",
    date: "2024-11-08",
    time: "3:30 PM - 4:30 PM",
    address: "456 Jubilee Hills, Hyderabad",
    amount: "₹500 + ₹450 inspection",
    status: "accepted",
  },
  {
    id: "BK003",
    service: "AC Installation - Split Ground Floor",
    customer: "Rajiv Singh",
    phone: "+91 76543 21098",
    date: "2024-11-08",
    time: "5:00 PM - 7:00 PM",
    address: "789 Gachibowli, Hyderabad",
    amount: "₹2,500",
    status: "in-progress",
  },
  {
    id: "BK004",
    service: "AC Chemical Wash",
    customer: "Sneha Gupta",
    phone: "+91 65432 10987",
    date: "2024-11-07",
    time: "10:00 AM - 11:00 AM",
    address: "321 Kondapur, Hyderabad",
    amount: "₹1,200",
    status: "completed",
  },
]

const statusColors = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  accepted: "bg-blue-50 text-blue-700 border-blue-200",
  "in-progress": "bg-purple-50 text-purple-700 border-purple-200",
  completed: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
}

const statusLabels = {
  pending: "Pending",
  accepted: "Accepted",
  "in-progress": "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
}

export default function BookingsPage() {
  const [filter, setFilter] = useState("all")

  const filteredBookings = filter === "all" ? mockBookings : mockBookings.filter((b) => b.status === filter)

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Bookings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your service bookings</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {["all", "pending", "accepted", "in-progress", "completed"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap border ${
              filter === tab
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground hover:bg-gray-50"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1).replace("-", " ")}
          </button>
        ))}
      </div>

      {/* Bookings Grid */}
      <div className="space-y-4">
        {filteredBookings.map((booking) => (
          <Card key={booking.id} className="border border-border p-6 bg-white hover:shadow-md transition">
            <div className="flex items-start justify-between gap-4">
              {/* Booking Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">{booking.service}</p>
                    <p className="text-xs text-muted-foreground mt-1">Booking ID: {booking.id}</p>
                  </div>
                  <div
                    className={`px-3 py-1 text-xs font-medium border ${statusColors[booking.status as keyof typeof statusColors]}`}
                  >
                    {statusLabels[booking.status as keyof typeof statusLabels]}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{booking.customer}</span>
                    <button className="text-primary hover:text-blue-700">
                      <Phone className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    {booking.date} at {booking.time}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    {booking.address}
                  </div>
                </div>

                <p className="font-bold text-foreground mt-3">{booking.amount}</p>
              </div>

              {/* Action Button */}
              <button className="p-2 hover:bg-gray-100 flex-shrink-0">
                <MoreVertical className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
