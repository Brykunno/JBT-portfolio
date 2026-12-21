import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { ExternalLink, Images } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { Tilt3D } from "@/components/tilt-3d"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel"

type Shot = { image: string; description: string }
type Project = {
  title: string
  description: string
  tags: string[]
  content: string
  deployed: boolean
  preview: string | Shot[]
}

const projects: Project[] = [
  {
    title: "Quexgen",
    description:
      "An AI-powered exam generator aligned with Bloom’s Taxonomy. I built scalable RESTful APIs in Django REST Framework, managed data storage in MySQL, and secured access with JWT. A React.js frontend talks to the API through Axios, and AI-based question generation is tailored to each cognitive level for effective learning assessment.",
    tags: ["django rest framework", "mysql", "jwt", "react"],
    content: "/quexgen/admin-dashboard.png",
    deployed: false,
    preview: [
      { image: "/quexgen/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/quexgen/login.png", description: "Login Page" },
    ],
  },

  {
    title: "Alumni Tracer System",
    description:
      "An API-based system for tracking alumni, built with two other programmers. I owned the Laravel backend: designing and implementing the database models and relationships for alumni tracking, and building RESTful endpoints that deliver JSON responses to the frontend.",
    tags: ["laravel", "react", "tailwind", "mysql"],
    content: "/alumni-tracer/analytics.png",
    deployed: false,
    preview: [
      { image: "/alumni-tracer/login-page.png", description: "Login Page" },
      { image: "/alumni-tracer/user-dashboard.png", description: "User Dashboard" },
      { image: "/alumni-tracer/update-employment.png", description: "Update Employment" },
      { image: "/alumni-tracer/profile-page.png", description: "Profile Page" },
      { image: "/alumni-tracer/announcement.png", description: "Announcements" },
      { image: "/alumni-tracer/employment-history.png", description: "Employment History" },
      { image: "/alumni-tracer/employment-details.png", description: "Employment Details" },
      { image: "/alumni-tracer/admin-login.png", description: "Admin Login" },
      { image: "/alumni-tracer/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/alumni-tracer/calendar.png", description: "Calendar" },
      { image: "/alumni-tracer/masterlist.png", description: "Masterlist" },
      { image: "/alumni-tracer/events.png", description: "Events" },
      { image: "/alumni-tracer/analytics.png", description: "Analytics" },
      { image: "/alumni-tracer/programs.png", description: "Programs" },
      { image: "/alumni-tracer/official-list.png", description: "Official List" },
    ],
  },

  {
    title: "Faculty Scheduling System",
    description:
      "Automated class schedule generation and conflict detection for faculty assignments, built on PHP, jQuery, MySQL and Bootstrap, with role-based access for administrators and faculty and a responsive interface for managing schedules and availability.",
    tags: ["php", "mysql", "jquery", "bootstrap"],
    content: "/facultyscheduling/admin-dashboard.png",
    deployed: false,
    preview: [
      { image: "/facultyscheduling/login-account.png", description: "Login Account" },
      { image: "/facultyscheduling/register-account.png", description: "Register Account" },
      { image: "/facultyscheduling/user-schedules.png", description: "User Schedules" },
      { image: "/facultyscheduling/schedule an appointment.png", description: "Schedule an Appointment" },
      { image: "/facultyscheduling/user-appointments.png", description: "User Appointments" },
      { image: "/facultyscheduling/faculty-schedules.png", description: "Faculty Schedules" },
      { image: "/facultyscheduling/appointment-requests.png", description: "Appointment Requests" },
      { image: "/facultyscheduling/approved-appointments.png", description: "Approved Appointments" },
      { image: "/facultyscheduling/declined-appointments.png", description: "Declined Appointments" },
      { image: "/facultyscheduling/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/facultyscheduling/faculty.png", description: "Faculty Management" },
      { image: "/facultyscheduling/users.png", description: "Users Management" },
      { image: "/facultyscheduling/archives.png", description: "Archives" },
    ],
  },

  {
    title: "Crime Reporting System",
    description:
      "A school project for the City of San Carlos built with PHP, Bootstrap and MySQL. Form validation keeps incoming report data clean and secure, and role-based access control manages user permissions.",
    tags: ["php", "mysql", "bootstrap"],
    content: "/ocrs/crime-summary.png",
    deployed: false,
    preview: [
      { image: "/ocrs/login-page.png", description: "User Login Page" },
      { image: "/ocrs/police-login.png", description: "Police Login" },
      { image: "/ocrs/admin-login.png", description: "Admin Login" },
      { image: "/ocrs/reports.png", description: "Pending Reports" },
      { image: "/ocrs/report-crime.png", description: "Report a Crime" },
      { image: "/ocrs/case-details.png", description: "Case Details" },
      { image: "/ocrs/proof.png", description: "Case Proof" },
      { image: "/ocrs/admin-dashboard.png", description: "Admin Dashboard" },
      { image: "/ocrs/admin-reports.png", description: "Admin Reports" },
      { image: "/ocrs/crime-summary.png", description: "Crime Summary" },
    ],
  },
];

/** Screens stacked in depth: the cover in front, two more screenshots fanned out behind it. */
function ScreenStack({ project, flip }: { project: Project; flip: boolean }) {
  const behind = Array.isArray(project.preview)
    ? project.preview.filter((s) => s.image !== project.content).slice(0, 2)
    : []
  const dir = flip ? -1 : 1
  return (
    <Tilt3D max={10} glare={false} className="w-full">
      <div className="relative aspect-[16/9] w-full [transform-style:preserve-3d]">
        {behind.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full rounded-lg object-cover object-top ring-1 ring-chart-3/50 opacity-50 brightness-75"
            style={{ transform: `translate3d(${dir * (i + 1) * 26}px, ${-(i + 1) * 20}px, ${-(i + 1) * 60}px)` }}
          />
        ))}
        <div
          className="absolute inset-0 overflow-hidden rounded-lg ring-1 ring-chart-3 bg-card shadow-2xl shadow-chart-1/20"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="flex items-center gap-1.5 px-3 h-6 bg-muted/80 border-b border-border">
            <span className="h-2 w-2 rounded-full bg-chart-1/70" />
            <span className="h-2 w-2 rounded-full bg-chart-3/70" />
            <span className="h-2 w-2 rounded-full bg-chart-5/70" />
          </div>
          <img src={project.content} alt={`${project.title} screenshot`} loading="lazy" className="h-[calc(100%-1.5rem)] w-full object-cover object-top" />
        </div>
        {project.deployed ? (
          <span
            className="absolute -top-3 right-4 rounded-full bg-chart-1 px-3 py-1 text-[11px] font-bold text-primary-foreground shadow-lg"
            style={{ transform: "translateZ(60px)" }}
          >
            ● Live
          </span>
        ) : null}
      </div>
    </Tilt3D>
  )
}

function Gallery({ project, open, onOpenChange }: { project: Project; open: boolean; onOpenChange: (o: boolean) => void }) {
  const shots = Array.isArray(project.preview) ? project.preview : []
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!api) return
    const update = () => setCurrent(api.selectedScrollSnap())
    update()
    api.on("select", update)
    return () => {
      api.off("select", update)
    }
  }, [api])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle className="text-2xl">{project.title}</DialogTitle>
          <DialogDescription>
            {shots[current]?.description} · {current + 1} of {shots.length}
          </DialogDescription>
        </DialogHeader>
        <div className="px-10">
          <Carousel setApi={setApi}>
            <CarouselContent>
              {shots.map((s) => (
                <CarouselItem key={s.image}>
                  <a href={s.image} target="_blank" rel="noopener noreferrer">
                    <img src={s.image} alt={s.description} loading="lazy" className="w-full rounded-md ring-1 ring-border" />
                  </a>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {shots.map((s, i) => (
            <button
              key={s.image}
              onClick={() => api?.scrollTo(i)}
              className={`shrink-0 rounded ring-2 transition ${i === current ? "ring-chart-1" : "ring-transparent opacity-60 hover:opacity-100"}`}
              aria-label={`Show ${s.description}`}
            >
              <img src={s.image} alt="" loading="lazy" className="h-12 w-20 rounded object-cover object-top" />
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const flip = index % 2 === 1
  const shots = Array.isArray(project.preview) ? project.preview.length : 0

  return (
    <motion.article
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className={`px-4 sm:px-8 ${flip ? "lg:order-2" : ""}`}>
        <ScreenStack project={project} flip={flip} />
      </div>

      <div className={flip ? "lg:order-1" : ""}>
        <p className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-chart-2">
          <span className="font-bold text-chart-1">Project {String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-12 bg-chart-3" />
        </p>
        <h3 className="text-2xl md:text-3xl font-bold text-chart-1 mt-2">{project.title}</h3>
        <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="text-xs bg-chart-5/20 ring-1 ring-chart-3 rounded-xl px-2 py-1">
              {t}
            </span>
          ))}
        </div>
        <div className="mt-5 flex gap-3">
          {typeof project.preview === "string" ? (
            <a href={project.preview} target="_blank" rel="noopener noreferrer">
              <Button className="cursor-pointer hover:-translate-y-0.5 transition-transform">
                Visit live site <ExternalLink />
              </Button>
            </a>
          ) : (
            <Button variant="outline" className="cursor-pointer hover:-translate-y-0.5 transition-transform" onClick={() => setOpen(true)}>
              View {shots} screenshots <Images />
            </Button>
          )}
        </div>
      </div>

      {Array.isArray(project.preview) ? <Gallery project={project} open={open} onOpenChange={setOpen} /> : null}
    </motion.article>
  )
}

function Projects() {
  return (
    <div className="w-full max-w-6xl px-3 overflow-x-clip">
      <SectionHeading
        index="03"
        label="Projects"
        title="MY PROJECTS"
        subtitle="Systems where I designed the data model, validated the data coming in, and served it through APIs."
      />
      <div className="flex flex-col gap-20 md:gap-28 mt-4">
        {projects.map((p, i) => (
          <ProjectRow key={p.title} project={p} index={i} />
        ))}
      </div>
    </div>
  )
}

export default Projects
