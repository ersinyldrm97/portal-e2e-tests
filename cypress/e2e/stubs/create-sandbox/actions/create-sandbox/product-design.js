function setProduct(productName, code) {
  cy.intercept('**/zeus/api/v1/core/lenders/2/products**').as('productList');

  cy.intercept(`**/zeus/api/v1/core/lenders/2/products/**`).as('productId');

  cy.intercept(
    'GET',
    '**/zeus/api/v1/business-intelligence/residential-analytics/estimation**',
  ).as('watingForProductCaseAnalytics');

  cy.get('[id="selectedProduct"]').type(productName).wait('@productList');

  cy.get('[id="react-select-27-listbox"]')
    .contains(code)
    .click({ force: true });

  cy.wait('@productId');
}

export function fill(props) {
  const { productName, code } = props;

  setProduct(productName, code);
}
