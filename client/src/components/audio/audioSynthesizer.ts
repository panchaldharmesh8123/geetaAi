export type SoundTrackId = 'flute' | 'om432' | 'tambura' | 'temple';

export interface SoundTrackInfo {
  id: SoundTrackId;
  name: string;
  subtitle: string;
  description: string;
  icon: string;
}

export const SOUND_TRACKS: SoundTrackInfo[] = [
  {
    id: 'flute',
    name: 'Krishna Bansuri Meditation',
    subtitle: 'Soothing Divine Flute Tones',
    description: 'Gentle, continuous melody in Raag Yaman to dissolve mental worry.',
    icon: '🪈'
  },
  {
    id: 'om432',
    name: 'Sacred 432Hz Om Resonance',
    subtitle: 'Healing Theta Frequency',
    description: 'Deep meditative drone calibrated to the universal 432Hz harmony.',
    icon: '🕉️'
  },
  {
    id: 'tambura',
    name: 'Divine Vedic Tambura',
    subtitle: 'Harmonic Tanpura Drone',
    description: 'Traditional 4-string acoustic resonant drone for spiritual contemplation.',
    icon: '🪕'
  },
  {
    id: 'temple',
    name: 'Peaceful Temple Chimes',
    subtitle: 'Sacred Forest & Bell Chants',
    description: 'Gentle silver bells and soothing ambient mountain wind resonance.',
    icon: '🔔'
  }
];

class VedicAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private currentTrack: SoundTrackId = 'flute';
  private timer: number | null = null;
  private activeNodes: (AudioNode | OscillatorNode)[] = [];
  private volume = 0.45;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public play(trackId: SoundTrackId = this.currentTrack) {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.stop();
    this.currentTrack = trackId;
    this.isPlaying = true;

    if (trackId === 'flute') {
      this.playFluteMelody();
    } else if (trackId === 'om432') {
      this.playOmDrone();
    } else if (trackId === 'tambura') {
      this.playTamburaDrone();
    } else if (trackId === 'temple') {
      this.playTempleChimes();
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.timer) {
      window.clearInterval(this.timer);
      this.timer = null;
    }

    this.activeNodes.forEach(node => {
      try {
        if ('stop' in node && typeof node.stop === 'function') {
          node.stop();
        }
        node.disconnect();
      } catch (e) {}
    });
    this.activeNodes = [];
  }

  public toggle(trackId?: SoundTrackId): boolean {
    if (this.isPlaying && (!trackId || trackId === this.currentTrack)) {
      this.stop();
      return false;
    } else {
      this.play(trackId || this.currentTrack);
      return true;
    }
  }

  public getStatus(): { isPlaying: boolean; track: SoundTrackId; volume: number } {
    return {
      isPlaying: this.isPlaying,
      track: this.currentTrack,
      volume: this.volume
    };
  }

  // --- SOUND SYNTHESIS ENGINES ---

  // 1. Krishna Bansuri Flute Synth
  private playFluteMelody() {
    if (!this.ctx || !this.masterGain) return;

    // Raag Yaman / Bhupali scale notes (Hz)
    // C#4 based: D4, E4, F#4, A4, B4, C#5, D5
    const notes = [293.66, 329.63, 369.99, 440.0, 493.88, 554.37, 587.33, 659.25, 739.99];
    
    // Play warm background drone
    const droneOsc = this.ctx.createOscillator();
    const droneGain = this.ctx.createGain();
    droneOsc.type = 'triangle';
    droneOsc.frequency.setValueAtTime(146.83, this.ctx.currentTime); // D3 fundamental
    droneGain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    droneOsc.connect(droneGain);
    droneGain.connect(this.masterGain);
    droneOsc.start();
    this.activeNodes.push(droneOsc, droneGain);

    const playFluteNote = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;

      const freq = notes[Math.floor(Math.random() * notes.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Soft sine flute waveform with vibrato
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Add gentle vibrato LFO
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(4.8, this.ctx.currentTime); // 4.8 Hz vibrato
      lfoGain.gain.setValueAtTime(2.5, this.ctx.currentTime);
      lfo.connect(osc.frequency);
      lfo.start();

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      const duration = 2.8 + Math.random() * 2.2;

      // Soft envelope attack and decay
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.1);
      lfo.stop(now + duration + 0.1);

      this.activeNodes.push(osc, gain, filter, lfo, lfoGain);
    };

    playFluteNote();
    this.timer = window.setInterval(playFluteNote, 3200);
  }

  // 2. Sacred 432Hz Om Drone
  private playOmDrone() {
    if (!this.ctx || !this.masterGain) return;

    const baseFreq = 108; // Sacred harmonic octave of 432
    const freqs = [baseFreq, baseFreq * 2, 432, 432 * 1.5, 432 * 2];

    freqs.forEach((f, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f + (idx * 0.35), this.ctx!.currentTime); // subtle binaural phase

      gain.gain.setValueAtTime(0.04 / (idx + 1), this.ctx!.currentTime);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start();
      this.activeNodes.push(osc, gain);
    });
  }

  // 3. Divine Tambura Drone
  private playTamburaDrone() {
    if (!this.ctx || !this.masterGain) return;

    // Classic Sa-Pa-Sa-Sa strings (D pitch)
    const pitches = [220.0, 293.66, 293.66, 146.83];
    let stringIdx = 0;

    const pluckString = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;

      const freq = pitches[stringIdx % pitches.length];
      stringIdx++;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(650, this.ctx.currentTime);
      filter.Q.setValueAtTime(4.0, this.ctx.currentTime); // Tambura rich resonance

      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 3.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 3.3);
      this.activeNodes.push(osc, gain, filter);
    };

    pluckString();
    this.timer = window.setInterval(pluckString, 1100);
  }

  // 4. Temple Chimes & Forest
  private playTempleChimes() {
    if (!this.ctx || !this.masterGain) return;

    const bellPitches = [880, 1046.5, 1318.5, 1567.98, 1760];

    const ringBell = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;

      const freq = bellPitches[Math.floor(Math.random() * bellPitches.length)];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      const now = this.ctx.currentTime;
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 4.6);
      this.activeNodes.push(osc, gain);
    };

    ringBell();
    this.timer = window.setInterval(ringBell, 2800);
  }
}

export const vedicAudio = new VedicAudioSynthesizer();
