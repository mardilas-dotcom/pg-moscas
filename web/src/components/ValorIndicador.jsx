/**
 * Valor destacado de un indicador. Separa la cifra de la unidad porque las unidades
 * de MSNDatos son largas («mg materia fresca / individuo / día») y no caben en la
 * columna derecha de un par dt/dd sin romperse mal.
 */
export default function ValorIndicador({ rotulo, valor, unidad }) {
  const sinDato = valor === null || valor === undefined

  return (
    <div className="valor-destacado">
      {rotulo && <div className="rotulo">{rotulo}</div>}
      <div className="cifra">{sinDato ? '—' : valor}</div>
      <span className="unidad">{sinDato ? 'sin dato' : unidad}</span>
    </div>
  )
}
