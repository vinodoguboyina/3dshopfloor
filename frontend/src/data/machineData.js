// ─── machineData.js ───────────────────────────────────────────────────────────

export const STATUS_CONFIG = {
  running:     { color: '#22c55e', emissive: '#16a34a', label: 'Running'     },
  idle:        { color: '#f59e0b', emissive: '#d97706', label: 'Idle'        },
  maintenance: { color: '#ef4444', emissive: '#dc2626', label: 'Maintenance' },
  offline:     { color: '#64748b', emissive: '#475569', label: 'Offline'     },
}

const STATUSES = ['running', 'running', 'running', 'idle', 'maintenance']
const rand = () => STATUSES[Math.floor(Math.random() * STATUSES.length)]

// 6 cols × 5 rows = 30 machines, spaced 7 units apart
// matching the image: M01–M30 laid out in a large grid
export const MACHINES = Array.from({ length: 30 }, (_, i) => {
  const col = i % 6
  const row = Math.floor(i / 6)
  return {
    id: `M${String(i + 1).padStart(2, '0')}`,
    type: 'CNC',
    // stagger alternate rows by half-column width like the reference image
    position: [
      col * 7 - 17.5 + (row % 2 === 1 ? 3.5 : 0),
      0,
      row * 7 - 14,
    ],
    status: rand(),
  }
})