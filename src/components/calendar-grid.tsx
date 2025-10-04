"use client"

const timeSlots = [
  "8:00am",
  "8:15am",
  "8:30am",
  "8:45am",
  "9:00am",
  "9:15am",
  "9:30am",
  "9:45am",
  "10:00am",
  "10:15am",
  "10:30am",
  "10:45am",
  "11:00am",
  "11:15am",
  "11:30am",
  "11:45am",
  "12:00pm",
  "12:15pm",
  "12:30pm",
  "12:45pm",
]

const weekDays = [
  { day: "Mon Apr 22", date: "22" },
  { day: "Tue Apr 23", date: "23" },
  { day: "Wed Apr 24", date: "24" },
  { day: "Thu Apr 25", date: "25" },
  { day: "Fri Apr 26", date: "26" },
  { day: "Sat Apr 27", date: "27" },
  { day: "Sun Apr 28", date: "28" },
]

const appointments = [
  {
    id: 1,
    patient: "Falkner, Don",
    type: "Counseling",
    day: 4, // Friday
    startTime: 8, // 8:30am index
    duration: 2, // 30 minutes
    color: "bg-teal-400",
  },
  {
    id: 2,
    patient: "Sanders, Davis",
    type: "CV - Brief",
    day: 4, // Friday
    startTime: 10, // 9:30am index
    duration: 1, // 15 minutes
    color: "bg-teal-400",
  },
  {
    id: 3,
    patient: "Shaw, Donna",
    type: "Counseling",
    day: 4, // Friday
    startTime: 12, // 10:00am index
    duration: 2, // 30 minutes
    color: "bg-teal-400",
  },
  {
    id: 4,
    patient: "Sanders,",
    type: "",
    day: 3, // Thursday
    startTime: 16, // 12:00pm index
    duration: 1, // 15 minutes
    color: "bg-gray-300",
  },
]

export function CalendarGrid() {
  return (
    <div className="flex-1 bg-white">
      {/* Header with days */}
      <div className="grid grid-cols-8 border-b border-gray-300">
        <div className="p-2 border-r border-gray-300"></div>
        {weekDays.map((day, index) => (
          <div key={index} className="p-2 text-center border-r border-gray-300 bg-gray-50">
            <div className="text-sm font-medium text-gray-700">{day.day}</div>
          </div>
        ))}
      </div>

      {/* Time slots and calendar grid */}
      <div className="relative">
        <div className="grid grid-cols-8">
          {/* Time column */}
          <div className="border-r border-gray-300">
            {timeSlots.map((time, index) => (
              <div key={index} className="h-12 p-2 text-xs text-gray-600 border-b border-gray-200">
                {time}
              </div>
            ))}
          </div>

          {/* Calendar columns */}
          {weekDays.map((day, dayIndex) => (
            <div key={dayIndex} className="border-r border-gray-300 relative">
              {timeSlots.map((time, timeIndex) => (
                <div key={timeIndex} className="h-12 border-b border-gray-200"></div>
              ))}

              {/* Appointments for this day */}
              {appointments
                .filter((apt) => apt.day === dayIndex)
                .map((appointment) => (
                  <div
                    key={appointment.id}
                    className={`absolute left-1 right-1 ${appointment.color} rounded p-1 text-xs text-white shadow-sm`}
                    style={{
                      top: `${appointment.startTime * 48}px`,
                      height: `${appointment.duration * 48 - 2}px`,
                    }}
                  >
                    <div className="font-medium">{appointment.patient}</div>
                    <div className="text-xs opacity-90">{appointment.type}</div>
                    {appointment.color === "bg-teal-400" && (
                      <div className="absolute top-1 right-1 w-2 h-2 bg-yellow-400 rounded-full"></div>
                    )}
                    {appointment.color === "bg-gray-300" && (
                      <div className="absolute top-1 right-1 w-2 h-2 bg-green-400 rounded-full"></div>
                    )}
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
