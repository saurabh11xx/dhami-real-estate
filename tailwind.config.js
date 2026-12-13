/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: '#FDFCFB',
          100: '#F8F7F4', // Warm Ivory primary
          200: '#F0EEE9',
          300: '#E7E3DC',
        },
        charcoal: {
          900: '#151C1A',
          800: '#1F2926', // Charcoal primary
          700: '#2C3A36',
          600: '#3F524D',
          500: '#5A6E69',
          400: '#7B8F8A',
          300: '#A4B4B0',
          200: '#D0DBD8',
          100: '#E8EFEF',
        },
        forest: {
          900: '#172C23',
          800: '#1E3B2F',
          700: '#27483A', // Deep Forest Green primary
          600: '#345E4D',
          500: '#437662',
          400: '#5B937C',
          300: '#82B4A1',
          100: '#E7F0EC',
          50: '#F2F7F4',
        },
        sandstone: {
          50: '#FAF9F7',
          100: '#F4F2EE',
          200: '#E9E5DD', // Soft Sandstone primary
          300: '#DBD5C9',
          400: '#C7BFAf',
          500: '#AD9F8C',
        },
        brass: {
          50: '#FAF5ED',
          100: '#F3E9D6',
          200: '#E4CE9F',
          300: '#D2AF6B',
          400: '#B8915B', // Muted Brass accent
          500: '#9B7443',
          600: '#7E5B33',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'subtle': '0 2px 10px rgba(31, 41, 38, 0.04)',
        'elevated': '0 10px 30px -10px rgba(31, 41, 38, 0.08)',
        'card': '0 4px 20px -2px rgba(31, 41, 38, 0.05)',
      }
    },
  },
  plugins: [],
}
