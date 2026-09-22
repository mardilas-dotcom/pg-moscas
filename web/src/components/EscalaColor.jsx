import { degradadoCss, COLOR_SIN_DATO } from '../utils/escala.js'

/**
 * Leyenda de la escala de color — equivalente a la leyenda eFP de ePlant.
 * Declara siempre el máximo contra el que se normalizó y el tratamiento de «sin dato».
 */
export default function EscalaColor({ indicador }) {
  if (!indicador) return null

  return (
    <div className="leyenda">
      <div className="leyenda-titulo">Escala del indicador</div>
      <div className="leyenda-barra" style={{ background: `linear-gradient(to right, ${degradadoCss()})` }} />
      <div className="leyenda-ejes">
        <span>0</span>
        <span>{indicador.max}</span>
      </div>
      <p className="leyenda-unidad">{indicador.unidad}</p>
      <div className="leyenda-sindato">
        <span className="leyenda-muestra" style={{ background: COLOR_SIN_DATO }} />
        sin dato
      </div>
    </div>
  )
}
