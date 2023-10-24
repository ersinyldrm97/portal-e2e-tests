import { isNil } from 'lodash';
import {
  getResearchCurrentCases,
  getResearchFutureCases,
  getCompareProductCurrentCasesAndResearchCasesCurrent,
  getCompareProductFutureAndResearchFuture,
} from './sidebar';

function setProductRankingWithin(productRankingWithin) {
  if (isNil(productRankingWithin)) return;

  if (productRankingWithin.includes('all')) {
    cy.get('[id="within"]').click();
    cy.get('[id="react-select-42-option-0"').click();
  }

  if (productRankingWithin.includes('top-1')) {
    cy.get('[id="within"]').click();
    cy.get('[id="react-select-42-option-1"').click();
  }

  if (productRankingWithin.includes('top-3')) {
    cy.get('[id="within"]').click();
    cy.get('[id="react-select-42-option-2"').click();
  }

  if (productRankingWithin.includes('top-5')) {
    cy.get('[id="within"]').click();
    cy.get('[id="react-select-42-option-3"').click();
  }

  if (productRankingWithin.includes('top-10')) {
    cy.get('[id="within"]').click();
    cy.get('[id="react-select-42-option-4"').click();
  }
}

function setProductRankingBy(productRankingBy) {
  if (isNil(productRankingBy)) return;

  if (productRankingBy.includes('initial-rate')) {
    cy.get('[id="by"]').click();
    cy.get('[id="react-select-43-option-0"]').click();
  }

  if (productRankingBy.includes('total-cost')) {
    cy.get('[id="by"]').click();
    cy.get('[id="react-select-43-option-1"]').click();
  }

  if (productRankingBy.includes('initial-cost-average')) {
    cy.get('[id="by"]').click();
    cy.get('[id="react-select-43-option-2"]').click();
  }
}

function setProductRankingFor(productRankingFor) {
  if (isNil(productRankingFor)) return;

  if (productRankingFor.includes('fixed-2-4-year')) {
    cy.get('[id="for"]').click();
    cy.get('[id="react-select-44-option-0"]').click();
  }

  if (productRankingFor.includes('fixed-5-9-year')) {
    cy.get('[id="for"]').click();
    cy.get('[id="react-select-44-option-1"]').click();
  }

  if (productRankingFor.includes('fixed-10-year-plus')) {
    cy.get('[id="for"]').click();
    cy.get('[id="react-select-44-option-2"]').click();
  }

  if (productRankingFor.includes('variable-tracker-discount-fixed-loan-term')) {
    cy.get('[id="for"]').click();
    cy.get('[id="react-select-44-option-3"]').click();
  }

  if (productRankingFor.includes('tracker-discount-2-year')) {
    cy.get('[id="for"]').click();
    cy.get('[id="react-select-44-option-4"]').click();
  }

  if (productRankingFor.includes('tracker-discount-3-year')) {
    cy.get('[id="for"]').click();
    cy.get('[id="react-select-44-option-5"]').click();
  }
}

function checkFutureCases() {
  cy.intercept(
    '**/zeus/api/v1/business-intelligence/residential-analytics/estimation/data**',
  ).as('researchCaseTable');

  cy.wait(1500);

  // Waiting for cases table
  cy.get('[type="button"]').contains('Refresh').click({ force: true });

  cy.wait('@researchCaseTable').then((intercept) => {
    const { statusCode } = intercept.response;
    expect(statusCode).to.eq(200);
  });

  // cy.waitUntil(() => cy.get('[role="columnheader"]').contains('Case ID'));

  getResearchFutureCases();
  getCompareProductFutureAndResearchFuture();
  // Download csv file button
  // cy.get('[data-icon="file-download"]')
  //   .click();
}

function checkCurrentCases() {
  // Click on current button
  cy.wait(1000);
  cy.get('button').contains('Current').click();

  getResearchCurrentCases();
  getCompareProductCurrentCasesAndResearchCasesCurrent();
}

export function fill(props) {
  const { productRankingWithin, productRankingBy, productRankingFor } = props;

  setProductRankingWithin(productRankingWithin);
  setProductRankingBy(productRankingBy);
  setProductRankingFor(productRankingFor);
  checkFutureCases();
  checkCurrentCases();
}
