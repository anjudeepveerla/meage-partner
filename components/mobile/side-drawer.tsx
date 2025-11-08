"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { X, User, Bell, BarChart3, HelpCircle, Settings, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

interface SideDrawerProps {
  isOpen: boolean
  onClose: () => void
}

const drawerMenuItems = [
  { name: "Profile", href: "/dashboard/profile", icon: User },
  { name: "Notifications", href: "/dashboard/notifications", icon: Bell, badge: 3 },
  { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { name: "Support & Help", href: "/dashboard/support", icon: HelpCircle },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function SideDrawer({ isOpen, onClose }: SideDrawerProps) {
  const router = useRouter()
  const [todayEarnings] = useState("₹2,450")

  const handleLogout = () => {
    onClose()
    router.push("/partner/signin")
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-30" onClick={onClose} />}

      {/* Side Drawer */}
      <div
        className={cn(
          "fixed right-0 top-0 bottom-0 w-72 bg-white z-40 transition-transform duration-300 ease-in-out overflow-y-auto",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-bold text-foreground">Menu</span>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded transition-colors" aria-label="Close menu">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Partner Info */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
              RK
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm">Rajesh Kumar</p>
              <p className="text-xs text-muted-foreground">AC Technician</p>
            </div>
          </div>
          <div className="bg-blue-50 rounded p-2">
            <p className="text-xs text-muted-foreground">Today's Earnings</p>
            <p className="font-bold text-primary text-sm">{todayEarnings}</p>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="py-2">
          {drawerMenuItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between px-4 py-3 hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <span className="text-foreground text-sm font-medium">{item.name}</span>
                </div>
                {item.badge && (
                  <span className="bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        <div className="sticky bottom-0 left-0 right-0 p-4 border-t border-border bg-white">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-destructive font-medium text-sm hover:bg-red-50 rounded-lg transition-colors border border-red-200"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
          <p className="text-xs text-muted-foreground text-center mt-3">v1.0.0</p>
        </div>
      </div>
    </>
  )
}
