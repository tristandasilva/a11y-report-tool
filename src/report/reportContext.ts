import { createContext, useContext } from 'react';
import type { CriterionResult, Report, ReportMetadata } from './types';

export interface ReportContextValue {
  report: Report;
  setMetadataField: (field: keyof ReportMetadata, value: string) => void;
  setResultField: <Field extends keyof CriterionResult>(
    number: string,
    field: Field,
    value: CriterionResult[Field],
  ) => void;
  saveDraft: () => void;
  exportReport: () => void;
  importReport: (file: File) => Promise<void>;
  clearReport: () => void;
}

export const ReportContext = createContext<ReportContextValue | null>(null);

export function useReport(): ReportContextValue {
  const value = useContext(ReportContext);

  if (!value) {
    throw new Error('useReport must be called inside a ReportProvider.');
  }

  return value;
}
