"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import {
  User,
  FileText,
  AlertTriangle,
  Brain,
  ExternalLink,
  Minus,
  Plus,
  X,
  Pill,
  Heart,
  Stethoscope,
  Search,
  Users,
  Calendar,
  Clock,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { MedicalNavbar } from "@/components/medical-navbar"
import { HistoryTab } from "@/components/history-tab"
import { Label } from "@/components/ui/label"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Sample patient data for search
const samplePatients = [
  {
    id: "9001423",
    name: "Don Falkner",
    dob: "24 Aug 1981",
    age: 42,
    gender: "Male",
    phone: "(850) 747-1312",
    insurance: "Blue Shield of Florida",
  },
  {
    id: "9001424",
    name: "Sarah Johnson",
    dob: "15 Mar 1985",
    age: 38,
    gender: "Female",
    phone: "(850) 555-0123",
    insurance: "Aetna",
  },
  {
    id: "9001425",
    name: "Michael Chen",
    dob: "08 Dec 1975",
    age: 48,
    gender: "Male",
    phone: "(850) 555-0456",
    insurance: "United Healthcare",
  },
  {
    id: "9001426",
    name: "Emily Rodriguez",
    dob: "22 Jun 1990",
    age: 33,
    gender: "Female",
    phone: "(850) 555-0789",
    insurance: "Cigna",
  },
]

export default function EncounterNotePage() {
  const [selectedPatient, setSelectedPatient] = useState<(typeof samplePatients)[0] | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const [notesLoaded, setNotesLoaded] = useState(false)
  const [labsLoaded, setLabsLoaded] = useState(false)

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
    paraclinique: false,
    diagnosticEvoques: false,
    traitement: false,
    conclusion: false,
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
    paraclinique: "",
    diagnosticEvoques: "",
    traitement: "",
    conclusion: "",
  })

  const [discardDialogOpen, setDiscardDialogOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [consultIndex, setConsultIndex] = useState(1)
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [consultMetadata, setConsultMetadata] = useState({
    summary: "",
    type: "routine" as "routine" | "followup" | "specialist" | "urgent",
  })
  const [isExistingConsult, setIsExistingConsult] = useState(false)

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
    paraclinique: "ECG: rythme sinusal normal. Echo-doppler cardiaque: fonction systolique conservée.",
    diagnosticEvoques: "HTA bien contrôlée, diabète type 2 stable",
    traitement: "Poursuite du traitement actuel. Contrôle dans 3 mois.",
    conclusion: "Patient stable, bon contrôle tensionnel et glycémique. Poursuite du suivi habituel.",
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
      paraclinique: "",
      diagnosticEvoques: "",
      traitement: "",
      conclusion: "",
    })
    setDiscardDialogOpen(false)
  }

  const handleSave = () => {
    setSaveDialogOpen(true)
  }

  const handleSaveWithMetadata = () => {
    console.log("Saving observation:", observationMedicale)
    console.log("Metadata:", consultMetadata)

    setSaveDialogOpen(false)

    // Reset metadata
    setConsultMetadata({
      summary: "",
      type: "routine",
    })

  }

  const loadSampleData = () => {
    setObservationMedicale(sampleObservation)
    setIsEditing(true)
  }

  const patientNotes = [
    { date: "5/14/2024", title: "" },
    { date: "4/26/2024", title: "Patient pr" },
    { date: "4/12/2024", title: "Follow-up visit" },
    { date: "3/28/2024", title: "Initial consultation" },
    { date: "3/15/2024", title: "Lab results review" },
    { date: "3/01/2024", title: "Medication adjustment" },
    { date: "2/15/2024", title: "Routine checkup" },
    { date: "2/01/2024", title: "Blood pressure monitoring" },
  ]

  const labStudies = [
    { date: "12/15/2023", title: "CBC" },
    { date: "11/28/2023", title: "Lipid Panel" },
    { date: "10/10/2023", title: "HbA1c" },
    { date: "09/22/2023", title: "Thyroid Function" },
    { date: "08/15/2023", title: "Urinalysis" },
    { date: "07/30/2023", title: "Comprehensive Metabolic Panel" },
    { date: "07/15/2023", title: "Vitamin D" },
    { date: "06/28/2023", title: "PSA" },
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
      label: "Médicaments et Allergies",
      icon: Pill,
      defaultIncluded: true,
      isSubcategory: true,
    },
    { key: "signesFonctionnels", label: "Signes Fonctionnels et Associés", icon: FileText, defaultIncluded: true },
    { key: "constantes", label: "Constantes", icon: Brain, defaultIncluded: false },
    { key: "examenClinique", label: "Examen Clinique", icon: Stethoscope, defaultIncluded: true },
    { key: "paraclinique", label: "Paraclinique", icon: Brain, defaultIncluded: false },
    { key: "diagnosticEvoques", label: "Diagnostic évoqués", icon: AlertTriangle, defaultIncluded: false },
    { key: "traitement", label: "Traitement", icon: Pill, defaultIncluded: false },
    { key: "conclusion", label: "Conclusion", icon: FileText, defaultIncluded: false },
  ]

  const [openTabs, setOpenTabs] = useState([{ id: "consult-001", title: "Consult - 001", closable: false }])
  const [activeTab, setActiveTab] = useState("consult-001")

  const addTab = (id: string, title: string) => {
    if (!openTabs.find((tab) => tab.id === id)) {
      setOpenTabs((prev) => [...prev, { id, title, closable: true }])
    }
    setActiveTab(id)

    // Check if this is an existing consultation from history
    if (id.startsWith("consult-h")) {
      setIsExistingConsult(true)
      // Load sample data for existing consultations
      setObservationMedicale(sampleObservation)
    }
  }

  const closeTab = (tabId: string) => {
    if (tabId === "consult-001") return
    setOpenTabs((prev) => prev.filter((tab) => tab.id !== tabId))
    if (activeTab === tabId) {
      setActiveTab("consult-001")
    }
  }

  const createNewConsult = () => {
    const newIndex = consultIndex + 1
    const newConsultId = `consult-${String(newIndex).padStart(3, "0")}`
    const newConsultTitle = `Consult - ${String(newIndex).padStart(3, "0")}`

    setConsultIndex(newIndex)
    setIsExistingConsult(false)

    // Reset observation data for new consult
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
      paraclinique: "",
      diagnosticEvoques: "",
      traitement: "",
      conclusion: "",
    })

    // Add new tab
    if (!openTabs.find((tab) => tab.id === newConsultId)) {
      setOpenTabs((prev) => [...prev, { id: newConsultId, title: newConsultTitle, closable: true }])
    }
    setActiveTab(newConsultId)
    setIsEditing(false)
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
    console.log(`Saved ${section}:`, profileData[section])
  }

  const handlePatientSelect = (patient: (typeof samplePatients)[0]) => {
    setSelectedPatient(patient)
    setSearchOpen(false)
    setSearchValue("")
    // Reset loaded states when selecting new patient
    setNotesLoaded(false)
    setLabsLoaded(false)
  }

  const loadPatientNotes = () => {
    setNotesLoaded(true)
   
  }

  const loadLabStudies = () => {
    setLabsLoaded(true)
    
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <MedicalNavbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-slate-100 to-gray-100 shadow-sm border-b border-gray-200">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-slate-200/50 rounded-full">
                <Stethoscope className="w-6 h-6 text-slate-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800 mb-1">Encounter Note</h1>
                {selectedPatient ? (
                  <div className="flex items-center space-x-4 text-slate-600">
                    <span className="font-medium">{selectedPatient.name}</span>
                    <span>•</span>
                    <span>MRN: {selectedPatient.id}</span>
                    <span>•</span>
                    <span>
                      DOB: {selectedPatient.dob} ({selectedPatient.age} yo)
                    </span>
                  </div>
                ) : (
                  <p className="text-slate-600">Select a patient to begin creating an encounter note</p>
                )}
              </div>
            </div>

            {/* Patient Search */}
            <div className="flex items-center space-x-4">
              <Popover open={searchOpen} onOpenChange={setSearchOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={searchOpen}
                    className="w-80 justify-between bg-white"
                  >
                    {selectedPatient ? selectedPatient.name : "Search patients..."}
                    <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-0">
                  <Command>
                    <CommandInput placeholder="Search patients..." />
                    <CommandEmpty>No patient found.</CommandEmpty>
                    <CommandList>
                      <CommandGroup>
                        {samplePatients.map((patient) => (
                          <CommandItem
                            key={patient.id}
                            value={patient.name}
                            onSelect={() => handlePatientSelect(patient)}
                            className="cursor-pointer"
                          >
                            <div className="flex items-center space-x-3 w-full">
                              <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                                <User className="w-4 h-4 text-slate-600" />
                              </div>
                              <div className="flex-1">
                                <div className="font-medium">{patient.name}</div>
                                <div className="text-sm text-slate-500">
                                  MRN: {patient.id} • {patient.dob} • {patient.gender}
                                </div>
                              </div>
                            </div>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-64 bg-slate-50/90 backdrop-blur-sm border-r border-gray-200 min-h-screen shadow-sm">
          {/* Patient Info */}
          <div className="p-4 border-b border-blue-200/30">
            {selectedPatient ? (
              <div
                className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm cursor-pointer hover:shadow-md hover:bg-gray-50 transition-all duration-200"
                onClick={() => addTab("profile", "Profile")}
              >
                <h2 className="font-semibold text-slate-800 mb-3 flex items-center">
                  <User className="w-4 h-4 mr-2 text-slate-500" />
                  {selectedPatient.name}
                </h2>
                <div className="space-y-2 text-sm text-slate-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                    <span>{selectedPatient.dob}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span>
                      {selectedPatient.age} yo, {selectedPatient.gender}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-slate-500 rounded-full"></div>
                    <span>{selectedPatient.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                    <span>{selectedPatient.insurance}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm text-center">
                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="font-medium text-slate-800 mb-2">No Patient Selected</h3>
                <p className="text-sm text-slate-500">Use the search bar above to select a patient</p>
              </div>
            )}
          </div>

          {/* Create New Observation Button */}
          <div className="p-4 border-b border-blue-200/30">
            <Button
              className="w-full bg-slate-600 hover:bg-slate-700 text-white shadow-sm"
              onClick={createNewConsult}
              disabled={!selectedPatient}
            >
              <Plus className="w-4 h-4 mr-2" />
              New Observation
            </Button>
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-2">
            <div
              className={`flex items-center justify-between text-sm p-2 rounded-lg transition-colors ${
                selectedPatient
                  ? "text-slate-600 hover:text-slate-800 cursor-pointer hover:bg-slate-100"
                  : "text-slate-400 cursor-not-allowed"
              }`}
              onClick={() => selectedPatient && addTab("profile", "Profile")}
            >
              <span className="font-medium">Profile</span>
              <ExternalLink className="w-4 h-4" />
            </div>
            <div
              className={`flex items-center justify-between text-sm p-2 rounded-lg transition-colors ${
                selectedPatient
                  ? "text-slate-600 hover:text-slate-800 cursor-pointer hover:bg-slate-100"
                  : "text-slate-400 cursor-not-allowed"
              }`}
              onClick={() => selectedPatient && addTab("history", "History")}
            >
              <span className="font-medium">History</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>

          <Separator className="bg-gray-200" />

          {/* Patient Notes */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800 flex items-center">
                <FileText className="w-4 h-4 mr-2 text-slate-500" />
                Patient Notes
              </h3>
              {selectedPatient && !notesLoaded && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={loadPatientNotes}
                  className="text-xs text-blue-600 hover:text-blue-800 p-1 h-auto"
                >
                  Tous
                </Button>
              )}
            </div>

            {!selectedPatient ? (
              <div className="text-center py-6">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <FileText className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-sm text-slate-500">Select a patient to view notes</p>
              </div>
            ) : !notesLoaded ? (
              <div className="text-center py-6">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Clock className="w-4 h-4 text-blue-500" />
                </div>
                <p className="text-sm text-slate-500 mb-2">Notes not loaded</p>
                <Button variant="outline" size="sm" onClick={loadPatientNotes} className="text-xs bg-transparent">
                  Load Recent Notes
                </Button>
              </div>
            ) : (
              <div className="max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                <div className="space-y-1">
                  {patientNotes.map((note, index) => (
                    <div
                      key={index}
                      className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer p-1.5 rounded hover:bg-blue-50 transition-colors"
                    >
                      {note.date} {note.title && `- ${note.title}`}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Separator className="bg-gray-200" />

          {/* Labs/Studies */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800 flex items-center">
                <Brain className="w-4 h-4 mr-2 text-slate-500" />
                Labs/Studies
              </h3>
              {selectedPatient && !labsLoaded && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={loadLabStudies}
                  className="text-xs text-blue-600 hover:text-blue-800 p-1 h-auto"
                >
                  Tous
                </Button>
              )}
            </div>

            {!selectedPatient ? (
              <div className="text-center py-6">
                <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Brain className="w-4 h-4 text-slate-400" />
                </div>
                <p className="text-sm text-slate-500">Select a patient to view labs</p>
              </div>
            ) : !labsLoaded ? (
              <div className="text-center py-6">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Calendar className="w-4 h-4 text-green-500" />
                </div>
                <p className="text-sm text-slate-500 mb-2">Labs not loaded</p>
                <Button variant="outline" size="sm" onClick={loadLabStudies} className="text-xs bg-transparent">
                  Load Recent Labs
                </Button>
              </div>
            ) : (
              <div className="max-h-32 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                <div className="space-y-1">
                  {labStudies.map((study, index) => (
                    <div
                      key={index}
                      className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer p-1.5 rounded hover:bg-blue-50 transition-colors"
                      onClick={() =>
                        addTab(
                          `${study.title.toLowerCase().replace(/\s+/g, "-")}-${study.date}`,
                          `${study.title} - ${study.date}`,
                        )
                      }
                    >
                      {study.title} - {study.date}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Separator className="bg-gray-200" />

          {/* Note Sections */}
          <div className="p-4">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center">
              <FileText className="w-4 h-4 mr-2 text-slate-500" />
              Note Sections
            </h3>
            <div className="space-y-1">
              {noteSections.map((section) => (
                <div
                  key={section.key}
                  className={`flex items-center justify-between py-2 px-2 rounded hover:bg-blue-50 transition-colors ${section.isSubcategory ? "ml-4" : ""}`}
                >
                  <div className="flex items-center space-x-2 text-sm text-slate-700">
                    <section.icon className="w-4 h-4 text-slate-500" />
                    <span>{section.label}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto hover:bg-blue-100"
                    onClick={() => toggleSection(section.key as keyof typeof includedSections)}
                  >
                    {includedSections[section.key as keyof typeof includedSections] ? (
                      <Minus className="w-4 h-4 text-red-500" />
                    ) : (
                      <Plus className="w-4 h-4 text-green-500" />
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {!selectedPatient ? (
            // Empty State
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-md">
                <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Stethoscope className="w-12 h-12 text-slate-400" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-4">No Patient Selected</h2>
                <p className="text-slate-600 mb-6">
                  Please select a patient using the search bar above to begin creating an encounter note.
                </p>
                <div className="flex items-center justify-center space-x-2 text-sm text-slate-500">
                  <Search className="w-4 h-4" />
                  <span>Use the search bar in the top right to find patients</span>
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <div className="flex space-x-1 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 pb-px">
                  {openTabs.map((tab) => (
                    <div
                      key={tab.id}
                      className={`flex items-center px-4 py-3 border-b-2 cursor-pointer transition-all whitespace-nowrap min-w-fit ${
                        activeTab === tab.id
                          ? "border-slate-500 text-slate-700 bg-gradient-to-t from-slate-50 to-transparent"
                          : "border-transparent text-slate-600 hover:text-slate-800 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      <span className="font-medium">{tab.title}</span>
                      {tab.closable && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            closeTab(tab.id)
                          }}
                          className="ml-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded p-1"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={() => addTab("table", "Table")}
                    className="px-3 py-3 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-t whitespace-nowrap min-w-fit"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Tab Content */}
              {activeTab.startsWith("consult-") && (
                <div>
                  {/* Observation Médicale */}
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                    <div className="p-6">
                      {/* Motif de Consultation Section */}
                      {includedSections.motifConsultation && (
                        <div className="mb-8">
                          <h3 className="font-semibold text-slate-700 mb-4 text-lg flex items-center">
                            <FileText className="w-5 h-5 mr-2" />
                            Motif de Consultation
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.motifConsultation}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, motifConsultation: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={2}
                              placeholder="Motif de la consultation..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Interrogatoire Section */}
                      {includedSections.interrogatoire && (
                        <div className="mb-8">
                          <h3 className="font-semibold text-slate-700 mb-4 text-lg flex items-center">
                            <User className="w-5 h-5 mr-2" />
                            Interrogatoire
                          </h3>

                          {/* ATCDs et FDRs */}
                          {includedSections.atcds && (
                            <div className="mb-4">
                              <h4 className="font-medium text-slate-800 mb-2 flex items-center">
                                <Heart className="w-4 h-4 mr-2 text-red-500" />
                                ATCDs et FDRs
                              </h4>
                              <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                                <Textarea
                                  value={observationMedicale.interrogatoire.atcds}
                                  onChange={(e) =>
                                    setObservationMedicale((prev) => ({
                                      ...prev,
                                      interrogatoire: { ...prev.interrogatoire, atcds: e.target.value },
                                    }))
                                  }
                                  className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                                  rows={3}
                                  placeholder="Antécédents médicaux, chirurgicaux, familiaux et facteurs de risque..."
                                />
                              </div>
                            </div>
                          )}

                          {/* Médicaments et Allergies Combined */}
                          {includedSections.medicaments && (
                            <div className="mb-4">
                              <h4 className="font-medium text-slate-800 mb-2 flex items-center">
                                <Pill className="w-4 h-4 mr-2 text-blue-500" />
                                Médicaments et Allergies
                              </h4>
                              <div className="space-y-3">
                                <div>
                                  <label className="text-sm font-medium text-slate-600 mb-1 block">Médicaments</label>
                                  <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                                    <Textarea
                                      value={observationMedicale.interrogatoire.medicaments}
                                      onChange={(e) =>
                                        setObservationMedicale((prev) => ({
                                          ...prev,
                                          interrogatoire: { ...prev.interrogatoire, medicaments: e.target.value },
                                        }))
                                      }
                                      className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                                      rows={2}
                                      placeholder="Traitements en cours..."
                                    />
                                  </div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium text-slate-600 mb-1 block">Allergies</label>
                                  <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                                    <Textarea
                                      value={observationMedicale.interrogatoire.allergies}
                                      onChange={(e) =>
                                        setObservationMedicale((prev) => ({
                                          ...prev,
                                          interrogatoire: { ...prev.interrogatoire, allergies: e.target.value },
                                        }))
                                      }
                                      className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                                      rows={2}
                                      placeholder="Allergies connues..."
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Signes Fonctionnels et Associés Combined */}
                      {includedSections.signesFonctionnels && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <FileText className="w-5 h-5 mr-2" />
                            Signes Fonctionnels et Associés
                          </h3>
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-medium text-slate-600 mb-1 block">
                                Signes Fonctionnels
                              </label>
                              <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                                <Textarea
                                  value={observationMedicale.signesFonctionnels}
                                  onChange={(e) =>
                                    setObservationMedicale((prev) => ({ ...prev, signesFonctionnels: e.target.value }))
                                  }
                                  className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                                  rows={2}
                                  placeholder="Symptômes rapportés par le patient..."
                                />
                              </div>
                            </div>

                            {includedSections.signesAssocies && (
                              <div>
                                <label className="text-sm font-medium text-slate-600 mb-1 block">Signes Associés</label>
                                <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                                  <Textarea
                                    value={observationMedicale.signesAssocies}
                                    onChange={(e) =>
                                      setObservationMedicale((prev) => ({ ...prev, signesAssocies: e.target.value }))
                                    }
                                    className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                                    rows={2}
                                    placeholder="Signes associés aux symptômes principaux..."
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Constantes Section */}
                      {includedSections.constantes && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <Brain className="w-5 h-5 mr-2" />
                            Constantes
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.constantes}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, constantes: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={3}
                              placeholder="Tension artérielle, fréquence cardiaque, température, poids, taille..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Examen Clinique Section */}
                      {includedSections.examenClinique && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <Stethoscope className="w-5 h-5 mr-2" />
                            Examen Clinique
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.examenClinique}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, examenClinique: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={8}
                              placeholder="Résultats de l'examen physique..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Paraclinique Section */}
                      {includedSections.paraclinique && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <Brain className="w-5 h-5 mr-2" />
                            Paraclinique
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.paraclinique}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, paraclinique: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={4}
                              placeholder="Examens complémentaires, imagerie, biologie..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Diagnostic évoqués Section */}
                      {includedSections.diagnosticEvoques && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <AlertTriangle className="w-5 h-5 mr-2" />
                            Diagnostic évoqués
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.diagnosticEvoques}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, diagnosticEvoques: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={3}
                              placeholder="Diagnostics différentiels et hypothèses diagnostiques..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Traitement Section */}
                      {includedSections.traitement && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <Pill className="w-5 h-5 mr-2" />
                            Traitement
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.traitement}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, traitement: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={4}
                              placeholder="Plan thérapeutique, prescriptions, recommandations..."
                            />
                          </div>
                        </div>
                      )}

                      {/* Conclusion Section */}
                      {includedSections.conclusion && (
                        <div className="mb-6">
                          <h3 className="font-semibold text-slate-700 mb-3 text-lg flex items-center">
                            <FileText className="w-5 h-5 mr-2" />
                            Conclusion
                          </h3>
                          <div className="bg-slate-50 p-2 rounded-lg border border-gray-200">
                            <Textarea
                              value={observationMedicale.conclusion}
                              onChange={(e) =>
                                setObservationMedicale((prev) => ({ ...prev, conclusion: e.target.value }))
                              }
                              className="border-0 bg-transparent resize-none focus:ring-0 placeholder:text-slate-400 p-1"
                              rows={3}
                              placeholder="Synthèse et plan de suivi..."
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-3 p-6 pt-0 border-t border-gray-200 bg-slate-50/50 rounded-b-xl">
                      {isExistingConsult && (
                        <Button
                          variant="outline"
                          onClick={() => setDiscardDialogOpen(true)}
                          className="bg-orange-500 hover:bg-orange-600 text-white border-orange-500 hover:border-orange-600"
                        >
                          Discard
                        </Button>
                      )}
                      <Button onClick={handleSave} className="bg-slate-600 hover:bg-slate-700 text-white shadow-sm">
                        Save
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "table" && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Table View</h3>
                  <p className="text-slate-600">Table content will be displayed here.</p>
                </div>
              )}

              {activeTab === "profile" && (
                <div className="p-6">
                  <div className="space-y-6">
                    {/* Personal Info Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-slate-800 flex items-center">
                          <User className="w-5 h-5 mr-2 text-slate-500" />
                          Personal Information
                        </h4>
                        <div className="space-x-2">
                          {editMode.personalInfo ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditMode((prev) => ({ ...prev, personalInfo: false }))}
                              >
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => saveProfileSection("personalInfo")}
                                className="bg-slate-600 hover:bg-slate-700"
                              >
                                Save
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditMode((prev) => ({ ...prev, personalInfo: true }))}
                            >
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium text-slate-600">Full Name:</span>
                          {editMode.personalInfo ? (
                            <Input
                              value={profileData.personalInfo.fullName}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  personalInfo: { ...prev.personalInfo, fullName: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.personalInfo.fullName}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Date of Birth:</span>
                          {editMode.personalInfo ? (
                            <Input
                              value={profileData.personalInfo.dateOfBirth}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  personalInfo: { ...prev.personalInfo, dateOfBirth: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.personalInfo.dateOfBirth}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Age:</span>
                          {editMode.personalInfo ? (
                            <Input
                              value={profileData.personalInfo.age}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  personalInfo: { ...prev.personalInfo, age: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.personalInfo.age}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Gender:</span>
                          {editMode.personalInfo ? (
                            <Select
                              value={profileData.personalInfo.gender}
                              onValueChange={(value) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  personalInfo: { ...prev.personalInfo, gender: value },
                                }))
                              }
                            >
                              <SelectTrigger className="mt-1 p-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <div className="text-slate-800">{profileData.personalInfo.gender}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Phone:</span>
                          {editMode.personalInfo ? (
                            <Input
                              value={profileData.personalInfo.phone}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  personalInfo: { ...prev.personalInfo, phone: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.personalInfo.phone}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Address:</span>
                          {editMode.personalInfo ? (
                            <Textarea
                              value={profileData.personalInfo.address}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  personalInfo: { ...prev.personalInfo, address: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                              rows={2}
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.personalInfo.address}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Medical Info Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-slate-800 flex items-center">
                          <Heart className="w-5 h-5 mr-2 text-slate-500" />
                          Medical Information
                        </h4>
                        <div className="space-x-2">
                          {editMode.medicalInfo ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditMode((prev) => ({ ...prev, medicalInfo: false }))}
                              >
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => saveProfileSection("medicalInfo")}
                                className="bg-slate-600 hover:bg-slate-700"
                              >
                                Save
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditMode((prev) => ({ ...prev, medicalInfo: true }))}
                            >
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="font-medium text-slate-600">Primary Care Provider:</span>
                          {editMode.medicalInfo ? (
                            <Input
                              value={profileData.medicalInfo.primaryCareProvider}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  medicalInfo: { ...prev.medicalInfo, primaryCareProvider: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.medicalInfo.primaryCareProvider}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Blood Type:</span>
                          {editMode.medicalInfo ? (
                            <Select
                              value={profileData.medicalInfo.bloodType}
                              onValueChange={(value) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  medicalInfo: { ...prev.medicalInfo, bloodType: value },
                                }))
                              }
                            >
                              <SelectTrigger className="mt-1 p-1">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="A+">A+</SelectItem>
                                <SelectItem value="A-">A-</SelectItem>
                                <SelectItem value="B+">B+</SelectItem>
                                <SelectItem value="B-">B-</SelectItem>
                                <SelectItem value="AB+">AB+</SelectItem>
                                <SelectItem value="AB-">AB-</SelectItem>
                                <SelectItem value="O+">O+</SelectItem>
                                <SelectItem value="O-">O-</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <div className="text-slate-800">{profileData.medicalInfo.bloodType}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Emergency Contact:</span>
                          {editMode.medicalInfo ? (
                            <Input
                              value={profileData.medicalInfo.emergencyContact}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  medicalInfo: { ...prev.medicalInfo, emergencyContact: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.medicalInfo.emergencyContact}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Known Allergies:</span>
                          {editMode.medicalInfo ? (
                            <Textarea
                              value={profileData.medicalInfo.knownAllergies}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  medicalInfo: { ...prev.medicalInfo, knownAllergies: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                              rows={2}
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.medicalInfo.knownAllergies}</div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Tax/Financial Info Section */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-lg font-semibold text-slate-800 flex items-center">
                          <Brain className="w-5 h-5 mr-2 text-slate-500" />
                          Tax/Financial Information
                        </h4>
                        <div className="space-x-2">
                          {editMode.financialInfo ? (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setEditMode((prev) => ({ ...prev, financialInfo: false }))}
                              >
                                Cancel
                              </Button>
                              <Button
                                size="sm"
                                onClick={() => saveProfileSection("financialInfo")}
                                className="bg-slate-600 hover:bg-slate-700"
                              >
                                Save
                              </Button>
                            </>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditMode((prev) => ({ ...prev, financialInfo: true }))}
                            >
                              Edit
                            </Button>
                          )}
                        </div>
                      </div>
                      <div className="space-y-3 text-sm">
                        <div>
                          <span className="font-medium text-slate-600">Insurance Provider:</span>
                          {editMode.financialInfo ? (
                            <Input
                              value={profileData.financialInfo.insuranceProvider}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  financialInfo: { ...prev.financialInfo, insuranceProvider: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.financialInfo.insuranceProvider}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Policy Number:</span>
                          {editMode.financialInfo ? (
                            <Input
                              value={profileData.financialInfo.policyNumber}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  financialInfo: { ...prev.financialInfo, policyNumber: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.financialInfo.policyNumber}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Copay:</span>
                          {editMode.financialInfo ? (
                            <Input
                              value={profileData.financialInfo.copay}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  financialInfo: { ...prev.financialInfo, copay: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.financialInfo.copay}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">Deductible:</span>
                          {editMode.financialInfo ? (
                            <Input
                              value={profileData.financialInfo.deductible}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  financialInfo: { ...prev.financialInfo, deductible: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.financialInfo.deductible}</div>
                          )}
                        </div>
                        <div>
                          <span className="font-medium text-slate-600">SSN:</span>
                          {editMode.financialInfo ? (
                            <Input
                              value={profileData.financialInfo.ssn}
                              onChange={(e) =>
                                setProfileData((prev) => ({
                                  ...prev,
                                  financialInfo: { ...prev.financialInfo, ssn: e.target.value },
                                }))
                              }
                              className="mt-1 p-1"
                              type="password"
                            />
                          ) : (
                            <div className="text-slate-800">{profileData.financialInfo.ssn}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "history" && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-slate-500" />
                    Consultation History
                  </h3>
                  <HistoryTab onConsultClick={(consultId, consultTitle) => addTab(consultId, consultTitle)} />
                </div>
              )}

              {activeTab.includes("cbc") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">CBC Results</h3>
                  <p className="text-slate-600">Complete Blood Count results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("lipid") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Lipid Panel Results</h3>
                  <p className="text-slate-600">Lipid panel results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("hba1c") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">HbA1c Results</h3>
                  <p className="text-slate-600">HbA1c test results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("thyroid") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Thyroid Function Results</h3>
                  <p className="text-slate-600">Thyroid function test results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("urinalysis") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Urinalysis Results</h3>
                  <p className="text-slate-600">Urinalysis results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("comprehensive-metabolic-panel") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Comprehensive Metabolic Panel Results</h3>
                  <p className="text-slate-600">Comprehensive Metabolic Panel results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("vitamin-d") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">Vitamin D Results</h3>
                  <p className="text-slate-600">Vitamin D test results will be displayed here.</p>
                </div>
              )}

              {activeTab.includes("psa") && (
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-200">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">PSA Results</h3>
                  <p className="text-slate-600">PSA test results will be displayed here.</p>
                </div>
              )}
            </>
          )}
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

      {/* Save Metadata Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Save Consultation Note</DialogTitle>
            <DialogDescription>
              Please provide additional information about this consultation before saving.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="summary">Summary</Label>
              <Textarea
                id="summary"
                value={consultMetadata.summary}
                onChange={(e) => setConsultMetadata((prev) => ({ ...prev, summary: e.target.value }))}
                placeholder="Brief summary of the consultation..."
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Consultation Type</Label>
              <Select
                value={consultMetadata.type}
                onValueChange={(value: "routine" | "followup" | "specialist" | "urgent") =>
                  setConsultMetadata((prev) => ({ ...prev, type: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="routine">Routine</SelectItem>
                  <SelectItem value="followup">Follow-up</SelectItem>
                  <SelectItem value="specialist">Specialist</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveWithMetadata} className="bg-slate-600 hover:bg-slate-700">
              Save Consultation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
