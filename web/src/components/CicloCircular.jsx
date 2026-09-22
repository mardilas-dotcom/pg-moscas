import { useState, useMemo } from 'react'
import { etapas, factoresAmbientales, nucleoCiclo } from '../data/ciclo.js'
import { normalizar } from '../data/indicadores.js'
import { colorEscala, colorTexto, formatearValor } from '../utils/escala.js'

/**
 * Diagrama circular del ciclo de vida, según `referencias/images.jpg`.
 *
 * Toda la geometría se deriva del número de etapas y de las constantes de radio: al
 * añadir o quitar una etapa en data/ciclo.js el anillo se redistribuye solo. No hay
 * ángulos escritos a mano.
 *
 * Si se pasa un `indicador`, los discos se pintan con la escala de color MSNDatos —
 * el mismo mecanismo que usa ePlant para proyectar expresión sobre un tejido.
 */

const LADO = 820
const C = LADO / 2
const R_ETAPA = 238 // radio del anillo donde viven los discos
const R_DISCO = 60
const R_NUCLEO = 88
const R_ETIQUETA = R_ETAPA + R_DISCO + 20
const R_FACTOR = 340
const R_MARCA_FACTOR = 26

// Las etiquetas de las etapas laterales se extienden hacia afuera del anillo. El
// viewBox se ensancha para contenerlas en lugar de dejarlas desbordar: así el SVG
// nunca empuja el ancho de la página en pantallas estrechas.
const MARGEN_X = 70

/** Ángulo de la etapa `i`: la primera arriba, avanzando en sentido horario. */
function anguloEtapa(i, total) {
  return -90 + (360 / total) * i
}

function polar(radio, gradosAngulo) {
  const rad = (gradosAngulo * Math.PI) / 180
  return { x: C + radio * Math.cos(rad), y: C + radio * Math.sin(rad) }
}

/** Ancla de texto según el lado del círculo en el que cae la etiqueta. */
function anclaTexto(grados) {
  const cos = Math.cos((grados * Math.PI) / 180)
  if (cos > 0.25) return 'start'
  if (cos < -0.25) return 'end'
  return 'middle'
}

export default function CicloCircular({ indicador = null, etapaActiva, onSeleccionarEtapa }) {
  const [factorActivo, setFactorActivo] = useState(null)
  const total = etapas.length

  // Geometría de cada etapa: se recalcula solo si cambia el número de etapas.
  const geometria = useMemo(
    () =>
      etapas.map((etapa, i) => {
        const grados = anguloEtapa(i, total)
        return {
          etapa,
          grados,
          centro: polar(R_ETAPA, grados),
          etiqueta: polar(R_ETIQUETA, grados),
          ancla: anclaTexto(grados),
        }
      }),
    [total],
  )

  // Las flechas van de disco a disco por el anillo, dejando un hueco a cada lado.
  const holgura = (Math.asin(R_DISCO / R_ETAPA) * 180) / Math.PI + 5
  const arcos = geometria.map((g, i) => {
    const siguiente = geometria[(i + 1) % total]
    const desde = polar(R_ETAPA, g.grados + holgura)
    const hasta = polar(R_ETAPA, siguiente.grados - holgura)
    return {
      clave: `${g.etapa.id}-${siguiente.etapa.id}`,
      d: `M ${desde.x.toFixed(1)} ${desde.y.toFixed(1)} A ${R_ETAPA} ${R_ETAPA} 0 0 1 ${hasta.x.toFixed(1)} ${hasta.y.toFixed(1)}`,
    }
  })

  // Los factores viven en los huecos entre etapas, nunca encima de ellas.
  // `huecos[i]` es el hueco que sigue a la etapa `i` en sentido horario.
  const huecos = geometria.map((g, i) => {
    const siguiente = geometria[(i + 1) % total]
    const fin = i === total - 1 ? siguiente.grados + 360 : siguiente.grados
    return (g.grados + fin) / 2
  })

  // Cada factor se ancla al hueco que sigue a la etapa central de las que gobierna,
  // de modo que la marca quede junto a lo que explica. Sigue siendo geometría derivada:
  // si cambian las etapas influidas, la marca se mueve sola.
  const huecosOcupados = new Set()
  const geometriaFactores = factoresAmbientales.map((factor) => {
    const influidas = factor.etapas
      .map((id) => etapas.findIndex((e) => e.id === id))
      .filter((i) => i >= 0)
      .sort((a, b) => a - b)
    const central = influidas.length ? influidas[Math.floor((influidas.length - 1) / 2)] : 0

    let hueco = central
    while (huecosOcupados.has(hueco)) hueco = (hueco + 1) % huecos.length
    huecosOcupados.add(hueco)

    const grados = huecos[hueco]
    return { factor, grados, centro: polar(R_FACTOR, grados) }
  })

  const valorDe = (etapaId) => indicador?.valores?.etapas?.[etapaId] ?? null
  const rellenoDe = (etapaId) => {
    if (!indicador) return '#ede4d2'
    return colorEscala(normalizar(indicador, valorDe(etapaId)))
  }

  const factorResaltado = factoresAmbientales.find((f) => f.id === factorActivo)

  return (
    <svg
      className="ciclo-svg"
      viewBox={`${-MARGEN_X} 0 ${LADO + MARGEN_X * 2} ${LADO}`}
      role="img"
      aria-label="Ciclo de vida circular de Hermetia illucens: cinco etapas conectadas en anillo."
    >
      <defs>
        <marker id="punta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#2d5c42" opacity="0.75" />
        </marker>
        <radialGradient id="brilloNucleo">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ede4d2" stopOpacity="0.95" />
        </radialGradient>
      </defs>

      {/* Anillo exterior punteado: dominio de los factores ambientales */}
      <circle cx={C} cy={C} r={R_FACTOR} fill="none" stroke="rgba(45,92,66,0.12)" strokeWidth="1" strokeDasharray="3 9" />

      {/* Líneas de influencia del factor resaltado hacia las etapas que gobierna */}
      {factorResaltado &&
        geometriaFactores
          .filter((gf) => gf.factor.id === factorResaltado.id)
          .flatMap((gf) =>
            factorResaltado.etapas.map((etapaId) => {
              const destino = geometria.find((g) => g.etapa.id === etapaId)
              if (!destino) return null
              return (
                <line
                  key={`influencia-${etapaId}`}
                  x1={gf.centro.x}
                  y1={gf.centro.y}
                  x2={destino.centro.x}
                  y2={destino.centro.y}
                  stroke={factorResaltado.color}
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  opacity="0.55"
                />
              )
            }),
          )}

      {/* Flechas de avance del ciclo */}
      {arcos.map((arco) => (
        <path
          key={arco.clave}
          d={arco.d}
          fill="none"
          stroke="rgba(45,92,66,0.32)"
          strokeWidth="2.5"
          markerEnd="url(#punta)"
        />
      ))}

      {/* Núcleo: zona larvaria y duración total */}
      <circle cx={C} cy={C} r={R_NUCLEO} fill="url(#brilloNucleo)" stroke="rgba(45,92,66,0.28)" strokeWidth="1.5" />
      <text x={C} y={C - 32} textAnchor="middle" fontSize="13" fill="#4a6354" letterSpacing="1.5" fontWeight="700">
        {nucleoCiclo.titulo.toUpperCase()}
      </text>
      <text x={C} y={C + 8} textAnchor="middle" fontSize="30" fill="#2d5c42" fontFamily="DM Serif Display, Georgia, serif">
        {nucleoCiclo.cicloTotal}
      </text>
      <text x={C} y={C + 30} textAnchor="middle" fontSize="12" fill="#4a6354">
        {nucleoCiclo.subtitulo}
      </text>
      <text x={C} y={C + 50} textAnchor="middle" fontSize="11" fill="#9aa89f" fontStyle="italic">
        {nucleoCiclo.nota}
      </text>

      {/* Etapas */}
      {geometria.map(({ etapa, centro, etiqueta, ancla }) => {
        const activa = etapaActiva === etapa.id
        const valor = valorDe(etapa.id)
        const relleno = rellenoDe(etapa.id)
        const tinta = indicador ? colorTexto(normalizar(indicador, valor)) : '#17281d'

        return (
          <g
            key={etapa.id}
            className={`ciclo-etapa${activa ? ' activa' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`Etapa ${etapa.numero}: ${etapa.nombre}. Duración ${etapa.duracion}.`}
            aria-pressed={activa}
            onClick={() => onSeleccionarEtapa?.(etapa.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSeleccionarEtapa?.(etapa.id)
              }
            }}
          >
            <circle
              className="disco"
              cx={centro.x}
              cy={centro.y}
              r={R_DISCO}
              fill={relleno}
              stroke="rgba(45,92,66,0.35)"
              strokeWidth="2"
            />
            <text x={centro.x} y={centro.y - 6} textAnchor="middle" fontSize="34">
              {etapa.icono}
            </text>
            <text x={centro.x} y={centro.y + 30} textAnchor="middle" fontSize="15" fontWeight="700" fill={tinta}>
              {etapa.numero}
            </text>

            {/* Etiqueta radial, fuera del disco */}
            <text
              x={etiqueta.x}
              y={etiqueta.y - 4}
              textAnchor={ancla}
              fontSize="16"
              fontWeight="700"
              fill={activa ? '#2d5c42' : '#17281d'}
            >
              {etapa.numero}. {etapa.nombre}
            </text>
            <text x={etiqueta.x} y={etiqueta.y + 15} textAnchor={ancla} fontSize="12.5" fill="#4a6354">
              {etapa.duracion}
            </text>
            {indicador && (
              <text x={etiqueta.x} y={etiqueta.y + 33} textAnchor={ancla} fontSize="12" fill="#2d5c42" opacity="0.85">
                {formatearValor(valor, indicador.unidad.split(' ')[0])}
              </text>
            )}
          </g>
        )
      })}

      {/* Factores ambientales */}
      {geometriaFactores.map(({ factor, centro }) => {
        const activo = factorActivo === factor.id
        return (
          <g
            key={factor.id}
            role="button"
            tabIndex={0}
            aria-label={`Factor ambiental: ${factor.nombre}. Óptimo ${factor.optimo}.`}
            aria-pressed={activo}
            style={{ cursor: 'pointer' }}
            onMouseEnter={() => setFactorActivo(factor.id)}
            onMouseLeave={() => setFactorActivo(null)}
            onFocus={() => setFactorActivo(factor.id)}
            onBlur={() => setFactorActivo(null)}
            onClick={() => setFactorActivo(activo ? null : factor.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setFactorActivo(activo ? null : factor.id)
              }
            }}
          >
            <circle
              cx={centro.x}
              cy={centro.y}
              r={R_MARCA_FACTOR}
              fill="#ffffff"
              stroke={activo ? factor.color : 'rgba(45,92,66,0.25)'}
              strokeWidth={activo ? 2.5 : 1.5}
            />
            <text x={centro.x} y={centro.y + 8} textAnchor="middle" fontSize="22">
              {factor.icono}
            </text>
            <text
              x={centro.x}
              y={centro.y + R_MARCA_FACTOR + 18}
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={activo ? factor.color : '#4a6354'}
            >
              {factor.nombre}
            </text>
            <text x={centro.x} y={centro.y + R_MARCA_FACTOR + 34} textAnchor="middle" fontSize="11.5" fill="#9aa89f">
              {factor.optimo}
            </text>
            {activo && (
              <text x={centro.x} y={centro.y + R_MARCA_FACTOR + 50} textAnchor="middle" fontSize="11" fill="#4a6354">
                {factor.rango}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
