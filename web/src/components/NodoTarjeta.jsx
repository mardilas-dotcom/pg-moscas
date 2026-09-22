import { normalizar } from '../data/indicadores.js'
import { colorEscala, colorTexto, formatearValor } from '../utils/escala.js'

/**
 * Tarjeta de un nodo (órgano o zona) pintada con la escala del indicador activo.
 * Es el equivalente de un tejido coloreado en una vista eFP de ePlant.
 */
export default function NodoTarjeta({ nodo, indicador, valor, activa, onClick }) {
  const t = normalizar(indicador, valor)
  const fondo = colorEscala(t)
  const tinta = colorTexto(t)

  return (
    <button
      type="button"
      className={`nodo-tarjeta${activa ? ' activa' : ''}`}
      style={{ background: fondo, color: tinta }}
      onClick={onClick}
      aria-pressed={activa}
    >
      <h4>{nodo.nombre}</h4>
      <div className="valor">{valor === null || valor === undefined ? '—' : valor}</div>
      <span className="unidad">{valor === null || valor === undefined ? 'sin dato' : indicador.unidad}</span>
      <p className="detalle">{nodo.detalle}</p>
      <span className="solo-lectores">{formatearValor(valor, indicador.unidad)}</span>
    </button>
  )
}
