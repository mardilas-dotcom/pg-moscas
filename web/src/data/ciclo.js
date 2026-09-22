/**
 * Ciclo de vida de Hermetia illucens.
 *
 * FUENTE CANÓNICA: figura «Ciclo de vida de la mosca soldado negra» del documento
 * maestro (referencias/Docmaestro/Ciclo_devida_MSN.png) y la sección 4 del mismo.
 *
 * El orden correcto es huevo → larva → prepupa → pupa → adulto → huevo.
 * Los colores son los de la figura del documento y se usan en toda la web como
 * identidad de cada etapa: el visitante aprende a reconocer la etapa por su color.
 *
 * Cada etapa trae dos registros de lenguaje:
 *   `sencillo`  — para el visitante (niños y adultos sin formación técnica)
 *   `tecnico`   — para docentes, facilitadores y el explorador MSNDatos
 *
 * El documento advierte que las cifras varían mucho con la temperatura y el
 * alimento: se presentan como rangos, nunca como valores fijos.
 */

export const etapas = [
  {
    id: 'huevo',
    numero: 1,
    nombre: 'Huevo',
    nombreCorto: 'Huevo',
    cientifico: 'Ovum',
    color: '#3E8E41',
    colorClaro: '#8FC892',
    icono: '🥚',
    duracion: '~4 días',
    dias: 4,
    diasMin: 4,
    diasMax: 6,
    lema: 'Todo empieza aquí',
    puntos: [
      'Una sola puesta de varios cientos de huevos',
      'Ovalados y alargados, ~1 mm, blanco cremoso',
      'Depositados en grietas próximas al alimento, nunca encima',
      'Eclosión a los 4–6 días',
    ],
    fuente: 'Documento maestro, sección 4',
    sencillo:
      'La mamá mosca pone cientos de huevitos juntos, del tamaño de un grano de arroz, escondidos en una grieta cerca de la comida. No los pone encima: los pone al lado, para que al nacer las crías caigan justo donde hay qué comer.',
    tecnico:
      'La hembra realiza una única puesta de varios cientos de huevos en grietas próximas a la materia orgánica en descomposición. Huevos ovalados y alargados, ~1 mm, blanco cremoso que oscurece con el tiempo. Eclosión a los 4–6 días.',
    dato: 'Una sola mamá pone entre 400 y 900 huevos. De una vez.',
    curiosidad: '¿Por qué al lado y no encima? Porque encima del alimento húmedo se ahogarían.',
  },
  {
    id: 'larva',
    numero: 2,
    nombre: 'Larva',
    nombreCorto: 'Larva',
    cientifico: 'Instares I–VI',
    color: '#1B6FA8',
    colorClaro: '#8BB9D9',
    icono: '🐛',
    duracion: '13–18 días',
    dias: 15,
    diasMin: 13,
    diasMax: 18,
    lema: 'La que hace el trabajo',
    puntos: [
      'Seis estadios larvales sucesivos',
      'Saprófaga y fotófoba: huye activamente de la luz',
      'Única fase que se alimenta',
      'Desarrollo de 2 a 4 semanas según alimento y temperatura',
    ],
    fuente: 'Documento maestro, sección 4',
    sencillo:
      'Esta es la estrella. Come sin parar día y noche: cáscaras, restos de comida, lo que sobra de la cocina y de la cosecha. Come tanto que en dos semanas crece cientos de veces su tamaño. Huye de la luz, así que siempre está enterrada en el alimento.',
    tecnico:
      'Seis estadios larvales sucesivos (la literatura reportó cinco durante años por confundir el sexto con la prepupa). Larvas blanquecinas con cápsula cefálica pequeña y oscura, saprófagas y fotófobas. Desarrollo de 2 a 4 semanas según alimento y temperatura. Es la única fase que se alimenta activamente.',
    dato: 'Un kilo de larvas se come entre 1,5 y 2 kilos de residuo cada día.',
    curiosidad: 'Le dicen «maggot». Si le acercas una linterna, se entierra: no le gusta la luz.',
  },
  {
    id: 'prepupa',
    numero: 3,
    nombre: 'Prepupa',
    nombreCorto: 'Prepupa',
    cientifico: 'Instar VI terminal',
    color: '#6B3FA0',
    colorClaro: '#B49BD4',
    icono: '🟤',
    duracion: '~7 días',
    dias: 7,
    diasMin: 5,
    diasMax: 9,
    lema: 'Se va a buscar dónde cambiar',
    puntos: [
      'Cesa la alimentación y vacía el tracto digestivo',
      'El tegumento oscurece hasta café oscuro',
      'Migra activamente fuera del sustrato',
      'Momento óptimo de cosecha',
    ],
    fuente: 'Documento maestro, sección 4',
    sencillo:
      'De un día para otro deja de comer, se pone oscura y se va caminando. Busca un lugar seco y escondido, lejos de la comida, para transformarse tranquila. En el criadero aprovechamos esto: le ponemos una rampita y ella sola se sale y cae en un balde.',
    tecnico:
      'Último estadio larvario. Cesa la alimentación, vacía el tracto digestivo, el tegumento oscurece y migra activamente fuera del sustrato hacia zonas secas y resguardadas. Es el momento óptimo de cosecha: máximo contenido de reservas y auto-extracción del sustrato.',
    dato: 'No hay que sacarlas a mano: se cosechan solas subiendo por la rampa.',
    curiosidad: 'Es la misma larva, pero ya vacía por dentro y vestida de café oscuro.',
  },
  {
    id: 'pupa',
    numero: 4,
    nombre: 'Pupa',
    nombreCorto: 'Pupa',
    cientifico: 'Pupario',
    color: '#D99A1E',
    colorClaro: '#EFD08F',
    icono: '🫘',
    duracion: '~10 días',
    dias: 10,
    diasMin: 8,
    diasMax: 14,
    lema: 'Aquí ocurre la magia',
    puntos: [
      'El exoesqueleto de la prepupa se endurece y forma el pupario',
      'Metamorfosis completa dentro del pupario',
      'Sin alimentación ni movimiento',
      'Periodo variable, de dos semanas en adelante',
    ],
    fuente: 'Documento maestro, sección 4',
    sencillo:
      'Se queda quieta, como dormida, dentro de su propia piel endurecida. Por fuera no pasa nada. Por dentro se está deshaciendo y volviendo a armar: le salen alas, ojos, patas nuevas. Es el mismo animal, pero se reconstruye entero.',
    tecnico:
      'El exoesqueleto de la prepupa se endurece y forma el pupario, dentro del cual ocurre la metamorfosis. Sin alimentación ni movimiento. El periodo pupal es variable, de aproximadamente dos semanas en adelante según las condiciones.',
    dato: 'A esto se le llama metamorfosis completa: el animal se rearma por dentro.',
    curiosidad: 'Lo mismo que hace la oruga para volverse mariposa. Nadie lo ve pasar.',
  },
  {
    id: 'adulto',
    numero: 5,
    nombre: 'Adulto',
    nombreCorto: 'Adulto',
    cientifico: 'Imago',
    color: '#A82A44',
    colorClaro: '#DB94A3',
    icono: '🪰',
    duracion: '5–8 días',
    dias: 6,
    diasMin: 5,
    diasMax: 8,
    lema: 'Vuela, se enamora y se despide',
    puntos: [
      'Mide 15–17 mm; aspecto de avispa, sin aguijón',
      'No se alimenta: vive de las reservas larvarias',
      'Cópula en vuelo, un par de días tras emerger',
      'No es vector de enfermedades ni polinizador relevante',
    ],
    fuente: 'Documento maestro, secciones 3 a 5',
    sencillo:
      'Sale volando y ya no tiene boca para comer: vive de lo que guardó cuando era larva. Sus pocos días los dedica a una sola cosa, buscar pareja y poner huevos. Después muere. Por eso no entra a tu cocina ni se para en la comida: no le interesa, no puede comer.',
    tecnico:
      'Emerge del pupario; un par de días después inicia el apareamiento — el macho intercepta en vuelo a la hembra y ambos descienden en cópula. Vida corta dedicada casi por completo a la reproducción. No necesita alimentarse, aunque ofrecer agua y sustancias azucaradas prolonga la longevidad y aumenta la postura en cautiverio.',
    dato: 'No pica, no muerde y no transmite enfermedades. No tiene con qué.',
    curiosidad: 'Parece una avispa por el cuerpo largo y negro, pero no tiene aguijón.',
  },
]

/** Datos del centro del anillo. */
export const nucleoCiclo = {
  titulo: 'Ciclo completo',
  cicloTotal: '39 a 47 días',
  subtitulo: 'De huevo a huevo',
  nota: 'Según el calor y la comida',
}

/**
 * Factores ambientales — se mantienen para el explorador técnico y para la
 * sección de criadero. Rangos de la infografía de referencia.
 */
export const factoresAmbientales = [
  {
    id: 'temperatura',
    nombre: 'Calor',
    nombreTecnico: 'Temperatura',
    icono: '🌡️',
    color: '#E8734A',
    optimo: '25–30 °C',
    rango: '20–35 °C',
    sencillo:
      'Con calor todo va rápido. Si hace frío, la larva se demora el doble o se queda quieta. Por eso en el Cesar crecen tan bien todo el año.',
    detalle:
      'Por debajo de 20 °C el desarrollo se detiene; por encima de 35 °C la mortalidad sube abruptamente. Determina la duración de la etapa larvaria.',
    etapas: ['larva', 'prepupa', 'pupa'],
  },
  {
    id: 'humedad',
    nombre: 'Humedad',
    nombreTecnico: 'Humedad',
    icono: '💧',
    optimo: 'Sustrato 60–70 %',
    rango: 'Ambiental 70–80 %',
    color: '#4AA8E8',
    sencillo:
      'El alimento debe estar húmedo como una esponja exprimida. Muy seco y no comen; muy aguado y se pudre y huele feo.',
    detalle:
      'Sustrato demasiado seco frena la alimentación; demasiado húmedo genera anaerobiosis y olores. Los huevos son sensibles a la desecación.',
    etapas: ['huevo', 'larva'],
  },
  {
    id: 'radiacion',
    nombre: 'Luz del sol',
    nombreTecnico: 'Radiación solar',
    icono: '☀️',
    color: '#E8C44A',
    optimo: 'Luz solar indirecta',
    rango: 'Sensibles al calor extremo',
    sencillo:
      'Los adultos necesitan sol para volar y buscar pareja. Las larvas, al revés: huyen de la luz y se entierran.',
    detalle:
      'La luz solar directa es atrayente de adultos y condición para la cópula. Las larvas, en cambio, la evitan activamente.',
    etapas: ['adulto'],
  },
]

export function buscarEtapa(id) {
  return etapas.find((e) => e.id === id) ?? etapas[0]
}
