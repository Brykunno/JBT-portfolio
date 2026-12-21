import type { ComponentType } from "react"
import { Database, FileSpreadsheet, Filter, LayoutDashboard } from "lucide-react"

type Face = { name: string; img?: string; Icon?: ComponentType<{ className?: string }> }

// Six tools from Bryan's day-to-day data work, one per face.
const faces: Face[] = [
  { name: "Python", img: "/icons/python-original.svg" },
  { name: "SQL", Icon: Database },
  { name: "MySQL", img: "/icons/mysql-original.svg" },
  { name: "Power Query", Icon: Filter },
  { name: "Excel VBA", Icon: FileSpreadsheet },
  { name: "Streamlit", Icon: LayoutDashboard },
]

// Where each face sits on the cube, relative to its centre.
const placements = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(-90deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
]

/** A CSS 3D cube that slowly tumbles, showing one tool per face. Hover pauses it. */
export function SkillCube({ size = 150 }: { size?: number }) {
  const half = size / 2
  return (
    <div
      className="skill-cube-scene mx-auto"
      style={{ width: size, height: size, perspective: size * 5 }}
      role="img"
      aria-label={`Tools I use: ${faces.map((f) => f.name).join(", ")}`}
    >
      <div className="skill-cube relative h-full w-full [transform-style:preserve-3d]">
        {faces.map((f, i) => (
          <div
            key={f.name}
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-md bg-card/85 ring-1 ring-chart-3 shadow-[inset_0_0_30px_color-mix(in_oklch,var(--chart-1)_25%,transparent)] backdrop-blur-sm"
            style={{ transform: `${placements[i]} translateZ(${half}px)` }}
          >
            {f.img ? (
              <img src={f.img} alt="" className="h-12 w-12" />
            ) : f.Icon ? (
              <f.Icon className="h-12 w-12 text-chart-1" />
            ) : null}
            <span className="text-xs md:text-sm font-bold text-chart-1">{f.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
