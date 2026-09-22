# Camino mosca soldado negra

Sitio web de la ruta pedagógica de la **EcoAula de Paz** — Universidad Nacional de
Colombia, Sede de La Paz (Cesar).

Está hecho para los visitantes de la ruta: desde niños de seis años hasta adultos de
finca sin escolaridad formal. Cuenta quién es la mosca soldado negra, cómo cambia a
lo largo de su vida y en qué consiste el recorrido por el campus.

## Puesta en marcha

Requiere Node.js 20 o superior (probado con 24 LTS).

```bash
cd web
npm install
npm run dev
```

Abre <http://localhost:5173>.

Para publicar:

```bash
npm run build     # genera web/dist
npm run preview   # sirve el build para revisarlo
```

`web/dist` es un sitio estático: se sube tal cual a cualquier hosting. La navegación
usa rutas con `#`, así que no hace falta configurar reescrituras en el servidor.

> En Windows, si `node` no aparece tras instalarlo, abre una terminal nueva o ejecuta:
> ```powershell
> $env:Path = [Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [Environment]::GetEnvironmentVariable("Path","User")
> ```

## Publicación automática

Cada empujón a `main` construye el sitio y lo publica en GitHub Pages:

<https://mardilas-dotcom.github.io/pg-moscas/>

De eso se encarga `.github/workflows/deploy.yml`. No hay que subir `web/dist` al
repositorio: se construye en GitHub.

Para que funcione, una sola vez: en el repositorio, **Settings → Pages → Build and
deployment → Source: GitHub Actions**.

El sitio cuelga del nombre del repositorio y no de la raíz del dominio, así que
`web/vite.config.js` declara `base: '/pg-moscas/'`. Si el repositorio cambia de
nombre, o se pasa a un dominio propio, hay que cambiar esa línea.

## La puerta

Todo el sitio está detrás de una entrada. La primera pantalla pide usuario y
contraseña, y sin sesión cualquier dirección devuelve a `/entrar`.

| | |
| --- | --- |
| Usuario | `duver` |
| Contraseña | `mai` |

La sesión se recuerda en el navegador hasta que alguien toque **Salir** en la barra
superior. El usuario no distingue mayúsculas ni espacios sobrantes; la contraseña sí.

> **Esto es una cortina, no una caja fuerte.** El sitio se publica como archivos
> estáticos: las credenciales viajan dentro del paquete que descarga el navegador y
> quien sepa mirar el código las encuentra. Sirve para que la ruta no quede abierta a
> cualquiera mientras está en revisión. Para protección de verdad haría falta un
> servidor que compruebe la contraseña del lado de allá.
>
> Para cambiarlas: `web/src/sesion.jsx`, arriba del archivo.

## Qué hay en el sitio

### Inicio (`/`)

Abre con la pregunta que mueve todo el proyecto — *¿y si la basura no fuera basura?* —
y una mosca dibujada que aletea. Debajo:

- **El ciclo interactivo.** Una rueda con las cinco etapas que avanza sola. Cada etapa
  tiene su escena animada: los huevos escondidos al lado del alimento, las larvas
  enterradas comiendo, la prepupa que se va por la rampa, la pupa quieta por fuera y
  revuelta por dentro, los adultos volando al sol. Se puede pausar y tocar cualquier
  etapa. El tiempo que la rueda dedica a cada una es proporcional a su duración real:
  la larva se siente larga porque lo es.
- **El círculo que no se rompe**, con una **compostera viva** al lado. El círculo
  recorre residuo → larva → frass → planta → comida → y otra vez residuo; la
  compostera es un corte de compostera de verdad donde eso está pasando: moscas
  volando libres arriba, larvas retorciéndose enterradas en el residuo, prepupas que
  suben solas por la rampa hasta el balde, la huerta creciendo al lado con el frass y
  la mesa al final.

  **Cada punto del círculo es un sitio de esa escena.** Al tocarlo, la vista se acerca
  a ese sitio y aparece de qué está hecho: el residuo son cáscaras y sobras; la larva
  es sustrato húmedo, oscuridad y calor propio; el frass son excretas, exuvias y
  quitina. El botón «Ver todo» aleja la vista y la compostera vuelve a verse entera,
  funcionando sola.
- **Las cifras**, que cuentan hacia arriba al aparecer.

### La mosca (`/mosca`)

La página que desarma el prejuicio. Incluye el juego **¿mito o verdad?** de la primera
estación: hay que responder antes de ver la explicación, igual que con las tarjetas de
semáforo en el recorrido. Y una comparación lado a lado con la mosca común.

### La ruta (`/ruta`)

Las cuatro paradas con el mapa del campus, lo que pasa en cada una, el pasaporte con
sus cinco sellos, los tres perfiles de visitante y el cierre. Todo en lenguaje de
invitación, no de programa académico.

### Para docentes (`/docentes`)

El material operativo: cómo se decide el perfil de un grupo, los guiones diferenciados
por perfil en cada estación, los módulos de profundización y los instrumentos de
evaluación. Desde aquí se entra a MSNDatos.

### MSNDatos (`/msndatos`)

Explorador técnico de la especie por niveles de organización biológica, construido
como análogo de [ePlant](https://bar.utoronto.ca/eplant_maize/): se elige un indicador
y se proyecta su valor sobre las etapas del ciclo, la anatomía, las zonas del criadero
y la red ecológica. Usa la misma paleta de papel que el resto del sitio — es la misma
plataforma, no una herramienta aparte.

Se llamó **eMosca** hasta septiembre de 2026; los enlaces a `/emosca` siguen
funcionando y redirigen solos, conservando el nivel que traigan.

## El ciclo de vida

Cinco etapas, en este orden, con los colores de la figura del documento maestro:

| # | Etapa | Duración | |
| --- | --- | --- | --- |
| 1 | Huevo | ~4 días | 🟢 verde |
| 2 | Larva | 13–18 días | 🔵 azul |
| 3 | Prepupa | ~7 días | 🟣 morado |
| 4 | Pupa | ~10 días | 🟡 ámbar |
| 5 | Adulto | 5–8 días | 🔴 rojo |

**Ciclo completo: 39 a 47 días.** Varía bastante con la temperatura y con la calidad
del alimento, por eso se presenta como rango.

Los colores son identidad: el visitante aprende a reconocer la etapa por su color, y
por eso se repiten en la rueda, en las tarjetas, en los sellos del pasaporte y en el
mapa.

## De dónde sale el contenido

Todo el contenido biológico y pedagógico viene de
`referencias/Docmaestro/DOCMAESTRO.tex`, el documento maestro del proyecto, y de sus
dos figuras: el ciclo de vida y el mapa de la ruta. **Si un dato del sitio contradice
al documento, gana el documento.**

## Dónde se edita el contenido

Todo vive en `web/src/data/`. Los componentes solo lo leen, para que se pueda revisar
y corregir sin tocar código de interfaz.

| Archivo | Qué contiene |
| --- | --- |
| `ciclo.js` | Las cinco etapas, cada una en lenguaje sencillo y en lenguaje técnico |
| `mosca.js` | Mitos, comparación con la mosca común, bucle circular, cifras |
| `ruta.js` | Estaciones, sellos, perfiles, mapa del campus, cierre |
| `ecoaula.js` | Detalle operativo para docentes |
| `indicadores.js`, `biologia.js`, `niveles.js` | Solo para MSNDatos |

Cada etapa trae dos textos: `sencillo`, para el visitante, y `tecnico`, para docentes.
Al cambiar contenido hay que actualizar los dos.

### ⚠ Estado de los datos numéricos

**Las cifras de `indicadores.js` son valores de referencia dentro de los rangos
publicados para la especie, no mediciones de la EcoAula.** Hay que sustituirlas por
datos propios antes de usarlas con fines académicos. Cada indicador lo declara en su
campo `fuente`, que aparece en el panel de MSNDatos.

Verificado contra el documento maestro: las cinco etapas, sus duraciones, los colores,
la duración total del ciclo, las cuatro estaciones y sus sellos.

## Estructura

```
Pg/
├── .github/workflows/  ← publicación automática en GitHub Pages
├── README.md           ← este archivo
├── CLAUDE.md           ← convenciones para trabajar en el código
├── requerimientos.md   ← requisitos originales
├── referencias/
│   ├── Docmaestro/     ← el documento maestro y sus figuras
│   ├── images.jpg      ← infografía del ciclo (primera referencia)
│   └── ePlant.html     ← captura de ePlant maíz
└── web/                ← la aplicación React
    └── src/
        ├── data/           contenido
        ├── components/     piezas reutilizables y animaciones
        ├── views/          los 7 niveles de MSNDatos
        ├── sesion.jsx      la puerta: quién entra al sitio
        ├── pages/          Entrar, Inicio, Mosca, Ruta, Docentes, MSNDatos
        ├── utils/          escala de color, texto
        └── styles/
            ├── global.css     base y estilos de MSNDatos
            └── visitante.css  estilos del sitio de visitantes
```

## Notas técnicas

React 18 + React Router, empaquetado con Vite. Sin librerías de interfaz ni de
gráficas: los dibujos y las animaciones son SVG y CSS escritos a mano, lo que mantiene
el bundle en ~90 kB comprimido.

Las animaciones se apagan solas cuando el sistema operativo pide menos movimiento
(`prefers-reduced-motion`). El sitio funciona desde 390 px de ancho en adelante.

Tipografías: Fraunces para los títulos y DM Sans para el texto.
