import { useState } from 'react'
import { puntosMapa, estaciones } from '../data/ruta.js'
import { buscarEtapa } from '../data/ciclo.js'

/**
 * Mapa esquemático del campus con las cuatro paradas.
 *
 * Posiciones tomadas de referencias/Docmaestro/mapa ruta.png. Es un esquema, no
 * cartografía: sirve para entender el orden y la forma del recorrido —se entra por
 * abajo y se sube— no para orientarse metro a metro.
 *
 * El lienzo trabaja en unidades de ~1000 para que los tamaños de texto y de punto
 * sean del mismo orden que los píxeles en pantalla; los datos vienen en porcentaje
 * y se escalan aquí.
 */

const ANCHO = 1000
const ALTO = 740

/** Edificaciones del núcleo del campus, en unidades del lienzo. */
const EDIFICIOS = [
  [400, 160, 160, 35],
  [400, 210, 130, 30],
  [380, 260, 90, 30],
  [460, 310, 140, 30],
  [340, 340, 100, 30],
  [520, 360, 120, 30],
  [400, 410, 110, 35],
]

export default function MapaRuta() {
  const [activo, setActivo] = useState(null)

  const esc = (p) => ({ x: (p.x / 100) * ANCHO, y: (p.y / 100) * ALTO })
  const orden = ['entrada', 'e1', 'e2', 'e3', 'e4']
  const enOrden = orden.map((id) => puntosMapa.find((p) => p.id === id)).filter(Boolean)

  const camino = enOrden
    .map((p, i) => {
      const { x, y } = esc(p)
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(0)} ${y.toFixed(0)}`
    })
    .join(' ')

  const puntoActivo = puntosMapa.find((p) => p.id === activo)
  const estacionActiva = estaciones.find((e) => e.id === activo)

  return (
    <div className="mapa-v">
      <svg viewBox={`0 0 ${ANCHO} ${ALTO}`} role="img" aria-label="Mapa del campus con las cuatro estaciones de la ruta.">
        <rect x="0" y="0" width={ANCHO} height={ALTO} fill="#DFD2B8" />

        {/* Manchas de vegetación */}
        <path d="M580 0 Q 740 120 700 300 Q 860 420 780 600 L 1000 660 L 1000 0 Z" fill="#7B9A6B" opacity="0.45" />
        <path d="M0 480 Q 180 420 300 520 Q 400 640 300 740 L 0 740 Z" fill="#7B9A6B" opacity="0.3" />
        <path d="M340 580 Q 520 500 640 620 L 660 740 L 300 740 Z" fill="#7B9A6B" opacity="0.4" />

        {EDIFICIOS.map(([x, y, w, h]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="5" fill="#F0EADC" stroke="#C3B294" strokeWidth="2" />
        ))}

        {/* Vía de acceso desde la entrada */}
        <path d="M300 740 Q 280 580 320 440 Q 340 320 330 220" fill="none" stroke="#F0EADC" strokeWidth="16" opacity="0.9" />

        {/* El recorrido */}
        <path className="mapa-camino" d={camino} />

        {/* Paradas */}
        {puntosMapa.map((p) => {
          const { x, y } = esc(p)
          const esEntrada = p.tipo === 'entrada'
          const estacion = estaciones.find((e) => e.id === p.id)
          const color = estacion ? buscarEtapa(estacion.etapa).color : '#2D5C42'
          const seleccionado = activo === p.id
          const radio = esEntrada ? 12 : seleccionado ? 22 : 19

          return (
            <g
              key={p.id}
              className="mapa-pin"
              role="button"
              tabIndex={0}
              aria-label={p.nombre}
              aria-pressed={seleccionado}
              onClick={() => setActivo(seleccionado ? null : p.id)}
              onMouseEnter={() => setActivo(p.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActivo(seleccionado ? null : p.id)
                }
              }}
            >
              {seleccionado && <circle cx={x} cy={y} r={radio + 12} fill={color} opacity="0.22" />}
              <circle
                cx={x}
                cy={y}
                r={radio}
                fill={esEntrada ? '#fff' : color}
                stroke={esEntrada ? '#2D5C42' : '#fff'}
                strokeWidth="4"
              />
              {!esEntrada && (
                <text
                  x={x}
                  y={y + 6}
                  textAnchor="middle"
                  fontSize="17"
                  fill="#fff"
                  fontWeight="700"
                  style={{ pointerEvents: 'none' }}
                >
                  {p.numero}
                </text>
              )}
              <text
                x={x}
                y={y - radio - 12}
                textAnchor="middle"
                fontSize="20"
                fontWeight="700"
                fontFamily="Fraunces, Georgia, serif"
                fill="#17281d"
                style={{
                  pointerEvents: 'none',
                  paintOrder: 'stroke',
                  stroke: '#DFD2B8',
                  strokeWidth: 6,
                  strokeLinejoin: 'round',
                }}
              >
                {p.nombre}
              </text>
            </g>
          )
        })}
      </svg>

      <div
        style={{
          padding: '1rem 1.25rem',
          borderTop: '2px solid var(--tinta)',
          background: '#fff',
          minHeight: '76px',
        }}
        aria-live="polite"
      >
        {estacionActiva ? (
          <>
            <strong style={{ fontSize: '0.95rem' }}>
              {estacionActiva.codigo} — {estacionActiva.nombre}
            </strong>
            <p style={{ fontSize: '0.87rem', color: 'var(--tinta-2)', marginTop: '0.2rem', lineHeight: 1.55 }}>
              {estacionActiva.lugar} · {estacionActiva.duracion} · sello {estacionActiva.sello}
            </p>
          </>
        ) : puntoActivo ? (
          <>
            <strong style={{ fontSize: '0.95rem' }}>{puntoActivo.nombre}</strong>
            <p style={{ fontSize: '0.87rem', color: 'var(--tinta-2)', marginTop: '0.2rem' }}>
              Aquí empieza el recorrido.
            </p>
          </>
        ) : (
          <p style={{ fontSize: '0.87rem', color: 'var(--tinta-3)' }}>
            Toca una parada del mapa para ver de qué se trata. El recorrido completo se hace caminando,
            en unas dos horas.
          </p>
        )}
      </div>
    </div>
  )
}
