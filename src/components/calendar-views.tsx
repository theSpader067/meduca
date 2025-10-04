"use client"

import type React from "react"

import { useState } from "react"
import { EventDialog } from "@/components/dialogs/event-dialog"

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

interface CalendarViewsProps {
  currentView: "month" | "week" | "day"
  currentDate: Date
  events: CalendarEvent[]
  onEventUpdate: (event: CalendarEvent) => void
  onEventDelete: (eventId: string) => void
}

export function CalendarViews({ currentView, currentDate, events, onEventUpdate, onEventDelete }: CalendarViewsProps) {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [draggedEvent, setDraggedEvent] = useState<CalendarEvent | null>(null)
  const [resizingEvent, setResizingEvent] = useState<{ event: CalendarEvent; direction: "start" | "end" } | null>(null)

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event)
    setDialogOpen(true)
  }

  const handleEventDragStart = (event: CalendarEvent, e: React.DragEvent) => {
    setDraggedEvent(event)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleEventDrop = (newStart: Date, e: React.DragEvent) => {
    e.preventDefault()
    if (draggedEvent) {
      const duration = draggedEvent.end.getTime() - draggedEvent.start.getTime()
      const updatedEvent = {
        ...draggedEvent,
        start: newStart,
        end: new Date(newStart.getTime() + duration),
      }
      onEventUpdate(updatedEvent)
      setDraggedEvent(null)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleEventResize = (event: CalendarEvent, newStart: Date, newEnd: Date) => {
    const updatedEvent = {
      ...event,
      start: newStart,
      end: newEnd,
    }
    onEventUpdate(updatedEvent)
  }

  if (currentView === "month") {
    return (
      <MonthView
        currentDate={currentDate}
        events={events}
        onEventClick={handleEventClick}
        onEventDragStart={handleEventDragStart}
        onEventDrop={handleEventDrop}
        onDragOver={handleDragOver}
        onEventResize={handleEventResize}
        selectedEvent={selectedEvent}
        dialogOpen={dialogOpen}
        setDialogOpen={setDialogOpen}
        onEventUpdate={onEventUpdate}
        onEventDelete={onEventDelete}
      />
    )
  } else if (currentView === "week") {
    return (
      <WeekView
        currentDate={currentDate}
        events={events}
        onEventClick={handleEventClick}
        onEventDragStart={handleEventDragStart}
        onEventDrop={handleEventDrop}
        onDragOver={handleDragOver}
        onEventResize={handleEventResize}
        selectedEvent={selectedEvent}
        dialogOpen={dialogOpen}
        setDialogOpen={setDialogOpen}
        onEventUpdate={onEventUpdate}
        onEventDelete={onEventDelete}
      />
    )
  } else {
    return (
      <DayView
        currentDate={currentDate}
        events={events}
        onEventClick={handleEventClick}
        onEventDragStart={handleEventDragStart}
        onEventDrop={handleEventDrop}
        onDragOver={handleDragOver}
        onEventResize={handleEventResize}
        selectedEvent={selectedEvent}
        dialogOpen={dialogOpen}
        setDialogOpen={setDialogOpen}
        onEventUpdate={onEventUpdate}
        onEventDelete={onEventDelete}
      />
    )
  }
}

interface ViewProps {
  currentDate: Date
  events: CalendarEvent[]
  onEventClick: (event: CalendarEvent) => void
  onEventDragStart: (event: CalendarEvent, e: React.DragEvent) => void
  onEventDrop: (newStart: Date, e: React.DragEvent) => void
  onDragOver: (e: React.DragEvent) => void
  onEventResize: (event: CalendarEvent, newStart: Date, newEnd: Date) => void
  selectedEvent: CalendarEvent | null
  dialogOpen: boolean
  setDialogOpen: (open: boolean) => void
  onEventUpdate: (event: CalendarEvent) => void
  onEventDelete: (eventId: string) => void
}

function MonthView({
  currentDate,
  events,
  onEventClick,
  onEventDragStart,
  onEventDrop,
  onDragOver,
  onEventResize,
  selectedEvent,
  dialogOpen,
  setDialogOpen,
  onEventUpdate,
  onEventDelete,
}: ViewProps) {
  const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1)
  const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
  const startOfCalendar = new Date(startOfMonth)
  startOfCalendar.setDate(startOfCalendar.getDate() - startOfCalendar.getDay())

  const days = []
  const current = new Date(startOfCalendar)

  for (let i = 0; i < 42; i++) {
    days.push(new Date(current))
    current.setDate(current.getDate() + 1)
  }

  const getEventsForDay = (day: Date) => {
    return events.filter((event) => {
      const eventStart = new Date(event.start.getFullYear(), event.start.getMonth(), event.start.getDate())
      const eventEnd = new Date(event.end.getFullYear(), event.end.getMonth(), event.end.getDate())
      const currentDay = new Date(day.getFullYear(), day.getMonth(), day.getDate())

      return currentDay >= eventStart && currentDay <= eventEnd
    })
  }

  const getEventSpan = (event: CalendarEvent, startDay: Date) => {
    const eventStart = new Date(event.start.getFullYear(), event.start.getMonth(), event.start.getDate())
    const eventEnd = new Date(event.end.getFullYear(), event.end.getMonth(), event.end.getDate())
    const daysDiff = Math.ceil((eventEnd.getTime() - eventStart.getTime()) / (1000 * 60 * 60 * 24)) + 1

    return Math.min(daysDiff, 7) // Max span within a week row
  }

  return (
    <div className="flex-1 bg-white">
      <div className="grid grid-cols-7 border-b border-slate-200">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="p-4 text-center font-semibold text-slate-700 bg-slate-50 border-r border-slate-200">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 flex-1">
        {days.map((day, index) => (
          <div
            key={index}
            className="min-h-32 border-r border-b border-slate-200 p-2 hover:bg-slate-50 transition-colors relative"
            onDrop={(e) => onEventDrop(day, e)}
            onDragOver={onDragOver}
          >
            <div
              className={`text-sm mb-2 ${
                day.getMonth() !== currentDate.getMonth() ? "text-slate-400" : "text-slate-700"
              } ${day.toDateString() === new Date().toDateString() ? "font-bold text-teal-600" : ""}`}
            >
              {day.getDate()}
            </div>

            <div className="space-y-1">
              {getEventsForDay(day).map((event) => {
                const span = getEventSpan(event, day)
                const isEventStart = event.start.toDateString() === day.toDateString()

                if (!isEventStart) return null // Only render on the first day of multi-day events

                return (
                  <div
                    key={event.id}
                    className="text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity relative group"
                    style={{
                      backgroundColor: event.color,
                      color: "white",
                      gridColumn: span > 1 ? `span ${span}` : undefined,
                      width: span > 1 ? `${span * 100}%` : undefined,
                    }}
                    onClick={() => onEventClick(event)}
                    draggable
                    onDragStart={(e) => onEventDragStart(event, e)}
                  >
                    {event.patient}
                    {span > 1 && <div className="absolute top-0 right-1 text-xs opacity-75">{span}d</div>}
                  </div>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <EventDialog
        event={selectedEvent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onEdit={onEventUpdate}
        onDelete={onEventDelete}
      />
    </div>
  )
}

function WeekView({
  currentDate,
  events,
  onEventClick,
  onEventDragStart,
  onEventDrop,
  onDragOver,
  onEventResize,
  selectedEvent,
  dialogOpen,
  setDialogOpen,
  onEventUpdate,
  onEventDelete,
}: ViewProps) {
  const startOfWeek = new Date(currentDate)
  startOfWeek.setDate(currentDate.getDate() - currentDate.getDay())

  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(startOfWeek)
    day.setDate(startOfWeek.getDate() + i)
    return day
  })

  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    return `${i.toString().padStart(2, "0")}:00`
  })

  const getEventsForDayAndTime = (day: Date) => {
    return events.filter((event) => {
      const eventDate = event.start.toDateString()
      const dayDate = day.toDateString()
      return eventDate === dayDate
    })
  }

  const getEventPosition = (event: CalendarEvent) => {
    const startHour = event.start.getHours()
    const startMinute = event.start.getMinutes()
    const endHour = event.end.getHours()
    const endMinute = event.end.getMinutes()

    const startPosition = (startHour + startMinute / 60) * 64
    const duration = (endHour + endMinute / 60 - (startHour + startMinute / 60)) * 64

    return { top: startPosition, height: Math.max(duration, 32) }
  }

  return (
    <div className="flex-1 bg-white">
      <div className="grid grid-cols-8 border-b border-slate-200">
        <div className="p-4 border-r border-slate-200"></div>
        {weekDays.map((day, index) => (
          <div key={index} className="p-4 text-center border-r border-slate-200 bg-slate-50">
            <div className="font-semibold text-slate-700">{day.toLocaleDateString("en-US", { weekday: "short" })}</div>
            <div
              className={`text-sm ${
                day.toDateString() === new Date().toDateString() ? "font-bold text-teal-600" : "text-slate-600"
              }`}
            >
              {day.getDate()}
            </div>
          </div>
        ))}
      </div>

      <div className="overflow-auto max-h-[600px]">
        <div className="grid grid-cols-8">
          <div className="border-r border-slate-200 bg-slate-50">
            {timeSlots.map((time, index) => (
              <div key={index} className="h-16 p-2 text-xs text-slate-600 border-b border-slate-100">
                {time}
              </div>
            ))}
          </div>

          {weekDays.map((day, dayIndex) => (
            <div key={dayIndex} className="border-r border-slate-200 relative">
              {timeSlots.map((time, timeIndex) => (
                <div
                  key={timeIndex}
                  className="h-16 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  onDrop={(e) => {
                    const newStart = new Date(day)
                    newStart.setHours(timeIndex, 0, 0, 0)
                    onEventDrop(newStart, e)
                  }}
                  onDragOver={onDragOver}
                />
              ))}

              {getEventsForDayAndTime(day).map((event) => {
                const position = getEventPosition(event)
                return (
                  <div
                    key={event.id}
                    className="absolute left-1 right-1 rounded p-1 text-xs text-white cursor-pointer hover:opacity-80 transition-opacity shadow-sm group"
                    style={{
                      backgroundColor: event.color,
                      top: `${position.top}px`,
                      height: `${position.height}px`,
                    }}
                    onClick={() => onEventClick(event)}
                    draggable
                    onDragStart={(e) => onEventDragStart(event, e)}
                  >
                    <div className="font-semibold truncate">{event.patient}</div>
                    <div className="opacity-90 truncate">{event.type}</div>

                    {/* Resize handles */}
                    <div
                      className="absolute top-0 left-0 right-0 h-1 cursor-n-resize opacity-0 group-hover:opacity-100 bg-white/30"
                      onMouseDown={(e) => {
                        e.stopPropagation()
                        // Handle resize start
                      }}
                    />
                    <div
                      className="absolute bottom-0 left-0 right-0 h-1 cursor-s-resize opacity-0 group-hover:opacity-100 bg-white/30"
                      onMouseDown={(e) => {
                        e.stopPropagation()
                        // Handle resize end
                      }}
                    />
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      <EventDialog
        event={selectedEvent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onEdit={onEventUpdate}
        onDelete={onEventDelete}
      />
    </div>
  )
}

function DayView({
  currentDate,
  events,
  onEventClick,
  onEventDragStart,
  onEventDrop,
  onDragOver,
  onEventResize,
  selectedEvent,
  dialogOpen,
  setDialogOpen,
  onEventUpdate,
  onEventDelete,
}: ViewProps) {
  const timeSlots = Array.from({ length: 24 }, (_, i) => {
    return `${i.toString().padStart(2, "0")}:00`
  })

  const getEventsForDay = () => {
    return events.filter((event) => event.start.toDateString() === currentDate.toDateString())
  }

  const getEventPosition = (event: CalendarEvent) => {
    const startHour = event.start.getHours()
    const startMinute = event.start.getMinutes()
    const endHour = event.end.getHours()
    const endMinute = event.end.getMinutes()

    const startPosition = (startHour + startMinute / 60) * 64
    const duration = (endHour + endMinute / 60 - (startHour + startMinute / 60)) * 64

    return { top: startPosition, height: Math.max(duration, 32) }
  }

  return (
    <div className="flex-1 bg-white">
      <div className="border-b border-slate-200 p-4 bg-slate-50">
        <h2 className="font-semibold text-slate-700">
          {currentDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </h2>
      </div>

      <div className="overflow-auto max-h-[600px]">
        <div className="grid grid-cols-2">
          <div className="border-r border-slate-200 bg-slate-50">
            {timeSlots.map((time, index) => (
              <div key={index} className="h-16 p-4 text-sm text-slate-600 border-b border-slate-100">
                {time}
              </div>
            ))}
          </div>

          <div className="relative">
            {timeSlots.map((time, timeIndex) => (
              <div
                key={timeIndex}
                className="h-16 border-b border-slate-100 hover:bg-slate-50 transition-colors"
                onDrop={(e) => {
                  const newStart = new Date(currentDate)
                  newStart.setHours(timeIndex, 0, 0, 0)
                  onEventDrop(newStart, e)
                }}
                onDragOver={onDragOver}
              />
            ))}

            {getEventsForDay().map((event) => {
              const position = getEventPosition(event)
              return (
                <div
                  key={event.id}
                  className="absolute left-2 right-2 rounded p-2 text-sm text-white cursor-pointer hover:opacity-80 transition-opacity shadow-sm group"
                  style={{
                    backgroundColor: event.color,
                    top: `${position.top}px`,
                    height: `${position.height}px`,
                  }}
                  onClick={() => onEventClick(event)}
                  draggable
                  onDragStart={(e) => onEventDragStart(event, e)}
                >
                  <div className="font-semibold">{event.patient}</div>
                  <div className="opacity-90">{event.type}</div>
                  <div className="text-xs opacity-75">{event.location}</div>

                  {/* Resize handles */}
                  <div
                    className="absolute top-0 left-0 right-0 h-2 cursor-n-resize opacity-0 group-hover:opacity-100 bg-white/30"
                    onMouseDown={(e) => {
                      e.stopPropagation()
                      // Handle resize start
                    }}
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 h-2 cursor-s-resize opacity-0 group-hover:opacity-100 bg-white/30"
                    onMouseDown={(e) => {
                      e.stopPropagation()
                      // Handle resize end
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <EventDialog
        event={selectedEvent}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onEdit={onEventUpdate}
        onDelete={onEventDelete}
      />
    </div>
  )
}
