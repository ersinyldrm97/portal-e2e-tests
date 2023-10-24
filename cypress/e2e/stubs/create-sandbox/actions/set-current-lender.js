import { getSandboxURL } from '../helpers/url';

/**
 * Visits the settings page and sets the current lender to the one
 * given as the parameter.
 *
 * Hence visiting the settings page, it affects the current context.
 *
 * @param {string} lenderName The exact name of the lender
 */
export default function setCurrentLender(lenderName) {
  const url = getSandboxURL();

  cy.visit(url);
  // Select the given lender
  cy.get('[id="react-select-2-input"]').type(lenderName);
  cy.get('[id="react-select-2-listbox"]').contains(lenderName).click();

  // Save the settings
  cy.get('[type="submit"]').contains('Save').click();

  cy.wait(100);

  // Close toast after choosing the lender
  cy.get('[aria-label="close"]').click();
}
