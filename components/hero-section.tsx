"use client";

import { ArrowRight, Plus, Eye, User } from "lucide-react";

interface HeroSectionProps {
  onCatalogClick: () => void;
  onProfileClick: () => void;
  onOwnerClick: () => void;
  onJoinClub: () => void;
  onBrowseCatalog: () => void;
}

export function HeroSection({
  onCatalogClick,
  onProfileClick,
  onOwnerClick,
  onJoinClub,
  onBrowseCatalog,
}: HeroSectionProps) {
  return (
    <section className="min-h-screen flex flex-col bg-primary text-primary-foreground">
      {/* Header */}
      <header className="px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-lg tracking-[0.3em] font-light uppercase text-[#FAF9F6]">
            Secret Closet
          </h1>
          <p className="text-xs tracking-[0.2em] font-light text-gold-light mt-1">
            Almaty
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col justify-center px-6 pb-12">
        <div className="space-y-8 text-center">
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gold/40" />
            <div className="w-2 h-2 rotate-45 border border-gold/60" />
            <div className="w-12 h-px bg-gold/40" />
          </div>

          {/* Main headline */}
          <h2 className="text-3xl sm:text-4xl font-light leading-tight text-balance text-[#FAF9F6]">
            Доступ к лучшим
            <br />
            <span className="text-gold font-medium italic">гардеробам</span>
            <br />
            страны
          </h2>

          {/* Subtext */}
          <p className="text-[15px] font-light text-[#FAF9F6]/80 max-w-xs mx-auto leading-relaxed">
            Закрытый клуб аренды дизайнерских платьев для особых случаев. Полная анонимность. Только для своих.
          </p>

          {/* CTA Buttons */}
          <div className="space-y-4 pt-8">
            {/* Primary CTA - Join Club */}
            <button
              onClick={onJoinClub}
              className="w-full max-w-xs mx-auto flex items-center justify-center gap-3 text-primary py-5 px-8 text-base tracking-[0.15em] uppercase font-semibold rounded-xl transition-all duration-300 hover:scale-105 active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #F9D976 100%)",
                boxShadow: "0 0 30px rgba(212,175,55,0.35), 0 0 10px rgba(249,217,118,0.2)",
              }}
            >
              Вступить в клуб
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Secondary CTA - Browse Catalog */}
            <button
              onClick={onBrowseCatalog}
              className="w-full max-w-xs mx-auto flex items-center justify-center gap-3 border border-gold/40 text-[#FAF9F6] py-4 px-8 text-sm tracking-[0.15em] uppercase font-light rounded-xl hover:bg-gold/10 hover:border-gold/60 transition-all duration-300 active:scale-[0.98]"
            >
              <Eye className="w-4 h-4 text-gold" />
              Смотреть каталог
            </button>

            {/* Tertiary actions */}
            <div className="flex items-center justify-center gap-4 pt-6">
              <button
                onClick={onOwnerClick}
                className="flex items-center gap-2 text-[#FAF9F6] text-xs tracking-[0.1em] uppercase font-medium hover:text-gold-light transition-all duration-300 rounded-lg px-5 py-3 hover:bg-gold/10 active:scale-[0.97]"
                style={{ border: "1px solid #D4AF37" }}
              >
                <Plus className="w-3.5 h-3.5 text-gold" />
                Сдать платье
              </button>
              <button
                onClick={onProfileClick}
                className="flex items-center gap-2 text-[#FAF9F6] text-xs tracking-[0.1em] uppercase font-medium hover:text-gold-light transition-all duration-300 rounded-lg px-5 py-3 hover:bg-gold/10 active:scale-[0.97]"
                style={{ border: "1px solid #D4AF37" }}
              >
                <User className="w-3.5 h-3.5 text-gold" />
                Личный кабинет
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom decorative element */}
      <div className="pb-8 text-center">
        <div className="inline-flex flex-col items-center gap-2 text-[#FAF9F6]/60">
          <span className="text-[10px] tracking-[0.2em] uppercase">Листайте</span>
          <div className="w-px h-8 bg-gold/30 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
