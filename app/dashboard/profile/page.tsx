"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { User, Mail, Phone, MapPin, Star, Edit2, Save, X } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    fullName: "John Anderson",
    email: "john.anderson@maega.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, Downtown, NY 10001",
    businessName: "Anderson AC & Refrigeration",
    yearsOfExperience: "8",
    certifications: "EPA 608 Certified, EPA 609 Certified",
    bio: "Experienced HVAC technician with 8 years of professional service. Specializing in AC maintenance, repair, and installation.",
    rating: "4.8",
    totalJobs: 156,
    responseTime: "15 min",
    completionRate: "98%",
  })

  const [editData, setEditData] = useState(profileData)

  const handleEdit = () => {
    setIsEditing(true)
    setEditData(profileData)
  }

  const handleSave = () => {
    setProfileData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setEditData((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <div className="space-y-4">
      {/* Header - Mobile optimized */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-xs text-muted-foreground mt-1">Manage your professional profile</p>
        </div>
        {!isEditing ? (
          <Button onClick={handleEdit} className="gap-1 text-xs h-8 px-2">
            <Edit2 className="w-3 h-3" />
            <span className="hidden sm:inline">Edit</span>
          </Button>
        ) : (
          <div className="flex gap-1">
            <Button onClick={handleSave} className="gap-1 bg-green-600 hover:bg-green-700 text-xs h-8 px-2">
              <Save className="w-3 h-3" />
              <span className="hidden sm:inline">Save</span>
            </Button>
            <Button onClick={handleCancel} variant="outline" className="gap-1 text-xs h-8 px-2 bg-transparent">
              <X className="w-3 h-3" />
              <span className="hidden sm:inline">Cancel</span>
            </Button>
          </div>
        )}
      </div>

      {/* Profile Info Card */}
      <Card className="p-4 border border-border">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            {isEditing ? (
              <Input
                name="fullName"
                value={editData.fullName}
                onChange={handleChange}
                className="text-lg font-bold mb-2 text-sm"
              />
            ) : (
              <h2 className="text-xl font-bold text-foreground">{profileData.fullName}</h2>
            )}
            {isEditing ? (
              <Input
                name="businessName"
                value={editData.businessName}
                onChange={handleChange}
                className="text-muted-foreground text-sm"
              />
            ) : (
              <p className="text-sm text-muted-foreground">{profileData.businessName}</p>
            )}
            <div className="flex items-center gap-1 mt-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <span className="text-xs font-semibold text-foreground">{profileData.rating}</span>
              <span className="text-xs text-muted-foreground">({profileData.totalJobs})</span>
            </div>
          </div>
        </div>

        {/* Performance Metrics - Grid optimized for mobile */}
        <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Response</p>
            <p className="text-sm font-semibold text-foreground mt-1">{profileData.responseTime}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Completion</p>
            <p className="text-sm font-semibold text-foreground mt-1">{profileData.completionRate}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total Jobs</p>
            <p className="text-sm font-semibold text-foreground mt-1">{profileData.totalJobs}</p>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-4 border border-border">
        <h3 className="text-base font-semibold text-foreground mb-3">Contact</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Email</label>
            {isEditing ? (
              <Input name="email" value={editData.email} onChange={handleChange} className="mt-1 text-sm" />
            ) : (
              <div className="flex items-center gap-2 mt-1">
                <Mail className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                <p className="text-sm text-foreground truncate">{profileData.email}</p>
              </div>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Phone</label>
            {isEditing ? (
              <Input name="phone" value={editData.phone} onChange={handleChange} className="mt-1 text-sm" />
            ) : (
              <div className="flex items-center gap-2 mt-1">
                <Phone className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                <p className="text-sm text-foreground">{profileData.phone}</p>
              </div>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Address</label>
            {isEditing ? (
              <Input name="address" value={editData.address} onChange={handleChange} className="mt-1 text-sm" />
            ) : (
              <div className="flex items-start gap-2 mt-1">
                <MapPin className="w-3 h-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{profileData.address}</p>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Professional Information */}
      <Card className="p-4 border border-border">
        <h3 className="text-base font-semibold text-foreground mb-3">Professional</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground">Experience</label>
            {isEditing ? (
              <Input
                name="yearsOfExperience"
                value={editData.yearsOfExperience}
                onChange={handleChange}
                className="mt-1 text-sm"
              />
            ) : (
              <p className="mt-1 text-sm text-foreground">{profileData.yearsOfExperience} years</p>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Certifications</label>
            {isEditing ? (
              <Input
                name="certifications"
                value={editData.certifications}
                onChange={handleChange}
                className="mt-1 text-sm"
              />
            ) : (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {profileData.certifications.split(", ").map((cert, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs">
                    {cert}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Bio</label>
            {isEditing ? (
              <textarea
                name="bio"
                value={editData.bio}
                onChange={handleChange}
                className="w-full mt-1 p-2 border border-border rounded-lg bg-background text-foreground text-sm"
                rows={3}
              />
            ) : (
              <p className="mt-1 text-sm text-foreground">{profileData.bio}</p>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
