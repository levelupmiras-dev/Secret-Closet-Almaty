"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Ruler,
  Sparkles,
  User,
  Shirt,
} from "lucide-react";
import type { Dress } from "@/lib/dresses";
import { ImageSlider } from "./image-slider";
import { VerificationModal, type VerificationData } from "./verification-modal";

interface DressDetailProps {
  dress: Dress;
  onBack: () => void;
  isGuestMode?: boolean;
  isLoggedIn?: boolean;
  onRegisterClick?: () => void;
  onLoginClick?: () => void;
  onCheckout?: (startDate: Date, endDate: Date) => void;
}

const RENTAL_DAYS = 3;
const DELIVERY_PRICE = 3500;

export function DressDetail({
  dress,
  onBack,
  isGuestMode = false,
  isLoggedIn = false,
  onRegisterClick,
  onLoginClick,
  onCheckout,
}: DressDetailProps) {
  const effectiveGuestMode = isGuestMode && !isLoggedIn;
  const [selectedStartDate, setSelectedStartDate] = useState<Date | null>(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showVerification, setShowVerification] = useState(false);

  const formatPrice = (price: number) => {
    return `${new Intl.NumberFormat("ru-RU").format(price)} ₸`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
    });
  };

  const getDateString = (date: Date) => {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, "0");
    const day = `${date.getDate()}`.padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

    const days: (number | null)[] = [];

    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }

    return days;
  };

  const isDateBooked = (date: Date) => {
    return dress.bookedDates.includes(getDateString(date));
  };

  const wouldOverlapWithBooked = (startDate: Date) => {
    for (let i = 0; i < RENTAL_DAYS; i++) {
      const checkDate = addDays(startDate, i);
      if (isDateBooked(checkDate)) {
        return true;
      }
    }
    return false;
  };

  const isPastDate = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isDateDisabled = (day: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    if (isPastDate(day)) return true;
    if (isDateBooked(date)) return true;
    if (wouldOverlapWithBooked(date)) return true;
    return false;
  };

  const handleDateClick = (day: number) => {
    if (isDateDisabled(day)) return;
    const selectedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedStartDate(selectedDate);
  };

  const selectedEndDate = useMemo(() => {
    if (!selectedStartDate) return null;
    return addDays(selectedStartDate, RENTAL_DAYS - 1);
  }, [selectedStartDate]);

  const isDateInRange = (day: number) => {
    if (!selectedStartDate || !selectedEndDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date >= selectedStartDate && date <= selectedEndDate;
  };

  const isStartDate = (day: number) => {
    if (!selectedStartDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.getTime() === selectedStartDate.getTime();
  };

  const isEndDate = (day: number) => {
    if (!selectedEndDate) return false;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date.getTime() === selectedEndDate.getTime();
  };

  const handleBookingClick = () => {
    if (!selectedStartDate || !selectedEndDate) return;

    if (onCheckout) {
      onCheckout(selectedStartDate, selectedEndDate);
    } else {
      setShowVerification(true);
    }
  };

  const handleVerificationSubmit = (data: VerificationData) => {
    if (!selectedStartDate || !selectedEndDate) return;

    const phone = "77001234567";
    let message = `Здравствуйте! Хочу забронировать:\n\n`;
    message += `${dress.brand} - ${dress.name}\n`;
    message += `Размер: ${dress.size}\n`;
    message += `Даты: ${formatDate(selectedStartDate)} - ${formatDate(selectedEndDate)}\n\n`;
    message += `Аренда: ${formatPrice(dress.price)}\n`;
    message += `Доставка: ${formatPrice(DELIVERY_PRICE)}\n`;
    message += `Залог: ${formatPrice(dress.deposit)}\n\n`;
    message += `ИИН: ${data.iin}\n`;
    message += `Телефон: ${data.phone}\n`;
    message += `Фото документа прикреплено.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setShowVerification(false);
  };

  const monthNames = [
    "Январь",
    "Февраль",
    "Март",
    "Апрель",
    "Май",
    "Июнь",
    "Июль",
    "Август",
    "Сентябрь",
    "Октябрь",
    "Ноябрь",
    "Декабрь",
  ];

  const dayNames = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];

  const characteristics = [
    { icon: Sparkles, label: "Бренд", value: dress.brand },
    { icon: Ruler, label: "Размер", value: dress.size },
    { icon: User, label: "Рост модели", value: dress.modelHeight },
    { icon: Shirt, label: "Материал", value: dress.material },
  ];

  return (
    <section className="min-h-screen bg-background pb-32">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="flex items-center px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-sm tracking-wide">Каталог</span>
          </button>
        </div>
      </header>

      <ImageSlider
        images={dress.images}
        brandInitial={dress.brand[0]}
        brandName={dress.brand}
      />

      <div className="space-y-8 px-6 py-8">
        <div className="space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            {dress.brand}
          </p>
          <h1 className="text-2xl font-light text-foreground">{dress.name}</h1>
          <p className="text-sm text-muted-foreground">{dress.color}</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Характеристики
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {characteristics.map((char) => (
              <div
                key={char.label}
                className="rounded-xl border border-border bg-card p-4"
              >
                <div className="mb-2 flex items-center gap-2">
                  <char.icon className="h-4 w-4 text-gold" />
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">
                    {char.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-foreground">{char.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-foreground">
            <Calendar className="h-4 w-4 text-gold" />
            <span className="text-sm font-medium tracking-wide">
              Выберите дату начала аренды
            </span>
          </div>

          <p className="text-center text-xs text-muted-foreground">
            Аренда автоматически рассчитывается на {RENTAL_DAYS} дня
          </p>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="mb-4 flex items-center justify-between">
              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
                  )
                }
                className="rounded-full p-2 transition-colors hover:bg-muted"
              >
                <ChevronLeft className="h-4 w-4 text-foreground" />
              </button>

              <span className="text-sm font-medium text-foreground">
                {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
              </span>

              <button
                onClick={() =>
                  setCurrentMonth(
                    new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
                  )
                }
                className="rounded-full p-2 transition-colors hover:bg-muted"
              >
                <ChevronRight className="h-4 w-4 text-foreground" />
              </button>
            </div>

            <div className="mb-4 flex justify-center gap-4 text-xs">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">Выбрано</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
                <span className="text-muted-foreground">Занято</span>
              </div>
            </div>

            <div className="mb-2 grid grid-cols-7 gap-1">
              {dayNames.map((day) => (
                <div
                  key={day}
                  className="py-2 text-center text-xs font-medium text-muted-foreground"
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {getDaysInMonth(currentMonth).map((day, index) => {
                const isEmpty = day === null;
                const isDisabled = !day || isDateDisabled(day);
                const isBooked =
                  !!day &&
                  isDateBooked(
                    new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
                  );
                const inRange = !!day && isDateInRange(day);
                const isStart = !!day && isStartDate(day);
                const isEnd = !!day && isEndDate(day);

                return (
                  <button
                    key={index}
                    onClick={() => day && handleDateClick(day)}
                    disabled={isDisabled}
                    className={`
                      relative aspect-square text-sm transition-all flex items-center justify-center
                      ${isEmpty ? "invisible" : ""}
                      ${isBooked ? "cursor-not-allowed rounded-full bg-muted-foreground/20 text-muted-foreground/40" : ""}
                      ${day && isPastDate(day) && !isBooked ? "cursor-not-allowed text-muted-foreground/30" : ""}
                      ${isDisabled && !isBooked && day && !isPastDate(day) ? "cursor-not-allowed text-muted-foreground/50" : ""}
                      ${isStart ? "rounded-l-full bg-primary text-primary-foreground" : ""}
                      ${isEnd ? "rounded-r-full bg-primary text-primary-foreground" : ""}
                      ${inRange && !isStart && !isEnd ? "bg-primary/30 text-foreground" : ""}
                      ${!isDisabled && !inRange ? "rounded-full text-foreground hover:bg-muted" : ""}
                    `}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {selectedStartDate && selectedEndDate && (
              <div className="mt-4 border-t border-border pt-4 text-center">
                <p className="text-sm text-foreground">
                  <span className="text-muted-foreground">Период аренды: </span>
                  <span className="font-medium">{formatDate(selectedStartDate)}</span>
                  {" — "}
                  <span className="font-medium">{formatDate(selectedEndDate)}</span>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 rounded-xl border border-primary/20 bg-primary/5 p-5">
          <div className="flex items-center justify-between">
            <span className="text-foreground">Аренда ({RENTAL_DAYS} дня)</span>
            <span className="text-lg font-semibold text-foreground">
              {formatPrice(dress.price)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-foreground">Доставка по Алматы</span>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Фиксированная стоимость доставки
              </p>
            </div>
            <span className="text-lg font-semibold text-foreground">
              {formatPrice(DELIVERY_PRICE)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="text-foreground">Возвратный залог (депозит)</span>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Возвращается после возврата платья
              </p>
            </div>
            <span className="text-lg font-semibold text-foreground">
              {formatPrice(dress.deposit)}
            </span>
          </div>

          <div className="border-t border-primary/20 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-lg font-medium text-foreground">Итого к оплате</span>
              <span className="text-2xl font-bold text-primary">
                {formatPrice(dress.price + dress.deposit + DELIVERY_PRICE)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background px-6 py-4">
        {effectiveGuestMode ? (
          <div className="space-y-3">
            <button
              onClick={onRegisterClick}
              className="w-full rounded-lg bg-primary px-8 py-4 text-sm font-medium tracking-wide text-[#FAF9F6] transition-all hover:bg-primary/90"
            >
              Подать заявку на вступление
            </button>

            <button
              onClick={onLoginClick}
              className="w-full rounded-lg border border-primary/30 bg-transparent px-8 py-3 text-sm font-medium tracking-wide text-primary transition-all hover:bg-primary/5"
            >
              Уже участник? Войти
            </button>
          </div>
        ) : (
          <button
            onClick={handleBookingClick}
            disabled={!selectedStartDate}
            className={`w-full rounded-lg px-8 py-4 text-sm font-medium tracking-wide transition-all ${
              selectedStartDate
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "cursor-not-allowed bg-muted text-muted-foreground"
            }`}
          >
            {selectedStartDate
              ? "Забронировать"
              : "Выберите даты для бронирования"}
          </button>
        )}
      </div>

      <VerificationModal
        isOpen={showVerification}
        onClose={() => setShowVerification(false)}
        onSubmit={handleVerificationSubmit}
        totalAmount={dress.price + DELIVERY_PRICE}
        depositAmount={dress.deposit}
      />
    </section>
  );
}
