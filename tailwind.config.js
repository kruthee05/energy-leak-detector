/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'teal': '#11998E',
        'green': '#38EF7D',
        'alert-red': '#E63946',
        'soft-gray': '#F8F9FA',
      },
      backgroundImage: {
        'gradient-teal-green': 'linear-gradient(135deg, #11998E 0%, #38EF7D 100%)',
        'gradient-teal-green-dark': 'linear-gradient(135deg, #0F7A6B 0%, #2DD06F 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 5px #E63946, 0 0 10px #E63946, 0 0 15px #E63946',
            transform: 'scale(1)'
          },
          '50%': { 
            boxShadow: '0 0 10px #E63946, 0 0 20px #E63946, 0 0 30px #E63946',
            transform: 'scale(1.02)'
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}