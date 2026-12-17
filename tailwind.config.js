/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
    content: [
      "./src/**/*.{njk,md,html}",
      "./src/_includes/**/*.{njk,md,html}"
    ],
    theme: {
      extend: {
        // Polices auto-hébergées (public/assets/fonts) : titres, texte courant, annotations
        fontFamily: {
          display: ['"Bricolage Grotesque"', ...defaultTheme.fontFamily.sans],
          sans: ['"Instrument Sans"', ...defaultTheme.fontFamily.sans],
          mono: ['"JetBrains Mono"', ...defaultTheme.fontFamily.mono]
        },
        colors: {
          // Bleu cobalt = action (boutons, liens, focus). Contrastes vérifiés AA.
          primary: {
            300: "#A5B8FF", // liens au survol (thème sombre)
            400: "#7C9BFF", // liens (thème sombre) — 8:1 sur noir
            600: "#4169FF", // décor uniquement (pastilles, barres), pas de texte
            700: "#2450E6", // liens et boutons — 5,8:1 sur le fond clair
            800: "#1A3DC2"  // survol
          },
          ink: "#0A0E1A",   // encre : barre du haut, bandeau, titres
          paper: "#F7F8FC", // fond clair
          dark: "#0F172A"
        }
      }
    },
    plugins: [require("@tailwindcss/typography")]
  };
