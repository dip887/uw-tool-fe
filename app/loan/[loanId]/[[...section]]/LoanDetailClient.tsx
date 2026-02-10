'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { StatusBadge, LoanTypeBadge } from '@/legacy-app/components/common/Badge';
import { formatCurrency } from '@/legacy-app/utils/formatters';
import { getLoanById } from '@/legacy-app/data/mockData';
import {
  LayoutDashboard,
  FileText,
  Building2,
  Receipt,
  BarChart3,
  FolderOpen,
  Newspaper,
  FileCheck,
  AlertTriangle,
  MessageSquare,
  CheckCircle,
  History,
  ArrowLeft,
  Loader2,
} from 'lucide-react';

// Section components
import SummarySection from '@/legacy-app/components/loan-detail/summary/SummarySection';
import BureauSection from '@/legacy-app/components/loan-detail/bureau/BureauSection';
import BSASection from '@/legacy-app/components/loan-detail/bsa/BSASection';
import GSTSection from '@/legacy-app/components/loan-detail/gst/GSTSection';
import AnnualStatementsSection from '@/legacy-app/components/loan-detail/annual-statements/AnnualStatementsSection';
import DocumentsSection from '@/legacy-app/components/loan-detail/media/DocumentsSection';
import MediaSection from '@/legacy-app/components/loan-detail/media/MediaSection';
import CAMSection from '@/legacy-app/components/loan-detail/cam/CAMSection';
import FraudLegalSection from '@/legacy-app/components/loan-detail/fraud-legal/FraudLegalSection';
import FeedbackSection from '@/legacy-app/components/loan-detail/feedback/FeedbackSection';
import DecisionSection from '@/legacy-app/components/loan-detail/decision/DecisionSection';
import ChatPanel from '@/legacy-app/components/chatbot/ChatPanel';

type SidebarSection =
  | 'summary'
  | 'bureau'
  | 'bsa'
  | 'gst'
  | 'annual-statements'
  | 'documents'
  | 'media'
  | 'cam'
  | 'fraud-legal'
  | 'feedback'
  | 'decision'
  | 'history';

const sidebarItems: { id: SidebarSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'summary', label: 'Summary', icon: LayoutDashboard },
  { id: 'bureau', label: 'Bureau', icon: FileText },
  { id: 'bsa', label: 'BSA', icon: Building2 },
  { id: 'gst', label: 'GST', icon: Receipt },
  { id: 'annual-statements', label: 'Annual Statements', icon: BarChart3 },
  { id: 'documents', label: 'Documents', icon: FolderOpen },
  { id: 'media', label: 'Media', icon: Newspaper },
  { id: 'cam', label: 'CAM', icon: FileCheck },
  { id: 'fraud-legal', label: 'Fraud & Legal', icon: AlertTriangle },
  { id: 'feedback', label: 'Feedback', icon: MessageSquare },
  { id: 'decision', label: 'Decision', icon: CheckCircle },
  { id: 'history', label: 'History', icon: History },
];

interface LoanDetailClientProps {
  loanId: string;
  section: string;
}

export default function LoanDetailClient({ loanId, section }: LoanDetailClientProps) {
  const pathname = usePathname();
  const [isChatOpen, setIsChatOpen] = useState(false);

  const loan = getLoanById(loanId);

  if (!loan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-slate-900">Loan not found</h2>
          <p className="text-slate-500 mt-2">The requested loan application could not be found.</p>
          <Link href="/worklist" className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-700">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Worklist
          </Link>
        </div>
      </div>
    );
  }

  const renderSection = () => {
    switch (section) {
      case 'summary':
        return <SummarySection loan={loan} />;
      case 'bureau':
        return <BureauSection loan={loan} />;
      case 'bsa':
        return <BSASection loan={loan} />;
      case 'gst':
        return <GSTSection loan={loan} />;
      case 'annual-statements':
        return <AnnualStatementsSection loan={loan} />;
      case 'documents':
        return <DocumentsSection loan={loan} />;
      case 'media':
        return <MediaSection loan={loan} />;
      case 'cam':
        return <CAMSection loan={loan} />;
      case 'fraud-legal':
        return <FraudLegalSection loan={loan} />;
      case 'feedback':
        return <FeedbackSection loan={loan} />;
      case 'decision':
        return <DecisionSection loan={loan} />;
      case 'history':
        return <HistorySection loan={loan} />;
      default:
        return <SummarySection loan={loan} />;
    }
  };

  return (
    <>
      <div className="flex min-h-[calc(100vh-64px)]">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 flex-shrink-0">
          {/* Loan info header */}
          <div className="p-4 border-b border-slate-200">
            <Link
              href="/worklist"
              className="flex items-center text-sm text-slate-500 hover:text-slate-700 mb-3"
            >
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Worklist
            </Link>
            <h2 className="font-semibold text-slate-900 truncate">{loan.applicationNumber}</h2>
            <p className="text-sm text-slate-600 truncate mt-1">{loan.companyName}</p>
            <p className="text-xs text-slate-500 truncate">{loan.borrowerName} (Promoter)</p>
            <div className="flex flex-wrap gap-1.5 mt-3">
              <StatusBadge status={loan.status} size="sm" />
              <LoanTypeBadge type={loan.loanType} size="sm" />
            </div>
            <div className="mt-3 pt-3 border-t border-slate-100">
              <p className="text-xs text-slate-500">Applied Amount</p>
              <p className="text-lg font-semibold text-slate-900">
                {formatCurrency(loan.appliedLoanAmount)}
              </p>
            </div>
            <div className="mt-2">
              <p className="text-xs text-slate-500">Industry</p>
              <p className="text-sm font-medium text-slate-700">{loan.industry}</p>
            </div>
            <div className="mt-2">
              <p className="text-xs text-slate-500">Vintage</p>
              <p className="text-sm font-medium text-slate-700">{loan.vintage}</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const href = `/loan/${loanId}/${item.id}`;
              const isActive = section === item.id;
              return (
                <Link
                  key={item.id}
                  href={href}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto bg-slate-50">
          {renderSection()}
        </main>
      </div>

      {/* Chat Panel */}
      {isChatOpen && <ChatPanel onClose={() => setIsChatOpen(false)} />}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
          <span className="font-medium">UW Assistant</span>
        </button>
      )}
    </>
  );
}

// History Section (same as in legacy)
function HistorySection({ loan }: { loan: any }) {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">Application History</h2>
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="space-y-4">
          {[
            { date: '21 Jan 2024, 14:30', user: 'System', action: 'Processing completed', detail: 'All analyses completed successfully' },
            { date: '21 Jan 2024, 12:15', user: 'System', action: 'GST analysis completed', detail: 'Regular filing status confirmed' },
            { date: '21 Jan 2024, 11:30', user: 'System', action: 'BSA analysis completed', detail: 'Healthy cash flows detected' },
            { date: '21 Jan 2024, 10:45', user: 'System', action: 'Bureau analysis completed', detail: 'Commercial CIBIL: 742' },
            { date: '20 Jan 2024, 16:00', user: 'System', action: 'Financial analysis started', detail: 'Processing FY22-FY24 statements' },
            { date: '20 Jan 2024, 14:30', user: 'Rahul Sharma', action: 'Documents verified', detail: 'All mandatory documents received' },
            { date: '20 Jan 2024, 10:30', user: 'System', action: 'Application received', detail: `Application ${loan.applicationNumber} created` },
          ].map((event, i) => (
            <div key={i} className="flex gap-4">
              <div className="w-32 flex-shrink-0">
                <p className="text-xs text-slate-500">{event.date}</p>
              </div>
              <div className="flex-1 pb-4 border-b border-slate-100 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-900">{event.action}</span>
                  <span className="text-xs text-slate-400">by {event.user}</span>
                </div>
                <p className="text-sm text-slate-600 mt-0.5">{event.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
