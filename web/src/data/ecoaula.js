/**
 * Ruta pedagógica «Camino Mosca Soldado Negra» — EcoAula de Paz, UNAL Sede La Paz.
 *
 * Contenido trasladado del artefacto original del proyecto. Cada estación corresponde
 * a una etapa de la metamorfosis y otorga un sello del pasaporte.
 */

export const perfiles = [
  {
    id: 'a',
    nombre: 'Exploradores',
    publico: '6–11 años',
    enfoque: 'Lúdico-narrativo',
    pregunta: '¿Qué descubrí?',
    color: '#7dd4a0',
  },
  {
    id: 'b',
    nombre: 'Investigadores',
    publico: 'Escolares mayores y universitarios',
    enfoque: 'Científico-analítico',
    pregunta: '¿Cómo lo sabemos?',
    color: '#8ab4f8',
  },
  {
    id: 'c',
    nombre: 'Productores rurales',
    publico: 'Comunidad campesina del Cesar',
    enfoque: 'Práctico-productivo',
    pregunta: '¿Para qué me sirve?',
    color: '#f0b060',
  },
]

export const estaciones = [
  {
    id: 'e1',
    codigo: 'E1',
    nombre: 'El despegue',
    etapa: 'huevo',
    sello: 'Huevo',
    icono: '🥚',
    duracion: '25–30 min',
    lugar: 'Kiosko Sierra Nevada',
    descripcion:
      'Bienvenida y activación de saberes previos. Cada visitante descubre qué es la mosca soldado negra, en qué se diferencia de la mosca común y recibe su pasaporte. El sello se gana completando el mini-reto, no por asistencia.',
    guiones: {
      a: {
        objetivo: 'Reconocer que la MSN es diferente de la mosca común y que transforma residuos.',
        actividad:
          'Juego ¿Mito o verdad? con tarjetas semáforo. Mini-reto: dibujo rotulado de la MSN frente a la mosca común (draw-and-write). Primer sello al completarlo.',
      },
      b: {
        objetivo: 'Identificar a la MSN como especie descomponedora y distinguirla de dípteros vectores.',
        actividad:
          '¿Mito o verdad? como evaluación diagnóstica encubierta. Mapa de significado personal antes de iniciar. Mini-reto: tabla comparativa MSN / mosca doméstica.',
      },
      c: {
        objetivo: 'Identificar qué es la MSN y qué usos productivos tiene (abono y alimento animal).',
        actividad:
          'Conversatorio de saberes: qué moscas conocen en la finca, cuáles molestan, qué hacen con los residuos de cocina y cosecha. El inventario se registra en papelógrafo y se retoma en E4.',
      },
    },
  },
  {
    id: 'e2',
    codigo: 'E2',
    nombre: 'La gran transformación',
    etapa: 'larva',
    sello: 'Larva',
    icono: '🐛',
    duracion: '30–35 min',
    lugar: 'Espacio semioscuro del campus',
    descripcion:
      'Metamorfosis holometábola a través de una experiencia artística y corporal. Teatro de sombras con siluetas de las cinco etapas del ciclo. El perfil C usa la variante «el ciclo en vivo» con especímenes reales.',
    guiones: {
      a: {
        objetivo: 'Nombrar y ordenar las cinco etapas del ciclo a partir de la vivencia corporal.',
        actividad:
          'Metamorfosis corporal grupal: el grupo hace el ciclo con el cuerpo en dos rondas, la segunda nombrando cada etapa. Mini-reto: secuencia con stickers en el pasaporte.',
      },
      b: {
        objetivo: 'Explicar la metamorfosis holometábola y qué ocurre en la pupa, con vocabulario técnico.',
        actividad:
          'Por grupos preparan y presentan su propia función de sombras usando correctamente los términos holometábola, prepupa y emerger. Mini-reto: definiciones en el pasaporte.',
      },
      c: {
        objetivo: 'Reconocer las etapas del ciclo en especímenes reales y relacionarlas con la cría.',
        actividad:
          'Variante «el ciclo en vivo»: recorrido conversado por especímenes reales en secuencia. Preguntas guía: ¿cuál etapa trabaja?, ¿cuál se cosecha?, ¿cuál hay que cuidar para que la cría no se acabe?',
      },
    },
  },
  {
    id: 'e3',
    codigo: 'E3',
    nombre: 'El criadero',
    etapa: 'pupa',
    sello: 'Pupa',
    icono: '🫘',
    duracion: '30–35 min',
    lugar: 'EcoAula de cría',
    descripcion:
      'Observación directa de especímenes reales en el criadero. Aprendizaje situado: el conocimiento se construye en el contexto real donde ocurre. Requiere protocolo de higiene obligatorio.',
    guiones: {
      a: {
        objetivo: 'Observar larvas reales con lupa y describir cómo son y qué hacen.',
        actividad:
          'Detectives de larvas: consignas abiertas que llevan a descubrir la fotofobia. Observación por parejas con bandeja blanca y lupa. Mini-reto: dibujo de lo observado en el pasaporte.',
      },
      b: {
        objetivo: 'Registrar observaciones sistemáticas y relacionarlas con las condiciones de cría.',
        actividad:
          'Ficha de registro: tamaño estimado, color, segmentos visibles, comportamiento ante la luz, etapa probable. Retroalimentación entre pares comparando registros. Mini-reto: tabla completa.',
      },
      c: {
        objetivo: 'Reconocer condiciones necesarias para la cría y compararlas con recursos de su finca.',
        actividad:
          'Observación acompañada de conversación técnica. Se identifican los componentes del criadero (recipiente de alimentación, rampa de cosecha, zona de pupación, zona de adultos) y los recursos equivalentes de finca.',
      },
    },
  },
  {
    id: 'e4',
    codigo: 'E4',
    nombre: 'El ciclo se cierra',
    etapa: 'adulto',
    sello: 'Adulto',
    icono: '🪰',
    duracion: '35–40 min',
    lugar: 'Huerta del campus',
    descripcion:
      'Economía circular y siembra con frass. Síntesis de toda la ruta. Cada visitante siembra una semilla en recipiente reutilizado con frass del criadero — una acción con consecuencia real y duradera.',
    guiones: {
      a: {
        objetivo: 'Explicar que la basura orgánica no es basura: se convierte en abono y el abono en comida.',
        actividad:
          'La ronda del ciclo: cada estudiante recibe una tarjeta y el grupo se ordena físicamente en círculo. Siembra con frass en recipiente reutilizado. Mini-reto: mapa de significado dibujado.',
      },
      b: {
        objetivo: 'Construir el diagrama del ciclo e identificar qué lo hace circular frente al modelo lineal.',
        actividad:
          'Lineal vs. circular: dos equipos arman con tarjetas ambos modelos y debaten. Siembra con frass. Mini-reto: diagrama del ciclo completo. Mapa de significado post, comparado con el pre de E1.',
      },
      c: {
        objetivo: 'Valorar el frass como abono y ubicar el ciclo en el sistema productivo propio.',
        actividad:
          'Sobre papelógrafo se dibuja la finca típica y el grupo ubica dónde entra la MSN. Se retoma el inventario de saberes de E1. Plan de aplicación individual: qué residuo usaría, para qué animal o cultivo, qué necesita conseguir primero.',
      },
    },
  },
]

export const sellos = [
  { icono: '🥚', nombre: 'Huevo', estacion: 'Estación 1' },
  { icono: '🐛', nombre: 'Larva', estacion: 'Estación 2' },
  { icono: '🫘', nombre: 'Pupa', estacion: 'Estación 3' },
  { icono: '🪰', nombre: 'Adulto', estacion: 'Estación 4' },
  { icono: '⭐', nombre: 'Especialista', estacion: 'Módulo M1, M2 o M3', especial: true },
]

export const modulos = [
  {
    id: 'm1',
    codigo: 'M1',
    perfil: 'Perfil C (opcional B)',
    nombre: 'La cría paso a paso',
    activacion: 'Tras E3 · 30–40 min',
    descripcion:
      'Recorrido técnico por los componentes del criadero real. Armado demostrativo de una unidad básica con materiales de finca (caneca, tabla-rampa, recipiente seco, malla). Socialización de costos aproximados. Solo se usan datos del protocolo oficial.',
  },
  {
    id: 'm2',
    codigo: 'M2',
    perfil: 'Perfil C',
    nombre: 'Del criadero a la finca',
    activacion: 'Tras E4 · 25–35 min',
    descripcion:
      'Usos de la larva y del frass con muestras reales. Construcción del plan de aplicación individual: qué residuo usaría, para qué animal o cultivo, qué necesita conseguir primero. Técnica del cambio más significativo al cierre.',
  },
  {
    id: 'm3',
    codigo: 'M3',
    perfil: 'Perfil B avanzado',
    nombre: 'El laboratorio',
    activacion: 'Tras E3 · 30–40 min',
    descripcion:
      'Lluvia de preguntas investigables. Diseño por parejas en ficha estructurada (pregunta, hipótesis, variable, control, registro). Retroalimentación entre pares buscando el punto débil del diseño ajeno. Las fichas viables pueden convertirse en ensayos reales de la EcoAula.',
  },
]

export const guiaFacilitadores = [
  {
    titulo: '¿Cómo asignar el perfil?',
    puntos: [
      '¿Mayoría menor de ~12 años? → Perfil A',
      '¿Interés académico (curso, docentes)? → Perfil B',
      '¿Interés aplicado (producción, finca)? → Perfil C',
      'Grupos mixtos: perfil predominante más elementos de otros guiones',
    ],
  },
  {
    titulo: 'Logística común',
    puntos: [
      '5–15 personas por recorrido',
      'Menores con docente o acudiente',
      'Tiempo mínimo: 2 h (2,5 h con módulos)',
      'Protocolo de higiene obligatorio en E3',
      'Los especímenes siempre regresan al criadero',
    ],
  },
  {
    titulo: 'Retroalimentación',
    puntos: [
      'Inmediata al sellar: una fortaleza y un aspecto por mejorar',
      'Retomar «Mi pregunta» al iniciar cada estación',
      'Errores frecuentes: corrección colectiva, nunca individual',
      'Sin calificación numérica durante la ruta',
    ],
  },
  {
    titulo: 'Evaluación diagnóstica',
    puntos: [
      'E1: ¿Mito o verdad? (saberes previos)',
      'Mapa de significado pre/post (perfil B)',
      'Rutina «Antes pensaba… Ahora pienso…» al cierre',
      'Ronda «Me llevo / Dejo» en círculo',
    ],
  },
]

export const instrumentos = [
  {
    instrumento: 'Mapa de significado pre/post',
    evidencia: 'Vocabulario y conceptos evocados',
    analisis: 'Comparación pre/post de número y tipo de conceptos',
  },
  {
    instrumento: 'Mini-retos del pasaporte',
    evidencia: 'Dibujos, secuencias, registros, diagramas',
    analisis: 'Rúbrica de tres niveles por estación',
  },
  {
    instrumento: 'Mi pregunta',
    evidencia: 'Preguntas espontáneas',
    analisis: 'Clasificación temática y por demanda cognitiva',
  },
  {
    instrumento: 'El ciclo completo (página final)',
    evidencia: 'Reconstrucción integrada del recorrido',
    analisis: 'Completo / fragmentado / incompleto',
  },
  {
    instrumento: 'Cambio más significativo',
    evidencia: 'Relato oral o escrito',
    analisis: 'Codificación cualitativa de tipos de cambio',
  },
]
