import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { niveles, buscarNivel, nivelPorDefecto } from '../data/niveles.js'
import { indicadores, buscarIndicador, indicadorPorDefecto } from '../data/indicadores.js'
import IconoNivel from '../components/IconoNivel.jsx'
import EscalaColor from '../components/EscalaColor.jsx'
import VistaMundo from '../views/VistaMundo.jsx'
import VistaCiclo from '../views/VistaCiclo.jsx'
import VistaCriadero from '../views/VistaCriadero.jsx'
import VistaOrganismo from '../views/VistaOrganismo.jsx'
import VistaInteracciones from '../views/VistaInteracciones.jsx'
import VistaMolecula from '../views/VistaMolecula.jsx'
import VistaDatos from '../views/VistaDatos.jsx'

/**
 * MSNDatos — explorador por niveles de organización biológica.
 *
 * Réplica estructural de ePlant: se elige un indicador (el «gen») en la barra superior
 * y se recorre la escalera de niveles de la izquierda. El indicador persiste entre
 * niveles, igual que el gen seleccionado persiste al cambiar de vista en ePlant.
 *
 * El nivel vive en la URL (`?nivel=`) para que el portal pueda enlazar directo a una
 * vista concreta y para que un enlace compartido abra lo que el remitente veía.
 */
export default function MSNDatos() {
  const [params, setParams] = useSearchParams()
  const [indicadorId, setIndicadorId] = useState(indicadorPorDefecto)

  const nivelId = params.get('nivel') ?? nivelPorDefecto
  const nivel = buscarNivel(nivelId)
  const indicador = buscarIndicador(indicadorId)

  // Un `?nivel=` desconocido se normaliza en la URL en lugar de fallar en silencio.
  useEffect(() => {
    if (nivel.id !== nivelId) {
      setParams({ nivel: nivel.id }, { replace: true })
    }
  }, [nivel.id, nivelId, setParams])

  const irANivel = (id) => setParams({ nivel: id })

  const vistas = {
    mundo: <VistaMundo />,
    ciclo: <VistaCiclo indicador={indicador} />,
    criadero: <VistaCriadero indicador={indicador} />,
    organismo: <VistaOrganismo indicador={indicador} />,
    interacciones: <VistaInteracciones />,
    molecula: <VistaMolecula onIrAIndicador={setIndicadorId} />,
    datos: <VistaDatos indicador={indicador} />,
  }

  // Mundo e Interacciones son cualitativas: no proyectan el indicador.
  const usaIndicador = !['mundo', 'interacciones'].includes(nivel.id)

  return (
    <div className="msndatos">
      {/* Escalera de niveles biológicos */}
      <nav className="niveles" aria-label="Niveles de organización biológica">
        <p className="niveles-titulo">
          Niveles
          <br />
          biológicos
        </p>
        {niveles.map((n) => {
          const activo = n.id === nivel.id
          return (
            <button
              key={n.id}
              className={`nivel-btn${activo ? ' activo' : ''}`}
              onClick={() => irANivel(n.id)}
              aria-current={activo ? 'page' : undefined}
              title={`${n.titulo} · equivale a ${n.equivalente} en ePlant`}
            >
              <span className="nivel-escalon" style={{ height: `${10 + n.zoom * 4}px` }} aria-hidden="true" />
              <IconoNivel tipo={n.id} />
              <span>{n.nombre}</span>
            </button>
          )
        })}
      </nav>

      {/* Área central */}
      <div className="msndatos-centro">
        <div className="msndatos-barra">
          <div className="selector-indicador">
            <label htmlFor="indicador">Indicador</label>
            <select id="indicador" value={indicadorId} onChange={(e) => setIndicadorId(e.target.value)}>
              {indicadores.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.nombre} — {i.categoria}
                </option>
              ))}
            </select>
          </div>
          <code className="codigo-indicador">{indicador.id}</code>
        </div>

        <div className="msndatos-lienzo">
          <header className="vista-cabecera">
            <p className="etiqueta-seccion">
              Nivel {nivel.zoom} de {niveles.length} · equivale a {nivel.equivalente}
            </p>
            <h2>{nivel.titulo}</h2>
            <p>{nivel.descripcion}</p>
          </header>

          {vistas[nivel.id]}
        </div>
      </div>

      {/* Panel de contexto */}
      <aside className="msndatos-panel">
        <div className="panel-bloque">
          <h4>Indicador activo</h4>
          <p style={{ color: 'var(--blanco)', fontWeight: 500, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
            {indicador.nombre}
          </p>
          <p>{indicador.descripcion}</p>
        </div>

        <div className="panel-bloque">
          <dl>
            <div className="panel-dato">
              <dt>Código</dt>
              <dd style={{ fontFamily: 'ui-monospace, Menlo, monospace', color: 'var(--lima)' }}>{indicador.id}</dd>
            </div>
            <div className="panel-dato">
              <dt>Categoría</dt>
              <dd>{indicador.categoria}</dd>
            </div>
            <div className="panel-dato">
              <dt>Unidad</dt>
              <dd style={{ fontSize: '0.72rem' }}>{indicador.unidad}</dd>
            </div>
            <div className="panel-dato">
              <dt>Fuente</dt>
              <dd style={{ fontSize: '0.72rem' }}>{indicador.fuente}</dd>
            </div>
          </dl>
        </div>

        {usaIndicador ? (
          <div className="panel-bloque">
            <EscalaColor indicador={indicador} />
          </div>
        ) : (
          <div className="panel-bloque">
            <p style={{ fontStyle: 'italic', fontSize: '0.76rem', color: 'var(--suave)' }}>
              Este nivel es cualitativo: no proyecta el indicador. La selección se conserva para los
              demás niveles.
            </p>
          </div>
        )}

        <div className="panel-bloque">
          <h4>Cómo leer MSNDatos</h4>
          <p>
            Igual que ePlant proyecta la expresión de un gen sobre los tejidos de una planta, MSNDatos
            proyecta el valor de un indicador sobre las etapas del ciclo, la anatomía y las zonas del
            criadero. El indicador se conserva al cambiar de nivel.
          </p>
        </div>
      </aside>
    </div>
  )
}
