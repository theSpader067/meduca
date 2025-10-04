'use client'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"
import { useState } from "react"
import { addPatient } from "@/app/actions/patient"
import { toast } from "sonner"
import { redirect } from "next/navigation"
import router from "next/router"



export function NewPatientDialog() {
    const [isAddPatientOpen, setIsAddPatientOpen] = useState(false)
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      sirname: "",
      address: "",
    })

    const handleAddPatient = async (e:any) => {
      e.preventDefault()
      console.log("Adding patient:", formData)
      
      try {
        const res = await addPatient({
          firstName: formData.name.split(" ")[0],
          lastName: formData.name.split(" ").length > 1 ? formData.name.split(" ")[1] : "",
          email: formData.email || "",
          phone: formData.phone || "",
          address: formData.address || "",
          dateOfBirth: new Date(formData.dateOfBirth) || new Date(),
          gender: formData.sirname || "",
        })
        console.log("Response:", res)
        
        if (res.success) {
          toast.success("Patient added successfully!")
          window.location.href = "/patient/list"
        } else {
          toast.error(res.message || "Failed to add patient")
        }
      } catch (error) {
        console.error("Error adding patient:", error)
        toast.error("Failed to add patient")
      }
    }
  return (
    <Dialog open={isAddPatientOpen} onOpenChange={setIsAddPatientOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-slate-800 hover:bg-slate-900">
              <Plus className="w-4 h-4 mr-2" />
              Add New Patient
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Patient</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
                <div className="flex flex-row gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gender">Sirmane</Label>
                  <Select
                    value={formData.sirname}
                    onValueChange={(value) => setFormData({ ...formData, sirname: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Mr.">Mr.</SelectItem>
                      <SelectItem value="Mme.">Mme.</SelectItem>
                      <SelectItem value="Mlle.">Mlle.</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              <div className="space-y-2 w-full">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter patient's full name"
                />
              </div>

                </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="patient@example.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+212 6 12 34 56 78"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>
                
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Patient's address"
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddPatientOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddPatient} className="bg-slate-800 hover:bg-slate-900">
                  Add Patient
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
  )
}

