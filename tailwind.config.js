export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  darkMode: 'selector',
  theme: {
    container: { center: true, padding: '2rem', screens: { '2xl': '1280px' } },
    extend: {
      colors: {
        background: 'var(--background)', foreground: 'var(--foreground)', card: 'var(--card)', 'card-foreground': 'var(--card-foreground)', popover: 'var(--popover)', 'popover-foreground': 'var(--popover-foreground)', primary: 'var(--primary)', 'primary-foreground': 'var(--primary-foreground)', secondary: 'var(--secondary)', 'secondary-foreground': 'var(--secondary-foreground)', muted: 'var(--muted)', 'muted-foreground': 'var(--muted-foreground)', accent: 'var(--accent)', 'accent-foreground': 'var(--accent-foreground)', destructive: 'var(--destructive)', 'destructive-foreground': 'var(--destructive-foreground)', border: 'var(--border)', input: 'var(--input)', ring: 'var(--ring)', 'chart-1': 'var(--chart-1)', 'chart-2': 'var(--chart-2)', 'chart-3': 'var(--chart-3)', 'chart-4': 'var(--chart-4)', 'chart-5': 'var(--chart-5)',
        ink: '#0f2a24',
        brand: { DEFAULT: '#0e9f6e', dark: '#0a7a55', soft: '#e7f5ee', line: '#b9e5d1' },
        sub: '#5a6b65',
        line: '#e1e8e4',
        mist: '#f4f7f5',
        sun: '#f5c84c',
        caution: { DEFAULT: '#c2410c', soft: '#fff4ec', line: '#f6cfb4' },
      },
      fontFamily: { heading: ['Plus Jakarta Sans', 'sans-serif'], sans: ['Inter', 'sans-serif'], mono: ['Geist Mono', 'monospace'] }
    }
  }
}
