"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  Wallet,
  MessageCircle,
  Sparkles,
  Clock,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  ArrowUpRight,
  ArrowDownLeft,
  Truck,
  MapPin,
  Mail,
  Eye,
  EyeOff,
  X,
  Check,
} from "lucide-react";
import type { Booking } from "@/lib/bookings";

interface ProfileSectionProps {
  onBack: () => void;
  onViewBooking: (booking: Booking) => void;
  isLoggedIn?: boolean;
  onLogin?: () => void;
}

type TabType = "renting" | "myDresses";
type DeliveryStep = "idle" | "searching" | "found" | "confirmed" | "in-transit" | "delivered";

interface OwnerDress {
  id: string;
  brand: string;
  name: string;
  image: string;
  status: "available" | "rented" | "cleaning";
  earnings?: number;
  returnDate?: Date;
}

interface Transaction {
  id: string;
  type: "income" | "withdrawal";
  amount: number;
  description: string;
  date: Date;
}

const ownerDresses: OwnerDress[] = [
  {
    id: "od1",
    brand: "Oscar de la Renta",
    name: "Бальное платье с цветами",
    image: "/placeholder.svg",
    status: "rented",
    earnings: 25000,
    returnDate: new Date(2026, 0, 28),
  },
  {
    id: "od2",
    brand: "Marchesa",
    name: "Вечернее платье с перьями",
    image: "/placeholder.svg",
    status: "available",
  },
  {
    id: "od3",
    brand: "Zuhair Murad",
    name: "Кружевное макси",
    image: "/placeholder.svg",
    status: "cleaning",
    returnDate: new Date(2026, 0, 24),
  },
];

const transactions: Transaction[] = [
  {
    id: "t1",
    type: "income",
    amount: 25000,
    description: "Аренда Oscar de la Renta",
    date: new Date(2026, 0, 20),
  },
  {
    id: "t2",
    type: "withdrawal",
    amount: 50000,
    description: "Вывод на Kaspi",
    date: new Date(2026, 0, 15),
  },
  {
    id: "t3",
    type: "income",
    amount: 18500,
    description: "Аренда Marchesa",
    date: new Date(2026, 0, 10),
  },
  {
    id: "t4",
    type: "income",
    amount: 22000,
    description: "Аренда Zuhair Murad",
    date: new Date(2026, 0, 5),
  },
];

const activeRental = {
  id: "ar1",
  dress: {
    id: "1",
    brand: "Valentino",
    name: "Вечернее платье с вышивкой",
    price: 185000,
    size: "S-M",
    color: "Изумрудный",
    image: "/placeholder.svg",
  },
  startDate: new Date(2026, 0, 25),
  endDate: new Date(2026, 0, 28),
  status: "confirmed" as const,
  createdAt: new Date(2026, 0, 20),
  deliveryStatus: "courier",
};

const INVITE_CODES = ["111111", "222222", "123456", "654321"];

function getDressStatusLabel(status: OwnerDress["status"]): string {
  const labels = {
    available: "Свободно",
    rented: "В аренде",
    cleaning: "В химчистке",
  };
  return labels[status];
}

function getDressStatusStyle(status: OwnerDress["status"]): string {
  const styles = {
    available: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
    rented: "bg-gold/10 text-gold border-gold/20",
    cleaning: "bg-sky-500/10 text-sky-300 border-sky-400/20",
  };
  return styles[status];
}

export function ProfileSection({
  onBack,
  onViewBooking,
  isLoggedIn,
  onLogin,
}: ProfileSectionProps) {
  const [activeTab, setActiveTab] = useState<TabType>("renting");
  const [deliveryStep, setDeliveryStep] = useState<DeliveryStep>("idle");
  const [showCourierModal, setShowCourierModal] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [saveCredentials, setSaveCredentials] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [userData, setUserData] = useState<{ name: string; balance: number; inviteCode?: string } | null>(null);

  const [authMode, setAuthMode] = useState<"choose" | "login" | "register">("choose");
  const [inviteCode, setInviteCode] = useState("");
  const [inviteCodeValid, setInviteCodeValid] = useState<boolean | null>(null);
  const [inviteCodeChecking, setInviteCodeChecking] = useState(false);
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerPasswordConfirm, setRegisterPasswordConfirm] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    setEmail(localStorage.getItem("sc_saved_email") || "");
    setPassword(localStorage.getItem("sc_saved_password") || "");
    setSaveCredentials(localStorage.getItem("sc_save_credentials") === "true");

    const storedUser = localStorage.getItem("sc_user_data");
    if (storedUser) {
      try {
        setUserData(JSON.parse(storedUser));
      } catch {
        setUserData({ name: "Пользователь", balance: 0 });
      }
    } else {
      setUserData({ name: "Пользователь", balance: 0 });
    }
  }, []);

  const totalBalance = userData?.balance ?? 0;
  const userName = userData?.name ?? "Пользователь";
  const isRentalStartDay = true;

  const formattedRentalDates = useMemo(() => {
    return `${activeRental.startDate.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
    })} — ${activeRental.endDate.toLocaleDateString("ru-RU", {
      day: "numeric",
      month: "short",
    })}`;
  }, []);

  const handleLogin = () => {
    setLoginError("");

    if (!email.trim() || !password.trim()) {
      setLoginError("Заполните все поля");
      return;
    }

    if (saveCredentials) {
      localStorage.setItem("sc_save_credentials", "true");
      localStorage.setItem("sc_saved_email", email);
      localStorage.setItem("sc_saved_password", password);
    } else {
      localStorage.removeItem("sc_save_credentials");
      localStorage.removeItem("sc_saved_email");
      localStorage.removeItem("sc_saved_password");
    }

    onLogin?.();
  };

  const handleForgotPassword = () => {
    if (!forgotEmail.trim()) return;
    setResetSent(true);
  };

  const handleCallCourier = () => {
    setShowCourierModal(true);
    setDeliveryStep("searching");
    window.setTimeout(() => setDeliveryStep("found"), 2200);
  };

  const handleConfirmCourier = () => {
    setDeliveryStep("confirmed");
    window.setTimeout(() => {
      setDeliveryStep("in-transit");
      setShowCourierModal(false);
    }, 1400);
  };

  const handleCheckInviteCode = async () => {
    if (inviteCode.length !== 6) return;
    setInviteCodeChecking(true);
    setInviteCodeValid(null);

    await new Promise((resolve) => setTimeout(resolve, 700));

    const valid = INVITE_CODES.includes(inviteCode);
    setInviteCodeValid(valid);

    if (valid) {
      localStorage.setItem("sc_pending_user_name", "Member");
      localStorage.setItem("sc_last_invite_code", inviteCode);
    }

    setInviteCodeChecking(false);
  };

  const handleRegister = async () => {
    setRegisterError("");

    if (!registerEmail.trim() || !registerPassword.trim() || !registerPasswordConfirm.trim()) {
      setRegisterError("Заполните все поля");
      return;
    }

    if (registerPassword !== registerPasswordConfirm) {
      setRegisterError("Пароли не совпадают");
      return;
    }

    if (registerPassword.length < 6) {
      setRegisterError("Пароль должен быть минимум 6 символов");
      return;
    }

    if (!inviteCodeValid) {
      setRegisterError("Сначала проверьте инвайт-код");
      return;
    }

    const pendingName = localStorage.getItem("sc_pending_user_name");
    const newUserData = {
      name: pendingName && pendingName.trim() ? pendingName.trim() : "Пользователь",
      balance: 0,
      inviteCode,
      registeredAt: new Date().toISOString(),
    };

    localStorage.setItem("sc_user_data", JSON.stringify(newUserData));
    localStorage.removeItem("sc_pending_user_name");

    setUserData(newUserData);
    setRegisterSuccess(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="relative flex min-h-screen flex-col overflow-hidden bg-primary text-[#FFFEF9]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-[#0D3522] via-[#0B2E1E] to-transparent" />
        <div className="pointer-events-none absolute right-[-70px] top-16 h-44 w-44 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute left-[-50px] bottom-20 h-36 w-36 rounded-full bg-gold/5 blur-2xl" />

        <button
          onClick={authMode === "choose" ? onBack : () => setAuthMode("choose")}
          className="absolute left-6 top-6 z-10 flex h-9 w-9 items-center justify-center text-[#FFFEF9]/50 transition-colors hover:text-[#FFFEF9]/80"
          aria-label="Назад"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        {authMode === "choose" && (
          <div className="flex flex-1 flex-col px-6">
            <div className="pb-6 pt-16 text-center">
              <h1 className="text-[15px] font-light uppercase tracking-[0.35em] text-[#FFFEF9]">
                S E C R E T &nbsp; C L O S E T
              </h1>
              <p className="mt-1 text-[13px] tracking-[0.25em] text-[#C9A962]">Almaty</p>
            </div>

            <div className="flex flex-1 flex-col justify-center pb-20">
              <div className="mx-auto w-full max-w-[320px]">
                <div className="mb-8 flex items-center justify-center gap-4">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#C9A962]/40" />
                  <div className="h-2.5 w-2.5 rotate-45 border border-[#C9A962]/50" />
                  <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#C9A962]/40" />
                </div>

                <div className="mb-10 text-center">
                  <h2 className="font-serif text-[30px] leading-tight text-[#FFFEF9]">Личный</h2>
                  <h2 className="font-serif text-[30px] italic leading-tight text-[#C9A962]">кабинет</h2>
                  <p className="mt-5 text-[10px] uppercase tracking-[0.35em] text-[#FFFEF9]/50">Members Only</p>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={() => setAuthMode("login")}
                    className="flex w-full items-center justify-center gap-3 rounded-xl py-4 text-[12px] font-medium uppercase tracking-[0.2em] transition-all duration-200 active:scale-[0.98]"
                    style={{
                      background: "linear-gradient(135deg, #D4B87A 0%, #C9A55C 50%, #B8944B 100%)",
                      color: "#0A2818",
                      boxShadow: "0 10px 35px rgba(201,169,98,0.18)",
                    }}
                  >
                    <span>Войти в аккаунт</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => setAuthMode("register")}
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#FFFEF9]/20 bg-transparent py-4 text-[12px] font-medium uppercase tracking-[0.2em] text-[#FFFEF9] transition-all duration-200 hover:border-[#FFFEF9]/30 hover:bg-[#FFFEF9]/5"
                  >
                    <span>Регистрация</span>
                  </button>
                </div>

                <div className="mt-12 text-center">
                  <p className="mb-2 text-[12px] text-[#FFFEF9]/50">Нет инвайт-кода?</p>
                  <button
                    onClick={onBack}
                    className="text-[12px] tracking-[0.05em] text-[#C9A962] underline decoration-[#C9A962]/40 underline-offset-4 transition-colors hover:text-[#D4B87A]"
                  >
                    Подать заявку на вступление
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {authMode === "register" && !registerSuccess && (
          <div className="flex flex-1 flex-col overflow-y-auto px-8 pb-8">
            <div className="mb-8 pt-4 text-center">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A962]">Регистрация</p>
              <h2 className="mb-2 font-serif text-2xl text-[#FFFEF9]">Создать аккаунт</h2>
              <p className="text-[13px] text-[#FFFEF9]/60">Введите инвайт-код и данные для входа</p>
            </div>

            <div className="mx-auto w-full max-w-sm space-y-5">
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#FFFEF9]/60">
                  Инвайт-код
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={inviteCode}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                      setInviteCode(val);
                      setInviteCodeValid(null);
                    }}
                    placeholder="000000"
                    maxLength={6}
                    className={`w-full rounded-xl border bg-[#0A2818] px-4 py-4 text-center text-lg font-medium tracking-[0.4em] text-[#FFFEF9] placeholder:text-[#FFFEF9]/25 outline-none transition-all ${
                      inviteCodeValid === true
                        ? "border-[#4ADE80]/50"
                        : inviteCodeValid === false
                        ? "border-red-400/50"
                        : "border-[#FFFEF9]/20 focus:border-[#C9A962]/50"
                    }`}
                  />
                  <button
                    onClick={handleCheckInviteCode}
                    disabled={inviteCode.length !== 6 || inviteCodeChecking}
                    className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.1em] text-[#C9A962] transition-all hover:text-[#E8D5A3] disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    {inviteCodeChecking ? "..." : "Проверить"}
                  </button>
                </div>
                {inviteCodeValid === true && (
                  <p className="mt-2 flex items-center justify-center gap-1.5 text-[12px] text-[#4ADE80]">
                    <Check className="h-3.5 w-3.5" /> Код действителен
                  </p>
                )}
                {inviteCodeValid === false && (
                  <p className="mt-2 text-center text-[12px] text-red-400">Неверный или использованный код</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#FFFEF9]/60">Email</label>
                <input
                  type="email"
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  placeholder="your@email.com"
                  disabled={!inviteCodeValid}
                  className="w-full rounded-xl border border-[#FFFEF9]/20 bg-[#0A2818] px-4 py-4 text-[14px] text-[#FFFEF9] placeholder:text-[#FFFEF9]/25 outline-none transition-all focus:border-[#C9A962]/50 disabled:opacity-30"
                />
              </div>

              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#FFFEF9]/60">Пароль</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    placeholder="Минимум 6 символов"
                    disabled={!inviteCodeValid}
                    className="w-full rounded-xl border border-[#FFFEF9]/20 bg-[#0A2818] px-4 py-4 pr-12 text-[14px] text-[#FFFEF9] placeholder:text-[#FFFEF9]/25 outline-none transition-all focus:border-[#C9A962]/50 disabled:opacity-30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FFFEF9]/30 transition-colors hover:text-[#FFFEF9]/60"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#FFFEF9]/60">
                  Подтвердите пароль
                </label>
                <input
                  type={showPassword ? "text" : "password"}
                  value={registerPasswordConfirm}
                  onChange={(e) => setRegisterPasswordConfirm(e.target.value)}
                  placeholder="Повторите пароль"
                  disabled={!inviteCodeValid}
                  className="w-full rounded-xl border border-[#FFFEF9]/20 bg-[#0A2818] px-4 py-4 text-[14px] text-[#FFFEF9] placeholder:text-[#FFFEF9]/25 outline-none transition-all focus:border-[#C9A962]/50 disabled:opacity-30"
                />
              </div>

              {registerError && <p className="text-center text-[13px] text-red-400">{registerError}</p>}

              <button
                onClick={handleRegister}
                disabled={!inviteCodeValid}
                className="mt-4 w-full rounded-xl py-4 text-[13px] font-medium uppercase tracking-[0.15em] transition-all duration-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-30"
                style={{
                  background: inviteCodeValid
                    ? "linear-gradient(135deg, #C9A962 0%, #E8D5A3 50%, #C9A962 100%)"
                    : "#333",
                  color: inviteCodeValid ? "#0A2818" : "#666",
                  boxShadow: inviteCodeValid ? "0 4px 20px rgba(201,169,98,0.25)" : "none",
                }}
              >
                Создать аккаунт
              </button>
            </div>
          </div>
        )}

        {authMode === "register" && registerSuccess && (
          <div className="flex flex-1 flex-col items-center justify-center px-8 pb-12">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#4ADE80]/30 bg-[#4ADE80]/10">
              <Check className="h-8 w-8 text-[#4ADE80]" />
            </div>
            <h2 className="mb-3 text-center font-serif text-2xl text-[#FFFEF9]">Добро пожаловать</h2>
            <p className="mb-8 text-center text-[14px] leading-relaxed text-[#FFFEF9]/60">
              Ваш аккаунт успешно создан.
              <br />
              Теперь вы можете бронировать платья.
            </p>
            <button
              onClick={() => {
                setRegisterSuccess(false);
                setAuthMode("choose");
                onLogin?.();
              }}
              className="rounded-xl px-10 py-4 text-[13px] font-medium uppercase tracking-[0.15em] transition-all duration-300 active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #C9A962 0%, #E8D5A3 50%, #C9A962 100%)",
                color: "#0A2818",
                boxShadow: "0 4px 20px rgba(201,169,98,0.25)",
              }}
            >
              Войти в кабинет
            </button>
          </div>
        )}

        {authMode === "login" && (
          <div className="flex flex-1 flex-col px-8 pb-8">
            <div className="mb-8 pt-6 text-center">
              <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A962]">Вход</p>
              <h2 className="mb-2 font-serif text-2xl text-[#FFFEF9]">С возвращением</h2>
              <p className="text-[13px] text-[#FFFEF9]/60">Введите данные вашего аккаунта</p>
            </div>

            <div className="mx-auto w-full max-w-sm space-y-5">
              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#FFFEF9]/60">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full rounded-xl border border-[#FFFEF9]/20 bg-[#0A2818] px-4 py-4 text-[14px] text-[#FFFEF9] placeholder:text-[#FFFEF9]/25 outline-none transition-all focus:border-[#C9A962]/50"
                />
              </div>

              <div>
                <label className="mb-2 block text-[11px] uppercase tracking-[0.15em] text-[#FFFEF9]/60">Пароль</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Введите пароль"
                    className="w-full rounded-xl border border-[#FFFEF9]/20 bg-[#0A2818] px-4 py-4 pr-12 text-[14px] text-[#FFFEF9] placeholder:text-[#FFFEF9]/25 outline-none transition-all focus:border-[#C9A962]/50"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#FFFEF9]/30 transition-colors hover:text-[#FFFEF9]/60"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSaveCredentials(!saveCredentials)}
                  className={`flex h-5 w-5 items-center justify-center rounded border transition-all ${
                    saveCredentials
                      ? "border-[#C9A962] bg-[#C9A962]"
                      : "border-[#FFFEF9]/30 bg-transparent hover:border-[#FFFEF9]/50"
                  }`}
                >
                  {saveCredentials && <Check className="h-3 w-3 text-[#0A2818]" />}
                </button>
                <span className="text-[13px] text-[#FFFEF9]/60">Сохранить данные для входа</span>
              </div>

              {loginError && <p className="text-center text-[13px] text-red-400">{loginError}</p>}

              <button
                onClick={handleLogin}
                className="mt-4 w-full rounded-xl py-4 text-[13px] font-medium uppercase tracking-[0.15em] transition-all duration-300 active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #C9A962 0%, #E8D5A3 50%, #C9A962 100%)",
                  color: "#0A2818",
                  boxShadow: "0 4px 20px rgba(201,169,98,0.25)",
                }}
              >
                Войти
              </button>

              <button
                onClick={() => setShowForgotPassword(true)}
                className="mt-3 w-full text-center text-[13px] text-[#C9A962] underline decoration-[#C9A962]/30 underline-offset-4 transition-colors hover:text-[#E8D5A3] hover:decoration-[#C9A962]/60"
              >
                Забыли пароль?
              </button>
            </div>
          </div>
        )}

        {showForgotPassword && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => {
                setShowForgotPassword(false);
                setResetSent(false);
                setForgotEmail("");
              }}
            />
            <div className="relative w-full max-w-sm rounded-2xl border border-gold/20 bg-primary p-6 shadow-[0_25px_80px_rgba(0,0,0,0.45)]">
              <button
                onClick={() => {
                  setShowForgotPassword(false);
                  setResetSent(false);
                  setForgotEmail("");
                }}
                className="absolute right-4 top-4 text-[#FAF9F6]/40 transition-colors hover:text-[#FAF9F6]/70"
              >
                <X className="h-5 w-5" />
              </button>

              {!resetSent ? (
                <>
                  <div className="mb-6 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/15">
                      <Mail className="h-5 w-5 text-gold" />
                    </div>
                    <h3 className="mb-1 text-lg font-light text-[#FAF9F6]">Восстановление пароля</h3>
                    <p className="text-xs text-[#FAF9F6]/50">Введите ваш Email для восстановления доступа</p>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-gold/25 bg-emerald-light/8 px-4 py-3.5 text-sm text-[#FAF9F6] placeholder:text-[#FAF9F6]/30 outline-none transition-all focus:border-gold/50"
                    />
                    <button
                      onClick={handleForgotPassword}
                      disabled={!forgotEmail.trim()}
                      className="w-full rounded-xl py-3.5 text-sm font-medium tracking-wide transition-all disabled:cursor-not-allowed disabled:opacity-40"
                      style={{
                        background: "linear-gradient(135deg, #D4AF37 0%, #F9D976 100%)",
                        color: "#0A3622",
                      }}
                    >
                      Отправить ссылку для сброса
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-4 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/15">
                    <Check className="h-6 w-6 text-emerald-400" />
                  </div>
                  <h3 className="mb-2 text-lg font-light text-[#FAF9F6]">Готово!</h3>
                  <p className="text-sm leading-relaxed text-[#FAF9F6]/60">Инструкции отправлены на вашу почту</p>
                  <button
                    onClick={() => {
                      setShowForgotPassword(false);
                      setResetSent(false);
                      setForgotEmail("");
                    }}
                    className="mt-5 text-sm text-gold underline underline-offset-2 transition-colors hover:text-gold-light"
                  >
                    Закрыть
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden bg-primary">
        <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-gold/5 blur-2xl" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D3522] to-transparent" />

        <div className="relative px-5 pb-6 pt-5">
          <div className="mb-6 flex items-center justify-between">
            <button
              onClick={onBack}
              className="flex h-9 w-9 items-center justify-center rounded-full text-primary-foreground transition hover:bg-white/10"
              aria-label="Назад"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <div className="text-center">
              <h1 className="text-[12px] font-light uppercase tracking-[0.28em] text-[#FAF9F6]">
                Secret Closet
              </h1>
              <p className="mt-1 text-[10px] tracking-[0.18em] text-gold-light">Almaty</p>
            </div>

            <div className="w-9" />
          </div>

          <div className="rounded-[24px] border border-white/10 bg-white/10 p-5 backdrop-blur-sm shadow-[0_18px_55px_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-gold to-gold-light shadow-lg">
                <span className="text-xl font-semibold text-primary">{userName.charAt(0)}</span>
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold text-primary-foreground">{userName}</h2>
                <div className="mt-1 flex items-center gap-2">
                  <Crown className="h-4 w-4 text-gold" />
                  <span className="text-sm font-medium text-gold">VIP Резидент</span>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-white/10 pt-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#FAF9F6]/70">Баланс</p>
                  <p className="mt-1 text-2xl font-bold text-primary-foreground">
                    {totalBalance.toLocaleString("ru-RU")}{" "}
                    <span className="text-lg font-normal text-[#FAF9F6]/70">тг</span>
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-medium text-primary shadow-lg transition-colors hover:bg-gold-light">
                  <Wallet className="h-4 w-4" />
                  Вывести
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="flex px-2 pt-2">
          <button
            onClick={() => setActiveTab("renting")}
            className={`relative flex-1 rounded-t-2xl py-4 text-sm font-medium tracking-wide transition-colors ${
              activeTab === "renting" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Я арендую
            {activeTab === "renting" && (
              <div className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gold" />
            )}
          </button>

          <button
            onClick={() => setActiveTab("myDresses")}
            className={`relative flex-1 rounded-t-2xl py-4 text-sm font-medium tracking-wide transition-colors ${
              activeTab === "myDresses" ? "text-primary" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Мои платья
            {activeTab === "myDresses" && (
              <div className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-gold" />
            )}
          </button>
        </div>
      </div>

      <div className="px-5 py-6">
        {activeTab === "renting" && (
          <div className="space-y-6">
            {totalBalance === 0 ? (
              <div className="rounded-[24px] border border-border bg-card px-6 py-12 text-center shadow-sm">
                <Sparkles className="mx-auto mb-4 h-12 w-12 text-gold/40" />
                <h3 className="mb-2 text-lg font-medium text-foreground">Пока нет активных заказов</h3>
                <p className="mx-auto max-w-[250px] text-sm text-muted-foreground">
                  Откройте каталог, чтобы выбрать свое первое платье
                </p>
              </div>
            ) : (
              <>
                <section>
                  <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    Активный заказ
                  </h3>

                  <div className="overflow-hidden rounded-[24px] border border-border bg-card shadow-sm">
                    <div className="p-4">
                      <div className="flex gap-4">
                        <div className="flex h-32 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5">
                          <span className="px-2 text-center text-xs font-medium text-primary/60">
                            {activeRental.dress.brand}
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 py-1">
                          <p className="font-semibold text-card-foreground">{activeRental.dress.brand}</p>
                          <p className="mt-0.5 truncate text-sm text-muted-foreground">{activeRental.dress.name}</p>

                          <div className="mt-3 flex items-center gap-2">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">{formattedRentalDates}</span>
                          </div>

                          {deliveryStep === "in-transit" ? (
                            <div className="mt-3 flex items-center gap-2 rounded-2xl border border-[#FCE000]/20 bg-[#FCE000]/10 px-3 py-2.5">
                              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[#FCE000]/20">
                                <Truck className="h-4 w-4 text-[#BFA700]" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-medium text-foreground">Курьер Яндекс Go в пути</p>
                                <p className="text-xs text-muted-foreground">Ожидайте до 18:00</p>
                              </div>
                              <div className="h-2 w-2 animate-pulse rounded-full bg-[#E4C900]" />
                            </div>
                          ) : deliveryStep === "idle" && isRentalStartDay ? (
                            <button
                              onClick={handleCallCourier}
                              className="mt-3 flex w-full items-center gap-3 rounded-2xl border border-gold/20 bg-gradient-to-r from-[#FCE000]/10 to-gold/10 px-3 py-3 transition-all hover:border-gold/40 active:scale-[0.98]"
                            >
                              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[#FCE000]/20">
                                <Truck className="h-4.5 w-4.5 text-[#BFA700]" />
                              </div>
                              <div className="flex-1 text-left">
                                <p className="text-sm font-medium text-foreground">Вызвать курьера за платьем</p>
                                <p className="text-[11px] text-muted-foreground">Яндекс Go по Алматы</p>
                              </div>
                              <ChevronRight className="h-4 w-4 text-gold/50" />
                            </button>
                          ) : deliveryStep === "confirmed" ? (
                            <div className="mt-3 flex items-center gap-2 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2.5">
                              <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-500" />
                              <p className="text-sm font-medium text-emerald-700">Курьер вызван! Ожидайте</p>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => onViewBooking(activeRental)}
                      className="flex w-full items-center justify-center gap-2 border-t border-border py-4 text-primary transition-colors hover:bg-primary/5"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span className="text-sm font-medium">Связаться с поддержкой</span>
                    </button>
                  </div>
                </section>

                <div className="rounded-[24px] border border-border bg-card px-6 py-8 text-center">
                  <Sparkles className="mx-auto mb-3 h-10 w-10 text-gold/40" />
                  <p className="text-sm text-muted-foreground">
                    Откройте каталог, чтобы выбрать следующее платье
                  </p>
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "myDresses" && (
          <div className="space-y-6">
            {totalBalance === 0 ? (
              <div className="rounded-[24px] border border-border bg-card px-6 py-12 text-center shadow-sm">
                <Crown className="mx-auto mb-4 h-12 w-12 text-gold/40" />
                <h3 className="mb-2 text-lg font-medium text-foreground">Ваши платья появятся здесь</h3>
                <p className="mx-auto max-w-[250px] text-sm text-muted-foreground">
                  Сдайте свои платья в аренду и получайте доход
                </p>
              </div>
            ) : (
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
                    Ваши платья
                  </h3>
                  <span className="text-sm font-medium text-primary">{ownerDresses.length} шт</span>
                </div>

                <div className="space-y-3">
                  {ownerDresses.map((dress) => (
                    <div key={dress.id} className="rounded-[24px] border border-border bg-card p-4 shadow-sm">
                      <div className="flex gap-4">
                        <div className="flex h-28 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5">
                          <span className="px-2 text-center text-xs font-medium text-primary/60">{dress.brand}</span>
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-semibold text-card-foreground">{dress.brand}</p>
                              <p className="mt-0.5 truncate text-sm text-muted-foreground">{dress.name}</p>
                            </div>

                            <span
                              className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${getDressStatusStyle(
                                dress.status
                              )}`}
                            >
                              {getDressStatusLabel(dress.status)}
                            </span>
                          </div>

                          {dress.status === "rented" && dress.earnings && (
                            <div className="mt-3 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2.5">
                              <div className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-emerald-600" />
                                <span className="text-sm text-emerald-700">Принесёт вам:</span>
                                <span className="text-sm font-bold text-emerald-700">
                                  {dress.earnings.toLocaleString("ru-RU")} тг
                                </span>
                              </div>
                              {dress.returnDate && (
                                <p className="ml-6 mt-1 text-xs text-emerald-600/70">
                                  Возврат:{" "}
                                  {dress.returnDate.toLocaleDateString("ru-RU", {
                                    day: "numeric",
                                    month: "short",
                                  })}
                                </p>
                              )}
                            </div>
                          )}

                          {dress.status === "cleaning" && dress.returnDate && (
                            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="h-4 w-4" />
                              <span>
                                Готово:{" "}
                                {dress.returnDate.toLocaleDateString("ru-RU", {
                                  day: "numeric",
                                  month: "short",
                                })}
                              </span>
                            </div>
                          )}

                          {dress.status === "available" && (
                            <div className="mt-3 flex items-center gap-2 text-sm text-emerald-600">
                              <CheckCircle2 className="h-4 w-4" />
                              <span>Готово к аренде</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        <section className="mt-8 border-t border-border pt-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              История транзакций
            </h3>
            <button className="flex items-center gap-1 text-sm font-medium text-primary">
              Все
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-3">
            {totalBalance === 0 ? (
              <div className="rounded-[24px] border border-border bg-card py-8 text-center">
                <Wallet className="mx-auto mb-3 h-10 w-10 text-muted-foreground/30" />
                <p className="text-sm text-muted-foreground">История транзакций пуста</p>
              </div>
            ) : (
              transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card px-4 py-3"
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      transaction.type === "income" ? "bg-emerald-100" : "bg-gray-100"
                    }`}
                  >
                    {transaction.type === "income" ? (
                      <ArrowDownLeft className="h-5 w-5 text-emerald-600" />
                    ) : (
                      <ArrowUpRight className="h-5 w-5 text-gray-600" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-card-foreground">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {transaction.date.toLocaleDateString("ru-RU", {
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>

                  <p
                    className={`text-sm font-semibold ${
                      transaction.type === "income" ? "text-emerald-600" : "text-foreground"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}
                    {transaction.amount.toLocaleString("ru-RU")} тг
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {showCourierModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => {
              if (deliveryStep !== "confirmed") {
                setShowCourierModal(false);
                setDeliveryStep("idle");
              }
            }}
          />
          <div className="relative z-10 w-full max-w-md rounded-t-3xl border-t border-gold/20 bg-card px-6 pb-8 pt-6 shadow-[0_-20px_60px_rgba(0,0,0,0.22)]">
            <div className="mb-5 flex justify-center">
              <div className="h-1 w-10 rounded-full bg-border" />
            </div>

            {deliveryStep === "searching" && (
              <div className="flex flex-col items-center py-4 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#FCE000]/25 bg-[#FCE000]/15">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#FCE000]/30 border-t-[#E3C800]" />
                </div>
                <h3 className="mb-1 text-lg font-semibold text-foreground">Поиск машины...</h3>
                <p className="text-sm text-muted-foreground">Яндекс Go ищет ближайшего курьера</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E3C800]" />
                  <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E3C800] [animation-delay:150ms]" />
                  <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#E3C800] [animation-delay:300ms]" />
                </div>
              </div>
            )}

            {deliveryStep === "found" && (
              <div className="flex flex-col items-center py-2 text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#FCE000]/25 bg-[#FCE000]/15">
                  <Truck className="h-7 w-7 text-[#BFA700]" />
                </div>
                <h3 className="mb-1 text-lg font-semibold text-foreground">Курьер найден!</h3>
                <p className="mb-5 text-sm text-muted-foreground">Время подачи: 12-18 минут</p>

                <div className="mb-5 w-full rounded-2xl border border-border bg-background p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">Текущий тариф Яндекс</span>
                    <span className="rounded bg-[#FCE000]/10 px-2 py-0.5 text-[10px] font-medium text-[#BFA700]">
                      GO
                    </span>
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="text-3xl font-bold text-foreground">2 450</span>
                    <span className="mb-1 text-sm text-muted-foreground">tg</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <MapPin className="h-3 w-3 text-muted-foreground" />
                    <p className="text-xs text-muted-foreground">Алматы, Secret Closet Hub</p>
                  </div>
                </div>

                <button
                  onClick={handleConfirmCourier}
                  className="w-full rounded-2xl py-4 text-sm font-semibold uppercase tracking-wider shadow-lg transition-all active:scale-[0.98]"
                  style={{
                    background: "linear-gradient(135deg, #FCE000 0%, #FFD700 100%)",
                    color: "#1a1a1a",
                  }}
                >
                  Вызвать и оплатить доставку
                </button>
                <button
                  onClick={() => {
                    setShowCourierModal(false);
                    setDeliveryStep("idle");
                  }}
                  className="mt-3 bg-transparent text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Отмена
                </button>
              </div>
            )}

            {deliveryStep === "confirmed" && (
              <div className="flex flex-col items-center py-4 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/15">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                </div>
                <h3 className="mb-1 text-lg font-semibold text-foreground">Курьер вызван!</h3>
                <p className="text-sm text-muted-foreground">Вы получите уведомление, когда курьер будет рядом</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
