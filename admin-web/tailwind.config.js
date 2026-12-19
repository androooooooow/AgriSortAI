/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        agri: {
          primary: '#2D5A27',
          'primary-hover': '#23471E',
          'primary-soft': '#EBF3E8',
          sage: '#5A8F49',
          'sage-soft': '#EDF4EA',
          canvas: '#F5F2EB',
          surface: '#FDFBF7',
          border: '#E2DCCB',
          text: '#1E261E',
          muted: '#5C665A',
          amber: '#D9822B',
          'amber-soft': '#FEF4E6',
          'amber-text': '#7A440B',
          red: '#C04A3A',
          'red-soft': '#FBECE9',
          'red-text': '#8C2F23',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 1px 3px rgba(30, 38, 30, 0.05), 0 4px 12px rgba(45, 90, 39, 0.04)',
        modal: '0 20px 50px rgba(30, 38, 30, 0.16)',
      },
    },
  },
  plugins: [],
};
