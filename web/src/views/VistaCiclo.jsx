import { useState } from 'react'
import CicloCircular from '../components/CicloCircular.jsx'
import ValorIndicador from '../components/ValorIndicador.jsx'
import { etapas, factoresAmbientales } from '../data/ciclo.js'
import { normalizar } from '../data/indicadores.js'

/** Vista firma de MSNDatos — el ciclo circular más el detalle de la etapa seleccionada. */
export default function VistaCiclo({ indicador }) {
  const [etapaId, setEtapaId] = useState(etapas[0].id)
  const etapa = etapas.find((e) => e.id === etapaId) ?? etapas[0]
  const valor = indicador?.valores?.etapas?.[etapa.id] ?? null
  const factoresDeEtapa = factoresAmbientales.filter((f) => f.etapas.includes(etapa.id))

  return (
    <div className="ciclo-envoltorio">
      <CicloCircular indicador={indicador} etapaActiva={etapaId} onSeleccionarEtapa={setEtapaId} />

      <aside className="ciclo-detalle">
        <div className="ciclo-detalle-num">{etapa.numero}</div>
        <h3>{etapa.nombre}</h3>
        <p className="cientifico">{etapa.cientifico}</p>
        <span className="duracion">{etapa.duracion}</span>

        <p className="titular">{etapa.lema}</p>
        <p className="resumen">{etapa.tecnico}</p>

        <ul>
          {etapa.puntos.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>

        <p className="nota-dato">{etapa.dato}</p>

        {indicador && (
          <>
            <ValorIndicador rotulo={indicador.nombre} valor={valor} unidad={indicador.unidad} />
            <dl style={{ marginTop: '0.6rem' }}>
              <div className="panel-dato">
                <dt>Sobre el máximo del indicador</dt>
                <dd>{valor === null ? 'sin dato' : `${Math.round(normalizar(indicador, valor) * 100)} %`}</dd>
              </div>
            </dl>
          </>
        )}

        {factoresDeEtapa.length > 0 && (
          <>
            <h4 style={{ marginTop: '1.2rem', fontSize: '0.64rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--suave)' }}>
              Factores determinantes
            </h4>
            <div className="ciclo-factores">
              {factoresDeEtapa.map((f) => (
                <span key={f.id} className="factor-chip" style={{ borderColor: f.color, color: f.color }}>
                  {f.icono} {f.nombre} · {f.optimo}
                </span>
              ))}
            </div>
          </>
        )}

        <p style={{ marginTop: '1rem', fontSize: '0.68rem', color: 'var(--suave)', fontStyle: 'italic' }}>
          Fuente: {etapa.fuente}
        </p>
      </aside>
    </div>
  )
}
