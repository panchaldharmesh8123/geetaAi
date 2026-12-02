import React, { useState, useEffect } from 'react';
import { ChatMessage } from '../../types';
import { useChat } from '../../context/ChatContext';
import { tts } from '../../services/ttsService';
import { 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  Share2, 
  Bookmark, 
  Edit3, 
  RotateCw, 
  Sparkles, 
  BookOpen, 
  Heart, 
  CheckCircle,
  X
} from 'lucide-react';

interface ChatMessageItemProps {
  message: ChatMessage;
  onEditSubmit: (messageId: string, newContent: string) => Promise<void>;
  onRegenerate: () => Promise<void>;
}

export const ChatMessageItem: React.FC<ChatMessageItemProps> = ({
  message,
  onEditSubmit,
  onRegenerate
}) => {
  const { toggleBookmark, isShlokaBookmarked, showToast, language } = useChat();
  
  const isUser = message.sender === 'user';
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(message.content);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Subscribe to TTS state
  useEffect(() => {
    const unsubscribe = tts.subscribe((speaking, msgId) => {
      setIsSpeaking(speaking && msgId === message.id);
    });
    return unsubscribe;
  }, [message.id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    showToast('Guidance copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      tts.stop();
    } else {
      tts.speak(message.content, message.id, message.language || language);
    }
  };

  const handleWhatsAppShare = () => {
    const title = message.shloka 
      ? `🕉️ Bhagavad Gita Ch. ${message.shloka.chapter}, Verse ${message.shloka.verse}` 
      : '🕊️ Divine Guidance from Geeta AI';
    const text = `${title}\n\n${message.content}\n\n— Shared via Geeta AI: Spiritual Healing & Life Guide`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const handleBookmarkToggle = () => {
    if (message.shloka) {
      toggleBookmark(message.shloka);
    } else {
      showToast('No specific shloka attached to bookmark', 'info');
    }
  };

  const handleSaveEdit = async () => {
    if (editText.trim() && editText.trim() !== message.content) {
      await onEditSubmit(message.id, editText.trim());
    }
    setIsEditing(false);
  };

  const bookmarked = message.shloka 
    ? isShlokaBookmarked(message.shloka.chapter, message.shloka.verse) 
    : false;

  // USER MESSAGE VIEW
  if (isUser) {
    return (
      <div className="flex justify-end my-4 group">
        <div className="max-w-[85%] sm:max-w-[75%]">
          {isEditing ? (
            <div className="bg-white p-3.5 rounded-2xl shadow-md border border-amber-300 transition-all">
              <textarea
                value={editText}
                onChange={e => setEditText(e.target.value)}
                rows={3}
                className="w-full text-xs sm:text-sm text-slate-800 focus:outline-none resize-none bg-transparent"
                placeholder="Edit your question for Lord Krishna..."
              />
              <div className="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => { setIsEditing(false); setEditText(message.content); }}
                  className="px-2.5 py-1 text-xs text-slate-500 hover:text-slate-700 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  className="px-3.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all flex items-center gap-1"
                >
                  <Check className="w-3 h-3" />
                  <span>Update & Regenerate</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="relative">
              <div className="bg-gradient-to-tr from-amber-600 to-amber-500 text-white px-4 py-3 rounded-2xl rounded-tr-sm shadow-sm text-xs sm:text-sm font-normal leading-relaxed">
                {message.content}
              </div>

              {/* Edit button on hover */}
              <button
                onClick={() => setIsEditing(true)}
                className="opacity-0 group-hover:opacity-100 transition-opacity absolute -left-7 top-2 p-1 text-slate-400 hover:text-amber-700 rounded-md hover:bg-amber-100/50"
                title="Edit message (Gemini style)"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ASSISTANT MESSAGE VIEW
  return (
    <div className="flex flex-col my-5 max-w-full">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-xs shadow-sm">
          🪷
        </div>
        <span className="text-xs font-bold tracking-wider font-cinzel text-amber-900">
          Lord Krishna's Wisdom
        </span>
      </div>

      <div className="bg-white/95 rounded-3xl p-5 sm:p-6 shadow-sm border border-amber-200/80 backdrop-blur-sm space-y-4 text-vedic-navy">
        {/* 1. Empathy & Mind Calm */}
        {message.actions?.empathyText && (
          <div className="p-3.5 bg-amber-50/70 rounded-2xl border-l-4 border-amber-500 flex items-start gap-3">
            <Heart className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-950 font-medium italic leading-relaxed">
              "{message.actions.empathyText}"
            </p>
          </div>
        )}

        {/* 2. Exact Shloka Citation Card */}
        {message.shloka && (
          <div className="relative overflow-hidden bg-gradient-to-br from-[#FFFDF9] to-[#FDF8EE] p-4 sm:p-5 rounded-2xl border border-amber-300/80 shadow-sm">
            <div className="flex items-center justify-between pb-2 mb-3 border-b border-amber-200/60">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-700" />
                <span className="text-xs font-bold text-amber-900 font-cinzel tracking-wider">
                  Bhagavad Gita • Chapter {message.shloka.chapter}, Verse {message.shloka.verse}
                </span>
              </div>
              <button
                onClick={handleBookmarkToggle}
                className={`p-1.5 rounded-lg transition-all ${
                  bookmarked
                    ? 'text-amber-600 bg-amber-100 font-bold'
                    : 'text-slate-400 hover:text-amber-700 hover:bg-amber-50'
                }`}
                title={bookmarked ? 'Remove Bookmark' : 'Save Shloka'}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-amber-600' : ''}`} />
              </button>
            </div>

            {/* Original Sanskrit in Devanagari */}
            <div className="my-3 text-center">
              <p className="font-sanskrit text-base sm:text-lg font-bold text-amber-950 leading-relaxed whitespace-pre-line tracking-wide">
                {message.shloka.sanskrit}
              </p>
              {message.shloka.transliteration && (
                <p className="text-[11px] sm:text-xs text-slate-500 italic mt-1 font-serif">
                  {message.shloka.transliteration}
                </p>
              )}
            </div>

            {/* Translation */}
            <div className="mt-3 pt-3 border-t border-amber-200/60">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800/80 mb-1 font-cinzel">
                Divine Translation
              </p>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                {message.shloka.translation}
              </p>
            </div>
          </div>
        )}

        {/* 3. Deep Meaning / Saar (if no separate structured fields, renders formatted content) */}
        {message.shloka?.meaning && (
          <div className="space-y-1.5 pt-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5 font-cinzel">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Bhagavad Gita Saar (Deep Meaning)</span>
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {message.shloka.meaning}
            </p>
          </div>
        )}

        {/* 4. 3 Practical Life Solutions */}
        {message.actions?.practicalSteps && message.actions.practicalSteps.length > 0 && (
          <div className="p-4 bg-teal-50/60 rounded-2xl border border-teal-200/80 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-900 flex items-center gap-1.5 font-cinzel">
              <span>🌿</span>
              <span>3 Practical Life Actions for Your Routine</span>
            </h4>
            <div className="space-y-2">
              {message.actions.practicalSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-teal-950 leading-relaxed font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fallback for raw text if structured fields aren't present */}
        {!message.shloka && (
          <div className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-line">
            {message.content}
          </div>
        )}

        {/* Action Tools Bar */}
        <div className="flex items-center justify-between pt-3 border-t border-amber-100 text-slate-500 text-xs">
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="p-1.5 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors flex items-center gap-1"
              title="Copy to Clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span className="text-[11px] hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
            </button>

            {/* TTS Read Aloud */}
            <button
              onClick={handleSpeak}
              className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                isSpeaking
                  ? 'text-amber-600 bg-amber-100 font-semibold'
                  : 'hover:text-amber-800 hover:bg-amber-50'
              }`}
              title={isSpeaking ? 'Stop Reading' : 'Read Aloud (Voice Guidance)'}
            >
              {isSpeaking ? <VolumeX className="w-3.5 h-3.5 animate-pulse" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span className="text-[11px] hidden sm:inline">{isSpeaking ? 'Speaking...' : 'Listen'}</span>
            </button>

            {/* Share on WhatsApp */}
            <button
              onClick={handleWhatsAppShare}
              className="p-1.5 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors flex items-center gap-1"
              title="Share on WhatsApp"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="text-[11px] hidden sm:inline">WhatsApp</span>
            </button>

            {/* Bookmark Shloka */}
            {message.shloka && (
              <button
                onClick={handleBookmarkToggle}
                className={`p-1.5 rounded-lg transition-colors flex items-center gap-1 ${
                  bookmarked ? 'text-amber-700 bg-amber-100/70 font-semibold' : 'hover:text-amber-800 hover:bg-amber-50'
                }`}
                title="Bookmark Shloka"
              >
                <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-amber-700' : ''}`} />
                <span className="text-[11px] hidden sm:inline">{bookmarked ? 'Saved' : 'Save Shloka'}</span>
              </button>
            )}
          </div>

          {/* Regenerate Button */}
          <button
            onClick={onRegenerate}
            className="p-1.5 text-slate-400 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors flex items-center gap-1"
            title="Request fresh spiritual reflection"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span className="text-[11px] hidden sm:inline">Regenerate</span>
          </button>
        </div>
      </div>
    </div>
  );
};
