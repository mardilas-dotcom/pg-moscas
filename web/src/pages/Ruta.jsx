import MapaRuta from '../components/MapaRuta.jsx'
import Revelar from '../components/Revelar.jsx'
import { estaciones, sellos, perfiles, practico, cierre } from '../data/ruta.js'
import { buscarEtapa } from '../data/ciclo.js'

/**
 * La ruta «Camino mosca soldado negra» contada para quien va a venir.
 *
 * Se organiza como el recorrido real: qué es, dónde queda, qué pasa en cada parada
 * y cómo termina. El detalle pedagógico (rúbricas, evaluación, módulos) vive en la
 * página de docentes: aquí solo va lo que un visitante necesita.
 */
export default function Ruta() {
  return (
    <>
      {/* ── ENCABEZADO ──────────────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-medio">
          <Revelar>
            <p className="vis-rotulo">Cuatro paradas · dos horas · a pie</p>
            <h1 className="vis-titulo">
              Complete su <em>propia metamorfosis</em>
            </h1>
            <p className="vis-bajada">
              La ruta recorre el campus de la Universidad Nacional en La Paz. Cada parada corresponde a
              una etapa de la vida de la mosca, y en cada una usted gana un sello para su pasaporte.
              Cuando junta los cuatro, el pasaporte arma el ciclo completo.
            </p>
            <p className="vis-bajada" style={{ marginTop: '1rem' }}>
              El sello no se gana por venir. Se gana cuando completa el reto de la parada.
            </p>
          </Revelar>
        </div>
      </section>

      {/* ── MAPA ────────────────────────────────────────────────────── */}
      <section className="vis-seccion compacta" style={{ background: 'var(--papel-2)' }}>
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Dónde queda
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto' }}>
                El recorrido
              </h2>
            </div>
          </Revelar>
          <Revelar retraso={120}>
            <MapaRuta />
          </Revelar>
        </div>
      </section>

      {/* ── LAS ESTACIONES ──────────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-ancho">
          <Revelar>
            <div style={{ marginBottom: '2rem' }}>
              <p className="vis-rotulo">Parada por parada</p>
              <h2 className="vis-titulo">Qué pasa en cada una</h2>
            </div>
          </Revelar>

          <div className="est-lista">
            {estaciones.map((e, i) => {
              const color = buscarEtapa(e.etapa).color
              return (
                <Revelar key={e.id} retraso={i * 80}>
                  <article className="est-carta" style={{ '--color-est': color }}>
                    <div className="est-lomo">
                      <span className="est-lomo-num">{e.numero}</span>
                      <span className="est-lomo-icono">{e.icono}</span>
                      <span className="est-lomo-sello">Sello {e.sello}</span>
                    </div>

                    <div className="est-cuerpo">
                      <div className="est-meta">
                        <span className="est-pastilla">⏱ {e.duracion}</span>
                        <span className="est-pastilla">📍 {e.lugar}</span>
                        <span className="est-pastilla">{e.subtitulo}</span>
                      </div>

                      <h3 className="vis-subtitulo" style={{ marginBottom: '0.6rem' }}>
                        {e.nombre}
                      </h3>

                      <p className="est-metafora">«{e.metafora}»</p>

                      <div className="est-bloque">
                        <h5>Para qué</h5>
                        <p>{e.objetivo}</p>
                      </div>

                      <div className="est-bloque">
                        <h5>Qué hacemos</h5>
                        <p>{e.queHacemos}</p>
                      </div>

                      {e.variante && (
                        <p className="est-nota">
                          <span aria-hidden="true">↔</span>
                          <span>{e.variante}</span>
                        </p>
                      )}
                      {e.regla && (
                        <p className="est-nota">
                          <span aria-hidden="true">•</span>
                          <span>{e.regla}</span>
                        </p>
                      )}

                      <p className="est-pregunta">{e.pregunta}</p>
                    </div>
                  </article>
                </Revelar>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── PASAPORTE ───────────────────────────────────────────────── */}
      <section className="vis-seccion" style={{ background: 'var(--papel-2)' }}>
        <div className="vis-medio">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Se lo lleva a casa
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                El pasaporte de la <em>metamorfosis</em>
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                Una libretica que recibe al llegar y se lleva al final. Ahí van los sellos, sus dibujos,
                sus respuestas y la pregunta que se le ocurra en cada parada.
              </p>
            </div>
          </Revelar>

          <Revelar retraso={120}>
            <div className="sellos-fila">
              {sellos.map((s, i) => (
                <div
                  className="sello-v"
                  key={s.id}
                  style={{ '--color-sello': s.color, '--giro': `${(i % 2 ? 1 : -1) * (3 + i)}deg` }}
                >
                  <span className="sello-v-icono">{s.icono}</span>
                  <span className="sello-v-nombre">{s.nombre}</span>
                  <span className="sello-v-est">{s.estacion}</span>
                </div>
              ))}
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── PERFILES ────────────────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                No hay una sola visita
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                La ruta se acomoda a <em>quién viene</em>
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                Son las mismas cuatro paradas, pero no se cuentan igual. Un niño de ocho años y un
                campesino que lleva treinta años en su finca no necesitan lo mismo — y ninguno de los
                dos necesita una clase.
              </p>
            </div>
          </Revelar>

          <div className="vis-rejilla tres">
            {perfiles.map((p, i) => (
              <Revelar key={p.id} retraso={i * 90}>
                <div className="perfil-v" style={{ height: '100%' }}>
                  <div className="perfil-v-cabeza" style={{ background: p.color }}>
                    <span className="perfil-v-letra">{p.letra}</span>
                    <div>
                      <h4>{p.nombre}</h4>
                      <p className="perfil-v-quienes">{p.quienes}</p>
                    </div>
                  </div>
                  <div className="perfil-v-cuerpo">
                    <p className="perfil-v-pregunta">«{p.pregunta}»</p>
                    <p>{p.como}</p>
                  </div>
                </div>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ── CIERRE Y DATOS PRÁCTICOS ────────────────────────────────── */}
      <section className="vis-seccion vis-oscuro">
        <div className="vis-medio">
          <Revelar>
            <p className="vis-rotulo">{cierre.duracion}</p>
            <h2 className="vis-titulo">{cierre.titulo}</h2>
            <p className="vis-bajada">{cierre.texto}</p>

            <ol style={{ listStyle: 'none', marginTop: '1.5rem', display: 'grid', gap: '0.6rem' }}>
              {cierre.pasos.map((p, i) => (
                <li
                  key={p}
                  style={{
                    display: 'flex',
                    gap: '0.75rem',
                    alignItems: 'flex-start',
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                    color: 'rgba(245,239,226,0.8)',
                  }}
                >
                  <span
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      background: 'var(--lima)',
                      color: 'var(--verde-hondo)',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </span>
                  {p}
                </li>
              ))}
            </ol>
          </Revelar>

          <Revelar retraso={150}>
            <div style={{ marginTop: '3rem' }}>
              <p className="vis-rotulo">Antes de venir</p>
              <div className="practico-fila">
                {practico.map((d) => (
                  <div className="practico-item" key={d.etiqueta}>
                    <p className="practico-etq">{d.etiqueta}</p>
                    <p className="practico-valor">{d.valor}</p>
                    <p className="practico-nota">{d.nota}</p>
                  </div>
                ))}
              </div>
            </div>
          </Revelar>
        </div>
      </section>
    </>
  )
}
