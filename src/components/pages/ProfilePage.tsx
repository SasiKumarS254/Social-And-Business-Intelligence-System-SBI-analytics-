import React, { useState } from 'react';
import { 
  User, Mail, Phone, MapPin, Building, ShieldCheck, Key, 
  Clock, CheckCircle, Copy, RefreshCw, Smartphone, 
  AlertCircle, Save, LogOut, Check, Sparkles, FileText, Activity 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const ProfilePage: React.FC = () => {
  const { user, updateUser, generateNewApiKey, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<'details' | 'security' | 'permissions' | 'activity'>('details');
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    role: user.role,
    department: user.department,
    phone: user.phone,
    location: user.location,
    bio: user.bio,
    twoFactorEnabled: user.twoFactorEnabled
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [pwData, setPwData] = useState({ current: '', next: '', confirm: '' });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formData);
    showToast('Profile information successfully saved & synchronized!');
  };

  const handleCopyKey = () => {
    navigator.clipboard.writeText(user.apiKey);
    setCopiedKey(true);
    showToast('API Key copied to clipboard!');
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pwData.current || !pwData.next) {
      alert('Please fill out all password fields.');
      return;
    }
    if (pwData.next !== pwData.confirm) {
      alert('New passwords do not match.');
      return;
    }
    setPwData({ current: '', next: '', confirm: '' });
    showToast('Security credentials updated successfully.');
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-2xl border border-slate-700 dark:border-slate-300 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <CheckCircle className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
          <span className="text-xs font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Profile Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-tr from-sky-600 via-sky-700 to-indigo-700 dark:from-slate-900 dark:via-sky-950 dark:to-indigo-950 text-white shadow-xl border border-sky-500/30 dark:border-sky-800/30 relative overflow-hidden transition-colors">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center space-x-5">
            <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${user.avatarColor} flex items-center justify-center text-white text-2xl font-black shadow-lg ring-4 ring-white/10 shrink-0`}>
              {user.avatarInitials}
            </div>
            <div>
              <div className="flex items-center space-x-2.5">
                <h1 className="text-2xl font-extrabold tracking-tight">{user.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-500/20 text-sky-300 border border-sky-400/30">
                  {user.role}
                </span>
              </div>
              <p className="text-xs text-sky-200/80 mt-1 flex items-center space-x-1.5">
                <Building className="w-3.5 h-3.5" />
                <span>{user.department}</span>
              </p>
              <div className="flex items-center space-x-4 text-[11px] text-slate-300 mt-2">
                <span className="flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>{user.email}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{user.location}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-3 self-start md:self-auto">
            <div className="text-right hidden sm:block">
              <span className="text-[11px] font-bold text-emerald-400 flex items-center space-x-1 justify-end">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Session Verified</span>
              </span>
              <span className="text-[10px] text-slate-400">Member since {user.joinedDate}</span>
            </div>

            <button
              onClick={logout}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 transition-all cursor-pointer shadow-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center space-x-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('details')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'details'
              ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>Account Information</span>
        </button>

        <button
          onClick={() => setActiveTab('security')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'security'
              ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Security & API Access</span>
        </button>

        <button
          onClick={() => setActiveTab('permissions')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'permissions'
              ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Key className="w-3.5 h-3.5" />
          <span>Permissions & Role Matrix</span>
        </button>

        <button
          onClick={() => setActiveTab('activity')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'activity'
              ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-200 dark:border-sky-800'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Audit Log</span>
        </button>
      </div>

      {/* Tab 1: Account Information */}
      {activeTab === 'details' && (
        <form onSubmit={handleSaveDetails} className="space-y-6">
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <User className="w-4 h-4 text-sky-500" />
              <span>Personal & Professional Credentials</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Official Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Designation / Role
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Location / Campus Office
                </label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Executive Bio & Specialization
              </label>
              <textarea
                rows={3}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-600 hover:bg-sky-700 shadow-md shadow-sky-500/20 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: Security & API Access */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          {/* API Key Management */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                  <Key className="w-4 h-4 text-sky-500" />
                  <span>REST API Key (Data Feeds & Telemetry)</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Use this token to query sentiment records and trigger automatic cleansing from external services.
                </p>
              </div>
              <button
                onClick={generateNewApiKey}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Roll Key</span>
              </button>
            </div>

            <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-200">
              <span className="flex-1 truncate">{user.apiKey}</span>
              <button
                onClick={handleCopyKey}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors"
                title="Copy Key"
              >
                {copiedKey ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Two-Factor Authentication */}
          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-2xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                  Two-Factor Authentication (2FA)
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Enforces hardware token or authenticator app approval on every login.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                updateUser({ twoFactorEnabled: !user.twoFactorEnabled });
                showToast(`Two-factor authentication ${!user.twoFactorEnabled ? 'activated' : 'disabled'}.`);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                user.twoFactorEnabled
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-sm shadow-emerald-500/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {user.twoFactorEnabled ? 'Enabled (Active)' : 'Disabled (Click to Enable)'}
            </button>
          </div>

          {/* Password Reset */}
          <form onSubmit={handleUpdatePassword} className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-sky-500" />
              <span>Change Security Password</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pwData.current}
                  onChange={(e) => setPwData({ ...pwData, current: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  New Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pwData.next}
                  onChange={(e) => setPwData({ ...pwData, next: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={pwData.confirm}
                  onChange={(e) => setPwData({ ...pwData, confirm: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Tab 3: Permissions Matrix */}
      {activeTab === 'permissions' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Platform Access Control Matrix
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Current role: <span className="font-semibold text-sky-600 dark:text-sky-400">{user.role}</span>
              </p>
            </div>
            <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 font-bold px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              Admin & Analyst Cleared
            </span>
          </div>

          <div className="space-y-3">
            {[
              { title: 'Data Cleaning & Preprocessing Pipeline', desc: 'Execute deduplication, text normalization, and noise audits', status: 'Full Control' },
              { title: 'NLP Text Mining & Sentiment Inference', desc: 'Run real-time VADER classification and TF-IDF extraction', status: 'Full Control' },
              { title: 'Web Mining & Clickstream Telemetry', desc: 'Inspect customer journey funnels, session heatmaps, and K-Means clusters', status: 'Full Control' },
              { title: 'Time-Series Trend Forecasting', desc: 'Project 3-month demand extrapolations and volatility bounds', status: 'Full Control' },
              { title: 'Business Report Exporting', desc: 'Download audited datasets in CSV and executive reports in JSON format', status: 'Full Control' },
              { title: 'User Role & System Preferences', desc: 'Modify algorithmic thresholds, API tokens, and platform parameters', status: 'Owner Level' }
            ].map((perm, pIdx) => (
              <div key={pIdx} className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white">{perm.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{perm.desc}</p>
                </div>
                <span className="text-xs font-bold text-teal-600 dark:text-teal-400 px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800/60">
                  {perm.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Audit Log */}
      {activeTab === 'activity' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Clock className="w-4 h-4 text-sky-500" />
            <span>Recent System Actions & Cryptographic Audit Trail</span>
          </h3>

          <div className="space-y-3">
            {[
              { action: 'Executed Full Data Cleansing Pipeline', time: '12 minutes ago', ip: '10.168.65.225', icon: Sparkles, color: 'text-teal-500 bg-teal-50 dark:bg-teal-950/50' },
              { action: 'Exported Cleaned Dataset (CSV Format)', time: '45 minutes ago', ip: '10.168.65.225', icon: FileText, color: 'text-sky-500 bg-sky-50 dark:bg-sky-950/50' },
              { action: 'Recalculated TF-IDF Word Clouds & N-grams', time: '2 hours ago', ip: '10.168.65.225', icon: Activity, color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/50' },
              { action: 'Updated VADER Polarity Threshold in Settings', time: 'Yesterday at 17:30', ip: '192.168.1.14', icon: ShieldCheck, color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/50' },
              { action: 'Generated 90-Day Trend Forecasting Projections', time: '2 days ago', ip: '192.168.1.14', icon: CheckCircle, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50' }
            ].map((log, lIdx) => {
              const LogIcon = log.icon;
              return (
                <div key={lIdx} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-xl ${log.color}`}>
                      <LogIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{log.action}</p>
                      <p className="text-[10px] text-slate-400">Origin IP: {log.ip}</p>
                    </div>
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">{log.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
