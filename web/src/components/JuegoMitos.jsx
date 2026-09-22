import { useState } from 'react'
import { mitos } from '../data/mosca.js'

/**
 * El juego «¿mito o verdad?» de la primera estación, jugable en la web.
 *
 * Funciona igual que con las tarjetas de semáforo: el visitante se compromete con
 * una respuesta antes de ver la explicación. Ese orden es deliberado —es una
 * evaluación diagnóstica encubierta— y por eso la respuesta no se revela sola.
 *
 * No se castiga el error: acertar o fallar muestran la misma explicación. Lo que
 * importa es lo que se descubre, no el puntaje.
 */
export default function JuegoMitos() {
  const [respuestas, setRespuestas] = useState({})

  const responder = (id, dijoVerdad) => {
    if (respuestas[id]) return
    setRespuestas((prev) => ({ ...prev, [id]: dijoVerdad }))
  }

  const contestadas = Object.keys(respuestas).length
  const aciertos = mitos.filter((m) => respuestas[m.id] !== undefined && respuestas[m.id] === m.esVerdad).length

  return (
    <>
      <div className="vis-rejilla tres">
        {mitos.map((m) => {
          const respondida = respuestas[m.id] !== undefined
          const dijoVerdad = respuestas[m.id]
          const acerto = respondida && dijoVerdad === m.esVerdad

          return (
            <div className="mito-carta" key={m.id}>
              <p className="mito-afirmacion">{m.afirmacion}</p>

              <div className="mito-botones">
                <button
                  className={`mito-btn verdad${respondida && dijoVerdad === true ? ` elegida ${acerto ? 'acierto' : 'fallo'}` : ''}`}
                  onClick={() => responder(m.id, true)}
                  disabled={respondida}
                >
                  Verdad
                </button>
                <button
                  className={`mito-btn mito${respondida && dijoVerdad === false ? ` elegida ${acerto ? 'acierto' : 'fallo'}` : ''}`}
                  onClick={() => responder(m.id, false)}
                  disabled={respondida}
                >
                  Mito
                </button>
              </div>

              {respondida && (
                <div className="mito-respuesta">
                  <span className="mito-veredicto">
                    {acerto ? '¡Eso es! ' : 'Casi. '}
                    {m.esVerdad ? 'Es verdad.' : 'Es un mito.'}
                  </span>
                  {m.respuesta}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {contestadas > 0 && (
        <p
          style={{
            textAlign: 'center',
            marginTop: '1.75rem',
            fontSize: '0.95rem',
            color: 'var(--tinta-2)',
          }}
          aria-live="polite"
        >
          {contestadas === mitos.length ? (
            <>
              Acertaste <strong>{aciertos}</strong> de {mitos.length}. En la ruta este mismo juego abre la
              primera estación — y casi nadie las acierta todas la primera vez.
            </>
          ) : (
            <>
              Llevas {contestadas} de {mitos.length}.
            </>
          )}
        </p>
      )}
    </>
  )
}
