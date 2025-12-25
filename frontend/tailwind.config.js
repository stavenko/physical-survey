/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff1fd',
          100: '#e0e8f6',
          200: '#d6dcff',
          300: '#b6c8f9',
          400: '#576ced',
          500: '#2b50ed',
          600: '#3736d7',
        },
        gray: {
          50: '#f3f3f4',
          300: '#bdbfc4',
          500: '#5a5f6d',
          700: '#30333d',
          900: '#22252c',
        },
        success: '#12c97a',
        warning: '#ef963c',
        error: '#fa624b',
      },
    },
  },
  plugins: [],
}
