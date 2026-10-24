import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Sparkles, 
  Compass, 
  Target, 
  Award, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  Briefcase, 
  ChevronRight,
  TrendingUp,
  MapPin
} from 'lucide-react';

export const UserDashboard: React.FC = () => {
  const { userProfile, navigateTo, careers, skillGaps, roadmap, readinessScore } = useApp();

  const recommendedCareer = careers.find(c => c.id === 'data-analyst') || careers[0];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Personalized Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm">
        <div>
          <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">
            Good morning, {userProfile.name} 👋
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Let's move one step closer to your career goal in <span className="font-semibold text-purple-700">{userProfile.targetRole}</span>.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => navigateTo('ai-assistant')}
            icon={<Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />}
          >
            Ask AI Companion
          </Button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => navigateTo('roadmap')}
            icon={<BookOpen className="w-4 h-4" />}
          >
            Continue Learning (45%)
          </Button>
        </div>
      </div>

      {/* 4 SUMMARY METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <Card 
          variant="lavender" 
          onClick={() => navigateTo('guidance')}
          className="cursor-pointer hover:border-purple-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-700">Career Match</span>
            <Compass className="w-5 h-5 text-purple-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">92%</span>
            <span className="text-xs font-semibold text-purple-700">Compatibility</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 truncate">Top role: Data Analyst</p>
        </Card>

        {/* Metric 2 */}
        <Card 
          variant="blue" 
          onClick={() => navigateTo('skills-gap')}
          className="cursor-pointer hover:border-sky-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Skills Progress</span>
            <Target className="w-5 h-5 text-sky-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">68%</span>
            <span className="text-xs font-semibold text-sky-700">Mastered</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 truncate">Python & Excel Strong</p>
        </Card>

        {/* Metric 3 */}
        <Card 
          variant="pink" 
          onClick={() => navigateTo('readiness')}
          className="cursor-pointer hover:border-pink-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-pink-700">Job Readiness</span>
            <Award className="w-5 h-5 text-pink-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">{readinessScore.overallScore}</span>
            <span className="text-xs font-semibold text-pink-700">/100</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 truncate">Developing — Almost Ready</p>
        </Card>

        {/* Metric 4 */}
        <Card 
          variant="mint" 
          onClick={() => navigateTo('roadmap')}
          className="cursor-pointer hover:border-emerald-300"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">Learning Progress</span>
            <BookOpen className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900">45%</span>
            <span className="text-xs font-semibold text-emerald-700">Month 1</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-1 truncate">SQL Fundamentals</p>
        </Card>
      </div>

      {/* RECOMMENDED CAREER & SKILL GAPS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Recommended Career (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <Card variant="default" className="p-6 border-purple-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <Badge variant="lavender" size="sm" icon={<Sparkles className="w-3 h-3" />}>
                  Top AI Career Recommendation
                </Badge>
                <h3 className="text-xl font-extrabold text-slate-900 mt-2">
                  {recommendedCareer.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-purple-600">{recommendedCareer.matchScore}%</span>
                <span className="text-xs font-semibold text-slate-500 block">Match</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {recommendedCareer.overview}
            </p>

            <div className="space-y-2 mb-6">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Why Data Analyst Matches You:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {recommendedCareer.whyMatches.map((factor, i) => (
                  <div key={i} className="flex items-start gap-2 p-2 rounded-xl bg-purple-50/50 text-slate-700">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </div>
                ))}
              </div>
            </div>

            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => navigateTo('career-detail', { careerId: 'data-analyst' })}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              View Career Analysis
            </Button>
          </Card>

          {/* Recommended Jobs Quick Widget */}
          <Card variant="default" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-purple-600" />
                <span>Recommended Jobs for You</span>
              </h3>
              <button 
                onClick={() => navigateTo('smart-jobs')}
                className="text-xs font-bold text-purple-600 hover:underline flex items-center gap-1"
              >
                <span>View All Jobs</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-slate-900">Junior Data Analyst</h4>
                  <Badge variant="mint" size="sm">92% Match</Badge>
                </div>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                  <span>TechWave Analytics India</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Hyderabad</span>
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigateTo('smart-jobs')}
              >
                Apply
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Your Skill Gaps (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <Card variant="default" className="p-6 border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Target className="w-5 h-5 text-sky-600" />
                <span>Your Skill Gaps</span>
              </h3>
              <Badge variant="blue" size="sm">Target: Data Analyst</Badge>
            </div>

            <div className="space-y-3 mb-6">
              {skillGaps.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-2.5">
                    {item.status === 'Strong' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    )}
                    <span className="text-sm font-bold text-slate-800">{item.skill}</span>
                  </div>

                  <Badge 
                    variant={item.status === 'Strong' ? 'mint' : item.status === 'Missing' ? 'pink' : 'peach'} 
                    size="sm"
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>

            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => navigateTo('skills-gap')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              View Skill Gap
            </Button>
          </Card>

          {/* AI Quick Insight Banner */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white shadow-pastel-md space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-200 animate-pulse" />
              <span className="text-xs font-bold text-purple-200 uppercase tracking-wider">AI Career Advice</span>
            </div>
            <p className="text-xs text-purple-50 leading-relaxed">
              "Your Python and Excel proficiency are in the top 15th percentile for fresh graduates. Completing Month 1 SQL fundamentals will raise your overall job readiness to 85%+."
            </p>
            <button 
              onClick={() => navigateTo('roadmap')}
              className="text-xs font-bold text-white underline hover:text-purple-200 flex items-center gap-1"
            >
              <span>Start Month 1 SQL Roadmap</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
