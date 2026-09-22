import { Link } from 'react-router-dom'

export default function PieVisitante() {
  return (
    <footer className="vis-pie">
      <p className="vis-pie-titulo">
        Camino mosca soldado negra
      </p>
      <p>
        EcoAula de Paz · Universidad Nacional de Colombia, Sede de La Paz
        <br />
        Cesar, Colombia
      </p>

      <div className="vis-pie-enlaces">
        <Link to="/mosca">La mosca</Link>
        <Link to="/ruta">La ruta</Link>
        <Link to="/docentes">Para docentes</Link>
        <Link to="/msndatos">Explorador de datos</Link>
      </div>

      <p className="vis-pie-nota">
        Ruta de aprendizaje sobre <em>Hermetia illucens</em> y economía circular.
        <br />
        Proyecto de investigación y educación ambiental.
      </p>
    </footer>
  )
}
