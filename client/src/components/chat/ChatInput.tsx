import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { Send, Mic, MicOff, Globe, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSend: (text: string) => Promise<void>;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const { language, setLanguage, showToast } = useChat();
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  // Auto resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 140)}px`;
    }
  }, [text]);

  // Setup Speech-to-Text
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = true;

      rec.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        setText(prev => (prev ? `${prev} ${transcript}` : transcript));
      };

      rec.onerror = (event: any) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        showToast(`Voice input error: ${event.error}`, 'error');
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [showToast]);

  const toggleSpeechRecognition = () => {
    if (!recognitionRef.current) {
      showToast('Voice input is not supported in this browser. Please use Chrome/Safari/Edge.', 'info');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      if (language === 'hi') {
        recognitionRef.current.lang = 'hi-IN';
      } else if (language === 'gu') {
        recognitionRef.current.lang = 'gu-IN';
      } else {
        recognitionRef.current.lang = 'en-IN';
      }
      try {
        recognitionRef.current.start();
        setIsListening(true);
        showToast('Listening to your voice... Speak your dilemma.', 'info');
      } catch (err) {
        console.warn('Speech start error', err);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = async () => {
    if (!text.trim() || isLoading) return;
    const messageToSend = text.trim();
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    await onSend(messageToSend);
  };

  return (
    <div className="p-3 sm:p-4 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7]/95 to-transparent">
      <div className="max-w-3xl mx-auto space-y-2">
        {/* Language & Guidance Header */}
        <div className="flex items-center justify-between px-2 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-amber-700" />
            <span className="text-[11px] font-medium text-slate-600">Language:</span>
            <div className="flex items-center gap-1 bg-amber-100/60 p-0.5 rounded-lg border border-amber-200/60">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                  language === 'en' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:text-amber-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                  language === 'hi' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:text-amber-900'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLanguage('gu')}
                className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition-all ${
                  language === 'gu' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-600 hover:text-amber-900'
                }`}
              >
                ગુજરાતી
              </button>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1 text-[11px] text-amber-800/80 italic">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>Wisdom rooted strictly in the Bhagavad Gita</span>
          </div>
        </div>

        {/* Input Card */}
        <div className={`relative bg-white rounded-2xl sm:rounded-3xl border shadow-sm transition-all ${
          isListening ? 'border-amber-500 ring-2 ring-amber-400/40' : 'border-amber-300/80 focus-within:border-amber-500 focus-within:ring-2 focus-within:ring-amber-500/20'
        }`}>
          <div className="flex items-end gap-2 p-2 sm:p-2.5">
            {/* Voice Input Button */}
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className={`p-2.5 rounded-full transition-all shrink-0 ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-500/30'
                  : 'text-slate-400 hover:text-amber-800 hover:bg-amber-50'
              }`}
              title={isListening ? 'Stop Listening' : 'Voice Input (Speech-to-Text)'}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Textarea */}
            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isListening
                  ? 'Listening to your voice... Speak now.'
                  : language === 'hi'
                  ? 'श्रीकृष्ण से अपनी उलझन या मन की बात पूछें...'
                  : language === 'gu'
                  ? 'શ્રીકૃષ્ણને તમારી મૂંઝવણ અથવા મનની વાત પૂછો...'
                  : 'Share your worry, heartbreak, anxiety, or life dilemma...'
              }
              className="flex-1 max-h-36 py-2 px-1 text-xs sm:text-sm text-slate-800 placeholder-slate-400 bg-transparent focus:outline-none resize-none"
            />

            {/* Send Button */}
            <button
              type="button"
              disabled={!text.trim() || isLoading}
              onClick={handleSend}
              className="p-2.5 bg-gradient-to-tr from-amber-600 to-amber-500 text-white rounded-full transition-all shrink-0 hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed hover:from-amber-700 hover:to-amber-600"
              title="Send to Lord Krishna"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </div>
        </div>

        <p className="text-[10px] text-center text-slate-400">
          Press <kbd className="px-1 py-0.5 bg-slate-100 rounded text-slate-500 font-mono">Enter</kbd> to send, <kbd className="px-1 py-0.5 bg-slate-100 rounded text-slate-500 font-mono">Shift + Enter</kbd> for new line.
        </p>
      </div>
    </div>
  );
};
