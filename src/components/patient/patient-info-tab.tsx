'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Save, Edit, User, Phone, FileText, AlertCircle, Loader2 } from "lucide-react"
import { useState } from "react"
import { PatientInfo } from "@/app/patient/[[...patient_id]]/page"
import { updatePatient } from "@/app/actions/patient"

export function PatientInfoTab( {patientInfo, setPatientInfo}: {patientInfo: PatientInfo, setPatientInfo: (patientInfo: any) => void} ) {

  const [editingPatientInfo, setEditingPatientInfo] = useState(false)
  const [savingPatientInfo, setSavingPatientInfo] = useState(false)
  const handleSavePatientInfo = () => {
    setSavingPatientInfo(true)
    const updatePatientInfo = async () => {
      const response = await updatePatient(patientInfo.id, patientInfo)
      console.log("Saving patient info:", patientInfo)
      if(response.success){
        setEditingPatientInfo(false)
        setSavingPatientInfo(false)
      }
    }
    updatePatientInfo()
  }

  return (
    <>
     <div className="flex justify-end mb-4">
                {editingPatientInfo ? (
                  <div className="space-x-2">
                    <Button variant="outline" onClick={() => setEditingPatientInfo(false)} className="p-4 mb-1">
                      Cancel
                    </Button>
                    <Button onClick={handleSavePatientInfo} className="bg-teal-600 hover:bg-teal-700" disabled={savingPatientInfo}>
                      {savingPatientInfo ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4 mr-2" />
                      )}
                      Save Changes
                    </Button>
                  </div>
                ) : (
                  <Button onClick={() => setEditingPatientInfo(true)} variant="outline">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Patient Info
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="w-5 h-5 mr-2 text-teal-600" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Full Name</Label>
                        {editingPatientInfo ? (
                          <Input
                            value={patientInfo.firstName + " " + patientInfo.lastName}
                            onChange={(e) => setPatientInfo((prev: any) => ({ ...prev, firstName: e.target.value, lastName: e.target.value }))}
                            className="mt-1"
                          />
                        ) : (
                          <p className="text-sm text-gray-900 mt-1">{patientInfo.firstName + " " + patientInfo.lastName}</p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Date of Birth</Label>
                        {editingPatientInfo ? (
                          <Input
                            type="date"
                            value={patientInfo.dateOfBirth}
                            onChange={(e) => setPatientInfo((prev: any) => ({ ...prev, dateOfBirth: e.target.value }))}
                            className="mt-1"
                          />
                        ) : (
                          <p className="text-sm text-gray-900 mt-1">
                            {new Date(patientInfo.dateOfBirth).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Age</Label>
                        <p className="text-sm text-gray-900 mt-1">{new Date().getFullYear() - new Date(patientInfo.dateOfBirth).getFullYear()} years</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Gender</Label>
                        {editingPatientInfo ? (
                          <Select
                            value={patientInfo.gender}
                            onValueChange={(value) => setPatientInfo((prev: any) => ({ ...prev, gender: value }))}
                          >
                            <SelectTrigger className="mt-1 w-full">
                              <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        ) : (
                          <p className="text-sm text-gray-900 mt-1">{patientInfo.gender}</p>
                        )}
                      </div>
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Address</Label>
                      {editingPatientInfo ? (
                        <Textarea
                          value={patientInfo.address}
                          onChange={(e) => setPatientInfo((prev: any) => ({ ...prev, address: e.target.value }))}
                          className="mt-1"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 mt-1">{patientInfo.address}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Phone</Label>
                        {editingPatientInfo ? (
                          <Input
                            value={patientInfo.phone}
                            onChange={(e) => setPatientInfo((prev: any) => ({ ...prev, phone: e.target.value }))}
                            className="mt-1"
                          />
                        ) : (
                          <p className="text-sm text-gray-900 mt-1">{patientInfo.phone}</p>
                        )}
                      </div>
                      <div>
                        <Label className="text-sm font-medium text-gray-700">Email</Label>
                        {editingPatientInfo ? (
                          <Input
                            type="email"
                            value={patientInfo.email}
                            onChange={(e) => setPatientInfo((prev: any) => ({ ...prev, email: e.target.value }))}
                            className="mt-1"
                          />
                        ) : (
                          <p className="text-sm text-gray-900 mt-1">{patientInfo.email}</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Phone className="w-5 h-5 mr-2 text-teal-600" />
                      Emergency Contact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Name</Label>
                      {editingPatientInfo ? (
                        <Input
                          value={patientInfo.emergencyContact?.name}
                          onChange={(e) =>
                            setPatientInfo((prev: any) => ({
                              ...prev,
                              emergencyContact: { ...prev.emergencyContact, name: e.target.value },
                            }))
                          }
                          className="mt-1"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 mt-1">{patientInfo.emergencyContact?.name}</p>
                      )}
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Relationship</Label>
                      {editingPatientInfo ? (
                        <Input
                          value={patientInfo.emergencyContact?.relationship}
                          onChange={(e) =>
                            setPatientInfo((prev: any) => ({
                              ...prev,
                              emergencyContact: { ...prev.emergencyContact, relationship: e.target.value },
                            }))
                          }
                          className="mt-1"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 mt-1">{patientInfo.emergencyContact?.relationship}</p>
                      )}
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Phone</Label>
                      {editingPatientInfo ? (
                        <Input
                          value={patientInfo.emergencyContact?.phone}
                          onChange={(e) =>
                            setPatientInfo((prev: any) => ({
                              ...prev,
                              emergencyContact: { ...prev.emergencyContact, phone: e.target.value },
                            }))
                          }
                          className="mt-1"
                        />
                      ) : (
                        <p className="text-sm text-gray-900 mt-1">{patientInfo.emergencyContact?.phone}</p>
                      )}
                    </div>
                    <div>
                      <Label className="text-sm font-medium text-gray-700">Known Allergies</Label>
                      {patientInfo.allergies?.length === 0 ? (
                        <p className="text-sm text-gray-500 mt-2">No known allergies</p>
                      ) : (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {patientInfo.allergies?.map((allergy, index) => (
                            <Badge key={index} variant="destructive">
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      )}
                      {editingPatientInfo && (
                        <Input
                          placeholder="Add allergies (comma separated)"
                          className="mt-2"
                          onBlur={(e) => {
                            if (e.target.value) {
                              const newAllergies = e.target.value
                                .split(",")
                                .map((a) => a.trim())
                                .filter((a) => a)
                              setPatientInfo((prev: any) => ({ ...prev, allergies: newAllergies }))
                              e.target.value = ""
                            }
                          }}
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
    </>
  )
}