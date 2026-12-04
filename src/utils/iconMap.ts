import {
  Trophy,
  Microscope,
  Monitor,
  Medal,
  BookOpen,
  Megaphone,
  FlaskConical,
  Dumbbell,
  ShieldCheck,
  Sparkles,
  Award,
  Mic,
  Atom,
  Bot,
  FileText,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  microscope: Microscope,
  monitor: Monitor,
  medal: Medal,
  book: BookOpen,
  megaphone: Megaphone,
  flask: FlaskConical,
  dumbbell: Dumbbell,
  shield: ShieldCheck,
  sparkles: Sparkles,
  award: Award,
  mic: Mic,
  atom: Atom,
  bot: Bot,
  file: FileText,
};

export function resolveIcon(key?: string, fallback: LucideIcon = Sparkles): LucideIcon {
  if (!key) return fallback;
  return iconMap[key] || fallback;
}
