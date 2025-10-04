"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Loader2, User, X } from "lucide-react"
import { PatientInfo } from "@/app/patient/[[...patient_id]]/page"
import { updatePatient } from "@/app/actions/patient"


interface EditQuickInfoDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  patientInfo: PatientInfo
  onUpdateInfo: (info: PatientInfo) => void
}

export function EditQuickInfoDialog({ open, onOpenChange, patientInfo, onUpdateInfo }: EditQuickInfoDialogProps) {
  const [formData, setFormData] = useState<PatientInfo>(patientInfo)
  const [newAllergy, setNewAllergy] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (patientInfo) {
      setFormData(patientInfo)
    }
  }, [patientInfo])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const updatedInfo = await updatePatient(patientInfo.id, formData)
    setIsLoading(false)
    onOpenChange(false)
  }
  
  const addAllergy = () => {
    if (newAllergy.trim() && !formData.allergies?.includes(newAllergy.trim())) {
      setFormData((prev) => ({
        ...prev,
        allergies: [...prev.allergies || [], newAllergy.trim()],
      }))
      setNewAllergy("")
    }
  }

  const removeAllergy = (allergyToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      allergies: prev.allergies?.filter((allergy) => allergy !== allergyToRemove) || [],
    }))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addAllergy()
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <User className="w-5 h-5 mr-2 text-teal-600" />
            Edit Quick Info
          </DialogTitle>
          <DialogDescription>Update patient contact information and allergies.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="(555) 123-4567"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="patient@email.com"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Emergency Contact</h4>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergency-name">Name</Label>
                <Input
                  id="emergency-name"
                  value={formData.emergencyContact?.name || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      emergencyContact: {
                        name: e.target.value,
                        relationship: prev.emergencyContact?.relationship || "",
                        phone: prev.emergencyContact?.phone || "",
                      },
                    }))
                  }
                  placeholder="Emergency contact name"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergency-relationship">Relationship</Label>
                <Input
                  id="emergency-relationship"
                  value={formData.emergencyContact?.relationship || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      emergencyContact: {
                        name: prev.emergencyContact?.name || "",
                        relationship: e.target.value,
                        phone: prev.emergencyContact?.phone || "",
                      },
                    }))
                  }
                  placeholder="e.g., Spouse, Parent"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="emergency-phone">Emergency Contact Phone</Label>
              <Input
                id="emergency-phone"
                value={formData.emergencyContact?.phone || ""}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    emergencyContact: {
                      name: prev.emergencyContact?.name || "",
                      relationship: prev.emergencyContact?.relationship || "",
                      phone: e.target.value,
                    },
                  }))
                }
                placeholder="(555) 987-6543"
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-700">Allergies</h4>

            <div className="flex flex-wrap gap-2">
              {formData.allergies?.map((allergy, index) => (
                <Badge key={index} variant="destructive" className="text-xs flex items-center gap-1">
                  {allergy}
                  <button
                    type="button"
                    onClick={() => removeAllergy(allergy)}
                    className="ml-1 hover:bg-red-600 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
            </div>

            <div className="flex gap-2">
              <Input
                value={newAllergy}
                onChange={(e) => setNewAllergy(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add new allergy"
                className="flex-1"
              />
              <Button type="button" onClick={addAllergy} variant="outline" size="sm">
                Add
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
              {isLoading ? <div className="flex items-center"><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Updating..</div> : "Update Info"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
