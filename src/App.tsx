import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { MobileNav } from './components/layout/MobileNav';

// Pages
import { LandingPage } from './pages/LandingPage';
import { AuthPages } from './pages/AuthPages';
import { OnboardingPage } from './pages/OnboardingPage';
import { UserDashboard } from './pages/UserDashboard';
import { CareerGuidancePage } from './pages/CareerGuidancePage';
import { CareerDetailPage } from './pages/CareerDetailPage';
import { SkillsGapPage } from './pages/SkillsGapPage';
import { LearningRoadmapPage } from './pages/LearningRoadmapPage';
import { JobReadinessPage } from './pages/JobReadinessPage';
import { SmartJobMatchingPage } from './pages/SmartJobMatchingPage';
import { LocalOpportunitiesPage } from './pages/LocalOpportunitiesPage';
import { JobTrustPage } from './pages/JobTrustPage';
import { ResumeAnalyzerPage } from './pages/ResumeAnalyzerPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { AIPromptLogsPage } from './pages/AIPromptLogsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';

const MainContent: React.FC = () => {
  const { currentPage } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Full-screen pages without dashboard sidebar layout
  if (currentPage === 'landing') return <LandingPage />;
  if (currentPage === 'login') return <AuthPages mode="login" />;
  if (currentPage === 'signup') return <AuthPages mode="signup" />;
  if (currentPage === 'onboarding') return <OnboardingPage />;

  // Standard SaaS Dashboard Layout with Persistent Sidebar & Header
  return (
    <div className="min-h-screen flex bg-[#f8fafc] text-slate-800 font-sans selection:bg-purple-200">
      {/* Persistent Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Drawer */}
      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
          {currentPage === 'dashboard' && <UserDashboard />}
          {currentPage === 'guidance' && <CareerGuidancePage />}
          {currentPage === 'career-detail' && <CareerDetailPage />}
          {currentPage === 'skills-gap' && <SkillsGapPage />}
          {currentPage === 'roadmap' && <LearningRoadmapPage />}
          {currentPage === 'readiness' && <JobReadinessPage />}
          {currentPage === 'smart-jobs' && <SmartJobMatchingPage />}
          {currentPage === 'local-opportunities' && <LocalOpportunitiesPage />}
          {currentPage === 'job-trust' && <JobTrustPage />}
          {currentPage === 'resume-analyzer' && <ResumeAnalyzerPage />}
          {currentPage === 'ai-assistant' && <AIAssistantPage />}
          {currentPage === 'ai-logs' && <AIPromptLogsPage />}
          {currentPage === 'profile' && <ProfilePage />}
          {currentPage === 'settings' && <SettingsPage />}
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
