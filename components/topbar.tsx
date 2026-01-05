"use client"

import { Search, Bell, Menu, CircleDot } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useState, useEffect } from "react"
import { useAuth } from "@/context/AuthContext"
import Link from "next/link"

export default function TopBar() {
  const [todayEarnings, setTodayEarnings] = useState(0)
  const { worker, getInitials, isAvailable, toggleAvailability } = useAuth()

  useEffect(() => {
    if (!worker?.id) return

    const fetchEarnings = async () => {
      try {
        const res = await fetch(`/api/dashboard/stats?workerId=${worker.id}`)
        const data = await res.json()
        setTodayEarnings(data.todayEarnings || 0)
      } catch (error) {
        console.error('Error fetching earnings:', error)
      }
    }

    fetchEarnings()
  }, [worker?.id])

  return (
    <div className="h-16 bg-white border-b border-border px-6 flex items-center justify-between">
      {/* Left: Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search bookings, customers..." className="pl-10 bg-input border-border text-sm" />
        </div>
      </div>

      {/* Right: Earnings, Notifications, Profile */}
      <div className="flex items-center gap-6 ml-auto">
        {/* Today's Earnings - hidden on mobile */}
        <div className="hidden md:flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Today's Earnings</span>
          <p className="font-bold text-foreground">₹{todayEarnings.toLocaleString()}</p>
        </div>

        <button
          onClick={toggleAvailability}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border hover:bg-gray-50 transition"
        >
          <CircleDot className={`w-2 h-2 fill-current ${isAvailable ? "text-green-500" : "text-gray-400"}`} />
          <span className="text-xs text-muted-foreground whitespace-nowrap">{isAvailable ? "Online" : "Offline"}</span>
        </button>

        {/* Notifications */}
        <Link href="/partner/dashboard/notifications" className="relative p-2 hover:bg-gray-100">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </Link>

        {/* Profile Menu */}
        <Link href="/partner/dashboard/profile" className="flex items-center gap-2 p-2 hover:bg-gray-100">
          {worker?.photo_url ? (
            <img
              src={worker.photo_url}
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-primary">{getInitials()}</span>
            </div>
          )}
          <Menu className="w-4 h-4 text-foreground" />
        </Link>
      </div>
    </div>
  )
}
