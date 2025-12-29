
export interface Project {
  name: string;
  url: string;
  description: string;
  tags: string[];
}

export interface TechStack {
  streaming: string[];
  data_warehousing: string[];
  orchestration: string[];
  analytics_engineering: string[];
  programming: string[];
  visualization: string[];
  cloud: string[];
  specialties: string[];
}

export type TechCategory = keyof TechStack;
