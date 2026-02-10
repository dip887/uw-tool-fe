import { useState, useMemo } from 'react';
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

interface DynamicForecastModelProps {
  data: FinancialStatementData;
}

interface ForecastInputs {
  revenueGrowthRate: number;
  grossMargin: number;
  operatingMargin: number;
  assetTurnover: number;
  taxRate: number;
}

interface YearData {
  year: string;
  revenue: number;
  grossProfit: number;
  operatingIncome: number;
  netProfit: number;
  totalAssets: number;
  isActual: boolean;
}

// Helper: Safe division
const safeDivision = (numerator: number, denominator: number, defaultValue = 0): number => {
  if (!denominator || denominator === 0) return defaultValue;
  return numerator / denominator;
};

// Helper: Format currency
const formatCurrency = (value: number): string => {
  if (isNaN(value)) return 'N/A';
  return value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
};

// Helper: Format chart tick
const formatChartTick = (value: number): string => {
  if (value >= 10000) return `${(value / 1000).toFixed(0)}K`;
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toFixed(0);
};

export default function DynamicForecastModel({ data }: DynamicForecastModelProps) {
  const [forecastYears, setForecastYears] = useState(3);

  // Extract historical data
  const historicalData = useMemo((): YearData[] => {
    const years = data.profitAndLoss.map(p => p.year).sort();

    return years.map(year => {
      const pl = data.profitAndLoss.find(p => p.year === year);
      const bs = data.balanceSheets.find(b => b.year === year);

      if (!pl || !bs) return null;

      const revenue = pl.income.revenueFromOperations;
      const cogs = pl.expenses.costOfMaterialsConsumed + pl.expenses.purchasesOfStockInTrade + pl.expenses.changesInInventories;
      const grossProfit = revenue - cogs;
      const operatingIncome = pl.profitBeforeTax + pl.expenses.financeCosts;
      const netProfit = pl.profitForTheYear;
      const totalAssets = bs.assets.totalAssets;

      return {
        year,
        revenue,
        grossProfit,
        operatingIncome,
        netProfit,
        totalAssets,
        isActual: true,
      };
    }).filter(Boolean) as YearData[];
  }, [data]);

  // Calculate initial inputs from base data
  const baseData = historicalData[historicalData.length - 1];

  const calculatedInputs = useMemo((): ForecastInputs => {
    if (!baseData || baseData.revenue <= 0) {
      return {
        revenueGrowthRate: 15.0,
        grossMargin: 20.0,
        operatingMargin: 10.0,
        assetTurnover: 1.5,
        taxRate: 25.0,
      };
    }

    const prevData = historicalData[historicalData.length - 2];
    const revenueGrowth = prevData
      ? ((baseData.revenue - prevData.revenue) / prevData.revenue) * 100
      : 15.0;

    return {
      revenueGrowthRate: Math.max(0, Math.min(50, revenueGrowth)),
      grossMargin: safeDivision(baseData.grossProfit, baseData.revenue) * 100,
      operatingMargin: safeDivision(baseData.operatingIncome, baseData.revenue) * 100,
      assetTurnover: safeDivision(baseData.revenue, baseData.totalAssets, 1.5),
      taxRate: 25.0,
    };
  }, [baseData, historicalData]);

  const [inputs, setInputs] = useState<ForecastInputs>(calculatedInputs);

  // Generate forecast data
  const forecastData = useMemo((): YearData[] => {
    if (!baseData) return historicalData;

    const forecast: YearData[] = [...historicalData];
    let lastRevenue = baseData.revenue;
    const baseYearInt = parseInt(baseData.year);

    for (let i = 1; i <= forecastYears; i++) {
      const forecastYear = (baseYearInt + i).toString();
      const revenue = lastRevenue * (1 + inputs.revenueGrowthRate / 100);
      const grossProfit = revenue * (inputs.grossMargin / 100);
      const operatingIncome = revenue * (inputs.operatingMargin / 100);
      const totalAssets = safeDivision(revenue, inputs.assetTurnover, 0);
      const taxExpense = operatingIncome * (inputs.taxRate / 100);
      const netProfit = operatingIncome - taxExpense;

      forecast.push({
        year: forecastYear,
        revenue,
        grossProfit,
        operatingIncome,
        netProfit,
        totalAssets,
        isActual: false,
      });

      lastRevenue = revenue;
    }

    return forecast;
  }, [historicalData, baseData, forecastYears, inputs]);

  // Chart data with year labels
  const chartData = forecastData.map(d => ({
    ...d,
    year: `FY ${d.year}`,
  }));

  const tooltipStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  };

  const currencyLabel = data.currency === 'crore' ? '₹ Crores' : '₹ Lakhs';

  if (!baseData) {
    return (
      <div className="text-center py-8 text-slate-500">
        No financial data available for forecasting.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 bg-gradient-to-r from-slate-700 to-slate-600 flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold">Dynamic Forecast Model</h3>
            <p className="text-slate-300 text-xs">{data.companyName} | {currencyLabel}</p>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-300">
            <span>Historical: {historicalData.length}Y</span>
            <span>|</span>
            <span>Forecast: {forecastYears}Y</span>
          </div>
        </div>

        {/* Forecast Parameters */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
              Forecast Parameters
            </h4>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500">Forecast Years:</span>
              <input
                type="range"
                min="1"
                max="5"
                value={forecastYears}
                onChange={(e) => setForecastYears(parseInt(e.target.value))}
                className="w-20 h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <span className="text-sm font-semibold text-blue-600 w-8">{forecastYears}Y</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Revenue Growth Rate */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all">
              <label className="block text-xs font-medium text-slate-500 mb-1">Revenue Growth</label>
              <div className="text-xl font-semibold text-blue-600 mb-2">{inputs.revenueGrowthRate.toFixed(1)}%</div>
              <input
                type="range"
                min="-20"
                max="50"
                step="0.5"
                value={inputs.revenueGrowthRate}
                onChange={(e) => setInputs({ ...inputs, revenueGrowthRate: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Gross Margin */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 hover:border-emerald-300 hover:shadow-sm transition-all">
              <label className="block text-xs font-medium text-slate-500 mb-1">Gross Margin</label>
              <div className="text-xl font-semibold text-emerald-600 mb-2">{inputs.grossMargin.toFixed(1)}%</div>
              <input
                type="range"
                min="0"
                max="100"
                step="0.5"
                value={inputs.grossMargin}
                onChange={(e) => setInputs({ ...inputs, grossMargin: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Operating Margin */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 hover:border-violet-300 hover:shadow-sm transition-all">
              <label className="block text-xs font-medium text-slate-500 mb-1">Operating Margin</label>
              <div className="text-xl font-semibold text-violet-600 mb-2">{inputs.operatingMargin.toFixed(1)}%</div>
              <input
                type="range"
                min="0"
                max="50"
                step="0.5"
                value={inputs.operatingMargin}
                onChange={(e) => setInputs({ ...inputs, operatingMargin: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-violet-500"
              />
            </div>

            {/* Asset Turnover */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 hover:border-amber-300 hover:shadow-sm transition-all">
              <label className="block text-xs font-medium text-slate-500 mb-1">Asset Turnover</label>
              <div className="text-xl font-semibold text-amber-600 mb-2">{inputs.assetTurnover.toFixed(2)}x</div>
              <input
                type="range"
                min="0.1"
                max="5"
                step="0.1"
                value={inputs.assetTurnover}
                onChange={(e) => setInputs({ ...inputs, assetTurnover: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Tax Rate */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 hover:border-red-300 hover:shadow-sm transition-all">
              <label className="block text-xs font-medium text-slate-500 mb-1">Tax Rate</label>
              <div className="text-xl font-semibold text-red-600 mb-2">{inputs.taxRate.toFixed(1)}%</div>
              <input
                type="range"
                min="0"
                max="50"
                step="0.5"
                value={inputs.taxRate}
                onChange={(e) => setInputs({ ...inputs, taxRate: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Profitability Chart */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4">
          <h4 className="text-sm font-semibold text-slate-700 mb-3">Revenue & Profitability</h4>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tickFormatter={formatChartTick} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip
                  formatter={(value) => typeof value === 'number' ? formatCurrency(value) : value}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} iconType="line" />
                <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} name="Revenue" />
                <Line type="monotone" dataKey="grossProfit" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 4 }} name="Gross Profit" />
                <Line type="monotone" dataKey="netProfit" stroke="#f59e0b" strokeWidth={3} dot={{ fill: '#f59e0b', r: 4 }} name="Net Profit" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Total Assets Chart */}
        <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4">
          <h4 className="text-sm font-semibold text-slate-700 mb-3">Total Assets</h4>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis tickFormatter={formatChartTick} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip
                  formatter={(value) => typeof value === 'number' ? formatCurrency(value) : value}
                  contentStyle={tooltipStyle}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} iconType="rect" />
                <Bar dataKey="totalAssets" fill="#3b82f6" name="Total Assets" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Forecast Table */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
        <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
          <h4 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">Detailed Forecast</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
                <th className="px-4 py-3 text-left text-sm font-semibold">Year</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Revenue</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Gross Profit</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Operating Income</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Net Profit</th>
                <th className="px-4 py-3 text-right text-sm font-semibold">Total Assets</th>
                <th className="px-4 py-3 text-center text-sm font-semibold">Type</th>
              </tr>
            </thead>
            <tbody>
              {forecastData.map((row, index) => (
                <tr
                  key={index}
                  className={`${row.isActual ? 'bg-white hover:bg-slate-50' : 'bg-blue-50 hover:bg-blue-100'} border-b border-slate-200 transition-colors`}
                >
                  <td className="px-4 py-3 text-sm font-medium text-slate-900">FY {row.year}</td>
                  <td className="px-4 py-3 text-sm text-right text-slate-700">{formatCurrency(row.revenue)}</td>
                  <td className="px-4 py-3 text-sm text-right text-slate-700">{formatCurrency(row.grossProfit)}</td>
                  <td className="px-4 py-3 text-sm text-right text-slate-700">{formatCurrency(row.operatingIncome)}</td>
                  <td className="px-4 py-3 text-sm text-right text-slate-700">{formatCurrency(row.netProfit)}</td>
                  <td className="px-4 py-3 text-sm text-right text-slate-700">{formatCurrency(row.totalAssets)}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.isActual ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {row.isActual ? 'Actual' : 'Forecast'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
