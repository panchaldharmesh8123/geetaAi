import React from 'react';

export const MandalaWatermark: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-40">
      {/* Top right sacred mandala */}
      <svg
        className="absolute -top-32 -right-32 w-96 h-96 text-amber-500/10 animate-spin-slow"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.75" />
        <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <path
          d="M 50 5 Q 60 25 50 50 Q 40 25 50 5 Z M 50 95 Q 60 75 50 50 Q 40 75 50 95 Z M 5 50 Q 25 60 50 50 Q 25 40 5 50 Z M 95 50 Q 75 60 50 50 Q 75 40 95 50 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        <path
          d="M 18 18 Q 38 32 50 50 Q 32 38 18 18 Z M 82 82 Q 62 68 50 50 Q 68 62 82 82 Z M 18 82 Q 32 62 50 50 Q 38 68 18 82 Z M 82 18 Q 68 38 50 50 Q 62 32 82 18 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
        />
      </svg>

      {/* Bottom left sacred mandala */}
      <svg
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] text-amber-600/10 animate-spin-slow"
        style={{ animationDirection: 'reverse', animationDuration: '36s' }}
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.4" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.6" strokeDasharray="1,2" />
        <circle cx="50" cy="50" r="28" fill="none" stroke="currentColor" strokeWidth="0.5" />
        <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="0.8" />
        <path
          d="M 50 2 Q 58 25 50 50 Q 42 25 50 2 Z M 50 98 Q 58 75 50 50 Q 42 75 50 98 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.6"
        />
      </svg>
    </div>
  );
};
