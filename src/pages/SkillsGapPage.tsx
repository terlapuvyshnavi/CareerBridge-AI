import React from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Target, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ArrowRight, 
  BookOpen,
  Brain
} from 'lucide-react';

export const SkillsGapPage: React.FC = () => {
  const { skillGaps, navigateTo, selectedCareer } = useApp();

  const prioritySkills = ['1. SQL (Advanced Queries)', '2. Power BI (Visual Dashboards)', '3. Applied Statistics'];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="blue" size="sm" icon={<Target className="w-3.5 h-3.5" />}>
            Skill Delta Engine
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            AI Skills Gap Analyzer
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Target Role benchmark: <span className="font-bold text-purple-700">{selectedCareer.title}</span>
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => navigateTo('roadmap')}
          icon={<BookOpen className="w-4 h-4" />}
        >
          Create My Learning Roadmap
        </Button>
      </div>

      {/* Comparison Table Card */}
      <Card variant="default" className="p-6">
        <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-purple-600" />
          <span>Your Skills vs Career Requirements</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                <th className="p-3 font-bold uppercase tracking-wider rounded-l-xl">Skill</th>
                <th className="p-3 font-bold uppercase tracking-wider">Your Level</th>
                <th className="p-3 font-bold uppercase tracking-wider">Required Level</th>
                <th className="p-3 font-bold uppercase tracking-wider rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {skillGaps.map((item, idx) => {
                let badgeVariant: 'mint' | 'peach' | 'pink' = 'mint';
                let icon = <CheckCircle2 className="w-3.5 h-3.5" />;
                
                if (item.status === 'Needs Improvement') {
                  badgeVariant = 'peach';
                  icon = <AlertTriangle className="w-3.5 h-3.5" />;
                } else if (item.status === 'Missing') {
                  badgeVariant = 'pink';
                  icon = <XCircle className="w-3.5 h-3.5" />;
                }

                return (
                  <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                    <td className="p-3 font-bold text-slate-800">{item.skill}</td>
                    <td className="p-3 text-slate-600">{item.userLevel}</td>
                    <td className="p-3 text-slate-600">{item.requiredLevel}</td>
                    <td className="p-3">
                      <Badge variant={badgeVariant} size="sm" icon={icon}>
                        {item.status}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Priority Skills & AI Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card variant="peach" className="p-6 border-amber-200">
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Priority Skills To Improve</span>
          </h3>
          <div className="space-y-2 text-xs">
            {prioritySkills.map((ps, i) => (
              <div key={i} className="p-3 rounded-2xl bg-white/80 border border-amber-200/80 font-bold text-slate-800">
                {ps}
              </div>
            ))}
          </div>
        </Card>

        {/* AI Explanation Card */}
        <Card variant="lavender" className="p-6 border-purple-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="text-base font-bold text-slate-900">AI Diagnostic Explanation</h3>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed italic bg-white/80 p-4 rounded-2xl border border-purple-100">
              "You already have a strong foundation in Python and Excel. Developing SQL, Power BI and statistics can improve your readiness for Data Analyst roles."
            </p>
          </div>

          <Button
            variant="primary"
            className="mt-6 w-full"
            onClick={() => navigateTo('roadmap')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Create My Learning Roadmap
          </Button>
        </Card>
      </div>
    </div>
  );
};
