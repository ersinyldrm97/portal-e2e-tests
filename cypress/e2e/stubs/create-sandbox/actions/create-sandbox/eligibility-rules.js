import _, { isNil } from 'lodash';

function setLoanToValueRanges(ranges) {
  if (isNil(ranges)) return;

  const {
    base,
    interestOnly,
    remortgage,
    newBuilds,
    firstTimeBuyer,
    flatsExcludingNewBuilds,
    additionalHomes,
  } = ranges;

  cleanAllLoanToValueRanges();
  setDefaultLoanToValueRanges(base);
  setInterestOnlyLoanToValueRanges(interestOnly);
  setRemortgageLoanToValueRanges(remortgage);
  setNewBuildLoanToValueRanges(newBuilds);
  setFirstTimeBuyerLoanToValueRanges(firstTimeBuyer);
  setFlatsExcludingNewBuildsLoanToValueRanges(flatsExcludingNewBuilds);
  setAdditionalHomesLoanToValueRanges(additionalHomes);
}

function cleanAllLoanToValueRanges() {
  cy.get('[data-icon="minus-circle"]').click({ multiple: true, force: true });
}

function setDefaultLoanToValueRanges(ranges) {
  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(3)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="regularRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="regularRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setInterestOnlyLoanToValueRanges(ranges) {
  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(5)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="interestOnlyRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="interestOnlyRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setRemortgageLoanToValueRanges(ranges) {
  if (isNil(ranges)) return;

  const { capitalRaising, likeForLike, debtConsolidation } = ranges;

  setRemortgageCapitalRaising(capitalRaising);
  setRemortgageLikeForLike(likeForLike);
  setRemortgageDebtConsolidation(debtConsolidation);
}

function setRemortgageCapitalRaising(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(7)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="remortgageCapitalRaisingRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="remortgageCapitalRaisingRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setRemortgageLikeForLike(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(9)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="remortgageLikeForLikeRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="remortgageLikeForLikeRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setRemortgageDebtConsolidation(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(11)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="remortgageDebtConsolidationRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="remortgageDebtConsolidationRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setNewBuildLoanToValueRanges(ranges) {
  if (isNil(ranges)) return;

  const { flats, houses } = ranges;

  setNewBuildFlats(flats);
  setNewBuildHouses(houses);
}

function setNewBuildFlats(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(13)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="newBuildFlatsRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="newBuildFlatsRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setNewBuildHouses(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(15)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="newBuildHousesRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="newBuildHousesRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setFirstTimeBuyerLoanToValueRanges(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(17)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="firstTimeBuyerLoanToValueRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="firstTimeBuyerLoanToValueRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setFlatsExcludingNewBuildsLoanToValueRanges(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(19)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(
        `[id="secondHandFlatsAndMaisonettesLoanToValueRanges.${i}.maximum"]`,
      )
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(
        `[id="secondHandFlatsAndMaisonettesLoanToValueRanges.${i}.loanMaximum"]`,
      )
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setAdditionalHomesLoanToValueRanges(ranges) {
  if (isNil(ranges)) return;

  _.times(ranges.length, () => {
    cy.get('[name="ranges"] > :nth-child(21)').click();
  });

  ranges.forEach(({ maximumLoanAmount, maximumLoanToValue }, i) => {
    if (!isNil(maximumLoanToValue)) {
      cy.get(`[id="secondHomeLoanToValueRanges.${i}.maximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanToValue);
    }

    if (!isNil(maximumLoanAmount)) {
      cy.get(`[id="secondHomeLoanToValueRanges.${i}.loanMaximum"]`)
        .type('{selectall}{backspace}')
        .type(maximumLoanAmount);
    }
  });
}

function setOwnerships(ownerships) {
  if (isNil(ownerships)) return;

  if (ownerships.includes('help-to-buy')) {
    cy.get('[name="helpToBuy"]').uncheck().click();
  }

  if (ownerships.includes('shared-ownership')) {
    cy.get('[name="sharedOwnership"]').uncheck().click();
  }

  if (ownerships.includes('joint-borrowers-sole-proprietor')) {
    cy.get('[name="jointBorrowersSoleProprietor"]').uncheck().click();
  }
}

function setAge(age) {
  if (isNil(age)) return;

  const { minimum, maximum } = age;

  if (!isNil(minimum)) {
    cy.get('[id="minimumAgeTerm"]')
      .type('{selectall}{backspace}')
      .type(minimum);
  }

  if (!isNil(maximum)) {
    cy.get('[id="maximumAgeTerm"]')
      .type('{selectall}{backspace}')
      .type(maximum);
  }
}

function setProperties(property) {
  const {
    propertyStyles,
    minimumLeaseholdStartOfMortgage,
    maximumLeaseholdEndOfMortgage,
    minimumPropertyValue,
    maximumPropertyValue,
  } = property;

  if (isNil(property)) return;
  if (isNil(propertyStyles)) return;

  if (propertyStyles.includes('new-builds')) {
    cy.get('[name="newBuilds').uncheck().click();
  }

  if (propertyStyles.includes('flats-or-maisonettes')) {
    cy.get('[name="flatsOrMaisonettes').uncheck().click();
  }

  if (!isNil(minimumLeaseholdStartOfMortgage)) {
    cy.get('[id="minimumLeaseholdStartOfMortgage"]')
      .type('{selectall}{backspace}')
      .type(minimumLeaseholdStartOfMortgage);
  }

  if (!isNil(maximumLeaseholdEndOfMortgage)) {
    cy.get('[id="maximumLeaseholdEndOfMortgage"]')
      .type('{selectall}{backspace}')
      .type(maximumLeaseholdEndOfMortgage);
  }

  if (!isNil(minimumPropertyValue)) {
    cy.get('[id="minimumPropertyValue"]')
      .type('{selectall}{backspace}')
      .type(minimumPropertyValue);
  }

  if (!isNil(maximumPropertyValue)) {
    cy.get('[id="maximumPropertyValue"]')
      .type('{selectall}{backspace}')
      .type(maximumPropertyValue);
  }
}

function setCountries(countries) {
  if (isNil(countries)) return;

  if (countries.includes('england')) {
    cy.get('[name="england"]').uncheck().click();
  }

  if (countries.includes('wales')) {
    cy.get('[name="wales"]').uncheck().click();
  }

  if (countries.includes('scotland')) {
    cy.get('[name="scotland"]').uncheck().click();
  }

  if (countries.includes('northern-ireland')) {
    cy.get('[name="northernIreland"]').uncheck().click();
  }
}

function setIncome(income) {
  const {
    minimumIncome,
    minimumIncomeForInterestOnlyJoint,
    minimumIncomeForInterestOnlySingle,
    itContractorMinimumIncome,
  } = income;

  if (isNil(income)) return;

  if (!isNil(minimumIncome)) {
    cy.get('[id="minimumIncome"]')
      .type('{selectall}{backspace}')
      .type(minimumIncome);
  }

  if (!isNil(minimumIncomeForInterestOnlyJoint)) {
    cy.get('[id="minimumIncomeForInterestOnlyJoint"]')
      .type('{selectall}{backspace}')
      .type(minimumIncomeForInterestOnlyJoint);
  }

  if (!isNil(minimumIncomeForInterestOnlySingle)) {
    cy.get('[id="minimumIncomeForInterestOnlySingle"]')
      .type('{selectall}{backspace}')
      .type(minimumIncomeForInterestOnlySingle);
  }

  if (!isNil(itContractorMinimumIncome)) {
    cy.get('[id="itContractorMinimumIncome"]')
      .type('{selectall}{backspace}')
      .type(itContractorMinimumIncome);
  }
}

function setLoan(loan) {
  const {
    minimumLoan,
    maximumLoan,
    maximumLoanForFlat,
    maximumLoanForSharedOwnership,
    maximumLoanAmountForInterestOnly,
    minimumEquityForInterestOnly,
    minimumTerm,
    maximumTerm,
    maximumTermInterestOnly,
  } = loan;

  if (isNil(loan)) return;

  if (!isNil(minimumLoan)) {
    cy.get('[id="minimumLoan"]')
      .type('{selectall}{backspace}')
      .type(minimumLoan);
  }

  if (!isNil(maximumLoan)) {
    cy.get('[id="maximumLoan"]')
      .type('{selectall}{backspace}')
      .type(maximumLoan);
  }

  if (!isNil(maximumLoanForFlat)) {
    cy.get('[id="maximumLoanForFlat"]')
      .type('{selectall}{backspace}')
      .type(maximumLoanForFlat);
  }

  if (!isNil(maximumLoanForSharedOwnership)) {
    cy.get('[id="maximumLoanForSharedOwnership"]')
      .type('{selectall}{backspace}')
      .type(maximumLoanForSharedOwnership);
  }

  if (!isNil(maximumLoanAmountForInterestOnly)) {
    cy.get('[id="maximumLoanAmountForInterestOnly"]')
      .type('{selectall}{backspace}')
      .type(maximumLoanAmountForInterestOnly);
  }

  if (!isNil(minimumEquityForInterestOnly)) {
    cy.get('[id="minimumEquityForInterestOnly"]')
      .type('{selectall}{backspace}')
      .type(minimumEquityForInterestOnly);
  }

  if (!isNil(minimumTerm)) {
    cy.get('[id="minimumTerm"]')
      .type('{selectall}{backspace}')
      .type(minimumTerm);
  }

  if (!isNil(maximumTerm)) {
    cy.get('[id="maximumTerm"]')
      .type('{selectall}{backspace}')
      .type(maximumTerm);
  }

  if (!isNil(maximumTermInterestOnly)) {
    cy.get('[id="maximumTermInterestOnly"]')
      .type('{selectall}{backspace}')
      .type(maximumTermInterestOnly);
  }
}

function setEmployments(employments) {
  if (isNil(employments)) return;

  if (employments.includes('it-contractor')) {
    cy.get('[name="itContractor"]').uncheck().click();
  }

  if (employments.includes('umbrella-contractor')) {
    cy.get('[name="umbrellaContractor"]').uncheck().click();
  }

  if (employments.includes('cis-contractor')) {
    cy.get('[name="cisContractor"]').uncheck().click();
  }
}

function setPaymentTypes(paymentTypes) {
  if (isNil(paymentTypes)) return;

  if (paymentTypes.includes('repayment')) {
    cy.get('[name="repayment"]').uncheck().click();
  }

  if (paymentTypes.includes('interest-only')) {
    cy.get('[name="interestOnly"]').uncheck().click();
  }

  if (paymentTypes.includes('part-and-part')) {
    cy.get('[name="partAndPart"]').uncheck().click();
  }
}

export function fill(props) {
  const {
    loanToValueRanges,
    ownerships,
    age,
    property,
    countries,
    income,
    loan,
    employments,
    paymentTypes,
  } = props;

  cy.wait(500);

  setLoanToValueRanges(loanToValueRanges);
  setOwnerships(ownerships);
  setAge(age);
  setProperties(property);
  setCountries(countries);
  setIncome(income);
  setLoan(loan);
  setEmployments(employments);
  setPaymentTypes(paymentTypes);
}
