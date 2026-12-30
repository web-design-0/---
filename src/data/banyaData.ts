export const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzyj4fkxjzbBZ4_Utfa_736d8F9tK45oNChgwdY1Dspk7o7KrJ9YPF92EstIohQa3Sn/exec';

export interface BookingProgram {
  id: string;
  label: string;
  price: number;
  perGuest: boolean;
  priceSuffix: string;
  category: 'hall' | 'spa' | 'certificate';
  maxGuestsHint?: string;
}

export const BOOKING_PROGRAMS: BookingProgram[] = [
  {
    id: 'hall-small',
    label: 'Оренда преміум-залу (Мала зала до 4 осіб, 3 год)',
    price: 2400,
    perGuest: false,
    priceSuffix: '2 400 грн',
    category: 'hall',
    maxGuestsHint: 'Рекомендовано до 4 гостей',
  },
  {
    id: 'hall-large',
    label: 'Оренда преміум-залу (Велика зала до 10 осіб, 3 год)',
    price: 3600,
    perGuest: false,
    priceSuffix: '3 600 грн',
    category: 'hall',
    maxGuestsHint: 'Рекомендовано до 10 гостей',
  },
  {
    id: 'spa-light',
    label: 'Авторська SPA-програма «Лайт» (3–4 год)',
    price: 1800,
    perGuest: true,
    priceSuffix: '1 800 грн / гість',
    category: 'spa',
  },
  {
    id: 'spa-relax',
    label: 'Авторська SPA-програма «Релакс» (3–4 год)',
    price: 2200,
    perGuest: true,
    priceSuffix: '2 200 грн / гість',
    category: 'spa',
  },
  {
    id: 'spa-total',
    label: 'Авторська SPA-програма «Тотал» (3–4 год)',
    price: 2600,
    perGuest: true,
    priceSuffix: '2 600 грн / гість',
    category: 'spa',
  },
  {
    id: 'spa-intensive',
    label: 'Авторська SPA-програма «Інтенсив» (3–4 год)',
    price: 2500,
    perGuest: true,
    priceSuffix: '2 500 грн / гість',
    category: 'spa',
  },
  {
    id: 'spa-indiv',
    label: 'Авторська SPA-програма «Індив» (персональний пар-майстер)',
    price: 3200,
    perGuest: false,
    priceSuffix: '3 200 грн',
    category: 'spa',
    maxGuestsHint: 'Індивідуальний формат для 1 гостя',
  },
  {
    id: 'cert-digital',
    label: 'Електронний подарунковий сертифікат',
    price: 2000,
    perGuest: false,
    priceSuffix: '2 000 грн',
    category: 'certificate',
  },
  {
    id: 'cert-pouch',
    label: 'Подарунковий сертифікат у фірмовому мішечку (Нова Пошта)',
    price: 2200,
    perGuest: false,
    priceSuffix: '2 200 грн',
    category: 'certificate',
  },
];

export interface ExtraOption {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
}

export const EXTRA_OPTIONS: ExtraOption[] = [
  {
    id: 'oak-brooms',
    label: 'Додаткове паріння дубовими віниками',
    price: 400,
    priceLabel: '+400 грн',
  },
  {
    id: 'wrap-scrub',
    label: 'Шоколадне обгортання або ягідний скраб',
    price: 500,
    priceLabel: '+500 грн',
  },
  {
    id: 'extra-hour',
    label: 'Подовження оренди банного дворика на 1 годину',
    price: 800,
    priceLabel: '+800 грн',
  },
  {
    id: 'nova-poshta',
    label: 'Доставка сертифіката Новою Поштою',
    price: 0,
    priceLabel: '+0 грн, оплата при отриманні',
  },
];

export const TIME_SLOTS = ['10:00', '13:00', '16:00', '19:00'] as const;

export function formatGuestsCount(count: number): string {
  if (count === 1) return '1 гість';
  if (count >= 2 && count <= 4) return `${count} гості`;
  return `${count} гостей`;
}

export function formatUah(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} грн`;
}

export function calculateBookingTotal(
  program: BookingProgram,
  guestsCount: number,
  selectedExtraIds: string[]
): number {
  const baseTotal = program.perGuest ? program.price * guestsCount : program.price;
  const extrasTotal = selectedExtraIds.reduce((sum, id) => {
    const found = EXTRA_OPTIONS.find((item) => item.id === id);
    return sum + (found ? found.price : 0);
  }, 0);
  return Number(baseTotal + extrasTotal);
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export interface ScenarioCard {
  id: string;
  title: string;
  image: string;
  lines: string[];
  scenariosTitle: string;
  scenariosList: { label: string; programId: string }[];
  defaultProgramId: string;
}

export const SCENARIO_CARDS: ScenarioCard[] = [
  {
    id: 'women',
    title: 'ДЛЯ ЖІНОК',
    image: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kvituchiy-15.jpeg',
    lines: [
      "М'яке паріння",
      'Розслаблюючі спа-масажі',
      'Ніжні скраби',
      'Аромотерапія',
    ],
    scenariosTitle: 'Сценарії для вас:',
    scenariosList: [
      { label: '«Лайт»', programId: 'spa-light' },
      { label: '«Тотал»', programId: 'spa-total' },
      { label: '«Релакс»', programId: 'spa-relax' },
    ],
    defaultProgramId: 'spa-light',
  },
  {
    id: 'men',
    title: 'ДЛЯ ЧОЛОВІКІВ',
    image: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kvituchiy-14.jpeg',
    lines: [
      'Екстремальні температури',
      'Яскраві контрасти',
      'Подвійні пропарки',
    ],
    scenariosTitle: 'Сценарії для вас:',
    scenariosList: [
      { label: '«Інтенсив»', programId: 'spa-intensive' },
      { label: '«Індив»', programId: 'spa-indiv' },
    ],
    defaultProgramId: 'spa-intensive',
  },
  {
    id: 'birthday',
    title: 'ДО ДНЯ НАРОДЖЕННЯ',
    image: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kharkov1.jpeg',
    lines: [
      'Приватний банний дворик',
      'Баня 3 години',
      'Чайний стіл',
      'Банний текстиль',
    ],
    scenariosTitle: 'Формати оренди:',
    scenariosList: [
      { label: 'Мала зала — до 4 осіб', programId: 'hall-small' },
      { label: 'Велика зала — до 10 осіб', programId: 'hall-large' },
    ],
    defaultProgramId: 'hall-large',
  },
  {
    id: 'couple',
    title: 'ДЛЯ ДВОХ',
    image: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kvituchiy-13.jpeg',
    lines: [
      'Розслабляючі масажі',
      "М'яке паріння, аромотерапія",
      'Звукотерапія',
    ],
    scenariosTitle: 'Сценарії для вас:',
    scenariosList: [
      { label: '«Лайт»', programId: 'spa-light' },
      { label: '«Релакс»', programId: 'spa-relax' },
      { label: '«Тотал»', programId: 'spa-total' },
    ],
    defaultProgramId: 'spa-relax',
  },
  {
    id: 'solo',
    title: 'ДЛЯ ОДНОГО',
    image: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kvituchiy-06.jpg',
    lines: ['Індивідуальний підхід та увага до особистих побажань'],
    scenariosTitle: 'Сценарії для вас:',
    scenariosList: [{ label: '«Індив»', programId: 'spa-indiv' }],
    defaultProgramId: 'spa-indiv',
  },
  {
    id: 'family',
    title: "ДЛЯ СІМ'Ї ТА ДРУЗІВ",
    image: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kvituchiy-03.jpg',
    lines: ['Найвигідніша пропозиція для відпочинку великою компанією'],
    scenariosTitle: 'Сценарії для вас:',
    scenariosList: [
      { label: '«Лайт»', programId: 'spa-light' },
      { label: '«Тотал»', programId: 'spa-total' },
      { label: '«Релакс»', programId: 'spa-relax' },
    ],
    defaultProgramId: 'spa-light',
  },
];

export const GALLERY_PHOTOS = [
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov5.jpeg',
    alt: 'Інтер’єр спа-бані Квітучий у Харкові',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kharkov19.jpeg',
    alt: 'Парна на дровах у спа-бані Квітучий',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov4.jpeg',
    alt: 'Приватний банний дворик',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov8.jpeg',
    alt: 'Зона відпочинку та чаювання',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov1.jpeg',
    alt: 'Banya Kvituchiy Kharkiv',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov10.jpeg',
    alt: 'Традиційна дерев’яна парна',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kharkov9.jpeg',
    alt: 'Купіль та контрастні процедури',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kharkov13.jpeg',
    alt: 'Банний простір для відпочинку з друзями',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov7.jpeg',
    alt: 'Відкритий басейн і тераса',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov6.jpeg',
    alt: 'Затишна атмосфера спа-бані',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/sauna_kharkov3.jpeg',
    alt: 'Дерев’яна тераса біля води',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/banya_kharkov8.jpeg',
    alt: 'Деталі банного інтер’єру',
  },
];

export interface SpaTab {
  id: string;
  label: string;
  image: string;
  description?: string;
  tags?: string[];
  masterNote?: string;
  priceNote?: string;
  programId?: string;
  isProgramCard?: boolean;
}

export const SPA_TABS: SpaTab[] = [
  {
    id: 'light',
    label: 'Лайт',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov11-28cab7e97e71acf01fa9068860a965d9.jpeg',
    description:
      "Ви отримаєте догляд за тілом і повний релакс з м'яким паром, віниками та аромотерапією.",
    tags: ["підходить для сім'ї", "м'який пар", 'терапія травами'],
    masterNote:
      'Пар-майстер розповідає вам про традиції паріння, особливості кожного ритуалу та допомагає комфортно пройти всі етапи.',
    priceNote: '1 800 грн / гість · 3–4 год',
    programId: 'spa-light',
    isProgramCard: true,
  },
  {
    id: 'total',
    label: 'Тотал',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov8-5856f8faa3415e36d8a82f87da6c9fb2.jpeg',
    description:
      'Ви зануритесь в ароматний пар і живе звучання ханга. Відчуєте повне очищення, поєднуючи скрабування тіла, масаж, пропарку дубовими віниками.',
    tags: ['аромати сандалу, жасміну, шафрану', 'саундхілінг', 'для прихильників масажу'],
    masterNote:
      'Пар-майстер розповідає вам про традиції паріння, особливості кожного ритуалу та допомагає комфортно пройти всі етапи.',
    priceNote: '2 600 грн / гість · 3–4 год',
    programId: 'spa-total',
    isProgramCard: true,
  },
  {
    id: 'intensive',
    label: 'Інтенсив',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov10-c79ff8606700878f5e7455ee3b98d982.jpeg',
    description:
      'Ви відчуєте вогняне пропарювання та льодяні контрасти. Екстремальна насолода та тотальне відновлення тіла чекають на вас.',
    tags: ['контрасти тепла та холоду', 'подвійне паріння', 'підходить для спортсменів'],
    masterNote:
      'Пар-майстер розповідає вам про традиції паріння, особливості кожного ритуалу та допомагає комфортно пройти всі етапи.',
    priceNote: '2 500 грн / гість · 3–4 год',
    programId: 'spa-intensive',
    isProgramCard: true,
  },
  {
    id: 'indiv',
    label: 'Індив',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov7-d6d71734a348a42055f8b80dddb83ce2.jpeg',
    description:
      'Ви зануритесь в атмосферу повного контролю та насолоди власним ритмом паріння. Унікальний банний ритуал чекає на вас.',
    tags: ['максимальний комфорт', 'персональний пар-майстер', 'підходить для одного'],
    masterNote:
      'Пар-майстер розповідає вам про традиції паріння, особливості кожного ритуалу та допомагає комфортно пройти всі етапи.',
    priceNote: '3 200 грн · персональний формат',
    programId: 'spa-indiv',
    isProgramCard: true,
  },
  {
    id: 'relax',
    label: 'Релакс',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov9-a618c960a5a51e8dd7a6046df81f2924.jpeg',
    description:
      "Ви зануритесь у справжній середземноморський відпочинок: м'який прогрів, дбайливе очищення ягідним скрабом, паріння віниками, живильний спа-масаж. Наповніться відчуттям спокою та свіжості.",
    tags: ["м'який пар", 'аромотерапія', 'підходить для двох'],
    masterNote:
      'Пар-майстер розповідає вам про традиції паріння, особливості кожного ритуалу та допомагає комфортно пройти всі етапи. Вартість вказана за одного гостя.',
    priceNote: '2 200 грн / гість · 3–4 год',
    programId: 'spa-relax',
    isProgramCard: true,
  },
  {
    id: 'extras',
    label: 'Додаткові послуги',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov1-55d8f2f90d1d7d4b7a2e46e46fed6b19.jpeg',
    description:
      'Доповніть ваш візит приємними ритуалами або додатковою годиною відпочинку у приватному банному дворику. Усі опції можна одразу додати у формі онлайн-бронювання.',
    programId: 'hall-small',
    isProgramCard: false,
  },
  {
    id: 'included',
    label: 'Що входить',
    image:
      'https://xcountry.com.ua/media/widgetkit/bannyy_otdykh_kharkov2-98deb763fdf35b6f5a58dd895eea08b0.jpeg',
    description:
      'У вартість кожного візиту вже включено все необхідне для безтурботного відпочинку на дровах у межах Харкова.',
    isProgramCard: false,
  },
];

export const INCLUDED_LIST = [
  'Оренда банного дворика',
  'Індивідуальна робота пар-майстра з кожним гостем',
  'Халат, рушник, капці, шапочка',
  'Відкритий басейн, купіль',
  'Зона відпочинку з сінною гойдалкою',
  'Відкрита тераса з виходом до озера',
  'Чайний стіл зі смаколиками',
];

export const CERTIFICATE_SLIDES = [
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/bannyy_otdykh_kharkov5.jpeg',
    alt: 'Подарунковий сертифікат у фірмовому мішечку',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/bannyy_otdykh_kharkov4.jpeg',
    alt: 'Оформлення подарункового сертифіката Спа-баня Квітучий',
  },
  {
    src: 'https://xcountry.com.ua/images/banya-kvituchiy/bannyy_otdykh_kharkov6.jpeg',
    alt: 'Сюрприз усередині фірмового пакування',
  },
];

export const SITE_LINKS = {
  phoneDisplay: '+380931776770',
  phoneHref: 'tel:+380931776770',
  addressShort: 'пров. Квітучий 17-А',
  addressFull: 'Харків, провулок Квітучий 17А, біля ТРЦ Караван',
  mapsLink: 'https://maps.app.goo.gl/DhL4YoQqQdFY8xbe7',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d82110.87360419407!2d36.19762701483069!3d49.97451866939367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4127a70f8a916c6b%3A0x2cfb907c7c4ffe7e!2z0KHQn9CQLdCx0LDQvdGPINCa0LLRltGC0YPRh9C40Lkg0KXQsNGA0LrRltCyLCDQkdCQ0J3QryDQpdCw0YDRjNC60L7Qsg!5e0!3m2!1sru!2sit!4v1742839514663!5m2!1sru!2sit',
  instagram: 'https://www.instagram.com/kvituchiy_banya/',
  instagramHandle: '@kvituchiy_banya',
  telegram: 'https://t.me/kvituchiy_banya_kh',
  telegramHandle: '@kvituchiy_banya',
  facebook: 'https://www.facebook.com/kvituchiy.banya',
  whatsapp: 'https://wa.me/message/MFBFU2WPW2KYK1',
  logo: 'https://xcountry.com.ua/images/kvituchiy-banya.png',
  heroDesktop:
    'https://xcountry.com.ua/images/banya-kvituchiy/banya-kvituchiy-kharkiv08.jpg',
  heroMobile:
    'https://xcountry.com.ua/images/banya-kvituchiy/banya-kvituchiy-kharkiv12.jpg',
  spaCenterPhoto:
    'https://xcountry.com.ua/images/banya-kvituchiy/bannyy_otdykh_kharkov3.jpeg',
  certMainPhoto:
    'https://xcountry.com.ua/images/banya-kvituchiy/podarochnyy_sertifikat_kharkiv.jpeg',
  mastersPhoto:
    'https://xcountry.com.ua/images/banya-kvituchiy/banya_s_banshchikami.jpeg',
  video1: 'https://www.youtube.com/embed/Dl7nDlAJqew',
  video2: 'https://www.youtube.com/embed/d0E1dWl9-eQ',
  videoMobile: 'https://www.youtube.com/embed/3LWnw3x9IPI',
};
