import { motion } from "motion/react"
import { Database, Filter, ShieldCheck, Boxes, Send } from "lucide-react"

// The stages mirror what the CV shows Bryan doing with data:
// collecting it, cleaning and validating it, modeling it, and serving it through APIs.
const stages = [
  { label: "Collect", detail: "Forms & records", icon: Database },
  { label: "Clean", detail: "Excel · Python", icon: Filter },
  { label: "Validate", detail: "Data validation", icon: ShieldCheck },
  { label: "Model", detail: "MySQL schemas", icon: Boxes },
  { label: "Serve", detail: "REST APIs", icon: Send },
]

export function DataPipeline() {
  return (
    <div className="w-full max-w-4xl mx-auto mt-10 px-2" aria-label="Data pipeline: collect, clean, validate, model, serve">
      <div className="flex flex-nowrap items-start justify-center">
        {stages.map((stage, i) => {
          const Icon = stage.icon
          return (
            <div key={stage.label} className="flex items-start">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                className="flex flex-col items-center w-16 sm:w-20 md:w-28"
              >
                <div className="relative h-11 w-11 md:h-14 md:w-14 rounded-xl bg-card ring-1 ring-chart-3 shadow-lg flex items-center justify-center">
                  <Icon className="text-chart-1 h-5 w-5 md:h-6 md:w-6" />
                  <motion.span
                    className="absolute inset-0 rounded-xl ring-2 ring-chart-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.8, 0] }}
                    transition={{ duration: 1.2, repeat: Infinity, repeatDelay: stages.length * 0.6 - 1.2, delay: 1 + i * 0.6 }}
                  />
                </div>
                <span className="mt-2 text-xs md:text-sm font-bold text-chart-1">{stage.label}</span>
                <span className="text-[10px] md:text-xs text-muted-foreground text-center">{stage.detail}</span>
              </motion.div>
              {i < stages.length - 1 ? (
                <div className="relative hidden sm:block w-6 md:w-10 h-[2px] bg-chart-4 overflow-hidden mt-6 md:mt-7">
                  <motion.span
                    className="absolute top-0 h-full w-3 bg-chart-1 rounded-full"
                    initial={{ left: "-20%" }}
                    animate={{ left: "110%" }}
                    transition={{ duration: 0.6, repeat: Infinity, repeatDelay: stages.length * 0.6 - 0.6, delay: 1.3 + i * 0.6, ease: "linear" }}
                  />
                </div>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}

const stats = [
  { value: "1.40", label: "GWA · Magna Cum Laude" },
  { value: "5", label: "Projects built" },
  { value: "8", label: "Certifications" },
  { value: "5 mo", label: "Data analyst internship" },
]

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto mt-10 px-2">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
          className="rounded-lg bg-card/70 ring-1 ring-border px-3 py-3 text-center"
        >
          <div className="text-2xl md:text-3xl font-bold text-chart-1">{s.value}</div>
          <div className="text-[11px] md:text-xs text-muted-foreground">{s.label}</div>
        </motion.div>
      ))}
    </div>
  )
}
