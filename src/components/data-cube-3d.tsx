import { Canvas, useFrame } from "@react-three/fiber"
import { useEffect, useMemo, useRef, useState } from "react"
import * as THREE from "three"
import { useTheme } from "@/components/theme-provider"

// A 3D "data warehouse" cube: a lattice of nodes joined by pipelines,
// with packets of data travelling node to node. It slowly turns, leans
// toward the mouse, and spins a little as the page scrolls.

const N = 5 // nodes per axis
const GAP = 0.7
const PACKETS = 36

type Graph = {
  nodes: Float32Array
  edges: Float32Array
  neighbours: number[][]
}

function buildGraph(): Graph {
  const offset = ((N - 1) * GAP) / 2
  const idx = (x: number, y: number, z: number) => x * N * N + y * N + z
  const nodes = new Float32Array(N * N * N * 3)
  const neighbours: number[][] = Array.from({ length: N * N * N }, () => [])
  const edgeList: number[] = []

  for (let x = 0; x < N; x++)
    for (let y = 0; y < N; y++)
      for (let z = 0; z < N; z++) {
        const i = idx(x, y, z)
        nodes.set([x * GAP - offset, y * GAP - offset, z * GAP - offset], i * 3)
        const next: [number, number, number][] = [
          [x + 1, y, z],
          [x, y + 1, z],
          [x, y, z + 1],
        ]
        for (const [a, b, c] of next) {
          if (a >= N || b >= N || c >= N) continue
          const j = idx(a, b, c)
          neighbours[i].push(j)
          neighbours[j].push(i)
          edgeList.push(i, j)
        }
      }

  const edges = new Float32Array(edgeList.length * 3)
  edgeList.forEach((n, k) => edges.set(nodes.subarray(n * 3, n * 3 + 3), k * 3))
  return { nodes, edges, neighbours }
}

// Soft round sprite so points draw as glowing dots, not squares.
function makeDot() {
  const c = document.createElement("canvas")
  c.width = c.height = 64
  const ctx = c.getContext("2d")!
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, "rgba(255,255,255,1)")
  g.addColorStop(0.35, "rgba(255,255,255,0.8)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 64, 64)
  return new THREE.CanvasTexture(c)
}

type Packet = { from: number; to: number; t: number; speed: number }

function DataCube({ color, animate }: { color: string; animate: boolean }) {
  const group = useRef<THREE.Group>(null)
  const packetGeo = useRef<THREE.BufferGeometry>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const graph = useMemo(buildGraph, [])
  const dot = useMemo(makeDot, [])

  const packets = useMemo<Packet[]>(() => {
    const total = N * N * N
    return Array.from({ length: PACKETS }, () => {
      const from = Math.floor(Math.random() * total)
      const nb = graph.neighbours[from]
      return { from, to: nb[Math.floor(Math.random() * nb.length)], t: Math.random(), speed: 0.6 + Math.random() * 0.8 }
    })
  }, [graph])
  const packetPositions = useMemo(() => new Float32Array(PACKETS * 3), [])

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  useFrame((_, delta) => {
    const g = group.current
    if (!g) return
    const dt = Math.min(delta, 0.05)
    const scroll = window.scrollY / window.innerHeight

    if (animate) g.userData.spin = (g.userData.spin ?? 0) + dt * 0.12
    const spin = (g.userData.spin ?? 0) + scroll * 0.8
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, spin + pointer.current.x * 0.4, 0.08)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.45 + pointer.current.y * 0.25, 0.08)

    const { nodes, neighbours } = graph
    for (let k = 0; k < PACKETS; k++) {
      const p = packets[k]
      if (animate) p.t += dt * p.speed
      if (p.t >= 1) {
        // Hop on to a random next pipe, without going straight back.
        const options = neighbours[p.to].filter((n) => n !== p.from)
        p.from = p.to
        p.to = options[Math.floor(Math.random() * options.length)]
        p.t = 0
      }
      for (let a = 0; a < 3; a++) {
        const s = nodes[p.from * 3 + a]
        packetPositions[k * 3 + a] = s + (nodes[p.to * 3 + a] - s) * p.t
      }
    }
    const attr = packetGeo.current?.getAttribute("position")
    if (attr) attr.needsUpdate = true
  })

  const size = (N - 1) * GAP + 0.5

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[graph.edges, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={color} transparent opacity={0.14} />
      </lineSegments>

      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[graph.nodes, 3]} />
        </bufferGeometry>
        <pointsMaterial color={color} map={dot} size={0.12} sizeAttenuation transparent opacity={0.6} depthWrite={false} />
      </points>

      <points>
        <bufferGeometry ref={packetGeo}>
          <bufferAttribute attach="attributes-position" args={[packetPositions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={color} map={dot} size={0.32} sizeAttenuation transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>

      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(size, size, size)]} />
        <lineBasicMaterial color={color} transparent opacity={0.35} />
      </lineSegments>
    </group>
  )
}

function useResolvedTheme() {
  const { theme } = useTheme()
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const on = () => setSystemDark(mq.matches)
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return theme === "system" ? (systemDark ? "dark" : "light") : theme
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas")
    return !!(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}

export default function DataCube3D() {
  const resolved = useResolvedTheme()
  const color = resolved === "dark" ? "#5fe3e0" : "#2a7f8c"
  const wrap = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [supported] = useState(hasWebGL)
  const [reduce] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches)

  // Stop rendering when the hero is scrolled out of view.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (!supported) return null

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        frameloop={visible ? "always" : "never"}
      >
        <DataCube color={color} animate={!reduce} />
      </Canvas>
    </div>
  )
}
