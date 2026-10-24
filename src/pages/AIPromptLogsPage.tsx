import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Terminal, Sparkles, Code, Copy, CheckCircle2 } from 'lucide-react';

export const AIPromptLogsPage: React.FC = () => {
  const { promptLogs } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-pastel-md">
        <div className="flex items-center gap-2 text-purple-300 text-xs font-bold uppercase tracking-wider mb-2">
          <Terminal className="w-4 h-4" /> System Architecture Inspection
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          AI Analysis & Prompt Logs
        </h2>
        <p className="text-xs text-slate-400 mt-1 max-w-2xl">
          Inspect the prompt engineering system instructions and few-shot parameters that drive CareerBridge AI intelligence.
        </p>
      </div>

      {/* Prompts Showcase */}
      <div className="space-y-6">
        {promptLogs.map((log) => (
          <Card key={log.id} variant="default" className="p-6 border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
              <div>
                <Badge variant="lavender" size="sm">
                  {log.category}
                </Badge>
                <h3 className="text-lg font-extrabold text-slate-900 mt-1">{log.title}</h3>
                <p className="text-xs text-slate-500">{log.description}</p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(log.id, log.systemPrompt)}
                icon={copiedId === log.id ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              >
                {copiedId === log.id ? 'Copied Prompt!' : 'Copy Prompt'}
              </Button>
            </div>

            {/* Prompt Cards Details */}
            <div className="space-y-3 font-mono text-xs">
              {/* System Instructions */}
              <div className="p-4 rounded-2xl bg-slate-950 text-slate-200 space-y-1">
                <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider block">SYSTEM INSTRUCTION PROMPT:</span>
                <p className="whitespace-pre-line text-slate-300 text-[11px] leading-relaxed">{log.systemPrompt}</p>
              </div>

              {/* Sample User Input */}
              <div className="p-3 rounded-xl bg-purple-50 text-purple-950 border border-purple-100">
                <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider block">SAMPLE USER PAYLOAD:</span>
                <p className="text-[11px]">{log.userPromptSample}</p>
              </div>

              {/* Expected Output Format */}
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-100">
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">EXPECTED MODEL RESPONSE STRUCTURE:</span>
                <p className="text-[11px]">{log.expectedOutputFormat}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
