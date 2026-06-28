// ─── ShopFloor.jsx ───────────────────────────────────────────────────────────
// Full-screen 3D shop floor — no sidebars, no KPI cards
// Matches the CMTI CMF WORKSHOP reference image style

import { Suspense, useState, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'
import FactoryScene from '../scene/FactoryScene'
import MachineGrid  from '../scene/MachineGrid'
import { MACHINES } from '../data/machineData'

export default function ShopFloor() {
  const [selected, setSelected] = useState(null)

  const handleSelect = useCallback((id) => {
    setSelected(prev => prev === id ? null : id)
  }, [])

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      overflow: 'hidden',
      position: 'relative',
      background: '#c8ced8',
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>

      {/* ── FULL-SCREEN 3D CANVAS ── */}
      <Canvas
        shadows
        camera={{ position: [0, 2, 25], fov: 60 }}
        style={{ width: '100%', height: '100%' }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
      >
        <Suspense fallback={
          <Html center>
            <div style={{
              background: 'rgba(15,23,42,0.85)',
              color: '#fff',
              padding: '16px 28px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.04em',
            }}>
              Loading 3D Shop Floor…
            </div>
          </Html>
        }>
          <FactoryScene />
          <MachineGrid
            machines={MACHINES}
            selected={selected}
            onSelect={handleSelect}
          />
          <OrbitControls
            makeDefault
            enablePan
            enableZoom
            enableRotate
            mouseButtons={{
              LEFT:   THREE.MOUSE.ROTATE,
              MIDDLE: THREE.MOUSE.DOLLY,
              RIGHT:  THREE.MOUSE.PAN,
            }}
            maxPolarAngle={Math.PI / 2.05}
            minDistance={20}
            maxDistance={150}
            target={[0, 0, 0]}
          />
        </Suspense>
      </Canvas>

      {/* ── TOP-LEFT OVERLAY: company name + subtitle ── */}
      <div style={{
        position: 'absolute',
        top: 16,
        left: 16,
        background: 'rgba(15,23,42,0.82)',
        backdropFilter: 'blur(6px)',
        borderRadius: 10,
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        border: '1px solid rgba(255,255,255,0.1)',
      }}>
        {/* Icon */}
        <div style={{
          width: 38, height: 38, borderRadius: 8,
          background: 'rgba(59,130,246,0.9)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
          </svg>
        </div>
        <div>
          <div style={{ color: '#ffffff', fontSize: 15, fontWeight: 700, letterSpacing: '0.04em', lineHeight: 1.2 }}>
            CMTI CMF WORKSHOP
          </div>
          <div style={{ color: '#94a3b8', fontSize: 11, fontWeight: 500, marginTop: 2, letterSpacing: '0.06em' }}>
            3D Shopfloor Digital Twin
          </div>
        </div>
      </div>

      {/* ── TOP-RIGHT OVERLAY: controls hint (matches reference) ── */}
      <div style={{
        position: 'absolute',
        top: 16,
        right: 16,
        background: 'rgba(15,23,42,0.75)',
        backdropFilter: 'blur(6px)',
        borderRadius: 10,
        padding: '10px 16px',
        border: '1px solid rgba(255,255,255,0.08)',
      }}>
        {[
          { icon: '🖱', label: 'Rotate' },
          { icon: '✥',  label: 'Pan'    },
          { icon: '⊕',  label: 'Zoom'   },
        ].map(({ icon, label }) => (
          <div key={label} style={{
            display: 'flex', alignItems: 'center', gap: 8,
            color: '#e2e8f0', fontSize: 12, fontWeight: 500,
            marginBottom: 5, lineHeight: 1,
          }}>
            <span style={{ fontSize: 14, opacity: 0.7 }}>{icon}</span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* ── BOTTOM BAR: interaction hints (matches reference) ── */}
      <div style={{
        position: 'absolute',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(15,23,42,0.80)',
        backdropFilter: 'blur(6px)',
        borderRadius: 8,
        padding: '8px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        border: '1px solid rgba(255,255,255,0.08)',
        whiteSpace: 'nowrap',
      }}>
        {[
          'Left Click: Select Machine',
          'Scroll: Zoom',
          'Right Click: Pan',
          'R: Reset View',
        ].map((hint, i, arr) => (
          <span key={hint} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ color: '#e2e8f0', fontSize: 12, fontWeight: 500 }}>{hint}</span>
            {i < arr.length - 1 && (
              <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: 16 }}>•</span>
            )}
          </span>
        ))}
      </div>

      {/* ── SELECTED MACHINE TOOLTIP (minimal, bottom-right) ── */}
      {selected && (
        <div style={{
          position: 'absolute',
          bottom: 60,
          right: 20,
          background: 'rgba(15,23,42,0.90)',
          backdropFilter: 'blur(8px)',
          borderRadius: 10,
          padding: '12px 18px',
          border: '1px solid rgba(59,130,246,0.5)',
          color: '#e2e8f0',
          minWidth: 160,
        }}>
          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, letterSpacing: '0.08em', marginBottom: 4 }}>
            SELECTED
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>
            {selected}
          </div>
          <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>
            {MACHINES.find(m => m.id === selected)?.type} Machine
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
            {(() => {
              const m = MACHINES.find(x => x.id === selected)
              if (!m) return null
              const colors = { running: '#22c55e', idle: '#f59e0b', maintenance: '#ef4444', offline: '#64748b' }
              const labels = { running: 'Running', idle: 'Idle', maintenance: 'Maintenance', offline: 'Offline' }
              return (
                <>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: colors[m.status] }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: colors[m.status] }}>{labels[m.status]}</span>
                </>
              )
            })()}
          </div>
        </div>
      )}
    </div>
  )
}