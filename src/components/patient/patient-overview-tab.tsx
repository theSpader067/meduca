"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, Calendar, Droplets, Edit, FileText, Gauge, Heart, Loader2, Mail, Phone, Pill, TestTube, Thermometer, User, Weight } from "lucide-react"
import { Plus } from "lucide-react"
import { Eye } from "lucide-react"
import { Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useEffect, useState } from "react"
import { Consultation, LabResult, Medication, VitalSign, MedicalRecord, PatientInfo } from "@/app/patient/[[...patient_id]]/page"
import { EditMedicationDialog } from "../dialogs/edit-medication-dialog"
import { AddMedicationDialog } from "../dialogs/add-medications-dialog"
import { ViewLabResultsDialog } from "../dialogs/view-lab-results-dialog"
import { OrderLabsDialog } from "../dialogs/order-labs-dialog"
import { RecordVitalsDialog } from "../dialogs/record-vitals-dialog"
import { DeleteConfirmationDialog } from "../dialogs/delete-confirmation-dialog"
import { getConsultations, getLabResults, getMedicalRecords, getMedications, getVitalSigns } from "@/app/actions/patient-overview"
import { EditQuickInfoDialog } from "../dialogs/edit-quick-info-dialog"


// Empty State Components
function EmptyLabResults() {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
          <TestTube className="w-8 h-8 text-blue-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">No Lab Results</h3>
        <p className="text-slate-600 mb-4 max-w-sm">
          No lab results have been recorded yet. Order new lab tests to start tracking patient results.
        </p>
      </div>
    )
  }
  
  function EmptyMedications() {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-4">
          <Pill className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900 mb-2">No Medications</h3>
        <p className="text-slate-600 mb-4 max-w-sm">
          No medications have been prescribed yet. Add medications to track patient prescriptions.
        </p>
        <Button variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          Add First Medication
        </Button>
      </div>
    )
  }
  
  function EmptyVitalSigns() {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mb-3">
          <Activity className="w-6 h-6 text-red-400" />
        </div>
        <h4 className="font-medium text-slate-900 mb-2">No Vital Signs</h4>
        <p className="text-sm text-slate-600 mb-4">Record patient vital signs to track health metrics</p>
        
      </div>
    )
  }
  
 

  
export function PatientOverviewTab( {patientInfo, setPatientInfo}: {patientInfo: PatientInfo, setPatientInfo: (patientInfo: PatientInfo) => void} ) {
    const [orderLabsDialogOpen, setOrderLabsDialogOpen] = useState(false)
    const [addMedicationDialogOpen, setAddMedicationDialogOpen] = useState(false)
    const [editMedicationDialogOpen, setEditMedicationDialogOpen] = useState(false)
    const [deleteMedicationDialogOpen, setDeleteMedicationDialogOpen] = useState(false)
    
    const [recordVitalsDialogOpen, setRecordVitalsDialogOpen] = useState(false)
    const [viewLabResultsDialogOpen, setViewLabResultsDialogOpen] = useState(false)
    const [selectedLabResult, setSelectedLabResult] = useState<LabResult | null>(null)
    const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null)
    const [labResults, setLabResults] = useState<LabResult[]>([])
    const [medications, setMedications] = useState<Medication[]>([])
    const [vitalSigns, setVitalSigns] = useState<VitalSign[]>([])
    const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>([])
    const [consultations, setConsultations] = useState<Consultation[]>([])
    const [deleteTarget, setDeleteTarget] = useState<{ type: string; id: string; name: string } | null>(null)
    const [deleteConfirmationDialogOpen, setDeleteConfirmationDialogOpen] = useState(false)
    const [editQuickInfoDialogOpen, setEditQuickInfoDialogOpen] = useState(false)
    const [fetchingLabResults, setFetchingLabResults] = useState(false)
    const [fetchingMedications, setFetchingMedications] = useState(false)
    const [fetchingVitalSigns, setFetchingVitalSigns] = useState(false)
    const [fetchingMedicalRecords, setFetchingMedicalRecords] = useState(false)
    const [fetchingConsultations, setFetchingConsultations] = useState(false)

    useEffect(() => {
        const fetchOverview = async () => {
            setFetchingLabResults(true)
            setFetchingMedications(true)
            setFetchingVitalSigns(true)
            setFetchingMedicalRecords(true)
            setFetchingConsultations(true)

            const labResults: LabResult[] = await getLabResults(patientInfo.id)
            setLabResults(labResults)
            setFetchingLabResults(false)

            
            const medications: Medication[] = await getMedications(patientInfo.id)
            setMedications(medications)
            setFetchingMedications(false)

            const vitalSigns: VitalSign[] = await getVitalSigns(patientInfo.id)
            setVitalSigns(vitalSigns)
            setFetchingVitalSigns(false)

            const medicalRecords: MedicalRecord[] = await getMedicalRecords(patientInfo.id)
            setMedicalRecords(medicalRecords)
            setFetchingMedicalRecords(false)

            const consultations: Consultation[] = await getConsultations(patientInfo.id)
            setConsultations(consultations)
            setFetchingConsultations(false)
        }
        fetchOverview()
    }, [])

    const getStatusColor = (status: string) => {
        switch (status) {
          case "upcoming":
            return "bg-blue-100 text-blue-800"
          case "completed":
            return "bg-green-100 text-green-800"
          case "cancelled":
            return "bg-red-100 text-red-800"
          case "normal":
            return "bg-green-100 text-green-800"
          case "abnormal":
            return "bg-red-100 text-red-800"
          case "pending":
            return "bg-yellow-100 text-yellow-800"
          case "high":
            return "bg-red-100 text-red-800"
          case "low":
            return "bg-orange-100 text-orange-800"
          case "active":
            return "bg-green-100 text-green-800"
          case "discontinued":
            return "bg-gray-100 text-gray-800"
          case "resolved":
            return "bg-blue-100 text-blue-800"
          case "ongoing":
            return "bg-yellow-100 text-yellow-800"
          default:
            return "bg-gray-100 text-gray-800"
        }
      }
    
     
      
    
      
      const handleOrderLabs = (labs: any[]) => {
        const newLabResults = labs.map((lab) => ({
          id: lab.id,
          test: lab.test,
          subTest: lab.subTest,
          value: lab.value,
          range: lab.range,
          notes: lab.notes,
          patientId: lab.patientId,
          date: lab.date,
          status: lab.status,
          orderedBy: "Current Provider",
          unitLabTests: lab.unitLabTests,
        }))
    
        setLabResults((prev) => [...newLabResults, ...prev])
      }
    
      const handleViewLabResult = (labResult: LabResult) => {
        setSelectedLabResult(labResult)
        setViewLabResultsDialogOpen(true)
      }

      const handleEditQuickInfo = () => {
        setEditQuickInfoDialogOpen(true)
      }
    
      const handleAddMedication = (medication: any) => {
        setMedications((prev) => [medication, ...prev])
      }
    
      const handleEditMedication = (medication: Medication) => {
        setSelectedMedication(medication)
        setEditMedicationDialogOpen(true)
      }
    
      const handleUpdateMedication = (updatedMedication: Medication) => {
        setMedications((prev) => prev.map((med) => (med.id === updatedMedication.id ? updatedMedication : med)))
      }
    
      const handleDeleteMedication = (medication: Medication) => {
        setDeleteTarget({
          type: "medication",
          id: medication.id,
          name: medication.name,
        })
        setDeleteConfirmationDialogOpen(true)
      }
    

      const handleConfirmDelete = () => {
        if (!deleteTarget) return
    
        if (deleteTarget.type === "medication") {
          setMedications((prev) => prev.filter((med) => med.id !== deleteTarget.id))
        } else if (deleteTarget.type === "medical record") {
          setMedicalRecords((prev) => prev.filter((record) => record.id !== deleteTarget.id))
        }
    
        setDeleteTarget(null)
      }
     


      const handleRecordVitals = (vitals: any[]) => {
        const updatedVitals = [...vitals]
        setVitalSigns(updatedVitals)
      }


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Recent Lab Results */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center">
                        <TestTube className="w-5 h-5 mr-2 text-teal-600" />
                        Recent Lab Results
                      </CardTitle>
                      <Button variant="outline" size="sm" onClick={() => setOrderLabsDialogOpen(true)}>
                        <Plus className="w-4 h-4 mr-1" />
                        Order Labs
                      </Button>
                    </CardHeader>
                    <CardContent>
                      {fetchingLabResults ? (
                        <div className="flex items-center justify-center">
                          <Loader2 className="w-4 h-4 animate-spin" />
                        </div>
                      ) : labResults.length === 0 ? (
                        <EmptyLabResults />
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Test</TableHead>
                              <TableHead>Date</TableHead>
                              <TableHead>Result</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead>Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {labResults.map((result) => (
                              <TableRow key={result.id}>
                                <TableCell className="font-medium">{result.test}</TableCell>
                                <TableCell>{result.date}</TableCell>
                                <TableCell>
                                  {result.value ? (
                                    <div>
                                      <div className="text-sm">{result.value}</div>
                                      {result.range && <div className="text-xs text-gray-500">{result.range}</div>}
                                    </div>
                                  ) : (
                                    <span className="text-gray-400">Pending</span>
                                  )}
                                </TableCell>
                                <TableCell>
                                  <Badge className={getStatusColor(result.status)}>{result.status}</Badge>
                                </TableCell>
                                <TableCell>
                                  <Button variant="ghost" size="sm" onClick={() => handleViewLabResult(result)}>
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </CardContent>
                  </Card>

                  {/* Current Medications */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center">
                        <Pill className="w-5 h-5 mr-2 text-teal-600" />
                        Current Medications
                      </CardTitle>
                      <Button variant="outline" size="sm" onClick={() => setAddMedicationDialogOpen(true)}>
                        <Plus className="w-4 h-4 mr-1" />
                        Add Medication
                      </Button>
                    </CardHeader>
                    <CardContent>
                      {
                        fetchingMedications ? (
                          <div className="flex items-center justify-center">
                            <Loader2 className="w-4 h-4 animate-spin" />
                          </div>
                        ) : medications.length === 0 ? (
                          <EmptyMedications />
                        ) : (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-[200px]">Medication</TableHead>
                              <TableHead className="w-[300px]">Ordonnance</TableHead>
                              <TableHead className="w-[120px]">Started At</TableHead>
                              <TableHead className="w-[120px]">Status</TableHead>
                              <TableHead className="w-[200px]">Instructions</TableHead>
                              <TableHead className="w-[100px]">Actions</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {medications.map((medication) => (
                              <TableRow key={medication.id}>
                                <TableCell className="font-medium">{medication.name}</TableCell>
                                <TableCell className="text-sm">{medication.ordonnance}</TableCell>
                                <TableCell>{medication.startedAt}</TableCell>
                                <TableCell>
                                  <div className="flex flex-col">
                                    <Badge className={getStatusColor(medication.status)}>{medication.status}</Badge>
                                    {medication.status === "discontinued" && medication.stoppedAt && (
                                      <span className="text-xs text-gray-500 mt-1">
                                        Stopped: {medication.stoppedAt}
                                      </span>
                                    )}
                                  </div>
                                </TableCell>
                                <TableCell className="text-xs text-gray-600 max-w-[200px] truncate">
                                  {medication.instructions}
                                </TableCell>
                                <TableCell>
                                  <div className="flex space-x-1">
                                    <Button variant="ghost" size="sm" onClick={() => handleEditMedication(medication)}>
                                      <Edit className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => handleDeleteMedication(medication)}
                                    >
                                      <Trash2 className="w-4 h-4 hover:text-red-500" />
                                    </Button>
                                  </div>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Latest Vital Signs */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Activity className="w-5 h-5 mr-2 text-teal-600" />
                        Latest Vital Signs
                      </CardTitle>
                      {vitalSigns.length > 0 && (
                        <p className="text-sm text-gray-500">
                          Recorded on {vitalSigns[0]?.date} at {vitalSigns[0]?.time}
                        </p>
                      )}
                    </CardHeader>
                    <CardContent>
                      {
                        fetchingVitalSigns ? (
                          <div className="flex items-center justify-center">
                            <Loader2 className="w-4 h-4 animate-spin" />
                          </div>
                        ) : vitalSigns.length === 0 ? (
                        <div className="flex flex-col items-center justify-center">
                          <EmptyVitalSigns />
                          <Button
                            variant="outline"
                            className="w-full mt-4 bg-transparent"
                            onClick={() => {
                              console.log("Record Vitals")
                              setRecordVitalsDialogOpen(true)
                            }}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Record New Vitals
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="space-y-4">
                            {vitalSigns.map((vital, index) => (
                              <div key={index} className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  {vital.icon === "Heart" && <Heart className={`w-5 h-5 ${vital.color}`} />}
                                  {vital.icon === "Thermometer" && <Thermometer className={`w-5 h-5 ${vital.color}`} />}
                                  {vital.icon === "Activity" && <Activity className={`w-5 h-5 ${vital.color}`} />}
                                  {vital.icon === "Droplets" && <Droplets className={`w-5 h-5 ${vital.color}`} />}
                                  {vital.icon === "Gauge" && <Gauge className={`w-5 h-5 ${vital.color}`} />}
                                  <div>
                                    <p className="font-medium text-gray-900">{vital.type}</p>
                                    <p className="text-sm text-gray-500">
                                      {vital.value} {vital.unit}
                                    </p>
                                  </div>
                                </div>
                                <Badge className={getStatusColor(vital.status)}>{vital.status}</Badge>
                              </div>
                            ))}
                          </div>
                          <Button
                            variant="outline"
                            className="w-full mt-4 bg-transparent"
                            onClick={() => {
                              console.log("Record Vitals")
                              setRecordVitalsDialogOpen(true)
                            }}
                          >
                            <Plus className="w-4 h-4 mr-2" />
                            Record New Vitals
                          </Button>
                        </>
                      )}
                    </CardContent>
                  </Card>

                  {/* Quick Patient Info */}
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                      <CardTitle className="flex items-center">
                        <User className="w-5 h-5 mr-2 text-teal-600" />
                        Quick Info
                      </CardTitle>
                      <Button variant="ghost" size="sm" onClick={handleEditQuickInfo}>
                        <Edit className="w-4 h-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{patientInfo.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{patientInfo.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-red-600" />
                        <span className="text-sm">
                          <span className="font-medium text-red-600">Urgence:</span> &nbsp;
                          {patientInfo.emergencyContact?.name} ({patientInfo.emergencyContact?.relationship})
                        </span>
                      </div>
                      <div className="pt-2">
                        <p className="text-sm font-medium text-gray-700 mb-1">Allergies:</p>
                        {patientInfo.allergies?.length === 0 ? (
                          <p className="text-sm text-gray-500">No known allergies</p>
                        ) : (
                          <div className="flex flex-wrap gap-1">
                            {patientInfo.allergies?.map((allergy, index) => (
                              <Badge key={index} variant="destructive" className="text-xs">
                                {allergy}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>



                <OrderLabsDialog open={orderLabsDialogOpen} onOpenChange={setOrderLabsDialogOpen} onOrderLabs={handleOrderLabs} patientId={patientInfo.id} />

                <ViewLabResultsDialog
                    open={viewLabResultsDialogOpen}
                    onOpenChange={setViewLabResultsDialogOpen}
                    labResult={selectedLabResult}
                />

                <AddMedicationDialog
                    open={addMedicationDialogOpen}
                    onOpenChange={setAddMedicationDialogOpen}
                    onAddMedication={handleAddMedication}
                    patientId={patientInfo.id}
                />

                <EditMedicationDialog
                    open={editMedicationDialogOpen}
                    onOpenChange={setEditMedicationDialogOpen}
                    medication={selectedMedication}
                    onUpdateMedication={handleUpdateMedication}
                />

                <RecordVitalsDialog
                    open={recordVitalsDialogOpen}
                    onOpenChange={setRecordVitalsDialogOpen}
                    onRecordVitals={handleRecordVitals}
                    patientId={patientInfo.id}
                />

                <DeleteConfirmationDialog
                        open={deleteConfirmationDialogOpen}
                        onOpenChange={setDeleteConfirmationDialogOpen}
                        title={`Delete ${deleteTarget?.type || ""}`}
                        description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
                        onConfirm={handleConfirmDelete}
                 />

                 <EditQuickInfoDialog
                    open={editQuickInfoDialogOpen}
                    onOpenChange={setEditQuickInfoDialogOpen}
                    patientInfo={patientInfo}
                    onUpdateInfo={setPatientInfo}
                />
              </div>
  )
}