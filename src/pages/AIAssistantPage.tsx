import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { 
  Sparkles, 
  Send, 
  User, 
  Bot, 
  HelpCircle, 
  ArrowRight,
  RefreshCw
} from 'lucide-react';

export const AIAssistantPage: React.FC = () => {
  const { chatMessages, sendChatMessage, userProfile } = useApp();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestedPrompts = [
    "Which career suits me?",
    "What skills am I missing?",
    "How can I become a Data Analyst?",
    "Review my job readiness",
    "Help me prepare for an interview",
    "Find careers based on my skills"
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;
    sendChatMessage(text);
    if (!textToSend) setInput('');
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col pb-4 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 rounded-2xl border border-purple-100 shadow-xs flex items-center justify-between mb-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">CareerBridge AI Assistant</h2>
            <p className="text-xs text-slate-500">24/7 Context-Aware Career & Employability Coach</p>
          </div>
        </div>

        <Badge variant="mint" size="sm">
          🟢 Online & Tailored for {userProfile.name}
        </Badge>
      </div>

      {/* Suggested Prompts Banner */}
      <div className="mb-3 overflow-x-auto pb-1 shrink-0 flex items-center gap-2">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-purple-600" /> Prompts:
        </span>
        {suggestedPrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-900 text-xs font-semibold rounded-xl border border-purple-200 shrink-0 transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Conversation Window */}
      <Card variant="default" className="flex-1 p-4 overflow-y-auto space-y-4 border-slate-200">
        {chatMessages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {/* Avatar */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 font-bold text-xs ${
                isUser ? 'bg-indigo-600' : 'bg-purple-600 shadow-sm'
              }`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              {/* Message Bubble */}
              <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                isUser 
                  ? 'bg-purple-600 text-white rounded-tr-none shadow-sm' 
                  : 'bg-purple-50/80 border border-purple-100 text-slate-800 rounded-tl-none shadow-xs'
              }`}>
                <div className="whitespace-pre-line font-normal">{msg.text}</div>
                <span className={`text-[10px] block mt-1.5 text-right ${isUser ? 'text-purple-200' : 'text-slate-400'}`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </Card>

      {/* Input Box */}
      <div className="mt-3 flex items-center gap-2 shrink-0">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything (e.g. 'How do I answer SQL JOIN questions in an interview?')..."
          className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-2xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm"
        />
        <Button
          variant="primary"
          size="md"
          onClick={() => handleSend()}
          disabled={!input.trim()}
          icon={<Send className="w-4 h-4" />}
        >
          Send
        </Button>
      </div>
    </div>
  );
};
