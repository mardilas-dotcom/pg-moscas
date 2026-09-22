/**
 * Indicadores — el análogo del «gen» en ePlant.
 *
 * En ePlant se selecciona un gen (GRMZM2G158252) y la plataforma pinta su nivel de
 * expresión sobre cada nivel biológico. Aquí se selecciona un indicador y se pinta su
 * valor sobre las etapas del ciclo, los órganos y las zonas del criadero.
 *
 * `valores` — el valor del indicador en cada nodo (etapa / órgano / zona). `null`
 * significa «sin dato» y la UI debe mostrarlo como tal, nunca como cero.
 *
 * Los ids siguen el formato MSN-BIO-### (Mosca Soldado Negra — Biología), en paralelo
 * a los identificadores de gen de maíz.
 *
 * ⚠ ESTADO DE LOS DATOS. Las cifras son valores de referencia dentro de los rangos
 * publicados para la especie, NO mediciones de la EcoAula. Sirven para que la
 * plataforma funcione y se pueda evaluar, pero deben sustituirse por los datos propios
 * antes de usarlas con fines académicos o de divulgación. Cada indicador declara su
 * estado en `fuente`; las dos excepciones verificadas contra la infografía de
 * referencia son MSN-BIO-005 y MSN-BIO-006.
 */

export const indicadores = [
  {
    id: 'MSN-BIO-001',
    nombre: 'Tasa de consumo de sustrato',
    alias: 'Bioconversión',
    unidad: 'mg materia fresca / individuo / día',
    descripcion:
      'Masa de residuo orgánico procesada por individuo y por día. Es el indicador que define la capacidad de tratamiento de un criadero y el que da sentido productivo a toda la operación.',
    categoria: 'Productividad',
    max: 220,
    fuente: 'Valor de referencia — pendiente de verificar con ensayos de la EcoAula',
    valores: {
      etapas: { huevo: 0, larva: 210, prepupa: 15, pupa: 0, adulto: 0 },
      organos: { cabeza: 30, torax: 20, abdomen: 95, tubo_digestivo: 220, cuticula: 5, espiraculos: 0 },
      criadero: { recepcion: 0, bandeja: 220, rampa: 20, pupacion: 0, jaula: 0, cosecha: 0 },
    },
  },
  {
    id: 'MSN-BIO-002',
    nombre: 'Contenido de proteína',
    alias: 'Proteína cruda',
    unidad: '% base seca',
    descripcion:
      'Proteína cruda sobre materia seca. Determina el valor del producto como alimento animal y explica por qué la prepupa es el punto de cosecha y no la larva ni la pupa.',
    categoria: 'Composición',
    max: 45,
    fuente: 'Rango de literatura — pendiente de verificar con caracterización propia',
    valores: {
      etapas: { huevo: 22, larva: 40, prepupa: 44, pupa: 41, adulto: 39 },
      organos: { cabeza: 38, torax: 45, abdomen: 34, tubo_digestivo: 29, cuticula: 18, espiraculos: null },
      criadero: { recepcion: null, bandeja: 40, rampa: 44, pupacion: 41, jaula: 39, cosecha: 44 },
    },
  },
  {
    id: 'MSN-BIO-003',
    nombre: 'Contenido de lípidos',
    alias: 'Grasa cruda',
    unidad: '% base seca',
    descripcion:
      'Grasa cruda sobre materia seca, rica en ácido láurico. Sube durante toda la etapa larvaria y se consume durante la pupa y la vida adulta, que no se alimenta.',
    categoria: 'Composición',
    max: 40,
    fuente: 'Rango de literatura — pendiente de verificar con caracterización propia',
    valores: {
      etapas: { huevo: 30, larva: 32, prepupa: 38, pupa: 26, adulto: 12 },
      organos: { cabeza: 9, torax: 14, abdomen: 38, tubo_digestivo: 11, cuticula: 6, espiraculos: null },
      criadero: { recepcion: null, bandeja: 32, rampa: 38, pupacion: 26, jaula: 12, cosecha: 38 },
    },
  },
  {
    id: 'MSN-BIO-004',
    nombre: 'Biomasa individual',
    alias: 'Peso fresco',
    unidad: 'mg / individuo',
    descripcion:
      'Peso fresco promedio de un individuo. Traza la curva de crecimiento completa: crecimiento exponencial en la larva, meseta en la prepupa y pérdida durante la metamorfosis.',
    categoria: 'Productividad',
    max: 220,
    fuente: 'Valor de referencia — pendiente de verificar con ensayos de la EcoAula',
    valores: {
      etapas: { huevo: 1, larva: 180, prepupa: 215, pupa: 165, adulto: 60 },
      organos: { cabeza: 12, torax: 38, abdomen: 140, tubo_digestivo: 55, cuticula: 25, espiraculos: 2 },
      criadero: { recepcion: null, bandeja: 180, rampa: 215, pupacion: 165, jaula: 60, cosecha: 215 },
    },
  },
  {
    id: 'MSN-BIO-005',
    nombre: 'Temperatura óptima',
    alias: 'Requerimiento térmico',
    unidad: '°C',
    descripcion:
      'Temperatura a la que la etapa transcurre en el menor tiempo con la menor mortalidad. Todas las etapas se concentran en una franja estrecha, lo que simplifica el manejo del criadero.',
    categoria: 'Ambiente',
    max: 35,
    fuente: 'Infografía de referencia',
    valores: {
      etapas: { huevo: 29, larva: 30, prepupa: 27, pupa: 27, adulto: 28 },
      organos: { cabeza: null, torax: null, abdomen: null, tubo_digestivo: null, cuticula: null, espiraculos: null },
      criadero: { recepcion: 24, bandeja: 30, rampa: 27, pupacion: 27, jaula: 28, cosecha: 25 },
    },
  },
  {
    id: 'MSN-BIO-006',
    nombre: 'Humedad óptima',
    alias: 'Humedad de sustrato',
    unidad: '% HR',
    descripcion:
      'Humedad relativa del sustrato o del aire según la zona. El contraste entre la bandeja húmeda y la zona de pupación seca es lo que dispara la migración de la prepupa.',
    categoria: 'Ambiente',
    max: 85,
    fuente: 'Infografía de referencia',
    valores: {
      etapas: { huevo: 75, larva: 68, prepupa: 40, pupa: 45, adulto: 70 },
      organos: { cabeza: null, torax: null, abdomen: null, tubo_digestivo: null, cuticula: null, espiraculos: null },
      criadero: { recepcion: 60, bandeja: 68, rampa: 45, pupacion: 40, jaula: 70, cosecha: 35 },
    },
  },
  {
    id: 'MSN-BIO-007',
    nombre: 'Mortalidad esperada',
    alias: 'Pérdida por etapa',
    unidad: '% de la cohorte',
    descripcion:
      'Fracción de la cohorte que no llega a la etapa siguiente bajo manejo adecuado. Identifica dónde se pierde el rendimiento de un criadero y dónde conviene intervenir primero.',
    categoria: 'Manejo',
    max: 30,
    fuente: 'Valor preliminar — sustituir por el registro histórico de la EcoAula',
    valores: {
      etapas: { huevo: 18, larva: 12, prepupa: 6, pupa: 22, adulto: 8 },
      organos: { cabeza: null, torax: null, abdomen: null, tubo_digestivo: null, cuticula: null, espiraculos: null },
      criadero: { recepcion: 2, bandeja: 12, rampa: 6, pupacion: 22, jaula: 8, cosecha: 3 },
    },
  },
  {
    id: 'MSN-BIO-008',
    nombre: 'Contenido de quitina',
    alias: 'Quitina cuticular',
    unidad: 'mg / g base seca',
    descripcion:
      'Quitina sobre materia seca. Concentrada en la cutícula, es el componente que activa defensas naturales en plantas cuando el frass se aplica como abono.',
    categoria: 'Composición',
    max: 90,
    fuente: 'Rango de literatura',
    valores: {
      etapas: { huevo: 4, larva: 42, prepupa: 68, pupa: 86, adulto: 78 },
      organos: { cabeza: 62, torax: 58, abdomen: 34, tubo_digestivo: 12, cuticula: 90, espiraculos: 70 },
      criadero: { recepcion: null, bandeja: 42, rampa: 68, pupacion: 86, jaula: 78, cosecha: 68 },
    },
  },
]

/** Nodos anatómicos — el análogo de los «tejidos» de ePlant. */
export const organos = [
  { id: 'cabeza', nombre: 'Cápsula cefálica', detalle: 'Piezas bucales masticadoras, fuertemente esclerotizadas en la larva.' },
  { id: 'torax', nombre: 'Tórax', detalle: 'Musculatura locomotora. En el adulto sostiene el aparato alar.' },
  { id: 'abdomen', nombre: 'Abdomen', detalle: 'Cuerpo graso — el almacén de reservas que sostiene la vida adulta.' },
  { id: 'tubo_digestivo', nombre: 'Tubo digestivo', detalle: 'Donde ocurre la bioconversión, asistida por microbiota intestinal.' },
  { id: 'cuticula', nombre: 'Cutícula', detalle: 'Tegumento quitinoso. Se endurece y oscurece hacia la prepupa.' },
  { id: 'espiraculos', nombre: 'Espiráculos', detalle: 'Aberturas respiratorias posteriores; permiten respirar sumergida en sustrato.' },
]

/** Zonas del criadero — el análogo de las «condiciones experimentales» de ePlant. */
export const zonasCriadero = [
  { id: 'recepcion', nombre: 'Recepción de residuo', detalle: 'Pesaje, triturado y acondicionamiento del sustrato de entrada.' },
  { id: 'bandeja', nombre: 'Bandeja de engorde', detalle: 'Núcleo productivo. Sustrato húmedo, oscuridad, carga larvaria controlada.' },
  { id: 'rampa', nombre: 'Rampa de cosecha', detalle: 'Pendiente de 35–40°. Explota la migración natural de la prepupa.' },
  { id: 'pupacion', nombre: 'Zona de pupación', detalle: 'Seca, oscura y ventilada. Sustrato inerte para el pupario.' },
  { id: 'jaula', nombre: 'Jaula de adultos', detalle: 'Luz, espacio de vuelo y trampas de cartón corrugado para la postura.' },
  { id: 'cosecha', nombre: 'Producto cosechado', detalle: 'Prepupa limpia y frass separado, listos para secado o aplicación.' },
]

export const indicadorPorDefecto = 'MSN-BIO-001'

export function buscarIndicador(id) {
  return indicadores.find((i) => i.id === id) ?? indicadores[0]
}

/**
 * Normaliza un valor a 0–1 contra el máximo declarado del indicador.
 * Devuelve `null` para datos ausentes, que se pintan como «sin dato».
 */
export function normalizar(indicador, valor) {
  if (valor === null || valor === undefined) return null
  if (!indicador.max) return 0
  return Math.max(0, Math.min(1, valor / indicador.max))
}
