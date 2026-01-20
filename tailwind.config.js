/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a0a',
                surface: '#121212',
                surfaceHighlight: '#1e1e1e',
                primary: '#1b4332', // Dark Green
                secondary: '#0f4c75', // Petrol Blue
                textPrimary: '#e0e0e0',
                textSecondary: '#a0a0a0',
            },
            fontFamily: {
                sans: ['Inter', 'Roboto', 'sans-serif'],
            },
        },
    },
    plugins: [],
}
