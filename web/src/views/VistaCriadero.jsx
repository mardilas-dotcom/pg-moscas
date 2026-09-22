import { useState } from 'react'
import { zonasCriadero, normalizar } from '../data/indicadores.js'
import NodoTarjeta from '../components/NodoTarjeta.jsx'
import ValorIndicador from '../components/ValorIndicador.jsx'
import { colorEscala, formatearValor } from '../utils/escala.js'
import { partirEtiqueta } from '../utils/texto.js'

/**
 * Sistema de cría — el análogo de Experiment eFP: cada zona es una condición distinta
 * y el indicador se proyecta sobre todas ellas a la vez.
 */
export default function VistaCriadero({ indicador }) {
  const [zonaId, setZonaId] = useState(zonasCriadero[0].id)
  const zona = zonasCriadero.find((z) => z.id === zonaId)
  const valorDe = (id) => indicador?.valores?.criadero?.[id] ?? null

  return (
    <>
      {/* Flujo del criadero: el residuo entra por la izquierda y sale como producto */}
      <svg viewBox="0 0 900 156" style={{ width: '100%', height: 'auto', display: 'block', marginBottom: '1.5rem' }} role="img" aria-label="Flujo del criadero, de la recepción del residuo al producto cosechado.">
        {zonasCriadero.map((z, i) => {
          const x = 30 + i * 143
          const activa = z.id === zonaId
          const valor = valorDe(z.id)
          return (
            <g
              key={z.id}
              role="button"
              tabIndex={0}
              aria-label={`${z.nombre}. ${formatearValor(valor, indicador.unidad)}`}
              aria-pressed={activa}
              style={{ cursor: 'pointer' }}
              onClick={() => setZonaId(z.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setZonaId(z.id)
                }
              }}
            >
              <rect
                x={x}
                y={30}
                width={118}
                height={58}
                rx={9}
                fill={colorEscala(normalizar(indicador, valor))}
                stroke={activa ? '#2d5c42' : 'rgba(45,92,66,0.3)'}
                strokeWidth={activa ? 2.5 : 1.2}
              />
              <text x={x + 59} y={24} textAnchor="middle" fontSize="12" fill={activa ? '#2d5c42' : '#4a6354'} fontWeight="700">
                {i + 1}
              </text>
              <text x={x + 59} y={104} textAnchor="middle" fontSize="12.5" fill={activa ? '#2d5c42' : '#7d9184'} fontWeight={activa ? 700 : 500}>
                {partirEtiqueta(z.nombre, 15).map((linea, n) => (
                  <tspan key={linea} x={x + 59} dy={n === 0 ? 0 : 14}>
                    {linea}
                  </tspan>
                ))}
              </text>
              <text x={x + 59} y={146} textAnchor="middle" fontSize="11" fill="#9aa89f">
                {valor === null ? 'sin dato' : valor}
              </text>
              {i < zonasCriadero.length - 1 && (
                <path d={`M ${x + 122} 59 L ${x + 139} 59`} stroke="rgba(45,92,66,0.4)" strokeWidth="2" markerEnd="url(#flechaCriadero)" />
              )}
            </g>
          )
        })}
        <defs>
          <marker id="flechaCriadero" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2d5c42" opacity="0.6" />
          </marker>
        </defs>
      </svg>

      <div className="dos-columnas">
        <div className="rejilla-nodos">
          {zonasCriadero.map((z) => (
            <NodoTarjeta
              key={z.id}
              nodo={z}
              indicador={indicador}
              valor={valorDe(z.id)}
              activa={z.id === zonaId}
              onClick={() => setZonaId(z.id)}
            />
          ))}
        </div>

        <aside className="bloque">
          <h4>{zona.nombre}</h4>
          <p>{zona.detalle}</p>
          <ValorIndicador rotulo={indicador.nombre} valor={valorDe(zona.id)} unidad={indicador.unidad} />
          <dl style={{ marginTop: '1rem' }}>
            <div className="panel-dato">
              <dt>Posición en el flujo</dt>
              <dd>
                {zonasCriadero.findIndex((z) => z.id === zona.id) + 1} de {zonasCriadero.length}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  )
}
