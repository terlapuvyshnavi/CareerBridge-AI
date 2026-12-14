import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PageRoute } from '../../types';
import { 
  Search, 
  Bell, 
  Sparkles, 
  Menu, 
  X, 
  User, 
  ShieldCheck, 
  Award,
  ChevronRight
} from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const { currentPage, navigateTo, userProfile } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const pageTitles: Record<PageRoute, { title: string; subtitle: string }> = {
    landing: { title: 'Welcome to CareerBridge AI', subtitle: 'Bridge your education to employment' },
    login: { title: 'Login', subtitle: 'Access your career dashboard' },
    signup: { title: 'Sign Up', subtitle: 'Start your AI career journey' },
    onboarding: { title: 'Career Onboarding', subtitle: 'Tell us about your background and interests' },
    dashboard: { title: `Good morning, ${userProfile.name} 👋`, subtitle: "Let's move one step closer to your career goal." },
    guidance: { title: 'AI Career Guidance', subtitle: 'Discover career paths matching your abilities' },
    'career-detail': { title: 'Career Path Deep-Dive', subtitle: 'Detailed skill and growth breakdown' },
    'skills-gap': { title: 'AI Skills Gap Analyzer', subtitle: 'Compare your skills against career prerequisites' },
    roadmap: { title: 'Personalized Learning Roadmap', subtitle: 'Step-by-step milestone path to career readiness' },
    readiness: { title: 'AI Job Readiness Score', subtitle: 'Comprehensive multi-factor employability analysis' },
    'smart-jobs': { title: 'AI Smart Job Matching', subtitle: 'Curated job opportunities tailored to your skill profile' },
    'local-opportunities': { title: 'Opportunities Near You', subtitle: 'Local jobs, internships, apprenticeships & initiatives' },
    'job-trust': { title: 'Job Trust & Scam Awareness', subtitle: 'Scan job postings for risk indicators & suspicious offers' },
    'resume-analyzer': { title: 'AI Resume Analyzer', subtitle: 'Instant resume scoring, keyword optimization & tips' },
    'ai-assistant': { title: 'CareerBridge AI Assistant', subtitle: 'Your 24/7 personal AI career coach' },
    'ai-logs': { title: 'AI Analysis & Prompt Logs', subtitle: 'Inspect the prompt engineering powering CareerBridge AI' },
    profile: { title: 'My Career Profile', subtitle: 'Manage your skills, education, and career preferences' },
    settings: { title: 'Platform Settings', subtitle: 'Account preferences, privacy, and theme' }
  };

  const currentInfo = pageTitles[currentPage] || { title: 'CareerBridge AI', subtitle: 'AI Career Companion' };

  // Route searches to the most relevant section instead of always opening jobs.
  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    if (/skill|gap|python|sql|excel|power bi|technical/.test(query)) {
      navigateTo('skills-gap');
    } else if (/career|role|profession|data analyst|developer|engineer/.test(query)) {
      navigateTo('guidance');
    } else if (/roadmap|learn|course|study|tutorial/.test(query)) {
      navigateTo('roadmap');
    } else if (/resume|cv|curriculum/.test(query)) {
      navigateTo('resume-analyzer');
    } else if (/readiness|score|job ready|prepared/.test(query)) {
      navigateTo('readiness');
    } else if (/local|nearby|internship|apprentice|opportunit/.test(query)) {
      navigateTo('local-opportunities');
    } else if (/scam|trust|fraud|verify|safe job/.test(query)) {
      navigateTo('job-trust');
    } else if (/assistant|ai|chat|help/.test(query)) {
      navigateTo('ai-assistant');
    } else if (/profile|account|my details/.test(query)) {
      navigateTo('profile');
    } else {
      navigateTo('smart-jobs');
    }
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 py-3.5 flex items-center justify-between shadow-xs">
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Open navigation drawer"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div>
          <h1 className="text-lg lg:text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            {currentInfo.title}
          </h1>
          <p className="text-xs text-slate-500 hidden sm:block">
            {currentInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Search & Actions */}
      <div className="flex items-center gap-3">
        {/* Quick Search Input */}
        <form
          className="relative hidden md:block w-48 lg:w-64"
          role="search"
          onSubmit={(e) => {
  e.preventDefault();

  console.log("SEARCH BUTTON WORKING");
  console.log("Entered text:", searchQuery);

  handleSearch();
}}
        >
          <button
            type="submit"
            aria-label="Search CareerBridge"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-purple-600 cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>
          <input
            type="search"
            aria-label="Search skills, careers, and jobs"
            placeholder="Search skills, careers, jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:bg-white transition-all"
          />
        </form>

        {/* Quick AI Assistant Trigger Button */}
        <button
          onClick={() => navigateTo('ai-assistant')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span className="hidden sm:inline">AI Companion</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-600 rounded-full ring-2 ring-white animate-ping" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-600 rounded-full" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-pastel-lg border border-slate-200 p-4 z-50 animate-fade-in">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-800">Notifications</span>
                <button 
                  onClick={() => setShowNotifications(false)}
                  className="text-slate-400 hover:text-slate-600 text-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="py-2 space-y-2 max-h-64 overflow-y-auto">
                <div 
                  onClick={() => { setShowNotifications(false); navigateTo('roadmap'); }}
                  className="p-2.5 rounded-xl bg-purple-50/60 border border-purple-100 cursor-pointer hover:bg-purple-100/50 transition-colors"
                >
                  <p className="text-xs font-semibold text-purple-900">Roadmap Progress Alert</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">You are 45% complete on Month 1 SQL module!</p>
                </div>
                <div 
                  onClick={() => { setShowNotifications(false); navigateTo('smart-jobs'); }}
                  className="p-2.5 rounded-xl bg-sky-50/60 border border-sky-100 cursor-pointer hover:bg-sky-100/50 transition-colors"
                >
                  <p className="text-xs font-semibold text-sky-900">New Job Match Found</p>
                  <p className="text-[11px] text-slate-600 mt-0.5">TechWave Analytics listed a 92% match Junior Data Analyst role in Hyderabad!</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div 
          onClick={() => navigateTo('profile')}
          className="flex items-center gap-2 cursor-pointer p-1 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <img
            src={userProfile.avatarUrl}
            alt={userProfile.name}
            className="w-8 h-8 rounded-full object-cover border border-purple-300"
          />
        </div>
      </div>
    </header>
  );
};
