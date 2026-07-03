"use client";

import { X, MessageCircle, Crown } from "lucide-react";

interface ResidentModalProps {
  onClose: () => void;
}

export function ResidentModal({ onClose }: ResidentModalProps) {
  const handleWhatsAppClick = () => {
    const phone = "77001234567"; // Replace with actual number
    const message = `Здравствуйте! Хочу узнать подробнее о программе резидентства Secret Closet.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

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
              <Crown className="w-10 h-10 text-gold" />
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
              Станьте
              <span className="text-gold italic font-medium"> резидентом</span>
            </h2>
            
            <div className="space-y-3 text-sm font-light leading-relaxed text-primary-foreground/80">
              <p>Приоритетный доступ к новым поступлениям</p>
              <p>Персональный стилист</p>
              <p>Эксклюзивные скидки до 30%</p>
              <p>Бесплатная доставка по Алматы</p>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={handleWhatsAppClick}
            className="mt-4 flex items-center justify-center gap-3 w-full bg-gold text-primary py-4 px-8 text-sm tracking-[0.1em] uppercase font-medium hover:bg-gold-light transition-colors duration-300"
          >
            <MessageCircle className="w-4 h-4" />
            Узнать подробнее
          </button>

          <button
            onClick={onClose}
            className="text-gold/60 hover:text-gold text-xs tracking-wide transition-colors"
          >
            Позже
          </button>
        </div>
      </div>
    </div>
  );
}
