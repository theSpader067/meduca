"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  User,
  Heart,
  Shield,
  Phone,
  MapPin,
  UserPlus,
  Save,
  CheckCircle,
  AlertCircle,
  Upload,
  FileSpreadsheet,
  X,
  AlertTriangle,
  Edit,
} from "lucide-react"
import { MedicalNavbar } from "@/components/medical-navbar"
import { PatientsSidebar } from "@/components/sidebars/patient-sidebar"

interface PatientData {
  personalInfo: {
    firstName: string
    lastName: string
    dateOfBirth: string
    gender: string
    phone: string
    email: string
    address: string
    city: string
    zipCode: string
    emergencyContactName: string
    emergencyContactPhone: string
    emergencyContactRelation: string
  }
  medicalInfo: {
    primaryCareProvider: string
    bloodType: string
    height: string
    weight: string
    knownAllergies: string
    currentMedications: string
    medicalHistory: string
    familyHistory: string
    smokingStatus: string
    alcoholUse: string
  }
  insuranceInfo: {
    primaryInsurance: string
    policyNumber: string
    groupNumber: string
    subscriberName: string
    subscriberDOB: string
    copay: string
    deductible: string
    secondaryInsurance: string
    secondaryPolicyNumber: string
  }
}

export default function NewPatientPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)


  const [patientData, setPatientData] = useState<PatientData>({
    personalInfo: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      gender: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      zipCode: "",
      emergencyContactName: "",
      emergencyContactPhone: "",
      emergencyContactRelation: "",
    },
    medicalInfo: {
      primaryCareProvider: "",
      bloodType: "",
      height: "",
      weight: "",
      knownAllergies: "",
      currentMedications: "",
      medicalHistory: "",
      familyHistory: "",
      smokingStatus: "",
      alcoholUse: "",
    },
    insuranceInfo: {
      primaryInsurance: "",
      policyNumber: "",
      groupNumber: "",
      subscriberName: "",
      subscriberDOB: "",
      copay: "",
      deductible: "",
      secondaryInsurance: "",
      secondaryPolicyNumber: "",
    },
  })

  const updatePersonalInfo = (field: keyof PatientData["personalInfo"], value: string) => {
    setPatientData((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }))
  }

  const updateMedicalInfo = (field: keyof PatientData["medicalInfo"], value: string) => {
    setPatientData((prev) => ({
      ...prev,
      medicalInfo: { ...prev.medicalInfo, [field]: value },
    }))
  }

  const updateInsuranceInfo = (field: keyof PatientData["insuranceInfo"], value: string) => {
    setPatientData((prev) => ({
      ...prev,
      insuranceInfo: { ...prev.insuranceInfo, [field]: value },
    }))
  }

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 3))
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSave = () => {
    setSaveDialogOpen(true)
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    console.log("Saving patient data:", patientData)

    setIsSubmitting(false)
    setSaveDialogOpen(false)

    // Reset form
    setPatientData({
      personalInfo: {
        firstName: "",
        lastName: "",
        dateOfBirth: "",
        gender: "",
        phone: "",
        email: "",
        address: "",
        city: "",
        zipCode: "",
        emergencyContactName: "",
        emergencyContactPhone: "",
        emergencyContactRelation: "",
      },
      medicalInfo: {
        primaryCareProvider: "",
        bloodType: "",
        height: "",
        weight: "",
        knownAllergies: "",
        currentMedications: "",
        medicalHistory: "",
        familyHistory: "",
        smokingStatus: "",
        alcoholUse: "",
      },
      insuranceInfo: {
        primaryInsurance: "",
        policyNumber: "",
        groupNumber: "",
        subscriberName: "",
        subscriberDOB: "",
        copay: "",
        deductible: "",
        secondaryInsurance: "",
        secondaryPolicyNumber: "",
      },
    })
    setCurrentStep(1)
  }

  
  const steps = [
    { number: 1, title: "Personal Information", icon: User },
    { number: 2, title: "Medical Information", icon: Heart },
    { number: 3, title: "Insurance Information", icon: Shield },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <MedicalNavbar />



      <div className="flex gap-6 p-6">
        {/* Left Sidebar */}
        <div className="w-80 space-y-6">
          <PatientsSidebar patientCreate={true}/>
        </div>

        {/* Main Content */}
        <div className="flex-1 max-w-4xl mx-auto">
          {/* Progress Steps */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex items-center">
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                        currentStep >= step.number
                          ? "bg-blue-600 border-blue-600 text-white"
                          : "bg-white border-gray-300 text-gray-400"
                      }`}
                    >
                      {currentStep > step.number ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <div className="ml-3">
                      <p
                        className={`text-sm font-medium ${
                          currentStep >= step.number ? "text-blue-600" : "text-gray-400"
                        }`}
                      >
                        Step {step.number}
                      </p>
                      <p className={`text-xs ${currentStep >= step.number ? "text-slate-700" : "text-gray-400"}`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${currentStep > step.number ? "bg-blue-600" : "bg-gray-300"}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Step 1: Personal Information */}
          {currentStep === 1 && (
            <Card className="shadow-lg border-0 mt-0 pt-0">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg py-4 my-0">
                <CardTitle className="flex items-center text-slate-800">
                  <User className="w-5 h-5 mr-2 text-blue-600" />
                  Personal Information
                </CardTitle>
                <CardDescription>Basic patient demographics and contact information</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-sm font-medium text-slate-700">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      value={patientData.personalInfo.firstName}
                      onChange={(e) => updatePersonalInfo("firstName", e.target.value)}
                      placeholder="Enter first name"
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-sm font-medium text-slate-700">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      value={patientData.personalInfo.lastName}
                      onChange={(e) => updatePersonalInfo("lastName", e.target.value)}
                      placeholder="Enter last name"
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>

                {/* DOB and Gender */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth" className="text-sm font-medium text-slate-700">
                      Date of Birth
                    </Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={patientData.personalInfo.dateOfBirth}
                      onChange={(e) => updatePersonalInfo("dateOfBirth", e.target.value)}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-sm font-medium text-slate-700">
                      Gender
                    </Label>
                    <Select
                      value={patientData.personalInfo.gender}
                      onValueChange={(value) => updatePersonalInfo("gender", value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Separator />

                {/* Contact Information */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800 flex items-center">
                    <Phone className="w-4 h-4 mr-2 text-blue-600" />
                    Contact Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium text-slate-700">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        value={patientData.personalInfo.phone}
                        onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                        placeholder="+212 6XX XX XX XX"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-slate-700">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={patientData.personalInfo.email}
                        onChange={(e) => updatePersonalInfo("email", e.target.value)}
                        placeholder="patient@example.com"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Address Information */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800 flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-blue-600" />
                    Address Information
                  </h4>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address" className="text-sm font-medium text-slate-700">
                        Street Address
                      </Label>
                      <Input
                        id="address"
                        value={patientData.personalInfo.address}
                        onChange={(e) => updatePersonalInfo("address", e.target.value)}
                        placeholder="123 Rue Mohammed V"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city" className="text-sm font-medium text-slate-700">
                          City
                        </Label>
                        <Input
                          id="city"
                          value={patientData.personalInfo.city}
                          onChange={(e) => updatePersonalInfo("city", e.target.value)}
                          placeholder="Casablanca"
                          className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zipCode" className="text-sm font-medium text-slate-700">
                          ZIP Code
                        </Label>
                        <Input
                          id="zipCode"
                          value={patientData.personalInfo.zipCode}
                          onChange={(e) => updatePersonalInfo("zipCode", e.target.value)}
                          placeholder="20000"
                          className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Emergency Contact */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2 text-red-600" />
                    Emergency Contact
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactName" className="text-sm font-medium text-slate-700">
                        Contact Name
                      </Label>
                      <Input
                        id="emergencyContactName"
                        value={patientData.personalInfo.emergencyContactName}
                        onChange={(e) => updatePersonalInfo("emergencyContactName", e.target.value)}
                        placeholder="Full name"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactPhone" className="text-sm font-medium text-slate-700">
                        Contact Phone
                      </Label>
                      <Input
                        id="emergencyContactPhone"
                        value={patientData.personalInfo.emergencyContactPhone}
                        onChange={(e) => updatePersonalInfo("emergencyContactPhone", e.target.value)}
                        placeholder="+212 6XX XX XX XX"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="emergencyContactRelation" className="text-sm font-medium text-slate-700">
                        Relationship
                      </Label>
                      <Select
                        value={patientData.personalInfo.emergencyContactRelation}
                        onValueChange={(value) => updatePersonalInfo("emergencyContactRelation", value)}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                          <SelectValue placeholder="Select relationship" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="spouse">Spouse</SelectItem>
                          <SelectItem value="parent">Parent</SelectItem>
                          <SelectItem value="child">Child</SelectItem>
                          <SelectItem value="sibling">Sibling</SelectItem>
                          <SelectItem value="friend">Friend</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Medical Information */}
          {currentStep === 2 && (
            <Card className="shadow-lg border-0 mt-0 pt-0">
              <CardHeader className="bg-gradient-to-r from-red-50 to-pink-50 rounded-t-lg py-4 my-0">
                <CardTitle className="flex items-center text-slate-800">
                  <Heart className="w-5 h-5 mr-2 text-red-600" />
                  Medical Information
                </CardTitle>
                <CardDescription>Patient's medical history and health information</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Basic Medical Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primaryCareProvider" className="text-sm font-medium text-slate-700">
                      Primary Care Provider
                    </Label>
                    <Input
                      id="primaryCareProvider"
                      value={patientData.medicalInfo.primaryCareProvider}
                      onChange={(e) => updateMedicalInfo("primaryCareProvider", e.target.value)}
                      placeholder="Dr. Ahmed Benali"
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodType" className="text-sm font-medium text-slate-700">
                      Blood Type
                    </Label>
                    <Select
                      value={patientData.medicalInfo.bloodType}
                      onValueChange={(value) => updateMedicalInfo("bloodType", value)}
                    >
                      <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                        <SelectItem value="unknown">Unknown</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Physical Measurements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height" className="text-sm font-medium text-slate-700">
                      Height
                    </Label>
                    <Input
                      id="height"
                      value={patientData.medicalInfo.height}
                      onChange={(e) => updateMedicalInfo("height", e.target.value)}
                      placeholder="175 cm"
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight" className="text-sm font-medium text-slate-700">
                      Weight
                    </Label>
                    <Input
                      id="weight"
                      value={patientData.medicalInfo.weight}
                      onChange={(e) => updateMedicalInfo("weight", e.target.value)}
                      placeholder="70 kg"
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <Separator />

                {/* Lifestyle Information */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800">Lifestyle Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="smokingStatus" className="text-sm font-medium text-slate-700">
                        Smoking Status
                      </Label>
                      <Select
                        value={patientData.medicalInfo.smokingStatus}
                        onValueChange={(value) => updateMedicalInfo("smokingStatus", value)}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                          <SelectValue placeholder="Select smoking status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="never">Never smoked</SelectItem>
                          <SelectItem value="former">Former smoker</SelectItem>
                          <SelectItem value="current">Current smoker</SelectItem>
                          <SelectItem value="unknown">Unknown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="alcoholUse" className="text-sm font-medium text-slate-700">
                        Alcohol Use
                      </Label>
                      <Select
                        value={patientData.medicalInfo.alcoholUse}
                        onValueChange={(value) => updateMedicalInfo("alcoholUse", value)}
                      >
                        <SelectTrigger className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
                          <SelectValue placeholder="Select alcohol use" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">None</SelectItem>
                          <SelectItem value="occasional">Occasional</SelectItem>
                          <SelectItem value="moderate">Moderate</SelectItem>
                          <SelectItem value="heavy">Heavy</SelectItem>
                          <SelectItem value="unknown">Unknown</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Medical History */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="knownAllergies" className="text-sm font-medium text-slate-700">
                      Known Allergies
                    </Label>
                    <Textarea
                      id="knownAllergies"
                      value={patientData.medicalInfo.knownAllergies}
                      onChange={(e) => updateMedicalInfo("knownAllergies", e.target.value)}
                      placeholder="List any known allergies (medications, foods, environmental, etc.)"
                      rows={3}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currentMedications" className="text-sm font-medium text-slate-700">
                      Current Medications
                    </Label>
                    <Textarea
                      id="currentMedications"
                      value={patientData.medicalInfo.currentMedications}
                      onChange={(e) => updateMedicalInfo("currentMedications", e.target.value)}
                      placeholder="List current medications with dosages"
                      rows={3}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="medicalHistory" className="text-sm font-medium text-slate-700">
                      Medical History
                    </Label>
                    <Textarea
                      id="medicalHistory"
                      value={patientData.medicalInfo.medicalHistory}
                      onChange={(e) => updateMedicalInfo("medicalHistory", e.target.value)}
                      placeholder="Previous medical conditions, surgeries, hospitalizations"
                      rows={4}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="familyHistory" className="text-sm font-medium text-slate-700">
                      Family History
                    </Label>
                    <Textarea
                      id="familyHistory"
                      value={patientData.medicalInfo.familyHistory}
                      onChange={(e) => updateMedicalInfo("familyHistory", e.target.value)}
                      placeholder="Relevant family medical history"
                      rows={3}
                      className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Insurance Information */}
          {currentStep === 3 && (
            <Card className="shadow-lg border-0 mt-0 pt-0">
              <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-t-lg py-4 my-0">
                <CardTitle className="flex items-center text-slate-800">
                  <Shield className="w-5 h-5 mr-2 text-green-600" />
                  Insurance Information
                </CardTitle>
                <CardDescription>Patient's insurance coverage and financial information</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Primary Insurance */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800">Primary Insurance</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="primaryInsurance" className="text-sm font-medium text-slate-700">
                        Insurance Provider
                      </Label>
                      <Input
                        id="primaryInsurance"
                        value={patientData.insuranceInfo.primaryInsurance}
                        onChange={(e) => updateInsuranceInfo("primaryInsurance", e.target.value)}
                        placeholder="CNOPS, CNSS, RAMED, etc."
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="policyNumber" className="text-sm font-medium text-slate-700">
                        Policy Number
                      </Label>
                      <Input
                        id="policyNumber"
                        value={patientData.insuranceInfo.policyNumber}
                        onChange={(e) => updateInsuranceInfo("policyNumber", e.target.value)}
                        placeholder="Policy number"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="groupNumber" className="text-sm font-medium text-slate-700">
                        Group Number
                      </Label>
                      <Input
                        id="groupNumber"
                        value={patientData.insuranceInfo.groupNumber}
                        onChange={(e) => updateInsuranceInfo("groupNumber", e.target.value)}
                        placeholder="Group number"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subscriberName" className="text-sm font-medium text-slate-700">
                        Subscriber Name
                      </Label>
                      <Input
                        id="subscriberName"
                        value={patientData.insuranceInfo.subscriberName}
                        onChange={(e) => updateInsuranceInfo("subscriberName", e.target.value)}
                        placeholder="Policy holder name"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="subscriberDOB" className="text-sm font-medium text-slate-700">
                        Subscriber DOB
                      </Label>
                      <Input
                        id="subscriberDOB"
                        type="date"
                        value={patientData.insuranceInfo.subscriberDOB}
                        onChange={(e) => updateInsuranceInfo("subscriberDOB", e.target.value)}
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="copay" className="text-sm font-medium text-slate-700">
                        Copay Amount
                      </Label>
                      <Input
                        id="copay"
                        value={patientData.insuranceInfo.copay}
                        onChange={(e) => updateInsuranceInfo("copay", e.target.value)}
                        placeholder="200 MAD"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="deductible" className="text-sm font-medium text-slate-700">
                        Deductible
                      </Label>
                      <Input
                        id="deductible"
                        value={patientData.insuranceInfo.deductible}
                        onChange={(e) => updateInsuranceInfo("deductible", e.target.value)}
                        placeholder="5000 MAD"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Secondary Insurance */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800">Secondary Insurance (Optional)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="secondaryInsurance" className="text-sm font-medium text-slate-700">
                        Secondary Insurance Provider
                      </Label>
                      <Input
                        id="secondaryInsurance"
                        value={patientData.insuranceInfo.secondaryInsurance}
                        onChange={(e) => updateInsuranceInfo("secondaryInsurance", e.target.value)}
                        placeholder="Secondary insurance provider"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="secondaryPolicyNumber" className="text-sm font-medium text-slate-700">
                        Secondary Policy Number
                      </Label>
                      <Input
                        id="secondaryPolicyNumber"
                        value={patientData.insuranceInfo.secondaryPolicyNumber}
                        onChange={(e) => updateInsuranceInfo("secondaryPolicyNumber", e.target.value)}
                        placeholder="Secondary policy number"
                        className="border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={prevStep} disabled={currentStep === 1} className="px-6 bg-transparent">
              Previous
            </Button>
            <div className="flex space-x-3">
              {currentStep < 3 ? (
                <Button onClick={nextStep} className="px-6 bg-blue-600 hover:bg-blue-700">
                  Next
                </Button>
              ) : (
                <Button onClick={handleSave} className="px-6 bg-green-600 hover:bg-green-700">
                  <Save className="w-4 h-4 mr-2" />
                  Save Patient
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Save Confirmation Dialog */}
      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Confirm Patient Registration</DialogTitle>
            <DialogDescription>
              Are you sure you want to add this patient to the database? Please review all information before
              confirming.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 text-sm">
            <p>
              <strong>Name:</strong> {patientData.personalInfo.firstName} {patientData.personalInfo.lastName}
            </p>
            <p>
              <strong>DOB:</strong> {patientData.personalInfo.dateOfBirth}
            </p>
            <p>
              <strong>Phone:</strong> {patientData.personalInfo.phone}
            </p>
            <p>
              <strong>Insurance:</strong> {patientData.insuranceInfo.primaryInsurance}
            </p>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSaveDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting} className="bg-green-600 hover:bg-green-700">
              {isSubmitting ? "Saving..." : "Confirm & Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

     
    </div>
  )
}
