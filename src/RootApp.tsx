import { ConfigProvider, theme } from 'antd'
import ptBR from 'antd/locale/pt_BR'
import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

type ThemeMode = 'light' | 'dark'
const THEME_KEY = 'contato-seguro:theme-mode'

function getInitialThemeMode(): ThemeMode {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'light' || saved === 'dark') {
    return saved
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function RootApp() {
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => getInitialThemeMode())

  useEffect(() => {
    localStorage.setItem(THEME_KEY, themeMode)
  }, [themeMode])

  const algorithm = useMemo(
    () => (themeMode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm),
    [themeMode],
  )

  return (
    <ConfigProvider locale={ptBR} theme={{ algorithm }}>
      <BrowserRouter>
        <App themeMode={themeMode} onToggleTheme={() => setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'))} />
      </BrowserRouter>
    </ConfigProvider>
  )
}
