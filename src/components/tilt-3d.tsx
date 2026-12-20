import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react"
import type { PointerEvent, ReactNode } from "react"
import { cn } from "@/lib/utils"

type Tilt3DProps = {
  children: ReactNode
  className?: string
  /** Largest tilt in degrees when the pointer is at an edge. */
  max?: number
  /** Show a soft light that follows the pointer across the surface. */
  glare?: boolean
}

/**
 * Tilts its content in 3D toward the mouse. Children can pop out of the
 * surface with `style={{ transform: "translateZ(30px)" }}`, because the
 * wrapper keeps `transform-style: preserve-3d`.
 * Touch input and reduced-motion users get a flat, still card.
 */
export function Tilt3D({ children, className, max = 8, glare = true }: Tilt3DProps) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 200, damping: 20, mass: 0.5 }
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring)
  const glareBg = useTransform(
    [px, py],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x * 100}% ${y * 100}%, color-mix(in oklch, var(--chart-1) 22%, transparent), transparent 60%)`,
  )
  const glareOpacity = useSpring(0, spring)

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
    glareOpacity.set(1)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
    glareOpacity.set(0)
  }

  return (
    <div className={cn("[perspective:1000px]", className)}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        {children}
        {glare && !reduce ? (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
            style={{ background: glareBg, opacity: glareOpacity }}
          />
        ) : null}
      </motion.div>
    </div>
  )
}
