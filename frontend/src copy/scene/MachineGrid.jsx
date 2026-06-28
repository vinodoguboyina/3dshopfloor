import { useRef, useState, Suspense } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { STATUS_CONFIG, ZONES } from '../data/machineData'

useGLTF.preload('/models/cnc1.glb')

function MachineModel({ type, statusColor }) {
  const { scene } = useGLTF('/models/cnc1.glb')
  const clonedScene = scene.clone()
  
  // Calculate bounding box and auto-scale
  const box = new THREE.Box3().setFromObject(clonedScene)
  const size = box.getSize(new THREE.Vector3())
  const maxDim = Math.max(size.x, size.y, size.z)
  const targetSize = 3.5 // Target size to fit within placeholder
  const scale = targetSize / maxDim
  
  // Center the model
  const center = box.getCenter(new THREE.Vector3())
  clonedScene.position.sub(center)
  
  return <primitive object={clonedScene} scale={[scale, scale, scale]} position={[0, 0.5, 0]} />
}

function AndonTower({ status, x = 0, z = 0 }) {
  const s = STATUS_CONFIG[status]
  const ballRef = useRef()
  const glowRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ballRef.current) {
      ballRef.current.material.emissiveIntensity =
        status === 'maintenance' ? 0.5 + 1.5 * Math.abs(Math.sin(t * 4))
        : status === 'idle'      ? 0.5 + 0.8 * Math.abs(Math.sin(t * 1.5))
        :                          0.9 + 0.4 * Math.sin(t * 2)
    }
    if (glowRef.current) glowRef.current.material.opacity = 0.3 + 0.2 * Math.sin(t * 2)
  })

  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.6, 8]}/>
        <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.7}/>
      </mesh>
      <mesh position={[0, 2.02, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.12, 12]}/>
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={status==='maintenance'?1.5:0.05} roughness={0.2}/>
      </mesh>
      <mesh position={[0, 2.17, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.12, 12]}/>
        <meshStandardMaterial color="#f59e0b" emissive="#d97706" emissiveIntensity={status==='idle'?1.5:0.05} roughness={0.2}/>
      </mesh>
      <mesh ref={ballRef} position={[0, 2.32, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.12, 12]}/>
        <meshStandardMaterial color={s.color} emissive={s.emissive} emissiveIntensity={status==='running'?1.2:0.05} roughness={0.2}/>
      </mesh>
      <mesh position={[0, 2.41, 0]}>
        <cylinderGeometry args={[0.08, 0.05, 0.06, 12]}/>
        <meshStandardMaterial color="#475569" roughness={0.5}/>
      </mesh>
      <mesh ref={glowRef} rotation={[-Math.PI/2,0,0]} position={[0,0.012,0]}>
        <circleGeometry args={[0.5, 24]}/>
        <meshStandardMaterial color={s.color} transparent opacity={0.25} depthWrite={false} side={THREE.DoubleSide}/>
      </mesh>
    </group>
  )
}

function Machine({ id, type, zone, position, status, isSelected, onClick }) {
  const [hovered, setHovered] = useState(false)
  const s = STATUS_CONFIG[status]
  const zoneColor = ZONES[zone]?.color || '#64748b'
  const bodyColor = { running: zoneColor, idle: '#d97706', maintenance: '#dc2626', offline: '#475569' }[status]

  return (
    <group
      position={position}
      onClick={e => { e.stopPropagation(); onClick() }}
      onPointerOver={e => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto' }}
    >
      <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.006,0]} receiveShadow>
        <planeGeometry args={[4.2,4.2]}/>
        <meshStandardMaterial
          color={isSelected ? '#1d4ed8' : hovered ? zoneColor : '#ffffff'}
          transparent opacity={isSelected ? 0.22 : hovered ? 0.15 : 0.1}
          roughness={0.8} depthWrite={false}
        />
      </mesh>
      <mesh position={[0,0.15,0]} castShadow receiveShadow>
        <boxGeometry args={[3.8,0.3,3.8]}/>
        <meshStandardMaterial
          color={isSelected ? '#1e3a5f' : hovered ? `${zoneColor}33` : '#2d3748'}
          roughness={0.6} metalness={0.2}
        />
      </mesh>
      <mesh position={[0,0.32,0]} castShadow>
        <boxGeometry args={[3.6,0.04,3.6]}/>
        <meshStandardMaterial
          color={isSelected ? '#3b82f6' : hovered ? zoneColor : '#4a5568'}
          roughness={0.5} metalness={0.3}
        />
      </mesh>
      {[
        { p:[0,0.35,-1.9],  r:[0,0,0],           s:[3.8,0.08,0.08] },
        { p:[0,0.35, 1.9],  r:[0,0,0],           s:[3.8,0.08,0.08] },
        { p:[-1.9,0.35,0],  r:[0,Math.PI/2,0],   s:[3.8,0.08,0.08] },
        { p:[ 1.9,0.35,0],  r:[0,Math.PI/2,0],   s:[3.8,0.08,0.08] },
      ].map((l,i) => (
        <mesh key={i} position={l.p} rotation={l.r}>
          <boxGeometry args={l.s}/>
          <meshStandardMaterial color={isSelected ? '#60a5fa' : hovered ? zoneColor : '#718096'} roughness={0.4} metalness={0.4}/>
        </mesh>
      ))}
      {isSelected && (
        <>
          <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.022,0]}>
            <ringGeometry args={[2.05,2.3,64]}/>
            <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} transparent opacity={0.8} depthWrite={false}/>
          </mesh>
          <mesh rotation={[-Math.PI/2,0,0]} position={[0,0.018,0]}>
            <ringGeometry args={[2.3,3.0,64]}/>
            <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.6} transparent opacity={0.2} depthWrite={false}/>
          </mesh>
        </>
      )}
      <group position={[0,0.8,0]} scale={[1,1,1]}>
        <Suspense fallback={null}>
          <MachineModel type={type} statusColor={bodyColor}/>
        </Suspense>
      </group>
      <AndonTower status={status} x={1.4} z={-1.4}/>
      <Html position={[0, 3.5, 0]} center distanceFactor={20} zIndexRange={[100,0]} occlude={false}>
        <div style={{
          background: isSelected ? 'rgba(29,78,216,0.95)' : 'rgba(15,23,42,0.85)',
          color: '#ffffff', fontSize: 10, fontWeight: 700,
          fontFamily: "'Inter',system-ui,sans-serif",
          padding: '3px 8px 2px', borderRadius: 4, letterSpacing: '0.06em',
          whiteSpace: 'nowrap',
          boxShadow: isSelected ? '0 0 16px rgba(59,130,246,0.9),0 2px 8px rgba(0,0,0,0.5)' : '0 2px 8px rgba(0,0,0,0.4)',
          border: isSelected ? '1px solid #60a5fa' : `1px solid ${zoneColor}44`,
          userSelect: 'none', pointerEvents: 'none',
          display: 'flex', alignItems: 'center', gap: 5,
        }}>
          <span style={{ width:6,height:6,borderRadius:'50%',background:s.color,display:'inline-block',flexShrink:0,boxShadow:`0 0 5px ${s.color}` }}/>
          {id}
        </div>
      </Html>
    </group>
  )
}

function ZoneLabel({ x, z, zone }) {
  const cfg = ZONES[zone]
  return (
    <Html position={[x, 0.5, z]} center distanceFactor={40} zIndexRange={[50,0]}>
      <div style={{
        color: cfg.color, fontSize: 9, fontWeight: 800,
        fontFamily: "'Inter',system-ui,sans-serif",
        letterSpacing: '0.12em', textTransform: 'uppercase',
        opacity: 0.7, userSelect: 'none', pointerEvents: 'none',
        whiteSpace: 'nowrap', textShadow: `0 0 12px ${cfg.color}66`,
      }}>
        {cfg.label}
      </div>
    </Html>
  )
}

export default function MachineGrid({ machines, selected, onSelect }) {
  return (
    <group>
      <ZoneLabel x={28}  z={-14} zone="CNC"/>
      <ZoneLabel x={0}   z={10}  zone="ASSEMBLY"/>
      <ZoneLabel x={-24} z={-6}  zone="FABRICATION"/>
      <ZoneLabel x={-18} z={-21} zone="INSPECTION"/>
      <ZoneLabel x={-2}  z={-30} zone="STORAGE"/>
      {machines.map(m => (
        <Machine key={m.id} {...m} isSelected={selected === m.id} onClick={() => onSelect(m.id)}/>
      ))}
    </group>
  )
}