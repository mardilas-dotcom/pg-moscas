import { Link } from 'react-router-dom'
import Miniatura from './Miniatura.jsx'

/**
 * Tarjeta de herramienta del portal: miniatura, nombre, subtítulo, descripción y
 * etiquetas. Las herramientas en desarrollo se muestran pero no enlazan — anunciarlas
 * es parte del mapa de la plataforma.
 */
export default function TarjetaHerramienta({ herramienta }) {
  const { nombre, subtitulo, descripcion, ruta, estado, destacada, icono, etiquetas } = herramienta
  const disponible = estado === 'activa' && ruta
  const clases = ['tarjeta', destacada ? 'destacada' : '', disponible ? '' : 'inactiva'].filter(Boolean).join(' ')

  const cuerpo = (
    <>
      <Miniatura tipo={icono} />
      <h3>{nombre}</h3>
      <p className="tarjeta-subtitulo">{subtitulo}</p>
      <p>{descripcion}</p>
      {etiquetas?.length > 0 && (
        <div className="tarjeta-etiquetas">
          {etiquetas.map((e) => (
            <span key={e} className={`chip${destacada ? ' acento' : ''}`}>
              {e}
            </span>
          ))}
        </div>
      )}
    </>
  )

  if (!disponible) {
    return (
      <div className={clases} aria-disabled="true">
        {cuerpo}
      </div>
    )
  }

  return (
    <Link to={ruta} className={clases}>
      {cuerpo}
    </Link>
  )
}
