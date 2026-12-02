import { Router, Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/authService';
import { db } from '../db';

export const authRouter = Router();

export interface AuthRequest extends Request {
  userId?: string;
  isGuest?: boolean;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access token required. Please sign in.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = AuthService.verifyToken(token);
    req.userId = decoded.id;
    req.isGuest = decoded.isGuest;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired authentication token.' });
  }
}

// POST /api/auth/register
authRouter.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name, preferredLanguage, spiritualGoal } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }
    const result = await AuthService.register(email, password, name, preferredLanguage, spiritualGoal);
    return res.json(result);
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Registration failed.' });
  }
});

// POST /api/auth/login
authRouter.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const result = await AuthService.login(email, password);
    return res.json(result);
  } catch (err: any) {
    return res.status(401).json({ error: err.message || 'Login failed.' });
  }
});

// POST /api/auth/guest
authRouter.post('/guest', async (req: Request, res: Response) => {
  try {
    const { preferredLanguage, spiritualGoal } = req.body;
    const result = await AuthService.guestLogin(preferredLanguage, spiritualGoal);
    return res.json(result);
  } catch (err: any) {
    return res.status(500).json({ error: err.message || 'Guest login failed.' });
  }
});

// POST /api/auth/forgot-password
authRouter.post('/forgot-password', async (req: Request, res: Response) => {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword) {
      return res.status(400).json({ error: 'Email and new password are required.' });
    }
    await AuthService.resetPassword(email, newPassword);
    return res.json({ success: true, message: 'Password reset successfully. You can now sign in.' });
  } catch (err: any) {
    return res.status(400).json({ error: err.message || 'Password reset failed.' });
  }
});

// GET /api/auth/me
authRouter.get('/me', authMiddleware, (req: AuthRequest, res: Response) => {
  const user = db.findUserById(req.userId!);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }
  const { passwordHash: _, ...safeUser } = user;
  return res.json({ user: safeUser });
});

// PUT /api/auth/profile
authRouter.put('/profile', authMiddleware, (req: AuthRequest, res: Response) => {
  const { name, preferredLanguage, spiritualGoal } = req.body;
  const updated = db.updateUser(req.userId!, {
    ...(name !== undefined && { name }),
    ...(preferredLanguage !== undefined && { preferredLanguage }),
    ...(spiritualGoal !== undefined && { spiritualGoal })
  });

  if (!updated) {
    return res.status(404).json({ error: 'User not found.' });
  }
  const { passwordHash: _, ...safeUser } = updated;
  return res.json({ user: safeUser });
});
