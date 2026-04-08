import { Palette, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Theme } from '@/lib/themes';

interface ThemeSwitcherProps {
  themes: Theme[];
  activeTheme: Theme;
  onChangeTheme: (id: string) => void;
}

export function ThemeSwitcher({ themes, activeTheme, onChangeTheme }: ThemeSwitcherProps) {
  return (
    <div className="flex items-center gap-4 px-4 py-2 bg-white/40 backdrop-blur-md rounded-full border border-border self-center sm:self-auto">
      <div className="flex items-center gap-2 pr-2 border-r border-border">
        <Palette size={16} className="text-foreground/60" />
        <span className="text-xs font-bold text-foreground/60 tracking-wider uppercase">Theme</span>
      </div>
      <div className="flex gap-2">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onChangeTheme(theme.id)}
            className={cn(
              "w-6 h-6 rounded-full border-2 transition-all hover:scale-110 relative flex items-center justify-center",
              activeTheme.id === theme.id ? "border-foreground/20 ring-2 ring-[var(--ring)]" : "border-transparent"
            )}
            style={{ backgroundColor: theme.colors.accent }}
            title={theme.name}
          >
            {activeTheme.id === theme.id && (
              <Check size={12} className="text-white" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
