"use client"

import type React from "react"

import { useState } from "react"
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
import { Pill } from "lucide-react"
import { createMedication } from "@/app/actions/patient-overview"
import { Medication as MedicationType } from "@/app/patient/[[...patient_id]]/page"
interface AddMedicationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddMedication: (medication: any) => void
  patientId: string
}

export function AddMedicationDialog({ open, onOpenChange, onAddMedication, patientId }: AddMedicationDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
    startedAt: new Date().toISOString().split("T")[0], // Today's date as default
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    const medication: MedicationType = {
      id: Date.now().toString(),
      name: formData.name,
      ordonnance: `${formData.dosage} - ${formData.frequency} - ${formData.duration}`,
      instructions: formData.instructions,
      status: "active",
      startedAt: formData.startedAt,
      stoppedAt: null,
      patientId: patientId,
    }
    await createMedication(medication)
    setIsLoading(false)
    onAddMedication(medication)

    // Reset form
    setFormData({
      name: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      startedAt: new Date().toISOString().split("T")[0],
    })

    onOpenChange(false)
  }

  const handleCancel = () => {
    setFormData({
      name: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      startedAt: new Date().toISOString().split("T")[0],
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Pill className="w-5 h-5 mr-2 text-teal-600" />
            Add New Medication
          </DialogTitle>
          <DialogDescription>Add a new medication to the patient's current medication list.</DialogDescription>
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
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700" disabled={isLoading}>
              {isLoading ? "Adding..." : "Add Medication"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
