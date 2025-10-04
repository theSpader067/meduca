"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, FileText, Clock } from "lucide-react"

interface HistoryNote {
  id: string
  date: string
  time: string
  type: "urgent" | "specialist" | "followup" | "routine"
  chiefComplaint: string
  summary: string
}

interface HistoryTabProps {
  onConsultClick: (consultId: string, consultTitle: string) => void
}

const mockHistoryNotes: HistoryNote[] = [
  {
    id: "consult-h001",
    date: "Jan 15, 2024",
    time: "2:30 PM",
    type: "routine",
    chiefComplaint: "Annual physical examination",
    summary: "Comprehensive annual physical with lab work review. Patient reports feeling well overall.",
  },
  {
    id: "consult-h002",
    date: "Dec 22, 2023",
    time: "10:15 AM",
    type: "followup",
    chiefComplaint: "Blood pressure follow-up",
    summary: "Follow-up for hypertension management. BP improved with current medication regimen.",
  },
  {
    id: "consult-h003",
    date: "Nov 30, 2023",
    time: "3:45 PM",
    type: "urgent",
    chiefComplaint: "Chest pain evaluation",
    summary: "Patient presented with chest discomfort. EKG normal, troponins negative. Likely musculoskeletal.",
  },
  {
    id: "consult-h004",
    date: "Nov 08, 2023",
    time: "11:20 AM",
    type: "routine",
    chiefComplaint: "Diabetes management review",
    summary: "Quarterly diabetes check. HbA1c stable at 7.2%. Medication adherence good.",
  },
  {
    id: "consult-h005",
    date: "Oct 25, 2023",
    time: "9:30 AM",
    type: "specialist",
    chiefComplaint: "Cardiology consultation",
    summary: "Referred for cardiac evaluation. Echo shows mild LVH. Recommend lifestyle modifications.",
  },
  {
    id: "consult-h006",
    date: "Oct 12, 2023",
    time: "1:15 PM",
    type: "followup",
    chiefComplaint: "Medication side effects",
    summary: "Patient reports fatigue with current BP medication. Adjusted dosage and timing.",
  },
  {
    id: "consult-h007",
    date: "Sep 28, 2023",
    time: "4:00 PM",
    type: "routine",
    chiefComplaint: "Elevated BP readings at home",
    summary: "Home BP readings consistently elevated. Increased lisinopril dose to 15mg daily.",
  },
  {
    id: "consult-h008",
    date: "Sep 14, 2023",
    time: "10:45 AM",
    type: "urgent",
    chiefComplaint: "Severe headache",
    summary: "Sudden onset severe headache. Neurological exam normal. CT head negative. Migraine likely.",
  },
  {
    id: "consult-h009",
    date: "Aug 30, 2023",
    time: "2:20 PM",
    type: "followup",
    chiefComplaint: "Lab results review",
    summary: "Review of recent lab work. Lipid panel improved. Continue current statin therapy.",
  },
  {
    id: "consult-h010",
    date: "Aug 16, 2023",
    time: "11:30 AM",
    type: "routine",
    chiefComplaint: "Routine medication refill",
    summary: "Medication refill visit. Patient stable on current regimen. No new concerns.",
  },
  {
    id: "consult-h011",
    date: "Aug 02, 2023",
    time: "3:15 PM",
    type: "specialist",
    chiefComplaint: "Endocrinology follow-up",
    summary: "Diabetes management with endocrinologist. Insulin regimen optimized.",
  },
  {
    id: "consult-h012",
    date: "Jul 19, 2023",
    time: "9:45 AM",
    type: "followup",
    chiefComplaint: "Post-procedure check",
    summary: "Follow-up after minor procedure. Healing well, no complications noted.",
  },
  {
    id: "consult-h013",
    date: "Jul 05, 2023",
    time: "1:30 PM",
    type: "urgent",
    chiefComplaint: "Shortness of breath",
    summary: "Acute SOB episode. Chest X-ray clear. Likely anxiety-related. Reassurance provided.",
  },
  {
    id: "consult-h014",
    date: "Jun 21, 2023",
    time: "10:00 AM",
    type: "routine",
    chiefComplaint: "Preventive care visit",
    summary: "Routine preventive care. Vaccinations updated. Health maintenance counseling provided.",
  },
  {
    id: "consult-h015",
    date: "Jun 07, 2023",
    time: "2:45 PM",
    type: "followup",
    chiefComplaint: "Weight management progress",
    summary: "Weight loss progress review. Patient lost 8 lbs. Encouraged to continue current plan.",
  },
  {
    id: "consult-h016",
    date: "May 24, 2023",
    time: "11:15 AM",
    type: "specialist",
    chiefComplaint: "Dermatology consultation",
    summary: "Skin lesion evaluation. Benign seborrheic keratosis confirmed. No treatment needed.",
  },
  {
    id: "consult-h017",
    date: "May 10, 2023",
    time: "4:30 PM",
    type: "routine",
    chiefComplaint: "Joint pain evaluation",
    summary: "Knee pain assessment. Likely osteoarthritis. Physical therapy recommended.",
  },
  {
    id: "consult-h018",
    date: "Apr 26, 2023",
    time: "9:20 AM",
    type: "urgent",
    chiefComplaint: "Abdominal pain",
    summary: "Acute abdominal pain. Physical exam benign. Likely gastritis. PPI prescribed.",
  },
  {
    id: "consult-h019",
    date: "Apr 12, 2023",
    time: "1:45 PM",
    type: "followup",
    chiefComplaint: "Sleep study results",
    summary: "Sleep study review. Mild sleep apnea diagnosed. CPAP therapy initiated.",
  },
  {
    id: "consult-h020",
    date: "Mar 29, 2023",
    time: "10:30 AM",
    type: "routine",
    chiefComplaint: "Vision changes",
    summary: "Gradual vision changes. Referred to ophthalmology for comprehensive eye exam.",
  },
  {
    id: "consult-h021",
    date: "Mar 15, 2023",
    time: "3:00 PM",
    type: "specialist",
    chiefComplaint: "Orthopedic consultation",
    summary: "Shoulder pain evaluation. MRI shows rotator cuff strain. Conservative management.",
  },
  {
    id: "consult-h022",
    date: "Mar 01, 2023",
    time: "11:45 AM",
    type: "followup",
    chiefComplaint: "Medication adjustment",
    summary: "BP medication adjustment follow-up. Target BP achieved. Continue current regimen.",
  },
  {
    id: "consult-h023",
    date: "Feb 15, 2023",
    time: "2:15 PM",
    type: "urgent",
    chiefComplaint: "Allergic reaction",
    summary: "Mild allergic reaction to new medication. Discontinued offending agent. Symptoms resolved.",
  },
  {
    id: "consult-h024",
    date: "Feb 01, 2023",
    time: "9:00 AM",
    type: "routine",
    chiefComplaint: "Health maintenance",
    summary: "Routine health maintenance visit. All preventive care up to date. Patient counseled on lifestyle.",
  },
]

export function HistoryTab({ onConsultClick }: HistoryTabProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const notesPerPage = 10
  const totalPages = Math.ceil(mockHistoryNotes.length / notesPerPage)

  const startIndex = (currentPage - 1) * notesPerPage
  const endIndex = startIndex + notesPerPage
  const currentNotes = mockHistoryNotes.slice(startIndex, endIndex)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "specialist":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "followup":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "routine":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "urgent":
        return "Urgent"
      case "specialist":
        return "Specialist"
      case "followup":
        return "Follow-up"
      case "routine":
        return "Routine"
      default:
        return "Unknown"
    }
  }

  const handleConsultClick = (note: HistoryNote) => {
    onConsultClick(note.id, `${note.date} - ${note.chiefComplaint}`)
  }

  return (
    <div className="space-y-4">
      {/* Notes List */}
      <div className="space-y-3">
        {currentNotes.map((note) => (
          <div
            key={note.id}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md hover:bg-gray-50 cursor-pointer transition-all duration-200"
            onClick={() => handleConsultClick(note)}
          >
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <FileText className="w-4 h-4 text-slate-600" />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="flex items-center space-x-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">{note.date}</span>
                    <span>at {note.time}</span>
                  </div>
                  <Badge className={`text-xs ${getTypeColor(note.type)}`}>{getTypeLabel(note.type)}</Badge>
                </div>

                <div className="mb-2">
                  <h4 className="font-medium text-slate-800 mb-1">{note.chiefComplaint}</h4>
                  <p className="text-sm text-slate-600 line-clamp-2">{note.summary}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
        <div className="text-sm text-slate-600">
          Showing {startIndex + 1} to {Math.min(endIndex, mockHistoryNotes.length)} of {mockHistoryNotes.length}{" "}
          consultations
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex items-center space-x-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </Button>

          <div className="flex items-center space-x-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <Button
                key={page}
                variant={currentPage === page ? "default" : "outline"}
                size="sm"
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 p-0 ${
                  currentPage === page ? "bg-slate-600 hover:bg-slate-700" : "hover:bg-slate-50"
                }`}
              >
                {page}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex items-center space-x-1"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
