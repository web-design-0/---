import { useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Header } from './components/Header';
import { BookingForm } from './components/BookingForm';
import { BookingModal } from './components/BookingModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { SafeImage } from './components/SafeImage';
import {
  CERTIFICATE_SLIDES,
  GALLERY_PHOTOS,
  INCLUDED_LIST,
  SCENARIO_CARDS,
  SITE_LINKS,
  SPA_TABS,
} from './data/banyaData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState('spa-relax');
  const [activeSpaTabId, setActiveSpaTabId] = useState('light');
  const [certSlideIndex, setCertSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scenarioTrackRef = useRef<HTMLDivElement>(null);

  const openBooking = (programId: string = 'spa-relax') => {
    setSelectedProgramId(programId);
    setModalOpen(true);
  };

  const scrollScenarios = (direction: 'prev' | 'next') => {
    const track = scenarioTrackRef.current;
    if (!track) return;
    const distance = Math.max(320, track.clientWidth * 0.72);
    track.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  const activeSpaTab =
    SPA_TABS.find((tab) => tab.id === activeSpaTabId) || SPA_TABS[0];

  const currentCertSlide = CERTIFICATE_SLIDES[certSlideIndex];

  return (
    <div id="top" className="min-h-screen bg-[#faf7f2] banya-backdrop relative overflow-x-clip">
      {/* Subtle botanical background decor */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <svg
          className="absolute -right-24 top-[28%] w-96 h-96 text-[#8b5a2b]/[0.045] animate-slow-drift"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 190C100 120 140 60 180 20C120 40 60 80 30 150C55 150 78 165 100 190Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M100 190C105 140 128 90 165 40"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M110 138C125 128 140 125 152 126"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M119 108C134 98 149 95 162 96"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path
            d="M104 148C86 138 72 135 58 136"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>

        <svg
          className="absolute -left-28 top-[64%] w-[26rem] h-[26rem] text-[#4a5d4e]/[0.05] animate-slow-drift"
          viewBox="0 0 220 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="110" cy="110" r="88" stroke="currentColor" strokeWidth="1" />
          <circle cx="110" cy="110" r="64" stroke="currentColor" strokeWidth="0.8" />
          <path
            d="M32 140C72 110 148 110 188 80"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M42 162C84 134 146 132 184 102"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>

      <Header onOpenBooking={() => openBooking('spa-relax')} />

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section className="relative min-h-[600px] lg:min-h-[92vh] w-full flex items-center overflow-hidden bg-[#1f1b18]">
          {/* Desktop hero background */}
          <div className="hidden md:block absolute inset-0 animate-hero-zoom">
            <SafeImage
              src={SITE_LINKS.heroDesktop}
              alt="Спа-баня Квітучий у Харкові"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Mobile hero background */}
          <div className="md:hidden absolute inset-0 animate-hero-zoom">
            <SafeImage
              src={SITE_LINKS.heroMobile}
              alt="Традиційна баня на дровах в межах Харкова"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1f1b18]/85 via-[#1f1b18]/55 to-[#1f1b18]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f1b18]/75 via-transparent to-[#1f1b18]/30" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
            <div className="max-w-2xl">
              <p className="animate-hero-rise text-sm sm:text-base font-medium text-[#e5c8a2] mb-4 tracking-wide">
                Харків · біля ТРЦ Караван · 5 особливих SPA-програм
              </p>

              <h1 className="animate-hero-rise-delay-1 font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-white leading-[1.04] tracking-tight mb-5">
                Спа-баня Квітучий
              </h1>

              <p className="animate-hero-rise-delay-2 text-lg sm:text-2xl text-white/90 font-normal leading-relaxed mb-7">
                Традиційне паріння на дровах в межах Харкова
              </p>

              <div className="animate-hero-rise-delay-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 text-white/90 text-sm sm:text-base mb-9">
                <a
                  href={SITE_LINKS.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#e5c8a2] transition-colors tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#e5c8a2] shrink-0" />
                  {SITE_LINKS.phoneDisplay}
                </a>
                <a
                  href={SITE_LINKS.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#e5c8a2] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#e5c8a2] shrink-0" />
                  {SITE_LINKS.addressShort}
                </a>
              </div>

              <div className="animate-hero-rise-delay-3 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => openBooking('spa-relax')}
                  className="px-8 py-4 rounded-xl bg-[#8b5a2b] text-white font-semibold text-sm sm:text-base hover:bg-[#a06834] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Замовити баню
                </button>
                <a
                  href="#booking"
                  className="px-6 py-4 rounded-xl border border-white/35 bg-white/10 backdrop-blur-xs text-white font-medium text-sm sm:text-base hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  Розрахувати вартість
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + 6 SCENARIOS */}
        <section id="scenarios" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                  Сценарії відпочинку
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight mb-4">
                  Кожен знайде щось для себе
                </h2>
                <p className="text-base text-[#574f48] leading-relaxed">
                  Оберіть свою ідеальну спа-програму — від легкого релаксу до
                  насичених контрастів і відчуйте, як спа-баня може стати найкращим
                  місцем для відпочинку та відновлення!
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollScenarios('prev')}
                  aria-label="Попередні сценарії"
                  className="w-11 h-11 rounded-full border border-[#d6c9b6] bg-white text-[#1f1b18] hover:bg-[#f2ece2] hover:border-[#8b5a2b] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollScenarios('next')}
                  aria-label="Наступні сценарії"
                  className="w-11 h-11 rounded-full border border-[#d6c9b6] bg-white text-[#1f1b18] hover:bg-[#f2ece2] hover:border-[#8b5a2b] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div
              ref={scenarioTrackRef}
              className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
            >
              {SCENARIO_CARDS.map((card) => (
                <article
                  key={card.id}
                  className="group relative flex-none w-[86vw] sm:w-[360px] lg:w-[310px] xl:w-[300px] h-[520px] rounded-2xl overflow-hidden bg-[#2c2520] snap-start flex flex-col justify-between"
                >
                  <SafeImage
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f1b18]/92 via-[#1f1b18]/50 to-[#1f1b18]/35" />

                  <div className="relative z-10 p-6 flex flex-col h-full justify-between">
                    <div>
                      <h3 className="font-serif text-3xl font-semibold text-white tracking-wide mb-4">
                        {card.title}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-white/90 leading-relaxed">
                        {card.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="border-t border-white/20 pt-3.5">
                        <p className="text-xs text-[#e5c8a2] mb-2">
                          {card.scenariosTitle}
                        </p>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-white">
                          {card.scenariosList.map((item) => (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => openBooking(item.programId)}
                              className="underline underline-offset-4 decoration-white/40 hover:decoration-[#e5c8a2] hover:text-[#e5c8a2] transition-colors cursor-pointer text-left"
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => openBooking(card.defaultProgramId)}
                        className="w-full py-3 rounded-xl bg-[#8b5a2b] text-white text-sm font-semibold hover:bg-[#a06834] transition-colors cursor-pointer"
                      >
                        Замовити баню
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* KEY FEATURES & PHOTO GALLERY */}
        <section id="gallery" className="py-16 sm:py-24 bg-[#f2ece2]/75 border-y border-[#e5dbcc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                Простір та атмосфера
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight mb-4">
                Ключові особливості спа-бані
              </h2>
              <p className="text-base text-[#574f48] leading-relaxed">
                У спа-бані Квітучий є два формати відпочинку: оренда преміум-залу з
                парною для комфортного відпочинку з друзями чи сім’єю та авторські
                спа-програми паріння тривалістю 3–4 години. Наші професійні
                пар-майстри гарантують увагу до деталей та індивідуальних потреб
                кожного гостя.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {GALLERY_PHOTOS.map((photo, idx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Відкрити фото: ${photo.alt}`}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#e5dbcc] focus:outline-none focus:ring-2 focus:ring-[#8b5a2b] cursor-pointer"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* VIDEOS & WHAT'S INCLUDED */}
        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-16">
              <div className="rounded-2xl overflow-hidden bg-[#1f1b18] aspect-[9/16] max-h-[560px] mx-auto w-full max-w-[340px]">
                <iframe
                  src={SITE_LINKS.video1}
                  title="Спа-баня на дровах Квітучий: пар, віник, льодяні контрасти"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>

              <div className="hidden md:block rounded-2xl overflow-hidden bg-[#e5dbcc] max-h-[560px] mx-auto w-full max-w-[340px]">
                <SafeImage
                  src={SITE_LINKS.spaCenterPhoto}
                  alt="Атмосфера відпочинку в спа-бані Квітучий"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-2xl overflow-hidden bg-[#1f1b18] aspect-[9/16] max-h-[560px] mx-auto w-full max-w-[340px]">
                <iframe
                  src={SITE_LINKS.video2}
                  title="Магія жіночого паріння: м'яка баня для тотального перезавантаження"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                  Авторський підхід
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight mb-5">
                  Паріння з банщиками за унікальними SPA-програмами
                </h2>
                <p className="text-base text-[#574f48] leading-relaxed">
                  Авторські програми паріння у 4–5 етапів тривалістю 3–4 години. У
                  кожній SPA-програмі представлені унікальні процедури: м'який
                  прогрів з банним віялом, ванночки для ніг, шоколадне обгортання,
                  ягідне скрабування, медове паріння або паріння з дубовими
                  віниками, контрастні водні процедури, занурення в купіль або
                  басейн, відпочинок на сінній гойдалці, спа-масажі, аромотерапія
                  та чаювання. Оберіть програму, яка вам до вподоби.
                </p>
              </div>

              <div className="lg:col-span-6 bg-white rounded-2xl border border-[#e5dbcc] p-6 sm:p-8">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1f1b18] mb-5">
                  У вартість відпочинку включено
                </h3>
                <ul className="space-y-3 text-[#3f3832] text-sm sm:text-base">
                  {INCLUDED_LIST.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 pb-3 border-b border-[#e5dbcc]/60 last:border-0 last:pb-0"
                    >
                      <span className="font-serif text-lg font-semibold text-[#8b5a2b] tabular-nums w-6 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5 SPA PROGRAMS TABS */}
        <section id="programs" className="py-16 sm:py-24 bg-[#f2ece2]/75 border-y border-[#e5dbcc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                Оберіть свою програму
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight">
                Авторські SPA-програми
              </h2>
            </div>

            {/* Interactive tabs */}
            <div
              role="tablist"
              aria-label="Програми спа-бані"
              className="flex flex-wrap items-center justify-center gap-2 mb-10"
            >
              {SPA_TABS.map((tab) => {
                const active = tab.id === activeSpaTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveSpaTabId(tab.id)}
                    className={`px-4 sm:px-5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#8b5a2b] text-white'
                        : 'bg-white border border-[#e5dbcc] text-[#3f3832] hover:border-[#8b5a2b] hover:text-[#1f1b18]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-white rounded-2xl border border-[#e5dbcc] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 bg-[#2c2520] relative min-h-[340px] lg:min-h-[480px]">
                  <SafeImage
                    key={activeSpaTab.id}
                    src={activeSpaTab.image}
                    alt={activeSpaTab.label}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    {activeSpaTab.priceNote && (
                      <p className="text-sm font-semibold text-[#8b5a2b] mb-2 tabular-nums">
                        {activeSpaTab.priceNote}
                      </p>
                    )}
                    <h3 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] mb-5">
                      {activeSpaTab.label}
                    </h3>

                    {activeSpaTab.description && (
                      <p className="text-base sm:text-lg text-[#3f3832] leading-relaxed mb-5">
                        {activeSpaTab.description}
                      </p>
                    )}

                    {activeSpaTab.tags && (
                      <p className="text-sm text-[#4a5d4e] font-medium mb-5">
                        {activeSpaTab.tags.join(' · ')}
                      </p>
                    )}

                    {activeSpaTab.masterNote && (
                      <p className="text-sm sm:text-base text-[#574f48] leading-relaxed mb-6">
                        {activeSpaTab.masterNote}
                      </p>
                    )}

                    {activeSpaTab.id === 'extras' && (
                      <ul className="space-y-2.5 text-sm sm:text-base text-[#3f3832] mb-6 border-t border-[#e5dbcc] pt-5">
                        <li className="flex justify-between gap-4">
                          <span>Додаткове паріння дубовими віниками</span>
                          <span className="font-semibold text-[#8b5a2b] tabular-nums whitespace-nowrap">
                            +400 грн
                          </span>
                        </li>
                        <li className="flex justify-between gap-4">
                          <span>Шоколадне обгортання або ягідний скраб</span>
                          <span className="font-semibold text-[#8b5a2b] tabular-nums whitespace-nowrap">
                            +500 грн
                          </span>
                        </li>
                        <li className="flex justify-between gap-4">
                          <span>Подовження оренди банного дворика на 1 годину</span>
                          <span className="font-semibold text-[#8b5a2b] tabular-nums whitespace-nowrap">
                            +800 грн
                          </span>
                        </li>
                        <li className="flex justify-between gap-4">
                          <span>Доставка сертифіката Новою Поштою</span>
                          <span className="font-semibold text-[#4a5d4e] tabular-nums whitespace-nowrap">
                            0 грн
                          </span>
                        </li>
                      </ul>
                    )}

                    {activeSpaTab.id === 'included' && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm sm:text-base text-[#3f3832] mb-6 border-t border-[#e5dbcc] pt-5">
                        {INCLUDED_LIST.map((item) => (
                          <li key={item}>— {item}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        openBooking(activeSpaTab.programId || 'spa-relax')
                      }
                      className="px-7 py-3.5 rounded-xl bg-[#8b5a2b] text-white font-semibold text-sm sm:text-base hover:bg-[#6c431d] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Замовити баню
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GIFT CERTIFICATE */}
        <section id="certificate" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-[#2c2520] min-h-[380px]">
                <SafeImage
                  src={SITE_LINKS.certMainPhoto}
                  alt="Подарунковий сертифікат Спа-баня Квітучий"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-[#8b5a2b] mb-2">
                    <Gift className="w-4 h-4" />
                    Подарунковий сертифікат
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight mb-5">
                    Подаруйте турботу та справжнє оновлення
                  </h2>
                  <p className="text-base text-[#574f48] leading-relaxed mb-6">
                    Відкрийте для себе ідеальний подарунок для тих, хто цінує
                    комфорт, здоров’я і яскраві враження. Подаруйте рідним і друзям
                    унікальну можливість відчути справжнє оновлення з подарунковим
                    сертифікатом на паріння в бані! Кожен сценарій включає
                    ароматерапію, масаж віниками, ніжні скраби та додаткові банні
                    процедури, що подарують глибокий релакс, очищення шкіри та
                    відновлення сил.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <button
                      type="button"
                      onClick={() => openBooking('cert-digital')}
                      className="text-left p-5 rounded-xl bg-white border border-[#e5dbcc] hover:border-[#8b5a2b] transition-colors cursor-pointer"
                    >
                      <span className="block font-semibold text-[#1f1b18] mb-1">
                        Електронний сертифікат
                      </span>
                      <span className="block text-sm text-[#574f48] mb-2">
                        Миттєво надійде на e-mail або в Telegram — ідеально для
                        швидких рішень.
                      </span>
                      <span className="text-sm font-semibold text-[#8b5a2b] tabular-nums">
                        2 000 грн
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openBooking('cert-pouch')}
                      className="text-left p-5 rounded-xl bg-white border border-[#e5dbcc] hover:border-[#8b5a2b] transition-colors cursor-pointer"
                    >
                      <span className="block font-semibold text-[#1f1b18] mb-1">
                        У фірмовому мішечку
                      </span>
                      <span className="block text-sm text-[#574f48] mb-2">
                        Стильний мішечок з сюрпризом усередині та доставкою Новою
                        Поштою.
                      </span>
                      <span className="text-sm font-semibold text-[#8b5a2b] tabular-nums">
                        2 200 грн
                      </span>
                    </button>
                  </div>

                  {/* Mini certificate gallery slider */}
                  <div className="relative rounded-2xl overflow-hidden bg-[#2c2520] h-64 sm:h-72 mb-6">
                    <SafeImage
                      src={currentCertSlide.src}
                      alt={currentCertSlide.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCertSlideIndex(
                            (prev) =>
                              (prev - 1 + CERTIFICATE_SLIDES.length) %
                              CERTIFICATE_SLIDES.length
                          )
                        }
                        aria-label="Попереднє фото сертифіката"
                        className="w-9 h-9 rounded-full bg-[#1f1b18]/65 text-white hover:bg-[#1f1b18]/85 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCertSlideIndex(
                            (prev) => (prev + 1) % CERTIFICATE_SLIDES.length
                          )
                        }
                        aria-label="Наступне фото сертифіката"
                        className="w-9 h-9 rounded-full bg-[#1f1b18]/65 text-white hover:bg-[#1f1b18]/85 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking('cert-digital')}
                    className="px-7 py-3.5 rounded-xl bg-[#8b5a2b] text-white font-semibold text-sm sm:text-base hover:bg-[#6c431d] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Замовити сертифікат
                  </button>
                  <p className="text-sm text-[#574f48]">
                    Обирайте, як саме ви хочете дарувати незабутні враження!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR BATHMASTERS */}
        <section className="py-16 sm:py-24 bg-[#f2ece2]/75 border-y border-[#e5dbcc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                  Команда майстрів
                </p>
                <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight mb-5">
                  Наші пармайстри
                </h2>
                <p className="text-base text-[#574f48] leading-relaxed">
                  Познайомтеся з нашою командою майстрів банного мистецтва —
                  професійні банщики, які перетворюють кожен сеанс на справжній
                  ритуал відновлення і задоволення. Кожен із наших майстрів має
                  глибокі знання в традиціях паріння, техніках масажу та
                  аромотерапії. Завдяки їхньому досвіду та увазі до деталей ви
                  відчуєте індивідуальний підхід, бездоганний сервіс і повне
                  занурення в атмосферу розслаблення. Наші банщики дбають про ваше
                  здоров'я і комфорт, гарантуючи не лише фізичне, а й емоційне
                  відновлення.
                </p>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2 rounded-2xl overflow-hidden bg-[#2c2520] aspect-[4/3]">
                <SafeImage
                  src={SITE_LINKS.mastersPhoto}
                  alt="Наші пармайстри"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* INLINE ONLINE BOOKING SECTION (before contacts) */}
        <section id="booking" className="py-16 sm:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                Швидке оформлення заявки
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight mb-3">
                Онлайн-бронювання
              </h2>
              <p className="text-base text-[#574f48]">
                Оберіть програму або подарунковий сертифікат, розрахуйте орієнтовну
                вартість та залиште заявку — адміністратор підтвердить бронювання у
                месенджері.
              </p>
            </div>

            <div className="bg-[#faf7f2] rounded-2xl border border-[#e5dbcc] p-5 sm:p-8 lg:p-10 shadow-sm">
              <BookingForm
                selectedProgramId={selectedProgramId}
                onProgramChange={setSelectedProgramId}
                variant="inline"
              />
            </div>
          </div>
        </section>

        {/* HOW TO FIND US & MAP */}
        <section id="map" className="py-16 sm:py-24 bg-[#f2ece2]/75 border-t border-[#e5dbcc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-sm font-medium text-[#8b5a2b] mb-2">
                Локація у Харкові
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#1f1b18] leading-tight">
                Як нас знайти
              </h2>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#e5dbcc] bg-white h-[380px] sm:h-[520px]">
              <iframe
                title="Карта проїзду до Спа-бані Квітучий"
                src={SITE_LINKS.mapsEmbed}
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      {/* CONTACTS & FOOTER */}
      <footer id="contacts" className="relative z-10 bg-[#1f1b18] text-[#f2ece2] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center pb-12 border-b border-white/12">
            <div>
              <h3 className="font-serif text-2xl text-white mb-3">Instagram</h3>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#e5c8a2] hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4" />
                {SITE_LINKS.instagramHandle}
              </a>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-white mb-3">Телефон</h3>
              <a
                href={SITE_LINKS.phoneHref}
                className="inline-flex items-center gap-2 text-sm text-[#e5c8a2] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {SITE_LINKS.phoneDisplay}
              </a>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-white mb-3">Адреса</h3>
              <a
                href={SITE_LINKS.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#e5c8a2] hover:text-white transition-colors leading-relaxed"
              >
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{SITE_LINKS.addressFull}</span>
              </a>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-white mb-3">Telegram</h3>
              <a
                href={SITE_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#e5c8a2] hover:text-white transition-colors"
              >
                <Send className="w-4 h-4" />
                {SITE_LINKS.telegramHandle}
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/65">
            <p className="font-serif text-xl text-white/90">
              Спа-баня Квітучий · Харків
            </p>
            <div className="flex items-center gap-5">
              <a
                href={SITE_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#e5c8a2] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href={SITE_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e5c8a2] transition-colors"
              >
                Facebook
              </a>
              <a
                href={SITE_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e5c8a2] transition-colors"
              >
                Instagram
              </a>
              <a
                href={SITE_LINKS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#e5c8a2] transition-colors"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Booking Modal */}
      <BookingModal
        isOpen={modalOpen}
        selectedProgramId={selectedProgramId}
        onProgramChange={setSelectedProgramId}
        onClose={() => setModalOpen(false)}
      />

      {/* Photo Lightbox */}
      <GalleryLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelect={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
}
