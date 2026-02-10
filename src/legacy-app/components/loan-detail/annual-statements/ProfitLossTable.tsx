import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { ProfitLossYear } from '../../../data/financialStatements';

interface ProfitLossTableProps {
  data: ProfitLossYear[];
  currency: 'lakh' | 'crore';
}

// Helper: Format number in Indian format
const formatAmount = (value: number | null | undefined): string => {
  if (value === null || value === undefined || isNaN(value)) return '0';
  const absValue = Math.abs(value);
  const formatted = absValue.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return value < 0 ? `(${formatted})` : formatted;
};

export default function ProfitLossTable({ data, currency }: ProfitLossTableProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['income', 'expenses', 'tax'])
  );

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  // Sort data by year
  const sortedData = [...data].sort((a, b) => a.year.localeCompare(b.year));
  const years = sortedData.map(d => `FY ${d.year}`);

  if (sortedData.length === 0) {
    return <div className="text-slate-500 text-center p-8">No profit & loss data available</div>;
  }

  const renderSectionHeader = (title: string, sectionKey: string) => {
    const isExpanded = expandedSections.has(sectionKey);
    return (
      <tr className="bg-slate-50/50">
        <td
          className="p-3 font-bold border-b border-slate-100 text-blue-800 cursor-pointer"
          onClick={() => toggleSection(sectionKey)}
        >
          <div className="flex items-center gap-2">
            {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
            {title}
          </div>
        </td>
        {sortedData.map((_, i) => (
          <td key={i} className="border-b border-slate-100" />
        ))}
      </tr>
    );
  };

  const renderRow = (label: string, values: number[], isTotal = false, indent = 0) => (
    <tr className={isTotal ? 'bg-blue-50 font-semibold' : 'hover:bg-slate-50'}>
      <td
        className={`p-3 border-b border-slate-100 ${isTotal ? 'text-slate-800' : 'text-slate-600'}`}
        style={{ paddingLeft: `${12 + indent * 16}px` }}
      >
        {label}
      </td>
      {values.map((val, i) => (
        <td key={i} className={`p-3 text-right border-b border-slate-100 ${isTotal ? 'text-slate-800' : 'text-slate-600'}`}>
          {formatAmount(val)}
        </td>
      ))}
    </tr>
  );

  // Calculate Gross Profit
  const grossProfits = sortedData.map(d => {
    const revenue = d.income.revenueFromOperations;
    const cogs = d.expenses.costOfMaterialsConsumed + d.expenses.purchasesOfStockInTrade + d.expenses.changesInInventories;
    return revenue - cogs;
  });

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-200">
      <div className="px-4 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500">
        <h3 className="text-white font-semibold">Profit & Loss Statement</h3>
        <p className="text-emerald-100 text-xs">All figures in {currency === 'crore' ? '₹ Crores' : '₹ Lakhs'}</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-3 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider border-b border-slate-200 w-1/3">
                Particulars
              </th>
              {years.map((year, index) => (
                <th
                  key={index}
                  className="p-3 text-right text-xs font-semibold text-slate-700 uppercase tracking-wider border-b border-slate-200"
                >
                  {year}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {/* INCOME SECTION */}
            {renderSectionHeader('INCOME', 'income')}
            {expandedSections.has('income') && (
              <>
                {renderRow('Revenue from Operations', sortedData.map(d => d.income.revenueFromOperations), false, 1)}
                {renderRow('Other Income', sortedData.map(d => d.income.otherIncome), false, 1)}
                {renderRow('Total Income', sortedData.map(d => d.income.totalIncome), true, 0)}
              </>
            )}

            {/* EXPENSES SECTION */}
            {renderSectionHeader('EXPENSES', 'expenses')}
            {expandedSections.has('expenses') && (
              <>
                {renderRow('Cost of Materials Consumed', sortedData.map(d => d.expenses.costOfMaterialsConsumed), false, 1)}
                {renderRow('Purchases of Stock-in-Trade', sortedData.map(d => d.expenses.purchasesOfStockInTrade), false, 1)}
                {renderRow('Changes in Inventories', sortedData.map(d => d.expenses.changesInInventories), false, 1)}
                {renderRow('Employee Benefit Expense', sortedData.map(d => d.expenses.employeeBenefitExpense), false, 1)}
                {renderRow('Finance Costs', sortedData.map(d => d.expenses.financeCosts), false, 1)}
                {renderRow('Depreciation & Amortisation', sortedData.map(d => d.expenses.depreciationAndAmortisation), false, 1)}
                {renderRow('Other Expenses', sortedData.map(d => d.expenses.otherExpenses), false, 1)}
                {renderRow('Total Expenses', sortedData.map(d => d.expenses.totalExpenses), true, 0)}
              </>
            )}

            {/* PROFIT CALCULATIONS */}
            {renderRow('Gross Profit', grossProfits, true, 0)}
            {renderRow('Profit Before Exceptional Items & Tax', sortedData.map(d => d.profitBeforeExceptionalItems), true, 0)}
            {renderRow('Exceptional Items', sortedData.map(d => d.exceptionalItems), false, 1)}
            {renderRow('Profit Before Tax', sortedData.map(d => d.profitBeforeTax), true, 0)}

            {/* TAX SECTION */}
            {renderSectionHeader('TAX EXPENSE', 'tax')}
            {expandedSections.has('tax') && (
              <>
                {renderRow('Current Tax', sortedData.map(d => d.taxExpense.currentTax), false, 1)}
                {renderRow('Deferred Tax', sortedData.map(d => d.taxExpense.deferredTax), false, 1)}
                {renderRow('Total Tax Expense', sortedData.map(d => d.taxExpense.totalTaxExpense), true, 0)}
              </>
            )}

            {/* FINAL PROFIT */}
            {renderRow('PROFIT FOR THE YEAR', sortedData.map(d => d.profitForTheYear), true, 0)}

            {/* EARNINGS PER SHARE */}
            <tr className="bg-slate-50/50">
              <td className="p-3 text-sm italic text-slate-600 border-b border-slate-100">
                Earnings Per Equity Share
              </td>
              {sortedData.map((_, i) => (
                <td key={i} className="border-b border-slate-100" />
              ))}
            </tr>
            <tr className="hover:bg-slate-50">
              <td className="p-3 border-b border-slate-100 text-slate-600" style={{ paddingLeft: '28px' }}>
                Basic / Diluted (₹)
              </td>
              {sortedData.map((d, i) => (
                <td key={i} className="p-3 text-right border-b border-slate-100 text-slate-600">
                  {d.earningsPerShare.basic.toFixed(2)} / {d.earningsPerShare.diluted.toFixed(2)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
