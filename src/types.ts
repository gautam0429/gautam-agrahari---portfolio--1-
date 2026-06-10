export interface Project {
  id: string;
  number: string;
  title: string;
  period: string;
  role?: string;
  bullets: string[];
  techStack: string;
  url?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Achievement {
  title: string;
  role: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  subCategory: string;
  description: string;
  tags: string[];
}
