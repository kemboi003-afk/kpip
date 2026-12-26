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
    slug: 'incidents',
    shortName: 'Incident review',
    title: 'Incident review',
    eyebrow: 'EVENT ASSESSMENT',
    description: 'Compare reported event details and record what still needs human review.',
  },
  {
    slug: 'verification',
    shortName: 'Verification',
    title: 'Source and verification',
    eyebrow: 'SOURCE CONTEXT',
    description: 'Review how information was learned and keep verification separate from reports.',
  },
  {
    slug: 'maps',
    shortName: 'Areas & trends',
    title: 'Areas & trends',
    eyebrow: 'REPORT PATTERNS',
    description: 'Summarize reported broad areas, categories and dates without precise locations.',
  },
];
