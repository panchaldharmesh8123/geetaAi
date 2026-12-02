import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, AuthRequest } from './authRoutes';
import { db, ChatMessage, ChatSession } from '../db';
import { GeminiService } from '../services/geminiService';
import { GITA_CHAPTERS, GITA_SHLOKAS } from '../services/gitaDatabase';

export const chatRouter = Router();

// Protect all chat routes
chatRouter.use(authMiddleware);

// GET /api/chats - Get all sessions for user
chatRouter.get('/', (req: AuthRequest, res: Response) => {
  const sessions = db.getSessionsByUserId(req.userId!);
  return res.json({ sessions });
});

// POST /api/chats - Create new session
chatRouter.post('/', (req: AuthRequest, res: Response) => {
  const { title, language } = req.body;
  const user = db.findUserById(req.userId!);

  const session: ChatSession = {
    id: uuidv4(),
    userId: req.userId!,
    title: title || 'Divine Reflection',
    language: language || user?.preferredLanguage || 'en',
    lastMessageAt: new Date().toISOString(),
    createdAt: new Date().toISOString()
  };

  db.createSession(session);
  return res.json({ session });
});

// GET /api/chats/:id - Get session messages
chatRouter.get('/:id', (req: AuthRequest, res: Response) => {
  const session = db.getSessionById(req.params.id);
  if (!session || session.userId !== req.userId!) {
    return res.status(404).json({ error: 'Chat session not found.' });
  }

  const messages = db.getMessagesByChatId(session.id);
  return res.json({ session, messages });
});

// PUT /api/chats/:id - Rename session
chatRouter.put('/:id', (req: AuthRequest, res: Response) => {
  const { title } = req.body;
  const session = db.getSessionById(req.params.id);
  if (!session || session.userId !== req.userId!) {
    return res.status(404).json({ error: 'Chat session not found.' });
  }

  const updated = db.updateSession(session.id, { title: title.trim() });
  return res.json({ session: updated });
});

// DELETE /api/chats/:id - Delete session
chatRouter.delete('/:id', (req: AuthRequest, res: Response) => {
  const session = db.getSessionById(req.params.id);
  if (!session || session.userId !== req.userId!) {
    return res.status(404).json({ error: 'Chat session not found.' });
  }

  db.deleteSession(session.id);
  return res.json({ success: true });
});

// POST /api/chats/:id/messages - Send message & get AI guidance
chatRouter.post('/:id/messages', async (req: AuthRequest, res: Response) => {
  try {
    const session = db.getSessionById(req.params.id);
    if (!session || session.userId !== req.userId!) {
      return res.status(404).json({ error: 'Chat session not found.' });
    }

    const { content, language, customApiKey } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ error: 'Message content is required.' });
    }

    const targetLang = language || session.language || 'en';

    // 1. Save User Message
    const userMessage: ChatMessage = {
      id: uuidv4(),
      chatId: session.id,
      sender: 'user',
      content: content.trim(),
      language: targetLang,
      createdAt: new Date().toISOString()
    };
    db.addMessage(userMessage);

    // Auto-update session title if it's the first message or generic title
    if (session.title === 'Divine Reflection' || session.title === 'New Chat') {
      const generatedTitle = content.trim().length > 35 
        ? content.trim().substring(0, 32) + '...' 
        : content.trim();
      db.updateSession(session.id, { title: generatedTitle });
    }

    // 2. Generate Gita AI Guidance
    const guidance = await GeminiService.generateGuidance(content, customApiKey, targetLang);

    // 3. Save Assistant Message
    const assistantMessage: ChatMessage = {
      id: uuidv4(),
      chatId: session.id,
      sender: 'assistant',
      content: guidance.fullText,
      shloka: guidance.shloka,
      actions: {
        empathyText: guidance.empathy,
        practicalSteps: guidance.practicalSolutions
      },
      language: guidance.language,
      createdAt: new Date().toISOString()
    };
    db.addMessage(assistantMessage);

    return res.json({
      userMessage,
      assistantMessage
    });
  } catch (err: any) {
    console.error('Error generating AI guidance:', err);
    return res.status(500).json({ error: err.message || 'Failed to receive spiritual guidance.' });
  }
});

// POST /api/chats/:id/edit-message - Edit message & regenerate branch (Gemini style)
chatRouter.post('/:id/edit-message', async (req: AuthRequest, res: Response) => {
  try {
    const session = db.getSessionById(req.params.id);
    if (!session || session.userId !== req.userId!) {
      return res.status(404).json({ error: 'Chat session not found.' });
    }

    const { messageId, newContent, language, customApiKey } = req.body;
    const existingMsg = db.getMessagesByChatId(session.id).find(m => m.id === messageId);
    if (!existingMsg || existingMsg.sender !== 'user') {
      return res.status(404).json({ error: 'Original user message not found.' });
    }

    // 1. Delete all messages created after this message timestamp
    db.deleteMessagesAfter(session.id, existingMsg.createdAt);

    // 2. Update existing user message content and timestamp
    const updatedUserMsg = db.updateMessage(existingMsg.id, {
      content: newContent.trim(),
      createdAt: new Date().toISOString()
    });

    const targetLang = language || session.language || 'en';

    // 3. Generate fresh guidance
    const guidance = await GeminiService.generateGuidance(newContent, customApiKey, targetLang);

    // 4. Save new assistant response
    const assistantMessage: ChatMessage = {
      id: uuidv4(),
      chatId: session.id,
      sender: 'assistant',
      content: guidance.fullText,
      shloka: guidance.shloka,
      actions: {
        empathyText: guidance.empathy,
        practicalSteps: guidance.practicalSolutions
      },
      language: guidance.language,
      createdAt: new Date().toISOString()
    };
    db.addMessage(assistantMessage);

    const allMessages = db.getMessagesByChatId(session.id);
    return res.json({
      messages: allMessages,
      assistantMessage
    });
  } catch (err: any) {
    console.error('Error editing message:', err);
    return res.status(500).json({ error: err.message || 'Failed to re-generate spiritual guidance.' });
  }
});
