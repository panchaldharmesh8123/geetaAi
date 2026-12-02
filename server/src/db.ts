import fs from 'fs';
import path from 'path';
import { config } from './config';

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash?: string;
  isGuest: boolean;
  preferredLanguage: 'en' | 'hi' | 'gu';
  spiritualGoal?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  chatId: string;
  sender: 'user' | 'assistant';
  content: string;
  shloka?: {
    chapter: number;
    verse: number;
    sanskrit: string;
    transliteration?: string;
    translation: string;
    meaning?: string;
  };
  actions?: {
    empathyText?: string;
    practicalSteps?: string[];
  };
  language?: 'en' | 'hi' | 'gu';
  createdAt: string;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  language: 'en' | 'hi' | 'gu';
  lastMessageAt: string;
  createdAt: string;
}

export interface BookmarkItem {
  id: string;
  userId: string;
  chatId?: string;
  chapter: number;
  verse: number;
  sanskrit: string;
  transliteration?: string;
  translation: string;
  meaning: string;
  category?: string;
  notes?: string;
  createdAt: string;
}

interface DatabaseSchema {
  users: User[];
  sessions: ChatSession[];
  messages: ChatMessage[];
  bookmarks: BookmarkItem[];
}

class Database {
  private dataDir: string;
  private dbFile: string;
  private data: DatabaseSchema;

  constructor() {
    this.dataDir = config.dbPath;
    this.dbFile = path.join(this.dataDir, 'geeta_ai_db.json');
    this.data = {
      users: [],
      sessions: [],
      messages: [],
      bookmarks: []
    };
    this.init();
  }

  private init() {
    if (!fs.existsSync(this.dataDir)) {
      fs.mkdirSync(this.dataDir, { recursive: true });
    }

    if (fs.existsSync(this.dbFile)) {
      try {
        const raw = fs.readFileSync(this.dbFile, 'utf-8');
        this.data = JSON.parse(raw);
        if (!this.data.users) this.data.users = [];
        if (!this.data.sessions) this.data.sessions = [];
        if (!this.data.messages) this.data.messages = [];
        if (!this.data.bookmarks) this.data.bookmarks = [];
      } catch (err) {
        console.error('Error reading database file, initializing empty state', err);
        this.save();
      }
    } else {
      this.save();
    }
  }

  private save() {
    try {
      fs.writeFileSync(this.dbFile, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('Failed to write database file', err);
    }
  }

  // User operations
  public findUserById(id: string): User | undefined {
    return this.data.users.find(u => u.id === id);
  }

  public findUserByEmail(email: string): User | undefined {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  public createUser(user: User): User {
    this.data.users.push(user);
    this.save();
    return user;
  }

  public updateUser(id: string, updates: Partial<User>): User | undefined {
    const idx = this.data.users.findIndex(u => u.id === id);
    if (idx === -1) return undefined;
    this.data.users[idx] = { ...this.data.users[idx], ...updates };
    this.save();
    return this.data.users[idx];
  }

  // Session operations
  public getSessionsByUserId(userId: string): ChatSession[] {
    return this.data.sessions
      .filter(s => s.userId === userId)
      .sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());
  }

  public getSessionById(sessionId: string): ChatSession | undefined {
    return this.data.sessions.find(s => s.id === sessionId);
  }

  public createSession(session: ChatSession): ChatSession {
    this.data.sessions.unshift(session);
    this.save();
    return session;
  }

  public updateSession(sessionId: string, updates: Partial<ChatSession>): ChatSession | undefined {
    const idx = this.data.sessions.findIndex(s => s.id === sessionId);
    if (idx === -1) return undefined;
    this.data.sessions[idx] = { ...this.data.sessions[idx], ...updates };
    this.save();
    return this.data.sessions[idx];
  }

  public deleteSession(sessionId: string): boolean {
    const initialLen = this.data.sessions.length;
    this.data.sessions = this.data.sessions.filter(s => s.id !== sessionId);
    this.data.messages = this.data.messages.filter(m => m.chatId !== sessionId);
    this.save();
    return this.data.sessions.length < initialLen;
  }

  // Message operations
  public getMessagesByChatId(chatId: string): ChatMessage[] {
    return this.data.messages
      .filter(m => m.chatId === chatId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  public addMessage(message: ChatMessage): ChatMessage {
    this.data.messages.push(message);
    const session = this.getSessionById(message.chatId);
    if (session) {
      session.lastMessageAt = message.createdAt;
      this.updateSession(session.id, { lastMessageAt: message.createdAt });
    }
    this.save();
    return message;
  }

  public deleteMessagesAfter(chatId: string, timestamp: string): void {
    const targetTime = new Date(timestamp).getTime();
    this.data.messages = this.data.messages.filter(m => {
      if (m.chatId !== chatId) return true;
      return new Date(m.createdAt).getTime() <= targetTime;
    });
    this.save();
  }

  public updateMessage(messageId: string, updates: Partial<ChatMessage>): ChatMessage | undefined {
    const idx = this.data.messages.findIndex(m => m.id === messageId);
    if (idx === -1) return undefined;
    this.data.messages[idx] = { ...this.data.messages[idx], ...updates };
    this.save();
    return this.data.messages[idx];
  }

  // Bookmarks operations
  public getBookmarksByUserId(userId: string): BookmarkItem[] {
    return this.data.bookmarks
      .filter(b => b.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  public addBookmark(bookmark: BookmarkItem): BookmarkItem {
    // Check if already bookmarked
    const exists = this.data.bookmarks.find(
      b => b.userId === bookmark.userId && b.chapter === bookmark.chapter && b.verse === bookmark.verse
    );
    if (exists) return exists;
    this.data.bookmarks.unshift(bookmark);
    this.save();
    return bookmark;
  }

  public deleteBookmark(id: string, userId: string): boolean {
    const initialLen = this.data.bookmarks.length;
    this.data.bookmarks = this.data.bookmarks.filter(b => !(b.id === id && b.userId === userId));
    this.save();
    return this.data.bookmarks.length < initialLen;
  }
}

export const db = new Database();
