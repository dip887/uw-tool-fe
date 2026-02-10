import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { BalanceSheetYear } from '../../../data/financialStatements';

interface BalanceSheetTableProps {
  data: BalanceSheetYear[];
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

export default function BalanceSheetTable({ data, currency }: BalanceSheetTableProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['assets', 'equity-liabilities'])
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
    return <div className="text-slate-500 text-center p-8">No balance sheet data available</div>;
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

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md border border-slate-200">
      <div className="px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-500">
        <h3 className="text-white font-semibold">Balance Sheet</h3>
        <p className="text-blue-100 text-xs">All figures in {currency === 'crore' ? '₹ Crores' : '₹ Lakhs'}</p>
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
            {/* ASSETS SECTION */}
            {renderSectionHeader('ASSETS', 'assets')}
            {expandedSections.has('assets') && (
              <>
                {/* Non-Current Assets */}
                <tr className="bg-slate-50/30">
                  <td className="p-2 pl-6 text-sm font-medium text-slate-700 border-b border-slate-100" colSpan={years.length + 1}>
                    Non-Current Assets
                  </td>
                </tr>
                {renderRow('Property, Plant & Equipment', sortedData.map(d => d.assets.nonCurrentAssets.propertyPlantEquipment), false, 2)}
                {renderRow('Capital Work in Progress', sortedData.map(d => d.assets.nonCurrentAssets.capitalWorkInProgress), false, 2)}
                {renderRow('Intangible Assets', sortedData.map(d => d.assets.nonCurrentAssets.intangibleAssets), false, 2)}
                {renderRow('Investments', sortedData.map(d => d.assets.nonCurrentAssets.investments), false, 2)}
                {renderRow('Other Non-Current Assets', sortedData.map(d => d.assets.nonCurrentAssets.otherNonCurrentAssets), false, 2)}
                {renderRow('Total Non-Current Assets', sortedData.map(d => d.assets.nonCurrentAssets.totalNonCurrentAssets), true, 1)}

                {/* Current Assets */}
                <tr className="bg-slate-50/30">
                  <td className="p-2 pl-6 text-sm font-medium text-slate-700 border-b border-slate-100" colSpan={years.length + 1}>
                    Current Assets
                  </td>
                </tr>
                {renderRow('Inventories', sortedData.map(d => d.assets.currentAssets.inventories), false, 2)}
                {renderRow('Trade Receivables', sortedData.map(d => d.assets.currentAssets.tradeReceivables), false, 2)}
                {renderRow('Cash & Cash Equivalents', sortedData.map(d => d.assets.currentAssets.cashAndCashEquivalents), false, 2)}
                {renderRow('Loans & Advances', sortedData.map(d => d.assets.currentAssets.loansAndAdvances), false, 2)}
                {renderRow('Other Current Assets', sortedData.map(d => d.assets.currentAssets.otherCurrentAssets), false, 2)}
                {renderRow('Total Current Assets', sortedData.map(d => d.assets.currentAssets.totalCurrentAssets), true, 1)}

                {renderRow('TOTAL ASSETS', sortedData.map(d => d.assets.totalAssets), true, 0)}
              </>
            )}

            {/* EQUITY & LIABILITIES SECTION */}
            {renderSectionHeader('EQUITY & LIABILITIES', 'equity-liabilities')}
            {expandedSections.has('equity-liabilities') && (
              <>
                {/* Equity */}
                <tr className="bg-slate-50/30">
                  <td className="p-2 pl-6 text-sm font-medium text-slate-700 border-b border-slate-100" colSpan={years.length + 1}>
                    Equity
                  </td>
                </tr>
                {renderRow('Equity Share Capital', sortedData.map(d => d.equityAndLiabilities.equity.equityShareCapital), false, 2)}
                {renderRow('Reserves & Surplus', sortedData.map(d => d.equityAndLiabilities.equity.reservesAndSurplus), false, 2)}
                {renderRow('Other Equity', sortedData.map(d => d.equityAndLiabilities.equity.otherEquity), false, 2)}
                {renderRow('Total Equity', sortedData.map(d => d.equityAndLiabilities.equity.totalEquity), true, 1)}

                {/* Non-Current Liabilities */}
                <tr className="bg-slate-50/30">
                  <td className="p-2 pl-6 text-sm font-medium text-slate-700 border-b border-slate-100" colSpan={years.length + 1}>
                    Non-Current Liabilities
                  </td>
                </tr>
                {renderRow('Long-term Borrowings', sortedData.map(d => d.equityAndLiabilities.liabilities.nonCurrentLiabilities.longTermBorrowings), false, 2)}
                {renderRow('Deferred Tax Liabilities', sortedData.map(d => d.equityAndLiabilities.liabilities.nonCurrentLiabilities.deferredTaxLiabilities), false, 2)}
                {renderRow('Other Non-Current Liabilities', sortedData.map(d => d.equityAndLiabilities.liabilities.nonCurrentLiabilities.otherNonCurrentLiabilities), false, 2)}
                {renderRow('Total Non-Current Liabilities', sortedData.map(d => d.equityAndLiabilities.liabilities.nonCurrentLiabilities.totalNonCurrentLiabilities), true, 1)}

                {/* Current Liabilities */}
                <tr className="bg-slate-50/30">
                  <td className="p-2 pl-6 text-sm font-medium text-slate-700 border-b border-slate-100" colSpan={years.length + 1}>
                    Current Liabilities
                  </td>
                </tr>
                {renderRow('Short-term Borrowings', sortedData.map(d => d.equityAndLiabilities.liabilities.currentLiabilities.shortTermBorrowings), false, 2)}
                {renderRow('Trade Payables', sortedData.map(d => d.equityAndLiabilities.liabilities.currentLiabilities.tradePayables), false, 2)}
                {renderRow('Other Current Liabilities', sortedData.map(d => d.equityAndLiabilities.liabilities.currentLiabilities.otherCurrentLiabilities), false, 2)}
                {renderRow('Short-term Provisions', sortedData.map(d => d.equityAndLiabilities.liabilities.currentLiabilities.shortTermProvisions), false, 2)}
                {renderRow('Total Current Liabilities', sortedData.map(d => d.equityAndLiabilities.liabilities.currentLiabilities.totalCurrentLiabilities), true, 1)}

                {renderRow('Total Liabilities', sortedData.map(d => d.equityAndLiabilities.liabilities.totalLiabilities), true, 1)}
                {renderRow('TOTAL EQUITY & LIABILITIES', sortedData.map(d => d.equityAndLiabilities.totalEquityAndLiabilities), true, 0)}
              </>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
