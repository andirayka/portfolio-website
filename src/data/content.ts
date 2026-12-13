export const LINKS = {
  email: 'mailto:andi.rayka@gmail.com',
  emailText: 'andi.rayka@gmail.com',
  github: 'https://github.com/andirayka',
  linkedin: 'https://www.linkedin.com/in/andirayka/',
  cv: 'https://docs.google.com/document/d/1Ax7kl511fckpd-HKFmZGoxAjrS9SAg8m/edit',
  site: 'https://andirayka.netlify.app/',
} as const;

export const PROOF = [
  { value: '7 yrs', label: 'Shipping production mobile apps' },
  { value: '~95% faster', label: 'Dispatch routing (~7 min → ~20 sec)' },
  { value: '~2 sec', label: 'Page-load reduction on PlaylistCheck' },
  { value: '50K+', label: 'Downloads on Maideasy' },
] as const;

export interface Chapter {
  app: string;
  index: string;
  dates: string;
  company: string;
  role: string;
  paragraphs: string[];
  stack: string;
  trigger: string;
}

export const CHAPTERS: Chapter[] = [
  {
    app: 'hyperscal',
    index: '01',
    dates: 'AUG 2026 — PRESENT',
    company: 'Hyperscal',
    role: 'Mobile Developer · Full Time',
    paragraphs: [
      'Building a React Native / Expo application used by field technicians, shipped to Android behind a feature flag for gradual migration.',
      'Owns the client architecture and an offline-first data layer built for technicians working with unreliable connectivity — inspections queue locally and sync when the network returns.',
      'Delivery rigor: Vitest + MSW integration tests, Maestro E2E tests with recorded runs for reproducible QA evidence, Fastlane releases to Google Play, and automated type-aware lint and format gates on every PR.',
      'Also driving R&D on an AI-agent-assisted engineering workflow: repo-committed agent skills, spec-first phased PRs, explicit verification criteria, automated review gates, and documentation written for developers and coding agents alike.',
    ],
    stack: 'Zustand · TanStack Form · Zod · Expo Router · Vitest + MSW · Maestro · Fastlane',
    trigger: 'Simulate Offline Queue →',
  },
  {
    app: 'abba',
    index: '02',
    dates: 'MAY 2024 — DEC 2024',
    company: 'ABBA',
    role: 'Founding Frontend Developer · Full Time',
    paragraphs: [
      'Led a team of 3 developers to architect and build a cross-platform scheduling system from scratch — Next.js, React Native / Expo, Tamagui, tRPC, and Hono.',
      'Solved the company’s primary scheduling bottleneck with geolocation-based cleaner assignment, cutting manual routing from ~7 minutes to ~20 seconds per booking (~95% faster).',
      'Built automated conflict detection and worker time-blocking, eliminating ~6 minutes of manual scheduling checks per assignment while preventing overlapping worker allocations.',
    ],
    stack: 'Next.js · React Native / Expo · Tamagui · tRPC · Hono',
    trigger: 'Run Auto-Dispatch →',
  },
  {
    app: 'songstats',
    index: '03',
    dates: 'MAR 2025 — MAR 2026',
    company: 'Songstats',
    role: 'Frontend Developer · Full Time',
    paragraphs: [
      'Built playlistcheck.com from scratch and resolved 5+ performance bottlenecks by eliminating redundant API requests and introducing lazy loading, cutting page-load time by approximately 2 seconds.',
      'Built and shipped 10+ responsive, interactive Highcharts visualizations for the Songstats analytics dashboard across desktop and mobile layouts.',
      'Reduced implementation time by an estimated 25% through structured Codex-assisted development, manually reviewing generated changes against architecture, file structure, and styling conventions.',
    ],
    stack: 'Next.js · Highcharts · API deduplication · Lazy loading',
    trigger: 'See the ~2s Saving →',
  },
  {
    app: 'mabaat',
    index: '04',
    dates: 'JAN 2025 — MAR 2026',
    company: 'Mabaat',
    role: 'Mobile Developer · Freelance',
    paragraphs: [
      'Delivered 5+ core hotel-booking features in React Native from Figma designs, including map-based property discovery, date selection, cart, ordering, and settings flows.',
      'Cut unnecessary network requests with Redux Toolkit caching, so previously fetched property data is reused instead of refetched.',
      'Improved perceived loading speed on content-heavy screens through progressive rendering that prioritizes above-the-fold UI before secondary content.',
    ],
    stack: 'React Native · Redux Toolkit · REST APIs · Progressive rendering',
    trigger: 'Replay Cached Load →',
  },
];

export interface ArchiveEntry {
  app: string;
  name: string;
  meta: string;
  summary: string;
  details: string[];
  playUrl?: string;
}

export const ARCHIVE: ArchiveEntry[] = [
  {
    app: 'maideasy',
    name: 'Maideasy',
    meta: 'Freelance · Mar 2023 – May 2024',
    summary: 'Malaysian domestic-helper marketplace (50K+ downloads).',
    details: [
      'Feature delivery and production fixes in React Native.',
      'Refactoring of the existing codebase while shipping.',
    ],
    playUrl: 'https://play.google.com/store/apps/details?id=com.maideasy.app',
  },
  {
    app: 'nusapay',
    name: 'Nusapay Merchant & User',
    meta: 'Freelance · Mar 2023 – May 2024',
    summary: 'Merchant money-transfer app in Indonesia, plus the rebuilt consumer-facing Nusapay User app.',
    details: [
      'Merchant money-transfer flows for Indonesia.',
      'Rebuilt the consumer-facing Nusapay User app.',
    ],
    playUrl: 'https://play.google.com/store/apps/details?id=id.nusa.nusapay.merchant',
  },
  {
    app: 'ecoloop',
    name: 'Ecoloop Partner',
    meta: 'Freelance · Mar 2023 – May 2024',
    summary: 'Architected and shipped from zero to production on Google Play.',
    details: ['Built from scratch and shipped to production on Google Play.'],
    playUrl: 'https://play.google.com/store/apps/details?id=com.ecoloop_rn&hl=es',
  },
  {
    app: 'azimuth',
    name: 'PT Azimuth Solusi',
    meta: 'Freelance · Nov 2023 – Mar 2024',
    summary: 'Manufacturing-progress and production-history time tracking.',
    details: [
      'Start / rest / resume timer for production tracking.',
      'Redux Toolkit state, REST sync, and cached views.',
    ],
  },
  {
    app: 'kpbu',
    name: 'Badr Interactive — KPBU',
    meta: 'Freelance · Aug 2022 – Dec 2022',
    summary: 'Mobile app for Indonesia’s Ministry of Finance.',
    details: [
      'React Native UI backed by REST APIs.',
      'SonarQube quality gates during development.',
    ],
  },
  {
    app: 'nodpay',
    name: 'NodPay',
    meta: 'Mobile Development Lead · Freelance · May 2021 – Sep 2021',
    summary: 'Fintech money-transfer app for the Pakistani market.',
    details: ['Led 1 mobile developer building the money-transfer app.'],
  },
  {
    app: 'lesinaja',
    name: 'KomputerKit — LesinAja',
    meta: 'Mobile Development Lead · Internship · Jul 2021 – Sep 2021',
    summary: 'Edtech MVP delivered across mobile and web within 3 months.',
    details: ['Led 2 interns delivering the MVP across mobile and web.'],
  },
  {
    app: 'integra',
    name: 'PT Integra Teknologi Solusi',
    meta: 'Mobile Developer · Full Time · Jul 2019 – Apr 2021',
    summary: 'Mail and disposition app, from launching to Play Store scale-up.',
    details: [
      'Junior to Mobile Developer; built and launched a mail/disposition React Native app to Google Play.',
      'Integrated Google Analytics; contributed to a React.js merchant web app.',
    ],
  },
];

export const EDUCATION = 'Politeknik Elektronika Negeri Surabaya — Computer Science (2019 – 2023, CGPA 3.5)';

/** X-Ray callouts shown over each phone screen. */
export const XRAY: Record<string, string[]> = {
  home: ['4 flagship apps · live demos', '5 shipped archive dossiers', 'Tap an icon to open it'],
  hyperscal: ['Zustand + Zod offline queue', 'TanStack Form validation', 'Feature flag · v2 rollout'],
  abba: ['Geo-conflict engine', 'Nearest-cleaner assignment', 'Time-blocking · 0 overlaps'],
  songstats: ['Deduped API requests', 'Lazy-loaded Highcharts', '−~2s page load'],
  mabaat: ['RTK cache · reused data', 'Progressive render', 'Above-the-fold first'],
  maideasy: ['50K+ downloads', 'React Native · production fixes'],
  nusapay: ['Merchant transfers · ID', 'Consumer app rebuilt'],
  ecoloop: ['Zero → production', 'Shipped on Google Play'],
  azimuth: ['Start / rest / resume timer', 'Redux Toolkit + REST sync'],
  kpbu: ['Ministry of Finance app', 'REST APIs · SonarQube gates'],
  nodpay: ['Fintech transfers · PK market', 'Led 1 mobile developer'],
  lesinaja: ['Edtech MVP in 3 months', 'Led 2 interns · mobile + web'],
  integra: ['Launched to Google Play', 'Google Analytics integrated'],
};
