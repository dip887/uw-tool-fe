// Enums
export type LoanType = 'BL-Secured' | 'BL-Unsecured';
export type CustomerSegment = 'Salaried' | 'Self-Employed' | 'Business';
export type LoanStatus = 'Processing' | 'Processed';
export type DecisionType = 'Approved' | 'Rejected' | 'Hold' | 'Refer';
export type UserRole = 'UW Analyst' | 'Senior UW' | 'UW Manager' | 'Admin';

// Loan Application
export interface LoanApplication {
  id: string;
  applicationNumber: string;
  borrowerName: string;
  companyName: string;
  borrowerId: string;
  appliedLoanAmount: number;
  customerSegment: CustomerSegment;
  loanType: LoanType;
  dataReceivedDateTime: string;
  processingCompletedDateTime: string | null;
  status: LoanStatus;
  assignedTo: string | null;
  priority: 'Low' | 'Medium' | 'High';
  industry: string;
  vintage: string;
}

// Borrower
export interface Borrower {
  id: string;
  name: string;
  panNumber: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  customerSegment: CustomerSegment;
  annualIncome: number;
  employerName?: string;
  businessName?: string;
  businessType?: string;
  addresses: Address[];
}

export interface Address {
  type: 'Current' | 'Permanent' | 'Office' | 'Registered';
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  duration?: string;
}

// Bureau Data
export interface BureauData {
  creditScore: number;
  totalCurrentLiabilities: number;
  activeLoans: ActiveLoan[];
  totalEMIObligations: number;
  settlementsWriteOffs: number;
  goldLoans: number;
  enquiriesLast6Months: number;
  addressHistory: AddressHistory[];
  mobileHistory: MobileHistory[];
  riskFlags: RiskFlag[];
}

export interface ActiveLoan {
  id: string;
  lender: string;
  loanType: string;
  sanctionedAmount: number;
  currentOutstanding: number;
  emi: number;
  tenure: number;
  remainingTenure: number;
  status: 'Active' | 'Closed' | 'Overdue';
  dpd: number;
}

export interface AddressHistory {
  address: string;
  reportedDate: string;
  reportedBy: string;
}

export interface MobileHistory {
  number: string;
  reportedDate: string;
  reportedBy: string;
}

export interface RiskFlag {
  type: string;
  severity: 'Low' | 'Medium' | 'High';
  message: string;
}

// BSA Data
export interface BSAData {
  accountNumber: string;
  bankName: string;
  analysisPeriodFrom: string;
  analysisPeriodTo: string;
  avgBankBalance: number;
  avgMonthlyCredits: number;
  avgMonthlyDebits: number;
  totalEMIObligations: number;
  chequeReturns: number;
  cashDeposits: number;
  foir: number;
  cashFlowTrends: CashFlowTrend[];
  spendAnalysis: SpendCategory[];
  emiDetection: EMIDetection[];
  recurringCounterparties: RecurringCounterparty[];
  circularTransactions: CircularTransaction[];
  riskFlags: RiskFlag[];
}

export interface CashFlowTrend {
  month: string;
  avgBalance: number;
  credits: number;
  debits: number;
  emiObligations: number;
}

export interface SpendCategory {
  category: string;
  amount: number;
  percentage: number;
}

export interface EMIDetection {
  id: string;
  lender: string;
  amount: number;
  frequency: string;
  detectedMonths: number;
  confidence: 'High' | 'Medium' | 'Low';
}

export interface RecurringCounterparty {
  name: string;
  type: 'Credit' | 'Debit';
  avgAmount: number;
  frequency: string;
  occurrences: number;
}

export interface CircularTransaction {
  party: string;
  amount: number;
  date: string;
  type: string;
}

// GST Data
export interface GSTData {
  gstin: string;
  businessName: string;
  businessType: string;
  registrationDate: string;
  avgMonthlyTurnover: number;
  dso: number;
  dpo: number;
  itcUtilization: number;
  filingBehaviour: string;
  mismatchRisk: string;
  salesTrends: SalesTrend[];
  returnFilingStatus: ReturnFilingStatus[];
  topBuyers: GSTCounterparty[];
  topSuppliers: GSTCounterparty[];
  riskFlags: RiskFlag[];
}

export interface SalesTrend {
  month: string;
  b2bSales: number;
  b2cSales: number;
  totalSales: number;
}

export interface ReturnFilingStatus {
  returnType: string;
  status: 'Filed' | 'Pending' | 'Late';
  dueDate: string;
  filedDate: string | null;
}

export interface GSTCounterparty {
  gstin: string;
  name: string;
  totalValue: number;
  transactions: number;
  filingStatus: 'Regular' | 'Irregular' | 'Non-filer';
  riskLevel: 'Low' | 'Medium' | 'High';
}

// Financial Statement
export interface FinancialStatement {
  year: string;
  revenue: number;
  netProfit: number;
  totalAssets: number;
  totalLiabilities: number;
  equity: number;
  operatingExpenses: number;
  depreciation: number;
  interestExpense: number;
  tax: number;
  currentAssets: number;
  currentLiabilities: number;
  inventory: number;
  receivables: number;
  payables: number;
}

export interface FinancialRatios {
  currentRatio: number;
  quickRatio: number;
  debtEquityRatio: number;
  interestCoverageRatio: number;
  netProfitMargin: number;
  returnOnEquity: number;
  returnOnAssets: number;
  assetTurnover: number;
}

// Decision
export interface UWDecision {
  id: string;
  loanApplicationId: string;
  decision: DecisionType;
  decidedBy: string;
  decidedAt: string;
  approvedAmount?: number;
  interestRate?: number;
  tenure?: number;
  conditions: string[];
  remarks: string;
}

// CAM Document
export interface CAMDocument {
  id: string;
  loanApplicationId: string;
  generatedAt: string;
  generatedBy: string;
  content: string;
  status: 'Draft' | 'Reviewed' | 'Approved';
}

// Chat
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface ChatSession {
  id: string;
  loanApplicationId: string;
  userId: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

// Policy
export interface Policy {
  id: string;
  loanType: LoanType;
  customerSegment: CustomerSegment;
  name: string;
  content: string;
  version: string;
  effectiveFrom: string;
  effectiveTo: string | null;
  isActive: boolean;
}

// Director for Due Diligence
export interface Director {
  id: string;
  name: string;
  din: string;
  designation: string;
  dateOfAppointment: string;
  otherDirectorships: number;
  defaulterStatus: 'Clear' | 'Defaulter' | 'Wilful Defaulter';
  litigationCount: number;
}

// Company Info
export interface CompanyInfo {
  cin: string;
  name: string;
  dateOfIncorporation: string;
  registeredAddress: string;
  authorizedCapital: number;
  paidUpCapital: number;
  industry: string;
  subIndustry: string;
}
