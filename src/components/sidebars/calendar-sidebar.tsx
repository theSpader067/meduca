"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Calendar, User } from "lucide-react"

const locations = [
  "Capital Regional Medical Center",
  "Capital Regional Outpatient",
  "Frozen Lava Medical Center",
  "Patient Home",
  "Red Hills Surgical Center",
  "Seminole Memorial Hospital",
  "Seminole Memorial Outpatient",
  "Tallahassee Memorial Hospital",
  "Tallahassee Memorial Outpatient",
  "Tallahassee OP Surgery Center",
  "Tallahassee Orthopedic Center",
  "Tallahassee Orthopedic Clinic",
]

const daysOfWeek = [
  { name: "Monday", short: "Mon" },
  { name: "Tuesday", short: "Tue" },
  { name: "Wednesday", short: "Wed" },
  { name: "Thursday", short: "Thu" },
  { name: "Friday", short: "Fri" },
  { name: "Saturday", short: "Sat" },
  { name: "Sunday", short: "Sun" },
]

export function CalendarSidebar() {
  return (
    <div className="w-80 bg-gradient-to-b from-slate-50 to-slate-100 border-r border-slate-200 p-6 space-y-6 overflow-y-auto">
      {/* Provider/Resource */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-slate-700 flex items-center">
            <User className="w-4 h-4 mr-2 text-teal-600" />
            Provider/Resource
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select defaultValue="kazandjian">
            <SelectTrigger className="w-full bg-white border-slate-200 focus:border-teal-500 focus:ring-teal-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="kazandjian">Kazandjian, Chantal</SelectItem>
              <SelectItem value="vondriska">Vondriska, Victor</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Locations */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-slate-700 flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-teal-600" />
            Locations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {locations.map((location, index) => (
              <div key={index} className="flex items-center space-x-3 group">
                <Checkbox
                  id={`location-${index}`}
                  defaultChecked
                  className="border-slate-300 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600 focus:ring-teal-500"
                />
                <label
                  htmlFor={`location-${index}`}
                  className="text-sm text-slate-700 cursor-pointer group-hover:text-teal-700 transition-colors flex-1"
                >
                  {location}
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Days of the Week */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-slate-700 flex items-center">
            <Calendar className="w-4 h-4 mr-2 text-teal-600" />
            Days of the Week
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3">
            {daysOfWeek.map((day, index) => (
              <div key={index} className="flex items-center space-x-3 group">
                <Checkbox
                  id={`day-${index}`}
                  defaultChecked
                  className="border-slate-300 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600 focus:ring-teal-500"
                />
                <label
                  htmlFor={`day-${index}`}
                  className="text-sm text-slate-700 cursor-pointer group-hover:text-teal-700 transition-colors flex-1 flex items-center justify-between"
                >
                  <span>{day.name}</span>
                  <span className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">{day.short}</span>
                </label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
