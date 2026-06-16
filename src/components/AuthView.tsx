import React, { useState } from 'react';
import { Mail, Lock, User, Sparkles, LogIn, UserPlus } from 'lucide-react';
import { ActivePage } from '../types';

interface AuthViewProps {
  initialMode: 'LOGIN' | 'SIGNUP';
  onLoginSuccess: (email: string) => void;
  setActivePage: (page: ActivePage) => void;
}

export default function AuthView({
  initialMode,
  onLoginSuccess,
  setActivePage
}: AuthViewProps) {
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAuthentication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (mode === 'SIGNUP' && !name)) {
      setErrorMessage('Please fill out all credentials.');
      return;
    }

    if (password.length < 5) {
      setErrorMessage('Password must be at least 5 characters long.');
      return;
    }

    // Success simulation
    setErrorMessage('');
    onLoginSuccess(email);
    // Redirect to home
    setActivePage('HOME');
  };

  return (
    <div className="max-w-md mx-auto py-16 px-4" id="auth-panel-root">
      
      <div className="bg-brand-cream border border-gray-150 p-6 md:p-8 rounded-2xl space-y-6 shadow-3xs hover:shadow-xs transition duration-300 relative overflow-hidden" id="auth-box">
        {/* Soft decorative visual light on bottom */}
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-brand-soft-pink/40 rounded-full filter blur-xl opacity-70 pointer-events-none" />

        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1 bg-brand-soft-pink/30 border border-brand-pink/20 text-brand-pink px-3 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase mb-1">
            <Sparkles className="w-3 h-3 text-brand-gold" />
            <span>Gifts You Remember Member Club</span>
          </div>
          
          <h1 className="font-display text-2xl font-black text-brand-dark">
            {mode === 'LOGIN' ? 'Welcome Back!' : 'Create Your Account'}
          </h1>
          <p className="text-xs text-gray-400 font-semibold leading-relaxed">
            {mode === 'LOGIN' 
              ? 'Sign in to access your saved custom sentiments, check order dispatch schedules, or configure checkout info.' 
              : 'Join our member club to save 10% on your first keepsake order and get early Mother’s Day alerts.'
            }
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-gray-150 text-xs font-bold uppercase tracking-wider text-center" id="auth-mode-switch">
          <button
            onClick={() => { setMode('LOGIN'); setErrorMessage(''); }}
            className={`w-1/2 pb-3 border-b-2 cursor-pointer transition ${
              mode === 'LOGIN' 
                ? 'border-brand-pink text-brand-dark' 
                : 'border-transparent text-gray-400 hover:text-gray-500'
            }`}
          >
            Log In
          </button>
          <button
            onClick={() => { setMode('SIGNUP'); setErrorMessage(''); }}
            className={`w-1/2 pb-3 border-b-2 cursor-pointer transition ${
              mode === 'SIGNUP' 
                ? 'border-brand-pink text-brand-dark' 
                : 'border-transparent text-gray-400 hover:text-gray-500'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="bg-rose-50 text-rose-800 border border-rose-250 p-2.5 rounded-lg text-xs font-semibold leading-tight text-center">
            ⚠️ {errorMessage}
          </div>
        )}

        {/* Fields form */}
        <form onSubmit={handleAuthentication} className="space-y-4" id="auth-form-body">
          {mode === 'SIGNUP' && (
            <div className="space-y-1">
              <label className="text-[10px] uppercase font-bold text-gray-400">Your Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full text-xs pl-8 pr-3 py-2.5 bg-white border border-gray-200 focus:outline-brand-pink text-gray-750 font-semibold rounded-lg shadow-3xs"
                  placeholder="John Doe"
                />
                <User className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2.5 bg-white border border-gray-200 focus:outline-brand-pink text-gray-750 font-semibold rounded-lg shadow-3xs"
                placeholder="john@example.com"
              />
              <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold text-gray-400">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2.5 bg-white border border-gray-200 focus:outline-brand-pink text-gray-750 font-semibold rounded-lg shadow-3xs"
                placeholder="••••••"
              />
              <Lock className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-pink hover:bg-brand-pink-hover text-white font-semibold text-xs tracking-widest uppercase py-3 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition shadow-sm mt-6"
            id="auth-submit-btn"
          >
            {mode === 'LOGIN' ? (
              <>
                <LogIn className="w-3.5 h-3.5" />
                <span>Log In Securely</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Sign Up and Save</span>
              </>
            )}
          </button>
        </form>

        {/* Alternate link option */}
        <div className="text-center pt-2">
          {mode === 'LOGIN' ? (
            <p className="text-[11px] text-gray-400 font-medium">
              Don't have an account?{' '}
              <button onClick={() => setMode('SIGNUP')} className="text-brand-pink hover:underline font-bold cursor-pointer">
                Create one now
              </button>
            </p>
          ) : (
            <p className="text-[11px] text-gray-400 font-medium">
              Already have an account?{' '}
              <button onClick={() => setMode('LOGIN')} className="text-brand-pink hover:underline font-bold cursor-pointer">
                Log in instead
              </button>
            </p>
          )}
        </div>

      </div>

    </div>
  );
}
