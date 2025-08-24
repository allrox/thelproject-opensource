module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx,html}", // se ainda estiver usando src
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: 'var(--primary)',
        background: 'var(--color-bg)',
        text: 'var(--color-text)',
        test: 'var(--color-test)',
      },
    },
  },
  plugins: [],
}
