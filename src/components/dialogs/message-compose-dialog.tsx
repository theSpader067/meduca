"use client"

import { SelectItem } from "@/components/ui/select"

import { SelectContent } from "@/components/ui/select"

import { SelectValue } from "@/components/ui/select"

import { SelectTrigger } from "@/components/ui/select"

import { Select } from "@/components/ui/select"

import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, X } from "lucide-react"
import { DialogTitle } from "@radix-ui/react-dialog"

interface MessageComposeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
}

export function MessageComposeDialog({ open, onOpenChange, onBack }: MessageComposeDialogProps) {
  const [recipients, setRecipients] = useState(["Tebra Test"])
  const [patientSearch, setPatientSearch] = useState("")
  const [template, setTemplate] = useState("custom")
  const [subject, setSubject] = useState("test subject")
  const [body, setBody] = useState(`Hi Tebra Test,

We found your sweater left in the office from today and wanted to make sure you knew. You`)

  const removeRecipient = (recipientToRemove: string) => {
    setRecipients(recipients.filter((r) => r !== recipientToRemove))
  }

  const handlePreview = () => {
    // Handle preview logic here
    console.log("Preview email:", { recipients, subject, body })
    // For now, just close the dialog
    onOpenChange(false)
  }

  // Add this after the useState declarations
  const mockPatients = [
    { id: "1", name: "Tebra Test", demographics: "12/20/1954 (69 y/o Female)" },
    { id: "2", name: "Don Falkner", demographics: "24 Aug 1981 (42 y/o Male)" },
    { id: "3", name: "Malia Ferguson", demographics: "11/22/1986 (37 y/o Female)" },
    { id: "4", name: "Colleen Sanders", demographics: "9/20/1963 (60 y/o Female)" },
    { id: "5", name: "Shannon Ferguson", demographics: "3/09/1994 (30 y/o Female)" },
    { id: "6", name: "John Wick", demographics: "9/02/1964 (59 y/o Male)" },
    { id: "7", name: "Paul DeLeon", demographics: "15/07/1975 (48 y/o Male)" },
  ]

  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredPatients, setFilteredPatients] = useState<typeof mockPatients>([])

  // Add useEffect for filtering patients
  useEffect(() => {
    if (patientSearch.trim()) {
      const filtered = mockPatients.filter(
        (patient) =>
          patient.name.toLowerCase().includes(patientSearch.toLowerCase()) && !recipients.includes(patient.name),
      )
      setFilteredPatients(filtered)
      setShowSuggestions(true)
    } else {
      setFilteredPatients([])
      setShowSuggestions(false)
    }
  }, [patientSearch, recipients])

  const addPatient = (patient: (typeof mockPatients)[0]) => {
    if (!recipients.includes(patient.name)) {
      setRecipients([...recipients, patient.name])
    }
    setPatientSearch("")
    setShowSuggestions(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTitle></DialogTitle>
      <DialogContent className="max-w-lg p-0 [&>button]:hidden max-h-[90vh] overflow-y-auto">
        <div className="bg-white rounded-lg">
          {/* Header */}
          <div className="flex items-center p-4 border-b border-gray-200">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* To Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-gray-700">To:</Label>
                <button className="text-blue-600 hover:text-blue-700 text-sm">
                  Or: <span className="underline">Patient Group</span>
                </button>
              </div>

              {/* Recipients */}
              <div className="flex flex-wrap gap-2 mb-2">
                {recipients.map((recipient, index) => (
                  <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-800 p-2">
                    {recipient}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-3 h-3 ml-1 cursor-pointer hover:text-gray-600"
                      onClick={() => removeRecipient(recipient)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </Badge>
                ))}
              </div>

              {/* Patient Search */}
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Start typing a patient's name..."
                  value={patientSearch}
                  onChange={(e) => setPatientSearch(e.target.value)}
                  onFocus={() => patientSearch && setShowSuggestions(true)}
                  className="w-full"
                />
                {showSuggestions && filteredPatients.length > 0 && (
                  <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {filteredPatients.map((patient) => (
                      <div
                        key={patient.id}
                        className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                        onClick={() => addPatient(patient)}
                      >
                        <div className="font-semibold text-gray-800">{patient.name}</div>
                        <div className="text-sm text-gray-600">{patient.demographics}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Template */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Template:</Label>
              <Select value={template} onValueChange={setTemplate}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="custom">Custom</SelectItem>
                  <SelectItem value="appointment-reminder">Appointment Reminder</SelectItem>
                  <SelectItem value="follow-up">Follow-up</SelectItem>
                  <SelectItem value="test-results">Test Results</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Subject:</Label>
              <Input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full" />
            </div>

            {/* Body */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">Body:</Label>
              <Textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full min-h-32 resize-none"
                rows={6}
              />
            </div>

            {/* Disclaimer */}
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-600">
                This message will be sent to the designated recipients via individual emails. They will not be able to
                see other recipients. Do not include PHI as this method is non-secure. To include sensitive information,
                please use Patient Portal.
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end space-x-3 p-4 border-t border-gray-200 bg-gray-50">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handlePreview} className="bg-orange-500 hover:bg-orange-600 text-white">
              Preview Email
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
