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

function Mobile() {
  const bars = [30, 52, 38, 66, 48, 76, 58]
  return (
    <g>
      <circle cx="90" cy="60" r="60" fill="#3b82f6" opacity=".07" />
      <circle cx="320" cy="170" r="70" fill="#8b5cf6" opacity=".08" />
      <rect x="140" y="8" width="120" height="216" rx="20" fill="#0b0b16" stroke="rgb(255 255 255 / .22)" strokeWidth="2" />
      <rect x="185" y="14" width="30" height="6" rx="3" fill="rgb(255 255 255 / .15)" />
      <rect x="152" y="32" width="96" height="34" rx="8" fill="rgb(255 255 255 / .05)" />
      <text x="160" y="46" fontSize="6" fill="#94a3b8" fontFamily="monospace">PLANTATION OVERVIEW</text>
      <text x="160" y="60" fontSize="12" fill="#e2e8f0" fontWeight="700" fontFamily="sans-serif">Operations</text>
      <rect x="152" y="74" width="96" height="76" rx="8" fill="rgb(255 255 255 / .05)" />
      {bars.map((h, i) => <rect key={i} x={160 + i * 12.5} y={142 - h * 0.8} width="8" height={h * 0.8} rx="2" fill={i === 5 ? '#8b5cf6' : '#3b82f6'} opacity=".85" />)}
      {[0, 1].map((i) => (
        <g key={i}>
          <rect x={152 + i * 50} y="158" width="46" height="26" rx="6" fill="rgb(255 255 255 / .05)" />
          <rect x={158 + i * 50} y="164" width="20" height="4" rx="2" fill="rgb(255 255 255 / .25)" />
          <rect x={158 + i * 50} y="173" width="30" height="6" rx="2" fill={i ? '#22d3ee' : '#8b5cf6'} />
        </g>
      ))}
      <rect x="152" y="192" width="96" height="22" rx="8" fill="rgb(255 255 255 / .06)" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={168 + i * 21} cy="203" r="4" fill={i === 0 ? '#8b5cf6' : 'rgb(255 255 255 / .2)'} />)}
    </g>
  )
}

const arts = { clusters: Clusters, tracking: Tracking, portal: Portal, mobile: Mobile }

export default function ProjectThumb({ art, className = '' }) {
  const Art = arts[art]
  const id = useId()
  return (
    <svg viewBox="0 0 400 230" role="img" aria-label={`${art} illustration`} className={`h-full w-full ${className}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="vg"><stop offset="0" stopColor="#3b82f6" stopOpacity=".5" /><stop offset="1" stopColor="#3b82f6" stopOpacity="0" /></radialGradient>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0f1024" /><stop offset="1" stopColor="#1b1040" /></linearGradient>
      </defs>
      <rect width="400" height="230" fill={`url(#${id})`} />
      <Art />
    </svg>
  )
}
