import {
  Trophy,
  Microscope,
  Monitor,
  Medal,
  BookOpen,
  Megaphone,
  type LucideIcon,
} from 'lucide-react';

export interface NewsItem {
  id: number;
  cat: string;
  icon: LucideIcon;
  featured: boolean;
  title: string;
  desc: string;
  content: string[];
  date: string;
  views: string;
  readTime: string;
}

export const newsCategories = ["Barchasi", "Olimpiada", "Innovatsiya", "Infratuzilma", "Sport", "Madaniyat", "E'lon"];

export const news: NewsItem[] = [
  {
    id: 1,
    cat: "Olimpiada",
    icon: Trophy,
    featured: true,
    title: "Matematika olimpiadasida respublika birinchisi!",
    desc: "O'quvchimiz Asilbek Karimov respublika bosqichida 1-o'rinni egalladi va xalqaro olimpiadaga yo'llanma oldi. Bu maktabimiz tarixida navbatdagi g'alaba.",
    content: [
      "52-sonli umumta'lim maktabining 10-sinf o'quvchisi Asilbek Karimov matematika fani bo'yicha respublika fan olimpiadasining yakuniy bosqichida eng yuqori ball to'plab, faxrli 1-o'rinni qo'lga kiritdi.",
      "Tayyorgarlik jarayoniga oliy toifali matematika o'qituvchisi Dilnoza Yusupova hamda maktab qoshidagi olimpiada zaxirasi to'garagi ustozlari rahbarlik qildilar.",
      "G'olib o'quvchimiz endilikda xalqaro bosqichda O'zbekiston terma jamoasi tarkibida ishtirok etish uchun saralash mashg'ulotlariga tayyorgarlik ko'rmoqda."
    ],
    date: "18 Noyabr, 2026",
    views: "1.2K",
    readTime: "3 daqiqa",
  },
  {
    id: 2,
    cat: "Innovatsiya",
    icon: Microscope,
    featured: false,
    title: "'Kelajak fanlari' ko'rgazmasi muvaffaqiyatli o'tdi",
    desc: "Maktab o'quvchilari o'zlarining STEM, fizika va biologiya bo'yicha amaliy loyihalarini taqdim etishdi.",
    content: [
      "Maktabimizda an'anaviy 'Kelajak fanlari' ilmiy-amaliy ko'rgazmasi bo'lib o'tdi. Tadbirda 7–11-sinf o'quvchilari tomonidan tayyorlangan 30 dan ortiq loyihalar namoyish etildi.",
      "Ko'rgazma davomida quyosh energiyasida ishlaydigan aqlli sug'orish tizimi, kimyoviy tajriba stendlari va maktab kutubxonasi uchun elektron katalog prototipi alohida e'tirof etildi."
    ],
    date: "12 Noyabr, 2026",
    views: "856",
    readTime: "2 daqiqa",
  },
  {
    id: 3,
    cat: "Infratuzilma",
    icon: Monitor,
    featured: false,
    title: "Yangi zamonaviy IT-laboratoriya ochildi",
    desc: "30 o'rinli kompyuter sinfi va robototexnika to'garagi uchun zamonaviy uskunalar topshirildi.",
    content: [
      "O'quvchilarning raqamli savodxonligi va dasturlash ko'nikmalarini yanada oshirish maqsadida maktabda yangilangan IT-laboratoriya foydalanishga topshirildi.",
      "Laboratoriya zamonaviy kompyuterlar, interaktiv doska hamda Arduino va robototexnika to'plamlari bilan jihozlangan bo'lib, darsdan tashqari to'garaklar uchun ham ochiq."
    ],
    date: "5 Noyabr, 2026",
    views: "2.1K",
    readTime: "2 daqiqa",
  },
  {
    id: 4,
    cat: "Sport",
    icon: Medal,
    featured: false,
    title: "Futbol jamoamiz tuman va shahar bosqichida g'olib bo'ldi",
    desc: "Maktab terma jamoasi yoshlar o'rtasidagi kubok bahslarida barcha uchrashuvlarda g'alaba qozondi.",
    content: [
      "52-sonli maktab futbol terma jamoasi umumta'lim maktablari o'rtasida o'tkazilgan musobaqaning final uchrashuvida 3:1 hisobida zafar quchdi.",
      "Jamoa sardori va darvozaboni musobaqaning eng yaxshi o'yinchilari nominatsiyasida maxsus kubok va diplomlar bilan taqdirlandi."
    ],
    date: "28 Oktyabr, 2026",
    views: "743",
    readTime: "2 daqiqa",
  },
  {
    id: 5,
    cat: "Madaniyat",
    icon: BookOpen,
    featured: false,
    title: "'Kitobxon avlod' haftaligi yakunlandi",
    desc: "Boshlang'ich va yuqori sinflar o'rtasida badiiy asarlar muhokamasi va she'riyat kechasi tashkil etildi.",
    content: [
      "Bir hafta davom etgan 'Kitobxon avlod' loyihasi doirasida kutubxonamizga 400 dan ortiq yangi o'zbek va jahon adabiyoti namunalari qo'shildi.",
      "Haftalik yakunida faol kitobxon o'quvchilar va eng yaxshi taqriz mualliflari esdalik sovg'alari bilan mukofotlandi."
    ],
    date: "14 Oktyabr, 2026",
    views: "612",
    readTime: "2 daqiqa",
  },
  {
    id: 6,
    cat: "E'lon",
    icon: Megaphone,
    featured: false,
    title: "2026–2027 o'quv yili uchun tayyorlov kurslari boshlandi",
    desc: "Bo'lajak 1-sinf o'quvchilari va chuqurlashtirilgan sinflarga nomzodlar uchun shanba mashg'ulotlari ochiq.",
    content: [
      "Maktabimizda kelgusi o'quv yiliga tayyorgarlik ko'rayotgan bolalar uchun moslashuv va boshlang'ich mantiqiy fikrlash mashg'ulotlari yo'lga qo'yildi.",
      "Ro'yxatdan o'tish uchun Qabul bo'limidagi onlayn arizani to'ldirishingiz yoki ish kunlari qabulxonaga murojaat qilishingiz mumkin."
    ],
    date: "2 Oktyabr, 2026",
    views: "980",
    readTime: "2 daqiqa",
  },
];
