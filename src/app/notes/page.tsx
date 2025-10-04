"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Search,
  Plus,
  Edit,
  Trash2,
  FileText,
  Calendar,
  Clock,
  User,
  Filter,
  ChevronLeft,
  ChevronRight,
  Eye,
  Download,
  Star,
  StarOff,
  Stethoscope,
  Heart,
  Brain,
  AlertTriangle,
} from "lucide-react"
import { MedicalNavbar } from "@/components/medical-navbar"
import Link from "next/link"

interface Note {
  id: string
  patientId: string
  patientName: string
  patientInitials: string
  title: string
  type: "routine" | "followup" | "specialist" | "urgent" | "emergency"
  date: Date
  lastModified: Date
  status: "draft" | "completed" | "reviewed" | "archived"
  summary: string
  provider: string
  tags: string[]
  isFavorite: boolean
  wordCount: number
}

interface Patient {
  id: string
  name: string
  dateOfBirth: string
  mrn: string
  phone?: string
  lastVisit?: Date
}

// Mock data
const mockPatients: Patient[] = [
  {
    id: "1",
    name: "Don Falkner",
    dateOfBirth: "24 Aug 1981",
    mrn: "9001423",
    phone: "(850) 747-1312",
    lastVisit: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Sarah Johnson",
    dateOfBirth: "15 Mar 1985",
    mrn: "9001424",
    phone: "(555) 123-4567",
    lastVisit: new Date("2024-01-10"),
  },
  {
    id: "3",
    name: "Michael Brown",
    dateOfBirth: "22 Nov 1978",
    mrn: "9001425",
    phone: "(555) 987-6543",
    lastVisit: new Date("2024-01-08"),
  },
]

const generateMockNotes = (): Note[] => {
  const notes: Note[] = []
  const types: Note["type"][] = ["routine", "followup", "specialist", "urgent", "emergency"]
  const statuses: Note["status"][] = ["draft", "completed", "reviewed", "archived"]
  const providers = ["Dr. Sarah Wilson", "Dr. Michael Chen", "Dr. Emily Rodriguez", "Dr. James Thompson"]
  const tagOptions = ["Hypertension", "Diabetes", "Follow-up", "Lab Review", "Medication", "Consultation"]

  // Generate 0 notes initially for empty state
  for (let i = 0; i < 0; i++) {
    const patient = mockPatients[i % mockPatients.length]
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 90))

    const lastModified = new Date(randomDate)
    lastModified.setHours(lastModified.getHours() + Math.floor(Math.random() * 24))

    const randomTags = tagOptions.sort(() => 0.5 - Math.random()).slice(0, Math.floor(Math.random() * 3) + 1)

    notes.push({
      id: `note-${(i + 1).toString().padStart(3, "0")}`,
      patientId: patient.id,
      patientName: patient.name,
      patientInitials: patient.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
      title: `${types[Math.floor(Math.random() * types.length)]} consultation`,
      type: types[Math.floor(Math.random() * types.length)],
      date: randomDate,
      lastModified: lastModified,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      summary: `Medical consultation for ${patient.name}. Discussed symptoms and treatment plan.`,
      provider: providers[Math.floor(Math.random() * providers.length)],
      tags: randomTags,
      isFavorite: Math.random() < 0.2,
      wordCount: Math.floor(Math.random() * 800) + 200,
    })
  }

  return notes.sort((a, b) => b.date.getTime() - a.date.getTime())
}

export default function NotesListPage() {
  const [notes, setNotes] = useState<Note[]>(generateMockNotes())
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [providerFilter, setProviderFilter] = useState<string>("all")
  const [dateRange, setDateRange] = useState<string>("all")
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)

  // Pagination
  const [currentPage, setCurrentPage] = useState(1)
  const notesPerPage = 10

  // Dialog states
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  // Filter notes
  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesType = typeFilter === "all" || note.type === typeFilter
    const matchesStatus = statusFilter === "all" || note.status === statusFilter
    const matchesProvider = providerFilter === "all" || note.provider === providerFilter
    const matchesFavorites = !showFavoritesOnly || note.isFavorite

    let matchesDate = true
    if (dateRange !== "all") {
      const now = new Date()
      const noteDate = note.date
      switch (dateRange) {
        case "today":
          matchesDate = noteDate.toDateString() === now.toDateString()
          break
        case "week":
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          matchesDate = noteDate >= weekAgo
          break
        case "month":
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          matchesDate = noteDate >= monthAgo
          break
      }
    }

    return matchesSearch && matchesType && matchesStatus && matchesProvider && matchesDate && matchesFavorites
  })

  // Pagination calculations
  const totalPages = Math.ceil(filteredNotes.length / notesPerPage)
  const startIndex = (currentPage - 1) * notesPerPage
  const currentNotes = filteredNotes.slice(startIndex, startIndex + notesPerPage)

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, typeFilter, statusFilter, providerFilter, dateRange, showFavoritesOnly])

  const toggleFavorite = (noteId: string) => {
    setNotes(notes.map((note) => (note.id === noteId ? { ...note, isFavorite: !note.isFavorite } : note)))
  }

  const handleDeleteNote = () => {
    if (!selectedNote) return
    setNotes(notes.filter((note) => note.id !== selectedNote.id))
    setDeleteDialogOpen(false)
    setSelectedNote(null)
  }

  const getStatusColor = (status: Note["status"]) => {
    switch (status) {
      case "draft":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "reviewed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "archived":
        return "bg-gray-100 text-gray-800 border-gray-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getTypeColor = (type: Note["type"]) => {
    switch (type) {
      case "routine":
        return "bg-blue-50 text-blue-700 border-blue-200"
      case "followup":
        return "bg-green-50 text-green-700 border-green-200"
      case "specialist":
        return "bg-purple-50 text-purple-700 border-purple-200"
      case "urgent":
        return "bg-orange-50 text-orange-700 border-orange-200"
      case "emergency":
        return "bg-red-50 text-red-700 border-red-200"
      default:
        return "bg-gray-50 text-gray-700 border-gray-200"
    }
  }

  const recentPatients = mockPatients.slice(0, 5)
  const noteTypes = [
    { key: "routine", label: "Routine", icon: Stethoscope, count: notes.filter((n) => n.type === "routine").length },
    { key: "followup", label: "Follow-up", icon: Calendar, count: notes.filter((n) => n.type === "followup").length },
    { key: "specialist", label: "Specialist", icon: Heart, count: notes.filter((n) => n.type === "specialist").length },
    { key: "urgent", label: "Urgent", icon: AlertTriangle, count: notes.filter((n) => n.type === "urgent").length },
    { key: "emergency", label: "Emergency", icon: Brain, count: notes.filter((n) => n.type === "emergency").length },
  ]

  const providers = ["Dr. Sarah Wilson", "Dr. Michael Chen", "Dr. Emily Rodriguez", "Dr. James Thompson"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <MedicalNavbar />

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-80 bg-slate-50/90 backdrop-blur-sm border-r border-gray-200 min-h-screen shadow-sm">
          {/* Note Types */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center">
              <Filter className="w-4 h-4 mr-2 text-slate-500" />
              Note Types
            </h3>
            <div className="space-y-2">
              {noteTypes.map((type) => {
                const Icon = type.icon
                return (
                  <div
                    key={type.key}
                    className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                      typeFilter === type.key ? "bg-slate-200 text-slate-800" : "hover:bg-slate-100 text-slate-600"
                    }`}
                    onClick={() => setTypeFilter(typeFilter === type.key ? "all" : type.key)}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{type.label}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {type.count}
                    </Badge>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Recent Patients */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center">
              <User className="w-4 h-4 mr-2 text-slate-500" />
              Recent Patients
            </h3>
            <div className="space-y-2">
              {recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-100 cursor-pointer transition-colors"
                >
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-slate-100 text-slate-700 text-xs">
                      {patient.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-slate-800 truncate">{patient.name}</div>
                    <div className="text-xs text-slate-600">MRN: {patient.mrn}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Filters */}
          <div className="p-4">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-slate-500" />
              Quick Filters
            </h3>
            <div className="space-y-2">
              <Button
                variant={showFavoritesOnly ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              >
                <Star className="w-4 h-4 mr-2" />
                Favorites Only
              </Button>
              <Button
                variant={statusFilter === "draft" ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setStatusFilter(statusFilter === "draft" ? "all" : "draft")}
              >
                <Edit className="w-4 h-4 mr-2" />
                Draft Notes
              </Button>
              <Button
                variant={dateRange === "today" ? "default" : "ghost"}
                size="sm"
                className="w-full justify-start"
                onClick={() => setDateRange(dateRange === "today" ? "all" : "today")}
              >
                <Calendar className="w-4 h-4 mr-2" />
                Today's Notes
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          {/* Search and Filters */}
          <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search notes by patient, title, content, or tags..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={providerFilter} onValueChange={setProviderFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="All Providers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Providers</SelectItem>
                    {providers.map((provider) => (
                      <SelectItem key={provider} value={provider}>
                        {provider}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Dates" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Dates</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">This Week</SelectItem>
                    <SelectItem value="month">This Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {startIndex + 1} to {Math.min(startIndex + notesPerPage, filteredNotes.length)} of{" "}
              {filteredNotes.length} notes
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">
                Page {currentPage} of {totalPages || 1}
              </span>
            </div>
          </div>

          {/* Notes Table */}
          <Card className="shadow-sm p-0 m-0">
            <CardContent className="p-0">
              <Table className="p-4">
                <TableHeader className="bg-slate-50 p-4 m-0">
                  <TableRow className="p-10">
                    <TableHead className="w-12"></TableHead>
                    <TableHead>Patient & Title</TableHead>
                    <TableHead>Type & Status</TableHead>
                    <TableHead>Provider</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Tags</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentNotes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-12">
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                            <FileText className="w-8 h-8 text-gray-400" />
                          </div>
                          <div className="text-center">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">No notes found</h3>
                            <p className="text-gray-500 mb-4">
                              {searchTerm ||
                              typeFilter !== "all" ||
                              statusFilter !== "all" ||
                              providerFilter !== "all" ||
                              dateRange !== "all" ||
                              showFavoritesOnly
                                ? "No notes match your current filters. Try adjusting your search criteria."
                                : "Get started by creating your first clinical note."}
                            </p>
                            <Link href="/notes/create" className="bg-slate-800 hover:bg-slate-900 flex items-center justify-center py-3 px-0 rounded-sm text-white">
                              <Plus className="w-4 h-4 mr-2" />
                              Create First Note
                            </Link>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    currentNotes.map((note) => (
                      <TableRow key={note.id} className="hover:bg-gray-50">
                        <TableCell>
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-slate-100 text-slate-700 text-xs">
                              {note.patientInitials}
                            </AvatarFallback>
                          </Avatar>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="font-medium text-gray-900">{note.patientName}</div>
                            <div className="text-sm text-gray-600">{note.title}</div>
                            <div className="text-xs text-gray-500 line-clamp-2">{note.summary}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-2">
                            <Badge variant="outline" className={`text-xs ${getTypeColor(note.type)}`}>
                              {note.type}
                            </Badge>
                            <Badge variant="outline" className={`text-xs ${getStatusColor(note.status)}`}>
                              {note.status}
                            </Badge>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm text-gray-900">{note.provider}</div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-sm text-gray-900">{note.date.toLocaleDateString()}</div>
                            <div className="text-xs text-gray-500">
                              Modified: {note.lastModified.toLocaleDateString()}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {note.tags.slice(0, 2).map((tag) => (
                              <Badge key={tag} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {note.tags.length > 2 && (
                              <Badge variant="secondary" className="text-xs">
                                +{note.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end space-x-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleFavorite(note.id)}
                              className="h-8 w-8 p-0"
                            >
                              {note.isFavorite ? (
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              ) : (
                                <StarOff className="w-4 h-4 text-gray-400" />
                              )}
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <Download className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                              onClick={() => {
                                setSelectedNote(note)
                                setDeleteDialogOpen(true)
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-6">
              <div className="text-sm text-gray-600">
                Showing {startIndex + 1} to {Math.min(startIndex + notesPerPage, filteredNotes.length)} of{" "}
                {filteredNotes.length} notes
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </Button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
                  if (pageNum > totalPages) return null

                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className={currentPage === pageNum ? "bg-slate-800 hover:bg-slate-900" : ""}
                    >
                      {pageNum}
                    </Button>
                  )
                })}

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Note</DialogTitle>
          </DialogHeader>
          <p className="text-gray-600">
            Are you sure you want to delete the note for {selectedNote?.patientName}? This action cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteNote}>
              Delete Note
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
