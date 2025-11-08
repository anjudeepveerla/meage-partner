"use client"

import { Search, Bell, Menu, CircleDot } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useState } from "react"

export default function TopBar() {
  const [isOnline, setIsOnline] = useState(true)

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
          <p className="font-bold text-foreground">₹2,450</p>
        </div>

        <button
          onClick={() => setIsOnline(!isOnline)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border hover:bg-gray-50 transition"
        >
          <CircleDot className={`w-2 h-2 fill-current ${isOnline ? "text-green-500" : "text-gray-400"}`} />
          <span className="text-xs text-muted-foreground whitespace-nowrap">{isOnline ? "Online" : "Offline"}</span>
        </button>

        {/* Notifications */}
        <button className="relative p-2 hover:bg-gray-100">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </button>

        {/* Profile Menu */}
        <button className="flex items-center gap-2 p-2 hover:bg-gray-100">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-primary">RK</span>
          </div>
          <Menu className="w-4 h-4 text-foreground" />
        </button>
      </div>
    </div>
  )
}
