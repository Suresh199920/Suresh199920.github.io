import type { DiagramKind } from '../../types'

const captions: Record<DiagramKind, string> = {
  'bms-architecture':
    'Three-layer BMS architecture — field devices, DDC controllers and the supervisory layer.',
  'chiller-plant':
    'Simplified chilled-water plant — chiller, condenser loop, cooling tower, pumps and air-side interface.',
  'bacnet-network':
    'BACnet integration path — supervisory workstation, BACnet/IP backbone and MS/TP field controllers.',
}

export function TechnicalDiagram({ kind }: { kind: DiagramKind }) {
  return (
    <figure className="my-7 overflow-hidden rounded-[10px] border border-line/25 bg-[#1a1612] shadow-[6px_6px_0_rgb(var(--accent-2))]">
      <div className="relative">
        <div className="absolute inset-0 blueprint opacity-20" aria-hidden="true" />
        <div className="relative p-4 sm:p-6">
          {kind === 'bms-architecture' ? <BmsDiagram /> : null}
          {kind === 'chiller-plant' ? <ChillerDiagram /> : null}
          {kind === 'bacnet-network' ? <BacnetDiagram /> : null}
        </div>
      </div>
      <figcaption className="border-t border-[#f4efe6]/12 px-4 py-2.5 font-mono text-[10px] leading-4 text-[#c9bda8]">
        {captions[kind]}
      </figcaption>
    </figure>
  )
}

const palette = {
  cyan: '#f0c36a',
  blue: '#e46a4c',
  violet: '#a2b076',
  magenta: '#e0ad58',
  muted: '#b9ad9b',
  line: 'rgba(244,239,230,0.22)',
  panel: 'rgba(244,239,230,0.055)',
}

function Layer({
  y,
  title,
  subtitle,
  accent,
  items,
}: {
  y: number
  title: string
  subtitle: string
  accent: string
  items: string[]
}) {
  const widths = [150, 170, 140, 130]
  let x = 125
  return (
    <g>
      <rect
        x="112"
        y={y}
        width="576"
        height="70"
        rx="10"
        fill={palette.panel}
        stroke={accent}
        strokeOpacity="0.45"
      />
      <text x="128" y={y + 18} fill={accent} fontSize="9" fontWeight="700" letterSpacing="1.5">
        {title}
      </text>
      <text x="128" y={y + 31} fill={palette.muted} fontSize="7.5">
        {subtitle}
      </text>
      {items.map((item, index) => {
        const width = widths[index] ?? 140
        const boxX = x
        x += width + 12
        return (
          <g key={item}>
            <rect
              x={boxX}
              y={y + 40}
              width={width}
              height="20"
              rx="5"
              fill="rgba(244,239,230,0.05)"
              stroke="rgba(244,239,230,0.2)"
            />
            <text
              x={boxX + width / 2}
              y={y + 53.5}
              textAnchor="middle"
              fill={palette.cyan}
              fontSize="7.5"
              fontWeight="500"
            >
              {item}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function BmsDiagram() {
  return (
    <svg
      viewBox="0 0 800 340"
      role="img"
      aria-label={captions['bms-architecture']}
      className="h-auto w-full"
    >
      <defs>
        <marker id="bms-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={palette.blue} />
        </marker>
      </defs>

      <Layer
        y={18}
        title="SUPERVISORY LAYER"
        subtitle="Operator graphics · trends · alarms · reporting"
        accent={palette.violet}
        items={['IBMS workstation', 'BMS server', 'Historians', 'Dashboards']}
      />
      <Layer
        y={118}
        title="CONTROLLER LAYER"
        subtitle="DDC logic · schedules · interlocks · local autonomy"
        accent={palette.blue}
        items={['AHU controller', 'Chiller plant', 'VAV / FCU', 'Meters']}
      />
      <Layer
        y={218}
        title="FIELD LAYER"
        subtitle="Sensors · actuators · valves · drives"
        accent={palette.cyan}
        items={['Temperature', 'Pressure', 'Valves', 'VFDs']}
      />

      <line x1="400" y1="88" x2="400" y2="116" stroke={palette.blue} strokeWidth="1.4" markerEnd="url(#bms-arrow)" />
      <line x1="400" y1="188" x2="400" y2="216" stroke={palette.blue} strokeWidth="1.4" markerEnd="url(#bms-arrow)" />
      <line x1="392" y1="116" x2="392" y2="88" stroke={palette.blue} strokeWidth="1" strokeDasharray="3 3" markerEnd="url(#bms-arrow)" opacity="0.6" />
      <line x1="392" y1="216" x2="392" y2="188" stroke={palette.blue} strokeWidth="1" strokeDasharray="3 3" markerEnd="url(#bms-arrow)" opacity="0.6" />

      <text x="410" y="106" fill={palette.muted} fontSize="7">BACnet / IP, Modbus TCP, APIs</text>
      <text x="410" y="206" fill={palette.muted} fontSize="7">BACnet MS/TP, Modbus RTU, 0–10 V, 4–20 mA</text>

      <text x="40" y="56" fill={palette.violet} fontSize="8" fontWeight="700" letterSpacing="1">MONITOR</text>
      <text x="40" y="70" fill={palette.muted} fontSize="7">Aggregate</text>
      <text x="40" y="152" fill={palette.blue} fontSize="8" fontWeight="700" letterSpacing="1">CONTROL</text>
      <text x="40" y="166" fill={palette.muted} fontSize="7">Decide</text>
      <text x="40" y="252" fill={palette.cyan} fontSize="8" fontWeight="700" letterSpacing="1">MEASURE</text>
      <text x="40" y="266" fill={palette.muted} fontSize="7">Sense &amp; act</text>

      <text x="112" y="324" fill={palette.muted} fontSize="7.5">
        Field truth → controller logic → supervisory visibility. Every layer must remain trustworthy.
      </text>
    </svg>
  )
}

function ChillerDiagram() {
  return (
    <svg
      viewBox="0 0 800 340"
      role="img"
      aria-label={captions['chiller-plant']}
      className="h-auto w-full"
    >
      <defs>
        <marker id="chl-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={palette.blue} />
        </marker>
      </defs>

      <rect x="70" y="120" width="190" height="105" rx="12" fill={palette.panel} stroke={palette.blue} strokeOpacity="0.5" />
      <text x="165" y="150" textAnchor="middle" fill={palette.cyan} fontSize="11" fontWeight="700">CHILLER</text>
      <text x="165" y="168" textAnchor="middle" fill={palette.muted} fontSize="8">Evaporator · Compressor · Condenser</text>
      <rect x="90" y="182" width="150" height="26" rx="6" fill="rgba(244,239,230,0.05)" stroke="rgba(244,239,230,0.2)" />
      <text x="165" y="199" textAnchor="middle" fill={palette.muted} fontSize="8">kW / tonne · approach · load %</text>

      <rect x="575" y="55" width="150" height="75" rx="10" fill={palette.panel} stroke={palette.violet} strokeOpacity="0.5" />
      <text x="650" y="82" textAnchor="middle" fill={palette.violet} fontSize="10" fontWeight="700">COOLING TOWER</text>
      <text x="650" y="99" textAnchor="middle" fill={palette.muted} fontSize="8">Heat rejection</text>
      <text x="650" y="113" textAnchor="middle" fill={palette.muted} fontSize="8">Condenser water loop</text>

      <rect x="575" y="215" width="150" height="85" rx="10" fill={palette.panel} stroke={palette.cyan} strokeOpacity="0.5" />
      <text x="650" y="242" textAnchor="middle" fill={palette.cyan} fontSize="10" fontWeight="700">AHU / AIR SIDE</text>
      <text x="650" y="259" textAnchor="middle" fill={palette.muted} fontSize="8">Coil · valve · fan</text>
      <text x="650" y="273" textAnchor="middle" fill={palette.muted} fontSize="8">Supply air to spaces</text>
      <text x="650" y="289" textAnchor="middle" fill={palette.muted} fontSize="7.5">The plant only cools via the air side.</text>

      <circle cx="355" cy="160" r="16" fill="rgba(228,106,76,0.12)" stroke={palette.blue} strokeOpacity="0.6" />
      <text x="355" y="164" textAnchor="middle" fill={palette.cyan} fontSize="9" fontWeight="700">P1</text>
      <circle cx="500" cy="92" r="16" fill="rgba(228,106,76,0.12)" stroke={palette.blue} strokeOpacity="0.6" />
      <text x="500" y="96" textAnchor="middle" fill={palette.cyan} fontSize="9" fontWeight="700">P2</text>

      <path d="M260 160 H339" stroke={palette.blue} strokeWidth="1.5" markerEnd="url(#chl-arrow)" />
      <path d="M371 160 H560" stroke={palette.blue} strokeWidth="1.5" markerEnd="url(#chl-arrow)" />
      <path d="M575 250 H395 V176" stroke={palette.cyan} strokeWidth="1.5" markerEnd="url(#chl-arrow)" fill="none" />
      <path d="M165 120 V92 H484" stroke={palette.violet} strokeWidth="1.5" markerEnd="url(#chl-arrow)" fill="none" />
      <path d="M575 82 H520" stroke={palette.violet} strokeWidth="1.5" markerEnd="url(#chl-arrow)" fill="none" />

      <text x="295" y="150" fill={palette.muted} fontSize="7.5">chilled water</text>
      <text x="440" y="150" fill={palette.muted} fontSize="7.5">supply</text>
      <text x="440" y="270" fill={palette.muted} fontSize="7.5">return</text>
      <text x="250" y="86" fill={palette.muted} fontSize="7.5">condenser water</text>

      <rect x="70" y="265" width="320" height="46" rx="8" fill="rgba(162,176,118,0.08)" stroke="rgba(162,176,118,0.3)" />
      <text x="85" y="282" fill={palette.violet} fontSize="8" fontWeight="700">CHECK THE INTERFACE</text>
      <text x="85" y="296" fill={palette.muted} fontSize="7.5">delta-T · valve position vs load · minimum flow · sensor drift</text>
    </svg>
  )
}

function BacnetDiagram() {
  return (
    <svg
      viewBox="0 0 800 340"
      role="img"
      aria-label={captions['bacnet-network']}
      className="h-auto w-full"
    >
      <defs>
        <marker id="bac-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={palette.blue} />
        </marker>
      </defs>

      <rect x="290" y="22" width="220" height="62" rx="10" fill={palette.panel} stroke={palette.violet} strokeOpacity="0.5" />
      <text x="400" y="48" textAnchor="middle" fill={palette.violet} fontSize="10" fontWeight="700">BMS WORKSTATION</text>
      <text x="400" y="64" textAnchor="middle" fill={palette.muted} fontSize="8">Alarms · trends · graphics</text>
      <text x="400" y="77" textAnchor="middle" fill={palette.muted} fontSize="7.5">device instance &amp; object mapping</text>

      <rect x="310" y="122" width="180" height="54" rx="8" fill={palette.panel} stroke={palette.blue} strokeOpacity="0.5" />
      <text x="400" y="145" textAnchor="middle" fill={palette.cyan} fontSize="10" fontWeight="700">BACnet/IP ROUTER</text>
      <text x="400" y="161" textAnchor="middle" fill={palette.muted} fontSize="8">UDP 47808 · network numbers</text>

      <line x1="400" y1="84" x2="400" y2="119" stroke={palette.blue} strokeWidth="1.6" markerEnd="url(#bac-arrow)" />

      <line x1="400" y1="176" x2="400" y2="204" stroke={palette.blue} strokeWidth="1.6" markerEnd="url(#bac-arrow)" />
      <line x1="150" y1="240" x2="650" y2="240" stroke={palette.blue} strokeWidth="2" opacity="0.6" />
      <text x="400" y="234" textAnchor="middle" fill={palette.muted} fontSize="8">BACnet MS/TP trunk · baud · termination · bias</text>

      {[
        { x: 70, label: 'DDC 01', sub: 'AHU-1' },
        { x: 235, label: 'DDC 02', sub: 'Chiller' },
        { x: 400, label: 'DDC 03', sub: 'VAVs' },
        { x: 565, label: 'DDC 04', sub: 'Meters' },
      ].map((device) => (
        <g key={device.label}>
          <rect x={device.x} y="260" width="120" height="52" rx="8" fill="rgba(244,239,230,0.05)" stroke="rgba(244,239,230,0.2)" />
          <text x={device.x + 60} y="281" textAnchor="middle" fill={palette.cyan} fontSize="9" fontWeight="700">{device.label}</text>
          <text x={device.x + 60} y="296" textAnchor="middle" fill={palette.muted} fontSize="8">{device.sub}</text>
          <line x1={device.x + 60} y1="240" x2={device.x + 60} y2="257" stroke={palette.blue} strokeWidth="1.2" />
        </g>
      ))}

      <text x="290" y="200" fill={palette.muted} fontSize="7.5">IP backbone</text>
      <text x="70" y="34" fill={palette.muted} fontSize="7.5">Check first:</text>
      <text x="70" y="46" fill={palette.cyan} fontSize="7.5">status-flags</text>
      <text x="70" y="58" fill={palette.muted} fontSize="7.5">reliability</text>
      <text x="70" y="70" fill={palette.muted} fontSize="7.5">duplicate device IDs</text>

      <text x="640" y="34" fill={palette.muted} fontSize="7.5">Trust the data path</text>
      <text x="640" y="46" fill={palette.cyan} fontSize="7.5">before the alarm.</text>
    </svg>
  )
}
