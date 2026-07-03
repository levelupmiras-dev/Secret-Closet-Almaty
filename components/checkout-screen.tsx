"use client";

import { useState } from "react";
import { ArrowLeft, ShieldCheck, Lock, CreditCard, MapPin, Truck } from "lucide-react";
import type { Dress } from "@/lib/dresses";

interface CheckoutScreenProps {
  dress: Dress;
  startDate: Date;
  endDate: Date;
  onBack: () => void;
  onConfirm: () => void;
}

const RENTAL_DAYS = 3;
const INSURANCE_FEE = 3000;

export function CheckoutScreen({
  dress,
  startDate,
  endDate,
  onBack,
  onConfirm,
}: CheckoutScreenProps) {
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-RU").format(price) + " \u20B8";
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "long",
    });
  };

  const rentalTotal = dress.price;
  const totalNow = rentalTotal + INSURANCE_FEE;

  return (
    <section className="min-h-screen bg-background pb-44">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm tracking-wide">Назад</span>
          </button>
          <div className="flex items-center gap-1.5 text-gold">
            <Lock className="w-3.5 h-3.5" />
            <span className="text-xs tracking-wider uppercase font-medium">
              Безопасная оплата
            </span>
          </div>
        </div>
      </header>

      <div className="px-5 py-6 space-y-6">
        {/* Compact Dress Card */}
        <div className="flex gap-4 p-4 bg-card border border-border rounded-2xl">
          <div className="w-20 h-28 rounded-xl overflow-hidden bg-muted shrink-0">
            <img
              src={dress.images[0] || "/placeholder.svg"}
              alt={dress.name}
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          </div>
          <div className="flex flex-col justify-center gap-1.5 min-w-0">
            <p className="text-[10px] tracking-[0.25em] text-gold uppercase font-semibold">
              {dress.brand}
            </p>
            <h2 className="text-sm font-medium text-foreground leading-snug text-pretty">
              {dress.name}
            </h2>
            <p className="text-xs text-muted-foreground">
              Размер: {dress.size}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1 h-1 rounded-full bg-gold" />
              <p className="text-xs text-foreground/70">
                {formatDate(startDate)} — {formatDate(endDate)}
              </p>
            </div>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-1">
          <h3 className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-medium px-1 mb-3">
            Детализация расчёта
          </h3>
          <div className="bg-card border border-border rounded-2xl divide-y divide-border">
            <div className="flex justify-between items-center px-5 py-4">
              <span className="text-sm text-foreground">
                Аренда ({RENTAL_DAYS} дня)
              </span>
              <span className="text-sm font-semibold text-foreground">
                {formatPrice(rentalTotal)}
              </span>
            </div>
            <div className="flex justify-between items-center px-5 py-4">
              <div>
                <span className="text-sm text-foreground">
                  Страховой взнос
                </span>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  мелкий ремонт
                </p>
              </div>
              <span className="text-sm font-semibold text-foreground">
                {formatPrice(INSURANCE_FEE)}
              </span>
            </div>
            <div className="flex justify-between items-center px-5 py-4">
              <div>
                <span className="text-sm text-foreground">
                  Доставка (Яндекс)
                </span>
              </div>
              <span className="text-xs text-muted-foreground italic">
                Рассчитывается при получении
              </span>
            </div>
            {/* Total */}
            <div className="flex justify-between items-center px-5 py-5 bg-primary/5">
              <span className="text-base font-medium text-foreground">
                Итого к оплате сейчас
              </span>
              <span className="text-xl font-bold text-primary">
                {formatPrice(totalNow)}
              </span>
            </div>
          </div>
        </div>

        {/* Security Deposit */}
        <div className="space-y-1">
          <h3 className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-medium px-1 mb-3">
            Безопасный залог
          </h3>
          <div className="bg-card border border-gold/30 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold" />
                <span className="text-sm font-medium text-foreground">
                  Сумма депозита
                </span>
              </div>
              <span className="text-lg font-bold text-gold">
                {formatPrice(dress.deposit)}
              </span>
            </div>
            <div className="bg-primary/5 rounded-xl p-4">
              <p className="text-xs text-foreground/70 leading-relaxed">
                Эта сумма будет временно заморожена на вашей карте и
                автоматически разблокирована после возврата платья в идеальном
                состоянии.
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Block */}
        <div className="space-y-1">
          <h3 className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-medium px-1 mb-3">
            Доставка и получение
          </h3>
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            {/* Yandex Go badge */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FCE000]/15 border border-[#FCE000]/25 flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5 text-[#FCE000]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">Яндекс Go</span>
                  <span className="px-1.5 py-0.5 bg-[#FCE000]/10 border border-[#FCE000]/20 rounded text-[9px] tracking-wider font-medium text-[#FCE000]">ALMATY</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5">Курьерская доставка по городу</p>
              </div>
            </div>

            {/* Info */}
            <div className="bg-primary/5 rounded-xl p-3.5">
              <p className="text-xs text-foreground/70 leading-relaxed">
                Доставка осуществляется курьерами Яндекс Go по городу Алматы. Стоимость рассчитывается по тарифу Яндекс Go в день получения.
              </p>
              <p className="text-[11px] text-muted-foreground mt-2 italic">
                Это отдельный платёж, не входящий в стоимость аренды.
              </p>
            </div>

            {/* Address input */}
            <div>
              <label htmlFor="delivery-address" className="block text-[11px] tracking-wider text-foreground/80 uppercase mb-2 font-medium">
                Куда доставить образ?
              </label>
              <div className="relative">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
                <input
                  id="delivery-address"
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="ул. Абая 150, кв 42"
                  className="w-full bg-background border border-border rounded-xl py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20 transition-all"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="space-y-1">
          <h3 className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-medium px-1 mb-3">
            Способ оплаты
          </h3>
          <div className="flex gap-3">
            {/* Apple Pay */}
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-card border border-border rounded-2xl hover:border-gold/50 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-foreground" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <span className="text-xs font-medium text-foreground">Pay</span>
            </button>

            {/* Google Pay */}
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-card border border-border rounded-2xl hover:border-gold/50 transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" fill="#4285F4"/>
              </svg>
              <span className="text-xs font-medium text-foreground">Pay</span>
            </button>

            {/* Card */}
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-card border-2 border-gold/40 rounded-2xl"
            >
              <CreditCard className="w-5 h-5 text-gold" />
              <span className="text-xs font-medium text-foreground">Карта</span>
            </button>
          </div>
          <div className="flex items-center justify-center gap-4 mt-3">
            {/* Visa */}
            <svg viewBox="0 0 48 16" className="h-4 opacity-40">
              <text x="0" y="13" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fontStyle="italic" fill="currentColor">VISA</text>
            </svg>
            {/* Mastercard circles */}
            <div className="flex items-center opacity-40">
              <div className="w-4 h-4 rounded-full bg-red-500" />
              <div className="w-4 h-4 rounded-full bg-yellow-500 -ml-1.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-gradient-to-t from-background via-background to-transparent pt-6 pb-2 px-5">
          <button
            onClick={onConfirm}
            className="w-full py-5 px-8 rounded-2xl text-sm tracking-wider font-semibold uppercase transition-all shadow-lg"
            style={{
              background: "linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%)",
              color: "var(--emerald)",
            }}
          >
            Забронировать анонимно
          </button>
          <p className="text-[10px] text-muted-foreground text-center mt-3 leading-relaxed px-4">
            Нажимая кнопку, вы принимаете{" "}
            <span className="underline underline-offset-2 text-foreground/70 hover:text-foreground cursor-pointer transition-colors">
              условия закрытого клуба
            </span>{" "}
            и{" "}
            <span className="underline underline-offset-2 text-foreground/70 hover:text-foreground cursor-pointer transition-colors">
              договор оферты
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
