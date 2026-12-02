export interface User {
  id: string;
  email: string;
  name: string;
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

export interface ChapterSummary {
  chapter: number;
  name: string;
  sanskritName: string;
  englishTitle: string;
  versesCount: number;
  summary: {
    en: string;
    hi: string;
    gu: string;
  };
}

export interface ShlokaItem {
  chapter: number;
  verse: number;
  chapterTitle: {
    sanskrit: string;
    english: string;
    hindi: string;
    gujarati: string;
  };
  sanskrit: string;
  transliteration: string;
  translations: {
    en: string;
    hi: string;
    gu: string;
  };
  meanings: {
    en: string;
    hi: string;
    gu: string;
  };
  empathy: {
    en: string;
    hi: string;
    gu: string;
  };
  practicalSolutions: {
    en: string[];
    hi: string[];
    gu: string[];
  };
  tags: string[];
}
