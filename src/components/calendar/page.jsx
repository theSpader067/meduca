"use client"

import { MedicalNavbar } from "@/components/medical-navbar"
import CalendarApp  from "./calendar-app"
export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100">
      <MedicalNavbar />

      <div className="p-8">
        <CalendarApp />
      </div>
    </div>
  )
}
