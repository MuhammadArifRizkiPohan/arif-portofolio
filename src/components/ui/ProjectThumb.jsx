import { useId } from 'react'

/** Custom, abstract illustrations used as project thumbnails (no stock imagery). */
const seeded = (n) => { let s = n; return () => ((s = (s * 9301 + 49297) % 233280) / 233280) }

function Clusters() {
  const r = seeded(7)
  const centers = [[90, 80, '#8b5cf6'], [210, 60, '#3b82f6'], [170, 140, '#22d3ee'], [290, 125, '#e879f9']]
  const pts = centers.flatMap(([cx, cy, col]) => Array.from({ length: 22 }, () => [cx + (r() - 0.5) * 70, cy + (r() - 0.5) * 55, col]))
  return (
    <g>
      <rect x="20" y="20" width="360" height="190" rx="10" fill="rgb(255 255 255 / .03)" stroke="rgb(255 255 255 / .1)" />
      <text x="34" y="40" fontSize="10" fill="#94a3b8" fontFamily="monospace">RFM · k = 4</text>
      {[0, 1, 2, 3].map((i) => <line key={i} x1="20" x2="380" y1={60 + i * 40} y2={60 + i * 40} stroke="rgb(255 255 255 / .05)" />)}
      {centers.map(([cx, cy, col], i) => <circle key={i} cx={cx} cy={cy} r="46" fill={col} opacity=".1" stroke={col} strokeOpacity=".4" strokeDasharray="3 4" />)}
      {pts.map(([x, y, col], i) => <circle key={i} cx={x} cy={y} r="3" fill={col} opacity=".9" />)}
      {[...Array(5)].map((_, i) => <rect key={i} x={318 + i * 12} y={180 - [14, 30, 22, 38, 26][i]} width="8" height={[14, 30, 22, 38, 26][i]} rx="2" fill="#8b5cf6" opacity=".7" />)}
    </g>
  )
}

function Tracking() {
  const trails = [
    ['M60 170 C90 150 110 160 140 120 S190 90 230 70', '#3b82f6', [230, 70]],
    ['M80 60 C120 90 130 70 170 110 S250 150 300 140', '#8b5cf6', [300, 140]],
    ['M340 50 C310 80 320 100 280 110 S230 100 210 160', '#22d3ee', [210, 160]],
  ]
  return (
    <g>
      <rect x="20" y="20" width="360" height="190" rx="10" fill="#050510" stroke="rgb(255 255 255 / .12)" />
      <circle cx="200" cy="115" r="95" fill="url(#vg)" opacity=".5" />
      {trails.map(([d, col, [x, y]], i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={col} strokeWidth="2" strokeLinecap="round" opacity=".8" />
          <circle cx={x} cy={y} r="3.5" fill={col} />
          <rect x={x - 16} y={y - 14} width="32" height="28" rx="3" fill="none" stroke={col} strokeWidth="1.5" />
          <rect x={x - 16} y={y - 25} width="46" height="11" rx="2" fill={col} />
          <text x={x - 13} y={y - 16.5} fontSize="7" fill="#fff" fontFamily="monospace">id:{i + 1} .{[91, 87, 94][i]}</text>
        </g>
      ))}
      <text x="34" y="200" fontSize="9" fill="#64748b" fontFamily="monospace">YOLOv11 · ByteTrack vs BoT-SORT</text>
    </g>
  )
}

function Portal() {
  return (
    <g>
      <rect x="30" y="18" width="340" height="196" rx="10" fill="#0d0d1a" stroke="rgb(255 255 255 / .14)" />
      <path d="M30 28a10 10 0 0 1 10-10h320a10 10 0 0 1 10 10v12H30z" fill="rgb(255 255 255 / .06)" />
      {['#f87171', '#fbbf24', '#4ade80'].map((c, i) => <circle key={i} cx={46 + i * 12} cy="29" r="3" fill={c} />)}
      <rect x="120" y="24" width="150" height="10" rx="5" fill="rgb(255 255 255 / .08)" />
      <rect x="30" y="40" width="70" height="174" fill="rgb(255 255 255 / .03)" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="42" y={54 + i * 22} width={i === 1 ? 46 : 38} height="8" rx="4" fill={i === 1 ? '#8b5cf6' : 'rgb(255 255 255 / .14)'} />)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={112 + i * 85} y="52" width="76" height="40" rx="6" fill="rgb(255 255 255 / .05)" stroke="rgb(255 255 255 / .08)" />
          <rect x={120 + i * 85} y="60" width="30" height="5" rx="2.5" fill="rgb(255 255 255 / .2)" />
          <rect x={120 + i * 85} y="72" width="44" height="10" rx="3" fill={['#3b82f6', '#8b5cf6', '#22d3ee'][i]} opacity=".85" />
        </g>
      ))}
      <rect x="112" y="102" width="246" height="102" rx="6" fill="rgb(255 255 255 / .04)" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="122" y={112 + i * 22} width="120" height="7" rx="3.5" fill="rgb(255 255 255 / .14)" />
          <rect x="260" y={112 + i * 22} width="50" height="7" rx="3.5" fill="rgb(255 255 255 / .08)" />
          <rect x="322" y={110 + i * 22} width="28" height="11" rx="5.5" fill={['#22c55e', '#3b82f6', '#22c55e', '#f59e0b'][i]} opacity=".7" />
        </g>
      ))}
    </g>
  )
}

function Finance({ gradId }) {
  const bars = [26, 44, 34, 56, 42, 62, 48]
  return (
    <g>
      <rect x="24" y="18" width="352" height="194" rx="12" fill="#0b0c1a" stroke="rgb(255 255 255 / .12)" />
      {/* Top balance card */}
      <rect x="38" y="32" width="194" height="68" rx="10" fill={`url(#${gradId})`} stroke="rgb(255 255 255 / .14)" />
      <text x="50" y="50" fontSize="8" fill="#cbd5e1" fontFamily="monospace">SISA SALDO · WIB</text>
      <text x="50" y="72" fontSize="16" fill="#ffffff" fontWeight="700" fontFamily="sans-serif">Rp 4.850.000</text>
      <rect x="50" y="82" width="120" height="6" rx="3" fill="rgb(255 255 255 / .2)" />
      <rect x="50" y="82" width="76" height="6" rx="3" fill="#34d399" />

      {/* AI Catat Cepat badge */}
      <rect x="244" y="32" width="118" height="68" rx="10" fill="rgb(139 92 246 / .12)" stroke="rgb(139 92 246 / .35)" />
      <text x="256" y="50" fontSize="8" fill="#c4b5fd" fontFamily="monospace">✦ GEMINI AI</text>
      <rect x="256" y="59" width="90" height="7" rx="3.5" fill="rgb(255 255 255 / .22)" />
      <rect x="256" y="72" width="68" height="7" rx="3.5" fill="rgb(255 255 255 / .14)" />
      <rect x="256" y="85" width="46" height="7" rx="3.5" fill="#8b5cf6" opacity=".85" />

      {/* Donut chart card */}
      <rect x="38" y="110" width="132" height="90" rx="10" fill="rgb(255 255 255 / .04)" stroke="rgb(255 255 255 / .08)" />
      <circle cx="84" cy="155" r="24" fill="none" stroke="#3b82f6" strokeWidth="9" strokeDasharray="65 151" />
      <circle cx="84" cy="155" r="24" fill="none" stroke="#8b5cf6" strokeWidth="9" strokeDasharray="48 151" strokeDashoffset="-65" />
      <circle cx="84" cy="155" r="24" fill="none" stroke="#34d399" strokeWidth="9" strokeDasharray="38 151" strokeDashoffset="-113" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx="122" cy={140 + i * 15} r="3" fill={['#3b82f6', '#8b5cf6', '#34d399'][i]} />
          <rect x="130" y={137 + i * 15} width="28" height="6" rx="3" fill="rgb(255 255 255 / .18)" />
        </g>
      ))}

      {/* Bar chart card */}
      <rect x="180" y="110" width="182" height="90" rx="10" fill="rgb(255 255 255 / .04)" stroke="rgb(255 255 255 / .08)" />
      <text x="192" y="126" fontSize="8" fill="#94a3b8" fontFamily="monospace">TREN PENGELUARAN</text>
      {bars.map((h, i) => (
        <rect key={i} x={196 + i * 22} y={190 - h} width="12" height={h} rx="3" fill={i === 5 ? '#8b5cf6' : '#3b82f6'} opacity=".85" />
      ))}
    </g>
  )
}

function CommandCenter() {
  const prog = [84, 72, 91, 65, 78]
  return (
    <g>
      <rect x="22" y="16" width="356" height="198" rx="10" fill="#090d16" stroke="rgb(255 255 255 / .14)" />
      {/* Top navbar */}
      <path d="M22 26a10 10 0 0 1 10-10h336a10 10 0 0 1 10 10v16H22z" fill="rgb(255 255 255 / .05)" />
      <circle cx="38" cy="29" r="4" fill="#10b981" />
      <text x="48" y="32" fontSize="8" fill="#e2e8f0" fontWeight="700" fontFamily="monospace">PORTAL OPERASIONAL PG-3 · 4,000 HA</text>
      <rect x="306" y="23" width="60" height="12" rx="6" fill="rgb(16 185 129 / .18)" stroke="rgb(16 185 129 / .4)" />
      <text x="315" y="31.5" fontSize="6.5" fill="#34d399" fontFamily="monospace">PostgreSQL</text>

      {/* KPI row */}
      {[
        ['CAPAIAN SIRAM', '#10b981', '82.4%'],
        ['ENGINE AKTIF', '#3b82f6', 'O / S / SP'],
        ['WATER BALANCE', '#22d3ee', 'NORMAL'],
      ].map(([lbl, col, val], i) => (
        <g key={lbl}>
          <rect x={34 + i * 114} y="52" width="104" height="44" rx="7" fill="rgb(255 255 255 / .04)" stroke="rgb(255 255 255 / .09)" />
          <text x={42 + i * 114} y="65" fontSize="6.5" fill="#94a3b8" fontFamily="monospace">{lbl}</text>
          <text x={42 + i * 114} y="85" fontSize="12" fill={col} fontWeight="700" fontFamily="monospace">{val}</text>
        </g>
      ))}

      {/* Left: P1-P5 Irrigation progress */}
      <rect x="34" y="106" width="186" height="96" rx="7" fill="rgb(255 255 255 / .04)" stroke="rgb(255 255 255 / .08)" />
      <text x="44" y="120" fontSize="7" fill="#94a3b8" fontFamily="monospace">MONITOR IRIGASI · P1–P5</text>
      {prog.map((p, i) => (
        <g key={i}>
          <text x="44" y={136 + i * 14} fontSize="7" fill="#cbd5e1" fontFamily="monospace">P{i + 1}</text>
          <rect x="62" y={130 + i * 14} width="144" height="7" rx="3.5" fill="rgb(255 255 255 / .08)" />
          <rect x="62" y={130 + i * 14} width={p * 1.44} height="7" rx="3.5" fill={i === 2 ? '#10b981' : '#3b82f6'} opacity=".85" />
        </g>
      ))}

      {/* Right: Engine & trend sparkline */}
      <rect x="230" y="106" width="136" height="96" rx="7" fill="rgb(255 255 255 / .04)" stroke="rgb(255 255 255 / .08)" />
      <text x="240" y="120" fontSize="7" fill="#94a3b8" fontFamily="monospace">ENGINE &amp; SOLAR</text>
      <path d="M240 176 L262 162 L284 168 L306 144 L328 152 L354 134" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M240 176 L262 162 L284 168 L306 144 L328 152 L354 134 L354 188 L240 188 Z" fill="#10b981" opacity=".12" />
      {['#10b981', '#3b82f6', '#f59e0b', '#f43f5e'].map((c, i) => (
        <circle key={i} cx={246 + i * 14} cy="192" r="3" fill={c} />
      ))}
    </g>
  )
}

const arts = { clusters: Clusters, tracking: Tracking, portal: Portal, finance: Finance, commandcenter: CommandCenter }

export default function ProjectThumb({ art, className = '' }) {
  const Art = arts[art] || Portal
  const id = useId()
  return (
    <svg viewBox="0 0 400 230" role="img" aria-label={`${art} illustration`} className={`h-full w-full ${className}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="vg"><stop offset="0" stopColor="#3b82f6" stopOpacity=".5" /><stop offset="1" stopColor="#3b82f6" stopOpacity="0" /></radialGradient>
        <linearGradient id={`${id}-fg`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2563eb" stopOpacity=".7" /><stop offset="1" stopColor="#7c3aed" stopOpacity=".7" /></linearGradient>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f1024" /><stop offset="1" stopColor="#1b1040" /></linearGradient>
      </defs>
      <rect width="400" height="230" fill={`url(#${id})`} />
      <Art gradId={`${id}-fg`} />
    </svg>
  )
}
