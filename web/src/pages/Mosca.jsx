import { Link } from 'react-router-dom'
import JuegoMitos from '../components/JuegoMitos.jsx'
import MoscaAnimada from '../components/MoscaAnimada.jsx'
import Revelar from '../components/Revelar.jsx'
import { comparacion, identidad } from '../data/mosca.js'
import { etapas } from '../data/ciclo.js'

/**
 * «¿Quién es esta mosca?» — la página que desarma el prejuicio.
 *
 * Es la estación 1 hecha web: el visitante se compromete con una respuesta antes de
 * saber, y solo después descubre. El orden importa más que el contenido.
 */
export default function Mosca() {
  return (
    <>
      <section className="vis-seccion">
        <div className="vis-ancho">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 240px)',
              gap: '2rem',
              alignItems: 'center',
            }}
            className="mosca-cabecera"
          >
            <Revelar>
              <p className="vis-rotulo">Hermetia illucens</p>
              <h1 className="vis-titulo">
                La mosca que <em>no molesta</em>
              </h1>
              <p className="vis-bajada">
                Casi todo lo que sabemos de las moscas viene de una sola: la mosca común, la que se
                para en la basura y después en la comida. Esta es otra cosa. Vale la pena mirarla sin
                el prejuicio puesto.
              </p>
            </Revelar>
            <Revelar retraso={150}>
              <MoscaAnimada className="vis-mosca" />
            </Revelar>
          </div>

          <Revelar retraso={200}>
            <div className="vis-rejilla cuatro" style={{ marginTop: '2.5rem' }}>
              {identidad.map((d) => (
                <div className="vis-carta" key={d.etiqueta}>
                  <p
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--tinta-3)',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {d.etiqueta}
                  </p>
                  <h4 style={{ marginBottom: '0.25rem' }}>{d.valor}</h4>
                  <p style={{ fontSize: '0.82rem' }}>{d.nota}</p>
                </div>
              ))}
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── MITO O VERDAD ───────────────────────────────────────────── */}
      <section className="vis-seccion" style={{ background: 'var(--papel-2)' }}>
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Como en la primera estación
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                ¿Mito o <em>verdad</em>?
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                Responda primero, sin mirar. Así se juega en la ruta con las tarjetas de semáforo, y así
                descubrimos entre todos qué creíamos que era cierto.
              </p>
            </div>
          </Revelar>

          <Revelar retraso={120}>
            <JuegoMitos />
          </Revelar>
        </div>
      </section>

      {/* ── COMPARACIÓN ─────────────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Cómo distinguirlas
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto' }}>
                Una al lado de <em>la otra</em>
              </h2>
            </div>
          </Revelar>

          <Revelar retraso={120}>
            <div className="vis-comparacion">
              {[comparacion.soldado, comparacion.comun].map((m) => (
                <div className="vis-comp-col" key={m.nombre}>
                  <div className="vis-comp-cabeza" style={{ background: m.color }}>
                    {m.nombre}
                  </div>
                  <ul className="vis-comp-lista">
                    {m.rasgos.map((r) => (
                      <li key={r} style={{ '--punto': m.color }}>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── LAS CINCO FORMAS ────────────────────────────────────────── */}
      <section className="vis-seccion vis-oscuro">
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2.2rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Una vida, cinco cuerpos
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                Se transforma <em>por completo</em>
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                A esto se le llama metamorfosis completa: lo mismo que hace la oruga para volverse
                mariposa. El animal se deshace por dentro y se vuelve a armar.
              </p>
            </div>
          </Revelar>

          <div className="vis-rejilla tres">
            {etapas.map((e, i) => (
              <Revelar key={e.id} retraso={i * 80}>
                <article className="vis-carta" style={{ height: '100%', borderColor: e.color }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '0.7rem',
                    }}
                  >
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: '50%',
                        background: e.color,
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '1.1rem',
                        flexShrink: 0,
                      }}
                    >
                      {e.icono}
                    </span>
                    <div>
                      <h4 style={{ marginBottom: 0 }}>{e.nombre}</h4>
                      <span style={{ fontSize: '0.78rem', color: e.color, fontWeight: 700 }}>
                        {e.duracion}
                      </span>
                    </div>
                  </div>
                  <p>{e.sencillo}</p>
                </article>
              </Revelar>
            ))}
          </div>

          <Revelar retraso={200}>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <Link to="/ruta" className="vis-boton">
                Venir a verla en vivo →
              </Link>
            </div>
          </Revelar>
        </div>
      </section>
    </>
  )
}
