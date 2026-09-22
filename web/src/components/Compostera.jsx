import { bucleCircular } from '../data/mosca.js'

/**
 * La compostera viva — corte de una compostera real, animada, con el patio alrededor.
 *
 * Es el escenario donde el ciclo deja de ser un diagrama y se vuelve una cosa que
 * pasa: moscas que vuelan libres arriba, larvas que se retuercen enterradas en el
 * residuo, prepupas que suben solas por la rampa, una huerta al lado que crece con
 * lo que sale del fondo y una mesa donde eso vuelve a ser comida.
 *
 * Al seleccionar un punto del círculo, la vista se acerca a la zona correspondiente.
 * El acercamiento es un `transform` sobre el grupo entero, con transición CSS; por eso
 * ningún nodo animado lleva su propia colocación en el mismo elemento (ver CLAUDE.md).
 *
 * Lienzo: 1000 × 640. Las zonas de acercamiento viven en data/mosca.js.
 */

const ANCHO = 1000
const ALTO = 640

/* ── Piezas reutilizables ────────────────────────────────────────────── */

/** Larva de perfil. La clase de animación va en un nodo interno, nunca aquí. */
function Larvita({ x, y, escala = 1, giro = 0, retraso = '0s', color = '#EADFC4' }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${giro}) scale(${escala})`}>
      <g className="comp-larva" style={{ animationDelay: retraso }}>
        <path
          d="M0 0 C 3 -6 11 -8 19 -7 C 28 -6 35 -3 36 0 C 35 3 28 6 19 7 C 11 8 3 6 0 0 Z"
          fill={color}
          stroke="#B9A87E"
          strokeWidth="1.1"
        />
        {[7, 13, 19, 25, 31].map((sx) => (
          <path key={sx} d={`M${sx} -6.5 Q ${sx + 0.6} 0 ${sx} 6.5`} stroke="#B9A87E" strokeWidth="0.8" fill="none" opacity="0.65" />
        ))}
        <ellipse cx="35" cy="0" rx="3.4" ry="3" fill="#4A3B22" />
      </g>
    </g>
  )
}

/** Mosca adulta de frente, con alas que baten. */
function MoscaVoladora({ x, y, escala = 1, retraso = '0s', ruta = 'volar-a', duracion = '14s' }) {
  return (
    <g className={`comp-vuelo ${ruta}`} style={{ animationDelay: retraso, animationDuration: duracion }}>
      <g transform={`translate(${x} ${y}) scale(${escala})`}>
        <g className="comp-flote">
          <g transform="rotate(-20)">
            <g className="comp-ala">
              <ellipse cx="-14" cy="-4" rx="15" ry="5.5" fill="#DCE4DF" opacity="0.7" stroke="#A9B7AE" strokeWidth="0.8" />
            </g>
          </g>
          <g transform="rotate(20)">
            <g className="comp-ala der">
              <ellipse cx="14" cy="-4" rx="15" ry="5.5" fill="#DCE4DF" opacity="0.7" stroke="#A9B7AE" strokeWidth="0.8" />
            </g>
          </g>
          <ellipse cx="0" cy="8" rx="5.5" ry="14" fill="#16211b" />
          <ellipse cx="-3" cy="2" rx="2.2" ry="3.2" fill="#93C01F" opacity="0.75" />
          <ellipse cx="3" cy="2" rx="2.2" ry="3.2" fill="#93C01F" opacity="0.75" />
          <ellipse cx="0" cy="-6" rx="6" ry="5.5" fill="#1e2a23" />
          <ellipse cx="0" cy="-13" rx="4.2" ry="3.6" fill="#141e19" />
          <path d="M-2.5 -16 C -6 -21 -9 -24 -13 -25" fill="none" stroke="#141e19" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M2.5 -16 C 6 -21 9 -24 13 -25" fill="none" stroke="#141e19" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>
    </g>
  )
}

/** Trocito de residuo. */
function Resto({ x, y, tipo, giro = 0 }) {
  const formas = {
    cascara: <path d="M-11 0 Q 0 -13 11 0 Q 0 5 -11 0 Z" fill="#8FA83E" stroke="#6E8430" strokeWidth="1" />,
    tomate: (
      <>
        <circle r="8" fill="#C0392B" />
        <path d="M-3 -7 l 3 -3 l 3 3" fill="none" stroke="#3E8E41" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    zanahoria: <path d="M-3 -10 L 3 -10 L 1 10 L -1 10 Z" fill="#D9741E" stroke="#A85714" strokeWidth="1" />,
    hoja: <path d="M0 -9 Q 10 0 0 9 Q -10 0 0 -9 Z" fill="#6E9A3A" stroke="#55772C" strokeWidth="1" />,
    pan: <ellipse rx="9" ry="6" fill="#C9A55E" stroke="#9E7F3F" strokeWidth="1" />,
  }
  return <g transform={`translate(${x} ${y}) rotate(${giro})`}>{formas[tipo] ?? formas.hoja}</g>
}

/* ── La escena ───────────────────────────────────────────────────────── */

export default function Compostera({ zonaId }) {
  const punto = bucleCircular.find((p) => p.id === zonaId)
  const zona = punto?.zona

  // Acercamiento: se centra la zona y se escala hasta llenar el lienzo, con tope
  // para que el acercamiento nunca sea tan fuerte que pierda el contexto.
  //
  // Ojo con la sintaxis: esto es una transformación CSS (va en `style`, para poder
  // animarla con `transition`), no el atributo `transform` del SVG. CSS exige coma y
  // unidades — `translate(10px, 20px)`; con la sintaxis del atributo —
  // `translate(10 20)` — el navegador descarta la regla entera y no pasa nada.
  let transform = 'translate(0px, 0px) scale(1)'
  if (zona) {
    const k = Math.min(ANCHO / zona.w, ALTO / zona.h, 2.6)
    const cx = zona.x + zona.w / 2
    const cy = zona.y + zona.h / 2
    const tx = ANCHO / 2 - cx * k
    const ty = ALTO / 2 - cy * k
    transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${k.toFixed(3)})`
  }

  /** Atenúa lo que no es la zona elegida, para que la mirada caiga donde debe. */
  const foco = (id) => (!zonaId || zonaId === id ? 1 : 0.32)

  return (
    <svg
      className="compostera"
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      role="img"
      aria-label={
        punto
          ? `Compostera en corte, acercada a ${punto.nombre.toLowerCase()}: ${punto.dondeEsta.toLowerCase()}.`
          : 'Compostera en corte con moscas volando, larvas trabajando el residuo, la huerta al lado y la mesa al final.'
      }
    >
      <defs>
        <clipPath id="comp-interior">
          <rect x="112" y="172" width="348" height="368" rx="6" />
        </clipPath>
        <linearGradient id="comp-cielo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef3e4" />
          <stop offset="100%" stopColor="#f5efe2" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={ANCHO} height={ALTO} fill="url(#comp-cielo)" />

      {/* Todo el escenario vive dentro de este grupo, que es el que se acerca */}
      <g className="comp-camara" style={{ transform }}>
        {/* Suelo */}
        <path d={`M0 560 Q 260 548 520 558 T ${ANCHO} 552 L ${ANCHO} ${ALTO} L 0 ${ALTO} Z`} fill="#C9B894" />
        <path d={`M0 572 Q 260 562 520 570 T ${ANCHO} 566 L ${ANCHO} ${ALTO} L 0 ${ALTO} Z`} fill="#B5A078" />

        {/* ── LA COMPOSTERA, EN CORTE ──────────────────────────────── */}
        <g opacity={foco('residuo') === 1 || zonaId === 'larva' || zonaId === 'frass' ? 1 : 0.5}>
          {/* Caja */}
          <rect x="86" y="160" width="400" height="400" rx="10" fill="#8A6A42" />
          <rect x="112" y="172" width="348" height="376" rx="6" fill="#F0E7D4" />

          <g clipPath="url(#comp-interior)">
            {/* Capa de frass, al fondo */}
            <g opacity={foco('frass')}>
              <rect x="112" y="430" width="348" height="118" fill="#6B4F2A" />
              <rect x="112" y="430" width="348" height="14" fill="#7C5E36" />
              {[130, 190, 250, 310, 370, 430].map((x, i) => (
                <ellipse key={x} cx={x} cy={452 + (i % 3) * 22} rx="13" ry="6" fill="#5A4122" opacity="0.6" />
              ))}
            </g>

            {/* Capa de sustrato con larvas */}
            <g opacity={foco('larva')}>
              <rect x="112" y="300" width="348" height="132" fill="#9A8354" />
              <rect x="112" y="300" width="348" height="10" fill="#A8905E" />
              <Larvita x={140} y={330} escala={1} retraso="0s" />
              <Larvita x={240} y={346} escala={1.15} giro={-8} retraso="-0.45s" />
              <Larvita x={350} y={326} escala={0.9} giro={6} retraso="-0.9s" />
              <Larvita x={170} y={380} escala={1.05} giro={5} retraso="-0.25s" color="#E2D5B6" />
              <Larvita x={290} y={392} escala={0.95} giro={-5} retraso="-1.2s" color="#E2D5B6" />
              <Larvita x={380} y={372} escala={0.8} giro={10} retraso="-0.7s" />
              <Larvita x={128} y={414} escala={0.85} giro={-3} retraso="-1.5s" color="#DCCEA9" />
              <Larvita x={300} y={420} escala={0.75} giro={4} retraso="-0.6s" color="#DCCEA9" />
            </g>

            {/* Capa de residuo fresco, arriba */}
            <g opacity={foco('residuo')}>
              <rect x="112" y="200" width="348" height="104" fill="#B8A87C" opacity="0.5" />
              <Resto x={160} y={236} tipo="cascara" giro={-12} />
              <Resto x={228} y={222} tipo="tomate" />
              <Resto x={292} y={240} tipo="zanahoria" giro={22} />
              <Resto x={360} y={226} tipo="hoja" giro={-30} />
              <Resto x={420} y={244} tipo="pan" giro={8} />
              <Resto x={196} y={272} tipo="hoja" giro={40} />
              <Resto x={332} y={276} tipo="cascara" giro={16} />
              <Resto x={262} y={286} tipo="pan" giro={-14} />
              {/* Cáscaras que van cayendo desde arriba */}
              <g className="comp-cae">
                <Resto x={250} y={150} tipo="cascara" giro={30} />
              </g>
              <g className="comp-cae" style={{ animationDelay: '-2.6s' }}>
                <Resto x={330} y={150} tipo="hoja" giro={-20} />
              </g>
            </g>

            {/* Vapor: la masa se calienta sola */}
            <g opacity={foco('larva')}>
              {[180, 270, 380].map((x, i) => (
                <path
                  key={x}
                  className="comp-vapor"
                  style={{ animationDelay: `${-i * 1.8}s` }}
                  d={`M${x} 300 q -8 -20 2 -36 q 10 -16 0 -32`}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.3"
                />
              ))}
            </g>
          </g>

          {/* Borde superior de la caja */}
          <rect x="78" y="150" width="416" height="20" rx="6" fill="#75593A" />
          <text className="comp-rotulo" x="286" y="592" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="Fraunces, Georgia, serif" fill="#17281d">
            La compostera
          </text>
        </g>

        {/* ── RAMPA Y BALDE DE COSECHA ─────────────────────────────── */}
        <g opacity={foco('frass')}>
          <path d="M470 452 L 596 372" stroke="#8A6A42" strokeWidth="13" strokeLinecap="round" />
          <path d="M470 452 L 596 372" stroke="#A98553" strokeWidth="5" strokeLinecap="round" opacity="0.8" />
          {/* Prepupas subiendo solas */}
          {['0s', '-2.8s', '-5.4s'].map((d, i) => (
            <g key={d} className="comp-rampa" style={{ animationDelay: d }}>
              <Larvita x={472} y={446} escala={0.85} giro={-32} retraso={`${-i * 0.3}s`} color="#6B4F2A" />
            </g>
          ))}
          <path d="M596 368 L 660 368 L 650 452 L 606 452 Z" fill="#5B6B63" />
          <ellipse cx="628" cy="368" rx="32" ry="8" fill="#48564F" />
          <ellipse cx="628" cy="372" rx="24" ry="5" fill="#6B4F2A" />
          <text className="comp-rotulo" x="628" y="482" textAnchor="middle" fontSize="15" fontWeight="600" fill="#4a6354">
            se cosechan solas
          </text>
        </g>

        {/* ── LA HUERTA ────────────────────────────────────────────── */}
        <g opacity={foco('planta')}>
          <path d="M660 560 L 676 500 L 830 500 L 846 560 Z" fill="#9C6B47" />
          <rect x="672" y="492" width="162" height="14" rx="4" fill="#B07E56" />
          <ellipse cx="753" cy="500" rx="76" ry="9" fill="#5A4122" />
          {/* Frass recién echado sobre la tierra */}
          <ellipse cx="753" cy="498" rx="60" ry="6" fill="#6B4F2A" opacity="0.8" />

          {/* Tres matas meciéndose */}
          {[
            { x: 706, h: 118, d: '0s' },
            { x: 753, h: 152, d: '-1.1s' },
            { x: 800, h: 104, d: '-2.2s' },
          ].map((m) => (
            <g key={m.x} className="comp-mece" style={{ animationDelay: m.d }}>
              <path d={`M${m.x} 498 L ${m.x} ${498 - m.h}`} stroke="#3E8E41" strokeWidth="5" strokeLinecap="round" />
              {[0.3, 0.55, 0.8].map((f, i) => (
                <g key={f}>
                  <path
                    d={`M${m.x} ${498 - m.h * f} q -30 -12 -40 -30 q 26 -4 40 14 Z`}
                    fill="#4FA054"
                    opacity={0.95 - i * 0.1}
                  />
                  <path
                    d={`M${m.x} ${498 - m.h * f - 12} q 30 -12 40 -30 q -26 -4 -40 14 Z`}
                    fill="#3E8E41"
                    opacity={0.95 - i * 0.1}
                  />
                </g>
              ))}
              <circle cx={m.x} cy={498 - m.h - 4} r="7" fill="#C0392B" opacity={m.h > 120 ? 1 : 0} />
            </g>
          ))}
          <text className="comp-rotulo" x="753" y="592" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="Fraunces, Georgia, serif" fill="#17281d">
            La huerta
          </text>
        </g>

        {/* ── LA MESA ──────────────────────────────────────────────── */}
        <g opacity={foco('comida')}>
          <rect x="800" y="470" width="176" height="12" rx="4" fill="#9C6B47" />
          <rect x="816" y="482" width="12" height="78" fill="#8A5C3C" />
          <rect x="948" y="482" width="12" height="78" fill="#8A5C3C" />
          {/* Canasta con hortalizas */}
          <path d="M818 470 L 830 424 L 892 424 L 904 470 Z" fill="#C9A55E" stroke="#9E7F3F" strokeWidth="2" />
          <circle cx="846" cy="430" r="13" fill="#C0392B" />
          <circle cx="872" cy="426" r="11" fill="#D9741E" />
          <ellipse cx="860" cy="440" rx="15" ry="9" fill="#6E9A3A" />
          {/* Huevos */}
          <ellipse cx="922" cy="458" rx="11" ry="14" fill="#F2E7D0" stroke="#D3C4A4" strokeWidth="1.5" />
          <ellipse cx="944" cy="462" rx="10" ry="13" fill="#EFE2C8" stroke="#D3C4A4" strokeWidth="1.5" />
          <text className="comp-rotulo" x="888" y="592" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="Fraunces, Georgia, serif" fill="#17281d">
            La mesa
          </text>
        </g>

        {/* ── LAS MOSCAS, LIBRES ARRIBA ────────────────────────────── */}
        <g opacity={zonaId && zonaId !== 'larva' && zonaId !== 'residuo' ? 0.4 : 1}>
          <MoscaVoladora x={250} y={90} escala={1.15} ruta="volar-a" duracion="17s" />
          <MoscaVoladora x={560} y={70} escala={0.9} ruta="volar-b" duracion="21s" retraso="-4s" />
          <MoscaVoladora x={760} y={120} escala={1} ruta="volar-c" duracion="19s" retraso="-9s" />
          <MoscaVoladora x={410} y={130} escala={0.72} ruta="volar-b" duracion="24s" retraso="-14s" />
        </g>
      </g>
    </svg>
  )
}
