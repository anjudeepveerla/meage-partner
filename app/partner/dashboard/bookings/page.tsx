"use client"

import { useState, useEffect } from "react"
import { MapPin, Phone, Clock, MoreVertical, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"

interface Booking {
  id: number
  booking_code: string
  customer_name: string
  customer_phone: string
  customer_email: string
  customer_address: string
  service_address: string
  preferred_date: string
  preferred_time: string
  urgency_level: string
  status: string
  payment_status: string
  estimated_cost: number
  final_cost: number
  special_instructions: string
  customer_rating: number
  customer_feedback: string
  created_at: string
  completed_at: string
  service_name: string
  service_category: string
  subcategory_name: string
  base_price: number
}

const statusColors: Record<string, string> = {
  "Pending": "bg-yellow-50 text-yellow-700 border-yellow-200",
  "Assigned": "bg-blue-50 text-blue-700 border-blue-200",
  "In Progress": "bg-purple-50 text-purple-700 border-purple-200",
  "Completed": "bg-green-50 text-green-700 border-green-200",
  "Cancelled": "bg-red-50 text-red-700 border-red-200",
  "Rejected": "bg-gray-50 text-gray-700 border-gray-200",
}

export default function BookingsPage() {
  const [filter, setFilter] = useState("all")
  const [bookings, setBookings] = useState<Booking[]>([])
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

    const fetchBookings = async () => {
      setLoading(true)
      try {
        const statusParam = filter === "all" ? "" : `&status=${filter}`
        const res = await fetch(`/api/dashboard/bookings?workerId=${workerId}${statusParam}`)
        const data = await res.json()
        setBookings(data.bookings || [])
      } catch (error) {
        console.error('Error fetching bookings:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBookings()
  }, [workerId, filter])

  const formatTime = (time: string) => {
    if (!time) return 'TBD'
    const [hours, minutes] = time.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const hour12 = hour % 12 || 12
    return `${hour12}:${minutes} ${ampm}`
  }

  const formatDate = (date: string) => {
    if (!date) return 'TBD'
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  const filterTabs = [
    { key: "all", label: "All" },
    { key: "Pending", label: "Pending" },
    { key: "Assigned", label: "Assigned" },
    { key: "In Progress", label: "In Progress" },
    { key: "Completed", label: "Completed" },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Bookings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your service bookings</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-4 py-2 text-sm font-medium whitespace-nowrap border ${
              filter === tab.key
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border text-foreground hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Bookings Grid */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[200px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : bookings.length === 0 ? (
        <Card className="border border-border p-6 bg-white text-center">
          <p className="text-muted-foreground">No bookings found.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <Card key={booking.id} className="border border-border p-6 bg-white hover:shadow-md transition">
              <div className="flex items-start justify-between gap-4">
                {/* Booking Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-foreground">{booking.service_name}</p>
                      <p className="text-xs text-muted-foreground mt-1">Booking ID: {booking.booking_code}</p>
                    </div>
                    <div
                      className={`px-3 py-1 text-xs font-medium border ${statusColors[booking.status] || "bg-gray-50 text-gray-700 border-gray-200"}`}
                    >
                      {booking.status}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{booking.customer_name}</span>
                      <a href={`tel:${booking.customer_phone}`} className="text-primary hover:text-blue-700">
                        <Phone className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      {formatDate(booking.preferred_date)} at {formatTime(booking.preferred_time)}
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {booking.service_address || booking.customer_address || 'Address not provided'}
                    </div>

                    {booking.special_instructions && (
                      <p className="text-xs text-muted-foreground italic">
                        Note: {booking.special_instructions}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end mt-3">
                    <span className={`text-xs px-2 py-1 rounded ${
                      booking.payment_status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {booking.payment_status}
                    </span>
                  </div>

                  {booking.customer_rating && (
                    <div className="mt-2 text-sm">
                      <span className="text-yellow-500">{'★'.repeat(booking.customer_rating)}</span>
                      <span className="text-gray-300">{'★'.repeat(5 - booking.customer_rating)}</span>
                      {booking.customer_feedback && (
                        <p className="text-xs text-muted-foreground mt-1">"{booking.customer_feedback}"</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <button className="p-2 hover:bg-gray-100 flex-shrink-0">
                  <MoreVertical className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
