import { Card, CardHeader, CardBody } from '../../common/Card';
import Badge from '../../common/Badge';
import { formatIndianNumber } from '../../../utils/formatters';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

interface BureauSectionProps {
  loan: ExtendedLoanData;
}

const ScoreGauge = ({ score, label, maxScore = 900 }: { score: number; label: string; maxScore?: number }) => {
  const percentage = (score / maxScore) * 100;
  const getColor = (score: number) => {
    if (score >= 750) return 'text-emerald-600';
    if (score >= 650) return 'text-amber-600';
    return 'text-red-600';
  };
  const getLabel = (score: number) => {
    if (score >= 750) return 'Excellent';
    if (score >= 700) return 'Good';
    if (score >= 650) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="text-center">
      <div className="relative w-32 h-32 mx-auto">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="#e2e8f0"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke={score >= 750 ? '#10b981' : score >= 650 ? '#f59e0b' : '#ef4444'}
            strokeWidth="12"
            fill="none"
            strokeDasharray={`${(percentage / 100) * 351.86} 351.86`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-2xl font-bold ${getColor(score)}`}>{score}</span>
          <span className="text-xs text-slate-500">{getLabel(score)}</span>
        </div>
      </div>
      <p className="text-sm font-medium text-slate-700 mt-2">{label}</p>
    </div>
  );
};

export default function BureauSection({ loan }: BureauSectionProps) {
  // Mock credit history data
  const creditHistory = [
    { month: 'Jan 23', score: 710 },
    { month: 'Apr 23', score: 718 },
    { month: 'Jul 23', score: 725 },
    { month: 'Oct 23', score: 732 },
    { month: 'Jan 24', score: 742 },
  ];

  // Mock loan type distribution
  const loanDistribution = [
    { name: 'Term Loan', value: 45, color: '#3b82f6' },
    { name: 'Working Capital', value: 35, color: '#8b5cf6' },
    { name: 'OD/CC', value: 20, color: '#f59e0b' },
  ];

  // Mock repayment history
  const repaymentHistory = [
    { month: 'Aug 23', onTime: 3, delayed: 0 },
    { month: 'Sep 23', onTime: 3, delayed: 0 },
    { month: 'Oct 23', onTime: 3, delayed: 0 },
    { month: 'Nov 23', onTime: 3, delayed: 0 },
    { month: 'Dec 23', onTime: 2, delayed: 1 },
    { month: 'Jan 24', onTime: 3, delayed: 0 },
  ];

  // Mock credit accounts
  const creditAccounts = [
    {
      lender: 'HDFC Bank',
      type: 'Term Loan',
      sanctioned: 50000000,
      outstanding: 32000000,
      emi: 850000,
      status: 'Regular',
      dpd: 0,
    },
    {
      lender: 'ICICI Bank',
      type: 'Working Capital',
      sanctioned: 25000000,
      outstanding: 18000000,
      emi: 0,
      status: 'Regular',
      dpd: 0,
    },
    {
      lender: 'SBI',
      type: 'OD Facility',
      sanctioned: 15000000,
      outstanding: 8000000,
      emi: 0,
      status: 'Regular',
      dpd: 0,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Bureau Analysis</h1>
          <p className="text-sm text-slate-500 mt-1">
            Commercial CIBIL and Promoter credit assessment for {loan.companyDetails.name}
          </p>
        </div>
        <Badge variant="success" dot>Analysis Complete</Badge>
      </div>

      {/* Score Cards */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Commercial CIBIL Score" subtitle="Company credit profile" />
          <CardBody>
            <div className="flex items-center gap-8">
              <ScoreGauge score={loan.bureauData.commercialScore} label="Commercial Score" />
              <div className="flex-1 space-y-3">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">Active Accounts</span>
                  <span className="font-semibold text-slate-900">{loan.bureauData.activeAccounts}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                  <span className="text-sm text-slate-600">Total Exposure</span>
                  <span className="font-semibold text-slate-900">{formatIndianNumber(loan.bureauData.totalExposure)}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-lg">
                  <span className="text-sm text-emerald-600">DPD 90+ (24m)</span>
                  <span className="font-semibold text-emerald-700">0 instances</span>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Promoter CIBIL Score" subtitle="Key person credit profile" />
          <CardBody>
            <div className="flex items-center gap-8">
              <ScoreGauge score={loan.bureauData.promoterScore} label="Promoter Score" />
              <div className="flex-1">
                <div className="space-y-2">
                  {loan.directors.slice(0, 2).map((director, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-medium text-slate-900">{director.name}</p>
                          <p className="text-xs text-slate-500">{director.designation}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-emerald-600">{loan.bureauData.promoterScore - i * 10}</p>
                          <p className="text-xs text-slate-500">CIBIL</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 p-2 bg-emerald-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs text-emerald-700">No negative remarks on promoters</span>
                  </div>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Credit Score Trend" subtitle="Last 12 months movement" />
          <CardBody>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={creditHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <YAxis domain={[650, 800]} tick={{ fontSize: 12 }} stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-2 mt-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span className="text-sm text-emerald-600 font-medium">+32 points improvement in 12 months</span>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Credit Exposure by Type" subtitle="Distribution of existing facilities" />
          <CardBody>
            <div className="flex items-center gap-8">
              <div className="h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={loanDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {loanDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3">
                {loanDistribution.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Credit Accounts Table */}
      <Card>
        <CardHeader title="Active Credit Facilities" subtitle="Current borrowing details from bureau" />
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Lender</th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-600">Facility Type</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">Sanctioned</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">Outstanding</th>
                  <th className="px-4 py-3 text-right font-semibold text-slate-600">EMI</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-600">DPD</th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-600">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {creditAccounts.map((account, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-900">{account.lender}</td>
                    <td className="px-4 py-3 text-slate-600">{account.type}</td>
                    <td className="px-4 py-3 text-right">{formatIndianNumber(account.sanctioned)}</td>
                    <td className="px-4 py-3 text-right font-medium">{formatIndianNumber(account.outstanding)}</td>
                    <td className="px-4 py-3 text-right">{account.emi > 0 ? formatIndianNumber(account.emi) : '-'}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        account.dpd === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                      }`}>
                        {account.dpd}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                        <CheckCircle className="w-3 h-3" />
                        {account.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-blue-50">
                  <td className="px-4 py-3 font-semibold text-slate-900" colSpan={2}>Total</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatIndianNumber(90000000)}</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatIndianNumber(58000000)}</td>
                  <td className="px-4 py-3 text-right font-semibold">{formatIndianNumber(850000)}</td>
                  <td colSpan={2}></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardBody>
      </Card>

      {/* Repayment History */}
      <Card>
        <CardHeader title="Repayment Track Record" subtitle="Payment behavior analysis (last 6 months)" />
        <CardBody>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={repaymentHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <Tooltip />
                <Bar dataKey="onTime" stackId="a" fill="#10b981" name="On Time" radius={[4, 4, 0, 0]} />
                <Bar dataKey="delayed" stackId="a" fill="#f59e0b" name="Delayed" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-sm text-slate-600">On Time Payments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-sm text-slate-600">Delayed (1-30 days)</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Key Observations */}
      <Card>
        <CardHeader title="Bureau Analysis Summary" subtitle="Key observations and risk flags" />
        <CardBody>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Positive Indicators
              </h4>
              <ul className="space-y-2">
                {[
                  'Consistent score improvement over 12 months (+32 points)',
                  'Zero DPD 90+ instances in last 24 months',
                  'All accounts in regular status',
                  'Promoter credit profile is excellent (768+)',
                  'Healthy utilization ratio at 64%',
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
                  'One delayed payment in Dec 2023 (resolved in 15 days)',
                  'Total existing exposure is significant at ₹12.5 Cr',
                  'Working capital utilization is on higher side',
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
