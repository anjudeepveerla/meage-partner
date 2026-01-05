"use client"

import type React from "react"
import { TopAppBar } from "@/components/mobile/top-app-bar"
import { BottomNavigation } from "@/components/mobile/bottom-navigation"
import { SideDrawer } from "@/components/mobile/side-drawer"
import { useState } from "react"
import { AuthProvider } from "@/context/AuthContext"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <AuthProvider>
      <div className="flex flex-col h-screen bg-background">
        <TopAppBar onMenuClick={() => setIsDrawerOpen(true)} />

        {/* Main content area with safe padding for top and bottom bars */}
        <main className="flex-1 overflow-y-auto pb-20 pt-16">
          <div className="px-4 py-4 max-w-md mx-auto sm:max-w-full sm:px-6 sm:py-6">{children}</div>
        </main>

        {/* Fixed bottom navigation */}
        <BottomNavigation />

        {/* Side drawer menu */}
        <SideDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
      </div>
    </AuthProvider>
  )
}
