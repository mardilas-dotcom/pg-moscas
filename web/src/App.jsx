import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import NavVisitante from './components/NavVisitante.jsx'
import PieVisitante from './components/PieVisitante.jsx'
import Navbar from './components/Navbar.jsx'
import Pie from './components/Pie.jsx'

import Inicio from './pages/Inicio.jsx'
import Mosca from './pages/Mosca.jsx'
import Ruta from './pages/Ruta.jsx'
import Docentes from './pages/Docentes.jsx'
import MSNDatos from './pages/MSNDatos.jsx'

/**
 * El sitio tiene dos caras y cada una lleva su propia piel.
 *
 * Las páginas de visitante van en papel cálido, con tipografía grande y animación.
 * MSNDatos, el explorador técnico, conserva su piel oscura de instrumento: el cambio
 * de fondo avisa sin palabras que se entró a otra herramienta.
 */

/** Al cambiar de página se vuelve arriba; si no, se aterriza a media página. */
function AlSubir() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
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
        <Route
          path="/"
          element={
            <CaraVisitante>
              <Inicio />
            </CaraVisitante>
          }
        />
        <Route
          path="/mosca"
          element={
            <CaraVisitante>
              <Mosca />
            </CaraVisitante>
          }
        />
        <Route
          path="/ruta"
          element={
            <CaraVisitante>
              <Ruta />
            </CaraVisitante>
          }
        />
        <Route
          path="/docentes"
          element={
            <CaraVisitante>
              <Docentes />
            </CaraVisitante>
          }
        />
        <Route
          path="/msndatos"
          element={
            <CaraInstrumento>
              <MSNDatos />
            </CaraInstrumento>
          }
        />
        {/* El explorador se llamó eMosca hasta septiembre de 2026; los enlaces
            repartidos antes del cambio siguen funcionando, con su nivel incluido. */}
        <Route path="/emosca" element={<RedirigirAMSNDatos />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
