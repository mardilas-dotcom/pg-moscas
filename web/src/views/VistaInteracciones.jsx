import { useState } from 'react'
import { nodosInteraccion, enlacesInteraccion, coloresGrupo } from '../data/biologia.js'

/**
 * Red ecológica — el análogo del Interaction Viewer de ePlant.
 *
 * Grafo de posición fija: con nueve nodos, una disposición pensada se lee mejor que
 * una simulación de fuerzas, y además es reproducible entre sesiones.
 *
 * Los datos traen x/y en porcentaje; aquí se trabaja en un lienzo de 1000 unidades
 * para que los tamaños de texto sean del mismo orden que los píxeles en pantalla.
 */

const LADO = 1000
const CENTRO = LADO / 2
const R_CENTRAL = 32
const R_NODO = 24

const estiloEnlace = {
  consume: { color: 'rgba(192,138,74,0.65)', guion: null },
  mutualismo: { color: 'rgba(90,158,114,0.7)', guion: '10 7' },
  produce: { color: 'rgba(45,92,66,0.6)', guion: null },
  antagonismo: { color: 'rgba(232,115,74,0.65)', guion: '5 7' },
  flujo: { color: 'rgba(122,160,220,0.55)', guion: '14 7' },
}

/** Halo del color del fondo: evita que las etiquetas se pierdan sobre las aristas. */
const halo = {
  paintOrder: 'stroke',
  stroke: '#f5efe2',
  strokeWidth: 6,
  strokeLinejoin: 'round',
}

export default function VistaInteracciones() {
  const [nodoId, setNodoId] = useState('msn')

  const buscar = (id) => nodosInteraccion.find((n) => n.id === id)
  const nodo = buscar(nodoId)

  const conectados = new Set(
    enlacesInteraccion
      .filter((e) => e.origen === nodoId || e.destino === nodoId)
      .flatMap((e) => [e.origen, e.destino]),
  )

  /** Posición del nodo en el lienzo y radio según su papel. */
  const disponer = (n) => ({
    cx: n.x * 10,
    cy: n.y * 10,
    r: n.id === 'msn' ? R_CENTRAL : R_NODO,
  })

  /**
   * La etiqueta se coloca hacia afuera del centro del grafo. Como las aristas
   * convergen hacia adentro, salir en dirección radial las evita casi siempre.
   */
  const etiquetarHaciaAfuera = ({ cx, cy, r }) => {
    let dx = cx - CENTRO
    let dy = cy - CENTRO
    const largo = Math.hypot(dx, dy)
    if (largo < 1) {
      dx = 0
      dy = 1 // el nodo central rotula hacia abajo
    } else {
      dx /= largo
      dy /= largo
    }
    const distancia = r + 22
    return {
      x: cx + dx * distancia,
      y: cy + dy * distancia + 7,
      ancla: dx > 0.3 ? 'start' : dx < -0.3 ? 'end' : 'middle',
    }
  }

  return (
    <div className="dos-columnas">
      <div>
        <svg
          viewBox={`0 0 ${LADO} ${LADO}`}
          style={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}
          role="img"
          aria-label="Red de interacciones ecológicas de Hermetia illucens."
        >
          <defs>
            {Object.entries(estiloEnlace).map(([tipo, { color }]) => (
              <marker key={tipo} id={`punta-${tipo}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
              </marker>
            ))}
          </defs>

          {enlacesInteraccion.map((e) => {
            const a = buscar(e.origen)
            const b = buscar(e.destino)
            if (!a || !b) return null

            const pa = disponer(a)
            const pb = disponer(b)
            const estilo = estiloEnlace[e.tipo] ?? estiloEnlace.flujo
            const resaltado = e.origen === nodoId || e.destino === nodoId

            // Se recorta el trazo para que la punta no quede bajo el disco del nodo.
            const dx = pb.cx - pa.cx
            const dy = pb.cy - pa.cy
            const largo = Math.hypot(dx, dy) || 1
            const x1 = pa.cx + (dx / largo) * (pa.r + 2)
            const y1 = pa.cy + (dy / largo) * (pa.r + 2)
            const x2 = pb.cx - (dx / largo) * (pb.r + 8)
            const y2 = pb.cy - (dy / largo) * (pb.r + 8)

            return (
              <g key={`${e.origen}-${e.destino}`} opacity={resaltado ? 1 : 0.4}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={estilo.color}
                  strokeWidth={resaltado ? 3 : 1.8}
                  strokeDasharray={estilo.guion ?? undefined}
                  markerEnd={`url(#punta-${e.tipo})`}
                />
                {resaltado && (
                  <text
                    x={(x1 + x2) / 2}
                    y={(y1 + y2) / 2 - 6}
                    textAnchor="middle"
                    fontSize="16"
                    fill="#7d9184"
                    style={{ pointerEvents: 'none', ...halo, strokeWidth: 4 }}
                  >
                    {e.etiqueta}
                  </text>
                )}
              </g>
            )
          })}

          {nodosInteraccion.map((n) => {
            const activo = n.id === nodoId
            const vecino = conectados.has(n.id)
            const p = disponer(n)
            const rotulo = etiquetarHaciaAfuera(p)

            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-label={`${n.nombre}. ${n.detalle}`}
                aria-pressed={activo}
                style={{ cursor: 'pointer' }}
                opacity={activo || vecino ? 1 : 0.55}
                onClick={() => setNodoId(n.id)}
                onKeyDown={(ev) => {
                  if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault()
                    setNodoId(n.id)
                  }
                }}
              >
                <circle
                  cx={p.cx}
                  cy={p.cy}
                  r={p.r}
                  fill={coloresGrupo[n.grupo]}
                  fillOpacity={activo ? 0.95 : 0.55}
                  stroke={activo ? '#17281d' : coloresGrupo[n.grupo]}
                  strokeWidth={activo ? 3.5 : 2}
                />
                <text
                  x={rotulo.x}
                  y={rotulo.y}
                  textAnchor={rotulo.ancla}
                  fontSize="20"
                  fontWeight={activo ? 700 : 500}
                  fill={activo ? '#2d5c42' : '#7d9184'}
                  style={{ pointerEvents: 'none', ...halo }}
                >
                  {n.nombre}
                </text>
              </g>
            )
          })}
        </svg>

        <div className="ciclo-factores" style={{ marginTop: '1.25rem' }}>
          {Object.entries(estiloEnlace).map(([tipo, { color, guion }]) => (
            <span key={tipo} className="factor-chip" style={{ color }}>
              <svg width="20" height="6" aria-hidden="true">
                <line x1="0" y1="3" x2="20" y2="3" stroke={color} strokeWidth="2" strokeDasharray={guion ? '3 2' : undefined} />
              </svg>
              {tipo}
            </span>
          ))}
        </div>
      </div>

      <aside>
        <div className="bloque">
          <h4>{nodo.nombre}</h4>
          <p>{nodo.detalle}</p>
        </div>
        <div className="bloque">
          <h4>Relaciones directas</h4>
          <dl>
            {enlacesInteraccion
              .filter((e) => e.origen === nodoId || e.destino === nodoId)
              .map((e) => {
                const otro = e.origen === nodoId ? buscar(e.destino) : buscar(e.origen)
                const direccion = e.origen === nodoId ? '→' : '←'
                return (
                  <div className="panel-dato" key={`${e.origen}-${e.destino}`}>
                    <dt>
                      {direccion} {otro?.nombre}
                    </dt>
                    <dd>{e.etiqueta}</dd>
                  </div>
                )
              })}
          </dl>
        </div>
      </aside>
    </div>
  )
}
