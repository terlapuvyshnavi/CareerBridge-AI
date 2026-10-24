import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import confetti from 'canvas-confetti';
import { 
  Map, 
  Sparkles, 
  CheckCircle2, 
  PlayCircle, 
  Clock, 
  BookOpen, 
  Code, 
  ExternalLink, 
  Award,
  Layers
} from 'lucide-react';

export const LearningRoadmapPage: React.FC = () => {
  const { roadmap, toggleRoadmapStatus, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'Learn' | 'Practice' | 'Build' | 'Demonstrate'>('all');

  const completedCount = roadmap.filter(r => r.status === 'Completed').length;
  const progressPercent = Math.round((completedCount / roadmap.length) * 100) || 45;

  const handleStatusChange = (id: string, newStatus: 'Completed' | 'In Progress' | 'Not Started') => {
    toggleRoadmapStatus(id, newStatus);
    if (newStatus === 'Completed') {
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <Badge variant="mint" size="sm" icon={<Map className="w-3.5 h-3.5" />}>
            Learn → Practice → Build → Demonstrate Framework
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Your AI Learning Roadmap
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            4-month progressive milestone plan designed specifically to bridge your SQL & Power BI gaps.
          </p>
        </div>

        {/* Progress Box */}
        <div className="w-full md:w-64 p-4 rounded-2xl bg-purple-50 border border-purple-100 shrink-0">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Roadmap Completion</span>
            <span className="text-purple-700">{progressPercent}%</span>
          </div>
          <div className="w-full bg-purple-200 h-2.5 rounded-full overflow-hidden">
            <div 
              className="bg-purple-600 h-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Framework Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['all', 'Learn', 'Practice', 'Build', 'Demonstrate'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold capitalize transition-all border shrink-0 ${
              activeTab === tab 
                ? 'bg-purple-600 text-white border-purple-600 shadow-sm' 
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab === 'all' ? 'All 4 Months' : `${tab} Stage`}
          </button>
        ))}
      </div>

      {/* Roadmap Modules Timeline */}
      <div className="space-y-6 relative before:absolute before:left-6 before:top-6 before:bottom-6 before:w-0.5 before:bg-purple-200 hidden md:block" />

      <div className="space-y-6">
        {roadmap.map((module, index) => {
          let statusBadge: 'mint' | 'blue' | 'slate' = 'slate';
          if (module.status === 'Completed') statusBadge = 'mint';
          else if (module.status === 'In Progress') statusBadge = 'blue';

          return (
            <Card 
              key={module.id} 
              variant={module.status === 'In Progress' ? 'lavender' : 'default'}
              className="p-6 border-purple-100 relative"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-purple-600 text-white text-xs font-extrabold rounded-xl shrink-0">
                    {module.month}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900">{module.title}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-2 mt-0.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>~{module.estimatedHours} Hours Estimated</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={statusBadge} size="md">
                    {module.status}
                  </Badge>

                  {/* Status Change Buttons */}
                  {module.status !== 'Completed' ? (
                    <Button 
                      variant="mint" 
                      size="sm"
                      onClick={() => handleStatusChange(module.id, 'Completed')}
                      icon={<CheckCircle2 className="w-4 h-4" />}
                    >
                      Mark Complete
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleStatusChange(module.id, 'In Progress')}
                    >
                      Reset Progress
                    </Button>
                  )}
                </div>
              </div>

              {/* Topics Grid */}
              <div className="mb-4">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2">Core Topics Covered:</span>
                <div className="flex flex-wrap gap-2">
                  {module.topics.map((topic, i) => (
                    <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200">
                      • {topic}
                    </span>
                  ))}
                </div>
              </div>

              {/* Capstone Project Box */}
              <div className="p-4 rounded-2xl bg-white/90 border border-purple-200/80 mb-4">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-700 uppercase tracking-wider mb-1">
                  <Code className="w-4 h-4" /> Capstone Project: {module.projectTitle}
                </div>
                <p className="text-xs text-slate-600">{module.projectDescription}</p>
              </div>

              {/* Action Buttons & Resources */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  {module.resources.map((res, i) => (
                    <a
                      key={i}
                      href={res.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-slate-50 hover:bg-purple-50 text-slate-700 hover:text-purple-700 text-xs font-semibold rounded-xl border border-slate-200 flex items-center gap-1.5 transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{res.name}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </div>

                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => navigateTo('readiness')}
                  icon={<Award className="w-4 h-4" />}
                >
                  Check Readiness Impact
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
