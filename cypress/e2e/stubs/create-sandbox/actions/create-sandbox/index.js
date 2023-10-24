import { isNil } from 'lodash';

import * as MarketSegment from './market-segment';
import * as TargetAudience from './target-audience';
import * as EligibilityRules from './eligibility-rules';
import * as AffordabilityRules from './affordability-rules';
import * as ProductDesign from './product-design';
import * as Research from './research';
import * as Attributes from './attributes';
import * as Sidebar from './sidebar';

export default function createSandbox(props) {
  const {
    profileName,
    timePeriod,
    productRanking,
    targetAudience,
    marketSegment,
    eligibilityRules,
    affordabilityRules,
    productDesign,
    research,
  } = props;

  // Assert that current page is sandbox home
  cy.url().should('include', '/dashboard/sandbox');

  // Click 'create new sandbox' button
  cy.get('[type="button"]').contains('Create New').click();

  // Assert that current page is target audience
  cy.url().should('include', '/dashboard/sandbox/audience');

  Attributes.fillProfileName(profileName);
  Sidebar.fill({ timePeriod, productRanking });

  if (!isNil(targetAudience)) {
    TargetAudience.fill(targetAudience);
    Sidebar.verifyState();
  }

  // Click on next button for Market Segment
  cy.get('[type="submit"]').contains('Next').click();

  // Assert that current page is market segment
  cy.url().should('include', '/dashboard/sandbox/market');
  cy.waitUntil(() => cy.get('div[name="caseType"]'));

  if (!isNil(marketSegment)) {
    MarketSegment.fill(marketSegment);
    Sidebar.verifyState();
  }

  // Click on next button for Eligibilty Rules
  cy.get('[type="submit"]').contains('Next').click();

  // Assert that current page is eligibility rules
  cy.url().should('include', '/dashboard/sandbox/eligibility');
  cy.waitUntil(() => cy.get('[name="ranges"]'));

  if (!isNil(eligibilityRules)) {
    EligibilityRules.fill(eligibilityRules);
    Sidebar.verifyAndCompareState();
  }

  // Click on next button for Affordability Rules
  cy.get('[type="submit"]').contains('Next').click();

  // Assert that current page is affordability rules
  cy.url().should('include', '/dashboard/sandbox/affordability');
  cy.waitUntil(() => cy.get('[name="guaranteedIncome"]'));

  AffordabilityRules.fill(affordabilityRules);
  // Sidebar.verifyAndCompareState();

  cy.get('[type="submit"]').contains('Next').click();

  // Assert that current page is product design
  cy.url().should('include', '/dashboard/sandbox/product');
  cy.waitUntil(() => cy.get('#selectedProduct'));

  ProductDesign.fill(productDesign);
  Sidebar.compareProductState();

  cy.get('[type="button"]').contains('Next').click();

  // Assert that current page is research
  cy.url().should('include', '/dashboard/sandbox/research');
  cy.waitUntil(() => cy.get('div').contains('Research'));

  Research.fill(research);
}
