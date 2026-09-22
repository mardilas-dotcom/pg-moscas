/**
 * Escala de color de MSNDatos — el análogo de la escala eFP de ePlant.
 *
 * Rampa secuencial monótona en luminosidad, de papel claro (valor bajo) a verde
 * profundo (valor alto). Va de claro a oscuro y no al revés porque el explorador
 * se dibuja sobre papel: lo que vale poco debe retroceder hacia el fondo y lo que
 * vale mucho debe pesar. Al ser monótona se lee igual en escala de grises y para
 * quien no distingue colores.
 */

const RAMPA = [
  { t: 0.0, rgb: [240, 234, 219] },
  { t: 0.25, rgb: [211, 224, 184] },
  { t: 0.5, rgb: [166, 201, 138] },
  { t: 0.75, rgb: [94, 163, 101] },
  { t: 1.0, rgb: [31, 107, 71] },
]

export const COLOR_SIN_DATO = '#ded5c4'

/**
 * @param {number|null} t valor normalizado 0–1, o null para «sin dato»
 * @returns {string} color CSS
 */
export function colorEscala(t) {
  if (t === null || t === undefined || Number.isNaN(t)) return COLOR_SIN_DATO

  const v = Math.max(0, Math.min(1, t))
  let i = 0
  while (i < RAMPA.length - 2 && v > RAMPA[i + 1].t) i++

  const a = RAMPA[i]
  const b = RAMPA[i + 1]
  const f = (v - a.t) / (b.t - a.t)
  const canal = (k) => Math.round(a.rgb[k] + (b.rgb[k] - a.rgb[k]) * f)

  return `rgb(${canal(0)}, ${canal(1)}, ${canal(2)})`
}

/** Texto legible sobre un color de la rampa. */
export function colorTexto(t) {
  if (t === null || t === undefined) return '#8a9186'
  // La rampa se oscurece al subir, así que el texto se aclara a partir de la mitad.
  return t > 0.6 ? '#f5efe2' : '#17281d'
}

/** Paradas para pintar el degradado de la leyenda. */
export function degradadoCss() {
  return RAMPA.map((p) => `${colorEscala(p.t)} ${(p.t * 100).toFixed(0)}%`).join(', ')
}

/** Formatea un valor con su unidad, o «sin dato» si falta. */
export function formatearValor(valor, unidad) {
  if (valor === null || valor === undefined) return 'sin dato'
  const num = Number.isInteger(valor) ? valor : valor.toFixed(1)
  return unidad ? `${num} ${unidad}` : String(num)
}
