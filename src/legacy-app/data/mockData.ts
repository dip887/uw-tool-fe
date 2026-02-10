import type { LoanApplication } from '../types';

// Extended loan data with all analytics info
export interface ExtendedLoanData extends LoanApplication {
  companyDetails: {
    name: string;
    cin: string;
    pan: string;
    gstin: string;
    dateOfIncorporation: string;
    registeredAddress: string;
    industry: string;
    subIndustry: string;
    employeeCount: number;
    website: string;
  };
  directors: Array<{
    name: string;
    din: string;
    designation: string;
    pan: string;
    shareholding: number;
    experience: string;
  }>;
  financials: {
    revenue: { fy24: number; fy23: number; fy22: number };
    netProfit: { fy24: number; fy23: number; fy22: number };
    ebitda: { fy24: number; fy23: number; fy22: number };
    totalAssets: number;
    netWorth: number;
    currentRatio: number;
    debtEquityRatio: number;
  };
  bureauData: {
    commercialScore: number;
    promoterScore: number;
    activeAccounts: number;
    totalExposure: number;
    overdueAmount: number;
    dpd90Plus: number;
  };
  bankingData: {
    avgMonthlyBalance: number;
    avgMonthlyCredits: number;
    avgMonthlyDebits: number;
    chequeBounceRate: number;
    cashflowRatio: number;
  };
  gstData: {
    avgMonthlyTurnover: number;
    filingStatus: string;
    itcUtilization: number;
    b2bRatio: number;
  };
  collateral?: {
    type: string;
    description: string;
    marketValue: number;
    forcedSaleValue: number;
    ltv: number;
  };
  proposedTerms: {
    amount: number;
    roi: number;
    tenure: number;
    emi: number;
    processingFee: number;
  };
}

// Mock loans data
export const mockLoans: ExtendedLoanData[] = [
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
    companyDetails: {
      name: 'Mehta Industries Pvt Ltd',
      cin: 'U28920MH2012PTC234567',
      pan: 'AABCM1234F',
      gstin: '27AABCM1234F1Z5',
      dateOfIncorporation: '2012-03-15',
      registeredAddress: 'Plot No. 45, MIDC Industrial Area, Pune, Maharashtra - 411018',
      industry: 'Manufacturing',
      subIndustry: 'Industrial Machinery',
      employeeCount: 285,
      website: 'www.mehtaindustries.com',
    },
    directors: [
      { name: 'Rajesh Mehta', din: '12345678', designation: 'Managing Director', pan: 'AABPM1234F', shareholding: 45, experience: '25 years' },
      { name: 'Sunita Mehta', din: '12345679', designation: 'Director', pan: 'AABPM1235F', shareholding: 35, experience: '18 years' },
      { name: 'Amit Mehta', din: '12345680', designation: 'Director', pan: 'AABPM1236F', shareholding: 20, experience: '8 years' },
    ],
    financials: {
      revenue: { fy24: 852000000, fy23: 721000000, fy22: 627000000 },
      netProfit: { fy24: 69864000, fy23: 54075000, fy22: 43890000 },
      ebitda: { fy24: 134616000, fy23: 112156000, fy22: 94050000 },
      totalAssets: 450000000,
      netWorth: 180000000,
      currentRatio: 1.85,
      debtEquityRatio: 0.72,
    },
    bureauData: {
      commercialScore: 742,
      promoterScore: 768,
      activeAccounts: 3,
      totalExposure: 125000000,
      overdueAmount: 0,
      dpd90Plus: 0,
    },
    bankingData: {
      avgMonthlyBalance: 28000000,
      avgMonthlyCredits: 85000000,
      avgMonthlyDebits: 82000000,
      chequeBounceRate: 0.02,
      cashflowRatio: 1.04,
    },
    gstData: {
      avgMonthlyTurnover: 71000000,
      filingStatus: 'Regular',
      itcUtilization: 92.5,
      b2bRatio: 75,
    },
    collateral: {
      type: 'Industrial Property',
      description: 'Industrial property at MIDC Pune - 15,000 sq.ft.',
      marketValue: 120000000,
      forcedSaleValue: 96000000,
      ltv: 52,
    },
    proposedTerms: {
      amount: 50000000,
      roi: 11.5,
      tenure: 60,
      emi: 1100000,
      processingFee: 0.5,
    },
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
    companyDetails: {
      name: 'TechnoSoft Solutions Ltd',
      cin: 'U72200KA2016PLC089012',
      pan: 'AABCT5678G',
      gstin: '29AABCT5678G1Z2',
      dateOfIncorporation: '2016-06-20',
      registeredAddress: '3rd Floor, Tech Park, Whitefield, Bangalore - 560066',
      industry: 'IT Services',
      subIndustry: 'Software Development',
      employeeCount: 145,
      website: 'www.technosoftsolutions.com',
    },
    directors: [
      { name: 'Priya Sharma', din: '23456789', designation: 'CEO & Director', pan: 'AABPS2345G', shareholding: 52, experience: '15 years' },
      { name: 'Rahul Sharma', din: '23456790', designation: 'Director - Operations', pan: 'AABPS2346G', shareholding: 28, experience: '12 years' },
      { name: 'Investor Nominee', din: '23456791', designation: 'Independent Director', pan: 'AABPI2347G', shareholding: 20, experience: '20 years' },
    ],
    financials: {
      revenue: { fy24: 420000000, fy23: 365000000, fy22: 298000000 },
      netProfit: { fy24: 50400000, fy23: 40150000, fy22: 31290000 },
      ebitda: { fy24: 75600000, fy23: 62050000, fy22: 50660000 },
      totalAssets: 180000000,
      netWorth: 95000000,
      currentRatio: 2.15,
      debtEquityRatio: 0.45,
    },
    bureauData: {
      commercialScore: 756,
      promoterScore: 782,
      activeAccounts: 2,
      totalExposure: 45000000,
      overdueAmount: 0,
      dpd90Plus: 0,
    },
    bankingData: {
      avgMonthlyBalance: 15000000,
      avgMonthlyCredits: 42000000,
      avgMonthlyDebits: 39000000,
      chequeBounceRate: 0.01,
      cashflowRatio: 1.08,
    },
    gstData: {
      avgMonthlyTurnover: 35000000,
      filingStatus: 'Regular',
      itcUtilization: 88.5,
      b2bRatio: 92,
    },
    proposedTerms: {
      amount: 25000000,
      roi: 13.5,
      tenure: 48,
      emi: 675000,
      processingFee: 1.0,
    },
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
    companyDetails: {
      name: 'Reddy Pharma Exports',
      cin: 'U24230TG2006PLC045678',
      pan: 'AAACR9012H',
      gstin: '36AAACR9012H1Z8',
      dateOfIncorporation: '2006-09-12',
      registeredAddress: 'Genome Valley, Hyderabad, Telangana - 500078',
      industry: 'Pharmaceuticals',
      subIndustry: 'API Manufacturing & Exports',
      employeeCount: 520,
      website: 'www.reddypharmaexports.com',
    },
    directors: [
      { name: 'Sunita Reddy', din: '34567890', designation: 'Managing Director', pan: 'AAAPS3456H', shareholding: 38, experience: '22 years' },
      { name: 'Venkat Reddy', din: '34567891', designation: 'Whole-time Director', pan: 'AAAPV3457H', shareholding: 32, experience: '20 years' },
      { name: 'Dr. Krishna Rao', din: '34567892', designation: 'Director - R&D', pan: 'AAAPK3458H', shareholding: 15, experience: '25 years' },
      { name: 'Institutional Investor', din: '34567893', designation: 'Nominee Director', pan: 'AAAPI3459H', shareholding: 15, experience: '18 years' },
    ],
    financials: {
      revenue: { fy24: 1850000000, fy23: 1620000000, fy22: 1380000000 },
      netProfit: { fy24: 185000000, fy23: 145800000, fy22: 117300000 },
      ebitda: { fy24: 333000000, fy23: 275400000, fy22: 234600000 },
      totalAssets: 920000000,
      netWorth: 480000000,
      currentRatio: 2.35,
      debtEquityRatio: 0.58,
    },
    bureauData: {
      commercialScore: 778,
      promoterScore: 795,
      activeAccounts: 5,
      totalExposure: 320000000,
      overdueAmount: 0,
      dpd90Plus: 0,
    },
    bankingData: {
      avgMonthlyBalance: 65000000,
      avgMonthlyCredits: 180000000,
      avgMonthlyDebits: 165000000,
      chequeBounceRate: 0.005,
      cashflowRatio: 1.09,
    },
    gstData: {
      avgMonthlyTurnover: 154000000,
      filingStatus: 'Regular',
      itcUtilization: 95.2,
      b2bRatio: 88,
    },
    collateral: {
      type: 'Manufacturing Facility',
      description: 'Pharma manufacturing unit with WHO-GMP certification at Genome Valley',
      marketValue: 280000000,
      forcedSaleValue: 224000000,
      ltv: 45,
    },
    proposedTerms: {
      amount: 100000000,
      roi: 10.75,
      tenure: 84,
      emi: 1650000,
      processingFee: 0.35,
    },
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
    companyDetails: {
      name: 'KK Auto Components',
      cin: 'U34300TN2009PTC067890',
      pan: 'AABCK3456J',
      gstin: '33AABCK3456J1Z4',
      dateOfIncorporation: '2009-04-22',
      registeredAddress: 'SIPCOT Industrial Park, Oragadam, Chennai - 602105',
      industry: 'Auto Components',
      subIndustry: 'Precision Engineering',
      employeeCount: 380,
      website: 'www.kkautocomponents.com',
    },
    directors: [
      { name: 'Ananya Krishnan', din: '45678901', designation: 'Managing Director', pan: 'AABPA4567J', shareholding: 42, experience: '18 years' },
      { name: 'Karthik Krishnan', din: '45678902', designation: 'Executive Director', pan: 'AABPK4568J', shareholding: 38, experience: '15 years' },
      { name: 'Lakshmi Krishnan', din: '45678903', designation: 'Director - Finance', pan: 'AABPL4569J', shareholding: 20, experience: '12 years' },
    ],
    financials: {
      revenue: { fy24: 680000000, fy23: 595000000, fy22: 520000000 },
      netProfit: { fy24: 47600000, fy23: 38675000, fy22: 31200000 },
      ebitda: { fy24: 95200000, fy23: 77350000, fy22: 67600000 },
      totalAssets: 320000000,
      netWorth: 145000000,
      currentRatio: 1.75,
      debtEquityRatio: 0.82,
    },
    bureauData: {
      commercialScore: 735,
      promoterScore: 752,
      activeAccounts: 4,
      totalExposure: 95000000,
      overdueAmount: 0,
      dpd90Plus: 0,
    },
    bankingData: {
      avgMonthlyBalance: 22000000,
      avgMonthlyCredits: 68000000,
      avgMonthlyDebits: 65000000,
      chequeBounceRate: 0.015,
      cashflowRatio: 1.05,
    },
    gstData: {
      avgMonthlyTurnover: 56700000,
      filingStatus: 'Regular',
      itcUtilization: 91.8,
      b2bRatio: 95,
    },
    collateral: {
      type: 'Industrial Land & Building',
      description: 'Factory premises at SIPCOT Oragadam - 25,000 sq.ft.',
      marketValue: 95000000,
      forcedSaleValue: 76000000,
      ltv: 59,
    },
    proposedTerms: {
      amount: 45000000,
      roi: 11.75,
      tenure: 60,
      emi: 990000,
      processingFee: 0.5,
    },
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
    companyDetails: {
      name: 'Gupta Steel Works',
      cin: 'U27100UP2004PTC056789',
      pan: 'AABCG7890K',
      gstin: '09AABCG7890K1Z1',
      dateOfIncorporation: '2004-11-08',
      registeredAddress: 'Industrial Area Phase 2, Ghaziabad, UP - 201009',
      industry: 'Steel',
      subIndustry: 'Steel Processing & Trading',
      employeeCount: 195,
      website: 'www.guptasteelworks.com',
    },
    directors: [
      { name: 'Deepak Gupta', din: '56789012', designation: 'Chairman & MD', pan: 'AABPD5678K', shareholding: 55, experience: '28 years' },
      { name: 'Manoj Gupta', din: '56789013', designation: 'Director - Sales', pan: 'AABPM5679K', shareholding: 25, experience: '22 years' },
      { name: 'Neha Gupta', din: '56789014', designation: 'Director', pan: 'AABPN5680K', shareholding: 20, experience: '10 years' },
    ],
    financials: {
      revenue: { fy24: 1280000000, fy23: 1120000000, fy22: 980000000 },
      netProfit: { fy24: 76800000, fy23: 61600000, fy22: 49000000 },
      ebitda: { fy24: 140800000, fy23: 112000000, fy22: 88200000 },
      totalAssets: 580000000,
      netWorth: 280000000,
      currentRatio: 1.55,
      debtEquityRatio: 0.95,
    },
    bureauData: {
      commercialScore: 728,
      promoterScore: 745,
      activeAccounts: 4,
      totalExposure: 185000000,
      overdueAmount: 0,
      dpd90Plus: 0,
    },
    bankingData: {
      avgMonthlyBalance: 35000000,
      avgMonthlyCredits: 125000000,
      avgMonthlyDebits: 120000000,
      chequeBounceRate: 0.025,
      cashflowRatio: 1.04,
    },
    gstData: {
      avgMonthlyTurnover: 106700000,
      filingStatus: 'Regular',
      itcUtilization: 89.5,
      b2bRatio: 82,
    },
    collateral: {
      type: 'Warehouse & Machinery',
      description: 'Steel warehouse and processing unit at Ghaziabad Industrial Area',
      marketValue: 180000000,
      forcedSaleValue: 144000000,
      ltv: 56,
    },
    proposedTerms: {
      amount: 80000000,
      roi: 12.0,
      tenure: 72,
      emi: 1480000,
      processingFee: 0.45,
    },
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
    companyDetails: {
      name: 'Agarwal Constructions',
      cin: 'U45200RJ2002PLC012345',
      pan: 'AABCA1234L',
      gstin: '08AABCA1234L1Z9',
      dateOfIncorporation: '2002-08-25',
      registeredAddress: 'Tower A, Business Hub, Jaipur, Rajasthan - 302017',
      industry: 'Construction',
      subIndustry: 'Commercial & Residential Construction',
      employeeCount: 850,
      website: 'www.agarwalconstructions.com',
    },
    directors: [
      { name: 'Rahul Agarwal', din: '67890123', designation: 'Chairman & MD', pan: 'AABPR6789L', shareholding: 48, experience: '30 years' },
      { name: 'Vikram Agarwal', din: '67890124', designation: 'Whole-time Director', pan: 'AABPV6790L', shareholding: 32, experience: '25 years' },
      { name: 'Sanjay Agarwal', din: '67890125', designation: 'Director - Projects', pan: 'AABPS6791L', shareholding: 20, experience: '20 years' },
    ],
    financials: {
      revenue: { fy24: 2450000000, fy23: 2100000000, fy22: 1780000000 },
      netProfit: { fy24: 171500000, fy23: 136500000, fy22: 106800000 },
      ebitda: { fy24: 343000000, fy23: 273000000, fy22: 231400000 },
      totalAssets: 1450000000,
      netWorth: 680000000,
      currentRatio: 1.45,
      debtEquityRatio: 0.88,
    },
    bureauData: {
      commercialScore: 752,
      promoterScore: 770,
      activeAccounts: 6,
      totalExposure: 520000000,
      overdueAmount: 0,
      dpd90Plus: 0,
    },
    bankingData: {
      avgMonthlyBalance: 95000000,
      avgMonthlyCredits: 245000000,
      avgMonthlyDebits: 235000000,
      chequeBounceRate: 0.018,
      cashflowRatio: 1.04,
    },
    gstData: {
      avgMonthlyTurnover: 204000000,
      filingStatus: 'Regular',
      itcUtilization: 87.5,
      b2bRatio: 78,
    },
    collateral: {
      type: 'Commercial Property',
      description: 'Commercial complex under construction at Jaipur + completed office building',
      marketValue: 420000000,
      forcedSaleValue: 336000000,
      ltv: 45,
    },
    proposedTerms: {
      amount: 150000000,
      roi: 11.25,
      tenure: 84,
      emi: 2450000,
      processingFee: 0.3,
    },
  },
];

// Helper function to get loan by ID
export function getLoanById(id: string): ExtendedLoanData | undefined {
  return mockLoans.find(loan => loan.id === id);
}

// Processing timeline stages
export const processingStages = [
  { stage: 'Application Received', status: 'completed' },
  { stage: 'Document Collection', status: 'completed' },
  { stage: 'Bureau Analysis', status: 'completed' },
  { stage: 'Financial Analysis', status: 'completed' },
  { stage: 'BSA & GST Analysis', status: 'completed' },
  { stage: 'Due Diligence', status: 'completed' },
  { stage: 'Underwriting Review', status: 'in-progress' },
  { stage: 'Decision', status: 'pending' },
];
