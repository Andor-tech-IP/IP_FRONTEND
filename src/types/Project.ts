export interface ProjectLink {
  type: 'github' | 'live' | 'documentation' | 'figma';
  url: string;
  label: string;
}

export interface Project {
  name: string;
  description: string;
  status: 'active' | 'completed';
  startDate: string;
  endDate: string | null;
  progress: number;
  technologies: string[];
  links: ProjectLink[];
}