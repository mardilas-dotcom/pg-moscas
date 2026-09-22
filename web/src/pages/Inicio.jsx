import { Link } from 'react-router-dom'
import MoscaAnimada from '../components/MoscaAnimada.jsx'
import CicloInteractivo from '../components/CicloInteractivo.jsx'
import SimulacionCiclo from '../components/SimulacionCiclo.jsx'
import Revelar from '../components/Revelar.jsx'
import Contador from '../components/Contador.jsx'
import { etapas } from '../data/ciclo.js'
import { cifras, matiz } from '../data/mosca.js'
import { estaciones } from '../data/ruta.js'

/**
 * Portada del sitio para visitantes.
 *
 * El orden de las secciones sigue el de una visita real: primero la pregunta que
 * provoca, después el animal, después el ciclo, después la ruta. Es la lógica de
 * la interpretación ambiental —provocar antes que instruir— aplicada a la web.
 */

/** Partículas que suben despacio por el fondo de la portada. */
function Polvo() {
  const motas = Array.from({ length: 16 }, (_, i) => ({
    izq: (i * 37) % 100,
    arriba: 20 + ((i * 53) % 70),
    tam: 3 + (i % 4) * 1.6,
    dur: 11 + (i % 6) * 2.5,
    esp: -(i * 1.7),
  }))

  return (
    <div className="vis-portada-fondo" aria-hidden="true">
      <div className="vis-portada-halo" />
      {motas.map((m, i) => (
        <span
          key={i}
          className="vis-particula"
          style={{
            position: 'absolute',
            left: `${m.izq}%`,
            top: `${m.arriba}%`,
            width: `${m.tam}px`,
            height: `${m.tam}px`,
            borderRadius: '50%',
            background: '#93C01F',
            opacity: 0,
            animationDuration: `${m.dur}s`,
            animationDelay: `${m.esp}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function Inicio() {
  return (
    <>
      {/* ── PORTADA ─────────────────────────────────────────────────── */}
      <header className="vis-portada">
        <Polvo />
        <div className="vis-portada-inner">
          <MoscaAnimada />

          <h1>
            ¿Y si la basura{' '}
            <span className="resalte">
              no fuera basura
              <svg className="vis-subrayado" viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 16 C 90 5 190 20 290 9 C 330 5 370 12 396 8" />
              </svg>
            </span>
            ?
          </h1>

          <p className="vis-portada-sub">
            En la Universidad Nacional, sede La Paz, hay una mosca que se come lo que botamos y lo
            convierte en abono y en comida. Esta es su historia, y una ruta para venir a conocerla.
          </p>

          <div className="vis-portada-acciones">
            <Link to="/ruta" className="vis-boton">
              Conocer la ruta →
            </Link>
            <a href="#ciclo" className="vis-boton secundario">
              Ver cómo cambia
            </a>
          </div>

          <div className="vis-puntos-etapa">
            {etapas.map((e, i) => (
              <span key={e.id} style={{ display: 'contents' }}>
                <span className="vis-punto-etapa">
                  <i style={{ background: e.color, animationDelay: `${i * 0.35}s` }} />
                  {e.nombre}
                </span>
                {i < etapas.length - 1 && <span className="vis-punto-flecha">→</span>}
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* ── QUIÉN ES ────────────────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-medio">
          <Revelar>
            <p className="vis-rotulo">Primero lo primero</p>
            <h2 className="vis-titulo">
              No es la mosca que <em>usted está pensando</em>
            </h2>
            <p className="vis-bajada">
              Se llama mosca soldado negra. Es grande, negra y alargada, parecida a una avispa pero sin
              aguijón. Y tiene algo raro: de adulta no tiene boca. No puede comer. Por eso no se para
              en su plato, no pica y no transmite enfermedades.
            </p>
            <p className="vis-bajada" style={{ marginTop: '1rem' }}>
              Toda su hambre la vive antes, cuando es larva. Y ahí se come justamente lo que nosotros
              botamos.
            </p>
            <div style={{ marginTop: '1.6rem' }}>
              <Link to="/mosca" className="vis-boton secundario">
                Jugar a mito o verdad →
              </Link>
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── EL CICLO ────────────────────────────────────────────────── */}
      <section className="vis-seccion" id="ciclo" style={{ background: 'var(--papel-2)' }}>
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Su vida entera
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                Cinco formas, <em>un mismo animal</em>
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                Nace de un huevo, se vuelve larva, después prepupa, después pupa y por último sale
                volando. Parecen cinco bichos distintos, pero es el mismo, transformándose. Toca
                cualquier etapa para ver qué pasa en ella.
              </p>
            </div>
          </Revelar>

          <Revelar retraso={120}>
            <CicloInteractivo />
          </Revelar>
        </div>
      </section>

      {/* ── CIFRAS ──────────────────────────────────────────────────── */}
      <section className="vis-seccion compacta vis-oscuro">
        <div className="vis-ancho">
          <div className="vis-rejilla cuatro">
            {cifras.map((c, i) => (
              <Revelar key={c.etiqueta} retraso={i * 90}>
                <div className="vis-cifra">
                  <Contador hasta={c.valor} sufijo={c.sufijo} color={c.color} />
                  <p className="vis-cifra-etiqueta">{c.etiqueta}</p>
                </div>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ── ECONOMÍA CIRCULAR ───────────────────────────────────────── */}
      <section className="vis-seccion">
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Por qué importa
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                El círculo que <em>no se rompe</em>
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                Lo normal es: producir, usar y botar. Una línea recta que termina en el basurero. Con la
                mosca soldado esa línea se dobla y se cierra: lo que botamos vuelve a entrar. Aquí está
                pasando de verdad — toca un punto del círculo para acercarte y ver qué hay dentro.
              </p>
            </div>
          </Revelar>

          <Revelar retraso={120}>
            <SimulacionCiclo />
          </Revelar>

          <Revelar retraso={200}>
            <div className="vis-matiz" style={{ maxWidth: '54ch', margin: '2.5rem auto 0' }}>
              <h4>{matiz.titulo}</h4>
              <p>{matiz.texto}</p>
            </div>
          </Revelar>
        </div>
      </section>

      {/* ── LA RUTA ─────────────────────────────────────────────────── */}
      <section className="vis-seccion vis-oscuro">
        <div className="vis-ancho">
          <Revelar>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <p className="vis-rotulo" style={{ justifyContent: 'center' }}>
                Venga a verla
              </p>
              <h2 className="vis-titulo" style={{ margin: '0 auto 1rem' }}>
                Complete su <em>propia metamorfosis</em>
              </h2>
              <p className="vis-bajada" style={{ margin: '0 auto' }}>
                La ruta son cuatro paradas por el campus, unas dos horas caminando. En cada una usted
                gana un sello: huevo, larva, pupa y adulto. Al terminar, su pasaporte arma el ciclo
                completo — y usted también cambió un poco.
              </p>
            </div>
          </Revelar>

          <div className="vis-rejilla cuatro">
            {estaciones.map((e, i) => (
              <Revelar key={e.id} retraso={i * 90}>
                <article className="vis-carta interactiva" style={{ height: '100%' }}>
                  <div className="vis-carta-icono">{e.icono}</div>
                  <h4>
                    {e.codigo} — {e.nombre}
                  </h4>
                  <p style={{ fontStyle: 'italic', marginBottom: '0.5rem' }}>{e.metafora}</p>
                  <p style={{ fontSize: '0.82rem', opacity: 0.75 }}>
                    {e.duracion} · sello {e.sello}
                  </p>
                </article>
              </Revelar>
            ))}
          </div>

          <Revelar retraso={200}>
            <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
              <Link to="/ruta" className="vis-boton">
                Ver la ruta completa →
              </Link>
            </div>
          </Revelar>
        </div>
      </section>
    </>
  )
}
