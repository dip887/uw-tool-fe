import { useState } from 'react';
import { Card, CardHeader, CardBody } from '../../common/Card';
import Badge from '../../common/Badge';
import { formatCurrency, formatIndianNumber } from '../../../utils/formatters';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  CheckCircle,
  XCircle,
  Clock,
  Send,
  FileText,
  Shield,
  TrendingUp,
  Building2,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
} from 'lucide-react';

interface DecisionSectionProps {
  loan: ExtendedLoanData;
}

export default function DecisionSection({ loan }: DecisionSectionProps) {
  const [selectedDecision, setSelectedDecision] = useState<string>('approve');
  const [remarks, setRemarks] = useState('');
  const [conditions, setConditions] = useState<string[]>([
    'Quarterly stock statements submission',
    'Minimum DSCR of 1.5x to be maintained',
    'No dividend distribution without NOC',
  ]);
  const [newCondition, setNewCondition] = useState('');

  const revenueGrowth = ((loan.financials.revenue.fy24 - loan.financials.revenue.fy23) / loan.financials.revenue.fy23 * 100).toFixed(1);

  const decisionOptions = [
    { id: 'approve', label: 'Approve', icon: ThumbsUp, color: 'emerald', description: 'Recommend for sanction with standard terms' },
    { id: 'conditional', label: 'Conditional Approve', icon: CheckCircle, color: 'blue', description: 'Approve with additional conditions' },
    { id: 'refer', label: 'Refer to Senior', icon: RotateCcw, color: 'amber', description: 'Escalate for higher authority approval' },
    { id: 'hold', label: 'Hold', icon: Clock, color: 'slate', description: 'Pending additional information' },
    { id: 'reject', label: 'Reject', icon: ThumbsDown, color: 'red', description: 'Decline the application' },
  ];

  // Scoring summary
  const scoringFactors = [
    { factor: 'Financial Strength', score: 85, weight: 25, weightedScore: 21.25 },
    { factor: 'Bureau Score', score: 82, weight: 20, weightedScore: 16.4 },
    { factor: 'Banking Behavior', score: 88, weight: 20, weightedScore: 17.6 },
    { factor: 'Management Quality', score: 80, weight: 15, weightedScore: 12 },
    { factor: 'Industry Risk', score: 75, weight: 10, weightedScore: 7.5 },
    { factor: 'Collateral Coverage', score: 90, weight: 10, weightedScore: 9 },
  ];

  const totalScore = scoringFactors.reduce((sum, f) => sum + f.weightedScore, 0);

  const addCondition = () => {
    if (newCondition.trim()) {
      setConditions([...conditions, newCondition.trim()]);
      setNewCondition('');
    }
  };

  const removeCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Underwriting Decision</h1>
          <p className="text-sm text-slate-500 mt-1">
            Submit your decision for {loan.applicationNumber}
          </p>
        </div>
        <Badge variant="warning" dot>Pending Decision</Badge>
      </div>

      {/* Decision Summary Cards */}
      <div className="grid grid-cols-5 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Applied Amount</p>
              <p className="text-sm font-semibold text-slate-900">{formatIndianNumber(loan.appliedLoanAmount)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Revenue Growth</p>
              <p className="text-sm font-semibold text-emerald-600">+{revenueGrowth}%</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-50 rounded-lg">
              <FileText className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">CIBIL Score</p>
              <p className="text-sm font-semibold text-slate-900">{loan.bureauData.commercialScore}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Shield className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Risk Score</p>
              <p className="text-sm font-semibold text-slate-900">{totalScore.toFixed(1)}/100</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Fraud Status</p>
              <p className="text-sm font-semibold text-emerald-600">Clear</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Scoring Breakdown */}
        <Card>
          <CardHeader title="Risk Scoring" subtitle="Weighted factor analysis" />
          <CardBody>
            <div className="space-y-3">
              {scoringFactors.map((factor, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600">{factor.factor}</span>
                    <span className="text-sm font-medium text-slate-900">{factor.score}/100</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-100 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          factor.score >= 80 ? 'bg-emerald-500' : factor.score >= 60 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${factor.score}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 w-12 text-right">{factor.weight}%</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-700">Total Weighted Score</span>
                <span className={`text-xl font-bold ${
                  totalScore >= 75 ? 'text-emerald-600' : totalScore >= 60 ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {totalScore.toFixed(1)}
                </span>
              </div>
              <div className="mt-2 p-2 bg-emerald-50 rounded-lg">
                <p className="text-xs text-emerald-700 text-center">
                  Score indicates LOW RISK - Suitable for approval
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Decision Selection */}
        <Card className="col-span-2">
          <CardHeader title="Decision" subtitle="Select your recommendation" />
          <CardBody>
            <div className="grid grid-cols-5 gap-3 mb-6">
              {decisionOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.id}
                    onClick={() => setSelectedDecision(option.id)}
                    className={`p-4 rounded-xl border-2 transition-all text-center ${
                      selectedDecision === option.id
                        ? `border-${option.color}-500 bg-${option.color}-50`
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${
                      selectedDecision === option.id ? `text-${option.color}-600` : 'text-slate-400'
                    }`} />
                    <p className={`text-sm font-medium ${
                      selectedDecision === option.id ? `text-${option.color}-700` : 'text-slate-600'
                    }`}>
                      {option.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Conditions */}
            {(selectedDecision === 'approve' || selectedDecision === 'conditional') && (
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-700 mb-3">Conditions / Covenants</h4>
                <div className="space-y-2 mb-3">
                  {conditions.map((condition, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                      <span className="text-sm text-slate-600">{condition}</span>
                      <button
                        onClick={() => removeCondition(i)}
                        className="text-slate-400 hover:text-red-500"
                      >
                        <XCircle className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value)}
                    placeholder="Add new condition..."
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onKeyPress={(e) => e.key === 'Enter' && addCondition()}
                  />
                  <button
                    onClick={addCondition}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}

            {/* Remarks */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-slate-700 mb-2">Remarks / Justification</h4>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                rows={4}
                placeholder="Enter your decision remarks and justification..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Proposed Terms Summary */}
            {selectedDecision === 'approve' && (
              <div className="mb-6 p-4 bg-blue-50 rounded-xl">
                <h4 className="text-sm font-semibold text-blue-700 mb-3">Proposed Sanction Terms</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-blue-600">Amount</p>
                    <p className="text-sm font-semibold text-slate-900">{formatCurrency(loan.proposedTerms.amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600">ROI</p>
                    <p className="text-sm font-semibold text-slate-900">{loan.proposedTerms.roi}% p.a.</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600">Tenure</p>
                    <p className="text-sm font-semibold text-slate-900">{loan.proposedTerms.tenure} months</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600">EMI</p>
                    <p className="text-sm font-semibold text-slate-900">{formatCurrency(loan.proposedTerms.emi)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600">Processing Fee</p>
                    <p className="text-sm font-semibold text-slate-900">{loan.proposedTerms.processingFee}% + GST</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-600">Security</p>
                    <p className="text-sm font-semibold text-slate-900">{loan.loanType === 'BL-Secured' ? 'Secured' : 'Unsecured'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="flex justify-end gap-3">
              <button className="px-6 py-2.5 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
                Save Draft
              </button>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                <Send className="w-4 h-4" />
                Submit Decision
              </button>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Analysis Summary */}
      <Card>
        <CardHeader title="Quick Analysis Summary" subtitle="Key points from all sections" />
        <CardBody>
          <div className="grid grid-cols-4 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                Bureau
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-600">
                <li>Commercial CIBIL: {loan.bureauData.commercialScore}</li>
                <li>Promoter Score: {loan.bureauData.promoterScore}</li>
                <li>Active Accounts: {loan.bureauData.activeAccounts}</li>
                <li>DPD 90+: {loan.bureauData.dpd90Plus}</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <Building2 className="w-4 h-4 text-emerald-600" />
                Banking
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-600">
                <li>Avg Balance: {formatIndianNumber(loan.bankingData.avgMonthlyBalance)}</li>
                <li>Bounce Rate: {(loan.bankingData.chequeBounceRate * 100).toFixed(2)}%</li>
                <li>Cash Flow: {loan.bankingData.cashflowRatio}x</li>
                <li>EMI Track: Regular</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-violet-600" />
                Financial
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-600">
                <li>Revenue: {formatIndianNumber(loan.financials.revenue.fy24)}</li>
                <li>Growth: +{revenueGrowth}%</li>
                <li>Current Ratio: {loan.financials.currentRatio}x</li>
                <li>D/E: {loan.financials.debtEquityRatio}x</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-600" />
                Risk Factors
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-600">
                <li>Fraud Check: Clear</li>
                <li>Legal: No issues</li>
                <li>Concentration: Moderate</li>
                <li>Industry: Stable</li>
              </ul>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
