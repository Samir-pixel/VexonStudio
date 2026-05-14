/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#E8E4DD',
                accent: '#E63B2E',
                background: '#F5F3EE',
                dark: '#111111',
            },
            fontFamily: {
                sans: ['Space Grotesk', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
            borderRadius: {
                '2rem': '2rem',
                '3rem': '3rem',
                '4rem': '4rem',
            }
        },
    },
    plugins: [],
}
