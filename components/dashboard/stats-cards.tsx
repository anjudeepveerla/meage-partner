"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, Calendar, DollarSign, Users } from "lucide-react"

const stats = [
  {
    label: "Total Earnings",
    value: "$12,450",
    change: "+12.5%",
    icon: DollarSign,
    color: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    label: "This Month",
    value: "24 Jobs",
    change: "+4.2%",
    icon: Calendar,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    label: "Rating",
    value: "4.8/5.0",
    change: "+0.3",
    icon: TrendingUp,
    color: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    label: "Customers",
    value: "142",
    change: "+18 new",
    icon: Users,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
]

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label} className="p-6 border border-border">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground mt-2">{stat.value}</p>
                <p className="text-xs text-green-600 mt-2">{stat.change} from last month</p>
              </div>
              <div className={`${stat.color} p-3 rounded-lg`}>
                <Icon className={`w-6 h-6 ${stat.iconColor}`} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
