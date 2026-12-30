import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  isOpen: boolean;
  selectedProgramId: string;
  onProgramChange: (programId: string) => void;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  selectedProgramId,
  onProgramChange,
  onClose,
}: BookingModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1f1b18]/65 backdrop-blur-[3px] animate-modal-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#faf7f2] border border-[#e5dbcc] shadow-2xl p-5 sm:p-8 animate-modal-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#8b5a2b] mb-1">
              Спа-баня Квітучий · Харків
            </p>
            <h2
              id="booking-modal-title"
              className="font-serif text-3xl sm:text-4xl font-semibold text-[#1f1b18] leading-tight"
            >
              Онлайн-бронювання
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити вікно бронювання"
            className="w-10 h-10 shrink-0 rounded-full border border-[#e5dbcc] bg-white text-[#574f48] hover:text-[#1f1b18] hover:bg-[#f2ece2] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <BookingForm
          selectedProgramId={selectedProgramId}
          onProgramChange={onProgramChange}
          variant="modal"
          onCloseModal={onClose}
        />
      </div>
    </div>
  );
}
