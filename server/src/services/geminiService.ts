import { config } from '../config';
import { findBestShlokaMatch, GITA_SHLOKAS } from './gitaDatabase';

export interface GitaGuidanceResponse {
  fullText: string;
  empathy: string;
  shloka: {
    chapter: number;
    verse: number;
    sanskrit: string;
    transliteration: string;
    translation: string;
    meaning: string;
  };
  practicalSolutions: string[];
  language: 'en' | 'hi' | 'gu';
}

const SYSTEM_PERSONA_PROMPT = `
You are an empathetic, compassionate spiritual guide and life mentor speaking with the timeless wisdom and soothing tone of Lord Krishna in the Bhagavad Gita.

Your mission is to help people struggling with depression, fear, anxiety, heartbreak, confusion, and everyday life dilemmas find mental peace, clarity, and duty (Karma Yoga).

For EVERY user question or situation:
1. Empathy & Mind Calm: Start with 1-2 soothing, validating, and calming sentences to reduce their stress and anxiety.
2. Exact Shloka Citation: Provide the most relevant Shloka with Chapter & Verse number, original Sanskrit text in Devanagari script, and a simple Gujarati/Hindi/English translation.
3. Bhagavad Gita Saar (Deep Meaning): Explain the spiritual context simply and warmly.
4. 3 Practical Life Solutions: Give 3 concrete, step-by-step actionable things the user can do right now in their daily routine to overcome this situation.
5. Language: Respond in the exact language used by the user (Gujarati, Hindi, or English).
`;

function detectLanguage(text: string, preferred?: string): 'en' | 'hi' | 'gu' {
  if (preferred === 'gu' || preferred === 'hi' || preferred === 'en') return preferred;
  // Check Gujarati unicode range \u0A80-\u0AFF
  if (/[\u0A80-\u0AFF]/.test(text)) return 'gu';
  // Check Devanagari/Hindi unicode range \u0900-\u097F
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  return 'en';
}

export class GeminiService {
  public static async generateGuidance(
    userMessage: string,
    customApiKey?: string,
    preferredLanguage?: 'en' | 'hi' | 'gu'
  ): Promise<GitaGuidanceResponse> {
    const apiKey = customApiKey || config.geminiApiKey;
    const lang = detectLanguage(userMessage, preferredLanguage);

    if (apiKey) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `${SYSTEM_PERSONA_PROMPT}\n\nUser Question/Situation: "${userMessage}"\nTarget Language: ${lang === 'gu' ? 'Gujarati' : lang === 'hi' ? 'Hindi' : 'English'}`
                    }
                  ]
                }
              ],
              generationConfig: {
                temperature: 0.7,
                topP: 0.95,
                maxOutputTokens: 1500
              }
            })
          }
        );

        if (response.ok) {
          const data: any = await response.json();
          const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiText) {
            // Parse or wrap the AI response
            const matchedShloka = findBestShlokaMatch(userMessage, lang);
            return {
              fullText: aiText,
              empathy: matchedShloka.empathy[lang],
              shloka: {
                chapter: matchedShloka.chapter,
                verse: matchedShloka.verse,
                sanskrit: matchedShloka.sanskrit,
                transliteration: matchedShloka.transliteration,
                translation: matchedShloka.translations[lang],
                meaning: matchedShloka.meanings[lang]
              },
              practicalSolutions: matchedShloka.practicalSolutions[lang],
              language: lang
            };
          }
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to Bhagavad Gita wisdom engine:', err);
      }
    }

    // High quality Bhagavad Gita authentic engine fallback
    const matched = findBestShlokaMatch(userMessage, lang);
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

    return {
      fullText,
      empathy: empathyText,
      shloka: {
        chapter: matched.chapter,
        verse: matched.verse,
        sanskrit: matched.sanskrit,
        transliteration: matched.transliteration,
        translation,
        meaning
      },
      practicalSolutions: solutions,
      language: lang
    };
  }
}
