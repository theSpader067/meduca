"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Calendar, Plus, Users } from "lucide-react"
import { CreateAppointmentDialog } from "@/components/dialogs/create-appointment-dialog"

interface AppointmentTabsProps {
  selectedDate: Date
}

export function AppointmentTabs({ selectedDate }: AppointmentTabsProps) {
  const [activeTab, setActiveTab] = useState("scheduled")
  const [createAppointmentOpen, setCreateAppointmentOpen] = useState(false)

  const formatDisplayDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }
  type Genre = 'scheduled' | 'office' | 'finished';
  const renderEmptyState = (genre: Genre) => {
    
    const emptyStates = {
      scheduled: {
        icon: Calendar,
        title: "No Scheduled Appointments",
        description: "You don't have any scheduled appointments for this date.",
        action: "Schedule your first appointment to get started.",
      },
      office: {
        icon: Users,
        title: "No Patients in Office",
        description: "No patients are currently checked in.",
        action: "Patients will appear here when they check in for their appointments.",
      },
      finished: {
        icon: Calendar,
        title: "No Completed Appointments",
        description: "No appointments have been completed for this date.",
        action: "Completed appointments will appear here after patient visits.",
      },
    }

    const state = emptyStates[genre] || emptyStates.scheduled

    return (
      <div className="text-center py-16 bg-white border border-slate-200 rounded-lg">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <state.icon className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-medium text-slate-900 mb-2">{state.title}</h3>
        <p className="text-sm text-slate-500 mb-4 max-w-md mx-auto">{state.description}</p>
        <p className="text-xs text-slate-400 max-w-md mx-auto">{state.action}</p>
        {genre === "scheduled" && (
          <Button onClick={() => setCreateAppointmentOpen(true)} className="mt-6 bg-slate-800 hover:bg-slate-900">
            <Plus className="w-4 h-4 mr-2" />
            Schedule Appointment
          </Button>
        )}
      </div>
    )
  }

  return (
    <div className="flex-1 bg-white">
      {/* Header with Date and Tabs inline */}
      <div className="flex items-center justify-between mb-8 p-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{formatDisplayDate(selectedDate)}</h1>
          <div className="text-sm text-slate-500 mt-1">Total Appointments: 0</div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
          <TabsList className="grid grid-cols-3 bg-white/60 backdrop-blur-sm border border-slate-200/50 shadow-sm p-0">
            <TabsTrigger value="scheduled" className="data-[state=active]:bg-slate-500 data-[state=active]:text-white">
              <Badge variant="secondary" className="bg-blue-100 text-blue-700 mr-2">
                0
              </Badge>
              Scheduled
            </TabsTrigger>
            <TabsTrigger value="office" className="data-[state=active]:bg-slate-500 data-[state=active]:text-white">
              <Badge variant="secondary" className="bg-orange-100 text-orange-700 mr-2">
                0
              </Badge>
              In Office
            </TabsTrigger>
            <TabsTrigger value="finished" className="data-[state=active]:bg-slate-500 data-[state=active]:text-white">
              <Badge variant="secondary" className="bg-green-100 text-green-700 mr-2">
                0
              </Badge>
              Finished
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsContent value="scheduled" className="space-y-4 mt-0">
          {renderEmptyState("scheduled")}
        </TabsContent>

        <TabsContent value="office" className="space-y-4 mt-0">
          {renderEmptyState("office")}
        </TabsContent>

        <TabsContent value="finished" className="space-y-4 mt-0">
          {renderEmptyState("finished")}
        </TabsContent>
      </Tabs>

      <CreateAppointmentDialog
        open={createAppointmentOpen}
        onOpenChange={setCreateAppointmentOpen}
        initialDate={selectedDate}
        onCreateEvent={()=>{}}
      />
    </div>
  )
}
