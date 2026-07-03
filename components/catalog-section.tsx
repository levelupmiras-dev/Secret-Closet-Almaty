"use client";

import { useState } from "react";
import { ArrowLeft, ShieldCheck, Home, Info, X } from "lucide-react";
import { dresses, type Dress } from "@/lib/dresses";
import { DressCard } from "./dress-card";

interface CatalogSectionProps {
  onBack: () => void;
  onHome?: () => void;
  onDressSelect: (dress: Dress) => void;
  onShowAnonymity: () => void;
  isGuestMode?: boolean;
  isLoggedIn?: boolean;
  isApplicationPending?: boolean;
  onRegisterClick?: () => void;
}

export function CatalogSection({
  onBack,
  onHome,
  onDressSelect,
  onShowAnonymity,
  isGuestMode,
  isLoggedIn,
  isApplicationPending,
  onRegisterClick,
}: CatalogSectionProps) {
  const [showInfoTooltip, setShowInfoTooltip] = useState(false);

  return (
    <section className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="px-4 py-4 flex items-center justify-between">
          <button
            onClick={onHome || onBack}
            className="flex items-center gap-1.5 text-gold hover:text-gold-light transition-colors"
            aria-label="На главную"
          >
            <Home className="w-4.5 h-4.5" />
          </button>

          {/* Clickable logo - always goes home */}
          <button
            onClick={onHome || onBack}
            className="text-center group"
            aria-label="На главную"
          >
            <h1 className="text-[11px] tracking-[0.25em] uppercase text-foreground font-medium group-hover:text-gold transition-colors">
              Secret Closet
            </h1>
          </button>

          <button
            onClick={onShowAnonymity}
            className="p-1.5 text-gold hover:text-gold-light transition-colors"
            aria-label="Информация об анонимности"
          >
            <ShieldCheck className="w-4.5 h-4.5" />
          </button>
        </div>
      </header>

      {/* Elite Status Bar for pending applications */}
      {isGuestMode && isApplicationPending && (
        <div className="relative border-b border-gold/15 overflow-hidden">
          <div className="absolute inset-0 bg-primary" />
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-gold/10 to-gold/5" />
          <div className="relative flex items-center justify-center gap-2 px-4 py-2">
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-gold/15 to-transparent" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-gold/15 to-transparent" />
            <p className="text-[11px] tracking-wider text-[#FAF9F6]/85 font-medium">
              {'Ваша анкета на проверке...'}
            </p>
            <button
              onClick={() => setShowInfoTooltip(!showInfoTooltip)}
              className="p-0.5 text-gold/50 hover:text-gold transition-colors"
              aria-label="Подробнее"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
          </div>
          {/* Info Tooltip */}
          {showInfoTooltip && (
            <div className="absolute top-full left-4 right-4 z-50 mt-1">
              <div className="bg-primary border border-gold/25 rounded-xl px-4 py-3 shadow-lg shadow-black/20">
                <p className="text-[11px] text-[#FAF9F6]/75 leading-relaxed">
                  Мы проверяем профиль для сохранения анонимности клуба. Обычно это занимает до 24 часов.
                </p>
                <button
                  onClick={() => setShowInfoTooltip(false)}
                  className="mt-2 text-[10px] text-[#FAF9F6]/50 hover:text-[#FFFFFF]/80 transition-colors bg-transparent underline underline-offset-2"
                >
                  Понятно
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Simple guest mode banner (no application submitted) */}
      {isGuestMode && !isApplicationPending && (
        <div className="bg-primary border-b border-gold/15">
          <div className="flex items-center justify-center gap-2 px-4 py-2.5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold/50" />
            <p className="text-[11px] tracking-wider text-[#FAF9F6]/70">
              Режим просмотра.{" "}
              <button
                onClick={onRegisterClick}
                className="text-[#FFFFFF] font-medium underline underline-offset-2 decoration-[#FFFFFF]/50 hover:decoration-gold hover:text-gold transition-colors bg-transparent"
              >
                Подать заявку
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Anonymity Strip - only for authorized users */}
      {!isGuestMode && (
        <div
          onClick={onShowAnonymity}
          className="bg-primary text-primary-foreground px-4 py-3 cursor-pointer hover:bg-primary/90 transition-colors"
        >
          <div className="flex items-center justify-center gap-3">
            <ShieldCheck className="w-4 h-4 text-gold" />
            <p className="text-xs tracking-wide text-center text-[#FAF9F6]/80">
              Гарантируем{" "}
              <span className="text-gold font-medium">100% анонимность</span>{" "}
              вашей аренды
            </p>
          </div>
        </div>
      )}

      {/* Catalog Grid */}
      <div className="px-4 py-6">
        <div className="grid grid-cols-2 gap-4 gap-y-8">
          {dresses.map((dress) => (
            <DressCard
              key={dress.id}
              dress={dress}
              onClick={() => onDressSelect(dress)}
              isGuestMode={isGuestMode && !isLoggedIn}
            />
          ))}
        </div>
      </div>

      {/* Footer note */}
      <div className="px-4 pb-8 text-center">
        <p className="text-xs text-muted-foreground">
          Показано {dresses.length} из {dresses.length} платьев
        </p>
      </div>
    </section>
  );
}
