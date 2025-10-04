'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Eye, Pill, TestTube, ClipboardList, AlertCircle, CheckCircle, Plus, Clock, Stethoscope, Trash2, Edit, ChevronLeft, ChevronRight, Loader2 } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { MedicalRecord } from "@/app/patient/[[...patient_id]]/page"
import { Badge } from "../ui/badge"
import { EditMedicalRecordDialog } from "../dialogs/edit-medical-record-dialog"
import { addMedicalRecord, getMedicalRecords } from "@/app/actions/patient-overview"


function EmptyMedicalRecords() {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-6">
          <FileText className="w-10 h-10 text-orange-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-3">No Medical Records</h3>
        <p className="text-slate-600 mb-6 max-w-md">
          No medical records have been created yet. Add diagnoses, procedures, notes, and other medical information.
        </p>
        
      </div>
    )
  }


const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return <CheckCircle className="w-4 h-4" />
      case "abnormal":
      case "high":
      case "low":
        return <AlertCircle className="w-4 h-4" />
      case "pending":
        return <Clock className="w-4 h-4" />
      default:
        return null
    }
  }

  const getRecordTypeIcon = (type: string) => {
    switch (type) {
      case "diagnosis":
        return <Stethoscope className="w-4 h-4" />
      case "procedure":
        return <ClipboardList className="w-4 h-4" />
      case "prescription":
        return <Pill className="w-4 h-4" />
      case "lab":
        const getStatusIcon = (status: string) => {
          switch (status) {
            case "normal":
              return <CheckCircle className="w-4 h-4" />
            case "abnormal":
            case "high":
            case "low":
              return <AlertCircle className="w-4 h-4" />
            case "pending":
              return <Clock className="w-4 h-4" />
            default:
              return null
          }
        }
      
        const getRecordTypeIcon = (type: string) => {
          switch (type) {
            case "diagnosis":
              return <Stethoscope className="w-4 h-4" />
            case "procedure":
              return <ClipboardList className="w-4 h-4" />
            case "prescription":
              return <Pill className="w-4 h-4" />
            case "lab":
              return <TestTube className="w-4 h-4" />
            case "imaging":
              return <Eye className="w-4 h-4" />
            case "note":
              return <FileText className="w-4 h-4" />
            default:
              return <FileText className="w-4 h-4" />
          }
        }
        return <TestTube className="w-4 h-4" />
      case "imaging":
        return <Eye className="w-4 h-4" />
      case "note":
        return <FileText className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

export function PatientRecordsTab({medicalRecords, setMedicalRecords, patientId}: {medicalRecords: MedicalRecord[], setMedicalRecords: (medicalRecords: MedicalRecord[]) => void, patientId: string}) {

    const [newRecord, setNewRecord] = useState({
        type: "note" as const,
        title: "",
        description: "",
      })
      const [consultationsPage, setConsultationsPage] = useState(1)
      const [recordsPage, setRecordsPage] = useState(1)
      const consultationsPerPage = 10
      const recordsPerPage = 8
      
      const startConsultationsIndex = (consultationsPage - 1) * consultationsPerPage
      const endConsultationsIndex = startConsultationsIndex + consultationsPerPage
    
      const totalRecordsPages = Math.ceil(medicalRecords.length / recordsPerPage)
      const startRecordsIndex = (recordsPage - 1) * recordsPerPage
      const endRecordsIndex = startRecordsIndex + recordsPerPage
      const currentRecords = medicalRecords.slice(startRecordsIndex, endRecordsIndex)

      const [editMedicalRecordDialogOpen, setEditMedicalRecordDialogOpen] = useState(false)
      const [deleteConfirmationDialogOpen, setDeleteConfirmationDialogOpen] = useState(false)
      const [deleteTarget, setDeleteTarget] = useState<{ type: string; id: string; name: string } | null>(null)
      const [selectedMedicalRecord, setSelectedMedicalRecord] = useState<MedicalRecord | null>(null)
      const [fetching, setFetching] = useState(false)


  const handleEditMedicalRecord = (record: MedicalRecord) => {
    setSelectedMedicalRecord(record)
    setEditMedicalRecordDialogOpen(true)
  }

  const handleUpdateMedicalRecord = (updatedRecord: MedicalRecord) => {
    const updatedRecords = medicalRecords.map((record) => (record.id === updatedRecord.id ? updatedRecord : record))
    setMedicalRecords(updatedRecords)
  }

  useEffect(() => {
    const fetchMedicalRecords = async () => {
      setFetching(true)
      const result = await getMedicalRecords(patientId)
      setMedicalRecords(result)
      setFetching(false)
      console.log(result)
    }
    fetchMedicalRecords()
  }, [patientId])
  

  const handleDeleteMedicalRecord = (record: MedicalRecord) => {
    setDeleteTarget({
      type: "medical record",
      id: record.id,
      name: record.records.title,
    })
    setDeleteConfirmationDialogOpen(true)
  }
      

  const handleAddRecord = async () => {
    if (newRecord.title && newRecord.description) {
      const record: MedicalRecord = {
        id: Date.now().toString(),
        records: newRecord,
        patientId: patientId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      const updatedRecords = [record, ...medicalRecords]
      setMedicalRecords(updatedRecords)
      const result = await addMedicalRecord(patientId, record)
      if (result.success) {
        setNewRecord({
          type: "note",
          title: "",
          description: "",
        })
      }
    }
  }

 
  return (
    <>
      {/* Add New Record */}
      <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Plus className="w-5 h-5 mr-2 text-teal-600" />
                    Add New Medical Record
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="record-type">Type</Label>
                      <Select
                        value={newRecord.type}
                        onValueChange={(value: any) => setNewRecord((prev) => ({ ...prev, type: value }))}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select Record Type"/>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="diagnosis">Diagnosis</SelectItem>
                          <SelectItem value="procedure">Procedure</SelectItem>
                          <SelectItem value="prescription">Prescription</SelectItem>
                          <SelectItem value="lab">Lab Order</SelectItem>
                          <SelectItem value="imaging">Imaging</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="record-title">Title</Label>
                      <Input
                        id="record-title"
                        value={newRecord.title}
                        onChange={(e) => setNewRecord((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter record title"
                      />
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <Label htmlFor="record-description">Description</Label>
                      <Textarea
                        id="record-description"
                        value={newRecord.description}
                        onChange={(e) => setNewRecord((prev) => ({ ...prev, description: e.target.value }))}
                        placeholder="Enter detailed description"
                        className="min-h-[80px]"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <Button onClick={handleAddRecord} className="bg-slate-800 hover:bg-slate-900">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Record
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Medical Records List */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-teal-600" />
                    Medical Records
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {fetching ? (
                    <div className="flex items-center justify-center h-full">
                      <Loader2 className="w-4 h-4 animate-spin" />
                    </div>
                  ) : medicalRecords.length === 0 ? (
                    <EmptyMedicalRecords />
                  ) : (
                    <>
                      <div className="space-y-4">
                        {currentRecords.map((record) => (
                          <div key={record.id} className="border rounded-lg p-4">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-1">{getRecordTypeIcon(record.records.type)}</div>
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <h4 className="font-semibold text-gray-900">{record.records.title}</h4>
                                    <Badge variant="outline" className="text-xs">
                                      {record.records.type}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">{record.records.description}</p>
                                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                                    <span>{record.records.date}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex space-x-1">
                                <Button variant="ghost" size="sm" onClick={() => handleEditMedicalRecord(record)}>
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm" onClick={() => handleDeleteMedicalRecord(record)}>
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Pagination */}
                      {totalRecordsPages > 1 && (
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4">
                          <div className="text-sm text-slate-600">
                            Showing {startRecordsIndex + 1} to {Math.min(endRecordsIndex, medicalRecords.length)} of{" "}
                            {medicalRecords.length} records
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setRecordsPage((prev) => Math.max(prev - 1, 1))}
                              disabled={recordsPage === 1}
                              className="flex items-center"
                            >
                              <ChevronLeft className="w-4 h-4 mr-1" />
                              Previous
                            </Button>
                            <div className="flex items-center space-x-1">
                              {Array.from({ length: totalRecordsPages }, (_, i) => i + 1).map((page) => (
                                <Button
                                  key={page}
                                  variant={recordsPage === page ? "default" : "outline"}
                                  size="sm"
                                  onClick={() => setRecordsPage(page)}
                                  className={`w-8 h-8 p-0 ${
                                    recordsPage === page ? "bg-slate-600 hover:bg-slate-700" : ""
                                  }`}
                                >
                                  {page}
                                </Button>
                              ))}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setRecordsPage((prev) => Math.min(prev + 1, totalRecordsPages))}
                              disabled={recordsPage === totalRecordsPages}
                              className="flex items-center"
                            >
                              Next
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>

              <EditMedicalRecordDialog
        open={editMedicalRecordDialogOpen}
        onOpenChange={setEditMedicalRecordDialogOpen}
        record={selectedMedicalRecord}
        onUpdateRecord={handleUpdateMedicalRecord}
      />
    </>
  )
}