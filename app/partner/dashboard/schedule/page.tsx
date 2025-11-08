"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

export default function SchedulePage() {
  const [view, setView] = useState("calendar")
  const [currentDate, setCurrentDate] = useState(new Date(2024, 10, 8))

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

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
            {[...Array(35)].map((_, i) => {
              const day = i - 6
              const isCurrentMonth = day > 0 && day <= 30
              return (
                <div
                  key={i}
                  className={`aspect-square flex items-center justify-center text-sm border ${
                    i === 10
                      ? "bg-primary text-primary-foreground border-primary font-bold"
                      : isCurrentMonth && [8, 15, 22].includes(day)
                        ? "bg-blue-50 border-blue-200 text-primary font-semibold"
                        : "border-border"
                  }`}
                >
                  {isCurrentMonth && day}
                </div>
              )
            })}
          </div>

          <Button className="w-full bg-primary text-primary-foreground hover:bg-blue-700">Mark Unavailable</Button>
        </Card>
      )}

      {/* List View */}
      {view === "list" && (
        <Card className="border border-border p-6 bg-white">
          <div className="space-y-3">
            {["Today", "Tomorrow", "Day After"].map((day, idx) => (
              <div key={day} className="flex items-center justify-between p-4 border border-border hover:bg-gray-50">
                <div>
                  <p className="font-medium text-foreground">{day}</p>
                  <p className="text-xs text-muted-foreground mt-1">9:00 AM - 9:00 PM</p>
                </div>
                <button className="text-xs text-primary hover:underline">Edit</button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Working Hours */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Working Hours</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 border border-border">
            <span className="text-sm text-foreground">Monday - Friday</span>
            <span className="text-sm font-medium text-foreground">9:00 AM - 9:00 PM</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 border border-border">
            <span className="text-sm text-foreground">Saturday - Sunday</span>
            <span className="text-sm font-medium text-foreground">10:00 AM - 8:00 PM</span>
          </div>
          <Button variant="outline" className="w-full border-border bg-transparent">
            Edit Working Hours
          </Button>
        </div>
      </Card>
    </div>
  )
}
