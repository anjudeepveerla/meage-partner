"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Loader2, Clock, MapPin, Phone } from "lucide-react"

interface ScheduleItem {
  id: number
  booking_code: string
  customer_name: string
  customer_phone: string
  service_address: string
  preferred_date: string
  preferred_time: string
  status: string
  urgency_level: string
  service_name: string
}

interface BookedDate {
  date: string
  count: number
}

export default function SchedulePage() {
  const [view, setView] = useState("calendar")
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [schedules, setSchedules] = useState<ScheduleItem[]>([])
  const [bookedDates, setBookedDates] = useState<BookedDate[]>([])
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

    const fetchSchedule = async () => {
      try {
        const dateParam = selectedDate ? `&date=${selectedDate}` : ''
        const res = await fetch(`/api/dashboard/schedule?workerId=${workerId}${dateParam}`)
        const data = await res.json()
        setSchedules(data.schedules || [])
        setBookedDates(data.bookedDates || [])
      } catch (error) {
        console.error('Error fetching schedule:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSchedule()
  }, [workerId, selectedDate])

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay()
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
    return new Date(date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
  }

  const isDateBooked = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return bookedDates.some(d => d.date === dateStr)
  }

  const getBookingCount = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const found = bookedDates.find(d => d.date === dateStr)
    return found?.count || 0
  }

  const isToday = (day: number) => {
    const today = new Date()
    return (
      today.getDate() === day &&
      today.getMonth() === currentDate.getMonth() &&
      today.getFullYear() === currentDate.getFullYear()
    )
  }

  const handleDayClick = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    setSelectedDate(dateStr === selectedDate ? null : dateStr)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth())
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth())

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Schedule</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your availability and bookings</p>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setView("calendar")}
          className={`px-4 py-2 text-sm font-medium border ${
            view === "calendar"
              ? "bg-primary text-primary-foreground border-primary"
              : "border-border text-foreground hover:bg-gray-50"
          }`}
        >
          Calendar
        </button>
        <button
          onClick={() => setView("list")}
          className={`px-4 py-2 text-sm font-medium border ${
            view === "list"
              ? "bg-primary text-primary-foreground border-primary"
              : "border-border text-foreground hover:bg-gray-50"
          }`}
        >
          List
        </button>
      </div>

      {/* Calendar View */}
      {view === "calendar" && (
        <Card className="border border-border p-6 bg-white">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-foreground">
              {currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </h3>
            <div className="flex gap-2">
              <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-100 border border-border">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 border border-border">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2 mb-6">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="text-center font-semibold text-sm text-muted-foreground py-2">
                {day}
              </div>
            ))}
            {[...Array(firstDay)].map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square"></div>
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1
              const booked = isDateBooked(day)
              const count = getBookingCount(day)
              const today = isToday(day)
              const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
              const isSelected = selectedDate === dateStr

              return (
                <button
                  key={day}
                  onClick={() => handleDayClick(day)}
                  className={`aspect-square flex flex-col items-center justify-center text-sm border relative ${
                    today
                      ? "bg-primary text-primary-foreground border-primary font-bold"
                      : isSelected
                        ? "bg-blue-100 border-blue-400 text-primary font-semibold"
                        : booked
                          ? "bg-blue-50 border-blue-200 text-primary font-semibold"
                          : "border-border hover:bg-gray-50"
                  }`}
                >
                  {day}
                  {booked && (
                    <span className="text-xs mt-0.5">{count} job{count > 1 ? 's' : ''}</span>
                  )}
                </button>
              )
            })}
          </div>

          {selectedDate && (
            <div className="border-t border-border pt-4">
              <h4 className="font-medium text-foreground mb-3">
                Jobs on {new Date(selectedDate).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}
              </h4>
              {schedules.filter(s => s.preferred_date === selectedDate).length === 0 ? (
                <p className="text-sm text-muted-foreground">No jobs scheduled for this day</p>
              ) : (
                <div className="space-y-2">
                  {schedules.filter(s => s.preferred_date === selectedDate).map(job => (
                    <div key={job.id} className="p-3 border border-border rounded">
                      <p className="font-medium">{job.service_name}</p>
                      <p className="text-sm text-muted-foreground">{job.customer_name} - {formatTime(job.preferred_time)}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Card>
      )}

      {/* List View */}
      {view === "list" && (
        <div className="space-y-4">
          {schedules.length === 0 ? (
            <Card className="border border-border p-6 bg-white text-center">
              <p className="text-muted-foreground">No upcoming scheduled jobs</p>
            </Card>
          ) : (
            schedules.map((job) => (
              <Card key={job.id} className="border border-border p-4 bg-white">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{job.service_name}</p>
                    <p className="text-xs text-muted-foreground mt-1">{job.booking_code}</p>

                    <div className="mt-3 space-y-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 text-primary" />
                        {formatDate(job.preferred_date)} at {formatTime(job.preferred_time)}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary" />
                        {job.service_address || 'Address not provided'}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4 text-primary" />
                        {job.customer_name} - {job.customer_phone}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded ${
                      job.status === 'In Progress' ? 'bg-purple-100 text-purple-700' :
                      job.status === 'Assigned' ? 'bg-blue-100 text-blue-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {job.status}
                    </span>
                    <p className="text-xs text-muted-foreground mt-2">{job.urgency_level}</p>
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Summary */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Schedule Summary</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-foreground">{schedules.length}</p>
            <p className="text-xs text-muted-foreground">Upcoming Jobs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{bookedDates.length}</p>
            <p className="text-xs text-muted-foreground">Days with Jobs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {schedules.filter(s => s.status === 'In Progress').length}
            </p>
            <p className="text-xs text-muted-foreground">In Progress</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
