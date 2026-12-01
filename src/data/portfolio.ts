 
/**
 * Central portfolio data — Aman Gupta.
 * Keep all personal claims accurate and update internship status as work progresses.
 */

export type Palette = {
  from: string;
  via: string;
  to: string;
  accent: string;
};

export const profile = {
  fullName: 'Aman Gupta',
  displayName: 'Aman Gupta',
  firstName: 'AMAN',
  seriesTag: 'THE SERIES',
  originalLabel: 'AN AMAN ORIGINAL',
  role: 'B.Tech CSE Student',
  tagline: ['B.Tech CSE', 'Java & Python', 'Aspiring Software Developer'],
  intro:
    'I’m a B.Tech CSE student who likes turning ideas into working software — from data structures to AI-assisted web platforms. Currently looking for internships where I can build, learn and ship.',
  location: 'Ranchi, Jharkhand',
  email: 'amanranchi143@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/aman-gupta-331b6738a',
    github: 'https://github.com/AmanGupta-ai143',
  },
  resumePdf: '/assets/Aman-Gupta-Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Illustrated portrait of Aman Gupta',
  },
  interests: ['Data Structures & Algorithms', 'Web Development', 'AI-assisted web platforms', 'Software Development'],
};

export const education = [
  {
    school: 'Amity University Jharkhand',
    place: 'Ranchi, Jharkhand',
    degree: 'B.Tech in Computer Science and Engineering',
    period: 'Expected 2029',
    score: 'Currently in Semester 3',
  },
];

/** No work experience yet — Aman is looking for his first internship. */
export const experience: { company: string; role: string; place: string; period: string; points: string[] }[] = [];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when there is no public repository — the GitHub button is hidden. */
  github?: string;
  /** Omit when there is no live demo — the Live demo button is hidden. */
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'docmind-ai',
    title: 'DocMind AI',
    year: '2026',
    genre: 'Web • AI • NTCC Project',
    logline: 'Smart Digital Document Vault — an AI-assisted platform for securely storing and retrieving personal documents.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'Cloudinary', 'Gemini API'],
    build: [
      'Built a smart document vault web application for storing, organising and retrieving digital documents in one place.',
      'Added AI-assisted features to help users understand and search their documents.',
      'Debugged and improved the application, including fixing document-opening issues.',
      'Verified the application with 25 manual functional test cases.',
    ],
    features: [
      'Upload documents and keep them organised in one vault',
      'Find documents again quickly',
      'AI-assisted understanding and search',
      'Deployed live on the web',
    ],
    metrics: [
      { value: '25', label: 'manual functional test cases' },
      { value: 'Live', label: 'deployed on the web' },
    ],
    github: 'https://github.com/AmanGupta-ai143/Smart-Digital-Document-Vault',
    live: 'https://smart-digital-document-vault-qmxn.vercel.app',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'docmind-live',
    title: 'DocMind AI Is Live',
    org: 'NTCC Project',
    detail: 'Deployed on the web and verified with 25 manual functional test cases.',
    laurel: 'Deployed',
  },
  {
    id: 'ai-foundation',
    title: 'AI Foundation Course',
    org: 'AI Classroom · JioPC',
    detail: 'Completed — designed by Jio Institute.',
    laurel: 'Completed',
    link: '/assets/certificates/ai-foundation-jiopc.jpeg',
  },
  {
    id: 'google-prompting-essentials',
    title: 'Google Prompting Essentials',
    org: 'Google · Coursera',
    detail: 'Completed the 4-course specialization on AI prompting — 16 Nov 2026.',
    laurel: 'Completed',
    link: '/assets/certificates/google-prompting-essentials-coursera.pdf',
  },
  {
    id: 'ey-microsoft-ai-skills',
    title: 'EY-Microsoft AI Skills Passport',
    org: 'EY · Microsoft',
    detail: 'Completed the general and employability sections of the AI Skills Passport.',
    laurel: 'Completed',
    link: '/assets/certificates/ey-microsoft-ai-skills-passport.pdf',
  },
  {
    id: 'google-ads-ai-performance',
    title: 'AI-Powered Performance Ads',
    org: 'Google Ads',
    detail: 'Certified on 12 Nov 2026 — valid until 12 Nov 2027.',
    laurel: 'Certified',
    link: '/assets/certificates/google-ads-ai-powered-performance.pdf',
  },
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    org: 'Claude Academy',
    detail: 'Course completion badge issued on 19 Nov 2026.',
    laurel: 'Completed',
    link: '/assets/certificates/claude-academy-claude-code-in-action.pdf',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'AI Classroom · JioPC', name: 'AI Foundation Course (designed by Jio Institute)', link: '/assets/certificates/ai-foundation-jiopc.jpeg' },
  { issuer: 'Simplilearn · Google Cloud', name: 'Introduction to Generative AI Studio', link: '/assets/certificates/generative-ai-studio-simplilearn.pdf' },
  { issuer: 'nasscom FutureSkills Prime', name: 'Yuva AI for All', link: '/assets/certificates/yuva-ai-for-all-nasscom.pdf' },
  { issuer: 'Dubai Future Foundation', name: 'One Million Prompters', link: '/assets/certificates/one-million-prompters-dubai.pdf' },
  { issuer: 'be10x', name: 'AI Tools & Claude Workshop', link: '/assets/certificates/ai-tools-claude-workshop-be10x.pdf' },
  { issuer: 'EY · Microsoft', name: 'EY-Microsoft AI Skills Passport', link: '/assets/certificates/ey-microsoft-ai-skills-passport.pdf' },
  { issuer: 'Claude Academy', name: 'AI Fluency: Framework and Foundations', link: '/assets/certificates/claude-academy-ai-fluency.pdf' },
  { issuer: 'Claude Academy', name: 'Claude 101', link: '/assets/certificates/claude-academy-claude-101.pdf' },
  { issuer: 'Claude Academy', name: 'Claude Code in Action', link: '/assets/certificates/claude-academy-claude-code-in-action.pdf' },
  { issuer: 'Claude Academy', name: 'Claude on Google Cloud', link: '/assets/certificates/claude-academy-claude-on-google-cloud.pdf' },
  { issuer: 'Google · Coursera', name: 'Google Prompting Essentials', link: '/assets/certificates/google-prompting-essentials-coursera.pdf' },
  { issuer: 'Google Ads', name: 'AI-Powered Performance Ads Certification', link: '/assets/certificates/google-ads-ai-powered-performance.pdf' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'The languages I code in',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'Python', mono: 'Py' },
      { name: 'C', mono: 'C' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'web',
    title: 'Web',
    subtitle: 'Ongoing — building projects end to end',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'React', mono: 'Re' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express', mono: 'Ex' },
    ],
  },
  {
    id: 'core',
    title: 'Core CS',
    subtitle: 'Ongoing — still learning and practising',
    skills: [
      { name: 'Data Structures', mono: 'Ds' },
      { name: 'Algorithms', mono: 'Al' },
      { name: 'OOP', mono: 'Oo' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control and deployment',
    skills: [
      { name: 'Git & GitHub', mono: 'Gt' },
      { name: 'VS Code', mono: 'Vs' },
      { name: 'MongoDB', mono: 'Mg' },
      { name: 'REST APIs', mono: 'Ap' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the project on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  React: ['DocMind AI'],
  'Node.js': ['DocMind AI'],
  Express: ['DocMind AI'],
  MongoDB: ['DocMind AI (MongoDB Atlas)'],
  'Git & GitHub': ['DocMind AI repository'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: 'Class of 2029',
    synopsis: 'B.Tech in Computer Science and Engineering at Amity University Jharkhand — currently in Semester 3.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Student',
        description: 'B.Tech in Computer Science and Engineering at Amity University Jharkhand, Ranchi.',
        tags: ['B.Tech', 'CSE', 'Amity University Jharkhand'],
        runtime: 'Semester 3',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Coder',
        description: 'Working knowledge of Java and Python, with data structures and algorithms as an ongoing practice.',
        tags: ['Java', 'Python', 'DSA'],
        runtime: 'Ongoing',
        palette: amber,
      },
      {
        code: 'S01 E03',
        title: 'The Learner',
        description: 'Completed the AI Foundation Course on AI Classroom · JioPC, designed by Jio Institute.',
        tags: ['AI Foundation', 'JioPC'],
        runtime: 'Completed',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Building Real Products',
    period: '2026',
    synopsis: 'DocMind AI — an AI-assisted document vault built as an NTCC project, from first commit to live deployment.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Builder',
        description: 'DocMind AI — a smart document vault for storing, organising and retrieving digital documents, with AI-assisted features.',
        tags: ['React', 'Node.js', 'Express', 'MongoDB Atlas'],
        runtime: 'NTCC Project',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'The Tester',
        description: 'Verified DocMind AI with 25 manual functional test cases and fixed document-opening issues.',
        tags: ['Testing', 'Debugging'],
        runtime: '25 test cases',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'The Deployer',
        description: 'Deployed DocMind AI live on the web, using Git & GitHub for version control.',
        tags: ['Git & GitHub', 'Deployment'],
        runtime: 'Live demo',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Looking for a software developer internship — a place to build, learn and ship.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Intern',
        description: 'Aspiring software developer intern — sharpening web development and data structures & algorithms along the way.',
        tags: ['Internships', 'Web Development', 'DSA'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Languages', title: 'Java & Python', detail: 'The languages I code in', palette: amber },
  { label: 'The Original', title: 'DocMind AI', detail: 'NTCC project • live on the web', palette: crimson },
  { label: 'Quality', title: '25 Test Cases', detail: 'Manual functional testing on DocMind AI', palette: ocean },
  { label: 'Foundations', title: 'DSA', detail: 'Ongoing — still learning and practising', palette: violet },
  { label: 'On the web', title: 'Web Dev', detail: 'Ongoing — building projects end to end', palette: jade },
  { label: 'Class of', title: '2029', detail: 'B.Tech CSE • Amity University Jharkhand', palette: amber },
  { label: 'Learning', title: 'AI Foundation', detail: 'AI Classroom · JioPC — completed', palette: crimson },
  { label: 'Tools', title: 'Git & GitHub', detail: 'Version control and deployment', palette: ocean },
  { label: 'Next up', title: 'Internships', detail: 'Software developer roles', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSE',
    lines: ['Amity University Jharkhand', 'Expected 2029 · Currently in Semester 3'],
    chips: ['Class of 2029'],
  },
  {
    kicker: 'Skills',
    title: 'Java & Python.',
    lines: ['Data structures & algorithms — ongoing', 'Web development — ongoing'],
    chips: ['Java', 'Python', 'DSA', 'Web Development'],
  },
  {
    kicker: 'Project',
    title: 'The Original',
    lines: ['DocMind AI — Smart Digital Document Vault', 'NTCC Project · 25 manual test cases · live on the web'],
  },
  {
    kicker: 'Learning',
    title: 'AI Foundation Course',
    lines: ['AI Classroom · JioPC', 'Designed by Jio Institute — completed'],
  },
  {
    kicker: 'Current mission',
    title: 'Open to internships',
    lines: ['Software developer roles'],
  },
];

export type ProfileId = 'aman' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'aman',
    name: 'Aman',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & learning', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Original • ${projects[0].year}`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} from the resume`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certification${certifications.length === 1 ? '' : 's'}`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
