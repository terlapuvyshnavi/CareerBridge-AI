import React from 'react';
import { useApp } from '../../context/AppContext';
import { PageRoute } from '../../types';
import { 
  LayoutDashboard, 
  Compass, 
  Target, 
  Map, 
  Award, 
  Briefcase, 
  MapPin, 
  ShieldCheck, 
  FileText, 
  MessageSquareCode, 
  Terminal, 
  User, 
  Settings as SettingsIcon, 
  LogOut,
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface NavItem {
  id: PageRoute;
  label: string;
  icon: React.ReactNode;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const { currentPage, navigateTo, setIsAuthenticated, userProfile } = useApp();

  const mainNav: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'guidance', label: 'Career Guidance', icon: <Compass className="w-5 h-5" /> },
    { id: 'skills-gap', label: 'Skills Gap', icon: <Target className="w-5 h-5" /> },
    { id: 'roadmap', label: 'Learning Roadmap', icon: <Map className="w-5 h-5" /> },
    { id: 'readiness', label: 'Job Readiness', icon: <Award className="w-5 h-5" />, badge: '72/100' },
    { id: 'smart-jobs', label: 'Job Matching', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'local-opportunities', label: 'Local Opportunities', icon: <MapPin className="w-5 h-5" /> },
    { id: 'job-trust', label: 'Job Trust & Scam Check', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'resume-analyzer', label: 'Resume Analyzer', icon: <FileText className="w-5 h-5" /> },
    { id: 'ai-assistant', label: 'AI Assistant', icon: <MessageSquareCode className="w-5 h-5" />, badge: 'AI' },
    { id: 'ai-logs', label: 'AI Prompt Logs', icon: <Terminal className="w-5 h-5" /> },
  ];

  const bottomNav: NavItem[] = [
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <SettingsIcon className="w-5 h-5" /> },
  ];

  const handleLogout = () => {
    setIsAuthenticated(false);
    navigateTo('landing');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-slate-200/80 min-h-screen sticky top-0 h-screen overflow-y-auto shrink-0 z-30 shadow-pastel-sm">
      {/* Brand Logo */}
      <div 
        onClick={() => navigateTo('dashboard')}
        className="flex items-center gap-3 px-6 py-5 cursor-pointer border-b border-slate-100 hover:bg-purple-50/40 transition-colors"
      >
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
          <Sparkles className="w-5 h-5" />
        </div>
        <div>
          <span className="text-lg font-bold text-slate-800 tracking-tight flex items-center gap-1">
            CareerBridge <span className="text-purple-600 font-extrabold">AI</span>
          </span>
          <span className="text-[10px] font-semibold tracking-wider text-purple-600 uppercase block">
            Skills to Employment
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 py-4 px-3 space-y-1">
        <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Main Navigation
        </div>
        {mainNav.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group ${
                isActive
                  ? 'bg-gradient-to-r from-purple-100/90 to-indigo-100/50 text-purple-900 font-semibold shadow-sm border border-purple-200/50'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`transition-colors ${isActive ? 'text-purple-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </div>
              {item.badge ? (
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                  isActive ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700'
                }`}>
                  {item.badge}
                </span>
              ) : (
                isActive && <ChevronRight className="w-4 h-4 text-purple-600 opacity-70" />
              )}
            </button>
          );
        })}
      </div>

      {/* User Quick Info & Bottom Navigation */}
      <div className="border-t border-slate-100 p-3 space-y-1 bg-slate-50/50">
        <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
          Account & Preference
        </div>
        {bottomNav.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-sm transition-colors ${
                isActive
                  ? 'bg-purple-100/80 text-purple-900 font-semibold'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className={isActive ? 'text-purple-600' : 'text-slate-400'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-xl font-medium text-sm text-rose-600 hover:bg-rose-50 transition-colors"
        >
          <LogOut className="w-5 h-5 text-rose-500" />
          <span>Logout</span>
        </button>

        {/* User Card */}
        <div 
          onClick={() => navigateTo('profile')}
          className="mt-3 p-2.5 rounded-2xl bg-white border border-purple-100 flex items-center gap-3 cursor-pointer hover:border-purple-300 transition-colors shadow-sm"
        >
          <img
            src={userProfile.avatarUrl}
            alt={userProfile.name}
            className="w-9 h-9 rounded-full object-cover border-2 border-purple-200"
          />
          <div className="overflow-hidden flex-1">
            <h4 className="text-xs font-bold text-slate-800 truncate">{userProfile.name}</h4>
            <p className="text-[11px] text-purple-700 truncate">{userProfile.targetRole}</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
