/**
 * Parte una etiqueta en varias líneas sin cortar palabras. Para texto dentro de SVG,
 * donde no hay ajuste automático y truncar con «…» esconde información.
 */
export function partirEtiqueta(texto, maxPorLinea = 16) {
  const palabras = texto.split(' ')
  const lineas = []
  let actual = ''

  for (const palabra of palabras) {
    const tentativa = actual ? `${actual} ${palabra}` : palabra
    if (tentativa.length > maxPorLinea && actual) {
      lineas.push(actual)
      actual = palabra
    } else {
      actual = tentativa
    }
  }
  if (actual) lineas.push(actual)

  return lineas
}
