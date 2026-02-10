import { Card, CardHeader, CardBody } from '../../common/Card';
import Badge from '../../common/Badge';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  User,
  Scale,
  AlertCircle,
} from 'lucide-react';

interface FraudLegalSectionProps {
  loan: ExtendedLoanData;
}

export default function FraudLegalSection({ loan }: FraudLegalSectionProps) {
  // Mock due diligence data for directors
  const directorDD = loan.directors.map((director, index) => ({
    ...director,
    cibilScore: loan.bureauData.promoterScore - index * 10,
    panStatus: 'Verified',
    aadharStatus: 'Linked',
    courtCases: 0,
    defaulterList: 'Not Found',
    negativeNews: 'None',
    politicalExposure: 'No',
    otherDirectorships: index === 0 ? 2 : index === 1 ? 1 : 0,
    relatedPartyTransactions: index === 0 ? 'Yes - Group Company' : 'None',
  }));

  // Mock legal checks
  const legalChecks = [
    { check: 'ROC Charge Search', status: 'Clear', details: 'No pending charges found', date: '21 Jan 2024' },
    { check: 'CERSAI Search', status: 'Clear', details: 'Collateral not encumbered', date: '21 Jan 2024' },
    { check: 'Court Case Search', status: 'Clear', details: 'No pending litigation', date: '21 Jan 2024' },
    { check: 'ECGC Caution List', status: 'Clear', details: 'Entity not listed', date: '21 Jan 2024' },
    { check: 'RBI Defaulter List', status: 'Clear', details: 'Not in wilful defaulter list', date: '21 Jan 2024' },
    { check: 'SEBI Debarred List', status: 'Clear', details: 'Directors not debarred', date: '21 Jan 2024' },
  ];

  // Mock fraud indicators
  const fraudIndicators = [
    { indicator: 'Document Authenticity', status: 'Pass', score: 95, details: 'All documents verified through official sources' },
    { indicator: 'Address Verification', status: 'Pass', score: 100, details: 'Registered address matches MCA records' },
    { indicator: 'Identity Verification', status: 'Pass', score: 98, details: 'PAN-Aadhar linkage confirmed for all directors' },
    { indicator: 'Bank Statement Tampering', status: 'Pass', score: 100, details: 'Digital signature verified on bank statements' },
    { indicator: 'Financial Statement Integrity', status: 'Pass', score: 92, details: 'Audited by registered CA, no qualifications' },
    { indicator: 'GST Return Cross-Check', status: 'Pass', score: 96, details: 'Turnover matches between GST and financials' },
  ];

  // Mock risk matrix
  const riskMatrix = [
    { category: 'Credit Risk', level: 'Low', score: 'A', color: 'emerald' },
    { category: 'Operational Risk', level: 'Low', score: 'A', color: 'emerald' },
    { category: 'Industry Risk', level: 'Moderate', score: 'B', color: 'amber' },
    { category: 'Management Risk', level: 'Low', score: 'A', color: 'emerald' },
    { category: 'Concentration Risk', level: 'Moderate', score: 'B', color: 'amber' },
    { category: 'Compliance Risk', level: 'Low', score: 'A', color: 'emerald' },
  ];

  const overallFraudScore = Math.round(fraudIndicators.reduce((sum, i) => sum + i.score, 0) / fraudIndicators.length);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Fraud & Legal Analysis</h1>
          <p className="text-sm text-slate-500 mt-1">
            Due diligence checks and fraud risk assessment for {loan.companyDetails.name}
          </p>
        </div>
        <Badge variant="success" dot>All Checks Complete</Badge>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Shield className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Fraud Score</p>
              <p className="text-lg font-semibold text-emerald-600">{overallFraudScore}/100</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <Scale className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Legal Status</p>
              <p className="text-lg font-semibold text-emerald-600">Clear</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <User className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Director DD</p>
              <p className="text-lg font-semibold text-emerald-600">{loan.directors.length}/{loan.directors.length} Clear</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Risk Flags</p>
              <p className="text-lg font-semibold text-emerald-600">None</p>
            </div>
          </div>
        </div>
      </div>

      {/* Director Due Diligence */}
      <Card>
        <CardHeader title="Director Due Diligence" subtitle="Comprehensive background verification of all directors" />
        <CardBody>
          <div className="space-y-4">
            {directorDD.map((director, i) => (
              <div key={i} className="border border-slate-200 rounded-xl p-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{director.name}</h3>
                      <p className="text-sm text-slate-500">{director.designation} | DIN: {director.din}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium">
                      <CheckCircle className="w-3.5 h-3.5 inline mr-1" />
                      All Clear
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">CIBIL Score</p>
                    <p className="text-sm font-semibold text-emerald-600">{director.cibilScore}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">PAN Status</p>
                    <p className="text-sm font-semibold text-emerald-600">{director.panStatus}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Court Cases</p>
                    <p className="text-sm font-semibold text-emerald-600">{director.courtCases}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Defaulter List</p>
                    <p className="text-sm font-semibold text-emerald-600">{director.defaulterList}</p>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 mt-3">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Negative News</p>
                    <p className="text-sm font-semibold text-slate-600">{director.negativeNews}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">PEP Status</p>
                    <p className="text-sm font-semibold text-emerald-600">{director.politicalExposure}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Other Directorships</p>
                    <p className="text-sm font-semibold text-slate-600">{director.otherDirectorships}</p>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-500 mb-1">Related Party Txns</p>
                    <p className="text-sm font-semibold text-slate-600">{director.relatedPartyTransactions}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardBody>
      </Card>

      {/* Legal Checks & Fraud Indicators */}
      <div className="grid grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Legal & Compliance Checks" subtitle="Statutory database searches" />
          <CardBody>
            <div className="space-y-3">
              {legalChecks.map((check, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-emerald-600" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">{check.check}</p>
                      <p className="text-xs text-slate-500">{check.details}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-medium">
                      {check.status}
                    </span>
                    <p className="text-xs text-slate-400 mt-1">{check.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Fraud Detection Indicators" subtitle="Document and data integrity checks" />
          <CardBody>
            <div className="space-y-3">
              {fraudIndicators.map((indicator, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-900">{indicator.indicator}</span>
                    <span className={`text-sm font-semibold ${indicator.score >= 90 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {indicator.score}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${indicator.score >= 90 ? 'bg-emerald-500' : 'bg-amber-500'}`}
                      style={{ width: `${indicator.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{indicator.details}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-emerald-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-emerald-700">Overall Fraud Score</span>
                <span className="text-lg font-bold text-emerald-700">{overallFraudScore}/100</span>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Risk Matrix */}
      <Card>
        <CardHeader title="Risk Assessment Matrix" subtitle="Comprehensive risk categorization" />
        <CardBody>
          <div className="grid grid-cols-6 gap-4">
            {riskMatrix.map((risk, i) => (
              <div key={i} className={`p-4 rounded-xl text-center bg-${risk.color}-50 border border-${risk.color}-200`}>
                <p className="text-xs text-slate-500 mb-2">{risk.category}</p>
                <div className={`w-12 h-12 mx-auto rounded-full bg-${risk.color}-100 flex items-center justify-center mb-2`}>
                  <span className={`text-xl font-bold text-${risk.color}-700`}>{risk.score}</span>
                </div>
                <p className={`text-sm font-semibold text-${risk.color}-700`}>{risk.level}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-sm text-slate-600">Low Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-sm text-slate-600">Moderate Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-sm text-slate-600">High Risk</span>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader title="Due Diligence Summary" subtitle="Key findings and observations" />
        <CardBody>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-emerald-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Positive Findings
              </h4>
              <ul className="space-y-2">
                {[
                  'All directors have clean background with no adverse remarks',
                  'No pending court cases or litigation against company or directors',
                  'Company not listed in any defaulter or caution lists',
                  'All documents verified and found authentic',
                  'No negative media coverage or reputational concerns',
                  'Promoters not politically exposed persons (PEP)',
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
                Points to Monitor
              </h4>
              <ul className="space-y-2">
                {[
                  'MD has 2 other active directorships in group companies',
                  'Related party transactions exist with group company',
                  'Industry (Manufacturing) faces moderate cyclical risk',
                  'Top customer concentration at 25% of revenue',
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
