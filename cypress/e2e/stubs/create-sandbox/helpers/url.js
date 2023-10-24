import path from 'path';

import * as config from '../../../config';

export function getHomepageURL() {
  return getAPIURL();
}

export function getSandboxURL() {
  return getAPIURL('api/lender_portal?subdomain=open');
}

export function getSettingsPageURL() {
  return getWebURL();
}

function getAPIURL(subpath = '') {
  const {
    api: { url },
  } = config;

  const newPath = path.join(url.path || '/', subpath);

  return `${url.protocol || 'http'}://${url.host}:${url.port || 443}${
    newPath || '/'
  }`;
}

function getWebURL(subpath = '') {
  const {
    www: { url },
  } = config;

  const newPath = path.join(url.path || '/', subpath);

  return `${url.protocol || 'http'}://${url.host}:${url.port || 443}${
    newPath || '/'
  }`;
}
