import React, { useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { ChatMessageItem } from './ChatMessageItem';
import { QuickSuggestions } from './QuickSuggestions';
import { Sparkles, HeartHandshake, Compass } from 'lucide-react';

interface ChatFeedProps {
  onQuickPrompt: (prompt: string) => void;
  onOpenMoodAlleviator: () => void;
}

export const ChatFeed: React.FC<ChatFeedProps> = ({ onQuickPrompt, onOpenMoodAlleviator }) => {
  const { messages, isLoadingMessages, isSendingMessage, editMessage, sendMessage } = useChat();
  const { user } = useAuth();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSendingMessage]);

  const handleEditSubmit = async (messageId: string, newContent: string) => {
    await editMessage(messageId, newContent);
  };

  const handleRegenerateLast = async () => {
    const lastUserMsg = [...messages].reverse().find(m => m.sender === 'user');
    if (lastUserMsg) {
      await editMessage(lastUserMsg.id, lastUserMsg.content);
    }
  };

  if (isLoadingMessages) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-3">
        <div className="w-12 h-12 rounded-full border-2 border-amber-500/20 border-t-amber-600 animate-spin flex items-center justify-center">
          <span className="text-sm">🪷</span>
        </div>
        <p className="text-xs text-amber-900 font-cinzel tracking-wider">
          Connecting to Divine Wisdom...
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-3 sm:p-6 space-y-4">
      <div className="max-w-3xl mx-auto min-h-full flex flex-col justify-between">
        {messages.length === 0 ? (
          <div className="my-auto py-8 text-center space-y-6 animate-in fade-in zoom-in-95 duration-500">
            {/* Hero Emblem */}
            <div className="relative inline-block">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-600 flex items-center justify-center text-white text-4xl sm:text-5xl shadow-divine border-2 border-white/60 animate-float">
                🪷
              </div>
              <div className="absolute -bottom-1 -right-1 p-1.5 bg-white rounded-full shadow-sm text-sm border border-amber-200">
                ✨
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold font-cinzel text-amber-950 tracking-wide">
                Namaste, {user?.name || 'Dear Seeker'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                I am your spiritual companion, speaking with the calming wisdom and compassionate love of Lord Krishna. What burden does your soul carry today?
              </p>
            </div>

            {/* Quick Mood Button */}
            <div className="flex justify-center">
              <button
                onClick={onOpenMoodAlleviator}
                className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-amber-100/80 hover:bg-amber-200/80 text-amber-900 text-xs font-semibold border border-amber-300 shadow-xs transition-all"
              >
                <HeartHandshake className="w-4 h-4 text-amber-700" />
                <span>Feeling Anxious or Overwhelmed? Check Mood Relief</span>
              </button>
            </div>

            {/* Quick Suggestion Pills */}
            <QuickSuggestions onSelectPrompt={onQuickPrompt} />
          </div>
        ) : (
          <div className="space-y-2 pb-4">
            {messages.map(msg => (
              <ChatMessageItem
                key={msg.id}
                message={msg}
                onEditSubmit={handleEditSubmit}
                onRegenerate={handleRegenerateLast}
              />
            ))}

            {/* Loading / Generating Indicator */}
            {isSendingMessage && (
              <div className="flex flex-col my-4 max-w-full animate-in fade-in duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-xs shadow-sm">
                    🪷
                  </div>
                  <span className="text-xs font-bold tracking-wider font-cinzel text-amber-900">
                    Lord Krishna is reflecting...
                  </span>
                </div>
                <div className="bg-white/90 p-4 rounded-2xl border border-amber-200/80 shadow-xs flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                  <span className="text-xs text-amber-900/80 font-medium italic">
                    Retrieving eternal Gita wisdom and calming your mind...
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
};
