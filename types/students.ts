export type SkillCategory = 
  | 'Semua' 
  | 'UI/UX Design' 
  | 'Front-End' 
  | 'Back-End' 
  | 'Mobile Dev' 
  | 'Cyber Security' 
  | 'Public Speaking';

export interface Student {
  id: number;
  name: string;
  class: string; // contoh: "XI RPL 2"
  school: string; // "SMK Telkom Malang"
  role: SkillCategory;
  skills: string[];
  bio: string;
  avatar: string;
  available: boolean;
}