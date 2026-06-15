import { useState } from 'react';
import { BarChart3, ChevronLeft, LayoutDashboard, Menu, MessageSquare, Moon, Radio, Sun, X } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { BrandMark } from './BrandMark';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: 'dashboard' | 'feedback' | 'analytics';
  onTabChange: (tab: 'dashboard' | 'feedback' | 'analytics') => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [compact, setCompact] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const menuItems = [
    { id: 'dashboard' as const, label: 'Overview', caption: 'Signal health', icon: LayoutDashboard, number: '01' },
    { id: 'feedback' as const, label: 'Inbox', caption: 'Customer voices', icon: MessageSquare, number: '02' },
    { id: 'analytics' as const, label: 'Patterns', caption: 'Trends and themes', icon: BarChart3, number: '03' },
  ];

  const chooseTab = (tab: 'dashboard' | 'feedback' | 'analytics') => {
    onTabChange(tab);
    setMobileOpen(false);
  };

  return (
    <>
      {mobileOpen && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden" onClick={() => setMobileOpen(false)} />}

      <aside className={cn(
        'fixed left-3 top-3 z-50 flex h-[calc(100vh-1.5rem)] flex-col overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#080f20]/95 text-slate-100 shadow-2xl shadow-black/30 backdrop-blur-2xl transition-all duration-500',
        compact ? 'w-[5.25rem]' : 'w-[17rem]',
        mobileOpen ? 'translate-x-0' : '-translate-x-[120%] lg:translate-x-0',
      )}>
        <div className="relative border-b border-white/10 p-4">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent" />
          <div className="flex items-center justify-between gap-2">
            <BrandMark compact={compact} />
            {!compact && (
              <button onClick={() => setCompact(true)} className="rounded-xl border border-white/10 p-2 text-slate-400 transition hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-cyan-200">
                <ChevronLeft className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="px-3 pt-5">
          {!compact && <p className="px-3 text-[0.6rem] font-bold uppercase tracking-[0.28em] text-slate-500">Control room</p>}
          <nav className="mt-3 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button key={item.id} onClick={() => chooseTab(item.id)} className={cn(
                  'group relative flex w-full items-center gap-3 overflow-hidden rounded-2xl border px-3 py-3 text-left transition-all duration-300',
                  active ? 'border-cyan-300/25 bg-cyan-300/10 text-white shadow-lg shadow-cyan-500/10' : 'border-transparent text-slate-400 hover:border-white/10 hover:bg-white/5 hover:text-white',
                )}>
                  {active && <span className="absolute bottom-3 left-0 top-3 w-0.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,.8)]" />}
                  <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition', active ? 'bg-cyan-300 text-slate-950' : 'bg-white/5 group-hover:bg-white/10')}>
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  {!compact && (
                    <>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">{item.label}</span>
                        <span className="mt-0.5 block truncate text-[0.65rem] text-slate-500">{item.caption}</span>
                      </span>
                      <span className="font-mono text-[0.6rem] text-slate-600">{item.number}</span>
                    </>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto space-y-3 p-3">
          {!compact && (
            <div className="rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.06] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200"><Radio className="h-3.5 w-3.5 animate-pulse" /> Listening live</div>
              <p className="mt-2 text-[0.68rem] leading-5 text-slate-400">AI is sorting incoming customer signals.</p>
            </div>
          )}
          <button onClick={toggleTheme} className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3 text-slate-400 transition hover:bg-white/10 hover:text-white">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5">{theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</span>
            {!compact && <span className="text-sm font-semibold">{theme === 'dark' ? 'Light interface' : 'Dark interface'}</span>}
          </button>
          {compact && <button onClick={() => setCompact(false)} className="flex w-full items-center justify-center rounded-2xl border border-white/10 p-3 text-slate-400 hover:bg-white/10 hover:text-white"><Menu className="h-4 w-4" /></button>}
        </div>
      </aside>

      <button onClick={() => setMobileOpen(true)} className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/30 bg-slate-950 text-cyan-200 shadow-xl shadow-cyan-500/20 lg:hidden">
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
    </>
  );
}
