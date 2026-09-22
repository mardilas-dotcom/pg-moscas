import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { ProveedorSesion } from './sesion.jsx'

// El orden importa: global.css trae las bases y la piel del explorador;
// visitante.css añade la del sitio de visitantes, acotada a .vis.
import './styles/global.css'
import './styles/visitante.css'

// HashRouter y no BrowserRouter: la plataforma se publica como sitio estático y no
// siempre hay control sobre las reglas de reescritura del servidor.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <ProveedorSesion>
        <App />
      </ProveedorSesion>
    </HashRouter>
  </React.StrictMode>,
)
