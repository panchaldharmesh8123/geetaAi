import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { Settings, X, Key, User, Globe, Sparkles, Check, Shield } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuth();
  const { customApiKey, setCustomApiKey, showToast, language, setLanguage } = useChat();

  const [apiKeyInput, setApiKeyInput] = useState(customApiKey);
  const [nameInput, setNameInput] = useState(user?.name || '');
  const [goalInput, setGoalInput] = useState(user?.spiritualGoal || 'Inner Peace & Mental Calm');
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      setCustomApiKey(apiKeyInput.trim());
      await updateProfile({
        name: nameInput.trim() || 'Devotee',
        spiritualGoal: goalInput,
        preferredLanguage: language
      });
      showToast('Settings and profile updated successfully');
      onClose();
    } catch (err: any) {
      showToast(err.message || 'Failed to update settings', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#FDFBF7] rounded-3xl shadow-2xl border border-amber-200/90 overflow-hidden text-vedic-navy my-8">
        {/* Header */}
        <div className="p-5 border-b border-amber-200/80 bg-white/80 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 flex items-center justify-center text-amber-800">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-cinzel text-amber-950">
                Spiritual Settings & Preferences
              </h3>
              <p className="text-[10px] text-slate-500 font-medium">
                Customize your Geeta AI experience
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-amber-100/50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="p-6 space-y-4">
          {/* User Profile */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-cinzel flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-amber-700" />
              <span>Personal Profile</span>
            </h4>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                value={nameInput}
                onChange={e => setNameInput(e.target.value)}
                placeholder="Devotee"
                className="w-full px-3.5 py-2 text-xs bg-white border border-amber-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Spiritual Goal</label>
              <input
                type="text"
                value={goalInput}
                onChange={e => setGoalInput(e.target.value)}
                placeholder="e.g. Relief from Anxiety & Overthinking"
                className="w-full px-3.5 py-2 text-xs bg-white border border-amber-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Language Selection */}
          <div className="space-y-2 pt-2 border-t border-amber-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-cinzel flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-amber-700" />
              <span>Gita Response Language</span>
            </h4>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`py-2 text-xs rounded-xl font-medium border transition-all ${
                  language === 'en' ? 'bg-amber-600 text-white border-amber-700' : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`py-2 text-xs rounded-xl font-medium border transition-all ${
                  language === 'hi' ? 'bg-amber-600 text-white border-amber-700' : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                हिन्दी (Hindi)
              </button>
              <button
                type="button"
                onClick={() => setLanguage('gu')}
                className={`py-2 text-xs rounded-xl font-medium border transition-all ${
                  language === 'gu' ? 'bg-amber-600 text-white border-amber-700' : 'bg-white border-amber-200 text-slate-700 hover:bg-amber-50'
                }`}
              >
                ગુજરાતી (Gujarati)
              </button>
            </div>
          </div>

          {/* Google Gemini API Key (Optional) */}
          <div className="space-y-2 pt-2 border-t border-amber-100">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-cinzel flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-amber-700" />
                <span>Google Gemini API Key (Optional)</span>
              </h4>
              <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                Active Fallback Built-in
              </span>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              Geeta AI has an integrated authentic Bhagavad Gita wisdom engine with hundreds of verses. If you want direct live Gemini 1.5 streaming model inference, paste your Gemini API key below:
            </p>

            <input
              type="password"
              value={apiKeyInput}
              onChange={e => setApiKeyInput(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-3.5 py-2 text-xs font-mono bg-white border border-amber-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>

          {/* Submit */}
          <div className="pt-4 border-t border-amber-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-slate-600 hover:text-slate-800 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="py-2 px-5 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Saving...' : 'Save Preferences'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
