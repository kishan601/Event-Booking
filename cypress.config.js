import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'assessment/cypress/e2e/**/*.cy.js',
    fixturesFolder: 'assessment/cypress/fixtures',
    supportFile: false,
  },
  video: false,
})
