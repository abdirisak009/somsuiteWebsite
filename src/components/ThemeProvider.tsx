import { createContext, useContext, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

type Theme = 'dark' | 'light' | 'system'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'somsuite-theme',
  ...props
}: ThemeProviderProps) {
  // SSR / first paint: no localStorage — hydrate stored preference on client only.
  const [theme, setTheme] = useState<Theme>(defaultTheme)
  // The dashboard is light only; the visitor's choice applies to the website.
  const inDashboard = usePathname()?.startsWith('/dashboard') ?? false

  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey) as Theme | null
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        setTheme(stored)
      }
    } catch {
      /* private mode / SSR guard */
    }
  }, [storageKey])

  useEffect(() => {
    const root = window.document.documentElement

    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = !inDashboard && (theme === 'dark' || (theme === 'system' && systemDark))

    root.classList.remove('light', 'dark')
    root.classList.add(dark ? 'dark' : 'light')
    root.style.colorScheme = dark ? 'dark' : 'light'
  }, [theme, inDashboard])

  const value = {
    theme,
    setTheme: (next: Theme) => {
      try {
        localStorage.setItem(storageKey, next)
      } catch {
        /* ignore */
      }
      setTheme(next)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider')

  return context
}