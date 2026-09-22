import { taxonomia, nombresComunes, parametrosReferencia } from '../data/biologia.js'
import { etapas } from '../data/ciclo.js'
import { formatearValor } from '../utils/escala.js'

/**
 * Ficha técnica — el análogo de Gene Info / Sequence de ePlant: los datos crudos que
 * respaldan todo lo que las demás vistas representan gráficamente.
 */
export default function VistaDatos({ indicador }) {
  return (
    <div className="dos-columnas">
      <div>
        <div className="bloque">
          <h4>Clasificación taxonómica</h4>
          <div className="tabla-envoltorio">
            <table className="tabla">
              <tbody>
                {taxonomia.map((t) => (
                  <tr key={t.rango}>
                    <td>{t.rango}</td>
                    <td>{t.cursiva ? <em>{t.valor}</em> : t.valor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bloque">
          <h4>Parámetros de referencia</h4>
          <div className="tabla-envoltorio">
            <table className="tabla">
              <thead>
                <tr>
                  <th>Parámetro</th>
                  <th>Valor</th>
                  <th>Condición</th>
                </tr>
              </thead>
              <tbody>
                {parametrosReferencia.map((p) => (
                  <tr key={p.parametro}>
                    <td>{p.parametro}</td>
                    <td style={{ color: 'var(--blanco)', fontWeight: 500 }}>{p.valor}</td>
                    <td>{p.condicion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bloque">
          <h4>{indicador.nombre} — valores por etapa</h4>
          <div className="tabla-envoltorio">
            <table className="tabla">
              <thead>
                <tr>
                  <th>Etapa</th>
                  <th>Duración</th>
                  <th>{indicador.unidad}</th>
                </tr>
              </thead>
              <tbody>
                {etapas.map((e) => (
                  <tr key={e.id}>
                    <td>
                      {e.icono} {e.nombre}
                    </td>
                    <td>{e.duracion}</td>
                    <td style={{ color: 'var(--blanco)', fontWeight: 500 }}>
                      {formatearValor(indicador.valores.etapas[e.id], '')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--suave)', marginTop: '0.8rem', fontStyle: 'italic' }}>
            Fuente: {indicador.fuente}
          </p>
        </div>
      </div>

      <aside>
        <div className="bloque">
          <h4>Nombres comunes</h4>
          <ul style={{ listStyle: 'none' }}>
            {nombresComunes.map((n) => (
              <li key={n} style={{ fontSize: '0.82rem', color: 'var(--hoja)', fontWeight: 300, lineHeight: 1.8 }}>
                {n}
              </li>
            ))}
          </ul>
        </div>
        <div className="bloque">
          <h4>Sobre el indicador activo</h4>
          <p>{indicador.descripcion}</p>
          <dl style={{ marginTop: '1rem' }}>
            <div className="panel-dato">
              <dt>Código</dt>
              <dd style={{ fontFamily: 'ui-monospace, Menlo, monospace', color: 'var(--lima)' }}>{indicador.id}</dd>
            </div>
            <div className="panel-dato">
              <dt>Categoría</dt>
              <dd>{indicador.categoria}</dd>
            </div>
            <div className="panel-dato">
              <dt>Máximo de escala</dt>
              <dd>{indicador.max}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  )
}
