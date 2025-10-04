"use client"

import { ChevronLeft, ChevronRight, ChevronDown, Printer } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { OutstandingItems } from "../outstanding-items"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { useState } from "react"
import { Calendar } from "../ui/calendar"


interface DashboardSidebarProps {
  selectedDate: Date
  onDateSelect: (date: Date) => void
}


export function DashboardSidebar({ selectedDate, onDateSelect }: DashboardSidebarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      console.log("=== Calendar Date Selection ===")
      console.log("Raw date from calendar:", date)
      console.log("Date string:", date.toString())
      console.log("Date toDateString:", date.toDateString())

      // Normalize the date to avoid timezone issues
      const normalizedDate = new Date(date)
      normalizedDate.setHours(12, 0, 0, 0) // Set to noon to avoid timezone edge cases

      console.log("Normalized date:", normalizedDate)
      console.log("Calling onDateSelect with:", normalizedDate)
      console.log("=== End Calendar Debug ===")

      onDateSelect(normalizedDate)
    }
  }

  return (
    <div className="space-y-6 w-80">
      {/* Calendar */}
      <Card className="border-slate-200 shadow-sm px-auto py-1">
        <CardContent className="px-1 pb-0">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            month={currentMonth}
            onMonthChange={setCurrentMonth}
            className="rounded-md w-full border-0"
          />
        </CardContent>
      </Card>

     
      <OutstandingItems />
      

      
    </div>
  )
}
