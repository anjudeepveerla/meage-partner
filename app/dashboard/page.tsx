"use client"

import { DashboardHeader } from "@/components/dashboard/header"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { UpcomingJobs } from "@/components/dashboard/upcoming-jobs"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <DashboardHeader />
      <StatsCards />
      <UpcomingJobs />
    </div>
  )
}
