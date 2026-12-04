export interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
  image?: string; // Haqiqiy sertifikat rasmi qo'shilganda: '/images/certificates/cert-1.jpg'
}

export interface TeacherItem {
  id: number;
  initials: string;
  photo?: string; // Haqiqiy rasm qo'shilganda: '/images/teachers/ism.jpg'
  name: string;
  department: string;
  subjectSlugs: string[];
  role: string;
  quote: string;
  awards: string[];
  certificates: CertificateItem[];
  exp: string;
  category: string;
  bio: string;
}

export const teacherDepartments = [
  "Barchasi",
  "Aniq fanlar",
  "IT va Texnologiya",
  "Tillar",
  "Tabiiy fanlar",
  "Gumanitar",
  "Sport va San'at",
];

export const teachers: TeacherItem[] = [
  {
    id: 1,
    initials: "DY",
    photo: "",
    name: "Dilnoza Yusupova",
    department: "Aniq fanlar",
    subjectSlugs: ["matematika-va-fizika"],
    role: "Matematika · 18 yil tajriba",
    quote: "Har bir bolaning ichida buyuk matematik uxlaydi. Mening vazifam — uni uyg'otish.",
    awards: ["Yil o'qituvchisi 2023", "A'lo metodist"],
    certificates: [
      { title: "Oliy toifali pedagog malaka sertifikati", issuer: "Maktabgacha va maktab ta'limi vazirligi", year: "2024", image: "" },
      { title: "'Yil o'qituvchisi — 2023' respublika diplomi", issuer: "Respublika tanlov komissiyasi", year: "2023", image: "" },
      { title: "Olimpiada g'oliblarini tayyorlash sertifikati", issuer: "Toshkent shahar ta'lim boshqarmasi", year: "2026", image: "" },
    ],
    exp: "18 yil",
    category: "Oliy toifali pedagog",
    bio: "Respublika fan olimpiadasi g'oliblarini tayyorlagan tajribali ustoz. Oliy matematika va mantiqiy masala yechish metodikasi muallifi.",
  },
  {
    id: 2,
    initials: "JR",
    photo: "",
    name: "Jamshid Rahimov",
    department: "IT va Texnologiya",
    subjectSlugs: ["informatika-va-dasturlash"],
    role: "Informatika · 12 yil tajriba",
    quote: "Kod yozish — bu nafaqat texnologiya, bu mantiqiy tafakkurni rivojlantirish san'ati.",
    awards: ["IT olimpiada murabbiysi", "Innovatsion pedagog"],
    certificates: [
      { title: "Python va algoritmlar bo'yicha mentorlik sertifikati", issuer: "IT Park Academy", year: "2025", image: "" },
      { title: "Robototexnika va STEM ta'limi diplomi", issuer: "Innovatsion rivojlanish agentligi", year: "2024", image: "" },
    ],
    exp: "12 yil",
    category: "1-toifali pedagog",
    bio: "Maktab IT-laboratoriyasi va robototexnika to'garagi rahbari. O'quvchilarni Python, web-dasturlash va xalqaro IT tanlovlariga tayyorlaydi.",
  },
  {
    id: 3,
    initials: "MH",
    photo: "",
    name: "Mavluda Hasanova",
    department: "Tillar",
    subjectSlugs: ["chet-tillar"],
    role: "Ingliz tili · 15 yil tajriba",
    quote: "Til — dunyoga ochilgan deraza. Har bir o'quvchi undan erkin nazar solishi kerak.",
    awards: ["Cambridge sertifikati", "Xalqaro seminar ishtirokchisi"],
    certificates: [
      { title: "Cambridge CELTA xalqaro o'qituvchilik sertifikati", issuer: "Cambridge Assessment English", year: "2023", image: "" },
      { title: "CEFR C1 milliy va xalqaro malaka sertifikati", issuer: "Bilim va malakalarni baholash agentligi", year: "2025", image: "" },
    ],
    exp: "15 yil",
    category: "Oliy toifali pedagog",
    bio: "CEFR C1 va CELTA malakasiga ega ustoz. Maktabda English Speaking Club hamda IELTS boshlang'ich tayyorlov guruhini olib boradi.",
  },
  {
    id: 4,
    initials: "SH",
    photo: "",
    name: "Sherzod Toshmatov",
    department: "Aniq fanlar",
    subjectSlugs: ["matematika-va-fizika"],
    role: "Fizika · 22 yil tajriba",
    quote: "Fizika — tabiatning yashirin qonunlarini kashf etish sarguzashtidir.",
    awards: ["Pedagogika fanlari nomzodi", "Respublika sovrini"],
    certificates: [
      { title: "Pedagogika fanlari nomzodi ilmiy diplomi", issuer: "Oliy attestatsiya komissiyasi", year: "2018", image: "" },
      { title: "Eksperimental fizika metodikasi sertifikati", issuer: "Respublika ta'lim markazi", year: "2024", image: "" },
    ],
    exp: "22 yil",
    category: "Oliy toifali pedagog",
    bio: "Fizikadan amaliy laboratoriya mashg'ulotlari va ilmiy-tadqiqot loyihalari rahbari. Ko'plab bitiruvchilari texnika OTMlariga grant asosida kirgan.",
  },
  {
    id: 5,
    initials: "NK",
    photo: "",
    name: "Nodira Karimova",
    department: "Gumanitar",
    subjectSlugs: ["ona-tili-va-adabiyot"],
    role: "Ona tili va Adabiyot · 14 yil",
    quote: "So'z — eng kuchli qurol. Uni to'g'ri ishlatishni o'rgatish — mening missiyam.",
    awards: ["Adabiyot olimpiadasi murabbiysi", "Yil o'qituvchisi 2021"],
    certificates: [
      { title: "Ona tili va adabiyot A+ darajali milliy sertifikat", issuer: "Bilim va malakalarni baholash agentligi", year: "2025", image: "" },
      { title: "'Yil o'qituvchisi — 2021' shahar bosqichi diplomi", issuer: "Toshkent shahar MMTB", year: "2021", image: "" },
    ],
    exp: "14 yil",
    category: "Oliy toifali pedagog",
    bio: "Badiiy o'qish, notiqlik va Zakovat klubi kuratori. O'quvchilarda tanqidiy fikrlash va insho yozish mahoratini rivojlantiradi.",
  },
  {
    id: 6,
    initials: "GS",
    photo: "",
    name: "Gulnoza Saidova",
    department: "Tabiiy fanlar",
    subjectSlugs: ["kimyo-va-biologiya"],
    role: "Kimyo · 16 yil tajriba",
    quote: "Laboratoriyadagi har bir tajriba o'quvchida fanga bo'lgan chin muhabbatni uyg'otadi.",
    awards: ["Tuman bosqichi g'olibi", "Metodist o'qituvchi"],
    certificates: [
      { title: "Kimyo fani bo'yicha oliy toifa attestatsiya guvohnomasi", issuer: "Maktabgacha va maktab ta'limi vazirligi", year: "2024", image: "" },
      { title: "Laboratoriya xavfsizligi va amaliy metodika sertifikati", issuer: "Pedagogik mahorat markazi", year: "2025", image: "" },
    ],
    exp: "16 yil",
    category: "Oliy toifali pedagog",
    bio: "Organik va noorganik kimyo bo'yicha chuqurlashtirilgan darslar o'tadi. Tibbiyot va kimyo-texnologiya yo'nalishidagi bitiruvchilarga ustozlik qiladi.",
  },
  {
    id: 7,
    initials: "BA",
    photo: "",
    name: "Bobur Alimov",
    department: "Gumanitar",
    subjectSlugs: ["geografiya-va-tarix"],
    role: "Tarix va Geografiya · 11 yil",
    quote: "O'tmishini teran anglagan avlod kelajagini ishonch bilan quradi.",
    awards: ["Eng faol sinf rahbari", "Shahar konferensiyasi spikeri"],
    certificates: [
      { title: "Tarix fani milliy malaka sertifikati", issuer: "Bilim va malakalarni baholash agentligi", year: "2024", image: "" },
      { title: "Zamonaviy ta'lim texnologiyalari seminari sertifikati", issuer: "Toshkent shahar pedagogika markazi", year: "2025", image: "" },
    ],
    exp: "11 yil",
    category: "1-toifali pedagog",
    bio: "O'zbekiston va jahon tarixi fanidan interaktiv darslar tashkilotchisi hamda o'lkashunoslik ekskursiyalari tashabbuskori.",
  },
  {
    id: 8,
    initials: "LT",
    photo: "",
    name: "Lola Tursunova",
    department: "Tabiiy fanlar",
    subjectSlugs: ["kimyo-va-biologiya"],
    role: "Biologiya · 13 yil tajriba",
    quote: "Tabiatni asrash va hayot qonuniyatlarini bilish har bir o'quvchi uchun muhim.",
    awards: ["Ekologik loyiha muallifi", "A'lochi pedagog"],
    certificates: [
      { title: "Biologiya fani 1-toifa malaka sertifikati", issuer: "Maktabgacha va maktab ta'limi vazirligi", year: "2024", image: "" },
      { title: "'Kelajak fanlari' ko'rgazmasi ilmiy rahbarlik diplomi", issuer: "Shahar ta'lim boshqarmasi", year: "2026", image: "" },
    ],
    exp: "13 yil",
    category: "1-toifali pedagog",
    bio: "Maktab ekologiya to'garagi va biologiya laboratoriyasi rahbari. 'Kelajak fanlari' ko'rgazmasida bir nechta g'olib loyihalarga rahbarlik qilgan.",
  },
  {
    id: 9,
    initials: "KE",
    photo: "",
    name: "Kamola Ergasheva",
    department: "Sport va San'at",
    subjectSlugs: ["sanat-va-musiqa"],
    role: "Tasviriy san'at va Musiqa · 10 yil",
    quote: "San'at bolaning qalbini noziklashtiradi va dunyoga boshqacha nigoh beradi.",
    awards: ["Shahar ijodiy ko'rik g'olibi", "Teatr studiyasi rahbari"],
    certificates: [
      { title: "Tasviriy san'at pedagogikasi malaka sertifikati", issuer: "Badiiy akademiya o'quv markazi", year: "2023", image: "" },
      { title: "Bolalar ijodiyoti festivali tashakkurnomasi", issuer: "Madaniyat va ta'lim bo'limi", year: "2025", image: "" },
    ],
    exp: "10 yil",
    category: "1-toifali pedagog",
    bio: "Maktab tasviriy san'at studiyasi va bayram sahna dasturlari badiiy rahbari. O'quvchilar bilan shahar ko'rgazmalarida qatnashib keladi.",
  },
  {
    id: 10,
    initials: "SX",
    photo: "",
    name: "Sardorbek Xolmatov",
    department: "Sport va San'at",
    subjectSlugs: ["jismoniy-tarbiya"],
    role: "Jismoniy tarbiya · 12 yil",
    quote: "Sog'lom tana va iroda — har qanday muvaffaqiyatning mustahkam poydevori.",
    awards: ["Futbol jamoasi murabbiysi", "Sport ustasi nomzodi"],
    certificates: [
      { title: "Bolalar-o'smirlar futbol murabbiyligi litsenziyasi", issuer: "O'zbekiston futbol assotsiatsiyasi", year: "2024", image: "" },
      { title: "Shahar spartakiadasi g'olib jamoa murabbiyi diplomi", issuer: "Sport va ta'lim boshqarmasi", year: "2026", image: "" },
    ],
    exp: "12 yil",
    category: "Oliy toifali murabbiy",
    bio: "Maktab futbol va basketbol terma jamoalari bosh murabbiysi. Tuman va shahar bosqichlarida sovrinli o'rinlarni qo'lga kiritgan.",
  },
];
