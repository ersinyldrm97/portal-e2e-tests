require('dotenv').config();

const { defineConfig } = require('cypress');

module.exports = defineConfig({
  projectId: 'yg48c6',
  viewportWidth: 1280,
  viewportHeight: 800,
  responseTimeout: 300000,
  // retries: {
  //   runMode: 2,
  //   openMode: 2,
  // },
  e2e: {
    experimentalSessionAndOrigin: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env: {
    LOGIN_EMAIL_PRODUCTION: process.env.LOGIN_EMAIL_PRODUCTION,
    LOGIN_PASSWORD_PRODUCTION: process.env.LOGIN_PASSWORD_PRODUCTION,
  },
});
