import { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Icosahedron, MeshDistortMaterial } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../lib/theme'

/**
 * The orb continuously eases toward the on-screen position of whichever element
 * with [data-orb-anchor] is closest to ~40% of the viewport height — i.e. the
 * heading of the section you're currently reading. As you scroll it glides from
 * one heading to the next, so it "floats with you" and sits behind each heading.
 */
function Orb({ reduced, pointer }) {
  const mesh = useRef()
  const anchors = useRef([])
  const target = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const collect = () => {
      anchors.current = Array.from(document.querySelectorAll('[data-orb-anchor]'))
    }
    collect()
    // sections mount around the same time — re-collect once after first paint
    const t = setTimeout(collect, 400)
    window.addEventListener('resize', collect)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', collect)
    }
  }, [])

  useFrame((state, delta) => {
    const m = mesh.current
    if (!m) return

    const list = anchors.current
    if (list.length) {
      // Blend toward ALL heading anchors, weighted (gaussian) by how close each
      // is to the focus line (~40% of the viewport). The weighted centroid is a
      // continuous function of scroll, so the orb glides smoothly from one
      // heading to the next instead of snapping to whichever is nearest.
      const focusY = window.innerHeight * 0.4
      const scale = window.innerHeight * 0.5
      let sx = 0
      let sy = 0
      let sw = 0
      for (const el of list) {
        const r = el.getBoundingClientRect()
        if (r.width === 0 && r.height === 0) continue
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const d = (cy - focusY) / scale
        const w = Math.exp(-d * d)
        sx += cx * w
        sy += cy * w
        sw += w
      }
      if (sw > 0) {
        const cx = sx / sw
        const cy = sy / sw
        const nx = (cx / window.innerWidth) * 2 - 1
        const ny = -((cy / window.innerHeight) * 2 - 1)
        target.current.x = (nx * state.viewport.width) / 2
        // bias slightly upward so it crowns the heading rather than covering text below
        target.current.y = (ny * state.viewport.height) / 2 + 0.2
      }
    }

    // gentle, frame-rate-independent easing toward the (already smooth) target
    const k = reduced ? 1 : 1 - Math.exp(-delta * 3)
    m.position.x += (target.current.x - m.position.x) * k
    m.position.y += (target.current.y - m.position.y) * k

    if (!reduced) {
      m.rotation.y += delta * 0.15
      m.rotation.x += (pointer.current.y * 0.3 - m.rotation.x) * 0.04
      m.rotation.z += (pointer.current.x * 0.2 - m.rotation.z) * 0.04
    }
  })

  return (
    <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.4} floatIntensity={reduced ? 0 : 0.8}>
      <Icosahedron ref={mesh} args={[1.0, 20]}>
        <MeshDistortMaterial
          color="#3b82f6"
          distort={reduced ? 0.2 : 0.4}
          speed={reduced ? 0 : 1.6}
          roughness={0.18}
          metalness={0.1}
          clearcoat={0.9}
          clearcoatRoughness={0.35}
          transparent
          opacity={0.9}
        />
      </Icosahedron>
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
        dpr={[1, 1.8]}
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
        frameloop={reduced ? 'demand' : 'always'}
      >
        <ambientLight intensity={dark ? 0.4 : 0.85} />
        <directionalLight position={[3, 2, 5]} intensity={dark ? 2.8 : 2.4} color="#3b82f6" />
        <directionalLight position={[-4, 1, 3]} intensity={dark ? 2.4 : 2.0} color="#38bdf8" />
        <directionalLight position={[0, -3, 4]} intensity={dark ? 2.0 : 1.6} color="#22d3ee" />
        <Orb reduced={reduced} pointer={pointer} />
      </Canvas>
    </div>
  )
}
