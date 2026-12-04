import {
  Calculator,
  Cpu,
  FlaskConical,
  Globe,
  Palette,
  Dumbbell,
  BookOpen,
  Landmark,
  type LucideIcon,
} from 'lucide-react';

export interface SubjectItem {
  num: string;
  slug: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tag: string;
  grades: string;
  schedule: string;
  room: string;
  details: string;
  goal: string;
  topics: string[];
  clubs: string[];
}

export const subjects: SubjectItem[] = [
  {
    num: "01",
    slug: "matematika-va-fizika",
    icon: Calculator,
    title: "Matematika va Fizika",
    desc: "Chuqur tafakkur, muammo yechish ko'nikmasi",
    tag: "Asosiy fan",
    grades: "5–11-sinflar",
    schedule: "Haftasiga 6 soat + to'garak",
    room: "204–208-xonalar va Fizika laboratoriyasi",
    details: "Mantiqiy fikrlash, algebraik tahlil, geometriya va amaliy fizika tajribalari orqali o'quvchilar respublika hamda xalqaro olimpiadalarga tizimli tayyorlanadi.",
    goal: "O'quvchilar murakkab olimpiada masalalarini yechish, fizik jarayonlarni modellashtirish va texnika OTMlariga yuqori ball bilan kirish ko'nikmasiga ega bo'ladi.",
    topics: [
      "Algebra, matematik analiz va kombinatorika asoslari",
      "Planimetriya va stereometriya bo'yicha chuqurlashtirilgan mashg'ulotlar",
      "Mexanika, elektr va optika bo'limlaridan laboratoriya tajribalari",
      "Respublika va xalqaro olimpiada masalalari tahlili",
    ],
    clubs: ["Olimpiada zaxirasi", "Qiziqarli fizika", "Mantiq klubi"],
  },
  {
    num: "02",
    slug: "informatika-va-dasturlash",
    icon: Cpu,
    title: "Informatika va Dasturlash",
    desc: "Robotika, AI asoslari, loyiha ishlar",
    tag: "Innovatsion",
    grades: "5–11-sinflar",
    schedule: "Haftasiga 4 soat + IT-lab",
    room: "1- va 2-sonli zamonaviy IT-laboratoriyalar",
    details: "Zamonaviy kompyuter sinflarida Python, web-dasturlash asoslari, algoritmlar, robototexnika va sun'iy intellekt bilan ishlash ko'nikmalari o'rgatiladi.",
    goal: "Har bir o'quvchi algoritmik fikrlashni egallaydi, real mini-loyihalar (veb-sayt, Python dasturi, Arduino roboti) yaratishni o'rganadi.",
    topics: [
      "Python dasturlash tili va algoritmik masalalar",
      "HTML, CSS va zamonaviy web-loyihalar yaratish",
      "Arduino va mikrokontrollerlar asosida robototexnika",
      "Sun'iy intellekt vositalaridan xavfsiz va samarali foydalanish",
    ],
    clubs: ["Web-dasturlash", "Robototexnika", "Algoritmlar to'garagi"],
  },
  {
    num: "03",
    slug: "kimyo-va-biologiya",
    icon: FlaskConical,
    title: "Kimyo va Biologiya",
    desc: "Zamonaviy laboratoriyada amaliy tajribalar",
    tag: "Laboratoriya",
    grades: "6–11-sinflar",
    schedule: "Haftasiga 4 soat + laboratoriya",
    room: "Kimyo va Biologiya maxsus laboratoriya bloki",
    details: "Nazariy bilimlar maxsus jihozlangan kimyo va biologiya laboratoriyalarida amaliy tajribalar, mikroskopiya va tadqiqot loyihalari bilan mustahkamlanadi.",
    goal: "Tibbiyot, farmatsevtika va biotexnologiya yo'nalishlariga qiziquvchi o'quvchilar uchun mustahkam nazariy va amaliy baza yaratiladi.",
    topics: [
      "Noorganik va organik kimyo reaksiyalari amaliyoti",
      "Mikroskopiya, hujayra biologiyasi va genetika asoslari",
      "Ekologik monitoring va tabiatni muhofaza qilish loyihalari",
      "Kimyo-biologiya bo'yicha test va olimpiada tayyorgarligi",
    ],
    clubs: ["Yosh kimyogarlar", "Ekologiya va biologiya", "Tibbiyot asoslari"],
  },
  {
    num: "04",
    slug: "chet-tillar",
    icon: Globe,
    title: "Chet tillar",
    desc: "Ingliz, rus — kommunikativ usul",
    tag: "Xalqaro",
    grades: "1–11-sinflar",
    schedule: "Haftasiga 5 soat + Speaking Club",
    room: "305–310-lingafon xonalari",
    details: "Interaktiv darsliklar, audio-video materiallar va suhbat klublari yordamida tinglab tushunish, ravon gapirish va xalqaro imtihonlarga tayyorgarlik olib boriladi.",
    goal: "Bitiruvchilar ingliz va rus tillarida erkin muloqot qila oladi hamda CEFR B2 / IELTS darajasiga puxta tayyorlanadi.",
    topics: [
      "Kommunikativ grammatika va so'z boyligini oshirish",
      "Audio-video mashqlar orqali Listening ko'nikmalari",
      "Debat va Speaking Club mashg'ulotlari",
      "CEFR va IELTS formatidagi akademik yozuv hamda o'qish",
    ],
    clubs: ["English Speaking Club", "IELTS Pre-foundation", "Rus tili nutq madaniyati"],
  },
  {
    num: "05",
    slug: "sanat-va-musiqa",
    icon: Palette,
    title: "San'at va Musiqa",
    desc: "Ijodiy fikrlash, estetik did tarbiyasi",
    tag: "Ijodiy",
    grades: "1–9-sinflar",
    schedule: "Haftasiga 2 soat + studiya",
    room: "Ijodiy studiya va Faollar zali",
    details: "Tasviriy san'at, grafika, milliy va zamonaviy musiqa cholg'ulari hamda sahna madaniyati orqali o'quvchilarning ijodiy qobiliyatlari rivojlantiriladi.",
    goal: "Estetik did, sahna nutqi va tasviriy ijod orqali o'quvchilarda o'zini erkin ifoda etish madaniyati shakllanadi.",
    topics: [
      "Rangtasvir, qalamtasvir va kompozitsiya asoslari",
      "Milliy va jahon musiqa merosi bilan tanishuv",
      "Xor ijrochiligi va cholg'u ansambli mashg'ulotlari",
      "Bayram ko'rgazmalari va teatr sahnalari tayyorlash",
    ],
    clubs: ["Tasviriy san'at", "Xor va musiqa", "Teatr studiyasi"],
  },
  {
    num: "06",
    slug: "jismoniy-tarbiya",
    icon: Dumbbell,
    title: "Jismoniy tarbiya",
    desc: "Sport, atletika, jamoaviy o'yinlar",
    tag: "Sport",
    grades: "1–11-sinflar",
    schedule: "Haftasiga 2 soat + seksiyalar",
    room: "Yopiq sport zali va ochiq stadion",
    details: "Maktab sport zali va ochiq maydonlarida futbol, basketbol, voleybol, shaxmat va yengil atletika bo'yicha muntazam mashg'ulotlar hamda musobaqalar o'tkaziladi.",
    goal: "Sog'lom turmush tarzi, jamoaviy birdamlik va tuman-shahar sport musobaqalarida munosib ishtirok ta'minlanadi.",
    topics: [
      "Umumiy jismoniy tayyorgarlik va yengil atletika",
      "Mini-futbol, basketbol va voleybol jamoaviy taktikasi",
      "Shaxmat va mantiqiy sport o'yinlari",
      "Maktablararo spartakiada va kubok musobaqalari",
    ],
    clubs: ["Futbol", "Basketbol", "Shaxmat va shashka"],
  },
  {
    num: "07",
    slug: "ona-tili-va-adabiyot",
    icon: BookOpen,
    title: "Ona tili va Adabiyot",
    desc: "Milliy qadriyatlar, so'z san'ati",
    tag: "Madaniy",
    grades: "1–11-sinflar",
    schedule: "Haftasiga 5 soat + debat",
    room: "106–110-xonalar va Kutubxona zali",
    details: "Savodxonlik, badiiy tahlil, insho yozish mahorati va notiqlik san'ati orqali o'quvchilarda kitobxonlik madaniyati shakllantiriladi.",
    goal: "To'g'ri va ta'sirchan yozma hamda og'zaki nutq, badiiy asarni chuqur tahlil qilish va mustaqil fikr bildirish ko'nikmasi rivojlanadi.",
    topics: [
      "Imilo, uslubiyat va akademik insho yozish qoidalari",
      "O'zbek mumtoz va zamonaviy adabiyoti tahlili",
      "Notiqlik san'ati va bahs-munozara madaniyati",
      "Adabiy kechalar va kitobxonlik tanlovlari",
    ],
    clubs: ["Yosh ijodkorlar", "Kitobxonlar klubi", "Notiqlik va debat"],
  },
  {
    num: "08",
    slug: "geografiya-va-tarix",
    icon: Landmark,
    title: "Geografiya va Tarix",
    desc: "Dunyoni bilish, o'tmishdan saboq olish",
    tag: "Ijtimoiy",
    grades: "5–11-sinflar",
    schedule: "Haftasiga 4 soat + ekskursiyalar",
    room: "212–215-xonalar",
    details: "O'zbekiston va jahon tarixi, xaritalar bilan ishlash hamda tarixiy obidalarga tashriflar orqali keng dunyoqarash va fuqarolik mas'uliyati tarbiyalanadi.",
    goal: "Tarixiy jarayonlarni tahlil qilish, geografik tafakkur va ijtimoiy-huquqiy savodxonlik darajasi oshiriladi.",
    topics: [
      "O'zbekiston davlatchiligi va jahon sivilizatsiyalari tarixi",
      "Kartografiya, iqtisodiy va tabiiy geografiya",
      "Huquqshunoslik va fuqarolik jamiyati asoslari",
      "Muzeylar va tarixiy maskanlarga ilmiy ekskursiyalar",
    ],
    clubs: ["Yosh tarixchilar", "O'lkashunoslik", "Zakovat klubi"],
  },
];

export const educationStages = [
  {
    id: "primary",
    label: "Boshlang'ich ta'lim",
    grades: "1–4-sinflar",
    summary: "O'qish, yozish, asosiy matematika, mantiqiy o'yinlar va ilk ingliz tili ko'nikmalari mehr va e'tibor muhitida o'rgatiladi.",
    highlights: ["O'qituvchi + sinf rahbari doimiy nazorati", "Kundalik mantiq va nutq o'stirish", "Ijodiy va sport to'garaklari"],
  },
  {
    id: "middle",
    label: "O'rta ta'lim",
    grades: "5–9-sinflar",
    summary: "Aniq, tabiiy va gumanitar fanlar chuqurlashtiriladi; o'quvchilarning qiziqishiga qarab laboratoriya va IT yo'nalishlari tanlanadi.",
    highlights: ["Matematika, fizika va informatika chuqur kursi", "Fan olimpiadalariga tayyorlov guruhlari", "Loyiha ishlari va Speaking Club"],
  },
  {
    id: "high",
    label: "Yuqori / Profil sinflar",
    grades: "10–11-sinflar",
    summary: "Oliy o'quv yurtlariga tayyorgarlik, kasbga yo'naltirish va ixtisoslashtirilgan fanlar bo'yicha intensiv mashg'ulotlar.",
    highlights: ["Aniq fanlar, IT va tabiiy fanlar profillari", "DTM va xalqaro sertifikatlarga tayyorgarlik", "Individual mentorlik va test tahlillari"],
  },
];

export const clubsSchedule = [
  { name: "Olimpiada matematikasi", days: "Dush / Chor / Jum", time: "14:30 – 16:00", teacher: "Dilnoza Yusupova", room: "204-xona" },
  { name: "Python va Robototexnika", days: "Sesh / Pay", time: "15:00 – 16:30", teacher: "Jamshid Rahimov", room: "IT-lab 1" },
  { name: "English Speaking Club", days: "Chor / Shan", time: "14:00 – 15:30", teacher: "Mavluda Hasanova", room: "308-xona" },
  { name: "Yosh fiziklar laboratoriyasi", days: "Sesh / Jum", time: "14:30 – 16:00", teacher: "Sherzod Toshmatov", room: "Fizika labi" },
  { name: "Futbol va Basketbol seksiyasi", days: "Dush / Pay / Shan", time: "16:00 – 17:30", teacher: "Sardorbek Xolmatov", room: "Sport zali" },
  { name: "Zakovat va Debat klubi", days: "Juma", time: "15:00 – 16:30", teacher: "Nodira Karimova", room: "Kutubxona" },
];

export const bellSchedule = [
  { lesson: "1-dars", shift1: "08:00 – 08:45", shift2: "13:30 – 14:15" },
  { lesson: "2-dars", shift1: "08:55 – 09:40", shift2: "14:25 – 15:10" },
  { lesson: "3-dars", shift1: "09:50 – 10:35", shift2: "15:20 – 16:05" },
  { lesson: "4-dars", shift1: "10:50 – 11:35", shift2: "16:15 – 17:00" },
  { lesson: "5-dars", shift1: "11:45 – 12:30", shift2: "17:10 – 17:55" },
  { lesson: "6-dars", shift1: "12:40 – 13:25", shift2: "18:05 – 18:50" },
];
