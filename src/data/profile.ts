import type { ImpactStat, Profile } from '../types';

export const profile: Profile = {
  name: 'Arkadi Doktorovich',
  title: 'Software Engineer, AI Systems',
  tagline:
    'I build production AI systems: LLM agents, the evaluation pipelines that keep them reliable, GPU computer-vision services, and the backend that connects them.',
  location: 'Israel',
  email: 'doktorovicharkadi@gmail.com',
  github: { label: 'GitHub', href: 'https://github.com/ArkadiDoktor' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arkadi-doktorovich' },
  resumeHref: '/Arkadi_Doktorovich_Resume.pdf',
  siteUrl: 'https://arkadidok.netlify.app',
  sourceUrl: 'https://github.com/ArkadiDoktor/portfolio',
  employer: 'UltraSelf',
  alumniOf: 'Holon Institute of Technology',
  openTo: 'Open to Software Engineer roles in AI systems.',
};

export const impact: ImpactStat[] = [
  { value: '240+', label: 'merged pull requests at UltraSelf in my first months' },
  { value: '42', label: 'automated LLM QA scenarios running nightly' },
  { value: '89.1%', label: 'Recall@10 in RooMatch, up from 37%' },
  { value: '180+', label: 'test files written' },
];
