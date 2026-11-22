import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Central Quantum Core with wireframe outer cage and glowing inner nucleus
function QuantumCore({ mode }) {
  const coreRef = useRef()
  const cageRef = useRef()

  useFrame((state, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.4
      coreRef.current.rotation.y += delta * 0.6
      // Gentle breathing pulse
      const s = 1 + Math.sin(state.clock.elapsedTime * 2.2) * 0.05
      coreRef.current.scale.set(s, s, s)
    }
    if (cageRef.current) {
      cageRef.current.rotation.x -= delta * 0.25
      cageRef.current.rotation.z += delta * 0.35
    }
  })

  return (
    <group>
      {/* Inner Glowing Nucleus */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.05, mode === 'wireframe' ? 1 : 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={mode === 'wireframe' ? 0.3 : 0.8}
          roughness={0.2}
          metalness={0.8}
          wireframe={mode === 'wireframe'}
        />
      </mesh>

      {/* Outer Geometric Crystalline Cage */}
      <mesh ref={cageRef}>
        <dodecahedronGeometry args={[1.45, 0]} />
        <meshStandardMaterial
          color="#818cf8"
          emissive="#4338ca"
          emissiveIntensity={0.4}
          roughness={0.1}
          metalness={0.9}
          wireframe
        />
      </mesh>
    </group>
  )
}

// Multi-Axis Quantum Gimbal Rings
function GimbalRings() {
  const ring1 = useRef()
  const ring2 = useRef()
  const ring3 = useRef()

  useFrame((_, delta) => {
    if (ring1.current) ring1.current.rotation.z += delta * 0.45
    if (ring2.current) ring2.current.rotation.x += delta * 0.35
    if (ring3.current) ring3.current.rotation.y += delta * 0.55
  })

  return (
    <group>
      {/* Inner Ring */}
      <group ref={ring1} rotation={[0.4, 0.2, 0]}>
        <mesh>
          <torusGeometry args={[1.9, 0.025, 16, 100]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* Middle Ring */}
      <group ref={ring2} rotation={[-0.6, 0.8, 0.4]}>
        <mesh>
          <torusGeometry args={[2.25, 0.02, 16, 120]} />
          <meshStandardMaterial color="#60a5fa" emissive="#2563eb" emissiveIntensity={0.5} roughness={0.2} metalness={0.9} />
        </mesh>
      </group>

      {/* Outer Ring */}
      <group ref={ring3} rotation={[0.8, -0.4, 0.9]}>
        <mesh>
          <torusGeometry args={[2.65, 0.015, 16, 140]} />
          <meshStandardMaterial color="#a78bfa" emissive="#7c3aed" emissiveIntensity={0.4} roughness={0.3} metalness={0.9} />
        </mesh>
      </group>
    </group>
  )
}

// Orbiting Satellites / Data Beacons
function OrbitalNodes({ count = 6 }) {
  const groupRef = useRef()

  const nodes = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2
      const radius = 2.45
      const yOffset = (i % 2 === 0 ? 0.4 : -0.4)
      return {
        x: Math.cos(angle) * radius,
        y: yOffset,
        z: Math.sin(angle) * radius,
        color: i % 2 === 0 ? '#38bdf8' : '#34d399',
      }
    })
  }, [count])

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      {nodes.map((node, idx) => (
        <mesh key={idx} position={[node.x, node.y, node.z]}>
          <octahedronGeometry args={[0.08, 0]} />
          <meshStandardMaterial
            color={node.color}
            emissive={node.color}
            emissiveIntensity={1.2}
            roughness={0.1}
          />
        </mesh>
      ))}
    </group>
  )
}

// Particle Constellation in 3D Depth
function DepthParticles({ count = 160 }) {
  const pointsRef = useRef()

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return pos
  }, [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#38bdf8"
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  )
}

// Interactive Scene with Smooth Inertia Drag Orbiting
function InteractiveScene({ mode }) {
  const rootRef = useRef()
  const isDragging = useRef(false)
  const previousPointerPosition = useRef({ x: 0, y: 0 })
  const targetRotation = useRef({ x: 0.15, y: 0.3 })
  const currentRotation = useRef({ x: 0.15, y: 0.3 })

  useFrame((state, delta) => {
    if (!rootRef.current) return

    // Gentle automatic ambient rotation when not dragging
    if (!isDragging.current) {
      targetRotation.current.y += delta * 0.25
      // Mouse pointer parallax tilt
      targetRotation.current.x = THREE.MathUtils.lerp(
        targetRotation.current.x,
        0.15 + state.pointer.y * -0.35,
        0.05
      )
    }

    // Smooth inertia interpolation
    currentRotation.current.x = THREE.MathUtils.lerp(currentRotation.current.x, targetRotation.current.x, 0.08)
    currentRotation.current.y = THREE.MathUtils.lerp(currentRotation.current.y, targetRotation.current.y, 0.08)

    rootRef.current.rotation.x = currentRotation.current.x
    rootRef.current.rotation.y = currentRotation.current.y
  })

  const onPointerDown = (e) => {
    isDragging.current = true
    previousPointerPosition.current = { x: e.clientX, y: e.clientY }
  }

  const onPointerMove = (e) => {
    if (!isDragging.current) return
    const deltaX = e.clientX - previousPointerPosition.current.x
    const deltaY = e.clientY - previousPointerPosition.current.y

    targetRotation.current.y += deltaX * 0.008
    targetRotation.current.x += deltaY * 0.008

    previousPointerPosition.current = { x: e.clientX, y: e.clientY }
  }

  const onPointerUp = () => {
    isDragging.current = false
  }

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-4, -3, 3]} intensity={25} color="#38bdf8" />
      <pointLight position={[4, 4, -3]} intensity={30} color="#818cf8" />

      <DepthParticles count={140} />

      {/* Invisible interaction plane for drag rotation */}
      <mesh
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        visible={false}
      >
        <sphereGeometry args={[10, 16, 16]} />
      </mesh>

      <group ref={rootRef}>
        <QuantumCore mode={mode} />
        <GimbalRings />
        <OrbitalNodes count={8} />
      </group>
    </>
  )
}

export default function Hero3D() {
  const [mode, setMode] = useState('quantum') // 'quantum' | 'wireframe' | 'orbit'

  return (
    <div className="hero-3d-container">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 48 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.75]}
      >
        <InteractiveScene mode={mode} />
      </Canvas>

      {/* HUD Info & Mode Controls */}
      <div className="hero-3d-hud">
        <div className="hud-badge">
          <span className="hud-pulse" />
          <span>WebGL 3D Core · Drag to Rotate 360°</span>
        </div>

        <div className="hud-controls">
          <button
            type="button"
            className={`hud-btn ${mode === 'quantum' ? 'active' : ''}`}
            onClick={() => setMode('quantum')}
            title="Quantum Solid Core"
          >
            Quantum
          </button>
          <button
            type="button"
            className={`hud-btn ${mode === 'wireframe' ? 'active' : ''}`}
            onClick={() => setMode('wireframe')}
            title="Wireframe Mesh"
          >
            Wireframe
          </button>
        </div>
      </div>
    </div>
  )
}
