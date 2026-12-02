import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';
import { useAudio } from '../../context/AudioContext';
import { Menu, Sparkles, BookOpen, Bookmark, HeartHandshake, Settings, Volume2, VolumeX } from 'lucide-react';

interface NavbarProps {
  onToggleSidebar: () => void;
  onOpenGitaExplorer: () => void;
  onOpenMoodAlleviator: () => void;
  onOpenBookmarks: () => void;
  onOpenSettings: () => void;
  onOpenDailyWisdom: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onToggleSidebar,
  onOpenGitaExplorer,
  onOpenMoodAlleviator,
  onOpenBookmarks,
  onOpenSettings,
  onOpenDailyWisdom
}) => {
  const { user } = useAuth();
  const { bookmarks } = useChat();
  const { isPlaying, togglePlay } = useAudio();

  return (
    <header className="sticky top-0 z-20 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-amber-200/80 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left: Mobile Toggle & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-2 -ml-1 text-slate-700 hover:text-amber-800 hover:bg-amber-100/60 rounded-xl transition-colors lg:hidden"
            title="Open Conversations Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xl">🪷</span>
            <div className="flex flex-col">
              <span className="text-sm font-bold font-cinzel tracking-wider text-amber-950 leading-tight">
                Geeta AI
              </span>
              <span className="text-[9px] text-amber-800/80 font-medium hidden sm:inline">
                Spiritual Healing & Life Guide
              </span>
            </div>
          </div>
        </div>

        {/* Center / Right: Quick Navigation Tools */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Mood Alleviator */}
          <button
            onClick={onOpenMoodAlleviator}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 rounded-xl text-xs font-semibold border border-amber-300/60 transition-colors shadow-2xs"
            title="Spiritual Mood Relief"
          >
            <HeartHandshake className="w-3.5 h-3.5 text-amber-700" />
            <span className="hidden sm:inline">Mood Relief</span>
          </button>

          {/* 18 Chapters Explorer */}
          <button
            onClick={onOpenGitaExplorer}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-teal-500/10 hover:bg-teal-500/20 text-teal-900 rounded-xl text-xs font-semibold border border-teal-300/60 transition-colors shadow-2xs"
            title="Bhagavad Gita 18 Chapters Library"
          >
            <BookOpen className="w-3.5 h-3.5 text-teal-700" />
            <span className="hidden md:inline">18 Chapters</span>
          </button>

          {/* Daily Wisdom */}
          <button
            onClick={onOpenDailyWisdom}
            className="flex items-center gap-1.5 py-1.5 px-3 bg-orange-500/10 hover:bg-orange-500/20 text-orange-900 rounded-xl text-xs font-semibold border border-orange-300/60 transition-colors shadow-2xs"
            title="Daily Blessed Shloka"
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-700" />
            <span className="hidden md:inline">Daily Shloka</span>
          </button>

          {/* Bookmarks */}
          <button
            onClick={onOpenBookmarks}
            className="relative p-2 text-slate-600 hover:text-amber-800 hover:bg-amber-100/60 rounded-xl transition-colors"
            title="Saved Shlokas"
          >
            <Bookmark className="w-4 h-4 text-rose-700" />
            {bookmarks.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-xs">
                {bookmarks.length}
              </span>
            )}
          </button>

          {/* Quick Audio Play Button */}
          <button
            onClick={togglePlay}
            className={`p-2 rounded-xl transition-all ${
              isPlaying ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-amber-100/60'
            }`}
            title={isPlaying ? 'Pause Ambient Flute' : 'Play Ambient Flute'}
          >
            {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Settings */}
          <button
            onClick={onOpenSettings}
            className="p-2 text-slate-600 hover:text-amber-800 hover:bg-amber-100/60 rounded-xl transition-colors"
            title="Settings & Profile"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
