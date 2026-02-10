import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { FinancialStatementData } from '../../../data/financialStatements';

interface FinancialTrendAnalysisProps {
  data: FinancialStatementData;
}

// Helper: Format chart tick values
const formatChartTick = (value: number): string => {
  if (value >= 10000) return `${(value / 1000).toFixed(0)}K`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toFixed(0);
};

// Helper: Format tooltip values
const formatTooltipValue = (value: number): string => {
  return value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

export default function FinancialTrendAnalysis({ data }: FinancialTrendAnalysisProps) {
  const years = data.profitAndLoss.map(p => p.year).sort();

  if (years.length === 0) return null;

  // Prepare chart data
  const chartData = years.map(year => {
    const pl = data.profitAndLoss.find(p => p.year === year);
    const bs = data.balanceSheets.find(b => b.year === year);

    if (!pl || !bs) return null;

    const revenue = pl.income.revenueFromOperations;
    const grossProfit = revenue - pl.expenses.costOfMaterialsConsumed - pl.expenses.purchasesOfStockInTrade;
    const netProfit = pl.profitForTheYear;
    const totalExpenses = pl.expenses.totalExpenses;

    const totalAssets = bs.assets.totalAssets;
    const totalEquity = bs.equityAndLiabilities.equity.totalEquity;
    const totalLiabilities = bs.equityAndLiabilities.liabilities.totalLiabilities;

    return {
      year: `FY ${year}`,
      revenue,
      grossProfit,
      netProfit,
      totalExpenses,
      totalAssets,
      totalEquity,
      totalLiabilities,
      npm: revenue > 0 ? ((netProfit / revenue) * 100) : 0,
      gpm: revenue > 0 ? ((grossProfit / revenue) * 100) : 0,
      roe: totalEquity > 0 ? ((netProfit / totalEquity) * 100) : 0,
    };
  }).filter(Boolean);

  const tooltipStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-slate-800 mb-4 pb-2 border-b-2 border-blue-500 flex items-center gap-2">
        <span>Financial Trend Analysis ({chartData.length}-Year Historical Data)</span>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Profitability Trend */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Revenue & Profitability Trend
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis tickFormatter={formatChartTick} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip
                    formatter={(value) => typeof value === 'number' ? formatTooltipValue(value) : value}
                    contentStyle={tooltipStyle}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} iconType="line" />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    name="Revenue"
                  />
                  <Line
                    type="monotone"
                    dataKey="grossProfit"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    name="Gross Profit"
                  />
                  <Line
                    type="monotone"
                    dataKey="netProfit"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                    name="Net Profit"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Assets & Liabilities Composition */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Assets & Liabilities Composition
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis tickFormatter={formatChartTick} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip
                    formatter={(value) => typeof value === 'number' ? formatTooltipValue(value) : value}
                    contentStyle={tooltipStyle}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} iconType="rect" />
                  <Bar dataKey="totalAssets" fill="#3b82f6" name="Total Assets" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="totalEquity" fill="#10b981" name="Total Equity" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="totalLiabilities" fill="#ef4444" name="Total Liabilities" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Revenue vs Expenses */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Revenue vs Expenses
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis tickFormatter={formatChartTick} tick={{ fontSize: 11 }} stroke="#64748b" />
                  <Tooltip
                    formatter={(value) => typeof value === 'number' ? formatTooltipValue(value) : value}
                    contentStyle={tooltipStyle}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} iconType="rect" />
                  <Bar dataKey="revenue" fill="#10b981" name="Revenue" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="totalExpenses" fill="#ef4444" name="Total Expenses" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Profitability Metrics Trend */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 hover:shadow-lg transition-shadow duration-300">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-slate-700 mb-3">
              Profitability Metrics Trend (%)
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    stroke="#64748b"
                    label={{ value: '%', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }}
                  />
                  <Tooltip
                    formatter={(value) => typeof value === 'number' ? `${value.toFixed(2)}%` : value}
                    contentStyle={tooltipStyle}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px' }} iconType="line" />
                  <Line
                    type="monotone"
                    dataKey="gpm"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                    name="Gross Profit Margin %"
                  />
                  <Line
                    type="monotone"
                    dataKey="npm"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                    name="Net Profit Margin %"
                  />
                  <Line
                    type="monotone"
                    dataKey="roe"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                    name="ROE %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
