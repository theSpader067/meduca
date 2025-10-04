"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { TestTube, CheckCircle, AlertCircle, Clock } from "lucide-react"
import { LabResult } from "@/app/patient/[[...patient_id]]/page"

interface DetailedLabResult {
  component: string
  value: string
  unit: string
  referenceRange: string
  status: "normal" | "abnormal" | "pending"
}

interface ViewLabResultsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  labResult: LabResult | null
}

const getDetailedResults = (testName: string): DetailedLabResult[] => {
  switch (testName) {
    case "Complete Blood Count":
      return [
        {
          component: "White Blood Cells (WBC)",
          value: "6.5",
          unit: "K/uL",
          referenceRange: "4.0-11.0",
          status: "normal",
        },
        {
          component: "Red Blood Cells (RBC)",
          value: "4.2",
          unit: "M/uL",
          referenceRange: "4.2-5.4",
          status: "normal",
        },
        {
          component: "Hemoglobin",
          value: "13.8",
          unit: "g/dL",
          referenceRange: "12.0-16.0",
          status: "normal",
        },
        {
          component: "Hematocrit",
          value: "41.2",
          unit: "%",
          referenceRange: "36.0-46.0",
          status: "normal",
        },
        {
          component: "Platelets",
          value: "285",
          unit: "K/uL",
          referenceRange: "150-450",
          status: "normal",
        },
        {
          component: "Mean Corpuscular Volume (MCV)",
          value: "88",
          unit: "fL",
          referenceRange: "80-100",
          status: "normal",
        },
        {
          component: "Mean Corpuscular Hemoglobin (MCH)",
          value: "30.2",
          unit: "pg",
          referenceRange: "27-33",
          status: "normal",
        },
      ]
    case "Cholesterol Panel":
      return [
        {
          component: "Total Cholesterol",
          value: "245",
          unit: "mg/dL",
          referenceRange: "<200",
          status: "abnormal",
        },
        {
          component: "LDL Cholesterol",
          value: "165",
          unit: "mg/dL",
          referenceRange: "<100",
          status: "abnormal",
        },
        {
          component: "HDL Cholesterol",
          value: "45",
          unit: "mg/dL",
          referenceRange: ">40",
          status: "normal",
        },
        {
          component: "Triglycerides",
          value: "180",
          unit: "mg/dL",
          referenceRange: "<150",
          status: "abnormal",
        },
        {
          component: "Non-HDL Cholesterol",
          value: "200",
          unit: "mg/dL",
          referenceRange: "<130",
          status: "abnormal",
        },
      ]
    case "HbA1c":
      return [
        {
          component: "Hemoglobin A1c",
          value: "6.8",
          unit: "%",
          referenceRange: "<7.0 (diabetic target)",
          status: "normal",
        },
        {
          component: "Estimated Average Glucose",
          value: "148",
          unit: "mg/dL",
          referenceRange: "97-152",
          status: "normal",
        },
      ]
    case "Thyroid Function":
      return [
        {
          component: "TSH",
          value: "Pending",
          unit: "mIU/L",
          referenceRange: "0.4-4.0",
          status: "pending",
        },
        {
          component: "Free T4",
          value: "Pending",
          unit: "ng/dL",
          referenceRange: "0.8-1.8",
          status: "pending",
        },
        {
          component: "Free T3",
          value: "Pending",
          unit: "pg/mL",
          referenceRange: "2.3-4.2",
          status: "pending",
        },
      ]
    default:
      return [
        {
          component: testName,
          value: "See notes",
          unit: "",
          referenceRange: "Varies",
          status: "normal",
        },
      ]
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "normal":
      return "bg-green-100 text-green-800"
    case "abnormal":
      return "bg-red-100 text-red-800"
    case "pending":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "normal":
      return <CheckCircle className="w-4 h-4" />
    case "abnormal":
      return <AlertCircle className="w-4 h-4" />
    case "pending":
      return <Clock className="w-4 h-4" />
    default:
      return null
  }
}

export function ViewLabResultsDialog({ open, onOpenChange, labResult }: ViewLabResultsDialogProps) {
  if (!labResult) return null

  const detailedResults = getDetailedResults(labResult.test)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:min-w-5xl min-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <TestTube className="w-5 h-5 mr-2 text-teal-600" />
            {labResult.test} - Detailed Results
          </DialogTitle>
          <DialogDescription>Test performed on {labResult.date}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Test Overview */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium text-gray-700">Test Name</p>
                <p className="text-sm text-gray-900">{labResult.test}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Date Collected</p>
                <p className="text-sm text-gray-900">{labResult.date}</p>
              </div>
            </div>
          </div>

          {/* Detailed Results Table */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Component Results</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Component</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Reference Range</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {detailedResults.map((result, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{result.component}</TableCell>
                    <TableCell className="font-mono">{result.value}</TableCell>
                    <TableCell className="text-gray-600">{result.unit}</TableCell>
                    <TableCell className="text-gray-600">{result.referenceRange}</TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(result.status)}>
                        {getStatusIcon(result.status)}
                        <span className="ml-1">{result.status}</span>
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button className="bg-teal-600 hover:bg-teal-700">Print Report</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
