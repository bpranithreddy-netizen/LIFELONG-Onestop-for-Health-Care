import { Home, Stethoscope, HeartPulse, User } from 'lucide-react';
import { DoctorCLogo } from './DoctorCLogo';
import type { AppTab } from '../types/healthcare';

interface TopHeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onQuickBook: () => void;
}

interface BottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'doctors', label: 'Doctors', icon: Stethoscope },
  { id: 'health', label: 'Health', icon: HeartPulse },
  { id: 'profile', label: 'Profile', icon: User },
];

export function TopHeader({
  activeTab,
  onSelectTab,
  onQuickBook,
}: TopHeaderProps) {
  return (
    <>
      {/* Desktop Top Bar (scrolls naturally with content, seamless background matching page) */}
      <header className="hidden md:block">
        <div className="max-w-6xl mx-auto px-6 pt-5 pb-2 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xl"
            aria-label="LIFELONG Home"
          >
            <DoctorCLogo size="sm" />
          </button>

          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isActive
                      ? 'text-teal-700 border-teal-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onQuickBook}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-700"
          >
            Book Visit
          </button>
        </div>
      </header>

      {/* Mobile Header (scrolls naturally with content, seamless background matching middle section) */}
      <header className="md:hidden px-4 pt-4 pb-1 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-xl"
          aria-label="LIFELONG Home"
        >
          <DoctorCLogo size="sm" />
        </button>
        <button
          type="button"
          onClick={onQuickBook}
          className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-sky-50 text-sky-800 hover:bg-sky-100 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          Book Visit
        </button>
      </header>
    </>
  );
}

export function BottomNav({ activeTab, onSelectTab }: BottomNavProps) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden shrink-0 z-40 h-14 bg-white border-t border-slate-200 px-2"
    >
      <div className="grid grid-cols-4 h-full max-w-md mx-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                isActive
                  ? 'text-teal-700'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon
                className="w-5 h-5"
                strokeWidth={isActive ? 2.4 : 1.9}
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
