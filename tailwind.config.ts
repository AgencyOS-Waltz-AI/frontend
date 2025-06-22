import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'
import tailwindcssAnimate from 'tailwindcss-animate'

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1400px'
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif']
        // inter: ['Inter', 'sans-serif']
      },
      spacing: {
        // Project spacing system
        1: '4px',
        2: '8px',
        3: '12px',
        // 4: '16px', // Already exists in Tailwind
        5: '20px',
        6: '24px',
        7: '28px',
        // 8: '32px', // Already exists in Tailwind
        9: '36px',
        10: '40px',
        11: '44px',
        // 12: '48px', // Already exists in Tailwind
        14: '56px',
        16: '64px',
        18: '4.5rem', // Keep existing custom value
        // 20: '80px', // Already exists in Tailwind
        // 24: '96px', // Already exists in Tailwind
        28: '112px',
        // 32: '128px', // Already exists in Tailwind
        // 36: '144px', // Already exists in Tailwind
        40: '160px',
        44: '176px',
        48: '192px',
        52: '208px',
        56: '224px',
        60: '240px',
        64: '256px',
        72: '288px',
        80: '320px',
        96: '384px'
      },
      colors: {
        // Project Color Palette
        primary: {
          50: '#fff0eb',
          100: '#FFCFC0',
          200: '#FFB8A2',
          300: '#FE9777',
          400: '#FE835D',
          500: '#FE6434',
          600: '#E75B2F',
          700: '#B44725',
          800: '#612614',
          900: '#3C1C12'
        },
        gray: {
          0: '#FFFFFF',
          10: '#F9FAFA',
          20: '#F4F5F6',
          30: '#ECEDEF',
          40: '#E3E5E8',
          50: '#DBDEE1',
          100: '#D3D6DA',
          200: '#B7BCC2',
          300: '#9BA2AB',
          400: '#7E8893',
          500: '#5C6167',
          600: '#42474D',
          700: '#353A41',
          800: '#2D3239',
          900: '#1D2126',
          custom: '#D3D6DA',
          disabled: '#A7A5A5'
        },
        blue: {
          50: '#E5F1FF',
          100: '#CCE3FF',
          200: '#66ABFF',
          300: '#338FFF',
          400: '#0073FF',
          500: '#0050B2',
          600: '#002E66',
          700: '#001C3D',
          // Existing custom values
          custom: '#3376B7'
        },
        green: {
          50: '#EBF9ED',
          100: '#D7F4DC',
          200: '#88DD96',
          300: '#60D273',
          400: '#35BC4B',
          500: '#278B38',
          600: '#165020',
          700: '#08220C'
        },
        yellow: {
          50: '#FFFAE6',
          100: '#FFF0B3',
          200: '#FBE888',
          300: '#FFE14D',
          400: '#FFD024',
          500: '#FFAD20',
          600: '#824D07',
          700: '#331D01'
        },
        red: {
          50: '#FFF1F1',
          100: '#FDE6E6',
          200: '#F79698',
          300: '#F36B6D',
          400: '#EE2B2F',
          500: '#EB0004',
          600: '#A50003',
          700: '#8F0002',
          800: '#661300',
          900: '#2E0901'
        },
        purple: {
          50: '#ECE9FB',
          100: '#D9D3F8',
          200: '#A496ED',
          300: '#8B78EC',
          400: '#6851DB',
          500: '#412DA8',
          600: '#291D68',
          700: '#1A1439'
        },
        teal: {
          50: '#E5FCFF',
          100: '#CCFAFF',
          200: '#9EF5FF',
          300: '#6BF0FF',
          400: '#3AEBFF',
          500: '#00D3EB',
          600: '#008E9E',
          700: '#002529'
        },
        // Base colors
        white: '#FFFFFF',
        black: '#000000',

        // Text color variables
        'text-title': '#FFF',
        'text-error': '#F36B6D',

        // Legacy/existing colors - keeping for backward compatibility
        menubar: {
          'selected-menu-bg': '#EAF0FF',
          'selected-menu': '#2E6CFF'
        },
        secondary: {
          DEFAULT: colors.neutral[200],
          hover: colors.neutral[300],
          border: colors.neutral[400],
          text: colors.neutral[500],
          dark: colors.neutral[800],
          ['dark-hover']: colors.neutral[900]
        },
        ui: {
          gray: '#757981',
          darkGray: '#2F333B',
          lightGray: '#EFF3FC',
          semiGray: '#DBDFE8',
          blue: '#1746AE',
          black: '#1E1E1E',
          plainGrey: '#888888',
          marine: '#3762D0',
          plainBlue: '#2E6CFF',
          cinnabar: '#EB0004',
          solitude: '#EAF0FF',
          // orange:'#FE6434'
          orange: '#FF6600'
        },
        heading: {
          black: '#1D2126',
          lightblack: '#5C6167'
        },
        // ShadCN colors
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        // primary is defined above in project colors
        // primary: {
        //   DEFAULT: 'hsl(var(--primary))',
        //   foreground: 'hsl(var(--primary-foreground))'
        // },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        },
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar-background))',
          foreground: 'hsl(var(--sidebar-foreground))',
          primary: 'hsl(var(--sidebar-primary))',
          'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
          accent: 'hsl(var(--sidebar-accent))',
          'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
          border: 'hsl(var(--sidebar-border))',
          ring: 'hsl(var(--sidebar-ring))'
        }
      },
      borderRadius: {
        // Project radius system
        none: '0',
        sm: '2px',
        '4': '4px',
        // 'md': '6px', // Keep existing for ShadCN compatibility
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '20': '20px',
        '24': '24px',
        '28': '28px',
        // Existing ShadCN values
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)'
        // sm: 'calc(var(--radius) - 4px)' // Commented to use custom 2px
      },
      boxShadow: {
        // Project shadow system - using CSS variables
        s100: '0px 1px 1px 0px var(--shadow-s100), 0px 0px 1px 0px var(--shadow-default)',
        s200: '0px 3px 5px 0px var(--shadow-s200), 0px 0px 1px 0px var(--shadow-default)',
        s300: '0px 8px 12px 0px var(--shadow-s300), 0px 0px 1px 0px var(--shadow-default)',
        s400: '0px 10px 18px 0px var(--shadow-s400), 0px 0px 1px 0px var(--shadow-default)',
        s500: '0px 18px 28px 0px var(--shadow-s500), 0px 0px 1px 0px var(--shadow-default)',
        'text-error': '0px 4px 4px rgba(0, 0, 0, 0.25)'
      },
      fontSize: {
        // Project Typography System
        'display-1': ['72px', { lineHeight: '104px', fontWeight: '800' }],
        'display-2': ['64px', { lineHeight: '88px', fontWeight: '800' }],
        'display-3': ['56px', { lineHeight: '72px', fontWeight: '800' }],
        h1: ['48px', { lineHeight: '64px', fontWeight: '700' }],
        h2: ['40px', { lineHeight: '56px', fontWeight: '700' }],
        h3: ['36px', { lineHeight: '48px', fontWeight: '700' }],
        'h3-lighter': ['36px', { lineHeight: '48px', fontWeight: '600' }],
        h4: ['32px', { lineHeight: '44px', fontWeight: '700' }],
        h5: ['24px', { lineHeight: '32px', fontWeight: '700' }],
        h6: ['18px', { lineHeight: '28px', fontWeight: '700' }],
        title: ['14px', { lineHeight: '22px', fontWeight: '600' }],
        'title-text': ['20px', { lineHeight: '24px', fontWeight: '600' }],
        offer: ['14px', { lineHeight: '16px', fontWeight: '400' }],
        regular: ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'regular-bolder': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'regular-normal': ['14px', { lineHeight: '22px', fontWeight: '400' }],
        'error-caption': ['12px', { lineHeight: '18px', fontWeight: '400' }],
        subtitle: ['13px', { lineHeight: '20px', fontWeight: '600' }],
        link: ['14px', { lineHeight: '20px' }],
        'text-primary': ['14px', { lineHeight: '22px', fontWeight: '500' }]
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0'
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: '0'
          }
        },
        'circle-completion': {
          '0%': {
            strokeDashoffset: '251.2'
          },
          '100%': {
            strokeDashoffset: '0'
          }
        },
        checkmark: {
          '0%': {
            opacity: '0',
            transform: 'scale(0)'
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1)'
          }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'circle-completion': 'circle-completion 1s ease-in-out forwards',
        checkmark: 'checkmark 0.5s ease-in-out 0.7s forwards'
      }
    },
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        md: '1.5rem',
        lg: '2rem'
      }
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1400px'
    }
  },
  plugins: [tailwindcssAnimate]
}

export default config
