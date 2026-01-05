"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Bell, CheckCircle, AlertCircle, Info, Loader2, Mail, MessageSquare } from "lucide-react"

interface Notification {
  id: string
  type: string
  title: string
  message: string
  time: string
  read: boolean
  bookingCode?: string
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [workerId, setWorkerId] = useState<number | null>(null)

  useEffect(() => {
    const workerData = localStorage.getItem('workerData')
    if (workerData) {
      const worker = JSON.parse(workerData)
      setWorkerId(worker.id)
    }
  }, [])

  useEffect(() => {
    if (!workerId) return

    const fetchNotifications = async () => {
      try {
        const res = await fetch(`/api/dashboard/notifications?workerId=${workerId}`)
        const data = await res.json()
        setNotifications(data.notifications || [])
      } catch (error) {
        console.error('Error fetching notifications:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchNotifications()
  }, [workerId])

  const getIcon = (type: string) => {
    switch (type) {
      case 'booking':
        return Bell
      case 'completed':
        return CheckCircle
      case 'alert':
        return AlertCircle
      case 'email':
        return Mail
      case 'whatsapp':
      case 'sms':
        return MessageSquare
      default:
        return Info
    }
  }

  const getColors = (type: string) => {
    switch (type) {
      case 'booking':
        return { bg: 'bg-blue-50', icon: 'text-blue-600' }
      case 'completed':
        return { bg: 'bg-green-50', icon: 'text-green-600' }
      case 'alert':
        return { bg: 'bg-yellow-50', icon: 'text-yellow-600' }
      case 'email':
        return { bg: 'bg-purple-50', icon: 'text-purple-600' }
      case 'whatsapp':
        return { bg: 'bg-green-50', icon: 'text-green-600' }
      case 'sms':
        return { bg: 'bg-orange-50', icon: 'text-orange-600' }
      default:
        return { bg: 'bg-gray-50', icon: 'text-gray-600' }
    }
  }

  const formatTime = (time: string) => {
    if (!time) return ''
    const date = new Date(time)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
        <p className="text-sm text-muted-foreground mt-1">Stay updated with your service bookings</p>
      </div>

      {notifications.length === 0 ? (
        <Card className="border border-border p-6 bg-white text-center">
          <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No notifications yet</p>
          <p className="text-sm text-muted-foreground mt-1">You'll see booking updates and messages here</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notif) => {
            const Icon = getIcon(notif.type)
            const colors = getColors(notif.type)

            return (
              <Card
                key={notif.id}
                className={`border p-4 flex gap-4 ${
                  notif.read ? "bg-white border-border" : colors.bg + " border-primary/20"
                } hover:shadow-md transition`}
              >
                <div className={`p-2 ${colors.bg} rounded-full flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${colors.icon}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{notif.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{notif.message}</p>
                      {notif.bookingCode && (
                        <p className="text-xs text-primary mt-1">Booking: {notif.bookingCode}</p>
                      )}
                    </div>
                    {!notif.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1" />}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">{formatTime(notif.time)}</p>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
