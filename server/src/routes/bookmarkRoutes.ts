import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, AuthRequest } from './authRoutes';
import { db, BookmarkItem } from '../db';
import { GITA_CHAPTERS, GITA_SHLOKAS } from '../services/gitaDatabase';

export const bookmarkRouter = Router();

// Public Gita content routes
export const gitaPublicRouter = Router();

// GET /api/gita/chapters
gitaPublicRouter.get('/chapters', (req, res) => {
  return res.json({ chapters: GITA_CHAPTERS });
});

// GET /api/gita/shlokas
gitaPublicRouter.get('/shlokas', (req, res) => {
  const { chapter, tag } = req.query;
  let list = GITA_SHLOKAS;
  if (chapter) {
    list = list.filter(s => s.chapter === parseInt(chapter as string, 10));
  }
  if (tag) {
    list = list.filter(s => s.tags.includes((tag as string).toLowerCase()));
  }
  return res.json({ shlokas: list });
});

// GET /api/gita/daily - Wisdom of the day
gitaPublicRouter.get('/daily', (req, res) => {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 1000 / 60 / 60 / 24
  );
  const shloka = GITA_SHLOKAS[dayOfYear % GITA_SHLOKAS.length];
  return res.json({ shloka });
});

// Protected Bookmark Routes
bookmarkRouter.use(authMiddleware);

// GET /api/bookmarks
bookmarkRouter.get('/', (req: AuthRequest, res: Response) => {
  const bookmarks = db.getBookmarksByUserId(req.userId!);
  return res.json({ bookmarks });
});

// POST /api/bookmarks
bookmarkRouter.post('/', (req: AuthRequest, res: Response) => {
  const { chapter, verse, sanskrit, transliteration, translation, meaning, category, notes, chatId } = req.body;
  if (!chapter || !verse || !sanskrit) {
    return res.status(400).json({ error: 'Chapter, verse, and sanskrit text are required.' });
  }

  const bookmark: BookmarkItem = {
    id: uuidv4(),
    userId: req.userId!,
    chatId,
    chapter: parseInt(chapter, 10),
    verse: parseInt(verse, 10),
    sanskrit,
    transliteration,
    translation: translation || '',
    meaning: meaning || '',
    category: category || 'Spiritual Wisdom',
    notes,
    createdAt: new Date().toISOString()
  };

  const saved = db.addBookmark(bookmark);
  return res.json({ bookmark: saved });
});

// DELETE /api/bookmarks/:id
bookmarkRouter.delete('/:id', (req: AuthRequest, res: Response) => {
  const deleted = db.deleteBookmark(req.params.id, req.userId!);
  if (!deleted) {
    return res.status(404).json({ error: 'Bookmark not found.' });
  }
  return res.json({ success: true });
});
