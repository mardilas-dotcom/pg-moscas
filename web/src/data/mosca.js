/**
 * «¿Quién es esta mosca?» — contenido para el visitante.
 *
 * Basado en las secciones 3 y 5 del documento maestro, traducido a lenguaje
 * corriente. La estación 1 de la ruta usa exactamente este juego de mitos:
 * aquí se conserva como versión web de esa actividad.
 */

/** El juego ¿Mito o verdad? de la primera estación. */
export const mitos = [
  {
    id: 'pica',
    afirmacion: 'La mosca soldado negra pica.',
    esVerdad: false,
    respuesta:
      'No pica ni muerde. El adulto ni siquiera tiene boca para comer: vive de lo que guardó cuando era larva.',
  },
  {
    id: 'enfermedad',
    afirmacion: 'Transmite enfermedades como la mosca común.',
    esVerdad: false,
    respuesta:
      'No. La mosca común se para en la basura y después en tu comida. Esta no come nada de adulta, así que no anda paseando microbios.',
  },
  {
    id: 'basura',
    afirmacion: 'Sus larvas se comen los residuos de la cocina.',
    esVerdad: true,
    respuesta:
      'Sí, y muchísimo. Cáscaras, restos de comida, residuos de cosecha. Un kilo de larvas procesa hasta 2 kilos de residuo al día.',
  },
  {
    id: 'plaga',
    afirmacion: 'Es una plaga que hay que fumigar.',
    esVerdad: false,
    respuesta:
      'Al contrario: es una descomponedora útil. Donde ella trabaja, hay menos olores y menos moscas comunes, porque les gana la comida.',
  },
  {
    id: 'abono',
    afirmacion: 'Lo que sale de la larva sirve de abono.',
    esVerdad: true,
    respuesta:
      'Se llama frass. Tiene nitrógeno, fósforo y potasio — los mismos nutrientes del abono de bolsa — y mejora la tierra.',
  },
  {
    id: 'gallinas',
    afirmacion: 'Las gallinas y los peces se la comen.',
    esVerdad: true,
    respuesta:
      'Y les encanta. La larva es casi mitad proteína, parecida a la soya pero producida con basura de la casa.',
  },
]

/** Cómo distinguirla de la mosca común. */
export const comparacion = {
  soldado: {
    nombre: 'Mosca soldado negra',
    color: '#2D5C42',
    rasgos: [
      'Negra, larga, parece una avispita',
      'Mide entre 15 y 17 mm — es grande',
      'De adulta no come nada',
      'No se para en tu comida',
      'No pica, no muerde, no enferma',
      'Sus crías se comen los residuos',
    ],
  },
  comun: {
    nombre: 'Mosca común',
    color: '#8A7B62',
    rasgos: [
      'Gris con rayas en la espalda',
      'Mide entre 6 y 7 mm — pequeña',
      'Come todo el tiempo',
      'Se para en la basura y luego en tu plato',
      'Sí puede transmitir enfermedades',
      'Sus crías también, pero ella molesta',
    ],
  },
}

/** Tarjetas de identidad rápida para el encabezado de la sección. */
export const identidad = [
  { etiqueta: 'Se llama', valor: 'Hermetia illucens', nota: 'Su nombre científico' },
  { etiqueta: 'Es de aquí', valor: 'América tropical', nota: 'Nativa, no traída de fuera' },
  { etiqueta: 'Vive', valor: '39 a 47 días', nota: 'Todo su ciclo completo' },
  { etiqueta: 'Come', valor: 'Solo de larva', nota: 'La adulta no se alimenta' },
]

/**
 * El ciclo de la economía circular, tal como lo arma el grupo en la estación 4.
 * El orden del arreglo ES el orden del bucle animado.
 *
 * Cada punto trae además:
 *   `zona`        — el recuadro de la escena de la compostera al que se acerca la
 *                   vista cuando se selecciona ese punto (coordenadas del lienzo
 *                   de `Compostera.jsx`, 1000 × 640)
 *   `componentes` — de qué está hecho ese punto, que es lo que se ve al acercarse
 */
export const bucleCircular = [
  {
    id: 'residuo',
    nombre: 'El residuo',
    icono: '🥬',
    color: '#8A7B62',
    sencillo: 'Cáscaras, sobras de comida, restos de la cosecha. Lo que llamaríamos basura.',
    dondeEsta: 'La capa de arriba de la compostera',
    zona: { x: 95, y: 175, w: 370, h: 150 },
    componentes: [
      { nombre: 'Cáscaras de fruta y verdura', nota: 'Lo que más entra, y lo que mejor funciona' },
      { nombre: 'Sobras de comida preparada', nota: 'Arroz, pan, restos del plato' },
      { nombre: 'Residuos de cosecha y poda', nota: 'Hojas y tallos de la huerta' },
      { nombre: 'Nada de plástico ni vidrio', nota: 'Solo entra lo que alguna vez estuvo vivo' },
    ],
  },
  {
    id: 'larva',
    nombre: 'La larva',
    icono: '🐛',
    color: '#1B6FA8',
    sencillo: 'Se lo come todo y crece. Convierte lo que sobra en cuerpo, en proteína.',
    dondeEsta: 'La capa del medio, donde todo se mueve',
    zona: { x: 95, y: 290, w: 370, h: 165 },
    componentes: [
      { nombre: 'Miles de larvas juntas', nota: 'De distintas edades, todas comiendo' },
      { nombre: 'Sustrato húmedo', nota: 'Como una esponja exprimida: ni seco ni aguado' },
      { nombre: 'Oscuridad', nota: 'Huyen de la luz, por eso se entierran' },
      { nombre: 'Calor propio', nota: 'La masa se calienta sola con tanta actividad' },
    ],
  },
  {
    id: 'frass',
    nombre: 'El frass',
    icono: '🟫',
    color: '#6B4F2A',
    sencillo: 'Lo que la larva deja: un abono con nitrógeno, fósforo y potasio para la tierra.',
    dondeEsta: 'El fondo de la compostera, y el balde de la rampa',
    zona: { x: 105, y: 360, w: 570, h: 200 },
    componentes: [
      { nombre: 'Excretas de la larva', nota: 'El grueso del abono' },
      { nombre: 'Exuvias', nota: 'Las pieles que va mudando al crecer' },
      { nombre: 'Nitrógeno, fósforo y potasio', nota: 'Los mismos del abono de bolsa' },
      { nombre: 'Quitina', nota: 'Despierta las defensas naturales de la planta' },
    ],
  },
  {
    id: 'planta',
    nombre: 'La planta',
    icono: '🌱',
    color: '#3E8E41',
    sencillo: 'Con ese abono crece más fuerte, con más hojas y mejores raíces.',
    dondeEsta: 'La huerta, al lado de la compostera',
    zona: { x: 600, y: 300, w: 250, h: 280 },
    componentes: [
      { nombre: 'Tierra mezclada con frass', nota: 'Retiene mejor el agua' },
      { nombre: 'Raíces más largas', nota: 'Es lo primero que mejora' },
      { nombre: 'Más hojas y más altura', nota: 'Probado en repollo, ají y amaranto' },
      { nombre: 'Menos enfermedades', nota: 'La quitina del frass la pone en alerta' },
    ],
  },
  {
    id: 'comida',
    nombre: 'La comida',
    icono: '🍅',
    color: '#C0392B',
    sencillo: 'De la planta sale comida para la casa. Y de la larva, alimento para gallinas y peces.',
    dondeEsta: 'La mesa, al final del recorrido',
    zona: { x: 780, y: 390, w: 210, h: 190 },
    componentes: [
      { nombre: 'Hortalizas de la huerta', nota: 'Lo que creció con el frass' },
      { nombre: 'Huevos y pollo', nota: 'De gallinas alimentadas con larva' },
      { nombre: 'Pescado', nota: 'La larva sustituye parte del concentrado' },
      { nombre: 'Y otra vez cáscaras', nota: 'Que vuelven a la compostera. Ahí cierra' },
    ],
  },
]

/** Datos de impacto para los contadores animados. */
export const cifras = [
  { valor: 900, sufijo: '', etiqueta: 'huevos pone una sola hembra', color: '#3E8E41' },
  { valor: 2, sufijo: ' kg', etiqueta: 'de residuo procesa 1 kg de larvas al día', color: '#1B6FA8' },
  { valor: 54, sufijo: ' %', etiqueta: 'de proteína puede tener la larva seca', color: '#D99A1E' },
  { valor: 47, sufijo: ' días', etiqueta: 'dura el ciclo completo, de huevo a huevo', color: '#A82A44' },
]

/**
 * La precisión honesta del documento maestro: el beneficio ambiental se sostiene
 * solo si se cría sobre residuos de baja calidad. No exagerar es parte del contenido.
 */
export const matiz = {
  titulo: 'Sin exagerar',
  texto:
    'La mosca soldado no reemplaza la ganadería ni resuelve sola el problema de la basura. Su ventaja es real cuando se cría con residuos que nadie más aprovecha. Es una ayudante que cierra el círculo, no una solución mágica. Decirlo así también hace parte de lo que enseñamos.',
}
