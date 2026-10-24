import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  DollarSign, 
  TrendingUp, 
  Briefcase, 
  Wrench, 
  GraduationCap, 
  Brain,
  ShieldCheck
} from 'lucide-react';

export const CareerDetailPage: React.FC = () => {
  const { selectedCareer, navigateTo } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Top Back Nav */}
      <button 
        onClick={() => navigateTo('guidance')}
        className="inline-flex items-center gap-2 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Career Recommendations</span>
      </button>

      {/* Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <Badge variant="lavender" size="sm" icon={<Sparkles className="w-3.5 h-3.5" />}>
            AI Compatibility Analysis
          </Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-2">{selectedCareer.title}</h2>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">{selectedCareer.overview}</p>
        </div>

        <div className="text-right p-4 rounded-2xl bg-purple-50 border border-purple-100 shrink-0">
          <span className="text-4xl font-black text-purple-600">{selectedCareer.matchScore}%</span>
          <span className="text-xs font-bold text-purple-800 block">AI Compatibility Score</span>
        </div>
      </div>

      {/* Main Grid: Details (7 cols) + Your Compatibility (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Overview & Responsibilities */}
          <Card variant="default" className="p-6">
            <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-purple-600" />
              <span>Typical Responsibilities</span>
            </h3>
            <ul className="space-y-2 text-xs text-slate-600">
              {selectedCareer.responsibilities.map((resp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0 mt-1.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Tools & Education */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card variant="default" className="p-5">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-sky-600" /> Common Tools
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedCareer.commonTools.map((tool, idx) => (
                  <Badge key={idx} variant="blue" size="sm">{tool}</Badge>
                ))}
              </div>
            </Card>

            <Card variant="default" className="p-5">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-emerald-600" /> Recommended Education
              </h4>
              <p className="text-xs text-slate-600">B.Tech / B.E. / B.Sc / BCA in CS, IT, Data, Math, or Engineering</p>
            </Card>
          </div>

          {/* Salary & Career Growth */}
          <Card variant="default" className="p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <DollarSign className="w-4 h-4 text-emerald-600" /> Entry Salary Range
                </h4>
                <p className="text-sm font-extrabold text-slate-900">{selectedCareer.averageSalary}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Indicative entry-level data</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-purple-600" /> Career Growth Path
                </h4>
                <p className="text-xs font-semibold text-purple-900">{selectedCareer.careerGrowth}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Your Compatibility (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <Card variant="lavender" className="p-6 border-purple-200">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              <span>Your Compatibility Breakdown</span>
            </h3>

            <div className="space-y-3 mb-6 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-purple-100">
                <span className="font-semibold text-slate-700">Technical Skills (Python/Excel)</span>
                <Badge variant="mint" size="sm">✓ Strong</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-purple-100">
                <span className="font-semibold text-slate-700">Analytical Skills</span>
                <Badge variant="mint" size="sm">✓ Strong</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-purple-100">
                <span className="font-semibold text-slate-700">Communication</span>
                <Badge variant="blue" size="sm">Developing</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-purple-100">
                <span className="font-semibold text-slate-700">SQL Queries</span>
                <Badge variant="peach" size="sm">⚠ Needs Improvement</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-purple-100">
                <span className="font-semibold text-slate-700">Power BI Dashboards</span>
                <Badge variant="pink" size="sm">❌ Needs Improvement</Badge>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => navigateTo('skills-gap')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Analyze My Skill Gap
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
