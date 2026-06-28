import { useState, useCallback, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html } from '@react-three/drei'
import * as THREE from 'three'
import FactoryScene from '../scene/FactoryScene'
import MachineGrid  from '../scene/MachineGrid'
import { MACHINES, STATUS_CONFIG, ZONES } from '../data/machineData'

function useClock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

function useStats() {
  const counts = { running:0, idle:0, maintenance:0, offline:0 }
  MACHINES.forEach(m => counts[m.status]++)
  return { total: MACHINES.length, ...counts }
}

function StatusPill({ status, count }) {
  const s = STATUS_CONFIG[status]
  return (
    <div style={{ display:'flex',alignItems:'center',gap:7,background:'rgba(255,255,255,0.05)',borderRadius:6,padding:'5px 10px',border:`1px solid ${s.color}33` }}>
      <div style={{ width:8,height:8,borderRadius:'50%',background:s.color,boxShadow:`0 0 6px ${s.color}` }}/>
      <span style={{ color:'#cbd5e1',fontSize:11,fontWeight:600,letterSpacing:'0.04em' }}>{s.label}</span>
      <span style={{ color:s.color,fontSize:12,fontWeight:800,marginLeft:2,fontVariantNumeric:'tabular-nums' }}>{count}</span>
    </div>
  )
}

function ZoneChip({ zoneKey }) {
  const cfg = ZONES[zoneKey]
  const count = MACHINES.filter(m => m.zone === zoneKey).length
  return (
    <div style={{ display:'flex',alignItems:'center',gap:6,padding:'4px 9px',borderRadius:5,background:`${cfg.color}18`,border:`1px solid ${cfg.color}44` }}>
      <div style={{ width:6,height:6,borderRadius:2,background:cfg.color }}/>
      <span style={{ color:'#e2e8f0',fontSize:10,fontWeight:600,letterSpacing:'0.05em' }}>{cfg.label}</span>
      <span style={{ color:cfg.color,fontSize:10,fontWeight:700,marginLeft:1 }}>{count}</span>
    </div>
  )
}

export default function ShopFloor() {
  const [selected, setSelected] = useState(null)
  const [showLegend, setShowLegend] = useState(true)
  const controlsRef = useRef()
  const time = useClock()
  const stats = useStats()

  useEffect(() => {
    const handler = e => { if ((e.key==='r'||e.key==='R') && controlsRef.current) controlsRef.current.reset() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const handleSelect = useCallback(id => setSelected(prev => prev === id ? null : id), [])
  const selectedMachine = MACHINES.find(m => m.id === selected)

  return (
    <div style={{ width:'100vw',height:'100vh',overflow:'hidden',position:'relative',background:'#0d1117',fontFamily:"'Inter',system-ui,sans-serif" }}>

      <Canvas shadows camera={{ position:[0,55,65], fov:45 }}
        style={{ width:'100%',height:'100%' }}
        gl={{ antialias:true,toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:1.1,outputColorSpace:THREE.SRGBColorSpace }}
      >
        <FactoryScene />
        <MachineGrid machines={MACHINES} selected={selected} onSelect={handleSelect}/>
        <OrbitControls ref={controlsRef} makeDefault enablePan enableZoom enableRotate
          mouseButtons={{ LEFT:THREE.MOUSE.ROTATE, MIDDLE:THREE.MOUSE.DOLLY, RIGHT:THREE.MOUSE.PAN }}
          maxPolarAngle={Math.PI/2.1} minDistance={15} maxDistance={160}
          target={[0,0,0]} dampingFactor={0.08} enableDamping
        />
      </Canvas>

      {/* Header */}
      <div style={{ position:'absolute',top:0,left:0,right:0,background:'rgba(13,17,23,0.88)',backdropFilter:'blur(12px)',borderBottom:'1px solid rgba(255,255,255,0.07)',padding:'10px 20px',display:'flex',alignItems:'center',justifyContent:'space-between',zIndex:10 }}>
        <div style={{ display:'flex',alignItems:'center',gap:12 }}>
          <div style={{ width:38,height:38,borderRadius:9,background:'linear-gradient(135deg,#1d4ed8,#3b82f6)',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 0 16px rgba(59,130,246,0.5)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
              <line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
            </svg>
          </div>
          <div>
            <div style={{ color:'#f8fafc',fontSize:15,fontWeight:800,letterSpacing:'0.05em',lineHeight:1.2 }}>CMTI CMF WORKSHOP</div>
            <div style={{ color:'#60a5fa',fontSize:10,fontWeight:600,letterSpacing:'0.1em',marginTop:1 }}>3D SHOPFLOOR DIGITAL TWIN — MES LIVE VIEW</div>
          </div>
        </div>
        <div style={{ display:'flex',alignItems:'center',gap:8 }}>
          <div style={{ color:'#94a3b8',fontSize:10,fontWeight:700,letterSpacing:'0.1em',marginRight:4 }}>
            MACHINES: <span style={{ color:'#f8fafc' }}>{stats.total}</span>
          </div>
          {['running','idle','maintenance','offline'].map(st => <StatusPill key={st} status={st} count={stats[st]}/>)}
        </div>
        <div style={{ display:'flex',alignItems:'center',gap:16 }}>
          <div style={{ textAlign:'right' }}>
            <div style={{ color:'#f8fafc',fontSize:18,fontWeight:800,fontVariantNumeric:'tabular-nums',letterSpacing:'-0.01em',lineHeight:1 }}>
              {time.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}
            </div>
            <div style={{ color:'#64748b',fontSize:10,marginTop:2,letterSpacing:'0.06em' }}>
              {time.toLocaleDateString('en-IN',{weekday:'short',day:'2-digit',month:'short',year:'numeric'})}
            </div>
          </div>
          <div style={{ background:'rgba(34,197,94,0.12)',border:'1px solid rgba(34,197,94,0.35)',borderRadius:8,padding:'6px 14px',textAlign:'center' }}>
            <div style={{ color:'#22c55e',fontSize:17,fontWeight:800,lineHeight:1 }}>{(stats.running/stats.total*100).toFixed(0)}%</div>
            <div style={{ color:'#4ade80',fontSize:9,fontWeight:700,letterSpacing:'0.08em',marginTop:2 }}>OEE</div>
          </div>
        </div>
      </div>

      {/* Zone Legend */}
      <div style={{ position:'absolute',top:70,left:14,background:'rgba(13,17,23,0.82)',backdropFilter:'blur(10px)',borderRadius:10,padding:'12px 14px',border:'1px solid rgba(255,255,255,0.08)',minWidth:158,zIndex:9,opacity:showLegend?1:0,pointerEvents:showLegend?'auto':'none',transition:'opacity 0.2s' }}>
        <div style={{ color:'#94a3b8',fontSize:9,fontWeight:700,letterSpacing:'0.12em',marginBottom:8 }}>PRODUCTION ZONES</div>
        <div style={{ display:'flex',flexDirection:'column',gap:5 }}>
          {Object.keys(ZONES).map(k => <ZoneChip key={k} zoneKey={k}/>)}
        </div>
      </div>
      <button onClick={() => setShowLegend(v=>!v)} style={{ position:'absolute',top:70,left:showLegend?186:14,background:'rgba(13,17,23,0.82)',backdropFilter:'blur(8px)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:6,padding:'5px 10px',color:'#94a3b8',fontSize:11,fontWeight:600,cursor:'pointer',zIndex:10,transition:'left 0.2s' }}>
        {showLegend ? '◀ Hide' : 'Zones ▶'}
      </button>

      {/* Status bar */}
      <div style={{ position:'absolute',bottom:14,left:'50%',transform:'translateX(-50%)',background:'rgba(13,17,23,0.82)',backdropFilter:'blur(10px)',borderRadius:7,padding:'7px 22px',border:'1px solid rgba(255,255,255,0.07)',display:'flex',alignItems:'center',gap:16,whiteSpace:'nowrap',zIndex:9 }}>
        {[['#22c55e','Running',stats.running],['#f59e0b','Idle',stats.idle],['#ef4444','Maintenance',stats.maintenance],['#64748b','Offline',stats.offline]].map(([dot,label,count],i,arr) => (
          <span key={label} style={{ display:'flex',alignItems:'center',gap:14 }}>
            <span style={{ display:'flex',alignItems:'center',gap:6 }}>
              <span style={{ width:7,height:7,borderRadius:'50%',background:dot,display:'inline-block',boxShadow:`0 0 5px ${dot}88` }}/>
              <span style={{ color:'#94a3b8',fontSize:11,fontWeight:500 }}>{label} <span style={{ color:dot,fontWeight:700 }}>{count}</span></span>
            </span>
            {i < arr.length-1 && <span style={{ color:'rgba(255,255,255,0.12)',fontSize:14 }}>|</span>}
          </span>
        ))}
      </div>

      {/* Selected machine panel */}
      {selectedMachine && (() => {
        const s = STATUS_CONFIG[selectedMachine.status]
        const zone = ZONES[selectedMachine.zone]
        return (
          <div style={{ position:'absolute',bottom:60,right:14,background:'rgba(13,17,23,0.95)',backdropFilter:'blur(14px)',borderRadius:12,padding:'16px 20px',border:'1px solid rgba(59,130,246,0.45)',boxShadow:'0 0 30px rgba(59,130,246,0.2),0 4px 24px rgba(0,0,0,0.5)',color:'#e2e8f0',minWidth:220,zIndex:20 }}>
            <button onClick={() => setSelected(null)} style={{ position:'absolute',top:10,right:10,background:'transparent',border:'none',color:'#64748b',fontSize:16,cursor:'pointer',lineHeight:1,padding:0 }}>✕</button>
            <div style={{ fontSize:9,color:'#64748b',fontWeight:700,letterSpacing:'0.12em',marginBottom:6 }}>SELECTED MACHINE</div>
            <div style={{ fontSize:26,fontWeight:900,color:'#f8fafc',letterSpacing:'-0.02em',lineHeight:1 }}>{selectedMachine.id}</div>
            <div style={{ display:'flex',alignItems:'center',gap:8,marginTop:6 }}>
              <div style={{ padding:'2px 8px',borderRadius:4,fontSize:9,fontWeight:700,background:`${zone.color}22`,border:`1px solid ${zone.color}44`,color:zone.color,letterSpacing:'0.08em' }}>{zone.label}</div>
            </div>
            <div style={{ marginTop:12,display:'flex',alignItems:'center',gap:8,padding:'8px 12px',background:`${s.color}18`,borderRadius:8,border:`1px solid ${s.color}44` }}>
              <div style={{ width:10,height:10,borderRadius:'50%',background:s.color,boxShadow:`0 0 8px ${s.color}`,flexShrink:0 }}/>
              <div>
                <div style={{ fontSize:13,fontWeight:700,color:s.color }}>{s.label}</div>
                <div style={{ fontSize:10,color:'#64748b',marginTop:1 }}>{selectedMachine.type.replace(/_/g,' ')}</div>
              </div>
            </div>
            <div style={{ marginTop:12,display:'flex',flexDirection:'column',gap:6 }}>
              {[
                ['Utilisation', selectedMachine.status==='running'?'87%':'0%', '#22c55e'],
                ['Cycle Time',  selectedMachine.status==='running'?'4.2 min':'—', '#60a5fa'],
                ['Parts Today', selectedMachine.status==='running'?'48':'—', '#a78bfa'],
              ].map(([label,value,color]) => (
                <div key={label} style={{ display:'flex',justifyContent:'space-between',alignItems:'center' }}>
                  <span style={{ fontSize:10,color:'#64748b',fontWeight:500 }}>{label}</span>
                  <span style={{ fontSize:12,color,fontWeight:700,fontVariantNumeric:'tabular-nums' }}>{value}</span>
                </div>
              ))}
            </div>
            <button onClick={() => alert(`Wire up MES API for ${selectedMachine.id}`)} style={{ marginTop:14,width:'100%',background:'rgba(59,130,246,0.15)',border:'1px solid rgba(59,130,246,0.4)',borderRadius:7,padding:'7px 0',color:'#60a5fa',fontSize:11,fontWeight:700,letterSpacing:'0.06em',cursor:'pointer' }}>
              VIEW FULL DETAILS →
            </button>
          </div>
        )
      })()}

      <div style={{ position:'absolute',bottom:18,left:18,color:'rgba(255,255,255,0.12)',fontSize:9,fontWeight:700,letterSpacing:'0.1em',pointerEvents:'none' }}>
        CMTI · DIGITAL TWIN MES
      </div>
    </div>
  )
}