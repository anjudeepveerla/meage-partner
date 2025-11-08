"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { HelpCircle, MessageCircle, Mail, Phone, ChevronDown, Search } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "How do I accept or reject bookings?",
    answer:
      "You can accept or reject bookings from the dashboard or notifications. Go to your bookings page, review the booking details, and click Accept or Reject. Accepted bookings will appear in your schedule.",
  },
  {
    id: 2,
    question: "How are my earnings calculated?",
    answer:
      "Earnings are calculated based on the service price set by the customer and any surge pricing that may apply. MAEGA takes a 15% commission on each job. You can view detailed breakdowns in your Earnings page.",
  },
  {
    id: 3,
    question: "What happens if I cancel a booking?",
    answer:
      "Cancellations affect your ratings. If cancelled within 2 hours of the scheduled time, you may face penalties. Emergency cancellations should be reported immediately. Check our policies for more details.",
  },
  {
    id: 4,
    question: "How can I improve my rating?",
    answer:
      "Maintain high quality service, respond quickly to bookings, complete jobs on time, and communicate professionally with customers. Request feedback after each job completion.",
  },
  {
    id: 5,
    question: "How do I withdraw my earnings?",
    answer:
      "Go to Settings > Billing and add your bank account details. Earnings are automatically transferred every Friday. Minimum withdrawal is $50.",
  },
]

const supportChannels = [
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with our support team in real-time",
    action: "Start Chat",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "support@maega.com",
    action: "Send Email",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "+1 (800) 555-MAEGA",
    action: "Call Now",
  },
]

export default function SupportPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Support & Help</h1>
        <p className="text-sm text-muted-foreground mt-1">Get help with your account and services</p>
      </div>

      {/* Support Channels */}
      <div className="grid grid-cols-1 gap-3">
        {supportChannels.map((channel, idx) => {
          const Icon = channel.icon
          return (
            <Card key={idx} className="p-4 border border-border hover:border-primary transition-colors">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground text-sm">{channel.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{channel.description}</p>
                </div>
                <Button variant="ghost" size="sm" className="text-primary">
                  {channel.action}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* FAQ Section */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold text-foreground mb-3">Frequently Asked Questions</h2>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search FAQs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-sm"
          />
        </div>

        {/* FAQ Items */}
        <div className="space-y-2">
          {filteredFaqs.map((faq) => (
            <Card key={faq.id} className="border border-border overflow-hidden">
              <button
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                className="w-full flex items-center justify-between p-4 hover:bg-muted transition-colors"
              >
                <span className="font-medium text-foreground text-left text-sm">{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ${
                    expandedFaq === faq.id ? "rotate-180" : ""
                  }`}
                />
              </button>

              {expandedFaq === faq.id && (
                <div className="px-4 pb-4 pt-0 border-t border-border">
                  <p className="text-sm text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <Card className="p-8 border border-border text-center">
            <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground text-sm">No FAQs match your search</p>
          </Card>
        )}
      </div>
    </div>
  )
}
