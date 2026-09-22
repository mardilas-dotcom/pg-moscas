import { bucleCircular } from '../data/mosca.js'

/**
 * El bucle de la economía circular, animado.
 *
 * Es la actividad de la cuarta estación convertida en dibujo: residuo → larva →
 * frass → planta → comida → y otra vez residuo. El camino punteado fluye sin parar
 * para que se lea como un ciclo que no termina, que es justo lo que la estación
 * quiere que quede claro frente al modelo lineal de producir, usar y botar.
 *
 * Es un componente controlado: quien lo usa decide qué punto está activo, porque la
 * selección también manda sobre el acercamiento de la compostera.
 */

const LADO = 520
const C = LADO / 2
const R = 168
const R_CAJA = 46

function polar(radio, grados) {
  const rad = (grados * Math.PI) / 180
  return { x: C + radio * Math.cos(rad), y: C + radio * Math.sin(rad) }
}

export default function BucleCircular({ activo, onSeleccionar }) {
  const total = bucleCircular.length
  const setActivo = (id) => onSeleccionar?.(id === activo ? null : id)

  const geometria = bucleCircular.map((n, i) => {
    const grados = -90 + (360 / total) * i
    return { nodo: n, grados, centro: polar(R, grados) }
  })

  // Separación angular para que el camino no pase por debajo de las cajas.
  const holgura = (Math.asin(R_CAJA / R) * 180) / Math.PI + 6

  return (
    <div>
      <svg
        className="bucle-svg"
        viewBox={`0 0 ${LADO} ${LADO}`}
        role="img"
        aria-label="Bucle de economía circular: residuo, larva, frass, planta, comida y de nuevo residuo."
      >
        <defs>
          <marker id="bucle-punta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0 0 L 10 5 L 0 10 z" fill="#93C01F" />
          </marker>
        </defs>

        {/* Tramos del camino, uno entre cada par de nodos */}
        {geometria.map((g, i) => {
          const siguiente = geometria[(i + 1) % total]
          const desde = polar(R, g.grados + holgura)
          const hasta = polar(R, siguiente.grados - holgura)
          return (
            <path
              key={`tramo-${g.nodo.id}`}
              className="bucle-camino"
              d={`M ${desde.x.toFixed(1)} ${desde.y.toFixed(1)} A ${R} ${R} 0 0 1 ${hasta.x.toFixed(1)} ${hasta.y.toFixed(1)}`}
              fill="none"
              stroke="#93C01F"
              strokeWidth="3.5"
              strokeLinecap="round"
              markerEnd="url(#bucle-punta)"
            />
          )
        })}

        {/* Centro */}
        <circle cx={C} cy={C} r="74" fill="#fff" stroke="#17281d" strokeWidth="2.5" />
        <text
          x={C}
          y={C - 6}
          textAnchor="middle"
          fontSize="21"
          fontFamily="Fraunces, Georgia, serif"
          fontWeight="700"
          fill="#17281d"
        >
          No hay
        </text>
        <text
          x={C}
          y={C + 18}
          textAnchor="middle"
          fontSize="21"
          fontFamily="Fraunces, Georgia, serif"
          fontWeight="700"
          fill="#2D5C42"
        >
          basura
        </text>
        {/* En dos líneas: en una sola se sale del círculo */}
        <text x={C} y={C + 38} textAnchor="middle" fontSize="11" fill="#7d9184">
          <tspan x={C}>solo cosas</tspan>
          <tspan x={C} dy="13">fuera de lugar</tspan>
        </text>

        {/* Nodos */}
        {geometria.map(({ nodo: n, centro, grados }) => {
          const esActivo = n.id === activo
          const etiqueta = polar(R + R_CAJA + 26, grados)
          const cos = Math.cos((grados * Math.PI) / 180)
          const ancla = cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle'

          return (
            <g
              key={n.id}
              className={`bucle-nodo${esActivo ? ' activo' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${n.nombre}. ${n.sencillo}`}
              aria-pressed={esActivo}
              onClick={() => setActivo(n.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setActivo(n.id)
                }
              }}
            >
              <circle
                className="caja"
                cx={centro.x}
                cy={centro.y}
                r={R_CAJA}
                fill={esActivo ? n.color : '#fff'}
                stroke={n.color}
                strokeWidth="3"
              />
              <text x={centro.x} y={centro.y + 10} textAnchor="middle" fontSize="30" style={{ pointerEvents: 'none' }}>
                {n.icono}
              </text>
              <text
                x={etiqueta.x}
                y={etiqueta.y + 4}
                textAnchor={ancla}
                fontSize="15"
                fontWeight="700"
                fontFamily="Fraunces, Georgia, serif"
                fill={esActivo ? n.color : '#17281d'}
                style={{ pointerEvents: 'none' }}
              >
                {n.nombre}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
