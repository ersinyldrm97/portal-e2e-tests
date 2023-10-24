import { merge } from 'lodash';
import { Validator } from 'jsonschema';

import schema from './_jsonschema.json';

Cypress.on('uncaught:exception', err => !err.message.includes('ResizeObserver loop limit exceeded'));

// const commonSecretConfig = {
//   auth: {
//     email:  Cypress.env('LOGIN_EMAIL_PRODUCTION'),
//     password: Cypress.env('LOGIN_PASSWORD_PRODUCTION')
//   }
// };

const currentEnvironment = 'production';

// const environmentSecretConfig = require(`./${currentEnvironment}.secret.json`) || {};
const environmentConfig = require(`./${currentEnvironment}.json`);
const commonSecretConfig = require('./production.secret.json') || {};
const commonConfig = require('./config.json');

const config = merge(/* environmentSecretConfig, */ environmentConfig,          commonSecretConfig, commonConfig);
const validator = new Validator();

const validation = validator.validate(config, schema);

if (!validation.valid) {
  throw Error(`Config is not valid: ${validation.errors.map(e => e.message).join(',')}`);
}

export default config;