/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0a0a1f',
                surface: '#12122b',
                primary: '#00f0ff',
                secondary: '#bf00ff',
                accent: '#00ff9d',
                error: '#ff3366',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'ripple': 'ripple 1s ease-out forwards',
            },
            keyframes: {
                ripple: {
                    '0%': { transform: 'scale(0.8)', opacity: '1' },
                    '100%': { transform: 'scale(2)', opacity: '0' },
                }
            }
        },
    },
    plugins: [],
}
