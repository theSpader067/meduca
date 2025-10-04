"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import 'react-date-range/dist/styles.css'; // main style file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { DateRange } from 'react-date-range';
import {
  Search,
  Plus,
  Edit,
  Trash2,
  CalendarIcon,
  Clock,
  MapPin,
  Check,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react"
import { MedicalNavbar } from "@/components/medical-navbar"
import Calendar05 from "@/components/calendar-05"
import Calendar20 from "@/components/calendar-20"
import { Textarea } from "@/components/ui/textarea"
interface Patient {
  id: string
  name: string
  phone?: string
  email?: string
  dateOfBirth?: string
  gender?: string
}

interface Appointment {
  id: string
  patientId: string
  patientName: string
  patientInitials: string
  date: Date
  startTime: string
  endTime: string
  duration: number
  type: string
  status: "scheduled" | "completed" | "cancelled"
  location: string
  phone?: string
  notes?: string
  mode: "in-office" | "telehealth"
}

// Mock patient data
const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    phone: "(555) 123-4567",
    email: "sarah.johnson@email.com",
    dateOfBirth: "1985-03-15",
    gender: "Female",
  },
  {
    id: "2",
    name: "Michael Brown",
    phone: "(555) 987-6543",
    email: "michael.brown@email.com",
    dateOfBirth: "1978-11-22",
    gender: "Male",
  },
  {
    id: "3",
    name: "Emily Davis",
    phone: "(555) 456-7890",
    email: "emily.davis@email.com",
    dateOfBirth: "1992-07-08",
    gender: "Female",
  },
  {
    id: "4",
    name: "Robert Garcia",
    phone: "(555) 321-9876",
    email: "robert.garcia@email.com",
    dateOfBirth: "1965-12-03",
    gender: "Male",
  },
  {
    id: "5",
    name: "Lisa Martinez",
    phone: "(555) 654-3210",
    email: "lisa.martinez@email.com",
    dateOfBirth: "1990-05-18",
    gender: "Female",
  },
  {
    id: "6",
    name: "David Wilson",
    phone: "(555) 789-0123",
    email: "david.wilson@email.com",
    dateOfBirth: "1982-09-12",
    gender: "Male",
  },
  {
    id: "7",
    name: "Jennifer Lee",
    phone: "(555) 234-5678",
    email: "jennifer.lee@email.com",
    dateOfBirth: "1995-01-28",
    gender: "Female",
  },
  {
    id: "8",
    name: "Christopher Taylor",
    phone: "(555) 345-6789",
    email: "christopher.taylor@email.com",
    dateOfBirth: "1973-06-14",
    gender: "Male",
  },
  {
    id: "9",
    name: "Amanda Anderson",
    phone: "(555) 456-7890",
    email: "amanda.anderson@email.com",
    dateOfBirth: "1988-11-03",
    gender: "Female",
  },
  {
    id: "10",
    name: "Matthew Thomas",
    phone: "(555) 567-8901",
    email: "matthew.thomas@email.com",
    dateOfBirth: "1991-04-22",
    gender: "Male",
  },
]

// Generate more mock appointments for pagination
const generateMockAppointments = (): Appointment[] => {
  const appointments: Appointment[] = []
  const types = [
    "Annual Physical",
    "Follow-up Visit",
    "Consultation",
    "Lab Review",
    "Routine Check-up",
    "Telehealth Visit",
  ]
  const statuses: ("scheduled" | "completed" | "cancelled")[] = ["scheduled", "completed", "cancelled"]
  const modes: ("in-office" | "telehealth")[] = ["in-office", "telehealth"]

  for (let i = 0; i < 25; i++) {
    const patient = mockPatients[i % mockPatients.length]
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() + Math.floor(Math.random() * 30) - 15) // Random date within ±15 days
    const randomHour = Math.floor(Math.random() * 8) + 9 // 9 AM to 5 PM
    const randomMinute = Math.random() < 0.5 ? 0 : 30
    randomDate.setHours(randomHour, randomMinute, 0, 0)

    const duration = [30, 45, 60][Math.floor(Math.random() * 3)]
    const endTime = new Date(randomDate.getTime() + duration * 60000)

    appointments.push({
      id: (i + 1).toString(),
      patientId: patient?.id,
      patientName: patient?.name,
      patientInitials: patient?.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      date: randomDate,
      startTime: `${randomHour.toString().padStart(2, "0")}:${randomMinute.toString().padStart(2, "0")}`,
      endTime: `${endTime.getHours().toString().padStart(2, "0")}:${endTime.getMinutes().toString().padStart(2, "0")}`,
      duration,
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      location: "Frozen Lava Medical Center",
      phone: patient?.phone,
      mode: modes[Math.floor(Math.random() * modes.length)],
      notes: Math.random() < 0.3 ? "Follow-up required" : undefined,
    })
  }

  //return appointments.sort((a, b) => b.date.getTime() - a.date.getTime())
  return []
}

const appointmentTypes = [
  "Annual Physical",
  "Follow-up Visit",
  "Consultation",
  "Lab Review",
  "Routine Check-up",
  "Telehealth Visit",
  "Emergency Visit",
  "Specialist Referral",
]

const locations = [
  "Frozen Lava Medical Center",
  "Capital Regional Medical Center",
  "Red Hills Surgical Center",
  "Telehealth",
]

export default function AssistantDashboard() {
    
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [appointments, setAppointments] = useState<Appointment[]>(generateMockAppointments())
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [modeFilter, setModeFilter] = useState<string>("all")

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const appointmentsPerPage = 10

  // Dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null)

  // Patient search states
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [patientSearch, setPatientSearch] = useState("")
  const [showPatientDropdown, setShowPatientDropdown] = useState(false)
  const [filteredPatients, setFilteredPatients] = useState<Patient[]>([])
  const [showQuickAdd, setShowQuickAdd] = useState(false)
  const patientInputRef = useRef<HTMLInputElement>(null)

  // Quick add patient states
  const [quickAddData, setQuickAddData] = useState({
    name: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "",
  })

  // Form states
  const [formData, setFormData] = useState({
    date: new Date(),
    startTime: "09:00",
    duration: 30,
    type: "",
    location: "",
    mode: "in-office" as "in-office" | "telehealth",
    notes: "",
  })

  // Handle patient search
  useEffect(() => {
    if (patientSearch.trim()) {
      const filtered = patients.filter((patient) => patient.name.toLowerCase().includes(patientSearch.toLowerCase()))
      setFilteredPatients(filtered)
      setShowPatientDropdown(true)
    } else {
      setFilteredPatients([])
      setShowPatientDropdown(false)
    }
  }, [patientSearch, patients])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (patientInputRef.current && !patientInputRef.current.contains(event.target as Node)) {
        setShowPatientDropdown(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Filter appointments
  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.type?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || appointment.status === statusFilter
    const matchesType = typeFilter === "all" || appointment.type === typeFilter
    const matchesMode = modeFilter === "all" || appointment.mode === modeFilter


    return matchesSearch && matchesStatus && matchesType && matchesMode 
  })

  // Pagination calculations
  const totalPages = Math.ceil(filteredAppointments.length / appointmentsPerPage)
  const startIndex = (currentPage - 1) * appointmentsPerPage
  const currentAppointments = filteredAppointments.slice(startIndex, startIndex + appointmentsPerPage)

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, statusFilter, typeFilter, modeFilter])

 

  const handleQuickAddPatient = () => {
    if (!quickAddData.name.trim()) {
      
      return
    }

    const newPatient: Patient = {
      id: Date.now().toString(),
      name: quickAddData.name,
      phone: quickAddData.phone,
      email: quickAddData.email,
      dateOfBirth: quickAddData.dateOfBirth,
      gender: quickAddData.gender,
    }

    setPatients([...patients, newPatient])
    setSelectedPatient(newPatient)
    setPatientSearch("")
    setShowQuickAdd(false)
    setQuickAddData({
      name: "",
      phone: "",
      email: "",
      dateOfBirth: "",
      gender: "",
    })

  }

  const handleCreateAppointment = () => {
    if (!selectedPatient) {
      
      return
    }

    const endTime = calculateEndTime(formData.startTime, formData.duration)
    const newAppointment: Appointment = {
      id: Date.now().toString(),
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      patientInitials: getInitials(selectedPatient.name),
      date: formData.date,
      startTime: formData.startTime,
      endTime: endTime,
      duration: formData.duration,
      type: formData.type,
      status: "scheduled",
      location: formData.location,
      phone: selectedPatient.phone,
      mode: formData.mode,
      notes: formData.notes,
    }

    setAppointments([newAppointment, ...appointments])
    setCreateDialogOpen(false)
    resetForm()
  }

  const handleEditAppointment = () => {
    if (!selectedAppointment || !selectedPatient) return

    const endTime = calculateEndTime(formData.startTime, formData.duration)
    const updatedAppointment: Appointment = {
      ...selectedAppointment,
      patientId: selectedPatient.id,
      patientName: selectedPatient.name,
      patientInitials: getInitials(selectedPatient.name),
      date: formData.date,
      startTime: formData.startTime,
      endTime: endTime,
      duration: formData.duration,
      type: formData.type,
      location: formData.location,
      phone: selectedPatient.phone,
      mode: formData.mode,
      notes: formData.notes,
    }

    setAppointments(appointments.map((apt) => (apt.id === selectedAppointment.id ? updatedAppointment : apt)))
    setEditDialogOpen(false)
    setSelectedAppointment(null)
    resetForm()
  }

  const handleDeleteAppointment = () => {
    if (!selectedAppointment) return

    setAppointments(appointments.filter((apt) => apt.id !== selectedAppointment.id))
    setDeleteDialogOpen(false)
    setSelectedAppointment(null)
  }

  const handleStatusChange = (appointmentId: string, newStatus: Appointment["status"]) => {
    setAppointments(appointments.map((apt) => (apt.id === appointmentId ? { ...apt, status: newStatus } : apt)))

  }

  const openEditDialog = (appointment: Appointment) => {
    setSelectedAppointment(appointment)
    const patient = patients.find((p) => p.id === appointment.patientId)
    setSelectedPatient(patient || null)
    setFormData({
      date: appointment.date,
      startTime: appointment.startTime,
      duration: appointment.duration,
      type: appointment.type,
      location: appointment.location,
      mode: appointment.mode,
      notes: appointment.notes || "",
    })
    setEditDialogOpen(true)
  }

  const openDeleteDialog = (appointment: Appointment) => {
    setSelectedAppointment(appointment)
    setDeleteDialogOpen(true)
  }

  const selectPatient = (patient: Patient) => {
    setSelectedPatient(patient)
    setPatientSearch("")
    setShowPatientDropdown(false)
    setShowQuickAdd(false)
  }

  const removePatient = () => {
    setSelectedPatient(null)
    setPatientSearch("")
  }

  const resetForm = () => {
    setSelectedPatient(null)
    setPatientSearch("")
    setShowQuickAdd(false)
    setQuickAddData({
      name: "",
      phone: "",
      email: "",
      dateOfBirth: "",
      gender: "",
    })
    setFormData({
      date: new Date(),
      startTime: "09:00",
      duration: 30,
      type: "",
      location: "",
      mode: "in-office",
      notes: "",
    })
  }

  const calculateEndTime = (startTime: string, duration: number): string => {
    const [hours, minutes] = startTime.split(":").map(Number)
    const startMinutes = hours * 60 + minutes
    const endMinutes = startMinutes + duration
    const endHours = Math.floor(endMinutes / 60)
    const endMins = endMinutes % 60
    return `${endHours.toString().padStart(2, "0")}:${endMins.toString().padStart(2, "0")}`
  }

  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getStatusColor = (status: Appointment["status"]) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const timeSlots = Array.from({ length: 48 }, (_, i) => {
    const hour = Math.floor(i / 2) + 6
    const minute = (i % 2) * 30
    return `${hour.toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")}`
  })

  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: 'selection',
    },
  ])

  return (
    <div className="min-h-screen bg-gray-50">
      <MedicalNavbar />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Appointment Management</h1>
            <p className="text-gray-600 mt-1">Manage all appointments and scheduling</p>
          </div>
          <Button onClick={() => setCreateDialogOpen(true)} className="bg-slate-800 hover:bg-slate-900">
            <Plus className="w-4 h-4 mr-2" />
            New Appointment
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search appointments by patient name or type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>

              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {appointmentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={modeFilter} onValueChange={setModeFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Modes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Modes</SelectItem>
                  <SelectItem value="in-office">In Office</SelectItem>
                  <SelectItem value="telehealth">Telehealth</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex gap-6">
          {/* Date Range Sidebar */}
          <div className="w-auto">
          <Calendar05 />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Summary */}
            <div className="mb-4 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                {filteredAppointments.length} appointments
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  
                </span>
              </div>
            </div>

            {/* Appointments Table */}
            <Card className="mt-0 pt-0">
              <CardContent className="p-0">
                <Table className="p-4">
                  <TableHeader className="bg-slate-50 p-4">
                    <TableRow className="p-4">
                      <TableHead className="w-12"></TableHead>
                      <TableHead>Patient</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Contact</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentAppointments.length === 0 ? (
                       <TableRow>
                       <TableCell colSpan={7} className="text-center py-16">
                         <div className="flex flex-col items-center justify-center space-y-4">
                           <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                             <Calendar className="w-8 h-8 text-gray-400" />
                           </div>
                           <div className="text-center">
                             <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments scheduled</h3>
                             <p className="text-gray-500 mb-4">Get started by creating your first appointment</p>
                             <Button
                               onClick={() => setCreateDialogOpen(true)}
                               className="bg-slate-800 hover:bg-slate-900"
                             >
                               <Plus className="w-4 h-4 mr-2" />
                               Schedule First Appointment
                             </Button>
                           </div>
                         </div>
                       </TableCell>
                     </TableRow>
                    ) : (
                      currentAppointments.map((appointment) => (
                        <TableRow key={appointment.id} className="hover:bg-gray-50">
                          <TableCell>
                            <Avatar className="w-8 h-8">
                              <AvatarFallback className="bg-slate-100 text-slate-700 text-xs">
                                {appointment.patientInitials}
                              </AvatarFallback>
                            </Avatar>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium text-gray-900">{appointment.patientName}</div>
                              {appointment.notes && (
                                <div className="text-xs text-gray-500 mt-1">{appointment.notes}</div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center text-sm">
                                <CalendarIcon className="w-3 h-3 mr-1 text-gray-400" />
                                {appointment.date.toLocaleDateString()}
                              </div>
                              <div className="flex items-center text-sm text-gray-600">
                                <Clock className="w-3 h-3 mr-1 text-gray-400" />
                                {appointment.startTime} - {appointment.endTime}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {appointment.type}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-xs">
                              {appointment.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {appointment.phone && <div className="text-sm text-gray-600">{appointment.phone}</div>}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end space-x-1">
                              <Button variant="ghost" size="sm" onClick={() => openEditDialog(appointment)}>
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm" onClick={() => openDeleteDialog(appointment)}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6">
                <div className="text-sm text-gray-600">
                  Showing {startIndex + 1} to {Math.min(startIndex + appointmentsPerPage, filteredAppointments.length)}{" "}
                  of {filteredAppointments.length} appointments
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Previous
                  </Button>

                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
                    if (pageNum > totalPages) return null

                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(pageNum)}
                        className={currentPage === pageNum ? "bg-slate-800 hover:bg-slate-900" : ""}
                      >
                        {pageNum}
                      </Button>
                    )
                  })}

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create Appointment Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="w-[90%] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Appointment</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Patient Search/Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 pb-4">Patient</label>
              {selectedPatient ? (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                  <div>
                    <div className="font-semibold text-gray-800">{selectedPatient.name}</div>
                    <div className="text-sm text-gray-600">
                      {selectedPatient.phone && `${selectedPatient.phone} • `}
                      {selectedPatient.email}
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 hover:bg-gray-200"
                    onClick={removePatient}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="relative" ref={patientInputRef}>
                    <div className="flex items-center space-x-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="text"
                          placeholder="Search for a patient..."
                          value={patientSearch}
                          onChange={(e) => setPatientSearch(e.target.value)}
                          className="pl-10"
                          onFocus={() => patientSearch && setShowPatientDropdown(true)}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setShowQuickAdd(!showQuickAdd)}
                        className="px-2"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>

                    {showPatientDropdown && filteredPatients.length > 0 && (
                      <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {filteredPatients.map((patient) => (
                          <div
                            key={patient.id}
                            className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                            onClick={() => selectPatient(patient)}
                          >
                            <div className="font-semibold text-gray-800">{patient.name}</div>
                            <div className="text-sm text-gray-600">
                              {patient.phone && `${patient.phone} • `}
                              {patient.email}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Add Patient Form */}
                  {showQuickAdd && (
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-blue-900">Quick Add Patient</h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowQuickAdd(false)}
                          className="h-6 w-6 p-0"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <Input
                          placeholder="Full Name *"
                          value={quickAddData.name}
                          onChange={(e) => setQuickAddData({ ...quickAddData, name: e.target.value })}
                        />
                        <Input
                          placeholder="Phone Number"
                          value={quickAddData.phone}
                          onChange={(e) => setQuickAddData({ ...quickAddData, phone: e.target.value })}
                        />
                        <Input
                          placeholder="Email Address"
                          value={quickAddData.email}
                          onChange={(e) => setQuickAddData({ ...quickAddData, email: e.target.value })}
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <Input
                            type="date"
                            placeholder="Date of Birth"
                            value={quickAddData.dateOfBirth}
                            onChange={(e) => setQuickAddData({ ...quickAddData, dateOfBirth: e.target.value })}
                          />
                          <Select
                            value={quickAddData.gender}
                            onValueChange={(value) => setQuickAddData({ ...quickAddData, gender: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <Button
                        type="button"
                        onClick={handleQuickAddPatient}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                        size="sm"
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Add Patient
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid w-fit">
              
                <Calendar20 />

            </div>

            <div className="grid grid-cols-2 gap-4">
            
                <label className="text-sm font-medium text-gray-700">Type</label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {appointmentTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
            </div>


            <div>
              <label className="text-sm font-medium text-gray-700">Notes</label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateAppointment} className="bg-slate-800 hover:bg-slate-900">
              Create Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Appointment Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Appointment</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            {/* Patient Search/Selection */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Patient</label>
              {selectedPatient ? (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                  <div>
                    <div className="font-semibold text-gray-800">{selectedPatient.name}</div>
                    <div className="text-sm text-gray-600">
                      {selectedPatient.phone && `${selectedPatient.phone} • `}
                      {selectedPatient.email}
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 hover:bg-gray-200"
                    onClick={removePatient}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="relative" ref={patientInputRef}>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search for a patient..."
                      value={patientSearch}
                      onChange={(e) => setPatientSearch(e.target.value)}
                      className="pl-10"
                      onFocus={() => patientSearch && setShowPatientDropdown(true)}
                    />
                  </div>
                  {showPatientDropdown && filteredPatients.length > 0 && (
                    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {filteredPatients.map((patient) => (
                        <div
                          key={patient.id}
                          className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                          onClick={() => selectPatient(patient)}
                        >
                          <div className="font-semibold text-gray-800">{patient.name}</div>
                          <div className="text-sm text-gray-600">
                            {patient.phone && `${patient.phone} • `}
                            {patient.email}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Date</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.date.toLocaleDateString()}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Input
                      type="date"
                      value={formData.date.toISOString().split("T")[0]}
                      onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
                      className="border-0"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Start Time</label>
                <Select
                  value={formData.startTime}
                  onValueChange={(value) => setFormData({ ...formData, startTime: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Duration (minutes)</label>
                <Input
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: Number.parseInt(e.target.value) })}
                  min="15"
                  step="15"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Type</label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {appointmentTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Location</label>
              <Select
                value={formData.location}
                onValueChange={(value) => setFormData({ ...formData, location: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Mode</label>
              <Select
                value={formData.mode}
                onValueChange={(value) => setFormData({ ...formData, mode: value as "in-office" | "telehealth" })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="in-office">In Office</SelectItem>
                  <SelectItem value="telehealth">Telehealth</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Notes</label>
              <Input
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Additional notes..."
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditAppointment} className="bg-slate-800 hover:bg-slate-900">
              Update Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Appointment</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600">
            Are you sure you want to delete the appointment for {selectedAppointment?.patientName}? This action cannot
            be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteAppointment}>
              Delete Appointment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
