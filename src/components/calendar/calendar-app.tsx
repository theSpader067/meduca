"use client"

import { useState } from "react"
import { CalendarHeader } from "@/components/calendar-header"
import { DashboardSidebar } from "@/components/sidebars/dashboard-sidebar"
import { CalendarViews } from "@/components/calendar-views"
import { CreateAppointmentDialog } from "@/components/dialogs/create-appointment-dialog"
import { CalendarSidebar } from "@/components/sidebars/calendar-sidebar"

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

const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Falkner, Don - Counseling",
    patient: "Falkner, Don",
    type: "Counseling",
    start: new Date(2024, 3, 26, 8, 30),
    end: new Date(2024, 3, 26, 10, 0), // Extended to 1.5 hours
    location: "Frozen Lava Medical Center",
    provider: "Chantal Kazandjian",
    status: "scheduled",
    color: "#0d9488",
    phone: "(555) 123-4567",
    email: "don.falkner@email.com",
    notes: "Extended counseling session - patient prefers morning appointments",
  },
  {
    id: "2",
    title: "Sanders, Davis - CV Brief",
    patient: "Sanders, Davis",
    type: "CV - Brief",
    start: new Date(2024, 3, 26, 9, 30),
    end: new Date(2024, 3, 26, 10, 15), // Extended to 45 minutes
    location: "Frozen Lava Medical Center",
    provider: "Victor Vondriska",
    status: "scheduled",
    color: "#0d9488",
    phone: "(555) 987-6543",
    notes: "Follow-up cardiovascular consultation with extended time",
  },
  {
    id: "3",
    title: "Shaw, Donna - Multi-day Treatment",
    patient: "Shaw, Donna",
    type: "Multi-day Treatment",
    start: new Date(2024, 3, 25, 10, 0),
    end: new Date(2024, 3, 27, 16, 0), // 3-day treatment
    location: "Frozen Lava Medical Center",
    provider: "Chantal Kazandjian",
    status: "in-progress",
    color: "#0d9488",
    phone: "(555) 456-7890",
    email: "donna.shaw@email.com",
    notes: "Multi-day intensive treatment program",
  },
  {
    id: "4",
    title: "Sanders - Follow-up",
    patient: "Sanders",
    type: "Follow-up",
    start: new Date(2024, 3, 25, 12, 0),
    end: new Date(2024, 3, 25, 13, 30), // Extended to 1.5 hours
    location: "Frozen Lava Medical Center",
    provider: "Victor Vondriska",
    status: "completed",
    color: "#64748b",
    notes: "Extended follow-up appointment with comprehensive review",
  },
]

export default function CalendarApp() {
  const [currentView, setCurrentView] = useState<"month" | "week" | "day">("week")
  const [currentDate, setCurrentDate] = useState(new Date(2024, 3, 25)) // April 25, 2024
  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents)
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  const handleEventUpdate = (updatedEvent: CalendarEvent) => {
    setEvents(events.map((event) => (event.id === updatedEvent.id ? updatedEvent : event)))
  }

  const handleEventDelete = (eventId: string) => {
    setEvents(events.filter((event) => event.id !== eventId))
  }

  const handleCreateEvent = (newEvent: Omit<CalendarEvent, "id">) => {
    const eventWithId = {
      ...newEvent,
      id: Date.now().toString(),
    }
    setEvents([...events, eventWithId])
  }

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      <CalendarHeader
        currentView={currentView}
        onViewChange={setCurrentView}
        currentDate={currentDate}
        onDateChange={setCurrentDate}
        onCreateAppointment={() => setCreateDialogOpen(true)}
      />

      <div className="flex flex-1 overflow-hidden">
        <CalendarSidebar />
        <CalendarViews
          currentView={currentView}
          currentDate={currentDate}
          events={events}
          onEventUpdate={handleEventUpdate}
          onEventDelete={handleEventDelete}
        />
      </div>

      <CreateAppointmentDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        onCreateEvent={handleCreateEvent}
        initialDate={currentDate}
      />
    </div>
  )
}
