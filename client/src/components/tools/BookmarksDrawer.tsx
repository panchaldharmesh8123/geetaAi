import React, { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import { tts } from '../../services/ttsService';
import { Bookmark, X, Search, Trash2, Share2, Volume2, VolumeX, Copy, BookOpen } from 'lucide-react';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectShlokaPrompt: (prompt: string) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  onSelectShlokaPrompt
}) => {
  const { bookmarks, toggleBookmark, showToast, language } = useChat();
  const [search, setSearch] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredBookmarks = bookmarks.filter(b =>
    b.sanskrit.includes(search) ||
    b.translation.toLowerCase().includes(search.toLowerCase()) ||
    b.meaning.toLowerCase().includes(search.toLowerCase()) ||
    `chapter ${b.chapter}`.includes(search.toLowerCase()) ||
    `verse ${b.verse}`.includes(search.toLowerCase())
  );

  const handleSpeak = (b: any) => {
    if (speakingId === b.id) {
      tts.stop();
      setSpeakingId(null);
    } else {
      setSpeakingId(b.id);
      tts.speak(`${b.sanskrit}. Translation: ${b.translation}. Meaning: ${b.meaning}`, b.id, language);
    }
  };

  const handleCopy = (b: any) => {
    const text = `🕉️ Bhagavad Gita (Ch. ${b.chapter}, Verse ${b.verse})\n\n${b.sanskrit}\n\n${b.translation}\n\n${b.meaning}`;
    navigator.clipboard.writeText(text);
    showToast('Saved shloka copied to clipboard');
  };

  const handleShare = (b: any) => {
    const text = `🕉️ Sacred Verse from Bhagavad Gita (Ch. ${b.chapter}, Verse ${b.verse})\n\n${b.sanskrit}\n\n${b.translation}\n\n— Geeta AI: Spiritual Healing & Life Guide`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 animate-in fade-in"
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FDFBF7] shadow-2xl border-l border-amber-200/90 flex flex-col animate-in slide-in-from-right duration-300 text-vedic-navy">
        {/* Header */}
        <div className="p-5 border-b border-amber-200/80 bg-white/80 backdrop-blur-md flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-100 flex items-center justify-center text-rose-700">
              <Bookmark className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-base font-bold font-cinzel text-amber-950">
                Saved Shlokas Vault
              </h3>
              <p className="text-[10px] text-slate-500 font-medium">
                {bookmarks.length} Divine Verses Bookmarked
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

        {/* Search */}
        <div className="p-3 bg-[#FAF7F0] border-b border-amber-100">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search your bookmarked verses..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-amber-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredBookmarks.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-full bg-rose-50 flex items-center justify-center text-rose-400 text-xl">
                🔖
              </div>
              <p className="text-xs font-semibold text-slate-600">No Saved Shlokas Yet</p>
              <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
                While receiving spiritual guidance from Lord Krishna, click the bookmark icon on any shloka card to save it here.
              </p>
            </div>
          ) : (
            filteredBookmarks.map(b => (
              <div
                key={b.id}
                className="bg-white p-4 rounded-2xl border border-amber-200/80 shadow-xs space-y-2.5"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-amber-100">
                  <span className="text-[11px] font-bold text-amber-900 font-cinzel flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                    <span>Chapter {b.chapter}, Verse {b.verse}</span>
                  </span>
                  <button
                    onClick={() => toggleBookmark(b)}
                    className="text-slate-400 hover:text-red-600 p-1 rounded transition-colors"
                    title="Remove from bookmarks"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="font-sanskrit text-sm font-bold text-amber-950 leading-relaxed whitespace-pre-line text-center">
                  {b.sanskrit}
                </p>

                {b.translation && (
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {b.translation}
                  </p>
                )}

                {/* Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-amber-50">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleSpeak(b)}
                      className="p-1.5 text-slate-500 hover:text-amber-800 hover:bg-amber-50 rounded-lg text-xs flex items-center gap-1"
                      title="Read Aloud"
                    >
                      {speakingId === b.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleCopy(b)}
                      className="p-1.5 text-slate-500 hover:text-amber-800 hover:bg-amber-50 rounded-lg text-xs flex items-center gap-1"
                      title="Copy"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleShare(b)}
                      className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg text-xs flex items-center gap-1"
                      title="Share on WhatsApp"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onSelectShlokaPrompt(`Guide me on how to apply Bhagavad Gita Chapter ${b.chapter}, Verse ${b.verse} to my current dilemma.`);
                    }}
                    className="text-[11px] text-amber-700 hover:text-amber-900 font-semibold"
                  >
                    Ask in Chat →
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
