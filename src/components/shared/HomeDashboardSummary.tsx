import { Card, Col, Row, Statistic, Typography } from 'antd'

const { Paragraph } = Typography

export interface HomeDashboardSummaryProps {
  authorCount: number
  bookCount: number
  authorsWithoutBooks: number
}

export function HomeDashboardSummary({ authorCount, bookCount, authorsWithoutBooks }: HomeDashboardSummaryProps) {
  return (
    <Card
      title="Visão geral do catálogo"
      variant="borderless"
      style={{ width: '100%' }}
      styles={{ header: { textAlign: 'center' } }}
    >
      <Paragraph type="secondary" style={{ marginTop: 0, marginBottom: 16, textAlign: 'center' }}>
        Números rápidos para saber se falta vincular algum autor a uma obra.
      </Paragraph>
      <Row gutter={[16, 16]} justify="center">
        <Col xs={24} sm={8}>
          <Statistic title="Autores" value={authorCount} />
        </Col>
        <Col xs={24} sm={8}>
          <Statistic title="Livros" value={bookCount} />
        </Col>
        <Col xs={24} sm={8}>
          <Statistic title="Autores ainda sem obra" value={authorsWithoutBooks} />
        </Col>
      </Row>
      {authorCount === 0 ? (
        <Paragraph type="secondary" style={{ marginTop: 16, marginBottom: 0, textAlign: 'center' }}>
          Comece pelo menu <strong>Autores</strong>; em seguida cadastre as obras em <strong>Livros</strong>.
        </Paragraph>
      ) : null}
    </Card>
  )
}
