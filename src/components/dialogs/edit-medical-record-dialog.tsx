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
import { FileText } from "lucide-react"
import { MedicalRecord } from "@/app/patient/[[...patient_id]]/page"


interface EditMedicalRecordDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  record: MedicalRecord | null
  onUpdateRecord: (record: MedicalRecord) => void
}

export function EditMedicalRecordDialog({ open, onOpenChange, record, onUpdateRecord }: EditMedicalRecordDialogProps) {
  const [formData, setFormData] = useState({
    genre: "",
    title: "",
    description: "",
  })

  useEffect(() => {
    if (record) {
      setFormData({
        genre: record.records.type as "note" | "diagnosis" | "procedure" | "prescription" | "lab" | "imaging",
        title: record.records.title,
        description: record.records.description,
      })
    }
  }, [record])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!record) return

    const updatedRecord: MedicalRecord = {
      ...record,
      ...formData,
    }

    onUpdateRecord(updatedRecord)
    onOpenChange(false)
  }

  const handleCancel = () => {
    onOpenChange(false)
  }

  if (!record) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <FileText className="w-5 h-5 mr-2 text-teal-600" />
            Edit Medical Record
          </DialogTitle>
          <DialogDescription>Update the medical record details.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="record-type">Type</Label>
              <Select
                value={formData.genre}
                onValueChange={(value: any) => setFormData((prev) => ({ ...prev, genre: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="diagnosis">Diagnosis</SelectItem>
                  <SelectItem value="procedure">Procedure</SelectItem>
                  <SelectItem value="prescription">Prescription</SelectItem>
                  <SelectItem value="lab">Lab Order</SelectItem>
                  <SelectItem value="imaging">Imaging</SelectItem>
                  <SelectItem value="note">Clinical Note</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="record-title">Title</Label>
            <Input
              id="record-title"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Enter record title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="record-description">Description</Label>
            <Textarea
              id="record-description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Enter detailed description"
              className="min-h-[100px]"
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleCancel}>
              Cancel
            </Button>
            <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
              Update Record
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
