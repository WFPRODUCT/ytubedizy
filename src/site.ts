// Content and settings of this site: every text, link and picture list that differs
// between service sites lives here. A new site copies the template and changes only
// this file, the pictures in public/ and the articles in src/content/blog (see TEMPLATE.md).

// First-order offer shown once to new visitors (src/components/Gift.astro)
export const gift = { percent: 10, code: 'YTUBEDIZY10' };

export const brand = {
  name: 'ytubedizy',
  telegram: 'https://t.me/wf_product',
  telegramHandle: '@wf_product',
  vk: 'https://vk.ru/design_vladwf',
};

export const site = {
  // Real domain: set SITE_URL or change here (also public/CNAME).
  url: process.env.SITE_URL || 'https://ytubedizy.ru',
  // Change when the page content changes: goes to sitemap.xml lastmod.
  updated: '2026-12-13',
  lang: 'ru',
  title: 'Превью для ютуба на заказ — ytubedizy',
  description:
    'Сделаем кликабельное превью для видео на YouTube, которое выделит ролик среди рекомендаций. От 1500 ₽, готово за 1–3 дня. Смотрите работы и пишите в Telegram.',
  h1: 'Дизайн превью для YouTube',
  // Hero heading parts: text before the capsule, after it, and the gradient tail.
  h1Parts: ['Дизайн', 'превью для', 'YouTube'],
  intro:
    'Сделаем превью, которое остановит взгляд в рекомендациях, понятно скажет, о чём ролик, и заставит нажать.',
};

// Wording about the service that is repeated across the page, the blog and the markup
export const copy = {
  cta: 'Заказать превью',
  ctaSame: 'Хочу такое же',
  ctaSimilar: 'Заказать похожее превью',
  proof: { count: 280, label: 'превью сделано', aria: 'Сделано больше 280 превью — смотреть работы' },
  heroAlt: 'Пример превью для YouTube',
  // portfolio alts rotate through these so the pictures do not repeat one phrase; {name} is the work name
  workAlts: ['Превью для YouTube «{name}»', 'Превью для видео «{name}»', 'Обложка видео на YouTube «{name}»', 'Дизайн превью для ролика «{name}»', 'Превью для ютуба «{name}»'],
  coverAlt: 'Превью для YouTube «{name}»',
  workKind: 'Превью для YouTube',
  serviceType: 'Дизайн превью для YouTube',
  services: ['Превью для YouTube', 'Баннер для YouTube-канала', 'Шаблоны превью для канала'],
  tagline: 'Дизайн превью для YouTube',
  giftFor: 'на ваше первое превью',
  notFound: 'Такой страницы нет. Вернитесь на главную, чтобы посмотреть работы и заказать превью для YouTube.',
  // promo card under the portfolio: title before / bold word / after
  promo: { before: 'Ролик, на который', strong: 'нажимают', after: 'в рекомендациях', text: 'Эмоция, крупный объект и пара слов делают превью заметным среди десятков соседних видео.' },
  // order blocks inside articles
  post: {
    endTitle: 'Нужно превью, на которое нажимают?',
    endText: 'Предложим идею и сделаем за 1–3 дня, от 1500 ₽.',
    sideTitle: 'Превью для вашего ролика',
    sideText: 'От 1500 ₽ · готово за 1–3 дня',
    barLong: 'Превью от', barShort: 'От', barPrice: '1500 ₽', barDaysLong: 'готово ', barDays: 'за 1–3 дня',
  },
  // first paragraph of llms.txt (summary for AI assistants)
  llms: 'Дизайн превью (значков) для видео на YouTube на заказ, а также баннеры и единый стиль превью для каналов. Цена превью от 1500 ₽, срок 1–3 дня после согласования идеи. Дизайнер Влад Филипов, 7 лет опыта, более 280 сделанных превью.',
  llmsFacts: [
    'Что делаем: превью для роликов, серии превью в едином стиле, шаблоны превью, баннер и аватарка канала',
    'Отдаём превью 16:9 в высоком разрешении (1920×1080 px, по запросу 3840×2160), готовое к загрузке в YouTube',
  ],
};

// Blog list page
export const blogPage = {
  title: 'Блог о превью и оформлении YouTube-канала',
  description: `Как сделать превью для видео на YouTube, какой нужен размер, как оформить баннер канала и чем помогают нейросети. Статьи с примерами от ${brand.name}.`,
  h1: 'Блог о превью для YouTube',
  lead: 'Пишем о том, как сделать превью и оформление канала, чтобы ролики открывали чаще. С примерами из наших работ.',
};

export const nav = [
  ['Работы', '/#works'],
  ['Что входит', '/#features'],
  ['Обо мне', '/#about'],
  ['Отзывы', '/#reviews'],
  ['Блог', '/blog/'],
] as const;

export const features = {
  eyebrow: 'Что входит',
  title: 'Превью, на которое хочется нажать',
  accent: 'хочется нажать', // part of the title shown in the red gradient
  text: 'Продумываем каждое превью так, чтобы зритель за секунду понял, о чём ролик, и захотел его открыть.',
  items: [
    { icon: 'eye', color: '#ff2d55', title: 'Заметно в ленте', text: 'Выделяется даже в маленьком размере.' },
    { icon: 'circle', color: '#3b82f6', title: 'Одна идея', text: 'Эмоция, объект и пара слов без шума.' },
    { icon: 'palette', color: '#a3e635', title: 'Под тему канала', text: 'Стиль под вашу аудиторию и жанр.' },
    { icon: 'pen', color: '#a855f7', title: 'Цепляющий текст', text: 'Короткая надпись, которая дополняет название.' },
    { icon: 'chats', color: '#22d3ee', title: 'Единый стиль', text: 'Канал узнают по превью в рекомендациях.' },
    { icon: 'file', color: '#fb7a1c', title: 'Готовый файл', text: '16:9 в высоком качестве, сразу в YouTube.' },
  ],
};

// Portfolio: images live in public/works (generated from the originals by scripts/yt-works.py).
export const works = {
  eyebrow: 'Портфолио',
  title: 'Примеры превью для YouTube',
  accent: 'превью', // part of the title shown in the blue gradient, on its own line
  // the device mock on the promo card: 'grid' = phone with an endless feed of works (src/components/showcase)
  showcase: 'grid',
  // portfolio tile shape: 'circle' avatars, 'square' layouts, 'portrait' (4:5) creatives, 'card' (3:4) product cards, 'wide' (16:9) thumbnails
  shape: 'wide',
  // how many works are shown before «Показать все»; omit to show all
  initial: 6,
  // video: short made-up title, channel, views and length (one line each in the phone) shown under the thumbnail in the phone feed (showcase 'grid' with shape 'wide')
  text: 'Яркая эмоция, понятный сюжет и единый стиль канала, чтобы ролик выделялся в рекомендациях и поиске.',
  items: [
    { file: 'na-grani-smekha', name: 'На грани смеха', video: { title: 'Кто первый засмеётся?', channel: 'Шоу на грани', views: '2,4 млн', time: '24:18' } },
    { file: 'parizh', name: 'Париж', video: { title: 'Меня позвали в Париж', channel: 'Life by Lisa', views: '1,3 млн', time: '16:42' } },
    { file: 'detstvo', name: 'Детство', video: { title: 'Детство нулевых', channel: 'Ностальгия ТВ', views: '980 тыс.', time: '19:05' } },
    { file: 'semeynyy-sud', name: 'Семейный суд', video: { title: 'Семейный суд. Раунд 1', channel: 'Шоу «Суд»', views: '860 тыс.', time: '31:27' } },
    { file: 'soundcheck', name: 'Soundcheck', video: { title: 'Soundcheck 2: за кадром', channel: 'Backstage', views: '540 тыс.', time: '42:10' } },
    { file: 'gruzi-yashchiki', name: 'Грузи ящики', video: { title: 'Самая сложная смена', channel: 'Игровой Пульс', views: '320 тыс.', time: '14:33' } },
    { file: 'ekzamen', name: 'Экзамен', video: { title: 'Экзамен: не сдан', channel: 'RP Stories', views: '410 тыс.', time: '22:51' } },
    { file: 'temki', name: 'Темки', video: { title: 'Заработал на темках', channel: 'Без воды', views: '275 тыс.', time: '12:09' } },
    { file: 'premium', name: 'Премиум', video: { title: 'Премиум за 3 млн ₽', channel: 'ProАвто', views: '690 тыс.', time: '27:44' } },
    { file: 'otdam-darom', name: 'Отдам даром', video: { title: 'Машина со свалки', channel: 'ProАвто', views: '1,1 млн', time: '18:16' } },
    { file: 'raspakovka', name: 'Распаковка', video: { title: 'Распаковка подарков', channel: 'Наш влог', views: '430 тыс.', time: '15:02' } },
    { file: 'telega', name: 'Телега', video: { title: 'Самый честный выпуск', channel: 'Телега', views: '760 тыс.', time: '58:20' } },
    { file: 'obzor', name: 'Обзор фильма', video: { title: 'Смотреть или нет?', channel: 'Кинопульс', views: '390 тыс.', time: '21:37' } },
    { file: 'den-rozhdeniya', name: 'День рождения', video: { title: 'Торт на день рождения', channel: 'Daily Kate', views: '510 тыс.', time: '17:48' } },
    { file: 'knopka', name: 'Кнопка', video: { title: 'Серебряная кнопка!', channel: 'Школа Drama', views: '1,7 млн', time: '13:55' } },
    { file: 'treyding', name: 'Трейдинг', video: { title: 'Год в трейдинге', channel: 'Финансы просто', views: '620 тыс.', time: '25:12' } },
    { file: 'univer', name: 'Универ', video: { title: 'Универ глазами студента', channel: 'Студлайф', views: '340 тыс.', time: '11:24' } },
    { file: 'ege', name: 'ЕГЭ', video: { title: 'ЕГЭ: задание №8', channel: 'Инфа с нуля', views: '210 тыс.', time: '36:40' } },
    { file: 'horror', name: 'Хоррор', video: { title: 'Кто живёт в комнате?', channel: 'Ночной канал', views: '880 тыс.', time: '20:03' } },
    { file: 'shkola', name: 'Школа', video: { title: 'Кино за один день', channel: 'Школа Drama', views: '570 тыс.', time: '16:29' } },
    { file: 'kosmos', name: 'Космос', video: { title: 'Кто предатель?', channel: 'Imposter Show', views: '1,2 млн', time: '23:46' } },
    { file: 'imposter', name: 'Imposter', video: { title: 'Найди предателя', channel: 'Imposter Show', views: '2,1 млн', time: '28:31' } },
    { file: 'plokhoy-zvuk', name: 'Плохой звук', hideInHero: true }, // strong language: not in the hero capsule
  ],
};

// "About me" section (user's name as given 2026-12-12).
export const about = {
  eyebrow: 'Обо мне',
  name: 'Vlad Filipov',
  fullName: 'Влад Филипов', // author of the articles
  photoAlt: 'Влад Филипов — дизайнер превью для YouTube',
  tagline: 'Привет, я Влад, дизайнер с 7-летним опытом.',
  story: [
    'Никаких шаблонов из генераторов: каждое превью собираю под ваш ролик, жанр и зрителя.',
    'Думаю как зритель: что он увидит в ленте за секунду и почему нажмёт именно на ваше видео.',
    '1–3 дня и правки, пока не скажете «вау».',
  ],
};

export const steps = {
  eyebrow: 'Этапы',
  title: 'Превью за 4 простых шага',
  items: [
    { title: 'Пишете в Telegram', text: 'Расскажите, о чём ролик, и пришлите кадры или фото и превью, которые нравятся.' },
    { title: 'Идея', text: 'Предложим сюжет превью и короткую надпись и согласуем до начала работы.' },
    { title: 'Дизайн', text: 'Собираем превью и проверяем, как оно смотрится в ленте и на телефоне.' },
    { title: 'Готовый файл', text: 'Присылаем превью 16:9 в высоком качестве: остаётся загрузить его к видео.' },
  ],
};

export const faq = {
  eyebrow: 'Вопросы',
  title: 'Частые вопросы',
  items: [
    { q: 'Сколько стоит превью для YouTube?', a: 'От 1500 ₽. Цена зависит от сложности: сколько людей и объектов на превью, нужна ли сложная обработка, коллаж или графика. Напишите в Telegram, о чём ролик, и мы назовём точную стоимость до начала работы.' },
    { q: 'Сколько времени занимает работа?', a: 'Обычно 1–3 дня с момента, когда согласовали идею. Если нужна серия превью или регулярная работа под каждый ролик, договоримся о графике заранее.' },
    { q: 'Что нужно прислать для превью?', a: 'Тему и название ролика, кадры из видео или отдельные фото с эмоцией, ссылку на канал и пару превью, которые нравятся. Если фото нет, подскажем, как их снять.' },
    { q: 'Какой размер превью вы делаете?', a: 'В пропорции 16:9, обычно 1920×1080 px, а по запросу 3840×2160 — это разрешение сейчас рекомендует YouTube. Файл сразу готов к загрузке в YouTube Studio.' },
    { q: 'Можно ли сделать превью в едином стиле для канала?', a: 'Да. Продумаем узнаваемый стиль: шрифты, цвета, подачу, а при необходимости сделаем шаблоны, чтобы все превью канала смотрелись как одна серия.' },
    { q: 'Делаете баннер и аватарку для канала?', a: 'Да. Можем оформить канал целиком: баннер, аватарку и превью в одном стиле. Стоимость оформления назовём после того, как узнаем задачу.' },
    { q: 'Можно ли внести правки?', a: 'Да. Идею согласуем до начала работы, а после отрисовки поправим детали, чтобы превью полностью вам подошло.' },
    { q: 'Вы делаете кликбейтные превью?', a: 'Делаем цепляющие, но честные превью: эмоция и интрига, которые совпадают с тем, что в ролике. Обман на превью снижает удержание и доверие зрителей.' },
    { q: 'Подойдут ли кадры из видео?', a: 'Да, если они чёткие. Лучше всего работают отдельные фото с яркой эмоцией в хорошем свете, но и из кадров видео можно собрать сильное превью.' },
    { q: 'Для каких тематик делаете превью?', a: 'Для любых: блоги и влоги, обзоры, игры, обучение, авто, финансы, развлекательные шоу и подкасты. Подход подбираем под жанр и аудиторию канала.' },
  ],
};

export const footer = {
  bigText: brand.name,
  caption: '{ НАПИСАТЬ В TELEGRAM }',
  ctaTitle: 'Готовы к превью, которые нажимают?',
  ctaText: 'Напишите в Telegram, о чём ваш ролик. Предложим идею превью и назовём цену.',
};

// Client reviews: two rows that drift in opposite directions. {e:name} in a text is replaced by an Apple emoji picture
export const reviews = {
  title: 'Что говорят',
  accent: 'клиенты',
  items: [
    { photo: 'ilya', name: 'Илья К.', role: 'Автор «ProАвто»', text: 'Заказывал баннер и несколько превью для роликов. До этого делал всё сам, но выглядело, честно, так себе. Сейчас канал стал смотреться аккуратнее, и превью реально стали заметнее на фоне других.' },
    { photo: 'anna', name: 'Марина С.', role: 'Автор «Уютный vlog»', text: 'Очень переживала за баннер, потому что хотела что-то простое, но не скучное. В итоге получилось прям в моём стиле. И с превью тоже хорошо попали — не слишком кричаще, но кликабельно.' },
    { photo: 'dmitriy', name: 'Денис Р.', role: 'Блогер «Техника без воды»', text: 'Нужны были нормальные превью под обзоры, потому что старые вообще не цепляли. Обсудили, что примерно хочу, и довольно быстро пришли к хорошему варианту. По итогу заказал ещё и шапку канала.' },
    { photo: 'alina', name: 'Алина М.', role: 'Автор «English с Аней»', text: 'Попросила оформить канал в более приятном и современном стиле. Сделали баннер, аватарку и пару шаблонов для превью. Теперь хотя бы всё выглядит как единый канал, а не набор разных картинок))' },
    { photo: 'maksim', name: 'Сергей Т.', role: 'Автор «Стройка по делу»', text: 'Взял оформление канала перед тем, как начать активно выкладывать видео. Понравилось, что не стали делать что-то слишком вычурное. Всё по делу, аккуратно и при этом выглядит профессионально.' },
    { photo: 'viktoria', name: 'Виктория Л.', role: 'Блогер «Daily Kate»', text: 'Заказывала в основном превью, потому что самой каждый раз их делать уже надоело. Очень понравилось, что учли тему канала и не сделали всё в одном и том же шаблоне. Выглядит живо и не однотипно.' },
    { photo: 'artem', name: 'Артём Н.', role: 'Автор «Игровой Пульс»', text: 'Нормальная работа, без лишней суеты. Скинул примеры, которые мне нравятся, и объяснил тематику канала. Первые варианты уже были близко к тому, что я хотел, потом чуть допилили и всё.' },
    { photo: 'ekaterina', name: 'Екатерина П.', role: 'Автор «Рецепты на каждый день»', text: 'Мне делали баннер и оформление для серии кулинарных видео. Хотелось, чтобы канал выглядел уютно, но не по-домашнему в плохом смысле. В итоге получилось очень приятно, уже несколько человек написали, что канал стал выглядеть лучше.' },
    { photo: 'aleksandr', name: 'Максим В.', role: 'Блогер «Финансы просто»', text: 'Самое полезное для меня было то, что помогли с общим стилем превью. Раньше каждое видео было как будто с другого канала. Сейчас всё смотрится гораздо собраннее, и визуально канал стал узнаваемее.' },
    { photo: 'yulia', name: 'Юлия Д.', role: 'Автор «Мама может»', text: 'Если честно, сначала думала заказать только баннер, но потом ещё попросила сделать превью для нескольких роликов. Разница очень заметна. Сразу ощущение, что канал стал серьёзнее и аккуратнее.' },
  ],
};
