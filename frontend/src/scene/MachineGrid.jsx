// ─── MachineGrid.jsx ─────────────────────────────────────────────────────────
import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Html, useGLTF } from '@react-three/drei'
import { STATUS_CONFIG } from '../data/machineData'

// Pulsing status andon light (tower light on machine top)
function AndonLight({ color, emissive }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current)
      ref.current.material.emissiveIntensity = 0.7 + 0.5 * Math.sin(clock.elapsedTime * 2.5)
  })
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <sphereGeometry args={[0.12, 12, 12]} />
      <meshStandardMaterial
        color={color}
        emissive={emissive}
        emissiveIntensity={1}
        roughness={0.1}
        metalness={0.1}
      />
    </mesh>
  )
}

// Individual machine with GLB model + cell + label
function Machine({ id, position, status, isSelected, onClick }) {
  const [hovered, setHovered] = useState(false)
  const s = STATUS_CONFIG[status]
  const { scene } = useGLTF('/src/assets/models/cnc1.glb')

  return (
    <group
      position={position}
      onClick={(e) => { e.stopPropagation(); onClick() }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
    >
      {/* White cell border (like the reference image white squares on floor) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[6.2, 6.2]} />
        <meshStandardMaterial
          color={isSelected ? '#1d4ed8' : '#ffffff'}
          transparent
          opacity={isSelected ? 0.18 : 0.12}
          roughness={1}
          depthWrite={false}
        />
      </mesh>

      {/* White cell outline lines — 4 edges */}
      {[
        { pos: [0, 0.015, -3.1],  rot: [0, 0, 0],          size: [6.2, 0.015, 0.07] },
        { pos: [0, 0.015,  3.1],  rot: [0, 0, 0],          size: [6.2, 0.015, 0.07] },
        { pos: [-3.1, 0.015, 0],  rot: [0, Math.PI / 2, 0], size: [6.2, 0.015, 0.07] },
        { pos: [ 3.1, 0.015, 0],  rot: [0, Math.PI / 2, 0], size: [6.2, 0.015, 0.07] },
      ].map((l, i) => (
        <mesh key={i} position={l.pos} rotation={l.rot}>
          <boxGeometry args={l.size} />
          <meshStandardMaterial color={isSelected ? '#3b82f6' : '#e2e8f0'} roughness={0.8} />
        </mesh>
      ))}

      {/* Blue glow ring when selected */}
      {isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[2.8, 3.1, 64]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.5} transparent opacity={0.6} depthWrite={false} />
        </mesh>
      )}

      {/* GLB machine model */}
      <primitive
        object={scene.clone()}
        position={[0, 0, 0]}
        scale={[0.6, 0.6, 0.6]}
        castShadow
        receiveShadow
      />

      {/* Andon tower pole */}
      <mesh position={[0.8, 2.8, -0.8]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Andon light ball */}
      <group position={[0.8, 3.1, -0.8]}>
        <AndonLight color={s.color} emissive={s.emissive} />
      </group>

      {/* Dark floating label above machine — matches reference image exactly */}
      <Html
        position={[0, 3.8, 0]}
        center
        distanceFactor={18}
        zIndexRange={[100, 0]}
        occlude={false}
      >
        <div style={{
          background: isSelected ? '#1d4ed8' : '#1e293b',
          color: '#ffffff',
          fontSize: 11,
          fontWeight: 700,
          fontFamily: "'Inter', system-ui, sans-serif",
          padding: '3px 9px',
          borderRadius: 5,
          letterSpacing: '0.04em',
          whiteSpace: 'nowrap',
          boxShadow: isSelected
            ? '0 0 12px rgba(59,130,246,0.8), 0 2px 6px rgba(0,0,0,0.4)'
            : '0 2px 6px rgba(0,0,0,0.35)',
          border: isSelected ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.08)',
          userSelect: 'none',
          pointerEvents: 'none',
        }}>
          {id}
        </div>
      </Html>
    </group>
  )
}

export default function MachineGrid({ machines, selected, onSelect }) {
  return (
    <group>
      {machines.map((m) => (
        <Machine
          key={m.id}
          {...m}
          isSelected={selected === m.id}
          onClick={() => onSelect(m.id === selected ? null : m.id)}
        />
      ))}
    </group>
  )
}