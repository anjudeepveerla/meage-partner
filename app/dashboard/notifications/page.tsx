"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, Trash2 } from "lucide-react"

const notificationsData = [
  {
    id: 1,
    type: "booking",
    title: "New Booking Request",
    message: "Sarah Johnson requested AC maintenance for tomorrow at 2:00 PM",
    timestamp: "2 minutes ago",
    isRead: false,
  },
  {
    id: 2,
    type: "payment",
    title: "Payment Received",
    message: "Payment of $150 from John Smith has been credited to your account",
    timestamp: "1 hour ago",
    isRead: false,
  },
  {
    id: 3,
    type: "reminder",
    title: "Upcoming Job",
    message: "You have AC Unit Maintenance scheduled in 3 hours at 123 Main St",
    timestamp: "3 hours ago",
    isRead: true,
  },
  {
    id: 4,
    type: "rating",
    title: "New Rating",
    message: "Mike Davis gave you a 5-star rating for the emergency repair",
    timestamp: "5 hours ago",
    isRead: true,
  },
  {
    id: 5,
    type: "system",
    title: "App Update Available",
    message: "A new version of MAEGA is available with performance improvements",
    timestamp: "1 day ago",
    isRead: true,
  },
  {
    id: 6,
    type: "booking",
    title: "Booking Cancelled",
    message: "Emily Brown cancelled the preventive maintenance booking",
    timestamp: "2 days ago",
    isRead: true,
  },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(notificationsData)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const handleMarkAsRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)))
  }

  const handleDelete = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })))
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "booking":
        return "bg-blue-100"
      case "payment":
        return "bg-green-100"
      case "reminder":
        return "bg-yellow-100"
      case "rating":
        return "bg-purple-100"
      case "system":
        return "bg-gray-100"
      default:
        return "bg-gray-100"
    }
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
          {unreadCount > 0 && <p className="text-sm text-muted-foreground mt-1">{unreadCount} unread</p>}
        </div>
        {unreadCount > 0 && (
          <Button onClick={handleMarkAllAsRead} variant="outline" size="sm" className="bg-transparent">
            Mark all read
          </Button>
        )}
      </div>

      {/* Empty State */}
      {notifications.length === 0 && (
        <Card className="p-12 border border-border text-center">
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No notifications yet</p>
        </Card>
      )}

      {/* Notifications List */}
      <div className="space-y-2">
        {notifications.map((notification) => (
          <Card
            key={notification.id}
            className={`p-4 border border-border cursor-pointer transition-colors hover:bg-muted ${
              !notification.isRead ? "bg-blue-50 border-blue-200" : ""
            }`}
            onClick={() => handleMarkAsRead(notification.id)}
          >
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getNotificationColor(
                  notification.type,
                )}`}
              >
                <Bell className="w-5 h-5 text-foreground" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-foreground text-sm">{notification.title}</h3>
                  {!notification.isRead && <Badge className="bg-primary text-white text-xs">New</Badge>}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-2">{notification.timestamp}</p>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleDelete(notification.id)
                }}
                className="p-1 hover:bg-red-100 rounded transition-colors flex-shrink-0"
                aria-label="Delete notification"
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
