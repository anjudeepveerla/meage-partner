"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin, User, Plus, ChevronLeft, ChevronRight } from "lucide-react"

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

const scheduleEvents = [
  {
    id: 1,
    title: "AC Unit Maintenance",
    customer: "John Smith",
    date: "2025-01-15",
    time: "10:00 AM",
    duration: "2 hours",
    address: "123 Main St",
    status: "confirmed",
  },
  {
    id: 2,
    title: "Refrigerator Repair",
    customer: "Sarah Johnson",
    date: "2025-01-15",
    time: "2:00 PM",
    duration: "1.5 hours",
    address: "456 Oak Ave",
    status: "confirmed",
  },
  {
    id: 3,
    title: "Emergency AC Repair",
    customer: "Mike Davis",
    date: "2025-01-15",
    time: "4:30 PM",
    duration: "1 hour",
    address: "789 Pine Rd",
    status: "pending",
  },
  {
    id: 4,
    title: "Preventive Maintenance",
    customer: "Emily Brown",
    date: "2025-01-16",
    time: "9:00 AM",
    duration: "2 hours",
    address: "321 Elm St",
    status: "confirmed",
  },
]

export default function SchedulePage() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 15))

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()
  const firstDay = new Date(currentYear, currentMonth, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()

  const calendarDays = []
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null)
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i)
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1))
  }

  const todayEvents = scheduleEvents.filter((event) => event.date === "2025-01-15")

  function getStatusColor(status: string) {
    return status === "confirmed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Schedule</h1>
          <p className="text-muted-foreground mt-1">Manage your daily and monthly schedule</p>
        </div>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-1 p-6 border border-border">
          <div className="space-y-4">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-foreground">
                {monthNames[currentMonth]} {currentYear}
              </h3>
              <div className="flex gap-2">
                <button onClick={handlePrevMonth} className="p-1 hover:bg-muted rounded-lg transition-colors">
                  <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                </button>
                <button onClick={handleNextMonth} className="p-1 hover:bg-muted rounded-lg transition-colors">
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 gap-2">
              {daysOfWeek.map((day) => (
                <div key={day} className="text-center text-xs font-semibold text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Days */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, idx) => (
                <div
                  key={idx}
                  className={`aspect-square flex items-center justify-center text-sm rounded-lg ${
                    day === null
                      ? "text-transparent"
                      : day === 15
                        ? "bg-primary text-white font-semibold"
                        : "hover:bg-muted cursor-pointer text-foreground"
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Today's Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Today's Schedule</h2>

          {todayEvents.length > 0 ? (
            <div className="space-y-3">
              {todayEvents.map((event) => (
                <Card key={event.id} className="p-4 border border-border hover:border-primary transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-foreground">{event.title}</h3>
                        <Badge className={getStatusColor(event.status)}>
                          {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                        </Badge>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>
                            {event.time} - {event.duration}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="w-4 h-4" />
                          <span>{event.customer}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{event.address}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">
                      Details
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 border border-border text-center">
              <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No events scheduled for today</p>
            </Card>
          )}
        </div>
      </div>

      {/* Upcoming Events */}
      <Card className="p-6 border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-4">Upcoming Events</h2>
        <div className="space-y-3">
          {scheduleEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-center justify-between p-3 hover:bg-muted rounded-lg transition-colors"
            >
              <div className="flex-1">
                <p className="font-medium text-foreground">{event.title}</p>
                <p className="text-sm text-muted-foreground">
                  {event.date} at {event.time}
                </p>
              </div>
              <Badge className={getStatusColor(event.status)}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
