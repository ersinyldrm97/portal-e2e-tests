import { isNil } from 'lodash';

export function setTimePeriod(props) {
  if (isNil(props)) return;

  const { standard, custom } = props;

  setStandardTimePeriod(standard);
  setCustomTimePeriod(custom);
}

function setProductRanking(props) {
  if (isNil(props)) return;

  const { productRankingWithin, productRankingBy, productRankingFor } = props;

  setProductRankingWithin(productRankingWithin);
  setProductRankingBy(productRankingBy);
  setProductRankingFor(productRankingFor);
}

function setStandardTimePeriod(props) {
  if (isNil(props)) return;

  if (props.includes('last-7-days')) {
    cy.get('[id="timePeriod"]').click();
    cy.get('[id="react-select-9-option-0"]').click();
  }

  if (props.includes('last-30-days')) {
    cy.get('[id="timePeriod"]').click();
    cy.get('[id="react-select-9-option-1"]').click();
  }

  if (props.includes('last-month')) {
    cy.get('[id="timePeriod"]').click();
    cy.get('[id="react-select-9-option-2"]').click();
  }
}

function setCustomTimePeriod(props) {
  if (isNil(props)) return;

  cy.intercept(
    '**/zeus/api/v1/business-intelligence/residential-analytics**',
  ).as('caseAnalyticsWait');

  if (!isNil(props.timePeriodFrom)) {
    cy.get('[id="timePeriod"]').click();
    cy.get('[id="react-select-9-option-3"]').click();
    cy.get('[id="timePeriodFrom"]').type(props.timePeriodFrom);
  }

  if (!isNil(props.timePeriodTo)) {
    cy.get('[id="timePeriodTo"]').type(props.timePeriodTo);
  }

  if (!isNil(props.timePeriodFrom) || !isNil(props.timePeriodTo)) {
    cy.get('[type="button"]').contains('Save').click();
    cy.wait('@caseAnalyticsWait');
  }
}

function setProductRankingWithin(props) {
  if (isNil(props)) return;

  if (props.includes('all')) {
    cy.get('[id="react-select-10-input"]').click();
    cy.get('[id="react-select-10-option-0"]').click();
  }

  if (props.includes('top-1')) {
    cy.get('[id="react-select-10-input"]').click();
    cy.get('[id="react-select-10-option-1"]').click();
  }

  if (props.includes('top-3')) {
    cy.get('[id="react-select-10-input"]').click();
    cy.get('[id="react-select-10-option-2"]').click();
  }

  if (props.includes('top-5')) {
    cy.get('[id="react-select-10-input"]').click();
    cy.get('[id="react-select-10-option-3"]').click();
  }

  if (props.includes('top-10')) {
    cy.get('[id="react-select-10-input"]').click();
    cy.get('[id="react-select-10-option-4"]').click();
  }
}

function setProductRankingBy(props) {
  if (isNil(props)) return;

  if (props.includes('initial-rate')) {
    cy.get('[id="react-select-11-input"]').click();
    cy.get('[id="react-select-11-option-0"]').click();
  }

  if (props.includes('total-cost')) {
    cy.get('[id="react-select-11-input"]').click();
    cy.get('[id="react-select-11-option-1"]').click();
  }

  if (props.includes('initial-cost-average')) {
    cy.get('[id="react-select-11-input"]').click();
    cy.get('[id="react-select-11-option-2"]').click();
  }
}

function setProductRankingFor(props) {
  if (isNil(props)) return;

  if (props.includes('fixed-2-4-year')) {
    cy.get('[id="react-select-12-input"]').click();
    cy.get('[id="react-select-12-option-0"]').click();
  }

  if (props.includes('fixed-5-9-year')) {
    cy.get('[id="react-select-12-input"]').click();
    cy.get('[id="react-select-12-option-1"]').click();
  }

  if (props.includes('fixed-10-year-plus')) {
    cy.get('[id="react-select-12-input"]').click();
    cy.get('[id="react-select-12-option-2"]').click();
  }

  if (props.includes('variable-tracker-discount-fixed-loan-term')) {
    cy.get('[id="react-select-12-input"]').click();
    cy.get('[id="react-select-12-option-3"]').click();
  }

  if (props.includes('tracker-discount-2-year')) {
    cy.get('[id="react-select-12-input"]').click();
    cy.get('[id="react-select-12-option-4"]').click();
  }

  if (props.includes('tracker-discount-3-year')) {
    cy.get('[id="react-select-12-input"]').click();
    cy.get('[id="react-select-12-option-5"]').click();
  }
}

export function fill(props) {
  const { timePeriod, productRanking } = props;

  setTimePeriod(timePeriod);
  setProductRanking(productRanking);
}

function getTotalCases() {
  return cy
    .get('table')
    .find('tr')
    .eq(1)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((e) => {
      const splitting = parseInt(e.replace(',', ''), 10);
      cy.wrap(splitting).as('totalCase');
    });
}

function getTotalTargetCases() {
  return cy
    .get('table')
    .find('tr')
    .eq(2)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((e) => {
      const splitting = parseInt(e.replace(',', ''), 10);
      cy.wrap(splitting).as('targetCase');
    });
}

function verifyTotalTargetCasesIsEqaulTotalCases() {
  getTotalCases();
  getTotalTargetCases();

  cy.then(function () {
    expect(
      this.totalCase,
      'total case and target case have to equal',
    ).to.deep.equal(this.targetCase);
  });
}

function getProductAverageLoanSize() {
  cy.get('table')
    .find('tr')
    .eq(3)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((e) => {
      const matches = e.match(/^£((([0-9]{1,3},){0,2}[0-9]{3})|[0-9]{1,3})$/);

      expect(matches[0], '').to.be.include('£');
      cy.wrap(matches[0]).as('averageLoanSize');
    });
}

function getServiceableAddressableMarket() {
  cy.get('table')
    .find('tr')
    .eq(4)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((e) => {
      const matches = e.match(/^£((([0-9]{1,3},){0,3}[0-9]{3})|[0-9]{1,3})$/);

      expect(matches[0]).to.be.include('£');
      cy.wrap(matches[0]).as('serviceableAddressableMarket');
    });
}

function getProductEligibleCurrent() {
  cy.get('table')
    .find('tr')
    .eq(6)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((e) => {
      const matches = e.match(
        /^((([0-9]{1,3},){0,2}[0-9]{3})|[0-9]{1,3})\s\(([0-9]{1,3}(.[0-9])?)%\)$/,
      );

      const splittingInteger = parseInt(matches[0].replace(',', ''), 10);
      expect(splittingInteger, 'Eligible current').to.be.gte(0);

      cy.wrap(splittingInteger).as('eligibleCurrent');
      assertions(splittingInteger);
    });
}

function getProductEligibleFuture() {
  cy.get('table')
    .find('tr')
    .eq(6)
    .find('td')
    .eq(2)
    .invoke('text')
    .then((e) => {
      const splittingInteger = parseInt(e.replace(',', ''), 10);

      expect(splittingInteger, 'Eligible future').to.be.gte(0);

      cy.wrap(splittingInteger).as('eligibleFuture');

      assertions(splittingInteger);
    });
}

function compareEligibleCurrentAndEligibleFuture() {
  cy.get('[id="timePeriod"]')
    .invoke('text')
    .then((timePeriod) => {
      cy.then(function () {
        if (timePeriod === 'Custom') {
          expect(
            this.eligibleCurrent,
            'eligible current has to equal eligible future',
          ).to.be.eq(this.eligibleFuture);
        } else {
          cy.then(function () {
            expect(
              this.eligibleCurrent,
              'eligible current has to less than equal eligible future',
            ).to.be.lte(this.eligibleFuture);
          });
        }
      });
    });
}

// function verifyEligibleCurrentIsEqualEligibleFuture(custom) {
//   if (isNil(custom?.timePeriodFrom) || isNil(custom?.timePeriodTo)) {
//     cy.then(function () {
//       expect(
//         this.eligibleCurrent,
//         'eligible current has to equal eligible future',
//       ).to.be.eq(this.eligibleFuture);
//     });
//   }
// }

function getProductEligibleAndAffordableCurrent() {
  cy.get('table')
    .find('tr')
    .eq(7)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((e) => {
      const splittingInteger = parseInt(e.replace(',', ''), 10);

      cy.wrap(splittingInteger).as('eligibleAndAffordableCurrent');

      assertions(splittingInteger);
    });
}

function getProductEligibleAndAffordableFuture() {
  cy.get('table')
    .find('tr')
    .eq(7)
    .find('td')
    .eq(2)
    .invoke('text')
    .then((e) => {
      const splittingInteger = parseInt(e.replace(',', ''), 10);

      cy.wrap(splittingInteger).as('eligibleAndAffordableFuture');

      assertions(splittingInteger);
    });
}

function verifyEligibleAndAffordableCurrentAndFuture() {
  cy.get('[id="timePeriod"]')
    .invoke('text')
    .then((timePeriod) => {
      cy.then(function () {
        if (timePeriod === 'Custom') {
          expect(
            this.eligibleAndAffordableCurrent,
            'eligible and affordable current has to equal eligible future',
          ).to.be.eq(this.eligibleAndAffordableFuture);
        } else {
          cy.then(function () {
            expect(
              this.eligibleAndAffordableCurrent,
              'eligible and affordable current has to less than equal eligible future',
            ).to.be.lte(this.eligibleAndAffordableFuture);
          });
        }
      });
    });
}

function getTotalCasesOfProductCurrent() {
  cy.get('table')
    .find('tr')
    .eq(18)
    .find('td')
    .eq(1)
    .invoke('text')
    .then((current) => {
      const splittingInteger = parseInt(current.replace(',', ''), 10);

      cy.wrap(splittingInteger).as('productCurrent');

      assertions(splittingInteger);
    });
}

function getTotalCasesOfProductFuture() {
  cy.get('table')
    .find('tr')
    .eq(18)
    .find('td')
    .eq(2)
    .invoke('text')
    .then((future) => {
      const splittingInteger = parseInt(future.replace(',', ''), 10);

      cy.wrap(splittingInteger).as('productFuture');

      assertions(splittingInteger);
    });
}

export function getResearchFutureCases() {
  cy.get('div')
    .find('p')
    .eq(0)
    .invoke('text')
    .then((future) => {
      const viewCasesFuture = future.split('Total: ')[1];
      const splittingInteger = parseInt(viewCasesFuture, 10);

      expect(splittingInteger, 'View casese future').to.be.gte(0);

      cy.wrap(splittingInteger).as('researchCasesFuture');

      assertions(splittingInteger);
    });
}

export function getResearchCurrentCases() {
  cy.get('div')
    .find('p')
    .eq(0)
    .invoke('text')
    .then((current) => {
      const viewCasesCurrent = current.split('Total: ')[1];
      const splittingInteger = parseInt(viewCasesCurrent, 10);

      expect(splittingInteger, 'View cases current').to.be.gte(0);

      cy.wrap(splittingInteger).as('researchCasesCurrent');

      assertions(splittingInteger);
    });
}

export function getCompareProductFutureAndResearchFuture() {
  cy.then(function () {
    expect(
      this.productFuture,
      'compare the product future cases and view future cases',
    ).to.be.eq(this.researchCasesFuture);
  });
}

export function getCompareProductCurrentCasesAndResearchCasesCurrent() {
  cy.then(function () {
    expect(
      this.productCurrent,
      'compare the product current cases and view current cases',
    ).to.be.eq(this.researchCasesCurrent);
  });
}

function compareProductCurrentAndFuture() {
  cy.then(function () {
    expect(
      this.productCurrent,
      'Product current less than equal to product future',
    ).to.be.lte(this.productFuture);
  });
}

function assertions(splittingInteger) {
  // eslint-disable-next-line no-undef
  assert.isNotNull(splittingInteger);
  // eslint-disable-next-line no-undef
  assert.isNumber(splittingInteger);
}

export function update() {
  cy.intercept(
    'GET',
    '**/zeus/api/v1/business-intelligence/residential-analytics/estimation**',
  ).as('caseAnalyticsWait');

  cy.get('button').contains('Refresh').click({ force: true });

  cy.wait('@caseAnalyticsWait').then((intercept) => {
    const { statusCode } = intercept.response;
    expect(statusCode).to.eq(200);
  });
}

export function verifyState() {
  update();
  getProductAverageLoanSize();
  getServiceableAddressableMarket();
  verifyTotalTargetCasesIsEqaulTotalCases();
}

function compareState() {
  getProductEligibleCurrent();
  getProductEligibleFuture();
  // verifyEligibleCurrentIsEqualEligibleFuture();
  compareEligibleCurrentAndEligibleFuture();
  getProductEligibleAndAffordableCurrent();
  getProductEligibleAndAffordableFuture();
  verifyEligibleAndAffordableCurrentAndFuture();
}

export function verifyAndCompareState() {
  verifyState();
  compareState();
}

export function compareProductState() {
  verifyAndCompareState();
  cy.wait('@watingForProductCaseAnalytics');
  getTotalCasesOfProductCurrent();
  getTotalCasesOfProductFuture();
  compareProductCurrentAndFuture();
}
