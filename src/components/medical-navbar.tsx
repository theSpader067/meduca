"use client"

import { useState } from "react"
import { Grid3X3, Plus, BarChart3, Search, Mail, User, Check, UserIcon, Settings, LogOut, Users, Rocket, ClipboardPen } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Calendar, House, CheckSquare, Files } from "lucide-react"
import { MessageComposeDialog } from "./dialogs/message-compose-dialog"

import { ClerkProvider, SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Link from "next/link"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
export function MedicalNavbar() {
  const [messagesOpen, setMessagesOpen] = useState(false)
  const [composeMessageOpen, setComposeMessageOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const mockUsers = [
    { id: 1, name: "Sarah Johnson", dob: "1985-03-15", avatar: "/placeholder.svg" },
    { id: 2, name: "Michael Chen", dob: "1992-07-22", avatar: "/placeholder.svg" },
    { id: 3, name: "Emily Rodriguez", dob: "1978-11-08", avatar: "/placeholder.svg" },
    { id: 4, name: "David Thompson", dob: "1990-05-12", avatar: "/placeholder.svg" },
    { id: 5, name: "Lisa Anderson", dob: "1987-09-30", avatar: "/placeholder.svg" },
  ]

  const handleSearchChange = (e: any) => {
    const query = e.target.value
    setSearchQuery(query)

    if (query.length === 0) {
      setShowSearchResults(false)
      setSearchResults([])
      setIsSearching(false)
      return
    }

    if (query.length < 3) {
      setIsSearching(true)
      setShowSearchResults(true)
      setSearchResults([])
      return
    }

    setIsSearching(false)
    const filtered: any[] = mockUsers.filter(
      (user: any) => user.name.toLowerCase().includes(query.toLowerCase()) || user.dob.includes(query),
    )
    setSearchResults(filtered)
    setShowSearchResults(true)
  }

  const messages: any[] = [
   /*  {
      id: 1,
      sender: "TEBRA TEST",
      preview: "Thanks, I'll keep that in mind",
      timestamp: "Tuesday at 11:56am",
      isRead: false,
    },
    {
      id: 2,
      sender: "TEST TESTINGS",
      preview: "A new message from a potential patient",
      content: "Hi Paul DeLeon, A patient has sent you a message through your T...",
      timestamp: "March 18, 2024 at 4:23pm",
      isRead: false,
    },
    {
      id: 3,
      sender: "JOHN WICK",
      preview: "A new message from a potential patient",
      content: "Hi Paul DeLeon, A patient has sent you a message through your T...",
      timestamp: "November 1, 2023 at 3:16pm",
      isRead: false,
    }, */
  ]
  return (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800/50 text-white px-6 py-3 flex items-center justify-between">
      {/* Left Section - Logo and Navigation */}
      <div className="flex items-center space-x-6">
        {/* Logo */}
        <Link href="/dashboard" className="cursor-pointer">
        <div className="flex items-center space-x-3">
          <div className="w-7 h-7 bg-white/90 rounded-lg flex items-center justify-center shadow-sm">
            <Rocket className="w-4 h-4 text-slate-900" />
          </div>
          <span className="text-xl font-semibold tracking-tight">Meduca</span>
        </div>
        </Link>

        {/* Navigation Icons */}
        <div className="flex items-center space-x-1">
          <Link href="/dashboard" className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9 p-2">
            <Tooltip>
              <TooltipTrigger>
                <House className="w-5 h-5" />
              </TooltipTrigger>
              <TooltipContent>Dashboard</TooltipContent>
            </Tooltip>
          </Link>
          <Link href="/notes" className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9 p-2">
            <Tooltip>
              <TooltipTrigger>
                <ClipboardPen className="w-5 h-5" />
              </TooltipTrigger>
              <TooltipContent>Notes</TooltipContent>
            </Tooltip>
          </Link>
          <Link href="/patient/list" className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9 p-2">
            <Tooltip>
              <TooltipTrigger>
                <Users className="w-5 h-5" />
              </TooltipTrigger>
              <TooltipContent>Patients</TooltipContent>
            </Tooltip>
          </Link>
          <Link href="/appointment" className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9 p-2">
            <Tooltip>
              <TooltipTrigger>
                <Calendar className="w-5 h-5" />
              </TooltipTrigger>
              <TooltipContent>Appointments</TooltipContent>
            </Tooltip>
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9 p-0">
                <Plus className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-50">
              <DropdownMenuItem>
                <Link href="/patient/create" className="text-slate-800 hover:bg-white/10 p-0 flex gap-1 items-center text-sm w-full">
                  <User className="w-4 h-4 mr-2" />
                  <p className="text-sm">Add Patient</p>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href="/appointments" className="text-slate-800 hover:bg-white/10 w-full p-0 flex gap-1 items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  <p className="text-sm inline-block">Add Appointment</p>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="w-full h-9">
                <CheckSquare className="w-4 h-4 mr-2 text-sm text-slate-800" />
                <p className="text-sm inline-block">Add Task</p>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
        </div>

        {/* Medical Center Name */}
        <div className="ml-4">
          <span className="text-sm font-medium text-white/90">Frozen Lava Medical Center</span>
        </div>
      </div>

      {/* Right Section - Search and Actions */}
      <div className="flex items-center space-x-4">
        {/* Search Bar */}
        <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Start typing a patient name or DOB"
              className="pl-10 pr-4 py-2 w-80 bg-white/95 text-slate-900 placeholder-slate-500 border border-gray-300 focus:ring-2 focus:ring-blue-500/50 shadow-sm"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery.length > 0 && setShowSearchResults(true)}
              onBlur={() => setTimeout(() => setShowSearchResults(false), 200)}
            />
             {/* Search Results Dropdown */}
             {showSearchResults && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-80 overflow-y-auto">
                {isSearching ? (
                  <div className="p-4 text-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-slate-500 mx-auto"></div>
                    <p className="text-sm text-gray-500 mt-2">Searching...</p>
                  </div>
                ) : searchResults.length > 0 ? (
                  <div className="py-2">
                    {searchResults.map((user: any) => (
                      <div
                        key={user.id}
                        className="px-4 py-2 hover:bg-slate-100 cursor-pointer flex items-center space-x-3"
                      >
                        <Avatar className="h-8 w-8 bg-slate-800">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback className=" text-slate-800">
                            {user.name
                              .split(" ")
                              .map((n: string) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-gray-900 ">{user.name}</p>
                          <p className="text-xs text-gray-500">DOB: {user.dob}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center">
                    <p className="text-sm text-gray-500">No patients found</p>
                  </div>
                )}
              </div>
            )}
        </div>

        {/* Action Icons */}
        <div className="flex items-center space-x-1">
          <DropdownMenu open={messagesOpen} onOpenChange={setMessagesOpen}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="text-white/80 hover:text-white hover:bg-white/10 h-9 w-9 p-0 relative"
              >
                <Mail className="w-5 h-5" />
                {messages.filter((m) => !m.isRead).length > 0 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{messages.filter((m) => !m.isRead).length}</span>
                  </div>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 p-0">
              <div className="bg-white rounded-lg shadow-lg border border-gray-200">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                  <div className="flex items-center space-x-4">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">See all messages</button>
                    
                  </div>
                  <Button
                    size="sm"
                    className="bg-slate-600 hover:bg-slate-700 text-white"
                    onClick={() => {
                      setMessagesOpen(false)
                      setComposeMessageOpen(true)
                    }}
                  >
                    New Message
                  </Button>
                </div>

                {/* Messages List */}
                <div className="max-h-96 overflow-y-auto">
                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                        <Mail className="w-8 h-8 text-slate-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2">No Messages</h3>
                      <p className="text-slate-600 mb-4 max-w-sm text-sm">
                        You don't have any messages yet. Start a conversation with your patients or colleagues.
                      </p>
                    </div>
                  ) : (
                    messages.map((message) => (
                      <div key={message.id} className="p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                        <div className="flex items-start space-x-3">
                          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                            <User className="w-4 h-4 text-gray-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="text-sm font-semibold text-gray-900">{message.sender}</h4>
                              {!message.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                            </div>
                            <p className="text-sm text-gray-700 mb-1">{message.preview}</p>
                            {message.content && <p className="text-xs text-gray-500 mb-2">{message.content}</p>}
                            <p className="text-xs text-gray-400">{message.timestamp}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* User Avatar */}
        <SignedIn>
        <UserButton />
      </SignedIn>
      <SignedOut>
        <SignInButton />
      </SignedOut>
      <MessageComposeDialog
        open={composeMessageOpen}
        onOpenChange={setComposeMessageOpen}
        onBack={() => setComposeMessageOpen(false)}
      />
      </div>
    </nav>
  )
}
