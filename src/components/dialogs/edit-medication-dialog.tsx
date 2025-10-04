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
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Pill } from "lucide-react"
import { Medication } from "@/app/patient/[[...patient_id]]/page"


interface EditMedicationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  medication: Medication | null
  onUpdateMedication: (medication: Medication) => void
}

export function EditMedicationDialog({
  open,
  onOpenChange,
  medication,
  onUpdateMedication,
}: EditMedicationDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
    status: "active" as "active" | "discontinued",
    startedAt: "",
    stoppedAt: "",
  })

  useEffect(() => {
    if (medication) {
      // Parse ordonnance back to individual fields
      const ordonnanceParts = medication.ordonnance.split(" - ")
      setFormData({
        name: medication.name,
        dosage: ordonnanceParts[0] || "",
        frequency: ordonnanceParts[1] || "",
        duration: ordonnanceParts[2] || "",
        instructions: medication.instructions,
        status: medication.status as "active" | "discontinued",
        startedAt: medication.startedAt,
        stoppedAt: medication.stoppedAt || "",
      })
    }
  }, [medication])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!medication) return

    const updatedMedication: Medication = {
      ...medication,
      name: formData.name,
      ordonnance: `${formData.dosage} - ${formData.frequency} - ${formData.duration}`,
      instructions: formData.instructions,
      status: formData.status,
      startedAt: formData.startedAt,
      stoppedAt: formData.status === "discontinued" ? formData.stoppedAt : null,
    }

    onUpdateMedication(updatedMedication)
    onOpenChange(false)
  }

  const handleCancel = () => {
    onOpenChange(false)
  }

  if (!medication) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Pill className="w-5 h-5 mr-2 text-teal-600" />
            Edit Medication
          </DialogTitle>
          <DialogDescription>Update the medication details.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="medication-name">Medication Name</Label>
            <Input
              id="medication-name"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Lisinopril"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dosage">Dosage</Label>
              <Input
                id="dosage"
                value={formData.dosage}
                onChange={(e) => setFormData((prev) => ({ ...prev, dosage: e.target.value }))}
                placeholder="e.g., 10mg"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="frequency">Frequency</Label>
              <Input
                id="frequency"
                value={formData.frequency}
                onChange={(e) => setFormData((prev) => ({ ...prev, frequency: e.target.value }))}
                placeholder="e.g., Once daily"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData((prev) => ({ ...prev, duration: e.target.value }))}
                placeholder="e.g., 90 days"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="started-at">Started At</Label>
              <Input
                id="started-at"
                type="date"
                value={formData.startedAt}
                onChange={(e) => setFormData((prev) => ({ ...prev, startedAt: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select
                value={formData.status}
                onValueChange={(value: "active" | "discontinued") =>
                  setFormData((prev) => ({ ...prev, status: value }))
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="discontinued">Discontinued</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {formData.status === "discontinued" && (
            <div className="space-y-2">
              <Label htmlFor="stopped-at">Stopped At</Label>
              <Input
                id="stopped-at"
                type="date"
                value={formData.stoppedAt}
                onChange={(e) => setFormData((prev) => ({ ...prev, stoppedAt: e.target.value }))}
                required
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="instructions">Instructions</Label>
            <Textarea
              id="instructions"
              value={formData.instructions}
              onChange={(e) => setFormData((prev) => ({ ...prev, instructions: e.target.value }))}
              placeholder="Special instructions for taking this medication..."
              className="min-h-[80px]"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
              Update Medication
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
