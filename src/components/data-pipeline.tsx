import { motion } from "motion/react"
import { Database, Filter, ShieldCheck, Boxes, Send } from "lucide-react"
import { Tilt3D } from "@/components/tilt-3d"

// The stages mirror what the CV shows Bryan doing with data:
// querying it, cleaning and validating it, modeling it, and serving it through APIs.
const stages = [
  { label: "Query", detail: "SQL", icon: Database },
  { label: "Clean", detail: "Power Query", icon: Filter },
  { label: "Validate", detail: "Data validation", icon: ShieldCheck },
  { label: "Model", detail: "MySQL schemas", icon: Boxes },
  { label: "Serve", detail: "REST APIs", icon: Send },
]

export function DataPipeline() {
  return (
    <div className="w-full max-w-4xl mx-auto mt-10 px-2" aria-label="Data pipeline: query, clean, validate, model, serve">
      <Tilt3D max={12} glare={false}>
      <div className="flex flex-nowrap items-start justify-center py-2 [transform-style:preserve-3d]">
        {stages.map((stage, i) => {
          const Icon = stage.icon
          return (
            <div key={stage.label} className="flex items-start">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.5 }}
                className="flex flex-col items-center w-16 sm:w-20 md:w-28 [transform-style:preserve-3d]"
              >
                <div
                  className="relative h-11 w-11 md:h-14 md:w-14 rounded-xl bg-card ring-1 ring-chart-3 shadow-xl shadow-chart-1/20 flex items-center justify-center"
                  style={{ transform: "translateZ(40px)" }}
                >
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
      </Tilt3D>
    </div>
  )
}

const stats = [
  { value: "1.40", label: "GWA · Magna Cum Laude" },
  { value: "5", label: "Projects built" },
  { value: "1 yr+", label: "As a data analyst" },
]

export function HeroStats() {
  return (
    <div className="grid grid-cols-3 gap-3 max-w-2xl mx-auto mt-10 px-2">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
        >
          <Tilt3D max={14} className="h-full">
            <div className="h-full rounded-lg bg-card/70 ring-1 ring-border px-3 py-3 text-center [transform-style:preserve-3d]">
              <div className="text-2xl md:text-3xl font-bold text-chart-1" style={{ transform: "translateZ(30px)" }}>{s.value}</div>
              <div className="text-[11px] md:text-xs text-muted-foreground" style={{ transform: "translateZ(15px)" }}>{s.label}</div>
            </div>
          </Tilt3D>
        </motion.div>
      ))}
    </div>
  )
}
