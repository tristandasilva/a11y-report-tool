import { useId, useState, type ReactNode } from 'react';

interface DisclosureProps {
  headingTag: 'h2' | 'h3' | 'h4';
  header: ReactNode;
  aside?: ReactNode;
  variant: 'principle' | 'criterion';
  children: ReactNode;
}

const variantClasses = {
  principle: {
    wrapper: 'b-md b-default mb-500',
    header: 'bg-light',
    label: 'font-h3',
    panel: 'px-400',
  },
  criterion: {
    wrapper: 'mb-150',
    header: 'px-400',
    label: '',
    panel: 'px-500',
  },
};

export function Disclosure({
  headingTag: Heading,
  header,
  aside,
  variant,
  children,
}: DisclosureProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const styles = variantClasses[variant];

  return (
    <div className={styles.wrapper}>
      <div
        className={`d-flex align-items-center justify-content-between p-200 gap-200 ${styles.header}`}
      >
        <Heading className='disclosure-heading'>
          <button
            type='button'
            className='disclosure-toggle d-flex align-items-center gap-200 p-100 cursor-pointer'
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen(!open)}
          >
            <svg
              className='disclosure-chevron flex-none'
              viewBox='0 0 16 16'
              width='16'
              height='16'
              aria-hidden='true'
              focusable='false'
            >
              <path
                d='M5 2l6 6-6 6'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            <span
              className={`disclosure-label d-flex flex-wrap align-items-baseline gap-150 ${styles.label}`}
            >
              {header}
            </span>
          </button>
        </Heading>

        {aside && <div>{aside}</div>}
      </div>

      <div id={panelId} className={`disclosure-panel pt-0 pb-300 ${styles.panel}`} hidden={!open}>
        {children}
      </div>
    </div>
  );
}
