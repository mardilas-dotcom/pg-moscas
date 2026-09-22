import { useState } from 'react'
import BucleCircular from './BucleCircular.jsx'
import Compostera from './Compostera.jsx'
import { bucleCircular } from '../data/mosca.js'

/**
 * «El círculo que no se rompe», completo: el diagrama, la compostera viva y el
 * detalle de cada parte.
 *
 * El círculo manda. Al tocar uno de sus cinco puntos, la cámara de la compostera se
 * acerca a la zona correspondiente y aparecen sus componentes; al soltarlo, la vista
 * se aleja y la compostera vuelve a verse entera, funcionando sola.
 *
 * La idea es que el diagrama no se quede en diagrama: cada punto del círculo es un
 * sitio real de la compostera, con cosas vivas dentro.
 */
export default function SimulacionCiclo() {
  const [zonaId, setZonaId] = useState(null)
  const punto = bucleCircular.find((p) => p.id === zonaId)

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 420px) minmax(0, 1fr)',
          gap: '1.75rem',
          alignItems: 'center',
        }}
        className="sim-reparto"
      >
        <BucleCircular activo={zonaId} onSeleccionar={setZonaId} />

        <div className={`compostera-marco${zonaId ? ' acercado' : ''}`}>
          <Compostera zonaId={zonaId} />

          {punto ? (
            <>
              <div className="compostera-lupa" style={{ '--color-zona': punto.color }}>
                <span aria-hidden="true">🔍</span>
                <span>{punto.dondeEsta}</span>
              </div>
              <button className="compostera-alejar" onClick={() => setZonaId(null)}>
                Ver todo
              </button>
            </>
          ) : (
            <div className="compostera-lupa" style={{ '--color-zona': '#4a6354' }}>
              <span aria-hidden="true">👆</span>
              <span>Toca un punto del círculo para acercarte</span>
            </div>
          )}
        </div>
      </div>

      {/* Detalle de la parte seleccionada */}
      {punto ? (
        <div style={{ marginTop: '1.5rem' }}>
          <div
            className="ciclo-v-dato"
            style={{ maxWidth: '58ch', margin: '0 auto', background: '#fff', border: `2px solid ${punto.color}` }}
          >
            <span aria-hidden="true">{punto.icono}</span>
            <span>
              <strong style={{ color: punto.color }}>{punto.nombre}.</strong> {punto.sencillo}
            </span>
          </div>

          <p
            style={{
              textAlign: 'center',
              marginTop: '1.4rem',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--tinta-3)',
            }}
          >
            De qué está hecho
          </p>

          <div className="comp-componentes" style={{ '--color-zona': punto.color }}>
            {punto.componentes.map((c, i) => (
              <div className="comp-componente" key={c.nombre} style={{ animationDelay: `${i * 70}ms` }}>
                <h5>{c.nombre}</h5>
                <p>{c.nota}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="comp-pista">
          La compostera está trabajando: las moscas vuelan libres, las larvas se mueven enterradas en
          el residuo y las prepupas se cosechan solas por la rampa.
        </p>
      )}
    </div>
  )
}
