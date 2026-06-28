export const STATUS_CONFIG = {
  running:     { color: '#22c55e', emissive: '#16a34a', label: 'Running',     hex: '#22c55e' },
  idle:        { color: '#f59e0b', emissive: '#d97706', label: 'Idle',        hex: '#f59e0b' },
  maintenance: { color: '#ef4444', emissive: '#dc2626', label: 'Maintenance', hex: '#ef4444' },
  offline:     { color: '#64748b', emissive: '#475569', label: 'Offline',     hex: '#64748b' },
}

export const ZONES = {
  ASSEMBLY:    { label: 'Assembly Zone',        color: '#3b82f6', bg: 'rgba(59,130,246,0.08)' },
  CNC:         { label: 'CNC Machining',        color: '#8b5cf6', bg: 'rgba(139,92,246,0.08)' },
  INSPECTION:  { label: 'Quality Inspection',   color: '#06b6d4', bg: 'rgba(6,182,212,0.08)'  },
  FABRICATION: { label: 'Fabrication',          color: '#f97316', bg: 'rgba(249,115,22,0.08)' },
  STORAGE:     { label: 'Raw Material Storage', color: '#84cc16', bg: 'rgba(132,204,22,0.08)' },
}

export const MACHINE_TYPES = {
  CNC_LATHE:    'cnc_lathe',
  DRILL_PRESS:  'drill_press',
  MILLING:      'milling',
  BENCH:        'bench',
  WORKSTATION:  'workstation',
  INSPECTION:   'inspection',
  STORAGE_RACK: 'storage_rack',
}

const S = ['running','running','running','idle','maintenance','running','running','idle']
const rs = (i) => S[i % S.length]

const CNC_MACHINES = [
  { id: 'CNC-01', type: MACHINE_TYPES.CNC_LATHE,   zone: 'CNC', position: [22,0,-18], status: 'running'     },
  { id: 'CNC-02', type: MACHINE_TYPES.CNC_LATHE,   zone: 'CNC', position: [28,0,-18], status: 'running'     },
  { id: 'CNC-03', type: MACHINE_TYPES.CNC_LATHE,   zone: 'CNC', position: [34,0,-18], status: 'idle'        },
  { id: 'CNC-04', type: MACHINE_TYPES.MILLING,      zone: 'CNC', position: [22,0,-10], status: 'running'     },
  { id: 'CNC-05', type: MACHINE_TYPES.MILLING,      zone: 'CNC', position: [28,0,-10], status: 'maintenance' },
  { id: 'CNC-06', type: MACHINE_TYPES.MILLING,      zone: 'CNC', position: [34,0,-10], status: 'running'     },
  { id: 'CNC-07', type: MACHINE_TYPES.DRILL_PRESS,  zone: 'CNC', position: [22,0, -2], status: 'running'     },
  { id: 'CNC-08', type: MACHINE_TYPES.DRILL_PRESS,  zone: 'CNC', position: [28,0, -2], status: 'idle'        },
  { id: 'CNC-09', type: MACHINE_TYPES.DRILL_PRESS,  zone: 'CNC', position: [34,0, -2], status: 'running'     },
]

const ASSEMBLY_MACHINES = Array.from({ length: 24 }, (_, i) => {
  const col = i % 6
  const row = Math.floor(i / 6)
  return {
    id: `ASM-${String(i+1).padStart(2,'0')}`,
    type: MACHINE_TYPES.BENCH,
    zone: 'ASSEMBLY',
    position: [-12 + col * 5.5, 0, -8 + row * 6],
    status: rs(i),
  }
})

const FABRICATION_MACHINES = [
  { id: 'FAB-01', type: MACHINE_TYPES.DRILL_PRESS, zone: 'FABRICATION', position: [-28,0,-14], status: 'running'     },
  { id: 'FAB-02', type: MACHINE_TYPES.DRILL_PRESS, zone: 'FABRICATION', position: [-22,0,-14], status: 'running'     },
  { id: 'FAB-03', type: MACHINE_TYPES.DRILL_PRESS, zone: 'FABRICATION', position: [-28,0, -6], status: 'idle'        },
  { id: 'FAB-04', type: MACHINE_TYPES.DRILL_PRESS, zone: 'FABRICATION', position: [-22,0, -6], status: 'maintenance' },
  { id: 'FAB-05', type: MACHINE_TYPES.MILLING,      zone: 'FABRICATION', position: [-28,0,  2], status: 'running'     },
  { id: 'FAB-06', type: MACHINE_TYPES.MILLING,      zone: 'FABRICATION', position: [-22,0,  2], status: 'running'     },
]

const INSPECTION_MACHINES = Array.from({ length: 12 }, (_, i) => {
  const col = i % 4
  const row = Math.floor(i / 4)
  return {
    id: `QC-${String(i+1).padStart(2,'0')}`,
    type: MACHINE_TYPES.WORKSTATION,
    zone: 'INSPECTION',
    position: [-32 + col * 6, 0, -28 + row * 5],
    status: rs(i + 3),
  }
})

const STORAGE_RACKS = Array.from({ length: 8 }, (_, i) => ({
  id: `STR-${String(i+1).padStart(2,'0')}`,
  type: MACHINE_TYPES.STORAGE_RACK,
  zone: 'STORAGE',
  position: [-30 + i * 8, 0, -30],
  status: 'running',
}))

export const MACHINES = [
  ...CNC_MACHINES,
  ...ASSEMBLY_MACHINES,
  ...FABRICATION_MACHINES,
  ...INSPECTION_MACHINES,
  ...STORAGE_RACKS,
]

export const ZONE_BOUNDS = [
  { zone: 'CNC',         x: 22,  z: -14, w: 18, d: 22 },
  { zone: 'ASSEMBLY',    x: -9,  z:  2,  w: 38, d: 28 },
  { zone: 'FABRICATION', x: -24, z: -6,  w: 12, d: 22 },
  { zone: 'INSPECTION',  x: -26, z: -21, w: 24, d: 14 },
  { zone: 'STORAGE',     x: -10, z: -28, w: 60, d:  6 },
]