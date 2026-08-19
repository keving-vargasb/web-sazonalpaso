/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Palette taken from the logo: orange pot, dark coffee outline, cream steam.
        naranja: '#F5821F',
        candela: '#E2641B',
        tinta: '#221913',
        crema: '#FFF4E6',
        papel: '#FFFBF5',
        aji: '#3F7D4C',
        whatsapp: '#25D366',
        // Deep contrast band for the footer and dark glow accents — warmer than pure black.
        carbon: '#170F09',
        // Gradient partner for naranja: hero headline, glow rings, live-dot accents.
        oro: '#FFB648',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        tiquete: ['"Space Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        olla: '0 18px 40px -18px rgba(34,25,19,0.45)',
        tarjeta: '0 2px 0 0 #221913',
        // A molded look for the tray compartments: a soft highlight up top, a shadow pooling at the bottom.
        molde: 'inset 0 2px 0 0 rgba(255,255,255,0.7), inset 0 -8px 16px -6px rgba(34,25,19,0.16)',
        // Warm glow used on hover for interactive cards and chips.
        brillo: '0 0 0 1px rgba(245,130,31,0.18), 0 24px 48px -20px rgba(245,130,31,0.5)',
      },
      keyframes: {
        vapor: {
          '0%': { transform: 'translateY(6px) scaleX(1)', opacity: '0' },
          '30%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-16px) scaleX(1.15)', opacity: '0' },
        },
        rodar: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-40px)' },
        },
        flotar: {
          '0%,100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1deg)' },
        },
        // Slow drift for the blurred gradient blobs behind the hero and CTA.
        deriva: {
          '0%,100%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(-4%,5%) scale(1.1)' },
        },
        // Infinite horizontal scroll for the "arma tu menú" dish ticker.
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        vapor: 'vapor 3.2s ease-in-out infinite',
        rodar: 'rodar 1.6s linear infinite',
        flotar: 'flotar 6s ease-in-out infinite',
        deriva: 'deriva 16s ease-in-out infinite',
        marquee: 'marquee 26s linear infinite',
        'marquee-inversa': 'marquee 22s linear infinite reverse',
      },
    },
  },
  plugins: [],
}
