describe('Autores', () => {
  it('cria autor com todos os dados (fixtures + commands)', () => {
    cy.createAuthorFromFixture('author.json')

    cy.fixture<{ name: string; email?: string }>('author.json').then(({ name, email }) => {
      cy.get('[data-cy="authors-table"]').contains(name).should('be.visible')
      if (email) {
        cy.get('[data-cy="authors-table"]').contains(email).should('be.visible')
      }
    })
  })

  it('apaga autor', () => {
    cy.createAuthorFromFixture('author.json')

    cy.fixture<{ name: string }>('author.json').then(({ name }) => {
      cy.deleteAuthorByName(name)
    })
  })

  it('bloqueia exclusão de autor que possui livro vinculado', () => {
    cy.on('uncaught:exception', (error) => {
      if (error.message.includes('Não é possível excluir: existem livros vinculados a este autor.')) {
        return false
      }
      return true
    })

    cy.createAuthorFromFixture('author.json')
    cy.createBookFromFixture('book.json')

    cy.fixture<{ name: string }>('author.json').then(({ name }) => {
      cy.visit('/authors')
      cy.get('[data-cy="authors-table"] tr')
        .contains(name)
        .parents('tr')
        .within(() => {
          cy.get('[data-cy="author-delete-button"]').click()
        })

      cy.contains('.ant-modal-confirm', 'Excluir autor?').within(() => {
        cy.contains('button', 'Excluir').click()
      })

      cy.contains('.ant-message', 'Não é possível excluir: existem livros vinculados a este autor.').should(
        'be.visible',
      )
      cy.get('[data-cy="authors-table"]').contains(name).should('be.visible')
    })
  })
})
