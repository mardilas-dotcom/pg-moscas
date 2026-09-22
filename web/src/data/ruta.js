/**
 * La ruta «Camino mosca soldado negra» — versión para el visitante.
 *
 * Fuente: sección 7 del documento maestro. Se conserva el hilo integrador
 * «Completa tu metamorfosis»: cada estación corresponde a una etapa del ciclo y
 * otorga su sello, de modo que el pasaporte terminado reconstruye el ciclo completo.
 *
 * `metafora` es la frase que el documento asigna al estudiante en cada estación —
 * es el corazón narrativo de la ruta y por eso encabeza cada tarjeta.
 *
 * El detalle operativo (rúbricas, materiales, listas de cotejo) vive en ecoaula.js
 * y se muestra solo en la sección para docentes.
 */

export const estaciones = [
  {
    id: 'e1',
    codigo: 'E1',
    numero: 1,
    nombre: 'El despegue',
    subtitulo: 'Socialización',
    etapa: 'huevo',
    sello: 'Huevo',
    icono: '🥚',
    duracion: '25–30 min',
    lugar: 'Kiosko Sierra Nevada',
    metafora: 'Nazco a la ruta: descubro qué es la mosca soldado negra',
    objetivo:
      'Conocer cómo funciona la visita, presentarnos entre todos y descubrir de forma divertida qué es esta mosca y por qué importa.',
    queHacemos:
      'Nos presentamos diciendo un insecto que nos guste o nos dé impresión. Recibimos el pasaporte y jugamos «¿mito o verdad?» con tarjetas de semáforo: verde si creemos que es cierto, rojo si creemos que es mentira. Al final, el primer sello.',
    pregunta: '¿Qué creías de las moscas hace veinte minutos que ya no crees?',
    regla: 'El sello se gana completando el mini-reto. No por venir.',
  },
  {
    id: 'e2',
    codigo: 'E2',
    numero: 2,
    nombre: 'La gran transformación',
    subtitulo: 'Metamorfosis',
    etapa: 'larva',
    sello: 'Larva',
    icono: '🐛',
    duracion: '30–35 min',
    lugar: 'Un espacio en penumbra del campus',
    metafora: 'Devoro conocimiento como la larva devora residuos',
    objetivo:
      'Entender qué es una metamorfosis completa: cómo un animal se transforma entero, viviéndolo con el cuerpo y no solo escuchándolo.',
    queHacemos:
      'Teatro de sombras: con una tela, una linterna y siluetas en palitos contamos las cinco etapas del ciclo. Después el grupo hace la metamorfosis con el propio cuerpo, dos rondas, la segunda nombrando cada etapa en voz alta.',
    pregunta:
      '¿Qué otras cosas en la naturaleza o en ustedes se transforman por completo aunque por fuera parezca que no pasa nada?',
    variante:
      'Con grupos de productores rurales se cambia el teatro por «el ciclo en vivo»: se recorren en fila los especímenes reales de cada etapa, conversando.',
  },
  {
    id: 'e3',
    codigo: 'E3',
    numero: 3,
    nombre: 'El criadero',
    subtitulo: 'La cría',
    etapa: 'pupa',
    sello: 'Pupa',
    icono: '🫘',
    duracion: '30–35 min',
    lugar: 'La EcoAula de cría',
    metafora: 'Me transformo: observo la transformación real',
    objetivo:
      'Ver con nuestros propios ojos, no en una lámina: larvas de verdad, moviéndose, comiendo, huyendo de la luz.',
    queHacemos:
      'Nos lavamos las manos, tomamos una lupa y una bandeja blanca, y observamos por parejas. Los más pequeños son «detectives de larvas» y descubren solos que huyen de la luz. Después recorremos el criadero completo y vemos de dónde sale la comida que lo alimenta.',
    pregunta:
      'Antes de tocar una larva, ¿qué sentían? ¿Y ahora? ¿Qué otras cosas nos dan impresión solo porque no las conocemos?',
    regla: 'Protocolo de higiene obligatorio. Los especímenes siempre vuelven al criadero.',
  },
  {
    id: 'e4',
    codigo: 'E4',
    numero: 4,
    nombre: 'El ciclo se cierra',
    subtitulo: 'Economía circular',
    etapa: 'adulto',
    sello: 'Adulto',
    icono: '🪰',
    duracion: '35–40 min',
    lugar: 'La huerta del campus',
    metafora: 'Emerjo: cierro el ciclo y siembro el futuro',
    objetivo:
      'Entender que la basura orgánica no es basura: se vuelve abono, el abono se vuelve planta y la planta se vuelve comida.',
    queHacemos:
      'Entre todos armamos el ciclo: cada persona recibe una tarjeta y el grupo se ordena en círculo hasta que el ciclo quede completo. Después cada quien siembra una semilla en un recipiente reutilizado, con frass del criadero, y le pone su nombre y la fecha para llevárselo.',
    pregunta: '¿Qué residuo de tu casa podría entrar a este ciclo mañana mismo? ¿Qué harías tú con él?',
    regla: 'La matera se la lleva cada visitante. La ruta sigue creciendo en las casas.',
  },
]

/** Los cinco sellos del pasaporte. */
export const sellos = [
  { id: 'huevo', nombre: 'Huevo', icono: '🥚', estacion: 'Estación 1', color: '#3E8E41' },
  { id: 'larva', nombre: 'Larva', icono: '🐛', estacion: 'Estación 2', color: '#1B6FA8' },
  { id: 'pupa', nombre: 'Pupa', icono: '🫘', estacion: 'Estación 3', color: '#D99A1E' },
  { id: 'adulto', nombre: 'Adulto', icono: '🪰', estacion: 'Estación 4', color: '#A82A44' },
  {
    id: 'especialista',
    nombre: 'Especialista',
    icono: '⭐',
    estacion: 'Módulos de profundización',
    color: '#6B3FA0',
    especial: true,
  },
]

/** Los tres perfiles, en lenguaje de invitación y no de clasificación. */
export const perfiles = [
  {
    id: 'a',
    letra: 'A',
    nombre: 'Exploradores',
    quienes: 'Niñas y niños de 6 a 11 años',
    color: '#3E8E41',
    icono: '🔍',
    pregunta: '¿Qué descubrí?',
    como: 'Todo se juega, se dibuja y se hace con el cuerpo. Se aprende jugando, no escuchando.',
  },
  {
    id: 'b',
    letra: 'B',
    nombre: 'Investigadores',
    quienes: 'Colegio, universidad y docentes',
    color: '#1B6FA8',
    icono: '🔬',
    pregunta: '¿Cómo lo sabemos?',
    como: 'Se observa, se registra, se discute. Se usan los términos técnicos con precisión.',
  },
  {
    id: 'c',
    letra: 'C',
    nombre: 'Productores',
    quienes: 'Gente de finca y comunidad rural',
    color: '#D99A1E',
    icono: '🌾',
    pregunta: '¿Cómo lo aplico en mi finca?',
    como: 'Se conversa de igual a igual. Nadie dicta clase: lo que usted ya sabe es material de trabajo.',
  },
]

/** Lo práctico que un visitante necesita saber antes de venir. */
export const practico = [
  { etiqueta: 'Cuánto dura', valor: '2 horas', nota: '2 horas y media si se hacen los módulos' },
  { etiqueta: 'Cuántos', valor: '5 a 15 personas', nota: 'Por recorrido' },
  { etiqueta: 'Dónde', valor: 'Campus UNAL La Paz', nota: 'Cuatro paradas, se recorre caminando' },
  { etiqueta: 'Niños', valor: 'Con acompañante', nota: 'Docente o acudiente' },
]

/**
 * Posiciones de las estaciones sobre el mapa del campus, en porcentaje.
 * Tomadas de referencias/Docmaestro/mapa ruta.png.
 */
export const puntosMapa = [
  { id: 'entrada', nombre: 'Entrada UNAL', x: 30, y: 88, tipo: 'entrada' },
  { id: 'e1', nombre: '1. Huevo', x: 32, y: 30, tipo: 'estacion', numero: 1 },
  { id: 'e3', nombre: '3. Pupa', x: 43, y: 22, tipo: 'estacion', numero: 3 },
  { id: 'e2', nombre: '2. Larva', x: 51, y: 19, tipo: 'estacion', numero: 2 },
  { id: 'e4', nombre: '4. Adulto', x: 70, y: 26, tipo: 'estacion', numero: 4 },
]

/** El cierre integrador de la ruta. */
export const cierre = {
  titulo: 'El cierre',
  duracion: '10–15 min',
  texto:
    'Al terminar la cuarta estación nos sentamos en círculo. Cada quien completa la última página del pasaporte —el ciclo completo— y cuenta qué pensaba de las moscas antes de llegar y qué piensa ahora. Después, la ronda de «me llevo / dejo»: una cosa que se lleva y una que deja.',
  pasos: [
    'Completar el ciclo en la última página del pasaporte',
    'Antes pensaba… Ahora pienso…',
    'Ronda «me llevo / dejo» en círculo',
    'Sello de graduación y entrega del pasaporte',
  ],
}
