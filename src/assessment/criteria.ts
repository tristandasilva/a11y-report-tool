export const WCAG_VERSION = '2.2';
export const CONFORMANCE_LEVEL = 'AA';

export type Level = 'A' | 'AA';

export interface Criterion {
  number: string;
  name: string;
  level: Level;
  description: string;
}

export interface Guideline {
  number: string;
  name: string;
  criteria: Criterion[];
}

export interface Principle {
  number: string;
  name: string;
  guidelines: Guideline[];
}

export const principles: Principle[] = [
  {
    number: '1',
    name: 'Perceivable',
    guidelines: [
      {
        number: '1.1',
        name: 'Text Alternatives',
        criteria: [
          {
            number: '1.1.1',
            name: 'Non-text Content',
            level: 'A',
            description:
              'All non-text content — images, icons, charts, form controls — has a text alternative that serves an equivalent purpose.',
          },
        ],
      },
      {
        number: '1.2',
        name: 'Time-based Media',
        criteria: [
          {
            number: '1.2.1',
            name: 'Audio-only and Video-only (Prerecorded)',
            level: 'A',
            description:
              'Prerecorded audio-only content has a transcript, and prerecorded video-only content has a transcript or an audio track.',
          },
          {
            number: '1.2.2',
            name: 'Captions (Prerecorded)',
            level: 'A',
            description: 'Prerecorded video with sound has synchronized captions.',
          },
          {
            number: '1.2.3',
            name: 'Audio Description or Media Alternative (Prerecorded)',
            level: 'A',
            description:
              'Prerecorded video has either an audio description or a full text alternative describing the visual content.',
          },
          {
            number: '1.2.4',
            name: 'Captions (Live)',
            level: 'AA',
            description: 'Live video with sound has real-time captions.',
          },
          {
            number: '1.2.5',
            name: 'Audio Description (Prerecorded)',
            level: 'AA',
            description:
              'Prerecorded video has an audio description of visual information that the soundtrack does not already convey.',
          },
        ],
      },
      {
        number: '1.3',
        name: 'Adaptable',
        criteria: [
          {
            number: '1.3.1',
            name: 'Info and Relationships',
            level: 'A',
            description:
              'Structure and relationships conveyed visually — headings, lists, tables, labels — are also available in the markup.',
          },
          {
            number: '1.3.2',
            name: 'Meaningful Sequence',
            level: 'A',
            description:
              'When reading order affects meaning, the order in the markup matches the intended reading order.',
          },
          {
            number: '1.3.3',
            name: 'Sensory Characteristics',
            level: 'A',
            description:
              'Instructions do not rely on shape, size, position, or sound alone, such as "select the round button on the right".',
          },
          {
            number: '1.3.4',
            name: 'Orientation',
            level: 'AA',
            description:
              'Content works in both portrait and landscape unless a specific orientation is essential.',
          },
          {
            number: '1.3.5',
            name: 'Identify Input Purpose',
            level: 'AA',
            description:
              "Fields collecting the user's own information use autocomplete values so browsers can fill them in.",
          },
        ],
      },
      {
        number: '1.4',
        name: 'Distinguishable',
        criteria: [
          {
            number: '1.4.1',
            name: 'Use of Color',
            level: 'A',
            description:
              'Colour is never the only way information, an action, or a state is conveyed.',
          },
          {
            number: '1.4.2',
            name: 'Audio Control',
            level: 'A',
            description:
              'Audio that plays automatically for more than 3 seconds can be paused, stopped, or muted.',
          },
          {
            number: '1.4.3',
            name: 'Contrast (Minimum)',
            level: 'AA',
            description:
              'Text has a contrast ratio of at least 4.5:1 against its background, or 3:1 for large text.',
          },
          {
            number: '1.4.4',
            name: 'Resize Text',
            level: 'AA',
            description: 'Text can be resized up to 200% without loss of content or functionality.',
          },
          {
            number: '1.4.5',
            name: 'Images of Text',
            level: 'AA',
            description:
              'Real text is used instead of images of text, except for logos or where the presentation is essential.',
          },
          {
            number: '1.4.10',
            name: 'Reflow',
            level: 'AA',
            description:
              'Content reflows into a single column at 320 CSS pixels wide without two-dimensional scrolling.',
          },
          {
            number: '1.4.11',
            name: 'Non-text Contrast',
            level: 'AA',
            description:
              'Interface component boundaries and meaningful graphics have at least 3:1 contrast against adjacent colours.',
          },
          {
            number: '1.4.12',
            name: 'Text Spacing',
            level: 'AA',
            description:
              'No content is lost when users override line height, and paragraph, letter, and word spacing.',
          },
          {
            number: '1.4.13',
            name: 'Content on Hover or Focus',
            level: 'AA',
            description:
              'Content revealed on hover or focus can be dismissed, can be hovered over, and stays visible until dismissed.',
          },
        ],
      },
    ],
  },
  {
    number: '2',
    name: 'Operable',
    guidelines: [
      {
        number: '2.1',
        name: 'Keyboard Accessible',
        criteria: [
          {
            number: '2.1.1',
            name: 'Keyboard',
            level: 'A',
            description:
              'All functionality is available from a keyboard, without requiring specific timings for keystrokes.',
          },
          {
            number: '2.1.2',
            name: 'No Keyboard Trap',
            level: 'A',
            description:
              'Keyboard focus can always be moved away from a component using the keyboard alone.',
          },
          {
            number: '2.1.4',
            name: 'Character Key Shortcuts',
            level: 'A',
            description:
              'Single-character shortcuts can be turned off, remapped, or are active only while a component has focus.',
          },
        ],
      },
      {
        number: '2.2',
        name: 'Enough Time',
        criteria: [
          {
            number: '2.2.1',
            name: 'Timing Adjustable',
            level: 'A',
            description: 'Time limits can be turned off, adjusted, or extended before they expire.',
          },
          {
            number: '2.2.2',
            name: 'Pause, Stop, Hide',
            level: 'A',
            description:
              'Moving, blinking, or auto-updating content lasting more than 5 seconds can be paused, stopped, or hidden.',
          },
        ],
      },
      {
        number: '2.3',
        name: 'Seizures and Physical Reactions',
        criteria: [
          {
            number: '2.3.1',
            name: 'Three Flashes or Below Threshold',
            level: 'A',
            description:
              'Nothing flashes more than three times per second, or the flashing stays below the general and red flash thresholds.',
          },
        ],
      },
      {
        number: '2.4',
        name: 'Navigable',
        criteria: [
          {
            number: '2.4.1',
            name: 'Bypass Blocks',
            level: 'A',
            description:
              'A skip link, landmarks, or headings let users bypass blocks of content repeated across pages.',
          },
          {
            number: '2.4.2',
            name: 'Page Titled',
            level: 'A',
            description: 'Each page has a title that describes its topic or purpose.',
          },
          {
            number: '2.4.3',
            name: 'Focus Order',
            level: 'A',
            description:
              'Focus moves through interactive elements in an order that preserves meaning and operability.',
          },
          {
            number: '2.4.4',
            name: 'Link Purpose (In Context)',
            level: 'A',
            description:
              'The purpose of each link is clear from its text alone or from its surrounding context.',
          },
          {
            number: '2.4.5',
            name: 'Multiple Ways',
            level: 'AA',
            description:
              'There is more than one way to find a page in the site, such as search, a sitemap, or navigation.',
          },
          {
            number: '2.4.6',
            name: 'Headings and Labels',
            level: 'AA',
            description:
              'Headings and labels describe the topic or purpose of the content they introduce.',
          },
          {
            number: '2.4.7',
            name: 'Focus Visible',
            level: 'AA',
            description: 'The keyboard focus indicator is visible whenever a component has focus.',
          },
          {
            number: '2.4.11',
            name: 'Focus Not Obscured (Minimum)',
            level: 'AA',
            description:
              'A component receiving focus is not entirely hidden by author-created content such as a sticky header.',
          },
        ],
      },
      {
        number: '2.5',
        name: 'Input Modalities',
        criteria: [
          {
            number: '2.5.1',
            name: 'Pointer Gestures',
            level: 'A',
            description: 'Multipoint or path-based gestures have a single-pointer alternative.',
          },
          {
            number: '2.5.2',
            name: 'Pointer Cancellation',
            level: 'A',
            description:
              'Actions triggered by a single pointer can be aborted or undone before they complete.',
          },
          {
            number: '2.5.3',
            name: 'Label in Name',
            level: 'A',
            description:
              "A component's accessible name contains the text shown in its visible label.",
          },
          {
            number: '2.5.4',
            name: 'Motion Actuation',
            level: 'A',
            description:
              'Functionality triggered by device or user motion has a conventional control alternative and can be disabled.',
          },
          {
            number: '2.5.7',
            name: 'Dragging Movements',
            level: 'AA',
            description:
              'Anything operated by dragging can also be operated with a single pointer without dragging.',
          },
          {
            number: '2.5.8',
            name: 'Target Size (Minimum)',
            level: 'AA',
            description:
              'Pointer targets are at least 24 by 24 CSS pixels, or have enough spacing around them.',
          },
        ],
      },
    ],
  },
  {
    number: '3',
    name: 'Understandable',
    guidelines: [
      {
        number: '3.1',
        name: 'Readable',
        criteria: [
          {
            number: '3.1.1',
            name: 'Language of Page',
            level: 'A',
            description: 'The default human language of each page is set in the markup.',
          },
          {
            number: '3.1.2',
            name: 'Language of Parts',
            level: 'AA',
            description:
              'Passages in a different language from the page are marked with their own language.',
          },
        ],
      },
      {
        number: '3.2',
        name: 'Predictable',
        criteria: [
          {
            number: '3.2.1',
            name: 'On Focus',
            level: 'A',
            description:
              'Moving focus to a component does not trigger an unexpected change of context.',
          },
          {
            number: '3.2.2',
            name: 'On Input',
            level: 'A',
            description:
              "Changing a form control's setting does not trigger an unexpected change of context without warning.",
          },
          {
            number: '3.2.3',
            name: 'Consistent Navigation',
            level: 'AA',
            description:
              'Navigation repeated across pages appears in the same relative order each time.',
          },
          {
            number: '3.2.4',
            name: 'Consistent Identification',
            level: 'AA',
            description:
              'Components with the same function are identified consistently across the site.',
          },
          {
            number: '3.2.6',
            name: 'Consistent Help',
            level: 'A',
            description: 'Help mechanisms repeated across pages appear in the same relative order.',
          },
        ],
      },
      {
        number: '3.3',
        name: 'Input Assistance',
        criteria: [
          {
            number: '3.3.1',
            name: 'Error Identification',
            level: 'A',
            description:
              'Input errors are identified in text and the item in error is described to the user.',
          },
          {
            number: '3.3.2',
            name: 'Labels or Instructions',
            level: 'A',
            description:
              'Form controls have labels or instructions describing what input is expected.',
          },
          {
            number: '3.3.3',
            name: 'Error Suggestion',
            level: 'AA',
            description:
              'When an input error is detected and a correction is known, the correction is suggested to the user.',
          },
          {
            number: '3.3.4',
            name: 'Error Prevention (Legal, Financial, Data)',
            level: 'AA',
            description:
              'Submissions with legal or financial consequences are reversible, checked, or confirmable before they are final.',
          },
          {
            number: '3.3.7',
            name: 'Redundant Entry',
            level: 'A',
            description:
              'Information already entered in a process is auto-populated or available to select rather than re-entered.',
          },
          {
            number: '3.3.8',
            name: 'Accessible Authentication (Minimum)',
            level: 'AA',
            description:
              'No authentication step relies on a cognitive function test unless an alternative or assistance is available.',
          },
        ],
      },
    ],
  },
  {
    number: '4',
    name: 'Robust',
    guidelines: [
      {
        number: '4.1',
        name: 'Compatible',
        criteria: [
          {
            number: '4.1.2',
            name: 'Name, Role, Value',
            level: 'A',
            description:
              'Every interface component exposes its name, role, states, and values to assistive technologies.',
          },
          {
            number: '4.1.3',
            name: 'Status Messages',
            level: 'AA',
            description:
              'Status messages are conveyed to assistive technologies without moving focus.',
          },
        ],
      },
    ],
  },
];

// List of all criteria in WCAG order
export const allCriteria: Criterion[] = principles.flatMap((principle) =>
  principle.guidelines.flatMap((guideline) => guideline.criteria),
);

// Generate slug from criterion name to use in URLs.
// For example "Contrast (Minimum)" becomes "contrast-minimum."
function slugify(name: string): string {
  return name.toLowerCase().replace(/[(),]/g, '').trim().replace(/\s+/g, '-');
}

export function generateUnderstandingUrl(criterion: Criterion): string {
  return `https://www.w3.org/WAI/WCAG22/Understanding/${slugify(criterion.name)}.html`;
}

export function generateHowToMeetUrl(criterion: Criterion): string {
  return `https://www.w3.org/WAI/WCAG22/quickref/#${slugify(criterion.name)}`;
}

// These are the only IDs that differ from the slugify() output, so we can override them here
const testIdOverrides: Record<string, string> = {
  // WET's vocabulary spells 1.4.5 in the singular
  '1.4.5': 'WCAG21:image-of-text',
  // Added by WCAG 2.2
  '2.4.11': 'WCAG22:focus-not-obscured-minimum',
  '2.5.7': 'WCAG22:dragging-movements',
  '2.5.8': 'WCAG22:target-size-minimum',
  '3.2.6': 'WCAG22:consistent-help',
  '3.3.7': 'WCAG22:redundant-entry',
  '3.3.8': 'WCAG22:accessible-authentication-minimum',
};

export function testId(criterion: Criterion): string {
  return testIdOverrides[criterion.number] ?? `WCAG21:${slugify(criterion.name)}`;
}
