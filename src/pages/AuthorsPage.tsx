import { Button, Modal, message } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthorCreateModal } from '../components/authors/AuthorCreateModal'
import { AuthorDetailModal } from '../components/authors/AuthorDetailModal'
import { AuthorsTable } from '../components/authors/AuthorsTable'
import { NameSortControl } from '../components/shared/NameSortControl'
import { PageHeader } from '../components/shared/PageHeader'
import type { NameSortDirection } from '../helpers/list-sort.helpers'
import { sortByNameLocale } from '../helpers/list-sort.helpers'
import { deleteAuthor, listAuthors } from '../services/authors.service'
import type { Author } from '../types/author.types'

const MSG_LOAD_AUTHORS = 'Não foi possível carregar os autores.'

export function AuthorsPage() {
  const [authors, setAuthors] = useState<Author[]>([])
  const [loading, setLoading] = useState(true)
  const [createOpen, setCreateOpen] = useState(false)
  const [detailAuthor, setDetailAuthor] = useState<Author | null>(null)
  const [nameSort, setNameSort] = useState<NameSortDirection>('asc')

  const authorsForTable = useMemo(() => sortByNameLocale(authors, nameSort), [authors, nameSort])

  const syncAuthorsFromStorage = useCallback(async () => {
    const list = await listAuthors()
    setAuthors(list)
  }, [])

  const load = useCallback(async () => {
    setLoading(true)
    try {
      await syncAuthorsFromStorage()
    } catch {
      message.error(MSG_LOAD_AUTHORS)
    } finally {
      setLoading(false)
    }
  }, [syncAuthorsFromStorage])

  useEffect(() => {
    let cancelled = false
    void (async () => {
      try {
        await syncAuthorsFromStorage()
      } catch {
        if (!cancelled) {
          message.error(MSG_LOAD_AUTHORS)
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
  }, [syncAuthorsFromStorage])

  const handleDelete = useCallback(
    (record: Author) => {
      Modal.confirm({
        title: 'Excluir autor?',
        content: `Confirma a exclusão de “${record.name}”? Esta ação não pode ser desfeita.`,
        okText: 'Excluir',
        okType: 'danger',
        cancelText: 'Cancelar',
        async onOk() {
          const r = await deleteAuthor(record.id)
          if (!r.ok) {
            message.error(r.message)
            return Promise.reject(new Error(r.message))
          }
          message.success('Autor excluído.')
          await load()
        },
      })
    },
    [load],
  )

  const handleView = useCallback((record: Author) => {
    setDetailAuthor(record)
  }, [])

  return (
    <>
      <section aria-labelledby="authors-page-heading">
        <div style={{ marginBottom: 16 }}>
          <PageHeader
            id="authors-page-heading"
            title="Autores"
            actions={
              <Button data-cy="authors-new-button" type="primary" onClick={() => setCreateOpen(true)}>
                Novo autor
              </Button>
            }
          />
          <NameSortControl
            label="Ordenar por nome"
            ariaLabel="Ordenar lista de autores por nome"
            value={nameSort}
            onChange={setNameSort}
          />
        </div>
        <AuthorsTable dataSource={authorsForTable} loading={loading} onView={handleView} onDelete={handleDelete} />
      </section>
      <AuthorCreateModal
        open={createOpen}
        onCancel={() => setCreateOpen(false)}
        onSuccess={async () => {
          message.success('Autor cadastrado.')
          await load()
        }}
      />
      <AuthorDetailModal open={detailAuthor != null} author={detailAuthor} onCancel={() => setDetailAuthor(null)} />
    </>
  )
}
