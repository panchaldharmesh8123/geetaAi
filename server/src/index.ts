import express from 'express';
import cors from 'cors';
import { config } from './config';
import { authRouter } from './routes/authRoutes';
import { chatRouter } from './routes/chatRoutes';
import { bookmarkRouter, gitaPublicRouter } from './routes/bookmarkRoutes';

const app = express();

// Middlewares
app.use(cors({ origin: '*' }));
app.use(express.json());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/chats', chatRouter);
app.use('/api/bookmarks', bookmarkRouter);
app.use('/api/gita', gitaPublicRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Geeta AI Divine Backend is running smoothly. Om Shanti.' });
});

app.listen(config.port, () => {
  console.log(`🕉️ Geeta AI Server listening peacefully on http://localhost:${config.port}`);
});
