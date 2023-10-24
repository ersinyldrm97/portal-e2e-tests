import * as config from './config';
import createSandbox from './stubs/create-sandbox';

describe('creating a sandbox product', () => {
  it('should create a valid sandbox product', () => {
    const {
      auth: { email, password },
      sandbox: { lenderName },
    } = config;

    createSandbox(
      {
        email,
        password,
      },
      lenderName,
      {
        profileName: 'profile-name',
        timePeriod: {
          // standard: 'last-month',
          custom: {
            timePeriodFrom: '2023-02-01',
            timePeriodTo: '2023-02-02',
          },
        },
        productRanking: {
          // productRankingWithin: 'all',
          // productRankingBy: 'initial-rate',
          // productRankingFor: 'fixed-10-year-plus',
        },
        targetAudience: {
          directlyAuthorised: true,
          appointedRepresentative: true,
          networks: [],
          clubs: [],
        },
        marketSegment: {
          caseType: 'residential',
          reasons: null,
          remortgage: null,
          loanTypes: null,
          ownerShips: null,
          newBuilds: null,
          countries: null,
          regions: null,
          employments: null,
          timeInBusiness: {
            // minimum: 25,
          },
          loan: {
            loanToValue: {
              maximum: null,
              minimum: null,
            },
            loanAmount: {
              minimum: null,
              maximum: null,
            },
            propertyValue: {
              minimum: null,
              maximum: null,
            },
            income: {
              minimum: null,
              maximum: null,
            },
            loanToIncome: {
              minimum: null,
              maximum: null,
            },
            debtToIncome: {
              minimum: null,
              maximum: null,
            },
          },
          age: {
            endOfTerm: {
              minimum: null,
              maximum: null,
            },
            atApplicant: {
              minimum: null,
              maximum: null,
            },
          },
        },
        eligibilityRules: {
          // loanToValueRanges: {
          //   base: [
          //     {
          //       maximumLoanToValue: 95,
          //       maximumLoanAmount: 500000,
          //     },
          //     {
          //       maximumLoanToValue: 90,
          //       maximumLoanAmount: 750000,
          //     },
          //     {
          //       maximumLoanToValue: 85,
          //       maximumLoanAmount: 1500000,
          //     },
          //     {
          //       maximumLoanToValue: 75,
          //       maximumLoanAmount: 5000000,
          //     },
          //   ],
          //   interestOnly: [
          //     {
          //       maximumLoanToValue: 60,
          //       maximumLoanAmount: 1999999,
          //     },
          //   ],
          //   remortgage: {
          //     capitalRaising: [
          //       {
          //         maximumLoanToValue: 90,
          //         maximumLoanAmount: 500000,
          //       },
          //       {
          //         maximumLoanToValue: 85,
          //         maximumLoanAmount: 750000,
          //       },
          //       {
          //         maximumLoanToValue: 80,
          //         maximumLoanAmount: 1000000,
          //       },
          //       {
          //         maximumLoanToValue: 75,
          //         maximumLoanAmount: 1999999,
          //       },
          //     ],
          //     likeForLike: [
          //       {
          //         maximumLoanToValue: 95,
          //         maximumLoanAmount: 500000,
          //       },
          //       {
          //         maximumLoanToValue: 85,
          //         maximumLoanAmount: 750000,
          //       },
          //       {
          //         maximumLoanToValue: 80,
          //         maximumLoanAmount: 1000000,
          //       },
          //       {
          //         maximumLoanToValue: 75,
          //         maximumLoanAmount: 1999999,
          //       },
          //     ],
          //     debtConsolidation: [
          //       {
          //         maximumLoanToValue: 80,
          //         maximumLoanAmount: 1000000,
          //       },
          //       {
          //         maximumLoanToValue: 75,
          //         maximumLoanAmount: 1999999,
          //       },
          //     ],
          //   },
          //   newBuilds: {
          //     flats: [
          //       {
          //         maximumLoanToValue: 75,
          //         maximumLoanAmount: 1999999,
          //       },
          //     ],
          //     houses: [
          //       {
          //         maximumLoanToValue: 85,
          //         maximumLoanAmount: 750000,
          //       },
          //       {
          //         maximumLoanToValue: 80,
          //         maximumLoanAmount: 1999999,
          //       },
          //     ],
          //   },
          //   firstTimeBuyer: [
          //     {
          //       maximumLoanToValue: 95,
          //       maximumLoanAmount: 1999999,
          //     },
          //   ],
          //   flatsExcludingNewBuilds: [
          //     {
          //       maximumLoanToValue: 85,
          //       maximumLoanAmount: 1999999,
          //     },
          //   ],
          //   additionalHomes: [
          //     {
          //       maximumLoanToValue: 85,
          //       maximumLoanAmount: 1999999,
          //     },
          //   ],
          // },
          loan: {
            minimumLoan: null,
            maximumLoan: null,
            maximumLoanForFlat: null,
            maximumLoanForSharedOwnership: null,
            maximumLoanAmountForInterestOnly: null,
            minimumEquityForInterestOnly: null,
            minimumTerm: null,
            maximumTerm: null,
            maximumTermInterestOnly: null,
          },
          income: {
            minimumIncome: null,
            minimumIncomeForInterestOnlyJoint: null,
            minimumIncomeForInterestOnlySingle: null,
            itContractorMinimumIncome: null,
          },
          employments: null,
          paymentTypes: null,
          ownerships: null,
          age: {
            minimum: null,
            maximum: null,
          },
          property: {
            propertyStyles: null,
            minimumLeaseholdStartOfMortgage: null,
            maximumLeaseholdEndOfMortgage: null,
            minimumPropertyValue: null,
            maximumPropertyValue: null,
          },
          countries: null,
        },
        affordabilityRules: {
          guaranteedIncome: {
            typeOfIncome: null,
            increaseOrDecrease: null,
          },
          nonGuaranteedIncome: {
            typeOfIncome: null,
            increaseOrDecrease: null,
          },
          loanToincome: 0,
        },
        productDesign: {
          productName: '10 Year 4.34% Fixed - Purchase max 60% LTV',
          code: 174870,
          reversionRate: 6.49,
          initialRate: 5.09,
          type: [
            {
              fixed: true,
              tracker: false,
              variable: false,
              discount: false,
              initialTerm: 120,
              productAvailability: 'intermediary',
            },
          ],
          fees: {
            redemptionAdminFee: 65,
            applicationFee: 0,
            lenderConveyancingFee: 129.75,
            arrangementFee: 999,
            valuationFee: 0,
          },
          productTerms: {
            purchases: true,
            remortgages: false,
            productTransfer: false,
            firstTimeBuyer: true,
            sharedOwnership: true,
            sharedEquity: false,
            helpToBuy: false,
            allowOffSet: false,
            portable: false,
            overpay: false,
            underpay: false,
            familyAssistedMortgage: false,
            retirementInterestOnlyMortgage: false,
            greenMortgage: false,
          },
          loanToValue: {
            minimum: 0,
            maximum: 60,
          },
          loan: {
            minimum: 120000,
            maximum: 500000,
          },
        },
        research: {
          // productRankingWithin: 'all',
          // productRankingBy: 'initial-rate',
          // productRankingFor: 'fixed-10-year-plus',
        },
      },
    );
  });
});
