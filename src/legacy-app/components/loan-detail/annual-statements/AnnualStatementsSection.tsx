import { useState } from 'react';
import {
  FileText,
  TrendingUp,
  BarChart3,
  Users,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import type { ExtendedLoanData } from '../../../data/mockData';
import { getFinancialStatements } from '../../../data/financialStatements';

// Import PropWriter-style components
import KeyMetricsSection from './KeyMetricsSection';
import FinancialTrendAnalysis from './FinancialTrendAnalysis';
import BalanceSheetTable from './BalanceSheetTable';
import ProfitLossTable from './ProfitLossTable';
import FinancialRatiosTable from './FinancialRatiosTable';
import DynamicForecastModel from './DynamicForecastModel';

interface AnnualStatementsSectionProps {
  loan: ExtendedLoanData;
}

// Step configuration matching PropWriter
const steps = [
  {
    id: 0,
    label: 'Financial Analysis',
    description: 'Financial Ratio Analysis',
    icon: FileText,
  },
  {
    id: 1,
    label: 'Forecast',
    description: 'Dynamic Forecast Model',
    icon: TrendingUp,
  },
  {
    id: 2,
    label: 'UW Analysis',
    description: 'Underwriting Analysis',
    icon: BarChart3,
  },
  {
    id: 3,
    label: 'Due Diligence',
    description: 'Directors Due Diligence',
    icon: Users,
  },
  {
    id: 4,
    label: 'Recommendations',
    description: 'System Recommendations',
    icon: CheckCircle,
  },
];

export default function AnnualStatementsSection({ loan }: AnnualStatementsSectionProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState<'statements' | 'ratios'>('statements');

  // Get financial statement data for this loan
  const financialData = getFinancialStatements(loan.id);

  if (!financialData) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-2">No Financial Data Available</h3>
          <p className="text-slate-500">Financial statements for this application are not yet available.</p>
        </div>
      </div>
    );
  }

  const handleNext = () => {
    if (activeStep < steps.length - 1) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrev = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    }
  };

  return (
    <div className="p-6 space-y-4">
      {/* Stepper */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200 p-4">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = activeStep === index;
            const isCompleted = activeStep > index;

            return (
              <div key={step.id} className="flex items-center flex-1">
                {/* Step */}
                <div
                  className="flex flex-col items-center cursor-pointer group"
                  onClick={() => setActiveStep(index)}
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-3 transition-all duration-300 ${
                      isActive
                        ? 'border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/25'
                        : isCompleted
                        ? 'border-blue-500 bg-blue-500 text-white'
                        : 'border-slate-200 bg-white text-slate-400 group-hover:border-slate-300 group-hover:bg-slate-50'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : ''}`} />
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-xs font-medium ${isActive ? 'text-blue-600' : 'text-slate-600'}`}>
                      {step.label}
                    </p>
                    <p className="text-[10px] text-slate-400 hidden lg:block">{step.description}</p>
                  </div>
                </div>

                {/* Connector */}
                {index < steps.length - 1 && (
                  <div className="flex-1 mx-2">
                    <div
                      className={`h-1 rounded-full transition-all duration-300 ${
                        activeStep > index ? 'bg-blue-500' : 'bg-slate-200'
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-xl shadow-md border border-slate-200">
        {/* Step 0: Financial Analysis */}
        {activeStep === 0 && (
          <div className="p-6 space-y-6">
            {/* Key Metrics */}
            <KeyMetricsSection data={financialData} />

            {/* Financial Trend Analysis */}
            <FinancialTrendAnalysis data={financialData} />

            {/* Tabs for Statements vs Ratios */}
            <div className="flex border-b border-slate-200 mb-6">
              <button
                className={`flex-1 py-3 px-4 text-center rounded-t-lg transition-all duration-300 font-medium ${
                  activeTab === 'statements'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
                onClick={() => setActiveTab('statements')}
              >
                Financial Statements (Actuals)
              </button>
              <button
                className={`flex-1 py-3 px-4 text-center rounded-t-lg transition-all duration-300 font-medium ${
                  activeTab === 'ratios'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
                onClick={() => setActiveTab('ratios')}
              >
                Financial Ratios
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'statements' && (
              <div className="space-y-6">
                <ProfitLossTable data={financialData.profitAndLoss} currency={financialData.currency} />
                <BalanceSheetTable data={financialData.balanceSheets} currency={financialData.currency} />
              </div>
            )}

            {activeTab === 'ratios' && (
              <FinancialRatiosTable data={financialData} />
            )}

            {/* Next Button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Forecast */}
        {activeStep === 1 && (
          <div className="p-6">
            <DynamicForecastModel data={financialData} />

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                onClick={handlePrev}
                className="flex items-center gap-2 px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: UW Analysis */}
        {activeStep === 2 && (
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-2">Underwriting Analysis</h2>
              <p className="text-sm text-slate-500">AI-generated analysis based on financial data</p>
            </div>

            {/* Analysis Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-4 border border-emerald-200">
                <h4 className="text-sm font-semibold text-emerald-800 mb-2">Financial Health</h4>
                <div className="text-2xl font-bold text-emerald-600 mb-1">Strong</div>
                <p className="text-xs text-emerald-700">Consistent revenue growth and healthy margins</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                <h4 className="text-sm font-semibold text-blue-800 mb-2">Liquidity Position</h4>
                <div className="text-2xl font-bold text-blue-600 mb-1">Adequate</div>
                <p className="text-xs text-blue-700">Current ratio above industry benchmark</p>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 border border-amber-200">
                <h4 className="text-sm font-semibold text-amber-800 mb-2">Leverage Risk</h4>
                <div className="text-2xl font-bold text-amber-600 mb-1">Moderate</div>
                <p className="text-xs text-amber-700">D/E ratio within acceptable limits</p>
              </div>
            </div>

            {/* AI Analysis */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              <h4 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-600" />
                Key Observations
              </h4>
              <ul className="space-y-3">
                {[
                  'Revenue has shown consistent growth of 15-18% YoY over the past 3 years',
                  'Net Profit Margin has improved from 7% to 9% indicating operational efficiency',
                  'Current ratio of 1.85x indicates healthy short-term liquidity position',
                  'Debt-to-Equity ratio of 0.72x is well within acceptable limits for the industry',
                  'Working capital cycle has improved with better receivables management',
                  'Cash flow from operations is positive and sufficient to cover debt obligations',
                ].map((observation, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                    {observation}
                  </li>
                ))}
              </ul>
            </div>

            {/* Risk Factors */}
            <div className="bg-amber-50 rounded-xl p-6 border border-amber-200 mt-4">
              <h4 className="text-sm font-semibold text-amber-800 mb-4">Risk Factors to Monitor</h4>
              <ul className="space-y-2">
                {[
                  'Customer concentration risk - Top 3 customers contribute 45% of revenue',
                  'Industry cyclicality may impact future cash flows',
                  'Increasing competition in the segment',
                ].map((risk, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                    {risk}
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                onClick={handlePrev}
                className="flex items-center gap-2 px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Due Diligence */}
        {activeStep === 3 && (
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-2">Directors Due Diligence</h2>
              <p className="text-sm text-slate-500">Background verification of key management personnel</p>
            </div>

            {/* Directors Summary */}
            <div className="space-y-4">
              {loan.directors.map((director, index) => (
                <div key={index} className="bg-white rounded-xl border border-slate-200 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{director.name}</h3>
                        <p className="text-sm text-slate-500">{director.designation} | DIN: {director.din}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
                      All Clear
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-4 mt-4">
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">PAN Status</p>
                      <p className="text-sm font-semibold text-emerald-600">Verified</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">Court Cases</p>
                      <p className="text-sm font-semibold text-emerald-600">None</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">Defaulter List</p>
                      <p className="text-sm font-semibold text-emerald-600">Not Found</p>
                    </div>
                    <div className="p-3 bg-slate-50 rounded-lg">
                      <p className="text-xs text-slate-500 mb-1">Shareholding</p>
                      <p className="text-sm font-semibold text-slate-700">{director.shareholding}%</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Legal Checks Summary */}
            <div className="mt-6 bg-emerald-50 rounded-xl p-6 border border-emerald-200">
              <h4 className="text-sm font-semibold text-emerald-800 mb-4">Legal & Compliance Checks</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { check: 'ROC Charge Search', status: 'Clear' },
                  { check: 'CERSAI Search', status: 'Clear' },
                  { check: 'Court Case Search', status: 'Clear' },
                  { check: 'ECGC Caution List', status: 'Not Listed' },
                  { check: 'RBI Defaulter List', status: 'Not Listed' },
                  { check: 'SEBI Debarred List', status: 'Not Listed' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <span className="text-sm text-slate-600">{item.check}</span>
                    <span className="text-xs font-medium text-emerald-600">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                onClick={handlePrev}
                className="flex items-center gap-2 px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 4: System Recommendations */}
        {activeStep === 4 && (
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-slate-800 mb-2">System Recommendations</h2>
              <p className="text-sm text-slate-500">AI-generated recommendation based on comprehensive analysis</p>
            </div>

            {/* Recommendation Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 border border-emerald-200 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-800">APPROVE</h3>
                  <p className="text-sm text-emerald-600">Recommended for sanction with standard terms</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <p className="text-xs text-slate-500 mb-1">Confidence Score</p>
                  <p className="text-2xl font-bold text-emerald-600">87%</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-xs text-slate-500 mb-1">Risk Rating</p>
                  <p className="text-2xl font-bold text-emerald-600">Low</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="text-xs text-slate-500 mb-1">Credit Score</p>
                  <p className="text-2xl font-bold text-slate-800">{loan.bureauData.commercialScore}</p>
                </div>
              </div>
            </div>

            {/* Scoring Breakdown */}
            <div className="bg-white rounded-xl border border-slate-200 p-6 mb-6">
              <h4 className="text-sm font-semibold text-slate-700 mb-4">Scoring Breakdown</h4>
              <div className="space-y-3">
                {[
                  { factor: 'Financial Strength', score: 85, weight: 25 },
                  { factor: 'Bureau Score', score: 82, weight: 20 },
                  { factor: 'Banking Behavior', score: 88, weight: 20 },
                  { factor: 'Management Quality', score: 80, weight: 15 },
                  { factor: 'Industry Risk', score: 75, weight: 10 },
                  { factor: 'Collateral Coverage', score: 90, weight: 10 },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-slate-600">{item.factor}</span>
                      <span className="text-sm font-medium text-slate-900">{item.score}/100</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-100 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            item.score >= 80 ? 'bg-emerald-500' : item.score >= 60 ? 'bg-amber-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500 w-12 text-right">{item.weight}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended Terms */}
            <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
              <h4 className="text-sm font-semibold text-blue-800 mb-4">Recommended Sanction Terms</h4>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs text-blue-600 mb-1">Loan Amount</p>
                  <p className="text-lg font-semibold text-slate-900">
                    ₹{(loan.proposedTerms.amount / 10000000).toFixed(2)} Cr
                  </p>
                </div>
                <div>
                  <p className="text-xs text-blue-600 mb-1">Interest Rate</p>
                  <p className="text-lg font-semibold text-slate-900">{loan.proposedTerms.roi}% p.a.</p>
                </div>
                <div>
                  <p className="text-xs text-blue-600 mb-1">Tenure</p>
                  <p className="text-lg font-semibold text-slate-900">{loan.proposedTerms.tenure} months</p>
                </div>
              </div>
            </div>

            {/* Navigation Button */}
            <div className="flex justify-center gap-4 pt-6">
              <button
                onClick={handlePrev}
                className="flex items-center gap-2 px-6 py-2.5 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors"
              >
                <CheckCircle className="w-4 h-4" />
                Proceed to Decision
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
