import { Spin, Typography, message } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import { HomeDashboardSummary } from '../components/shared/HomeDashboardSummary'
import { countAuthorsWithoutBooks } from '../helpers/dashboard.helpers'
import { listAuthors } from '../services/authors.service'
import { listBooks } from '../services/books.service'

const { Title, Paragraph, Text } = Typography

export function HomePage() {
  const hoje = dayjs().format('LL')
  const [loading, setLoading] = useState(true)
  const [authorCount, setAuthorCount] = useState(0)
  const [bookCount, setBookCount] = useState(0)
  const [authorsWithoutBooks, setAuthorsWithoutBooks] = useState(0)

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        const [authorList, bookList] = await Promise.all([listAuthors(), listBooks()])
        if (cancelled) {
          return
        }
        setAuthorCount(authorList.length)
        setBookCount(bookList.length)
        setAuthorsWithoutBooks(countAuthorsWithoutBooks(authorList, bookList))
      } catch {
        if (!cancelled) {
          message.error('Não foi possível carregar o resumo.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <div style={{ maxWidth: 640, width: '100%', textAlign: 'center' }}>
        <Title level={1}>Início</Title>
        <Paragraph>
          Aqui você mantém o catálogo em dia: quem publica e quais obras estão cadastradas. Use o menu para ir a{' '}
          <strong>Autores</strong> ou <strong>Livros</strong> quando quiser cadastrar ou consultar.
        </Paragraph>
        <Paragraph type="secondary" style={{ marginBottom: 24 }}>
          <Text type="secondary">Situação em {hoje}.</Text>
        </Paragraph>

        <Spin spinning={loading} style={{ display: 'block' }}>
          <HomeDashboardSummary
            authorCount={authorCount}
            bookCount={bookCount}
            authorsWithoutBooks={authorsWithoutBooks}
          />
        </Spin>
      </div>
    </div>
  )
}
