import { GcdsButton, GcdsDateInput, GcdsInput, GcdsTextarea } from '@gcds-core/components-react';
import { translationStrings as t } from '../i18n/translations';
import { useReport } from '../report/reportContext';
import { useRef } from 'react';

export function DetailsPage() {
  const { report, setMetadataField } = useReport();
  const { metadata } = report;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { importReport } = useReport();

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      await importReport(file);
    } catch {
      window.alert(t.importError);
    } finally {
      event.target.value = '';
    }
  };

  return (
    <>
      <div className='d-flex flex-wrap gap-100 align-items-center mb-500'>
        <GcdsButton type='button' buttonRole='primary' onClick={handleImportClick}>
          {t.importReport}
        </GcdsButton>
        <input
          ref={fileInputRef}
          type='file'
          accept='application/json,.json'
          style={{ display: 'none' }}
          onChange={handleImportChange}
        />
      </div>

      <GcdsInput
        inputId='report-title'
        name='title'
        label={t.fieldTitle}
        value={metadata.title}
        onGcdsInput={(event) => setMetadataField('title', event.detail)}
      />

      <GcdsInput
        inputId='report-url'
        name='url'
        type='url'
        label={t.fieldUrl}
        value={metadata.url}
        onGcdsInput={(event) => setMetadataField('url', event.detail)}
      />

      <GcdsTextarea
        textareaId='report-scope'
        name='scope'
        label={t.fieldScope}
        rows={3}
        value={metadata.scope}
        onGcdsInput={(event) => setMetadataField('scope', event.detail)}
      />

      <GcdsInput
        inputId='report-assessor'
        name='assessorName'
        label={t.fieldAssessorName}
        value={metadata.assessorName}
        onGcdsInput={(event) => setMetadataField('assessorName', event.detail)}
      />

      <GcdsInput
        inputId='report-organization'
        name='organization'
        label={t.fieldOrganization + ' ' + t.optional}
        value={metadata.organization}
        onGcdsInput={(event) => setMetadataField('organization', event.detail)}
      />

      <GcdsInput
        inputId='report-github'
        name='githubUrl'
        type='url'
        label={t.fieldGithubUrl + ' ' + t.optional}
        value={metadata.githubUrl}
        onGcdsInput={(event) => setMetadataField('githubUrl', event.detail)}
      />

      <GcdsDateInput
        name='date'
        legend={t.fieldDate}
        format='full'
        value={metadata.date}
        onGcdsChange={(event) => setMetadataField('date', event.target.value ?? '')}
      />
    </>
  );
}
