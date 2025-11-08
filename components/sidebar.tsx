"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Clipboard, DollarSign, Calendar, Users, BarChart3, User, Bell, Power } from "lucide-react"

const menuItems = [
  { icon: Home, label: "Dashboard", href: "/partner/dashboard" },
  { icon: Clipboard, label: "Bookings", href: "/partner/dashboard/bookings" },
  { icon: DollarSign, label: "Earnings", href: "/partner/dashboard/earnings" },
  { icon: Calendar, label: "Schedule", href: "/partner/dashboard/schedule" },
  { icon: Users, label: "Customers", href: "/partner/dashboard/customers" },
  { icon: BarChart3, label: "Analytics", href: "/partner/dashboard/analytics" },
  { icon: User, label: "Profile", href: "/partner/dashboard/profile" },
  { icon: Bell, label: "Notifications", href: "/partner/dashboard/notifications" },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [isOnline, setIsOnline] = useState(true)

  const handleLogout = () => {
    localStorage.removeItem("partnerLogged")
    localStorage.removeItem("partnerName")
    window.location.href = "/partner/signin"
  }

  return (
    <div className="w-64 bg-white border-r border-border flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-center w-12 h-12 bg-primary text-white font-bold text-xl mx-auto mb-4">
          M
        </div>
        <h1 className="text-center font-bold text-foreground">MAEGA Partner</h1>

        {/* Partner Info */}
        <div className="mt-4 pt-4 border-t border-border text-center">
          <div className="w-10 h-10 bg-blue-100 rounded-full mx-auto mb-2 flex items-center justify-center">
            <span className="text-sm font-bold text-primary">RK</span>
          </div>
          <p className="text-sm font-medium text-foreground">Rajesh Kumar</p>
          <p className="text-xs text-muted-foreground mt-1">AC & Refrigeration Technician</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-none transition ${
                isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-gray-100"
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-border p-4 space-y-3">
        {/* Online/Offline Toggle */}
        <button
          onClick={() => setIsOnline(!isOnline)}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border ${
            isOnline ? "bg-green-50 text-green-700 border-green-200" : "bg-gray-100 text-muted-foreground border-border"
          }`}
        >
          <div className={`w-2 h-2 rounded-full ${isOnline ? "bg-green-600" : "bg-gray-400"}`} />
          {isOnline ? "Go Offline" : "Go Online"}
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-destructive border border-border hover:bg-red-50"
        >
          <Power className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  )
}
