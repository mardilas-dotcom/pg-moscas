/**
 * Miniaturas de las tarjetas del portal.
 *
 * En bar.utoronto.ca cada herramienta se anuncia con una captura. Aquí se dibujan
 * esquemas SVG en lugar de capturas: pesan nada, escalan y no envejecen cuando la
 * herramienta cambia de aspecto.
 */

const TRAZO = '#5a9e72'
const ACENTO = '#b8d94a'
const TENUE = 'rgba(90,158,114,0.35)'

function Lienzo({ children }) {
  return (
    <svg className="tarjeta-miniatura" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {children}
    </svg>
  )
}

const dibujos = {
  // Anillo de etapas con el núcleo — el ciclo
  ciclo: (
    <>
      <circle cx="100" cy="50" r="30" fill="none" stroke={TENUE} strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="100" cy="50" r="12" fill="rgba(45,92,66,0.5)" stroke={ACENTO} strokeWidth="1" />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = ((a - 90) * Math.PI) / 180
        return (
          <circle key={a} cx={100 + 30 * Math.cos(r)} cy={50 + 30 * Math.sin(r)} r="7" fill="#2d5c42" stroke={ACENTO} strokeWidth="1.2" />
        )
      })}
    </>
  ),

  // Escalera de niveles + panel — MSNDatos
  msndatos: (
    <>
      <rect x="14" y="16" width="26" height="68" rx="4" fill="rgba(45,92,66,0.4)" stroke={TENUE} />
      {[24, 38, 52, 66].map((y, i) => (
        <rect key={y} x="20" y={y} width="14" height="9" rx="2" fill={i === 1 ? ACENTO : TENUE} />
      ))}
      <rect x="48" y="16" width="138" height="68" rx="4" fill="rgba(15,34,24,0.6)" stroke={TENUE} />
      <circle cx="104" cy="50" r="22" fill="none" stroke={TENUE} strokeWidth="1.5" strokeDasharray="3 3" />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = ((a - 90) * Math.PI) / 180
        return <circle key={a} cx={104 + 22 * Math.cos(r)} cy={50 + 22 * Math.sin(r)} r="5" fill={ACENTO} opacity="0.8" />
      })}
      <rect x="152" y="28" width="26" height="6" rx="3" fill={ACENTO} opacity="0.5" />
      <rect x="152" y="40" width="26" height="4" rx="2" fill={TENUE} />
      <rect x="152" y="50" width="20" height="4" rx="2" fill={TENUE} />
    </>
  ),

  // Silueta segmentada — anatomía
  anatomia: (
    <>
      <ellipse cx="62" cy="50" rx="13" ry="11" fill="#2d5c42" stroke={ACENTO} strokeWidth="1.2" />
      {[86, 106, 126].map((x, i) => (
        <ellipse key={x} cx={x} cy="50" rx="11" ry="13" fill="rgba(45,92,66,0.55)" stroke={TENUE} strokeWidth="1.2" opacity={1 - i * 0.12} />
      ))}
      <ellipse cx="146" cy="50" rx="9" ry="10" fill="rgba(45,92,66,0.35)" stroke={TENUE} strokeWidth="1.2" />
      <line x1="62" y1="30" x2="62" y2="20" stroke={ACENTO} strokeWidth="1" />
      <line x1="106" y1="30" x2="106" y2="20" stroke={ACENTO} strokeWidth="1" />
      <line x1="146" y1="33" x2="146" y2="20" stroke={ACENTO} strokeWidth="1" />
    </>
  ),

  // Bandejas apiladas y rampa — criadero
  criadero: (
    <>
      <rect x="22" y="58" width="52" height="24" rx="3" fill="rgba(45,92,66,0.5)" stroke={TENUE} />
      <rect x="22" y="44" width="52" height="12" rx="3" fill="rgba(45,92,66,0.3)" stroke={TENUE} />
      <path d="M 78 80 L 126 46" stroke={ACENTO} strokeWidth="2.5" fill="none" />
      <rect x="128" y="40" width="46" height="42" rx="3" fill="rgba(15,34,24,0.7)" stroke={TENUE} />
      {[52, 62, 72].map((y) => (
        <ellipse key={y} cx="151" cy={y} rx="12" ry="3.5" fill={ACENTO} opacity="0.4" />
      ))}
      <circle cx="96" cy="66" r="3" fill={ACENTO} />
      <circle cx="108" cy="58" r="3" fill={ACENTO} />
    </>
  ),

  // Grafo de nodos — red de interacciones
  red: (
    <>
      <line x1="100" y1="50" x2="52" y2="28" stroke={TENUE} strokeWidth="1.2" />
      <line x1="100" y1="50" x2="52" y2="74" stroke={TENUE} strokeWidth="1.2" />
      <line x1="100" y1="50" x2="150" y2="30" stroke={TENUE} strokeWidth="1.2" />
      <line x1="100" y1="50" x2="150" y2="72" stroke={TENUE} strokeWidth="1.2" />
      <line x1="100" y1="50" x2="100" y2="18" stroke={TENUE} strokeWidth="1.2" />
      <circle cx="100" cy="50" r="11" fill={ACENTO} />
      {[
        [52, 28],
        [52, 74],
        [150, 30],
        [150, 72],
        [100, 18],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6.5" fill="#2d5c42" stroke={TRAZO} strokeWidth="1.2" />
      ))}
    </>
  ),

  // Cadena molecular
  molecula: (
    <>
      <path d="M 40 62 L 66 42 L 92 62 L 118 42 L 144 62 L 168 46" fill="none" stroke={TENUE} strokeWidth="2" />
      {[
        [40, 62],
        [66, 42],
        [92, 62],
        [118, 42],
        [144, 62],
        [168, 46],
      ].map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i % 2 === 0 ? 7 : 5.5} fill={i % 2 === 0 ? ACENTO : '#2d5c42'} stroke={TRAZO} strokeWidth="1" />
      ))}
    </>
  ),

  // Mapa esquemático — distribución
  mundo: (
    <>
      <ellipse cx="100" cy="50" rx="72" ry="34" fill="rgba(45,92,66,0.25)" stroke={TENUE} />
      <line x1="28" y1="50" x2="172" y2="50" stroke={TENUE} strokeWidth="1" strokeDasharray="3 3" />
      {[
        [58, 58],
        [72, 46],
        [104, 56],
        [130, 48],
        [146, 60],
      ].map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={7 - i * 0.6} fill={ACENTO} opacity={0.85 - i * 0.1} />
      ))}
    </>
  ),

  // Ficha / tabla de datos
  ficha: (
    <>
      <rect x="44" y="16" width="112" height="68" rx="4" fill="rgba(15,34,24,0.6)" stroke={TENUE} />
      <rect x="56" y="28" width="46" height="6" rx="3" fill={ACENTO} opacity="0.7" />
      {[44, 54, 64, 74].map((y) => (
        <g key={y}>
          <rect x="56" y={y} width="34" height="4" rx="2" fill={TENUE} />
          <rect x="98" y={y} width="46" height="4" rx="2" fill="rgba(90,158,114,0.2)" />
        </g>
      ))}
    </>
  ),

  calculadora: (
    <>
      <rect x="60" y="14" width="80" height="72" rx="6" fill="rgba(15,34,24,0.6)" stroke={TENUE} />
      <rect x="70" y="24" width="60" height="16" rx="3" fill="rgba(45,92,66,0.5)" stroke={TENUE} />
      {[48, 62, 76].map((y) =>
        [72, 90, 108].map((x) => <rect key={`${x}-${y}`} x={x} y={y} width="13" height="9" rx="2" fill={TENUE} />),
      )}
      <rect x="126" y="48" width="13" height="23" rx="2" fill={ACENTO} opacity="0.6" />
    </>
  ),

  // Ruta con estaciones
  ruta: (
    <>
      <path d="M 26 74 Q 62 74 70 50 Q 78 26 108 26 Q 140 26 146 50 Q 152 74 176 74" fill="none" stroke={TENUE} strokeWidth="2" strokeDasharray="5 4" />
      {[
        [26, 74],
        [70, 50],
        [126, 26],
        [176, 74],
      ].map(([x, y], i) => (
        <g key={x}>
          <circle cx={x} cy={y} r="9" fill="#2d5c42" stroke={ACENTO} strokeWidth="1.5" />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="9" fill={ACENTO} fontWeight="700">
            {i + 1}
          </text>
        </g>
      ))}
    </>
  ),

  perfiles: (
    <>
      {[
        [58, '#7dd4a0'],
        [100, '#8ab4f8'],
        [142, '#f0b060'],
      ].map(([x, color]) => (
        <g key={x}>
          <circle cx={x} cy="40" r="11" fill="none" stroke={color} strokeWidth="1.8" />
          <path d={`M ${x - 16} 72 Q ${x} 54 ${x + 16} 72`} fill="none" stroke={color} strokeWidth="1.8" />
        </g>
      ))}
    </>
  ),

  pasaporte: (
    <>
      <rect x="62" y="16" width="76" height="68" rx="5" fill="rgba(15,34,24,0.6)" stroke={TENUE} />
      <line x1="80" y1="16" x2="80" y2="84" stroke={TENUE} strokeWidth="1" strokeDasharray="3 3" />
      {[
        [104, 36],
        [126, 36],
        [104, 62],
        [126, 62],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill="none" stroke={ACENTO} strokeWidth="1.3" strokeDasharray="2.5 2.5" />
      ))}
    </>
  ),

  modulos: (
    <>
      {[46, 84, 122].map((x, i) => (
        <rect key={x} x={x} y={26 + i * 6} width="32" height="46" rx="4" fill="rgba(45,92,66,0.4)" stroke={i === 0 ? ACENTO : TENUE} strokeWidth="1.3" />
      ))}
      <text x="62" y="56" textAnchor="middle" fontSize="11" fill={ACENTO} fontWeight="700">
        M1
      </text>
    </>
  ),

  guia: (
    <>
      <path d="M 100 18 L 100 82" stroke={TENUE} strokeWidth="1.5" />
      <path d="M 100 22 Q 72 14 50 22 L 50 70 Q 72 62 100 70 Z" fill="rgba(45,92,66,0.4)" stroke={TENUE} strokeWidth="1.3" />
      <path d="M 100 22 Q 128 14 150 22 L 150 70 Q 128 62 100 70 Z" fill="rgba(45,92,66,0.25)" stroke={TENUE} strokeWidth="1.3" />
      <circle cx="100" cy="46" r="6" fill={ACENTO} opacity="0.7" />
    </>
  ),

  evaluacion: (
    <>
      <rect x="52" y="18" width="96" height="64" rx="4" fill="rgba(15,34,24,0.6)" stroke={TENUE} />
      {[32, 46, 60, 72].map((y, i) => (
        <g key={y}>
          <rect x="64" y={y} width="6" height="6" rx="1.5" fill="none" stroke={i < 3 ? ACENTO : TENUE} strokeWidth="1.2" />
          {i < 3 && <path d={`M 65 ${y + 3} l 2 2 l 3 -4`} fill="none" stroke={ACENTO} strokeWidth="1.3" />}
          <rect x="78" y={y + 1} width={56 - i * 8} height="4" rx="2" fill={TENUE} />
        </g>
      ))}
    </>
  ),

  registro: (
    <>
      <line x1="40" y1="50" x2="160" y2="50" stroke={TENUE} strokeWidth="1.5" />
      {[52, 84, 116, 148].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="50" r="6" fill={i < 2 ? ACENTO : '#2d5c42'} stroke={TRAZO} strokeWidth="1.2" />
          <rect x={x - 14} y={i % 2 ? 62 : 28} width="28" height="5" rx="2.5" fill={TENUE} />
        </g>
      ))}
    </>
  ),
}

export default function Miniatura({ tipo }) {
  return <Lienzo>{dibujos[tipo] ?? dibujos.ficha}</Lienzo>
}
