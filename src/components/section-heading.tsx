import { motion } from "motion/react"

type Props = {
  index: string
  label: string
  title: string
  subtitle?: string
}

/** Shared section header: a small "01 · About" eyebrow, a 3D title and an optional line under it. */
export function SectionHeading({ index, label, title, subtitle }: Props) {
  return (
    <motion.div
      className="text-center mb-8 md:mb-10"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.6 }}
    >
      <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-chart-2">
        <span className="font-bold text-chart-1">{index}</span> · {label}
      </p>
      <h1 className="text-3xl md:text-5xl font-bold mt-2 text-chart-1 text-3d">{title}</h1>
      <div className="mx-auto mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-chart-1 to-transparent" />
      {subtitle ? <p className="mt-4 text-muted-foreground max-w-2xl mx-auto px-4 text-sm md:text-base">{subtitle}</p> : null}
    </motion.div>
  )
}
