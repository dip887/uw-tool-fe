import { useState } from 'react';
import { Card, CardHeader, CardBody } from '../../common/Card';
// Badge imported but not currently used
import type { ExtendedLoanData } from '../../../data/mockData';
import { FileText, Image, File, CheckCircle, Clock, Upload, Download, Eye, Filter } from 'lucide-react';

interface DocumentsSectionProps {
  loan: ExtendedLoanData;
}

export default function DocumentsSection({ loan }: DocumentsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  // Mock documents data
  const documents = [
    {
      id: '1',
      name: 'Company PAN Card',
      category: 'KYC Documents',
      type: 'PDF',
      size: '245 KB',
      uploadedBy: 'System',
      uploadedAt: '20 Jan 2024, 10:30',
      status: 'Verified',
    },
    {
      id: '2',
      name: 'GST Registration Certificate',
      category: 'KYC Documents',
      type: 'PDF',
      size: '312 KB',
      uploadedBy: 'System',
      uploadedAt: '20 Jan 2024, 10:30',
      status: 'Verified',
    },
    {
      id: '3',
      name: 'Certificate of Incorporation',
      category: 'KYC Documents',
      type: 'PDF',
      size: '1.2 MB',
      uploadedBy: 'System',
      uploadedAt: '20 Jan 2024, 10:32',
      status: 'Verified',
    },
    {
      id: '4',
      name: 'Memorandum of Association',
      category: 'KYC Documents',
      type: 'PDF',
      size: '2.8 MB',
      uploadedBy: 'System',
      uploadedAt: '20 Jan 2024, 10:32',
      status: 'Verified',
    },
    {
      id: '5',
      name: 'Bank Statement - HDFC (12 months)',
      category: 'Financial Documents',
      type: 'PDF',
      size: '4.5 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 11:15',
      status: 'Processed',
    },
    {
      id: '6',
      name: 'Bank Statement - ICICI (12 months)',
      category: 'Financial Documents',
      type: 'PDF',
      size: '3.8 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 11:18',
      status: 'Processed',
    },
    {
      id: '7',
      name: 'Audited Financial Statements FY24',
      category: 'Financial Documents',
      type: 'PDF',
      size: '8.2 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 12:00',
      status: 'Processed',
    },
    {
      id: '8',
      name: 'Audited Financial Statements FY23',
      category: 'Financial Documents',
      type: 'PDF',
      size: '7.8 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 12:02',
      status: 'Processed',
    },
    {
      id: '9',
      name: 'Audited Financial Statements FY22',
      category: 'Financial Documents',
      type: 'PDF',
      size: '7.5 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 12:05',
      status: 'Processed',
    },
    {
      id: '10',
      name: 'GST Returns - Last 12 months',
      category: 'Tax Documents',
      type: 'ZIP',
      size: '15.2 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 12:30',
      status: 'Processed',
    },
    {
      id: '11',
      name: 'ITR Acknowledgment FY24',
      category: 'Tax Documents',
      type: 'PDF',
      size: '156 KB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 12:35',
      status: 'Verified',
    },
    {
      id: '12',
      name: 'Property Title Deed',
      category: 'Collateral Documents',
      type: 'PDF',
      size: '5.2 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 14:00',
      status: 'Verified',
    },
    {
      id: '13',
      name: 'Property Valuation Report',
      category: 'Collateral Documents',
      type: 'PDF',
      size: '3.8 MB',
      uploadedBy: 'Valuer',
      uploadedAt: '21 Jan 2024, 10:00',
      status: 'Verified',
    },
    {
      id: '14',
      name: 'Factory Photos',
      category: 'Site Verification',
      type: 'ZIP',
      size: '25.5 MB',
      uploadedBy: 'Field Officer',
      uploadedAt: '21 Jan 2024, 11:30',
      status: 'Verified',
    },
    {
      id: '15',
      name: 'Director KYC - Rajesh Mehta',
      category: 'KYC Documents',
      type: 'PDF',
      size: '1.5 MB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 10:45',
      status: 'Verified',
    },
    {
      id: '16',
      name: 'Insurance Policy Copy',
      category: 'Other Documents',
      type: 'PDF',
      size: '890 KB',
      uploadedBy: 'Applicant',
      uploadedAt: '20 Jan 2024, 15:00',
      status: 'Pending Review',
    },
  ];

  const categories = ['all', ...new Set(documents.map(d => d.category))];

  const filteredDocuments = activeFilter === 'all'
    ? documents
    : documents.filter(d => d.category === activeFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Verified': return 'bg-emerald-50 text-emerald-700';
      case 'Processed': return 'bg-blue-50 text-blue-700';
      case 'Pending Review': return 'bg-amber-50 text-amber-700';
      default: return 'bg-slate-50 text-slate-700';
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'PDF': return <FileText className="w-5 h-5 text-red-500" />;
      case 'ZIP': return <File className="w-5 h-5 text-amber-500" />;
      case 'IMG':
      case 'JPG':
      case 'PNG': return <Image className="w-5 h-5 text-blue-500" />;
      default: return <File className="w-5 h-5 text-slate-500" />;
    }
  };

  // Document stats
  const stats = {
    total: documents.length,
    verified: documents.filter(d => d.status === 'Verified').length,
    processed: documents.filter(d => d.status === 'Processed').length,
    pending: documents.filter(d => d.status === 'Pending Review').length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-900">Document Repository</h1>
          <p className="text-sm text-slate-500 mt-1">
            All uploaded documents for {loan.applicationNumber}
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          <Upload className="w-4 h-4" />
          Upload Documents
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Total Documents</p>
              <p className="text-xl font-semibold text-slate-900">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Verified</p>
              <p className="text-xl font-semibold text-slate-900">{stats.verified}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Processed</p>
              <p className="text-xl font-semibold text-slate-900">{stats.processed}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Clock className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">Pending Review</p>
              <p className="text-xl font-semibold text-slate-900">{stats.pending}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <Card>
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500">Filter by category:</span>
            <div className="flex flex-wrap gap-2 ml-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat === 'all' ? 'All Documents' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Documents Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-slate-50">
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Document</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Category</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Size</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Uploaded By</th>
                <th className="px-4 py-3 text-left font-semibold text-slate-600">Date</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-600">Status</th>
                <th className="px-4 py-3 text-center font-semibold text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredDocuments.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {getFileIcon(doc.type)}
                      <div>
                        <p className="font-medium text-slate-900">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{doc.category}</td>
                  <td className="px-4 py-3 text-slate-600">{doc.size}</td>
                  <td className="px-4 py-3 text-slate-600">{doc.uploadedBy}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{doc.uploadedAt}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                      {doc.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-2">
                      <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-slate-200 bg-slate-50">
          <p className="text-sm text-slate-500">
            Showing {filteredDocuments.length} of {documents.length} documents
          </p>
        </div>
      </Card>

      {/* Document Checklist */}
      <Card>
        <CardHeader title="Document Checklist" subtitle="Required documents for BL-Secured" />
        <CardBody>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">KYC & Entity Documents</h4>
              <div className="space-y-2">
                {[
                  { name: 'Company PAN', status: 'received' },
                  { name: 'GST Certificate', status: 'received' },
                  { name: 'Certificate of Incorporation', status: 'received' },
                  { name: 'MOA/AOA', status: 'received' },
                  { name: 'Director KYC (All)', status: 'received' },
                  { name: 'Board Resolution', status: 'pending' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                    <span className="text-sm text-slate-600">{item.name}</span>
                    {item.status === 'received' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-700 mb-3">Financial & Collateral Documents</h4>
              <div className="space-y-2">
                {[
                  { name: 'Bank Statements (12 months)', status: 'received' },
                  { name: 'Audited Financials (3 years)', status: 'received' },
                  { name: 'GST Returns (12 months)', status: 'received' },
                  { name: 'ITR Acknowledgment', status: 'received' },
                  { name: 'Property Title Deed', status: 'received' },
                  { name: 'Valuation Report', status: 'received' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2 bg-slate-50 rounded-lg">
                    <span className="text-sm text-slate-600">{item.name}</span>
                    {item.status === 'received' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-500" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
