"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Calendar, DollarSign, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Bookings", href: "/dashboard/bookings", icon: Calendar },
  { name: "Earnings", href: "/dashboard/earnings", icon: DollarSign },
  { name: "Schedule", href: "/dashboard/schedule", icon: Clock },
]

export function BottomNavigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-border h-20 flex items-center justify-around px-2 safe-area-inset-bottom">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1 flex-1 py-2 px-1 rounded transition-colors",
              isActive ? "bg-blue-50 text-primary" : "text-muted-foreground",
            )}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs font-medium text-center leading-tight">{item.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
