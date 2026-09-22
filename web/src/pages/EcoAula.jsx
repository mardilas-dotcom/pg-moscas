import { useState } from 'react'
import { perfiles, estaciones, sellos, modulos, guiaFacilitadores, instrumentos } from '../data/ecoaula.js'

/**
 * Ruta pedagógica de la EcoAula.
 *
 * El selector de perfil filtra los guiones de cada estación: «todos» los muestra
 * desplegables, y un perfil concreto muestra solo el suyo, ya abierto — que es como lo
 * usa un facilitador durante el recorrido.
 */
export default function EcoAula() {
  const [perfilActivo, setPerfilActivo] = useState('todos')
  const [abiertos, setAbiertos] = useState({})

  const alternar = (clave) => setAbiertos((prev) => ({ ...prev, [clave]: !prev[clave] }))

  const perfilesVisibles = perfilActivo === 'todos' ? perfiles : perfiles.filter((p) => p.id === perfilActivo)

  const nota =
    perfilActivo === 'todos'
      ? 'Mostrando los tres guiones de cada estación. Selecciona un perfil para ver solo el suyo.'
      : (() => {
          const p = perfiles.find((x) => x.id === perfilActivo)
          return `Perfil ${p.id.toUpperCase()} — ${p.nombre} (${p.publico}): enfoque ${p.enfoque.toLowerCase()}. Pregunta guía: ${p.pregunta}`
        })()

  return (
    <>
      <div className="contenido">
        <p className="etiqueta-seccion">Ruta pedagógica</p>
        <h1 className="titulo-seccion">Camino Mosca Soldado Negra</h1>
        <p className="parrafo" style={{ marginBottom: '2rem' }}>
          Una ruta de aprendizaje de cuatro estaciones en el campus de la UNAL Sede La Paz. Cada
          estación otorga un sello del pasaporte y corresponde a una etapa de la metamorfosis.
        </p>

        {/* Selector de perfil */}
        <div id="perfiles" className="perfiles-barra">
          <span style={{ fontSize: '0.72rem', fontWeight: 500, color: 'var(--suave)' }}>Ver para:</span>
          <button
            className={`perfil-btn${perfilActivo === 'todos' ? ' activo' : ''}`}
            onClick={() => setPerfilActivo('todos')}
          >
            Todos
          </button>
          {perfiles.map((p) => (
            <button
              key={p.id}
              className={`perfil-btn${perfilActivo === p.id ? ' activo' : ''}`}
              onClick={() => setPerfilActivo(p.id)}
              style={perfilActivo === p.id ? { borderColor: p.color, color: p.color } : undefined}
            >
              {p.id.toUpperCase()} — {p.nombre}
            </button>
          ))}
        </div>
        <p className="perfil-nota">{nota}</p>

        {/* Estaciones */}
        <div className="estaciones">
          {estaciones.map((est) => (
            <article className="estacion" key={est.id}>
              <div className="estacion-icono" aria-hidden="true">
                {est.icono}
              </div>
              <div>
                <span className="estacion-sello">Sello: {est.sello}</span>
                <h3>
                  {est.codigo} — {est.nombre}
                </h3>
                <p className="estacion-meta">
                  ⏱ {est.duracion} · {est.lugar}
                </p>
                <p className="estacion-desc">{est.descripcion}</p>

                <div>
                  {perfilesVisibles.map((p) => {
                    const clave = `${est.id}-${p.id}`
                    const guion = est.guiones[p.id]
                    const abierto = perfilActivo !== 'todos' || abiertos[clave]
                    return (
                      <div className="guion" key={clave}>
                        <button
                          className="guion-cabecera"
                          onClick={() => alternar(clave)}
                          aria-expanded={Boolean(abierto)}
                          disabled={perfilActivo !== 'todos'}
                        >
                          <span
                            className="guion-insignia"
                            style={{ background: `${p.color}22`, color: p.color }}
                          >
                            Perfil {p.id.toUpperCase()}
                          </span>
                          <span className="guion-nombre">{p.nombre}</span>
                          <span className="guion-enfoque">{p.enfoque}</span>
                        </button>
                        {abierto && (
                          <div className="guion-cuerpo">
                            <p className="guion-objetivo">Objetivo: {guion.objetivo}</p>
                            <p>{guion.actividad}</p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Pasaporte */}
      <section className="seccion-ancha" id="pasaporte">
        <div className="contenido">
          <p className="etiqueta-seccion">Instrumento de evaluación</p>
          <h2 className="titulo-seccion" style={{ fontSize: '1.5rem' }}>
            El pasaporte de la metamorfosis
          </h2>
          <p className="parrafo">
            Libreta de ocho páginas que cada visitante recibe al inicio y conserva al final. El sello
            no certifica asistencia: se otorga únicamente al completar el mini-reto de cada estación.
          </p>
          <div className="sellos">
            {sellos.map((s) => (
              <div className={`sello${s.especial ? ' especial' : ''}`} key={s.nombre}>
                <div className="sello-icono" aria-hidden="true">
                  {s.icono}
                </div>
                <div className="sello-nombre">{s.nombre}</div>
                <div className="sello-estacion">{s.estacion}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Módulos */}
      <div className="contenido" id="modulos">
        <p className="etiqueta-seccion">Profundización</p>
        <h2 className="titulo-seccion">Módulos especiales</h2>
        <p className="parrafo" style={{ marginBottom: '1.5rem' }}>
          Se activan después de ciertas estaciones según el perfil. Quien completa uno recibe el sello
          de Especialista.
        </p>
        <div className="rejilla-herramientas">
          {modulos.map((m) => (
            <div className="tarjeta" key={m.id}>
              <span className="chip acento" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                {m.codigo} · {m.perfil}
              </span>
              <h3>{m.nombre}</h3>
              <p className="tarjeta-subtitulo">{m.activacion}</p>
              <p>{m.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Facilitadores */}
      <section className="seccion-ancha" id="facilitadores">
        <div className="contenido">
          <p className="etiqueta-seccion">Para facilitadores y docentes</p>
          <h2 className="titulo-seccion" style={{ fontSize: '1.5rem' }}>
            Guía de implementación
          </h2>
          <p className="parrafo" style={{ marginBottom: '1.5rem' }}>
            Información operativa para quienes guían la ruta. No se asume experiencia previa con la
            especie.
          </p>
          <div className="rejilla-herramientas">
            {guiaFacilitadores.map((g) => (
              <div className="tarjeta" key={g.titulo}>
                <h3 style={{ color: 'var(--lima)', fontSize: '0.92rem' }}>{g.titulo}</h3>
                <ul style={{ listStyle: 'none', marginTop: '0.6rem' }}>
                  {g.puntos.map((p) => (
                    <li
                      key={p}
                      style={{
                        fontSize: '0.79rem',
                        fontWeight: 300,
                        lineHeight: 1.7,
                        color: 'var(--hoja)',
                        marginBottom: '0.3rem',
                      }}
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div id="evaluacion" style={{ marginTop: '2.5rem' }}>
            <p className="etiqueta-seccion">Síntesis de instrumentos</p>
            <div className="tabla-envoltorio">
              <table className="tabla">
                <thead>
                  <tr>
                    <th>Instrumento</th>
                    <th>Evidencia</th>
                    <th>Análisis posible</th>
                  </tr>
                </thead>
                <tbody>
                  {instrumentos.map((i) => (
                    <tr key={i.instrumento}>
                      <td>{i.instrumento}</td>
                      <td>{i.evidencia}</td>
                      <td>{i.analisis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
