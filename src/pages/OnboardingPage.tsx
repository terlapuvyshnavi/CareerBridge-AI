import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  GraduationCap, 
  Brain, 
  Compass, 
  Sparkles, 
  MapPin, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Plus, 
  X,
  Target,
  Award
} from 'lucide-react';

export const OnboardingPage: React.FC = () => {
  const { navigateTo, userProfile, setUserProfile, setHasCompletedOnboarding } = useApp();
  const [step, setStep] = useState<number>(1);

  // Form states initialized with Alex Johnson defaults
  const [eduLevel, setEduLevel] = useState(userProfile.education.level || 'B.Tech / B.E.');
  const [degree, setDegree] = useState(userProfile.education.degree || 'Bachelor of Technology');
  const [branch, setBranch] = useState(userProfile.education.branch || 'Computer Science & Engineering');
  const [gradYear, setGradYear] = useState(userProfile.education.gradYear || '2025');

  const presetSkills = ['Python', 'Java', 'C++', 'AutoCAD', 'Revit', 'Excel', 'SQL', 'Power BI', 'Communication', 'Leadership', 'Problem Solving', 'Data Analysis'];
  const [selectedSkills, setSelectedSkills] = useState<string[]>(userProfile.skills.map(s => s.name));
  const [customSkill, setCustomSkill] = useState('');

  const presetInterests = ['Technology', 'Data', 'Design', 'Construction', 'Finance', 'Management', 'Marketing', 'Government', 'Healthcare', 'Research'];
  const [selectedInterests, setSelectedInterests] = useState<string[]>(userProfile.interests || ['Technology', 'Data']);

  const presetStrengths = ['Analytical Thinking', 'Logical Reasoning', 'Fast Learner', 'Attention to Detail', 'Public Speaking', 'Problem Solving', 'Creative Thinking'];
  const [selectedStrengths, setSelectedStrengths] = useState<string[]>(userProfile.strengths || ['Analytical Thinking', 'Logical Reasoning']);

  const [careerPref, setCareerPref] = useState(userProfile.careerPreference || 'Data Analytics');
  const [locationPref, setLocationPref] = useState(userProfile.locationPreference || 'Hybrid / Hyderabad');
  const [targetCity, setTargetCity] = useState(userProfile.targetCity || 'Hyderabad');

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

  const addCustomSkillHandler = () => {
    if (customSkill.trim() && !selectedSkills.includes(customSkill.trim())) {
      setSelectedSkills(prev => [...prev, customSkill.trim()]);
      setCustomSkill('');
    }
  };

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]);
  };

  const toggleStrength = (str: string) => {
    setSelectedStrengths(prev => prev.includes(str) ? prev.filter(s => s !== str) : [...prev, str]);
  };

  const handleComplete = () => {
    setUserProfile(prev => ({
      ...prev,
      education: { level: eduLevel, degree, branch, gradYear },
      skills: selectedSkills.map(name => ({ name, level: name === 'Python' || name === 'Excel' ? 'Advanced' : 'Intermediate', category: 'technical' })),
      interests: selectedInterests,
      strengths: selectedStrengths,
      careerPreference: careerPref,
      targetRole: careerPref.includes('Data') ? 'Data Analyst' : 'Software Developer',
      locationPreference: locationPref,
      targetCity: targetCity
    }));
    setHasCompletedOnboarding(true);
    navigateTo('dashboard');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        {/* Step Indicator Header */}
        <div className="mb-6 text-center">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-slate-800">CareerBridge AI Onboarding</span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mt-3 mb-2">
            <div 
              className="bg-gradient-to-r from-purple-600 to-sky-400 h-full transition-all duration-300 ease-out"
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
          <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
            Step {step} of 6
          </span>
        </div>

        <Card variant="default" className="p-6 sm:p-8 border-purple-100 shadow-pastel-lg">
          {/* Step 1: Education */}
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Step 1: Tell us about your education</h3>
                  <p className="text-xs text-slate-500">Academic background helps AI calibrate entry requirements.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Education Level</label>
                  <select
                    value={eduLevel}
                    onChange={(e) => setEduLevel(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-purple-400"
                  >
                    <option>B.Tech / B.E.</option>
                    <option>B.Sc / BCA</option>
                    <option>M.Tech / M.E.</option>
                    <option>MCA / M.Sc</option>
                    <option>Diploma / High School</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Degree Title</label>
                  <input
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    placeholder="Bachelor of Technology"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Branch / Specialization</label>
                  <input
                    type="text"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    placeholder="Computer Science & Engineering"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-purple-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Graduation Year</label>
                  <select
                    value={gradYear}
                    onChange={(e) => setGradYear(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-purple-400"
                  >
                    <option>2024</option>
                    <option>2025</option>
                    <option>2026</option>
                    <option>2027</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Skills */}
          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-sky-100 text-sky-700 rounded-xl">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Step 2: What are your current skills?</h3>
                  <p className="text-xs text-slate-500">Select technical skills, soft skills, or design tools.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {presetSkills.map(skill => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
                        isSelected
                          ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {skill} {isSelected && '✓'}
                    </button>
                  );
                })}
              </div>

              {/* Add Custom Skill */}
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Add custom skill (e.g. Pandas, DAX, Git)..."
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addCustomSkillHandler()}
                  className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
                <Button variant="secondary" size="sm" onClick={addCustomSkillHandler} icon={<Plus className="w-4 h-4" />}>
                  Add
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Interests */}
          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 text-emerald-700 rounded-xl">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Step 3: What are you interested in?</h3>
                  <p className="text-xs text-slate-500">Select domain areas you enjoy learning about.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
                {presetInterests.map(interest => {
                  const isSelected = selectedInterests.includes(interest);
                  return (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`p-3 rounded-xl text-xs font-semibold text-left border transition-all ${
                        isSelected
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{interest}</span>
                        {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Strengths */}
          {step === 4 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Step 4: What are your key strengths?</h3>
                  <p className="text-xs text-slate-500">Identify your personal work style and analytical attributes.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {presetStrengths.map(str => {
                  const isSelected = selectedStrengths.includes(str);
                  return (
                    <button
                      key={str}
                      onClick={() => toggleStrength(str)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                        isSelected
                          ? 'bg-amber-100 text-amber-900 border-amber-300 shadow-xs'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {str} {isSelected && '★'}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Target Career */}
          {step === 5 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-pink-100 text-pink-700 rounded-xl">
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Step 5: What type of career are you looking for?</h3>
                  <p className="text-xs text-slate-500">Select your primary target domain for AI path matching.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  { name: 'Data Analytics', desc: 'Data Analyst, BI Developer, Data Engineer' },
                  { name: 'Software Development', desc: 'Full Stack, Python Backend, Web Developer' },
                  { name: 'Machine Learning & AI', desc: 'ML Engineer, AI Researcher, Data Scientist' },
                  { name: 'UI/UX Design', desc: 'Product Designer, UX Researcher, Wireframer' },
                  { name: 'Civil & Architectural Design', desc: 'Civil CAD Specialist, Structural Designer' },
                  { name: 'Business Analysis', desc: 'Product Owner, Enterprise BA, Consultant' }
                ].map(item => {
                  const isSelected = careerPref === item.name;
                  return (
                    <button
                      key={item.name}
                      onClick={() => setCareerPref(item.name)}
                      className={`p-3.5 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'bg-purple-100 text-purple-900 border-purple-400 font-bold shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="font-bold text-sm">{item.name}</div>
                      <div className="text-[11px] text-slate-500 mt-1">{item.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 6: Location */}
          {step === 6 && (
            <div className="space-y-4 animate-fade-in">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-indigo-100 text-indigo-700 rounded-xl">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Step 6: Where do you want to work?</h3>
                  <p className="text-xs text-slate-500">Set your work model & target city preferences.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                {['Local / City', 'Any Location', 'Remote Only', 'Hybrid Model'].map(loc => (
                  <button
                    key={loc}
                    onClick={() => setLocationPref(loc)}
                    className={`p-3 rounded-xl text-xs font-semibold text-center border transition-all ${
                      locationPref === loc
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {loc}
                  </button>
                ))}
              </div>

              <div className="pt-3">
                <label className="block text-xs font-bold text-slate-700 mb-1">Target City</label>
                <input
                  type="text"
                  value={targetCity}
                  onChange={(e) => setTargetCity(e.target.value)}
                  placeholder="e.g. Hyderabad, Bengaluru, Remote"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
            {step > 1 ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setStep(step - 1)}
                icon={<ArrowLeft className="w-4 h-4" />}
              >
                Back
              </Button>
            ) : <div />}

            {step < 6 ? (
              <Button
                variant="primary"
                size="md"
                onClick={() => setStep(step + 1)}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Next Step
              </Button>
            ) : (
              <Button
                variant="mint"
                size="lg"
                onClick={handleComplete}
                icon={<Sparkles className="w-4 h-4" />}
              >
                Generate My Career Dashboard
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
