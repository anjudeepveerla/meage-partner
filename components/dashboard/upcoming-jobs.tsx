"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, MapPin, User, ChevronRight } from "lucide-react"

const upcomingJobs = [
  {
    id: 1,
    title: "AC Unit Maintenance",
    customer: "John Smith",
    address: "123 Main St, Downtown",
    time: "10:00 AM",
    date: "Today",
    status: "confirmed",
    priority: "high",
  },
  {
    id: 2,
    title: "Refrigerator Repair",
    customer: "Sarah Johnson",
    address: "456 Oak Ave, Midtown",
    time: "2:00 PM",
    date: "Today",
    status: "confirmed",
    priority: "medium",
  },
  {
    id: 3,
    title: "Emergency AC Repair",
    customer: "Mike Davis",
    address: "789 Pine Rd, Uptown",
    time: "4:30 PM",
    date: "Today",
    status: "pending",
    priority: "high",
  },
  {
    id: 4,
    title: "Preventive Maintenance",
    customer: "Emily Brown",
    address: "321 Elm St, Suburbs",
    time: "9:00 AM",
    date: "Tomorrow",
    status: "confirmed",
    priority: "low",
  },
]

function getPriorityColor(priority: string) {
  switch (priority) {
    case "high":
      return "bg-red-50 text-red-700"
    case "medium":
      return "bg-yellow-50 text-yellow-700"
    case "low":
      return "bg-green-50 text-green-700"
    default:
      return "bg-gray-50 text-gray-700"
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case "confirmed":
      return "bg-green-100 text-green-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function UpcomingJobs() {
  return (
    <div>
      <h2 className="text-xl font-bold text-foreground mb-4">Upcoming Jobs</h2>
      <div className="space-y-3">
        {upcomingJobs.map((job) => (
          <Card key={job.id} className="p-4 border border-border hover:border-primary transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-foreground">{job.title}</h3>
                  <Badge className={getStatusColor(job.status)}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </Badge>
                  <Badge className={getPriorityColor(job.priority)}>
                    {job.priority.charAt(0).toUpperCase() + job.priority.slice(1)}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" />
                    <span>{job.customer}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{job.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>
                      {job.date} at {job.time}
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-primary hover:bg-blue-50">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
