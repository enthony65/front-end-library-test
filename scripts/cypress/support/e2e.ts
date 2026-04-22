import './commands'

beforeEach(() => {
  cy.clearAllLocalStorage()
  cy.clearAllSessionStorage()
  cy.wrap(
    new Promise<void>((resolve) => {
      const req = indexedDB.deleteDatabase('contato-seguro')
      req.onsuccess = () => resolve()
      req.onerror = () => resolve()
      req.onblocked = () => resolve()
    }),
  )
})
