import React from 'react';
import { useApp } from '../../context/AppContext';
import { PageRoute } from '../../types';
import { 
  X, 
  Sparkles, 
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
  Settings, 
  LogOut 
} from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  const { currentPage, navigateTo, setIsAuthenticated, userProfile } = useApp();

  if (!isOpen) return null;

  const navItems: { id: PageRoute; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'guidance', label: 'AI Guidance', icon: <Compass className="w-5 h-5" /> },
    { id: 'skills-gap', label: 'Skills Gap', icon: <Target className="w-5 h-5" /> },
    { id: 'roadmap', label: 'Learning Roadmap', icon: <Map className="w-5 h-5" /> },
    { id: 'readiness', label: 'Job Readiness', icon: <Award className="w-5 h-5" /> },
    { id: 'smart-jobs', label: 'Job Matching', icon: <Briefcase className="w-5 h-5" /> },
    { id: 'local-opportunities', label: 'Local Opportunities', icon: <MapPin className="w-5 h-5" /> },
    { id: 'job-trust', label: 'Job Trust & Scam Check', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'resume-analyzer', label: 'Resume Analyzer', icon: <FileText className="w-5 h-5" /> },
    { id: 'ai-assistant', label: 'AI Assistant', icon: <MessageSquareCode className="w-5 h-5" /> },
    { id: 'ai-logs', label: 'AI Prompt Logs', icon: <Terminal className="w-5 h-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer Content */}
      <div className="relative flex flex-col w-4/5 max-w-xs bg-white h-full shadow-2xl z-10 overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-purple-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-slate-800">CareerBridge AI</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center gap-3">
          <img src={userProfile.avatarUrl} alt={userProfile.name} className="w-10 h-10 rounded-full border border-purple-300" />
          <div>
            <h4 className="text-sm font-bold text-slate-800">{userProfile.name}</h4>
            <p className="text-xs text-purple-700">{userProfile.targetRole}</p>
          </div>
        </div>

        {/* Navigation list */}
        <div className="flex-1 py-2 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  navigateTo(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                  isActive ? 'bg-purple-100 text-purple-900 font-semibold' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span className={isActive ? 'text-purple-600' : 'text-slate-400'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => {
              setIsAuthenticated(false);
              navigateTo('landing');
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-rose-50 text-rose-700 font-semibold rounded-xl text-sm hover:bg-rose-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};
