import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { CircularGauge } from '../components/ui/CircularGauge';
import { 
  Award, 
  Sparkles, 
  ShieldAlert, 
  ArrowRight, 
  Briefcase, 
  FileText, 
  MessageSquare, 
  Code,
  TrendingUp
} from 'lucide-react';

export const JobReadinessPage: React.FC = () => {
  const { readinessScore, navigateTo, sendChatMessage } = useApp();

  const breakdownItems = [
    { label: 'Technical Skills', score: readinessScore.technicalSkills, icon: <Code className="w-4 h-4 text-purple-600" />, color: 'bg-purple-600' },
    { label: 'Projects & Portfolio', score: readinessScore.projects, icon: <Briefcase className="w-4 h-4 text-sky-600" />, color: 'bg-sky-500' },
    { label: 'Resume Quality', score: readinessScore.resumeQuality, icon: <FileText className="w-4 h-4 text-emerald-600" />, color: 'bg-emerald-500' },
    { label: 'Communication Ability', score: readinessScore.communication, icon: <MessageSquare className="w-4 h-4 text-amber-600" />, color: 'bg-amber-500' },
    { label: 'Interview Readiness', score: readinessScore.interviewReadiness, icon: <Award className="w-4 h-4 text-pink-600" />, color: 'bg-pink-500' }
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="lavender" size="sm" icon={<Award className="w-3.5 h-3.5" />}>
            Multi-Dimensional Employability Audit
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            AI Job Readiness Analysis
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Overall employability index evaluated against junior role standards.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigateTo('smart-jobs')}
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Explore Matching Jobs
        </Button>
      </div>

      {/* Main Score & Gauge Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: SVG Circular Gauge (5 cols) */}
        <Card variant="lavender" className="lg:col-span-5 p-8 border-purple-200 flex flex-col items-center justify-center text-center">
          <CircularGauge 
            score={readinessScore.overallScore} 
            maxScore={100} 
            size={200}
            strokeWidth={16}
            label="Readiness Index"
            sublabel="Developing — Almost Job Ready"
          />

          {/* Mandatory Prudent Disclaimer */}
          <div className="mt-6 p-3 rounded-2xl bg-white/90 border border-purple-200 text-slate-600 text-xs flex items-start gap-2 text-left shadow-xs">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Important Disclaimer:</strong> This is an indicative readiness score based on self-reported and evaluated parameters, and does not guarantee employment.
            </span>
          </div>
        </Card>

        {/* Right Column: 5 Category Breakdown Bars (7 cols) */}
        <Card variant="default" className="lg:col-span-7 p-6 border-slate-200">
          <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Score Dimension Breakdown
            </span>
            <span className="text-xs text-slate-500 font-semibold">Target Benchmark: 85%+</span>
          </h3>

          <div className="space-y-4">
            {breakdownItems.map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  <span className="text-slate-900 font-extrabold">{item.score}%</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200/60">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${item.color}`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* AI Recommendation Box */}
          <div className="mt-6 p-4 rounded-2xl bg-purple-50 border border-purple-100 text-xs text-purple-900">
            <div className="flex items-center gap-2 font-bold mb-1">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>AI Tailored Recommendation:</span>
            </div>
            <p className="leading-relaxed">
              "{readinessScore.aiRecommendation}"
            </p>
          </div>
        </Card>
      </div>

      {/* Action Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card 
          variant="blue" 
          onClick={() => navigateTo('resume-analyzer')}
          className="p-5 cursor-pointer hover:border-sky-300 flex items-center justify-between"
        >
          <div>
            <h4 className="text-sm font-bold text-slate-800">Boost Resume Quality Score (Currently 65%)</h4>
            <p className="text-xs text-slate-500 mt-0.5">Run AI Resume audit to add targeted ATS keywords.</p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={(event) => {
              event.stopPropagation();
              navigateTo('resume-analyzer');
            }}
          >
            Audit Resume
          </Button>
        </Card>

        <Card 
          variant="pink" 
          onClick={() => navigateTo('ai-assistant')}
          className="p-5 cursor-pointer hover:border-pink-300 flex items-center justify-between"
        >
          <div>
            <h4 className="text-sm font-bold text-slate-800">Boost Interview Readiness (Currently 55%)</h4>
            <p className="text-xs text-slate-500 mt-0.5">Practice mock technical queries with AI Assistant.</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={(event) => {
              event.stopPropagation();
              sendChatMessage('Start a mock interview for an entry-level Data Analyst role. Ask me one question at a time and give feedback on my answers.');
              navigateTo('ai-assistant');
            }}
          >
            Mock Interview
          </Button>
        </Card>
      </div>
    </div>
  );
};
