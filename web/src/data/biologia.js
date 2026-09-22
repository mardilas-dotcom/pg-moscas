/**
 * Datos biológicos de referencia: taxonomía, distribución, interacciones ecológicas
 * y moléculas de interés. Alimentan las vistas Mundo, Interacciones, Molécula y Datos.
 */

export const taxonomia = [
  { rango: 'Reino', valor: 'Animalia' },
  { rango: 'Filo', valor: 'Arthropoda' },
  { rango: 'Clase', valor: 'Insecta' },
  { rango: 'Orden', valor: 'Diptera' },
  { rango: 'Suborden', valor: 'Brachycera' },
  { rango: 'Familia', valor: 'Stratiomyidae' },
  { rango: 'Subfamilia', valor: 'Hermetiinae' },
  { rango: 'Género', valor: 'Hermetia', cursiva: true },
  { rango: 'Especie', valor: 'Hermetia illucens (Linnaeus, 1758)', cursiva: true },
]

export const nombresComunes = [
  'Mosca soldado negra (español)',
  'Black soldier fly — BSF (inglés)',
  'Mosca soldado (Colombia, uso corriente)',
]

/** Parámetros de referencia de la ficha técnica. */
export const parametrosReferencia = [
  { parametro: 'Duración del ciclo completo', valor: '35–45 días', condicion: 'a 28 °C' },
  { parametro: 'Longitud del adulto', valor: '15–20 mm', condicion: '—' },
  { parametro: 'Longitud larvaria máxima', valor: '18–27 mm', condicion: 'instar VI' },
  { parametro: 'Huevos por hembra', valor: '400–900', condicion: 'postura única' },
  { parametro: 'Temperatura óptima', valor: '25–30 °C', condicion: 'rango tolerable 20–35 °C' },
  { parametro: 'Humedad de sustrato', valor: '60–70 %', condicion: 'etapa larvaria' },
  { parametro: 'Humedad ambiental', valor: '70–80 %', condicion: 'jaula de adultos' },
  { parametro: 'Reducción de masa de residuo', valor: '50–65 %', condicion: 'sustrato mixto de cocina' },
  { parametro: 'Proteína de la prepupa', valor: '≈ 44 %', condicion: 'base seca' },
  { parametro: 'Lípidos de la prepupa', valor: '≈ 38 %', condicion: 'base seca' },
]

/**
 * Distribución geográfica — vista Mundo.
 *
 * `lat`/`lon` son coordenadas aproximadas del centroide de cada región, en grados.
 * La vista las proyecta de forma equirectangular, así que la posición relativa de los
 * puntos es real y no una colocación a ojo.
 *
 * `intensidad` (0–1) es la magnitud de presencia, no una medida de abundancia:
 * combina establecimiento en campo y escala de producción.
 */
export const regiones = [
  { id: 'caribe', nombre: 'Caribe colombiano', lat: 10.4, lon: -73.2, intensidad: 1.0, nota: 'Región del proyecto — Cesar, La Paz. Condiciones térmicas óptimas todo el año.' },
  { id: 'andes', nombre: 'Valles interandinos', lat: 5.0, lon: -75.0, intensidad: 0.75, nota: 'Presente hasta ~1.800 m s. n. m.; el ciclo se alarga con la altitud.' },
  { id: 'amazonia', nombre: 'Amazonía y Orinoquía', lat: -2.0, lon: -70.0, intensidad: 0.8, nota: 'Distribución natural en tierras bajas húmedas.' },
  { id: 'centroamerica', nombre: 'América Central', lat: 13.0, lon: -86.0, intensidad: 0.9, nota: 'Parte del rango nativo de la especie.' },
  { id: 'africa', nombre: 'África subsahariana', lat: 0.0, lon: 22.0, intensidad: 0.7, nota: 'Introducida; amplia adopción en sistemas de tratamiento de residuos.' },
  { id: 'sudeste', nombre: 'Sudeste asiático', lat: 8.0, lon: 105.0, intensidad: 0.85, nota: 'Mayor concentración mundial de producción industrial.' },
  { id: 'europa', nombre: 'Europa templada', lat: 48.0, lon: 10.0, intensidad: 0.35, nota: 'Solo en cría cerrada con control térmico; no establecida en campo.' },
  { id: 'norteamerica', nombre: 'Sur de Norteamérica', lat: 30.0, lon: -95.0, intensidad: 0.6, nota: 'Establecida en estados cálidos del sur de EE. UU.' },
]

/**
 * Red de interacciones ecológicas.
 * `x`/`y` en porcentaje del lienzo; `grupo` define el color del nodo.
 */
export const nodosInteraccion = [
  { id: 'msn', nombre: 'H. illucens', grupo: 'organismo', x: 50, y: 50, detalle: 'El organismo central de la red. Descomponedor primario.' },
  { id: 'microbiota', nombre: 'Microbiota intestinal', grupo: 'biotico', x: 50, y: 25, detalle: 'Comunidad bacteriana que asiste la degradación del sustrato. Sin ella la bioconversión cae drásticamente.' },
  { id: 'residuo', nombre: 'Residuo orgánico', grupo: 'sustrato', x: 20, y: 35, detalle: 'Entrada del sistema: restos de cocina, poda, subproductos agroindustriales.' },
  { id: 'frass', nombre: 'Frass', grupo: 'producto', x: 20, y: 68, detalle: 'Excretas y exuvias. Abono orgánico que aporta quitina al suelo.' },
  { id: 'prepupa', nombre: 'Prepupa cosechada', grupo: 'producto', x: 80, y: 35, detalle: 'Biomasa rica en proteína y lípidos. Producto principal del criadero.' },
  { id: 'cultivo', nombre: 'Cultivos', grupo: 'biotico', x: 20, y: 85, detalle: 'Receptores del frass. La quitina activa respuestas de defensa vegetal.' },
  { id: 'animales', nombre: 'Aves y peces', grupo: 'biotico', x: 82, y: 66, detalle: 'Destino de la biomasa como alimento. Sustituye harina de pescado y soya.' },
  { id: 'patogenos', nombre: 'Patógenos del sustrato', grupo: 'antagonista', x: 72, y: 15, detalle: 'Reducidos por competencia, cambio de pH y péptidos antimicrobianos.' },
  { id: 'productor', nombre: 'Sistema productivo', grupo: 'humano', x: 52, y: 84, detalle: 'La finca o el campus que cierra el ciclo entre residuo y alimento.' },
]

export const enlacesInteraccion = [
  { origen: 'residuo', destino: 'msn', tipo: 'consume', etiqueta: 'consume' },
  { origen: 'microbiota', destino: 'msn', tipo: 'mutualismo', etiqueta: 'mutualismo' },
  { origen: 'msn', destino: 'frass', tipo: 'produce', etiqueta: 'produce' },
  { origen: 'msn', destino: 'prepupa', tipo: 'produce', etiqueta: 'produce' },
  { origen: 'msn', destino: 'patogenos', tipo: 'antagonismo', etiqueta: 'suprime' },
  { origen: 'frass', destino: 'cultivo', tipo: 'produce', etiqueta: 'fertiliza' },
  { origen: 'prepupa', destino: 'animales', tipo: 'produce', etiqueta: 'alimenta' },
  { origen: 'cultivo', destino: 'productor', tipo: 'flujo', etiqueta: 'cosecha' },
  { origen: 'animales', destino: 'productor', tipo: 'flujo', etiqueta: 'cosecha' },
  { origen: 'productor', destino: 'residuo', tipo: 'flujo', etiqueta: 'genera' },
]

export const coloresGrupo = {
  organismo: '#b8d94a',
  biotico: '#5a9e72',
  sustrato: '#c08a4a',
  producto: '#4aa8e8',
  antagonista: '#e8734a',
  humano: '#c9a0dc',
}

/** Moléculas de interés biotecnológico. */
export const moleculas = [
  {
    id: 'quitina',
    nombre: 'Quitina',
    formula: '(C₈H₁₃O₅N)ₙ',
    clase: 'Polisacárido estructural',
    ubicacion: 'Cutícula y pupario',
    funcion:
      'Polímero de N-acetilglucosamina que da rigidez al exoesqueleto. Se endurece progresivamente hacia la prepupa.',
    aplicacion:
      'En el frass actúa como elicitor: activa respuestas de defensa en las plantas. Precursor de quitosano para usos agrícolas y biomédicos.',
    indicador: 'MSN-BIO-008',
  },
  {
    id: 'laurico',
    nombre: 'Ácido láurico',
    formula: 'C₁₂H₂₄O₂',
    clase: 'Ácido graso saturado de cadena media',
    ubicacion: 'Cuerpo graso del abdomen',
    funcion:
      'Principal ácido graso de la especie: alcanza 30–50 % del perfil lipídico. Reserva energética de la metamorfosis y de la vida adulta.',
    aplicacion:
      'Actividad antimicrobiana frente a bacterias Gram positivas. Mejora la salud intestinal en dietas de aves y peces.',
    indicador: 'MSN-BIO-003',
  },
  {
    id: 'ampe',
    nombre: 'Péptidos antimicrobianos',
    formula: 'Defensinas · cecropinas',
    clase: 'Péptidos de inmunidad innata',
    ubicacion: 'Hemolinfa y epitelio intestinal',
    funcion:
      'Defensa inmunitaria que permite a la larva desarrollarse en sustratos con alta carga microbiana sin enfermar.',
    aplicacion:
      'Explican la reducción de patógenos en el sustrato procesado. En estudio como alternativa a antibióticos zootécnicos.',
    indicador: null,
  },
  {
    id: 'proteina',
    nombre: 'Proteína larvaria',
    formula: 'Perfil aminoacídico completo',
    clase: 'Fracción proteica',
    ubicacion: 'Musculatura y cuerpo graso',
    funcion:
      'Hasta 44 % de la materia seca en prepupa, con perfil de aminoácidos esenciales comparable al de la harina de pescado.',
    aplicacion:
      'Sustituto proteico en alimentación de aves, cerdos y peces. Es el producto de mayor valor del criadero.',
    indicador: 'MSN-BIO-002',
  },
]
