"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { User, FileText, AlertTriangle, Brain, Pill, Heart } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { MedicalNavbar } from "@/components/medical-navbar"
import { DashboardSidebar } from "@/components/sidebars/dashboard-sidebar"
import { AppointmentTabs } from "@/components/appointment-tabs"
import { QuickMetrics } from "@/components/quick-metrics"

export default function MedicalDashboard() {
  // Set today's date as default (December 26, 2024)
  const [selectedDate, setSelectedDate] = useState(new Date(2024, 11, 26)) // Month is 0-indexed, so 11 = December
  const [includedSections, setIncludedSections] = useState({
    motifConsultation: false,
    interrogatoire: true,
    atcds: true,
    medicaments: true,
    allergies: true,
    signesFonctionnels: true,
    signesAssocies: true,
    constantes: false,
    examenClinique: true,
  })

  const [observationMedicale, setObservationMedicale] = useState({
    motifConsultation: "",
    interrogatoire: {
      atcds: "",
      medicaments: "",
      allergies: "",
    },
    signesFonctionnels: "",
    signesAssocies: "",
    constantes: "",
    examenClinique: "",
  })

  const [discardDialogOpen, setDiscardDialogOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false) // Track if we're editing existing or creating new

  // Sample prefilled data for editing mode
  const sampleObservation = {
    motifConsultation: "Consultation de contrôle pour hypertension artérielle",
    interrogatoire: {
      atcds:
        "HTA diagnostiquée en 2018, diabète type 2 depuis 2020. Antécédents familiaux: père décédé d'infarctus à 65 ans, mère diabétique.",
      medicaments: "Lisinopril 10mg 1x/jour, Metformine 500mg 2x/jour, Aspirine 75mg 1x/jour",
      allergies: "Allergie à la pénicilline (éruption cutanée), intolérance au lactose",
    },
    signesFonctionnels: "Céphalées occasionnelles, fatigue en fin de journée",
    signesAssocies: "Légers vertiges lors des changements de position",
    constantes: "TA: 140/85 mmHg, FC: 72 bpm, Temp: 36.8°C, Poids: 78kg, Taille: 175cm",
    examenClinique:
      "Patient en bon état général. Auscultation cardiaque: rythme régulier, pas de souffle. Auscultation pulmonaire: murmure vésiculaire normal. Abdomen souple, indolore. Membres inférieurs: pas d'œdème.",
  }

  const toggleSection = (section: keyof typeof includedSections) => {
    setIncludedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleDiscard = () => {
    setObservationMedicale({
      motifConsultation: "",
      interrogatoire: {
        atcds: "",
        medicaments: "",
        allergies: "",
      },
      signesFonctionnels: "",
      signesAssocies: "",
      constantes: "",
      examenClinique: "",
    })
    setDiscardDialogOpen(false)
  }

  const handleSave = () => {
    // Here you would typically save to a backend
    console.log("Saving observation:", observationMedicale)
    // Show success message or redirect
  }

  const loadSampleData = () => {
    setObservationMedicale(sampleObservation)
    setIsEditing(true)
  }

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
  }

  const patientNotes = [
    { date: "5/14/2024", title: "" },
    { date: "4/26/2024", title: "Patient pr" },
  ]

  const noteSections = [
    { key: "motifConsultation", label: "Motif de Consultation", icon: FileText, defaultIncluded: false },
    { key: "interrogatoire", label: "Interrogatoire", icon: User, defaultIncluded: true },
    {
      key: "atcds",
      label: "ATCDs et FDRs",
      icon: Heart,
      defaultIncluded: true,
      isSubcategory: true,
    },
    {
      key: "medicaments",
      label: "Médicaments",
      icon: Pill,
      defaultIncluded: true,
      isSubcategory: true,
    },
    {
      key: "allergies",
      label: "Allergies",
      icon: AlertTriangle,
      defaultIncluded: true,
      isSubcategory: true,
    },
    { key: "signesFonctionnels", label: "Signes Fonctionnels", icon: FileText, defaultIncluded: true },
    {
      key: "signesAssocies",
      label: "Signes Associés",
      icon: AlertTriangle,
      defaultIncluded: true,
      isSubcategory: true,
    },
    { key: "constantes", label: "Constantes", icon: Brain, defaultIncluded: false },
    { key: "examenClinique", label: "Examen Clinique", icon: Brain, defaultIncluded: true },
  ]

  const [openTabs, setOpenTabs] = useState([{ id: "observation", title: "Observation médicale", closable: false }])
  const [activeTab, setActiveTab] = useState("observation")

  const addTab = (id: string, title: string) => {
    if (!openTabs.find((tab) => tab.id === id)) {
      setOpenTabs((prev) => [...prev, { id, title, closable: true }])
    }
    setActiveTab(id)
  }

  const closeTab = (tabId: string) => {
    if (tabId === "observation") return // Cannot close observation tab
    setOpenTabs((prev) => prev.filter((tab) => tab.id !== tabId))
    if (activeTab === tabId) {
      setActiveTab("observation")
    }
  }

  const [profileData, setProfileData] = useState({
    personalInfo: {
      fullName: "Don Falkner",
      dateOfBirth: "24 Aug 1981",
      age: "42 years old",
      gender: "Male",
      phone: "(850) 747-1312",
      address: "123 Main St, Tallahassee, FL 32301",
    },
    medicalInfo: {
      primaryCareProvider: "Dr. Chantal Kazandjian",
      bloodType: "O+",
      emergencyContact: "Jane Falkner - (850) 555-0123",
      knownAllergies: "Penicillin, Shellfish",
    },
    financialInfo: {
      insuranceProvider: "Blue Shield of Florida",
      policyNumber: "BSF-123456789",
      copay: "$20.00",
      deductible: "$1,500 (Met: $450)",
      ssn: "***-**-1234",
    },
  })

  const [editMode, setEditMode] = useState({
    personalInfo: false,
    medicalInfo: false,
    financialInfo: false,
  })

  const saveProfileSection = (section: keyof typeof editMode) => {
    setEditMode((prev) => ({ ...prev, [section]: false }))
    // Here you would typically save to a backend
    console.log(`Saved ${section}:`, profileData[section])
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <MedicalNavbar />

      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

        <div className="flex gap-6">
          {/* Left Column - Calendar with Outstanding Items */}
          <DashboardSidebar selectedDate={selectedDate} onDateSelect={handleDateSelect} />

          {/* Middle Column - Appointments (7/12 width on large screens) */}
          <div className="lg:w-7/12 flex-1">
            <AppointmentTabs selectedDate={selectedDate} />
          </div>

          {/* Right Column - Quick Metrics */}
          <QuickMetrics />
        </div>
      </div>

      {/* Discard Confirmation Dialog */}
      <Dialog open={discardDialogOpen} onOpenChange={setDiscardDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Discard Changes?</DialogTitle>
            <DialogDescription>
              Are you sure you want to discard all changes? This action cannot be undone and all unsaved data will be
              lost.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDiscardDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleDiscard} className="bg-orange-500 hover:bg-orange-600 text-white">
              Discard Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
