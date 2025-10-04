"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare } from "lucide-react"

interface MessagePatientDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  patientName: string
  patientEmail: string
}

export function MessagePatientDialog({ open, onOpenChange, patientName, patientEmail }: MessagePatientDialogProps) {
  const [messageData, setMessageData] = useState({
    subject: "",
    message: "",
    priority: "normal",
    sendCopy: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // In a real app, this would send the message
    console.log("Sending message:", {
      to: patientEmail,
      ...messageData,
    })

    // Reset form
    setMessageData({
      subject: "",
      message: "",
      priority: "normal",
      sendCopy: false,
    })

    onOpenChange(false)

    // Show success message (in a real app, this would be a toast notification)
    alert(`Message sent to ${patientName}`)
  }

  const handleCancel = () => {
    setMessageData({
      subject: "",
      message: "",
      priority: "normal",
      sendCopy: false,
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-teal-600" />
            Send Message to Patient
          </DialogTitle>
          <DialogDescription>
            Send a secure message to {patientName} ({patientEmail})
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              value={messageData.subject}
              onChange={(e) => setMessageData((prev) => ({ ...prev, subject: e.target.value }))}
              placeholder="Enter message subject"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={messageData.priority}
              onValueChange={(value) => setMessageData((prev) => ({ ...prev, priority: value }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={messageData.message}
              onChange={(e) => setMessageData((prev) => ({ ...prev, message: e.target.value }))}
              placeholder="Type your message here..."
              className="min-h-[120px]"
              required
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <strong>Note:</strong> This message will be sent through the secure patient portal. The patient will
              receive an email notification and can respond through their portal account.
            </p>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
              Send Message
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
