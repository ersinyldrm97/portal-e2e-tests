import { isNil } from 'lodash';

function setCaseType(type) {
  switch (type) {
    case 'residential':
      break;

    case 'buy-to-let':
      cy.get('[name="caseType"]').click();
      break;

    default:
      expect(type).to.be.oneOf(['residential', 'buy-to-let']);
      break;
  }
}

function setReasons(reasons) {
  if (isNil(reasons)) return;

  if (reasons.includes('home-mover')) {
    cy.get('input[name="homeMover"]').click();
  }

  if (reasons.includes('first-time-buyer')) {
    cy.get('input[name="firstTimeBuyer"]').click();
  }

  if (reasons.includes('remortgage')) {
    cy.get('input[name="remortgage"]').click();
  }

  if (reasons.includes('additional-property')) {
    cy.get('input[name="additionalProperty"]').click();
  }
}

function setRemortgage(remortgage) {
  if (isNil(remortgage)) return;

  if (remortgage.includes('like-for-like')) {
    cy.get('[name="remortgageLike"]').uncheck().click();
  }

  if (remortgage.includes('debt-consolidation')) {
    cy.get('[name="remortgageDebt"]').uncheck().click();
  }

  if (remortgage.includes('home-improvement')) {
    cy.get('[name="remortgageImprovement"]').uncheck().click();
  }

  if (remortgage.includes('capital-raising')) {
    cy.get('[name="remortgageCapital"]').uncheck().click();
  }
}

function setLoanTypes(loanTypes) {
  if (isNil(loanTypes)) return;

  if (loanTypes.includes('repayment')) {
    cy.get('input[name="repayment"]').click();
  }

  if (loanTypes.includes('interest-only')) {
    cy.get('input[name="interestOnly"]').click();
  }

  if (loanTypes.includes('part-and-part')) {
    cy.get('input[name="partAndPart"]').click();
  }
}

function setOwnerships(ownerships) {
  if (isNil(ownerships)) return;

  if (ownerships.includes('standard-ownership')) {
    cy.get('input[name="standard"]').click();
  }

  if (ownerships.includes('help-to-buy')) {
    cy.get('input[name="helpToBuyEquityShare"]').click();
  }

  if (ownerships.includes('shared-ownership')) {
    cy.get('input[name="sharedOwnership"]').click();
  }
}

function setNewBuilds(newBuilds) {
  if (isNil(newBuilds)) return;

  if (newBuilds.includes('houses')) {
    cy.get('input[name="houses"]').click();
  }

  if (newBuilds.includes('flat-or-maisonettes')) {
    cy.get('input[name="flatsOrMaisonettes"]').click();
  }

  if (newBuilds.includes('exclude-new-builds')) {
    cy.get('input[name="excludeNewBuilds"]').click();
  }
}

function setCountries(countries) {
  if (isNil(countries)) return;

  if (countries.includes('england')) {
    cy.get('input[name="england"]').click();
  }

  if (countries.includes('wales')) {
    cy.get('input[name="wales"]').click();
  }

  if (countries.includes('scotland')) {
    cy.get('input[name="scotland"]').click();
  }

  if (countries.includes('northern-ireland')) {
    cy.get('input[name="northernIreland"]').click();
  }
}

function setRegions(regions) {
  if (isNil(regions)) return;

  if (regions.includes('north-east')) {
    cy.get('[name="northEastEngland"]').uncheck().click();
  }

  if (regions.includes('yorkshire-humberside"')) {
    cy.get('[name="yorkshireAndHumberside"]').uncheck().click();
  }

  if (regions.includes('east-midlands')) {
    cy.get('[name="eastMidlands"]').uncheck().click();
  }

  if (regions.includes('east-of-england')) {
    cy.get('[name="easternEngland"]').uncheck().click();
  }

  if (regions.includes('greater-london')) {
    cy.get('[name="greaterLondon"]').uncheck().click();
  }

  if (regions.includes('south-east')) {
    cy.get('[name="southEastEngland"]').uncheck().click();
  }

  if (regions.includes('south-west')) {
    cy.get('[name="southWestEngland"]').uncheck().click();
  }

  if (regions.includes('west-midlands')) {
    cy.get('[name="westMidlands"]').uncheck().click();
  }

  if (regions.includes('north-west')) {
    cy.get('[name="northWestEngland"]').uncheck().click();
  }
}

function setEmployments(employments) {
  if (isNil(employments)) return;

  if (employments.includes('employed')) {
    cy.get('input[name="employed"]').click();
  }

  if (employments.includes('self-employed')) {
    cy.get('input[name="selfEmployed"]').click();
  }

  if (employments.includes('company-director')) {
    cy.get('input[name="companyDirector"]').click();
  }

  if (employments.includes('contractor')) {
    cy.get('input[name="contractor"]').click();
  }

  if (employments.includes('retired')) {
    cy.get('input[name="retired"]').click();
  }

  if (employments.includes('other')) {
    cy.get('input[name="other"]').click();
  }
}

function setTimeInBusiness(timeInBusiness) {
  if (isNil(timeInBusiness)) return;

  if (!isNil(timeInBusiness.minimum)) {
    cy.get('[id="minimumTimeInBusiness"]').type(timeInBusiness.minimum);
  }
}

function setLoan(loan) {
  if (isNil(loan)) return;

  if (!isNil(loan.loanToValue.minimum)) {
    cy.get('[id="minimumLoanToValue"]').type(loan.loanToValue.minimum);
  }

  if (!isNil(loan.loanToValue.maximum)) {
    cy.get('[id="maximumLoanToValue"]').type(loan.loanToValue.maximum);
  }

  if (!isNil(loan.loanAmount.minimum)) {
    cy.get('[id="minimumBorrowingAmount"]').type(loan.loanAmount.minimum);
  }

  if (!isNil(loan.loanAmount.maximum)) {
    cy.get('[id="maximumBorrowingAmount"]').type(loan.loanAmount.maximum);
  }

  if (!isNil(loan.propertyValue.minimum)) {
    cy.get('[id="minimumPurchasingAmount"]').type(loan.propertyValue.minimum);
  }

  if (!isNil(loan.propertyValue.maximum)) {
    cy.get('[id="maximumPurchasingAmount"]').type(loan.propertyValue.maximum);
  }

  if (!isNil(loan.income.minimum)) {
    cy.get('[id="minimumIncome"]').type(loan.income.minimum);
  }

  if (!isNil(loan.income.maximum)) {
    cy.get('[id="maximumIncome"]').type(loan.income.maximum);
  }

  if (!isNil(loan.loanToIncome.minimum)) {
    cy.get('[id="minimumLoanToIncome"]').type(loan.loanToIncome.minimum);
  }

  if (!isNil(loan.loanToIncome.maximum)) {
    cy.get('[id="maximumLoanToIncome"]').type(loan.loanToIncome.maximum);
  }

  if (!isNil(loan.debtToIncome.minimum)) {
    cy.get('[id="minimumDTI"]').type(loan.debtToIncome.minimum);
  }

  if (!isNil(loan.debtToIncome.maximum)) {
    cy.get('[id="maximumDTI"]').type(loan.debtToIncome.maximum);
  }
}

function setAge(age) {
  if (isNil(age)) return;

  if (!isNil(age.endOfTerm.minimum)) {
    cy.get('[id="minimumAgeEndOfTerm"]').type(age.endOfTerm.minimum);
  }

  if (!isNil(age.endOfTerm.maximum)) {
    cy.get('[id="maximumAgeEndOfTerm"]').type(age.endOfTerm.maximum);
  }

  if (!isNil(age.atApplicant.minimum)) {
    cy.get('[id="minimumAgeApplication"]').type(age.atApplicant.minimum);
  }

  if (!isNil(age.atApplicant.maximum)) {
    cy.get('[id="maximumAgeApplication"]').type(age.atApplicant.maximum);
  }
}

export function fill(props) {
  const {
    caseType,
    reasons,
    remortgage,
    loanTypes,
    ownerShips,
    newBuilds,
    countries,
    regions,
    employments,
    timeInBusiness,
    loan,
    age,
  } = props;

  setCaseType(caseType);
  setReasons(reasons);
  setRemortgage(remortgage);
  setLoanTypes(loanTypes);
  setOwnerships(ownerShips);
  setNewBuilds(newBuilds);
  setCountries(countries);
  setRegions(regions);
  setEmployments(employments);
  setTimeInBusiness(timeInBusiness);
  setLoan(loan);
  setAge(age);
}
