import { FormEvent, useEffect, useId, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import {
  BOOKING_PROGRAMS,
  EXTRA_OPTIONS,
  SCRIPT_URL,
  SITE_LINKS,
  TIME_SLOTS,
  calculateBookingTotal,
  formatGuestsCount,
  formatUah,
  getTodayIsoDate,
} from '../data/banyaData';

interface BookingFormProps {
  selectedProgramId: string;
  onProgramChange?: (programId: string) => void;
  variant?: 'inline' | 'modal';
  onCloseModal?: () => void;
}

interface SubmittedSummary {
  object: string;
  date: string;
  time: string;
  guests: string;
  extras: string;
  total: number;
  name: string;
  phone: string;
}

export function BookingForm({
  selectedProgramId,
  onProgramChange,
  variant = 'inline',
  onCloseModal,
}: BookingFormProps) {
  const formId = useId();
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const [programId, setProgramId] = useState<string>(selectedProgramId);
  const [guestsCount, setGuestsCount] = useState<number>(2);
  const [selectedExtraIds, setSelectedExtraIds] = useState<string[]>([]);
  const [visitDate, setVisitDate] = useState<string>(todayIso);
  const [visitTime, setVisitTime] = useState<string>('16:00');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [comment, setComment] = useState<string>('');

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    date?: string;
    submit?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedSummary | null>(null);

  useEffect(() => {
    setProgramId(selectedProgramId);
    const nextProgram = BOOKING_PROGRAMS.find((p) => p.id === selectedProgramId);
    if (nextProgram?.id === 'cert-pouch') {
      setSelectedExtraIds((prev) =>
        prev.includes('nova-poshta') ? prev : [...prev, 'nova-poshta']
      );
    }
    if (nextProgram?.id === 'spa-indiv') {
      setGuestsCount(1);
    }
  }, [selectedProgramId]);

  const currentProgram = useMemo(
    () => BOOKING_PROGRAMS.find((p) => p.id === programId) || BOOKING_PROGRAMS[0],
    [programId]
  );

  const isCertificate = currentProgram.category === 'certificate';

  const calculatedSum = useMemo(
    () => calculateBookingTotal(currentProgram, guestsCount, selectedExtraIds),
    [currentProgram, guestsCount, selectedExtraIds]
  );

  const baseSum = currentProgram.perGuest
    ? currentProgram.price * guestsCount
    : currentProgram.price;

  const extrasSum = calculatedSum - baseSum;

  const handleProgramSelect = (newId: string) => {
    setProgramId(newId);
    onProgramChange?.(newId);
    const chosen = BOOKING_PROGRAMS.find((p) => p.id === newId);
    if (chosen?.id === 'spa-indiv') {
      setGuestsCount(1);
    } else if (chosen?.id === 'hall-small' && guestsCount > 4) {
      setGuestsCount(4);
    }
    if (chosen?.id === 'cert-pouch') {
      setSelectedExtraIds((prev) =>
        prev.includes('nova-poshta') ? prev : [...prev, 'nova-poshta']
      );
    }
  };

  const toggleExtra = (extraId: string) => {
    setSelectedExtraIds((prev) =>
      prev.includes(extraId)
        ? prev.filter((id) => id !== extraId)
        : [...prev, extraId]
    );
  };

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (!name.trim()) {
      nextErrors.name = "Будь ласка, вкажіть ваше ім'я.";
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    const digitsOnly = cleanPhone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'Будь ласка, вкажіть номер телефону у месенджерах.';
    } else if (digitsOnly.length < 9 || digitsOnly.length > 13) {
      nextErrors.phone = 'Перевірте формат номера телефону, наприклад +380931776770.';
    }
    if (!visitDate) {
      nextErrors.date = isCertificate
        ? 'Оберіть бажану дату оформлення сертифіката.'
        : 'Оберіть бажану дату візиту.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setErrors((prev) => ({ ...prev, submit: undefined }));

    const selectedExtras = selectedExtraIds
      .map((id) => EXTRA_OPTIONS.find((item) => item.id === id))
      .filter((item): item is (typeof EXTRA_OPTIONS)[number] => Boolean(item))
      .map((item) => item.label)
      .join(', ');

    const guestsCountText = formatGuestsCount(guestsCount);

    const orderData = {
      object: currentProgram.label,
      date: visitDate,
      time: visitTime,
      guests: guestsCountText,
      extras: selectedExtras || 'Без додаткових опцій',
      comment: comment.trim() || '—',
      total: Number(calculatedSum),
      name: name.trim(),
      phone: phone.trim(),
    };

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(orderData),
      });

      setSubmitted({
        object: orderData.object,
        date: orderData.date,
        time: orderData.time,
        guests: orderData.guests,
        extras: orderData.extras,
        total: orderData.total,
        name: orderData.name,
        phone: orderData.phone,
      });
    } catch {
      setErrors({
        submit:
          'Не вдалося надіслати заявку. Перевірте з’єднання з інтернетом або зателефонуйте нам за номером +380931776770.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setComment('');
    setSelectedExtraIds([]);
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-[#e5dbcc] p-6 sm:p-8 text-center">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#4a5d4e]/10 flex items-center justify-center text-[#4a5d4e]">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-3xl text-[#1f1b18] mb-2">
          Дякуємо, {submitted.name}!
        </h3>
        <p className="text-sm sm:text-base text-[#574f48] max-w-md mx-auto mb-6">
          Вашу заявку успішно надіслано. Наш адміністратор зв’яжеться з вами у
          месенджері або за телефоном{' '}
          <span className="font-semibold text-[#1f1b18] tabular-nums">
            {submitted.phone}
          </span>{' '}
          для підтвердження часу та деталей.
        </p>

        <div className="bg-[#faf7f2] rounded-xl border border-[#e5dbcc] p-4 sm:p-5 text-left text-sm space-y-2.5 mb-6 max-w-lg mx-auto">
          <div className="flex justify-between gap-4 border-b border-[#e5dbcc]/80 pb-2">
            <span className="text-[#574f48]">Програма</span>
            <span className="font-medium text-[#1f1b18] text-right">
              {submitted.object}
            </span>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#e5dbcc]/80 pb-2">
            <span className="text-[#574f48]">Дата та час</span>
            <span className="font-medium text-[#1f1b18] tabular-nums">
              {submitted.date} · {submitted.time}
            </span>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#e5dbcc]/80 pb-2">
            <span className="text-[#574f48]">Кількість гостей</span>
            <span className="font-medium text-[#1f1b18]">{submitted.guests}</span>
          </div>
          <div className="flex justify-between gap-4 border-b border-[#e5dbcc]/80 pb-2">
            <span className="text-[#574f48]">Додатково</span>
            <span className="font-medium text-[#1f1b18] text-right">
              {submitted.extras}
            </span>
          </div>
          <div className="flex justify-between gap-4 pt-1 text-base">
            <span className="font-semibold text-[#1f1b18]">Орієнтовна сума</span>
            <span className="font-bold text-[#8b5a2b] tabular-nums">
              {formatUah(submitted.total)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_LINKS.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4a5d4e] text-white text-sm font-medium hover:bg-[#37473a] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            Написати в Telegram
          </a>
          <a
            href={SITE_LINKS.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#e5dbcc] bg-white text-[#1f1b18] text-sm font-medium hover:bg-[#f2ece2] transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" />
            {SITE_LINKS.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-2.5 rounded-lg text-sm font-medium text-[#574f48] hover:text-[#1f1b18] transition-colors whitespace-nowrap cursor-pointer"
          >
            Нове бронювання
          </button>
          {variant === 'modal' && onCloseModal && (
            <button
              type="button"
              onClick={onCloseModal}
              className="px-5 py-2.5 rounded-lg text-sm font-medium text-[#8b5a2b] hover:underline whitespace-nowrap cursor-pointer"
            >
              Закрити вікно
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* 1. Program selector */}
      <div>
        <label
          htmlFor={`${formId}-program`}
          className="block text-sm font-semibold text-[#1f1b18] mb-2"
        >
          1. Програма або формат відпочинку
        </label>
        <select
          id={`${formId}-program`}
          value={programId}
          onChange={(e) => handleProgramSelect(e.target.value)}
          className="w-full rounded-xl border border-[#d6c9b6] bg-white px-4 py-3 text-sm sm:text-base text-[#1f1b18] focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]/35 focus:border-[#8b5a2b] transition-colors"
        >
          <optgroup label="Оренда преміум-залу">
            {BOOKING_PROGRAMS.filter((p) => p.category === 'hall').map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} — {p.priceSuffix}
              </option>
            ))}
          </optgroup>
          <optgroup label="Авторські SPA-програми">
            {BOOKING_PROGRAMS.filter((p) => p.category === 'spa').map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} — {p.priceSuffix}
              </option>
            ))}
          </optgroup>
          <optgroup label="Подарункові сертифікати">
            {BOOKING_PROGRAMS.filter((p) => p.category === 'certificate').map(
              (p) => (
                <option key={p.id} value={p.id}>
                  {p.label} — {p.priceSuffix}
                </option>
              )
            )}
          </optgroup>
        </select>
        <p className="mt-1.5 text-xs text-[#574f48]">
          {currentProgram.perGuest
            ? `Вартість ${formatUah(currentProgram.price)} за 1 гостя — множиться на обрану кількість гостей.`
            : currentProgram.maxGuestsHint
              ? `${currentProgram.maxGuestsHint} · фіксована вартість ${formatUah(currentProgram.price)}.`
              : `Фіксована вартість — ${formatUah(currentProgram.price)}.`}
        </p>
      </div>

      {/* 2. Guests count */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <label
            htmlFor={`${formId}-guests`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f1b18]"
          >
            <Users className="w-4 h-4 text-[#8b5a2b]" />
            2. Кількість гостей
          </label>
          <span className="text-sm font-semibold text-[#8b5a2b] tabular-nums">
            {formatGuestsCount(guestsCount)}
          </span>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
          {Array.from({ length: 10 }, (_, idx) => idx + 1).map((num) => {
            const active = guestsCount === num;
            return (
              <button
                key={num}
                type="button"
                id={num === 1 ? `${formId}-guests` : undefined}
                onClick={() => setGuestsCount(num)}
                className={`h-10 rounded-lg text-sm font-semibold tabular-nums transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#8b5a2b] text-white shadow-xs'
                    : 'bg-white border border-[#e5dbcc] text-[#1f1b18] hover:border-[#8b5a2b]/60 hover:bg-[#f2ece2]'
                }`}
                aria-pressed={active}
              >
                {num}
              </button>
            );
          })}
        </div>
        {currentProgram.id === 'hall-small' && guestsCount > 4 && (
          <p className="mt-1.5 text-xs text-[#8b5a2b]">
            Мала зала комфортно розрахована до 4 осіб. Для компанії від 5 гостей
            рекомендуємо обрати Велику залу.
          </p>
        )}
      </div>

      {/* 3. Date & Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor={`${formId}-date`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f1b18] mb-2"
          >
            <Calendar className="w-4 h-4 text-[#8b5a2b]" />
            {isCertificate ? '3. Бажана дата отримання' : '3. Дата візиту'}
          </label>
          <input
            id={`${formId}-date`}
            type="date"
            min={todayIso}
            value={visitDate}
            onChange={(e) => {
              setVisitDate(e.target.value);
              if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
            }}
            required
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-[#1f1b18] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]/35 focus:border-[#8b5a2b] ${
              errors.date ? 'border-red-600' : 'border-[#d6c9b6]'
            }`}
          />
          {errors.date && (
            <p className="mt-1 text-xs text-red-700">{errors.date}</p>
          )}
        </div>

        <div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f1b18] mb-2">
            <Clock className="w-4 h-4 text-[#8b5a2b]" />
            Зручний час початку
          </span>
          <div className="grid grid-cols-4 gap-2">
            {TIME_SLOTS.map((slot) => {
              const active = visitTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setVisitTime(slot)}
                  aria-pressed={active}
                  className={`h-[42px] rounded-xl text-sm font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#4a5d4e] text-white'
                      : 'bg-white border border-[#d6c9b6] text-[#1f1b18] hover:border-[#4a5d4e] hover:bg-[#f2ece2]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Extra options */}
      <div>
        <span className="block text-sm font-semibold text-[#1f1b18] mb-2.5">
          4. Додаткові опції
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {EXTRA_OPTIONS.map((option) => {
            const checked = selectedExtraIds.includes(option.id);
            return (
              <label
                key={option.id}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                  checked
                    ? 'bg-[#4a5d4e]/8 border-[#4a5d4e]'
                    : 'bg-white border-[#e5dbcc] hover:border-[#8b5a2b]/50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleExtra(option.id)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-5 h-5 shrink-0 rounded-md flex items-center justify-center border transition-colors ${
                    checked
                      ? 'bg-[#4a5d4e] border-[#4a5d4e] text-white'
                      : 'bg-white border-[#c8b9a5]'
                  }`}
                >
                  {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </span>
                <span className="text-sm leading-snug">
                  <span className="block font-medium text-[#1f1b18]">
                    {option.label}
                  </span>
                  <span className="block text-xs text-[#574f48] mt-0.5 tabular-nums">
                    {option.priceLabel}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* 5. Contacts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor={`${formId}-name`}
            className="block text-sm font-semibold text-[#1f1b18] mb-1.5"
          >
            Ваше ім'я <span className="text-[#8b5a2b]">*</span>
          </label>
          <input
            id={`${formId}-name`}
            type="text"
            autoComplete="name"
            placeholder="Наприклад, Олена"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            required
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-[#1f1b18] placeholder:text-[#9a8e80] focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]/35 focus:border-[#8b5a2b] ${
              errors.name ? 'border-red-600' : 'border-[#d6c9b6]'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-phone`}
            className="block text-sm font-semibold text-[#1f1b18] mb-1.5"
          >
            Номер телефону у месенджерах <span className="text-[#8b5a2b]">*</span>
          </label>
          <input
            id={`${formId}-phone`}
            type="tel"
            autoComplete="tel"
            placeholder="+380..."
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone)
                setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            required
            className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-[#1f1b18] placeholder:text-[#9a8e80] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]/35 focus:border-[#8b5a2b] ${
              errors.phone ? 'border-red-600' : 'border-[#d6c9b6]'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-comment`}
          className="block text-sm font-semibold text-[#1f1b18] mb-1.5"
        >
          Коментар
        </label>
        <textarea
          id={`${formId}-comment`}
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Побажання щодо температури, чаю або доставки сертифіката (відділення Нової Пошти)"
          className="w-full rounded-xl border border-[#d6c9b6] bg-white px-4 py-2.5 text-sm sm:text-base text-[#1f1b18] placeholder:text-[#9a8e80] focus:outline-none focus:ring-2 focus:ring-[#8b5a2b]/35 focus:border-[#8b5a2b] resize-y"
        />
      </div>

      {errors.submit && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errors.submit}
        </div>
      )}

      {/* 6. Live total + Submit */}
      <div className="rounded-2xl bg-[#f2ece2] border border-[#e5dbcc] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="block text-xs text-[#574f48] mb-0.5">
            Орієнтовна вартість замовлення
          </span>
          <div className="flex items-baseline gap-2.5">
            <span className="font-serif text-3xl sm:text-4xl font-semibold text-[#1f1b18] tabular-nums">
              {formatUah(calculatedSum)}
            </span>
          </div>
          <p className="text-xs text-[#574f48] mt-1 tabular-nums">
            {currentProgram.perGuest
              ? `${formatUah(currentProgram.price)} × ${formatGuestsCount(guestsCount)}`
              : `Базова вартість: ${formatUah(baseSum)}`}
            {extrasSum > 0 ? ` · Додаткові опції: +${formatUah(extrasSum)}` : ''}
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#8b5a2b] text-white font-semibold text-sm sm:text-base hover:bg-[#6c431d] active:scale-[0.99] disabled:opacity-65 transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Надсилаємо...
            </>
          ) : isCertificate ? (
            'Замовити сертифікат'
          ) : (
            'Підтвердити бронювання'
          )}
        </button>
      </div>
    </form>
  );
}
