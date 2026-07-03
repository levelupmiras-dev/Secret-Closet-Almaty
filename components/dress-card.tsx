"use client";

import { Lock } from "lucide-react";
import type { Dress } from "@/lib/dresses";

interface DressCardProps {
  dress: Dress;
  onClick: () => void;
  isGuestMode?: boolean;
}

export function DressCard({ dress, onClick, isGuestMode }: DressCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-RU").format(price) + " \u20B8";
  };

  return (
    <article
      onClick={onClick}
      className="group cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] bg-muted overflow-hidden mb-4">
        <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
          <div className="text-center text-muted-foreground/40">
            <div className="w-16 h-16 mx-auto mb-2 border border-current rounded-full flex items-center justify-center">
              <span className="text-2xl font-serif italic">{dress.brand[0]}</span>
            </div>
          </div>
        </div>

        {/* Hover overlay for all users */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300 flex items-center justify-center">
          <span className="text-xs tracking-[0.2em] uppercase text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-card/90 px-4 py-2">
            Подробнее
          </span>
        </div>

        {/* Guest mode: subtle lock badge on booking */}
        {isGuestMode && (
          <div className="absolute top-2 right-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-primary/50 backdrop-blur-md border border-gold/20 rounded-full">
              <Lock className="w-2.5 h-2.5 text-gold/70" />
            </div>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="space-y-1 text-center">
        <p className="text-xs tracking-[0.15em] text-gold uppercase font-medium">
          {dress.brand}
        </p>
        <h3 className="text-sm font-light text-foreground">
          {dress.name}
        </h3>
        <p className="text-xs text-muted-foreground">
          Размер: {dress.size}
        </p>
        <p className="text-base font-medium text-primary pt-1">
          {formatPrice(dress.price)}
          <span className="text-xs font-light text-muted-foreground ml-1">/ 3 дня</span>
        </p>
      </div>
    </article>
  );
}
