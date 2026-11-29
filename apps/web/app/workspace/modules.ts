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

const childrenPhoto = photo(
  'children-community-play.jpg',
  'Children and young people play together outdoors',
  'Every child deserves room to play',
  'Xinqing Lu',
  'Long_rope_jumping_at_Mathare_slum,_Kenya.jpg',
  'CC BY-SA 4.0',
);
const cityPhoto = photo(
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
const peaceForumPhoto = photo(
  'women-peace-forum.jpg',
  'Women leaders share ideas around a table',
  'Peace grows through dialogue',
  'Pete Muller for the Institute for Inclusive Security',
  'Security_Conference_Discussing_Women_and_Peace_in_Africa.jpg',
  'CC BY 2.0',
);
const communityPhoto = photo(
  'community-life.jpg',
  'Neighbours share a daily routine along a community street',
  'People and place are connected',
  'Biva2017',
  'Slum_life.jpg',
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
const workingWomenPhoto = photo(
  'women-at-workshop.jpg',
  'Two women share a warm moment together',
  'Strength is shared',
  'DorahMalemba',
  'Working_women_in_Nairobi,_Kenya.jpg',
  'CC BY-SA 4.0',
);
const womanLeaderPhoto = photo(
  'woman-at-work.jpg',
  'A woman addresses a group of community members',
  'Leadership begins with being heard',
  'Vendeeelaaa',
  'Flowerbed_working_woman.jpg',
  'CC BY-SA 4.0',
);
const womenMeetingPhoto = photo(
  'women-learning.jpg',
  'Women take part in a learning meeting',
  'Shared learning makes stronger communities',
  'Blessed +254',
  'Women_meeting.jpg',
  'CC BY-SA 4.0',
);
const panelPhoto = photo(
  'women-panel.jpg',
  'Women take part in a panel discussion',
  'Ideas grow when people meet',
  'Cmwaura',
  'Art_%26_Feminism_in_Kenya_(Panel_and_User_Group_Members.jpg',
  'CC BY-SA 4.0',
);
const leadershipPhoto = photo(
  'women-leadership.jpg',
  'Women gather outdoors for a community session',
  'A future built together',
  'Mark Myles Mugambi',
  'Large_gathering_of_Maasai_women_during_community_session_in_Kajiado_County.jpg',
  'CC BY-SA 4.0',
);
const wellbeingPhoto = photo(
  'shared-food.jpg',
  'A person serves food at a local counter',
  'Wellbeing starts with everyday needs',
  'Kabukasteven',
  'Food_in_the_City_of_Nairobi.jpg',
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
    slug: 'dashboard',
    shortName: 'Overview',
    title: 'Intelligence dashboard',
    eyebrow: 'SHARED UNDERSTANDING',
    description: 'A careful overview of reviewed information, patterns and peacebuilding work.',
    purpose:
      'Bring approved, aggregated insights together while showing their source, reporting period and limitations.',
    designedFor: 'Analysts and coordinators',
    capabilities: [
      'Reviewed incident trends',
      'Screening and verification workload',
      'Analyst-approved warnings',
      'Peacebuilding follow-up summaries',
    ],
    steps: [
      'Choose a reporting period',
      'Filter to an approved geography or category',
      'Review the source and methodology notes',
      'Open the underlying record only if your role allows it',
    ],
    safeguards: [
      'Aggregates only in shared views',
      'No reporter identities',
      'No precise sensitive locations',
    ],
    photo: childrenPhoto,
  },
  {
    slug: 'incidents',
    shortName: 'Incidents',
    title: 'Incident management',
    eyebrow: 'STRUCTURED RECORDS',
    description: 'A traceable record for developments that have been screened and assessed.',
    purpose:
      'Keep original reports separate from normalized incident records, and preserve corrections and review history.',
    designedFor: 'Authorized incident analysts',
    capabilities: [
      'Ten configurable incident categories',
      'Approximate time and generalized place',
      'Linked reports, evidence and sources',
      'Review state and correction history',
    ],
    steps: [
      'Receive and screen a report',
      'Assess its source and supporting material',
      'Create or link a normalized incident',
      'Record review decisions and later corrections',
    ],
    safeguards: [
      'A report does not become a verified incident automatically',
      'Restricted locations stay out of public views',
      'Every consequential change requires an attributable reviewer',
    ],
    photo: cityPhoto,
  },
  {
    slug: 'reports',
    shortName: 'Reports',
    title: 'Community reporting',
    eyebrow: 'SAFE INTAKE',
    description:
      'A considered route for peace monitors to share information without taking unnecessary risks.',
    purpose:
      'Support safe, accessible intake while separating optional contact details from report content.',
    designedFor: 'Approved peace monitors and screening staff',
    capabilities: [
      'Category and approximate date',
      'General location and description',
      'Consent and privacy notice',
      'Reference number and safe follow-up design',
    ],
    steps: [
      'Explain what information is useful',
      'Allow a report without asking anyone to investigate',
      'Issue a reference after a secure submission',
      'Screen the report before it enters analysis',
    ],
    safeguards: [
      'Public submission is not enabled in this preview',
      'Never ask a reporter to approach danger',
      'Do not promise anonymity without a verified technical basis',
    ],
    photo: meetingPhoto,
  },
  {
    slug: 'verification',
    shortName: 'Verification',
    title: 'Verification workspace',
    eyebrow: 'EVIDENCE & REVIEW',
    description:
      'A documented process for weighing sources, corroboration, uncertainty and corrections.',
    purpose: 'Make clear what is known, how it is supported, and what remains uncertain.',
    designedFor: 'Verification officers and assigned reviewers',
    capabilities: [
      'Source reliability criteria',
      'Independent corroboration checks',
      'Contradiction and duplicate handling',
      'Decision rationale and correction history',
    ],
    steps: [
      'Assess provenance and source access',
      'Check independence and corroboration',
      'Record contradictions and information gaps',
      'A human reviewer documents the decision',
    ],
    safeguards: [
      'Submission volume is not proof',
      'AI cannot verify or reject a report',
      'Reviewer identity and reasoning belong in the audit trail',
    ],
    photo: peaceForumPhoto,
  },
  {
    slug: 'sources',
    shortName: 'Sources',
    title: 'Source registry',
    eyebrow: 'PROVENANCE',
    description: 'A structured catalogue of where information came from and how it may be used.',
    purpose:
      'Preserve attribution, access conditions, reliability assessments and source limitations.',
    designedFor: 'Authorized researchers and verification staff',
    capabilities: [
      'Source category and provenance',
      'Citation and reference details',
      'Reliability rationale and review date',
      'Access restrictions and use limitations',
    ],
    steps: [
      'Register a source with its origin',
      'Record licensing or access conditions',
      'Assess reliability against documented criteria',
      'Link the source to evidence without exposing restricted identities',
    ],
    safeguards: [
      'Do not invent source access or partnerships',
      'Protect confidential source identities',
      'Log sensitive source and evidence access',
    ],
    photo: workingWomenPhoto,
  },
  {
    slug: 'maps',
    shortName: 'Maps',
    title: 'Geographic understanding',
    eyebrow: 'PLACE & CONTEXT',
    description:
      'A place-based view designed around aggregation, uncertainty and community safety.',
    purpose:
      'Show reviewed geographic patterns only when boundaries, sources and disclosure controls are ready.',
    designedFor: 'Authorized analysts and researchers',
    capabilities: [
      'Approved administrative boundaries',
      'Aggregated patterns by area and period',
      'Visible data source and freshness',
      'Generalized display for sensitive records',
    ],
    steps: [
      'Select an approved boundary set',
      'Filter to reviewed records and a reporting period',
      'Aggregate and suppress unsafe detail',
      'Display caveats alongside the map',
    ],
    safeguards: [
      'No precise reporter or incident coordinates in shared views',
      'No unreviewed external boundary data',
      'Sensitive areas can be generalized or suppressed',
    ],
    photo: communityPhoto,
  },
  {
    slug: 'early-warning',
    shortName: 'Early warning',
    title: 'Early warning & analysis',
    eyebrow: 'NOTICE CHANGE WITH CARE',
    description:
      'Transparent indicators to help an analyst decide whether a pattern deserves attention.',
    purpose:
      'Compare reviewed trends and context without treating an assessment as certainty about future events.',
    designedFor: 'Analysts and independent warning reviewers',
    capabilities: [
      'Changes in verified incident frequency',
      'Repeated patterns and public disorder trends',
      'Contextual analyst commentary',
      'Draft bulletins with confidence and expiry',
    ],
    steps: [
      'Review the indicator and data coverage',
      'Compare against a documented baseline',
      'Record evidence, gaps and confidence',
      'Request human review before any warning is approved',
    ],
    safeguards: [
      'No automatic warning or dispatch',
      'No individual or community threat scores',
      'Every assessment needs a reviewer, methodology and expiry',
    ],
    photo: womanLeaderPhoto,
  },
  {
    slug: 'responses',
    shortName: 'Peace responses',
    title: 'Peace response tracking',
    eyebrow: 'FROM INSIGHT TO FOLLOW-UP',
    description: 'A record of approved preventive recommendations and their accountable follow-up.',
    purpose:
      'Connect reviewed analysis with appropriate peacebuilding actions and evaluate what happened next.',
    designedFor: 'Authorized response coordinators',
    capabilities: [
      'Preventive recommendation',
      'Partner verification and contact permissions',
      'Referral acknowledgement and status',
      'Outcome review and follow-up date',
    ],
    steps: [
      'Review and approve a recommendation',
      'Confirm an appropriate, verified partner',
      'Record an authorized referral and acknowledgement',
      'Review the intervention and document its outcome',
    ],
    safeguards: [
      'No partner is assumed to exist or have agreed',
      'No automated dispatch to security forces',
      'Partner-specific information remains access controlled',
    ],
    photo: dialoguePhoto,
  },
  {
    slug: 'humanitarian',
    shortName: 'Humanitarian impact',
    title: 'Humanitarian impact',
    eyebrow: 'COMMUNITY NEEDS',
    description:
      'Aggregated situational awareness of how conflict affects access, services and wellbeing.',
    purpose:
      'Help authorized teams understand reported community impacts without collecting unnecessary household details.',
    designedFor: 'Humanitarian analysts and approved coordinators',
    capabilities: [
      'Displacement and service access',
      'Health and education disruptions',
      'Food, water and infrastructure needs',
      'Period-based situation summaries',
    ],
    steps: [
      'Record an approved source and reporting period',
      'Link the impact to a reviewed event where appropriate',
      'Aggregate to a safe geographic level',
      'Compare changes with clear limitations',
    ],
    safeguards: [
      'No identifiable household or displaced-person profiles',
      'Suppress small or sensitive aggregates',
      'Collect only what has an approved purpose',
    ],
    photo: wellbeingPhoto,
  },
  {
    slug: 'research',
    shortName: 'Research',
    title: 'Research workspace',
    eyebrow: 'EVIDENCE INTO UNDERSTANDING',
    description:
      'A structured place to plan analysis and keep methods, sources and limitations together.',
    purpose: 'Support careful research using reviewed records and transparent analytical methods.',
    designedFor: 'Authorized researchers and editorial reviewers',
    capabilities: [
      'Research question and scope',
      'Source bibliography',
      'Methodology and data cutoff',
      'Findings, limitations and review notes',
    ],
    steps: [
      'Define the question and reporting period',
      'Select approved data and sources',
      'Document method, uncertainty and limitations',
      'Request independent editorial review',
    ],
    safeguards: [
      'No causal claims from correlation alone',
      'No unreviewed AI-generated findings',
      'Keep analysis reproducible and attributable',
    ],
    photo: womenMeetingPhoto,
  },
  {
    slug: 'publications',
    shortName: 'Publications',
    title: 'Publication library',
    eyebrow: 'SHARE WITH ACCOUNTABILITY',
    description: 'A review path for approved research and public information products.',
    purpose:
      'Make only appropriately reviewed products public, with the context readers need to interpret them.',
    designedFor: 'Research authors, editors and publication approvers',
    capabilities: [
      'Peace and conflict monitors',
      'Area profiles and trend reports',
      'Humanitarian situation briefs',
      'Public, internal and restricted classifications',
    ],
    steps: [
      'Prepare a sourced draft',
      'Complete methods and limitations',
      'Receive editorial and classification review',
      'Approve, publish, correct or retract with history',
    ],
    safeguards: [
      'Raw reports are never published directly',
      'Every product states its period and sources',
      'Corrections remain traceable',
    ],
    photo: panelPhoto,
  },
  {
    slug: 'administration',
    shortName: 'Governance',
    title: 'Governance & access',
    eyebrow: 'ACCOUNTABILITY BY DESIGN',
    description:
      'A reference for the controls that should govern access, retention and responsible use.',
    purpose:
      'Support least-privilege access, organization boundaries and auditable administration.',
    designedFor: 'Authorized platform administrators and data stewards',
    capabilities: [
      'Organization and membership lifecycle',
      'Role and permission catalogue',
      'Data classification and retention',
      'Access and change audit history',
    ],
    steps: [
      'Verify the organization and member',
      'Grant only a documented role and scope',
      'Review access periodically',
      'Revoke and audit changes when responsibilities end',
    ],
    safeguards: [
      'No roles or permissions can be changed in this preview',
      'No identity provider is configured',
      'Never use this reference page to enter personal data',
    ],
    photo: leadershipPhoto,
  },
];
