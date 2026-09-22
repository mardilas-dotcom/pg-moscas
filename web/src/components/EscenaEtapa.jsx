/**
 * Una escena animada por etapa del ciclo.
 *
 * Cada escena muestra lo que de verdad hace el animal en esa etapa, porque es lo
 * que cuesta entender desde una lámina quieta: los huevos escondidos AL LADO del
 * alimento y no encima, la larva enterrada comiendo, la prepupa que se va
 * caminando, la pupa inmóvil por fuera y revuelta por dentro, el adulto que vuela.
 *
 * Todas comparten el mismo lienzo de 320×190 para que al cambiar de etapa el
 * dibujo no salte de tamaño.
 */

const ANCHO = 320
const ALTO = 190

/** Suelo o sustrato común a varias escenas. */
function Sustrato({ color = '#6B4F2A' }) {
  return (
    <>
      <path
        d={`M0 ${ALTO - 42} Q 80 ${ALTO - 54} 160 ${ALTO - 44} T ${ANCHO} ${ALTO - 48} L ${ANCHO} ${ALTO} L 0 ${ALTO} Z`}
        fill={color}
        opacity="0.28"
      />
      <path
        d={`M0 ${ALTO - 30} Q 90 ${ALTO - 40} 170 ${ALTO - 31} T ${ANCHO} ${ALTO - 34} L ${ANCHO} ${ALTO} L 0 ${ALTO} Z`}
        fill={color}
        opacity="0.45"
      />
    </>
  )
}

/**
 * Larva de perfil, reutilizada en varias escenas.
 *
 * La colocación y la animación van en capas separadas a propósito: una animación
 * CSS de `transform` reemplaza por completo al atributo `transform` del SVG, así
 * que si ambos vivieran en el mismo nodo, la larva se iría al origen al animarse.
 */
function Larva({ x, y, escala = 1, color = '#E8DCC0', borde = '#B9A87E', clase = '', retraso }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <g className={clase} style={retraso ? { animationDelay: retraso } : undefined}>
        <path
        d="M0 0 C 4 -9 16 -12 28 -10 C 42 -8 52 -4 54 0 C 52 4 42 8 28 10 C 16 12 4 9 0 0 Z"
          fill={color}
          stroke={borde}
          strokeWidth="1.4"
        />
        {[10, 19, 28, 37, 45].map((sx) => (
          <path key={sx} d={`M${sx} -10 Q ${sx + 1} 0 ${sx} 10`} stroke={borde} strokeWidth="1" fill="none" opacity="0.7" />
        ))}
        {/* Cabeza pequeña y oscura, como describe el documento */}
        <ellipse cx="53" cy="0" rx="5" ry="4.5" fill="#4A3B22" />
      </g>
    </g>
  )
}

function EscenaHuevo() {
  // Racimo de huevos en una grieta, junto al alimento y no sobre él.
  const huevos = []
  for (let fila = 0; fila < 4; fila++) {
    for (let col = 0; col < 7; col++) {
      huevos.push({
        x: 58 + col * 7 + (fila % 2) * 3.5,
        y: 96 + fila * 6,
        r: fila * 40 + col * 11,
      })
    }
  }

  return (
    <svg className="escena" viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Huevos agrupados en una grieta junto al alimento.">
      <Sustrato />

      {/* La grieta donde pone */}
      <path d="M40 78 L 48 150 L 116 150 L 108 78 Z" fill="#3A2C18" opacity="0.5" />
      <path d="M44 78 L 52 148 L 112 148 L 104 78 Z" fill="#241B0F" opacity="0.55" />

      <g className="huevo-unidad">
        {huevos.map((h) => (
          <ellipse
            key={`${h.x}-${h.y}`}
            cx={h.x}
            cy={h.y}
            rx="3"
            ry="4.6"
            fill="#F6EFD9"
            stroke="#D6C7A0"
            strokeWidth="0.7"
            transform={`rotate(${h.r % 26 - 13} ${h.x} ${h.y})`}
          />
        ))}
      </g>

      {/* El alimento, al lado */}
      <g opacity="0.9">
        <ellipse cx="216" cy="140" rx="48" ry="20" fill="#7E6A3C" opacity="0.55" />
        <path d="M186 136 q 12 -16 26 -4 q 10 -14 24 6 q 12 -6 16 6" fill="#8FA83E" opacity="0.8" />
        <circle cx="240" cy="132" r="9" fill="#C0392B" opacity="0.75" />
        <ellipse cx="200" cy="130" rx="11" ry="7" fill="#D99A1E" opacity="0.7" />
      </g>

      {/* Indicación de que no los pone encima */}
      <path d="M124 104 C 150 96 170 104 182 118" fill="none" stroke="#3E8E41" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" opacity="0.75" />
      <text x="150" y="88" textAnchor="middle" fontSize="11" fill="#3E8E41" fontWeight="700">
        al lado
      </text>
    </svg>
  )
}

function EscenaLarva() {
  return (
    <svg className="escena" viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Larvas enterradas en el alimento, moviéndose y comiendo.">
      <Sustrato />

      {/* Alimento revuelto en el que están metidas */}
      <ellipse cx="160" cy="128" rx="120" ry="40" fill="#7E6A3C" opacity="0.4" />

      {/* Larvas a distintas profundidades, cada una con su propio compás */}
      <Larva x={30} y={152} escala={0.85} clase="larva-cuerpo" />
      <Larva x={118} y={160} escala={1} clase="larva-cuerpo" retraso="-0.4s" />
      <Larva x={196} y={146} escala={0.75} clase="larva-cuerpo" retraso="-0.8s" />
      <Larva x={84} y={126} escala={0.65} color="#EFE6D0" clase="larva-cuerpo" retraso="-1.1s" />
      <Larva x={182} y={112} escala={0.55} color="#EFE6D0" clase="larva-cuerpo" retraso="-0.6s" />

      {/* Trocitos de residuo desapareciendo */}
      <g opacity="0.7">
        <circle cx="66" cy="112" r="5" fill="#C0392B" opacity="0.6" />
        <ellipse cx="240" cy="120" rx="8" ry="5" fill="#8FA83E" opacity="0.7" />
        <ellipse cx="150" cy="104" rx="7" ry="4" fill="#D99A1E" opacity="0.6" />
      </g>

      {/* La luz que evitan */}
      <g opacity="0.5">
        <circle cx="282" cy="34" r="15" fill="#E8C44A" opacity="0.5" />
        {[0, 45, 90, 135].map((a) => (
          <line
            key={a}
            x1={282 + 20 * Math.cos((a * Math.PI) / 180)}
            y1={34 + 20 * Math.sin((a * Math.PI) / 180)}
            x2={282 + 27 * Math.cos((a * Math.PI) / 180)}
            y2={34 + 27 * Math.sin((a * Math.PI) / 180)}
            stroke="#E8C44A"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
      </g>
      <text x="282" y="68" textAnchor="middle" fontSize="10" fill="#1B6FA8" fontWeight="700">
        huyen
      </text>
    </svg>
  )
}

function EscenaPrepupa() {
  return (
    <svg className="escena" viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Una prepupa oscura sale del alimento y se aleja por una rampa.">
      <Sustrato />

      {/* La zona húmeda de la que sale */}
      <ellipse cx="66" cy="140" rx="60" ry="26" fill="#7E6A3C" opacity="0.45" />
      <text x="66" y="180" textAnchor="middle" fontSize="10" fill="#8A7B62" fontWeight="700">
        deja la comida
      </text>

      {/* La rampa de cosecha: aprovecha que la prepupa se va sola */}
      <path d="M110 150 L 248 96" stroke="#8A6A3C" strokeWidth="7" strokeLinecap="round" />
      <path d="M110 150 L 248 96" stroke="#B08A50" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />

      {/* El balde al final */}
      <path d="M252 92 L 300 92 L 294 138 L 258 138 Z" fill="#5B6B63" opacity="0.85" />
      <ellipse cx="276" cy="92" rx="24" ry="6" fill="#48564F" />

      {/* Prepupas migrando, escalonadas. La clase va en un envoltorio sin
          atributo transform, para que la animación no borre la colocación. */}
      <g className="prepupa-migra">
        <Larva x={96} y={148} escala={0.8} color="#6B4F2A" borde="#4A3617" />
      </g>
      <g className="prepupa-migra" style={{ animationDelay: '-1.5s' }}>
        <Larva x={96} y={148} escala={0.8} color="#7A5C33" borde="#4A3617" />
      </g>
      <g className="prepupa-migra" style={{ animationDelay: '-3s' }}>
        <Larva x={96} y={148} escala={0.8} color="#5E441F" borde="#3B2B12" />
      </g>

      <text x="276" y="160" textAnchor="middle" fontSize="10" fill="#6B3FA0" fontWeight="700">
        se cosechan solas
      </text>
    </svg>
  )
}

function EscenaPupa() {
  return (
    <svg className="escena" viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Pupas inmóviles en zona seca, con transformación ocurriendo dentro.">
      {/* Zona seca y resguardada, distinta del sustrato húmedo */}
      <path d={`M0 ${ALTO - 34} L ${ANCHO} ${ALTO - 40} L ${ANCHO} ${ALTO} L 0 ${ALTO} Z`} fill="#C9B894" opacity="0.5" />
      <g opacity="0.3">
        {[24, 68, 132, 196, 260, 296].map((x) => (
          <path key={x} d={`M${x} ${ALTO - 36} l 4 -9 l 4 9`} fill="none" stroke="#8A7B62" strokeWidth="1.5" />
        ))}
      </g>

      {/* Tres pupas quietas. Por fuera no pasa nada. */}
      {[
        { x: 76, y: 132, r: -8 },
        { x: 160, y: 138, r: 4 },
        { x: 244, y: 130, r: -14 },
      ].map((p, i) => (
        <g key={p.x} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
          {/* Lo que ocurre adentro */}
          <ellipse className="pupa-interior" cx="0" cy="0" rx="22" ry="12" fill="#D99A1E" style={{ animationDelay: `${-i * 0.9}s` }} />
          <path
            d="M-30 0 C -28 -13 -14 -17 0 -17 C 16 -17 30 -12 32 0 C 30 12 16 17 0 17 C -14 17 -28 13 -30 0 Z"
            fill="#4A3617"
            stroke="#2E210D"
            strokeWidth="1.6"
            opacity="0.92"
          />
          {[-18, -9, 0, 9, 18].map((sx) => (
            <path key={sx} d={`M${sx} -15 Q ${sx + 1} 0 ${sx} 15`} stroke="#2E210D" strokeWidth="1" fill="none" opacity="0.55" />
          ))}
        </g>
      ))}

      <text x="160" y="46" textAnchor="middle" fontSize="11" fill="#D99A1E" fontWeight="700">
        por fuera, quieta
      </text>
      <text x="160" y="64" textAnchor="middle" fontSize="11" fill="#8A7B62">
        por dentro, se rearma entera
      </text>
    </svg>
  )
}

function EscenaAdulto() {
  return (
    <svg className="escena" viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Dos moscas adultas volando bajo el sol.">
      {/* Sol: los adultos necesitan luz para volar y buscar pareja */}
      <circle cx="270" cy="40" r="20" fill="#E8C44A" opacity="0.45" />
      <circle cx="270" cy="40" r="12" fill="#E8C44A" opacity="0.7" />

      {/* Vegetación baja */}
      <path d={`M0 ${ALTO - 20} Q 60 ${ALTO - 34} 130 ${ALTO - 22} T ${ANCHO} ${ALTO - 26} L ${ANCHO} ${ALTO} L 0 ${ALTO} Z`} fill="#3E8E41" opacity="0.28" />

      {/* Dos adultos en vuelo — el macho intercepta a la hembra */}
      {/* Colocación y animación en capas separadas: una animación CSS de
          `transform` reemplaza al atributo `transform` del SVG. */}
      {[
        { x: 96, y: 104, s: 1, d: '0s' },
        { x: 190, y: 74, s: 0.72, d: '-1.6s' },
      ].map((m) => (
        <g key={m.x} transform={`translate(${m.x} ${m.y}) scale(${m.s})`}>
          <g className="adulto-cuerpo" style={{ animationDelay: m.d }}>
            <g transform="rotate(-18)">
              <g className="ala izquierda">
                <ellipse cx="-22" cy="-6" rx="24" ry="9" fill="#DCE4DF" opacity="0.65" stroke="#A9B7AE" strokeWidth="1" />
              </g>
            </g>
            <g transform="rotate(18)">
              <g className="ala derecha">
                <ellipse cx="22" cy="-6" rx="24" ry="9" fill="#DCE4DF" opacity="0.65" stroke="#A9B7AE" strokeWidth="1" />
              </g>
            </g>
            <ellipse cx="0" cy="12" rx="9" ry="22" fill="#16211b" />
            <ellipse cx="-5" cy="4" rx="3.5" ry="5" fill="#93C01F" opacity="0.7" />
            <ellipse cx="5" cy="4" rx="3.5" ry="5" fill="#93C01F" opacity="0.7" />
            <ellipse cx="0" cy="-10" rx="10" ry="9" fill="#1e2a23" />
            <ellipse cx="0" cy="-20" rx="7" ry="6" fill="#141e19" />
            <path d="M-4 -25 C -9 -33 -14 -37 -20 -39" fill="none" stroke="#141e19" strokeWidth="2" strokeLinecap="round" />
            <path d="M4 -25 C 9 -33 14 -37 20 -39" fill="none" stroke="#141e19" strokeWidth="2" strokeLinecap="round" />
          </g>
        </g>
      ))}

      <text x="160" y="176" textAnchor="middle" fontSize="11" fill="#A82A44" fontWeight="700">
        no come · no pica · no enferma
      </text>
    </svg>
  )
}

const escenas = {
  huevo: EscenaHuevo,
  larva: EscenaLarva,
  prepupa: EscenaPrepupa,
  pupa: EscenaPupa,
  adulto: EscenaAdulto,
}

export default function EscenaEtapa({ etapaId }) {
  const Escena = escenas[etapaId] ?? EscenaHuevo
  return <Escena />
}
