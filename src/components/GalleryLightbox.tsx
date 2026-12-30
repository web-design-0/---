import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface GalleryLightboxProps {
  photos: { src: string; alt: string }[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function GalleryLightbox({
  photos,
  activeIndex,
  onClose,
  onSelect,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onSelect((activeIndex - 1 + photos.length) % photos.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, onClose, onSelect, photos.length]);

  if (activeIndex === null) return null;

  const current = photos[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f1b18]/92 p-4 sm:p-8 animate-modal-fade"
      role="dialog"
      aria-modal="true"
      aria-label="Перегляд фотографії"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Закрити перегляд"
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect((activeIndex - 1 + photos.length) % photos.length);
        }}
        aria-label="Попереднє фото"
        className="absolute left-3 sm:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <div
        className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <SafeImage
          src={current.src}
          alt={current.alt}
          loading="eager"
          className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
        />
        <p className="mt-3 text-sm text-white/80 text-center tabular-nums">
          {activeIndex + 1} / {photos.length} · {current.alt}
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelect((activeIndex + 1) % photos.length);
        }}
        aria-label="Наступне фото"
        className="absolute right-3 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
}
