import type { FinancialStatementData } from '../../../data/financialStatements';

interface FinancialRatiosTableProps {
  data: FinancialStatementData;
}

// Helper: Safe division
const safeDivision = (numerator: number, denominator: number, defaultValue = 0): number => {
  if (!denominator || denominator === 0) return defaultValue;
  return numerator / denominator;
};

// Helper: Format ratio value
const formatRatio = (value: number, decimals = 2, suffix = ''): string => {
  if (isNaN(value) || !isFinite(value)) return 'N/A';
  return `${value.toFixed(decimals)}${suffix}`;
};

// Helper: Get color class based on ratio health
const getRatioColor = (ratio: string, value: number): string => {
  const goodRatios: Record<string, (v: number) => boolean> = {
    'currentRatio': (v) => v >= 1.5,
    'quickRatio': (v) => v >= 1.0,
    'debtToEquity': (v) => v <= 1.5,
    'debtToAssets': (v) => v <= 0.6,
    'gpm': (v) => v >= 20,
    'npm': (v) => v >= 5,
    'opm': (v) => v >= 10,
    'roa': (v) => v >= 5,
    'roe': (v) => v >= 12,
    'interestCoverage': (v) => v >= 2,
  };

  const check = goodRatios[ratio];
  if (!check) return 'text-slate-700';
  return check(value) ? 'text-emerald-600' : 'text-amber-600';
};

export default function FinancialRatiosTable({ data }: FinancialRatiosTableProps) {
  const years = data.profitAndLoss.map(p => p.year).sort();

  if (years.length === 0) {
    return <div className="text-slate-500 text-center p-8">No financial data available for ratio calculation</div>;
  }

  // Calculate ratios for each year
  const calculateRatios = (year: string) => {
    const pl = data.profitAndLoss.find(p => p.year === year);
    const bs = data.balanceSheets.find(b => b.year === year);
    const yearIndex = years.indexOf(year);
    const prevBs = yearIndex > 0 ? data.balanceSheets.find(b => b.year === years[yearIndex - 1]) : null;

    if (!pl || !bs) return null;

    const revenue = pl.income.revenueFromOperations;
    const netProfit = pl.profitForTheYear;
    const profitBeforeTax = pl.profitBeforeTax;
    const financeCosts = pl.expenses.financeCosts;

    // COGS
    const cogs = pl.expenses.costOfMaterialsConsumed + pl.expenses.purchasesOfStockInTrade + pl.expenses.changesInInventories;
    const grossProfit = revenue - cogs;

    // Operating Income
    const operatingIncome = profitBeforeTax + financeCosts;

    // Balance Sheet values
    const totalAssets = bs.assets.totalAssets;
    const currentAssets = bs.assets.currentAssets.totalCurrentAssets;
    const inventories = bs.assets.currentAssets.inventories;
    const tradeReceivables = bs.assets.currentAssets.tradeReceivables;
    const fixedAssets = bs.assets.nonCurrentAssets.propertyPlantEquipment;

    const totalEquity = bs.equityAndLiabilities.equity.totalEquity;
    const currentLiabilities = bs.equityAndLiabilities.liabilities.currentLiabilities.totalCurrentLiabilities;
    const longTermDebt = bs.equityAndLiabilities.liabilities.nonCurrentLiabilities.longTermBorrowings;
    const shortTermDebt = bs.equityAndLiabilities.liabilities.currentLiabilities.shortTermBorrowings;
    const totalDebt = longTermDebt + shortTermDebt;

    // Averages for turnover ratios
    const prevTotalAssets = prevBs?.assets.totalAssets || totalAssets;
    const prevInventories = prevBs?.assets.currentAssets.inventories || inventories;
    const prevReceivables = prevBs?.assets.currentAssets.tradeReceivables || tradeReceivables;
    const prevFixedAssets = prevBs?.assets.nonCurrentAssets.propertyPlantEquipment || fixedAssets;

    const avgAssets = (totalAssets + prevTotalAssets) / 2;
    const avgInventory = (inventories + prevInventories) / 2;
    const avgReceivables = (tradeReceivables + prevReceivables) / 2;
    const avgFixedAssets = (fixedAssets + prevFixedAssets) / 2;

    return {
      // Profitability
      gpm: safeDivision(grossProfit, revenue) * 100,
      npm: safeDivision(netProfit, revenue) * 100,
      opm: safeDivision(operatingIncome, revenue) * 100,
      roa: safeDivision(netProfit, avgAssets) * 100,
      roe: safeDivision(netProfit, totalEquity) * 100,

      // Liquidity
      currentRatio: safeDivision(currentAssets, currentLiabilities),
      quickRatio: safeDivision(currentAssets - inventories, currentLiabilities),

      // Leverage
      debtToEquity: safeDivision(totalDebt, totalEquity),
      debtToAssets: safeDivision(totalDebt, totalAssets),
      systemDE: safeDivision(currentLiabilities + longTermDebt, totalEquity),

      // Efficiency
      inventoryTurnover: safeDivision(cogs, avgInventory),
      arTurnover: safeDivision(revenue, avgReceivables),
      assetTurnover: safeDivision(revenue, avgAssets),
      fixedAssetTurnover: safeDivision(revenue, avgFixedAssets),

      // Coverage
      interestCoverage: safeDivision(operatingIncome, financeCosts),
      eps: pl.earningsPerShare.basic,
    };
  };

  const ratiosByYear = years.map(year => ({
    year,
    ratios: calculateRatios(year),
  }));

  const ratioCategories = [
    {
      name: 'Profitability Ratios',
      bgColor: 'bg-blue-50/50',
      ratios: [
        { key: 'gpm', label: 'Gross Profit Margin', suffix: '%' },
        { key: 'npm', label: 'Net Profit Margin', suffix: '%' },
        { key: 'opm', label: 'Operating Margin', suffix: '%' },
        { key: 'roa', label: 'Return on Assets (ROA)', suffix: '%' },
        { key: 'roe', label: 'Return on Equity (ROE)', suffix: '%' },
      ],
    },
    {
      name: 'Liquidity Ratios',
      bgColor: 'bg-emerald-50/50',
      ratios: [
        { key: 'currentRatio', label: 'Current Ratio', suffix: 'x' },
        { key: 'quickRatio', label: 'Quick Ratio (Acid-Test)', suffix: 'x' },
      ],
    },
    {
      name: 'Leverage Ratios (Solvency)',
      bgColor: 'bg-amber-50/50',
      ratios: [
        { key: 'debtToEquity', label: 'Debt-to-Equity Ratio (D/E)', suffix: 'x' },
        { key: 'systemDE', label: 'System D/E (TCL+TLTD)/Net Worth', suffix: 'x' },
        { key: 'debtToAssets', label: 'Debt-to-Assets Ratio', suffix: 'x' },
      ],
    },
    {
      name: 'Efficiency Ratios (Activity)',
      bgColor: 'bg-violet-50/50',
      ratios: [
        { key: 'inventoryTurnover', label: 'Inventory Turnover', suffix: 'x' },
        { key: 'arTurnover', label: 'Accounts Receivable Turnover', suffix: 'x' },
        { key: 'assetTurnover', label: 'Asset Turnover Ratio', suffix: 'x' },
        { key: 'fixedAssetTurnover', label: 'Fixed Asset Turnover Ratio', suffix: 'x' },
      ],
    },
    {
      name: 'Coverage & Market Value',
      bgColor: 'bg-rose-50/50',
      ratios: [
        { key: 'interestCoverage', label: 'Interest Coverage Ratio', suffix: 'x' },
        { key: 'eps', label: 'Earnings Per Share (EPS)', suffix: '' },
      ],
    },
  ];

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-200">
      <div className="px-4 py-3 bg-gradient-to-r from-violet-600 to-violet-500">
        <h3 className="text-white font-semibold">Financial Ratios Analysis</h3>
        <p className="text-violet-100 text-xs">Multi-year ratio comparison</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider border-b border-slate-200 w-1/3">
                Ratio Category
              </th>
              {years.map((year, index) => (
                <th
                  key={index}
                  className="p-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider border-b border-slate-200"
                >
                  FY {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ratioCategories.map((category) => (
              <>
                {/* Category Header */}
                <tr key={`cat-${category.name}`} className={category.bgColor}>
                  <td
                    className="p-3 font-semibold border-b border-slate-200 text-blue-800"
                    colSpan={years.length + 1}
                  >
                    {category.name}
                  </td>
                </tr>

                {/* Ratio Rows */}
                {category.ratios.map((ratio) => (
                  <tr key={ratio.key} className="hover:bg-slate-50">
                    <td className="p-3 border-b border-slate-100 text-slate-600">
                      {ratio.label}
                    </td>
                    {ratiosByYear.map((yearData, idx) => {
                      const value = yearData.ratios?.[ratio.key as keyof typeof yearData.ratios];
                      const numValue = typeof value === 'number' ? value : 0;
                      return (
                        <td
                          key={idx}
                          className={`p-3 text-right border-b border-slate-100 font-medium ${getRatioColor(ratio.key, numValue)}`}
                        >
                          {formatRatio(numValue, 2, ratio.suffix)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
