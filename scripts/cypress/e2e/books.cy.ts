describe('Livros', () => {
  it('cria livro com título e autor (sem imagem e sem páginas)', () => {
    cy.createAuthorFromFixture('author.json')
    cy.createBookFromFixture('book.json')

    cy.fixture<{ title: string; authorName: string }>('book.json').then(({ title, authorName }) => {
      cy.get('[data-cy="books-table"]').contains(title).should('be.visible')
      cy.get('[data-cy="books-table"]').contains(authorName).should('be.visible')
    })
  })

  it('bloqueia criação de livro sem autor', () => {
    cy.visit('/books')
    cy.get('[data-cy="books-new-button"]').click()

    cy.get('[data-cy="book-title-input"]').type('Livro sem autor')
    cy.get('[data-cy="book-save-button"]').click()

    cy.contains('Selecione um autor.').should('be.visible')
    cy.contains('.ant-modal', 'Novo livro').should('be.visible')
  })

  it('apaga livro e depois apaga autor', () => {
    cy.createAuthorFromFixture('author.json')
    cy.createBookFromFixture('book.json')

    cy.fixture<{ title: string }>('book.json').then(({ title }) => {
      cy.deleteBookByTitle(title)
    })

    cy.fixture<{ name: string }>('author.json').then(({ name }) => {
      cy.deleteAuthorByName(name)
    })
  })
})
