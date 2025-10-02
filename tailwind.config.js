module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        primary: "#0A0A0A", // gray-950 - Canvas authority, sophisticated darkness foundation
        secondary: "#1A1A1A", // gray-900 - Subtle depth, content card backgrounds
        accent: "#8B0000", // red-900 - Conversion focus, brand signature moments
        
        // Background Colors
        background: "#000000", // black - Pure foundation, maximum contrast base
        surface: "#2A2A2A", // gray-800 - Interactive elements, hover state definition
        
        // Text Colors
        "text-primary": "#F5F5F5", // gray-100 - Extended reading, comfortable contrast
        "text-secondary": "#CCCCCC", // gray-300 - Clear hierarchy, supporting information
        
        // Status Colors
        success: "#4A5D23", // green-800 - Positive reinforcement, form confirmations
        warning: "#8B4513", // amber-800 - Urgency without panic, gothic amber
        error: "#654321", // brown-800 - Helpful concern, warm correction tone
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'], // Headlines - Sophisticated serif
        'inter': ['Inter', 'sans-serif'], // Body - Clean sans-serif
        'oswald': ['Oswald', 'sans-serif'], // CTAs - Bold condensed font
        'cinzel': ['Cinzel', 'serif'], // Accents - Classical serif for brand moments
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'dramatic': '0 8px 32px rgba(0, 0, 0, 0.6)',
        'subtle': '0 2px 8px rgba(0, 0, 0, 0.3)',
      },
      transitionDuration: {
        'smooth': '300ms',
        'reveal': '400ms',
      },
      transitionTimingFunction: {
        'smooth': 'ease-out',
        'reveal': 'ease-out',
      },
      scale: {
        '102': '1.02',
      },
      borderWidth: {
        '1': '1px',
        '2': '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'gothic-pulse': 'gothicPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        gothicPulse: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}