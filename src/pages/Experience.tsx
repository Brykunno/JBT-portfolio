import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, GraduationCap } from "lucide-react"
import { motion } from "motion/react"
import { Tilt3D } from "@/components/tilt-3d"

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
    <motion.div
      className="w-full max-w-5xl px-3"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <h1 className="text-4xl font-bold my-5 text-center">EXPERIENCE</h1>

      <div className="flex flex-col gap-4">
        {experience.map((job) => (
          <Tilt3D key={job.role + job.period} max={4}>
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-lg">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-1">
                <CardTitle className="text-lg md:text-xl flex items-center gap-2">
                  <BarChart3 className="text-chart-1" /> {job.role}
                </CardTitle>
                <span className="text-sm text-muted-foreground">{job.period}</span>
              </div>
              <p className="text-sm md:text-base text-chart-2">
                {job.location}
              </p>
            </CardHeader>
            <CardContent>
              <ul className="list-disc ps-5 space-y-1 text-sm md:text-base text-muted-foreground">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
          </Tilt3D>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 mt-8">
        <Card className="border-none shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <GraduationCap className="text-chart-1" /> Education
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {education.map((item) => (
              <div key={item.school}>
                <p className="font-bold text-sm md:text-base">{item.school}</p>
                <p className="text-sm text-muted-foreground">{item.degree}</p>
                {item.detail ? <p className="text-sm text-chart-2 font-bold">{item.detail}</p> : null}
                <p className="text-xs text-muted-foreground">{item.period}</p>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>
    </motion.div>
  )
}

export default Experience
