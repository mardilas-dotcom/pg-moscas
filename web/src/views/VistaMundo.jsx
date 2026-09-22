import { useState } from 'react'
import { regiones } from '../data/biologia.js'
import { colorEscala } from '../utils/escala.js'

/**
 * Distribución geográfica — el análogo de World eFP.
 *
 * Proyección equirectangular sobre una retícula, sin siluetas de continentes: los
 * puntos están en su latitud y longitud reales, de modo que su posición relativa
 * significa algo. La franja sombreada es el cinturón intertropical, que es donde la
 * especie completa su ciclo en campo — el dato biológico que el mapa existe para contar.
 *
 * Solo se rotula la región seleccionada: con tres regiones colombianas a pocos grados
 * de distancia, rotularlas todas a la vez las vuelve ilegibles. La lista de la derecha
 * da acceso a todas.
 */

const ANCHO = 1000
const ALTO = 500
const TROPICO = 23.44

const proyectarX = (lon) => ((lon + 180) / 360) * ANCHO
const proyectarY = (lat) => ((90 - lat) / 180) * ALTO

export default function VistaMundo() {
  const [activa, setActiva] = useState(regiones[0].id)
  const region = regiones.find((r) => r.id === activa)

  const meridianos = [-120, -60, 0, 60, 120]

  return (
    <div className="dos-columnas">
      <div>
        <svg
          viewBox={`0 0 ${ANCHO} ${ALTO}`}
          style={{ width: '100%', height: 'auto', display: 'block' }}
          role="img"
          aria-label="Mapa de distribución mundial de Hermetia illucens en proyección equirectangular."
        >
          <rect x="0" y="0" width={ANCHO} height={ALTO} rx="8" fill="#eae1cd" stroke="rgba(45,92,66,0.18)" strokeWidth="1.5" />

          {/* Cinturón intertropical: donde la especie completa su ciclo sin calefacción */}
          <rect
            x="0"
            y={proyectarY(TROPICO)}
            width={ANCHO}
            height={proyectarY(-TROPICO) - proyectarY(TROPICO)}
            fill="rgba(45,92,66,0.06)"
          />

          {meridianos.map((lon) => (
            <line key={lon} x1={proyectarX(lon)} y1="0" x2={proyectarX(lon)} y2={ALTO} stroke="rgba(45,92,66,0.07)" strokeWidth="1" />
          ))}

          {[
            { lat: TROPICO, nombre: 'Trópico de Cáncer' },
            { lat: 0, nombre: 'Ecuador' },
            { lat: -TROPICO, nombre: 'Trópico de Capricornio' },
          ].map(({ lat, nombre }) => (
            <g key={nombre}>
              <line
                x1="0"
                y1={proyectarY(lat)}
                x2={ANCHO}
                y2={proyectarY(lat)}
                stroke="rgba(45,92,66,0.22)"
                strokeWidth="1"
                strokeDasharray={lat === 0 ? undefined : '6 6'}
              />
              <text x="10" y={proyectarY(lat) - 6} fontSize="14" fill="#9aa89f">
                {nombre}
              </text>
            </g>
          ))}

          {regiones.map((r) => {
            const seleccionada = r.id === activa
            const cx = proyectarX(r.lon)
            const cy = proyectarY(r.lat)
            const radio = 7 + r.intensidad * 13

            return (
              <g
                key={r.id}
                role="button"
                tabIndex={0}
                aria-label={`${r.nombre}. ${r.nota}`}
                aria-pressed={seleccionada}
                style={{ cursor: 'pointer' }}
                onClick={() => setActiva(r.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiva(r.id)
                  }
                }}
              >
                <circle cx={cx} cy={cy} r={radio * 1.9} fill={colorEscala(r.intensidad)} opacity="0.16" />
                <circle
                  cx={cx}
                  cy={cy}
                  r={radio}
                  fill={colorEscala(r.intensidad)}
                  stroke={seleccionada ? '#17281d' : 'rgba(45,92,66,0.45)'}
                  strokeWidth={seleccionada ? 3 : 1.2}
                />
                {seleccionada && (
                  <text
                    x={cx}
                    y={cy - radio - 12}
                    textAnchor="middle"
                    fontSize="19"
                    fontWeight="700"
                    fill="#2d5c42"
                    style={{
                      pointerEvents: 'none',
                      paintOrder: 'stroke',
                      stroke: '#eae1cd',
                      strokeWidth: 6,
                      strokeLinejoin: 'round',
                    }}
                  >
                    {r.nombre}
                  </text>
                )}
              </g>
            )
          })}
        </svg>

        <p className="parrafo" style={{ marginTop: '1.25rem' }}>
          El tamaño del punto indica la intensidad de presencia: cría industrial establecida,
          presencia natural en campo o cría cerrada con control térmico. Fuera de la franja
          intertropical sombreada la especie no completa su ciclo sin calefacción. Selecciona una
          región en el mapa o en la lista.
        </p>
      </div>

      <aside>
        <div className="bloque">
          <h4>{region.nombre}</h4>
          <p>{region.nota}</p>
          <dl style={{ marginTop: '0.9rem' }}>
            <div className="panel-dato">
              <dt>Coordenadas</dt>
              <dd>
                {Math.abs(region.lat).toFixed(1)}° {region.lat >= 0 ? 'N' : 'S'} ·{' '}
                {Math.abs(region.lon).toFixed(1)}° {region.lon >= 0 ? 'E' : 'O'}
              </dd>
            </div>
            <div className="panel-dato">
              <dt>Intensidad de presencia</dt>
              <dd>{Math.round(region.intensidad * 100)} %</dd>
            </div>
          </dl>
        </div>

        <div className="bloque">
          <h4>Regiones</h4>
          <div>
            {regiones.map((r) => (
              <button
                key={r.id}
                type="button"
                className="fila-region"
                aria-pressed={r.id === activa}
                onClick={() => setActiva(r.id)}
              >
                <span className="punto" style={{ background: colorEscala(r.intensidad) }} aria-hidden="true" />
                <span className="nombre">{r.nombre}</span>
                <span className="magnitud">{Math.round(r.intensidad * 100)} %</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
