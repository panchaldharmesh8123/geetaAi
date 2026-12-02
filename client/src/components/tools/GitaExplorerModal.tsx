import React, { useState, useEffect } from 'react';
import { ChapterSummary } from '../../types';
import { api } from '../../services/api';
import { useChat } from '../../context/ChatContext';
import { BookOpen, Search, X, Sparkles, ChevronRight, ArrowRight } from 'lucide-react';

interface GitaExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectChapterPrompt: (prompt: string) => void;
}

export const GitaExplorerModal: React.FC<GitaExplorerModalProps> = ({
  isOpen,
  onClose,
  onSelectChapterPrompt
}) => {
  const { language } = useChat();
  const [chapters, setChapters] = useState<ChapterSummary[]>([]);
  const [search, setSearch] = useState('');
  const [selectedChapter, setSelectedChapter] = useState<ChapterSummary | null>(null);

  useEffect(() => {
    if (isOpen) {
      async function loadChapters() {
        try {
          const res = await api.getChapters();
          setChapters(res);
          if (res.length > 0) setSelectedChapter(res[0]);
        } catch (err) {
          console.error('Failed to load chapters', err);
        }
      }
      loadChapters();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredChapters = chapters.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.sanskritName.includes(search) ||
    c.englishTitle.toLowerCase().includes(search.toLowerCase())
  );

  const handleAskAboutChapter = (chap: ChapterSummary) => {
    const prompt = `Please provide a deep spiritual summary of Bhagavad Gita Chapter ${chap.chapter}: ${chap.name} (${chap.sanskritName}) and explain how its key lessons can relieve my current life stress.`;
    onSelectChapterPrompt(prompt);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#FDFBF7] rounded-3xl shadow-2xl border border-amber-200/90 overflow-hidden text-vedic-navy flex flex-col my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-700 via-teal-600 to-amber-700 p-6 text-white text-center relative shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md mb-2 shadow-inner border border-white/30">
            <BookOpen className="w-6 h-6 text-teal-100" />
          </div>

          <h3 className="text-xl font-bold font-cinzel tracking-wide text-white">
            Srimad Bhagavad Gita 18 Chapters Library
          </h3>
          <p className="text-xs text-teal-100 font-medium mt-0.5">
            Explore the 18 yogas of timeless spiritual wisdom & self-realization
          </p>
        </div>

        {/* Search */}
        <div className="p-3 bg-white border-b border-amber-100 shrink-0">
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search chapters by name or theme..."
              className="w-full pl-9 pr-4 py-1.5 text-xs bg-slate-50 border border-amber-200/80 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
          </div>
        </div>

        {/* Body Split View */}
        <div className="flex-1 overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-0">
          {/* Chapter List (5 cols) */}
          <div className="md:col-span-5 border-r border-amber-100 overflow-y-auto p-3 space-y-1.5 max-h-60 md:max-h-full">
            {filteredChapters.map(chap => {
              const isSelected = selectedChapter?.chapter === chap.chapter;
              return (
                <div
                  key={chap.chapter}
                  onClick={() => setSelectedChapter(chap)}
                  className={`p-3 rounded-xl cursor-pointer transition-all flex items-center justify-between text-xs ${
                    isSelected
                      ? 'bg-amber-100/90 font-semibold text-amber-950 border border-amber-300 shadow-xs'
                      : 'hover:bg-amber-50 text-slate-700 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-amber-600/15 text-amber-900 flex items-center justify-center font-bold text-[10px] shrink-0">
                      {chap.chapter}
                    </span>
                    <div className="truncate">
                      <p className="truncate font-semibold">{chap.name}</p>
                      <p className="text-[10px] text-amber-800 font-sanskrit">{chap.sanskritName}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </div>
              );
            })}
          </div>

          {/* Chapter Detail (7 cols) */}
          <div className="md:col-span-7 overflow-y-auto p-6 space-y-4 bg-white/50">
            {selectedChapter ? (
              <div className="space-y-4">
                <div className="pb-3 border-b border-amber-200/70">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                      Chapter {selectedChapter.chapter} of 18
                    </span>
                    <span className="text-xs text-slate-500">
                      {selectedChapter.versesCount} Verses
                    </span>
                  </div>
                  <h4 className="text-lg font-bold font-cinzel text-amber-950 mt-1">
                    {selectedChapter.name}
                  </h4>
                  <p className="text-xs text-amber-800 font-sanskrit font-semibold">
                    {selectedChapter.sanskritName} • {selectedChapter.englishTitle}
                  </p>
                </div>

                <div className="space-y-2">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-cinzel flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Essence & Summary (अध्याय सार)</span>
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
                    {selectedChapter.summary[language]}
                  </p>
                </div>

                <div className="pt-3 flex justify-end">
                  <button
                    onClick={() => handleAskAboutChapter(selectedChapter)}
                    className="py-2.5 px-4 bg-gradient-to-r from-teal-700 to-amber-600 hover:from-teal-800 hover:to-amber-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all flex items-center gap-2"
                  >
                    <span>Receive Chapter {selectedChapter.chapter} Guidance</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400 italic">
                Select a chapter to read its divine essence
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
