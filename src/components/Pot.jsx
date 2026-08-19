/**
 * The pot on wheels: the brand mark drawn in SVG so it scales and animates.
 * `animated` turns on the steam and the wheel spin.
 */
export default function Pot({ className = '', animated = false, title = 'Sazón al Paso' }) {
  return (
    <svg viewBox="0 0 240 200" role="img" aria-label={title} className={className}>
      {/* steam */}
      <g stroke="#F5821F" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M118 44c-9-10 9-17 0-28" className={animated ? 'animate-vapor' : ''} />
        <path
          d="M142 40c-9-10 9-17 0-26"
          className={animated ? 'animate-vapor' : ''}
          style={animated ? { animationDelay: '0.9s' } : undefined}
        />
      </g>

      {/* ladle */}
      <path
        d="M168 66c14-14 24-28 26-38"
        stroke="#221913"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* top rim */}
      <rect x="42" y="62" width="152" height="16" rx="8" fill="#221913" />

      {/* body */}
      <path
        d="M52 78h132v52a26 26 0 0 1-26 26H78a26 26 0 0 1-26-26V78z"
        fill="#F5821F"
        stroke="#221913"
        strokeWidth="9"
        strokeLinejoin="round"
      />

      {/* handles */}
      <path
        d="M52 92c-14 0-20 6-20 14s6 14 20 14M184 92c14 0 20 6 20 14s-6 14-20 14"
        stroke="#221913"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* heart */}
      <path
        d="M118 104c-6-8-18-4-18 5 0 8 10 14 18 20 8-6 18-12 18-20 0-9-12-13-18-5z"
        fill="#FFF4E6"
      />

      {/* wheels */}
      <g>
        <circle cx="82" cy="166" r="18" fill="#FFF4E6" stroke="#221913" strokeWidth="9" />
        <circle cx="82" cy="166" r="4" fill="#F5821F" />
        <circle cx="156" cy="166" r="18" fill="#FFF4E6" stroke="#221913" strokeWidth="9" />
        <circle cx="156" cy="166" r="4" fill="#F5821F" />
      </g>

      {/* speed lines */}
      <g stroke="#F5821F" strokeWidth="7" strokeLinecap="round">
        <path d="M8 120h26" className={animated ? 'animate-rodar' : ''} />
        <path
          d="M2 140h22"
          className={animated ? 'animate-rodar' : ''}
          style={animated ? { animationDelay: '0.35s' } : undefined}
        />
      </g>
    </svg>
  )
}
