/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: 'var(--color-bg)',
                foreground: 'var(--color-fg)',
                muted: 'var(--color-muted)',
                accent: {
                    DEFAULT: 'var(--color-accent)',
                    hover: '#990000', // Keep hardcoded or add var if needed
                },
                neutral: {
                    100: '#F5F5F5',
                    200: '#E5E5E5',
                    400: '#A3A3A3',
                    500: '#737373',
                    600: '#525252',
                    700: '#404040',
                }
            },
            fontFamily: {
                serif: ['Playfair Display', 'Times New Roman', 'serif'],
                body: ['Lora', 'Georgia', 'serif'],
                sans: ['Inter', 'Helvetica Neue', 'sans-serif'],
                mono: ['JetBrains Mono', 'Courier New', 'monospace'],
            },
            borderRadius: {
                none: '0px',
                DEFAULT: '0px',
                md: '0px',
                lg: '0px',
                xl: '0px',
                full: '9999px', // Keep full for circles like reminders
            },
            boxShadow: {
                'hard': '4px 4px 0px 0px #111111',
            }
        },
    },
    plugins: [],
}
