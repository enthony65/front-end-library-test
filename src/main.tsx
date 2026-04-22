import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'antd/dist/reset.css'
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import 'dayjs/locale/pt-br'
import './index.css'
import { RootApp } from './RootApp'

dayjs.extend(localizedFormat)
dayjs.locale('pt-br')

const rootEl = document.getElementById('root')
if (!rootEl) {
  throw new Error('Elemento #root não encontrado.')
}

createRoot(rootEl).render(
  <StrictMode>
    <RootApp />
  </StrictMode>,
)
