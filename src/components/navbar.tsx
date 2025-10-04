"use client"

import { Grid3X3, Plus, DollarSign, MapPin, BarChart3, Search, Clock, Mail, HelpCircle, User } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function MedicalNavbar() {
  return (
    <nav className="bg-teal-700 text-white px-4 py-2 flex items-center justify-between">
      {/* Left Section - Logo and Navigation */}
      <div className="flex items-center space-x-4">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
            <Plus className="w-4 h-4 text-teal-700" />
          </div>
          <span className="text-lg font-semibold">tebra</span>
        </div>

        {/* Navigation Icons */}
        <div className="flex items-center space-x-3 ml-6">
          <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
            <Grid3X3 className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
            <Plus className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
            <DollarSign className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
            <MapPin className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
            <BarChart3 className="w-5 h-5" />
          </Button>
        </div>

        {/* Medical Center Name */}
        <div className="ml-6">
          <span className="text-sm font-medium">Frozen Lava Medical Center</span>
        </div>
      </div>

      {/* Right Section - Search and Actions */}
      <div className="flex items-center space-x-3">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Start typing a patient name or DOB"
            className="pl-10 pr-4 py-2 w-80 bg-white text-gray-900 placeholder-gray-500 border-0 focus:ring-2 focus:ring-teal-300"
          />
        </div>

        {/* Action Icons */}
        <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
          <Clock className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
          <Mail className="w-5 h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="text-white hover:bg-teal-600 p-2">
          <HelpCircle className="w-5 h-5" />
        </Button>

        {/* User Avatar */}
        <Avatar className="w-8 h-8">
          <AvatarImage src="/placeholder.svg?height=32&width=32" alt="User" />
          <AvatarFallback className="bg-teal-600 text-white">
            <User className="w-4 h-4" />
          </AvatarFallback>
        </Avatar>
      </div>
    </nav>
  )
}
