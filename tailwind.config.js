/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Outfit', 'sans-serif'],
            },
            colors: {
                woodland: {
                    gold: '#C5A065',
                    dark: '#FFFFFF', // Main background (White)
                    navy: '#F8F8F8', // Secondary background (Very light gray)
                    black: '#1A1A1A', // Main Text
                    light: '#1A1A1A', // Text (mapped to dark for light mode)
                    muted: '#666666'
                }
            },
            animation: {
                'sonar': 'sonar 2s infinite',
                'fade-in': 'fadeIn 1s ease-out forwards',
                'slide-up': 'slideUp 0.8s ease-out forwards',
            },
            keyframes: {
                sonar: {
                    '0%': { transform: 'scale(1)', opacity: '0.8', boxShadow: '0 0 0 0 rgba(197, 160, 101, 0.7)' },
                    '70%': { transform: 'scale(1)', opacity: '0', boxShadow: '0 0 0 20px rgba(197, 160, 101, 0)' },
                    '100%': { transform: 'scale(1)', opacity: '0', boxShadow: '0 0 0 0 rgba(197, 160, 101, 0)' },
                },
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                }
            }
        },
    },
    plugins: [],
}
