"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function DashboardHeader() {
  const router = useRouter()

  const handleLogout = () => {
    router.push("/partner/signin")
  }

  return (
    <div className="flex items-center justify-between flex-col sm:flex-row space-y-1 sm:space-y-0">
      <div className="space-y-1 sm:space-y-0">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Welcome back</h1>
        <p className="text-xs sm:text-sm text-muted-foreground">Here's what's happening with your services today</p>
      </div>
      
    </div>
  )
}
