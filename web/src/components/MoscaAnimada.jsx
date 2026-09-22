/**
 * La mosca soldado negra, vista desde arriba, aleteando.
 *
 * Dibujo estilizado pero fiel a los rasgos que el documento maestro destaca y que
 * la ruta enseña a reconocer en la estación 1: cuerpo alargado y negro, antenas
 * largas, y el segmento basal del abdomen translúcido —las «ventanas»— que le dan
 * ese aire de avispa. No lleva aguijón, porque no lo tiene.
 *
 * El aleteo y la flotación viven en visitante.css y se detienen solas cuando el
 * sistema pide menos movimiento.
 */
export default function MoscaAnimada({ className = 'vis-mosca' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 250"
      role="img"
      aria-label="Ilustración de una mosca soldado negra vista desde arriba, aleteando."
    >
      <defs>
        <linearGradient id="msn-ala" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dfe6e2" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#9fb0a6" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="msn-cuerpo" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b3a31" />
          <stop offset="55%" stopColor="#16211b" />
          <stop offset="100%" stopColor="#0e1713" />
        </linearGradient>
        <radialGradient id="msn-ventana" cx="0.5" cy="0.4">
          <stop offset="0%" stopColor="#cfe08a" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#93c01f" stopOpacity="0.35" />
        </radialGradient>
      </defs>

      <g className="cuerpo-grupo">
        {/* Sombra de apoyo, para que no flote en el vacío */}
        <ellipse cx="100" cy="238" rx="34" ry="6" fill="#17281d" opacity="0.1" />

        {/* Antenas: largas, un rasgo de identificación */}
        <path
          d="M88 44 C 74 26 62 16 48 12"
          fill="none"
          stroke="#16211b"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M112 44 C 126 26 138 16 152 12"
          fill="none"
          stroke="#16211b"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <circle cx="47" cy="11" r="4" fill="#16211b" />
        <circle cx="153" cy="11" r="4" fill="#16211b" />

        {/* Patas: tres pares desde el tórax */}
        {[
          'M78 88 C 58 92 44 104 34 120',
          'M78 100 C 56 108 42 124 36 144',
          'M80 112 C 60 126 50 146 48 166',
        ].map((d) => (
          <path key={d} d={d} fill="none" stroke="#16211b" strokeWidth="3" strokeLinecap="round" />
        ))}
        {[
          'M122 88 C 142 92 156 104 166 120',
          'M122 100 C 144 108 158 124 164 144',
          'M120 112 C 140 126 150 146 152 166',
        ].map((d) => (
          <path key={d} d={d} fill="none" stroke="#16211b" strokeWidth="3" strokeLinecap="round" />
        ))}

        {/* Alas ahumadas, una a cada lado */}
        <g className="ala izquierda">
          <path
            d="M86 96 C 52 92 20 112 12 148 C 30 166 66 160 84 134 Z"
            fill="url(#msn-ala)"
            stroke="#8fa196"
            strokeWidth="1.6"
          />
          <path d="M80 104 C 54 106 32 122 24 144" fill="none" stroke="#8fa196" strokeWidth="1" opacity="0.6" />
        </g>
        <g className="ala derecha">
          <path
            d="M114 96 C 148 92 180 112 188 148 C 170 166 134 160 116 134 Z"
            fill="url(#msn-ala)"
            stroke="#8fa196"
            strokeWidth="1.6"
          />
          <path d="M120 104 C 146 106 168 122 176 144" fill="none" stroke="#8fa196" strokeWidth="1" opacity="0.6" />
        </g>

        {/* Abdomen alargado */}
        <path
          d="M100 108 C 82 108 74 126 76 156 C 78 192 90 216 100 224 C 110 216 122 192 124 156 C 126 126 118 108 100 108 Z"
          fill="url(#msn-cuerpo)"
        />
        {/* Segmentación del abdomen */}
        {[138, 160, 182, 202].map((y) => (
          <path
            key={y}
            d={`M${100 - (24 - (y - 138) * 0.075)} ${y} Q 100 ${y + 5} ${100 + (24 - (y - 138) * 0.075)} ${y}`}
            fill="none"
            stroke="#000"
            strokeWidth="1.2"
            opacity="0.3"
          />
        ))}

        {/* Las «ventanas» translúcidas del segmento basal — el rasgo de avispa */}
        <ellipse cx="89" cy="124" rx="7.5" ry="10" fill="url(#msn-ventana)" />
        <ellipse cx="111" cy="124" rx="7.5" ry="10" fill="url(#msn-ventana)" />

        {/* Tórax */}
        <ellipse cx="100" cy="88" rx="25" ry="27" fill="url(#msn-cuerpo)" />
        <ellipse cx="100" cy="80" rx="15" ry="14" fill="#2f4038" opacity="0.55" />

        {/* Cabeza y ojos */}
        <ellipse cx="100" cy="50" rx="20" ry="17" fill="#141e19" />
        <ellipse cx="88" cy="48" rx="9" ry="12" fill="#3c524a" />
        <ellipse cx="112" cy="48" rx="9" ry="12" fill="#3c524a" />
        <ellipse cx="86" cy="44" rx="3" ry="4" fill="#cfe08a" opacity="0.85" />
        <ellipse cx="110" cy="44" rx="3" ry="4" fill="#cfe08a" opacity="0.85" />
      </g>
    </svg>
  )
}
