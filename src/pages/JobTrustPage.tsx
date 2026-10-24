import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { presetJobTrustSamples } from '../data/mockData';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  FileText, 
  HelpCircle,
  Lock
} from 'lucide-react';

export const JobTrustPage: React.FC = () => {
  const { scanJobText, jobTrustResult } = useApp();
  const [jobText, setJobText] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    if (!jobText.trim()) return;
    setIsScanning(true);
    setTimeout(() => {
      scanJobText(jobText);
      setIsScanning(false);
    }, 600);
  };

  const loadPreset = (presetText: string) => {
    setJobText(presetText);
    setIsScanning(true);
    setTimeout(() => {
      scanJobText(presetText);
      setIsScanning(false);
    }, 500);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-purple-100 shadow-pastel-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <Badge variant="pink" size="sm" icon={<ShieldCheck className="w-3.5 h-3.5" />}>
            AI Job Safety Verification Model
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Job Trust & Scam Awareness
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Protect yourself from fraudulent postings, upfront fee demands, and fake job offers.
          </p>
        </div>

        <Badge variant="slate" size="lg" icon={<Lock className="w-4 h-4" />}>
          Privacy Protected Scan
        </Badge>
      </div>

      {/* Preset Testers */}
      <Card variant="lavender" className="p-5 border-purple-200">
        <span className="text-xs font-bold text-purple-900 uppercase tracking-wider block mb-2">
          ⚡ Try Preset Sample Postings:
        </span>
        <div className="flex flex-wrap gap-2">
          {presetJobTrustSamples.map((sample, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(sample.text)}
              className="px-3 py-2 bg-white hover:bg-purple-100 text-purple-900 text-xs font-bold rounded-xl border border-purple-200 shadow-xs transition-colors text-left"
            >
              {sample.label}
            </button>
          ))}
        </div>
      </Card>

      {/* Job Input Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card variant="default" className="lg:col-span-6 p-6">
          <h3 className="text-base font-bold text-slate-800 mb-2 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-600" />
            <span>Paste Job Description or Offer Text</span>
          </h3>
          <p className="text-xs text-slate-500 mb-4">
            Copy and paste the job email, WhatsApp offer message, or website posting text below.
          </p>

          <textarea
            rows={8}
            value={jobText}
            onChange={(e) => setJobText(e.target.value)}
            placeholder="Paste job posting text here (e.g., Responsibilities, Payment notes, Contact info)..."
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-800 focus:ring-2 focus:ring-purple-400 focus:bg-white transition-all resize-none"
          />

          <Button
            variant="primary"
            size="lg"
            className="w-full mt-4"
            onClick={handleScan}
            disabled={isScanning || !jobText.trim()}
            icon={<Sparkles className="w-4 h-4" />}
          >
            {isScanning ? 'Scanning Security Indicators...' : 'Analyze Job Safety'}
          </Button>
        </Card>

        {/* Scan Results Card */}
        <Card variant="default" className="lg:col-span-6 p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-purple-600" />
              <span>AI Verification Analysis Result</span>
            </h3>

            {jobTrustResult ? (
              <div className="space-y-4 animate-fade-in">
                {/* Result Badge */}
                <div className="p-4 rounded-2xl border flex items-center justify-between shadow-xs">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 block">Verification Classification</span>
                    <span className="text-lg font-extrabold text-slate-900">{jobTrustResult.riskLevel}</span>
                  </div>

                  <Badge 
                    variant={
                      jobTrustResult.riskLevel === 'Normal Verification' ? 'mint' : 
                      jobTrustResult.riskLevel === 'Additional Verification' ? 'peach' : 'pink'
                    }
                    size="lg"
                  >
                    {jobTrustResult.riskLevel === 'Normal Verification' ? '🟢 Normal' : 
                     jobTrustResult.riskLevel === 'Additional Verification' ? '🟡 Verify More' : '🔴 Risk Detected'}
                  </Badge>
                </div>

                {/* Detected Indicators */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                    Detected Safety Indicators:
                  </span>
                  {jobTrustResult.indicators.map((ind, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-start gap-2">
                      {ind.severity === 'high' ? (
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      <span className="text-slate-700">{ind.text}</span>
                    </div>
                  ))}
                </div>

                {/* Safety Recommendation */}
                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100 text-xs text-purple-900">
                  <span className="font-bold flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-4 h-4 text-purple-600" /> AI Recommendation:
                  </span>
                  <p className="leading-relaxed font-medium">"{jobTrustResult.aiAdvice}"</p>
                </div>
              </div>
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <ShieldCheck className="w-12 h-12 text-slate-300 mb-2" />
                <p className="text-xs">Paste job text on the left or select a sample preset to run the AI security scanner.</p>
              </div>
            )}
          </div>

          {/* Prudent Disclaimer Note */}
          <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <strong>Safety Note:</strong> CareerBridge AI flags risk indicators based on text patterns. Always independently verify company registration numbers and corporate domains.
          </div>
        </Card>
      </div>
    </div>
  );
};
