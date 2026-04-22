describe('Smoke', () => {
  it('carrega a página inicial', () => {
    cy.visit('/')
    cy.contains('h1', 'Início').should('be.visible')
  })
})
