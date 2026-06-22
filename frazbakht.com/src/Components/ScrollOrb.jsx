import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../lib/theme'

// How many left↔right sweeps the core makes over a full page scroll, and how far
// (as a fraction of the visible viewport width) it travels to each side. The sway
// uses cosine so it STARTS on the right — where the hero layout reserves space for
// it — instead of dead-center over the headline.
const SWAY_CYCLES = 2
const SWAY_WIDTH = 0.3
// Shifts the whole sway horizontally (fraction of viewport width). Negative nudges
// the orb left so its hero rest position isn't parked too far to the right.
const SWAY_CENTER = -0.08

/**
 * A continuously-animated metallic core (its surface flows/distorts on its own)
 * inside a counter-rotating holographic wireframe shell. As you scroll, the whole
 * rig sweeps left↔right across the viewport in a smooth sine wave, so it weaves
 * side to side down the page.
 */
function Orb({ reduced, pointer, dark }) {
  const group = useRef()
  const shell = useRef()
  const placed = useRef(false) // snap to the correct spot on the first frame

  useFrame((state, delta) => {
    const g = group.current
    if (!g) return

    // Overall scroll progress 0→1, mapped to a horizontal cosine sweep so it
    // begins at the right (cos(0) = 1) and weaves left↔right from there.
    const doc = document.documentElement
    const maxScroll = doc.scrollHeight - window.innerHeight
    const progress = maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0
    const targetX =
      Math.cos(progress * Math.PI * 2 * SWAY_CYCLES) * (state.viewport.width * SWAY_WIDTH) +
      state.viewport.width * SWAY_CENTER

    // Snap into place on the first frame, then ease smoothly so the sway stays
    // fluid even when the scroll position jumps.
    const k = reduced || !placed.current ? 1 : 1 - Math.exp(-delta * 3)
    g.position.x += (targetX - g.position.x) * k
    g.position.y += (0 - g.position.y) * k
    placed.current = true

    if (!reduced) {
      g.rotation.y += delta * 0.09
      g.rotation.x += (pointer.current.y * 0.25 - g.rotation.x) * 0.04
      g.rotation.z += (pointer.current.x * 0.18 - g.rotation.z) * 0.04
      // outer shell drifts the opposite way for a layered, holographic feel
      if (shell.current) {
        shell.current.rotation.y -= delta * 0.06
        shell.current.rotation.x += delta * 0.04
      }
    }
  })

  const core = dark ? '#3b82f6' : '#2563eb'
  // Light mode sits on a pale background, so the shell needs a deeper, more
  // saturated edge color to stay visible (dark mode can use a bright cyan).
  const edge = dark ? '#67e8f9' : '#0e7490'

  return (
    <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.4} floatIntensity={reduced ? 0 : 0.8}>
      <group ref={group}>
        {/* Continuously-animated, flowing metallic core */}
        <Icosahedron args={[1.0, 8]}>
          <MeshDistortMaterial
            color={core}
            distort={reduced ? 0.12 : 0.3}
            speed={reduced ? 0 : 1.4}
            metalness={0.5}
            roughness={0.18}
            clearcoat={0.9}
            clearcoatRoughness={0.3}
            emissive={core}
            emissiveIntensity={dark ? 0.18 : 0.06}
          />
        </Icosahedron>

        {/* Outer holographic wireframe shell */}
        <Icosahedron ref={shell} args={[1.7, 1]}>
          <meshBasicMaterial color={edge} wireframe transparent opacity={dark ? 0.12 : 0.28} />
        </Icosahedron>
      </group>
    </Float>
  )
}

export default function ScrollOrb() {
  const reduced = useReducedMotion()
  const { theme } = useTheme()
  const dark = theme === 'dark'
  const pointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (reduced) return
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0" style={{ zIndex: -5 }}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <ambientLight intensity={dark ? 0.4 : 0.85} />
        <directionalLight position={[3, 2, 5]} intensity={dark ? 2.8 : 2.4} color="#3b82f6" />
        <directionalLight position={[-4, 1, 3]} intensity={dark ? 2.4 : 2.0} color="#38bdf8" />
        <directionalLight position={[0, -3, 4]} intensity={dark ? 2.0 : 1.6} color="#22d3ee" />
        <Orb reduced={reduced} pointer={pointer} dark={dark} />
      </Canvas>
    </div>
  )
}
