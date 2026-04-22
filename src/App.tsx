import { Layout } from 'antd'
import { Outlet, Route, Routes } from 'react-router-dom'
import { AppShellHeader } from './components/shared/AppShellHeader'
import { AuthorsPage } from './pages/AuthorsPage'
import { BooksPage } from './pages/BooksPage'
import { HomePage } from './pages/HomePage'

const { Content } = Layout

type ThemeMode = 'light' | 'dark'

interface AppProps {
  themeMode: ThemeMode
  onToggleTheme: () => void
}

function AppShell({ themeMode, onToggleTheme }: AppProps) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AppShellHeader themeMode={themeMode} onToggleTheme={onToggleTheme} />
      <Content style={{ padding: 24 }}>
        <Outlet />
      </Content>
    </Layout>
  )
}

export default function App({ themeMode, onToggleTheme }: AppProps) {
  return (
    <Routes>
      <Route element={<AppShell themeMode={themeMode} onToggleTheme={onToggleTheme} />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/authors" element={<AuthorsPage />} />
        <Route path="/books" element={<BooksPage />} />
      </Route>
    </Routes>
  )
}
