"use client"

import { Card } from "@/components/ui/card"
import { Bell, CheckCircle, AlertCircle, Info } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "booking",
    icon: Bell,
    title: "New Booking Request",
    message: "AC Repair from Amit Sharma at 2:00 PM",
    time: "5 minutes ago",
    read: false,
  },
  {
    id: 2,
    type: "completed",
    icon: CheckCircle,
    title: "Service Completed",
    message: "Your previous service has been marked complete",
    time: "1 hour ago",
    read: true,
  },
  {
    id: 3,
    type: "alert",
    icon: AlertCircle,
    title: "Pending Approval",
    message: "Your documents are under review",
    time: "2 hours ago",
    read: true,
  },
  {
    id: 4,
    type: "info",
    icon: Info,
    title: "New Feature Available",
    message: "Check out the new auto-accept settings",
    time: "1 day ago",
    read: true,
  },
]

export default function NotificationsPage() {
  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
        <p className="text-sm text-muted-foreground mt-1">Stay updated with your service bookings</p>
      </div>

      <div className="space-y-3">
        {notifications.map((notif) => {
          const Icon = notif.icon
          const bgColor =
            notif.type === "booking"
              ? "bg-blue-50"
              : notif.type === "completed"
                ? "bg-green-50"
                : notif.type === "alert"
                  ? "bg-yellow-50"
                  : "bg-gray-50"
          const iconColor =
            notif.type === "booking"
              ? "text-blue-600"
              : notif.type === "completed"
                ? "text-green-600"
                : notif.type === "alert"
                  ? "text-yellow-600"
                  : "text-gray-600"

          return (
            <Card
              key={notif.id}
              className={`border p-4 flex gap-4 ${
                notif.read ? "bg-white border-border" : bgColor + " border-" + notif.type
              } hover:shadow-md transition`}
            >
              <div className={`p-2 ${bgColor} rounded-full flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${iconColor}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">{notif.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                  </div>
                  {!notif.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1" />}
                </div>
                <p className="text-xs text-muted-foreground mt-2">{notif.time}</p>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
