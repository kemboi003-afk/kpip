export type AdminModule = {
  slug: string;
  shortName: string;
  title: string;
  eyebrow: string;
  description: string;
};

export const workspaceModules: AdminModule[] = [
  {
    slug: 'reports',
    shortName: 'Reports',
    title: 'Community reports',
    eyebrow: 'SUBMITTED DETAILS',
    description: 'Review the category, approximate time, broad area, description and source type.',
  },
  {
    slug: 'review',
    shortName: 'Review',
    title: 'Incident and source review',
    eyebrow: 'HUMAN REVIEW',
    description: 'View reported event details and source context together before any assessment.',
  },
  {
    slug: 'maps',
    shortName: 'Areas & trends',
    title: 'Areas & trends',
    eyebrow: 'REPORT PATTERNS',
    description: 'Summarize reported broad areas, categories and dates without precise locations.',
  },
];
