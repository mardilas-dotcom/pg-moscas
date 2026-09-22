/**
 * Catálogo de herramientas del portal.
 *
 * Estructura tomada de bar.utoronto.ca: dos secciones en pestañas, cada una con una
 * rejilla de herramientas. `seccion` decide en qué pestaña aparece cada tarjeta.
 *
 * `estado`: 'activa' → enlace navegable · 'desarrollo' → visible pero sin enlace.
 */

export const secciones = [
  {
    id: 'biologia',
    nombre: 'Biología',
    titulo: 'Herramientas de biología y bioconversión',
    descripcion:
      'Exploración del organismo Hermetia illucens: su ciclo, su anatomía, su composición y su papel en la transformación de residuos orgánicos.',
  },
  {
    id: 'ecoaula',
    nombre: 'Eco-Aula',
    titulo: 'Herramientas pedagógicas de la EcoAula',
    descripcion:
      'Recursos de la ruta pedagógica «Camino Mosca Soldado Negra»: estaciones, perfiles de visitante, pasaporte de la metamorfosis y guía para facilitadores.',
  },
]

export const herramientas = [
  // ── Biología ───────────────────────────────────────────────────────────
  {
    id: 'msndatos',
    seccion: 'biologia',
    nombre: 'MSNDatos',
    subtitulo: 'Explorador por niveles de organización biológica',
    descripcion:
      'Selecciona un indicador y observa su valor proyectado sobre siete niveles biológicos, del mapa de distribución a la molécula. Análogo a ePlant para maíz.',
    ruta: '/msndatos',
    estado: 'activa',
    destacada: true,
    icono: 'msndatos',
    etiquetas: ['eFP', '7 niveles', 'interactivo'],
  },
  {
    id: 'ciclo',
    seccion: 'biologia',
    nombre: 'Ciclo dinámico',
    subtitulo: 'Diagrama circular del ciclo de vida',
    descripcion:
      'Las cinco etapas de la metamorfosis dispuestas en anillo, con los factores ambientales que gobiernan cada transición: temperatura, humedad y radiación.',
    ruta: '/msndatos?nivel=ciclo',
    estado: 'activa',
    icono: 'ciclo',
    etiquetas: ['5 etapas', '≈45 días'],
  },
  {
    id: 'anatomia',
    seccion: 'biologia',
    nombre: 'Anatomía comparada',
    subtitulo: 'Morfología por etapa del ciclo',
    descripcion:
      'Estructuras de huevo, larva, prepupa, pupa y adulto, y los rasgos que distinguen a la mosca soldado negra de los dípteros vectores.',
    ruta: '/msndatos?nivel=organismo',
    estado: 'activa',
    icono: 'anatomia',
    etiquetas: ['6 estructuras'],
  },
  {
    id: 'criadero',
    seccion: 'biologia',
    nombre: 'Sistema de cría',
    subtitulo: 'Zonas y flujo del criadero',
    descripcion:
      'Recorrido por las seis zonas del criadero, del residuo que entra al frass y la prepupa que salen. Condiciones operativas de cada zona.',
    ruta: '/msndatos?nivel=criadero',
    estado: 'activa',
    icono: 'criadero',
    etiquetas: ['6 zonas', 'operación'],
  },
  {
    id: 'interacciones',
    seccion: 'biologia',
    nombre: 'Red de interacciones',
    subtitulo: 'Ecología del sistema',
    descripcion:
      'Grafo de relaciones entre el organismo, su microbiota, el sustrato, los cultivos y los sistemas productivos de la región.',
    ruta: '/msndatos?nivel=interacciones',
    estado: 'activa',
    icono: 'red',
    etiquetas: ['grafo'],
  },
  {
    id: 'moleculas',
    seccion: 'biologia',
    nombre: 'Moléculas clave',
    subtitulo: 'Quitina, ácido láurico y péptidos',
    descripcion:
      'Las moléculas que explican el valor biotecnológico de la especie, con su función biológica y su aplicación productiva.',
    ruta: '/msndatos?nivel=molecula',
    estado: 'activa',
    icono: 'molecula',
    etiquetas: ['4 moléculas'],
  },
  {
    id: 'ficha',
    seccion: 'biologia',
    nombre: 'Ficha taxonómica',
    subtitulo: 'Clasificación y datos de referencia',
    descripcion:
      'Clasificación completa, distribución, sinonimias y parámetros de referencia de Hermetia illucens (Linnaeus, 1758).',
    ruta: '/msndatos?nivel=datos',
    estado: 'activa',
    icono: 'ficha',
    etiquetas: ['referencia'],
  },
  {
    id: 'calculadora',
    seccion: 'biologia',
    nombre: 'Calculadora de bioconversión',
    subtitulo: 'Dimensionamiento de un criadero',
    descripcion:
      'Estimación de carga larvaria, superficie de bandeja y rendimiento esperado a partir del volumen de residuo disponible.',
    estado: 'desarrollo',
    icono: 'calculadora',
    etiquetas: ['en desarrollo'],
  },

  // ── Eco-Aula ───────────────────────────────────────────────────────────
  {
    id: 'ecoruta',
    seccion: 'ecoaula',
    nombre: 'Ecoruta pedagógica',
    subtitulo: 'Las cuatro estaciones del recorrido',
    descripcion:
      'Ruta de aprendizaje en el campus de la UNAL Sede La Paz. Cada estación corresponde a una etapa de la metamorfosis y otorga un sello del pasaporte.',
    ruta: '/ecoaula',
    estado: 'activa',
    destacada: true,
    icono: 'ruta',
    etiquetas: ['4 estaciones', '2–2,5 h'],
  },
  {
    id: 'perfiles',
    seccion: 'ecoaula',
    nombre: 'Perfiles de visitante',
    subtitulo: 'Tres guiones para tres públicos',
    descripcion:
      'Exploradores (6–11 años), Investigadores y Productores rurales. Cada perfil tiene objetivos, actividades y evaluación propios en cada estación.',
    ruta: '/ecoaula#perfiles',
    estado: 'activa',
    icono: 'perfiles',
    etiquetas: ['3 perfiles'],
  },
  {
    id: 'pasaporte',
    seccion: 'ecoaula',
    nombre: 'Pasaporte de la metamorfosis',
    subtitulo: 'Instrumento de evaluación',
    descripcion:
      'Libreta de ocho páginas que acompaña el recorrido. El sello se gana completando el mini-reto de la estación, nunca por asistencia.',
    ruta: '/ecoaula#pasaporte',
    estado: 'activa',
    icono: 'pasaporte',
    etiquetas: ['5 sellos'],
  },
  {
    id: 'modulos',
    seccion: 'ecoaula',
    nombre: 'Módulos especiales',
    subtitulo: 'Profundización por perfil',
    descripcion:
      'Tres módulos que se activan según el perfil: la cría paso a paso, del criadero a la finca, y el laboratorio de diseño experimental.',
    ruta: '/ecoaula#modulos',
    estado: 'activa',
    icono: 'modulos',
    etiquetas: ['M1 · M2 · M3'],
  },
  {
    id: 'facilitadores',
    seccion: 'ecoaula',
    nombre: 'Guía de facilitadores',
    subtitulo: 'Información operativa del recorrido',
    descripcion:
      'Asignación de perfil, logística, protocolo de higiene, retroalimentación y síntesis de instrumentos de evaluación. No asume experiencia previa.',
    ruta: '/ecoaula#facilitadores',
    estado: 'activa',
    icono: 'guia',
    etiquetas: ['docentes'],
  },
  {
    id: 'evaluacion',
    seccion: 'ecoaula',
    nombre: 'Instrumentos de evaluación',
    subtitulo: 'Evidencias y análisis',
    descripcion:
      'Mapa de significado pre/post, mini-retos, «Mi pregunta» y cambio más significativo, con el tipo de análisis que admite cada evidencia.',
    ruta: '/ecoaula#evaluacion',
    estado: 'activa',
    icono: 'evaluacion',
    etiquetas: ['5 instrumentos'],
  },
  {
    id: 'registro',
    seccion: 'ecoaula',
    nombre: 'Registro histórico',
    subtitulo: 'Bitácora de la EcoAula',
    descripcion:
      'Línea de tiempo del proceso de creación e implementación de la EcoAula de la Mosca Soldado en la Sede de La Paz.',
    estado: 'desarrollo',
    icono: 'registro',
    etiquetas: ['en desarrollo'],
  },
]

export function herramientasDe(seccionId) {
  return herramientas.filter((h) => h.seccion === seccionId)
}
