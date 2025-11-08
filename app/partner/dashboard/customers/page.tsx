"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Star, Phone, MapPin } from "lucide-react"

const customers = [
  {
    id: 1,
    name: "Amit Sharma",
    phone: "+91 98765 43210",
    email: "amit@example.com",
    location: "Banjara Hills",
    bookings: 5,
    rating: 4.8,
    lastService: "2024-11-08",
  },
  {
    id: 2,
    name: "Priya Patel",
    phone: "+91 87654 32109",
    email: "priya@example.com",
    location: "Jubilee Hills",
    bookings: 3,
    rating: 4.5,
    lastService: "2024-11-07",
  },
]

export default function CustomersPage() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Customers</h1>
        <p className="text-sm text-muted-foreground mt-1">View your customer details and history</p>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search customers..." className="pl-10 bg-input border-border" />
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {customers.map((customer) => (
          <Card key={customer.id} className="border border-border p-4 bg-white hover:shadow-md transition">
            <div className="mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <span className="text-sm font-bold text-primary">
                  {customer.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>
              <h3 className="font-semibold text-foreground">{customer.name}</h3>
            </div>

            <div className="space-y-2 text-sm mb-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span>{customer.location}</span>
              </div>
            </div>

            <div className="border-t border-border pt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Bookings</span>
                <span className="font-semibold text-foreground">{customer.bookings}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Rating</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{customer.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Last Service</span>
                <span className="font-semibold">{customer.lastService}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
