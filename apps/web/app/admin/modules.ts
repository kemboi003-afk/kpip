const photo = (
  src: string,
  alt: string,
  caption: string,
  creator: string,
  file: string,
  license: string,
) => ({
  src: `/images/${src}`,
  alt,
  caption,
  creator,
  sourceUrl: `https://commons.wikimedia.org/wiki/File:${file}`,
  license,
  licenseUrl: `https://creativecommons.org/licenses/${license.toLowerCase().replaceAll(' ', '-')}/`,
});

const marketPhoto = photo(
  'city-market.jpg',
  'People move through a busy open-air market',
  'Community life, in motion',
  'Asmahan Musa',
  'Local_market-_Kenya-Nairobi.jpg',
  'CC BY-SA 4.0',
);
const meetingPhoto = photo(
  'community-meeting.jpg',
  'Women gather for a community discussion',
  'Listening builds understanding',
  'Judzie7',
  'Community_meeting,_central_Kenya.jpg',
  'CC BY-SA 4.0',
);
const dialoguePhoto = photo(
  'community-dialogue.jpg',
  'A woman speaks with other participants at a gathering',
  'Every voice can help shape peace',
  'Mark Myles Mugambi',
  'Maasai_woman_leading_community_discussion_in_Kajiado_County.jpg',
  'CC BY-SA 4.0',
);
export type WorkspaceModule = {
  slug: string;
  shortName: string;
  title: string;
  eyebrow: string;
  description: string;
  purpose: string;
  designedFor: string;
  capabilities: string[];
  steps: string[];
  safeguards: string[];
  photo: {
    src: string;
    alt: string;
    caption: string;
    creator: string;
    sourceUrl: string;
    license: string;
    licenseUrl: string;
  };
};

export const workspaceModules: WorkspaceModule[] = [
  {
    slug: 'reports',
    shortName: 'Public report intake',
    title: 'Public report intake',
    eyebrow: 'COMMUNITY INTAKE',
    description:
      'A task-first queue for fictional reports submitted through the public reporting preview.',
    purpose:
      'Keep each community submission distinct from analyst conclusions and normalized incident records.',
    designedFor: 'Authorized screening staff',
    capabilities: [
      'Report reference and receipt time',
      'Initial category, approximate date and broad area',
      'Source type without requiring source identity',
      'Screening status and reviewer assignment',
    ],
    steps: [
      'Check immediate safeguarding and referral needs',
      'Review the report for identifying or unsafe details',
      'Record a screening decision and any information gaps',
      'Route for verification or close with a documented reason',
    ],
    safeguards: [
      'The community form is not connected in this preview',
      'Do not ask reporters to approach danger or provide evidence',
      'Reporter contact details require a separate, restricted workflow',
    ],
    photo: meetingPhoto,
  },
  {
    slug: 'incidents',
    shortName: 'Incident records',
    title: 'Incident records',
    eyebrow: 'STRUCTURED RECORDS',
    description:
      'A traceable analyst workspace for reviewed events linked to their originating reports.',
    purpose:
      'Preserve report provenance while creating a consistent record for analysis and correction.',
    designedFor: 'Authorized incident analysts',
    capabilities: [
      'Ten incident categories from the project taxonomy',
      'Approximate time and generalized place',
      'Links to source reports and verification notes',
      'Review state, correction history and audit trail',
    ],
    steps: [
      'Compare screened reports for possible duplicates',
      'Create or link an incident record after review',
      'Keep disagreement and uncertainty visible',
      'Record changes with reviewer and reason',
    ],
    safeguards: [
      'A report does not become a verified incident automatically',
      'No precise reporter location in shared views',
      'Consequential changes require an attributable reviewer',
    ],
    photo: marketPhoto,
  },
  {
    slug: 'verification',
    shortName: 'Verification',
    title: 'Source assessment & verification',
    eyebrow: 'EVIDENCE & REVIEW',
    description:
      'A human review process for provenance, corroboration, contradiction and uncertainty.',
    purpose:
      'Make clear what is known, how it is supported, and what remains uncertain before analysis.',
    designedFor: 'Verification officers and assigned reviewers',
    capabilities: [
      'Source type and provenance notes',
      'Independent corroboration checks',
      'Contradiction and duplicate handling',
      'Decision rationale, reviewer and correction history',
    ],
    steps: [
      'Assess what the source directly knows',
      'Check independence and supporting material',
      'Record contradictions and information gaps',
      'A named human reviewer documents the decision',
    ],
    safeguards: [
      'Submission volume is not proof',
      'AI cannot verify, reject or publish a report',
      'Confidential source identities stay access restricted',
    ],
    photo: dialoguePhoto,
  },
];
