export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserSkill {
  name: string;
  level: SkillLevel;
  category?: 'technical' | 'soft' | 'tool';
}

export interface UserEducation {
  level: string; // e.g. B.Tech / B.E. / B.Sc / High School
  degree: string; // Computer Science, Electrical, Commerce, etc.
  branch: string; // Data Science, AI, Mechanical, Finance
  gradYear: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl?: string;
  education: UserEducation;
  skills: UserSkill[];
  interests: string[];
  strengths: string[];
  careerPreference: string;
  targetRole: string;
  locationPreference: string; // Local, Remote, Hybrid, Specific City
  targetCity: string;
  readinessScore: number;
}

export interface CareerPath {
  id: string;
  title: string;
  matchScore: number; // 0 - 100
  whyMatches: string[];
  existingStrengths: string[];
  missingSkills: string[];
  overview: string;
  responsibilities: string[];
  requiredSkills: { name: string; requiredLevel: SkillLevel; category: string }[];
  commonTools: string[];
  entryOpportunities: string;
  careerGrowth: string;
  averageSalary: string;
}

export interface SkillGapItem {
  skill: string;
  userLevel: SkillLevel | 'Not Mastered';
  requiredLevel: SkillLevel;
  status: 'Strong' | 'Needs Improvement' | 'Missing';
  category: 'Technical' | 'Soft Skill' | 'Tool';
}

export interface RoadmapModule {
  id: string;
  month: string;
  title: string;
  topics: string[];
  projectTitle: string;
  projectDescription: string;
  status: 'Completed' | 'In Progress' | 'Not Started';
  estimatedHours: number;
  resources: { name: string; type: 'video' | 'article' | 'project'; link: string }[];
}

export interface ReadinessScoreBreakdown {
  overallScore: number;
  technicalSkills: number;
  projects: number;
  resumeQuality: number;
  communication: number;
  interviewReadiness: number;
  aiRecommendation: string;
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  employmentType: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  experienceLevel: 'Fresher / Entry Level' | '1-2 Years' | 'Mid Level';
  matchScore: number;
  matchingSkills: string[];
  missingSkills: string[];
  aiRecommendation: string;
  isSaved?: boolean;
  salary?: string;
  postedDate: string;
}

export interface LocalOpportunity {
  id: string;
  title: string;
  organization: string;
  category: 'Local Jobs' | 'Internships' | 'Apprenticeships' | 'Skill Development' | 'Government Initiatives' | 'Small Business Opportunities' | 'Remote Opportunities';
  location: string;
  type: string;
  stipendOrSalary: string;
  description: string;
  tags: string[];
  verified: boolean;
}

export interface JobTrustScanResult {
  riskLevel: 'Normal Verification' | 'Additional Verification' | 'Potential Risk Indicators';
  riskScore: number; // 0 to 100 (100 = completely safe, lower = riskier)
  indicators: { text: string; severity: 'low' | 'medium' | 'high' }[];
  aiAdvice: string;
}

export interface ResumeAnalysisResult {
  score: number; // 0-100
  skillsScore: number;
  projectsScore: number;
  formattingScore: number;
  keywordsScore: number;
  careerAlignmentScore: number;
  achievementsScore: number;
  strengths: string[];
  improvements: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  promptCategory?: string;
}

export interface AIPromptLog {
  id: string;
  category: string;
  title: string;
  description: string;
  systemPrompt: string;
  userPromptSample: string;
  expectedOutputFormat: string;
}

export type PageRoute = 
  | 'landing'
  | 'login'
  | 'signup'
  | 'onboarding'
  | 'dashboard'
  | 'guidance'
  | 'career-detail'
  | 'skills-gap'
  | 'roadmap'
  | 'readiness'
  | 'smart-jobs'
  | 'local-opportunities'
  | 'job-trust'
  | 'resume-analyzer'
  | 'ai-assistant'
  | 'ai-logs'
  | 'profile'
  | 'settings';
