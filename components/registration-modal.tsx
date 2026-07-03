"use client";

import React, { useState } from "react";
import { X, User, Instagram, Phone, Sparkles, Check, Loader2 } from "lucide-react";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: RegistrationData) => void;
}

export interface RegistrationData {
  name: string;
  instagram: string;
  phone: string;
}

export function RegistrationModal({ isOpen, onClose, onSubmit }: RegistrationModalProps) {
  const [formData, setFormData] = useState<RegistrationData>({
    name: "",
    instagram: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const isValid = formData.name.trim() && formData.instagram.trim() && formData.phone.trim();

  const handleSubmit = async () => {
    if (!isValid || isSubmitting) return;
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        throw new Error("Failed to submit application");
      }
      
      setIsSuccess(true);
      
      // After showing success, call onSubmit
      setTimeout(() => {
        onSubmit(formData);
        setIsSuccess(false);
        setFormData({ name: "", instagram: "", phone: "" });
      }, 2000);
    } catch (error) {
      console.error("Error submitting application:", error);
      alert("Произошла ошибка при отправке заявки. Попробуйте еще раз.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting && !isSuccess) {
      onClose();
      setFormData({ name: "", instagram: "", phone: "" });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* Modal */}
      <div className="relative bg-primary border border-gold/20 rounded-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        {/* Close button */}
        {!isSubmitting && !isSuccess && (
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-primary-foreground/40 hover:text-primary-foreground/70 transition-colors z-10 bg-transparent"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Success state */}
        {isSuccess ? (
          <div className="p-8 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-light text-[#FAF9F6] mb-2">
              Заявка отправлена
            </h3>
            <p className="text-sm text-[#FAF9F6]/60 leading-relaxed">
              Мы уведомим вас через WhatsApp, когда доступ будет открыт.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="p-6 pb-4 text-center border-b border-gold/10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/15 border border-gold/25 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-gold" />
              </div>
              <h2 className="text-xl font-light text-[#FAF9F6] tracking-wide">
                Вступить в клуб
              </h2>
              <p className="text-xs text-[#FAF9F6]/50 mt-2 leading-relaxed max-w-[260px] mx-auto">
                Заполните форму для получения доступа к закрытому каталогу Secret Closet
              </p>
            </div>

            {/* Form */}
            <div className="p-6 space-y-4">
              {/* Name field */}
              <div>
                <label className="block text-[11px] tracking-wider text-[#FAF9F6]/70 uppercase mb-2">
                  Имя
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                    placeholder="Айгерим"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-light/8 border border-gold/20 rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/25 focus:outline-none focus:border-gold/50 transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Instagram field */}
              <div>
                <label className="block text-[11px] tracking-wider text-[#FAF9F6]/70 uppercase mb-2">
                  Instagram
                </label>
                <div className="relative">
                  <Instagram className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50" />
                  <input
                    type="text"
                    value={formData.instagram}
                    onChange={(e) => setFormData((d) => ({ ...d, instagram: e.target.value }))}
                    placeholder="@username"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-light/8 border border-gold/20 rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/25 focus:outline-none focus:border-gold/50 transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Phone field */}
              <div>
                <label className="block text-[11px] tracking-wider text-[#FAF9F6]/70 uppercase mb-2">
                  Номер телефона (WhatsApp)
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/50" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData((d) => ({ ...d, phone: e.target.value }))}
                    placeholder="+7 777 123 45 67"
                    disabled={isSubmitting}
                    className="w-full bg-emerald-light/8 border border-gold/20 rounded-xl py-3.5 pl-11 pr-4 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/25 focus:outline-none focus:border-gold/50 transition-all disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Submit button */}
              <button
                onClick={handleSubmit}
                disabled={!isValid || isSubmitting}
                className="w-full mt-2 py-4 rounded-xl text-sm tracking-wider font-semibold transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]"
                style={{
                  background: isValid && !isSubmitting
                    ? "linear-gradient(135deg, #D4AF37 0%, #F9D976 100%)"
                    : "rgba(212,175,55,0.2)",
                  color: isValid && !isSubmitting ? "#0a1612" : "#D4AF37",
                  boxShadow: isValid && !isSubmitting ? "0 0 20px rgba(212,175,55,0.25)" : "none",
                }}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Отправка...
                  </span>
                ) : (
                  "Отправить заявку"
                )}
              </button>

              {/* Footer note */}
              <p className="text-[10px] text-[#FAF9F6]/40 text-center leading-relaxed pt-1">
                Мы рассмотрим заявку в течение 24 часов. Вступление бесплатно.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
