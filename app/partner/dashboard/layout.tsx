"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { redirect } from "next/navigation"
import Sidebar from "@/components/sidebar"
import TopBar from "@/components/topbar"
import { AuthProvider } from "@/context/AuthContext"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const logged = localStorage.getItem("partnerLogged")
    if (!logged) {
      redirect("/partner/signin")
    }
    setIsLoggedIn(true)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <AuthProvider>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <TopBar />
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </div>
    </AuthProvider>
  )
}
