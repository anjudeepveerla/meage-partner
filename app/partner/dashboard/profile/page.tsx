"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Upload, Loader2, Check } from "lucide-react"

interface WorkerProfile {
  id: number
  worker_code: string
  first_name: string
  last_name: string
  email: string
  phone: string
  photo_url: string
  address_line1: string
  address_line2: string
  city: string
  state: string
  pincode: string
  shop_name: string
  shop_address: string
  shop_phone: string
  experience_years: number
  account_holder_name: string
  account_number: string
  bank_name: string
  ifsc_code: string
  branch_name: string
  is_available: boolean
  status: string
  average_rating: number
  total_jobs_completed: number
  services: string
}

interface WorkerService {
  id: number
  service_id: number
  service_name: string
  category: string
  skill_level: string
  is_active: boolean
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<WorkerProfile | null>(null)
  const [services, setServices] = useState<WorkerService[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [workerId, setWorkerId] = useState<number | null>(null)

  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    address_line1: "",
    city: "",
    pincode: "",
    shop_name: "",
    shop_address: "",
    shop_phone: "",
  })

  useEffect(() => {
    const workerData = localStorage.getItem('workerData')
    if (workerData) {
      const worker = JSON.parse(workerData)
      setWorkerId(worker.id)
    }
  }, [])

  useEffect(() => {
    if (!workerId) return

    const fetchProfile = async () => {
      try {
        const res = await fetch(`/api/dashboard/profile?workerId=${workerId}`)
        const data = await res.json()
        setProfile(data.profile)
        setServices(data.services || [])

        if (data.profile) {
          setFormData({
            phone: data.profile.phone || "",
            email: data.profile.email || "",
            address_line1: data.profile.address_line1 || "",
            city: data.profile.city || "",
            pincode: data.profile.pincode || "",
            shop_name: data.profile.shop_name || "",
            shop_address: data.profile.shop_address || "",
            shop_phone: data.profile.shop_phone || "",
          })
        }
      } catch (error) {
        console.error('Error fetching profile:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [workerId])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = async () => {
    if (!workerId) return

    setSaving(true)
    try {
      const res = await fetch('/api/dashboard/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workerId, ...formData })
      })

      if (res.ok) {
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }
    } catch (error) {
      console.error('Error saving profile:', error)
    } finally {
      setSaving(false)
    }
  }

  const getInitials = () => {
    if (!profile) return "?"
    return `${profile.first_name?.[0] || ""}${profile.last_name?.[0] || ""}`.toUpperCase()
  }

  const maskAccountNumber = (acc: string) => {
    if (!acc) return "N/A"
    return "****" + acc.slice(-4)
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
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Profile</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your profile and settings</p>
      </div>

      {/* Profile Photo */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Profile Photo</h3>
        <div className="flex items-center gap-6">
          {profile?.photo_url ? (
            <img
              src={profile.photo_url}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : (
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-3xl font-bold text-primary">{getInitials()}</span>
            </div>
          )}
          <div>
            <p className="font-medium text-foreground">{profile?.first_name} {profile?.last_name}</p>
            <p className="text-sm text-muted-foreground">{profile?.worker_code}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Status: <span className={profile?.status === 'Active' ? 'text-green-600' : 'text-yellow-600'}>{profile?.status}</span>
            </p>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground">Total Jobs</p>
          <p className="text-2xl font-bold text-foreground">{profile?.total_jobs_completed || 0}</p>
        </Card>
        <Card className="border border-border p-4 bg-white">
          <p className="text-xs text-muted-foreground">Rating</p>
          <p className="text-2xl font-bold text-foreground">{profile?.average_rating?.toFixed(1) || '0.0'}/5</p>
        </Card>
      </div>

      {/* Personal Details */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Personal Details</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">First Name</label>
              <Input
                type="text"
                value={profile?.first_name || ""}
                disabled
                className="border border-border bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Last Name</label>
              <Input
                type="text"
                value={profile?.last_name || ""}
                disabled
                className="border border-border bg-gray-50"
              />
            </div>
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
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Address</label>
            <Input
              type="text"
              name="address_line1"
              value={formData.address_line1}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">City</label>
              <Input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="border border-border bg-input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Pincode</label>
              <Input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleInputChange}
                className="border border-border bg-input"
              />
            </div>
          </div>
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
              name="shop_name"
              value={formData.shop_name}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Shop Address</label>
            <Input
              type="text"
              name="shop_address"
              value={formData.shop_address}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Shop Phone</label>
            <Input
              type="text"
              name="shop_phone"
              value={formData.shop_phone}
              onChange={handleInputChange}
              className="border border-border bg-input"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Experience</label>
            <Input
              type="text"
              value={profile?.experience_years ? `${profile.experience_years} years` : 'N/A'}
              disabled
              className="border border-border bg-gray-50"
            />
          </div>
        </div>
      </Card>

      {/* Services */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Registered Services</h3>
        {services.length === 0 ? (
          <p className="text-sm text-muted-foreground">No services registered</p>
        ) : (
          <div className="space-y-2">
            {services.map((service) => (
              <div key={service.id} className="flex items-center justify-between p-3 border border-border rounded">
                <div>
                  <p className="font-medium text-foreground">{service.service_name}</p>
                  <p className="text-xs text-muted-foreground">{service.category}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-1 rounded ${
                    service.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {service.is_active ? 'Active' : 'Inactive'}
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">{service.skill_level}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Bank Details */}
      <Card className="border border-border p-6 bg-white">
        <h3 className="font-semibold text-foreground mb-4">Bank Account</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Account Holder</label>
            <Input
              type="text"
              value={profile?.account_holder_name || "N/A"}
              disabled
              className="border border-border bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Account Number</label>
            <Input
              type="text"
              value={maskAccountNumber(profile?.account_number || "")}
              disabled
              className="border border-border bg-gray-50"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Bank</label>
              <Input
                type="text"
                value={profile?.bank_name || "N/A"}
                disabled
                className="border border-border bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">IFSC</label>
              <Input
                type="text"
                value={profile?.ifsc_code || "N/A"}
                disabled
                className="border border-border bg-gray-50"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-primary text-primary-foreground hover:bg-blue-700"
      >
        {saving ? (
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
        ) : saved ? (
          <Check className="w-4 h-4 mr-2" />
        ) : null}
        {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
      </Button>
    </div>
  )
}
