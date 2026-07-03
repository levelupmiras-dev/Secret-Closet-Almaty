"use client";

import React from "react";

import { useState, useRef } from "react";
import {
  ArrowLeft,
  Camera,
  Sparkles,
  Upload,
  Check,
  ShieldCheck,
  Banknote,
  TrendingUp,
  ImageIcon,
  Gem,
  ChevronRight,
  Plus,
} from "lucide-react";

interface OwnerPanelProps {
  onBack: () => void;
}

interface AIAnalysis {
  brand: string;
  condition: string;
  retailPrice: number; // Рыночная цена нового
  estimatedValue: number; // Оценочная стоимость (50-60% от рыночной)
  rentalPrice: number; // Цена аренды
  depreciationPercent: number; // Процент амортизации
}

export function OwnerPanel({ onBack }: OwnerPanelProps) {
  const [uploadedImages, setUploadedImages] = useState<(string | null)[]>([null, null]);
  const [activeUploadSlot, setActiveUploadSlot] = useState<number | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if both photos are uploaded
  const bothPhotosUploaded = uploadedImages[0] !== null && uploadedImages[1] !== null;
  const canPublish = bothPhotosUploaded && agreedToTerms && analysis !== null;

  // Income calculation based on AI analysis
  const rentalPrice = analysis?.rentalPrice || 40000;
  const dryCleaning = 7000;
  const logistics = 6000;
  const serviceCommission = Math.round(rentalPrice * 0.2); // 20% commission
  const ownerEarnings = rentalPrice - dryCleaning - logistics - serviceCommission;

  const handleFileSelect = (slot: number) => {
    setActiveUploadSlot(slot);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeUploadSlot !== null) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...uploadedImages];
        newImages[activeUploadSlot] = reader.result as string;
        setUploadedImages(newImages);
        
        // Start AI analysis when first photo is uploaded
        if (!analysis && !isAnalyzing) {
          simulateAIAnalysis();
        }
      };
      reader.readAsDataURL(file);
    }
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const simulateAIAnalysis = () => {
    setIsAnalyzing(true);
    setAnalysis(null);

    setTimeout(() => {
      // Simulated AI analysis with depreciation calculation
      const retailPrice = 450000; // Рыночная цена нового платья
      const depreciationPercent = 55; // 55% от рыночной = б/у оценка
      const estimatedValue = Math.round(retailPrice * (depreciationPercent / 100));
      const rentalPrice = Math.round(estimatedValue * 0.1); // ~10% от оценочной стоимости за аренду
      
      setAnalysis({
        brand: "Elie Saab",
        condition: "Отличное",
        retailPrice,
        estimatedValue,
        rentalPrice,
        depreciationPercent,
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  const handlePublish = () => {
    if (!canPublish) return;

    setIsPublishing(true);
    setTimeout(() => {
      setIsPublishing(false);
      setIsPublished(true);
    }, 1500);
  };

  const steps = [
    { icon: Camera, text: "Сделай 2 фото" },
    { icon: Sparkles, text: "ИИ оценит стоимость" },
    { icon: Banknote, text: "Получай доход" },
  ];

  return (
    <section className="min-h-screen flex flex-col bg-background">
      {/* Premium Header */}
      <header className="bg-primary text-primary-foreground">
        <div className="px-5 py-5 flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors"
            aria-label="Назад"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Gem className="w-4 h-4 text-gold" />
              <h1 className="text-lg font-light tracking-wide">
                Панель <span className="text-gold italic">Владелицы</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Steps Banner */}
        <div className="px-5 pb-6">
          <div className="bg-emerald-light/20 rounded-xl p-4 border border-gold/10">
            <p className="text-center text-sm text-primary-foreground/80 mb-4 font-light">
              Сдать платье в клуб
            </p>
            <div className="flex justify-between items-center">
              {steps.map((step, index) => (
                <React.Fragment key={index}>
                  <div className="flex flex-col items-center gap-2 flex-1">
                    <div className="w-11 h-11 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center">
                      <step.icon className="w-5 h-5 text-gold" />
                    </div>
                    <p className="text-[10px] text-primary-foreground/70 text-center font-light leading-tight max-w-[70px]">
                      {step.text}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ChevronRight className="w-4 h-4 text-gold/40 -mt-5" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        <div className="px-5 py-6 space-y-5">
          {/* Upload Section - Two Photo Slots */}
          <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="p-5">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Camera className="w-4 h-4 text-gold" />
                <p className="text-sm font-medium text-foreground">Загрузите 2 фото платья</p>
              </div>
              
              <div className="flex items-center justify-center gap-6">
                {/* Photo Slot 1 */}
                <button
                  onClick={() => handleFileSelect(0)}
                  className="relative group"
                >
                  <div className={`w-28 h-28 rounded-full overflow-hidden border-2 transition-all ${
                    uploadedImages[0] 
                      ? "border-gold shadow-lg shadow-gold/20" 
                      : "border-dashed border-gold/40 hover:border-gold/60"
                  }`}>
                    {uploadedImages[0] ? (
                      <img
                        src={uploadedImages[0]}
                        alt="Фото 1"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center">
                        <Plus className="w-8 h-8 text-gold/50 group-hover:text-gold/70 transition-colors" />
                      </div>
                    )}
                  </div>
                  {uploadedImages[0] && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gold flex items-center justify-center shadow-md">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <p className="text-[10px] text-muted-foreground text-center mt-2">Фото 1</p>
                </button>

                {/* Photo Slot 2 */}
                <button
                  onClick={() => handleFileSelect(1)}
                  className="relative group"
                >
                  <div className={`w-28 h-28 rounded-full overflow-hidden border-2 transition-all ${
                    uploadedImages[1] 
                      ? "border-gold shadow-lg shadow-gold/20" 
                      : "border-dashed border-gold/40 hover:border-gold/60"
                  }`}>
                    {uploadedImages[1] ? (
                      <img
                        src={uploadedImages[1]}
                        alt="Фото 2"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-primary/10 to-gold/10 flex items-center justify-center">
                        <Plus className="w-8 h-8 text-gold/50 group-hover:text-gold/70 transition-colors" />
                      </div>
                    )}
                  </div>
                  {uploadedImages[1] && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gold flex items-center justify-center shadow-md">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <p className="text-[10px] text-muted-foreground text-center mt-2">Фото 2</p>
                </button>
              </div>

              {/* Hint */}
              {!bothPhotosUploaded && (
                <p className="text-xs text-muted-foreground text-center mt-4">
                  {uploadedImages[0] === null && uploadedImages[1] === null 
                    ? "Нажмите на кружок для загрузки" 
                    : "Загрузите второе фото для продолжения"}
                </p>
              )}

              {/* AI Analyzing Overlay */}
              {isAnalyzing && (
                <div className="mt-4 flex items-center justify-center gap-3 py-3 bg-primary/10 rounded-xl">
                  <div className="w-5 h-5 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                  <p className="text-sm text-foreground">ИИ анализирует фото...</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Valuation - Show when analysis is ready */}
          {analysis && (
            <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="px-4 py-3 border-b border-border bg-muted/30 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-gold" />
                <h3 className="text-sm font-medium text-foreground">
                  AI Оценка платья
                </h3>
                <span className="ml-auto text-[10px] bg-gold/15 text-gold px-2 py-0.5 rounded-full font-medium">
                  AI
                </span>
              </div>

              <div className="p-4 space-y-4">
                {/* Brand & Condition */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-muted/50 rounded-xl p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      Бренд
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {analysis.brand}
                    </p>
                  </div>
                  <div className="bg-muted/50 rounded-xl p-3">
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                      Состояние
                    </p>
                    <p className="text-sm font-semibold text-foreground">
                      {analysis.condition}
                    </p>
                  </div>
                </div>

                {/* Retail Price */}
                <div className="bg-muted/30 rounded-xl p-3">
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-muted-foreground">
                      Рыночная стоимость нового
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {analysis.retailPrice.toLocaleString("ru-RU")} тг
                    </p>
                  </div>
                </div>

                {/* Estimated Value - Main */}
                <div className="bg-gradient-to-r from-primary/10 to-gold/10 rounded-xl p-4 border border-gold/30">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Оценочная стоимость платья
                      </p>
                      <p className="text-2xl font-bold text-foreground tracking-tight">
                        {analysis.estimatedValue.toLocaleString("ru-RU")}{" "}
                        <span className="text-base font-normal text-muted-foreground">тг</span>
                      </p>
                    </div>
                    <span className="text-xs bg-gold/20 text-gold px-2 py-1 rounded-lg font-medium">
                      {analysis.depreciationPercent}%
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    Рассчитано с учётом амортизации и состояния б/у платья
                  </p>
                </div>

                {/* Rental Price */}
                <div className="bg-primary/5 rounded-xl p-3 border border-primary/20">
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-foreground font-medium">
                      Рекомендуемая цена аренды
                    </p>
                    <p className="text-lg font-bold text-gold">
                      {analysis.rentalPrice.toLocaleString("ru-RU")} тг
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Income Calculator - Premium Banking Style */}
          <div className="bg-primary rounded-2xl overflow-hidden shadow-lg">
            <div className="px-5 py-4 border-b border-gold/10 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold" />
              <h3 className="text-sm font-medium text-primary-foreground">
                Калькулятор Дохода
              </h3>
            </div>

            <div className="p-5">
              {/* Main Earnings Display */}
              <div className="text-center mb-5">
                <p className="text-xs text-primary-foreground/60 uppercase tracking-wider mb-2">
                  Ваш заработок за 1 аренду
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-gold tracking-tight">
                    {ownerEarnings.toLocaleString("ru-RU")}
                  </span>
                  <span className="text-lg text-gold/70 font-light">тг</span>
                </div>
              </div>

              {/* Breakdown */}
              <div className="bg-emerald-light/10 rounded-xl p-4 border border-gold/10">
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center text-primary-foreground/70">
                    <span>Цена для клиента</span>
                    <span className="font-medium text-primary-foreground">
                      {rentalPrice.toLocaleString("ru-RU")} тг
                    </span>
                  </div>
                  <div className="w-full h-px bg-gold/10" />
                  <div className="flex justify-between items-center text-primary-foreground/60">
                    <span>Химчистка</span>
                    <span className="text-red-300/80">
                      -{dryCleaning.toLocaleString("ru-RU")} тг
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-primary-foreground/60">
                    <span>Логистика</span>
                    <span className="text-red-300/80">
                      -{logistics.toLocaleString("ru-RU")} тг
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-primary-foreground/60">
                    <span>Комиссия сервиса</span>
                    <span className="text-red-300/80">
                      -{serviceCommission.toLocaleString("ru-RU")} тг
                    </span>
                  </div>
                  <div className="w-full h-px bg-gold/20" />
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-gold font-medium">Чистый доход</span>
                    <span className="text-gold font-bold text-sm">
                      {ownerEarnings.toLocaleString("ru-RU")} тг
                    </span>
                  </div>
                </div>
              </div>

              {/* Projection */}
              <div className="mt-4 text-center">
                <p className="text-[10px] text-primary-foreground/50">
                  При 3 арендах в месяц ваш доход составит{" "}
                  <span className="text-gold font-medium">
                    {(ownerEarnings * 3).toLocaleString("ru-RU")} тг
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Terms Toggle - Only show when analysis is ready */}
          {analysis && (
            <button
              type="button"
              onClick={() => setAgreedToTerms(!agreedToTerms)}
              className={`w-full bg-card rounded-2xl border-2 p-4 text-left transition-all duration-300 ${
                agreedToTerms
                  ? "border-gold/50 shadow-lg shadow-gold/5"
                  : "border-border"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    agreedToTerms
                      ? "bg-gold border-gold"
                      : "border-muted-foreground/30 bg-muted/50"
                  }`}
                >
                  {agreedToTerms && (
                    <Check className="w-4 h-4 text-primary" strokeWidth={3} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Согласна с условиями
                  </p>
                  <div className="text-xs text-muted-foreground mt-1.5 space-y-1.5 leading-relaxed">
                    <p>
                      Сумма заработка за аренду:{" "}
                      <span className="font-semibold text-gold">
                        {ownerEarnings.toLocaleString("ru-RU")} тг
                      </span>
                    </p>
                    <p>
                      Оценочная стоимость платья:{" "}
                      <span className="font-semibold text-foreground">
                        {analysis.estimatedValue.toLocaleString("ru-RU")} тг
                      </span>
                    </p>
                  </div>
                </div>
                <ShieldCheck
                  className={`w-5 h-5 flex-shrink-0 transition-colors ${
                    agreedToTerms ? "text-gold" : "text-muted-foreground/40"
                  }`}
                />
              </div>
            </button>
          )}

          {/* Publish Button */}
          <div className="pt-2 pb-6">
            {isPublished ? (
              <div className="bg-primary/10 border border-primary/30 rounded-2xl p-6 text-center">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-primary to-emerald-light flex items-center justify-center mb-4 shadow-lg">
                  <Check className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-lg font-semibold text-primary mb-2">
                  Платье отправлено
                </h3>
                <p className="text-sm text-muted-foreground">
                  Наш эксперт свяжется с вами в течение 24 часов для согласования деталей
                </p>
              </div>
            ) : (
              <>
                <button
                  onClick={handlePublish}
                  disabled={!canPublish || isPublishing}
                  className={`w-full py-4 rounded-2xl text-sm tracking-wide uppercase font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${
                    canPublish
                      ? "bg-gradient-to-r from-gold via-gold-light to-gold text-primary hover:shadow-xl hover:shadow-gold/20 active:scale-[0.98]"
                      : "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
                  }`}
                >
                  {isPublishing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                      Публикация...
                    </>
                  ) : (
                    <>
                      <Gem className="w-4 h-4" />
                      Опубликовать в Secret Closet
                    </>
                  )}
                </button>
                
                {/* Requirements hint */}
                {!canPublish && (
                  <div className="mt-3 text-center">
                    <p className="text-xs text-muted-foreground">
                      {!bothPhotosUploaded 
                        ? "Загрузите 2 фото платья" 
                        : !analysis 
                          ? "Дождитесь оценки ИИ" 
                          : "Подтвердите согласие с условиями"}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
