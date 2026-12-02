import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ChatSession, ChatMessage, BookmarkItem } from '../types';
import { api } from '../services/api';
import { useAuth } from './AuthContext';

interface ToastInfo {
  id: string;
  message: string;
  type?: 'success' | 'info' | 'error';
}

interface ChatContextType {
  sessions: ChatSession[];
  activeSessionId: string | null;
  activeSession: ChatSession | null;
  messages: ChatMessage[];
  bookmarks: BookmarkItem[];
  isLoadingSessions: boolean;
  isLoadingMessages: boolean;
  isSendingMessage: boolean;
  language: 'en' | 'hi' | 'gu';
  customApiKey: string;
  toasts: ToastInfo[];
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
  removeToast: (id: string) => void;
  setLanguage: (lang: 'en' | 'hi' | 'gu') => void;
  setCustomApiKey: (key: string) => void;
  createNewChat: (initialMessage?: string) => Promise<string | null>;
  selectSession: (sessionId: string) => Promise<void>;
  renameSession: (sessionId: string, newTitle: string) => Promise<void>;
  deleteSession: (sessionId: string) => Promise<void>;
  sendMessage: (content: string) => Promise<void>;
  editMessage: (messageId: string, newContent: string) => Promise<void>;
  toggleBookmark: (shlokaData: any) => Promise<void>;
  isShlokaBookmarked: (chapter: number, verse: number) => boolean;
  refreshBookmarks: () => Promise<void>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, user } = useAuth();
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [isLoadingSessions, setIsLoadingSessions] = useState<boolean>(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState<boolean>(false);
  const [isSendingMessage, setIsSendingMessage] = useState<boolean>(false);
  const [language, setLanguageState] = useState<'en' | 'hi' | 'gu'>(user?.preferredLanguage || 'en');
  const [customApiKey, setCustomApiKeyState] = useState<string>(() => localStorage.getItem('geeta_ai_gemini_key') || '');
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  const showToast = useCallback((message: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const setLanguage = (lang: 'en' | 'hi' | 'gu') => {
    setLanguageState(lang);
  };

  const setCustomApiKey = (key: string) => {
    setCustomApiKeyState(key);
    if (key) {
      localStorage.setItem('geeta_ai_gemini_key', key);
    } else {
      localStorage.removeItem('geeta_ai_gemini_key');
    }
  };

  const loadSessions = useCallback(async () => {
    if (!isAuthenticated) {
      setSessions([]);
      setActiveSessionId(null);
      setMessages([]);
      return;
    }

    try {
      setIsLoadingSessions(true);
      const list = await api.getSessions();
      setSessions(list);
      if (list.length > 0 && !activeSessionId) {
        setActiveSessionId(list[0].id);
      }
    } catch (err) {
      console.error('Failed to fetch sessions', err);
    } finally {
      setIsLoadingSessions(false);
    }
  }, [isAuthenticated, activeSessionId]);

  const loadBookmarks = useCallback(async () => {
    if (!isAuthenticated) {
      setBookmarks([]);
      return;
    }
    try {
      const bList = await api.getBookmarks();
      setBookmarks(bList);
    } catch (err) {
      console.error('Failed to load bookmarks', err);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadSessions();
    loadBookmarks();
  }, [loadSessions, loadBookmarks]);

  // Load messages when activeSessionId changes
  useEffect(() => {
    async function loadMessages() {
      if (!activeSessionId || !isAuthenticated) {
        setMessages([]);
        return;
      }
      try {
        setIsLoadingMessages(true);
        const data = await api.getSessionMessages(activeSessionId);
        setMessages(data.messages);
      } catch (err) {
        console.error('Failed to fetch session messages', err);
      } finally {
        setIsLoadingMessages(false);
      }
    }
    loadMessages();
  }, [activeSessionId, isAuthenticated]);

  const createNewChat = async (initialMessage?: string): Promise<string | null> => {
    try {
      const session = await api.createSession('Divine Reflection', language);
      setSessions(prev => [session, ...prev]);
      setActiveSessionId(session.id);
      setMessages([]);

      if (initialMessage) {
        await sendMessageToSession(session.id, initialMessage);
      }
      return session.id;
    } catch (err: any) {
      showToast(err.message || 'Failed to start new chat', 'error');
      return null;
    }
  };

  const selectSession = async (sessionId: string) => {
    setActiveSessionId(sessionId);
  };

  const renameSession = async (sessionId: string, newTitle: string) => {
    try {
      const updated = await api.renameSession(sessionId, newTitle);
      setSessions(prev => prev.map(s => (s.id === sessionId ? updated : s)));
      showToast('Chat renamed successfully');
    } catch (err: any) {
      showToast(err.message || 'Failed to rename chat', 'error');
    }
  };

  const deleteSession = async (sessionId: string) => {
    try {
      await api.deleteSession(sessionId);
      const remaining = sessions.filter(s => s.id !== sessionId);
      setSessions(remaining);
      if (activeSessionId === sessionId) {
        if (remaining.length > 0) {
          setActiveSessionId(remaining[0].id);
        } else {
          setActiveSessionId(null);
          setMessages([]);
        }
      }
      showToast('Conversation deleted');
    } catch (err: any) {
      showToast(err.message || 'Failed to delete chat', 'error');
    }
  };

  const sendMessageToSession = async (sessionId: string, content: string) => {
    try {
      setIsSendingMessage(true);
      const res = await api.sendMessage(sessionId, content, language, customApiKey);

      setMessages(prev => [...prev, res.userMessage, res.assistantMessage]);

      // Update session title in list if changed
      setSessions(prev =>
        prev.map(s => {
          if (s.id === sessionId) {
            return {
              ...s,
              title: s.title === 'Divine Reflection' ? content.substring(0, 32) : s.title,
              lastMessageAt: res.assistantMessage.createdAt
            };
          }
          return s;
        })
      );
    } catch (err: any) {
      showToast(err.message || 'Failed to receive spiritual response', 'error');
    } finally {
      setIsSendingMessage(false);
    }
  };

  const sendMessage = async (content: string) => {
    let targetSessionId = activeSessionId;
    if (!targetSessionId) {
      targetSessionId = await createNewChat();
      if (!targetSessionId) return;
    }
    await sendMessageToSession(targetSessionId, content);
  };

  const editMessage = async (messageId: string, newContent: string) => {
    if (!activeSessionId) return;
    try {
      setIsSendingMessage(true);
      const res = await api.editMessage(activeSessionId, messageId, newContent, language, customApiKey);
      setMessages(res.messages);
      showToast('Wisdom branch regenerated with updated question');
    } catch (err: any) {
      showToast(err.message || 'Failed to edit message', 'error');
    } finally {
      setIsSendingMessage(false);
    }
  };

  const isShlokaBookmarked = (chapter: number, verse: number) => {
    return bookmarks.some(b => b.chapter === chapter && b.verse === verse);
  };

  const toggleBookmark = async (shlokaData: any) => {
    const existing = bookmarks.find(b => b.chapter === shlokaData.chapter && b.verse === shlokaData.verse);
    if (existing) {
      try {
        await api.deleteBookmark(existing.id);
        setBookmarks(prev => prev.filter(b => b.id !== existing.id));
        showToast('Shloka removed from bookmarks');
      } catch (err: any) {
        showToast(err.message || 'Failed to remove bookmark', 'error');
      }
    } else {
      try {
        const saved = await api.addBookmark({
          chapter: shlokaData.chapter,
          verse: shlokaData.verse,
          sanskrit: shlokaData.sanskrit,
          transliteration: shlokaData.transliteration,
          translation: shlokaData.translation,
          meaning: shlokaData.meaning,
          chatId: activeSessionId || undefined
        });
        setBookmarks(prev => [saved, ...prev]);
        showToast('🕉️ Sacred Shloka saved to Bookmarks!');
      } catch (err: any) {
        showToast(err.message || 'Failed to save bookmark', 'error');
      }
    }
  };

  const activeSession = sessions.find(s => s.id === activeSessionId) || null;

  return (
    <ChatContext.Provider
      value={{
        sessions,
        activeSessionId,
        activeSession,
        messages,
        bookmarks,
        isLoadingSessions,
        isLoadingMessages,
        isSendingMessage,
        language,
        customApiKey,
        toasts,
        showToast,
        removeToast,
        setLanguage,
        setCustomApiKey,
        createNewChat,
        selectSession,
        renameSession,
        deleteSession,
        sendMessage,
        editMessage,
        toggleBookmark,
        isShlokaBookmarked,
        refreshBookmarks: loadBookmarks
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within a ChatProvider');
  return context;
};
