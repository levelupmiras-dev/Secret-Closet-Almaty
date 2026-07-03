"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Lock,
  Users,
  Shirt,
  Sparkles,
  TrendingUp,
  Instagram,
  Check,
  X,
  Copy,
  Truck,
  MapPin,
  AlertTriangle,
  Phone,
  Eye,
  ChevronDown,
  ChevronUp,
  Trash2,
  ShieldCheck,
  Plus,
  MessageCircle,
  Download,
  Image as ImageIcon,
} from "lucide-react";
import { Sparkline } from "@/components/admin/sparkline";
import {
  mockOrders,
  mockInventory,
  sparklineData,
  type Application,
  type Order,
} from "@/lib/admin-data";

const CORRECT_PIN = "2026";

type Tab = "moderation" | "orders" | "inventory";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState(["", "", "", ""]);
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("moderation");
  const [applications, setApplications] = useState<Application[]>([]);
  const [isLoadingApps, setIsLoadingApps] = useState(false);

  // Fetch applications from Supabase
  const fetchApplications = async () => {
    setIsLoadingApps(true);
    try {
      const response = await fetch("/api/applications");
      if (response.ok) {
        const result = await response.json();
        // Map Supabase data to Application format
        const mappedApps: Application[] = (result.data || []).map((app: { id: string; name: string; instagram: string; phone: string; status: string; created_at: string; invite_code?: string }) => ({
          id: app.id,
          name: app.name,
          instagram: app.instagram,
          phone: app.phone,
          status: app.status as "pending" | "approved" | "rejected",
          date: new Date(app.created_at).toLocaleDateString("ru-RU", { 
            day: "numeric", 
            month: "short", 
            year: "numeric" 
          }),
          inviteCode: app.invite_code,
        }));
        setApplications(mappedApps);
      }
    } catch (error) {
      console.error("Failed to fetch applications:", error);
    } finally {
      setIsLoadingApps(false);
    }
  };

  // Load applications when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchApplications();
    }
  }, [isAuthenticated]);
  const [orders] = useState(mockOrders);
  const [analyzingId, setAnalyzingId] = useState<string | null>(null);
  const [aiVerifiedIds, setAiVerifiedIds] = useState<Set<string>>(new Set());
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [approveModalId, setApproveModalId] = useState<string | null>(null);
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [courierModalId, setCourierModalId] = useState<string | null>(null);
  const [expandedInventory, setExpandedInventory] = useState<string | null>(null);
  const [routeModalId, setRouteModalId] = useState<string | null>(null);
  const [showAddDress, setShowAddDress] = useState(false);
  const [newDress, setNewDress] = useState({ brand: "", price: "", status: "home" as "home" | "rented" });
  const [inventory, setInventory] = useState(mockInventory);
  const [memberFilter, setMemberFilter] = useState<"all" | "pending" | "approved" | "rejected">("all");
  const [inventoryFilter, setInventoryFilter] = useState<"all" | "owner" | "client" | "cleaning">("all");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // PIN input handlers
  const handlePinChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);
    setPinError(false);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    if (index === 3 && value) {
      const fullPin = newPin.join("");
      if (fullPin === CORRECT_PIN) {
        setTimeout(() => setIsAuthenticated(true), 300);
      } else {
        setPinError(true);
        setTimeout(() => {
          setPin(["", "", "", ""]);
          inputRefs.current[0]?.focus();
        }, 600);
      }
    }
  };

  const handlePinKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      inputRefs.current[0]?.focus();
    }
  }, [isAuthenticated]);

  // Moderation handlers
  const handleAnalyze = (id: string) => {
    setAnalyzingId(id);
    setTimeout(() => {
      setAnalyzingId(null);
      setAiVerifiedIds((prev) => new Set(prev).add(id));
    }, 2500);
  };

  const handleApprove = (id: string) => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedCode(code);
    setApproveModalId(id);
    setWhatsappSent(false);
  };

  const updateApplicationStatus = async (id: string, status: string, invite_code?: string) => {
    try {
      const response = await fetch(`/api/applications/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, invite_code }),
      });
      return response.ok;
    } catch (error) {
      console.error("Failed to update application:", error);
      return false;
    }
  };

  const handleSendWhatsApp = () => {
    const app = applications.find((a) => a.id === approveModalId);
    if (!app || !generatedCode) return;
    const phone = app.phone.replace(/\D/g, "");
    const text = `Pozdravlyaem! Vy prinyaty v Secret Closet Almaty.\n\nVash kod dostupa: ${generatedCode}\nSsylka na vhod: https://secretcloset.kz\n\nDobro pozhalovat v zakrytyj klub!`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
    setWhatsappSent(true);
  };

  const confirmApprove = async () => {
    if (approveModalId && generatedCode) {
      const success = await updateApplicationStatus(approveModalId, "approved", generatedCode);
      if (success) {
        setApplications((prev) =>
          prev.map((a) => (a.id === approveModalId ? { ...a, status: "approved" as const } : a))
        );
      }
    }
    setApproveModalId(null);
    setGeneratedCode(null);
    setWhatsappSent(false);
  };

  const handleReject = async (id: string) => {
    const success = await updateApplicationStatus(id, "rejected");
    if (success) {
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status: "rejected" as const } : a))
      );
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/applications/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        setApplications((prev) => prev.filter((a) => a.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete application:", error);
    }
  };

  const handleExportExcel = () => {
    const headers = ["ID,Платье,Бренд,Клиент,Даты,Статус,Логистика"];
    const rows = orders.map((o) => `${o.id},${o.dressName},${o.dressBrand},${o.clientName},${o.startDate}-${o.endDate},${o.statusLabel},${o.logisticsLabel}`);
    const csv = [...headers, ...rows].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `secret-closet-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddDress = () => {
    if (!newDress.brand.trim() || !newDress.price.trim()) return;
    const id = `i${Date.now()}`;
    setInventory((prev) => [
      {
        id,
        dressImage: "/images/dress-1.jpg",
        dressBrand: newDress.brand,
        dressName: "Новое платье",
        size: "S/M",
        location: newDress.status === "home" ? "owner" as const : "client" as const,
        locationLabel: newDress.status === "home" ? "У Владельца" : "В аренде",
        condition: "excellent" as const,
        rentCount: 0,
      },
      ...prev,
    ]);
    setNewDress({ brand: "", price: "", status: "home" });
    setShowAddDress(false);
  };

  const pendingApps = applications.filter((a) => a.status === "pending");
  const approvedApps = applications.filter((a) => a.status === "approved");
  const rejectedApps = applications.filter((a) => a.status === "rejected");

  // Filtered applications (sorted newest first)
  const filteredApplications = applications
    .filter((a) => memberFilter === "all" ? true : a.status === memberFilter)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Inventory counts
  const inventoryOwner = inventory.filter((i) => i.location === "owner" || i.location === "hub");
  const inventoryClient = inventory.filter((i) => i.location === "client");
  const inventoryCleaning = inventory.filter((i) => i.location === "cleaning");

  // Filtered inventory
  const filteredInventory = inventory.filter((i) => {
    if (inventoryFilter === "all") return true;
    if (inventoryFilter === "owner") return i.location === "owner" || i.location === "hub";
    if (inventoryFilter === "client") return i.location === "client";
    if (inventoryFilter === "cleaning") return i.location === "cleaning";
    return true;
  });

  // Stats
  const stats = [
    { label: "Новые заявки", value: pendingApps.length, data: sparklineData.applications, color: "#c9a96e" },
    { label: "Платья в аренде", value: orders.filter((o) => o.status === "active").length, data: sparklineData.rentals, color: "#5eba7d" },
    { label: "В химчистке", value: orders.filter((o) => o.status === "cleaning").length, data: sparklineData.cleaning, color: "#7eb8da" },
    { label: "Выручка месяца", value: "1.2M", suffix: " ₸", data: sparklineData.revenue, color: "#c9a96e" },
  ];

  // PIN Lock Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center px-6">
        {/* Logo */}
        <div className="mb-10 text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-5">
            <Lock className="w-7 h-7 text-gold" />
          </div>
          <h1 className="text-2xl font-light tracking-wide text-primary-foreground">
            Secret <span className="text-gold italic">Closet</span>
          </h1>
          <p className="text-xs text-primary-foreground/40 mt-2 tracking-wider uppercase">
            Admin Access
          </p>
        </div>

        {/* PIN inputs */}
        <div className="flex gap-3 mb-6">
          {pin.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePinChange(i, e.target.value)}
              onKeyDown={(e) => handlePinKeyDown(i, e)}
              className={`w-14 h-16 text-center text-2xl font-light rounded-xl border-2 bg-emerald-light/10 text-gold focus:outline-none transition-all duration-300 ${
                pinError
                  ? "border-red-500/60 animate-[shake_0.3s_ease-in-out]"
                  : digit
                    ? "border-gold/50 shadow-[0_0_15px_rgba(201,169,110,0.15)]"
                    : "border-gold/20 focus:border-gold/50"
              }`}
            />
          ))}
        </div>

        {pinError && (
          <p className="text-red-400/80 text-xs tracking-wider animate-in fade-in duration-300">
            Неверный PIN-код
          </p>
        )}

        <p className="text-primary-foreground/30 text-[10px] mt-8 tracking-wider">
          Введите PIN для доступа к панели управления
        </p>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-primary">
      {/* Header */}
      <header className="border-b border-gold/10 px-4 py-4 md:px-8">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-gold" />
            </div>
            <div>
              <h1 className="text-base font-light text-primary-foreground tracking-wide">
                Secret <span className="text-gold italic">Closet</span>
              </h1>
              <p className="text-[10px] text-primary-foreground/40 tracking-wider">
                ADMIN DASHBOARD
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleExportExcel}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] tracking-wider bg-gold/10 text-gold/70 border border-gold/15 hover:bg-gold/20 hover:text-gold transition-all"
            >
              <Download className="w-3 h-3" />
              <span className="hidden md:inline">Excel</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-2 h-2 rounded-full bg-emerald-400" />
                <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
              </div>
              <span className="text-[10px] text-primary-foreground/50 tracking-wider">ONLINE</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="bg-emerald-light/10 backdrop-blur-sm border border-gold/10 rounded-2xl p-4 hover:border-gold/25 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-[10px] text-primary-foreground/50 tracking-wider uppercase">{stat.label}</p>
                  <p className="text-2xl md:text-3xl font-light text-gold mt-1">
                    {typeof stat.value === "number" ? stat.value : stat.value}
                    {stat.suffix && <span className="text-sm text-gold/60">{stat.suffix}</span>}
                  </p>
                </div>
                <Sparkline data={stat.data} color={stat.color} />
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-emerald-light/10 rounded-xl p-1 border border-gold/10 overflow-x-auto">
          {([
            { id: "moderation" as Tab, label: "Члены клуба", icon: Users },
            { id: "orders" as Tab, label: "Заказы", icon: Shirt },
            { id: "inventory" as Tab, label: "Склад", icon: MapPin },
          ]).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs tracking-wider transition-all whitespace-nowrap flex-1 justify-center ${
                activeTab === id
                  ? "bg-gold/15 text-gold border border-gold/20"
                  : "text-primary-foreground/50 hover:text-primary-foreground/70 bg-transparent border border-transparent"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Moderation Tab */}
        {activeTab === "moderation" && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setMemberFilter("all")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  memberFilter === "all"
                    ? "bg-gold/15 text-gold border border-gold/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                Все
                <span className="px-1.5 py-0.5 rounded bg-gold/10 text-[10px]">{applications.length}</span>
              </button>
              <button
                onClick={() => setMemberFilter("pending")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  memberFilter === "pending"
                    ? "bg-yellow-500/15 text-yellow-400 border border-yellow-500/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                На модерации
                <span className="px-1.5 py-0.5 rounded bg-yellow-500/10 text-[10px]">{pendingApps.length}</span>
              </button>
              <button
                onClick={() => setMemberFilter("approved")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  memberFilter === "approved"
                    ? "bg-emerald-400/15 text-emerald-400 border border-emerald-400/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                Одобрено
                <span className="px-1.5 py-0.5 rounded bg-emerald-400/10 text-[10px]">{approvedApps.length}</span>
              </button>
              <button
                onClick={() => setMemberFilter("rejected")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  memberFilter === "rejected"
                    ? "bg-red-400/15 text-red-400 border border-red-400/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                Отказано
                <span className="px-1.5 py-0.5 rounded bg-red-400/10 text-[10px]">{rejectedApps.length}</span>
              </button>
            </div>

            {filteredApplications.length === 0 && (
              <div className="text-center py-16">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-4">
                  <Check className="w-6 h-6 text-gold" />
                </div>
                <p className="text-sm text-primary-foreground/50">Нет заявок в этой категории</p>
              </div>
            )}

            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className="bg-emerald-light/8 backdrop-blur-sm border border-gold/10 rounded-2xl p-4 md:p-5 hover:border-gold/20 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-sm text-gold font-medium">
                          {app.name.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-primary-foreground font-medium truncate">{app.name}</p>
                        <div className="flex items-center gap-3 mt-0.5">
                          <a
                            href={`https://instagram.com/${app.instagram.replace("@", "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-[11px] text-gold/70 hover:text-gold transition-colors"
                          >
                            <Instagram className="w-3 h-3" />
                            {app.instagram}
                          </a>
                          <span className="flex items-center gap-1 text-[11px] text-primary-foreground/40">
                            <Phone className="w-3 h-3" />
                            {app.phone}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-[52px]">
                      <p className="text-[10px] text-primary-foreground/30">{app.date}</p>
                      <span className={`px-2 py-0.5 rounded text-[9px] tracking-wider font-medium ${
                        app.status === "pending" ? "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20" :
                        app.status === "approved" ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20" :
                        "bg-red-400/10 text-red-400 border border-red-400/20"
                      }`}>
                        {app.status === "pending" ? "На модерации" : app.status === "approved" ? "Одобрено" : "Отказано"}
                      </span>
                      {aiVerifiedIds.has(app.id) && (
                        <span className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-400/10 border border-emerald-400/20">
                          <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
                          <span className="text-[9px] text-emerald-400 tracking-wider">AI</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 ml-[52px] md:ml-0">
                    {app.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleAnalyze(app.id)}
                          disabled={analyzingId === app.id}
                          className={`px-3 py-2 rounded-lg text-[11px] tracking-wider flex items-center gap-1.5 transition-all border bg-transparent ${
                            analyzingId === app.id
                              ? "border-gold/30 text-gold"
                              : "border-gold/15 text-primary-foreground/50 hover:border-gold/30 hover:text-gold"
                          }`}
                        >
                          {analyzingId === app.id ? (
                            <>
                              <div className="w-3 h-3 border border-gold/40 border-t-gold rounded-full animate-spin" />
                              Анализ...
                            </>
                          ) : (
                            <>
                              <Eye className="w-3 h-3" />
                              Анализ
                            </>
                          )}
                        </button>
                        <button
                          onClick={() => handleApprove(app.id)}
                          className="px-3 py-2 rounded-lg text-[11px] tracking-wider bg-gold/15 text-gold border border-gold/25 hover:bg-gold/25 transition-all flex items-center gap-1.5"
                        >
                          <Check className="w-3 h-3" />
                          Одобрить
                        </button>
                        <button
                          onClick={() => handleReject(app.id)}
                          className="px-3 py-2 rounded-lg text-[11px] tracking-wider text-red-400/70 border border-red-400/15 hover:border-red-400/30 hover:text-red-400 transition-all bg-transparent flex items-center gap-1.5"
                          title="Отклонить"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </>
                    )}
                    {app.status === "rejected" && (
                      <button
                        onClick={() => handleApprove(app.id)}
                        className="px-3 py-2 rounded-lg text-[11px] tracking-wider bg-gold/15 text-gold border border-gold/25 hover:bg-gold/25 transition-all flex items-center gap-1.5"
                      >
                        <Check className="w-3 h-3" />
                        Одобрить
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="px-2 py-2 rounded-lg text-primary-foreground/25 hover:text-red-400/70 hover:border-red-400/20 transition-all bg-transparent border border-transparent"
                      title="Удалить заявку"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-3">
            {orders.map((order) => (
              <OrderRow key={order.id} order={order} onCourier={() => setCourierModalId(order.id)} onRoute={() => setRouteModalId(order.id)} />
            ))}
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === "inventory" && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setInventoryFilter("all")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  inventoryFilter === "all"
                    ? "bg-gold/15 text-gold border border-gold/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                Все
                <span className="px-1.5 py-0.5 rounded bg-gold/10 text-[10px]">{inventory.length}</span>
              </button>
              <button
                onClick={() => setInventoryFilter("owner")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  inventoryFilter === "owner"
                    ? "bg-emerald-400/15 text-emerald-400 border border-emerald-400/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                У владельца
                <span className="px-1.5 py-0.5 rounded bg-emerald-400/10 text-[10px]">{inventoryOwner.length}</span>
              </button>
              <button
                onClick={() => setInventoryFilter("client")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  inventoryFilter === "client"
                    ? "bg-blue-400/15 text-blue-400 border border-blue-400/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                У клиента
                <span className="px-1.5 py-0.5 rounded bg-blue-400/10 text-[10px]">{inventoryClient.length}</span>
              </button>
              <button
                onClick={() => setInventoryFilter("cleaning")}
                className={`px-3 py-2 rounded-lg text-[11px] tracking-wider transition-all flex items-center gap-2 ${
                  inventoryFilter === "cleaning"
                    ? "bg-purple-400/15 text-purple-400 border border-purple-400/25"
                    : "bg-emerald-light/10 text-primary-foreground/50 border border-gold/10 hover:border-gold/20"
                }`}
              >
                Химчистка
                <span className="px-1.5 py-0.5 rounded bg-purple-400/10 text-[10px]">{inventoryCleaning.length}</span>
              </button>
            </div>

            {/* Add Dress Button */}
            <button
              onClick={() => setShowAddDress(true)}
              className="w-full py-3.5 rounded-2xl border-2 border-dashed border-gold/20 text-gold/60 text-xs tracking-wider flex items-center justify-center gap-2 hover:border-gold/40 hover:text-gold/80 transition-all bg-transparent"
            >
              <Plus className="w-4 h-4" />
              Добавить платье вручную
            </button>

            {filteredInventory.length === 0 && (
              <div className="text-center py-12">
                <p className="text-sm text-primary-foreground/50">Нет платьев в этой категории</p>
              </div>
            )}

            {filteredInventory.map((item) => (
              <div
                key={item.id}
                className="bg-emerald-light/8 backdrop-blur-sm border border-gold/10 rounded-2xl overflow-hidden hover:border-gold/20 transition-all"
              >
                <button
                  onClick={() => setExpandedInventory(expandedInventory === item.id ? null : item.id)}
                  className="w-full p-4 flex items-center gap-3 text-left bg-transparent"
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-gold/10 flex-shrink-0 bg-emerald-light/10">
                    <img src={item.dressImage} alt={item.dressBrand} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-primary-foreground font-medium truncate">{item.dressBrand}</p>
                    <p className="text-[11px] text-primary-foreground/40 truncate">{item.dressName} / {item.size}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] tracking-wider font-medium ${
                      item.location === "hub" ? "bg-gold/15 text-gold border border-gold/20" :
                      item.location === "owner" ? "bg-emerald-light/20 text-emerald-400 border border-emerald-400/20" :
                      item.location === "client" ? "bg-blue-500/10 text-blue-400 border border-blue-400/20" :
                      "bg-purple-500/10 text-purple-400 border border-purple-400/20"
                    }`}>
                      {item.locationLabel}
                    </span>
                    {expandedInventory === item.id ? (
                      <ChevronUp className="w-4 h-4 text-primary-foreground/30" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-primary-foreground/30" />
                    )}
                  </div>
                </button>

                {expandedInventory === item.id && (
                  <div className="px-4 pb-4 border-t border-gold/5 pt-3 animate-in slide-in-from-top-2 duration-200">
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-emerald-light/10 rounded-xl p-3 text-center">
                        <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1">Состояние</p>
                        <p className={`text-xs font-medium ${
                          item.condition === "excellent" ? "text-emerald-400" :
                          item.condition === "good" ? "text-gold" : "text-red-400"
                        }`}>
                          {item.condition === "excellent" ? "Отличное" : item.condition === "good" ? "Хорошее" : "Нужен ремонт"}
                        </p>
                      </div>
                      <div className="bg-emerald-light/10 rounded-xl p-3 text-center">
                        <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1">Аренд</p>
                        <p className="text-xs font-medium text-gold">{item.rentCount}</p>
                      </div>
                      <div className="bg-emerald-light/10 rounded-xl p-3 text-center">
                        <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1">Размер</p>
                        <p className="text-xs font-medium text-primary-foreground">{item.size}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Approve Modal */}
      {approveModalId && generatedCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => { setApproveModalId(null); setGeneratedCode(null); }} />
          <div className="relative bg-primary border border-gold/20 rounded-2xl p-6 w-full max-w-sm animate-in zoom-in-95 duration-300">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/15 border border-gold/25 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-lg font-light text-primary-foreground mb-1">Заявка одобрена!</h3>
              <p className="text-xs text-primary-foreground/50 mb-5">
                {applications.find((a) => a.id === approveModalId)?.name}
              </p>

              {/* Generated code */}
              <div className="mb-1">
                <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-2">Код доступа</p>
                <div className="bg-emerald-light/10 border border-gold/20 rounded-xl p-4 flex items-center justify-center gap-3">
                  <span className="text-3xl font-light text-gold tracking-[0.4em] font-mono">{generatedCode}</span>
                  <button
                    onClick={() => navigator.clipboard.writeText(generatedCode)}
                    className="p-2 text-gold/50 hover:text-gold transition-colors bg-transparent"
                    title="Скопировать"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* WhatsApp button */}
              <button
                onClick={handleSendWhatsApp}
                className={`w-full mt-4 py-3.5 rounded-xl text-sm tracking-wider flex items-center justify-center gap-2 transition-all ${
                  whatsappSent
                    ? "bg-emerald-400/15 border border-emerald-400/25 text-emerald-400"
                    : "bg-[#25D366]/15 border border-[#25D366]/25 text-[#25D366] hover:bg-[#25D366]/25"
                }`}
              >
                {whatsappSent ? (
                  <>
                    <Check className="w-4 h-4" />
                    Отправлено в WhatsApp
                  </>
                ) : (
                  <>
                    <MessageCircle className="w-4 h-4" />
                    Отправить в WhatsApp
                  </>
                )}
              </button>

              <button
                onClick={confirmApprove}
                className="w-full mt-3 py-3.5 bg-gradient-to-r from-gold via-gold-light to-gold text-primary font-medium tracking-wider text-sm rounded-xl transition-all hover:shadow-lg hover:shadow-gold/20 active:scale-[0.98]"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Courier Modal */}
      {courierModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setCourierModalId(null)} />
          <div className="relative bg-primary border border-gold/20 rounded-2xl p-6 w-full max-w-sm animate-in zoom-in-95 duration-300">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/15 border border-gold/25 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-lg font-light text-primary-foreground mb-2">Вызов курьера</h3>
              <p className="text-xs text-primary-foreground/50 mb-6">
                Выберите сервис доставки для заказа
              </p>
              <div className="space-y-3">
                <button className="w-full py-3.5 bg-gold/15 border border-gold/20 text-gold rounded-xl text-sm tracking-wider hover:bg-gold/25 transition-all flex items-center justify-center gap-2">
                  <Truck className="w-4 h-4" />
                  Яндекс Доставка
                </button>
                <button className="w-full py-3.5 bg-emerald-light/10 border border-gold/10 text-primary-foreground/70 rounded-xl text-sm tracking-wider hover:border-gold/20 transition-all flex items-center justify-center gap-2">
                  <Truck className="w-4 h-4" />
                  inDriver Courier
                </button>
              </div>
              <button
                onClick={() => setCourierModalId(null)}
                className="mt-4 text-xs text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors bg-transparent"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Add Dress Modal */}
      {showAddDress && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setShowAddDress(false)} />
          <div className="relative bg-primary border border-gold/20 rounded-2xl p-6 w-full max-w-sm animate-in zoom-in-95 duration-300">
            <div className="text-center mb-5">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gold/15 border border-gold/25 flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-gold" />
              </div>
              <h3 className="text-lg font-light text-primary-foreground">Добавить платье</h3>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1.5">Бренд</label>
                <input
                  type="text"
                  value={newDress.brand}
                  onChange={(e) => setNewDress((d) => ({ ...d, brand: e.target.value }))}
                  placeholder="Valentino"
                  className="w-full bg-emerald-light/10 border border-gold/15 rounded-xl py-3 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/25 focus:outline-none focus:border-gold/40 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1.5">Рыночная цена (tg)</label>
                <input
                  type="text"
                  value={newDress.price}
                  onChange={(e) => setNewDress((d) => ({ ...d, price: e.target.value }))}
                  placeholder="350 000"
                  className="w-full bg-emerald-light/10 border border-gold/15 rounded-xl py-3 px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/25 focus:outline-none focus:border-gold/40 transition-all"
                />
              </div>

              <div>
                <label className="block text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1.5">Фото</label>
                <button className="w-full bg-emerald-light/10 border border-dashed border-gold/20 rounded-xl py-4 flex items-center justify-center gap-2 text-xs text-primary-foreground/40 hover:border-gold/40 hover:text-primary-foreground/60 transition-all">
                  <ImageIcon className="w-4 h-4" />
                  Загрузить фото
                </button>
              </div>

              <div>
                <label className="block text-[10px] text-primary-foreground/40 uppercase tracking-wider mb-1.5">Статус</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setNewDress((d) => ({ ...d, status: "home" }))}
                    className={`flex-1 py-2.5 rounded-xl text-xs tracking-wider transition-all ${
                      newDress.status === "home"
                        ? "bg-gold/15 text-gold border border-gold/25"
                        : "bg-emerald-light/10 text-primary-foreground/40 border border-gold/10 hover:border-gold/20"
                    }`}
                  >
                    Дома
                  </button>
                  <button
                    onClick={() => setNewDress((d) => ({ ...d, status: "rented" }))}
                    className={`flex-1 py-2.5 rounded-xl text-xs tracking-wider transition-all ${
                      newDress.status === "rented"
                        ? "bg-gold/15 text-gold border border-gold/25"
                        : "bg-emerald-light/10 text-primary-foreground/40 border border-gold/10 hover:border-gold/20"
                    }`}
                  >
                    В аренде
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddDress}
                disabled={!newDress.brand.trim() || !newDress.price.trim()}
                className="w-full mt-2 py-3.5 bg-gradient-to-r from-gold via-gold-light to-gold text-primary font-medium tracking-wider text-sm rounded-xl transition-all hover:shadow-lg hover:shadow-gold/20 active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Добавить
              </button>
              <button
                onClick={() => setShowAddDress(false)}
                className="w-full text-xs text-primary-foreground/40 hover:text-primary-foreground/60 transition-colors bg-transparent"
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Route Modal */}
      {routeModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setRouteModalId(null)} />
          <div className="relative bg-primary border border-gold/20 rounded-2xl p-6 w-full max-w-md animate-in zoom-in-95 duration-300">
            <div className="text-center mb-5">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FCE000]/15 border border-[#FCE000]/25 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-[#FCE000]" />
              </div>
              <h3 className="text-lg font-light text-primary-foreground mb-1">Маршрут доставки</h3>
              <p className="text-xs text-primary-foreground/50">Яндекс Go, Алматы</p>
            </div>

            {/* Simulated route */}
            <div className="bg-emerald-light/10 border border-gold/10 rounded-xl p-4 mb-5">
              <div className="space-y-4">
                {/* From */}
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-[#FCE000] border-2 border-[#FCE000]/50" />
                    <div className="w-px h-8 bg-gold/20" />
                  </div>
                  <div>
                    <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider">Откуда</p>
                    <p className="text-sm text-primary-foreground">Secret Closet Hub</p>
                    <p className="text-[11px] text-primary-foreground/40">ул. Курмангазы 61Б</p>
                  </div>
                </div>
                {/* To */}
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-gold border-2 border-gold/50" />
                  </div>
                  <div>
                    <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider">Куда</p>
                    <p className="text-sm text-primary-foreground">
                      {orders.find(o => o.id === routeModalId)?.clientName || "Клиент"}
                    </p>
                    <p className="text-[11px] text-primary-foreground/40">ул. Абая 150, кв 42</p>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex gap-3 mt-4 pt-3 border-t border-gold/10">
                <div className="flex-1 text-center">
                  <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider">Расстояние</p>
                  <p className="text-sm text-gold font-medium mt-0.5">7.2 км</p>
                </div>
                <div className="flex-1 text-center border-x border-gold/10">
                  <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider">Время</p>
                  <p className="text-sm text-gold font-medium mt-0.5">18 мин</p>
                </div>
                <div className="flex-1 text-center">
                  <p className="text-[10px] text-primary-foreground/40 uppercase tracking-wider">Стоимость</p>
                  <p className="text-sm text-gold font-medium mt-0.5">2 450 tg</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setRouteModalId(null)}
              className="w-full py-3.5 bg-gold/15 border border-gold/20 text-gold rounded-xl text-sm tracking-wider hover:bg-gold/25 transition-all"
            >
              Закрыть
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// Order Row Component
function OrderRow({ order, onCourier, onRoute }: { order: Order; onCourier: () => void; onRoute: () => void }) {
  const isOverdue = order.status === "overdue";

  return (
    <div
      className={`backdrop-blur-sm border rounded-2xl p-4 md:p-5 transition-all ${
        isOverdue
          ? "bg-red-500/5 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.08)]"
          : "bg-emerald-light/8 border-gold/10 hover:border-gold/20"
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        {/* Dress info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="w-12 h-12 rounded-xl overflow-hidden border border-gold/10 flex-shrink-0 bg-emerald-light/10">
            <img src={order.dressImage} alt={order.dressBrand} className="w-full h-full object-cover" />
          </div>
          <div className="min-w-0">
            <p className="text-sm text-primary-foreground font-medium truncate">{order.dressBrand}</p>
            <p className="text-[11px] text-primary-foreground/40 truncate">{order.dressName}</p>
          </div>
        </div>

        {/* Client */}
        <div className="flex items-center gap-2 ml-[60px] md:ml-0">
          <div className="w-7 h-7 rounded-full bg-gold/10 border border-gold/15 flex items-center justify-center">
            <span className="text-[9px] text-gold font-medium">{order.clientInitials}</span>
          </div>
          <span className="text-xs text-primary-foreground/50">{order.clientName}</span>
        </div>

        {/* Dates */}
        <p className="text-[11px] text-primary-foreground/40 ml-[60px] md:ml-0">
          {order.startDate} — {order.endDate}
        </p>

        {/* Status + Logistics */}
        <div className="flex items-center gap-2 ml-[60px] md:ml-0 flex-wrap">
          <span className={`px-2.5 py-1 rounded-lg text-[10px] tracking-wider font-medium ${
            order.status === "active" ? "bg-emerald-light/20 text-emerald-400 border border-emerald-400/20" :
            order.status === "cleaning" ? "bg-purple-500/10 text-purple-400 border border-purple-400/20" :
            order.status === "returning" ? "bg-gold/15 text-gold border border-gold/20" :
            "bg-red-500/10 text-red-400 border border-red-400/20"
          }`}>
            {isOverdue && <AlertTriangle className="w-3 h-3 inline mr-1" />}
            {order.statusLabel}
          </span>

          {/* Logistics badge */}
          <span className={`px-2.5 py-1 rounded-lg text-[10px] tracking-wider font-medium flex items-center gap-1 ${
            order.logistics === "waiting" ? "bg-[#FCE000]/8 text-[#FCE000]/70 border border-[#FCE000]/15" :
            order.logistics === "courier-en-route" ? "bg-[#FCE000]/15 text-[#FCE000] border border-[#FCE000]/25" :
            "bg-emerald-light/15 text-emerald-400 border border-emerald-400/20"
          }`}>
            <Truck className="w-3 h-3" />
            {order.logisticsLabel}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 ml-[60px] md:ml-0">
          {(order.status === "returning" || order.status === "overdue") && (
            <button
              onClick={onCourier}
              className="px-3 py-1.5 rounded-lg text-[10px] tracking-wider bg-gold/15 text-gold border border-gold/20 hover:bg-gold/25 transition-all flex items-center gap-1"
            >
              <Truck className="w-3 h-3" />
              Курьер
            </button>
          )}
          {order.logistics === "courier-en-route" && (
            <button
              onClick={onRoute}
              className="px-3 py-1.5 rounded-lg text-[10px] tracking-wider bg-[#FCE000]/10 text-[#FCE000] border border-[#FCE000]/20 hover:bg-[#FCE000]/20 transition-all flex items-center gap-1"
            >
              <MapPin className="w-3 h-3" />
              Маршрут
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
