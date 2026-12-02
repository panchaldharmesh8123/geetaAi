import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env') });

export const config = {
  port: parseInt(process.env.PORT || '5000', 10),
  jwtSecret: process.env.JWT_SECRET || 'geeta_ai_sacred_secret_key_2026_om_shanti',
  geminiApiKey: process.env.GEMINI_API_KEY || '',
  dbPath: path.join(__dirname, '../data')
};
