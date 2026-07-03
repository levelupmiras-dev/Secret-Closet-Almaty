"use client";

import React from "react"

import { useState, useRef } from "react";
import { X, Upload, Camera, Check, AlertCircle } from "lucide-react";

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: VerificationData) => void;
  totalAmount: number;
  depositAmount: number;
}

export interface VerificationData {
  iin: string;
  phone: string;
  idPhoto: File | null;
}

export function VerificationModal({ 
  isOpen, 
  onClose, 
  onSubmit, 
  totalAmount, 
  depositAmount 
}: VerificationModalProps) {
  const [iin, setIin] = useState("");
  const [phone, setPhone] = useState("");
  const [idPhoto, setIdPhoto] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ iin?: string; phone?: string; photo?: string }>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("ru-RU").format(price) + " ₸";
  };

  const formatIIN = (value: string) => {
    const digits = value.replace(/\D/g, "");
    return digits.slice(0, 12);
  };

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length === 0) return "";
    if (digits.length <= 1) return `+7 (${digits}`;
    if (digits.length <= 4) return `+7 (${digits.slice(1)}`;
    if (digits.length <= 7) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4)}`;
    if (digits.length <= 9) return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
    return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
  };

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length === 0) {
      setPhone("");
      return;
    }
    const withCountryCode = digits.startsWith("7") ? digits : "7" + digits;
    setPhone(formatPhone(withCountryCode));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, photo: "Файл слишком большой. Максимум 10 МБ" }));
        return;
      }
      setIdPhoto(file);
      setPreviewUrl(URL.createObjectURL(file));
      setErrors(prev => ({ ...prev, photo: undefined }));
    }
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};
    
    if (iin.length !== 12) {
      newErrors.iin = "ИИН должен содержать 12 цифр";
    }
    
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length !== 11) {
      newErrors.phone = "Введите корректный номер телефона";
    }
    
    if (!idPhoto) {
      newErrors.photo = "Загрузите фото удостоверения";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit({ iin, phone, idPhoto });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-lg bg-background rounded-t-3xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-background z-10 px-6 py-5 border-b border-border">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-medium text-foreground">
                Верификация
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Для завершения бронирования
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Privacy Notice */}
          <div className="flex gap-3 p-4 bg-primary/5 border border-primary/20 rounded-lg">
            <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-foreground/80 leading-relaxed">
              Ваши данные защищены и используются исключительно для верификации. 
              Мы гарантируем полную конфиденциальность.
            </p>
          </div>

          {/* IIN Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground/90">
              ИИН (Индивидуальный идентификационный номер)
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={iin}
              onChange={(e) => setIin(formatIIN(e.target.value))}
              placeholder="000000000000"
              className={`w-full px-4 py-3.5 bg-muted border rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all tracking-widest text-lg ${
                errors.iin ? "border-destructive" : "border-border"
              }`}
            />
            {errors.iin && (
              <p className="text-sm text-destructive">{errors.iin}</p>
            )}
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground/90">
              Номер телефона
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => handlePhoneChange(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className={`w-full px-4 py-3.5 bg-muted border rounded-lg text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all text-lg ${
                errors.phone ? "border-destructive" : "border-border"
              }`}
            />
            {errors.phone && (
              <p className="text-sm text-destructive">{errors.phone}</p>
            )}
          </div>

          {/* Photo Upload */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-foreground/90">
              Фото удостоверения личности
            </label>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
            />
            
            {!previewUrl ? (
              <button
                onClick={() => fileInputRef.current?.click()}
                className={`w-full p-8 border-2 border-dashed rounded-xl flex flex-col items-center gap-3 transition-colors ${
                  errors.photo 
                    ? "border-destructive bg-destructive/5" 
                    : "border-border hover:border-gold/50 hover:bg-muted"
                }`}
              >
                <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                  <Camera className="w-6 h-6 text-muted-foreground" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-foreground">
                    Нажмите, чтобы загрузить
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    или сделать фото
                  </p>
                </div>
              </button>
            ) : (
              <div className="relative">
                <img
                  src={previewUrl || "/placeholder.svg"}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                  >
                    <Upload className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setIdPhoto(null);
                      setPreviewUrl(null);
                    }}
                    className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-primary/90 rounded-full flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-primary-foreground" />
                  <span className="text-xs font-medium text-primary-foreground">Загружено</span>
                </div>
              </div>
            )}
            {errors.photo && (
              <p className="text-sm text-destructive">{errors.photo}</p>
            )}
          </div>

          {/* Summary */}
          <div className="space-y-3 p-4 bg-muted/50 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Аренда (3 дня)</span>
              <span className="text-sm font-medium text-foreground">{formatPrice(totalAmount)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Возвратный залог</span>
              <span className="text-sm font-medium text-foreground">{formatPrice(depositAmount)}</span>
            </div>
            <div className="pt-3 border-t border-border">
              <div className="flex justify-between items-center">
                <span className="text-base font-medium text-foreground">Итого к оплате</span>
                <span className="text-lg font-semibold text-primary">{formatPrice(totalAmount + depositAmount)}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                * Залог возвращается после возврата платья
              </p>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="sticky bottom-0 bg-background border-t border-border px-6 py-4">
          <button
            onClick={handleSubmit}
            className="w-full bg-primary text-primary-foreground py-4 px-8 text-sm tracking-wide font-medium rounded-lg hover:bg-primary/90 transition-colors"
          >
            Подтвердить бронирование
          </button>
        </div>
      </div>
    </div>
  );
}
