import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ReportContext, type ReportContextValue } from './reportContext';
import { exportReportFile, loadReportDraft, parseReportData, saveReportDraft } from './storage';
import { emptyReport, emptyResult, type CriterionResult, type Report } from './types';

// Saving, loading, and exporting are built on top of this later
export function ReportProvider({ children }: { children: ReactNode }) {
  const [report, setReport] = useState<Report>(() => loadReportDraft());

  const setMetadataField = useCallback<ReportContextValue['setMetadataField']>((field, value) => {
    setReport((current) => ({
      ...current,
      metadata: { ...current.metadata, [field]: value },
    }));
  }, []);

  const setResultField = useCallback(
    <Field extends keyof CriterionResult>(
      number: string,
      field: Field,
      value: CriterionResult[Field],
    ) => {
      setReport((current) => ({
        ...current,
        results: {
          ...current.results,
          [number]: { ...(current.results[number] ?? emptyResult), [field]: value },
        },
      }));
    },
    [],
  );

  useEffect(() => {
    saveReportDraft(report);
  }, [report]);

  const saveDraft = useCallback(() => {
    saveReportDraft(report);
  }, [report]);

  const exportReport = useCallback(() => {
    exportReportFile(report);
  }, [report]);

  const importReport = useCallback(async (file: File) => {
    const text = await file.text();
    const importedReport = parseReportData(text);

    if (!importedReport) {
      throw new Error('Unable to import report.');
    }

    setReport(importedReport);
    saveReportDraft(importedReport);
  }, []);

  const clearReport = useCallback(() => {
    setReport(emptyReport());
  }, []);

  const value = useMemo(
    () => ({
      report,
      setMetadataField,
      setResultField,
      saveDraft,
      exportReport,
      importReport,
      clearReport,
    }),
    [report, setMetadataField, setResultField, saveDraft, exportReport, importReport, clearReport],
  );

  return <ReportContext value={value}>{children}</ReportContext>;
}
