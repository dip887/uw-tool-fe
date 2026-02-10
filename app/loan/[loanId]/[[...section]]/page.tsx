'use client';

import { useParams } from 'next/navigation';
import LoanDetailClient from './LoanDetailClient';

export default function LoanDetailPage() {
  const params = useParams<{ loanId: string; section?: string[] }>();
  const loanId = params.loanId;
  const section = params.section?.[0] || 'summary';

  return <LoanDetailClient loanId={loanId} section={section} />;
}
