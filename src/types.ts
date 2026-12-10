export interface Link {
  label: string;
  href: string;
}

export interface Metric {
  /** The number shown big, for example "89.1%". */
  value: string;
  /** What the number means, for example "Recall@10". */
  label: string;
  /** Optional starting value, shown as "from → value". */
  from?: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  github: Link;
  linkedin: Link;
  resumeHref: string;
  siteUrl: string;
  sourceUrl: string;
  employer: string;
  alumniOf: string;
  openTo: string;
}

export interface ImpactStat {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  problem: string;
  built: string;
  result: string;
  metrics: Metric[];
  stack: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  caseStudies: CaseStudy[];
  /** Smaller items listed after the case studies. */
  also: string[];
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  metrics: Metric[];
  stack: string[];
  links: Link[];
  image?: ProjectImage;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface BackgroundItem {
  title: string;
  org: string;
  period: string;
  detail: string;
}

export interface Background {
  education: BackgroundItem[];
  service: BackgroundItem[];
  languages: string[];
}
