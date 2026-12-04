import { Target, Compass, Handshake, Monitor, BookOpen, FlaskConical, Dumbbell, ShieldCheck, FileText } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const SCHOOL_FOUNDED = 1993;
export const SCHOOL_YEARS = new Date().getFullYear() - SCHOOL_FOUNDED;

export const schoolContact = {
  address: "Mirzo Ulug'bek tumani, Olmachi ko'chasi, 15",
  mapsUrl: "https://maps.google.com/?q=Tashkent+Mirzo+Ulugbek+Olmachi+15",
  phone: "+998 71 234-56-78",
  phoneHref: "tel:+998712345678",
  email: "info@maktab52.uz",
  emailHref: "mailto:info@maktab52.uz",
  hours: "Dush – Shanba: 8:00 – 18:00",
};

export type SocialId = 'facebook' | 'instagram' | 'youtube' | 'telegram';

export const socials: { id: SocialId; label: string; href: string }[] = [
  { id: 'facebook',  label: "Facebook",  href: "https://facebook.com" },
  { id: 'instagram', label: "Instagram", href: "https://instagram.com" },
  { id: 'youtube',   label: "YouTube",   href: "https://youtube.com" },
  { id: 'telegram',  label: "Telegram",  href: "https://t.me" },
];

export const schoolNumbers = [
  { val: "1500", suf: "+", label: "Faol o'quvchi" },
  { val: "89",   suf: "",  label: "Tajribali pedagog" },
  { val: String(SCHOOL_YEARS), suf: "", label: "Yillik faoliyat" },
  { val: "47",   suf: "",  label: "Olimpiada sovrini" },
];

export interface ValueItem {
  icon: LucideIcon;
  title: string;
  body: string;
}

export const schoolValues: ValueItem[] = [
  { icon: Target,    title: "Missiyamiz",     body: "Har bir o'quvchiga mos ta'lim berib, hayotga to'liq tayyor insonlarni tarbiyalash." },
  { icon: Compass,   title: "Vizionimiz",     body: "Respublika miqyosida innovatsion ta'lim markazi sifatida tan olinish." },
  { icon: Handshake, title: "Qadriyatlarimiz", body: "Halollik, mehnat, do'stlik va vatanparvarlik — bizning asosimiz." },
];

export const schoolTimeline = [
  { year: "1993", title: "Maktab tashkil etilishi", desc: "Toshkent shahrida 52-sonli umumta'lim maktabi ilk o'quvchilarni qabul qildi." },
  { year: "2006", title: "Chuqurlashtirilgan fanlar", desc: "Matematika, fizika va xorijiy tillar bo'yicha ixtisoslashtirilgan sinflar ochildi." },
  { year: "2018", title: "Zamonaviy rekonstruksiya", desc: "Yangi sport majmuasi, kimyo-biologiya laboratoriyasi va kutubxona ishga tushirildi." },
  { year: "2026", title: "Raqamli ta'lim va IT-lab", desc: "Yangi IT-laboratoriya, robototexnika to'garagi va 47 nafar olimpiada sovrindori natijasi." },
];

export interface LeaderItem {
  slug: string;
  initials: string;
  photo?: string; // Haqiqiy rasm qo'shilganda: '/images/leadership/ism.jpg'
  name: string;
  position: string;
  reception: string;
  experience: string;
  education: string;
  phone: string;
  email: string;
  quote: string;
  bio: string;
  responsibilities: string[];
}

export const leadership: LeaderItem[] = [
  {
    slug: "azizbek-bekmurodov",
    initials: "AB",
    photo: "",
    name: "Azizbek Bekmurodov",
    position: "Maktab direktori",
    reception: "Seshanba va Juma · 14:00 – 17:00",
    experience: "24 yil pedagogik staj",
    education: "O'zbekiston Milliy universiteti · Pedagogika magistri",
    phone: "+998 71 234-56-78",
    email: "director@maktab52.uz",
    quote: "Zamonaviy maktab — bu har bir bolaning iste'dodi qadrlanadigan va qo'llab-quvvatlanadigan muhit.",
    bio: "Oliy toifali boshqaruvchi, ta'lim sifatini oshirish va xalqaro hamkorlik dasturlari tashabbuskori. Maktabning strategik rivojlanishi, infratuzilmani yangilash va pedagogik jamoani qo'llab-quvvatlashga rahbarlik qiladi.",
    responsibilities: [
      "Maktabning umumiy strategik rivojlanishi va ta'lim sifatini nazorat qilish",
      "Xalqaro va respublika ta'lim loyihalari hamda hamkorlik dasturlarini yo'lga qo'yish",
      "Moddiy-texnik bazani yangilash va xavfsiz ta'lim muhitini ta'minlash",
      "Ota-onalar kengashi va jamoatchilik bilan ochiq muloqot olib borish",
    ],
  },
  {
    slug: "zulfiya-nazarova",
    initials: "ZN",
    photo: "",
    name: "Zulfiya Nazarova",
    position: "O'quv-tarbiya ishlari bo'yicha direktor o'rinbosari",
    reception: "Dushanba va Payshanba · 10:00 – 13:00",
    experience: "19 yil pedagogik staj",
    education: "Toshkent davlat pedagogika universiteti · Metodika mutaxassisi",
    phone: "+998 71 234-56-79",
    email: "study@maktab52.uz",
    quote: "Tizimli dars jadvali va kuchli metodika o'quvchining yuqori natijasiga olib boradi.",
    bio: "O'quv dasturlari, olimpiada tayyorgarligi va metodik birlashmalar faoliyatini muvofiqlashtiradi. Chuqurlashtirilgan fan sinflari va diagnostika jarayonlariga mas'ul.",
    responsibilities: [
      "1–11-sinflar uchun o'quv rejalari va dars jadvallarini tuzish",
      "Fan olimpiadalariga tayyorlov guruhlari va metodik birlashmalarni boshqarish",
      "Choraklik va yillik bilim sifati monitoringini olib borish",
      "O'qituvchilarning malaka oshirish va attestatsiya jarayonlarini muvofiqlashtirish",
    ],
  },
  {
    slug: "otabek-rustamov",
    initials: "OR",
    photo: "",
    name: "Otabek Rustamov",
    position: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
    reception: "Chorshanba va Shanba · 10:00 – 14:00",
    experience: "15 yil pedagogik staj",
    education: "Toshkent davlat pedagogika universiteti · Tarix va huquq",
    phone: "+998 71 234-56-80",
    email: "youth@maktab52.uz",
    quote: "Bilim bilan birga tarbiya, madaniyat va jamoaviylik uyg'un bo'lgandagina komil avlod yetishadi.",
    bio: "O'quvchilarning madaniy, sport va jamoat tashabbuslari hamda to'garaklar hayotiga mas'ul. Maktab tadbirlari, Zakovat va kitobxonlik loyihalarini boshqaradi.",
    responsibilities: [
      "To'garaklar, sport seksiyalari va ijodiy klublar faoliyatini tashkil etish",
      "Madaniy-ma'rifiy tadbirlar, bayramlar va uchrashuvlarni o'tkazish",
      "O'quvchilarning bo'sh vaqtini mazmunli tashkil etish va yoshlar yetakchilari bilan ishlash",
      "Oila–mahalla–maktab hamkorligi dasturlarini amalga oshirish",
    ],
  },
];

export interface FacilityPhoto {
  url?: string; // Haqiqiy rasm qo'shilganda: '/images/rooms/it-1.jpg'
  caption: string;
}

export interface FacilityItem {
  slug: string;
  icon: LucideIcon;
  title: string;
  count: string;
  desc: string;
  location: string;
  capacity: string;
  hours: string;
  details: string;
  features: string[];
  photos: FacilityPhoto[];
}

export const facilities: FacilityItem[] = [
  {
    slug: "it-laboratoriyalar",
    icon: Monitor,
    title: "IT-laboratoriyalar",
    count: "3 ta sinf",
    desc: "Zamonaviy kompyuterlar, yuqori tezlikdagi internet va robototexnika to'plamlari.",
    location: "2-qavat, B blok",
    capacity: "Har bir sinfda 30 o'rin",
    hours: "Dush – Shanba · 08:00 – 18:00",
    details: "Maktabimizdagi 3 ta IT-laboratoriya dasturlash, robototexnika va raqamli loyihalar ustida ishlash uchun zamonaviy kompyuterlar, interaktiv ekranlar va Arduino/LEGO Education to'plamlari bilan jihozlangan.",
    features: [
      "90 ta zamonaviy kompyuter va keng polosali Wi-Fi tarmog'i",
      "Interaktiv sensorli doska va proyektor tizimi",
      "Robototexnika, 3D-printer va mikrokontroller stendlari",
      "Darsdan tashqari IT to'garaklar uchun ochiq kirish",
    ],
    photos: [
      { url: "", caption: "1-sonli asosiy IT-laboratoriya umumiy ko'rinishi" },
      { url: "", caption: "Robototexnika va amaliy loyihalar stendi" },
      { url: "", caption: "O'quvchilarning dasturlash darsi jarayoni" },
    ],
  },
  {
    slug: "tabiiy-fanlar-labi",
    icon: FlaskConical,
    title: "Tabiiy fanlar labi",
    count: "2 ta xona",
    desc: "Kimyo va biologiya fanlaridan xavfsiz amaliy tajribalar o'tkazish uchun to'liq jihozlangan.",
    location: "3-qavat, A blok",
    capacity: "28 o'quvchi",
    hours: "Dush – Shanba · 08:00 – 17:30",
    details: "Kimyo va biologiya laboratoriyalari xavfsizlik talablariga to'liq javob beradigan mo'rili shkaflar, raqamli mikroskoplar, reaktivlar to'plami hamda anatomik modellar bilan ta'minlangan.",
    features: [
      "Har bir partada suv va elektr ta'minoti nuqtalari",
      "Optik va raqamli ekranli biologiya mikroskoplari",
      "Kimyoviy tajribalar uchun himoya shkaflari va ventilyatsiya",
      "Olimpiada amaliy bosqichiga tayyorlov burchagi",
    ],
    photos: [
      { url: "", caption: "Kimyo laboratoriyasi ishchi stollari" },
      { url: "", caption: "Biologiya mikroskopiya va tadqiqot xonasi" },
      { url: "", caption: "Amaliy tajriba mashg'uloti" },
    ],
  },
  {
    slug: "axborot-kutubxona-zali",
    icon: BookOpen,
    title: "Axborot-kutubxona zali",
    count: "14 000+ kitob",
    desc: "Badiiy, ilmiy-ommabop adabiyotlar, o'quv zali va elektron katalog tizimi.",
    location: "1-qavat, markaziy qanot",
    capacity: "64 o'rinli o'quv zali",
    hours: "Dush – Shanba · 08:30 – 18:00",
    details: "Yorug' va shinam kutubxona zalida o'zbek va jahon adabiyoti, ensiklopediyalar, fan olimpiadasi qo'llanmalari hamda mustaqil tayyorlanish uchun sokin o'quv zonalari mavjud.",
    features: [
      "14 000 dan ortiq bosma va elektron nashrlar fondi",
      "Mustaqil dars tayyorlash va Zakovat klubi zonasi",
      "Kompyuterlashgan elektron katalog va QR-qidiruv",
      "Yangi badiiy adabiyotlarning oylik taqdimotlari",
    ],
    photos: [
      { url: "", caption: "Kutubxona asosiy o'quv zali" },
      { url: "", caption: "Kitob javonlari va elektron katalog burchagi" },
      { url: "", caption: "Kitobxonlar klubi muhokama maydoni" },
    ],
  },
  {
    slug: "sport-majmuasi",
    icon: Dumbbell,
    title: "Sport majmuasi",
    count: "Zal + maydon",
    desc: "Yopiq sport zali, mini-futbol maydoni, basketbol va yengil atletika yo'lakchalari.",
    location: "Sport korpusi va ochiq hovli",
    capacity: "2 ta guruh bir vaqtda",
    hours: "Dush – Shanba · 08:00 – 19:00",
    details: "O'quvchilarning jismoniy tarbiyasi va sport seksiyalari uchun yopiq universal sport zali, sun'iy qoplamali mini-futbol maydoni, basketbol maydonchasi va kiyim almashtirish xonalari tashkil etilgan.",
    features: [
      "Standart o'lchamdagi yopiq basketbol va voleybol zali",
      "Yoritilgan sun'iy chimli mini-futbol maydoni",
      "Yugurish yo'lakchalari va turniklar maydonchasi",
      "Dush va alohida kiyim almashtirish xonalari",
    ],
    photos: [
      { url: "", caption: "Yopiq universal sport zali" },
      { url: "", caption: "Ochiq mini-futbol maydoni" },
      { url: "", caption: "Basketbol va yengil atletika maydonchasi" },
    ],
  },
  {
    slug: "xavfsizlik-va-tibbiyot",
    icon: ShieldCheck,
    title: "Xavfsizlik va tibbiyot",
    count: "24/7 nazorat",
    desc: "Kirish-chiqish nazorati, videokuzatuv va doimiy maktab hamshirasi xonasi.",
    location: "1-qavat, asosiy kirish qismi",
    capacity: "To'liq maktab hududi",
    hours: "Har kuni · 24/7 qo'riqlash",
    details: "Maktab hududiga kirish-chiqish turniket va navbatchilik tizimi orqali nazorat qilinadi. Shuningdek, birinchi tibbiy yordam va profilaktika ko'riklari uchun jihozlangan tibbiyot punkti faoliyat yuritadi.",
    features: [
      "Asosiy darvoza va binolar bo'ylab videokuzatuv tizimi",
      "O'quvchilar kirish-chiqish nazorati va navbatchilik posti",
      "Malakali hamshira va birinchi tibbiy yordam xonasi",
      "Yong'in xavfsizligi va evakuatsiya zamonaviy tizimi",
    ],
    photos: [
      { url: "", caption: "Maktab asosiy kirish va nazorat posti" },
      { url: "", caption: "Jihozlangan tibbiyot va birinchi yordam xonasi" },
      { url: "", caption: "Xavfsiz va obod maktab hovlisi" },
    ],
  },
];

export interface SchoolDocument {
  icon: LucideIcon;
  title: string;
  meta: string;
  code: string;
  approvedDate: string;
  approvedBy: string;
  summary: string;
  clauses: string[];
  actionTo?: string;
  actionLabel?: string;
}

export const schoolDocuments: SchoolDocument[] = [
  {
    icon: FileText,
    title: "Maktab Ustavi (2026-yil tahriri)",
    meta: "Rasmiy hujjat · Nizom",
    code: "USTAV-52",
    approvedDate: "20 Avgust, 2026",
    approvedBy: "Maktab Pedagogik Kengashi",
    summary: "52-sonli umumta'lim maktabining huquqiy maqomi, ta'lim jarayonini tashkil etish tamoyillari, boshqaruv tizimi hamda o'quvchi, ota-ona va pedagoglarning huquq-majburiyatlarini belgilovchi asosiy nizom.",
    clauses: [
      "Umumiy o'rta ta'lim davlat standartlari asosida 1–11-sinflarda sifatli ta'lim berish tartibi.",
      "Pedagogik kengash, ota-onalar qo'mitasi va o'quvchilar o'zini o'zi boshqarish organlari vakolatlari.",
      "O'quvchilarning xavfsizligi, sog'lig'ini saqlash va ta'lim sifatini nazorat qilish mexanizmlari.",
      "Maktab mulki va moddiy-texnik bazasidan foydalanish qoidalari.",
    ],
  },
  {
    icon: FileText,
    title: "O'quvchilarning ichki tartib-qoidalari",
    meta: "Tartib-intizom · Qoidalar",
    code: "QOIDALAR-26",
    approvedDate: "28 Avgust, 2026",
    approvedBy: "Maktab ma'muriyati va Kengash",
    summary: "Maktab hududida o'quvchilarning kun tartibi, darsga qatnovi, kiyinish madaniyati, o'zaro hurmat hamda elektron qurilmalardan foydalanish tartibini belgilaydi.",
    clauses: [
      "Dars mashg'ulotlariga o'z vaqtida kelish (1-smena 08:00, 2-smena 13:30) va sababsiz dars qoldirmaslik.",
      "Maktab formasiga va tozalik-ozodalik talablariga rioya qilish.",
      "Dars jarayonida mobil telefon va chalg'ituvchi qurilmalarni o'chirib qo'yish.",
      "Maktab jihozlari, kutubxona kitoblari va laboratoriya uskunalariga ehtiyotkorona munosabatda bo'lish.",
    ],
  },
  {
    icon: FileText,
    title: "2026–2027 o'quv yili qabul reglamenti",
    meta: "Qabul komissiyasi",
    code: "QABUL-2026",
    approvedDate: "15 Mart, 2026",
    approvedBy: "Maktab Qabul Komissiyasi",
    summary: "1-sinfga hamda yuqori sinflarga o'quvchilarni qabul qilish muddatlari, zarur hujjatlar ro'yxati, suhbat va diagnostika mezonlarini belgilovchi hujjat.",
    clauses: [
      "1-sinfga qabul yilning 31-dekabrigacha 7 yoshga to'ladigan bolalar uchun amalga oshiriladi.",
      "5–11-sinflarning chuqurlashtirilgan yo'nalishlariga kirishda fanlar bo'yicha suhbat-sinov o'tkaziladi.",
      "Hujjatlar dushanba–shanba kunlari soat 09:00 dan 17:00 gacha qabulxonada ko'rib chiqiladi.",
      "Onlayn ariza topshirgan ota-onalar bilan 2 ish kuni ichida bog'laniladi.",
    ],
    actionTo: "/admissions",
    actionLabel: "Qabul sahifasiga o'tish",
  },
];
