"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Activity, Clock, TestTube, CheckCircle, FileText } from "lucide-react"
export interface Activity {
  type: string,
  name: string,
  action: string,
  time: string,
  icon: any,
  iconColor: string,
}
export function QuickMetrics() {
  const [animatedValues, setAnimatedValues] = useState({
    patients: 0,
    appointments: 0,
    completion: 0,
  })

  // Animate numbers on mount
  useEffect(() => {
    const targets = { patients: 6, appointments: 3, completion: 2 }
    const duration = 2000
    const steps = 60
    const stepTime = duration / steps

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setAnimatedValues({
        patients: Math.floor(targets.patients * progress),
        appointments: Math.floor(targets.appointments * progress),
        completion: Math.floor(targets.completion * progress),
      })

      if (currentStep >= steps) {
        clearInterval(timer)
        setAnimatedValues(targets)
      }
    }, stepTime)

    return () => clearInterval(timer)
  }, [])

  const metrics = [
    {
      title: "Patients Seen Today",
      value: `${animatedValues.patients} / 10`,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Open Notes",
      value: animatedValues.appointments,
      icon: FileText,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Labs/Tasks Needing Action",
      value: animatedValues.completion,
      icon: TestTube,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ]

  const recentActivity : any = [
   /*  {
      type: "patient",
      name: "Sarah Johnson",
      action: "Completed visit",
      time: "2 mins ago",
      icon: CheckCircle,
      iconColor: "text-green-500",
    },
    {
      type: "lab",
      name: "Blood Panel - John Doe",
      action: "Results available",
      time: "15 mins ago",
      icon: TestTube,
      iconColor: "text-blue-500",
    },
    {
      type: "patient",
      name: "Maria Garcia",
      action: "Checked in",
      time: "23 mins ago",
      icon: Clock,
      iconColor: "text-orange-500",
    },
    {
      type: "lab",
      name: "X-Ray - Robert Smith",
      action: "Report ready",
      time: "1 hour ago",
      icon: Activity,
      iconColor: "text-purple-500",
    },
    {
      type: "patient",
      name: "Emily Chen",
      action: "Prescription sent",
      time: "2 hours ago",
      icon: TestTube,
      iconColor: "text-teal-500",
    }, */
  ]

  return (
    <div className="w-72 space-y-2">
      {/* Recent Activity - Middle Row */}
      <Card className="border-slate-200 shadow-sm">
        <CardHeader className="pb-1">
          <CardTitle className="text-lg font-semibold text-slate-800 flex items-center">
            <Activity className="w-5 mr-2 text-slate-600" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="max-h-64 overflow-y-auto">
            {recentActivity.length === 0? 
            (
              
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 mb-2">No Recent Activity</h3>
                  <p className="text-sm text-slate-500 mb-4">
                    Your recent patient interactions and updates will appear here.
                  </p>
                  <div className="text-xs text-slate-400">
                    Start by scheduling appointments or seeing patients to see activity here.
                  </div>
                </div>
             
            ): (recentActivity.map((item:Activity, index:number) => (
              <div
                key={index}
                className="flex items-center space-x-3 p-4 hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0"
              >
                <div className={`p-2 rounded-full bg-slate-100`}>
                  <item.icon className={`w-4 h-4 ${item.iconColor}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.action}</p>
                </div>
                <span className="text-xs text-slate-400">{item.time}</span>
              </div>
            )))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
