import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, ChevronRight, GraduationCap } from "lucide-react"
import { motion } from "motion/react"
import { Tilt3D } from "@/components/tilt-3d"
import { SectionHeading } from "@/components/section-heading"

// Employer intentionally not named on the site (Bryan's request).
const experience = [
  {
    role: "Data Analyst",
    location: "San Carlos City, Pangasinan",
    period: "November 2025 – Present",
    points: [
      "Create reports for a banking client",
      "Clean and prepare data for reporting",
      "Automate report creation with VBA macros and Power Query",
      "Query data with SQL",
    ],
  },
  {
    role: "Data Analyst Intern",
    location: "San Carlos City, Pangasinan",
    period: "February 2025 – June 2025",
    points: [
      "Analyzed debtor and collection data to support decision-making",
      "Created Excel macro reports for monitoring agent productivity and collection performance",
      "Cleaned and validated datasets to ensure accurate reporting",
    ],
  },
]

const education = [
  {
    school: "Pangasinan State University – San Carlos Campus",
    degree: "Bachelor of Science in Information Technology, Major in Web and Mobile Technology",
    detail: "GWA 1.40 · Magna Cum Laude",
    period: "2021 – 2025",
  },
  {
    school: "Speaker Eugenio Perez National Agricultural School",
    degree: "Computer System Servicing",
    period: "2015 – 2021",
  },
]


function Experience() {
  return (
    <div className="relative w-full max-w-5xl px-3">
      <SectionHeading index="02" label="Experience" title="EXPERIENCE" />

      <div className="relative">
        {/* Timeline rail */}
        <div aria-hidden className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-chart-1 via-chart-3/60 to-transparent" />

        <div className="flex flex-col gap-10">
          {experience.map((job, i) => {
            const right = i % 2 === 1
            return (
              <motion.div
                key={job.role + job.period}
                className={`relative pl-12 md:pl-0 md:w-1/2 ${right ? "md:ml-auto md:pl-10" : "md:pr-10"}`}
                initial={{ opacity: 0, x: right ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <span
                  aria-hidden
                  className={`absolute top-6 left-4 -translate-x-1/2 h-4 w-4 rounded-full bg-chart-1 ring-4 ring-background shadow-[0_0_16px_var(--chart-1)] ${right ? "md:left-0" : "md:left-auto md:right-0 md:translate-x-1/2"}`}
                />
                <Tilt3D max={6}>
                  <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-lg [transform-style:preserve-3d]">
                    <CardHeader style={{ transform: "translateZ(20px)" }}>
                      <span className="w-fit text-xs font-bold rounded-full px-3 py-1 bg-chart-1/15 ring-1 ring-chart-3 text-chart-1">
                        {job.period}
                      </span>
                      <CardTitle className="text-lg md:text-xl flex items-center gap-2 mt-2">
                        <BarChart3 className="text-chart-1" /> {job.role}
                      </CardTitle>
                      <p className="text-sm text-chart-2">{job.location}</p>
                    </CardHeader>
                    <CardContent style={{ transform: "translateZ(10px)" }}>
                      <ul className="space-y-2 text-sm md:text-base text-muted-foreground">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-2">
                            <ChevronRight className="h-4 w-4 mt-1 shrink-0 text-chart-1" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Tilt3D>
              </motion.div>
            )
          })}
        </div>
      </div>

      <h2 className="mt-16 mb-5 text-center text-lg md:text-xl font-bold tracking-widest text-chart-2">EDUCATION</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {education.map((item, i) => (
          <motion.div
            key={item.school}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="h-full"
          >
            <Tilt3D max={8} className="h-full">
              <Card className="h-full border-none shadow-lg bg-card/80">
                <CardContent className="flex gap-4">
                  <div className="h-11 w-11 shrink-0 rounded-lg bg-chart-1/15 ring-1 ring-chart-3 flex items-center justify-center">
                    <GraduationCap className="text-chart-1" />
                  </div>
                  <div>
                    <p className="font-bold text-sm md:text-base">{item.school}</p>
                    <p className="text-sm text-muted-foreground">{item.degree}</p>
                    {item.detail ? <p className="text-sm text-chart-1 font-bold mt-1">{item.detail}</p> : null}
                    <p className="text-xs text-muted-foreground mt-1">{item.period}</p>
                  </div>
                </CardContent>
              </Card>
            </Tilt3D>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Experience
