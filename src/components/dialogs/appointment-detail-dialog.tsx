"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronDown } from "lucide-react"
import { DialogTitle } from "@radix-ui/react-dialog"

interface AppointmentDetailDialogProps {
  appointment: {
    id: number
    name: string
    demographics: string
    time: string
    type: string
    location: string
    provider: string
    status: string
    timeAgo: string
    hasJoin?: boolean
  } | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AppointmentDetailDialog({ appointment, open, onOpenChange }: AppointmentDetailDialogProps) {
  const [activeTab, setActiveTab] = useState("visit")
  const [appointmentStatus, setAppointmentStatus] = useState("scheduled")

  if (!appointment) return null

  const formatTime = (timeString: string) => {
    // Convert "08:00 AM - 09:00 AM" format
    return timeString
  }

  const getAge = (demographics: string) => {
    // Extract age from demographics string like "7/29/1948 (77 y/o)"
    const match = demographics.match(/\((\d+) y\/o/)
    return match ? match[1] : "Unknown"
  }

  const getBirthDate = (demographics: string) => {
    // Extract birth date from demographics string
    const match = demographics.match(/(\d+\/\d+\/\d+)/)
    return match ? match[1] : "Unknown"
  }

  const getGender = (demographics: string) => {
    // Extract gender from demographics string
    if (demographics.includes("Male")) return "Male"
    if (demographics.includes("Female")) return "Female"
    return "Unknown"
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle></DialogTitle>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto p-0 [&>button]:hidden">
        {/* Header */}
        <div className="bg-gray-100 p-4 border-b">
          <div className="flex items-center justify-between mb-2">
            <div className="text-lg font-semibold text-gray-800">{formatTime(appointment.time)}</div>
            <Select value={appointmentStatus} onValueChange={setAppointmentStatus}>
              <SelectTrigger className="w-32 h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="text-sm font-medium text-blue-600">
            {appointment.name.toUpperCase()} {getBirthDate(appointment.demographics)} (
            {getAge(appointment.demographics)} y/o {getGender(appointment.demographics)})
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-white border-b rounded-none h-12">
            <TabsTrigger
              value="visit"
              className="data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-red-500 data-[state=active]:text-gray-900 rounded-none"
            >
              Visit Information
            </TabsTrigger>
            <TabsTrigger
              value="financial"
              className="data-[state=active]:bg-white data-[state=active]:border-b-2 data-[state=active]:border-red-500 data-[state=active]:text-gray-900 rounded-none"
            >
              Financial Information
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visit" className="p-4 space-y-4 mt-0">
            {/* Resources */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Resources</span>
              <span className="text-sm font-medium text-gray-900">{appointment.provider}</span>
            </div>

            {/* Appointment Mode */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Appointment Mode</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">📹 Telehealth</span>
                {appointment.hasJoin && (
                  <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white h-6 px-3 text-xs">
                    Join
                  </Button>
                )}
              </div>
            </div>

            {/* Location */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Location</span>
              <span className="text-sm font-medium text-gray-900">{appointment.location}</span>
            </div>

            {/* Visit Reason */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Visit Reason</span>
              <span className="text-sm font-medium text-gray-900">{appointment.type}</span>
            </div>

            {/* Patient Intake */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Patient Intake</span>
              <span className="text-sm font-medium text-gray-900">Not sent to patient</span>
            </div>

            {/* Balance */}
            <div className="flex justify-between items-center py-2 border-b border-gray-200">
              <span className="text-sm text-gray-600">Balance</span>
              <span className="text-sm font-medium text-gray-900">-</span>
            </div>

            {/* Insurance Section */}
            <div className="mt-6">
              <div className="text-sm font-semibold text-gray-800 mb-3">BLUE SHIELD OF FL STATE EMPLOYEES</div>

              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Effective</span>
                <span className="text-sm font-medium text-gray-900">Not Specified</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Copay</span>
                <span className="text-sm font-medium text-gray-900">$20.00</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="financial" className="p-4 space-y-4 mt-0">
            {/* Financial Information Content */}
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Insurance</span>
                <span className="text-sm font-medium text-gray-900">BLUE SHIELD OF FL STATE EMPLOYEES</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Copay Amount</span>
                <span className="text-sm font-medium text-gray-900">$20.00</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Deductible</span>
                <span className="text-sm font-medium text-gray-900">Not Specified</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Coverage Status</span>
                <span className="text-sm font-medium text-gray-900">Active</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-600">Prior Authorization</span>
                <span className="text-sm font-medium text-gray-900">Not Required</span>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Bottom Actions */}
        <div className="p-4 border-t bg-gray-50 flex justify-between items-center">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white flex items-center space-x-1">
            <span>Create Clinical Note</span>
            <ChevronDown className="w-4 h-4" />
          </Button>

          <button className="text-blue-600 hover:text-blue-700 bg-transparent hover:bg-transparent p-0 flex items-center space-x-1 border-none">
            <span>More Options</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
