import { NavLink } from 'react-router-dom'

import { useSesion } from '../sesion.jsx'

/** Marca de la ruta: la silueta de la mosca reducida a lo esencial. */
function LogoMosca() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="#2D5C42" />
      <path d="M16 11 C 12 7 9 5 6 4" fill="none" stroke="#93C01F" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 11 C 28 7 31 5 34 4" fill="none" stroke="#93C01F" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="13" cy="21" rx="8" ry="3.4" fill="#F5EFE2" opacity="0.5" transform="rotate(-22 13 21)" />
      <ellipse cx="27" cy="21" rx="8" ry="3.4" fill="#F5EFE2" opacity="0.5" transform="rotate(22 27 21)" />
      <ellipse cx="20" cy="25" rx="4.4" ry="9" fill="#F5EFE2" />
      <ellipse cx="20" cy="14" rx="4.6" ry="4.2" fill="#F5EFE2" />
      <circle cx="17.8" cy="21" r="1.5" fill="#93C01F" />
      <circle cx="22.2" cy="21" r="1.5" fill="#93C01F" />
    </svg>
  )
}

export default function NavVisitante() {
  const { salir } = useSesion()
  const clase = ({ isActive }) => (isActive ? 'activo' : undefined)

  return (
    <nav className="vis-nav">
      <NavLink to="/" className="vis-nav-marca">
        <LogoMosca />
        <span>Camino mosca soldado negra</span>
      </NavLink>

      <ul className="vis-nav-enlaces">
        <li>
          <NavLink to="/" end className={clase}>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/mosca" className={clase}>
            La mosca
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
          <button type="button" className="vis-nav-salir" onClick={salir}>
            Salir
          </button>
        </li>
      </ul>
    </nav>
  )
}
