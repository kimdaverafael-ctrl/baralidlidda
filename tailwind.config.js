/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        'brand-navy': '#10184A',
        'brand-blue': '#2346A0',
        'brand-gold': '#E6B932',
        'brand-red': '#B4232D',
        'brand-green': '#28734A',
        // Neutral Colors
        'background': '#F5F6F8',
        'surface': '#FFFFFF',
        'surface-muted': '#EDF1FA',
        'border': '#DDE2E9',
        'text-primary': '#182230',
        'text-secondary': '#526071',
        'text-muted': '#64748B',
        // Interactive Colors
        'primary': '#2346A0',
        'primary-hover': '#1B367D',
        'primary-active': '#14295F',
        'primary-foreground': '#FFFFFF',
        // Semantic Colors
        'success': '#28734A',
        'warning': '#8A570F',
        'danger': '#B4232D',
        // Radii
        'radius-sm': '4px',
        'radius-md': '6px',
        'radius-lg': '8px',
        // Layout
        'sidebar-width': '248px',
        'header-height': '64px',
        // Shadow
        'shadow-sm': '0 1px 2px rgba(16, 24, 74, 0.06)',
      },
      fontFamily: {
        sans: ['Public Sans', 'Inter', 'Arial', 'sans-serif'],
      },
      spacing: {
        '4px': '4px',
        '8px': '8px',
        '12px': '12px',
        '16px': '16px',
        '20px': '20px',
        '24px': '24px',
        '32px': '32px',
        '40px': '40px',
        '48px': '48px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '6px',
        'lg': '8px',
      }
    },
  },
  plugins: [],
}
