import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
	darkMode: ["class"],
	content: [
		"./src/views/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
				display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
				nav: ["var(--font-nav)", "var(--font-geist-sans)", "system-ui", "sans-serif"],
				serif: ["var(--font-serif)", "Georgia", "serif"],
				inter: ["Inter", "sans-serif"],
				poppins: ["Poppins", "sans-serif"],
				mono: ["var(--font-mono)", "ui-monospace", "monospace"],
			},
			// --input is the field's fill; its outline has its own token.
			borderColor: {
				input: 'hsl(var(--input-border))',
				'input-border': 'hsl(var(--input-border))',
			},
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: {
					DEFAULT: 'hsl(var(--background))',
					secondary: 'hsl(var(--background-secondary))',
					tertiary: 'hsl(var(--background-tertiary))',
				},
				foreground: {
					DEFAULT: 'hsl(var(--foreground))',
					muted: 'hsl(var(--foreground-muted))',
				},
				brand: {
					primary: 'hsl(var(--brand-primary))',
					accent: 'hsl(var(--brand-accent))',
					'accent-muted': 'hsl(var(--brand-accent-muted))',
					surface: '#25362c',
					green: '#78d655',
					'green-hover': '#65c247',
					glow: '#a8ef85',
				},
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))',
					hover: 'hsl(var(--primary-hover))',
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
					hover: 'hsl(var(--secondary-hover))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))',
					hover: 'hsl(var(--accent-hover))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
					border: 'hsl(var(--card-border))',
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
				},
				/* Google Stitch — Somsuite Obsidian */
				surface: {
					DEFAULT: '#0b1121',
					dim: '#0b1121',
					bright: '#0b1121',
					base: '#0b1121',
					glass: '#0b1121',
					variant: '#0b1121',
				},
				'on-surface': '#e8f4fc',
				'on-surface-variant': '#bfc7d0',
				'on-background': '#cce6f8',
				'border-glow': 'rgba(65, 145, 195, 0.3)',
				'primary-stitch': '#4191c3',
				'primary-container': '#4998ca',
				'security-green': '#10B981',
				'surface-container': {
					DEFAULT: '#0b1121',
					low: '#0b1121',
					high: '#0b1121',
					highest: '#0b1121',
					lowest: '#0b1121',
				},
			},
			maxWidth: {
				'container-max': '1280px',
			},
			spacing: {
				gutter: '24px',
				'section-gap': '80px',
				'margin-mobile': '16px',
			},
			fontSize: {
				'display-lg': ['48px', { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' }],
				'headline-lg': ['32px', { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' }],
				'headline-lg-mobile': ['24px', { lineHeight: '32px', fontWeight: '600' }],
				'body-md': ['16px', { lineHeight: '24px', fontWeight: '400' }],
				'body-sm': ['14px', { lineHeight: '20px', fontWeight: '400' }],
				'label-caps': ['12px', { lineHeight: '16px', letterSpacing: '0.05em', fontWeight: '600' }],
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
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
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [
		require("tailwindcss-animate"),
		// `light:` variant — applies when the <html> ancestor carries the `.light` class.
		// The site is dark-first; use this to layer light-mode overrides onto hardcoded dark classes.
		plugin(({ addVariant }) => {
			addVariant("light", ".light &");
		}),
	],
} satisfies Config;
