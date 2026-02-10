import { useState } from 'react';
import { Card, CardBody } from '../../common/Card';
import type { ExtendedLoanData } from '../../../data/mockData';
import {
  MessageSquare,
  FileText,
  Building2,
  Receipt,
  BarChart3,
  FileCheck,
  Newspaper,
  AlertTriangle,
  CheckCircle,
  Send,
  Star,
} from 'lucide-react';

interface FeedbackSectionProps {
  loan: ExtendedLoanData;
}

type AccuracyRating = 'excellent' | 'minor_mistakes' | 'major_mistakes' | null;

interface AnalysisFeedback {
  accuracy: AccuracyRating;
  remarks: string;
  submitted: boolean;
}

interface FeedbackState {
  bureau: AnalysisFeedback;
  bsa: AnalysisFeedback;
  gst: AnalysisFeedback;
  annualStatement: AnalysisFeedback;
  cam: AnalysisFeedback;
  media: AnalysisFeedback;
  fraudLegal: AnalysisFeedback;
}

const initialFeedback: AnalysisFeedback = {
  accuracy: null,
  remarks: '',
  submitted: false,
};

const analysisTypes = [
  {
    id: 'bureau',
    label: 'Bureau Analysis',
    description: 'Credit bureau report analysis accuracy',
    icon: FileText,
    color: 'blue',
  },
  {
    id: 'bsa',
    label: 'Bank Statement Analysis',
    description: 'Bank statement analysis and cash flow accuracy',
    icon: Building2,
    color: 'emerald',
  },
  {
    id: 'gst',
    label: 'GST Analysis',
    description: 'GST returns analysis accuracy',
    icon: Receipt,
    color: 'violet',
  },
  {
    id: 'annualStatement',
    label: 'Annual Statement Analysis',
    description: 'Financial statements and ratios accuracy',
    icon: BarChart3,
    color: 'amber',
  },
  {
    id: 'cam',
    label: 'CAM Generation',
    description: 'Credit Appraisal Memo accuracy and quality',
    icon: FileCheck,
    color: 'indigo',
  },
  {
    id: 'media',
    label: 'Media Reports Analysis',
    description: 'News and social media analysis accuracy',
    icon: Newspaper,
    color: 'cyan',
  },
  {
    id: 'fraudLegal',
    label: 'Fraud & Legal Analysis',
    description: 'Fraud detection and legal checks accuracy',
    icon: AlertTriangle,
    color: 'rose',
  },
];

const accuracyOptions = [
  {
    value: 'excellent',
    label: 'Excellent',
    description: 'Analysis is accurate with no errors',
    color: 'emerald',
  },
  {
    value: 'minor_mistakes',
    label: 'Minor Mistakes',
    description: 'Few minor inaccuracies that don\'t affect decision',
    color: 'amber',
  },
  {
    value: 'major_mistakes',
    label: 'Major Mistakes',
    description: 'Significant errors that need correction',
    color: 'red',
  },
];

export default function FeedbackSection({ loan }: FeedbackSectionProps) {
  const [feedback, setFeedback] = useState<FeedbackState>({
    bureau: { ...initialFeedback },
    bsa: { ...initialFeedback },
    gst: { ...initialFeedback },
    annualStatement: { ...initialFeedback },
    cam: { ...initialFeedback },
    media: { ...initialFeedback },
    fraudLegal: { ...initialFeedback },
  });

  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const handleAccuracyChange = (analysisId: string, value: AccuracyRating) => {
    setFeedback((prev) => ({
      ...prev,
      [analysisId]: {
        ...prev[analysisId as keyof FeedbackState],
        accuracy: value,
      },
    }));
  };

  const handleRemarksChange = (analysisId: string, value: string) => {
    setFeedback((prev) => ({
      ...prev,
      [analysisId]: {
        ...prev[analysisId as keyof FeedbackState],
        remarks: value,
      },
    }));
  };

  const handleSubmitFeedback = (analysisId: string) => {
    setSubmittingId(analysisId);

    // Simulate API call
    setTimeout(() => {
      setFeedback((prev) => ({
        ...prev,
        [analysisId]: {
          ...prev[analysisId as keyof FeedbackState],
          submitted: true,
        },
      }));
      setSubmittingId(null);
    }, 1000);
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
      blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', iconBg: 'bg-blue-100' },
      emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', iconBg: 'bg-emerald-100' },
      violet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700', iconBg: 'bg-violet-100' },
      amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', iconBg: 'bg-amber-100' },
      indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700', iconBg: 'bg-indigo-100' },
      cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-700', iconBg: 'bg-cyan-100' },
      rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', iconBg: 'bg-rose-100' },
    };
    return colors[color] || colors.blue;
  };

  const getAccuracyColor = (value: string) => {
    switch (value) {
      case 'excellent': return 'border-emerald-500 bg-emerald-50 text-emerald-700';
      case 'minor_mistakes': return 'border-amber-500 bg-amber-50 text-amber-700';
      case 'major_mistakes': return 'border-red-500 bg-red-50 text-red-700';
      default: return 'border-slate-300 bg-white text-slate-700';
    }
  };

  // Calculate summary stats
  const submittedCount = Object.values(feedback).filter((f) => f.submitted).length;
  const totalCount = analysisTypes.length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Analysis Feedback</h1>
          <p className="text-sm text-slate-500 mt-1">
            Provide feedback on the accuracy of each analysis for {loan.applicationNumber}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg">
          <MessageSquare className="w-4 h-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">
            {submittedCount} of {totalCount} submitted
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-700">Feedback Progress</span>
          <span className="text-sm text-slate-500">{Math.round((submittedCount / totalCount) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{ width: `${(submittedCount / totalCount) * 100}%` }}
          />
        </div>
      </div>

      {/* Feedback Cards */}
      <div className="space-y-4">
        {analysisTypes.map((analysis) => {
          const Icon = analysis.icon;
          const colors = getColorClasses(analysis.color);
          const analysisFeedback = feedback[analysis.id as keyof FeedbackState];
          const isSubmitting = submittingId === analysis.id;

          return (
            <Card key={analysis.id}>
              <div className={`p-5 ${analysisFeedback.submitted ? 'bg-slate-50' : ''}`}>
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`p-3 ${colors.iconBg} rounded-xl flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${colors.text}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold text-slate-900">{analysis.label}</h3>
                      {analysisFeedback.submitted && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">
                          <CheckCircle className="w-3 h-3" />
                          Submitted
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-500 mb-4">{analysis.description}</p>

                    {analysisFeedback.submitted ? (
                      /* Submitted state - show summary */
                      <div className="bg-white rounded-lg border border-slate-200 p-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-slate-500 mb-1">Accuracy Rating</p>
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-medium ${getAccuracyColor(analysisFeedback.accuracy || '')}`}>
                              <Star className="w-3.5 h-3.5" />
                              {accuracyOptions.find((o) => o.value === analysisFeedback.accuracy)?.label || 'Not rated'}
                            </span>
                          </div>
                          <div>
                            <p className="text-xs text-slate-500 mb-1">Remarks</p>
                            <p className="text-sm text-slate-700">
                              {analysisFeedback.remarks || 'No remarks provided'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Edit state - show form */
                      <div className="space-y-4">
                        {/* Accuracy Selection */}
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Accuracy Rating <span className="text-red-500">*</span>
                          </label>
                          <div className="grid grid-cols-3 gap-3">
                            {accuracyOptions.map((option) => (
                              <button
                                key={option.value}
                                onClick={() => handleAccuracyChange(analysis.id, option.value as AccuracyRating)}
                                className={`p-3 rounded-lg border-2 text-left transition-all ${
                                  analysisFeedback.accuracy === option.value
                                    ? getAccuracyColor(option.value)
                                    : 'border-slate-200 hover:border-slate-300 bg-white'
                                }`}
                              >
                                <div className="flex items-center gap-2 mb-1">
                                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                    analysisFeedback.accuracy === option.value
                                      ? option.color === 'emerald' ? 'border-emerald-500 bg-emerald-500'
                                        : option.color === 'amber' ? 'border-amber-500 bg-amber-500'
                                        : 'border-red-500 bg-red-500'
                                      : 'border-slate-300'
                                  }`}>
                                    {analysisFeedback.accuracy === option.value && (
                                      <div className="w-2 h-2 bg-white rounded-full" />
                                    )}
                                  </div>
                                  <span className="font-medium text-sm">{option.label}</span>
                                </div>
                                <p className="text-xs text-slate-500 ml-6">{option.description}</p>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Remarks */}
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-2">
                            Remarks
                          </label>
                          <textarea
                            value={analysisFeedback.remarks}
                            onChange={(e) => handleRemarksChange(analysis.id, e.target.value)}
                            placeholder="Enter any additional comments or specific issues found..."
                            rows={3}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                          />
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end">
                          <button
                            onClick={() => handleSubmitFeedback(analysis.id)}
                            disabled={!analysisFeedback.accuracy || isSubmitting}
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                              !analysisFeedback.accuracy || isSubmitting
                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                          >
                            {isSubmitting ? (
                              <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                Submitting...
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                Submit Feedback
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Summary Card - shown when all feedback is submitted */}
      {submittedCount === totalCount && (
        <Card className="bg-emerald-50 border-emerald-200">
          <CardBody>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <h3 className="font-semibold text-emerald-800">All Feedback Submitted</h3>
                <p className="text-sm text-emerald-600 mt-1">
                  Thank you for providing feedback on all analysis sections. Your feedback helps improve our analysis accuracy.
                </p>
              </div>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
