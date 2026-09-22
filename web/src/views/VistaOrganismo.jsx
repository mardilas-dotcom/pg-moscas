import { useState } from 'react'
import { organos, normalizar } from '../data/indicadores.js'
import { etapas } from '../data/ciclo.js'
import NodoTarjeta from '../components/NodoTarjeta.jsx'
import ValorIndicador from '../components/ValorIndicador.jsx'
import { colorEscala, formatearValor } from '../utils/escala.js'

/**
 * Anatomía — el análogo de Cell eFP: el indicador se proyecta sobre las estructuras
 * del organismo. El esquema es el de la larva madura, la etapa donde ocurre la
 * bioconversión; su silueta real es aplanada y se ensancha hacia el extremo posterior.
 */

const EJE = 96 // línea media del cuerpo

/** Contorno del cuerpo: estrecho en la cabeza (izquierda), ancho en el extremo posterior. */
const CONTORNO =
  'M 74 96 Q 74 74 102 70 L 250 60 Q 430 56 452 96 Q 430 136 250 132 L 102 122 Q 74 118 74 96 Z'

/** Regiones a lo largo del eje antero-posterior. El `ry` sigue el ensanchamiento. */
const esquema = [
  { id: 'cabeza', cx: 104, rx: 25, ry: 21, etiqueta: 'Cápsula cefálica', arriba: true },
  { id: 'torax', cx: 168, rx: 35, ry: 27, etiqueta: 'Tórax', arriba: false },
  { id: 'abdomen', cx: 292, rx: 86, ry: 33, etiqueta: 'Abdomen', arriba: true },
  { id: 'espiraculos', cx: 424, rx: 24, ry: 21, etiqueta: 'Espiráculos', arriba: false },
]

/** Pliegues intersegmentarios: la larva es visiblemente segmentada. */
const SEGMENTOS = [140, 178, 216, 254, 292, 330, 368, 406]

export default function VistaOrganismo({ indicador }) {
  const [organoId, setOrganoId] = useState(organos[0].id)
  const organo = organos.find((o) => o.id === organoId)
  const valorDe = (id) => indicador?.valores?.organos?.[id] ?? null

  return (
    <>
      <div className="dos-columnas" style={{ marginBottom: '1.5rem' }}>
        <div>
          <svg viewBox="0 0 520 200" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Esquema anatómico de la larva de Hermetia illucens con sus regiones.">
            {/* Cutícula: el tegumento que envuelve todo el cuerpo */}
            <path
              d={CONTORNO}
              fill={colorEscala(normalizar(indicador, valorDe('cuticula')))}
              stroke={organoId === 'cuticula' ? '#2d5c42' : 'rgba(45,92,66,0.45)'}
              strokeWidth={organoId === 'cuticula' ? 3.5 : 1.8}
              style={{ cursor: 'pointer' }}
              onClick={() => setOrganoId('cuticula')}
            />

            {/* Regiones del cuerpo */}
            {esquema.map((seg) => {
              const activo = seg.id === organoId
              const valor = valorDe(seg.id)
              return (
                <g
                  key={seg.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${seg.etiqueta}. ${formatearValor(valor, indicador.unidad)}`}
                  aria-pressed={activo}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setOrganoId(seg.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setOrganoId(seg.id)
                    }
                  }}
                >
                  <ellipse
                    cx={seg.cx}
                    cy={EJE}
                    rx={seg.rx}
                    ry={seg.ry}
                    fill={colorEscala(normalizar(indicador, valor))}
                    stroke={activo ? '#2d5c42' : 'rgba(45,92,66,0.4)'}
                    strokeWidth={activo ? 3 : 1.4}
                    fillOpacity="0.95"
                  />
                </g>
              )
            })}

            {/* Tubo digestivo: va encima porque atraviesa el cuerpo de extremo a extremo */}
            <path
              d={`M 106 ${EJE} L 434 ${EJE - 2}`}
              stroke={colorEscala(normalizar(indicador, valorDe('tubo_digestivo')))}
              strokeWidth="15"
              strokeLinecap="round"
              style={{ cursor: 'pointer' }}
              onClick={() => setOrganoId('tubo_digestivo')}
            />
            <path
              d={`M 106 ${EJE} L 434 ${EJE - 2}`}
              stroke={organoId === 'tubo_digestivo' ? '#2d5c42' : 'rgba(15,34,24,0.45)'}
              strokeWidth={organoId === 'tubo_digestivo' ? 19 : 17}
              fill="none"
              strokeLinecap="round"
              opacity={organoId === 'tubo_digestivo' ? 0.5 : 0.35}
              style={{ pointerEvents: 'none' }}
            />

            {/* Pliegues intersegmentarios */}
            <g style={{ pointerEvents: 'none' }} opacity="0.22">
              {SEGMENTOS.map((x) => (
                <line key={x} x1={x} y1={EJE - 32} x2={x} y2={EJE + 32} stroke="#17281d" strokeWidth="1.6" />
              ))}
            </g>

            {/* Guías y rótulos, siempre por encima del dibujo */}
            {esquema.map((seg) => {
              const activo = seg.id === organoId
              return (
                <g key={`rotulo-${seg.id}`} style={{ pointerEvents: 'none' }}>
                  <line
                    x1={seg.cx}
                    y1={seg.arriba ? EJE - seg.ry : EJE + seg.ry}
                    x2={seg.cx}
                    y2={seg.arriba ? 28 : 168}
                    stroke="rgba(45,92,66,0.3)"
                    strokeWidth="1"
                  />
                  <text
                    x={seg.cx}
                    y={seg.arriba ? 21 : 183}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight={activo ? 700 : 500}
                    fill={activo ? '#2d5c42' : '#7d9184'}
                  >
                    {seg.etiqueta}
                  </text>
                </g>
              )
            })}
          </svg>

          <p className="parrafo" style={{ marginTop: '1rem' }}>
            Esquema de la larva madura, la etapa donde ocurre prácticamente todo el procesamiento de
            residuo. El contorno es la cutícula y la banda central el tubo digestivo: ambos son
            seleccionables. Los valores del indicador se proyectan sobre cada estructura.
          </p>
        </div>

        <aside className="bloque">
          <h4>{organo.nombre}</h4>
          <p>{organo.detalle}</p>
          <ValorIndicador rotulo={indicador.nombre} valor={valorDe(organo.id)} unidad={indicador.unidad} />

          <h4 style={{ marginTop: '1.4rem' }}>El indicador a lo largo del ciclo</h4>
          <p style={{ fontSize: '0.74rem', marginBottom: '0.5rem' }}>
            Valor del organismo completo en cada etapa, como referencia.
          </p>
          <dl>
            {etapas.map((e) => (
              <div className="panel-dato" key={e.id}>
                <dt>
                  {e.icono} {e.nombreCorto}
                </dt>
                <dd>{formatearValor(indicador?.valores?.etapas?.[e.id] ?? null, '')}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="rejilla-nodos">
        {organos.map((o) => (
          <NodoTarjeta
            key={o.id}
            nodo={o}
            indicador={indicador}
            valor={valorDe(o.id)}
            activa={o.id === organoId}
            onClick={() => setOrganoId(o.id)}
          />
        ))}
      </div>
    </>
  )
}
