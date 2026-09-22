import { useRef, useEffect, useState } from 'react'

/**
 * Revela su contenido cuando entra en pantalla al desplazar.
 * Se desconecta tras la primera aparición: el contenido no debe volver a esconderse
 * si el visitante sube de nuevo.
 */
export default function Revelar({ children, retraso = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return undefined

    // Sin soporte de IntersectionObserver, se muestra sin más.
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return undefined
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true)
          observador.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    )

    observador.observe(nodo)
    return () => observador.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`vis-revelar${visible ? ' visible' : ''} ${className}`.trim()}
      style={{ transitionDelay: `${retraso}ms` }}
    >
      {children}
    </div>
  )
}
