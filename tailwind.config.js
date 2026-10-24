/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          bg: '#f8fafc',
          bgAccent: '#f3e8ff',
          card: '#ffffff',
          border: '#e2e8f0',
          lavender: '#ede9fe',
          lavenderDark: '#8b5cf6',
          lavenderLight: '#f5f3ff',
          blue: '#e0f2fe',
          blueDark: '#0284c7',
          mint: '#d1fae5',
          mintDark: '#059669',
          peach: '#ffedd5',
          peachDark: '#ea580c',
          pink: '#fce7f3',
          pinkDark: '#db2777',
          yellow: '#fef9c3',
          yellowDark: '#ca8a04',
          slate: '#1e293b',
          muted: '#64748b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'pastel-sm': '0 2px 8px -2px rgba(139, 92, 246, 0.08), 0 1px 4px -1px rgba(0, 0, 0, 0.04)',
        'pastel-md': '0 8px 24px -4px rgba(139, 92, 246, 0.1), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'pastel-lg': '0 16px 32px -8px rgba(139, 92, 246, 0.15), 0 4px 12px -2px rgba(0, 0, 0, 0.05)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
}
