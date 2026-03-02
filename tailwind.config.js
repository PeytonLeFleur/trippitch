/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary (Blue - Airbnb style but blue)
        primary: {
          DEFAULT: '#4A90D9',
          50: '#E8F1FA',
          100: '#D1E3F5',
          200: '#A3C7EB',
          300: '#75ABE1',
          400: '#4A90D9',
          500: '#3A7BC4',
          600: '#2E63A0',
          700: '#224A78',
          800: '#163150',
          900: '#0B1928',
        },
        // Secondary (Orange - was primary in spec)
        secondary: {
          DEFAULT: '#E86A33',
          50: '#FEF0E9',
          100: '#FDE1D3',
          200: '#FBC3A7',
          300: '#F9A57B',
          400: '#E86A33',
          500: '#D45A26',
          600: '#B34A1F',
          700: '#8C3A18',
          800: '#652A11',
          900: '#3E1A0A',
        },
        // Success / Activities
        success: '#6BBF6A',
        // Gold / Food
        gold: '#D4A03C',
        // Backgrounds
        background: {
          dark: '#1A1A2E',
          surface: '#FAF9F6',
          card: '#FFFFFF',
          muted: '#F8F7F4',
        },
        // Text
        text: {
          primary: '#1A1A2E',
          secondary: '#666666',
          muted: '#999999',
        },
        // Border
        border: '#E8E6E0',
        // Category colors
        category: {
          transport: '#4A90D9', // Blue (primary)
          stay: '#4A90D9',     // Blue (primary)
          food: '#D4A03C',     // Gold
          activities: '#6BBF6A', // Green
        },
      },
      fontFamily: {
        display: ['PlayfairDisplay_700Bold', 'PlayfairDisplay_800ExtraBold', 'serif'],
        'display-bold': ['PlayfairDisplay_700Bold', 'serif'],
        'display-extrabold': ['PlayfairDisplay_800ExtraBold', 'serif'],
        body: ['DMSans_400Regular', 'DMSans_500Medium', 'DMSans_600SemiBold', 'DMSans_700Bold', 'sans-serif'],
        'body-regular': ['DMSans_400Regular', 'sans-serif'],
        'body-medium': ['DMSans_500Medium', 'sans-serif'],
        'body-semibold': ['DMSans_600SemiBold', 'sans-serif'],
        'body-bold': ['DMSans_700Bold', 'sans-serif'],
      },
      borderRadius: {
        'card': '20px',
        'button': '14px',
        'input': '12px',
        'badge': '20px',
      },
    },
  },
  plugins: [],
};
