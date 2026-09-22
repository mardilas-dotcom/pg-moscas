/**
 * Niveles de organización biológica de MSNDatos.
 *
 * Réplica conceptual de la escalera de zoom de ePlant: de lo más amplio (distribución
 * geográfica) a lo más fino (molécula). `zoom` es la profundidad, y la barra lateral la
 * usa para dibujar el escalón que indica cuánto se ha «acercado» el usuario.
 */

export const niveles = [
  {
    id: 'mundo',
    nombre: 'Mundo',
    titulo: 'Distribución geográfica',
    zoom: 1,
    descripcion:
      'Dónde vive la especie. Hermetia illucens es nativa de la América tropical y hoy está presente en todas las regiones cálidas del planeta, en campo o en cría cerrada.',
    equivalente: 'World eFP',
  },
  {
    id: 'ciclo',
    nombre: 'Ciclo',
    titulo: 'Ciclo de vida',
    zoom: 2,
    descripcion:
      'Las cinco etapas de la metamorfosis holometábola dispuestas en anillo, con los factores ambientales que gobiernan cada transición. Es la vista central de MSNDatos.',
    equivalente: 'Plant eFP',
  },
  {
    id: 'criadero',
    nombre: 'Criadero',
    titulo: 'Sistema de cría',
    zoom: 3,
    descripcion:
      'Las zonas del criadero como condiciones experimentales: cada una impone un régimen de temperatura y humedad distinto, y el contraste entre ellas es lo que mueve al organismo por el sistema.',
    equivalente: 'Experiment eFP',
  },
  {
    id: 'organismo',
    nombre: 'Organismo',
    titulo: 'Anatomía y morfología',
    zoom: 4,
    descripcion:
      'Estructuras del organismo y cómo se distribuye el indicador entre ellas. La anatomía explica por qué la prepupa es el punto de cosecha y no la larva.',
    equivalente: 'Cell eFP',
  },
  {
    id: 'interacciones',
    nombre: 'Interacciones',
    titulo: 'Red ecológica',
    zoom: 5,
    descripcion:
      'Con quién se relaciona el organismo: microbiota, sustrato, patógenos, cultivos, animales y el sistema productivo que cierra el ciclo.',
    equivalente: 'Interaction Viewer',
  },
  {
    id: 'molecula',
    nombre: 'Molécula',
    titulo: 'Moléculas de interés',
    zoom: 6,
    descripcion:
      'Las moléculas que explican el valor biotecnológico de la especie: quitina, ácido láurico, péptidos antimicrobianos y la fracción proteica.',
    equivalente: 'Molecule Viewer',
  },
  {
    id: 'datos',
    nombre: 'Ficha',
    titulo: 'Ficha técnica',
    zoom: 7,
    descripcion:
      'Clasificación taxonómica, nombres comunes y parámetros de referencia con su condición de medida.',
    equivalente: 'Gene Info / Sequence',
  },
]

export const nivelPorDefecto = 'ciclo'

export function buscarNivel(id) {
  return niveles.find((n) => n.id === id) ?? niveles.find((n) => n.id === nivelPorDefecto)
}
