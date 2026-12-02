class TTSService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private isSpeakingState = false;
  private speakingMessageId: string | null = null;
  private listeners: Set<(isSpeaking: boolean, messageId: string | null) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  public subscribe(callback: (isSpeaking: boolean, messageId: string | null) => void) {
    this.listeners.add(callback);
    return () => {
      this.listeners.delete(callback);
    };
  }

  private notify() {
    this.listeners.forEach(cb => cb(this.isSpeakingState, this.speakingMessageId));
  }

  public speak(text: string, messageId: string, language: 'en' | 'hi' | 'gu' = 'en', rate = 0.95, pitch = 1.0) {
    if (!this.synth) {
      console.warn('Speech synthesis not supported in this browser.');
      return;
    }

    // If currently speaking this message, toggle stop
    if (this.isSpeakingState && this.speakingMessageId === messageId) {
      this.stop();
      return;
    }

    this.stop();

    // Clean markdown characters for pleasant speech
    const cleanText = text
      .replace(/[#>*\-_`~\[\]\(\)]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = rate;
    utterance.pitch = pitch;

    // Pick appropriate voice
    const voices = this.synth.getVoices();
    let voice = null;

    if (language === 'hi') {
      utterance.lang = 'hi-IN';
      voice = voices.find(v => v.lang.includes('hi') || v.name.toLowerCase().includes('hindi'));
    } else if (language === 'gu') {
      utterance.lang = 'gu-IN';
      voice = voices.find(v => v.lang.includes('gu') || v.name.toLowerCase().includes('gujarati'));
    } else {
      utterance.lang = 'en-US';
      voice = voices.find(v => v.lang.includes('en-IN') || (v.lang.includes('en') && v.name.includes('Natural')));
    }

    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      this.isSpeakingState = true;
      this.speakingMessageId = messageId;
      this.notify();
    };

    utterance.onend = () => {
      this.isSpeakingState = false;
      this.speakingMessageId = null;
      this.notify();
    };

    utterance.onerror = (e) => {
      console.warn('TTS error:', e);
      this.isSpeakingState = false;
      this.speakingMessageId = null;
      this.notify();
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  public stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.isSpeakingState = false;
    this.speakingMessageId = null;
    this.notify();
  }

  public get isSpeaking(): boolean {
    return this.isSpeakingState;
  }

  public get currentMessageId(): string | null {
    return this.speakingMessageId;
  }
}

export const tts = new TTSService();
