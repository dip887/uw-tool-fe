import api from './api';
import type {
  LoanApplication,
  Borrower,
  BureauData,
  BSAData,
  GSTData,
  FinancialStatement,
  UWDecision,
  CAMDocument,
} from '../types';

export interface LoanDetailResponse {
  loan: LoanApplication;
  borrower: Borrower;
  decisions?: UWDecision[];
}

class LoanService {
  async getLoanDetail(loanId: string): Promise<LoanDetailResponse> {
    const response = await api.get<LoanDetailResponse>(`/loans/${loanId}`);
    return response.data;
  }

  async getBureauData(loanId: string): Promise<BureauData> {
    const response = await api.get<BureauData>(`/loans/${loanId}/bureau`);
    return response.data;
  }

  async getBSAData(loanId: string): Promise<BSAData> {
    const response = await api.get<BSAData>(`/loans/${loanId}/bsa`);
    return response.data;
  }

  async getGSTData(loanId: string): Promise<GSTData> {
    const response = await api.get<GSTData>(`/loans/${loanId}/gst`);
    return response.data;
  }

  async getFinancialStatements(loanId: string): Promise<FinancialStatement[]> {
    const response = await api.get<FinancialStatement[]>(`/loans/${loanId}/financial-statements`);
    return response.data;
  }

  async submitDecision(
    loanId: string,
    decision: Omit<UWDecision, 'id' | 'decidedAt'>
  ): Promise<UWDecision> {
    const response = await api.post<UWDecision>(`/loans/${loanId}/decision`, decision);
    return response.data;
  }

  async getDecisionHistory(loanId: string): Promise<UWDecision[]> {
    const response = await api.get<UWDecision[]>(`/loans/${loanId}/decisions`);
    return response.data;
  }

  async generateCAM(loanId: string): Promise<CAMDocument> {
    const response = await api.post<CAMDocument>(`/loans/${loanId}/cam/generate`);
    return response.data;
  }

  async getCAM(loanId: string): Promise<CAMDocument> {
    const response = await api.get<CAMDocument>(`/loans/${loanId}/cam`);
    return response.data;
  }

  async updateCAM(loanId: string, content: string): Promise<CAMDocument> {
    const response = await api.put<CAMDocument>(`/loans/${loanId}/cam`, { content });
    return response.data;
  }

  async uploadDocument(loanId: string, file: File, documentType: string): Promise<void> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);

    await api.post(`/loans/${loanId}/documents`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  async getDocuments(loanId: string): Promise<{ id: string; type: string; name: string; uploadedAt: string }[]> {
    const response = await api.get(`/loans/${loanId}/documents`);
    return response.data;
  }
}

export const loanService = new LoanService();
