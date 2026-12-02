export type ProjectCategory = 'mobile' | 'connected';

export interface ProjectDetail {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  type: string;
  bg: string;
  subtitle: string;
  intro: string;
  features: string[];
  details: ProjectDetail[];
  tech: string[];
  art: string;
}

export interface Role {
  title: string;
  date: string;
  current?: boolean;
  responsibilities: string[];
  focus?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  logo: string;
  location: string;
  period: string;
  roles: Role[];
}

export interface EducationItem {
  id: string;
  number: string;
  level: string;
  title: string;
  institution: string;
  period: string;
  abbreviation: string;
  field: string;
  note?: string;
  logo?: string;
}

export interface ScreenshotItem {
  path: string;
  label: string;
}
