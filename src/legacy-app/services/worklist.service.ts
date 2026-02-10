import api from './api';
import type { LoanApplication, LoanStatus, LoanType, CustomerSegment } from '../types';

export interface WorklistParams {
  status: LoanStatus | 'All';
  loanType: LoanType | 'All';
  customerSegment: CustomerSegment | 'All';
  search: string;
  dateFrom: string | null;
  dateTo: string | null;
  page: number;
  pageSize: number;
  sortBy: keyof LoanApplication;
  sortOrder: 'asc' | 'desc';
}

export interface WorklistResponse {
  loans: LoanApplication[];
  totalItems: number;
  totalPages: number;
}

class WorklistService {
  async getWorklist(params: WorklistParams): Promise<WorklistResponse> {
    const queryParams: Record<string, string | number> = {
      page: params.page,
      pageSize: params.pageSize,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
    };

    if (params.status !== 'All') {
      queryParams.status = params.status;
    }
    if (params.loanType !== 'All') {
      queryParams.loanType = params.loanType;
    }
    if (params.customerSegment !== 'All') {
      queryParams.customerSegment = params.customerSegment;
    }
    if (params.search) {
      queryParams.search = params.search;
    }
    if (params.dateFrom) {
      queryParams.dateFrom = params.dateFrom;
    }
    if (params.dateTo) {
      queryParams.dateTo = params.dateTo;
    }

    const response = await api.get<WorklistResponse>('/worklist', { params: queryParams });
    return response.data;
  }

  async assignLoan(loanId: string, userId: string): Promise<void> {
    await api.post(`/worklist/${loanId}/assign`, { userId });
  }

  async updatePriority(loanId: string, priority: 'Low' | 'Medium' | 'High'): Promise<void> {
    await api.patch(`/worklist/${loanId}/priority`, { priority });
  }
}

export const worklistService = new WorklistService();
