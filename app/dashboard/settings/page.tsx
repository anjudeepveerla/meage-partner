"use client"

import { cn } from "@/lib/utils"
import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Lock, Eye, Globe, CreditCard } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    marketingEmails: false,
    language: "English",
    timezone: "EST",
    autoAcceptBookings: false,
  })

  const handleToggle = (key: string) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold text-foreground">Settings</h1>
        <p className="text-xs text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      {/* Notification Settings */}
      <Card className="p-3 border border-border">
        <div className="flex items-start gap-2 mb-3">
          <div className="bg-blue-50 p-2 rounded-lg flex-shrink-0">
            <Bell className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Manage how you receive alerts</p>
          </div>
        </div>

        <div className="space-y-2">
          {[
            { key: "emailNotifications", label: "Email Notifications", desc: "Receive updates via email" },
            { key: "smsNotifications", label: "SMS Notifications", desc: "Receive updates via SMS" },
            { key: "pushNotifications", label: "Push Notifications", desc: "Receive browser push notifications" },
            { key: "marketingEmails", label: "Marketing Emails", desc: "Receive promotional content" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between p-2 hover:bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground text-xs">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
              <button
                onClick={() => handleToggle(item.key)}
                className={cn(
                  "relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0",
                  settings[item.key as keyof typeof settings] ? "bg-primary" : "bg-muted",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform",
                    settings[item.key as keyof typeof settings] ? "translate-x-4" : "translate-x-1",
                  )}
                />
              </button>
            </div>
          ))}
        </div>
      </Card>

      {/* Preferences */}
      <Card className="p-3 border border-border">
        <div className="flex items-start gap-2 mb-3">
          <div className="bg-green-50 p-2 rounded-lg flex-shrink-0">
            <Globe className="w-4 h-4 text-green-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Preferences</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Customize your app experience</p>
          </div>
        </div>

        <div className="space-y-2">
          <div>
            <label className="text-xs font-medium text-foreground">Language</label>
            <select className="w-full mt-1 px-2.5 py-1.5 border border-border rounded-lg bg-background text-foreground text-xs">
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
              <option>German</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-foreground">Timezone</label>
            <select className="w-full mt-1 px-2.5 py-1.5 border border-border rounded-lg bg-background text-foreground text-xs">
              <option>EST (UTC-5)</option>
              <option>CST (UTC-6)</option>
              <option>MST (UTC-7)</option>
              <option>PST (UTC-8)</option>
            </select>
          </div>

          <div className="flex items-center justify-between p-2 hover:bg-muted rounded-lg">
            <div>
              <p className="font-medium text-foreground text-xs">Auto-accept Bookings</p>
              <p className="text-xs text-muted-foreground">Automatically accept new requests</p>
            </div>
            <button
              onClick={() => handleToggle("autoAcceptBookings")}
              className={cn(
                "relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0",
                settings.autoAcceptBookings ? "bg-primary" : "bg-muted",
              )}
            >
              <span
                className={cn(
                  "inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform",
                  settings.autoAcceptBookings ? "translate-x-4" : "translate-x-1",
                )}
              />
            </button>
          </div>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-3 border border-border">
        <div className="flex items-start gap-2 mb-3">
          <div className="bg-purple-50 p-2 rounded-lg flex-shrink-0">
            <Lock className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Security</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Manage your account security</p>
          </div>
        </div>

        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start gap-2 h-8 text-xs bg-transparent">
            <Lock className="w-3.5 h-3.5" />
            Change Password
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2 h-8 text-xs bg-transparent">
            <Eye className="w-3.5 h-3.5" />
            Two-Factor Auth
          </Button>
        </div>
      </Card>

      {/* Billing */}
      <Card className="p-3 border border-border">
        <div className="flex items-start gap-2 mb-3">
          <div className="bg-yellow-50 p-2 rounded-lg flex-shrink-0">
            <CreditCard className="w-4 h-4 text-yellow-600" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Billing</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Manage payment methods</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="p-2.5 border border-border rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <p className="font-medium text-foreground text-xs">Current Plan</p>
              <Badge className="text-xs">Professional</Badge>
            </div>
            <p className="text-xs text-muted-foreground">₹29/month • Renews Feb 15</p>
          </div>
          <Button variant="outline" className="w-full text-xs h-8 bg-transparent">
            Manage Subscription
          </Button>
        </div>
      </Card>
    </div>
  )
}
