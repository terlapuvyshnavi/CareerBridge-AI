import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { 
  Sparkles, 
  GraduationCap, 
  Brain, 
  Compass, 
  BookOpen, 
  Target, 
  Briefcase, 
  ArrowRight, 
  HelpCircle, 
  Layers, 
  FileText, 
  CheckCircle2, 
  Star,
  Users,
  ShieldCheck
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { navigateTo } = useApp();
  const [activeStep, setActiveStep] = useState<number>(0);

  const journeySteps = [
    {
      icon: <GraduationCap className="w-6 h-6 text-purple-600" />,
      title: '1. Education',
      desc: 'Input your degree, major, branch, and graduation timeline.',
      color: 'from-purple-100 to-indigo-50 border-purple-200'
    },
    {
      icon: <Brain className="w-6 h-6 text-sky-600" />,
      title: '2. Skills Matrix',
      desc: 'Catalog your technical abilities, tools, and soft skill strengths.',
      color: 'from-sky-100 to-blue-50 border-sky-200'
    },
    {
      icon: <Compass className="w-6 h-6 text-emerald-600" />,
      title: '3. Career Matching',
      desc: 'AI scores industry compatibility and identifies optimal career paths.',
      color: 'from-emerald-100 to-teal-50 border-emerald-200'
    },
    {
      icon: <BookOpen className="w-6 h-6 text-amber-600" />,
      title: '4. Learning Roadmap',
      desc: 'Follow a structured multi-month plan with capstone projects.',
      color: 'from-amber-100 to-orange-50 border-amber-200'
    },
    {
      icon: <Target className="w-6 h-6 text-rose-600" />,
      title: '5. Job Readiness',
      desc: 'Assess employability score out of 100 with technical & resume audits.',
      color: 'from-rose-100 to-pink-50 border-rose-200'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-indigo-600" />,
      title: '6. Employment',
      desc: 'Discover verified local opportunities and scam-free job postings.',
      color: 'from-indigo-100 to-purple-50 border-indigo-200'
    }
  ];

  const problemCards = [
    {
      icon: '🎓',
      title: 'Degree ≠ Job Ready',
      desc: 'Academic degrees cover core concepts, but industry roles demand specific practical tools, database engines, and frameworks that colleges rarely teach in depth.'
    },
    {
      icon: '❓',
      title: 'Career Confusion',
      desc: 'Students struggle to understand which job titles match their personality, aptitude, and skills, leading to aimless applications and early burnout.'
    },
    {
      icon: '📚',
      title: 'Random Learning',
      desc: 'Without a personalized plan, learners consume disconnected YouTube tutorials without building structured, portfolio-grade capstone projects.'
    },
    {
      icon: '💼',
      title: 'Skill Mismatch',
      desc: 'Graduates apply to roles without realizing they are missing critical prerequisites like SQL or DAX, resulting in continuous rejections.'
    },
    {
      icon: '📝',
      title: 'Resume & Interview Challenges',
      desc: 'Generic resumes get filtered out by automated ATS software, and lack of mock technical interview practice lowers candidate confidence.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans selection:bg-purple-200">
      {/* Top Header Navigation */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-purple-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              CareerBridge <span className="text-purple-600 font-extrabold">AI</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            onClick={() => navigateTo('login')}
          >
            Log In
          </Button>
          <Button 
            variant="primary" 
            onClick={() => navigateTo('signup')}
            icon={<Sparkles className="w-4 h-4" />}
          >
            Get Started Free
          </Button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20 text-center relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100/80 text-purple-800 text-xs font-bold border border-purple-200 mb-6 shadow-xs animate-bounce">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Next-Generation AI Career & Employability Engine</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
          Bridge Your Skills to Your <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-sky-500 bg-clip-text text-transparent">Career</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
          CareerBridge AI helps you discover the right career, identify missing skills, build a personalized learning roadmap and find verified opportunities that match your abilities.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            variant="primary" 
            size="lg" 
            onClick={() => navigateTo('onboarding')}
            icon={<ArrowRight className="w-5 h-5" />}
          >
            Get Started
          </Button>
          <Button 
            variant="secondary" 
            size="lg" 
            onClick={() => navigateTo('guidance')}
            icon={<Compass className="w-5 h-5" />}
          >
            Explore Career Paths
          </Button>
        </div>

        {/* Hero Visual Pipeline Card */}
        <div className="mt-14 max-w-5xl mx-auto p-6 sm:p-8 rounded-3xl bg-white border border-purple-100 shadow-pastel-lg relative">
          <div className="text-xs font-extrabold uppercase tracking-wider text-purple-700 mb-4 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" /> End-To-End Career Pipeline
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 text-center relative z-10">
            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 flex flex-col items-center">
              <GraduationCap className="w-7 h-7 text-purple-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">Education</span>
              <span className="text-[10px] text-slate-500 mt-1">Degree & Major</span>
            </div>
            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-100 flex flex-col items-center">
              <Brain className="w-7 h-7 text-sky-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">Skills</span>
              <span className="text-[10px] text-slate-500 mt-1">Python, SQL, Tools</span>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 flex flex-col items-center">
              <Compass className="w-7 h-7 text-emerald-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">Career</span>
              <span className="text-[10px] text-slate-500 mt-1">Data Analyst (92%)</span>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 flex flex-col items-center">
              <BookOpen className="w-7 h-7 text-amber-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">Learning</span>
              <span className="text-[10px] text-slate-500 mt-1">4-Month Roadmap</span>
            </div>
            <div className="p-4 rounded-2xl bg-pink-50 border border-pink-100 flex flex-col items-center">
              <Target className="w-7 h-7 text-pink-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">Job Readiness</span>
              <span className="text-[10px] text-slate-500 mt-1">72/100 Score</span>
            </div>
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 flex flex-col items-center">
              <Briefcase className="w-7 h-7 text-indigo-600 mb-2" />
              <span className="text-xs font-bold text-slate-800">Employment</span>
              <span className="text-[10px] text-slate-500 mt-1">Verified Jobs</span>
            </div>
          </div>

          {/* AI Assistant Overlay element */}
          <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white flex items-center justify-between text-left shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-purple-200">AI Career Assistant</p>
                <p className="text-sm font-bold">"You already have strong Python skills. Adding SQL and Power BI will make you 92% ready for Data Analyst roles!"</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => navigateTo('ai-assistant')}
              className="hidden sm:flex text-slate-800 bg-white hover:bg-slate-100 border-none shrink-0"
            >
              Ask Assistant
            </Button>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="pink" size="md" className="mb-3">The Education-Employment Gap</Badge>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              The Gap Between Education and Employment
            </h2>
            <p className="mt-3 text-slate-600 text-base">
              Many students and fresh graduates hold academic qualifications but lack clarity on the exact practical skills required by top hiring industries.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {problemCards.map((card, idx) => (
              <Card key={idx} variant="default" className="flex flex-col items-start p-5 hover:border-purple-300">
                <div className="text-3xl mb-3">{card.icon}</div>
                <h3 className="text-sm font-bold text-slate-800 mb-2">{card.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION JOURNEY SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="mint" size="md" className="mb-3">Complete AI Ecosystem</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            One AI Platform for Your Entire Career Journey
          </h2>
          <p className="mt-3 text-slate-600 text-base">
            Click through each milestone in the CareerBridge workflow to see how our AI guides you from day one of college to your final job offer.
          </p>
        </div>

        {/* Interactive Step Navigator */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mb-8">
          {journeySteps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeStep === idx 
                  ? 'bg-purple-600 text-white border-purple-600 shadow-md font-bold' 
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 font-medium text-xs'
              }`}
            >
              <div className="text-xs font-semibold">{step.title}</div>
            </button>
          ))}
        </div>

        {/* Active Journey Detail Card */}
        <Card variant="lavender" className="p-8 border-purple-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-4 rounded-2xl bg-white shadow-sm border border-purple-100 shrink-0">
                {journeySteps[activeStep].icon}
              </div>
              <div>
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">Active Step {activeStep + 1} of 6</span>
                <h3 className="text-2xl font-bold text-slate-900 mt-1">{journeySteps[activeStep].title}</h3>
                <p className="text-sm text-slate-600 mt-2 max-w-xl">{journeySteps[activeStep].desc}</p>
              </div>
            </div>
            <Button 
              variant="primary" 
              onClick={() => navigateTo('dashboard')}
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Try This Feature
            </Button>
          </div>
        </Card>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-base font-bold text-slate-800">CareerBridge AI</span>
          </div>

          <p className="text-xs text-slate-500">
            © 2026 CareerBridge AI Platform. Connecting Education to Employability & Employment.
          </p>

          <div className="flex items-center gap-4 text-xs font-medium text-slate-600">
            <button onClick={() => navigateTo('guidance')} className="hover:text-purple-600">Guidance</button>
            <button onClick={() => navigateTo('job-trust')} className="hover:text-purple-600">Job Trust</button>
            <button onClick={() => navigateTo('ai-logs')} className="hover:text-purple-600">AI Prompt Logs</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
