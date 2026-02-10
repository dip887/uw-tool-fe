import { TrendingUp, TrendingDown } from 'lucide-react';
import type { FinancialStatementData } from '../../../data/financialStatements';

interface KeyMetricsSectionProps {
  data: FinancialStatementData;
}

// Helper: Format currency in Indian format
const formatCurrency = (value: number): string => {
  if (!value || isNaN(value)) return 'N/A';
  return value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

// Helper: Calculate percentage change
const calculateChange = (current: number, previous: number) => {
  if (!current || !previous) return { text: 'N/A', isPositive: true, value: 0 };
  const change = ((current - previous) / previous) * 100;
  return {
    text: `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`,
    isPositive: change >= 0,
    value: change,
  };
};

export default function KeyMetricsSection({ data }: KeyMetricsSectionProps) {
  const years = data.profitAndLoss.map(p => p.year).sort((a, b) => b.localeCompare(a));

  if (years.length < 2) return null;

  const currentYear = years[0];
  const previousYear = years[1];

  const currentPL = data.profitAndLoss.find(p => p.year === currentYear);
  const previousPL = data.profitAndLoss.find(p => p.year === previousYear);
  const currentBS = data.balanceSheets.find(b => b.year === currentYear);
  const previousBS = data.balanceSheets.find(b => b.year === previousYear);

  if (!currentPL || !previousPL || !currentBS || !previousBS) return null;

  // Calculate metrics
  const currentRevenue = currentPL.income.revenueFromOperations;
  const previousRevenue = previousPL.income.revenueFromOperations;

  const currentNetProfit = currentPL.profitForTheYear;
  const previousNetProfit = previousPL.profitForTheYear;

  const currentTotalAssets = currentBS.assets.totalAssets;
  const previousTotalAssets = previousBS.assets.totalAssets;

  const currentNPM = (currentNetProfit / currentRevenue) * 100;
  const previousNPM = (previousNetProfit / previousRevenue) * 100;

  const currentROE = (currentNetProfit / currentBS.equityAndLiabilities.equity.totalEquity) * 100;

  const currentRatio = currentBS.assets.currentAssets.totalCurrentAssets /
    currentBS.equityAndLiabilities.liabilities.currentLiabilities.totalCurrentLiabilities;

  const metrics = [
    {
      title: 'Revenue',
      value: formatCurrency(currentRevenue),
      unit: data.currency === 'crore' ? 'Cr' : 'L',
      change: calculateChange(currentRevenue, previousRevenue),
      color: 'blue',
    },
    {
      title: 'Net Profit',
      value: formatCurrency(currentNetProfit),
      unit: data.currency === 'crore' ? 'Cr' : 'L',
      change: calculateChange(currentNetProfit, previousNetProfit),
      color: 'emerald',
    },
    {
      title: 'Total Assets',
      value: formatCurrency(currentTotalAssets),
      unit: data.currency === 'crore' ? 'Cr' : 'L',
      change: calculateChange(currentTotalAssets, previousTotalAssets),
      color: 'violet',
    },
    {
      title: 'Net Profit Margin',
      value: currentNPM.toFixed(1),
      unit: '%',
      change: calculateChange(currentNPM, previousNPM),
      color: 'amber',
    },
    {
      title: 'Return on Equity',
      value: currentROE.toFixed(1),
      unit: '%',
      change: { text: 'Performance', isPositive: true, value: 0 },
      color: 'rose',
    },
    {
      title: 'Current Ratio',
      value: currentRatio.toFixed(2),
      unit: 'x',
      change: { text: 'Liquidity', isPositive: currentRatio >= 1.5, value: 0 },
      color: 'cyan',
    },
  ];

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-slate-800 mb-4 pb-2 border-b-2 border-blue-500 flex items-center gap-2">
        <span>Key Financial Metrics - FY {currentYear}</span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br from-white to-${metric.color}-50 p-4 rounded-xl border-l-4 border-${metric.color}-500 hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                {metric.title}
              </h3>
            </div>
            <div className="text-2xl font-bold text-slate-800 mb-1">
              {metric.value}
              <span className="text-sm font-normal text-slate-500 ml-1">{metric.unit}</span>
            </div>
            <div className={`text-xs font-medium flex items-center gap-1 ${
              metric.change.isPositive ? 'text-emerald-600' : 'text-red-600'
            }`}>
              {metric.change.value !== 0 && (
                metric.change.isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />
              )}
              {metric.change.text}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
