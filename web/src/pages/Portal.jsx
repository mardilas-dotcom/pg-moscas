import { useState } from 'react'
import { secciones, herramientasDe } from '../data/herramientas.js'
import TarjetaHerramienta from '../components/TarjetaHerramienta.jsx'

/**
 * Página principal.
 *
 * Dos secciones en pestañas — Biología y Eco-Aula — sobre una rejilla de tarjetas,
 * igual que bar.utoronto.ca organiza «Gene Expression and Protein Tools» y
 * «Other Genomic Tools». Biología es la pestaña activa al cargar.
 */
export default function Portal() {
  const [seccionActiva, setSeccionActiva] = useState(secciones[0].id)
  const seccion = secciones.find((s) => s.id === seccionActiva)
  const herramientas = herramientasDe(seccionActiva)

  return (
    <>
      <header className="portal-hero">
        <p className="portal-tag">EcoAula de Paz · UNAL Sede La Paz · Cesar, Colombia</p>
        <h1>
          Herramientas de <em>Hermetia illucens</em>
        </h1>
        <p className="portal-sub">
          Plataforma de biología y pedagogía de la mosca soldado negra. Explora el organismo por niveles
          de organización o recorre la ruta que lo lleva al aula y al territorio.
        </p>
      </header>

      <div className="tabbar" role="tablist" aria-label="Secciones de la plataforma">
        {secciones.map((s) => {
          const activa = s.id === seccionActiva
          return (
            <button
              key={s.id}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={activa}
              aria-controls={`panel-${s.id}`}
              className={`tabbar-btn${activa ? ' activo' : ''}`}
              onClick={() => setSeccionActiva(s.id)}
            >
              {s.nombre}
              <span className="tabbar-cuenta">{herramientasDe(s.id).length}</span>
            </button>
          )
        })}
      </div>

      <section className="panel-seccion" role="tabpanel" id={`panel-${seccion.id}`} aria-labelledby={`tab-${seccion.id}`}>
        <div className="panel-cabecera">
          <p className="etiqueta-seccion">{seccion.nombre}</p>
          <h2 className="titulo-seccion">{seccion.titulo}</h2>
          <p className="parrafo">{seccion.descripcion}</p>
        </div>

        <div className="rejilla-herramientas">
          {herramientas.map((h) => (
            <TarjetaHerramienta key={h.id} herramienta={h} />
          ))}
        </div>
      </section>
    </>
  )
}
