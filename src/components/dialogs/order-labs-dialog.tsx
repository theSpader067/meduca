"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Plus, TestTube, X } from "lucide-react"
import { createLabResult } from "@/app/actions/patient-overview"

interface LabTest {
  id: string
  name: string
  category: string
  subTests?: {
    id: string
    name: string
    checked: boolean
    status: "pending" | "normal" | "abnormal"
    value: string
    range: string
    abnormalNote?: string
  }[]
  checked: boolean
  status: "pending" | "normal" | "abnormal"
  abnormalNote?: string
}

interface OrderLabsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onOrderLabs: (labs: any[]) => void
  patientId: string
}

const availableTests: LabTest[] = [
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    category: "Hematology",
    checked: false,
    status: "pending",
    subTests: [
      { id: "wbc", name: "White Blood Cells (WBC)", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "rbc", name: "Red Blood Cells (RBC)", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "hemoglobin", name: "Hemoglobin", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "hematocrit", name: "Hematocrit", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "platelets", name: "Platelets", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
    ],
  },
  {
    id: "bmp",
    name: "Basic Metabolic Panel (BMP)",
    category: "Chemistry",
    checked: false,
    status: "pending",
    subTests: [
      { id: "glucose", name: "Glucose", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "sodium", name: "Sodium", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "potassium", name: "Potassium", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "chloride", name: "Chloride", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "bun", name: "BUN", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "creatinine", name: "Creatinine", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
    ],
  },
  {
    id: "lipid",
    name: "Lipid Panel",
    category: "Chemistry",
    checked: false,
    status: "pending",
    subTests: [
      { id: "total_chol", name: "Total Cholesterol", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "ldl", name: "LDL Cholesterol", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "hdl", name: "HDL Cholesterol", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "triglycerides", name: "Triglycerides", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
    ],
  },
  {
    id: "hba1c",
    name: "Hemoglobin A1c",
    category: "Chemistry",
    checked: false,
    status: "pending",
  },
  {
    id: "tsh",
    name: "Thyroid Stimulating Hormone (TSH)",
    category: "Endocrinology",
    checked: false,
    status: "pending",
  },
  {
    id: "liver",
    name: "Liver Function Tests",
    category: "Chemistry",
    checked: false,
    status: "pending",
    subTests: [
      { id: "alt", name: "ALT", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "ast", name: "AST", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "bilirubin", name: "Bilirubin", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
      { id: "albumin", name: "Albumin", checked: false, status: "pending", value: "", range: "", abnormalNote: "" },
    ],
  },
]

export function OrderLabsDialog({ open, onOpenChange, onOrderLabs, patientId }: OrderLabsDialogProps) {
  const [selectedTestType, setSelectedTestType] = useState("")
  const [orderedTests, setOrderedTests] = useState<LabTest[]>([])
  const [orderDate, setOrderDate] = useState(new Date().toISOString().split("T")[0])
  const [notes, setNotes] = useState("")
  const [customTestName, setCustomTestName] = useState("")
  const [isOrdering, setIsOrdering] = useState(false)
  const testCategories = Array.from(new Set(availableTests.map((test) => test.category)))

  const addTest = () => {
    if (!selectedTestType) return

    if (selectedTestType === "other") {
      if (!customTestName.trim()) return

      const customTest: LabTest = {
        id: `custom_${Date.now()}`,
        name: customTestName,
        category: "Other",
        checked: true,
        status: "pending",
      }

      setOrderedTests((prev) => [...prev, customTest])
      setCustomTestName("")
      setSelectedTestType("")
      return
    }

    const testToAdd = availableTests.find((test) => test.id === selectedTestType)
    if (!testToAdd) return

    // Check if test is already added
    if (orderedTests.find((test) => test.id === testToAdd.id)) return

    const newTest: LabTest = {
      ...testToAdd,
      checked: true,
      subTests: testToAdd.subTests?.map((subTest) => ({
        ...subTest,
        checked: true,
      })),
    }

    setOrderedTests((prev) => [...prev, newTest])
    setSelectedTestType("")
  }

  const updateTestStatus = (testId: string, subTestId: string | null, status: "pending" | "normal" | "abnormal") => {
    setOrderedTests((prev) =>
      prev.map((test) => {
        if (test.id === testId) {
          if (subTestId) {
            return {
              ...test,
              subTests: test.subTests?.map((subTest) =>
                subTest.id === subTestId
                  ? { ...subTest, status, abnormalNote: status === "abnormal" ? subTest.abnormalNote : undefined }
                  : subTest,
              ),
            }
          } else {
            return {
              ...test,
              status,
              abnormalNote: status === "abnormal" ? test.abnormalNote : undefined,
            }
          }
        }
        return test
      }),
    )
  }

  const updateAbnormalNote = (testId: string, subTestId: string | null, note: string) => {
    setOrderedTests((prev) =>
      prev.map((test) => {
        if (test.id === testId) {
          if (subTestId) {
            return {
              ...test,
              subTests: test.subTests?.map((subTest) =>
                subTest.id === subTestId ? { ...subTest, abnormalNote: note } : subTest,
              ),
            }
          } else {
            return {
              ...test,
              abnormalNote: note,
            }
          }
        }
        return test
      }),
    )
  }

  const toggleTestChecked = (testId: string, subTestId: string | null) => {
    setOrderedTests((prev) =>
      prev.map((test) => {
        if (test.id === testId) {
          if (subTestId) {
            return {
              ...test,
              subTests: test.subTests?.map((subTest) =>
                subTest.id === subTestId ? { ...subTest, checked: !subTest.checked } : subTest,
              ),
            }
          } else {
            const newChecked = !test.checked
            return {
              ...test,
              checked: newChecked,
              subTests: test.subTests?.map((subTest) => ({
                ...subTest,
                checked: newChecked,
              })),
            }
          }
        }
        return test
      }),
    )
  }

  const removeTest = (testId: string) => {
    setOrderedTests((prev) => prev.filter((test) => test.id !== testId))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "abnormal":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const handleOrderLabs = async () => {
    setIsOrdering(true)
    const labsToOrder = orderedTests
      .filter((test) => test.checked)
      .map((test) => ({
        id: Date.now().toString() + Math.random(),
        patientId: patientId,
        unitLabTests: test.subTests?.filter((subTest) => subTest.checked).map((subTest) => ({
          id: Date.now().toString() + Math.random(),
          name: subTest.name,
          value: subTest.value,
          range: subTest.range,
          notes: subTest.abnormalNote || ""
        })) || [],
        test: test.name,
        date: orderDate,
        status: test.status,
        notes: notes,
        orderedBy: "Current Provider",
        subTests: test.subTests?.filter((subTest) => subTest.checked),
      }))

    onOrderLabs(labsToOrder)
    
    // Create each lab result individually
    for (const lab of labsToOrder) {
      await createLabResult(lab)
    }
    
    setIsOrdering(false)
    // Reset form
    setOrderedTests([])
    setSelectedTestType("")
    setCustomTestName("")
    setNotes("")
    setOrderDate(new Date().toISOString().split("T")[0])
    onOpenChange(false)
  }

  const cycleStatus = (testId: string, subTestId: string | null, currentStatus: string) => {
    let nextStatus: "pending" | "normal" | "abnormal"
    switch (currentStatus) {
      case "pending":
        nextStatus = "normal"
        break
      case "normal":
        nextStatus = "abnormal"
        break
      case "abnormal":
        nextStatus = "pending"
        break
      default:
        nextStatus = "pending"
    }

    // If updating main test, also update all sub-tests
    if (!subTestId) {
      setOrderedTests((prev) =>
        prev.map((test) => {
          if (test.id === testId) {
            return {
              ...test,
              status: nextStatus,
              abnormalNote: nextStatus === "abnormal" ? test.abnormalNote : undefined,
              subTests: test.subTests?.map((subTest) => ({
                ...subTest,
                status: nextStatus,
                abnormalNote: nextStatus === "abnormal" ? subTest.abnormalNote : undefined,
              })),
            }
          }
          return test
        }),
      )
    } else {
      // Only update the specific sub-test
      updateTestStatus(testId, subTestId, nextStatus)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:min-w-5xl min-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <TestTube className="w-5 h-5 mr-2 text-teal-600" />
            Order Laboratory Tests
          </DialogTitle>
          <DialogDescription>Select and configure laboratory tests for the patient</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Add Test Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Add Laboratory Test</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end space-x-4">
                <div className="flex-1 w-full">
                  <Select value={selectedTestType} onValueChange={setSelectedTestType}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a test type" />
                    </SelectTrigger>
                    <SelectContent>
                      {testCategories.map((category) => (
                        <div key={category}>
                          <div className="px-2 py-1 text-sm font-semibold text-gray-500 bg-gray-50">{category}</div>
                          {availableTests
                            .filter((test) => test.category === category)
                            .map((test) => (
                              <SelectItem key={test.id} value={test.id}>
                                {test.name}
                              </SelectItem>
                            ))}
                        </div>
                      ))}
                      <div className="px-2 py-1 text-sm font-semibold text-gray-500 bg-gray-50">Other</div>
                      <SelectItem value="other">Other (Specify)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {selectedTestType === "other" && (
                  <div className="flex-1">
                    <Label htmlFor="custom-test">Test Name</Label>
                    <Input
                      id="custom-test"
                      value={customTestName}
                      onChange={(e) => setCustomTestName(e.target.value)}
                      placeholder="Enter test name"
                    />
                  </div>
                )}
                <Button
                  onClick={addTest}
                  disabled={!selectedTestType || (selectedTestType === "other" && !customTestName.trim())}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Order Date */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="order-date" className="mb-2">Order Date</Label>
              <Input id="order-date" type="date" value={orderDate} onChange={(e) => setOrderDate(e.target.value)} />
            </div>
          </div>

          {/* Ordered Tests */}
          {orderedTests.length > 0 && (
            <Card>
              <CardContent>
                <div className="space-y-4">
                  {orderedTests.map((test) => (
                    <div key={test.id} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Checkbox checked={test.checked} onCheckedChange={() => toggleTestChecked(test.id, null)} />
                          <div>
                            <h4 className="font-semibold text-gray-900">{test.name}</h4>
                            <p className="text-sm text-gray-500">{test.category}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge
                            className={`cursor-pointer ${getStatusColor(test.status)}`}
                            onClick={() => cycleStatus(test.id, null, test.status)}
                          >
                            {test.status}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeTest(test.id)}
                            className="text-red-600 hover:text-red-700 h-6 w-6 p-0"
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Main Test Abnormal Note */}
                      {!test.subTests && test.status === "abnormal" && (
                        <div className="ml-6">
                          <input
                            type="text"
                            placeholder="Specify abnormality..."
                            value={test.abnormalNote || ""}
                            onChange={(e) => updateAbnormalNote(test.id, null, e.target.value)}
                            className="w-48 px-2 py-1 text-sm border-0 border-b border-gray-300 focus:border-teal-500 focus:outline-none bg-transparent"
                          />
                        </div>
                      )}

                      {/* Sub Tests */}
                      {test.subTests && (
                        <div className="ml-6 space-y-3">
                          {test.subTests.map((subTest) => (
                            <div key={subTest.id} className="border-l-2 border-gray-200 pl-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <Checkbox
                                    checked={subTest.checked}
                                    onCheckedChange={() => toggleTestChecked(test.id, subTest.id)}
                                  />
                                  <span className="text-sm font-medium">{subTest.name}</span>
                                </div>
                                <Badge
                                  className={`cursor-pointer ${getStatusColor(subTest.status)}`}
                                  onClick={() => cycleStatus(test.id, subTest.id, subTest.status)}
                                >
                                  {subTest.status}
                                </Badge>
                              </div>
                              {subTest.status === "abnormal" && (
                                <div className="mt-2 ml-6">
                                  <input
                                    type="text"
                                    placeholder="Specify abnormality..."
                                    value={subTest.abnormalNote || ""}
                                    onChange={(e) => updateAbnormalNote(test.id, subTest.id, e.target.value)}
                                    className="w-48 px-2 py-1 text-sm border-0 border-b border-gray-300 focus:border-teal-500 focus:outline-none bg-transparent"
                                  />
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notes */}
          <div>
            <Label htmlFor="notes" className="mb-2">Additional Notes</Label>
            <Textarea
              id="notes"
              placeholder="Add any additional notes or instructions..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleOrderLabs}
            disabled={orderedTests.filter((test) => test.checked).length === 0}
            className="bg-teal-600 hover:bg-teal-700"
          >
            <TestTube className="w-4 h-4 mr-2" />
            {isOrdering ? "Ordering..." : "Order Labs (" + orderedTests.filter((test) => test.checked).length + ")"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
