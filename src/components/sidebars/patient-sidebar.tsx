import { Badge } from "../ui/badge"

import { Card, CardTitle, CardHeader, CardContent } from "../ui/card"

import { CheckCircle, Plus, AlertCircle, CalendarDays, Calendar, Clock, UserCheck, Users, Upload, FileSpreadsheet, X } from "lucide-react"

import { User } from "lucide-react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { useRef, useState } from "react"
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "../ui/dialog"
import { Select, SelectContent, SelectValue, SelectTrigger, SelectItem } from "../ui/select"
import Link from "next/link"
import { NewPatientDialog } from "../dialogs/new-patient-dialog"

// Empty stats to show empty states




export function PatientsSidebar({ patientCreate }: { patientCreate: boolean }) {
  const [bulkImportDialogOpen, setBulkImportDialogOpen] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
// File upload handlers
const handleDragOver = (e: React.DragEvent) => {
  e.preventDefault()
  setIsDragOver(true)
}

const handleDragLeave = (e: React.DragEvent) => {
  e.preventDefault()
  setIsDragOver(false)
}

const handleDrop = (e: React.DragEvent) => {
  e.preventDefault()
  setIsDragOver(false)

  const files = Array.from(e.dataTransfer.files)
  const validFile = files.find(
    (file) =>
      file.name.toLowerCase().endsWith(".csv") ||
      file.name.toLowerCase().endsWith(".xls") ||
      file.name.toLowerCase().endsWith(".xlsx"),
  )

  if (validFile) {
    setSelectedFile(validFile)
  } else {
    
  }
}

const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0]
  if (file) {
    setSelectedFile(file)
  }
}

const handleBulkUpload = async () => {
  if (!selectedFile) {
    
    return
  }

  setIsUploading(true)

  // Simulate file processing
  await new Promise((resolve) => setTimeout(resolve, 3000))

  console.log("Processing file:", selectedFile.name)

  setIsUploading(false)
  setBulkImportDialogOpen(false)
  setSelectedFile(null)
}

const removeSelectedFile = () => {
  setSelectedFile(null)
  if (fileInputRef.current) {
    fileInputRef.current.value = ""
  }
}

    const quickStats:any[] = [
      /* { label: "Total Patients", value: "1,247", icon: User, color: "text-blue-600" },
      { label: "Active Patients", value: "1,089", icon: CheckCircle, color: "text-green-600" },
        { label: "Incomplete Profiles", value: "23", icon: AlertCircle, color: "text-orange-600" },
        { label: "New This Month", value: "47", icon: Plus, color: "text-purple-600" }, */
        ]

        const stats = {
          totalPatients: 0,
          activePatients: 0,
          inactivePatients: 0,
          appointmentsToday: 0,
        }
  
    const todayAppointments:any[] = [
      /* { time: "09:00", patient: "Ahmed Hassan", type: "Consultation", status: "confirmed" },
      { time: "10:30", patient: "Fatima Benali", type: "Follow-up", status: "confirmed" },
      { time: "11:15", patient: "Omar Alami", type: "Check-up", status: "pending" },
      { time: "14:00", patient: "Laila Mansouri", type: "Consultation", status: "confirmed" },
      { time: "15:30", patient: "Youssef Idrissi", type: "Follow-up", status: "cancelled" }, */
    ]
    
  
    return (
      <div className="w-80 space-y-6 bg-slate-50 border-r border-slate-200 h-full">
        <div className="p-6 space-y-6 h-full">

            {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="font-semibold text-slate-900">Quick Actions</h3>
        
        {patientCreate ?
        <Button
        onClick={() => setBulkImportDialogOpen(true)}
        className="bg-slate-600 hover:bg-slate-700 text-white shadow-sm w-full"
      >
        <Upload className="w-4 h-4 mr-2" />
        Bulk Import
      </Button>
        :
        <NewPatientDialog/>
}
      </div>


          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {
              quickStats.length > 0 ? quickStats.map((stat, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <span className="text-sm text-slate-600">{stat.label}</span>
                  </div>
                  <span className="font-semibold text-slate-900">{stat.value}</span>
                </div>
              )) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-slate-400" />
                </div>
                <h4 className="font-medium text-slate-900 mb-2">No Patient Data Yet</h4>
                <p className="text-sm text-slate-500 mb-4">Start by adding your first patient to see statistics here</p>
                <div className="grid grid-cols-2 gap-3 w-full">
                  <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500">Total: 0</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 bg-slate-50 rounded-lg">
                    <UserCheck className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500">Active: 0</span>
                  </div>
                </div>
              </div>
              )}
            </CardContent>
          </Card>
  
         
  
          {/* Today's Appointments */}
          <Card className="shadow-lg border-0 mt-0 pt-0">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-900 flex items-center mt-4">
                <CalendarDays className="w-5 h-5 mr-2 text-slate-800" />
                Today's Appointments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-100 overflow-y-auto">
                {
                
                (todayAppointments.length > 0 ? todayAppointments.map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                    <div className="flex items-center space-x-3">
                      <div className="text-sm font-medium text-slate-900">{appointment.time}</div>
                      <div>
                        <div className="text-sm font-medium text-slate-900">{appointment.patient}</div>
                        <div className="text-xs text-slate-500">{appointment.type}</div>
                      </div>
                    </div>
                    <Badge
                      variant={
                        appointment.status === "confirmed"
                          ? "default"
                          : appointment.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                      className={
                        appointment.status === "confirmed"
                          ? "bg-slate-100 text-slate-800"
                          : appointment.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : ""
                      }
                    >
                      {appointment.status}
                    </Badge>
                  </div>
                )) : (
                  <div className="flex flex-col items-center justify-center py-8 text-center">
                    <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                      <Clock className="w-8 h-8 text-slate-400" />
                    </div>
                    <p className="text-sm text-slate-500 mb-4">Your schedule is clear for today</p>
                    <div className="flex items-center space-x-2 text-xs text-slate-400">
                      <Calendar className="w-4 h-4" />
                      <Link href="/appointments" className="text-slate-600 hover:text-slate-700 hover:underline cursor-pointer">Schedule your first appointment</Link>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>



           {/* Bulk Import Dialog */}
      <Dialog open={bulkImportDialogOpen} onOpenChange={setBulkImportDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <FileSpreadsheet className="w-5 h-5 mr-2 text-slate-800" />
              Bulk Import Patients
            </DialogTitle>
            <DialogDescription>Upload a CSV, XLS, or XLSX file to import multiple patients at once.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            {/* Drag and Drop Area */}
            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                isDragOver ? "border-slate-500 bg-slate-50" : "border-gray-300 hover:border-gray-400"
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-2">Drag and drop your file here</p>
              <p className="text-sm text-gray-500 mb-4">or click the button below to select a file</p>
              <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="mx-auto">
                Select File
              </Button>
            </div>

            {/* Hidden File Input */}
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xls,.xlsx"
              onChange={handleFileSelect}
              className="hidden"
            />

            {/* Selected File Display */}
            {selectedFile && (
              <div className="bg-gray-50 rounded-lg p-4 border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileSpreadsheet className="w-8 h-8 text-slate-800" />
                    <div>
                      <p className="font-medium text-gray-900">{selectedFile.name}</p>
                      <p className="text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeSelectedFile}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setBulkImportDialogOpen(false)
                setSelectedFile(null)
                setIsDragOver(false)
              }}
              disabled={isUploading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleBulkUpload}
              disabled={!selectedFile || isUploading}
              className="bg-slate-800 hover:bg-slate-900"
            >
              {isUploading ? (
                <>
                  <Upload className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Import Patients
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
        </div>
      </div>
    )
  }