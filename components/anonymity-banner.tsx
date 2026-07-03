"use client";

import { ShieldCheck, X } from "lucide-react";

interface AnonymityBannerProps {
  onClose: () => void;
}

export function AnonymityBanner({ onClose }: AnonymityBannerProps) {
  return (
    <div className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex items-center justify-center p-6">
      <div className="relative max-w-sm w-full text-center text-primary-foreground">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-4 right-0 p-2 text-gold/60 hover:text-gold transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Content */}
        <div className="space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full border-2 border-gold/40 flex items-center justify-center">
              <ShieldCheck className="w-10 h-10 text-gold" />
            </div>
          </div>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-gold/30" />
            <div className="w-1.5 h-1.5 rotate-45 bg-gold/50" />
            <div className="w-8 h-px bg-gold/30" />
          </div>

          {/* Text */}
          <div className="space-y-4">
            <h2 className="text-2xl font-light">
              Полная
              <span className="text-gold italic font-medium"> анонимность</span>
            </h2>
            
            <p className="text-sm font-light leading-relaxed text-primary-foreground/80">
              Мы гарантируем 100% анонимность вашей аренды.
            </p>
            
            <p className="text-sm font-light leading-relaxed text-primary-foreground/80">
              Никаких бирок и логотипов сервиса на чехлах.
            </p>
          </div>

          {/* CTA */}
          <button
            onClick={onClose}
            className="mt-4 bg-gold text-primary py-3 px-8 text-sm tracking-[0.15em] uppercase font-medium hover:bg-gold-light transition-colors duration-300"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
