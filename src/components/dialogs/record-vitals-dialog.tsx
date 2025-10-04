"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, Heart, Thermometer, Droplets, Gauge, Save, X, Loader2 } from "lucide-react"
import { createVitalSigns } from "@/app/actions/patient-overview"

interface VitalSign {
  type: string
  value: string
  unit: string
  status: "normal" | "high" | "low"
  icon: any
  color: string
  date: string
  time: string
}

interface RecordVitalsDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onRecordVitals: (vitals: VitalSign[]) => void
  patientId: string
}

export function RecordVitalsDialog({ open, onOpenChange, onRecordVitals, patientId }: RecordVitalsDialogProps) {
  const [vitals, setVitals] = useState({
    bloodPressureSystolic: "",
    bloodPressureDiastolic: "",
    heartRate: "",
    temperature: "",
    respiratoryRate: "",
    oxygenSaturation: "",
    weight: "",
    height: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)

  const validateVitals = () => {
    const newErrors: Record<string, string> = {}

    // Blood pressure validation
    if (
      vitals.bloodPressureSystolic &&
      (Number.parseInt(vitals.bloodPressureSystolic) < 70 || Number.parseInt(vitals.bloodPressureSystolic) > 250)
    ) {
      newErrors.bloodPressureSystolic = "Systolic BP should be between 70-250 mmHg"
    }
    if (
      vitals.bloodPressureDiastolic &&
      (Number.parseInt(vitals.bloodPressureDiastolic) < 40 || Number.parseInt(vitals.bloodPressureDiastolic) > 150)
    ) {
      newErrors.bloodPressureDiastolic = "Diastolic BP should be between 40-150 mmHg"
    }

    // Heart rate validation
    if (vitals.heartRate && (Number.parseInt(vitals.heartRate) < 30 || Number.parseInt(vitals.heartRate) > 200)) {
      newErrors.heartRate = "Heart rate should be between 30-200 bpm"
    }

    // Temperature validation
    if (
      vitals.temperature &&
      (Number.parseFloat(vitals.temperature) < 32 || Number.parseFloat(vitals.temperature) > 45)
    ) {
      newErrors.temperature = "Temperature should be between 32-45°C"
    }

    // Respiratory rate validation
    if (
      vitals.respiratoryRate &&
      (Number.parseInt(vitals.respiratoryRate) < 5 || Number.parseInt(vitals.respiratoryRate) > 60)
    ) {
      newErrors.respiratoryRate = "Respiratory rate should be between 5-60 breaths/min"
    }

    // Oxygen saturation validation
    if (
      vitals.oxygenSaturation &&
      (Number.parseInt(vitals.oxygenSaturation) < 70 || Number.parseInt(vitals.oxygenSaturation) > 100)
    ) {
      newErrors.oxygenSaturation = "Oxygen saturation should be between 70-100%"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const getVitalStatus = (type: string, value: string): "normal" | "high" | "low" => {
    const numValue = Number.parseFloat(value)

    switch (type) {
      case "systolic":
        if (numValue < 90) return "low"
        if (numValue > 140) return "high"
        return "normal"
      case "diastolic":
        if (numValue < 60) return "low"
        if (numValue > 90) return "high"
        return "normal"
      case "heartRate":
        if (numValue < 60) return "low"
        if (numValue > 100) return "high"
        return "normal"
      case "temperature":
        if (numValue < 36.1) return "low"
        if (numValue > 37.2) return "high"
        return "normal"
      case "respiratoryRate":
        if (numValue < 12) return "low"
        if (numValue > 20) return "high"
        return "normal"
      case "oxygenSaturation":
        if (numValue < 95) return "low"
        return "normal"
      default:
        return "normal"
    }
  }

  const handleSave = async () => {
    if (!validateVitals()) return
    setIsLoading(true)
    const currentDate = new Date().toISOString().split("T")[0]
    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

    const recordedVitals: VitalSign[] = []

    if (vitals.bloodPressureSystolic && vitals.bloodPressureDiastolic) {
      recordedVitals.push({
        type: "Blood Pressure",
        value: `${vitals.bloodPressureSystolic}/${vitals.bloodPressureDiastolic}`,
        unit: "mmHg",
        status: getVitalStatus("systolic", vitals.bloodPressureSystolic),
        icon: "Gauge",
        color: "text-blue-600",
        date: currentDate,
        time: currentTime,
      })
    }

    if (vitals.heartRate) {
      recordedVitals.push({
        type: "Heart Rate",
        value: vitals.heartRate,
        unit: "bpm",
        status: getVitalStatus("heartRate", vitals.heartRate),
        icon: "Heart",
        color: "text-red-600",
        date: currentDate,
        time: currentTime,
      })
    }

    if (vitals.temperature) {
      recordedVitals.push({
        type: "Temperature",
        value: vitals.temperature,
        unit: "°C",
        status: getVitalStatus("temperature", vitals.temperature),
        icon: "Thermometer",
        color: "text-orange-600",
        date: currentDate,
        time: currentTime,
      })
    }

    if (vitals.respiratoryRate) {
      recordedVitals.push({
        type: "Respiratory Rate",
        value: vitals.respiratoryRate,
        unit: "breaths/min",
        status: getVitalStatus("respiratoryRate", vitals.respiratoryRate),
        icon: "Activity",
        color: "text-green-600",
        date: currentDate,
        time: currentTime,
      })
    }

    if (vitals.oxygenSaturation) {
      recordedVitals.push({
        type: "Oxygen Saturation",
        value: vitals.oxygenSaturation,
        unit: "%",
        status: getVitalStatus("oxygenSaturation", vitals.oxygenSaturation),
        icon: "Droplets",
        color: "text-cyan-600",
        date: currentDate,
        time: currentTime,
      })  
    }

    if (vitals.weight) {
      recordedVitals.push({
        type: "Weight",
        value: vitals.weight,
        unit: "kg",
        status: "normal",
        icon: "Activity",
        color: "text-purple-600",
        date: currentDate,
        time: currentTime,
      })
    }

    if (vitals.height) {
      recordedVitals.push({
        type: "Height",
        value: vitals.height,
        unit: "cm",
        status: "normal",
        icon: "Activity",
        color: "text-indigo-600",
        date: currentDate,
        time: currentTime,
      })
    }
    try {
      const vitalSigns_res = await createVitalSigns(recordedVitals, patientId)
      console.log(vitalSigns_res)
      onRecordVitals(recordedVitals)
      handleClose()
    } catch (error) {
      console.error("Error recording vital signs:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleClose = () => {
    setVitals({
      bloodPressureSystolic: "",
      bloodPressureDiastolic: "",
      heartRate: "",
      temperature: "",
      respiratoryRate: "",
      oxygenSaturation: "",
      weight: "",
      height: "",
    })
    setErrors({})
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center">
            <Activity className="w-5 h-5 mr-2 text-teal-600" />
            Record Vital Signs
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Blood Pressure */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center text-medium">
                <Gauge className="w-4 h-4 mr-2 text-blue-600" />
                Blood Pressure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="systolic">Systolic (mmHg)</Label>
                  <Input
                    id="systolic"
                    type="number"
                    placeholder="120"
                    value={vitals.bloodPressureSystolic}
                    onChange={(e) => setVitals((prev) => ({ ...prev, bloodPressureSystolic: e.target.value }))}
                    className={errors.bloodPressureSystolic ? "border-red-500" : ""}
                  />
                  {errors.bloodPressureSystolic && (
                    <p className="text-sm text-red-500">{errors.bloodPressureSystolic}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="diastolic">Diastolic (mmHg)</Label>
                  <Input
                    id="diastolic"
                    type="number"
                    placeholder="80"
                    value={vitals.bloodPressureDiastolic}
                    onChange={(e) => setVitals((prev) => ({ ...prev, bloodPressureDiastolic: e.target.value }))}
                    className={errors.bloodPressureDiastolic ? "border-red-500" : ""}
                  />
                  {errors.bloodPressureDiastolic && (
                    <p className="text-sm text-red-500">{errors.bloodPressureDiastolic}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Heart Rate & Temperature */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-medium">
                  <Heart className="w-4 h-4 mr-2 text-red-600" />
                  Heart Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="heartRate">Beats per minute</Label>
                  <Input
                    id="heartRate"
                    type="number"
                    placeholder="72"
                    value={vitals.heartRate}
                    onChange={(e) => setVitals((prev) => ({ ...prev, heartRate: e.target.value }))}
                    className={errors.heartRate ? "border-red-500" : ""}
                  />
                  {errors.heartRate && <p className="text-sm text-red-500">{errors.heartRate}</p>}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-medium">
                  <Thermometer className="w-4 h-4 mr-2 text-orange-600" />
                  Temperature
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="temperature">Celsius (°C)</Label>
                  <Input
                    id="temperature"
                    type="number"
                    step="0.1"
                    placeholder="36.5"
                    value={vitals.temperature}
                    onChange={(e) => setVitals((prev) => ({ ...prev, temperature: e.target.value }))}
                    className={errors.temperature ? "border-red-500" : ""}
                  />
                  {errors.temperature && <p className="text-sm text-red-500">{errors.temperature}</p>}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Respiratory Rate & Oxygen Saturation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-medium">
                  <Activity className="w-4 h-4 mr-2 text-green-600" />
                  Respiratory Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="respiratoryRate">Breaths per minute</Label>
                  <Input
                    id="respiratoryRate"
                    type="number"
                    placeholder="16"
                    value={vitals.respiratoryRate}
                    onChange={(e) => setVitals((prev) => ({ ...prev, respiratoryRate: e.target.value }))}
                    className={errors.respiratoryRate ? "border-red-500" : ""}
                  />
                  {errors.respiratoryRate && <p className="text-sm text-red-500">{errors.respiratoryRate}</p>}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-medium">
                  <Droplets className="w-4 h-4 mr-2 text-cyan-600" />
                  Oxygen Saturation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="oxygenSaturation">Percentage (%)</Label>
                  <Input
                    id="oxygenSaturation"
                    type="number"
                    placeholder="98"
                    value={vitals.oxygenSaturation}
                    onChange={(e) => setVitals((prev) => ({ ...prev, oxygenSaturation: e.target.value }))}
                    className={errors.oxygenSaturation ? "border-red-500" : ""}
                  />
                  {errors.oxygenSaturation && <p className="text-sm text-red-500">{errors.oxygenSaturation}</p>}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Weight & Height */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-medium">
                  <Activity className="w-4 h-4 mr-2 text-purple-600" />
                  Weight
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="weight">Kilograms (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    step="0.1"
                    placeholder="70.0"
                    value={vitals.weight}
                    onChange={(e) => setVitals((prev) => ({ ...prev, weight: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center text-medium">
                <Activity className="w-4 h-4 mr-2 text-indigo-600" />
                  Height
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="height">Centimeters (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="170"
                    value={vitals.height}
                    onChange={(e) => setVitals((prev) => ({ ...prev, height: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button onClick={handleSave} className="bg-teal-600 hover:bg-teal-700">
            <Save className="w-4 h-4 mr-2" />
            {isLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : "Record Vitals"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
