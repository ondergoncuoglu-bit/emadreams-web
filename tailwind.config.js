/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                night: {
                    primary: '#0a0a1a',
                    secondary: '#1a1a3a',
                    accent1: '#8b5cf6',
                    accent2: '#3b82f6',
                    accent3: '#fbbf24',
                },
                day: {
                    primary: '#e0f2fe',
                    secondary: '#f0f9ff',
                    accent1: '#7c3aed',
                    accent2: '#2563eb',
                    accent3: '#f59e0b',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mystic: ['Cinzel', 'serif'], // Example mystic font, need to import
            }
        },
    },
    plugins: [],
}
