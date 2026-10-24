import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Sparkles, 
  Compass, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  TrendingUp, 
  ShieldAlert,
  Brain
} from 'lucide-react';

export const CareerGuidancePage: React.FC = () => {
  const { careers, navigateTo } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-8 rounded-3xl shadow-pastel-md">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-800/60 text-purple-200 text-xs font-bold rounded-full border border-purple-700/50 mb-3">
          <Sparkles className="w-3.5 h-3.5 text-purple-300" />
          <span>AI Compatibility Scoring Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Discover Careers That Match You
        </h2>
        <p className="text-sm text-purple-200 mt-2 max-w-2xl">
          CareerBridge AI evaluates your academic background, current technical skills, analytical strengths, and domain preferences to generate transparent compatibility scores.
        </p>

        {/* Disclaimer Callout */}
        <div className="mt-4 p-3 rounded-2xl bg-purple-900/50 border border-purple-700/50 text-xs text-purple-200 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-purple-300 shrink-0" />
          <span>
            <strong>Note on Compatibility Scores:</strong> Scores reflect AI Compatibility calculated against industry hiring criteria and do not guarantee placement.
          </span>
        </div>
      </div>

      {/* Careers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {careers.map((career, index) => (
          <Card 
            key={career.id} 
            variant={index === 0 ? 'lavender' : 'default'}
            className="flex flex-col justify-between p-6 border-purple-100 hover:border-purple-300"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rank #{index + 1}</span>
                  <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">{career.title}</h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-2xl font-black text-purple-600">{career.matchScore}%</span>
                  <span className="text-[10px] font-semibold text-purple-700 block uppercase">Compatibility</span>
                </div>
              </div>

              {/* Why Data Analyst Matches */}
              <div className="space-y-2 mb-4">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                  <Brain className="w-3.5 h-3.5 text-purple-600" />
                  Why {career.title}?
                </span>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {career.whyMatches.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Missing Skills */}
              <div className="mb-6 pt-3 border-t border-slate-100">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1 mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  Skills To Improve:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {career.missingSkills.map((skill, i) => (
                    <Badge key={i} variant="peach" size="sm">
                      ⚠ {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <Button
              variant={index === 0 ? 'primary' : 'outline'}
              size="md"
              className="w-full mt-4"
              onClick={() => navigateTo('career-detail', { careerId: career.id })}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Explore Career
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};
