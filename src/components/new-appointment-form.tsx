"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X, Info, Mail, Phone } from "lucide-react"

export default function NewAppointmentForm() {
  const [selectedPatient, setSelectedPatient] = useState({
    name: "SHAW, DONNA",
    demographics: "12/20/1954 (69 y/o Female)",
  })

  const [selectedProvider, setSelectedProvider] = useState({
    name: "Chantal Kazandjian",
    note: "Outside office hours",
  })

  const [appointmentMode, setAppointmentMode] = useState("telehealth")
  const [emailEnabled, setEmailEnabled] = useState(true)
  const [smsEnabled, setSmsEnabled] = useState(true)

  const intakeTags = [
    { name: "Basic Information", removable: true },
    { name: "Demographics", removable: true },
    { name: "Emergency Contact", removable: true },
    { name: "Financial Information", removable: true },
    { name: "Additional Information", removable: true },
    { name: "Billing", removable: true },
    { name: "Ins 2", removable: true },
  ]

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">New Appointment</h1>
          <p className="text-gray-600">Fri, Apr 26, 09:30 AM</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Details */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Patient */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Patient</Label>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                  <div>
                    <div className="font-semibold text-gray-800">{selectedPatient.name}</div>
                    <div className="text-sm text-gray-600">{selectedPatient.demographics}</div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-gray-200">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Start Date and Time */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Start</Label>
                  <Input type="date" defaultValue="2024-04-26" className="bg-white" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Time</Label>
                  <Select defaultValue="9:30">
                    <SelectTrigger className="bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9:00">9:00 AM</SelectItem>
                      <SelectItem value="9:30">9:30 AM</SelectItem>
                      <SelectItem value="10:00">10:00 AM</SelectItem>
                      <SelectItem value="10:30">10:30 AM</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Duration */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Duration</Label>
                  <div className="flex items-center space-x-2">
                    <Input type="number" defaultValue="30" className="bg-white w-20" />
                    <span className="text-sm text-gray-600">mins</span>
                  </div>
                </div>
              </div>

              {/* Repeat */}
              <div className="space-y-2">
                <Select defaultValue="no-repeat">
                  <SelectTrigger className="bg-white">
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

              {/* Appointment Mode */}
              <div className="space-y-3">
                <Label className="text-sm font-medium text-gray-700">Appointment Mode</Label>
                <RadioGroup value={appointmentMode} onValueChange={setAppointmentMode} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="office" id="office" />
                    <Label htmlFor="office" className="text-sm">
                      In Office
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="telehealth" id="telehealth" />
                    <Label htmlFor="telehealth" className="text-sm">
                      Telehealth
                    </Label>
                    <Info className="w-4 h-4 text-gray-400" />
                  </div>
                </RadioGroup>
              </div>

              {/* Service Location */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Service Location</Label>
                <Select defaultValue="frozen-lava">
                  <SelectTrigger className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="frozen-lava">Frozen Lava Medical Center</SelectItem>
                    <SelectItem value="capital-regional">Capital Regional Medical Center</SelectItem>
                    <SelectItem value="patient-home">Patient Home</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Textarea
                  placeholder="Add in a chief complaint or any note related to this appointment..."
                  className="bg-white min-h-24 resize-none"
                />
              </div>
            </CardContent>
          </Card>

          {/* Middle Column - Resources */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Provider */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Provider</Label>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                  <div>
                    <div className="font-semibold text-gray-800">{selectedProvider.name}</div>
                    <div className="text-sm text-red-600">{selectedProvider.note}</div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-gray-200">
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Right Column - Billing Details */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">Billing Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Balance */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Balance</Label>
                <div className="text-sm text-gray-600">-</div>
              </div>

              {/* Insurance Case */}
              <div className="space-y-2">
                <Label className="text-sm font-medium text-gray-700">Insurance Case</Label>
                <Select defaultValue="default">
                  <SelectTrigger className="bg-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="default">Default Case</SelectItem>
                    <SelectItem value="secondary">Secondary Case</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* CIGNA Section */}
              <div className="space-y-4">
                <div className="font-medium text-gray-800">CIGNA</div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-600">Effective</Label>
                    <div className="text-sm text-gray-800">Not Specified</div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-gray-600">Copay</Label>
                    <div className="text-sm text-gray-800">$20.00</div>
                  </div>
                </div>

                <div className="space-y-1">
                  <Label className="text-xs text-gray-600">Eligibility</Label>
                  <div className="flex items-center space-x-2">
                    <div className="text-sm text-gray-800">Eligibility not determined for 3/18/2024</div>
                    <Info className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Patient Intake Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Patient Intake</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Intake Tags */}
            <div className="flex flex-wrap gap-2">
              {intakeTags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="bg-gray-600 text-white hover:bg-gray-700">
                  {tag.name}
                  {tag.removable && <X className="w-3 h-3 ml-1 cursor-pointer" />}
                </Badge>
              ))}
              <Button variant="outline" size="sm" className="h-6 text-xs">
                +
              </Button>
            </div>

            {/* Communication Options */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox id="email" checked={emailEnabled} onCheckedChange={() => setEmailEnabled(!emailEnabled)} />
                <Label htmlFor="email" className="text-sm flex items-center space-x-1">
                  <Mail className="w-4 h-4" />
                  <span>Email to Don.Shaw@kareodemo.com</span>
                  <Info className="w-4 h-4 text-gray-400" />
                </Label>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="sms" checked={smsEnabled} onCheckedChange={() => setSmsEnabled(!smsEnabled)} />
                <Label htmlFor="sms" className="text-sm flex items-center space-x-1">
                  <Phone className="w-4 h-4" />
                  <span>Send SMS to (850) 514-1156</span>
                  <Info className="w-4 h-4 text-gray-400" />
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-start space-x-4 mt-6">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white px-6">Save Appointment</Button>
          <Button variant="outline" className="px-6">
            Cancel
          </Button>
        </div>
      </div>
    </div>
  )
}
