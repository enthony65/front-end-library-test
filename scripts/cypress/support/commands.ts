interface AuthorFixture {
  name: string
  email?: string
}

interface BookFixture {
  title: string
  authorName: string
}

declare global {
  namespace Cypress {
    interface Chainable {
      createAuthor(data: AuthorFixture): Chainable<void>
      createAuthorFromFixture(fixtureName?: string): Chainable<void>
      createBook(data: BookFixture): Chainable<void>
      createBookFromFixture(fixtureName?: string): Chainable<void>
      deleteBookByTitle(title: string): Chainable<void>
      deleteAuthorByName(name: string): Chainable<void>
    }
  }
}

Cypress.Commands.add('createAuthor', (data: AuthorFixture) => {
  cy.visit('/authors')
  cy.contains('h1', 'Autores').should('be.visible')
  cy.get('[data-cy="authors-new-button"]').click()

  cy.get('[data-cy="author-name-input"]').clear().type(data.name)
  if (data.email) {
    cy.get('[data-cy="author-email-input"]').clear().type(data.email)
  }

  cy.get('[data-cy="author-save-button"]').click()
  cy.contains('.ant-message', 'Autor cadastrado.').should('be.visible')
  cy.get('[data-cy="authors-table"]').contains(data.name).should('be.visible')
})

Cypress.Commands.add('createAuthorFromFixture', (fixtureName = 'author.json') => {
  cy.fixture<AuthorFixture>(fixtureName).then((data) => {
    cy.createAuthor(data)
  })
})

Cypress.Commands.add('createBook', (data: BookFixture) => {
  cy.visit('/books')
  cy.contains('h1', 'Livros').should('be.visible')
  cy.get('[data-cy="books-new-button"]').click()

  cy.get('[data-cy="book-title-input"]').clear().type(data.title)
  cy.get('[data-cy="book-author-select"]').click()
  cy.get('.ant-select-dropdown').contains(data.authorName).click()
  cy.get('[data-cy="book-save-button"]').click()

  cy.contains('.ant-message', 'Livro cadastrado.').should('be.visible')
  cy.get('[data-cy="books-table"]').contains(data.title).should('be.visible')
})

Cypress.Commands.add('createBookFromFixture', (fixtureName = 'book.json') => {
  cy.fixture<BookFixture>(fixtureName).then((data) => {
    cy.createBook(data)
  })
})

Cypress.Commands.add('deleteBookByTitle', (title: string) => {
  cy.get('[data-cy="books-table"] tr')
    .contains(title)
    .parents('tr')
    .within(() => {
      cy.get('[data-cy="book-delete-button"]').click()
    })

  cy.contains('.ant-modal-confirm', 'Excluir livro?').within(() => {
    cy.contains('button', 'Excluir').click()
  })
  cy.contains('.ant-message', 'Livro excluído.').should('be.visible')
  cy.get('[data-cy="books-table"]').contains(title).should('not.exist')
})

Cypress.Commands.add('deleteAuthorByName', (name: string) => {
  cy.visit('/authors')
  cy.contains('h1', 'Autores').should('be.visible')

  cy.get('[data-cy="authors-table"] tr')
    .contains(name)
    .parents('tr')
    .within(() => {
      cy.get('[data-cy="author-delete-button"]').click()
    })

  cy.contains('.ant-modal-confirm', 'Excluir autor?').within(() => {
    cy.contains('button', 'Excluir').click()
  })
  cy.contains('.ant-message', 'Autor excluído.').should('be.visible')
  cy.get('[data-cy="authors-table"]').contains(name).should('not.exist')
})

export {}
