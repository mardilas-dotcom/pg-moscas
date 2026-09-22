import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import NavVisitante from './components/NavVisitante.jsx'
import PieVisitante from './components/PieVisitante.jsx'
import Navbar from './components/Navbar.jsx'
import Pie from './components/Pie.jsx'

import Entrar from './pages/Entrar.jsx'
import Inicio from './pages/Inicio.jsx'
import Mosca from './pages/Mosca.jsx'
import Ruta from './pages/Ruta.jsx'
import Docentes from './pages/Docentes.jsx'
import MSNDatos from './pages/MSNDatos.jsx'

import { useSesion } from './sesion.jsx'

/**
 * El sitio tiene dos caras y cada una lleva su propia piel.
 *
 * Las páginas de visitante van en papel cálido, con tipografía grande y animación.
 * MSNDatos, el explorador técnico, conserva su piel oscura de instrumento: el cambio
 * de fondo avisa sin palabras que se entró a otra herramienta.
 *
 * Las dos caras quedan detrás de la puerta de `/entrar`: sin sesión no se ve nada.
 */

/** Al cambiar de página se vuelve arriba; si no, se aterriza a media página. */
function AlSubir() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

/**
 * La guardia de la puerta: sin sesión, cualquier dirección devuelve a `/entrar`.
 *
 * Recuerda a dónde iba quien llamó, para llevarlo ahí apenas entre: así un enlace
 * compartido a la ruta —o a un nivel de MSNDatos— sigue llevando a su sitio
 * después de la contraseña, en vez de aterrizar siempre en la portada.
 */
function RutaProtegida({ children }) {
  const { autenticado } = useSesion()
  const { pathname, search } = useLocation()

  if (!autenticado) {
    return <Navigate to="/entrar" replace state={{ desde: pathname + search }} />
  }
  return children
}

function CaraVisitante({ children }) {
  return (
    <div className="vis">
      <NavVisitante />
      <main>{children}</main>
      <PieVisitante />
    </div>
  )
}

/** Redirección del nombre viejo, conservando el `?nivel=` que traiga el enlace. */
function RedirigirAMSNDatos() {
  const { search } = useLocation()
  return <Navigate to={{ pathname: '/msndatos', search }} replace />
}

function CaraInstrumento({ children }) {
  return (
    <div className="instrumento">
      <Navbar />
      <main>{children}</main>
      <Pie />
    </div>
  )
}

export default function App() {
  return (
    <>
      <AlSubir />
      <Routes>
        {/* La puerta: la única página que se ve sin sesión. */}
        <Route path="/entrar" element={<Entrar />} />
        <Route
          path="/"
          element={
            <RutaProtegida>
              <CaraVisitante>
                <Inicio />
              </CaraVisitante>
            </RutaProtegida>
          }
        />
        <Route
          path="/mosca"
          element={
            <RutaProtegida>
              <CaraVisitante>
                <Mosca />
              </CaraVisitante>
            </RutaProtegida>
          }
        />
        <Route
          path="/ruta"
          element={
            <RutaProtegida>
              <CaraVisitante>
                <Ruta />
              </CaraVisitante>
            </RutaProtegida>
          }
        />
        <Route
          path="/docentes"
          element={
            <RutaProtegida>
              <CaraVisitante>
                <Docentes />
              </CaraVisitante>
            </RutaProtegida>
          }
        />
        <Route
          path="/msndatos"
          element={
            <RutaProtegida>
              <CaraInstrumento>
                <MSNDatos />
              </CaraInstrumento>
            </RutaProtegida>
          }
        />
        {/* El explorador se llamó eMosca hasta septiembre de 2026; los enlaces
            repartidos antes del cambio siguen funcionando, con su nivel incluido. */}
        <Route
          path="/emosca"
          element={
            <RutaProtegida>
              <RedirigirAMSNDatos />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
