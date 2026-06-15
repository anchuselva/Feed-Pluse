import { Activity } from 'lucide-react';
import { cn } from '../lib/utils';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <div className={cn('group inline-flex items-center gap-3', className)}>
      <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-[1.1rem] border border-cyan-300/30 bg-slate-950 text-cyan-200 shadow-lg shadow-cyan-500/20">
        <div className="absolute inset-0 bg-[conic-gradient(from_210deg,rgba(34,211,238,.45),transparent_35%,rgba(139,92,246,.5),transparent_70%)] transition-transform duration-1000 ease-out group-hover:rotate-[210deg]" />
        <Activity className="relative h-5 w-5" strokeWidth={2.4} />
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-display text-[1.05rem] font-semibold tracking-[-0.045em] text-white">FeedPulse</div>
          <div className="mt-1.5 flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-cyan-300/70">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Signal online
          </div>
        </div>
      )}
    </div>
  );
}
