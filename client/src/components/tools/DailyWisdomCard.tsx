import React, { useState, useEffect } from 'react';
import { ShlokaItem } from '../../types';
import { api } from '../../services/api';
import { useChat } from '../../context/ChatContext';
import { tts } from '../../services/ttsService';
import { Sparkles, BookOpen, Volume2, VolumeX, Share2, Bookmark, X, Sun } from 'lucide-react';

interface DailyWisdomCardProps {
  isOpen: boolean;
  onClose: () => void;
  onAskGita: (prompt: string) => void;
}

export const DailyWisdomModal: React.FC<DailyWisdomCardProps> = ({
  isOpen,
  onClose,
  onAskGita
}) => {
  const { language, toggleBookmark, isShlokaBookmarked, showToast } = useChat();
  const [shloka, setShloka] = useState<ShlokaItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (isOpen) {
      async function loadDaily() {
        setIsLoading(true);
        try {
          const res = await api.getDailyWisdom();
          setShloka(res);
        } catch (err) {
          console.error('Failed to load daily shloka', err);
        } finally {
          setIsLoading(false);
        }
      }
      loadDaily();
    }
  }, [isOpen]);

  useEffect(() => {
    const unsubscribe = tts.subscribe((speaking, msgId) => {
      setIsSpeaking(speaking && msgId === 'daily-shloka');
    });
    return unsubscribe;
  }, []);

  if (!isOpen) return null;

  const translation = shloka ? shloka.translations[language] : '';
  const meaning = shloka ? shloka.meanings[language] : '';
  const isBookmarked = shloka ? isShlokaBookmarked(shloka.chapter, shloka.verse) : false;

  const handleSpeak = () => {
    if (!shloka) return;
    if (isSpeaking) {
      tts.stop();
    } else {
      const fullText = `${shloka.sanskrit}. Translation: ${translation}. Deep meaning: ${meaning}`;
      tts.speak(fullText, 'daily-shloka', language);
    }
  };

  const handleShare = () => {
    if (!shloka) return;
    const text = `🌅 Daily Blessed Shloka from Bhagavad Gita (Ch. ${shloka.chapter}, Verse ${shloka.verse})\n\n${shloka.sanskrit}\n\n${translation}\n\n— Geeta AI: Spiritual Healing & Life Guide`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleBookmark = () => {
    if (!shloka) return;
    toggleBookmark({
      chapter: shloka.chapter,
      verse: shloka.verse,
      sanskrit: shloka.sanskrit,
      transliteration: shloka.transliteration,
      translation,
      meaning
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#FDFBF7] rounded-3xl shadow-2xl border border-amber-200/90 overflow-hidden text-vedic-navy my-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-500 to-amber-600 p-6 text-white text-center relative overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-md mb-2 shadow-inner border border-white/30">
            <Sun className="w-6 h-6 text-amber-100 animate-pulse-subtle" />
          </div>

          <h3 className="text-xl font-bold font-cinzel tracking-wide text-white">
            Daily Blessed Shloka & Wisdom
          </h3>
          <p className="text-xs text-amber-100 font-medium mt-0.5">
            Your sacred morning reflection from Lord Krishna
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {isLoading || !shloka ? (
            <div className="py-12 text-center text-xs text-slate-400 italic">
              Loading today's divine verse...
            </div>
          ) : (
            <>
              {/* Badge */}
              <div className="flex items-center justify-between pb-2 border-b border-amber-200/60">
                <span className="text-xs font-bold text-amber-900 font-cinzel tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-700" />
                  <span>Bhagavad Gita • Chapter {shloka.chapter}, Verse {shloka.verse}</span>
                </span>
                <span className="text-[11px] text-slate-500 italic">
                  {shloka.chapterTitle.english}
                </span>
              </div>

              {/* Sanskrit in Devanagari */}
              <div className="bg-gradient-to-br from-amber-50/70 to-orange-50/40 p-5 rounded-2xl border border-amber-200/80 text-center space-y-2">
                <p className="font-sanskrit text-lg sm:text-xl font-bold text-amber-950 leading-relaxed whitespace-pre-line">
                  {shloka.sanskrit}
                </p>
                <p className="text-xs text-slate-500 italic font-serif">
                  {shloka.transliteration}
                </p>
              </div>

              {/* Translation */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 font-cinzel">
                  Divine Translation
                </h4>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                  {translation}
                </p>
              </div>

              {/* Meaning */}
              <div className="space-y-1 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 font-cinzel flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Spiritual Context & Reflection</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {meaning}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t border-amber-200/70">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handleSpeak}
                    className={`py-2 px-3 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                      isSpeaking ? 'bg-amber-600 text-white' : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                  </button>

                  <button
                    onClick={handleShare}
                    className="py-2 px-3 rounded-xl text-xs font-medium bg-emerald-100 text-emerald-900 hover:bg-emerald-200 flex items-center gap-1.5 transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={handleBookmark}
                    className={`py-2 px-3 rounded-xl text-xs font-medium flex items-center gap-1.5 transition-all ${
                      isBookmarked ? 'bg-rose-100 text-rose-900 font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-rose-700' : ''}`} />
                    <span>{isBookmarked ? 'Saved' : 'Save'}</span>
                  </button>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onAskGita(`Explain Bhagavad Gita Chapter ${shloka.chapter} Verse ${shloka.verse} in deep practical detail for my life.`);
                  }}
                  className="py-2 px-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 text-white rounded-xl text-xs font-semibold shadow-xs transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask Krishna More</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
