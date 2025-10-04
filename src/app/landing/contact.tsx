"use client";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Building2, Mail, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function Contact01() {
  return (
    <section className="pb-20 pt-20 md:pb-32 md:pt-32 container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 container mx-auto px-20">
        {/* Left Column */}
        <div>
          <div className="text-start space-y-4 pb-8 mx-auto">
            <Badge>CONTACT</Badge>
            <h2 className="mx-auto mt-4 text-3xl font-bold sm:text-5xl tracking-tight">
              Contact Us
            </h2>
            <p className="text-xl text-muted-foreground pt-1">
              Managing a small business today is already tough. Avoid further
              complications by ditching outdated, tedious trade methods.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <div className="flex gap-2 mb-1">
                <Building2 />
                <div className="font-bold">Find us</div>
              </div>
              <div>742 Evergreen Terrace, Springfield, IL 62704</div>
            </div>

            <div>
              <div className="flex gap-2 mb-1">
                <Phone />
                <div className="font-bold">Call us</div>
              </div>
              <div>+1 (619) 123-4567</div>
            </div>

            <div>
              <div className="flex gap-2 mb-1">
                <Mail />
                <div className="font-bold">Mail Us</div>
              </div>
              <div>support@example.com</div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <Card className="border-none shadow-none">
          <CardHeader className="text-primary text-2xl"> </CardHeader>
          <CardContent>
            <form className="grid w-full gap-4">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full">
                  <label className="block mb-1 font-medium">First Name</label>
                  <Input placeholder="Leopoldo" />
                </div>
                <div className="w-full">
                  <label className="block mb-1 font-medium">Last Name</label>
                  <Input placeholder="Miranda" />
                </div>
              </div>

              <div>
                <label className="block mb-1 font-medium">Email</label>
                <Input type="email" placeholder="leomirandadev@gmail.com" />
              </div>

              <div className="w-full">
                <label className="block mb-1 font-medium">Subject</label>
                <Input type="email" placeholder="ex: Follow up .." />
              </div>

              <div>
                <label className="block mb-1 font-medium">Message</label>
                <Textarea rows={5} placeholder="Your message..." className="resize-none" />
              </div>

              <Button className="mt-4">Send message</Button>
            </form>
          </CardContent>
          <CardFooter></CardFooter>
        </Card>
      </div>
    </section>
  );
}
