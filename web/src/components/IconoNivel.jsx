/**
 * Iconos de la barra lateral de niveles. Trazo simple, heredan `currentColor` para que
 * el estado activo del botón los tiña sin lógica adicional.
 */

const comun = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const trazos = {
  mundo: (
    <>
      <circle cx="12" cy="12" r="8.5" {...comun} />
      <ellipse cx="12" cy="12" rx="3.6" ry="8.5" {...comun} />
      <line x1="3.5" y1="12" x2="20.5" y2="12" {...comun} />
    </>
  ),
  ciclo: (
    <>
      <circle cx="12" cy="12" r="8.5" {...comun} strokeDasharray="2.2 2.6" />
      <circle cx="12" cy="3.5" r="2.1" {...comun} />
      <circle cx="20.1" cy="9.4" r="2.1" {...comun} />
      <circle cx="17" cy="19" r="2.1" {...comun} />
      <circle cx="7" cy="19" r="2.1" {...comun} />
      <circle cx="3.9" cy="9.4" r="2.1" {...comun} />
    </>
  ),
  criadero: (
    <>
      <rect x="3" y="13" width="9" height="7" rx="1.4" {...comun} />
      <path d="M12 19 L18 13" {...comun} />
      <rect x="15" y="5" width="6" height="8" rx="1.4" {...comun} />
      <line x1="5" y1="10.5" x2="10" y2="10.5" {...comun} />
    </>
  ),
  organismo: (
    <>
      <ellipse cx="6" cy="12" rx="2.6" ry="2.4" {...comun} />
      <ellipse cx="12" cy="12" rx="2.9" ry="3.4" {...comun} />
      <ellipse cx="18" cy="12" rx="2.6" ry="3" {...comun} />
      <line x1="12" y1="8.4" x2="12" y2="5" {...comun} />
    </>
  ),
  interacciones: (
    <>
      <circle cx="12" cy="12" r="2.6" {...comun} />
      <circle cx="5" cy="6" r="1.9" {...comun} />
      <circle cx="19" cy="6" r="1.9" {...comun} />
      <circle cx="5" cy="18" r="1.9" {...comun} />
      <circle cx="19" cy="18" r="1.9" {...comun} />
      <path d="M6.6 7.4 L10 10.2 M17.4 7.4 L14 10.2 M6.6 16.6 L10 13.8 M17.4 16.6 L14 13.8" {...comun} />
    </>
  ),
  molecula: (
    <>
      <path d="M4 16 L9 9 L14 15 L20 7" {...comun} />
      <circle cx="4" cy="16" r="1.9" {...comun} />
      <circle cx="9" cy="9" r="1.9" {...comun} />
      <circle cx="14" cy="15" r="1.9" {...comun} />
      <circle cx="20" cy="7" r="1.9" {...comun} />
    </>
  ),
  datos: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.8" {...comun} />
      <line x1="8.5" y1="8" x2="15.5" y2="8" {...comun} />
      <line x1="8.5" y1="12" x2="15.5" y2="12" {...comun} />
      <line x1="8.5" y1="16" x2="12.5" y2="16" {...comun} />
    </>
  ),
}

export default function IconoNivel({ tipo }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {trazos[tipo] ?? trazos.datos}
    </svg>
  )
}
