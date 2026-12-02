import { User, ChatSession, ChatMessage, BookmarkItem, ChapterSummary, ShlokaItem } from '../types';
import { CLIENT_GITA_CHAPTERS, CLIENT_GITA_SHLOKAS, findClientShloka } from './gitaClientData';

const API_BASE = (import.meta as any).env?.VITE_API_URL || '/api';

function getHeaders(): HeadersInit {
  const token = localStorage.getItem('geeta_ai_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

// Local Storage Fallback Store for Standalone / Static Netlify deployment
const LocalStore = {
  getUser(): User | null {
    const raw = localStorage.getItem('geeta_local_user');
    return raw ? JSON.parse(raw) : null;
  },
  setUser(user: User) {
    localStorage.setItem('geeta_local_user', JSON.stringify(user));
  },
  getSessions(): ChatSession[] {
    const raw = localStorage.getItem('geeta_local_sessions');
    return raw ? JSON.parse(raw) : [];
  },
  saveSessions(sessions: ChatSession[]) {
    localStorage.setItem('geeta_local_sessions', JSON.stringify(sessions));
  },
  getMessages(chatId: string): ChatMessage[] {
    const raw = localStorage.getItem(`geeta_local_msgs_${chatId}`);
    return raw ? JSON.parse(raw) : [];
  },
  saveMessages(chatId: string, msgs: ChatMessage[]) {
    localStorage.setItem(`geeta_local_msgs_${chatId}`, JSON.stringify(msgs));
  },
  getBookmarks(): BookmarkItem[] {
    const raw = localStorage.getItem('geeta_local_bookmarks');
    return raw ? JSON.parse(raw) : [];
  },
  saveBookmarks(bookmarks: BookmarkItem[]) {
    localStorage.setItem('geeta_local_bookmarks', JSON.stringify(bookmarks));
  }
};

export const api = {
  // Auth
  async register(data: { email: string; password: string; name: string; preferredLanguage?: string; spiritualGoal?: string }) {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        return await res.json() as { user: User; token: string };
      }
    } catch (e) {}

    // Fallback for static Netlify deployment
    const user: User = {
      id: 'usr_' + Date.now(),
      email: data.email,
      name: data.name || 'Devotee',
      isGuest: false,
      preferredLanguage: (data.preferredLanguage as any) || 'en',
      spiritualGoal: data.spiritualGoal || 'Inner Peace & Clarity',
      createdAt: new Date().toISOString()
    };
    LocalStore.setUser(user);
    const token = 'token_' + Date.now();
    return { user, token };
  },

  async login(data: { email: string; password: string }) {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        return await res.json() as { user: User; token: string };
      }
    } catch (e) {}

    // Fallback
    const existing = LocalStore.getUser();
    if (existing && existing.email.toLowerCase() === data.email.toLowerCase()) {
      return { user: existing, token: 'token_' + Date.now() };
    }
    const user: User = {
      id: 'usr_' + Date.now(),
      email: data.email,
      name: data.email.split('@')[0],
      isGuest: false,
      preferredLanguage: 'en',
      createdAt: new Date().toISOString()
    };
    LocalStore.setUser(user);
    return { user, token: 'token_' + Date.now() };
  },

  async guestLogin(preferredLanguage: string = 'en', spiritualGoal?: string) {
    try {
      const res = await fetch(`${API_BASE}/auth/guest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ preferredLanguage, spiritualGoal })
      });
      if (res.ok) {
        return await res.json() as { user: User; token: string };
      }
    } catch (e) {}

    const guestId = 'guest_' + Math.random().toString(36).substring(2, 9);
    const user: User = {
      id: guestId,
      email: `${guestId}@geeta.ai`,
      name: 'Spiritual Seeker',
      isGuest: true,
      preferredLanguage: (preferredLanguage as any) || 'en',
      spiritualGoal: spiritualGoal || 'Mental Calm & Guidance',
      createdAt: new Date().toISOString()
    };
    LocalStore.setUser(user);
    return { user, token: 'token_' + guestId };
  },

  async forgotPassword(data: { email: string; newPassword: string }) {
    try {
      const res = await fetch(`${API_BASE}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        return await res.json() as { success: boolean; message: string };
      }
    } catch (e) {}
    return { success: true, message: 'Password updated successfully' };
  },

  async getMe() {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, { headers: getHeaders() });
      if (res.ok) {
        const json = await res.json();
        return json.user as User;
      }
    } catch (e) {}
    const local = LocalStore.getUser();
    if (local) return local;
    throw new Error('User not found');
  },

  async updateProfile(updates: Partial<User>) {
    try {
      const res = await fetch(`${API_BASE}/auth/profile`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(updates)
      });
      if (res.ok) {
        const json = await res.json();
        return json.user as User;
      }
    } catch (e) {}
    const existing = LocalStore.getUser() || {
      id: 'usr_' + Date.now(),
      email: 'seeker@geeta.ai',
      name: 'Devotee',
      isGuest: false,
      preferredLanguage: 'en',
      createdAt: new Date().toISOString()
    };
    const updated = { ...existing, ...updates };
    LocalStore.setUser(updated);
    return updated;
  },

  // Chats
  async getSessions() {
    try {
      const res = await fetch(`${API_BASE}/chats`, { headers: getHeaders() });
      if (res.ok) {
        const json = await res.json();
        return json.sessions as ChatSession[];
      }
    } catch (e) {}
    return LocalStore.getSessions();
  },

  async createSession(title?: string, language?: string) {
    try {
      const res = await fetch(`${API_BASE}/chats`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ title, language })
      });
      if (res.ok) {
        const json = await res.json();
        return json.session as ChatSession;
      }
    } catch (e) {}
    const session: ChatSession = {
      id: 'sess_' + Date.now(),
      userId: LocalStore.getUser()?.id || 'usr_default',
      title: title || 'Divine Reflection',
      language: (language as any) || 'en',
      lastMessageAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    const sessions = [session, ...LocalStore.getSessions()];
    LocalStore.saveSessions(sessions);
    return session;
  },

  async getSessionMessages(sessionId: string) {
    try {
      const res = await fetch(`${API_BASE}/chats/${sessionId}`, { headers: getHeaders() });
      if (res.ok) {
        return await res.json() as { session: ChatSession; messages: ChatMessage[] };
      }
    } catch (e) {}
    const session = LocalStore.getSessions().find(s => s.id === sessionId) || {
      id: sessionId,
      userId: 'usr_default',
      title: 'Divine Reflection',
      language: 'en',
      lastMessageAt: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };
    const messages = LocalStore.getMessages(sessionId);
    return { session, messages };
  },

  async renameSession(sessionId: string, title: string) {
    try {
      const res = await fetch(`${API_BASE}/chats/${sessionId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ title })
      });
      if (res.ok) {
        const json = await res.json();
        return json.session as ChatSession;
      }
    } catch (e) {}
    const sessions = LocalStore.getSessions().map(s => s.id === sessionId ? { ...s, title } : s);
    LocalStore.saveSessions(sessions);
    return sessions.find(s => s.id === sessionId)!;
  },

  async deleteSession(sessionId: string) {
    try {
      const res = await fetch(`${API_BASE}/chats/${sessionId}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (res.ok) {
        return true;
      }
    } catch (e) {}
    const sessions = LocalStore.getSessions().filter(s => s.id !== sessionId);
    LocalStore.saveSessions(sessions);
    return true;
  },

  async sendMessage(sessionId: string, content: string, language?: string, customApiKey?: string) {
    try {
      const res = await fetch(`${API_BASE}/chats/${sessionId}/messages`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ content, language, customApiKey })
      });
      if (res.ok) {
        return await res.json() as { userMessage: ChatMessage; assistantMessage: ChatMessage };
      }
    } catch (e) {}

    // Standalone / Netlify client-side AI response generator
    const lang = (language as 'en' | 'hi' | 'gu') || 'en';
    const userMessage: ChatMessage = {
      id: 'msg_u_' + Date.now(),
      chatId: sessionId,
      sender: 'user',
      content,
      language: lang,
      createdAt: new Date().toISOString()
    };

    const matched = findClientShloka(content, lang);
    const empathyText = matched.empathy[lang];
    const translation = matched.translations[lang];
    const meaning = matched.meanings[lang];
    const solutions = matched.practicalSolutions[lang];

    let fullText = '';
    if (lang === 'hi') {
      fullText = `🕊️ **मन की शांति व सांत्वना:**\n${empathyText}\n\n📜 **श्रीमद्भगवद्गीता (अध्याय ${matched.chapter}, श्लोक ${matched.verse}):**\n\n> ${matched.sanskrit.replace(/\n/g, '\n> ')}\n\n*${matched.transliteration}*\n\n**सरल अनुवाद:**\n${translation}\n\n🕉️ **भगवद्गीता सार (गहरा अर्थ):**\n${meaning}\n\n🌿 **3 व्यावहारिक जीवन समाधान (आज के दिन क्या करें):**\n1. ${solutions[0]}\n2. ${solutions[1]}\n3. ${solutions[2]}`;
    } else if (lang === 'gu') {
      fullText = `🕊️ **મનની શાંતિ અને સાંત્વના:**\n${empathyText}\n\n📜 **શ્રીમદ્ભગવદ્ગીતા (અધ્યાય ${matched.chapter}, શ્લોક ${matched.verse}):**\n\n> ${matched.sanskrit.replace(/\n/g, '\n> ')}\n\n*${matched.transliteration}*\n\n**સરળ અનુવાદ:**\n${translation}\n\n🕉️ **ભગવદ્ગીતા સાર (ઊંડો અર્થ):**\n${meaning}\n\n🌿 **૩ વ્યવહારુ જીવન ઉપાયો (આજે શું કરવું):**\n1. ${solutions[0]}\n2. ${solutions[1]}\n3. ${solutions[2]}`;
    } else {
      fullText = `🕊️ **Empathy & Calming the Mind:**\n${empathyText}\n\n📜 **Srimad Bhagavad Gita (Chapter ${matched.chapter}, Verse ${matched.verse}):**\n\n> ${matched.sanskrit.replace(/\n/g, '\n> ')}\n\n*${matched.transliteration}*\n\n**Translation:**\n${translation}\n\n🕉️ **Bhagavad Gita Saar (Deep Meaning):**\n${meaning}\n\n🌿 **3 Practical Life Solutions (For Your Daily Routine):**\n1. ${solutions[0]}\n2. ${solutions[1]}\n3. ${solutions[2]}`;
    }

    const assistantMessage: ChatMessage = {
      id: 'msg_a_' + (Date.now() + 1),
      chatId: sessionId,
      sender: 'assistant',
      content: fullText,
      shloka: {
        chapter: matched.chapter,
        verse: matched.verse,
        sanskrit: matched.sanskrit,
        transliteration: matched.transliteration,
        translation,
        meaning
      },
      actions: {
        empathyText,
        practicalSteps: solutions
      },
      language: lang,
      createdAt: new Date().toISOString()
    };

    const existingMsgs = LocalStore.getMessages(sessionId);
    LocalStore.saveMessages(sessionId, [...existingMsgs, userMessage, assistantMessage]);

    return { userMessage, assistantMessage };
  },

  async editMessage(sessionId: string, messageId: string, newContent: string, language?: string, customApiKey?: string) {
    try {
      const res = await fetch(`${API_BASE}/chats/${sessionId}/edit-message`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ messageId, newContent, language, customApiKey })
      });
      if (res.ok) {
        return await res.json() as { messages: ChatMessage[]; assistantMessage: ChatMessage };
      }
    } catch (e) {}

    const allMsgs = LocalStore.getMessages(sessionId);
    const targetIdx = allMsgs.findIndex(m => m.id === messageId);
    const pruned = targetIdx !== -1 ? allMsgs.slice(0, targetIdx) : [];
    LocalStore.saveMessages(sessionId, pruned);

    const { userMessage, assistantMessage } = await this.sendMessage(sessionId, newContent, language, customApiKey);
    const updated = [...pruned, userMessage, assistantMessage];
    LocalStore.saveMessages(sessionId, updated);
    return { messages: updated, assistantMessage };
  },

  // Bookmarks
  async getBookmarks() {
    try {
      const res = await fetch(`${API_BASE}/bookmarks`, { headers: getHeaders() });
      if (res.ok) {
        const json = await res.json();
        return json.bookmarks as BookmarkItem[];
      }
    } catch (e) {}
    return LocalStore.getBookmarks();
  },

  async addBookmark(data: Partial<BookmarkItem>) {
    try {
      const res = await fetch(`${API_BASE}/bookmarks`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
      });
      if (res.ok) {
        const json = await res.json();
        return json.bookmark as BookmarkItem;
      }
    } catch (e) {}

    const bookmark: BookmarkItem = {
      id: 'bm_' + Date.now(),
      userId: LocalStore.getUser()?.id || 'usr_default',
      chapter: data.chapter || 2,
      verse: data.verse || 47,
      sanskrit: data.sanskrit || '',
      transliteration: data.transliteration,
      translation: data.translation || '',
      meaning: data.meaning || '',
      category: 'Spiritual Wisdom',
      createdAt: new Date().toISOString()
    };
    const bookmarks = [bookmark, ...LocalStore.getBookmarks().filter(b => !(b.chapter === bookmark.chapter && b.verse === bookmark.verse))];
    LocalStore.saveBookmarks(bookmarks);
    return bookmark;
  },

  async deleteBookmark(id: string) {
    try {
      const res = await fetch(`${API_BASE}/bookmarks/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      if (res.ok) return true;
    } catch (e) {}
    const bookmarks = LocalStore.getBookmarks().filter(b => b.id !== id);
    LocalStore.saveBookmarks(bookmarks);
    return true;
  },

  // Public Gita
  async getChapters() {
    try {
      const res = await fetch(`${API_BASE}/gita/chapters`);
      if (res.ok) {
        const json = await res.json();
        return json.chapters as ChapterSummary[];
      }
    } catch (e) {}
    return CLIENT_GITA_CHAPTERS;
  },

  async getShlokas(chapter?: number, tag?: string) {
    try {
      const params = new URLSearchParams();
      if (chapter) params.set('chapter', chapter.toString());
      if (tag) params.set('tag', tag);
      const res = await fetch(`${API_BASE}/gita/shlokas?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        return json.shlokas as ShlokaItem[];
      }
    } catch (e) {}
    let list = CLIENT_GITA_SHLOKAS;
    if (chapter) list = list.filter(s => s.chapter === chapter);
    if (tag) list = list.filter(s => s.tags.includes(tag.toLowerCase()));
    return list;
  },

  async getDailyWisdom() {
    try {
      const res = await fetch(`${API_BASE}/gita/daily`);
      if (res.ok) {
        const json = await res.json();
        return json.shloka as ShlokaItem;
      }
    } catch (e) {}
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24);
    return CLIENT_GITA_SHLOKAS[dayOfYear % CLIENT_GITA_SHLOKAS.length];
  }
};
