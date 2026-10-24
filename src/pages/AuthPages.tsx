import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Sparkles, Mail, Lock, User, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AuthPagesProps {
  mode: 'login' | 'signup';
}

export const AuthPages: React.FC<AuthPagesProps> = ({ mode }) => {
  const { navigateTo, setIsAuthenticated, setUserProfile } = useApp();
  const [email, setEmail] = useState(mode === 'login' ? 'alex.johnson@student.edu' : '');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Alex Johnson');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuthenticated(true);
    if (mode === 'signup') {
      setUserProfile(prev => ({ ...prev, name: name || 'Alex Johnson', email: email || 'alex.johnson@student.edu' }));
      navigateTo('onboarding');
    } else {
      navigateTo('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div 
            onClick={() => navigateTo('landing')}
            className="inline-flex items-center gap-2 cursor-pointer mb-3"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-600 flex items-center justify-center text-white font-bold shadow-md">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold text-slate-800 tracking-tight">
              CareerBridge <span className="text-purple-600">AI</span>
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {mode === 'login' ? 'Welcome Back 👋' : 'Create Your Account'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {mode === 'login' 
              ? 'Access your career recommendations and roadmap' 
              : 'Join thousands of students building their career bridge'}
          </p>
        </div>

        <Card variant="default" className="p-8 border-purple-100 shadow-pastel-lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Johnson"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Student Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@university.edu"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              {mode === 'login' ? 'Sign In to Dashboard' : 'Continue to Onboarding'}
            </Button>
          </form>

          {/* Quick Demo Fill button */}
          <div className="mt-6 pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                setName('Alex Johnson');
                setEmail('alex.johnson@student.edu');
                setPassword('demo1234');
              }}
              className="w-full py-1.5 px-3 bg-purple-50 text-purple-700 text-xs font-semibold rounded-xl border border-purple-100 hover:bg-purple-100 transition-colors flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Fill Demo Student Credentials (Alex Johnson)</span>
            </button>
          </div>

          <div className="mt-4 text-center">
            {mode === 'login' ? (
              <p className="text-xs text-slate-500">
                Don't have an account?{' '}
                <button onClick={() => navigateTo('signup')} className="font-bold text-purple-600 hover:underline">
                  Sign Up Free
                </button>
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                Already have an account?{' '}
                <button onClick={() => navigateTo('login')} className="font-bold text-purple-600 hover:underline">
                  Log In
                </button>
              </p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};
