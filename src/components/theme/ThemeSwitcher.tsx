import { motion } from 'framer-motion';
import { Moon, Sun, Sunrise } from 'lucide-react';
import type { ThemeMode } from '../../hooks/useTheme';

interface ThemeSwitcherProps {
  theme: ThemeMode;
  onChange: (mode: ThemeMode) => void;
}

const OPTIONS: { mode: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { mode: 'day', label: 'Day', icon: Sun },
  { mode: 'dusk', label: 'Dusk', icon: Sunrise },
  { mode: 'night', label: 'Night', icon: Moon },
];

export function ThemeSwitcher({ theme, onChange }: ThemeSwitcherProps) {
  return (
    <div
      role="radiogroup"
      aria-label="Color theme"
      className="inline-flex items-center rounded-full p-0.5"
      style={{
        backgroundColor: 'var(--bg-solid)',
        border: '1px solid var(--border)',
      }}
    >
      {OPTIONS.map(({ mode, label, icon: Icon }) => {
        const selected = theme === mode;
        return (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={`${label} mode`}
            title={`${label} mode`}
            onClick={() => onChange(mode)}
            className="relative inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11.5px] font-medium transition-colors"
            style={{
              color: selected ? 'var(--ink)' : 'var(--ink-muted)',
            }}
          >
            {selected && (
              <motion.span
                layoutId="theme-switcher-thumb"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-full shadow-sm"
                style={{
                  backgroundColor: 'var(--bg)',
                  border: '1px solid var(--border)',
                }}
              />
            )}
            <Icon className="relative z-10 h-3 w-3" aria-hidden="true" />
            <span className="relative z-10 hidden sm:inline">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
