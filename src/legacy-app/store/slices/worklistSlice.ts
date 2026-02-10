import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { LoanApplication, LoanStatus, LoanType, CustomerSegment } from '../../types';
import { worklistService } from '../../services/worklist.service';

export interface WorklistFilters {
  status: LoanStatus | 'All';
  loanType: LoanType | 'All';
  customerSegment: CustomerSegment | 'All';
  search: string;
  dateFrom: string | null;
  dateTo: string | null;
}

export interface WorklistPagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface WorklistState {
  loans: LoanApplication[];
  selectedLoanId: string | null;
  filters: WorklistFilters;
  pagination: WorklistPagination;
  sortBy: keyof LoanApplication;
  sortOrder: 'asc' | 'desc';
  isLoading: boolean;
  error: string | null;
}

const initialState: WorklistState = {
  loans: [],
  selectedLoanId: null,
  filters: {
    status: 'All',
    loanType: 'All',
    customerSegment: 'All',
    search: '',
    dateFrom: null,
    dateTo: null,
  },
  pagination: {
    page: 1,
    pageSize: 20,
    totalItems: 0,
    totalPages: 0,
  },
  sortBy: 'dataReceivedDateTime',
  sortOrder: 'desc',
  isLoading: false,
  error: null,
};

export const fetchWorklist = createAsyncThunk(
  'worklist/fetchWorklist',
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { worklist: WorklistState };
      const { filters, pagination, sortBy, sortOrder } = state.worklist;
      const response = await worklistService.getWorklist({
        ...filters,
        page: pagination.page,
        pageSize: pagination.pageSize,
        sortBy,
        sortOrder,
      });
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch worklist');
    }
  }
);

const worklistSlice = createSlice({
  name: 'worklist',
  initialState,
  reducers: {
    setFilters: (state, action: PayloadAction<Partial<WorklistFilters>>) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.page = 1; // Reset to first page when filters change
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pagination.pageSize = action.payload;
      state.pagination.page = 1;
    },
    setSort: (
      state,
      action: PayloadAction<{ sortBy: keyof LoanApplication; sortOrder: 'asc' | 'desc' }>
    ) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    selectLoan: (state, action: PayloadAction<string | null>) => {
      state.selectedLoanId = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorklist.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWorklist.fulfilled, (state, action) => {
        state.isLoading = false;
        state.loans = action.payload.loans;
        state.pagination.totalItems = action.payload.totalItems;
        state.pagination.totalPages = action.payload.totalPages;
      })
      .addCase(fetchWorklist.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setFilters,
  clearFilters,
  setPage,
  setPageSize,
  setSort,
  selectLoan,
  clearError,
} = worklistSlice.actions;

export default worklistSlice.reducer;
