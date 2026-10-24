import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserProfile, 
  PageRoute, 
  CareerPath, 
  SkillGapItem, 
  RoadmapModule, 
  ReadinessScoreBreakdown, 
  JobPosting, 
  LocalOpportunity, 
  JobTrustScanResult, 
  ResumeAnalysisResult, 
  ChatMessage, 
  AIPromptLog 
} from '../types';

import { 
  initialUserProfile, 
  sampleCareers, 
  sampleSkillGaps, 
  sampleRoadmap, 
  sampleReadinessScore, 
  sampleJobs, 
  sampleLocalOpportunities, 
  sampleResumeAnalysis, 
  promptLogsData, 
  initialChatMessages,
  presetJobTrustSamples
} from '../data/mockData';

interface AppContextType {
  // Navigation
  currentPage: PageRoute;
  navigateTo: (page: PageRoute, params?: { careerId?: string; jobFilter?: string }) => void;
  selectedCareerId: string;
  setSelectedCareerId: (id: string) => void;

  // Auth & Profile
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  hasCompletedOnboarding: boolean;
  setHasCompletedOnboarding: (val: boolean) => void;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  updateEducation: (edu: Partial<UserProfile['education']>) => void;
  addSkill: (skillName: string, level?: 'Beginner' | 'Intermediate' | 'Advanced') => void;
  removeSkill: (skillName: string) => void;

  // Careers & Skill Gaps
  careers: CareerPath[];
  skillGaps: SkillGapItem[];
  selectedCareer: CareerPath;
  
  // Roadmap
  roadmap: RoadmapModule[];
  toggleRoadmapStatus: (id: string, status: 'Completed' | 'In Progress' | 'Not Started') => void;

  // Readiness
  readinessScore: ReadinessScoreBreakdown;

  // Jobs
  jobs: JobPosting[];
  savedJobIds: string[];
  toggleSaveJob: (jobId: string) => void;

  // Local Opportunities
  localOpportunities: LocalOpportunity[];

  // Job Safety Scanner
  jobTrustResult: JobTrustScanResult | null;
  scanJobText: (text: string) => JobTrustScanResult;

  // Resume Analyzer
  resumeAnalysis: ResumeAnalysisResult;

  // AI Assistant Chat
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;

  // AI Logs
  promptLogs: AIPromptLog[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('landing');
  const [selectedCareerId, setSelectedCareerId] = useState<string>('data-analyst');
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState<boolean>(true);
  
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('careerbridge_user_profile');
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  const [roadmap, setRoadmap] = useState<RoadmapModule[]>(() => {
    const saved = localStorage.getItem('careerbridge_roadmap');
    return saved ? JSON.parse(saved) : sampleRoadmap;
  });

  const [jobs, setJobs] = useState<JobPosting[]>(sampleJobs);
  const [savedJobIds, setSavedJobIds] = useState<string[]>(['job-1']);
  const [jobTrustResult, setJobTrustResult] = useState<JobTrustScanResult | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);

  // Save to local storage on changes
  useEffect(() => {
    localStorage.setItem('careerbridge_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('careerbridge_roadmap', JSON.stringify(roadmap));
  }, [roadmap]);

  const navigateTo = (page: PageRoute, params?: { careerId?: string; jobFilter?: string }) => {
    if (params?.careerId) {
      setSelectedCareerId(params.careerId);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateEducation = (edu: Partial<UserProfile['education']>) => {
    setUserProfile(prev => ({
      ...prev,
      education: { ...prev.education, ...edu }
    }));
  };

  const addSkill = (skillName: string, level: 'Beginner' | 'Intermediate' | 'Advanced' = 'Intermediate') => {
    if (!skillName.trim()) return;
    setUserProfile(prev => {
      if (prev.skills.some(s => s.name.toLowerCase() === skillName.toLowerCase())) {
        return prev;
      }
      return {
        ...prev,
        skills: [...prev.skills, { name: skillName, level, category: 'technical' }]
      };
    });
  };

  const removeSkill = (skillName: string) => {
    setUserProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.name.toLowerCase() !== skillName.toLowerCase())
    }));
  };

  const toggleRoadmapStatus = (id: string, newStatus: 'Completed' | 'In Progress' | 'Not Started') => {
    setRoadmap(prev => prev.map(item => item.id === id ? { ...item, status: newStatus } : item));
  };

  const toggleSaveJob = (jobId: string) => {
    setSavedJobIds(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  const scanJobText = (text: string): JobTrustScanResult => {
    const lower = text.toLowerCase();
    
    // Check preset samples or dynamic AI heuristic
    if (lower.includes('deposit') || lower.includes('security fee') || lower.includes('upi') || lower.includes('registration fee')) {
      const res: JobTrustScanResult = {
        riskLevel: 'Potential Risk Indicators',
        riskScore: 25,
        indicators: [
          { text: 'Upfront payment or security deposit required before onboarding (HIGH RISK).', severity: 'high' },
          { text: 'Unrealistic income promises without technical screening.', severity: 'high' },
          { text: 'Informal contact method without official corporate domain verification.', severity: 'medium' }
        ],
        aiAdvice: 'Potential risk indicators detected! Legitimate companies will NEVER ask candidates to pay money for registration, training modules, or laptops before hiring.'
      };
      setJobTrustResult(res);
      return res;
    } else if (lower.includes('telegram') || lower.includes('whatsapp only') || lower.includes('no interview')) {
      const res: JobTrustScanResult = {
        riskLevel: 'Additional Verification',
        riskScore: 60,
        indicators: [
          { text: 'Informal communication channels (Telegram/WhatsApp) without corporate email.', severity: 'medium' },
          { text: 'No detailed job responsibilities or skill prerequisites listed.', severity: 'low' }
        ],
        aiAdvice: 'Additional verification recommended. Please verify employer registration on LinkedIn or MCA portal before sharing personal identity documents.'
      };
      setJobTrustResult(res);
      return res;
    } else {
      const res: JobTrustScanResult = {
        riskLevel: 'Normal Verification',
        riskScore: 94,
        indicators: [
          { text: 'Clear physical office address and company profile structure.', severity: 'low' },
          { text: 'Standard professional recruitment process and skill requirements.', severity: 'low' },
          { text: 'No request for payment or suspicious personal financial details.', severity: 'low' }
        ],
        aiAdvice: 'Standard recruitment posting with clear skill expectations. Proceed with normal application process.'
      };
      setJobTrustResult(res);
      return res;
    }
  };

  const sendChatMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    // Intelligent Simulated AI Response
    setTimeout(() => {
      let aiText = '';
      const lower = text.toLowerCase();

      if (lower.includes('career') || lower.includes('suits me') || lower.includes('which role')) {
        aiText = `Based on your **B.Tech** background and strong foundation in **Python** and **Problem Solving**, your top matching career path is **Data Analyst (92% Match)**!\n\nOther strong options include:\n- **Software Developer (87% Match)**\n- **Machine Learning Engineer (81% Match)**\n\nWould you like me to analyze your missing skills for Data Analyst?`;
      } else if (lower.includes('skill') || lower.includes('missing') || lower.includes('gap')) {
        aiText = `To become fully job-ready for a **Data Analyst** role, your main priority skill gaps are:\n1. **SQL** (Mastering JOINs, window functions, aggregations)\n2. **Power BI** (Building visual dashboards & DAX formulas)\n3. **Business Statistics** (Hypothesis testing & regression)\n\nYou can start Month 1 of your **Personalized Learning Roadmap** to build these step-by-step!`;
      } else if (lower.includes('interview') || lower.includes('prepare')) {
        aiText = `Here are 3 key tips to prepare for your Data Analyst interviews:\n\n1. **Practice Live SQL Queries**: Be ready to write JOINs and GROUP BY queries on a shared screen.\n2. **Explain a Data Project**: Be prepared to explain how you cleaned dirty data using Python Pandas.\n3. **Demonstrate DAX Basics**: Mention how you create measures and calculated columns in Power BI.\n\nWould you like to simulate a mock SQL question?`;
      } else if (lower.includes('readiness') || lower.includes('score')) {
        aiText = `Your current AI Job Readiness score is **72 / 100 (Developing - Almost Job Ready)**.\n\n- Technical Skills: 80%\n- Projects: 75%\n- Resume Quality: 65%\n- Communication: 60%\n- Interview Prep: 55%\n\nImproving your resume keywords and practicing interview scenarios can easily boost your score to **88+**!`;
      } else {
        aiText = `Thanks for asking, Alex! As your CareerBridge AI companion, I recommend exploring your **Skills Gap Analyzer** and starting your **Month 1 SQL Learning Roadmap**. Let me know if you need help with specific concepts, project ideas, or interview questions!`;
      }

      const aiMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'assistant',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  const selectedCareer = sampleCareers.find(c => c.id === selectedCareerId) || sampleCareers[0];

  return (
    <AppContext.Provider
      value={{
        currentPage,
        navigateTo,
        selectedCareerId,
        setSelectedCareerId,
        isAuthenticated,
        setIsAuthenticated,
        hasCompletedOnboarding,
        setHasCompletedOnboarding,
        userProfile,
        setUserProfile,
        updateEducation,
        addSkill,
        removeSkill,
        careers: sampleCareers,
        skillGaps: sampleSkillGaps,
        selectedCareer,
        roadmap,
        toggleRoadmapStatus,
        readinessScore: sampleReadinessScore,
        jobs,
        savedJobIds,
        toggleSaveJob,
        localOpportunities: sampleLocalOpportunities,
        jobTrustResult,
        scanJobText,
        resumeAnalysis: sampleResumeAnalysis,
        chatMessages,
        sendChatMessage,
        promptLogs: promptLogsData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
