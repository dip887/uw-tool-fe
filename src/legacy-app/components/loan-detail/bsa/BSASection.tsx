import { Card, CardHeader, CardBody } from '../../common/Card';
import Badge from '../../common/Badge';
import { formatIndianNumber } from '../../../utils/formatters';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
} from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface BSASectionProps {
  loan: ExtendedLoanData;
}

export default function BSASection({ loan }: BSASectionProps) {
  // Mock monthly cash flow data
  const monthlyData = [
    { month: 'Feb 23', credits: 78000000, debits: 72000000, balance: 25000000, eodMin: 8000000 },
    { month: 'Mar 23', credits: 85000000, debits: 80000000, balance: 28000000, eodMin: 9500000 },
    { month: 'Apr 23', credits: 72000000, debits: 68000000, balance: 32000000, eodMin: 12000000 },
    { month: 'May 23', credits: 90000000, debits: 85000000, balance: 35000000, eodMin: 11000000 },
    { month: 'Jun 23', credits: 82000000, debits: 78000000, balance: 30000000, eodMin: 10000000 },
    { month: 'Jul 23', credits: 95000000, debits: 88000000, balance: 34000000, eodMin: 13000000 },
    { month: 'Aug 23', credits: 88000000, debits: 82000000, balance: 38000000, eodMin: 15000000 },
    { month: 'Sep 23', credits: 78000000, debits: 75000000, balance: 36000000, eodMin: 12000000 },
    { month: 'Oct 23', credits: 92000000, debits: 86000000, balance: 40000000, eodMin: 14000000 },
    { month: 'Nov 23', credits: 86000000, debits: 80000000, balance: 42000000, eodMin: 16000000 },
    { month: 'Dec 23', credits: 95000000, debits: 90000000, balance: 45000000, eodMin: 18000000 },
    { month: 'Jan 24', credits: 85000000, debits: 82000000, balance: 28000000, eodMin: 10000000 },
  ];

  // Mock inward categories
  const inwardCategories = [
    { category: 'Sales Receipts', amount: 720000000, percentage: 72 },
    { category: 'Loan Inflows', amount: 120000000, percentage: 12 },
    { category: 'Other Receipts', amount: 80000000, percentage: 8 },
    { category: 'Interest Income', amount: 50000000, percentage: 5 },
    { category: 'Refunds/Returns', amount: 30000000, percentage: 3 },
  ];

  // Mock outward categories
  const outwardCategories = [
    { category: 'Vendor Payments', amount: 450000000, percentage: 48 },
    { category: 'Salary & Wages', amount: 180000000, percentage: 19 },
    { category: 'EMI/Loan Repay', amount: 120000000, percentage: 13 },
    { category: 'Statutory Dues', amount: 95000000, percentage: 10 },
    { category: 'Other Expenses', amount: 95000000, percentage: 10 },
  ];

  // Mock EMI obligations
  const emiObligations = [
    { lender: 'HDFC Bank', type: 'Term Loan', emi: 850000, dueDate: '5th of month', status: 'Regular' },
    { lender: 'Kotak Bank', type: 'Vehicle Loan', emi: 45000, dueDate: '10th of month', status: 'Regular' },
    { lender: 'Bajaj Finance', type: 'Equipment Loan', emi: 125000, dueDate: '15th of month', status: 'Regular' },
  ];

  const totalEMI = emiObligations.reduce((sum, e) => sum + e.emi, 0);
  const foir = ((totalEMI + loan.proposedTerms.emi) / (loan.bankingData.avgMonthlyCredits * 0.15)) * 100;

  // Mock cheque returns
  const chequeReturns = [
    { month: 'Nov 23', issued: 45, returned: 1, reason: 'Insufficient funds' },
    { month: 'Dec 23', issued: 52, returned: 0, reason: '-' },
    { month: 'Jan 24', issued: 48, returned: 1, reason: 'Technical issue' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Bank Statement Analysis</h1>
          <p className="text-sm text-slate-500 mt-1">
            12-month banking behavior analysis for {loan.companyDetails.name}
          </p>
        </div>
        <Badge variant="success" dot>Analysis Complete</Badge>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: 'Avg Monthly Balance', value: formatIndianNumber(loan.bankingData.avgMonthlyBalance), icon: Wallet, color: 'blue' },
          { label: 'Avg Monthly Credits', value: formatIndianNumber(loan.bankingData.avgMonthlyCredits), icon: ArrowUpRight, color: 'emerald' },
          { label: 'Avg Monthly Debits', value: formatIndianNumber(loan.bankingData.avgMonthlyDebits), icon: ArrowDownRight, color: 'amber' },
          { label: 'Bounce Rate', value: `${(loan.bankingData.chequeBounceRate * 100).toFixed(2)}%`, icon: AlertCircle, color: loan.bankingData.chequeBounceRate < 0.02 ? 'emerald' : 'red' },
          { label: 'Cash Flow Ratio', value: `${loan.bankingData.cashflowRatio.toFixed(2)}x`, icon: TrendingUp, color: 'violet' },
        ].map((metric, i) => (
          <div key={i} className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 bg-${metric.color}-50 rounded-lg`}>
                <metric.icon className={`w-5 h-5 text-${metric.color}-600`} />
              </div>
              <div>
                <p className="text-xs text-slate-500">{metric.label}</p>
                <p className="text-lg font-semibold text-slate-900">{metric.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Cash Flow Chart */}
      <Card>
        <CardHeader title="Monthly Cash Flow Analysis" subtitle="Credits, debits and balance movement" />
        <CardBody>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#94a3b8" />
                <YAxis
                  tick={{ fontSize: 11 }}
                  stroke="#94a3b8"
                  tickFormatter={(value) => `${(value / 10000000).toFixed(0)}Cr`}
                />
                <Tooltip
                  formatter={(value) => typeof value === 'number' ? formatIndianNumber(value) : value}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="credits" fill="#10b981" name="Credits" radius={[4, 4, 0, 0]} />
                <Bar dataKey="debits" fill="#f59e0b" name="Debits" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={2} name="Avg Balance" dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-sm text-slate-600">Credits</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-sm text-slate-600">Debits</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-slate-600">Avg Balance</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Inward vs Outward Analysis */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Credit Categories" subtitle="Breakdown of inward transactions" />
          <CardBody>
            <div className="space-y-3">
              {inwardCategories.map((cat, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600">{cat.category}</span>
                    <span className="text-sm font-medium text-slate-900">{formatIndianNumber(cat.amount)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full"
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-700">Total Annual Credits</span>
                <span className="text-lg font-bold text-emerald-600">{formatIndianNumber(1000000000)}</span>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Debit Categories" subtitle="Breakdown of outward transactions" />
          <CardBody>
            <div className="space-y-3">
              {outwardCategories.map((cat, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600">{cat.category}</span>
                    <span className="text-sm font-medium text-slate-900">{formatIndianNumber(cat.amount)}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="bg-amber-500 h-2 rounded-full"
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-700">Total Annual Debits</span>
                <span className="text-lg font-bold text-amber-600">{formatIndianNumber(940000000)}</span>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* EMI Obligations & FOIR */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="EMI Obligations" subtitle="Current monthly commitments" />
          <CardBody>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Lender</th>
                    <th className="px-3 py-2 text-left font-semibold text-slate-600">Type</th>
                    <th className="px-3 py-2 text-right font-semibold text-slate-600">EMI</th>
                    <th className="px-3 py-2 text-center font-semibold text-slate-600">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {emiObligations.map((emi, i) => (
                    <tr key={i}>
                      <td className="px-3 py-2 font-medium text-slate-900">{emi.lender}</td>
                      <td className="px-3 py-2 text-slate-600">{emi.type}</td>
                      <td className="px-3 py-2 text-right">{formatIndianNumber(emi.emi)}</td>
                      <td className="px-3 py-2 text-center">
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                          {emi.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-blue-50">
                    <td className="px-3 py-2 font-semibold text-slate-900" colSpan={2}>Total Current EMI</td>
                    <td className="px-3 py-2 text-right font-semibold">{formatIndianNumber(totalEMI)}</td>
                    <td></td>
                  </tr>
                  <tr className="bg-violet-50">
                    <td className="px-3 py-2 font-semibold text-slate-900" colSpan={2}>+ Proposed EMI</td>
                    <td className="px-3 py-2 text-right font-semibold">{formatIndianNumber(loan.proposedTerms.emi)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="FOIR Analysis" subtitle="Fixed Obligation to Income Ratio" />
          <CardBody>
            <div className="text-center mb-6">
              <div className="relative inline-block">
                <div className={`text-4xl font-bold ${foir <= 50 ? 'text-emerald-600' : foir <= 60 ? 'text-amber-600' : 'text-red-600'}`}>
                  {foir.toFixed(1)}%
                </div>
                <p className="text-sm text-slate-500 mt-1">Post-sanction FOIR</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Current FOIR</span>
                  <span className="text-sm font-semibold text-emerald-600">{((totalEMI / (loan.bankingData.avgMonthlyCredits * 0.15)) * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div
                    className="bg-emerald-500 h-3 rounded-full"
                    style={{ width: `${((totalEMI / (loan.bankingData.avgMonthlyCredits * 0.15)) * 100).toFixed(1)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Post-Sanction FOIR</span>
                  <span className={`text-sm font-semibold ${foir <= 50 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {foir.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${foir <= 50 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    style={{ width: `${Math.min(foir, 100)}%` }}
                  />
                </div>
              </div>
              <p className="text-xs text-slate-500 mt-4">
                Policy limit: 60% | Current assessment: <span className="font-medium text-emerald-600">Within policy</span>
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Cheque Returns */}
      <Card>
        <CardHeader title="Cheque Return Analysis" subtitle="Instrument return history" />
        <CardBody>
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-4 py-2 text-left font-semibold text-slate-600">Month</th>
                    <th className="px-4 py-2 text-center font-semibold text-slate-600">Issued</th>
                    <th className="px-4 py-2 text-center font-semibold text-slate-600">Returned</th>
                    <th className="px-4 py-2 text-center font-semibold text-slate-600">Return %</th>
                    <th className="px-4 py-2 text-left font-semibold text-slate-600">Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {chequeReturns.map((item, i) => (
                    <tr key={i}>
                      <td className="px-4 py-2 font-medium text-slate-900">{item.month}</td>
                      <td className="px-4 py-2 text-center">{item.issued}</td>
                      <td className="px-4 py-2 text-center">{item.returned}</td>
                      <td className="px-4 py-2 text-center">
                        <span className={`font-medium ${item.returned === 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {((item.returned / item.issued) * 100).toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-4 py-2 text-slate-600">{item.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col justify-center p-4 bg-emerald-50 rounded-xl">
              <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <p className="text-center text-sm font-semibold text-emerald-700">
                Bounce Rate: {(loan.bankingData.chequeBounceRate * 100).toFixed(2)}%
              </p>
              <p className="text-center text-xs text-emerald-600 mt-1">
                Within acceptable limits (&lt; 2%)
              </p>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader title="BSA Summary" subtitle="Key observations from banking analysis" />
        <CardBody>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Positive Indicators
              </h4>
              <ul className="space-y-2">
                {[
                  'Consistent credit inflows matching with GST turnover',
                  'Healthy average monthly balance maintained',
                  'Low cheque bounce rate of 0.02%',
                  'Regular EMI payments without delays',
                  'Positive cash flow ratio of 1.04x',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-amber-700 mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Points to Note
              </h4>
              <ul className="space-y-2">
                {[
                  'Seasonal variation in cash flows (Q4 higher)',
                  'One return in Nov 2023 due to timing issue',
                  'Vendor payments form major outflow component',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
