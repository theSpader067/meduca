"use client"

import { useEffect, useState } from "react"
import { MedicalNavbar } from "@/components/medical-navbar"
import { MessagePatientDialog } from "@/components/dialogs/message-patient-dialog"
import { EditQuickInfoDialog } from "@/components/dialogs/edit-quick-info-dialog"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MessageSquare,
  Plus,
  Loader2
} from "lucide-react"
import { PatientsSidebar } from "@/components/sidebars/patient-sidebar"
import { PatientOverviewTab } from "@/components/patient/patient-overview-tab"
import { PatientConsultationsTab } from "@/components/patient/patient-consultations-tab"
import { PatientRecordsTab } from "@/components/patient/patient-records-tab"
import { PatientInfoTab } from "@/components/patient/patient-info-tab"
import { loadPatientInfo, updatePatient } from "@/app/actions/patient"
import { CreateAppointmentDialog } from "@/components/dialogs/create-appointment-dialog"
import { useAuth } from "@clerk/nextjs"
import { redirect } from "next/navigation"

export interface PatientInfo {
  id: string
  firstName: string
  lastName: string
  dateOfBirth: string
  gender: string
  phone: string
  email: string
  address: string
  emergencyContact?: {
    name: string
    relationship: string
    phone: string
  }
  insurance?: {
    provider: string
    policyNumber: string
    groupNumber: string
  }
  primaryPhysician?: string
  allergies?: string[]
  medicalHistory?: string[]
}

export interface Consultation {
  id: string
  date: string
  motif: string
  status: "completed"
  notes?: {
    id: string
    content: string
    status: string
  }[]
}

export interface UnitLabTest {
  id: string
  name: string
  value: string
  range: string
  notes: string
}

export interface LabResult {
  id: string
  test: string
  date: string
  status: string
  value?: string
  range?: string
  notes?: string
  patientId: string
  unitLabTests: UnitLabTest[]
  orderedBy: string
}

export interface Medication {
  id: string
  patientId: string
  name: string
  ordonnance: string
  instructions: string
  status: string
  startedAt: string
  stoppedAt: string | null
}

export interface VitalSign {
  type: string
  value: string
  unit: string
  status: string
  icon: any
  color: string
  date: string
  time: string
}

export interface MedicalRecord {
  id: string
  records: any // Changed from specific object structure to any to match JsonValue
  patientId: string
  createdAt: string
  updatedAt: string
}







export default function PatientOverview() {
  const [patientInfo, setPatientInfo] = useState<PatientInfo|null>(null)
  const [createAppointmentDialogOpen, setCreateAppointmentDialogOpen] = useState(false)
  const { isLoaded, isSignedIn, userId, sessionId, getToken } = useAuth()
  const [patientId, setPatientId] = useState<string | null>(null)


  const handleCreateAppointment = (event: any) => {
    console.log(event)
  }
  useEffect(() => {
    const patientId = window.location.pathname.split("/").pop()
    setPatientId(patientId || null)
    const fetchPatientInfo = async () => {
      const response = await loadPatientInfo(patientId || "")
      if(response.success){
        console.log(response.patient)
        setPatientInfo(response.patient as PatientInfo)
      }else{
        console.log(response.message)
      }
    }
    fetchPatientInfo()
  }, [patientId])

  const [messageDialogOpen, setMessageDialogOpen] = useState(false)
  
  const [editQuickInfoDialogOpen, setEditQuickInfoDialogOpen] = useState(false)


  // ALL DATA ARRAYS SET TO EMPTY TO SHOW EMPTY STATES
  const [consultations] = useState<Consultation[]>([])

  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([])



  


  const handleUpdateQuickInfo = (updatedInfo: any) => {
    setPatientInfo((prev: any) => ({
      ...prev,
      phone: updatedInfo.phone,
      email: updatedInfo.email,
      emergencyContact: updatedInfo.emergencyContact,
      allergies: updatedInfo.allergies,
    }))
    const updatePatientInfo = async () => {
      await updatePatient(patientInfo?.id || "", updatedInfo)
    }
    updatePatientInfo()
    console.log(updatedInfo)
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <MedicalNavbar />

      <div className="flex">
        <div className="w-fit">
          <PatientsSidebar patientCreate={false} />
        </div>
        <div className="p-6 w-full">
         {patientInfo ? (
           <>
           {/* Patient Header */}
           <div className="mb-8 w-full">
           <div className="flex items-center justify-between">
             <div className="flex items-center space-x-4">
               <Avatar className="w-16 h-16">
                 <AvatarFallback className="bg-teal-100 text-teal-700 text-xl font-semibold border-2 border-teal-700 box-shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-2">
                   {patientInfo?.firstName[0].toUpperCase() + patientInfo?.lastName[0].toUpperCase()}
                 </AvatarFallback>
               </Avatar>
               <div>
                 <h1 className="text-3xl font-bold text-gray-900">{patientInfo?.firstName + " " + patientInfo?.lastName}</h1>
                 <div className="flex items-center space-x-4 text-gray-600 mt-1">
                   <span>{new Date().getFullYear() - new Date(patientInfo?.dateOfBirth || "").getFullYear()} years old</span>
                   <span>•</span>
                   <span>{patientInfo?.gender}</span>
                   <span>•</span>
                   <span>DOB: {new Date(patientInfo?.dateOfBirth || "").toLocaleDateString()}</span>
                 </div>
               </div>
             </div>
             <div className="flex space-x-2">
               <Button variant="outline" onClick={() => setMessageDialogOpen(true)}>
                 <MessageSquare className="w-4 h-4 mr-2" />
                 Message Patient
               </Button>
               <Button className="bg-slate-800 hover:bg-slate-900" onClick={() => setCreateAppointmentDialogOpen(true)}>
                 <Plus className="w-4 h-4 mr-2" />
                 New Appointment
               </Button>
             </div>
           </div>
         </div>

         <Tabs defaultValue="overview" className="space-y-6">
           <TabsList className="grid w-full grid-cols-4">
             <TabsTrigger value="overview">Overview</TabsTrigger>
             <TabsTrigger value="consultations">Consultations</TabsTrigger>
             <TabsTrigger value="records">Medical Records</TabsTrigger>
             <TabsTrigger value="info">Patient Info</TabsTrigger>
           </TabsList>

           <TabsContent value="overview" className="space-y-6">
             <PatientOverviewTab patientInfo={patientInfo!} setPatientInfo={setPatientInfo} />
           </TabsContent>

           <TabsContent value="consultations" className="space-y-6">
             <PatientConsultationsTab consultations={consultations}/>
           </TabsContent>

           <TabsContent value="records" className="space-y-6">
             <PatientRecordsTab medicalRecords={medicalRecords} setMedicalRecords={setMedicalRecords} patientId={patientId || ""} />
           </TabsContent>

           <TabsContent value="info" className="space-y-6">
             <PatientInfoTab patientInfo={patientInfo!} setPatientInfo={setPatientInfo} />
           </TabsContent>
         </Tabs>
         </>
         ) : (
          <div className="flex justify-center items-center h-full">
            <Loader2 className="w-10 h-10 animate-spin" />
          </div>
         )}
        </div>
      </div>

      {/* Dialogs */}
      <MessagePatientDialog
        open={messageDialogOpen}
        onOpenChange={setMessageDialogOpen}
        patientName={patientInfo?.firstName + " " + patientInfo?.lastName}
        patientEmail={patientInfo?.email || ""}
      />

      

      <EditQuickInfoDialog
        open={editQuickInfoDialogOpen}
        onOpenChange={setEditQuickInfoDialogOpen}
        patientInfo={{
          id: patientInfo?.id || "",
          firstName: patientInfo?.firstName || "",
          lastName: patientInfo?.lastName || "",
          dateOfBirth: patientInfo?.dateOfBirth || "",
          gender: patientInfo?.gender || "",
          phone: patientInfo?.phone || "",
          email: patientInfo?.email || "",
          address: patientInfo?.address || "",
          emergencyContact: patientInfo?.emergencyContact || {
            name: "",
            relationship: "",
            phone: "",
          },
          allergies: patientInfo?.allergies || [],
        }}
        onUpdateInfo={handleUpdateQuickInfo}
      />

    
      <CreateAppointmentDialog
        open={createAppointmentDialogOpen}
        onOpenChange={setCreateAppointmentDialogOpen}
        onCreateEvent={handleCreateAppointment}
        initialDate={new Date()}
      />
      

     
    </div>
  )
}
