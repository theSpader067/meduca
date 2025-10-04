"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, X, Info, ChevronDown, Search, Check } from "lucide-react"
import { toast } from "sonner"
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

interface Patient {
  id: string
  name: string
  demographics: string
  phone?: string
  email?: string
}

interface CreateAppointmentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreateEvent: (event: Omit<CalendarEvent, "id">) => void
  initialDate: Date
}

// Mock patient data
const mockPatients: Patient[] = [
  {
    id: "1",
    name: "SHAW, DONNA",
    demographics: "12/20/1954 (69 y/o Female)",
    phone: "(850) 514-1156",
    email: "Don.Shaw@kareodemo.com",
  },
  {
    id: "2",
    name: "FALKNER, DON",
    demographics: "7/29/1948 (77 y/o Male)",
    phone: "(555) 123-4567",
    email: "don.falkner@email.com",
  },
  {
    id: "3",
    name: "SANDERS, DAVIS",
    demographics: "11/22/1986 (37 y/o Male)",
    phone: "(555) 987-6543",
    email: "davis.sanders@email.com",
  },
  {
    id: "4",
    name: "FERGUSON, MALIA",
    demographics: "11/22/1986 (37 y/o Female)",
    phone: "(555) 456-7890",
    email: "malia.ferguson@email.com",
  },
  {
    id: "5",
    name: "SANDERS, COLLEEN",
    demographics: "9/20/1963 (60 y/o Female)",
    phone: "(555) 321-9876",
    email: "colleen.sanders@email.com",
  },
]

// Predefined intake tags
const availableIntakeTags = [
  "Basic Information",
  "Demographics",
  "Emergency Contact",
  "Financial Information",
  "Additional Information",
  "Billing",
  "Insurance Primary",
  "Insurance Secondary",
  "Medical History",
  "Allergies",
  "Medications",
  "Family History",
  "Social History",
  "Review of Systems",
  "Physical Exam",
  "Assessment",
  "Plan",
  "Follow-up",
  "Referrals",
  "Lab Orders",
]

export function CreateAppointmentDialog({
  open,
  onOpenChange,
  onCreateEvent,
  initialDate,
}: CreateAppointmentDialogProps) {
  
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [patientSearch, setPatientSearch] = useState("")
  const [showPatientDropdown, setShowPatientDropdown] = useState(false)
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([])
  const patientInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    date: initialDate || new Date(2024, 3, 26),
    startTime: "9:00",
    duration: "30",
    repeat: "no-repeat",
    appointmentMode: "telehealth",
    location: "Frozen Lava Medical Center",
    notes: "",
    emailEnabled: true,
    smsEnabled: true,
  })

  const [intakeTagsExpanded, setIntakeTagsExpanded] = useState(true)
  const [selectedIntakeTags, setSelectedIntakeTags] = useState([
    "Basic Information",
    "Demographics",
    "Emergency Contact",
    "Financial Information",
    "Additional Information",
    "Billing",
    "Insurance Primary",
  ])

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2) + 6
    const minute = (i % 2) * 30
    const time24 = `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
    const hour12 = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour
    const ampm = hour >= 12 ? "PM" : "AM"
    const time12 = `${hour12}:${minute.toString().padStart(2, "0")} ${ampm}`
    return { value: time24, label: time12 }
  })

  const locations = [
    "Frozen Lava Medical Center",
    "Capital Regional Medical Center",
    "Patient Home",
    "Telehealth",
    "Red Hills Surgical Center",
    "Seminole Memorial Hospital",
  ]

  // Handle patient search
  useEffect(() => {
    if (patientSearch.trim()) {
      const filtered = mockPatients.filter((patient) =>
        patient.name.toLowerCase().includes(patientSearch.toLowerCase()),
      )
      setFilteredPatients(filtered)
      setShowPatientDropdown(true)
    } else {
      setFilteredPatients([])
      setShowPatientDropdown(false)
    }
  }, [patientSearch])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (patientInputRef.current && !patientInputRef.current.contains(event.target as Node)) {
        setShowPatientDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedPatient) {
        toast("Event has been created", {
            description: "Sunday, December 03, 2023 at 9:00 AM",
            action: {
              label: "Undo",
              onClick: () => console.log("Undo"),
            },
          })
      return
    }

    const [startHour, startMinute] = formData.startTime.split(":").map(Number)
    const durationMinutes = Number.parseInt(formData.duration)

    const start = new Date(formData.date)
    start.setHours(startHour, startMinute, 0, 0)

    const end = new Date(start)
    end.setMinutes(end.getMinutes() + durationMinutes)

    const newEvent: Omit<CalendarEvent, "id"> = {
      title: `${selectedPatient.name} - Appointment`,
      patient: selectedPatient.name,
      type: "Appointment",
      start,
      end,
      location: formData.location,
      provider: "Chantal Kazandjian",
      status: "scheduled",
      color: "#0d9488",
      phone: selectedPatient.phone,
      email: selectedPatient.email,
      notes: formData.notes || undefined,
    }

    onCreateEvent(newEvent)
    onOpenChange(false)

    // Show success toast
    toast("Event has been created", {
        description: "Sunday, December 03, 2023 at 9:00 AM",
        action: {
          label: "Undo",
          onClick: () => console.log("Undo"),
        },
      })

    // Reset form
    setSelectedPatient(null)
    setPatientSearch("")
    setFormData({
      date: initialDate || new Date(2024, 3, 26),
      startTime: "9:00",
      duration: "30",
      repeat: "no-repeat",
      appointmentMode: "telehealth",
      location: "Frozen Lava Medical Center",
      notes: "",
      emailEnabled: true,
      smsEnabled: true,
    })
    setSelectedIntakeTags([
      "Basic Information",
      "Demographics",
      "Emergency Contact",
      "Financial Information",
      "Additional Information",
      "Billing",
      "Insurance Primary",
    ])
  }

  const selectPatient = (patient: Patient) => {
    setSelectedPatient(patient)
    setPatientSearch("")
    setShowPatientDropdown(false)
  }

  const removePatient = () => {
    setSelectedPatient(null)
    setPatientSearch("")
  }

  const toggleIntakeTag = (tagName: string) => {
    if (selectedIntakeTags.includes(tagName)) {
      setSelectedIntakeTags(selectedIntakeTags.filter((tag) => tag !== tagName))
    } else {
      setSelectedIntakeTags([...selectedIntakeTags, tagName])
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="min-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold">New Appointment</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Search/Selection */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Patient</Label>
            {selectedPatient ? (
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                <div>
                  <div className="font-semibold text-gray-800">{selectedPatient.name}</div>
                  <div className="text-sm text-gray-600">{selectedPatient.demographics}</div>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 hover:bg-gray-200"
                  onClick={removePatient}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <div className="relative" ref={patientInputRef}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search for a patient..."
                    value={patientSearch}
                    onChange={(e) => setPatientSearch(e.target.value)}
                    className="pl-10"
                    onFocus={() => patientSearch && setShowPatientDropdown(true)}
                  />
                </div>
                {showPatientDropdown && filteredPatients.length > 0 && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredPatients.map((patient) => (
                      <div
                        key={patient.id}
                        className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        onClick={() => selectPatient(patient)}
                      >
                        <div className="font-semibold text-gray-800">{patient.name}</div>
                        <div className="text-sm text-gray-600">{patient.demographics}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Start Date, Time, and Duration - all inline */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Start</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.date.toLocaleDateString("en-US", {
                      month: "2-digit",
                      day: "2-digit",
                      year: "numeric",
                    })}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => date && setFormData({ ...formData, date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2 w-full">
              <Label className="text-sm font-medium text-gray-700">Time</Label>
              <Select
                onValueChange={(value) => setFormData({ ...formData, startTime: value })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time.value} value={time.value}>
                      {time.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Duration</Label>
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="flex-1"
                  min="15"
                  step="15"
                />
                <span className="text-sm text-gray-600">mins</span>
              </div>
            </div>
          </div>

          {/* Repeat */}
          <div className="space-y-2">
            <Select value={formData.repeat} onValueChange={(value) => setFormData({ ...formData, repeat: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no-repeat">Does not repeat</SelectItem>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Add in a chief complaint or any note related to this appointment..."
              className="min-h-20 resize-none"
            />
          </div>

          {/* Patient Intake */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-gray-700">Patient Intake</Label>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setIntakeTagsExpanded(!intakeTagsExpanded)}
                className="h-6 w-6 p-0"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${intakeTagsExpanded ? "rotate-180" : ""}`} />
              </Button>
            </div>

            {intakeTagsExpanded && (
              <div className="space-y-3">
                {/* Selected Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedIntakeTags.map((tagName, index) => (
                    <Badge key={index} variant="secondary" className="bg-gray-600 text-white hover:bg-gray-700">
                      {tagName}
                      <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => toggleIntakeTag(tagName)} />
                    </Badge>
                  ))}
                </div>

                {/* Available Tags Selector */}
                <div className="border rounded-lg p-3 max-h-40 overflow-y-auto">
                  <div className="text-xs font-medium text-gray-600 mb-2">Available Tags:</div>
                  <div className="grid grid-cols-1 gap-1">
                    {availableIntakeTags.map((tagName) => (
                      <div
                        key={tagName}
                        className={`flex items-center justify-between p-2 rounded cursor-pointer transition-colors ${
                          selectedIntakeTags.includes(tagName) ? "bg-teal-50 text-teal-700" : "hover:bg-gray-50"
                        }`}
                        onClick={() => toggleIntakeTag(tagName)}
                      >
                        <span className="text-sm">{tagName}</span>
                        {selectedIntakeTags.includes(tagName) && <Check className="w-4 h-4 text-teal-600" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Communication Options */}
            {selectedPatient && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="email"
                    checked={formData.emailEnabled}
                    onCheckedChange={(checked) => setFormData({ ...formData, emailEnabled: !!checked })}
                  />
                  <Label htmlFor="email" className="text-sm flex items-center space-x-1">
                    <span>Email to {selectedPatient.email}</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sms"
                    checked={formData.smsEnabled}
                    onCheckedChange={(checked) => setFormData({ ...formData, smsEnabled: !!checked })}
                  />
                  <Label htmlFor="sms" className="text-sm flex items-center space-x-1">
                    <span>Send SMS to {selectedPatient.phone}</span>
                    <Info className="w-4 h-4 text-gray-400" />
                  </Label>
                </div>
              </div>
            )}
          </div>

          <DialogFooter className="flex space-x-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1 bg-teal-600 hover:bg-teal-700">
              Save Appointment
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
