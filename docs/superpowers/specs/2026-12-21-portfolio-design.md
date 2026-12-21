# Asilbek Otajonov (Asedu) portfolio: dizayn hujjati

Sana: 2026-12-21. Holat: foydalanuvchi "A yo'li"ni (tavsiya) qabul qilib, "boshla" dedi.

## Maqsad va sabab
Asilbek yillar oldin frontend o'rgangan, hozir loyihalarni AI yordamida yasaydi va 4 ta haqiqiy loyihasi bor. Portfolio ish beruvchiga (asosiy) va frilans mijozga (ikkinchi) uni tez va halol tanishtiradi. Eski sayt (oasilbek.netlify.app) eskirgan: harakatlanuvchi fon qotirgan, ichki sahifa to'g'ridan-to'g'ri ochilsa "Page not found", uydirma raqamlar ("40+ projects").

## Maqsadlar
- Ish beruvchi 30 soniyada ko'radi: ism, 2 jonli loyiha (PrepNova, Shaxmat Polvon), aloqa va CV.
- Esda qoladigan ko'rinish: "Chizmalar kitobi" (ko'k chizma qog'ozi, muhandislik chizmasi uslubi).
- Til: faqat ingliz (foydalanuvchi qarori, 2026-12-21). Til almashtirgich yo'q.
- Bepul joylashtirish (Vercel), pul sarflanmaydi.

## Maqsad emas
O'zbekcha tarjima, blog, o'z domeni, har loyihaga alohida sahifa, qo'shimcha animatsiyalar (30-dekabrdan keyin). Admin panel. Aloqa formasi.

## Anti-maqsad (muvaffaqiyatsizlik belgisi)
- Kitob ko'rinishi ish beruvchini chalg'itsa yoki ma'lumotni topa olmasa.
- Uydirma yoki bo'rttirilgan raqamlar.
- Mobilda ishlamay qolish. Fon qotishi. Ichki sahifada 404.
- Foydalanuvchi o'zi tushuntira olmaydigan texnologiyalarni "ko'nikma" deb ko'rsatish.

## Yondashuvlar (tanlangan: A)
- **A. Ikki qatlam (TANLANGAN):** "Tez ko'rish" asosiy, kitob muqovadagi tugma orqali. Xavfsiz, farqlanadi, ~2 kun.
- B. Faqat kitob: esda qoladi, lekin 30 soniya sharti buziladi, mobil va qidiruv yomon.
- C. Faqat oddiy sahifa: tez, lekin ajralib turmaydi.

## Kontent (yagona manba: `content/` ichida, faqat ingliz tilida)
**Shaxs:** Asilbek Otajonov, taxallus Asedu. Dasturchi, AI bilan mahsulot quruvchi. Aloqa: aseducoder@gmail.com, Telegram @Asilbek_Otajonov, GitHub aseduotajonov. CV: keyin birga yoziladi, hozircha tugma "tez orada" yoki /cv sahifasi (builder qarori).

**Loyihalar (4 kartochka, tartib shunday):**
1. **PrepNova** (jonli, prepnova.uz): IELTS platforma, 1100+ Listening/Reading test, Writing AI baholash, Ask AI, mock testlar, progress, xatolar daftari, lug'at, markazlar uchun mock imtihon (markaz.prepnova.uz). Texnologiyalar: Next.js 16, React 19, TypeScript, Tailwind 4, Prisma, PostgreSQL (Neon), NextAuth (Google), Cloudflare R2, Resend, Groq AI, Turnstile, Telegram bot, Vercel. Kod yopiq. Holat: "bir hafta oldin ishga tushgan" (foydalanuvchi sonini yozmaymiz).
2. **Shaxmat Polvon** (jonli, shaxmat-nine-kappa.vercel.app): 33 debyut, 1200+ variant, SM-2 takrorlash, 1281 masala (Lichess), darslar, 11 til. React 19, Vite, TypeScript, Tailwind 4, chess.js, Node API (Vercel serverless), Neon, Google kirish, Telegram bot orqali Premium (hozircha hammaga bepul).
3. **Asha Market** (tugallangan, 2026-12-20): kichik do'konlar uchun kassa, ombor, nasiya daftari, egasi paneli, Telegram bot. Internetsiz, do'kon kompyuterida ishlaydi, sotuvga mo'ljallangan. Python, FastAPI, SQLite, Tailwind. Skrinshotlar: github.com/aseduotajonov/asha-market-showcase (screens/, litsenziyani tekshirish shart emas, o'z loyihasi). Kod yopiq.
4. **Reja** (ishlanmoqda; nomi keyin o'zgarishi mumkin, hozir "Reja"): vazifalar va vaqt boshqaruvi, Android va Windows. Kotlin, Jetpack Compose, Compose Desktop, Room, SQLite, Supabase. Faqat skrinshotlar (D:\ozimiz\emulator_screen.png va yangilari), APK yuklab olish YO'Q.

Har kartochka: muammo, men nima qildim, texnologiyalar, havola, holat belgisi (jonli / tugallangan / ishlanmoqda).

**Men haqimda:** 6-7 sinflarga matematika o'qitgan (tafsilotsiz). Figma/dizayn, fizikaga qiziqish. Xizmatlar: veb-sahifa va dizayn (kompyuter xizmati olib tashlanadi).

**"Qanday ishlayman" (AI haqida halol bo'lim, qoralama, foydalanuvchi tasdiqlaydi):** "Nimani va nima uchun qurishni o'zim hal qilaman; kodni AI bilan tez yozaman; joylayman, sinayman, foydalanuvchilardan o'rganaman." Ko'nikmalar ro'yxatida foizli chiziqlar YO'Q, faqat loyihada ishlatilgan texnologiyalar.

## Ko'rinish
**Tez ko'rish (asosiy):** toza bir sahifa: ism va bir jumla, 2 jonli loyiha tugmasi, 4 kartochka ro'yxati, haqida, aloqa, CV. Yorug' va qorong'i rejim. Mobilga mos. Statik, tinch fon.
**Kitob (ixtiyoriy):** muqova (ko'k chizma, ramka, burchakda shtamp: ism, unvon, sana); har loyiha yoyilma (chapda chizma, o'ngda tavsif); chizma bosilsa qismlarga ajraladi (sayt, baza, AI, bot, kirish) va chiziq bilan izohlanadi; burchakda shtamp (nom, holat, sana); varaqlash: sichqoncha, strelka, barmoq; oxirgi sahifa: haqida, CV, aloqa; sahifa raqamlari "01 //". Mobilda kitob o'rniga avtomatik "Tez ko'rish". Kitobdan "Tez ko'rish"ga doim qaytish tugmasi.

## Texnik qarorlar (mening tanlovlarim, tasdiqlanmagan)
Next.js (App Router) + TypeScript + Tailwind, statik eksport yoki SSG. Kontent `content/` ichida, faqat ingliz. Chizmalar SVG. Marshrutlar `/`, `/book`, `/cv`. Har marshrut to'g'ridan-to'g'ri ochilganda ishlaydi (404 yo'q). Skrinshotlar yetishmasa chizma ko'rinishidagi joy egallovchi. Vercel bepul manzil: `<nom>.vercel.app` (nom bandligini builder tekshiradi, taklif: asedu). Joylashtirish foydalanuvchi ruxsatidan keyin.

## Builder qarorlariga qoldirilgan
Aniq manzil nomi; CV sahifa shakli; kitob varaqlash kutubxonasi yoki o'zimizniki; chizma SVG tafsilotlari; rang palitrasi; shrift.

## Ochiq (foydalanuvchidan keyin kerak)
CV matni; PrepNova va Shaxmat skrinshotlari (3+2) va qisqa video (ixtiyoriy); Reja'ning yangi skrinshotlari; Reja yakuniy nomi; "Qanday ishlayman" matnini tasdiqlash.

## O'zgarish (2026-12-21, birinchi versiyadan keyin)
Foydalanuvchi: "g'ayrioddiy, kitobga o'xshasin degandim, bu hujjat bo'lib qolgan". Yangi qaror:
- Bosh sahifa `/` = haqiqiy 3D kitob: stol ustida yopiq qattiq muqova, bosilsa muqova aylanib ochiladi; ikki sahifali yoyilmalar; varaq 3D aylanadi (soya, sahifa qalinligi, umurtqa soyasi).
- Har loyiha yoyilmasi: chap sahifada loyiha chizmasi chizilib chiqadi (chiziqlar animatsiyasi), skrinshot bo'lsa "render chizig'i" o'tib haqiqiy rasmga aylanadi (Blue Frame g'oyasi); qismlar raqamli doirachalar bilan; o'ng sahifada matn va shtamp.
- Tartib: muqova; mundarija (sahifa raqamlari bilan) + men haqimda; 4 loyiha yoyilmasi; aloqa; orqa muqova.
- Hujjat ko'rinishi `/quick` ga ko'chadi, muqovada va mundarijada "Quick view" tugmasi (30 soniya sharti shu orqali). `/book` -> `/` ga yo'naltiriladi.
- Telefonda: bitta sahifali kitob, varaq 3D aylanadi.
- Ilhom: Folio Flow, MengTo sketchbook (varaqlash), Blue Frame (chizmadan render), Bruno Simon (birinchi soniyadagi tajriba).

## O'zgarish 2 (2026-12-21): 3D ish stoli
Foydalanuvchi 3D yo'nalishlardan "aralash" variantni tanladi va "kitob shart emas" dedi. Yangi qaror:
- Bosh sahifa `/` = tungi chizmachilik xonasidagi 3D ish stoli (Three.js, react-three-fiber). Stol ustidagi har buyum bitta bo'lim: monitor = PrepNova, shaxmat taxtasi = Shaxmat Polvon, kassa apparati (ekranida haqiqiy Asha skrinshoti) = Asha Market, telefon = Reja, eskiz daftari = men haqimda, markali konvert = aloqa. Chiroq iliq yorug'lik beradi, devorda chizmalar.
- Buyumni bosish: kamera unga uchib boradi, yonda (telefonda pastdan) panel ochiladi: shtamp, muammo, nima qildim, texnologiyalar, havolalar va chizilib chiqadigan loyiha chizmasi. Esc yoki "Back to desk" qaytaradi; strelkalar bilan keyingi/oldingi buyum.
- Pastda doim "On the desk" tugmalar qatori: klaviatura va ekran o'quvchi uchun xuddi shu buyumlar. "Quick view" va "CV" doim ko'rinadi.
- Personajlar 3D'da: reaktiv robot xona bo'ylab uchadi, chizmakash chiroqdan ipda osilib tebranadi (original, Marvel emas).
- Kam harakat rejimi: kamera sakrab o'tadi, personajlar to'xtaydi. WebGL bo'lmasa yoki JS bo'lmasa: tugmalar qatori va panel ishlaydi, `/quick` havolasi ko'rinadi.
- CSS kitob (varaqlash) olib tashlanadi; loyiha chizmalari (Sketch) panelda qoladi. `/quick` o'zgarmaydi.
- Modellar tashqi fayl emas, oddiy shakllardan kodda quriladi (bepul, tashqi so'rov yo'q, tez yuklanadi). Shrift yoki HDRI CDN'dan yuklanmaydi.

## O'zgarish 3 (2026-12-21): scroll sayohati
Foydalanuvchi: "yangi dizayn qil", "sahifa surish bilan qilinadigan dizaynlar", "proyektlar, o'zim haqimda kam". Qaror:
- Bosh sahifa = 3D tungi stol bo'ylab scroll sayohati. 3D sahna orqa fonda qotib turadi; sahifa boblardan iborat: kirish, 4 loyiha, men haqimda, aloqa. Surilganda kamera bobdan bobga silliq o'tadi, har bobda biroz to'xtab turadi.
- Kirish: katta ism, rol, bir jumla, "pastga suring" ishorasi; sahifa ochilganda stol chirog'i yonadi (yagona katta animatsiya).
- Har bob kartasi chizma qog'ozi uslubida, buyumning bo'sh tomonida (chap yoki o'ng): shtamp, muammo, nima qildim, texnologiyalar, havolalar, chizilib chiqadigan chizma (bob ko'ringanda).
- "Men haqimda" bobi kengayadi: haqida, o'qitish, qanday ishlayman, xizmatlar + loyihalarda ishlatilgan texnologiyalar (loyihalar stack'idan yig'iladi) + loyihalar xronologiyasi (sana bo'yicha). Yangi shaxsiy faktlar to'qilmaydi; foydalanuvchi keyin qo'shadi.
- O'ng chetda boblar ro'yxati (havolalar), faol bob belgilanadi; telefonda tepada ingichka progress chizig'i.
- 3D buyumni bosish uning bobiga suradi. Klaviatura: oddiy scroll (PageDown, bo'sh joy), boblar havolalari.
- JS yoki WebGL bo'lmasa: boblar oddiy sahifa bo'lib o'qiladi, chizmalar ko'rinadi.
- Kam harakat rejimi: kamera eng yaqin bobga sakraydi, silliq scroll va animatsiyalar o'chadi.
