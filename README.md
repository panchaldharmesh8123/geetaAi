# 🪷 Geeta AI: Spiritual Healing & Life Guide

A full-stack, cross-platform, responsive Web & Mobile application designed as a compassionate spiritual mental-health companion to relieve depression, overthinking, anxiety, heartbreak, and daily life dilemmas using the timeless wisdom of the **Bhagavad Gita**.

---

## 🌟 Key Features

### 1. 🔐 User Authentication & Onboarding
- **Sign In & Sign Up** with encrypted passwords and JWT tokens.
- **Instant Guest Mode (1-Click Access)** for immediate spiritual solace without friction.
- **Password Reset Flow** for recovery.
- **Spiritual Persona Profile**: Define primary spiritual goals (Anxiety Relief, Overcoming Overthinking, Career Dilemma, Inner Peace) and language preference.

### 2. 🪈 Audio & Immersive Spiritual Aesthetic (UI/UX)
- **Peaceful Vedic Theme**: Soft ivory/cream background (`#FDFBF7`), warm saffron/golden highlights (`#D97706`), slate navy typography (`#1E293B`), and sacred mandala watermarks.
- **Ambient Vedic Soundscapes (Floating Mini Player)**:
  - Built-in Web Audio synthesis (zero external audio dependency, 100% offline & instantaneous):
    1. *Krishna Bansuri (Flute) Meditation* (Raag Yaman melody)
    2. *Sacred 432Hz Om Resonance* (Theta healing frequency)
    3. *Divine Vedic Tambura* (4-string harmonic drone)
    4. *Peaceful Temple Chimes & Forest*
  - Controls: Play/Pause, Track Selector, Volume Slider, and Mute button.

### 3. 💬 Gemini / ChatGPT-Style Chat Interface
- **Sidebar (Session Management)**:
  - Create "New Divine Guidance" sessions.
  - Real-time search filter for past conversations.
  - Inline chat session renaming & deletion.
- **Real-Time Streaming & Interaction**:
  - **Edit Message Feature (Like Gemini)**: Hover over any sent prompt, click "Edit", modify your dilemma, and regenerate a fresh branch of Lord Krishna's guidance.
  - **Action Tools per Response**:
    - 📋 **Copy to Clipboard**
    - 🔊 **Text-to-Speech (Read Aloud)** in English, Hindi, or Gujarati.
    - 📲 **Share on WhatsApp** (formatted with Sanskrit Shloka and wisdom quote).
    - 🔖 **Bookmark / Save Shloka** to personal favorites list.
    - 🔄 **Regenerate Answer**.
  - **Voice Input (Speech-to-Text)** via Web Speech Recognition API.
  - **Multi-language Selector** (English, हिन्दी, ગુજરાતી).

### 4. 📜 Strict Bhagavad Gita 5-Point Response Structure
Every response follows:
1. 🕊️ **Empathy & Mind Calm**: 1-2 warm, validating, soothing sentences to immediately reduce emotional distress.
2. 📜 **Exact Shloka Citation**: Chapter & Verse number, original Sanskrit in Devanagari script, transliteration, and translation.
3. 🕉️ **Bhagavad Gita Saar (Deep Meaning)**: The spiritual and psychological context.
4. 🌿 **3 Practical Life Solutions**: Step-by-step actionable daily routine practices.
5. 🪷 **Language Fidelity**: Direct matching of the user's language (English, Hindi, or Gujarati).

### 5. 🧰 Additional Spiritual Companion Tools
- 🌅 **Daily Blessed Shloka Card**: Morning reflection with audio playback.
- 🧘 **Spiritual Mood Alleviator**: Fast-track remedies for Anxiety, Depression, Overthinking, Heartbreak, Anger, and Confusion.
- 📖 **18 Chapters Gita Explorer**: Interactive chapter directory with Sanskrit names and summaries.
- 🔖 **Saved Shlokas Vault**: Dedicated drawer to review, search, listen to, and share all saved verses.
- ⚙️ **Settings Modal**: Optional Google Gemini API key configuration (with built-in Gita engine fallback).

---

## 🚀 Running the Application

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Start Backend Server
```bash
npm run dev:server
```
*Backend runs on `http://localhost:5000`*

### 3. Start Frontend Client (Web & Mobile View)
```bash
npm run dev:client
```
*Frontend runs on `http://localhost:3000`*

---

## 📱 Mobile & Cross-Platform Support
- **Responsive Layout**: Designed mobile-first for smartphones, tablets, and desktops.
- **PWA Ready**: Can be added to home screen on iOS (Safari: Share -> Add to Home Screen) and Android (Chrome: Install App) to run full-screen without browser chrome.
