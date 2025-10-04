"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  MoreHorizontal,
  Phone,
  Mail,
  Calendar,
  UserPlus,
  Stethoscope,
  Users,
  Heart,
  Eye,
  Loader2,
  Trash,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MedicalNavbar } from "@/components/medical-navbar"
import { PatientsSidebar } from "@/components/sidebars/patient-sidebar"
import { NewPatientDialog } from "@/components/dialogs/new-patient-dialog"
import { useEffect } from "react"
import { loadPatients } from "@/app/actions/patient"
import Link from "next/link"
import { DeletePatientDialog } from "@/components/dialogs/delete-patient-dialog"

// Mock patient data
/* const patients = [
  {
    id: 1,
    name: "Ahmed Hassan",
    age: 45,
    gender: "Male",
    phone: "+212 6 12 34 56 78",
    email: "ahmed.hassan@email.com",
    lastVisit: "2024-01-15",
    nextAppointment: "2024-01-25",
    status: "Active",
    profileComplete: false,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 2,
    name: "Fatima Benali",
    age: 32,
    gender: "Female",
    phone: "+212 6 87 65 43 21",
    email: "fatima.benali@email.com",
    lastVisit: "2024-01-10",
    nextAppointment: null,
    status: "Active",
    profileComplete: true,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 3,
    name: "Omar Alami",
    age: 28,
    gender: "Male",
    phone: "+212 6 55 44 33 22",
    email: "omar.alami@email.com",
    lastVisit: "2024-01-08",
    nextAppointment: "2024-01-30",
    status: "Active",
    profileComplete: false,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 4,
    name: "Laila Mansouri",
    age: 55,
    gender: "Female",
    phone: "+212 6 99 88 77 66",
    email: "laila.mansouri@email.com",
    lastVisit: "2023-12-20",
    nextAppointment: null,
    status: "Inactive",
    profileComplete: true,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 5,
    name: "Youssef Idrissi",
    age: 38,
    gender: "Male",
    phone: "+212 6 11 22 33 44",
    email: "youssef.idrissi@email.com",
    lastVisit: "2024-01-12",
    nextAppointment: "2024-01-28",
    status: "Active",
    profileComplete: true,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 6,
    name: "Aicha Berrada",
    age: 42,
    gender: "Female",
    phone: "+212 6 77 88 99 00",
    email: "aicha.berrada@email.com",
    lastVisit: "2024-01-05",
    nextAppointment: "2024-01-26",
    status: "Active",
    profileComplete: false,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 7,
    name: "Khalid Benjelloun",
    age: 51,
    gender: "Male",
    phone: "+212 6 33 44 55 66",
    email: "khalid.benjelloun@email.com",
    lastVisit: "2024-01-14",
    nextAppointment: "2024-01-29",
    status: "Active",
    profileComplete: true,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 8,
    name: "Nadia Tazi",
    age: 29,
    gender: "Female",
    phone: "+212 6 66 77 88 99",
    email: "nadia.tazi@email.com",
    lastVisit: "2024-01-11",
    nextAppointment: null,
    status: "Active",
    profileComplete: false,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 9,
    name: "Rachid Amrani",
    age: 47,
    gender: "Male",
    phone: "+212 6 22 33 44 55",
    email: "rachid.amrani@email.com",
    lastVisit: "2024-01-09",
    nextAppointment: "2024-01-27",
    status: "Active",
    profileComplete: true,
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: 10,
    name: "Samira Ouali",
    age: 36,
    gender: "Female",
    phone: "+212 6 88 99 00 11",
    email: "samira.ouali@email.com",
    lastVisit: "2024-01-13",
    nextAppointment: "2024-01-31",
    status: "Active",
    profileComplete: false,
    avatar: "/placeholder.svg?height=40&width=40",
  },
] */


// EMPTY PATIENTS ARRAY TO START WITH EMPTY STATE


// Enhanced Empty State Component for No Patients
function NoPatients() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-8">
      {/* Medical Icons Background */}
      <div className="relative mb-8">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full flex items-center justify-center shadow-lg">
          <Users className="w-16 h-16 text-slate-800" />
        </div>
        {/* Floating medical icons */}
        <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
          <Heart className="w-4 h-4 text-green-600" />
        </div>
        <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
          <Stethoscope className="w-4 h-4 text-purple-600" />
        </div>
        <div className="absolute top-4 -left-4 w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center">
          <Calendar className="w-3 h-3 text-orange-600" />
        </div>
      </div>

      {/* Main Content */}
      <div className="text-center max-w-lg">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Welcome to Your Medical Practice</h2>
        <p className="text-slate-600 text-lg mb-6 leading-relaxed">
          Start building your patient database to manage appointments, medical records, and provide better healthcare.
        </p>

        {/* Features List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-sm">
          <div className="flex flex-col items-center p-4 bg-blue-50 rounded-lg">
            <Users className="w-6 h-6 text-slate-800 mb-2" />
            <span className="font-medium text-slate-700">Patient Records</span>
            <span className="text-slate-500 text-xs">Manage patient information</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-green-50 rounded-lg">
            <Calendar className="w-6 h-6 text-green-600 mb-2" />
            <span className="font-medium text-slate-700">Appointments</span>
            <span className="text-slate-500 text-xs">Schedule and track visits</span>
          </div>
          <div className="flex flex-col items-center p-4 bg-purple-50 rounded-lg">
            <Stethoscope className="w-6 h-6 text-purple-600 mb-2" />
            <span className="font-medium text-slate-700">Medical History</span>
            <span className="text-slate-500 text-xs">Track health records</span>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-3">
          <NewPatientDialog/>
          <p className="text-xs text-slate-500">
            Get started by adding patient information, contact details, and medical history
          </p>
        </div>
      </div>
    </div>
  )
}

// Empty State Component for No Search Results
function NoSearchResults({ searchTerm, onClearSearch }: { searchTerm: string; onClearSearch: () => void }) {
  
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <Search className="w-10 h-10 text-slate-400" />
      </div>
      <h3 className="text-xl font-semibold text-slate-900 mb-3">No patients found</h3>
      <p className="text-slate-600 text-center mb-6 max-w-md">
        We couldn't find any patients matching <span className="font-medium">"{searchTerm}"</span>. Try adjusting your
        search terms or check the spelling.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="outline" onClick={onClearSearch} className="px-6 bg-transparent">
          Clear Search
        </Button>
        <Button className="bg-slate-800 hover:bg-slate-900 px-6">
          <UserPlus className="w-4 h-4 mr-2" />
          Add New Patient
        </Button>
      </div>
    </div>
  )
}


export default function PatientsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [loadingPatients, setLoadingPatients] = useState(true)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [patientToDelete, setPatientToDelete] = useState<any>(null)
  const patientsPerPage = 10

  const [patients, setPatients] = useState<any[]>([])
  useEffect(() => {
    setLoadingPatients(true)
    const fetchPatients = async () => {
      const res = await loadPatients()
      if(res.success){
        setPatients(res.patients || [])
        console.log('patients', res.patients?.length)
        setLoadingPatients(false)
      }
      else{
        setLoadingPatients(false)
      }
    }
    fetchPatients()
  }, [])

  const filteredPatients = patients.filter(
    (patient) =>
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm),
  )

  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage)
  const startIndex = (currentPage - 1) * patientsPerPage
  const currentPatients = filteredPatients.slice(startIndex, startIndex + patientsPerPage)

  const handleClearSearch = () => {
    setSearchTerm("")
    setCurrentPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearchTerm(value)
    setCurrentPage(1)
  }



  const handleDeleteClick = (patient: any) => {
    setPatientToDelete(patient)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (patientToDelete) {
      setPatients((prev) => prev.filter((p) => p.id !== patientToDelete.id))
      setPatientToDelete(null)

      // Adjust current page if needed
      const newFilteredPatients = patients
        .filter((p) => p.id !== patientToDelete.id)
        .filter(
          (patient) =>
            patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            patient.phone.includes(searchTerm),
        )
      const newTotalPages = Math.ceil(newFilteredPatients.length / patientsPerPage)
      if (currentPage > newTotalPages && newTotalPages > 0) {
        setCurrentPage(newTotalPages)
      }
    }
  }




  return (
    <div className="min-h-screen bg-white">
      <MedicalNavbar />

      <div className="flex">
        {/* Left Sidebar */}
        <PatientsSidebar patientCreate={false} />

        {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
           {/* Main Content */}
        <div className="flex-1 p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
            {loadingPatients?
             <>
             <h1 className="text-xl font-bold text-slate-900">Loading...</h1>
             <p className="text-slate-600 mt-1">
               Loading your patient database...
             </p>
             </>
              : <>
              <h1 className="text-3xl font-bold text-slate-900">Patients</h1>
              <p className="text-slate-600 mt-1">
                Manage your patient database ({patients.length} total)
              </p>
              </>}
            </div>
          </div>

          {/* Search and Filters - Only show if there are patients */}
          {
            loadingPatients?
            <div className="flex items-center justify-center font-medium text-slate-600">
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Loading patients...
            </div>
            :
            <></>
          }
          
          {patients.length > 0 && !loadingPatients && (
            <div className="flex items-center space-x-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
                <Input
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          )}

          {patients.length === 0 && !loadingPatients ? (
            // Show enhanced empty state when no patients exist
            <NoPatients />
          ) : filteredPatients.length === 0 && !loadingPatients ? (
            // Show no search results when search returns nothing
            <NoSearchResults searchTerm={searchTerm} onClearSearch={handleClearSearch} />
          ) : !loadingPatients && patients.length > 0 ? (
          <Card className="mt-0 pt-0 mb-0 pb-0">
            <CardContent className="p-0 mt-0 pb-0 mb-0">
              <div className="overflow-x-auto mt-0 pt-0">
                <table className="w-full mt-0 pt-0">
                  <thead className="bg-slate-50 border-b border-slate-200 mt-0 py-3">
                    <tr className="mt-0 pt-0">
                      <th className="text-left p-4 font-semibold text-slate-900">Patient</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Contact</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Last Visit</th>
                      <th className="text-left p-4 font-semibold text-slate-900">Next Appointment</th>
                      <th className="text-right p-4 font-semibold text-slate-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentPatients.map((patient) => (
                      <tr key={patient.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="p-4">
                          <div className="flex items-center space-x-3">
                            <Avatar>
                              <AvatarImage src={patient.avatar || "/placeholder.svg"} />
                              <AvatarFallback>
                                {patient.firstName.charAt(0).toUpperCase() + patient.lastName.charAt(0).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="font-semibold text-slate-900">{patient.firstName + " " + patient.lastName}</div>
                              <div className="text-sm text-slate-500">
                                {patient.gender}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="space-y-1">
                            <div className="flex items-center text-sm text-slate-600">
                              <Phone className="w-3 h-3 mr-2" />
                              {patient.phone}
                            </div>
                            <div className="flex items-center text-sm text-slate-600">
                              <Mail className="w-3 h-3 mr-2" />
                              {patient.email}
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="text-sm text-slate-900">--</div>
                        </td>
                        <td className="p-4">
                          {patient.nextAppointment ? (
                            <div className="text-sm text-slate-900">--</div>
                          ) : (
                            <span className="text-sm text-slate-500">No appointment</span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                        <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreHorizontal className="w-4 h-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => {}} className="cursor-pointer">
                                    <Link href={`/patient/${patient.id}`} className="flex items-center justify-start">
                                      <Eye className="w-4 h-4 mr-2" />
                                    View Profile
                                    </Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => {}} className="cursor-pointer">
                                    <Link href={`/appointment`} className="flex items-center justify-start">
                                      <Calendar className="w-4 h-4 mr-2" />
                                    Schedule Appointment
                                    </Link>
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="text-red-600 focus:text-red-600 hover:text-red-600 flex items-center justify-start"
                                    onClick={() => handleDeleteClick(patient)}
                                  > <Trash className="w-4 h-4 mr-2" color="red" strokeWidth={2}/>
                                    Delete Patient
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
          ) : <></>}
          

            {/* Pagination - Only show if there are multiple pages */}
            {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <div className="text-sm text-slate-600">
                    Showing {startIndex + 1} to {Math.min(startIndex + patientsPerPage, filteredPatients.length)} of{" "}
                    {filteredPatients.length} patients
                    {searchTerm && ` (filtered from ${patients.length} total)`}
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                      disabled={currentPage === 1}
                    >
                      Previous
                    </Button>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum
                      if (totalPages <= 5) {
                        pageNum = i + 1
                      } else if (currentPage <= 3) {
                        pageNum = i + 1
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i
                      } else {
                        pageNum = currentPage - 2 + i
                      }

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
                    </Button>
                  </div>
                </div>
              )}  


        </div>
      </div>
    </div>
    <DeletePatientDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen} patient={patientToDelete} onConfirm={handleDeleteConfirm}/> 
    </div>
  )
}
