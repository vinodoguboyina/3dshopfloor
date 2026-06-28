// ─── FactoryScene.jsx ────────────────────────────────────────────────────────
// Builds the factory hall: floor, walls, windows, ceiling, yellow lanes, props

import * as THREE from 'three'
import { useRef } from 'react'

// Floor dimensions
const FW = 80   // width  (X)
const FD = 70   // depth  (Z)
const WH = 10   // wall height

// Yellow lane line on floor
function LaneLine({ x1, z1, x2, z2, width = 0.22 }) {
  const dx = x2 - x1, dz = z2 - z1
  const len = Math.sqrt(dx * dx + dz * dz)
  const angle = Math.atan2(dx, dz)
  return (
    <mesh position={[(x1 + x2) / 2, 0.018, (z1 + z2) / 2]} rotation={[0, angle, 0]}>
      <boxGeometry args={[width, 0.014, len]} />
      <meshStandardMaterial color="#f5c200" roughness={0.55} emissive="#d4a800" emissiveIntensity={0.25} />
    </mesh>
  )
}

// Zebra crossing stripe (pedestrian walkway markers)
function ZebraStripes({ x, z, count = 5, vertical = false }) {
  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const offset = (i - Math.floor(count / 2)) * 0.55
        return (
          <mesh
            key={i}
            position={vertical ? [x + offset, 0.016, z] : [x, 0.016, z + offset]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={vertical ? [0.3, 1.4] : [1.4, 0.3]} />
            <meshStandardMaterial color="#ffffff" roughness={0.9} transparent opacity={0.55} depthWrite={false} />
          </mesh>
        )
      })}
    </group>
  )
}

// Factory window (bright glowing rectangle embedded in wall)
function Window({ position, rotation, width = 5, height = 2.2 }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Frame */}
      <mesh>
        <boxGeometry args={[width + 0.3, height + 0.3, 0.12]} />
        <meshStandardMaterial color="#c8d0d8" roughness={0.5} />
      </mesh>
      {/* Glass — bright to simulate daylight */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          color="#d0e8f8"
          emissive="#b8d8f0"
          emissiveIntensity={0.8}
          transparent
          opacity={0.75}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Cross divider */}
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[width, 0.06, 0.04]} />
        <meshStandardMaterial color="#a0aab5" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.07]}>
        <boxGeometry args={[0.06, height, 0.04]} />
        <meshStandardMaterial color="#a0aab5" roughness={0.5} />
      </mesh>
    </group>
  )
}

// Large roller shutter / door
function ShutterDoor({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[5.5, 6.5, 0.18]} />
        <meshStandardMaterial color="#b0bac5" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Horizontal slats */}
      {Array.from({ length: 10 }, (_, i) => (
        <mesh key={i} position={[0, -2.8 + i * 0.62, 0.1]}>
          <boxGeometry args={[5.4, 0.05, 0.04]} />
          <meshStandardMaterial color="#8090a0" roughness={0.7} />
        </mesh>
      ))}
    </group>
  )
}

// Bollard (black/yellow safety post)
function Bollard({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.12, 0.14, 1.0, 10]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.3} />
      </mesh>
      {/* yellow stripe */}
      <mesh position={[0, 0.62, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.18, 10]} />
        <meshStandardMaterial color="#f5c200" roughness={0.5} />
      </mesh>
    </group>
  )
}

// Potted plant (decorative, like reference image corners)
function Plant({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.22, 0.18, 0.4, 10]} />
        <meshStandardMaterial color="#7c5a3a" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <sphereGeometry args={[0.45, 10, 10]} />
        <meshStandardMaterial color="#2d6a2d" roughness={0.9} />
      </mesh>
      <mesh position={[0.2, 0.9, 0.1]}>
        <sphereGeometry args={[0.28, 8, 8]} />
        <meshStandardMaterial color="#245e24" roughness={0.9} />
      </mesh>
    </group>
  )
}

// Fire extinguisher
function FireExt({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.9, 10]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} metalness={0.3} />
      </mesh>
      <mesh position={[0, 1.0, 0]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#dc2626" roughness={0.4} metalness={0.3} />
      </mesh>
    </group>
  )
}

export default function FactoryScene() {
  return (
    <group>
      {/* ── LIGHTING ──────────────────────────────────────────── */}
      {/* Bright overhead — mimics the well-lit factory in the image */}
      <ambientLight intensity={2.2} color="#f4f8ff" />
      <directionalLight
        position={[10, 30, 10]}
        intensity={2.5}
        castShadow
        shadow-mapSize={[4096, 4096]}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-camera-left={-60}
        shadow-camera-right={60}
        shadow-camera-top={60}
        shadow-camera-bottom={-60}
        color="#ffffff"
      />
      <directionalLight position={[-20, 20, -20]} intensity={1.0} color="#e8f0ff" />
      {/* Overhead strip lights (point lights simulating fluorescent rows) */}
      {[-20, -8, 4, 16].map((x, i) =>
        [-15, -5, 5, 15].map((z, j) => (
          <pointLight key={`${i}-${j}`} position={[x, 8, z]} intensity={0.4} color="#fff8f0" distance={28} decay={2} />
        ))
      )}

      {/* ── FLOOR ─────────────────────────────────────────────── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[FW, FD]} />
        <meshStandardMaterial color="#c8ced8" roughness={0.55} metalness={0.12} />
      </mesh>
      {/* Subtle floor reflection sheen */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <planeGeometry args={[FW, FD]} />
        <meshStandardMaterial color="#e0e6ee" roughness={0.2} metalness={0.0} transparent opacity={0.18} depthWrite={false} />
      </mesh>

      {/* ── WALLS ─────────────────────────────────────────────── */}
      {/* Back wall (North) */}
      <mesh position={[0, WH / 2, -FD / 2]} receiveShadow>
        <boxGeometry args={[FW, WH, 0.4]} />
        <meshStandardMaterial color="#dde2e8" roughness={0.8} />
      </mesh>
      {/* Front wall (South) */}
      <mesh position={[0, WH / 2, FD / 2]} receiveShadow>
        <boxGeometry args={[FW, WH, 0.4]} />
        <meshStandardMaterial color="#dde2e8" roughness={0.8} />
      </mesh>
      {/* Left wall (West) */}
      <mesh position={[-FW / 2, WH / 2, 0]} receiveShadow>
        <boxGeometry args={[0.4, WH, FD]} />
        <meshStandardMaterial color="#d8dde5" roughness={0.8} />
      </mesh>
      {/* Right wall (East) */}
      <mesh position={[FW / 2, WH / 2, 0]} receiveShadow>
        <boxGeometry args={[0.4, WH, FD]} />
        <meshStandardMaterial color="#d8dde5" roughness={0.8} />
      </mesh>
      {/* Floor-wall skirt (dark base strip) */}
      {[
        { pos: [0, 0.15, -FD / 2 + 0.25],     size: [FW, 0.3, 0.1] },
        { pos: [0, 0.15,  FD / 2 - 0.25],     size: [FW, 0.3, 0.1] },
        { pos: [-FW / 2 + 0.25, 0.15, 0],     size: [0.1, 0.3, FD] },
        { pos: [ FW / 2 - 0.25, 0.15, 0],     size: [0.1, 0.3, FD] },
      ].map((s, i) => (
        <mesh key={i} position={s.pos}>
          <boxGeometry args={s.size} />
          <meshStandardMaterial color="#8090a0" roughness={0.7} />
        </mesh>
      ))}

      {/* ── WINDOWS — back wall (high up, like the image) ─────── */}
      {[-28, -14, 0, 14, 28].map((x, i) => (
        <Window key={i} position={[x, 7.2, -FD / 2 + 0.25]} rotation={[0, 0, 0]} width={6} height={2.0} />
      ))}
      {/* Side wall windows */}
      {[-24, -8, 8, 24].map((z, i) => (
        <Window key={i} position={[-FW / 2 + 0.25, 6.5, z]} rotation={[0, Math.PI / 2, 0]} width={5} height={2.0} />
      ))}
      {[-24, -8, 8, 24].map((z, i) => (
        <Window key={i} position={[FW / 2 - 0.25, 6.5, z]} rotation={[0, -Math.PI / 2, 0]} width={5} height={2.0} />
      ))}

      {/* ── DOORS ─────────────────────────────────────────────── */}
      {/* Back wall centre door */}
      <ShutterDoor position={[0, 3.4, -FD / 2 + 0.22]} rotation={[0, 0, 0]} />
      {/* Side doors */}
      <ShutterDoor position={[-FW / 2 + 0.22, 3.4, 8]}  rotation={[0, Math.PI / 2, 0]} />
      <ShutterDoor position={[ FW / 2 - 0.22, 3.4, 8]}  rotation={[0, -Math.PI / 2, 0]} />

      {/* ── YELLOW LANE LINES ─────────────────────────────────── */}
      {/* Perimeter aisle */}
      <LaneLine x1={-37} z1={-32} x2={37} z2={-32} />
      <LaneLine x1={-37} z1={ 32} x2={37} z2={ 32} />
      <LaneLine x1={-37} z1={-32} x2={-37} z2={32} />
      <LaneLine x1={ 37} z1={-32} x2={ 37} z2={32} />
      {/* Main cross aisles */}
      <LaneLine x1={-37} z1={-18} x2={37} z2={-18} />
      <LaneLine x1={-37} z1={ -4} x2={37} z2={ -4} />
      <LaneLine x1={-37} z1={ 10} x2={37} z2={ 10} />
      <LaneLine x1={-37} z1={ 24} x2={37} z2={ 24} />
      {/* Column aisles */}
      {[-21, -14, -7, 0, 7, 14].map((x, i) => (
        <LaneLine key={i} x1={x} z1={-32} x2={x} z2={32} width={0.18} />
      ))}

      {/* ── ZEBRA PEDESTRIAN CROSSINGS ────────────────────────── */}
      <ZebraStripes x={-33} z={-4}  count={5} vertical />
      <ZebraStripes x={-33} z={ 10} count={5} vertical />
      <ZebraStripes x={ 33} z={-4}  count={5} vertical />
      <ZebraStripes x={ 33} z={ 10} count={5} vertical />

      {/* ── BOLLARDS (black/yellow safety posts) ──────────────── */}
      {[
        [-33, -19], [-33, 11], [33, -19], [33, 11],
        [-33, -5],  [-33, 25], [33, -5],  [33, 25],
        [-20, -33], [0, -33],  [20, -33],
        [-20,  33], [0,  33],  [20,  33],
      ].map(([x, z], i) => <Bollard key={i} position={[x, 0, z]} />)}

      {/* ── PLANTS (corner decoration like reference image) ────── */}
      <Plant position={[-35, 0, -28]} />
      <Plant position={[ 35, 0, -28]} />
      <Plant position={[-35, 0,  28]} />
      <Plant position={[ 35, 0,  28]} />
      <Plant position={[-35, 0,  -2]} />
      <Plant position={[ 35, 0,  -2]} />

      {/* ── FIRE EXTINGUISHERS ────────────────────────────────── */}
      <FireExt position={[-38, 0, -10]} />
      <FireExt position={[ 38, 0, -10]} />
      <FireExt position={[-38, 0,  15]} />
    </group>
  )
}