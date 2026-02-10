import { Card, CardHeader, CardBody } from '../../common/Card';
import Badge from '../../common/Badge';
import { CheckCircle, Clock, Building2, Users, TrendingUp, FileText } from 'lucide-react';
import { formatCurrency, formatIndianNumber } from '../../../utils/formatters';
import type { ExtendedLoanData } from '../../../data/mockData';

interface SummarySectionProps {
  loan: ExtendedLoanData;
}

const StatusPill = ({ status, variant }: { status: string; variant: 'green' | 'amber' | 'red' }) => {
  const colors = {
    green: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    red: 'bg-red-50 border-red-200 text-red-700',
  };
  const dotColors = {
    green: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${colors[variant]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`}></span>
      {status}
    </span>
  );
};

export default function SummarySection({ loan }: SummarySectionProps) {
  const processingStages = [
    { stage: 'Application Received', date: '20 Jan 2024, 10:30', status: 'completed', note: 'Documents collected' },
    { stage: 'Bureau Analysis', date: '21 Jan 2024, 10:45', status: 'completed', note: `Score: ${loan.bureauData.commercialScore}` },
    { stage: 'Financial Analysis', date: '21 Jan 2024, 11:30', status: 'completed', note: 'FY22-FY24 analyzed' },
    { stage: 'Due Diligence', date: '21 Jan 2024, 13:00', status: 'completed', note: 'Directors verified' },
    { stage: 'UW Review', date: '21 Jan 2024, 14:30', status: 'completed', note: 'Analysis complete' },
    { stage: 'Decision', date: null, status: 'pending', note: 'Awaiting decision' },
  ];

  // Calculate financial growth
  const revenueGrowth = ((loan.financials.revenue.fy24 - loan.financials.revenue.fy23) / loan.financials.revenue.fy23 * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Loan Summary</h1>
          <p className="text-sm text-slate-500 mt-1">
            Application ID: <strong>{loan.applicationNumber}</strong>
            &nbsp;|&nbsp; Product: <strong>{loan.loanType === 'BL-Secured' ? 'Business Loan (Secured)' : 'Business Loan (Unsecured)'}</strong>
            &nbsp;|&nbsp; Applied: <strong>{formatCurrency(loan.appliedLoanAmount)}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="success" dot>Processed</Badge>
          <Badge variant="gray">Channel: Direct</Badge>
          <Badge variant="gray">Branch: Mumbai HO</Badge>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Building2 className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Company Vintage</p>
              <p className="text-lg font-semibold text-slate-900">{loan.vintage}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Revenue (FY24)</p>
              <p className="text-lg font-semibold text-slate-900">{formatIndianNumber(loan.financials.revenue.fy24)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-violet-50 rounded-lg">
              <FileText className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Commercial CIBIL</p>
              <p className="text-lg font-semibold text-slate-900">{loan.bureauData.commercialScore}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Users className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Employees</p>
              <p className="text-lg font-semibold text-slate-900">{loan.companyDetails.employeeCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Processing Timeline */}
      <Card>
        <CardHeader title="Processing Timeline" subtitle="End-to-end lifecycle of document processing" />
        <CardBody>
          <div className="relative flex justify-between items-start gap-4 overflow-x-auto py-4 px-2">
            {/* Connecting line */}
            <div className="absolute top-8 left-12 right-12 h-0.5 bg-slate-200 z-0"></div>

            {processingStages.map((step, index) => (
              <div key={index} className="relative z-10 flex-1 min-w-[130px] text-center">
                <div className={`w-7 h-7 mx-auto mb-2 rounded-full border-2 flex items-center justify-center ${
                  step.status === 'completed'
                    ? 'bg-emerald-500 border-emerald-500'
                    : step.status === 'in-progress'
                    ? 'bg-white border-blue-500'
                    : 'bg-white border-slate-300'
                }`}>
                  {step.status === 'completed' && (
                    <CheckCircle className="w-4 h-4 text-white" />
                  )}
                  {step.status === 'in-progress' && (
                    <Clock className="w-3 h-3 text-blue-500" />
                  )}
                </div>
                <div className="text-xs font-semibold text-slate-900">{step.stage}</div>
                <div className="text-xs text-slate-500 mt-0.5">{step.date || '-'}</div>
                <div className="text-xs text-emerald-600 mt-0.5">{step.note}</div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Main Grid: Company + Risk */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Company Details */}
        <Card>
          <CardHeader title="Company Profile" subtitle="Entity details and management" />
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div className="text-slate-500">Company Name</div>
              <div className="font-medium text-slate-900">{loan.companyDetails.name}</div>

              <div className="text-slate-500">CIN</div>
              <div className="font-medium text-slate-700 text-xs">{loan.companyDetails.cin}</div>

              <div className="text-slate-500">PAN</div>
              <div className="font-medium">{loan.companyDetails.pan}</div>

              <div className="text-slate-500">GSTIN</div>
              <div className="font-medium">{loan.companyDetails.gstin}</div>

              <div className="text-slate-500">Industry</div>
              <div className="font-medium">{loan.companyDetails.industry} - {loan.companyDetails.subIndustry}</div>

              <div className="text-slate-500">Date of Incorporation</div>
              <div className="font-medium">{new Date(loan.companyDetails.dateOfIncorporation).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>

              <div className="text-slate-500">Employees</div>
              <div className="font-medium">{loan.companyDetails.employeeCount}</div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-700 mb-2">Registered Address</h4>
              <p className="text-sm text-slate-600">{loan.companyDetails.registeredAddress}</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-700 mb-2">Directors / Promoters</h4>
              <div className="space-y-2">
                {loan.directors.map((director, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-slate-900">{director.name}</p>
                      <p className="text-xs text-slate-500">{director.designation} | DIN: {director.din}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-blue-600">{director.shareholding}%</p>
                      <p className="text-xs text-slate-500">{director.experience}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Risk & Checks Summary */}
        <Card>
          <CardHeader title="Risk Assessment Summary" subtitle="Bureau, Banking, and Due Diligence status" />
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div className="text-slate-500">Commercial Bureau Score</div>
              <div>
                <StatusPill
                  status={`${loan.bureauData.commercialScore} - ${loan.bureauData.commercialScore >= 700 ? 'Good' : 'Fair'}`}
                  variant={loan.bureauData.commercialScore >= 700 ? 'green' : 'amber'}
                />
              </div>

              <div className="text-slate-500">Promoter CIBIL Score</div>
              <div>
                <StatusPill
                  status={`${loan.bureauData.promoterScore} - Excellent`}
                  variant="green"
                />
              </div>

              <div className="text-slate-500">GST Filing Status</div>
              <div>
                <StatusPill status="Regular Filer - Compliant" variant="green" />
              </div>

              <div className="text-slate-500">Banking Analysis</div>
              <div>
                <StatusPill
                  status={`Healthy - ${(loan.bankingData.chequeBounceRate * 100).toFixed(1)}% bounce`}
                  variant={loan.bankingData.chequeBounceRate < 0.02 ? 'green' : 'amber'}
                />
              </div>

              <div className="text-slate-500">Fraud Check</div>
              <div>
                <StatusPill status="Clear - No negative records" variant="green" />
              </div>

              <div className="text-slate-500">Legal Status</div>
              <div>
                <StatusPill status="Clear - No litigation" variant="green" />
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-700 mb-2">Key Financial Metrics</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50 rounded-lg text-center">
                  <p className="text-xs text-slate-500">Revenue Growth</p>
                  <p className="text-lg font-semibold text-emerald-600">+{revenueGrowth}%</p>
                  <p className="text-xs text-slate-400">YoY</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg text-center">
                  <p className="text-xs text-slate-500">Current Ratio</p>
                  <p className="text-lg font-semibold text-blue-600">{loan.financials.currentRatio}x</p>
                  <p className="text-xs text-slate-400">Liquidity</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg text-center">
                  <p className="text-xs text-slate-500">D/E Ratio</p>
                  <p className="text-lg font-semibold text-violet-600">{loan.financials.debtEquityRatio}x</p>
                  <p className="text-xs text-slate-400">Leverage</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-slate-700 mb-2">Existing Exposure</h4>
              <div className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden">
                <table className="min-w-full text-xs">
                  <thead className="bg-blue-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-slate-600">Metric</th>
                      <th className="px-3 py-2 text-right font-semibold text-slate-600">Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="px-3 py-2">Active Credit Accounts</td>
                      <td className="px-3 py-2 text-right font-medium">{loan.bureauData.activeAccounts}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Total Exposure</td>
                      <td className="px-3 py-2 text-right font-medium">{formatIndianNumber(loan.bureauData.totalExposure)}</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">Overdue Amount</td>
                      <td className="px-3 py-2 text-right font-medium text-emerald-600">
                        {loan.bureauData.overdueAmount === 0 ? 'Nil' : formatCurrency(loan.bureauData.overdueAmount)}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2">DPD 90+ (Last 24 months)</td>
                      <td className="px-3 py-2 text-right font-medium text-emerald-600">{loan.bureauData.dpd90Plus}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Proposed Terms & Collateral */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Proposed Loan Terms */}
        <Card>
          <CardHeader title="Proposed Loan Terms" subtitle="Facility structure and pricing" />
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div className="text-slate-500">Loan Amount</div>
              <div className="font-semibold text-slate-900">{formatCurrency(loan.proposedTerms.amount)}</div>

              <div className="text-slate-500">Rate of Interest</div>
              <div className="font-medium">{loan.proposedTerms.roi}% p.a. (Floating)</div>

              <div className="text-slate-500">Tenure</div>
              <div className="font-medium">{loan.proposedTerms.tenure} months</div>

              <div className="text-slate-500">EMI</div>
              <div className="font-medium">{formatCurrency(loan.proposedTerms.emi)} / month</div>

              <div className="text-slate-500">Processing Fee</div>
              <div className="font-medium">{loan.proposedTerms.processingFee}% + GST</div>

              <div className="text-slate-500">Loan Type</div>
              <div className="font-medium">{loan.loanType === 'BL-Secured' ? 'Secured' : 'Unsecured'}</div>
            </div>

            {loan.collateral && (
              <div className="mt-4 pt-4 border-t border-slate-200">
                <h4 className="text-xs font-semibold text-slate-700 mb-3">Collateral Details</h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                  <div className="text-slate-500">Type</div>
                  <div className="font-medium">{loan.collateral.type}</div>

                  <div className="text-slate-500">Description</div>
                  <div className="font-medium text-xs">{loan.collateral.description}</div>

                  <div className="text-slate-500">Market Value</div>
                  <div className="font-medium">{formatCurrency(loan.collateral.marketValue)}</div>

                  <div className="text-slate-500">Forced Sale Value</div>
                  <div className="font-medium">{formatCurrency(loan.collateral.forcedSaleValue)}</div>

                  <div className="text-slate-500">LTV Ratio</div>
                  <div>
                    <StatusPill
                      status={`${loan.collateral.ltv}% - ${loan.collateral.ltv <= 60 ? 'Comfortable' : 'Elevated'}`}
                      variant={loan.collateral.ltv <= 60 ? 'green' : 'amber'}
                    />
                  </div>
                </div>
              </div>
            )}
          </CardBody>
        </Card>

        {/* UW Comments */}
        <Card>
          <CardHeader title="UW Notes & Comments" subtitle="Summary remarks from analysis" />
          <CardBody>
            <div className="space-y-3">
              {[
                {
                  role: 'System Analysis',
                  date: '21 Jan 2024, 14:30',
                  tags: ['Auto-Generated'],
                  content: `Company shows strong financial performance with ${revenueGrowth}% revenue growth YoY. EBITDA margins are healthy at ${((loan.financials.ebitda.fy24 / loan.financials.revenue.fy24) * 100).toFixed(1)}%. Current ratio of ${loan.financials.currentRatio}x indicates adequate liquidity.`,
                },
                {
                  role: 'Bureau Analysis',
                  date: '21 Jan 2024, 10:45',
                  tags: ['Risk: Normal', 'Score: Good'],
                  content: `Commercial CIBIL score of ${loan.bureauData.commercialScore} is in acceptable range. Promoter CIBIL of ${loan.bureauData.promoterScore} is excellent. No DPD 90+ in last 24 months. Existing exposure of ${formatIndianNumber(loan.bureauData.totalExposure)} with ${loan.bureauData.activeAccounts} active accounts.`,
                },
                {
                  role: 'UW Review',
                  date: '21 Jan 2024, 14:30',
                  tags: ['Policy Check: Pass', 'Deviation: Nil'],
                  content: 'All documents verified. Financial analysis complete. GST returns match with reported turnover. Bank statements show healthy cash flows. Recommend for approval subject to standard conditions.',
                },
              ].map((comment, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-slate-700">{comment.role}</span>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-wrap gap-1">
                        {comment.tags.map((tag, j) => (
                          <span key={j} className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 text-blue-600">{tag}</span>
                        ))}
                      </div>
                      <span className="text-xs text-slate-400">{comment.date}</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{comment.content}</p>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
