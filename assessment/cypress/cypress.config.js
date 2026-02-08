
const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'assessment/cypress/e2e/**/*.cy.js',
    fixturesFolder: 'assessment/cypress/fixtures',
    supportFile: false,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  video: false,
})
