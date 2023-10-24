import { getHomepageURL } from '../helpers/url';

export default function signIn(email, password) {
  const url = getHomepageURL();

  cy.visit(url);

  cy.intercept({
    method: 'POST',
    url: '/users/sign_in.json',
  }).as('signIn');

  cy.intercept({
    method: 'GET',
    url: '**/api/users/current**',
  }).as('apiCurrent');

  cy.get('[type="email"]').type(email);
  cy.get('[type="password"]').type(password);
  cy.get('[type="submit"]').contains('Sign in').click();
  cy.wait('@signIn');

  cy.wait('@apiCurrent');
}
