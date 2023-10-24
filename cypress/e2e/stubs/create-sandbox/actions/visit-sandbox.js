import { getSandboxURL } from '../helpers/url';

const CURRENT_USER_FETCH_ALIAS = 'me';

export default function visitSandbox() {
  const url = getSandboxURL();

  // Change the visit page for environments
  cy.intercept({
    method: 'GET',
    url: '**/api/lender_portal/me**',
  }).as(CURRENT_USER_FETCH_ALIAS);

  cy.visit(url);
  cy.wait(`@${CURRENT_USER_FETCH_ALIAS}`);
}
