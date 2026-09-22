import { Link } from 'react-router-dom'
import Revelar from '../components/Revelar.jsx'
import { modulos, guiaFacilitadores, instrumentos, estaciones as estacionesDetalle, perfiles as perfilesDetalle } from '../data/ecoaula.js'

/**
 * Entrada para docentes, facilitadores e investigadores.
 *
 * Es la puerta discreta al material técnico: el detalle operativo de cada estación,
 * los módulos de profundización, los instrumentos de evaluación y el explorador de
 * datos MSNDatos. Nada de esto va delante de un niño; todo esto lo necesita quien guía.
 */
export default function Docentes() {
  return (
    <>
      <section className="vis-seccion">
        <div className="vis-medio">
          <Revelar>
            <p className="vis-rotulo">Para quien guía</p>
            <h1 className="vis-titulo">
              Docentes y <em>facilitadores</em>
            </h1>
            <p className="vis-bajada">
              El material operativo de la ruta: cómo se decide el perfil de un grupo, qué se evalúa en
              cada parada y con qué, los módulos de profundización y el explorador de datos de la
              especie. No se asume experiencia previa con la mosca soldado negra.
            </p>
          </Revelar>
        </div>
      </section>

      {/* ── CÓMO SE GUÍA ────────────────────────────────────────────── */}
      <section className="vis-seccion compacta" style={{ background: 'var(--papel-2)' }}>
        <div className="vis-ancho">
          <Revelar>
            <p className="vis-rotulo">Operación</p>
            <h2 className="vis-titulo" style={{ marginBottom: '1.5rem' }}>
              Cómo se guía un grupo
            </h2>
          </Revelar>

          <div className="vis-rejilla dos">
            {guiaFacilitadores.map((g, i) => (
              <Revelar key={g.titulo} retraso={i * 80}>
                <div className="vis-carta" style={{ height: '100%' }}>
                  <h4>{g.titulo}</h4>
                  <ul style={{ listStyle: 'none', marginTop: '0.6rem', display: 'grid', gap: '0.4rem' }}>
                    {g.puntos.map((p) => (
                      <li
                        key={p}
                        style={{
                          fontSize: '0.89rem',
                          lineHeight: 1.6,
                          color: 'var(--tinta-2)',
                          display: 'flex',
                          gap: '0.5rem',
                        }}
                      >
                        <span style={{ color: 'var(--lima)', fontWeight: 700 }}>·</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ── GUIONES POR PERFIL ──────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-ancho">
          <Revelar>
            <p className="vis-rotulo">Guiones</p>
            <h2 className="vis-titulo" style={{ marginBottom: '0.8rem' }}>
              Objetivo y actividad por perfil
            </h2>
            <p className="vis-parrafo" style={{ marginBottom: '1.75rem' }}>
              Las cuatro estaciones son el núcleo común: todos los perfiles las recorren. Lo que cambia
              es el guion — el objetivo de aprendizaje y la actividad con la que se alcanza.
            </p>
          </Revelar>

          <div style={{ display: 'grid', gap: '1.2rem' }}>
            {estacionesDetalle.map((est, i) => (
              <Revelar key={est.id} retraso={i * 70}>
                <div className="vis-carta">
                  <h4 style={{ marginBottom: '0.15rem' }}>
                    {est.codigo} — {est.nombre}
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--tinta-3)', marginBottom: '1rem' }}>
                    Sello {est.sello} · {est.duracion} · {est.lugar}
                  </p>

                  <div style={{ display: 'grid', gap: '0.75rem' }}>
                    {perfilesDetalle.map((p) => {
                      const guion = est.guiones[p.id]
                      if (!guion) return null
                      return (
                        <div
                          key={p.id}
                          style={{
                            borderLeft: `3px solid ${p.color}`,
                            paddingLeft: '0.9rem',
                          }}
                        >
                          <p
                            style={{
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              letterSpacing: '0.07em',
                              textTransform: 'uppercase',
                              color: p.color,
                              marginBottom: '0.25rem',
                            }}
                          >
                            Perfil {p.id.toUpperCase()} · {p.nombre}
                          </p>
                          <p style={{ fontSize: '0.87rem', lineHeight: 1.6, color: 'var(--tinta)', marginBottom: '0.2rem' }}>
                            <strong>Objetivo:</strong> {guion.objetivo}
                          </p>
                          <p style={{ fontSize: '0.87rem', lineHeight: 1.65, color: 'var(--tinta-2)' }}>
                            {guion.actividad}
                          </p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ── MÓDULOS ─────────────────────────────────────────────────── */}
      <section className="vis-seccion" style={{ background: 'var(--papel-2)' }}>
        <div className="vis-ancho">
          <Revelar>
            <p className="vis-rotulo">Profundización</p>
            <h2 className="vis-titulo" style={{ marginBottom: '0.8rem' }}>
              Módulos especiales
            </h2>
            <p className="vis-parrafo" style={{ marginBottom: '1.75rem' }}>
              Se activan según el perfil y el tiempo disponible. Quien completa uno recibe el sello de
              Especialista, el quinto, sin alterar la metamorfosis de cuatro etapas del pasaporte.
            </p>
          </Revelar>

          <div className="vis-rejilla tres">
            {modulos.map((m, i) => (
              <Revelar key={m.id} retraso={i * 90}>
                <div className="vis-carta" style={{ height: '100%' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 999,
                      background: 'var(--prepupa)',
                      color: '#fff',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {m.codigo} · {m.perfil}
                  </span>
                  <h4>{m.nombre}</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--tinta-3)', marginBottom: '0.5rem' }}>
                    {m.activacion}
                  </p>
                  <p>{m.descripcion}</p>
                </div>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVALUACIÓN ──────────────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-ancho">
          <Revelar>
            <p className="vis-rotulo">Evidencias</p>
            <h2 className="vis-titulo" style={{ marginBottom: '1.5rem' }}>
              Instrumentos de evaluación
            </h2>
          </Revelar>

          <Revelar retraso={100}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: 560, borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr>
                    {['Instrumento', 'Evidencia', 'Análisis posible'].map((h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: 'left',
                          padding: '0.7rem 0.9rem',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          letterSpacing: '0.09em',
                          textTransform: 'uppercase',
                          color: 'var(--verde)',
                          borderBottom: '2px solid var(--tinta)',
                        }}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {instrumentos.map((ins) => (
                    <tr key={ins.instrumento}>
                      <td
                        style={{
                          padding: '0.7rem 0.9rem',
                          borderBottom: '1px solid var(--borde)',
                          fontWeight: 600,
                          color: 'var(--tinta)',
                        }}
                      >
                        {ins.instrumento}
                      </td>
                      <td style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid var(--borde)', color: 'var(--tinta-2)' }}>
                        {ins.evidencia}
                      </td>
                      <td style={{ padding: '0.7rem 0.9rem', borderBottom: '1px solid var(--borde)', color: 'var(--tinta-2)' }}>
                        {ins.analisis}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── EXPLORADOR ──────────────────────────────────────────────── */}
      <section className="vis-seccion vis-oscuro">
        <div className="vis-medio" style={{ textAlign: 'center' }}>
          <Revelar>
            <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
              Herramienta técnica
            </p>
            <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
              MSNDatos — <em>explorador de datos</em>
            </h2>
            <p className="vis-bajada" style={{ margin: '0 auto 1.75rem' }}>
              Un explorador de la especie por niveles de organización biológica, construido como
              análogo de ePlant: se elige un indicador y se proyecta su valor sobre las etapas del
              ciclo, la anatomía, las zonas del criadero y la red ecológica. Es material de consulta
              para el perfil B y para el módulo del laboratorio.
            </p>
            <Link to="/msndatos" className="vis-boton">
              Abrir MSNDatos →
            </Link>
            <p style={{ marginTop: '1.5rem', fontSize: '0.82rem', opacity: 0.55, maxWidth: '46ch', margin: '1.5rem auto 0', lineHeight: 1.6 }}>
              Las cifras del explorador son valores de referencia de literatura, no mediciones de la
              EcoAula. Cada indicador declara su estado.
            </p>
          </Revelar>
        </div>
      </section>
    </>
  )
}
