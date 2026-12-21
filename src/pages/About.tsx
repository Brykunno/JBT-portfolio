import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "motion/react"
import { Boxes, Code2, Database, GraduationCap, MapPin, Server, TrendingUp, Wrench } from "lucide-react"
import { Tilt3D } from "@/components/tilt-3d"
import { SectionHeading } from "@/components/section-heading"
import { SkillCube } from "@/components/skill-cube"

// Every fact here comes from Bryan's CV or what he has told us directly.
const facts = [
  { icon: TrendingUp, label: "1 yr+ as a data analyst" },
  { icon: GraduationCap, label: "BS IT · Magna Cum Laude" },
  { icon: Boxes, label: "Heading into data engineering" },
  { icon: MapPin, label: "Pangasinan, Philippines" },
]

// Only data-engineering-relevant skills from the CV.
const skillGroups = [
  {
    title: "Data & Databases",
    icon: Database,
    items: ["MySQL", "Database Modeling", "Data Cleaning & Validation", "Report Automation", "Basic Statistics with Python"],
  },
  { title: "Languages", icon: Code2, items: ["Python", "SQL"] },
  { title: "APIs & Backend", icon: Server, items: ["RESTful API Development", "Django REST Framework"] },
  { title: "Tools", icon: Wrench, items: ["Streamlit", "Power Query", "Excel VBA Macros", "Git"] },
]

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
}

function About() {
  return (
    <div className="relative w-full max-w-6xl px-3 md:px-5">
      <div aria-hidden className="section-glow pointer-events-none absolute inset-0 -z-0" />
      <SectionHeading index="01" label="About" title="ABOUT ME" />

      <div className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
        <motion.div {...reveal} transition={{ duration: 0.7 }} className="lg:col-span-2 flex flex-col items-center gap-8">
          <div className="py-6">
            <SkillCube size={160} />
          </div>
          <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
            {facts.map((f) => (
              <div key={f.label} className="flex items-center gap-2 rounded-lg bg-card/70 ring-1 ring-border px-3 py-2">
                <f.icon className="h-4 w-4 shrink-0 text-chart-1" />
                <span className="text-[11px] md:text-xs leading-tight">{f.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div {...reveal} transition={{ duration: 0.7, delay: 0.15 }} className="lg:col-span-3">
          <Tilt3D max={4}>
            <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 border-none shadow-lg">
              <div aria-hidden className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-chart-1 via-chart-3 to-transparent" />
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl">
                  Hey, I'm <span className="text-chart-1">John Bryan</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                <p>
                  I'm a <span className="text-chart-1 font-bold">Data Analyst</span> growing into{" "}
                  <span className="text-chart-1 font-bold">Data Engineering</span>. For over a year I've been creating reports for a banking client: cleaning the data, querying it with SQL, and automating report creation with Power Query and VBA macros. That work started with an internship where I analyzed debtor and collection data and built Excel macro reports to track agent productivity and collection performance.
                </p>
                <p>
                  Before that, I spent my BS Information Technology degree (Magna Cum Laude) building the systems that produce and serve data: designing MySQL database models, writing RESTful APIs in Django REST Framework and Laravel, and enforcing data validation at the point of entry. I want to bring both sides together by building reliable, well-modeled data pipelines.
                </p>
              </CardContent>
            </Card>
          </Tilt3D>
        </motion.div>
      </div>

      <h2 className="relative mt-14 mb-5 text-center text-lg md:text-xl font-bold tracking-widest text-chart-2">SKILLS</h2>
      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
        {skillGroups.map((group, i) => (
          <motion.div key={group.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.1 }} className="h-full">
            <Tilt3D max={10} className="h-full">
              <Card className="h-full border-none shadow-lg bg-card/80 [transform-style:preserve-3d]">
                <CardHeader style={{ transform: "translateZ(20px)" }}>
                  <div className="h-10 w-10 rounded-lg bg-chart-1/15 ring-1 ring-chart-3 flex items-center justify-center mb-2">
                    <group.icon className="h-5 w-5 text-chart-1" />
                  </div>
                  <CardTitle className="text-base md:text-lg">{group.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2" style={{ transform: "translateZ(35px)" }}>
                  {group.items.map((skill) => (
                    <span key={skill} className="text-xs bg-chart-5/20 ring-1 ring-chart-3 rounded-xl px-2 py-1">
                      {skill}
                    </span>
                  ))}
                </CardContent>
              </Card>
            </Tilt3D>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default About
