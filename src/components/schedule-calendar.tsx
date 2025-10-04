"use client"

import { useEffect, useRef } from "react"

// Mock schedule-x implementation since we can't install external packages
// In a real app, you would: npm install @schedule-x/calendar @schedule-x/theme-default

interface CalendarEvent {
  id: string
  title: string
  start: string
  end: string
  color?: string
}

const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Falkner, Don - Counseling",
    start: "2024-04-26T08:30:00",
    end: "2024-04-26T09:00:00",
    color: "#0d9488",
  },
  {
    id: "2",
    title: "Sanders, Davis - CV Brief",
    start: "2024-04-26T09:30:00",
    end: "2024-04-26T09:45:00",
    color: "#0d9488",
  },
  {
    id: "3",
    title: "Shaw, Donna - Counseling",
    start: "2024-04-26T10:00:00",
    end: "2024-04-26T10:30:00",
    color: "#0d9488",
  },
  {
    id: "4",
    title: "Sanders - Follow-up",
    start: "2024-04-25T12:00:00",
    end: "2024-04-25T12:15:00",
    color: "#64748b",
  },
]

export function ScheduleCalendar() {
  const calendarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // This would be the actual schedule-x initialization
    // const calendar = createCalendar({
    //   views: [createViewWeek()],
    //   events: mockEvents,
    //   selectedDate: '2024-04-25'
    // })
    // calendar.render(calendarRef.current)
  }, [])

  // Mock calendar implementation for demonstration
  const timeSlots = Array.from({ length: 17 }, (_, i) => {
    const hour = Math.floor(8 + i * 0.25)
    const minute = (i * 15) % 60
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
  })

  const weekDays = [
    { day: "Mon Apr 22", date: "22" },
    { day: "Tue Apr 23", date: "23" },
    { day: "Wed Apr 24", date: "24" },
    { day: "Thu Apr 25", date: "25" },
    { day: "Fri Apr 26", date: "26" },
    { day: "Sat Apr 27", date: "27" },
    { day: "Sun Apr 28", date: "28" },
  ]

  return (
    <div ref={calendarRef} className="flex-1 bg-white">
      {/* Header with days */}
      <div className="grid grid-cols-8 border-b border-slate-200 bg-slate-50">
        <div className="p-4 border-r border-slate-200"></div>
        {weekDays.map((day, index) => (
          <div key={index} className="p-4 text-center border-r border-slate-200">
            <div className="text-sm font-semibold text-slate-700">{day.day}</div>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="relative overflow-auto">
        <div className="grid grid-cols-8 min-h-[600px]">
          {/* Time column */}
          <div className="border-r border-slate-200 bg-slate-50">
            {timeSlots.map((time, index) => (
              <div key={index} className="h-16 p-3 text-xs text-slate-600 border-b border-slate-100 flex items-start">
                {index % 4 === 0 && time}
              </div>
            ))}
          </div>

          {/* Calendar columns */}
          {weekDays.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className="border-r border-slate-200 relative bg-white hover:bg-slate-50/50 transition-colors"
            >
              {timeSlots.map((time, timeIndex) => (
                <div key={timeIndex} className="h-16 border-b border-slate-100"></div>
              ))}

              {/* Mock appointments */}
              {dayIndex === 4 && ( // Friday
                <>
                  <div className="absolute left-1 right-1 top-8 h-12 bg-teal-500 rounded-lg p-2 text-white shadow-sm">
                    <div className="text-xs font-semibold">Falkner, Don</div>
                    <div className="text-xs opacity-90">Counseling</div>
                    <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
                  </div>
                  <div className="absolute left-1 right-1 top-24 h-8 bg-teal-500 rounded-lg p-2 text-white shadow-sm">
                    <div className="text-xs font-semibold">Sanders, Davis</div>
                    <div className="text-xs opacity-90">CV - Brief</div>
                    <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
                  </div>
                  <div className="absolute left-1 right-1 top-32 h-12 bg-teal-500 rounded-lg p-2 text-white shadow-sm">
                    <div className="text-xs font-semibold">Shaw, Donna</div>
                    <div className="text-xs opacity-90">Counseling</div>
                    <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
                  </div>
                </>
              )}

              {dayIndex === 3 && ( // Thursday
                <div className="absolute left-1 right-1 top-64 h-8 bg-slate-400 rounded-lg p-2 text-white shadow-sm">
                  <div className="text-xs font-semibold">Sanders</div>
                  <div className="absolute top-1 right-1 w-2 h-2 bg-green-400 rounded-full"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
