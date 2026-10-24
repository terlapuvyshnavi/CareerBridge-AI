import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  FileText, 
  UploadCloud, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight, 
  Award,
  BarChart2
} from 'lucide-react';

export const ResumeAnalyzerPage: React.FC = () => {
  const { resumeAnalysis, navigateTo } = useApp();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>('Alex_Johnson_Resume_2025.pdf');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFileName(file.name);
      setIsAnalyzing(true);
      setTimeout(() => setIsAnalyzing(false), 800);
    }
  };

  const categories = [
    { label: 'Technical Skills Matrix', score: resumeAnalysis.skillsScore, color: 'bg-purple-600' },
    { label: 'Project Impact & Stack', score: resumeAnalysis.projectsScore, color: 'bg-sky-500' },
    { label: 'Formatting & Readability', score: resumeAnalysis.formattingScore, color: 'bg-emerald-500' },
    { label: 'ATS Keyword Alignment', score: resumeAnalysis.keywordsScore, color: 'bg-amber-500' },
    { label: 'Career Goal Alignment', score: resumeAnalysis.careerAlignmentScore, color: 'bg-indigo-500' },
    { label: 'Measurable Achievements', score: resumeAnalysis.achievementsScore, color: 'bg-pink-500' }
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="blue" size="sm" icon={<FileText className="w-3.5 h-3.5" />}>
            ATS Optimization Engine
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            AI Resume Analyzer
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Scan your resume against automated ATS filters and junior job descriptions.
          </p>
        </div>

        <Badge variant="lavender" size="lg">
          Score: {resumeAnalysis.score} / 100
        </Badge>
      </div>

      {/* Dropzone & Score Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Dropzone (5 cols) */}
        <Card variant="default" className="lg:col-span-5 p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800 mb-2 flex items-center gap-2">
              <UploadCloud className="w-5 h-5 text-purple-600" />
              <span>Upload Resume (PDF / DOCX)</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Upload your draft or use sample student resume data.
            </p>

            <label className="flex flex-col items-center justify-center p-8 rounded-2xl border-2 border-dashed border-purple-200 bg-purple-50/50 hover:bg-purple-100/50 transition-colors cursor-pointer text-center">
              <UploadCloud className="w-10 h-10 text-purple-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">
                {uploadedFileName ? uploadedFileName : 'Click to Upload PDF Resume'}
              </span>
              <span className="text-[10px] text-slate-500 mt-1">PDF, DOCX up to 5MB</span>
              <input type="file" accept=".pdf,.docx" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={() => {
                setIsAnalyzing(true);
                setTimeout(() => setIsAnalyzing(false), 700);
              }}
              icon={<Sparkles className="w-4 h-4" />}
            >
              {isAnalyzing ? 'Analyzing ATS Alignment...' : 'Re-Run Resume Audit'}
            </Button>
          </div>
        </Card>

        {/* Categories Breakdown (7 cols) */}
        <Card variant="default" className="lg:col-span-7 p-6">
          <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-purple-600" />
              <span>Resume Category Breakdown</span>
            </span>
            <span className="text-2xl font-black text-purple-600">{resumeAnalysis.score}/100</span>
          </h3>

          <div className="space-y-3">
            {categories.map((cat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>{cat.label}</span>
                  <span>{cat.score}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${cat.color}`}
                    style={{ width: `${cat.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recommendations Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card variant="mint" className="p-6 border-emerald-200">
          <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Key Strengths Identified</span>
          </h3>
          <div className="space-y-2 text-xs text-slate-700">
            {resumeAnalysis.strengths.map((str, i) => (
              <div key={i} className="p-3 rounded-2xl bg-white/80 border border-emerald-100 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{str}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card variant="peach" className="p-6 border-amber-200 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>Recommended Improvements</span>
            </h3>
            <div className="space-y-2 text-xs text-slate-700">
              {resumeAnalysis.improvements.map((imp, i) => (
                <div key={i} className="p-3 rounded-2xl bg-white/80 border border-amber-100 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{imp}</span>
                </div>
              ))}
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full mt-6"
            onClick={() => navigateTo('ai-assistant')}
            icon={<ArrowRight className="w-4 h-4" />}
          >
            Improve Resume with AI Assistant
          </Button>
        </Card>
      </div>
    </div>
  );
};
