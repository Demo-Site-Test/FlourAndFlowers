// Tailwind CSS Theme Configuration — Flour & Flowers by Pimidi

tailwind.config = {
  theme: {
    extend: {
      colors: {
        ivory: '#FAF5F0',
        linen: '#F3EAE3',
        parchment: '#EFE4DA',
        cocoa: {
          DEFAULT: '#5E3A31',
          deep: '#432720',
          muted: '#7B5A50',
          soft: '#9E7B70',
        },
        blush: {
          DEFAULT: '#E4B7B2',
          light: '#F5E5E2',
        },
        sage: {
          DEFAULT: '#8A9075',
          dark: '#697056',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
};
  
