import { useState, useRef } from 'react';
import Link from 'next/link';
import {
  Upload,
  List,
  FileText,
  Building2,
  Receipt,
  BarChart3,
  Newspaper,
  FileSearch,
  CheckCircle,
  X,
  AlertCircle,
  Search,
  Filter,
  RefreshCw,
  TrendingUp,
  Clock,
  Loader2,
  PieChart,
  AlertTriangle,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  Archive,
} from 'lucide-react';
import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableHeader,
  TableCell,
} from '../components/common/Table';
import { Card } from '../components/common/Card';
import { StatusBadge, LoanTypeBadge } from '../components/common/Badge';
import Button from '../components/common/Button';
import type { LoanApplication, LoanType, LoanStatus } from '../types';
import { formatCurrency, formatDateTime } from '../utils/formatters';

// Mock data - 10 Business Loan applications
const mockLoans: LoanApplication[] = [
  {
    id: '1',
    applicationNumber: 'BL2024000101',
    borrowerName: 'Rajesh Mehta',
    companyName: 'Mehta Industries Pvt Ltd',
    borrowerId: 'B001',
    appliedLoanAmount: 50000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2024-01-20T10:30:00Z',
    processingCompletedDateTime: '2024-01-21T14:30:00Z',
    status: 'Processed',
    assignedTo: 'UW001',
    priority: 'High',
    industry: 'Manufacturing',
    vintage: '12 years',
  },
  {
    id: '2',
    applicationNumber: 'BL2024000102',
    borrowerName: 'Priya Sharma',
    companyName: 'TechnoSoft Solutions Ltd',
    borrowerId: 'B002',
    appliedLoanAmount: 25000000,
    customerSegment: 'Business',
    loanType: 'BL-Unsecured',
    dataReceivedDateTime: '2024-01-20T11:15:00Z',
    processingCompletedDateTime: '2024-01-21T16:00:00Z',
    status: 'Processed',
    assignedTo: 'UW002',
    priority: 'Medium',
    industry: 'IT Services',
    vintage: '8 years',
  },
  {
    id: '3',
    applicationNumber: 'BL2024000103',
    borrowerName: 'Amit Patel',
    companyName: 'Gujarat Textiles Co',
    borrowerId: 'B003',
    appliedLoanAmount: 75000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2024-01-19T09:00:00Z',
    processingCompletedDateTime: null,
    status: 'Processing',
    assignedTo: 'UW001',
    priority: 'High',
    industry: 'Textiles',
    vintage: '25 years',
  },
  {
    id: '4',
    applicationNumber: 'BL2024000104',
    borrowerName: 'Sunita Reddy',
    companyName: 'Reddy Pharma Exports',
    borrowerId: 'B004',
    appliedLoanAmount: 100000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2024-01-18T14:20:00Z',
    processingCompletedDateTime: '2024-01-20T10:00:00Z',
    status: 'Processed',
    assignedTo: 'UW003',
    priority: 'High',
    industry: 'Pharmaceuticals',
    vintage: '18 years',
  },
  {
    id: '5',
    applicationNumber: 'BL2024000105',
    borrowerName: 'Vikram Singh',
    companyName: 'Northern Agro Foods',
    borrowerId: 'B005',
    appliedLoanAmount: 35000000,
    customerSegment: 'Business',
    loanType: 'BL-Unsecured',
    dataReceivedDateTime: '2024-01-19T16:45:00Z',
    processingCompletedDateTime: null,
    status: 'Processing',
    assignedTo: 'UW002',
    priority: 'Medium',
    industry: 'Food Processing',
    vintage: '6 years',
  },
  {
    id: '6',
    applicationNumber: 'BL2024000106',
    borrowerName: 'Ananya Krishnan',
    companyName: 'KK Auto Components',
    borrowerId: 'B006',
    appliedLoanAmount: 45000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2024-01-17T10:00:00Z',
    processingCompletedDateTime: '2024-01-19T15:30:00Z',
    status: 'Processed',
    assignedTo: 'UW001',
    priority: 'Medium',
    industry: 'Auto Components',
    vintage: '15 years',
  },
  {
    id: '7',
    applicationNumber: 'BL2024000107',
    borrowerName: 'Mohammed Farooq',
    companyName: 'Deccan Exports Ltd',
    borrowerId: 'B007',
    appliedLoanAmount: 60000000,
    customerSegment: 'Business',
    loanType: 'BL-Unsecured',
    dataReceivedDateTime: '2024-01-20T08:30:00Z',
    processingCompletedDateTime: null,
    status: 'Processing',
    assignedTo: 'UW003',
    priority: 'High',
    industry: 'Trading',
    vintage: '10 years',
  },
  {
    id: '8',
    applicationNumber: 'BL2024000108',
    borrowerName: 'Deepak Gupta',
    companyName: 'Gupta Steel Works',
    borrowerId: 'B008',
    appliedLoanAmount: 80000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2024-01-16T11:00:00Z',
    processingCompletedDateTime: '2024-01-18T17:00:00Z',
    status: 'Processed',
    assignedTo: 'UW002',
    priority: 'High',
    industry: 'Steel',
    vintage: '20 years',
  },
  {
    id: '9',
    applicationNumber: 'BL2024000109',
    borrowerName: 'Kavitha Nair',
    companyName: 'Kerala Spices Trading',
    borrowerId: 'B009',
    appliedLoanAmount: 20000000,
    customerSegment: 'Business',
    loanType: 'BL-Unsecured',
    dataReceivedDateTime: '2024-01-21T09:15:00Z',
    processingCompletedDateTime: null,
    status: 'Processing',
    assignedTo: null,
    priority: 'Low',
    industry: 'Spices Trading',
    vintage: '5 years',
  },
  {
    id: '10',
    applicationNumber: 'BL2024000110',
    borrowerName: 'Rahul Agarwal',
    companyName: 'Agarwal Constructions',
    borrowerId: 'B010',
    appliedLoanAmount: 150000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2024-01-15T13:00:00Z',
    processingCompletedDateTime: '2024-01-18T11:30:00Z',
    status: 'Processed',
    assignedTo: 'UW001',
    priority: 'High',
    industry: 'Construction',
    vintage: '22 years',
  },
];

// Archived loans - decisions made > 3 months ago
interface ArchivedLoan extends LoanApplication {
  decisionDate: string;
  decision: 'Approved' | 'Rejected' | 'Hold';
  decidedBy: string;
}

const archivedLoans: ArchivedLoan[] = [
  {
    id: '1',
    applicationNumber: 'BL2023000045',
    borrowerName: 'Rajesh Mehta',
    companyName: 'Mehta Industries Pvt Ltd',
    borrowerId: 'B001',
    appliedLoanAmount: 50000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2023-08-10T10:30:00Z',
    processingCompletedDateTime: '2023-08-12T14:30:00Z',
    status: 'Processed',
    assignedTo: 'UW001',
    priority: 'High',
    industry: 'Manufacturing',
    vintage: '12 years',
    decisionDate: '2023-08-15T10:00:00Z',
    decision: 'Approved',
    decidedBy: 'Rahul Sharma',
  },
  {
    id: '2',
    applicationNumber: 'BL2023000052',
    borrowerName: 'Priya Sharma',
    companyName: 'TechnoSoft Solutions Ltd',
    borrowerId: 'B002',
    appliedLoanAmount: 25000000,
    customerSegment: 'Business',
    loanType: 'BL-Unsecured',
    dataReceivedDateTime: '2023-07-20T11:15:00Z',
    processingCompletedDateTime: '2023-07-22T16:00:00Z',
    status: 'Processed',
    assignedTo: 'UW002',
    priority: 'Medium',
    industry: 'IT Services',
    vintage: '8 years',
    decisionDate: '2023-07-25T14:00:00Z',
    decision: 'Approved',
    decidedBy: 'Priya Mehta',
  },
  {
    id: '4',
    applicationNumber: 'BL2023000061',
    borrowerName: 'Sunita Reddy',
    companyName: 'Reddy Pharma Exports',
    borrowerId: 'B004',
    appliedLoanAmount: 100000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2023-06-15T09:00:00Z',
    processingCompletedDateTime: '2023-06-17T15:30:00Z',
    status: 'Processed',
    assignedTo: 'UW001',
    priority: 'High',
    industry: 'Pharmaceuticals',
    vintage: '18 years',
    decisionDate: '2023-06-20T11:00:00Z',
    decision: 'Rejected',
    decidedBy: 'Amit Patel',
  },
  {
    id: '6',
    applicationNumber: 'BL2023000078',
    borrowerName: 'Ananya Krishnan',
    companyName: 'KK Auto Components',
    borrowerId: 'B006',
    appliedLoanAmount: 45000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2023-05-10T14:20:00Z',
    processingCompletedDateTime: '2023-05-12T10:00:00Z',
    status: 'Processed',
    assignedTo: 'UW003',
    priority: 'Medium',
    industry: 'Auto Components',
    vintage: '15 years',
    decisionDate: '2023-05-15T16:00:00Z',
    decision: 'Approved',
    decidedBy: 'Rahul Sharma',
  },
  {
    id: '8',
    applicationNumber: 'BL2023000089',
    borrowerName: 'Deepak Gupta',
    companyName: 'Gupta Steel Works',
    borrowerId: 'B008',
    appliedLoanAmount: 80000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2023-04-25T16:45:00Z',
    processingCompletedDateTime: '2023-04-27T12:00:00Z',
    status: 'Processed',
    assignedTo: 'UW002',
    priority: 'High',
    industry: 'Steel',
    vintage: '20 years',
    decisionDate: '2023-05-01T10:00:00Z',
    decision: 'Hold',
    decidedBy: 'Sunita Reddy',
  },
  {
    id: '10',
    applicationNumber: 'BL2023000095',
    borrowerName: 'Rahul Agarwal',
    companyName: 'Agarwal Constructions',
    borrowerId: 'B010',
    appliedLoanAmount: 150000000,
    customerSegment: 'Business',
    loanType: 'BL-Secured',
    dataReceivedDateTime: '2023-03-15T10:00:00Z',
    processingCompletedDateTime: '2023-03-17T15:30:00Z',
    status: 'Processed',
    assignedTo: 'UW001',
    priority: 'High',
    industry: 'Construction',
    vintage: '22 years',
    decisionDate: '2023-03-20T14:00:00Z',
    decision: 'Approved',
    decidedBy: 'Rahul Sharma',
  },
];

// Document types for upload
const documentTypes = [
  {
    id: 'bureau',
    label: 'Bureau Report',
    description: 'CIBIL/Experian credit bureau report',
    icon: FileText,
    acceptedFormats: '.pdf,.xml',
    color: 'blue',
  },
  {
    id: 'bankStatement',
    label: 'Bank Statement',
    description: '12 months bank statement (all accounts)',
    icon: Building2,
    acceptedFormats: '.pdf,.xlsx,.csv',
    color: 'emerald',
  },
  {
    id: 'gstReport',
    label: 'GST Report',
    description: 'GST returns for last 12 months',
    icon: Receipt,
    acceptedFormats: '.pdf,.json,.xlsx',
    color: 'violet',
  },
  {
    id: 'annualStatement',
    label: 'Annual Statement',
    description: 'Audited financial statements (3 years)',
    icon: BarChart3,
    acceptedFormats: '.pdf,.xlsx',
    color: 'amber',
  },
  {
    id: 'loanApplication',
    label: 'Loan Application Details',
    description: 'Loan application form and supporting documents',
    icon: FileSearch,
    acceptedFormats: '.pdf,.docx',
    color: 'rose',
  },
  {
    id: 'mediaReports',
    label: 'Media Reports',
    description: 'News articles and media coverage reports',
    icon: Newspaper,
    acceptedFormats: '.pdf,.docx,.txt',
    color: 'cyan',
  },
];

type ActiveSection = 'upload' | 'worklist' | 'quality' | 'archived';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  documentType: string;
  status: 'uploading' | 'success' | 'error';
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('worklist');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  // Upload form state
  const [applicationNo, setApplicationNo] = useState('');
  const [borrowerName, setBorrowerName] = useState('');
  const [uploadLoanType, setUploadLoanType] = useState<'BL-Secured' | 'BL-Unsecured'>('BL-Secured');

  // Worklist state
  const [loans] = useState<LoanApplication[]>(mockLoans);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LoanStatus | 'All'>('All');
  const [loanTypeFilter, setLoanTypeFilter] = useState<LoanType | 'All'>('All');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Archived state
  const [archivedSearchQuery, setArchivedSearchQuery] = useState('');
  const [archivedDecisionFilter, setArchivedDecisionFilter] = useState<'All' | 'Approved' | 'Rejected' | 'Hold'>('All');

  // Filter archived loans
  const filteredArchivedLoans = archivedLoans.filter((loan) => {
    const matchesSearch =
      archivedSearchQuery === '' ||
      loan.applicationNumber.toLowerCase().includes(archivedSearchQuery.toLowerCase()) ||
      loan.companyName.toLowerCase().includes(archivedSearchQuery.toLowerCase()) ||
      loan.borrowerName.toLowerCase().includes(archivedSearchQuery.toLowerCase());

    const matchesDecision = archivedDecisionFilter === 'All' || loan.decision === archivedDecisionFilter;

    return matchesSearch && matchesDecision;
  });

  // Filter loans
  const filteredLoans = loans.filter((loan) => {
    const matchesSearch =
      searchQuery === '' ||
      loan.applicationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loan.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loan.borrowerName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || loan.status === statusFilter;
    const matchesType = loanTypeFilter === 'All' || loan.loanType === loanTypeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate stats
  const totalApplications = loans.length;
  const processingCount = loans.filter((l) => l.status === 'Processing').length;
  const processedCount = loans.filter((l) => l.status === 'Processed').length;
  const totalAmount = loans.reduce((sum, l) => sum + l.appliedLoanAmount, 0);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  const handleFileSelect = (documentType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const newFile: UploadedFile = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        documentType,
        status: 'uploading',
      };

      setUploadedFiles((prev) => [...prev, newFile]);

      // Simulate upload
      setTimeout(() => {
        setUploadedFiles((prev) =>
          prev.map((f) =>
            f.id === newFile.id ? { ...f, status: 'success' as const } : f
          )
        );
      }, 1500);
    });

    // Reset input
    event.target.value = '';
  };

  const handleRemoveFile = (fileId: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const triggerFileInput = (documentType: string) => {
    fileInputRefs.current[documentType]?.click();
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
      blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', iconBg: 'bg-blue-100' },
      emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', iconBg: 'bg-emerald-100' },
      violet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700', iconBg: 'bg-violet-100' },
      amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', iconBg: 'bg-amber-100' },
      rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', iconBg: 'bg-rose-100' },
      cyan: { bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-700', iconBg: 'bg-cyan-100' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="flex min-h-[calc(100vh-64px)]">
      {/* Left Sidebar */}
      <aside className="w-56 bg-white border-r border-slate-200 flex-shrink-0">
        <div className="p-4">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
            Menu
          </h2>
          <nav className="space-y-1">
            <button
              onClick={() => setActiveSection('upload')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === 'upload'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Upload className="w-5 h-5" />
              <span>Upload Documents</span>
            </button>
            <button
              onClick={() => setActiveSection('worklist')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === 'worklist'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <List className="w-5 h-5" />
              <span>Worklist</span>
            </button>
            <button
              onClick={() => setActiveSection('quality')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === 'quality'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <PieChart className="w-5 h-5" />
              <span>Quality Dashboard</span>
            </button>
            <button
              onClick={() => setActiveSection('archived')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeSection === 'archived'
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Archive className="w-5 h-5" />
              <span>Archived Analysis</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto bg-slate-50">
        {activeSection === 'upload' ? (
          /* Upload Documents Section */
          <div className="p-6">
            <div className="mb-6">
              <h1 className="text-2xl font-semibold text-slate-900">Upload Documents</h1>
              <p className="text-slate-500 mt-1">
                Upload documents for loan application analysis
              </p>
            </div>

            {/* Loan Application Details Form */}
            <Card className="mb-6">
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
                <h3 className="font-semibold text-slate-900">Loan Application Details</h3>
                <p className="text-sm text-slate-500 mt-0.5">Enter basic application information</p>
              </div>
              <div className="p-5">
                <div className="grid grid-cols-3 gap-6">
                  {/* Loan Application No */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Loan Application No <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={applicationNo}
                      onChange={(e) => setApplicationNo(e.target.value)}
                      placeholder="e.g., BL2024000111"
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Borrower Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Borrower Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={borrowerName}
                      onChange={(e) => setBorrowerName(e.target.value)}
                      placeholder="Enter borrower name"
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Loan Type */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Loan Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={uploadLoanType}
                      onChange={(e) => setUploadLoanType(e.target.value as 'BL-Secured' | 'BL-Unsecured')}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                    >
                      <option value="BL-Secured">BL-Secured (Business Loan - Secured)</option>
                      <option value="BL-Unsecured">BL-Unsecured (Business Loan - Unsecured)</option>
                    </select>
                  </div>
                </div>
              </div>
            </Card>

            {/* Required Documents Section Header */}
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-slate-900">Required Documents</h2>
              <p className="text-sm text-slate-500 mt-0.5">Upload the following documents for analysis</p>
            </div>

            {/* Document Upload Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {documentTypes.map((docType) => {
                const Icon = docType.icon;
                const colors = getColorClasses(docType.color);
                const filesForType = uploadedFiles.filter((f) => f.documentType === docType.id);

                return (
                  <div
                    key={docType.id}
                    className={`${colors.bg} border ${colors.border} rounded-xl p-5`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 ${colors.iconBg} rounded-xl`}>
                        <Icon className={`w-6 h-6 ${colors.text}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-semibold ${colors.text}`}>{docType.label}</h3>
                        <p className="text-sm text-slate-600 mt-1">{docType.description}</p>
                        <p className="text-xs text-slate-400 mt-1">
                          Accepted: {docType.acceptedFormats}
                        </p>

                        {/* Hidden file input */}
                        <input
                          type="file"
                          ref={(el) => { fileInputRefs.current[docType.id] = el; }}
                          accept={docType.acceptedFormats}
                          multiple
                          onChange={(e) => handleFileSelect(docType.id, e)}
                          className="hidden"
                        />

                        {/* Upload button */}
                        <button
                          onClick={() => triggerFileInput(docType.id)}
                          className={`mt-3 inline-flex items-center gap-2 px-4 py-2 ${colors.text} bg-white border ${colors.border} rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors`}
                        >
                          <Upload className="w-4 h-4" />
                          Choose File
                        </button>

                        {/* Uploaded files for this type */}
                        {filesForType.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {filesForType.map((file) => (
                              <div
                                key={file.id}
                                className="flex items-center gap-2 p-2 bg-white rounded-lg border border-slate-200"
                              >
                                {file.status === 'uploading' && (
                                  <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />
                                )}
                                {file.status === 'success' && (
                                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                                )}
                                {file.status === 'error' && (
                                  <AlertCircle className="w-4 h-4 text-red-500" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm text-slate-900 truncate">{file.name}</p>
                                  <p className="text-xs text-slate-400">{formatFileSize(file.size)}</p>
                                </div>
                                <button
                                  onClick={() => handleRemoveFile(file.id)}
                                  className="p-1 text-slate-400 hover:text-slate-600"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Submit Section */}
            {uploadedFiles.length > 0 && (
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">Ready to Submit</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      {uploadedFiles.filter((f) => f.status === 'success').length} of{' '}
                      {uploadedFiles.length} files uploaded successfully
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="secondary"
                      onClick={() => setUploadedFiles([])}
                    >
                      Clear All
                    </Button>
                    <Button
                      variant="primary"
                      leftIcon={<Upload className="w-4 h-4" />}
                      disabled={uploadedFiles.some((f) => f.status === 'uploading')}
                    >
                      Submit for Analysis
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        ) : activeSection === 'worklist' ? (
          /* Worklist Section */
          <div className="min-h-screen bg-slate-50">
            {/* Header Section */}
            <div className="bg-white border-b border-slate-200">
              <div className="px-6 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Underwriting Worklist</h1>
                    <p className="text-slate-500 mt-1">Business Loan Applications awaiting review</p>
                  </div>
                  <Button
                    variant="secondary"
                    leftIcon={<RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />}
                    onClick={handleRefresh}
                  >
                    Refresh
                  </Button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-4 gap-4 mt-6">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Building2 className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Total Applications</p>
                        <p className="text-xl font-semibold text-slate-900">{totalApplications}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <Clock className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Processing</p>
                        <p className="text-xl font-semibold text-slate-900">{processingCount}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Processed</p>
                        <p className="text-xl font-semibold text-slate-900">{processedCount}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-violet-100 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-violet-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Total Value</p>
                        <p className="text-xl font-semibold text-slate-900">{formatCurrency(totalAmount)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="px-6 py-6">
              {/* Filters */}
              <Card className="mb-6">
                <div className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Search */}
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search by application number, company or borrower..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                      />
                    </div>

                    {/* Filter dropdowns */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-500">Filters:</span>
                      </div>

                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as LoanStatus | 'All')}
                        className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="All">All Status</option>
                        <option value="Processing">Processing</option>
                        <option value="Processed">Processed</option>
                      </select>

                      <select
                        value={loanTypeFilter}
                        onChange={(e) => setLoanTypeFilter(e.target.value as LoanType | 'All')}
                        className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="All">All Types</option>
                        <option value="BL-Secured">Secured</option>
                        <option value="BL-Unsecured">Unsecured</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Table */}
              <Card>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHead>
                      <TableRow hoverable={false}>
                        <TableHeader className="whitespace-nowrap">Application No.</TableHeader>
                        <TableHeader className="whitespace-nowrap">Company</TableHeader>
                        <TableHeader className="whitespace-nowrap">Borrower</TableHeader>
                        <TableHeader className="whitespace-nowrap">Industry</TableHeader>
                        <TableHeader className="whitespace-nowrap">Loan Amount</TableHeader>
                        <TableHeader className="whitespace-nowrap">Type</TableHeader>
                        <TableHeader className="whitespace-nowrap">Vintage</TableHeader>
                        <TableHeader className="whitespace-nowrap">Received</TableHeader>
                        <TableHeader className="whitespace-nowrap">Status</TableHeader>
                        <TableHeader className="whitespace-nowrap">Action</TableHeader>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredLoans.map((loan) => (
                        <TableRow key={loan.id}>
                          <TableCell className="whitespace-nowrap">
                            <span className="font-medium text-slate-900">{loan.applicationNumber}</span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <span className="font-medium text-slate-900">{loan.companyName}</span>
                          </TableCell>
                          <TableCell className="text-slate-600 whitespace-nowrap">{loan.borrowerName}</TableCell>
                          <TableCell className="text-slate-600 whitespace-nowrap">{loan.industry}</TableCell>
                          <TableCell className="whitespace-nowrap">
                            <span className="font-semibold text-slate-900">
                              {formatCurrency(loan.appliedLoanAmount)}
                            </span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <LoanTypeBadge type={loan.loanType} />
                          </TableCell>
                          <TableCell className="text-slate-600 whitespace-nowrap">{loan.vintage}</TableCell>
                          <TableCell className="text-slate-500 text-sm whitespace-nowrap">
                            {formatDateTime(loan.dataReceivedDateTime)}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <StatusBadge status={loan.status} />
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {loan.status === 'Processed' ? (
                              <Link
                                href={`/loan/${loan.id}`}
                                className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                              >
                                View Analysis
                              </Link>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-500">
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                Processing...
                              </span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredLoans.length === 0 && (
                        <TableRow hoverable={false}>
                          <TableCell colSpan={10} className="text-center py-12">
                            <div className="text-slate-400">
                              <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                              <p className="text-lg font-medium">No applications found</p>
                              <p className="text-sm mt-1">Try adjusting your search or filters</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Table footer */}
                <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
                  <p className="text-sm text-slate-500">
                    Showing {filteredLoans.length} of {loans.length} applications
                  </p>
                </div>
              </Card>
            </div>
          </div>
        ) : activeSection === 'quality' ? (
          /* Quality Dashboard Section */
          <div className="p-6 space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">Quality Dashboard</h1>
              <p className="text-slate-500 mt-1">
                Bird's eye view of manual feedback across all loan applications
              </p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Building2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Total Applications</p>
                    <p className="text-2xl font-bold text-slate-900">{loans.length}</p>
                    <p className="text-xs text-slate-400 mt-0.5">With feedback submitted</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-100 rounded-xl">
                    <ThumbsUp className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Excellent</p>
                    <p className="text-2xl font-bold text-emerald-600">42</p>
                    <p className="text-xs text-emerald-500 mt-0.5">60% of total feedback</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-100 rounded-xl">
                    <AlertTriangle className="w-6 h-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Minor Mistakes</p>
                    <p className="text-2xl font-bold text-amber-600">21</p>
                    <p className="text-xs text-amber-500 mt-0.5">30% of total feedback</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-red-100 rounded-xl">
                    <ThumbsDown className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Major Mistakes</p>
                    <p className="text-2xl font-bold text-red-600">7</p>
                    <p className="text-xs text-red-500 mt-0.5">10% of total feedback</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feedback Distribution by Analysis Type */}
            <Card>
              <div className="px-5 py-4 border-b border-slate-200">
                <h3 className="font-semibold text-slate-900">Feedback Distribution by Analysis Type</h3>
                <p className="text-sm text-slate-500 mt-0.5">Accuracy ratings across different analysis categories</p>
              </div>
              <div className="p-5">
                <div className="space-y-4">
                  {[
                    { name: 'Bureau Analysis', excellent: 8, minor: 2, major: 0, icon: FileText, color: 'blue' },
                    { name: 'Bank Statement Analysis', excellent: 6, minor: 3, major: 1, icon: Building2, color: 'emerald' },
                    { name: 'GST Analysis', excellent: 7, minor: 2, major: 1, icon: Receipt, color: 'violet' },
                    { name: 'Annual Statement Analysis', excellent: 5, minor: 4, major: 1, icon: BarChart3, color: 'amber' },
                    { name: 'CAM Generation', excellent: 6, minor: 3, major: 1, icon: FileSearch, color: 'indigo' },
                    { name: 'Media Reports Analysis', excellent: 5, minor: 3, major: 2, icon: Newspaper, color: 'cyan' },
                    { name: 'Fraud & Legal Analysis', excellent: 5, minor: 4, major: 1, icon: AlertTriangle, color: 'rose' },
                  ].map((item) => {
                    const total = item.excellent + item.minor + item.major;
                    const excellentPct = (item.excellent / total) * 100;
                    const minorPct = (item.minor / total) * 100;
                    const majorPct = (item.major / total) * 100;
                    const Icon = item.icon;

                    return (
                      <div key={item.name} className="flex items-center gap-4">
                        <div className="w-56 flex items-center gap-3">
                          <Icon className="w-5 h-5 text-slate-400" />
                          <span className="text-sm font-medium text-slate-700">{item.name}</span>
                        </div>
                        <div className="flex-1 flex items-center gap-2">
                          <div className="flex-1 h-6 bg-slate-100 rounded-full overflow-hidden flex">
                            <div
                              className="h-full bg-emerald-500 flex items-center justify-center"
                              style={{ width: `${excellentPct}%` }}
                            >
                              {excellentPct >= 15 && <span className="text-xs text-white font-medium">{item.excellent}</span>}
                            </div>
                            <div
                              className="h-full bg-amber-500 flex items-center justify-center"
                              style={{ width: `${minorPct}%` }}
                            >
                              {minorPct >= 15 && <span className="text-xs text-white font-medium">{item.minor}</span>}
                            </div>
                            <div
                              className="h-full bg-red-500 flex items-center justify-center"
                              style={{ width: `${majorPct}%` }}
                            >
                              {majorPct >= 15 && <span className="text-xs text-white font-medium">{item.major}</span>}
                            </div>
                          </div>
                          <span className="text-sm text-slate-500 w-12 text-right">{total}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="flex items-center gap-6 mt-6 pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full" />
                    <span className="text-sm text-slate-600">Excellent</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-amber-500 rounded-full" />
                    <span className="text-sm text-slate-600">Minor Mistakes</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-sm text-slate-600">Major Mistakes</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Top 5 Feedback Themes */}
            <Card>
              <div className="px-5 py-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-slate-900">Top 5 Feedback Themes from Remarks</h3>
                </div>
                <p className="text-sm text-slate-500 mt-0.5">Most common issues identified in manual feedback</p>
              </div>
              <div className="p-5">
                <div className="space-y-4">
                  {[
                    {
                      rank: 1,
                      theme: 'Incorrect revenue calculation in financial analysis',
                      count: 12,
                      category: 'Annual Statement',
                      severity: 'major',
                      description: 'Revenue figures from P&L not matching with GST turnover data',
                    },
                    {
                      rank: 2,
                      theme: 'Missing bounce transaction identification',
                      count: 9,
                      category: 'Bank Statement',
                      severity: 'minor',
                      description: 'Some EMI bounces not flagged in the BSA analysis',
                    },
                    {
                      rank: 3,
                      theme: 'Outdated news articles in media analysis',
                      count: 7,
                      category: 'Media Reports',
                      severity: 'minor',
                      description: 'News articles older than 6 months being included in sentiment analysis',
                    },
                    {
                      rank: 4,
                      theme: 'CAM summary missing key risk factors',
                      count: 6,
                      category: 'CAM',
                      severity: 'minor',
                      description: 'Executive summary not highlighting all identified risks from other analyses',
                    },
                    {
                      rank: 5,
                      theme: 'Director DIN verification delays',
                      count: 5,
                      category: 'Fraud & Legal',
                      severity: 'minor',
                      description: 'Director information not being verified against latest MCA records',
                    },
                  ].map((item) => (
                    <div key={item.rank} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                        item.rank === 1 ? 'bg-blue-600' :
                        item.rank === 2 ? 'bg-blue-500' :
                        item.rank === 3 ? 'bg-blue-400' :
                        'bg-blue-300'
                      }`}>
                        {item.rank}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-slate-900">{item.theme}</h4>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            item.severity === 'major'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}>
                            {item.severity === 'major' ? 'Major' : 'Minor'}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">{item.description}</p>
                        <div className="flex items-center gap-4 text-xs">
                          <span className="text-slate-500">Category: <span className="font-medium text-slate-700">{item.category}</span></span>
                          <span className="text-slate-500">Occurrences: <span className="font-medium text-slate-700">{item.count}</span></span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Recent Feedback Activity */}
            <Card>
              <div className="px-5 py-4 border-b border-slate-200">
                <h3 className="font-semibold text-slate-900">Recent Feedback Activity</h3>
                <p className="text-sm text-slate-500 mt-0.5">Latest feedback submitted by underwriters</p>
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  { app: 'BL2024000101', analyst: 'Rahul Sharma', type: 'Bureau Analysis', rating: 'Excellent', time: '2 hours ago' },
                  { app: 'BL2024000104', analyst: 'Priya Mehta', type: 'Annual Statement', rating: 'Minor Mistakes', time: '3 hours ago' },
                  { app: 'BL2024000108', analyst: 'Amit Patel', type: 'CAM Generation', rating: 'Excellent', time: '5 hours ago' },
                  { app: 'BL2024000102', analyst: 'Rahul Sharma', type: 'Media Reports', rating: 'Major Mistakes', time: '1 day ago' },
                  { app: 'BL2024000106', analyst: 'Sunita Reddy', type: 'Bank Statement', rating: 'Excellent', time: '1 day ago' },
                ].map((item, idx) => (
                  <div key={idx} className="px-5 py-3 flex items-center justify-between hover:bg-slate-50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-slate-600">{item.analyst.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{item.analyst}</p>
                        <p className="text-xs text-slate-500">{item.app} - {item.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        item.rating === 'Excellent' ? 'bg-emerald-100 text-emerald-700' :
                        item.rating === 'Minor Mistakes' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {item.rating}
                      </span>
                      <span className="text-xs text-slate-400">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        ) : activeSection === 'archived' ? (
          /* Archived Analysis Section */
          <div className="min-h-screen bg-slate-50">
            {/* Header Section */}
            <div className="bg-white border-b border-slate-200">
              <div className="px-6 py-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Archived Analysis</h1>
                    <p className="text-slate-500 mt-1">Review completed loan applications (decisions made over 3 months ago)</p>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
                    <Archive className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-600">Read-only Mode</span>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-4 gap-4 mt-6">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Archive className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Total Archived</p>
                        <p className="text-xl font-semibold text-slate-900">{archivedLoans.length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <CheckCircle className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Approved</p>
                        <p className="text-xl font-semibold text-slate-900">{archivedLoans.filter(l => l.decision === 'Approved').length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-red-100 rounded-lg">
                        <X className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Rejected</p>
                        <p className="text-xl font-semibold text-slate-900">{archivedLoans.filter(l => l.decision === 'Rejected').length}</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <Clock className="w-5 h-5 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">On Hold</p>
                        <p className="text-xl font-semibold text-slate-900">{archivedLoans.filter(l => l.decision === 'Hold').length}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="px-6 py-6">
              {/* Filters */}
              <Card className="mb-6">
                <div className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Search */}
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search by Loan Application No, company or borrower..."
                        value={archivedSearchQuery}
                        onChange={(e) => setArchivedSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                      />
                    </div>

                    {/* Filter dropdowns */}
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Filter className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-500">Filters:</span>
                      </div>

                      <select
                        value={archivedDecisionFilter}
                        onChange={(e) => setArchivedDecisionFilter(e.target.value as 'All' | 'Approved' | 'Rejected' | 'Hold')}
                        className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        <option value="All">All Decisions</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                        <option value="Hold">On Hold</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Table */}
              <Card>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHead>
                      <TableRow hoverable={false}>
                        <TableHeader className="whitespace-nowrap">Application No.</TableHeader>
                        <TableHeader className="whitespace-nowrap">Company</TableHeader>
                        <TableHeader className="whitespace-nowrap">Borrower</TableHeader>
                        <TableHeader className="whitespace-nowrap">Industry</TableHeader>
                        <TableHeader className="whitespace-nowrap">Loan Amount</TableHeader>
                        <TableHeader className="whitespace-nowrap">Type</TableHeader>
                        <TableHeader className="whitespace-nowrap">Decision</TableHeader>
                        <TableHeader className="whitespace-nowrap">Decision Date</TableHeader>
                        <TableHeader className="whitespace-nowrap">Decided By</TableHeader>
                        <TableHeader className="whitespace-nowrap">Action</TableHeader>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredArchivedLoans.map((loan) => (
                        <TableRow key={loan.id}>
                          <TableCell className="whitespace-nowrap">
                            <span className="font-medium text-slate-900">{loan.applicationNumber}</span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <span className="font-medium text-slate-900">{loan.companyName}</span>
                          </TableCell>
                          <TableCell className="text-slate-600 whitespace-nowrap">{loan.borrowerName}</TableCell>
                          <TableCell className="text-slate-600 whitespace-nowrap">{loan.industry}</TableCell>
                          <TableCell className="whitespace-nowrap">
                            <span className="font-semibold text-slate-900">
                              {formatCurrency(loan.appliedLoanAmount)}
                            </span>
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <LoanTypeBadge type={loan.loanType} />
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                              loan.decision === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                              loan.decision === 'Rejected' ? 'bg-red-100 text-red-700' :
                              'bg-amber-100 text-amber-700'
                            }`}>
                              {loan.decision}
                            </span>
                          </TableCell>
                          <TableCell className="text-slate-500 text-sm whitespace-nowrap">
                            {formatDateTime(loan.decisionDate)}
                          </TableCell>
                          <TableCell className="text-slate-600 whitespace-nowrap">{loan.decidedBy}</TableCell>
                          <TableCell className="whitespace-nowrap">
                            <Link
                              href={`/archived/${loan.id}`}
                              className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
                            >
                              View Analysis
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                      {filteredArchivedLoans.length === 0 && (
                        <TableRow hoverable={false}>
                          <TableCell colSpan={10} className="text-center py-12">
                            <div className="text-slate-400">
                              <Archive className="w-12 h-12 mx-auto mb-3 opacity-50" />
                              <p className="text-lg font-medium">No archived applications found</p>
                              <p className="text-sm mt-1">Try adjusting your search or filters</p>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>

                {/* Table footer */}
                <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
                  <p className="text-sm text-slate-500">
                    Showing {filteredArchivedLoans.length} of {archivedLoans.length} archived applications
                  </p>
                </div>
              </Card>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
