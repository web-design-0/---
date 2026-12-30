import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { SITE_LINKS } from '../data/banyaData';

interface HeaderProps {
  onOpenBooking: () => void;
}

const NAV_ITEMS = [
  { href: '#scenarios', label: 'Сценарії' },
  { href: '#gallery', label: 'Галерея' },
  { href: '#programs', label: 'SPA-програми' },
  { href: '#certificate', label: 'Сертифікат' },
  { href: '#contacts', label: 'Контакти' },
];

export function Header({ onOpenBooking }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e5dbcc] text-[#1f1b18] py-3'
            : 'bg-gradient-to-b from-[#1f1b18]/75 via-[#1f1b18]/40 to-transparent text-white py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Brand Zone */}
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            {!logoFailed ? (
              <img
                src={SITE_LINKS.logo}
                alt="Спа-баня Квітучий"
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className={`h-9 sm:h-10 w-auto object-contain transition-all ${
                  scrolled ? '' : 'brightness-0 invert'
                }`}
              />
            ) : (
              <span className="font-serif text-2xl font-semibold tracking-tight">
                Квітучий
              </span>
            )}
          </a>

          {/* Navigation Zone */}
          <nav
            aria-label="Головна навігація"
            className="hidden lg:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors hover:underline underline-offset-4 ${
                  scrolled
                    ? 'text-[#3f3832] hover:text-[#8b5a2b]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Primary Action Zone */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className={`px-4 sm:px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scrolled
                  ? 'bg-[#8b5a2b] text-white hover:bg-[#6c431d]'
                  : 'bg-[#8b5a2b] text-white hover:bg-[#a06834]'
              }`}
            >
              Замовити баню
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Відкрити меню"
              className={`lg:hidden w-10 h-10 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#1f1b18] hover:bg-[#e5dbcc]/60'
                  : 'text-white hover:bg-white/15'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile off-canvas menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#1f1b18]/60 backdrop-blur-[2px] animate-modal-fade"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#faf7f2] border-l border-[#e5dbcc] p-6 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="font-serif text-2xl font-semibold text-[#1f1b18]">
                  Спа-баня Квітучий
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Закрити меню"
                  className="w-10 h-10 rounded-full hover:bg-[#e5dbcc]/60 flex items-center justify-center text-[#1f1b18] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col space-y-1">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 px-2 text-base font-medium text-[#1f1b18] border-b border-[#e5dbcc]/70 hover:text-[#8b5a2b] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#booking"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-2 text-base font-medium text-[#1f1b18] border-b border-[#e5dbcc]/70 hover:text-[#8b5a2b] transition-colors"
                >
                  Онлайн-бронювання
                </a>
              </nav>
            </div>

            <div className="space-y-3 pt-6">
              <a
                href={SITE_LINKS.phoneHref}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#d6c9b6] bg-white text-[#1f1b18] text-sm font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#8b5a2b]" />
                {SITE_LINKS.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#8b5a2b] text-white text-sm font-semibold hover:bg-[#6c431d] transition-colors cursor-pointer"
              >
                Замовити баню
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
