import { ArrowUpRight, BrainCircuit, MessageSquareText } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface PublicNavbarProps {
  onAdminClick: () => void;
}

export function PublicNavbar({ onAdminClick }: PublicNavbarProps) {
  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <nav className="nav-capsule hairline-panel flex items-center justify-between rounded-[1.4rem] bg-slate-950/70 px-3 py-3 backdrop-blur-2xl sm:px-4">
        <BrandMark />
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 md:flex">
          <a href="#feedback-form" className="nav-link-line inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
            <MessageSquareText className="h-3.5 w-3.5 text-cyan-300" /> Share signal
          </a>
          <a href="#ai-coach" className="nav-link-line inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white">
            <BrainCircuit className="h-3.5 w-3.5 text-violet-300" /> AI coach
          </a>
        </div>
        <button type="button" onClick={onAdminClick} className="shine-button inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/15 transition hover:-translate-y-0.5">
          Control room <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </nav>
    </header>
  );
}
