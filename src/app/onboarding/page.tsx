"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Rocket, Loader2 } from "lucide-react"
import { useUser } from '@clerk/nextjs'
import { redirect, useRouter } from 'next/navigation'
import { completeOnboarding } from '@/app/actions/completeOnboarding'

interface OnboardingData{
  firstName: string
  lastName: string
  practiceName: string
  phone: string
  specialty: string
}

const SPECIALTIES = [
  "Family Medicine",
  "Internal Medicine",
  "Pediatrics",
  "Cardiology",
  "Dermatology",
  "Orthopedics",
  "Psychiatry",
  "Radiology",
  "Emergency Medicine",
  "Anesthesiology",
  "Neurology",
  "Oncology",
  "Gastroenterology",
  "Pulmonology",
  "Endocrinology",
  "Rheumatology",
  "Urology",
  "Ophthalmology",
  "ENT",
  "Other",
]

export default function OnboardingPage() {
  const [error, setError] = useState('')
  const { user } = useUser()
  const router = useRouter()
  const [data, setData] = useState<OnboardingData>({
    firstName: "",
    lastName: "",
    practiceName: "",
    phone: "",
    specialty: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log('form submitted')
    setIsSubmitting(true)
    const formData = new FormData()
    formData.append('fname', data.firstName)
    formData.append('lname', data.lastName)
    formData.append('practiceName', data.practiceName)
    formData.append('phone', data.phone)
    formData.append('specialty', data.specialty)
    const res = await completeOnboarding(formData)
    if (res?.message) {
      // Reloads the user's data from the Clerk API
      await user?.reload()
      router.push('/dashboard')
    }
    if (res?.error) {
      console.log('error')
      console.log(res?.error)
      setError(res?.error)
    }
    setIsSubmitting(false)
  }


  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateData = (field: keyof OnboardingData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  
  const isFormValid = data.firstName && data.lastName && data.practiceName && data.specialty

  return (
    <div className="min-h-screen bg-white py-8 px-4 relative overflow-hidden mt-20">
      <div className="max-w-lg mx-auto my-auto h-full relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-primary rounded-full p-3 shadow-lg">
              <Rocket className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome to Meduca</h1>
          <p className="text-slate-600">Let's get your practice set up</p>
        </div>

        {/* Magic Card Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-slate-900">Practice Information</CardTitle>
            <CardDescription>Please provide your basic information to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    placeholder="First name"
                    name="fname"
                    value={data.firstName}
                    onChange={(e) => updateData("firstName", e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    placeholder="Last name"
                    name="lname"
                    value={data.lastName}
                    onChange={(e) => updateData("lastName", e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="practiceName">Practice Name *</Label>
                <Input
                  id="practiceName"
                  placeholder="Ex: Cabinet Dr ..."
                  name="practiceName"
                  value={data.practiceName}
                  onChange={(e) => updateData("practiceName", e.target.value)}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="(212) 123-4567"
                  name="phone"
                  value={data.phone}
                  onChange={(e) => updateData("phone", e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="specialty">Primary Specialty *</Label>
                <Select value={data.specialty} onValueChange={(value) => updateData("specialty", value)} required>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    {SPECIALTIES.map((specialty) => (
                      <SelectItem key={specialty} value={specialty}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 mt-6"
                disabled={!isFormValid || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Setting up your account...
                  </>
                ) : (
                  "Get Started"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-slate-500">
          Need help? Contact our support team at{" "}
          <a href="mailto:support@meduca.com" className="text-slate-700 hover:text-slate-900 transition-colors">
            support@meduca.com
          </a>
        </div>
      </div>
    </div>
  )
}
