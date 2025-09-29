const { defineConfig } = require("Cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  video: true,
  videosFolder: 'cypress/videos', // default
  // other config...
});
// export default defineConfig({
//   video: true,
//   videosFolder: 'cypress/videos', // default
//   // other config...
// });