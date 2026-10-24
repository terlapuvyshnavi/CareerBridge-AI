import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Settings as SettingsIcon, 
  Bell, 
  ShieldCheck, 
  Sparkles, 
  Sun, 
  LogOut,
  Check
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { setIsAuthenticated, navigateTo } = useApp();
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [jobAlerts, setJobAlerts] = useState(true);
  const [aiSuggestions, setAiSuggestions] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex items-center justify-between">
        <div>
          <Badge variant="lavender" size="sm" icon={<SettingsIcon className="w-3.5 h-3.5" />}>
            Platform Preferences
          </Badge>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-2">Platform Settings</h2>
          <p className="text-xs text-slate-500 mt-1">Manage notifications, privacy, AI preferences, and security.</p>
        </div>

        <Button
          variant={savedSuccess ? "mint" : "primary"}
          onClick={handleSaveSettings}
          icon={savedSuccess ? <Check className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        >
          {savedSuccess ? "Preferences Saved ✓" : "Save Preferences"}
        </Button>
      </div>

      <div className="space-y-6">
        {/* AI Preferences */}
        <Card variant="default" className="p-6">
          <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span>AI Companion Preferences</span>
          </h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer">
              <div>
                <span className="font-bold text-slate-800 block">Personalized Career Match Alerts</span>
                <span className="text-slate-500">Allow AI to calculate compatibility scores for new job postings automatically.</span>
              </div>
              <input 
                type="checkbox" 
                checked={aiSuggestions} 
                onChange={(e) => setAiSuggestions(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded focus:ring-purple-400"
              />
            </label>
          </div>
        </Card>

        {/* Notifications */}
        <Card variant="default" className="p-6">
          <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5 text-purple-600" />
            <span>Notification Settings</span>
          </h3>

          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer">
              <div>
                <span className="font-bold text-slate-800 block">Roadmap Milestone Reminders</span>
                <span className="text-slate-500">Receive email progress alerts for active roadmap modules.</span>
              </div>
              <input 
                type="checkbox" 
                checked={emailNotifs} 
                onChange={(e) => setEmailNotifs(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded focus:ring-purple-400"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100 cursor-pointer">
              <div>
                <span className="font-bold text-slate-800 block">Local Opportunity Notifications</span>
                <span className="text-slate-500">Get notified when new verified internships or apprenticeships open in your city.</span>
              </div>
              <input 
                type="checkbox" 
                checked={jobAlerts} 
                onChange={(e) => setJobAlerts(e.target.checked)}
                className="w-4 h-4 text-purple-600 rounded focus:ring-purple-400"
              />
            </label>
          </div>
        </Card>

        {/* Appearance & Theme */}
        <Card variant="default" className="p-6">
          <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-500" />
            <span>Theme & Visual Aesthetics</span>
          </h3>

          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 flex items-center justify-between text-xs">
            <div>
              <span className="font-bold text-purple-900 block">Pastel SaaS Dashboard Theme</span>
              <span className="text-slate-600">Soft lavender, mint, pastel blue, and off-white background system.</span>
            </div>
            <Badge variant="mint" size="md">Active Theme</Badge>
          </div>
        </Card>

        {/* Danger Zone / Logout */}
        <Card variant="default" className="p-6 border-rose-100 bg-rose-50/30">
          <h3 className="text-base font-bold text-rose-800 mb-2 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-rose-600" />
            <span>Account Security</span>
          </h3>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-600">Sign out of CareerBridge AI on this device.</span>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                setIsAuthenticated(false);
                navigateTo('landing');
              }}
              icon={<LogOut className="w-4 h-4" />}
            >
              Sign Out
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
