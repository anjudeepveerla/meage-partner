"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload } from "lucide-react"

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    fullName: "Rajesh Kumar",
    email: "rajesh@example.com",
    phone: "+91 98765 43210",
    shopName: "Kumar AC Services",
    experience: "5 years",
    bankAccount: "**45678",
    ifsc: "HDFC0001234",
  })

  const [services, setServices] = useState({
    acBlower: true,
    acWater: true,
    acChemical: true,
    acInstallation: true,
    refDomestic: false,
    refCommercial: true,
  })

  const [notifications, setNotifications] = useState({
    bookingNotifications: true,
    smsNotifications: true,
    emailNotifications: false,
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleServiceChange = (service: string) => {
    setServices((prev) => ({ ...prev, [service]: !prev[service] }))
  }

  const handleNotificationChange = (key: string) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="p-6 space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your profile and settings</p>
      </div>

      {/* Profile Photo */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Profile Photo</h3>
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
            <span className="text-3xl font-bold text-primary">RK</span>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-secondary/30 gap-2 bg-transparent">
            <Upload className="w-4 h-4" />
            Change Photo
          </Button>
        </div>
      </Card>

      {/* Personal Details */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Personal Details</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
            <Input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email</label>
            <Input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
            <Input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-blue-700">Save Changes</Button>
        </div>
      </Card>

      {/* Business Details */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Business Details</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Shop Name</label>
            <Input
              type="text"
              name="shopName"
              value={formData.shopName}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Experience</label>
            <Input
              type="text"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-blue-700">Save Changes</Button>
        </div>
      </Card>

      {/* Service Categories */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Service Categories</h3>
        <div className="space-y-4">
          <div>
            <p className="font-medium text-foreground mb-3">AC Services</p>
            <div className="space-y-2 pl-4">
              {[
                { id: "acBlower", label: "Blower Service" },
                { id: "acWater", label: "Water Service" },
                { id: "acChemical", label: "Chemical Wash" },
                { id: "acInstallation", label: "Installation" },
              ].map((item) => (
                <div key={item.id} className="flex items-center gap-2">
                  <Checkbox
                    id={item.id}
                    checked={services[item.id as keyof typeof services]}
                    onCheckedChange={() => handleServiceChange(item.id)}
                    className="border-border"
                  />
                  <label htmlFor={item.id} className="text-sm cursor-pointer">
                    {item.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="font-medium text-foreground mb-3">Refrigerator Services</p>
            <div className="space-y-2 pl-4">
              {[
                { id: "refDomestic", label: "Domestic" },
                { id: "refCommercial", label: "Commercial" },
              ].map((item) => (
                <div key={item.id} className="flex items-center gap-2">
                  <Checkbox
                    id={item.id}
                    checked={services[item.id as keyof typeof services]}
                    onCheckedChange={() => handleServiceChange(item.id)}
                    className="border-border"
                  />
                  <label htmlFor={item.id} className="text-sm cursor-pointer">
                    {item.label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Bank Details */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Bank Account</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Account Number</label>
            <Input
              type="text"
              name="bankAccount"
              value={formData.bankAccount}
              disabled
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">IFSC Code</label>
            <Input type="text" name="ifsc" value={formData.ifsc} disabled className="border border-border bg-input" />
          </div>
          <Button variant="outline" className="border-border bg-transparent">
            Update Bank Details
          </Button>
        </div>
      </Card>

      {/* Notification Preferences */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Notification Preferences</h3>
        <div className="space-y-3">
          {[
            { id: "bookingNotifications", label: "Booking Notifications" },
            { id: "smsNotifications", label: "SMS Notifications" },
            { id: "emailNotifications", label: "Email Notifications" },
          ].map((item) => (
            <div key={item.id} className="flex items-center justify-between p-3 border border-border">
              <label htmlFor={item.id} className="text-sm font-medium cursor-pointer">
                {item.label}
              </label>
              <Checkbox
                id={item.id}
                checked={notifications[item.id as keyof typeof notifications]}
                onCheckedChange={() => handleNotificationChange(item.id)}
                className="border-border"
              />
            </div>
          ))}
        </div>
      </Card>

      {/* Security */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Security</h3>
        <Button variant="outline" className="border-primary text-primary hover:bg-secondary/30 bg-transparent">
          Change Password
        </Button>
      </Card>
    </div>
  )
}
