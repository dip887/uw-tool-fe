// Financial Statement data structures matching PropWriter format

export interface BalanceSheetYear {
  year: string;
  assets: {
    totalAssets: number;
    nonCurrentAssets: {
      totalNonCurrentAssets: number;
      propertyPlantEquipment: number;
      capitalWorkInProgress: number;
      intangibleAssets: number;
      investments: number;
      otherNonCurrentAssets: number;
    };
    currentAssets: {
      totalCurrentAssets: number;
      inventories: number;
      tradeReceivables: number;
      cashAndCashEquivalents: number;
      otherCurrentAssets: number;
      loansAndAdvances: number;
    };
  };
  equityAndLiabilities: {
    totalEquityAndLiabilities: number;
    equity: {
      totalEquity: number;
      equityShareCapital: number;
      reservesAndSurplus: number;
      otherEquity: number;
    };
    liabilities: {
      totalLiabilities: number;
      nonCurrentLiabilities: {
        totalNonCurrentLiabilities: number;
        longTermBorrowings: number;
        deferredTaxLiabilities: number;
        otherNonCurrentLiabilities: number;
      };
      currentLiabilities: {
        totalCurrentLiabilities: number;
        shortTermBorrowings: number;
        tradePayables: number;
        otherCurrentLiabilities: number;
        shortTermProvisions: number;
      };
    };
  };
}

export interface ProfitLossYear {
  year: string;
  income: {
    totalIncome: number;
    revenueFromOperations: number;
    otherIncome: number;
  };
  expenses: {
    totalExpenses: number;
    costOfMaterialsConsumed: number;
    purchasesOfStockInTrade: number;
    changesInInventories: number;
    employeeBenefitExpense: number;
    financeCosts: number;
    depreciationAndAmortisation: number;
    otherExpenses: number;
  };
  profitBeforeExceptionalItems: number;
  exceptionalItems: number;
  profitBeforeTax: number;
  taxExpense: {
    totalTaxExpense: number;
    currentTax: number;
    deferredTax: number;
  };
  profitForTheYear: number;
  earningsPerShare: {
    basic: number;
    diluted: number;
  };
}

export interface CashFlowYear {
  year: string;
  operatingActivities: {
    netCashFromOperating: number;
    profitBeforeTax: number;
    adjustments: number;
    workingCapitalChanges: number;
    taxPaid: number;
  };
  investingActivities: {
    netCashFromInvesting: number;
    purchaseOfAssets: number;
    saleOfAssets: number;
    investments: number;
  };
  financingActivities: {
    netCashFromFinancing: number;
    proceedsFromBorrowings: number;
    repaymentOfBorrowings: number;
    dividendPaid: number;
    interestPaid: number;
  };
  netChangeInCash: number;
  openingCash: number;
  closingCash: number;
}

export interface FinancialStatementData {
  companyName: string;
  currency: 'lakh' | 'crore';
  balanceSheets: BalanceSheetYear[];
  profitAndLoss: ProfitLossYear[];
  cashFlows: CashFlowYear[];
}

// Generate mock financial statements for a company
export function generateFinancialStatements(companyName: string, baseRevenue: number): FinancialStatementData {
  const years = ['2022', '2023', '2024'];
  const growthRates = [1, 1.15, 1.32]; // Compounding growth

  // Scale factor to convert to lakhs
  const scale = baseRevenue / 100000000; // Assuming baseRevenue is in actual numbers

  const balanceSheets: BalanceSheetYear[] = years.map((year, idx) => {
    const growth = growthRates[idx];
    return {
      year,
      assets: {
        totalAssets: Math.round(4500 * scale * growth),
        nonCurrentAssets: {
          totalNonCurrentAssets: Math.round(2800 * scale * growth),
          propertyPlantEquipment: Math.round(2200 * scale * growth),
          capitalWorkInProgress: Math.round(150 * scale * growth),
          intangibleAssets: Math.round(80 * scale * growth),
          investments: Math.round(250 * scale * growth),
          otherNonCurrentAssets: Math.round(120 * scale * growth),
        },
        currentAssets: {
          totalCurrentAssets: Math.round(1700 * scale * growth),
          inventories: Math.round(580 * scale * growth),
          tradeReceivables: Math.round(620 * scale * growth),
          cashAndCashEquivalents: Math.round(280 * scale * growth),
          otherCurrentAssets: Math.round(120 * scale * growth),
          loansAndAdvances: Math.round(100 * scale * growth),
        },
      },
      equityAndLiabilities: {
        totalEquityAndLiabilities: Math.round(4500 * scale * growth),
        equity: {
          totalEquity: Math.round(1800 * scale * growth),
          equityShareCapital: Math.round(200 * scale),
          reservesAndSurplus: Math.round(1500 * scale * growth),
          otherEquity: Math.round(100 * scale * growth),
        },
        liabilities: {
          totalLiabilities: Math.round(2700 * scale * growth),
          nonCurrentLiabilities: {
            totalNonCurrentLiabilities: Math.round(1500 * scale * growth),
            longTermBorrowings: Math.round(1200 * scale * growth),
            deferredTaxLiabilities: Math.round(180 * scale * growth),
            otherNonCurrentLiabilities: Math.round(120 * scale * growth),
          },
          currentLiabilities: {
            totalCurrentLiabilities: Math.round(1200 * scale * growth),
            shortTermBorrowings: Math.round(350 * scale * growth),
            tradePayables: Math.round(520 * scale * growth),
            otherCurrentLiabilities: Math.round(230 * scale * growth),
            shortTermProvisions: Math.round(100 * scale * growth),
          },
        },
      },
    };
  });

  const profitAndLoss: ProfitLossYear[] = years.map((year, idx) => {
    const revenue = Math.round(8500 * scale * growthRates[idx]);
    const operatingMargin = 0.12;

    return {
      year,
      income: {
        totalIncome: revenue + Math.round(85 * scale * growthRates[idx]),
        revenueFromOperations: revenue,
        otherIncome: Math.round(85 * scale * growthRates[idx]),
      },
      expenses: {
        totalExpenses: Math.round(revenue * (1 - operatingMargin)),
        costOfMaterialsConsumed: Math.round(revenue * 0.42),
        purchasesOfStockInTrade: Math.round(revenue * 0.15),
        changesInInventories: Math.round(revenue * 0.02),
        employeeBenefitExpense: Math.round(revenue * 0.12),
        financeCosts: Math.round(revenue * 0.035),
        depreciationAndAmortisation: Math.round(revenue * 0.045),
        otherExpenses: Math.round(revenue * 0.12),
      },
      profitBeforeExceptionalItems: Math.round(revenue * operatingMargin),
      exceptionalItems: 0,
      profitBeforeTax: Math.round(revenue * operatingMargin),
      taxExpense: {
        totalTaxExpense: Math.round(revenue * operatingMargin * 0.25),
        currentTax: Math.round(revenue * operatingMargin * 0.22),
        deferredTax: Math.round(revenue * operatingMargin * 0.03),
      },
      profitForTheYear: Math.round(revenue * operatingMargin * 0.75),
      earningsPerShare: {
        basic: Math.round((revenue * operatingMargin * 0.75) / (20 * scale)) / 10,
        diluted: Math.round((revenue * operatingMargin * 0.75) / (20 * scale)) / 10,
      },
    };
  });

  const cashFlows: CashFlowYear[] = years.map((year, idx) => {
    const netProfit = profitAndLoss[idx].profitForTheYear;

    return {
      year,
      operatingActivities: {
        netCashFromOperating: Math.round(netProfit * 1.4),
        profitBeforeTax: profitAndLoss[idx].profitBeforeTax,
        adjustments: Math.round(netProfit * 0.5),
        workingCapitalChanges: Math.round(netProfit * -0.2),
        taxPaid: Math.round(profitAndLoss[idx].taxExpense.totalTaxExpense * -1),
      },
      investingActivities: {
        netCashFromInvesting: Math.round(netProfit * -0.8),
        purchaseOfAssets: Math.round(netProfit * -1.0),
        saleOfAssets: Math.round(netProfit * 0.1),
        investments: Math.round(netProfit * 0.1),
      },
      financingActivities: {
        netCashFromFinancing: Math.round(netProfit * -0.3),
        proceedsFromBorrowings: Math.round(netProfit * 0.5),
        repaymentOfBorrowings: Math.round(netProfit * -0.4),
        dividendPaid: Math.round(netProfit * -0.2),
        interestPaid: Math.round(netProfit * -0.2),
      },
      netChangeInCash: Math.round(netProfit * 0.3),
      openingCash: idx === 0 ? Math.round(200 * scale) : Math.round(200 * scale + netProfit * 0.3 * idx),
      closingCash: Math.round(200 * scale + netProfit * 0.3 * (idx + 1)),
    };
  });

  return {
    companyName,
    currency: 'lakh',
    balanceSheets,
    profitAndLoss,
    cashFlows,
  };
}

// Pre-generated financial statements for each company
export const financialStatementsMap: Record<string, FinancialStatementData> = {
  '1': generateFinancialStatements('Mehta Industries Pvt Ltd', 852000000),
  '2': generateFinancialStatements('TechnoSoft Solutions Ltd', 420000000),
  '4': generateFinancialStatements('Reddy Pharma Exports', 1850000000),
  '6': generateFinancialStatements('KK Auto Components', 680000000),
  '8': generateFinancialStatements('Gupta Steel Works', 1280000000),
  '10': generateFinancialStatements('Agarwal Constructions', 2450000000),
};

export function getFinancialStatements(loanId: string): FinancialStatementData | undefined {
  return financialStatementsMap[loanId];
}
