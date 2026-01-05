"use client"

import { useEffect, useState } from "react"
import { Clock, CheckCircle, DollarSign, Star, MapPin, Phone, Loader2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/context/AuthContext"

interface Stats {
  activeJobs: number
  todayEarnings: number
  averageRating: number
  totalJobsCompleted: number
  pendingJobs: number
}

interface Booking {
  id: number
  booking_code: string
  customer_name: string
  customer_phone: string
  service_address: string
  preferred_date: string
  preferred_time: string
  status: string
  urgency_level: string
  estimated_cost: number
  service_name: string
  service_category: string
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [upcomingJobs, setUpcomingJobs] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const { worker } = useAuth()
  const workerId = worker?.id

  useEffect(() => {
    if (!workerId) return

    const fetchData = async () => {
      try {
        const [statsRes, bookingsRes] = await Promise.all([
          fetch(`/api/dashboard/stats?workerId=${workerId}`),
          fetch(`/api/dashboard/bookings?workerId=${workerId}&status=Assigned`)
        ])

        const statsData = await statsRes.json()
        const bookingsData = await bookingsRes.json()

        setStats(statsData)
        setUpcomingJobs(bookingsData.bookings || [])
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [workerId])

  const handleBookingAction = async (bookingId: number, action: 'accept' | 'reject') => {
    try {
      const newStatus = action === 'accept' ? 'In Progress' : 'Rejected'
      await fetch('/api/dashboard/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, status: newStatus, workerId })
      })

      // Refresh bookings
      const res = await fetch(`/api/dashboard/bookings?workerId=${workerId}&status=Assigned`)
      const data = await res.json()
      setUpcomingJobs(data.bookings || [])
    } catch (error) {
      console.error('Error updating booking:', error)
    }
  }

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
    return new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const statCards = [
    {
      label: "Active Jobs",
      value: stats?.activeJobs?.toString() || "0",
      trend: `${stats?.pendingJobs || 0} pending`,
      icon: Clock,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Completed Jobs",
      value: stats?.totalJobsCompleted?.toString() || "0",
      trend: "Total completed",
      icon: CheckCircle,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Today's Earnings",
      value: `₹${stats?.todayEarnings?.toLocaleString() || "0"}`,
      trend: "Today",
      icon: DollarSign,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Average Rating",
      value: stats?.averageRating ? Number(stats.averageRating).toFixed(1) : "0.0",
      trend: "Based on reviews",
      icon: Star,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <Card key={idx} className="border border-border p-6 bg-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
                  <p className="text-xs text-success mt-2">{stat.trend}</p>
                </div>
                <div className={`${stat.bgColor} p-3 flex-shrink-0`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Upcoming Jobs */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-foreground">Upcoming Jobs</h2>
          <a href="/partner/dashboard/bookings" className="text-sm text-primary hover:underline">
            View All
          </a>
        </div>

        <div className="space-y-4">
          {upcomingJobs.length === 0 ? (
            <Card className="border border-border p-6 bg-white text-center">
              <p className="text-muted-foreground">No upcoming jobs at the moment.</p>
            </Card>
          ) : (
            upcomingJobs.map((job) => (
              <Card key={job.id} className="border border-border p-6 bg-white hover:shadow-md transition">
                <div className="space-y-4">
                  {/* Job Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-foreground">{job.service_name}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm text-muted-foreground">{job.customer_name}</span>
                        <a href={`tel:${job.customer_phone}`} className="text-primary hover:text-blue-700">
                          <Phone className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      {formatDate(job.preferred_date)} at {formatTime(job.preferred_time)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {job.service_address || 'Address not provided'}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Urgency: {job.urgency_level}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <Button
                      onClick={() => handleBookingAction(job.id, 'accept')}
                      className="bg-primary text-primary-foreground hover:bg-blue-700 font-medium"
                    >
                      Accept
                    </Button>
                    <Button
                      onClick={() => handleBookingAction(job.id, 'reject')}
                      variant="outline"
                      className="border border-primary text-primary hover:bg-secondary/30 bg-transparent"
                    >
                      Reject
                    </Button>
                  </div>

                  {/* Secondary Actions */}
                  <div className="flex gap-2 pt-2 border-t border-border">
                    <a
                      href={`tel:${job.customer_phone}`}
                      className="flex-1 text-sm text-primary hover:text-blue-700 font-medium text-center"
                    >
                      Call Customer
                    </a>
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(job.service_address || '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-sm text-primary hover:text-blue-700 font-medium text-center"
                    >
                      Navigate
                    </a>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
