import { defineConfig } from 'cypress'

/**
 * Config na raiz (padrão do CLI). Specs e support ficam em `scripts/cypress/`
 * para manter E2E junto da pasta organizacional `scripts/`.
 */
export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'scripts/cypress/e2e/**/*.cy.{ts,tsx}',
    supportFile: 'scripts/cypress/support/e2e.ts',
    fixturesFolder: 'scripts/cypress/fixtures',
    videosFolder: 'scripts/cypress/videos',
    screenshotsFolder: 'scripts/cypress/screenshots',
    downloadsFolder: 'scripts/cypress/downloads',
    video: false,
    viewportWidth: 1280,
    viewportHeight: 800,
  },
})
