import { createContext, useCallback, useContext, useMemo, useState } from 'react'

/**
 * La puerta del sitio: mientras la plataforma esté en revisión, todo queda detrás
 * de una entrada con una sola cuenta compartida.
 *
 * Esto es una cortina, no una caja fuerte. El sitio se publica como archivos
 * estáticos, así que el usuario y la contraseña viajan dentro del paquete que
 * descarga el navegador y quien sepa mirar el código los encuentra. Sirve para que
 * la ruta no quede abierta a cualquiera antes de tiempo — no para guardar nada que
 * importe. Si algún día hace falta protección de verdad, hay que poner un servidor
 * que verifique la contraseña del lado de allá.
 */

const USUARIO = 'duver'
const CONTRASENA = 'mai'

/* En la ruta se entra una vez y se usa el día entero, así que la sesión se recuerda
   entre visitas hasta que alguien toque «Salir». */
const LLAVE = 'msn-sesion'

function leerGuardado() {
  try {
    return window.localStorage.getItem(LLAVE) === USUARIO
  } catch {
    // Modo privado o almacenamiento bloqueado: se entra igual, pero sin recordar.
    return false
  }
}

const ContextoSesion = createContext(null)

export function ProveedorSesion({ children }) {
  const [autenticado, setAutenticado] = useState(leerGuardado)

  /** Devuelve `null` si entró, o el mensaje que hay que mostrarle al visitante. */
  const entrar = useCallback((usuario, contrasena) => {
    // El usuario se compara sin distinguir mayúsculas ni espacios de más: en una
    // tableta de campo, escribir «Duver » no debería costar un intento.
    if (usuario.trim().toLowerCase() !== USUARIO || contrasena !== CONTRASENA) {
      return 'Usuario o contraseña incorrectos. Revisa y vuelve a intentarlo.'
    }
    try {
      window.localStorage.setItem(LLAVE, USUARIO)
    } catch {
      /* sin memoria: la sesión durará lo que dure la pestaña */
    }
    setAutenticado(true)
    return null
  }, [])

  const salir = useCallback(() => {
    try {
      window.localStorage.removeItem(LLAVE)
    } catch {
      /* nada que borrar */
    }
    setAutenticado(false)
  }, [])

  const valor = useMemo(() => ({ autenticado, entrar, salir }), [autenticado, entrar, salir])

  return <ContextoSesion.Provider value={valor}>{children}</ContextoSesion.Provider>
}

export function useSesion() {
  const valor = useContext(ContextoSesion)
  if (!valor) throw new Error('useSesion() se usa dentro de <ProveedorSesion>.')
  return valor
}
