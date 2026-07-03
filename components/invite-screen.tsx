"use client";

import React from "react";
import { useState, useRef, useEffect } from "react";

interface InviteScreenProps {
  onAccessGranted: () => void;
}

const VALID_CODE = "490649";
const STORAGE_KEY = "sc_access_granted";

export function InviteScreen({ onAccessGranted }: InviteScreenProps) {
  const [code, setCode] = useState<string[]>(["", "", "", "", "", ""]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showCurtain, setShowCurtain] = useState(false);
  const [error, setError] = useState(false);
  const [checkingStorage, setCheckingStorage] = useState(true);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Check localStorage on mount (client-side only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "true") {
        onAccessGranted();
      } else {
        setCheckingStorage(false);
      }
    } catch {
      // localStorage not available
      setCheckingStorage(false);
    }
  }, [onAccessGranted]);

  const handleCodeChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    setError(false);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = newCode.join("");
    if (fullCode.length === 6) {
      verifyCode(fullCode);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const newCode = [...code];
    for (let i = 0; i < pasted.length; i++) {
      newCode[i] = pasted[i];
    }
    setCode(newCode);
    if (pasted.length === 6) verifyCode(pasted);
  };

  const verifyCode = (fullCode: string) => {
    setIsVerifying(true);
    setError(false);
    setTimeout(() => {
      if (fullCode === VALID_CODE) {
        setIsSuccess(true);
        try {
          localStorage.setItem(STORAGE_KEY, "true");
        } catch {
          // localStorage not available
        }
        setTimeout(() => {
          setShowCurtain(true);
          setTimeout(() => onAccessGranted(), 1600);
        }, 400);
      } else {
        setError(true);
        setIsVerifying(false);
        setCode(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
    }, 800);
  };

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  /* ---- Show nothing while checking storage ---- */
  if (checkingStorage) {
    return <section className="min-h-screen bg-primary" />;
  }

  /* ---- Gold curtain reveal ---- */
  if (showCurtain) {
    return (
      <div className="fixed inset-0 z-50 bg-primary overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 w-1/2 animate-[curtainLeft_1.5s_cubic-bezier(0.4,0,0.2,1)_forwards]"
          style={{
            backgroundImage: "linear-gradient(135deg, #c9a227 0%, #e8d48b 30%, #D4AF37 60%, #F9D976 100%)",
          }}
        />
        <div
          className="absolute inset-y-0 right-0 w-1/2 animate-[curtainRight_1.5s_cubic-bezier(0.4,0,0.2,1)_forwards]"
          style={{
            backgroundImage: "linear-gradient(225deg, #c9a227 0%, #e8d48b 30%, #D4AF37 60%, #F9D976 100%)",
          }}
        />
      </div>
    );
  }

  /* ---- Minimal lock screen ---- */
  return (
    <section className="min-h-screen flex items-center justify-center bg-primary">
      <div className="flex flex-col items-center gap-5" onPaste={handlePaste}>
        {/* 6 digit inputs — nothing else */}
        <div className="flex gap-2.5">
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleCodeChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              disabled={isVerifying || isSuccess}
              className={`w-11 h-14 text-center text-xl font-light rounded-lg border transition-all duration-300 focus:outline-none ${
                error
                  ? "border-red-400/50 bg-red-400/5 text-red-300"
                  : isSuccess
                    ? "border-gold bg-gold/15 text-gold"
                    : digit
                      ? "border-gold/40 bg-gold/5 text-gold"
                      : "border-gold/15 bg-primary text-primary-foreground"
              } ${isVerifying && !isSuccess ? "animate-pulse" : ""}`}
              style={{ caretColor: "transparent" }}
            />
          ))}
        </div>

        {/* Minimal error hint — no other text on screen */}
        {error && (
          <p className="text-xs text-red-400/70 animate-in fade-in duration-200">
            *
          </p>
        )}
      </div>
    </section>
  );
}
