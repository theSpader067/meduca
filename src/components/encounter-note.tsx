"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Separator } from "@/components/ui/separator"
import { ChevronDown, User, FileText, Pill, AlertTriangle, Brain, ExternalLink, Minus, Plus, X } from "lucide-react"

export default function EncounterNote() {
  const [expandedSections, setExpandedSections] = useState({
    cc: true,
    subjective: false,
    medications: false,
    allergies: false,
    mentalFunctional: false,
    vitals: false,
    objective: false,
  })

  const [soapNote, setSoapNote] = useState({
    cc: "Patient presents with a persistent headache localized to the [frontal region]. Describes the pain as dull and throbbing, with intensity increasing over the past 24 hours.\n\nReports associated symptoms of light sensitivity and mild nausea. Pain is relieved temporarily by rest and over-the-counter pain medication.",
    subjective: "",
    medications: "",
    allergies: "No allergy history has been documented for this patient.",
    mentalFunctional: "",
    vitals: "",
    objective: "",
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const patientNotes = [
    { date: "5/14/2024", title: "" },
    { date: "4/26/2024", title: "Patient pr" },
  ]

  const noteSections = [
    { key: "cc", label: "CC", icon: FileText },
    { key: "subjective", label: "Subjective", icon: User },
    { key: "medications", label: "Medications", icon: Pill },
    { key: "allergies", label: "Allergies", icon: AlertTriangle },
    { key: "mentalFunctional", label: "Mental/Functional", icon: Brain },
  ]

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gray-200 border-b border-gray-300 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-lg font-medium text-gray-800">
              Encounter Note for Don Falkner, MRN: 9001423 • DOB: 24 Aug 1981 (42 yo)
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Create Psychotherapy Note</Button>
            <Select defaultValue="actions">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="actions">Actions</SelectItem>
                <SelectItem value="print">Print</SelectItem>
                <SelectItem value="export">Export</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-64 bg-gray-200 border-r border-gray-300 min-h-screen">
          {/* Patient Info */}
          <div className="p-4 border-b border-gray-300">
            <div className="bg-gray-300 rounded p-3">
              <h2 className="font-semibold text-gray-800 mb-2">Don Falkner</h2>
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-gray-400 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-gray-600" />
                </div>
                <div className="text-sm text-gray-700">
                  <div>24 Aug 1981</div>
                  <div>42 yo, Male</div>
                  <div>(850) 747 - 1312</div>
                  <div>Blue Shield of Florida</div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="p-4 space-y-2">
            <div className="flex items-center justify-between text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
              <span>Face Sheet</span>
              <ExternalLink className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
              <span>Immunizations</span>
              <ExternalLink className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
              <span>Flowsheets</span>
              <ExternalLink className="w-4 h-4" />
            </div>
          </div>

          <Separator className="bg-gray-300" />

          {/* Patient Notes */}
          <div className="p-4">
            <h3 className="font-semibold text-gray-800 mb-3">Patient Notes</h3>
            <div className="space-y-2">
              {patientNotes.map((note, index) => (
                <div key={index} className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer">
                  {note.date} {note.title && `- ${note.title}`}
                </div>
              ))}
            </div>
          </div>

          <Separator className="bg-gray-300" />

          {/* Note Sections */}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800">Note Sections</h3>
              <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800 p-0">
                Add Optional
              </Button>
            </div>
            <div className="space-y-1">
              {noteSections.map((section) => (
                <div key={section.key} className="flex items-center justify-between py-1">
                  <div className="flex items-center space-x-2 text-sm text-gray-700">
                    <section.icon className="w-4 h-4" />
                    <span>{section.label}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto"
                    onClick={() => toggleSection(section.key as keyof typeof expandedSections)}
                  >
                    {expandedSections[section.key as keyof typeof expandedSections] ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Separator className="bg-gray-300" />

          {/* Labs/Studies */}
          <div className="p-4">
            <h3 className="font-semibold text-gray-800 mb-2">Labs/Studies</h3>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Top Controls */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Select defaultValue="soap">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="soap">SOAP</SelectItem>
                  <SelectItem value="hpi">HPI</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                SALT Note
              </Button>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Appointment:</span>
                <Select defaultValue="select">
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="select">Select</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Assigned To:</span>
              <Select defaultValue="chantal">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chantal">Chantal Kazandjian</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* SOAP Note */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">SOAP</h2>
              </div>

              {/* CC Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">CC</h3>
                </div>
                <div className="bg-gray-50 p-4 rounded border">
                  <Textarea
                    value={soapNote.cc}
                    onChange={(e) => setSoapNote((prev) => ({ ...prev, cc: e.target.value }))}
                    className="min-h-24 border-0 bg-transparent resize-none focus:ring-0"
                    placeholder="Chief complaint..."
                  />
                </div>
              </div>

              {/* Subjective Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">Subjective</h3>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800">
                      <FileText className="w-4 h-4 mr-1" />
                      Text Shortcut
                    </Button>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-800">
                      <FileText className="w-4 h-4 mr-1" />
                      Template
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1">
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded border min-h-32">
                  <Textarea
                    value={soapNote.subjective}
                    onChange={(e) => setSoapNote((prev) => ({ ...prev, subjective: e.target.value }))}
                    className="min-h-24 border-0 bg-transparent resize-none focus:ring-0"
                    placeholder="Subjective findings..."
                  />
                </div>
              </div>

              {/* Medications Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-teal-600">Medications</h3>
                  <Button variant="ghost" size="sm" className="text-teal-600 hover:text-teal-800">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Allergies Section */}
              <div className="mb-6">
                <h3 className="font-semibold text-teal-600 mb-3">Allergies</h3>
                <p className="text-sm text-gray-600">{soapNote.allergies}</p>
              </div>

              {/* Mental/Functional Section */}
              <div className="mb-6">
                <h3 className="font-semibold text-teal-600 mb-3">Mental/Functional</h3>
              </div>

              {/* Vitals Section */}
              <div className="mb-6">
                <h3 className="font-semibold text-teal-600 mb-3">Vitals</h3>
              </div>

              {/* Objective Section */}
              <div className="mb-6">
                <h3 className="font-semibold text-teal-600 mb-3">Objective</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-64 bg-gray-100 border-l border-gray-300 p-4">
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-800">Don Falkner, MRN: 9001423</div>
            <div className="text-sm text-gray-600">DOB: 24 Aug 1981 (42 yo )</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-200 border-t border-gray-300 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Sign
                <ChevronDown className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <Button variant="outline">Capture Charge</Button>
            <Button variant="outline">Copy</Button>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">To:</span>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Checkbox id="receiving" />
                  <label htmlFor="receiving" className="text-sm text-gray-600">
                    Receiving
                  </label>
                </div>
                <div className="flex items-center space-x-1">
                  <Checkbox id="transferring" />
                  <label htmlFor="transferring" className="text-sm text-gray-600">
                    Transferring
                  </label>
                </div>
                <Select defaultValue="care-coordination">
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="care-coordination">Care Coordination</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">Care Checklist</Button>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Last Saved 11:33 AM</span>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              Save & Close
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
