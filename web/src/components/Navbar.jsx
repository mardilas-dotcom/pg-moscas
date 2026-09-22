import { NavLink } from 'react-router-dom'

import { useSesion } from '../sesion.jsx'

/**
 * Barra superior de MSNDatos.
 *
 * Es la del explorador, no la del sitio de visitantes: mantiene su propia altura
 * (`--nav-h`), de la que dependen las columnas pegajosas de la vista. Sus enlaces
 * apuntan siempre de vuelta al sitio, porque a MSNDatos se entra desde ahí.
 */
export default function Navbar() {
  const { salir } = useSesion()
  const clase = ({ isActive }) => (isActive ? 'activo' : undefined)

  return (
    <nav className="nav">
      <NavLink to="/" className="nav-marca">
        <span className="nav-logo">Camino mosca soldado negra</span>
        <span className="nav-sede">UNAL · Sede La Paz</span>
      </NavLink>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={clase}>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/ruta" className={clase}>
            La ruta
          </NavLink>
        </li>
        <li>
          <NavLink to="/docentes" className={clase}>
            Docentes
          </NavLink>
        </li>
        <li>
          <NavLink to="/msndatos" className={clase}>
            MSNDatos
          </NavLink>
        </li>
        <li>
          <button type="button" className="nav-salir" onClick={salir}>
            Salir
          </button>
        </li>
      </ul>
    </nav>
  )
}
