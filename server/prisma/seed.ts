import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';
import { env } from '../src/config/env.js';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash(env.adminPassword, 10);

  await prisma.admin.upsert({
    where: { email: env.adminEmail },
    update: { name: 'Maktab Administratori', passwordHash },
    create: {
      name: 'Maktab Administratori',
      email: env.adminEmail,
      passwordHash,
      role: 'superadmin',
    },
  });

  if ((await prisma.news.count()) === 0) {
    await prisma.news.createMany({
      data: [
        {
          cat: 'Olimpiada',
          iconKey: 'trophy',
          featured: true,
          title: 'Matematika olimpiadasida respublika birinchisi!',
          desc: "O'quvchimiz Asilbek Karimov respublika bosqichida 1-o'rinni egalladi va xalqaro olimpiadaga yo'llanma oldi. Bu maktabimiz tarixida navbatdagi g'alaba.",
          contentJson: JSON.stringify([
            "52-sonli umumta'lim maktabining 10-sinf o'quvchisi Asilbek Karimov matematika fani bo'yicha respublika fan olimpiadasining yakuniy bosqichida eng yuqori ball to'plab, faxrli 1-o'rinni qo'lga kiritdi.",
            "Tayyorgarlik jarayoniga oliy toifali matematika o'qituvchisi Dilnoza Yusupova hamda maktab qoshidagi olimpiada zaxirasi to'garagi ustozlari rahbarlik qildilar.",
            "G'olib o'quvchimiz endilikda xalqaro bosqichda O'zbekiston terma jamoasi tarkibida ishtirok etish uchun saralash mashg'ulotlariga tayyorgarlik ko'rmoqda.",
          ]),
          dateLabel: '18 Noyabr, 2026',
          views: 1200,
          readTime: '3 daqiqa',
        },
        {
          cat: 'Innovatsiya',
          iconKey: 'microscope',
          featured: false,
          title: "'Kelajak fanlari' ko'rgazmasi muvaffaqiyatli o'tdi",
          desc: "Maktab o'quvchilari o'zlarining STEM, fizika va biologiya bo'yicha amaliy loyihalarini taqdim etishdi.",
          contentJson: JSON.stringify([
            "Maktabimizda an'anaviy 'Kelajak fanlari' ilmiy-amaliy ko'rgazmasi bo'lib o'tdi. Tadbirda 7–11-sinf o'quvchilari tomonidan tayyorlangan 30 dan ortiq loyihalar namoyish etildi.",
            "Ko'rgazma davomida quyosh energiyasida ishlaydigan aqlli sug'orish tizimi, kimyoviy tajriba stendlari va maktab kutubxonasi uchun elektron katalog prototipi alohida e'tirof etildi.",
          ]),
          dateLabel: '12 Noyabr, 2026',
          views: 856,
          readTime: '2 daqiqa',
        },
        {
          cat: 'Infratuzilma',
          iconKey: 'monitor',
          featured: false,
          title: 'Yangi zamonaviy IT-laboratoriya ochildi',
          desc: "30 o'rinli kompyuter sinfi va robototexnika to'garagi uchun zamonaviy uskunalar topshirildi.",
          contentJson: JSON.stringify([
            "O'quvchilarning raqamli savodxonligi va dasturlash ko'nikmalarini yanada oshirish maqsadida maktabda yangilangan IT-laboratoriya foydalanishga topshirildi.",
            "Laboratoriya zamonaviy kompyuterlar, interaktiv doska hamda Arduino va robototexnika to'plamlari bilan jihozlangan bo'lib, darsdan tashqari to'garaklar uchun ham ochiq.",
          ]),
          dateLabel: '5 Noyabr, 2026',
          views: 2100,
          readTime: '2 daqiqa',
        },
        {
          cat: 'Sport',
          iconKey: 'medal',
          featured: false,
          title: "Futbol jamoamiz tuman va shahar bosqichida g'olib bo'ldi",
          desc: "Maktab terma jamoasi yoshlar o'rtasidagi kubok bahslarida barcha uchrashuvlarda g'alaba qozondi.",
          contentJson: JSON.stringify([
            "52-sonli maktab futbol terma jamoasi umumta'lim maktablari o'rtasida o'tkazilgan musobaqaning final uchrashuvida 3:1 hisobida zafar quchdi.",
            "Jamoa sardori va darvozaboni musobaqaning eng yaxshi o'yinchilari nominatsiyasida maxsus kubok va diplomlar bilan taqdirlandi.",
          ]),
          dateLabel: '28 Oktyabr, 2026',
          views: 743,
          readTime: '2 daqiqa',
        },
        {
          cat: 'Madaniyat',
          iconKey: 'book',
          featured: false,
          title: "'Kitobxon avlod' haftaligi yakunlandi",
          desc: "Boshlang'ich va yuqori sinflar o'rtasida badiiy asarlar muhokamasi va she'riyat kechasi tashkil etildi.",
          contentJson: JSON.stringify([
            "Bir hafta davom etgan 'Kitobxon avlod' loyihasi doirasida kutubxonamizga 400 dan ortiq yangi o'zbek va jahon adabiyoti namunalari qo'shildi.",
            "Haftalik yakunida faol kitobxon o'quvchilar va eng yaxshi taqriz mualliflari esdalik sovg'alari bilan mukofotlandi.",
          ]),
          dateLabel: '14 Oktyabr, 2026',
          views: 612,
          readTime: '2 daqiqa',
        },
        {
          cat: "E'lon",
          iconKey: 'megaphone',
          featured: false,
          title: "2026–2027 o'quv yili uchun tayyorlov kurslari boshlandi",
          desc: "Bo'lajak 1-sinf o'quvchilari va chuqurlashtirilgan sinflarga nomzodlar uchun shanba mashg'ulotlari ochiq.",
          contentJson: JSON.stringify([
            "Maktabimizda kelgusi o'quv yiliga tayyorgarlik ko'rayotgan bolalar uchun moslashuv va boshlang'ich mantiqiy fikrlash mashg'ulotlari yo'lga qo'yildi.",
            "Ro'yxatdan o'tish uchun Qabul bo'limidagi onlayn arizani to'ldirishingiz yoki ish kunlari qabulxonaga murojaat qilishingiz mumkin.",
          ]),
          dateLabel: '2 Oktyabr, 2026',
          views: 980,
          readTime: '2 daqiqa',
        },
      ],
    });
  }

  if ((await prisma.teacher.count()) === 0) {
    const teacherSeed = [
      {
        initials: 'DY',
        name: 'Dilnoza Yusupova',
        department: 'Aniq fanlar',
        subjectSlugs: ['matematika-va-fizika'],
        role: 'Matematika · 18 yil tajriba',
        quote: "Har bir bolaning ichida buyuk matematik uxlaydi. Mening vazifam — uni uyg'otish.",
        awards: ["Yil o'qituvchisi 2023", "A'lo metodist"],
        exp: '18 yil',
        category: 'Oliy toifali pedagog',
        bio: "Respublika fan olimpiadasi g'oliblarini tayyorlagan tajribali ustoz. Oliy matematika va mantiqiy masala yechish metodikasi muallifi.",
        certificates: [
          { title: 'Oliy toifali pedagog malaka sertifikati', issuer: "Maktabgacha va maktab ta'limi vazirligi", year: '2024' },
          { title: "'Yil o'qituvchisi — 2023' respublika diplomi", issuer: 'Respublika tanlov komissiyasi', year: '2023' },
          { title: "Olimpiada g'oliblarini tayyorlash sertifikati", issuer: "Toshkent shahar ta'lim boshqarmasi", year: '2026' },
        ],
      },
      {
        initials: 'JR',
        name: 'Jamshid Rahimov',
        department: 'IT va Texnologiya',
        subjectSlugs: ['informatika-va-dasturlash'],
        role: 'Informatika · 12 yil tajriba',
        quote: 'Kod yozish — bu nafaqat texnologiya, bu mantiqiy tafakkurni rivojlantirish san\'ati.',
        awards: ['IT olimpiada murabbiysi', 'Innovatsion pedagog'],
        exp: '12 yil',
        category: '1-toifali pedagog',
        bio: "Maktab IT-laboratoriyasi va robototexnika to'garagi rahbari. O'quvchilarni Python, web-dasturlash va xalqaro IT tanlovlariga tayyorlaydi.",
        certificates: [
          { title: "Python va algoritmlar bo'yicha mentorlik sertifikati", issuer: 'IT Park Academy', year: '2025' },
          { title: "Robototexnika va STEM ta'limi diplomi", issuer: 'Innovatsion rivojlanish agentligi', year: '2024' },
        ],
      },
      {
        initials: 'MH',
        name: 'Mavluda Hasanova',
        department: 'Tillar',
        subjectSlugs: ['chet-tillar'],
        role: 'Ingliz tili · 15 yil tajriba',
        quote: "Til — dunyoga ochilgan deraza. Har bir o'quvchi undan erkin nazar solishi kerak.",
        awards: ['Cambridge sertifikati', 'Xalqaro seminar ishtirokchisi'],
        exp: '15 yil',
        category: 'Oliy toifali pedagog',
        bio: "CEFR C1 va CELTA malakasiga ega ustoz. Maktabda English Speaking Club hamda IELTS boshlang'ich tayyorlov guruhini olib boradi.",
        certificates: [
          { title: "Cambridge CELTA xalqaro o'qituvchilik sertifikati", issuer: 'Cambridge Assessment English', year: '2023' },
          { title: 'CEFR C1 milliy va xalqaro malaka sertifikati', issuer: 'Bilim va malakalarni baholash agentligi', year: '2025' },
        ],
      },
      {
        initials: 'SH',
        name: 'Sherzod Toshmatov',
        department: 'Aniq fanlar',
        subjectSlugs: ['matematika-va-fizika'],
        role: 'Fizika · 22 yil tajriba',
        quote: 'Fizika — tabiatning yashirin qonunlarini kashf etish sarguzashtidir.',
        awards: ['Pedagogika fanlari nomzodi', 'Respublika sovrini'],
        exp: '22 yil',
        category: 'Oliy toifali pedagog',
        bio: "Fizikadan amaliy laboratoriya mashg'ulotlari va ilmiy-tadqiqot loyihalari rahbari. Ko'plab bitiruvchilari texnika OTMlariga grant asosida kirgan.",
        certificates: [
          { title: 'Pedagogika fanlari nomzodi ilmiy diplomi', issuer: 'Oliy attestatsiya komissiyasi', year: '2018' },
          { title: 'Eksperimental fizika metodikasi sertifikati', issuer: "Respublika ta'lim markazi", year: '2024' },
        ],
      },
      {
        initials: 'NK',
        name: 'Nodira Karimova',
        department: 'Gumanitar',
        subjectSlugs: ['ona-tili-va-adabiyot'],
        role: 'Ona tili va Adabiyot · 14 yil',
        quote: "So'z — eng kuchli qurol. Uni to'g'ri ishlatishni o'rgatish — mening missiyam.",
        awards: ['Adabiyot olimpiadasi murabbiysi', "Yil o'qituvchisi 2021"],
        exp: '14 yil',
        category: 'Oliy toifali pedagog',
        bio: "Badiiy o'qish, notiqlik va Zakovat klubi kuratori. O'quvchilarda tanqidiy fikrlash va insho yozish mahoratini rivojlantiradi.",
        certificates: [
          { title: 'Ona tili va adabiyot A+ darajali milliy sertifikat', issuer: 'Bilim va malakalarni baholash agentligi', year: '2025' },
          { title: "'Yil o'qituvchisi — 2021' shahar bosqichi diplomi", issuer: 'Toshkent shahar MMTB', year: '2021' },
        ],
      },
      {
        initials: 'GS',
        name: 'Gulnoza Saidova',
        department: 'Tabiiy fanlar',
        subjectSlugs: ['kimyo-va-biologiya'],
        role: 'Kimyo · 16 yil tajriba',
        quote: "Laboratoriyadagi har bir tajriba o'quvchida fanga bo'lgan chin muhabbatni uyg'otadi.",
        awards: ["Tuman bosqichi g'olibi", "Metodist o'qituvchi"],
        exp: '16 yil',
        category: 'Oliy toifali pedagog',
        bio: "Organik va noorganik kimyo bo'yicha chuqurlashtirilgan darslar o'tadi. Tibbiyot va kimyo-texnologiya yo'nalishidagi bitiruvchilarga ustozlik qiladi.",
        certificates: [
          { title: "Kimyo fani bo'yicha oliy toifa attestatsiya guvohnomasi", issuer: "Maktabgacha va maktab ta'limi vazirligi", year: '2024' },
          { title: 'Laboratoriya xavfsizligi va amaliy metodika sertifikati', issuer: 'Pedagogik mahorat markazi', year: '2025' },
        ],
      },
      {
        initials: 'BA',
        name: 'Bobur Alimov',
        department: 'Gumanitar',
        subjectSlugs: ['geografiya-va-tarix'],
        role: 'Tarix va Geografiya · 11 yil',
        quote: "O'tmishini teran anglagan avlod kelajagini ishonch bilan quradi.",
        awards: ['Eng faol sinf rahbari', 'Shahar konferensiyasi spikeri'],
        exp: '11 yil',
        category: '1-toifali pedagog',
        bio: "O'zbekiston va jahon tarixi fanidan interaktiv darslar tashkilotchisi hamda o'lkashunoslik ekskursiyalari tashabbuskori.",
        certificates: [
          { title: 'Tarix fani milliy malaka sertifikati', issuer: 'Bilim va malakalarni baholash agentligi', year: '2024' },
          { title: "Zamonaviy ta'lim texnologiyalari seminari sertifikati", issuer: 'Toshkent shahar pedagogika markazi', year: '2025' },
        ],
      },
      {
        initials: 'LT',
        name: 'Lola Tursunova',
        department: 'Tabiiy fanlar',
        subjectSlugs: ['kimyo-va-biologiya'],
        role: 'Biologiya · 13 yil tajriba',
        quote: "Tabiatni asrash va hayot qonuniyatlarini bilish har bir o'quvchi uchun muhim.",
        awards: ['Ekologik loyiha muallifi', "A'lochi pedagog"],
        exp: '13 yil',
        category: '1-toifali pedagog',
        bio: "Maktab ekologiya to'garagi va biologiya laboratoriyasi rahbari. 'Kelajak fanlari' ko'rgazmasida bir nechta g'olib loyihalarga rahbarlik qilgan.",
        certificates: [
          { title: 'Biologiya fani 1-toifa malaka sertifikati', issuer: "Maktabgacha va maktab ta'limi vazirligi", year: '2024' },
          { title: "'Kelajak fanlari' ko'rgazmasi ilmiy rahbarlik diplomi", issuer: "Shahar ta'lim boshqarmasi", year: '2026' },
        ],
      },
      {
        initials: 'KE',
        name: 'Kamola Ergasheva',
        department: "Sport va San'at",
        subjectSlugs: ['sanat-va-musiqa'],
        role: "Tasviriy san'at va Musiqa · 10 yil",
        quote: "San'at bolaning qalbini noziklashtiradi va dunyoga boshqacha nigoh beradi.",
        awards: ["Shahar ijodiy ko'rik g'olibi", 'Teatr studiyasi rahbari'],
        exp: '10 yil',
        category: '1-toifali pedagog',
        bio: "Maktab tasviriy san'at studiyasi va bayram sahna dasturlari badiiy rahbari. O'quvchilar bilan shahar ko'rgazmalarida qatnashib keladi.",
        certificates: [
          { title: "Tasviriy san'at pedagogikasi malaka sertifikati", issuer: "Badiiy akademiya o'quv markazi", year: '2023' },
          { title: 'Bolalar ijodiyoti festivali tashakkurnomasi', issuer: "Madaniyat va ta'lim bo'limi", year: '2025' },
        ],
      },
      {
        initials: 'SX',
        name: 'Sardorbek Xolmatov',
        department: "Sport va San'at",
        subjectSlugs: ['jismoniy-tarbiya'],
        role: 'Jismoniy tarbiya · 12 yil',
        quote: 'Sog\'lom tana va iroda — har qanday muvaffaqiyatning mustahkam poydevori.',
        awards: ['Futbol jamoasi murabbiysi', 'Sport ustasi nomzodi'],
        exp: '12 yil',
        category: 'Oliy toifali murabbiy',
        bio: 'Maktab futbol va basketbol terma jamoalari bosh murabbiysi. Tuman va shahar bosqichlarida sovrinli o\'rinlarni qo\'lga kiritgan.',
        certificates: [
          { title: "Bolalar-o'smirlar futbol murabbiyligi litsenziyasi", issuer: "O'zbekiston futbol assotsiatsiyasi", year: '2024' },
          { title: 'Shahar spartakiadasi g\'olib jamoa murabbiyi diplomi', issuer: "Sport va ta'lim boshqarmasi", year: '2026' },
        ],
      },
    ];

    for (const t of teacherSeed) {
      await prisma.teacher.create({
        data: {
          initials: t.initials,
          name: t.name,
          department: t.department,
          subjectSlugsJson: JSON.stringify(t.subjectSlugs),
          role: t.role,
          quote: t.quote,
          awardsJson: JSON.stringify(t.awards),
          exp: t.exp,
          category: t.category,
          bio: t.bio,
          certificates: {
            create: t.certificates.map(c => ({ title: c.title, issuer: c.issuer, year: c.year })),
          },
        },
      });
    }
  }

  if ((await prisma.leader.count()) === 0) {
    await prisma.leader.createMany({
      data: [
        {
          slug: 'azizbek-bekmurodov',
          initials: 'AB',
          name: 'Azizbek Bekmurodov',
          position: 'Maktab direktori',
          reception: 'Seshanba va Juma · 14:00 – 17:00',
          experience: '24 yil pedagogik staj',
          education: "O'zbekiston Milliy universiteti · Pedagogika magistri",
          phone: '+998 71 234-56-78',
          email: 'director@maktab52.uz',
          quote: "Zamonaviy maktab — bu har bir bolaning iste'dodi qadrlanadigan va qo'llab-quvvatlanadigan muhit.",
          bio: "Oliy toifali boshqaruvchi, ta'lim sifatini oshirish va xalqaro hamkorlik dasturlari tashabbuskori.",
          responsibilitiesJson: JSON.stringify([
            "Maktabning umumiy strategik rivojlanishi va ta'lim sifatini nazorat qilish",
            "Xalqaro va respublika ta'lim loyihalari hamda hamkorlik dasturlarini yo'lga qo'yish",
            "Moddiy-texnik bazani yangilash va xavfsiz ta'lim muhitini ta'minlash",
            'Ota-onalar kengashi va jamoatchilik bilan ochiq muloqot olib borish',
          ]),
        },
        {
          slug: 'zulfiya-nazarova',
          initials: 'ZN',
          name: 'Zulfiya Nazarova',
          position: "O'quv-tarbiya ishlari bo'yicha direktor o'rinbosari",
          reception: 'Dushanba va Payshanba · 10:00 – 13:00',
          experience: '19 yil pedagogik staj',
          education: 'Toshkent davlat pedagogika universiteti · Metodika mutaxassisi',
          phone: '+998 71 234-56-79',
          email: 'study@maktab52.uz',
          quote: "Tizimli dars jadvali va kuchli metodika o'quvchining yuqori natijasiga olib boradi.",
          bio: "O'quv dasturlari, olimpiada tayyorgarligi va metodik birlashmalar faoliyatini muvofiqlashtiradi.",
          responsibilitiesJson: JSON.stringify([
            "1–11-sinflar uchun o'quv rejalari va dars jadvallarini tuzish",
            'Fan olimpiadalariga tayyorlov guruhlari va metodik birlashmalarni boshqarish',
            'Choraklik va yillik bilim sifati monitoringini olib borish',
            "O'qituvchilarning malaka oshirish va attestatsiya jarayonlarini muvofiqlashtirish",
          ]),
        },
        {
          slug: 'otabek-rustamov',
          initials: 'OR',
          name: 'Otabek Rustamov',
          position: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
          reception: 'Chorshanba va Shanba · 10:00 – 14:00',
          experience: '15 yil pedagogik staj',
          education: 'Toshkent davlat pedagogika universiteti · Tarix va huquq',
          phone: '+998 71 234-56-80',
          email: 'youth@maktab52.uz',
          quote: 'Bilim bilan birga tarbiya, madaniyat va jamoaviylik uyg\'un bo\'lgandagina komil avlod yetishadi.',
          bio: "O'quvchilarning madaniy, sport va jamoat tashabbuslari hamda to'garaklar hayotiga mas'ul.",
          responsibilitiesJson: JSON.stringify([
            "To'garaklar, sport seksiyalari va ijodiy klublar faoliyatini tashkil etish",
            "Madaniy-ma'rifiy tadbirlar, bayramlar va uchrashuvlarni o'tkazish",
            "O'quvchilarning bo'sh vaqtini mazmunli tashkil etish va yoshlar yetakchilari bilan ishlash",
            'Oila–mahalla–maktab hamkorligi dasturlarini amalga oshirish',
          ]),
        },
      ],
    });
  }

  if ((await prisma.facility.count()) === 0) {
    const facilitySeed = [
      {
        slug: 'it-laboratoriyalar',
        iconKey: 'monitor',
        title: 'IT-laboratoriyalar',
        count: '3 ta sinf',
        desc: "Zamonaviy kompyuterlar, yuqori tezlikdagi internet va robototexnika to'plamlari.",
        location: '2-qavat, B blok',
        capacity: "Har bir sinfda 30 o'rin",
        hours: 'Dush – Shanba · 08:00 – 18:00',
        details: "Maktabimizdagi 3 ta IT-laboratoriya dasturlash, robototexnika va raqamli loyihalar ustida ishlash uchun zamonaviy kompyuterlar, interaktiv ekranlar va Arduino/LEGO Education to'plamlari bilan jihozlangan.",
        features: [
          "90 ta zamonaviy kompyuter va keng polosali Wi-Fi tarmog'i",
          'Interaktiv sensorli doska va proyektor tizimi',
          'Robototexnika, 3D-printer va mikrokontroller stendlari',
          "Darsdan tashqari IT to'garaklar uchun ochiq kirish",
        ],
        photos: [
          '1-sonli asosiy IT-laboratoriya umumiy ko\'rinishi',
          'Robototexnika va amaliy loyihalar stendi',
          "O'quvchilarning dasturlash darsi jarayoni",
        ],
      },
      {
        slug: 'tabiiy-fanlar-labi',
        iconKey: 'flask',
        title: 'Tabiiy fanlar labi',
        count: '2 ta xona',
        desc: "Kimyo va biologiya fanlaridan xavfsiz amaliy tajribalar o'tkazish uchun to'liq jihozlangan.",
        location: '3-qavat, A blok',
        capacity: "28 o'quvchi",
        hours: 'Dush – Shanba · 08:00 – 17:30',
        details: "Kimyo va biologiya laboratoriyalari xavfsizlik talablariga to'liq javob beradigan mo'rili shkaflar, raqamli mikroskoplar, reaktivlar to'plami hamda anatomik modellar bilan ta'minlangan.",
        features: [
          "Har bir partada suv va elektr ta'minoti nuqtalari",
          'Optik va raqamli ekranli biologiya mikroskoplari',
          'Kimyoviy tajribalar uchun himoya shkaflari va ventilyatsiya',
          'Olimpiada amaliy bosqichiga tayyorlov burchagi',
        ],
        photos: [
          'Kimyo laboratoriyasi ishchi stollari',
          'Biologiya mikroskopiya va tadqiqot xonasi',
          "Amaliy tajriba mashg'uloti",
        ],
      },
      {
        slug: 'axborot-kutubxona-zali',
        iconKey: 'book',
        title: 'Axborot-kutubxona zali',
        count: '14 000+ kitob',
        desc: "Badiiy, ilmiy-ommabop adabiyotlar, o'quv zali va elektron katalog tizimi.",
        location: '1-qavat, markaziy qanot',
        capacity: "64 o'rinli o'quv zali",
        hours: 'Dush – Shanba · 08:30 – 18:00',
        details: "Yorug' va shinam kutubxona zalida o'zbek va jahon adabiyoti, ensiklopediyalar, fan olimpiadasi qo'llanmalari hamda mustaqil tayyorlanish uchun sokin o'quv zonalari mavjud.",
        features: [
          '14 000 dan ortiq bosma va elektron nashrlar fondi',
          'Mustaqil dars tayyorlash va Zakovat klubi zonasi',
          'Kompyuterlashgan elektron katalog va QR-qidiruv',
          'Yangi badiiy adabiyotlarning oylik taqdimotlari',
        ],
        photos: [
          "Kutubxona asosiy o'quv zali",
          'Kitob javonlari va elektron katalog burchagi',
          'Kitobxonlar klubi muhokama maydoni',
        ],
      },
      {
        slug: 'sport-majmuasi',
        iconKey: 'dumbbell',
        title: 'Sport majmuasi',
        count: 'Zal + maydon',
        desc: "Yopiq sport zali, mini-futbol maydoni, basketbol va yengil atletika yo'lakchalari.",
        location: 'Sport korpusi va ochiq hovli',
        capacity: '2 ta guruh bir vaqtda',
        hours: 'Dush – Shanba · 08:00 – 19:00',
        details: "O'quvchilarning jismoniy tarbiyasi va sport seksiyalari uchun yopiq universal sport zali, sun'iy qoplamali mini-futbol maydoni, basketbol maydonchasi va kiyim almashtirish xonalari tashkil etilgan.",
        features: [
          "Standart o'lchamdagi yopiq basketbol va voleybol zali",
          "Yoritilgan sun'iy chimli mini-futbol maydoni",
          "Yugurish yo'lakchalari va turniklar maydonchasi",
          'Dush va alohida kiyim almashtirish xonalari',
        ],
        photos: [
          'Yopiq universal sport zali',
          'Ochiq mini-futbol maydoni',
          'Basketbol va yengil atletika maydonchasi',
        ],
      },
      {
        slug: 'xavfsizlik-va-tibbiyot',
        iconKey: 'shield',
        title: 'Xavfsizlik va tibbiyot',
        count: '24/7 nazorat',
        desc: "Kirish-chiqish nazorati, videokuzatuv va doimiy maktab hamshirasi xonasi.",
        location: '1-qavat, asosiy kirish qismi',
        capacity: "To'liq maktab hududi",
        hours: "Har kuni · 24/7 qo'riqlash",
        details: "Maktab hududiga kirish-chiqish turniket va navbatchilik tizimi orqali nazorat qilinadi. Shuningdek, birinchi tibbiy yordam va profilaktika ko'riklari uchun jihozlangan tibbiyot punkti faoliyat yuritadi.",
        features: [
          "Asosiy darvoza va binolar bo'ylab videokuzatuv tizimi",
          "O'quvchilar kirish-chiqish nazorati va navbatchilik posti",
          'Malakali hamshira va birinchi tibbiy yordam xonasi',
          "Yong'in xavfsizligi va evakuatsiya zamonaviy tizimi",
        ],
        photos: [
          'Maktab asosiy kirish va nazorat posti',
          'Jihozlangan tibbiyot va birinchi yordam xonasi',
          'Xavfsiz va obod maktab hovlisi',
        ],
      },
    ];

    for (const f of facilitySeed) {
      await prisma.facility.create({
        data: {
          slug: f.slug,
          iconKey: f.iconKey,
          title: f.title,
          count: f.count,
          desc: f.desc,
          location: f.location,
          capacity: f.capacity,
          hours: f.hours,
          details: f.details,
          featuresJson: JSON.stringify(f.features),
          photos: {
            create: f.photos.map((caption, idx) => ({ caption, sortOrder: idx })),
          },
        },
      });
    }
  }

  if ((await prisma.galleryItem.count()) === 0) {
    await prisma.galleryItem.createMany({
      data: [
        { cat: 'Olimpiadalar', iconKey: 'trophy', title: "Matematika olimpiadasi g'oliblari", date: 'Noyabr, 2026', desc: 'Respublika bosqichi sovrindorlari va ularning ustozlari taqdirlash marosimida.', bg: 'linear-gradient(145deg,#07132b,#16356b)' },
        { cat: 'Sport', iconKey: 'medal', title: 'Futbol chempionati finali', date: 'Oktyabr, 2026', desc: "Maktab terma jamoasining tuman birinchiligidagi g'alaba lahzalari.", bg: 'linear-gradient(145deg,#13382c,#235f4a)' },
        { cat: 'Laboratoriya', iconKey: 'flask', title: "Kimyo laboratoriya mashg'uloti", date: 'Oktyabr, 2026', desc: "9-sinf o'quvchilari bilan yangilangan kimyo laboratoriyasida amaliy tajriba.", bg: 'linear-gradient(145deg,#1b1742,#352d7a)' },
        { cat: 'Tadbirlar', iconKey: 'sparkles', title: "Teatr ko'rgazmasi — Navro'z 2026", date: 'Mart, 2026', desc: "Maktab teatr studiyasining bayram sahna ko'rinishi.", bg: 'linear-gradient(145deg,#7d5918,#c99432)' },
        { cat: 'Tadbirlar', iconKey: 'book', title: 'Yangi kutubxona zali ochildi', date: 'Sentyabr, 2026', desc: "14 000 dan ortiq kitob fondiga ega zamonaviy o'quv zali.", bg: 'linear-gradient(145deg,#4f1d28,#8c3245)' },
        { cat: 'Sport', iconKey: 'award', title: 'Basketbol turniri — guruh bosqichi', date: 'Oktyabr, 2026', desc: "Sinflararo an'anaviy sport haftaligi doirasidagi bellashuvlar.", bg: 'linear-gradient(145deg,#0c3647,#19637f)' },
        { cat: 'Tadbirlar', iconKey: 'mic', title: "O'qituvchilar kuni anjumani", date: 'Oktyabr, 2026', desc: "Ustozlar bayramiga bag'ishlangan tantanali tadbir.", bg: 'linear-gradient(145deg,#3d1f2e,#6e3953)' },
        { cat: 'Olimpiadalar', iconKey: 'atom', title: 'Fizika respublika sovrinlari', date: 'Noyabr, 2026', desc: "Fizika yo'nalishi o'quvchilarining eksperimental bosqich natijalari.", bg: 'linear-gradient(145deg,#0d2238,#1c446b)' },
        { cat: 'Laboratoriya', iconKey: 'bot', title: 'IT-lab — robotika loyihasi', date: 'Noyabr, 2026', desc: "Robototexnika to'garagi a'zolarining ilk avtonom prototipi.", bg: 'linear-gradient(145deg,#091630,#18356e)' },
      ],
    });
  }

  if ((await prisma.documentItem.count()) === 0) {
    await prisma.documentItem.createMany({
      data: [
        {
          code: 'USTAV-52',
          title: 'Maktab Ustavi (2026-yil tahriri)',
          meta: 'Rasmiy hujjat · Nizom',
          approvedDate: '20 Avgust, 2026',
          approvedBy: 'Maktab Pedagogik Kengashi',
          summary: "52-sonli umumta'lim maktabining huquqiy maqomi, ta'lim jarayonini tashkil etish tamoyillari, boshqaruv tizimi hamda o'quvchi, ota-ona va pedagoglarning huquq-majburiyatlarini belgilovchi asosiy nizom.",
          clausesJson: JSON.stringify([
            "Umumiy o'rta ta'lim davlat standartlari asosida 1–11-sinflarda sifatli ta'lim berish tartibi.",
            "Pedagogik kengash, ota-onalar qo'mitasi va o'quvchilar o'zini o'zi boshqarish organlari vakolatlari.",
            "O'quvchilarning xavfsizligi, sog'lig'ini saqlash va ta'lim sifatini nazorat qilish mexanizmlari.",
            'Maktab mulki va moddiy-texnik bazasidan foydalanish qoidalari.',
          ]),
        },
        {
          code: 'QOIDALAR-26',
          title: "O'quvchilarning ichki tartib-qoidalari",
          meta: 'Tartib-intizom · Qoidalar',
          approvedDate: '28 Avgust, 2026',
          approvedBy: "Maktab ma'muriyati va Kengash",
          summary: "Maktab hududida o'quvchilarning kun tartibi, darsga qatnovi, kiyinish madaniyati, o'zaro hurmat hamda elektron qurilmalardan foydalanish tartibini belgilaydi.",
          clausesJson: JSON.stringify([
            "Dars mashg'ulotlariga o'z vaqtida kelish (1-smena 08:00, 2-smena 13:30) va sababsiz dars qoldirmaslik.",
            'Maktab formasiga va tozalik-ozodalik talablariga rioya qilish.',
            "Dars jarayonida mobil telefon va chalg'ituvchi qurilmalarni o'chirib qo'yish.",
            'Maktab jihozlari, kutubxona kitoblari va laboratoriya uskunalariga ehtiyotkorona munosabatda bo\'lish.',
          ]),
        },
        {
          code: 'QABUL-2026',
          title: "2026–2027 o'quv yili qabul reglamenti",
          meta: 'Qabul komissiyasi',
          approvedDate: '15 Mart, 2026',
          approvedBy: 'Maktab Qabul Komissiyasi',
          summary: "1-sinfga hamda yuqori sinflarga o'quvchilarni qabul qilish muddatlari, zarur hujjatlar ro'yxati, suhbat va diagnostika mezonlarini belgilovchi hujjat.",
          clausesJson: JSON.stringify([
            "1-sinfga qabul yilning 31-dekabrigacha 7 yoshga to'ladigan bolalar uchun amalga oshiriladi.",
            "5–11-sinflarning chuqurlashtirilgan yo'nalishlariga kirishda fanlar bo'yicha suhbat-sinov o'tkaziladi.",
            "Hujjatlar dushanba–shanba kunlari soat 09:00 dan 17:00 gacha qabulxonada ko'rib chiqiladi.",
            'Onlayn ariza topshirgan ota-onalar bilan 2 ish kuni ichida bog\'laniladi.',
          ]),
          actionTo: '/admissions',
          actionLabel: "Qabul sahifasiga o'tish",
        },
      ],
    });
  }

  console.log('Seed completed successfully.');
}

main()
  .catch(err => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
