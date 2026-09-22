import { useRef, useEffect, useState } from 'react'

/**
 * Cifra que cuenta hacia arriba la primera vez que aparece en pantalla.
 * Si el sistema pide menos movimiento, muestra el número final directamente.
 */
export default function Contador({ hasta, sufijo = '', duracion = 1500, color }) {
  const ref = useRef(null)
  const [valor, setValor] = useState(0)
  const yaCorrio = useRef(false)

  useEffect(() => {
    const nodo = ref.current
    if (!nodo) return undefined

    const menosMovimiento = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (menosMovimiento || typeof IntersectionObserver === 'undefined') {
      setValor(hasta)
      return undefined
    }

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting || yaCorrio.current) return
        yaCorrio.current = true
        observador.disconnect()

        const inicio = performance.now()
        const paso = (t) => {
          const p = Math.min(1, (t - inicio) / duracion)
          // Desaceleración: arranca rápido y frena al llegar.
          const suave = 1 - Math.pow(1 - p, 3)
          setValor(Math.round(hasta * suave))
          if (p < 1) requestAnimationFrame(paso)
        }
        requestAnimationFrame(paso)
      },
      { threshold: 0.4 },
    )

    observador.observe(nodo)
    return () => observador.disconnect()
  }, [hasta, duracion])

  return (
    <span ref={ref} className="vis-cifra-valor" style={{ color }}>
      {valor}
      {sufijo}
    </span>
  )
}
