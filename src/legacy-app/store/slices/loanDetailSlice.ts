import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type {
  LoanApplication,
  Borrower,
  BureauData,
  BSAData,
  GSTData,
  FinancialStatement,
  UWDecision,
  CAMDocument,
} from '../../types';
import { loanService } from '../../services/loan.service';

export type LoanDetailSection =
  | 'summary'
  | 'bureau'
  | 'bsa'
  | 'gst'
  | 'annual-statements'
  | 'media'
  | 'cam'
  | 'fraud-legal'
  | 'decision'
  | 'history';

export interface LoanDetailState {
  loan: LoanApplication | null;
  borrower: Borrower | null;
  bureauData: BureauData | null;
  bsaData: BSAData | null;
  gstData: GSTData | null;
  financialStatements: FinancialStatement[];
  decisions: UWDecision[];
  camDocument: CAMDocument | null;
  activeSection: LoanDetailSection;
  isLoading: boolean;
  sectionLoading: Record<LoanDetailSection, boolean>;
  error: string | null;
}

const initialState: LoanDetailState = {
  loan: null,
  borrower: null,
  bureauData: null,
  bsaData: null,
  gstData: null,
  financialStatements: [],
  decisions: [],
  camDocument: null,
  activeSection: 'summary',
  isLoading: false,
  sectionLoading: {
    summary: false,
    bureau: false,
    bsa: false,
    gst: false,
    'annual-statements': false,
    media: false,
    cam: false,
    'fraud-legal': false,
    decision: false,
    history: false,
  },
  error: null,
};

// Async thunks
export const fetchLoanDetail = createAsyncThunk(
  'loanDetail/fetchLoanDetail',
  async (loanId: string, { rejectWithValue }) => {
    try {
      const response = await loanService.getLoanDetail(loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch loan details');
    }
  }
);

export const fetchBureauData = createAsyncThunk(
  'loanDetail/fetchBureauData',
  async (loanId: string, { rejectWithValue }) => {
    try {
      const response = await loanService.getBureauData(loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch bureau data');
    }
  }
);

export const fetchBSAData = createAsyncThunk(
  'loanDetail/fetchBSAData',
  async (loanId: string, { rejectWithValue }) => {
    try {
      const response = await loanService.getBSAData(loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch BSA data');
    }
  }
);

export const fetchGSTData = createAsyncThunk(
  'loanDetail/fetchGSTData',
  async (loanId: string, { rejectWithValue }) => {
    try {
      const response = await loanService.getGSTData(loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch GST data');
    }
  }
);

export const fetchFinancialStatements = createAsyncThunk(
  'loanDetail/fetchFinancialStatements',
  async (loanId: string, { rejectWithValue }) => {
    try {
      const response = await loanService.getFinancialStatements(loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch financial statements');
    }
  }
);

export const submitDecision = createAsyncThunk(
  'loanDetail/submitDecision',
  async (
    { loanId, decision }: { loanId: string; decision: Omit<UWDecision, 'id' | 'decidedAt'> },
    { rejectWithValue }
  ) => {
    try {
      const response = await loanService.submitDecision(loanId, decision);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to submit decision');
    }
  }
);

export const generateCAM = createAsyncThunk(
  'loanDetail/generateCAM',
  async (loanId: string, { rejectWithValue }) => {
    try {
      const response = await loanService.generateCAM(loanId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to generate CAM');
    }
  }
);

const loanDetailSlice = createSlice({
  name: 'loanDetail',
  initialState,
  reducers: {
    setActiveSection: (state, action: PayloadAction<LoanDetailSection>) => {
      state.activeSection = action.payload;
    },
    clearLoanDetail: (state) => {
      state.loan = null;
      state.borrower = null;
      state.bureauData = null;
      state.bsaData = null;
      state.gstData = null;
      state.financialStatements = [];
      state.decisions = [];
      state.camDocument = null;
      state.activeSection = 'summary';
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch loan detail
      .addCase(fetchLoanDetail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLoanDetail.fulfilled, (state, action) => {
        state.isLoading = false;
        state.loan = action.payload.loan;
        state.borrower = action.payload.borrower;
        state.decisions = action.payload.decisions || [];
      })
      .addCase(fetchLoanDetail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Bureau data
      .addCase(fetchBureauData.pending, (state) => {
        state.sectionLoading.bureau = true;
      })
      .addCase(fetchBureauData.fulfilled, (state, action) => {
        state.sectionLoading.bureau = false;
        state.bureauData = action.payload;
      })
      .addCase(fetchBureauData.rejected, (state, action) => {
        state.sectionLoading.bureau = false;
        state.error = action.payload as string;
      })
      // BSA data
      .addCase(fetchBSAData.pending, (state) => {
        state.sectionLoading.bsa = true;
      })
      .addCase(fetchBSAData.fulfilled, (state, action) => {
        state.sectionLoading.bsa = false;
        state.bsaData = action.payload;
      })
      .addCase(fetchBSAData.rejected, (state, action) => {
        state.sectionLoading.bsa = false;
        state.error = action.payload as string;
      })
      // GST data
      .addCase(fetchGSTData.pending, (state) => {
        state.sectionLoading.gst = true;
      })
      .addCase(fetchGSTData.fulfilled, (state, action) => {
        state.sectionLoading.gst = false;
        state.gstData = action.payload;
      })
      .addCase(fetchGSTData.rejected, (state, action) => {
        state.sectionLoading.gst = false;
        state.error = action.payload as string;
      })
      // Financial statements
      .addCase(fetchFinancialStatements.pending, (state) => {
        state.sectionLoading['annual-statements'] = true;
      })
      .addCase(fetchFinancialStatements.fulfilled, (state, action) => {
        state.sectionLoading['annual-statements'] = false;
        state.financialStatements = action.payload;
      })
      .addCase(fetchFinancialStatements.rejected, (state, action) => {
        state.sectionLoading['annual-statements'] = false;
        state.error = action.payload as string;
      })
      // Submit decision
      .addCase(submitDecision.pending, (state) => {
        state.sectionLoading.decision = true;
      })
      .addCase(submitDecision.fulfilled, (state, action) => {
        state.sectionLoading.decision = false;
        state.decisions.push(action.payload);
      })
      .addCase(submitDecision.rejected, (state, action) => {
        state.sectionLoading.decision = false;
        state.error = action.payload as string;
      })
      // Generate CAM
      .addCase(generateCAM.pending, (state) => {
        state.sectionLoading.cam = true;
      })
      .addCase(generateCAM.fulfilled, (state, action) => {
        state.sectionLoading.cam = false;
        state.camDocument = action.payload;
      })
      .addCase(generateCAM.rejected, (state, action) => {
        state.sectionLoading.cam = false;
        state.error = action.payload as string;
      });
  },
});

export const { setActiveSection, clearLoanDetail, clearError } = loanDetailSlice.actions;
export default loanDetailSlice.reducer;
