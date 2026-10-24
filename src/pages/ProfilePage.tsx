import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  User, 
  GraduationCap, 
  Brain, 
  Compass, 
  MapPin, 
  Plus, 
  X, 
  Check, 
  Save,
  Award
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { userProfile, setUserProfile, addSkill, removeSkill } = useApp();
  const [newSkillInput, setNewSkillInput] = useState('');
  const [isSavedAlert, setIsSavedAlert] = useState(false);

  const [name, setName] = useState(userProfile.name);
  const [targetRole, setTargetRole] = useState(userProfile.targetRole);
  const [targetCity, setTargetCity] = useState(userProfile.targetCity);

  const handleSave = () => {
    setUserProfile(prev => ({
      ...prev,
      name,
      targetRole,
      targetCity
    }));
    setIsSavedAlert(true);
    setTimeout(() => setIsSavedAlert(false), 2000);
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim()) {
      addSkill(newSkillInput.trim());
      setNewSkillInput('');
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img 
            src={userProfile.avatarUrl} 
            alt={userProfile.name} 
            className="w-16 h-16 rounded-full object-cover border-2 border-purple-300 shadow-md"
          />
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">{userProfile.name}</h2>
            <p className="text-xs font-semibold text-purple-700 mt-0.5">{userProfile.targetRole} • {userProfile.targetCity}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{userProfile.email}</p>
          </div>
        </div>

        <Button
          variant={isSavedAlert ? "mint" : "primary"}
          onClick={handleSave}
          icon={isSavedAlert ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
        >
          {isSavedAlert ? "Profile Saved ✓" : "Save Changes"}
        </Button>
      </div>

      {/* Main Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Basic Info & Education (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <Card variant="default" className="p-6">
            <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-purple-600" />
              <span>Personal & Career Preferences</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Target Role</label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Target Location / City</label>
                <input
                  type="text"
                  value={targetCity}
                  onChange={(e) => setTargetCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
          </Card>

          {/* Education Card */}
          <Card variant="default" className="p-6">
            <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-purple-600" />
              <span>Education Qualifications</span>
            </h3>

            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1 text-xs text-slate-700">
              <p className="font-extrabold text-sm text-slate-900">{userProfile.education.degree}</p>
              <p className="font-semibold text-purple-800">{userProfile.education.branch}</p>
              <p className="text-slate-500">Graduation Year: {userProfile.education.gradYear}</p>
            </div>
          </Card>
        </div>

        {/* Right Column: Skills Pill Chips & Strengths (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          <Card variant="default" className="p-6">
            <h3 className="text-base font-bold text-slate-800 mb-2 flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <span>Skills Matrix (Chips)</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">Click ✕ to remove or add custom skills.</p>

            {/* Skill Chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {userProfile.skills.map((skill, i) => (
                <span 
                  key={i} 
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-100 text-purple-900 font-semibold text-xs rounded-xl border border-purple-200 shadow-xs"
                >
                  <span>{skill.name}</span>
                  <span className="text-[10px] opacity-75 font-normal">({skill.level})</span>
                  <button 
                    onClick={() => removeSkill(skill.name)}
                    className="hover:text-rose-600 ml-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>

            {/* Add Skill Input */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
              <input
                type="text"
                placeholder="Add new skill..."
                value={newSkillInput}
                onChange={(e) => setNewSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
                className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
              />
              <Button variant="secondary" size="sm" onClick={handleAddSkill} icon={<Plus className="w-4 h-4" />}>
                Add Skill
              </Button>
            </div>
          </Card>

          {/* Interests & Strengths */}
          <Card variant="default" className="p-6">
            <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-600" />
              <span>Strengths & Key Interests</span>
            </h3>

            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">Strengths:</span>
                <div className="flex flex-wrap gap-1.5">
                  {userProfile.strengths.map((str, i) => (
                    <Badge key={i} variant="peach" size="sm">★ {str}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1.5">Domain Interests:</span>
                <div className="flex flex-wrap gap-1.5">
                  {userProfile.interests.map((int, i) => (
                    <Badge key={i} variant="mint" size="sm">{int}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
