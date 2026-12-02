import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { Sparkles, Heart, Shield, ArrowRight, Lock, Mail, User as UserIcon, HelpCircle, Compass } from 'lucide-react';

export const AuthModal: React.FC = () => {
  const { login, register, guestLogin, forgotPassword } = useAuth();
  const { showToast } = useChat();

  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [preferredLang, setPreferredLang] = useState<'en' | 'hi' | 'gu'>('en');
  const [spiritualGoal, setSpiritualGoal] = useState('Inner Peace & Mental Calm');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotSubmitted, setForgotSubmitted] = useState(false);
  const [newPassword, setNewPassword] = useState('');

  const spiritualGoals = [
    'Relief from Anxiety & Worry',
    'Overcoming Overthinking & Mental Restlessness',
    'Career, Work & Purpose Dilemma',
    'Healing Heartbreak & Detachment',
    'Inner Peace, Meditation & Equanimity',
    'Anger Management & Emotional Balance'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (mode === 'signin') {
        await login({ email, password });
        showToast('🕉️ Welcome back to Lord Krishna\'s refuge.');
      } else if (mode === 'signup') {
        await register({
          email,
          password,
          name: name || 'Devotee',
          preferredLanguage: preferredLang,
          spiritualGoal
        });
        showToast('🌸 Blessed journey! Your sacred profile is ready.');
      } else if (mode === 'forgot') {
        const msg = await forgotPassword({ email, newPassword });
        setForgotSubmitted(true);
        showToast(msg || 'Password updated successfully!');
        setMode('signin');
      }
    } catch (err: any) {
      showToast(err.message || 'Authentication failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGuestAccess = async () => {
    setIsSubmitting(true);
    try {
      await guestLogin(preferredLang, spiritualGoal);
      showToast('🪷 Welcome Seeker! Entered in Instant Guest Mode.');
    } catch (err: any) {
      showToast(err.message || 'Failed to enter guest mode', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FDFBF7] rounded-3xl shadow-2xl border border-amber-200/90 overflow-hidden text-vedic-navy animate-in fade-in zoom-in-95 duration-300 my-8">
        {/* Top Decorative Banner */}
        <div className="relative bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 p-6 text-white text-center overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
          
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/15 backdrop-blur-md mb-2 shadow-inner border border-white/25">
            <span className="text-3xl">🪷</span>
          </div>

          <h2 className="text-2xl font-bold font-cinzel tracking-wide text-amber-50">
            Geeta AI
          </h2>
          <p className="text-xs text-amber-100 font-medium mt-1">
            Spiritual Healing & Life Guide • श्रीमद्भगवद्गीता
          </p>

          <p className="text-[11px] text-amber-200/90 italic mt-2.5 max-w-xs mx-auto">
            "Whenever you are burdened with sorrow or doubt, come to My wisdom and find lasting stillness."
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {/* Tabs */}
          {mode !== 'forgot' && (
            <div className="flex bg-amber-100/60 p-1 rounded-xl mb-6 border border-amber-200/60">
              <button
                type="button"
                onClick={() => setMode('signin')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  mode === 'signin'
                    ? 'bg-white text-amber-900 shadow-sm'
                    : 'text-amber-800/70 hover:text-amber-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('signup')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  mode === 'signup'
                    ? 'bg-white text-amber-900 shadow-sm'
                    : 'text-amber-800/70 hover:text-amber-900'
                }`}
              >
                Create Account
              </button>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Arjun / Radhika"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-amber-200/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="seeker@peace.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-amber-200/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-semibold text-slate-700">Password</label>
                  {mode === 'signin' && (
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-[11px] text-amber-700 hover:text-amber-800 font-medium hover:underline"
                    >
                      Forgot?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-amber-200/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>
            )}

            {mode === 'forgot' && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Enter New Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="New password (min 6 characters)"
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-amber-200/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  />
                </div>
              </div>
            )}

            {/* Language & Spiritual Goal (For Signup) */}
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Preferred Gita Language (भाषा / ભાષા)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPreferredLang('en')}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                        preferredLang === 'en'
                          ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                          : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredLang('hi')}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                        preferredLang === 'hi'
                          ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                          : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      हिन्दी (Hindi)
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreferredLang('gu')}
                      className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                        preferredLang === 'gu'
                          ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                          : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      ગુજરાતી (Gujarati)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Primary Spiritual Goal
                  </label>
                  <select
                    value={spiritualGoal}
                    onChange={e => setSpiritualGoal(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-amber-200/80 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                  >
                    {spiritualGoals.map((g, i) => (
                      <option key={i} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
              </>
            )}

            {/* Primary Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-4 bg-gradient-to-r from-amber-600 to-amber-500 text-white font-semibold rounded-xl text-sm shadow-md hover:shadow-lg hover:from-amber-700 hover:to-amber-600 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Entering Sanctuary...</span>
              ) : mode === 'signin' ? (
                <>
                  <span>Sign In to Your Sanctuary</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : mode === 'signup' ? (
                <>
                  <span>Begin Spiritual Guidance</span>
                  <Sparkles className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Reset & Save Password</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => setMode('signin')}
                className="w-full text-center text-xs text-slate-600 hover:text-amber-800 py-1"
              >
                Back to Sign In
              </button>
            )}
          </form>

          {/* Divider */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-amber-200/70"></div>
            <span className="flex-shrink mx-3 text-[11px] text-slate-400 uppercase tracking-wider font-medium">
              or instant access
            </span>
            <div className="flex-grow border-t border-amber-200/70"></div>
          </div>

          {/* Quick Guest Access Mode */}
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleGuestAccess}
            className="w-full py-2.5 px-4 bg-amber-50/80 hover:bg-amber-100/80 border border-amber-300/80 text-amber-900 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span>🪈</span>
            <span>Enter as Guest Seeker (Instant 1-Click Access)</span>
          </button>

          <p className="text-[10px] text-center text-slate-400 mt-4">
            Protected by SSL encryption. All reflections & bookmarked shlokas are stored securely.
          </p>
        </div>
      </div>
    </div>
  );
};
