
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  Stethoscope,
  Calendar,
  Users,
  FileText,
  Shield,
  Clock,
  Star,
  Check,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import Hero02 from "./hero"
import GridList02 from "./bentoGrid"
import WallOfLove02 from "./testimonials"
import Pricing06 from "./pricing"
import FAQ01 from "./faq"
import Contact01 from "./contact"
import Footer02 from "./footer"
import Header03 from "./header"

export default function MedicalSaaSLanding() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header 01 Block */}
      <Header03 />

      <main className="flex-1">
        {/* Hero 02 Block */}
          <Hero02 />

        {/* Features Section */}
        <GridList02 />

        {/* Benefits Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_550px]">
              <Image
                src="/placeholder.svg?height=400&width=600"
                width="600"
                height="400"
                alt="Healthcare Analytics Dashboard"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover"
              />
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <Badge variant="secondary">Why Choose Meduca</Badge>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                    Reduce Administrative Burden by 60%
                  </h2>
                  <p className="max-w-[600px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Our platform automates routine tasks, allowing healthcare providers to spend more time with patients
                    and less time on paperwork.
                  </p>
                </div>
                <div className="grid gap-4">
                  <div className="flex items-start gap-3">
                    <Clock className="h-6 w-6 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold">Save 15+ Hours Weekly</h3>
                      <p className="text-sm text-gray-500">Automated scheduling and billing processes</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold">HIPAA Compliant</h3>
                      <p className="text-sm text-gray-500">Bank-level security for patient data</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="h-6 w-6 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold">Improve Patient Satisfaction</h3>
                      <p className="text-sm text-gray-500">Faster check-ins and reduced wait times</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Wall of Love 02 - Testimonials */}
        <WallOfLove02 />

        {/* Pricing Block 06 - Main Pricing */}
        <Pricing06 />

        {/* FAQ 01 Block */}
        <FAQ01 />

        {/* Contact Block */}
        <Contact01 />
      </main>

      {/* Footer 01 Block */}
      <Footer02 />
    </div>
  )
}
