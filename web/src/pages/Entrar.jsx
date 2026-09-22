import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import MoscaAnimada from '../components/MoscaAnimada.jsx'
import { useSesion } from '../sesion.jsx'

/**
 * La primera pantalla: sin sesión no se ve nada más de la plataforma.
 *
 * Va en el papel cálido del visitante y no en la piel del instrumento, porque es
 * la puerta de todo el sitio y lo primero que ve cualquiera. Lleva la mosca y el
 * nombre de la ruta para que se sepa dónde se está antes de escribir nada.
 */
export default function Entrar() {
  const { autenticado, entrar } = useSesion()
  const navegar = useNavigate()
  const { state } = useLocation()

  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState(null)

  // A dónde iba quien fue devuelto aquí por la guardia; si llegó directo, a la portada.
  const destino = state?.desde ?? '/'

  if (autenticado) return <Navigate to={destino} replace />

  function alEnviar(evento) {
    evento.preventDefault()
    const fallo = entrar(usuario, contrasena)
    if (fallo) {
      setError(fallo)
      return
    }
    navegar(destino, { replace: true })
  }

  /** Al corregir lo escrito se retira el reproche: no se regaña mientras se teclea. */
  function alEscribir(asignar) {
    return (evento) => {
      asignar(evento.target.value)
      if (error) setError(null)
    }
  }

  return (
    <div className="vis vis-entrada">
      <main className="vis-entrada-caja">
        <MoscaAnimada className="vis-mosca vis-entrada-mosca" />

        <p className="vis-entrada-sede">EcoAula de Paz · UNAL Sede de La Paz</p>
        <h1 className="vis-entrada-titulo">Camino mosca soldado negra</h1>
        <p className="vis-entrada-bajada">
          Escribe tu usuario y tu contraseña para entrar a la ruta.
        </p>

        <form className="vis-entrada-form" onSubmit={alEnviar}>
          <label htmlFor="entrada-usuario">Usuario</label>
          <input
            id="entrada-usuario"
            name="usuario"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck="false"
            autoFocus
            value={usuario}
            onChange={alEscribir(setUsuario)}
          />

          <label htmlFor="entrada-contrasena">Contraseña</label>
          <input
            id="entrada-contrasena"
            name="contrasena"
            type="password"
            autoComplete="current-password"
            value={contrasena}
            onChange={alEscribir(setContrasena)}
          />

          {/* `role="alert"` para que el lector de pantalla lo anuncie al aparecer. */}
          {error && (
            <p className="vis-entrada-error" role="alert">
              {error}
            </p>
          )}

          <button className="vis-boton" type="submit">
            Entrar
          </button>
        </form>
      </main>
    </div>
  )
}
