export interface PersonalInfo {
  name: string;
  tagline: string;
  introduction: string;
  location?: string;
  currentGoals: string[];
  profileImage: string;
  secondaryImage?: string;
  socialLinks: SocialLink[];
  resumeUrl?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  details?: string;
}

export type SkillCategory = "frontend" | "backend" | "programming" | "tools" | "data";

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiencyLevel?: "learning" | "comfortable" | "confident";
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  myRole: string;
  challenges?: string;
  lessonsLearned?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  thumbnail: string;
  gallery: string[];
  featured: boolean;
}

export interface TimelineMilestone {
  id: string;
  title: string;
  date: string;
  category: "education" | "project" | "work" | "achievement" | "goal" | "experience";
  description: string;
  image?: string;
}

export interface ExperienceEntry {
  title: string;
  organization: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
}

export interface ContactInfo {
  email: string;
  availability?: string;
  preferredContactMethod?: string;
}