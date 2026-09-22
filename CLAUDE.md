# Camino mosca soldado negra — Plataforma web

Sitio de la ruta pedagógica **«Camino mosca soldado negra»**, de la EcoAula de Paz,
Universidad Nacional de Colombia — Sede de La Paz, Cesar.

## Para quién es

**El público son los visitantes de la ruta: desde niños de 6 años hasta adultos de
finca sin escolaridad formal.** Esa frase manda sobre todas las demás decisiones de
este archivo. Si algo solo lo entiende alguien con formación técnica, no va en el
sitio de visitantes — va en `/docentes` o en MSNDatos.

## Fuente de verdad del contenido

`referencias/Docmaestro/DOCMAESTRO.tex` es el documento maestro del proyecto (Mairim
Aurora Ardila Solano, dir. Duverney De Jesús Chaverra Rodríguez). **Todo dato
biológico o pedagógico sale de ahí**, no de la memoria ni de la web. Sus figuras
también mandan:

- `Ciclo_devida_MSN.png` — el ciclo canónico y los colores de cada etapa
- `mapa ruta.png` — la ubicación de las cuatro estaciones en el campus

Si un dato del sitio contradice al documento maestro, gana el documento.

## Las dos caras del sitio

| Ruta | Qué es | Piel |
| --- | --- | --- |
| `/` | Portada del visitante: la pregunta, la mosca, el ciclo, el bucle circular | Papel cálido |
| `/mosca` | Quién es, mito o verdad, comparación con la mosca común | Papel cálido |
| `/ruta` | Las 4 estaciones, el mapa, el pasaporte, los perfiles | Papel cálido |
| `/docentes` | Guiones por perfil, módulos, evaluación · puerta a MSNDatos | Papel cálido |
| `/msndatos` | Explorador técnico por niveles biológicos, análogo a ePlant | Papel cálido |
| `/entrar` | La puerta: sin sesión, todas las demás rutas devuelven aquí | Papel cálido |

Las dos caras comparten la paleta de papel: es una sola plataforma, no dos productos.
Lo que las distingue es la densidad — MSNDatos trae barra lateral de niveles, selector
de indicador y panel de contexto — no el color. `App.jsx` envuelve cada ruta en
`CaraVisitante` o `CaraInstrumento`, que siguen separadas porque el explorador necesita
su propia altura de barra (`--nav-h`) para las columnas pegajosas.

`/emosca` redirige a `/msndatos` conservando el `?nivel=`: el explorador se llamó
eMosca hasta septiembre de 2026 y hay enlaces repartidos.

## El ciclo de vida — el dato que más se equivoca

**Cinco etapas, en este orden: huevo → larva → prepupa → pupa → adulto → huevo.**
No existe una etapa «oviposición». Duraciones y colores de la figura del documento:

| # | Etapa | Duración | Color |
| --- | --- | --- | --- |
| 1 | Huevo | ~4 días | `#3E8E41` verde |
| 2 | Larva | 13–18 días | `#1B6FA8` azul |
| 3 | Prepupa | ~7 días | `#6B3FA0` morado |
| 4 | Pupa | ~10 días | `#D99A1E` ámbar |
| 5 | Adulto | 5–8 días | `#A82A44` rojo |

Ciclo completo: **39 a 47 días**. Los colores son identidad: el visitante aprende a
reconocer la etapa por su color, así que se usan igual en la rueda, en las tarjetas,
en los sellos y en el mapa. Vienen de `data/ciclo.js`, nunca escritos a mano.

## El hilo narrativo

La ruta se recorre bajo una idea: **«Completa tu metamorfosis»**. Cada estación
corresponde a una etapa y otorga su sello; al juntar los cuatro, el pasaporte
reconstruye el ciclo. El instrumento de evaluación *es* el contenido que se aprende.

| Estación | Sello | La frase del visitante |
| --- | --- | --- |
| E1 El despegue | Huevo | Nazco a la ruta |
| E2 La gran transformación | Larva | Devoro conocimiento como la larva devora residuos |
| E3 El criadero | Pupa | Me transformo |
| E4 El ciclo se cierra | Adulto | Emerjo: cierro el ciclo y siembro el futuro |

Esa frase (`metafora` en `data/ruta.js`) encabeza cada estación. No es decoración.

## La puerta

Todo el sitio está detrás de una entrada (`src/sesion.jsx`, `pages/Entrar.jsx`).
Sin sesión, cualquier ruta devuelve a `/entrar`; la guardia es `RutaProtegida` en
`App.jsx` y envuelve **todas** las rutas menos la puerta misma. Al añadir una ruta
nueva hay que envolverla también, o queda abierta.

La guardia recuerda a dónde iba quien llamó (`state.desde`) para llevarlo ahí apenas
entre: un enlace compartido a `/ruta` o a `/msndatos?nivel=…` sigue llevando a su
sitio después de la contraseña.

**Es una cortina, no seguridad.** El sitio se publica como archivos estáticos: el
usuario y la contraseña viajan dentro del paquete y quien mire el código los
encuentra. No poner nada detrás de esta puerta que no pueda ser visto. Para
protección de verdad hace falta un servidor que verifique del lado de allá.

## Publicación

`.github/workflows/deploy.yml` construye y publica en GitHub Pages con cada empujón
a `main`. El sitio cuelga del nombre del repositorio, así que `vite.config.js`
declara `base: '/pg-moscas/'`: si el repositorio se renombra o se pasa a un dominio
propio, esa línea cambia. El enrutado es `HashRouter`, así que no hacen falta
reescrituras ni un `404.html`.

## Reglas del proyecto

**El contenido vive en `src/data/`, no en los componentes.** Para que biólogos y
docentes puedan revisarlo sin leer JSX.

| Archivo | Contiene |
| --- | --- |
| `ciclo.js` | Las 5 etapas, en dos registros: `sencillo` y `tecnico` |
| `mosca.js` | Mitos, comparación, bucle circular, cifras |
| `ruta.js` | Estaciones, sellos, perfiles, mapa, cierre |
| `ecoaula.js` | Detalle operativo para docentes (guiones, módulos, evaluación) |
| `indicadores.js`, `biologia.js`, `niveles.js` | Solo MSNDatos |

**Dos registros de lenguaje.** Cada etapa trae `sencillo` (visitante) y `tecnico`
(docentes y MSNDatos). Al añadir contenido nuevo, escribir los dos. El registro sencillo
usa frases cortas, sin subordinadas encadenadas, y explica el término técnico la
primera vez que aparece — «metamorfosis completa: lo mismo que hace la oruga para
volverse mariposa».

**No exagerar.** El documento maestro insiste: la ventaja ambiental de la especie se
sostiene solo si se cría sobre residuos de baja calidad, como especie complementaria.
Esa precisión está en el sitio (`matiz` en `mosca.js`) y no se quita. Decirlo sin
inflar hace parte de lo que la ruta enseña.

**Sin dependencias de UI.** React + React Router y nada más. Los gráficos son SVG
escrito a mano; las animaciones, CSS.

## Animación — la trampa que ya costó una tarde

**Una animación CSS de `transform` reemplaza por completo al atributo `transform` de
un nodo SVG.** Si un `<g>` tiene `transform="translate(...)"` y además una clase con
`animation` que anima `transform`, el elemento salta al origen en cuanto arranca la
animación.

La regla en este proyecto: **colocación y animación en nodos distintos.**

```jsx
<g transform={`translate(${x} ${y}) scale(${s})`}>   {/* dónde está */}
  <g className="larva-cuerpo">                        {/* cómo se mueve */}
    …
  </g>
</g>
```

Lo mismo aplica a las alas en `EscenaEtapa`, `MoscaAnimada` y `Compostera`.

**Y la trampa hermana: una transformación CSS no se escribe como el atributo SVG.**
El atributo acepta `transform="translate(10 20)"`; CSS exige coma y unidades,
`transform: translate(10px, 20px)`. Con la sintaxis del atributo, el navegador
descarta la regla entera y no pasa nada — sin error en consola. Costó encontrarlo en
el acercamiento de `Compostera`. Si algo que va en `style` no se mueve, revisar esto
antes que nada.

Otras convenciones de animación:

- Toda animación se apaga bajo `@media (prefers-reduced-motion: reduce)`.
- Las apariciones al desplazar usan `<Revelar>`, que se desconecta tras la primera
  vez: el contenido no vuelve a esconderse.
- La rueda del ciclo reparte el tiempo **en proporción a la duración real** de cada
  etapa, así que la larva se siente larga y el adulto corto. Es contenido, no adorno.

## La compostera viva

`Compostera.jsx` es el escenario de «El círculo que no se rompe»: un corte de
compostera con moscas volando libres arriba, larvas retorciéndose enterradas en el
residuo, prepupas que suben solas por la rampa hasta el balde, la huerta al lado y la
mesa al final. El ciclo deja de ser diagrama y se vuelve una cosa que está pasando.

`SimulacionCiclo.jsx` la junta con el círculo: **cada punto del círculo es un sitio
real de la escena.** Al tocarlo, la cámara se acerca a su `zona` y aparecen sus
`componentes` — de qué está hecho ese punto. Ambos campos viven en `bucleCircular`
(`data/mosca.js`), en coordenadas del lienzo de 1000 × 640.

Reglas de la escena:

- El acercamiento es un `transform` CSS sobre `.comp-camara`, el grupo que envuelve
  todo el escenario, con `transition` y `transform-origin: 0 0`.
- La escala se topa en **2,6×**: más cerca se pierde el contexto de que eso es una
  compostera.
- Los rótulos de la escena llevan `.comp-rotulo` y **se apagan al acercarse**: crecen
  con el zoom y quedarían enormes. La pastilla de la lupa dice dónde está uno.
- Lo que no es la zona elegida baja a opacidad 0,32, para que la mirada caiga donde
  debe.

## Geometría SVG

Todo diagrama circular deriva su geometría del número de elementos, nunca de ángulos
escritos a mano: al añadir una etapa en `data/ciclo.js`, la rueda se reorganiza sola.

Las etiquetas que salen del anillo se contienen **ensanchando el `viewBox`**
(`MARGEN_X`), no dejando desbordar: un SVG que desborda empuja el ancho de la página
en pantallas estrechas.

Los lienzos trabajan en unidades del orden de ~1000 para que los tamaños de texto
sean del mismo orden que los píxeles en pantalla. Un `viewBox` de 100 unidades hace
que `fontSize="3"` se vea gigante.

## Paletas — un solo papel, dos juegos de nombres

Las dos hojas pintan la misma paleta cálida, pero con nombres de variable distintos,
heredados de cuando el explorador era oscuro. No se unificaron para no reescribir
1 400 líneas de CSS; lo que hay que saber es la equivalencia:

```
Visitante (.vis)              Instrumento (global.css, :root)
--papel  #f5efe2  fondo       --vd     #f5efe2  fondo
--tinta  #17281d  texto       --blanco #17281d  texto  ← el nombre engaña
--tinta-2 #4a6354 texto 2º    --hoja   #4a6354  texto 2º
--tinta-3 #7d9184 apagado     --suave  #7d9184  apagado
--verde  #2d5c42  acento      --lima   #2d5c42  acento ← el nombre engaña
         #ffffff  tarjeta     --vm     #ffffff  tarjeta
```

**`--blanco` es texto oscuro y `--lima` es verde profundo.** Los nombres quedaron del
tema anterior; los valores son los que mandan.

`visitante.css` declara sus variables sobre **`.vis`** y no sobre `:root` porque
`--lima` existe en las dos hojas con valores distintos (`#93c01f` vivo en el sitio de
visitantes, `#2d5c42` en el explorador). Si se mueven a `:root`, se pisan.

El pie de página sigue siendo oscuro en las dos caras y declara sus colores a mano,
porque las variables de papel no sirven sobre fondo oscuro.

### La escala de color de MSNDatos

Va de **claro a oscuro** (`utils/escala.js`): sobre papel, lo que vale poco debe
retroceder hacia el fondo y lo que vale mucho debe pesar. Si algún día el explorador
volviera a fondo oscuro, hay que invertirla, además de `colorTexto`.

## CSS Grid y pantallas estrechas

Las celdas de rejilla traen `min-width: auto` y se niegan a encoger por debajo de su
contenido: **una tabla o una barra ancha estira toda la página**. Por eso
`.dos-columnas > *`, `.ciclo-v > *` y `.niveles` llevan `min-width: 0` explícito, y
las tablas anchas van envueltas en `.tabla-envoltorio` con `overflow-x: auto`.

Al añadir una rejilla nueva, comprobar que `document.documentElement.scrollWidth`
sigue igual a `clientWidth` a 390 px.

## Comandos

```bash
cd web
npm install
npm run dev      # desarrollo
npm run build    # producción a web/dist
npm run preview  # servir el build
```

Node.js 24 LTS. En Windows, si `node` no está en el PATH de la sesión:

```powershell
$env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
```

## Estado de los datos numéricos

Las cifras de `indicadores.js` (MSNDatos) son **valores de referencia de literatura, no
mediciones de la EcoAula**. Cada indicador lo declara en su campo `fuente` y la
interfaz lo muestra. Verificados contra la infografía: las etapas del ciclo, sus
duraciones, `MSN-BIO-005` y `MSN-BIO-006`. No inventar cifras: si falta un dato, va
`null` y la interfaz muestra «sin dato».
