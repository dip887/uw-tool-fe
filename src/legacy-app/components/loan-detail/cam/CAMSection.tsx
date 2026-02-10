import { useState } from 'react';
import { Card, CardBody } from '../../common/Card';
import { formatCurrency, formatIndianNumber } from '../../../utils/formatters';
import type { ExtendedLoanData } from '../../../data/mockData';
import { FileText, Download, RefreshCw, CheckCircle, Edit3, Send } from 'lucide-react';

interface CAMSectionProps {
  loan: ExtendedLoanData;
}

export default function CAMSection({ loan }: CAMSectionProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('executive');

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  const camSections = [
    { id: 'executive', label: 'Executive Summary' },
    { id: 'borrower', label: 'Borrower Profile' },
    { id: 'business', label: 'Business Analysis' },
    { id: 'financial', label: 'Financial Analysis' },
    { id: 'risk', label: 'Risk Assessment' },
    { id: 'collateral', label: 'Collateral Assessment' },
    { id: 'structure', label: 'Loan Structure' },
    { id: 'recommendation', label: 'Recommendation' },
  ];

  // Calculate financial metrics for CAM
  const revenueGrowth = ((loan.financials.revenue.fy24 - loan.financials.revenue.fy23) / loan.financials.revenue.fy23 * 100).toFixed(1);
  const netProfitMargin = ((loan.financials.netProfit.fy24 / loan.financials.revenue.fy24) * 100).toFixed(1);
  const ebitdaMargin = ((loan.financials.ebitda.fy24 / loan.financials.revenue.fy24) * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Credit Assessment Memorandum (CAM)</h1>
          <p className="text-sm text-slate-500 mt-1">
            AI-generated credit assessment for {loan.applicationNumber}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
            {isGenerating ? 'Generating...' : 'Regenerate CAM'}
          </button>
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors text-sm font-medium text-slate-700">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* CAM Status */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">CAM Status</p>
              <p className="text-sm font-semibold text-emerald-600">Generated</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Version</p>
              <p className="text-sm font-semibold text-slate-900">v2.0</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-50 rounded-lg">
              <Edit3 className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Last Updated</p>
              <p className="text-sm font-semibold text-slate-900">21 Jan 2024, 14:30</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Send className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">AI Model</p>
              <p className="text-sm font-semibold text-slate-900">GPT-4o</p>
            </div>
          </div>
        </div>
      </div>

      {/* CAM Content */}
      <div className="grid grid-cols-4 gap-6">
        {/* Section Navigation */}
        <div className="col-span-1">
          <Card>
            <CardBody className="p-0">
              <nav className="divide-y divide-slate-200">
                {camSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full px-4 py-3 text-left text-sm font-medium transition-colors ${
                      activeSection === section.id
                        ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-600'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {section.label}
                  </button>
                ))}
              </nav>
            </CardBody>
          </Card>
        </div>

        {/* Section Content */}
        <div className="col-span-3">
          <Card>
            <CardBody className="prose prose-sm max-w-none">
              {activeSection === 'executive' && (
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Executive Summary</h2>
                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-blue-600">Applicant</p>
                        <p className="text-sm font-semibold text-slate-900">{loan.companyDetails.name}</p>
                      </div>
                      <div>
                        <p className="text-xs text-blue-600">Loan Amount</p>
                        <p className="text-sm font-semibold text-slate-900">{formatCurrency(loan.appliedLoanAmount)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-blue-600">Recommendation</p>
                        <p className="text-sm font-semibold text-emerald-600">APPROVE</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {loan.companyDetails.name} is a well-established {loan.companyDetails.industry.toLowerCase()} company
                    with {loan.vintage} of operational history. The company has demonstrated consistent growth with
                    revenue increasing from {formatIndianNumber(loan.financials.revenue.fy22)} in FY22 to
                    {formatIndianNumber(loan.financials.revenue.fy24)} in FY24, representing a CAGR of approximately 16.5%.
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-3">
                    The proposed facility of {formatCurrency(loan.proposedTerms.amount)} is sought for working capital
                    requirements and business expansion. Based on comprehensive analysis of financials, bureau data,
                    banking behavior, and management quality, the application is recommended for approval subject to
                    standard terms and conditions.
                  </p>
                  <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
                    <p className="text-sm font-semibold text-emerald-700">
                      Overall Risk Rating: MODERATE | Recommended for Approval
                    </p>
                  </div>
                </div>
              )}

              {activeSection === 'borrower' && (
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Borrower Profile</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700 mb-2">Company Details</h3>
                      <table className="min-w-full text-sm">
                        <tbody className="divide-y divide-slate-200">
                          <tr>
                            <td className="py-2 text-slate-500 w-1/3">Legal Name</td>
                            <td className="py-2 font-medium">{loan.companyDetails.name}</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">CIN</td>
                            <td className="py-2 font-medium">{loan.companyDetails.cin}</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">Date of Incorporation</td>
                            <td className="py-2 font-medium">{new Date(loan.companyDetails.dateOfIncorporation).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">Industry</td>
                            <td className="py-2 font-medium">{loan.companyDetails.industry} - {loan.companyDetails.subIndustry}</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">Employee Count</td>
                            <td className="py-2 font-medium">{loan.companyDetails.employeeCount}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700 mb-2">Promoter/Director Details</h3>
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="bg-slate-50">
                            <th className="px-3 py-2 text-left font-semibold text-slate-600">Name</th>
                            <th className="px-3 py-2 text-left font-semibold text-slate-600">Designation</th>
                            <th className="px-3 py-2 text-center font-semibold text-slate-600">Shareholding</th>
                            <th className="px-3 py-2 text-left font-semibold text-slate-600">Experience</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {loan.directors.map((director, i) => (
                            <tr key={i}>
                              <td className="px-3 py-2 font-medium">{director.name}</td>
                              <td className="px-3 py-2 text-slate-600">{director.designation}</td>
                              <td className="px-3 py-2 text-center">{director.shareholding}%</td>
                              <td className="px-3 py-2 text-slate-600">{director.experience}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'financial' && (
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Financial Analysis</h2>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700 mb-2">Revenue & Profitability</h3>
                      <table className="min-w-full text-sm">
                        <thead>
                          <tr className="bg-slate-50">
                            <th className="px-3 py-2 text-left font-semibold text-slate-600">Particulars</th>
                            <th className="px-3 py-2 text-right font-semibold text-slate-600">FY22</th>
                            <th className="px-3 py-2 text-right font-semibold text-slate-600">FY23</th>
                            <th className="px-3 py-2 text-right font-semibold text-slate-600">FY24</th>
                            <th className="px-3 py-2 text-right font-semibold text-slate-600">Growth</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          <tr>
                            <td className="px-3 py-2 font-medium">Revenue</td>
                            <td className="px-3 py-2 text-right">{formatIndianNumber(loan.financials.revenue.fy22)}</td>
                            <td className="px-3 py-2 text-right">{formatIndianNumber(loan.financials.revenue.fy23)}</td>
                            <td className="px-3 py-2 text-right font-semibold">{formatIndianNumber(loan.financials.revenue.fy24)}</td>
                            <td className="px-3 py-2 text-right text-emerald-600">+{revenueGrowth}%</td>
                          </tr>
                          <tr>
                            <td className="px-3 py-2 font-medium">EBITDA</td>
                            <td className="px-3 py-2 text-right">{formatIndianNumber(loan.financials.ebitda.fy22)}</td>
                            <td className="px-3 py-2 text-right">{formatIndianNumber(loan.financials.ebitda.fy23)}</td>
                            <td className="px-3 py-2 text-right font-semibold">{formatIndianNumber(loan.financials.ebitda.fy24)}</td>
                            <td className="px-3 py-2 text-right text-emerald-600">{ebitdaMargin}%</td>
                          </tr>
                          <tr>
                            <td className="px-3 py-2 font-medium">Net Profit</td>
                            <td className="px-3 py-2 text-right">{formatIndianNumber(loan.financials.netProfit.fy22)}</td>
                            <td className="px-3 py-2 text-right">{formatIndianNumber(loan.financials.netProfit.fy23)}</td>
                            <td className="px-3 py-2 text-right font-semibold">{formatIndianNumber(loan.financials.netProfit.fy24)}</td>
                            <td className="px-3 py-2 text-right text-emerald-600">{netProfitMargin}%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700 mb-2">Key Ratios</h3>
                      <div className="grid grid-cols-4 gap-4">
                        <div className="p-3 bg-slate-50 rounded-lg text-center">
                          <p className="text-xs text-slate-500">Current Ratio</p>
                          <p className="text-lg font-semibold text-slate-900">{loan.financials.currentRatio}x</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg text-center">
                          <p className="text-xs text-slate-500">Debt/Equity</p>
                          <p className="text-lg font-semibold text-slate-900">{loan.financials.debtEquityRatio}x</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg text-center">
                          <p className="text-xs text-slate-500">Net Worth</p>
                          <p className="text-lg font-semibold text-slate-900">{formatIndianNumber(loan.financials.netWorth)}</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-lg text-center">
                          <p className="text-xs text-slate-500">Total Assets</p>
                          <p className="text-lg font-semibold text-slate-900">{formatIndianNumber(loan.financials.totalAssets)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === 'recommendation' && (
                <div>
                  <h2 className="text-lg font-semibold text-slate-900 mb-4">Final Recommendation</h2>
                  <div className="bg-emerald-50 p-4 rounded-lg mb-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-emerald-600" />
                      <div>
                        <p className="text-lg font-semibold text-emerald-700">RECOMMEND FOR APPROVAL</p>
                        <p className="text-sm text-emerald-600">Subject to standard terms and conditions</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700 mb-2">Proposed Terms</h3>
                      <table className="min-w-full text-sm">
                        <tbody className="divide-y divide-slate-200">
                          <tr>
                            <td className="py-2 text-slate-500 w-1/3">Loan Amount</td>
                            <td className="py-2 font-semibold">{formatCurrency(loan.proposedTerms.amount)}</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">Rate of Interest</td>
                            <td className="py-2 font-medium">{loan.proposedTerms.roi}% p.a. (Floating)</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">Tenure</td>
                            <td className="py-2 font-medium">{loan.proposedTerms.tenure} months</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">EMI</td>
                            <td className="py-2 font-medium">{formatCurrency(loan.proposedTerms.emi)} per month</td>
                          </tr>
                          <tr>
                            <td className="py-2 text-slate-500">Processing Fee</td>
                            <td className="py-2 font-medium">{loan.proposedTerms.processingFee}% + GST</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-700 mb-2">Conditions</h3>
                      <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                        <li>Submission of quarterly stock statements</li>
                        <li>Minimum DSCR of 1.5x to be maintained throughout tenure</li>
                        <li>No dividend distribution without bank's NOC</li>
                        <li>Margin money of 25% for working capital limits</li>
                        <li>Insurance coverage on hypothecated assets</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Placeholder for other sections */}
              {!['executive', 'borrower', 'financial', 'recommendation'].includes(activeSection) && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500">Content for {camSections.find(s => s.id === activeSection)?.label} section</p>
                  <p className="text-xs text-slate-400 mt-1">Generated using AI analysis of application data</p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
