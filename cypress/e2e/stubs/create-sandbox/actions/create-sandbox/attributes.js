export function fillProfileName(name) {
  cy.get('#profileName').type(name);
}
