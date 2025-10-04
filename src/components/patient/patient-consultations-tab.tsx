'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card" 
import { Calendar, FileText } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { Consultation } from "@/app/patient/[[...patient_id]]/page"

function EmptyConsultations() {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mb-6">
          <Calendar className="w-10 h-10 text-purple-400" />
        </div>
        <h3 className="text-xl font-semibold text-slate-900 mb-3">No Consultations</h3>
        <p className="text-slate-600 mb-6 max-w-md">
          No consultation history available. Past appointments and consultations will appear here once recorded.
        </p>
      </div>
    )
  }


export function PatientConsultationsTab( {consultations}: {consultations: Consultation[]} ) {
    const [consultationsPage, setConsultationsPage] = useState(1)
    const consultationsPerPage = 10

    const totalConsultationsPages = Math.ceil(consultations.length / consultationsPerPage)
    const startConsultationsIndex = (consultationsPage - 1) * consultationsPerPage
    const endConsultationsIndex = startConsultationsIndex + consultationsPerPage
    const currentConsultations = consultations.slice(startConsultationsIndex, endConsultationsIndex)


  const handleViewConsultationNotes = (consultationId: string) => {
    console.log("Viewing consultation notes for:", consultationId)
    alert(`Navigating to consultation notes for consultation ${consultationId}`)
  }

    
  return (
    <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-teal-600" />
                    Past Consultations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {consultations.length === 0 ? (
                    <EmptyConsultations />
                  ) : (
                    <>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Motif</TableHead>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Actions Taken</TableHead>
                            <TableHead>Notes</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {currentConsultations.map((consultation) => (
                            <TableRow key={consultation.id}>
                              <TableCell className="font-medium">{consultation.motif}</TableCell>
                              <TableCell>
                                <div className="text-sm">
                                  <div>{consultation.date}</div>
                                  <div className="text-gray-500">{consultation.time}</div>
                                </div>
                              </TableCell>
                              <TableCell className="text-sm max-w-xs truncate">{consultation.actionsTaken}</TableCell>
                              <TableCell>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleViewConsultationNotes(consultation.id)}
                                >
                                  <FileText className="w-4 h-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>

                      {/* Pagination */}
                      {totalConsultationsPages > 1 && (
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4 mt-4">
                          <div className="text-sm text-slate-600">
                            Showing {startConsultationsIndex + 1} to{" "}
                            {Math.min(endConsultationsIndex, consultations.length)} of {consultations.length}{" "}
                            consultations
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setConsultationsPage((prev) => Math.max(prev - 1, 1))}
                              disabled={consultationsPage === 1}
                              className="flex items-center"
                            >
                              <ChevronLeft className="w-4 h-4 mr-1" />
                              Previous
                            </Button>
                            <div className="flex items-center space-x-1">
                              {Array.from({ length: totalConsultationsPages }, (_, i) => i + 1).map((page) => (
                                <Button
                                  key={page}
                                  variant={consultationsPage === page ? "default" : "outline"}
                                  size="sm"
                                  onClick={() => setConsultationsPage(page)}
                                  className={`w-8 h-8 p-0 ${
                                    consultationsPage === page ? "bg-slate-600 hover:bg-slate-700" : ""
                                  }`}
                                >
                                  {page}
                                </Button>
                              ))}
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                setConsultationsPage((prev) => Math.min(prev + 1, totalConsultationsPages))
                              }
                              disabled={consultationsPage === totalConsultationsPages}
                              className="flex items-center"
                            >
                              Next
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </Button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
  )
}