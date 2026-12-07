
CREATE TABLE IF NOT EXISTS kurslar (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    info TEXT,
    price VARCHAR(70),
    dastur_tarkibi TEXT,
    konikmalar TEXT
);

TRUNCATE TABLE kurslar RESTART IDENTITY;

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi,
    konikmalar
)
VALUES (
    'Kiberxavfsizlik',
    '8 oy, haftada 3+3 kun, 3 soat',
    '2 500 000 som',
    'Linux, Networking, Python, Cyber Security',
    'Tarmoq xavfsizligi, Linux bilan ishlash, kiberxavfsizlik asoslari'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi,
    konikmalar
)
VALUES (
    'Dasturlash Foundation',
    '4 oy, haftada 3 kun, 4 soat',
    '1 800 000 som',
    'Kompyuter savodxonligi: operatsion tizimlar va raqamli vositalar. C va Python: dasturlash asoslari va amaliy dasturlar. Dasturlash mantigi va strukturasi. Algoritmlar va mantiqiy fikrlash. Backend, Frontend va AI yonalishlariga tayyorgarlik.',
    'Dasturlash tillari va freymvorklar bilan ishlash. MVC arxitekturasi. Design Patterns. API va RESTful servislar. Mustaqil loyihalar yaratish. Professional dasturlash tamoyillari.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'Start Junior: 15-17 yoshlilar uchun IT kurs.',
    '12 oy, haftada 3 kun, 1.5 soat',
    '1 200 000 som',
    'Kompyuter savodxonligi: Google Docs, Sheets, Canva, ofis dasturlari. Mantiqiy va algoritmik fikrlash. HTML/CSS: portfolio va shaxsiy web-sayt. JavaScript: Calculator va To-do app. Python: Telegram bot yaratish. Jamoada ishlash va loyihalarni taqdim qilish.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi,
    konikmalar
)
VALUES (
    'Full-stack dasturlash',
    '10 oy, haftada 3 kun, 2 soat',
    '1 600 000 som',
    '1-bolim: HTML, CSS, JavaScript ES6+, OOP, Async, Git. 2-bolim: JavaScript Pro, TypeScript, React komponentlar, State, Props, Hooks. 3-bolim: React, State Management, Router, API integratsiya, Node.js, Express. 4-bolim: REST API, malumotlar bazasi, autentifikatsiya, OpenAI integratsiya. 5-bolim: Kod sifati, portfolio, texnik intervyu. 6-bolim: Toliq Full-Stack ilova va real domenga joylashtirish.',
    'Zamonaviy veb-saytlar yaratish (HTML, CSS, JS). React bilan interaktiv interfeyslar. Node.js va malumotlar bazasi bilan backend. Tashqi servislar va API integratsiyasi. Kiberxavfsizlik asoslari va AI vositalari. Full-Stack loyihalarni deploy qilish. Professional portfolio va freelance.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi,
    konikmalar
)
VALUES (
    'AI Coding',
    '4 oy, haftada 2 marta, 2 soat',
    '1 500 000 som',
    '1-bolim: Kompyuter asoslari, AI va LLM, Prompt Engineering, Vibe Coding. 2-bolim: Terminal, Git, GitHub, Cursor, Claude Code, Antigravity, Telegram bot yaratish va serverga joylash. 3-bolim: Startup asoslari, UX/UI, Figma, server, database, deploy, landing page. 4-bolim: CRM tizimi, dashboard, AI integratsiya, AI agentlar, avtomatlashtirish, SaaS, MVP va Demo Day.',
    'Kompyuterni ishonchli boshqarish va AI qanday ishlashini tushunish. AI yordamida veb-sahifa yaratish. Telegram botni serverda 24/7 ishlatish. Goyani tahlil qilish, dizayn qilish va sayt qurish. Database bilan ishlaydigan va AI integratsiyali mahsulot yaratish. Prompt Engineering. MVP mahsulot ishlab chiqish.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'Suniy intellekt asoslari',
    '2 oy, haftada 2 kun, 2 soat',
    '3 000 000 som',
    'SI asoslari: Machine Learning, Deep Learning, neyron tarmoqlar. Generativ SI: ChatGPT, Midjourney, DALL-E, Jasper. Prompt Engineering. No-code avtomatlashtirish: Zapier, Make, Notion AI. Kontent, vizual va audio tahlil. Real loyiha: kasbga mos avtomatlashtirish.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'Machine Learning',
    '8 oy, haftada 6 kun, 2 soat',
    '2 500 000 som',
    '1-modul: Ehtimollar, statistika va Python — NumPy, Pandas, Matplotlib, Seaborn. 2-modul: Matematika — vektorlar, matritsalar, gradient, optimallashtirish. 3-modul: Klassik ML algoritmlari — Linear/Logistic Regression, SVM, KNN, Decision Tree. 4-modul: Ensemble modellar — EDA, Feature Engineering, XGBoost, CatBoost. 5-modul: Deep Learning — neyron tarmoqlar, CNN, RNN, LSTM, Hyperparameter Tuning. 6-modul: Transformer modellar — Stacking, Blending, Pipelines, Interpretability. 7-modul: Reinforcement Learning — Transfer Learning, RLHF asoslari. 8-modul: Yakuniy loyiha va deployment — End-to-end loyiha, API, Docker, Cloud.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'Data Analitika',
    '7 oy, haftada 3 kun, 2 soat',
    '2 200 000 som',
    'SQL: malumotlar bazasidan olish, filtrlash, tartiblash va tahlil qilish. Excel: malumotlarni tahlil qilish va tushunarli hisobotlarga aylantirish. Python: Pandas, Matplotlib, Seaborn yordamida malumotlarni tozalash, tahlil qilish va vizualizatsiya. Power BI: interaktiv dashboard va biznes hisobotlar. Statistik tahlil: A/B testlar, regressiya va gipotezani tekshirish.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi,
    konikmalar
)
VALUES (
    'SMM PRO',
    '4 oy, haftada 3 kun, 2 soat',
    '2 200 000 som',
    '1-bolim: Marketing va ijtimoiy tarmoqlarga kirish — marketing asoslari, SMM, Google Workspace, Canva, Taplink, MyUrls, ijtimoiy tarmoqlar algoritmlari, Telegram, Instagram, TikTok, YouTube, raqobatchilar tahlili, maqsadli auditoriya va SMM strategiya. 2-bolim: Kontent tayyorlash — Stories va Reels management, mobil syomka va montaj, food foto, personaj foto, kamera oldida sozlash, notiqlik, kontent plan, nativ reklama va goyalar. 3-bolim: Reklama va boshqaruv — blogerlar va influencerlar bilan ishlash, PR, nativ reklama, targeting, community management, loyiha boshqaruvi, shaxsiy brend, brending va ishga kirish.',
    'Kichik bizneslar uchun SMM strategiya va kontent rejalar tuzish. Bozor, raqobatchilar va istemolchilarni tahlil qilish. Smartfon orqali videokontent yaratish, syomka va montaj qilish. Sotuv maqolalarini yozish. Jamoani boshqarish va nazorat qilish. Biznesning ijtimoiy tarmoqlarini yuritish. Marketing strategiyasi, analitika va media reja tuzish.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'Videografiya',
    '6 oy, haftada 3 kun, 2 soat',
    '2 200 000 som',
    '1-bolim: Premiere Pro va montaj asoslari — Premiere Pro, montaj asoslari. 2-bolim: Montaj psixologiyasi va storytelling — montaj psixologiyasi, storytelling. 3-bolim: Professional syomka va kamera — professional syomka, kamera bilan ishlash. 4-bolim: Mustaqil amaliy tajriba. 5-bolim: After Effects va professional effektlar. 6-bolim: Mijoz topish va ular bilan ishlash.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'Mobilografiya',
    '2 oy, haftada 3 kun, 2 soat',
    '2 200 000 som',
    'Mobil videografiya asoslari: telefon kamerasi, kadr va yoruglik. CapCut va VN montaj: CapCut, VN montaj. Motion Ninja: 3D kamera treking va effektlar. Motion grafika va keyframe. Canvada vizual dizayn. Hypic bilan vizualni yaxshilash.'
);

INSERT INTO kurslar (
    title,
    info,
    price,
    dastur_tarkibi
)
VALUES (
    'AI Dizayn',
    '4 oy, haftada 3 kun, 2 soat',
    '2 000 000 som',
    'AI Dizayn asoslari: ranglar, shriftlar, kompozitsiya va kreativ fikrlash. AI vositalari bilan dizayn: ChatGPT, Midjourney, Adobe Firefly, Canva AI. Ijtimoiy tarmoqlar uchun dizayn: postlar, storylar va bannerlar. Brending va vizual identitet: logo, moodboard va korporativ uslub. Portfolio va mijozlar bilan ishlash: portfolio tayyorlash va mijozlar bilan ishlash.'
);




CREATE TABLE IF NOT EXISTS biz_haqimizda (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    description TEXT,
    history TEXT,
    statistics TEXT,
    advantages TEXT,
    mentors TEXT,
    image_url TEXT
);
ALTER TABLE biz_haqimizda
ADD COLUMN IF NOT EXISTS history TEXT,
ADD COLUMN IF NOT EXISTS statistics TEXT,
ADD COLUMN IF NOT EXISTS advantages TEXT,
ADD COLUMN IF NOT EXISTS mentors TEXT;


INSERT INTO biz_haqimizda (
    title,
    description,
    history,
    statistics,
    advantages,
    mentors
)
VALUES (
    'Biz haqimizda',
    '2018-yildan beri yoshlarni kelajak kasblariga tayyorlaymiz. Ozbekistondagi yetakchi IT talim markazi. 12 000+ bitiruvchi, 6 ta filial.',
    '2018 — Najot Talim tashkil topdi. 2020 — TechJobs ishga tushdi. 2022 — Filiallar kengaydi. 2024 — IT Learning Leader nominatsiyasi golibi.',
    '6 ta filial. 300+ xodim. 2018-yildan faoliyat yuritadi. 12 000+ bitiruvchi.',
    'IT Learning Leader 2024. TechJobs orqali 2000+ oquvchi ishga joylashgan. Kuchli mentorlar. 24/7 kovorking. Chegirmalar. StartUP inkubatsiyasi. Edfix platformasi. Mutolaa premium. Najot Talim mobil ilovasi.',
    'Rahimov Talat — Videograf. Dilshod Gaibnazarov — Full-stack dasturchi. Abduxoshim Sultonqulov — Backend dasturchi. Odil Baxtiyorov — Mobilograf. Sunnatbek Boboqulov — Grafik dizayner. Nodirbek Fatxullayev — Videograf. Abdurahmon Jorayev — SMM / Marketolog. Aziz Shakirov.'
);


CREATE TABLE IF NOT EXISTS blog (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(250) NOT NULL,
    category VARCHAR(100),
    description TEXT,
    content TEXT
);

INSERT INTO blog (title, category, description, content)
VALUES
(
    'MVP nima? Minimum Viable Product qanday yaratiladi?',
    'Dasturlash',
    'MVP - goyani kam pul va vaqt sarflab sinab korish uchun yaratilgan birinchi ishchi versiya. Turlari, misollar va AI yordamida MVP yaratishning 5 qadami.',
    NULL
),
(
    'UGC va IGC nima? 2026-yilda SMM mutaxassisi bilishi shart bolgan kontent turlari',
    'Marketing',
    'UGC va IGC kontent turlari, ularning farqi va marketingdagi ahamiyati.',
    NULL
),
(
    'AI agent nima?',
    'Boshqalar',
    'AI agentlar nima, ular qanday ishlaydi va kundalik hayotda qanday vazifalarni bajaradi?',
    NULL
),
(
    'Jamoaviy "Junior Battle" musobaqasi',
    'Tadbirlar',
    'Najot Talimda oquvchilar ortasida jamoaviy Junior Battle musobaqasi bolib otdi.',
    NULL
),
(
    '"Autumn vibe" xayriya tadbiri',
    'Tadbirlar',
    'Najot Talimda Autumn vibe nomli xayriya tadbiri tashkil etildi.',
    NULL
);

CREATE TABLE IF NOT EXISTS faq (
    id BIGSERIAL PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL
);

INSERT INTO faq (question, answer)
VALUES
(
    'Najot Talimda qanday kurslar bor?',
    'Najot Talimda Dasturlash, Dizayn va Marketing yonalishida intensiv (chuqurlashtirilgan) va odatiy kurslar mavjud.'
),
(
    'Til kurslari bormi?',
    'Bizda til kurslari mavjud emas. Markazimizda dasturlash, grafik dizayn va marketing yonalishlari boyicha talim beriladi.'
),
(
    'Najot Talim ish bilan taminlaydimi?',
    'Kurslarni muvaffaqiyatli bitirgan oquvchilarga malum shartlar asosida ish taklifi beriladi. Har oy bitiruvchilarning ishga kirish statistikasi ijtimoiy tarmoqlarda yoritib boriladi.'
),
(
    'Yosh chegarasi qanday?',
    'Markazimizda 16 yoshdan 35 yoshgacha yosh chegarasi mavjud. 14 va 16 yosh yoki 35 yoshdan yuqori oquvchilar suhbat asosida oqishlari mumkin.'
),
(
    'Kimlarga grant ajratiladi?',
    'Yoshlar ishlari agentligining "Kelajak kasblari" granti asosida oqishingiz mumkin. Ariza tasdiqlansa, 6 oygacha 1 mln 300 minggacha kurs tolovi qoplab beriladi.'
),
(
    'Najot Talim qayerda joylashgan?',
    'Toshkent shahrida (Xadra, Chilonzor, Chimboy) hamda Fargona, Samarqand va Xorazm viloyatlarida filiallar mavjud. Call-markaz: 78 888 9 888.'
);