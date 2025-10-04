"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Clock, MapPin, User, Phone, Mail } from "lucide-react"

interface CalendarEvent {
  id: string
  title: string
  patient: string
  type: string
  start: Date
  end: Date
  location: string
  provider: string
  status: "scheduled" | "in-progress" | "completed" | "cancelled"
  color: string
  phone?: string
  email?: string
  notes?: string
}

interface EventDialogProps {
  event: CalendarEvent | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onEdit: (event: CalendarEvent) => void
  onDelete: (eventId: string) => void
}

export function EventDialog({ event, open, onOpenChange, onEdit, onDelete }: EventDialogProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedEvent, setEditedEvent] = useState<CalendarEvent | null>(null)

  useEffect(() => {
    if (event) {
      setEditedEvent({ ...event })
      setIsEditing(false)
    }
  }, [event])

  if (!event || !editedEvent) return null

  const appointmentTypes = [
    "Counseling",
    "CV - Brief",
    "Physical Exam",
    "Follow-up",
    "Consultation",
    "Telehealth",
    "Annual Physical",
    "Ext Follow-up Visit",
    "Multi-day Treatment",
  ]

  const providers = ["Chantal Kazandjian", "Victor Vondriska"]

  const locations = [
    "Frozen Lava Medical Center",
    "Capital Regional Medical Center",
    "Patient Home",
    "Telehealth",
    "Red Hills Surgical Center",
    "Seminole Memorial Hospital",
  ]

  const statusOptions = [
    { value: "scheduled", label: "Scheduled", color: "bg-blue-100 text-blue-800" },
    { value: "in-progress", label: "In Progress", color: "bg-yellow-100 text-yellow-800" },
    { value: "completed", label: "Completed", color: "bg-green-100 text-green-800" },
    { value: "cancelled", label: "Cancelled", color: "bg-red-100 text-red-800" },
  ]

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2) + 6 // Start from 6 AM
    const minute = (i % 2) * 30
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
  })

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getStatusColor = (status: string) => {
    const statusOption = statusOptions.find((s) => s.value === status)
    return statusOption?.color || "bg-gray-100 text-gray-800"
  }

  const handleSave = () => {
    if (editedEvent) {
      onEdit(editedEvent)
      setIsEditing(false)
      onOpenChange(false)
    }
  }

  const handleCancel = () => {
    setEditedEvent({ ...event })
    setIsEditing(false)
  }

  const handleDateChange = (newDate: Date | undefined) => {
    if (newDate && editedEvent) {
      const newStart = new Date(newDate)
      newStart.setHours(editedEvent.start.getHours(), editedEvent.start.getMinutes())

      const duration = editedEvent.end.getTime() - editedEvent.start.getTime()
      const newEnd = new Date(newStart.getTime() + duration)

      setEditedEvent({
        ...editedEvent,
        start: newStart,
        end: newEnd,
      })
    }
  }

  const handleTimeChange = (timeType: "start" | "end", timeValue: string) => {
    if (editedEvent) {
      const [hours, minutes] = timeValue.split(":").map(Number)
      const newDate = timeType === "start" ? new Date(editedEvent.start) : new Date(editedEvent.end)
      newDate.setHours(hours, minutes, 0, 0)

      if (timeType === "start") {
        // If start time changes, adjust end time to maintain duration if needed
        const currentDuration = editedEvent.end.getTime() - editedEvent.start.getTime()
        const newEnd = new Date(newDate.getTime() + currentDuration)
        setEditedEvent({
          ...editedEvent,
          start: newDate,
          end: newEnd,
        })
      } else {
        setEditedEvent({
          ...editedEvent,
          end: newDate,
        })
      }
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: editedEvent.color }}></div>
            <span>{isEditing ? "Edit Appointment" : editedEvent.patient}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Patient Name */}
          <div className="space-y-2">
            <Label htmlFor="patient">Patient Name</Label>
            {isEditing ? (
              <Input
                id="patient"
                value={editedEvent.patient}
                onChange={(e) => setEditedEvent({ ...editedEvent, patient: e.target.value })}
                placeholder="Enter patient name"
              />
            ) : (
              <div className="flex items-center space-x-3">
                <User className="w-4 h-4 text-slate-500" />
                <div>
                  <div className="text-sm font-medium">{editedEvent.patient}</div>
                  <div className="text-xs text-slate-500">Patient</div>
                </div>
              </div>
            )}
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            {isEditing ? (
              <Select
                value={editedEvent.status}
                onValueChange={(value: "scheduled" | "in-progress" | "completed" | "cancelled") =>
                  setEditedEvent({ ...editedEvent, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      <div className="flex items-center space-x-2">
                        <Badge className={status.color}>{status.label}</Badge>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">Status</span>
                <Badge className={getStatusColor(editedEvent.status)}>
                  {editedEvent.status.charAt(0).toUpperCase() + editedEvent.status.slice(1)}
                </Badge>
              </div>
            )}
          </div>

          {/* Date and Time */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Date</Label>
              {isEditing ? (
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formatDate(editedEvent.start)}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar mode="single" selected={editedEvent.start} onSelect={handleDateChange} initialFocus />
                  </PopoverContent>
                </Popover>
              ) : (
                <div className="flex items-center space-x-3">
                  <CalendarIcon className="w-4 h-4 text-slate-500" />
                  <div>
                    <div className="text-sm font-medium">{formatDate(editedEvent.start)}</div>
                    <div className="text-xs text-slate-500">
                      {formatTime(editedEvent.start)} - {formatTime(editedEvent.end)}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {isEditing && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startTime">Start Time</Label>
                  <Select
                    value={`${editedEvent.start.getHours().toString().padStart(2, "0")}:${editedEvent.start.getMinutes().toString().padStart(2, "0")}`}
                    onValueChange={(value) => handleTimeChange("start", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endTime">End Time</Label>
                  <Select
                    value={`${editedEvent.end.getHours().toString().padStart(2, "0")}:${editedEvent.end.getMinutes().toString().padStart(2, "0")}`}
                    onValueChange={(value) => handleTimeChange("end", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((time) => (
                        <SelectItem key={time} value={time}>
                          {time}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          {/* Appointment Type */}
          <div className="space-y-2">
            <Label htmlFor="type">Appointment Type</Label>
            {isEditing ? (
              <Select
                value={editedEvent.type}
                onValueChange={(value) => setEditedEvent({ ...editedEvent, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {appointmentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="flex items-center space-x-3">
                <Clock className="w-4 h-4 text-slate-500" />
                <div>
                  <div className="text-sm font-medium">{editedEvent.type}</div>
                  <div className="text-xs text-slate-500">Appointment Type</div>
                </div>
              </div>
            )}
          </div>

          {/* Provider */}
          <div className="space-y-2">
            <Label htmlFor="provider">Provider</Label>
            {isEditing ? (
              <Select
                value={editedEvent.provider}
                onValueChange={(value) => setEditedEvent({ ...editedEvent, provider: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {providers.map((provider) => (
                    <SelectItem key={provider} value={provider}>
                      {provider}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="flex items-center space-x-3">
                <User className="w-4 h-4 text-slate-500" />
                <div>
                  <div className="text-sm font-medium">{editedEvent.provider}</div>
                  <div className="text-xs text-slate-500">Provider</div>
                </div>
              </div>
            )}
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            {isEditing ? (
              <Select
                value={editedEvent.location}
                onValueChange={(value) => setEditedEvent({ ...editedEvent, location: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-slate-500" />
                <div>
                  <div className="text-sm font-medium">{editedEvent.location}</div>
                  <div className="text-xs text-slate-500">Location</div>
                </div>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              {isEditing ? (
                <Input
                  id="phone"
                  value={editedEvent.phone || ""}
                  onChange={(e) => setEditedEvent({ ...editedEvent, phone: e.target.value })}
                  placeholder="(555) 123-4567"
                />
              ) : (
                editedEvent.phone && (
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-slate-500" />
                    <div>
                      <div className="text-sm font-medium">{editedEvent.phone}</div>
                      <div className="text-xs text-slate-500">Phone</div>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              {isEditing ? (
                <Input
                  id="email"
                  type="email"
                  value={editedEvent.email || ""}
                  onChange={(e) => setEditedEvent({ ...editedEvent, email: e.target.value })}
                  placeholder="patient@email.com"
                />
              ) : (
                editedEvent.email && (
                  <div className="flex items-center space-x-3">
                    <Mail className="w-4 h-4 text-slate-500" />
                    <div>
                      <div className="text-sm font-medium">{editedEvent.email}</div>
                      <div className="text-xs text-slate-500">Email</div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            {isEditing ? (
              <Textarea
                id="notes"
                value={editedEvent.notes || ""}
                onChange={(e) => setEditedEvent({ ...editedEvent, notes: e.target.value })}
                placeholder="Additional notes or special instructions..."
                rows={4}
                className="resize-none"
              />
            ) : (
              editedEvent.notes && (
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-xs font-medium text-slate-600 mb-1">Notes</div>
                  <div className="text-sm text-slate-700 whitespace-pre-wrap">{editedEvent.notes}</div>
                </div>
              )
            )}
          </div>
        </div>

        <DialogFooter className="flex space-x-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={handleCancel} className="flex-1">
                Cancel
              </Button>
              <Button onClick={handleSave} className="flex-1 bg-teal-600 hover:bg-teal-700">
                Save Appointment
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setIsEditing(true)} className="flex-1">
                Edit Appointment
              </Button>
              <Button variant="destructive" onClick={() => onDelete(event.id)} className="flex-1">
                Cancel Appointment
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
