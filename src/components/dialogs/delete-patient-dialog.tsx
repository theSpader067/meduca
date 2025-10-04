import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogHeader } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AlertTriangle } from "lucide-react"

// Delete Confirmation Dialog Component
export function DeletePatientDialog({
  open,
  onOpenChange,
  patient,
  onConfirm,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  patient: any
  onConfirm: () => void
}) {
  const handleConfirm = () => {
    onConfirm()
    onOpenChange(false)
  }

  // Calculate age from date of birth
  const patientAge = patient?.dateOfBirth ? calculateAge(patient.dateOfBirth) : null

  function calculateAge(dateOfBirth: string) {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  } 

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center text-red-600">
            <AlertTriangle className="w-5 h-5 mr-2" />
            Delete Patient
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {patient && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={patient.avatar || "/placeholder.svg"} />
                  <AvatarFallback>
                    {patient.firstName[0] + "" + patient.lastName[0]||'-'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-slate-900">{patient.firstName + " " + patient.lastName}</div>
                  <div className="text-sm text-slate-500">
                  {patientAge !== null ? `${patientAge} years` : 'Age unavailable'} • {patient.gender}                  
                  </div>
                  <div className="text-sm text-slate-500">{patient.phone}</div>
                </div>
              </div>
            </div>
          )}

          <p className="text-sm text-gray-600">
            Are you sure you want to delete <strong>{patient?.firstName + " " + patient?.lastName}</strong>? This will remove:
          </p>

          <ul className="text-sm text-gray-600 list-disc list-inside space-y-1 ml-4">
            <li>Patient profile and contact information</li>
            <li>Medical history and records</li>
            <li>Appointment history</li>
            <li>All associated files and documents</li>
          </ul>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirm}>
              Delete Patient
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
