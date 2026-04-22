import { BulbFilled, BulbOutlined, MenuOutlined } from '@ant-design/icons'
import { Button, Drawer, Layout, Menu } from 'antd'
import type { MenuProps } from 'antd'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import contatoSeguroLogo from '../../assets/contato-seguro-logo.png'

const { Header } = Layout

const NAV_ITEMS: MenuProps['items'] = [
  { key: '/', label: 'Início' },
  { key: '/authors', label: 'Autores' },
  { key: '/books', label: 'Livros' },
]

type ThemeMode = 'light' | 'dark'

interface AppShellHeaderProps {
  themeMode: ThemeMode
  onToggleTheme: () => void
}

/** Cabeçalho da aplicaçao: marca + menu em gaveta (hambúrguer). Navegação via React Router */
export function AppShellHeader({ themeMode, onToggleTheme }: AppShellHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const selectedKey = location.pathname === '/' ? '/' : location.pathname

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(String(key))
    setDrawerOpen(false)
  }

  return (
    <>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingInline: 16,
          background: '#001529',
          lineHeight: '64px',
        }}
      >
        <Link
          to="/"
          aria-label="Ir para o início"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            textDecoration: 'none',
          }}
        >
          <img src={contatoSeguroLogo} alt="Logotipo Livraria Contato Seguro" width={32} height={32} />
          <span style={{ color: 'rgba(255,255,255,0.95)', fontWeight: 600, fontSize: 16 }}>
            Livraria Contato Seguro
          </span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Button
            type="text"
            aria-label={themeMode === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={themeMode === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
            icon={
              themeMode === 'dark' ? (
                <BulbFilled style={{ fontSize: 20, color: '#fff' }} />
              ) : (
                <BulbOutlined style={{ fontSize: 20, color: '#fff' }} />
              )
            }
            onClick={onToggleTheme}
          />
          <Button
            type="text"
            aria-label="Abrir menu de navegação"
            icon={<MenuOutlined style={{ fontSize: 20, color: '#fff' }} />}
            onClick={() => setDrawerOpen(true)}
          />
        </div>
      </Header>
      <Drawer
        title="Navegação"
        placement="right"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        destroyOnHidden
        styles={{
          body: { padding: 0, background: '#001529' },
          header: { background: '#001529', borderBottomColor: 'rgba(255,255,255,0.12)' },
          title: { color: 'rgba(255,255,255,0.95)' },
        }}
        closeIcon={<span style={{ color: 'rgba(255,255,255,0.85)' }}>×</span>}
      >
        <Menu
          mode="vertical"
          theme="dark"
          selectedKeys={[selectedKey]}
          items={NAV_ITEMS}
          onClick={handleMenuClick}
          style={{ borderInlineEnd: 'none', background: '#001529' }}
        />
      </Drawer>
    </>
  )
}
