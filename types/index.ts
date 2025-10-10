export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveLink: string;
  frontendRepo: string;
  backendRepo: string;
  features: string[];
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  responsibilities: string[];
}

export interface Skills {
  programmingLanguages: string[];
  frontend: string[];
  backend: string[];
  database: string[];
  softSkills: string[];
}

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  languages: string[];
  github: string;
  portfolio: string;
}
