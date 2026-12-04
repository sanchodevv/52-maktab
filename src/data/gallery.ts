import {
  Trophy,
  Medal,
  FlaskConical,
  Sparkles,
  BookOpen,
  Award,
  Mic,
  Atom,
  Bot,
  type LucideIcon,
} from 'lucide-react';

export const galleryCats = ["Barchasi", "Olimpiadalar", "Sport", "Tadbirlar", "Laboratoriya"];

export interface GalleryItem {
  id: number;
  cat: string;
  icon: LucideIcon;
  title: string;
  date: string;
  desc: string;
  bg: string;
}

export const galleryItems: GalleryItem[] = [
  { id: 1, cat: "Olimpiadalar", icon: Trophy,       title: "Matematika olimpiadasi g'oliblari",    date: "Noyabr, 2026",   desc: "Respublika bosqichi sovrindorlari va ularning ustozlari taqdirlash marosimida.", bg: "linear-gradient(145deg,#07132b,#16356b)" },
  { id: 2, cat: "Sport",        icon: Medal,        title: "Futbol chempionati finali",             date: "Oktyabr, 2026",  desc: "Maktab terma jamoasining tuman birinchiligidagi g'alaba lahzalari.", bg: "linear-gradient(145deg,#13382c,#235f4a)" },
  { id: 3, cat: "Laboratoriya", icon: FlaskConical, title: "Kimyo laboratoriya mashg'uloti",        date: "Oktyabr, 2026",  desc: "9-sinf o'quvchilari bilan yangilangan kimyo laboratoriyasida amaliy tajriba.", bg: "linear-gradient(145deg,#1b1742,#352d7a)" },
  { id: 4, cat: "Tadbirlar",    icon: Sparkles,     title: "Teatr ko'rgazmasi — Navro'z 2026",      date: "Mart, 2026",     desc: "Maktab teatr studiyasining bayram sahna ko'rinishi.", bg: "linear-gradient(145deg,#7d5918,#c99432)" },
  { id: 5, cat: "Tadbirlar",    icon: BookOpen,     title: "Yangi kutubxona zali ochildi",         date: "Sentyabr, 2026", desc: "14 000 dan ortiq kitob fondiga ega zamonaviy o'quv zali.", bg: "linear-gradient(145deg,#4f1d28,#8c3245)" },
  { id: 6, cat: "Sport",        icon: Award,        title: "Basketbol turniri — guruh bosqichi",    date: "Oktyabr, 2026",  desc: "Sinflararo an'anaviy sport haftaligi doirasidagi bellashuvlar.", bg: "linear-gradient(145deg,#0c3647,#19637f)" },
  { id: 7, cat: "Tadbirlar",    icon: Mic,          title: "O'qituvchilar kuni anjumani",           date: "Oktyabr, 2026",  desc: "Ustozlar bayramiga bag'ishlangan tantanali tadbir.", bg: "linear-gradient(145deg,#3d1f2e,#6e3953)" },
  { id: 8, cat: "Olimpiadalar", icon: Atom,         title: "Fizika respublika sovrinlari",          date: "Noyabr, 2026",   desc: "Fizika yo'nalishi o'quvchilarining eksperimental bosqich natijalari.", bg: "linear-gradient(145deg,#0d2238,#1c446b)" },
  { id: 9, cat: "Laboratoriya", icon: Bot,          title: "IT-lab — robotika loyihasi",           date: "Noyabr, 2026",   desc: "Robototexnika to'garagi a'zolarining ilk avtonom prototipi.", bg: "linear-gradient(145deg,#091630,#18356e)" },
];
