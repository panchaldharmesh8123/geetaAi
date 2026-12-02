import React, { createContext, useContext, useState, useEffect } from 'react';
import { vedicAudio, SoundTrackId, SOUND_TRACKS, SoundTrackInfo } from '../components/audio/audioSynthesizer';

interface AudioContextType {
  isPlaying: boolean;
  currentTrack: SoundTrackId;
  volume: number;
  isMuted: boolean;
  tracks: SoundTrackInfo[];
  togglePlay: () => void;
  setTrack: (track: SoundTrackId) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTrack, setCurrentTrack] = useState<SoundTrackId>('flute');
  const [volume, setVolumeState] = useState<number>(0.4);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [prevVolume, setPrevVolume] = useState<number>(0.4);

  const togglePlay = () => {
    const newState = vedicAudio.toggle(currentTrack);
    setIsPlaying(newState);
  };

  const setTrack = (trackId: SoundTrackId) => {
    setCurrentTrack(trackId);
    if (isPlaying) {
      vedicAudio.play(trackId);
    }
  };

  const handleSetVolume = (vol: number) => {
    setVolumeState(vol);
    if (vol > 0 && isMuted) {
      setIsMuted(false);
    }
    vedicAudio.setVolume(vol);
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      handleSetVolume(prevVolume || 0.4);
    } else {
      setPrevVolume(volume);
      setIsMuted(true);
      vedicAudio.setVolume(0);
      setVolumeState(0);
    }
  };

  return (
    <AudioContext.Provider
      value={{
        isPlaying,
        currentTrack,
        volume,
        isMuted,
        tracks: SOUND_TRACKS,
        togglePlay,
        setTrack,
        setVolume: handleSetVolume,
        toggleMute
      }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
};
