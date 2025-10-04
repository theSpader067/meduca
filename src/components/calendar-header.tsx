"use client"

import { Button } from "@/components/ui/button"
import { Settings, ChevronLeft, ChevronRight, Plus } from "lucide-react"

interface CalendarHeaderProps {
  currentView: "month" | "week" | "day"
  onViewChange: (view: "month" | "week" | "day") => void
  currentDate: Date
  onDateChange: (date: Date) => void
  onCreateAppointment: () => void
}

export function CalendarHeader({
  currentView,
  onViewChange,
  currentDate,
  onDateChange,
  onCreateAppointment,
}: CalendarHeaderProps) {
  const formatDateRange = () => {
    if (currentView === "month") {
      return currentDate.toLocaleDateString("en-US", { month: "long", year: "numeric" })
    } else if (currentView === "week") {
      const startOfWeek = new Date(currentDate)
      startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 6)
      return `${startOfWeek.toLocaleDateString("en-US", { month: "short", day: "numeric" })} - ${endOfWeek.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
    } else {
      return currentDate.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
    }
  }

  const navigateDate = (direction: "prev" | "next") => {
    const newDate = new Date(currentDate)
    if (currentView === "month") {
      newDate.setMonth(currentDate.getMonth() + (direction === "next" ? 1 : -1))
    } else if (currentView === "week") {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 7 : -7))
    } else {
      newDate.setDate(currentDate.getDate() + (direction === "next" ? 1 : -1))
    }
    onDateChange(newDate)
  }

  return (
    <div className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h1 className="text-2xl font-bold text-slate-800">Calendar</h1>

          <div className="flex items-center bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-none border-r border-slate-200 hover:bg-slate-50 ${currentView === "month" ? "bg-teal-600 text-white hover:bg-teal-700" : ""}`}
              onClick={() => onViewChange("month")}
            >
              Month
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-none border-r border-slate-200 hover:bg-slate-50 ${currentView === "week" ? "bg-teal-600 text-white hover:bg-teal-700" : ""}`}
              onClick={() => onViewChange("week")}
            >
              Week
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className={`rounded-none hover:bg-slate-50 ${currentView === "day" ? "bg-teal-600 text-white hover:bg-teal-700" : ""}`}
              onClick={() => onViewChange("day")}
            >
              Day
            </Button>
          </div>

          <Button variant="ghost" size="sm" className="text-slate-600 hover:text-teal-600 hover:bg-teal-50">
            <Settings className="w-4 h-4 mr-2" />
            Calendar Settings
          </Button>
        </div>

        <div className="flex items-center space-x-3">
          <Button onClick={onCreateAppointment} className="bg-teal-600 hover:bg-teal-700 text-white shadow-sm">
            <Plus className="w-4 h-4 mr-2" />
            Create Appointment
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-slate-600">Current {currentView}</span>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-teal-50 hover:text-teal-600"
              onClick={() => navigateDate("prev")}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-teal-50 hover:text-teal-600"
              onClick={() => navigateDate("next")}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
          <span className="font-semibold text-slate-800">{formatDateRange()}</span>
          <div className="w-4 h-4 bg-teal-500 rounded-full shadow-sm"></div>
        </div>
      </div>
    </div>
  )
}
