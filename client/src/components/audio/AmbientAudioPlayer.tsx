import React, { useState } from 'react';
import { useAudio } from '../../context/AudioContext';
import { Volume2, VolumeX, Play, Pause, ChevronUp, ChevronDown, Music, Sparkles } from 'lucide-react';
import { SoundTrackId } from './audioSynthesizer';

export const AmbientAudioPlayer: React.FC = () => {
  const { isPlaying, currentTrack, volume, isMuted, tracks, togglePlay, setTrack, setVolume, toggleMute } = useAudio();
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const activeTrackInfo = tracks.find(t => t.id === currentTrack) || tracks[0];

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
      {/* Expanded Track Selection Panel */}
      {isExpanded && (
        <div className="mb-2 w-72 sm:w-80 bg-white/95 backdrop-blur-xl p-4 rounded-2xl shadow-divine border border-amber-200/80 transition-all duration-300 animate-in fade-in slide-in-from-bottom-3 text-vedic-navy">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-amber-100">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-vedic-gold" />
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-800 font-cinzel">
                Ambient Vedic Soundscapes
              </span>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-md"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Track List */}
          <div className="space-y-1.5 mb-4">
            {tracks.map(t => {
              const isCurrent = t.id === currentTrack;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTrack(t.id);
                    if (!isPlaying) togglePlay();
                  }}
                  className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between text-xs ${
                    isCurrent
                      ? 'bg-amber-500/15 border border-amber-300 font-semibold text-amber-900 shadow-sm'
                      : 'hover:bg-amber-50/70 border border-transparent text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="text-base">{t.icon}</span>
                    <div className="truncate">
                      <p className="truncate font-medium">{t.name}</p>
                      <p className="text-[10px] text-slate-500 truncate">{t.subtitle}</p>
                    </div>
                  </div>
                  {isCurrent && isPlaying && (
                    <div className="flex items-end gap-0.5 h-3.5 shrink-0 pl-2">
                      <span className="w-0.5 bg-amber-600 audio-bar-1 rounded-full inline-block"></span>
                      <span className="w-0.5 bg-amber-600 audio-bar-2 rounded-full inline-block"></span>
                      <span className="w-0.5 bg-amber-600 audio-bar-3 rounded-full inline-block"></span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-3 pt-2 border-t border-amber-100">
            <button
              onClick={toggleMute}
              className="p-1.5 text-amber-700 hover:bg-amber-100/60 rounded-lg transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={e => setVolume(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-amber-100 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
            <span className="text-[10px] font-mono text-slate-500 w-8 text-right">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </div>
        </div>
      )}

      {/* Floating Pill Bar */}
      <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-full shadow-divine border border-amber-200/90 text-vedic-navy hover:shadow-divine-lg transition-all duration-300">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
            isPlaying
              ? 'bg-gradient-to-tr from-amber-600 to-amber-500 text-white shadow-md shadow-amber-500/30'
              : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
          }`}
          title={isPlaying ? 'Pause ambient flute' : 'Play peaceful flute tone'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
        </button>

        {/* Info & Expand */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 text-left pr-1 group"
        >
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold text-amber-900 group-hover:text-amber-700 transition-colors flex items-center gap-1">
              <span>{activeTrackInfo.icon}</span>
              <span className="max-w-[110px] sm:max-w-[140px] truncate">{activeTrackInfo.name}</span>
            </span>
            <span className="text-[9px] text-slate-500 flex items-center gap-1">
              {isPlaying ? (
                <span className="text-emerald-600 font-medium">Playing Peaceful Loop</span>
              ) : (
                <span>Click to Meditate</span>
              )}
            </span>
          </div>
          {isExpanded ? (
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          )}
        </button>

        {/* Mute quick button */}
        <button
          onClick={toggleMute}
          className="p-1.5 text-slate-500 hover:text-amber-800 rounded-full hover:bg-amber-50 transition-colors ml-0.5"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted || volume === 0 ? <VolumeX className="w-3.5 h-3.5 text-red-500" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
