import { motion } from 'motion/react';

const points = [
  { x: 26, y: 86 }, { x: 70, y: 86 }, { x: 98, y: 48 },
  { x: 130, y: 112 }, { x: 165, y: 28 }, { x: 202, y: 86 }, { x: 250, y: 86 },
];

export function SignalSculpture() {
  return (
    <div className="signal-sculpture relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-black/20 px-5 py-4">
      <div className="mb-3 flex items-center justify-between text-[0.6rem] font-bold uppercase tracking-[0.24em] text-slate-500">
        <span>Live signal</span><span className="font-mono text-cyan-300/70">FP-24.6</span>
      </div>
      <svg viewBox="0 0 276 140" className="w-full" aria-hidden="true">
        <defs>
          <linearGradient id="pulseStroke" x1="0" x2="1">
            <stop offset="0%" stopColor="#67e8f9" stopOpacity=".15" />
            <stop offset="55%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#a78bfa" stopOpacity=".2" />
          </linearGradient>
        </defs>
        {[28, 58, 88, 118].map((line) => <line key={line} x1="0" x2="276" y1={line} y2={line} stroke="white" strokeOpacity=".045" />)}
        <motion.path
          d="M 0 86 L 70 86 L 98 48 L 130 112 L 165 28 L 202 86 L 276 86"
          fill="none"
          stroke="url(#pulseStroke)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />
        {points.map((point, index) => (
          <motion.circle
            key={`${point.x}-${point.y}`}
            cx={point.x}
            cy={point.y}
            r="3"
            fill={index === 4 ? '#a78bfa' : '#67e8f9'}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 1.5, 1], opacity: 1 }}
            transition={{ delay: 0.55 + index * 0.1, duration: 0.6 }}
          />
        ))}
      </svg>
      <div className="absolute inset-x-5 bottom-4 h-px overflow-hidden bg-white/5">
        <div className="signal-line h-full w-full" />
      </div>
    </div>
  );
}
