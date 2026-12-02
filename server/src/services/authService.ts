import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { config } from '../config';
import { db, User } from '../db';

export class AuthService {
  public static async register(
    email: string,
    password: string,
    name: string,
    preferredLanguage: 'en' | 'hi' | 'gu' = 'en',
    spiritualGoal?: string
  ): Promise<{ user: Omit<User, 'passwordHash'>; token: string }> {
    const existing = db.findUserByEmail(email);
    if (existing) {
      throw new Error('An account with this email already exists.');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser: User = {
      id: uuidv4(),
      email: email.trim().toLowerCase(),
      name: name.trim() || 'Devotee',
      passwordHash,
      isGuest: false,
      preferredLanguage,
      spiritualGoal: spiritualGoal || 'Inner Peace & Clarity',
      createdAt: new Date().toISOString()
    };

    db.createUser(newUser);
    const token = this.generateToken(newUser);

    const { passwordHash: _, ...safeUser } = newUser;
    return { user: safeUser, token };
  }

  public static async login(
    email: string,
    password: string
  ): Promise<{ user: Omit<User, 'passwordHash'>; token: string }> {
    const user = db.findUserByEmail(email);
    if (!user || !user.passwordHash) {
      throw new Error('Invalid email or password.');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new Error('Invalid email or password.');
    }

    const token = this.generateToken(user);
    const { passwordHash: _, ...safeUser } = user;
    return { user: safeUser, token };
  }

  public static async guestLogin(
    preferredLanguage: 'en' | 'hi' | 'gu' = 'en',
    spiritualGoal?: string
  ): Promise<{ user: Omit<User, 'passwordHash'>; token: string }> {
    const guestId = uuidv4();
    const guestUser: User = {
      id: guestId,
      email: `guest_${guestId.substring(0, 8)}@geeta.ai`,
      name: 'Spiritual Seeker',
      isGuest: true,
      preferredLanguage,
      spiritualGoal: spiritualGoal || 'Mental Calm & Guidance',
      createdAt: new Date().toISOString()
    };

    db.createUser(guestUser);
    const token = this.generateToken(guestUser);
    return { user: guestUser, token };
  }

  public static async resetPassword(email: string, newPassword: string): Promise<boolean> {
    const user = db.findUserByEmail(email);
    if (!user) {
      throw new Error('No account found with this email address.');
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(newPassword, salt);
    db.updateUser(user.id, { passwordHash });
    return true;
  }

  public static generateToken(user: User): string {
    return jwt.sign(
      { id: user.id, email: user.email, isGuest: user.isGuest },
      config.jwtSecret,
      { expiresIn: '30d' }
    );
  }

  public static verifyToken(token: string): { id: string; email: string; isGuest: boolean } {
    return jwt.verify(token, config.jwtSecret) as { id: string; email: string; isGuest: boolean };
  }
}
