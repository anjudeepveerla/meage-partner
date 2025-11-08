"use client"

import { Clock, CheckCircle, DollarSign, Star, MapPin, Phone } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const mockUpcomingJobs = [
  {
    id: 1,
    service: "AC Repair - Blower Service",
    customer: "Amit Sharma",
    phone: "+91 98765 43210",
    time: "2:00 PM - 3:00 PM",
    address: "123 Banjara Hills, Hyderabad",
    distance: "2.3 km away",
    amount: "₹600 + ₹450 inspection",
  },
  {
    id: 2,
    service: "Refrigerator Repair - 200-400L",
    customer: "Priya Patel",
    phone: "+91 87654 32109",
    time: "3:30 PM - 4:30 PM",
    address: "456 Jubilee Hills, Hyderabad",
    distance: "3.5 km away",
    amount: "₹500 + ₹450 inspection",
  },
]

export default function Dashboard() {
  const stats = [
    {
      label: "Active Jobs",
      value: "12",
      trend: "+3 from yesterday",
      icon: Clock,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Completed Today",
      value: "8",
      trend: "+2",
      icon: CheckCircle,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Today's Earnings",
      value: "₹2,450",
      trend: "+12%",
      icon: DollarSign,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      label: "Average Rating",
      value: "4.8",
      trend: "148 reviews",
      icon: Star,
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
  ]

  return (
    <div className="p-6 space-y-6">
      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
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
          {mockUpcomingJobs.map((job) => (
            <Card key={job.id} className="border border-border p-6 bg-white hover:shadow-md transition">
              <div className="space-y-4">
                {/* Job Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-foreground">{job.service}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-sm text-muted-foreground">{job.customer}</span>
                      <button className="text-primary hover:text-blue-700">
                        <Phone className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-lg font-bold text-foreground">{job.amount}</p>
                </div>

                {/* Job Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    {job.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    {job.address}
                  </div>
                  <p className="text-xs text-muted-foreground">{job.distance}</p>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Button className="bg-primary text-primary-foreground hover:bg-blue-700 font-medium">Accept</Button>
                  <Button
                    variant="outline"
                    className="border border-primary text-primary hover:bg-secondary/30 bg-transparent"
                  >
                    Reject
                  </Button>
                </div>

                {/* Secondary Actions */}
                <div className="flex gap-2 pt-2 border-t border-border">
                  <button className="flex-1 text-sm text-primary hover:text-blue-700 font-medium">Call Customer</button>
                  <button className="flex-1 text-sm text-primary hover:text-blue-700 font-medium">Navigate</button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
