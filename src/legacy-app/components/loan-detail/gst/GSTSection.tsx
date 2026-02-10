import { Card, CardHeader, CardBody } from '../../common/Card';
import Badge from '../../common/Badge';
import { formatIndianNumber } from '../../../utils/formatters';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { CheckCircle, AlertCircle, FileText, Receipt, TrendingUp, Building2 } from 'lucide-react';

interface GSTSectionProps {
  loan: ExtendedLoanData;
}

export default function GSTSection({ loan }: GSTSectionProps) {
  // Mock monthly GST data
  const monthlyTurnover = [
    { month: 'Feb 23', turnover: 62000000, b2b: 46500000, b2c: 15500000 },
    { month: 'Mar 23', turnover: 71000000, b2b: 53250000, b2c: 17750000 },
    { month: 'Apr 23', turnover: 58000000, b2b: 43500000, b2c: 14500000 },
    { month: 'May 23', turnover: 75000000, b2b: 56250000, b2c: 18750000 },
    { month: 'Jun 23', turnover: 68000000, b2b: 51000000, b2c: 17000000 },
    { month: 'Jul 23', turnover: 78000000, b2b: 58500000, b2c: 19500000 },
    { month: 'Aug 23', turnover: 72000000, b2b: 54000000, b2c: 18000000 },
    { month: 'Sep 23', turnover: 65000000, b2b: 48750000, b2c: 16250000 },
    { month: 'Oct 23', turnover: 76000000, b2b: 57000000, b2c: 19000000 },
    { month: 'Nov 23', turnover: 70000000, b2b: 52500000, b2c: 17500000 },
    { month: 'Dec 23', turnover: 82000000, b2b: 61500000, b2c: 20500000 },
    { month: 'Jan 24', turnover: 71000000, b2b: 53250000, b2c: 17750000 },
  ];

  // Mock filing history
  const filingHistory = [
    { period: 'Jan 2024', type: 'GSTR-3B', dueDate: '20 Feb 2024', filedDate: '18 Feb 2024', status: 'On Time' },
    { period: 'Dec 2023', type: 'GSTR-3B', dueDate: '20 Jan 2024', filedDate: '19 Jan 2024', status: 'On Time' },
    { period: 'Nov 2023', type: 'GSTR-3B', dueDate: '20 Dec 2023', filedDate: '18 Dec 2023', status: 'On Time' },
    { period: 'Oct 2023', type: 'GSTR-3B', dueDate: '20 Nov 2023', filedDate: '20 Nov 2023', status: 'On Time' },
    { period: 'Sep 2023', type: 'GSTR-3B', dueDate: '20 Oct 2023', filedDate: '22 Oct 2023', status: 'Delayed' },
    { period: 'Aug 2023', type: 'GSTR-3B', dueDate: '20 Sep 2023', filedDate: '19 Sep 2023', status: 'On Time' },
  ];

  // Mock top counterparties
  const topCounterparties = [
    { name: 'Tata Steel Ltd', gstin: '24AAACT2727Q1ZP', transactions: 45, value: 85000000 },
    { name: 'Larsen & Toubro', gstin: '27AABCL1234D1ZX', transactions: 32, value: 62000000 },
    { name: 'Reliance Industries', gstin: '24AAACR5055K1ZQ', transactions: 28, value: 48000000 },
    { name: 'JSW Steel', gstin: '29AABCJ9876F1ZY', transactions: 22, value: 35000000 },
    { name: 'Mahindra & Mahindra', gstin: '27AAACM1234H1ZW', transactions: 18, value: 28000000 },
  ];

  // Tax summary
  const taxSummary = {
    cgst: 38250000,
    sgst: 38250000,
    igst: 8500000,
    totalTax: 85000000,
    totalITCClaimed: 78625000,
    netTaxPaid: 6375000,
  };

  // Calculate totals
  const totalAnnualTurnover = monthlyTurnover.reduce((sum, m) => sum + m.turnover, 0);
  const avgMonthlyTurnover = totalAnnualTurnover / 12;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">GST Analysis</h1>
          <p className="text-sm text-slate-500 mt-1">
            GST compliance and turnover analysis for {loan.companyDetails.name}
          </p>
        </div>
        <Badge variant="success" dot>Analysis Complete</Badge>
      </div>

      {/* GST Profile */}
      <Card>
        <CardHeader title="GST Profile" subtitle="Entity registration and compliance status" />
        <CardBody>
          <div className="grid grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-slate-500">GSTIN</p>
              <p className="text-sm font-semibold text-slate-900 mt-1">{loan.companyDetails.gstin}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Registration Date</p>
              <p className="text-sm font-medium text-slate-900 mt-1">01 Jul 2017</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Entity Type</p>
              <p className="text-sm font-medium text-slate-900 mt-1">Private Limited Company</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Filing Frequency</p>
              <p className="text-sm font-medium text-slate-900 mt-1">Monthly</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">Active Registration</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">Regular Filer</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg">
              <Receipt className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-700">No Defaults</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Annual Turnover', value: formatIndianNumber(totalAnnualTurnover), icon: TrendingUp, color: 'blue' },
          { label: 'Avg Monthly Turnover', value: formatIndianNumber(avgMonthlyTurnover), icon: Receipt, color: 'emerald' },
          { label: 'ITC Utilization', value: `${loan.gstData.itcUtilization}%`, icon: CheckCircle, color: 'violet' },
          { label: 'B2B Ratio', value: `${loan.gstData.b2bRatio}%`, icon: Building2, color: 'amber' },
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

      {/* Turnover Trend */}
      <Card>
        <CardHeader title="Monthly Turnover Trend" subtitle="B2B and B2C sales breakdown" />
        <CardBody>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyTurnover}>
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
                <Bar dataKey="b2b" stackId="a" fill="#3b82f6" name="B2B Sales" radius={[0, 0, 0, 0]} />
                <Bar dataKey="b2c" stackId="a" fill="#8b5cf6" name="B2C Sales" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-sm text-slate-600">B2B Sales (75%)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-violet-500" />
              <span className="text-sm text-slate-600">B2C Sales (25%)</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Filing History & Tax Summary */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Filing History" subtitle="Recent GSTR-3B submissions" />
          <CardBody>
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">Period</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">Due Date</th>
                  <th className="px-3 py-2 text-left font-semibold text-slate-600">Filed Date</th>
                  <th className="px-3 py-2 text-center font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filingHistory.map((filing, i) => (
                  <tr key={i}>
                    <td className="px-3 py-2 font-medium text-slate-900">{filing.period}</td>
                    <td className="px-3 py-2 text-slate-600">{filing.dueDate}</td>
                    <td className="px-3 py-2 text-slate-600">{filing.filedDate}</td>
                    <td className="px-3 py-2 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        filing.status === 'On Time' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                      }`}>
                        {filing.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 p-2 bg-emerald-50 rounded-lg">
              <p className="text-xs text-emerald-700 text-center">
                <CheckCircle className="w-3 h-3 inline mr-1" />
                95% on-time filing rate (1 delay in last 12 months)
              </p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Tax Summary (Annual)" subtitle="Tax liability and ITC breakdown" />
          <CardBody>
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-slate-700 mb-2">Tax Liability</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 bg-slate-50 rounded-lg text-center">
                    <p className="text-xs text-slate-500">CGST</p>
                    <p className="text-sm font-semibold text-slate-900">{formatIndianNumber(taxSummary.cgst)}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg text-center">
                    <p className="text-xs text-slate-500">SGST</p>
                    <p className="text-sm font-semibold text-slate-900">{formatIndianNumber(taxSummary.sgst)}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg text-center">
                    <p className="text-xs text-slate-500">IGST</p>
                    <p className="text-sm font-semibold text-slate-900">{formatIndianNumber(taxSummary.igst)}</p>
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Total Tax Liability</span>
                  <span className="text-sm font-semibold text-slate-900">{formatIndianNumber(taxSummary.totalTax)}</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-slate-600">Total ITC Claimed</span>
                  <span className="text-sm font-semibold text-emerald-600">(-) {formatIndianNumber(taxSummary.totalITCClaimed)}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                  <span className="text-sm font-semibold text-slate-700">Net Tax Paid</span>
                  <span className="text-lg font-bold text-blue-600">{formatIndianNumber(taxSummary.netTaxPaid)}</span>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Top Counterparties */}
      <Card>
        <CardHeader title="Top B2B Counterparties" subtitle="Major customers/suppliers by transaction value" />
        <CardBody>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-2 text-left font-semibold text-slate-600">Party Name</th>
                <th className="px-4 py-2 text-left font-semibold text-slate-600">GSTIN</th>
                <th className="px-4 py-2 text-center font-semibold text-slate-600">Transactions</th>
                <th className="px-4 py-2 text-right font-semibold text-slate-600">Value</th>
                <th className="px-4 py-2 text-center font-semibold text-slate-600">% of Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {topCounterparties.map((party, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="px-4 py-2 font-medium text-slate-900">{party.name}</td>
                  <td className="px-4 py-2 text-slate-600 font-mono text-xs">{party.gstin}</td>
                  <td className="px-4 py-2 text-center">{party.transactions}</td>
                  <td className="px-4 py-2 text-right font-medium">{formatIndianNumber(party.value)}</td>
                  <td className="px-4 py-2 text-center">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                      {((party.value / totalAnnualTurnover) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-3 p-2 bg-amber-50 rounded-lg">
            <p className="text-xs text-amber-700 text-center">
              <AlertCircle className="w-3 h-3 inline mr-1" />
              Top 5 parties contribute {((topCounterparties.reduce((sum, p) => sum + p.value, 0) / totalAnnualTurnover) * 100).toFixed(0)}% of turnover - moderate concentration
            </p>
          </div>
        </CardBody>
      </Card>

      {/* GST vs Bank Statement Reconciliation */}
      <Card>
        <CardHeader title="GST vs Bank Statement Reconciliation" subtitle="Comparison of reported turnover with banking credits" />
        <CardBody>
          <div className="grid grid-cols-3 gap-6">
            <div className="p-4 bg-blue-50 rounded-xl text-center">
              <p className="text-xs text-blue-600 mb-1">GST Reported Turnover</p>
              <p className="text-2xl font-bold text-blue-700">{formatIndianNumber(totalAnnualTurnover)}</p>
              <p className="text-xs text-blue-500 mt-1">Annual (12 months)</p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl text-center">
              <p className="text-xs text-emerald-600 mb-1">Bank Statement Credits</p>
              <p className="text-2xl font-bold text-emerald-700">{formatIndianNumber(loan.bankingData.avgMonthlyCredits * 12)}</p>
              <p className="text-xs text-emerald-500 mt-1">Annual (12 months)</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl text-center">
              <p className="text-xs text-slate-600 mb-1">Variance</p>
              <p className="text-2xl font-bold text-slate-700">
                {(((loan.bankingData.avgMonthlyCredits * 12 - totalAnnualTurnover) / totalAnnualTurnover) * 100).toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500 mt-1">Within acceptable range</p>
            </div>
          </div>
          <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-emerald-700">
                GST turnover broadly matches with bank statement credits. Variance is within 20% tolerance.
              </span>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
