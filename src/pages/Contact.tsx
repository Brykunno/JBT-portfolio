"use client"
import React, { useRef } from "react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import emailjs from "@emailjs/browser";
import { toast } from "sonner"
import { Mail, Linkedin, Github, MapPin, Download } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Tilt3D } from "@/components/tilt-3d"


function Contact() {
  // useRef to access form fields directly
 const formRef = useRef<HTMLFormElement>(null);

  const submitEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formRef.current) return

    // Wrap emailjs.sendForm inside a Promise for toast.promise
    const promise = emailjs.sendForm(
      "service_4g9n5sv",        // your Service ID
      "template_e3gu4r7",       // your Template ID
      formRef.current,          // form reference
      "1RZ5AxbODm4NnMxtU"       // your Public Key
    )

    toast.promise(promise, {
      loading: "Sending your email...",
      success: "Email sent successfully!",
      error: "Failed to send email. Please try again.",
      className: "bg-card text-card-foreground border-border",
    })

    // Optional: reset form after submission
    promise.then(() => formRef.current?.reset())
  }

  const details = [
    { icon: Mail, label: "Email", value: "johnbryantisado@gmail.com", href: "mailto:johnbryantisado@gmail.com" },
    { icon: Linkedin, label: "LinkedIn", value: "john-bryan-tisado", href: "https://www.linkedin.com/in/john-bryan-tisado-58450b2a9/" },
    { icon: Github, label: "GitHub", value: "Brykunno", href: "https://github.com/Brykunno" },
    { icon: MapPin, label: "Location", value: "Pangasinan, Philippines" },
  ]

  return (
    <div className="px-3 w-full max-w-5xl">
      <SectionHeading
        index="04"
        label="Contact"
        title="LET'S WORK TOGETHER"
        subtitle="Open to data analyst and junior data engineering roles. Send a message or reach me directly."
      />
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
    <Tilt3D max={6} className="md:col-span-2">
    <Card className="h-full bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-lg">
      <CardContent className="flex flex-1 flex-col justify-center gap-5">
        {details.map((d) => {
          const Icon = d.icon
          const body = (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-card ring-1 ring-chart-3 shadow-[0_0_14px_color-mix(in_oklch,var(--chart-1)_35%,transparent)] flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-chart-1" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{d.label}</p>
                <p className="text-sm md:text-base font-bold break-all">{d.value}</p>
              </div>
            </div>
          )
          return d.href ? (
            <a key={d.label} href={d.href} target="_blank" rel="noopener noreferrer" className="hover:translate-x-1 transition-transform">
              {body}
            </a>
          ) : (
            <div key={d.label}>{body}</div>
          )
        })}
        <a href="/John Bryan Tisado CV.pdf" download="John Bryan Tisado CV.pdf" className="mt-2">
          <Button variant="outline" className="w-full cursor-pointer">Download CV <Download /></Button>
        </a>
      </CardContent>
    </Card>
    </Tilt3D>

    <Card className="md:col-span-3 shadow-lg ring-1 ring-chart-3/40">
      <CardContent>
        <form ref={formRef} onSubmit={submitEmail}>
          <div className="mb-3">
            <h2 className="text-2xl md:text-3xl font-bold">Contact Me</h2>
            <p className="text-sm md:text-base">Please fill in the form below to get in touch.</p>
          </div>

          <div className="mb-3">
            <Label className="text-base mb-2">Name</Label>
            <Input type="text" name="name" required />
          </div>

          <div className="mb-3">
            <Label className="text-base mb-2">Email</Label>
            <Input type="email" name="senderEmail" required />
          </div>

          <div className="mb-3">
            <Label className="text-base mb-2">Message</Label>
            <Textarea className="h-30" name="message" required></Textarea>
          </div>

          <Button
            type="submit"
            className="w-full cursor-pointer mt-2"
          >
            Submit
          </Button>

        
        </form>
    
      </CardContent>
    </Card>
    </div>
    </div>
  );
}

export default Contact;
