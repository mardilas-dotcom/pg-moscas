import { useState, useEffect, useRef, useMemo } from 'react'
import { etapas, nucleoCiclo } from '../data/ciclo.js'
import EscenaEtapa from './EscenaEtapa.jsx'

/**
 * El ciclo de vida como rueda interactiva — la pieza central del sitio.
 *
 * Avanza sola de etapa en etapa, con una chispa que recorre el anillo mientras
 * tanto, de modo que se entiende que es un ciclo y no una lista. Se puede pausar,
 * tocar cualquier etapa o usar las flechas del teclado.
 *
 * El tiempo que la chispa tarda entre dos etapas es proporcional a lo que dura
 * esa etapa en la vida real: la larva se siente larga y el adulto, corto.
 *
 * La geometría se deriva del número de etapas; al cambiar data/ciclo.js la rueda
 * se reorganiza sola.
 */

const LADO = 560
const C = LADO / 2
const R_ANILLO = 196
const R_DISCO = 44

// Las etiquetas salen del anillo; el lienzo se ensancha lo justo para contenerlas
// en vez de dejarlas desbordar y quedar recortadas.
const MARGEN_X = 54
const MARGEN_ARRIBA = 30

/** La rueda completa se recorre en este tiempo; cada etapa toma su parte. */
const DURACION_VUELTA_MS = 26000

function polar(radio, grados) {
  const rad = (grados * Math.PI) / 180
  return { x: C + radio * Math.cos(rad), y: C + radio * Math.sin(rad) }
}

function prefiereMenosMovimiento() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export default function CicloInteractivo() {
  const [indice, setIndice] = useState(0)
  const [corriendo, setCorriendo] = useState(true)
  const [progreso, setProgreso] = useState(0) // 0–1 dentro de la etapa actual
  const cuadro = useRef(null)
  const inicio = useRef(null)

  const total = etapas.length
  const etapa = etapas[indice]

  // Reparto del tiempo: cada etapa ocupa una fracción proporcional a su duración.
  const pesos = useMemo(() => {
    const suma = etapas.reduce((acc, e) => acc + e.dias, 0)
    return etapas.map((e) => e.dias / suma)
  }, [])

  const geometria = useMemo(
    () =>
      etapas.map((e, i) => {
        const grados = -90 + (360 / total) * i
        return { etapa: e, grados, centro: polar(R_ANILLO, grados) }
      }),
    [total],
  )

  // Bucle de animación: avanza el progreso y salta de etapa al completarla.
  useEffect(() => {
    if (!corriendo || prefiereMenosMovimiento()) return undefined

    const duracionEtapa = DURACION_VUELTA_MS * pesos[indice]
    inicio.current = null

    const paso = (t) => {
      if (inicio.current === null) inicio.current = t
      const transcurrido = t - inicio.current
      const p = Math.min(1, transcurrido / duracionEtapa)
      setProgreso(p)

      if (p >= 1) {
        setIndice((i) => (i + 1) % total)
        setProgreso(0)
      } else {
        cuadro.current = requestAnimationFrame(paso)
      }
    }

    cuadro.current = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(cuadro.current)
  }, [corriendo, indice, pesos, total])

  const irA = (i) => {
    setIndice(i)
    setProgreso(0)
    setCorriendo(false)
  }

  const alTeclado = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      irA((indice + 1) % total)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      irA((indice - 1 + total) % total)
    }
  }

  // Posición de la chispa: interpola entre la etapa actual y la siguiente.
  const gradoActual = geometria[indice].grados
  const gradoChispa = gradoActual + (360 / total) * progreso
  const chispa = polar(R_ANILLO, gradoChispa)

  // Arco ya recorrido del anillo, para que se vea el avance.
  const arcoRecorrido = (() => {
    const desde = -90
    const hasta = gradoChispa
    const barrido = ((hasta - desde) % 360 + 360) % 360
    const a = polar(R_ANILLO, desde)
    const b = polar(R_ANILLO, hasta)
    const largo = barrido > 180 ? 1 : 0
    return `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} A ${R_ANILLO} ${R_ANILLO} 0 ${largo} 1 ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
  })()

  return (
    <div className="ciclo-v">
      <div className="ciclo-v-lienzo">
        <svg
          className="ciclo-v-svg"
          viewBox={`${-MARGEN_X} ${-MARGEN_ARRIBA} ${LADO + MARGEN_X * 2} ${LADO + MARGEN_ARRIBA}`}
          role="group"
          aria-label="Rueda del ciclo de vida. Usa las flechas izquierda y derecha para cambiar de etapa."
          onKeyDown={alTeclado}
        >
          {/* Anillo base */}
          <circle cx={C} cy={C} r={R_ANILLO} fill="none" stroke="#ded0b4" strokeWidth="3" />

          {/* Arco recorrido */}
          {progreso > 0 || indice > 0 ? (
            <path d={arcoRecorrido} fill="none" stroke={etapa.color} strokeWidth="4" strokeLinecap="round" opacity="0.45" />
          ) : null}

          {/* Flechas de sentido entre etapas */}
          {geometria.map((g, i) => {
            const medio = g.grados + 360 / total / 2
            const p = polar(R_ANILLO, medio)
            return (
              <g key={`flecha-${g.etapa.id}`} transform={`translate(${p.x} ${p.y}) rotate(${medio + 90})`} opacity="0.4">
                <path d="M-6 4 L 0 -5 L 6 4" fill="none" stroke="#7d9184" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )
          })}

          {/* La chispa que viaja */}
          <circle className="ciclo-v-chispa" cx={chispa.x} cy={chispa.y} r="7" />

          {/* Centro */}
          <circle cx={C} cy={C} r="86" fill="#fff" stroke="#17281d" strokeWidth="2.5" />
          <text x={C} y={C - 26} textAnchor="middle" fontSize="12" fill="#7d9184" fontWeight="700" letterSpacing="1.4">
            {nucleoCiclo.titulo.toUpperCase()}
          </text>
          <text
            x={C}
            y={C + 8}
            textAnchor="middle"
            fontSize="27"
            fill="#17281d"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="700"
          >
            {nucleoCiclo.cicloTotal}
          </text>
          <text x={C} y={C + 30} textAnchor="middle" fontSize="12" fill="#4a6354">
            {nucleoCiclo.subtitulo}
          </text>
          <text x={C} y={C + 49} textAnchor="middle" fontSize="10" fill="#a8b5ac" fontStyle="italic">
            {nucleoCiclo.nota}
          </text>

          {/* Etapas */}
          {geometria.map(({ etapa: e, centro }, i) => {
            const activa = i === indice
            const etiqueta = polar(R_ANILLO + R_DISCO + 30, -90 + (360 / total) * i)
            const cos = Math.cos(((-90 + (360 / total) * i) * Math.PI) / 180)
            const ancla = cos > 0.3 ? 'start' : cos < -0.3 ? 'end' : 'middle'

            return (
              <g
                key={e.id}
                className={`ciclo-v-etapa${activa ? ' activa' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`Etapa ${e.numero}: ${e.nombre}, ${e.duracion}`}
                aria-pressed={activa}
                onClick={() => irA(i)}
                onKeyDown={(ev) => {
                  if (ev.key === 'Enter' || ev.key === ' ') {
                    ev.preventDefault()
                    irA(i)
                  }
                }}
              >
                {/* Halo de la etapa activa */}
                <circle
                  className="anillo"
                  cx={centro.x}
                  cy={centro.y}
                  r={activa ? R_DISCO + 11 : R_DISCO + 2}
                  fill={e.color}
                  opacity={activa ? 0.2 : 0}
                />
                <circle
                  className="disco"
                  cx={centro.x}
                  cy={centro.y}
                  r={R_DISCO}
                  fill={activa ? e.color : '#fff'}
                  stroke={e.color}
                  strokeWidth="3"
                />
                <text x={centro.x} y={centro.y + 3} textAnchor="middle" fontSize="27">
                  {e.icono}
                </text>
                <circle cx={centro.x} cy={centro.y - R_DISCO + 2} r="12" fill={e.color} />
                <text x={centro.x} y={centro.y - R_DISCO + 6} textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">
                  {e.numero}
                </text>

                <text
                  x={etiqueta.x}
                  y={etiqueta.y - 3}
                  textAnchor={ancla}
                  fontSize="17"
                  fontWeight="700"
                  fill={activa ? e.color : '#17281d'}
                  fontFamily="Fraunces, Georgia, serif"
                >
                  {e.nombre}
                </text>
                <text x={etiqueta.x} y={etiqueta.y + 15} textAnchor={ancla} fontSize="12.5" fill="#7d9184">
                  {e.duracion}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Panel de la etapa activa */}
      <aside className="ciclo-v-panel" style={{ '--color-etapa': etapa.color }}>
        <EscenaEtapa etapaId={etapa.id} />

        <div className="ciclo-v-panel-cabeza" style={{ marginTop: '1.1rem' }}>
          <span className="ciclo-v-numero">{etapa.numero}</span>
          <div>
            <h3>{etapa.nombre}</h3>
            <span className="ciclo-v-duracion">{etapa.duracion}</span>
          </div>
        </div>

        <p className="ciclo-v-lema">{etapa.lema}</p>
        <p className="ciclo-v-texto">{etapa.sencillo}</p>

        <div className="ciclo-v-dato">
          <span aria-hidden="true">👉</span>
          <span>{etapa.dato}</span>
        </div>
        <p className="ciclo-v-curiosidad">{etapa.curiosidad}</p>

        <div className="ciclo-v-controles">
          <button className="ciclo-v-play" onClick={() => setCorriendo((c) => !c)} aria-pressed={corriendo}>
            {corriendo ? '⏸ Pausar' : '▶ Reanudar'}
          </button>
          <div className="ciclo-v-pasos" role="tablist" aria-label="Etapas del ciclo">
            {etapas.map((e, i) => (
              <button
                key={e.id}
                role="tab"
                aria-selected={i === indice}
                aria-label={e.nombre}
                className={`ciclo-v-paso${i === indice ? ' activo' : ''}`}
                style={{ '--color-paso': e.color }}
                onClick={() => irA(i)}
              />
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
