import { useState } from 'react'
import { moleculas } from '../data/biologia.js'
import { buscarIndicador } from '../data/indicadores.js'

/**
 * Moléculas de interés — el análogo del Molecule Viewer de ePlant.
 * Cuando una molécula tiene un indicador asociado se enlaza con el resto de MSNDatos.
 */
export default function VistaMolecula({ onIrAIndicador }) {
  const [moleculaId, setMoleculaId] = useState(moleculas[0].id)
  const molecula = moleculas.find((m) => m.id === moleculaId)
  const indicadorLigado = molecula.indicador ? buscarIndicador(molecula.indicador) : null

  return (
    <div className="dos-columnas">
      <div>
        <div className="rejilla-nodos" style={{ marginBottom: '1.5rem' }}>
          {moleculas.map((m) => {
            const activa = m.id === moleculaId
            return (
              <button
                key={m.id}
                type="button"
                className={`nodo-tarjeta${activa ? ' activa' : ''}`}
                style={{ background: activa ? 'rgba(45,92,66,0.1)' : 'var(--vm)' }}
                onClick={() => setMoleculaId(m.id)}
                aria-pressed={activa}
              >
                <h4 style={{ color: activa ? 'var(--lima)' : 'var(--blanco)' }}>{m.nombre}</h4>
                <span className="unidad" style={{ color: 'var(--suave)', fontFamily: 'ui-monospace, Menlo, monospace' }}>
                  {m.formula}
                </span>
                <p className="detalle" style={{ color: 'var(--hoja)' }}>
                  {m.clase}
                </p>
              </button>
            )
          })}
        </div>

        <div className="bloque">
          <h4>Función biológica</h4>
          <p>{molecula.funcion}</p>
        </div>
        <div className="bloque">
          <h4>Aplicación</h4>
          <p>{molecula.aplicacion}</p>
        </div>
      </div>

      <aside>
        <div className="bloque">
          <h4>{molecula.nombre}</h4>
          <dl>
            <div className="panel-dato">
              <dt>Fórmula</dt>
              <dd style={{ fontFamily: 'ui-monospace, Menlo, monospace' }}>{molecula.formula}</dd>
            </div>
            <div className="panel-dato">
              <dt>Clase</dt>
              <dd>{molecula.clase}</dd>
            </div>
            <div className="panel-dato">
              <dt>Ubicación</dt>
              <dd>{molecula.ubicacion}</dd>
            </div>
          </dl>

          {indicadorLigado ? (
            <>
              <p style={{ fontSize: '0.78rem', color: 'var(--hoja)', margin: '1rem 0 0.6rem', fontWeight: 300, lineHeight: 1.6 }}>
                Esta molécula se mide con el indicador{' '}
                <strong style={{ color: 'var(--lima)', fontWeight: 500 }}>{indicadorLigado.id}</strong>.
              </p>
              <button type="button" className="perfil-btn activo" onClick={() => onIrAIndicador?.(indicadorLigado.id)}>
                Ver {indicadorLigado.nombre}
              </button>
            </>
          ) : (
            <p style={{ fontSize: '0.76rem', color: 'var(--suave)', marginTop: '1rem', fontStyle: 'italic' }}>
              Sin indicador cuantitativo en la plataforma todavía.
            </p>
          )}
        </div>
      </aside>
    </div>
  )
}
