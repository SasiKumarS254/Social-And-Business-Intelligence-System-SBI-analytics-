import React, { useState } from 'react';
import { 
  Sparkles, Lock, Mail, Eye, EyeOff, ShieldCheck, 
  ArrowRight, CheckCircle2, UserCheck, KeyRound, Building2
} from 'lucide-react';
import { useAuth, PRESET_USERS } from '../../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login, loginWithPreset } = useAuth();
  const [email, setEmail] = useState('j.davis@sbianalytics.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      login(email);
      setIsLoading(false);
    }, 450);
  };

  const handleSelectPreset = (userId: string) => {
    setIsLoading(true);
    setTimeout(() => {
      loginWithPreset(userId);
      setIsLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-slate-100 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        {/* Brand Icon & Heading */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-500 via-teal-400 to-indigo-500 shadow-xl shadow-sky-500/25 mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white">
          SBI Analytics
        </h1>
        <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mt-1">
          Social & Business Intelligence Platform
        </p>
        <p className="mt-2 text-xs text-slate-400 max-w-sm mx-auto">
          Sign in to access text mining, web clickstream mining & predictive trend intelligence.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="bg-slate-900/90 backdrop-blur-xl py-8 px-6 sm:px-10 shadow-2xl rounded-3xl border border-slate-800">
          
          {/* Quick Demo One-Click Login Roles */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1">
                <UserCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>Instant Demo Access</span>
              </span>
              <span className="text-[10px] bg-teal-950/80 text-teal-300 font-semibold px-2 py-0.5 rounded-full border border-teal-800/60">
                1-Click Sign In
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {PRESET_USERS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset.id)}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 hover:border-sky-500/60 transition-all text-left group"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${preset.avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-xs shrink-0`}>
                      {preset.avatarInitials}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors flex items-center space-x-1.5">
                        <span>{preset.name}</span>
                        {preset.id === 'user_1' && (
                          <span className="text-[9px] bg-sky-950 text-sky-400 px-1.5 py-0.2 rounded font-medium border border-sky-800">Default</span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {preset.role}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 transition-transform group-hover:translate-x-0.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-800" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-slate-900 text-slate-500 font-medium uppercase tracking-wider text-[10px]">
                Or Sign In with Credentials
              </span>
            </div>
          </div>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800/60 text-xs text-rose-300">
              {errorMsg}
            </div>
          )}

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Work Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="analyst@enterprise.com"
                  className="block w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-medium text-slate-300">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => alert('Demo Credentials: Any password or 1-click preset logins above can be used.')}
                  className="text-[11px] font-medium text-sky-400 hover:text-sky-300 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="block w-full pl-9 pr-10 py-2 text-xs rounded-xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-sky-600 focus:ring-sky-500"
                />
                <span className="text-xs text-slate-400">Remember session for 30 days</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 shadow-lg shadow-sky-500/25 transition-all cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <span>Authenticating Secure Session...</span>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Enterprise compliance badges */}
          <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-around text-[10px] text-slate-500 font-medium">
            <span className="flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              <span>TLS 1.3 / AES-256</span>
            </span>
            <span className="flex items-center space-x-1">
              <KeyRound className="w-3.5 h-3.5 text-sky-400" />
              <span>SOC2 Type II</span>
            </span>
            <span className="flex items-center space-x-1">
              <Building2 className="w-3.5 h-3.5 text-purple-400" />
              <span>Enterprise SSO</span>
            </span>
          </div>
        </div>

        {/* Footer info */}
        <p className="text-center text-[11px] text-slate-500 mt-6">
          SBI Analytics v2.4 Enterprise Edition &bull; High-Dimensional Data Mining & Intelligence Suite
        </p>
      </div>
    </div>
  );
};
