"use client";

import { ArrowLeft, Calendar, MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  type Booking, 
  formatDateRange, 
  getStatusLabel, 
  getStatusColor 
} from "@/lib/bookings";

interface BookingDetailProps {
  booking: Booking;
  onBack: () => void;
}

export function BookingDetail({ booking, onBack }: BookingDetailProps) {
  const handleWhatsAppContact = () => {
    const message = encodeURIComponent(
      `Здравствуйте! У меня вопрос по бронированию #${booking.id}:\n` +
      `${booking.dress.brand} — ${booking.dress.name}\n` +
      `Даты: ${formatDateRange(booking.startDate, booking.endDate)}`
    );
    window.open(`https://wa.me/77001234567?text=${message}`, "_blank");
  };

  const daysDiff = Math.ceil(
    (booking.endDate.getTime() - booking.startDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-primary px-4 py-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="text-primary-foreground hover:bg-primary/80"
            aria-label="Назад"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold text-primary-foreground tracking-wide">
            Бронирование #{booking.id}
          </h1>
        </div>
      </header>

      <div className="px-4 py-6 space-y-6">
        {/* Status Banner */}
        <div className={`rounded-lg p-4 ${
          booking.status === "confirmed" ? "bg-emerald-50 border border-emerald-200" :
          booking.status === "pending" ? "bg-amber-50 border border-amber-200" :
          "bg-gray-50 border border-gray-200"
        }`}>
          <div className="flex items-center justify-between">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
              {getStatusLabel(booking.status)}
            </span>
            {booking.status === "pending" && (
              <span className="text-xs text-amber-700">Ожидайте звонка</span>
            )}
          </div>
        </div>

        {/* Dress Info */}
        <section className="bg-card rounded-lg border border-border overflow-hidden shadow-sm">
          <div className="aspect-[3/4] bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-semibold text-primary/40">{booking.dress.brand}</p>
              <p className="text-sm text-primary/30 mt-1">Фото по запросу</p>
            </div>
          </div>
          <div className="p-5">
            <p className="text-xs text-accent font-semibold tracking-widest uppercase">{booking.dress.brand}</p>
            <h2 className="text-xl font-semibold text-card-foreground mt-1">{booking.dress.name}</h2>
            <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
              <span>Размер: {booking.dress.size}</span>
              <span>Цвет: {booking.dress.color}</span>
            </div>
          </div>
        </section>

        {/* Booking Details */}
        <section className="bg-card rounded-lg border border-border p-5 shadow-sm space-y-4">
          <h3 className="font-semibold text-card-foreground">Детали бронирования</h3>
          
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-card-foreground">
                {formatDateRange(booking.startDate, booking.endDate)}
              </p>
              <p className="text-sm text-muted-foreground">{daysDiff} дня аренды</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-card-foreground">Самовывоз</p>
              <p className="text-sm text-muted-foreground">Алматы, адрес сообщим после подтверждения</p>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Стоимость аренды</span>
              <span className="text-xl font-semibold text-card-foreground">
                {booking.dress.price.toLocaleString("ru-RU")} ₸
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">за {daysDiff} дня</p>
          </div>
        </section>

        {/* Actions */}
        <div className="space-y-3">
          {(booking.status === "confirmed" || booking.status === "pending") && (
            <Button
              onClick={handleWhatsAppContact}
              className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-white py-6"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Написать в WhatsApp
            </Button>
          )}
          
          <Button
            variant="outline"
            className="w-full py-6 border-primary text-primary hover:bg-primary/5 bg-transparent"
          >
            <Phone className="w-5 h-5 mr-2" />
            Позвонить
          </Button>

          {booking.status === "pending" && (
            <Button
              variant="ghost"
              className="w-full text-destructive hover:text-destructive hover:bg-destructive/10"
            >
              Отменить бронирование
            </Button>
          )}
        </div>

        {/* Note */}
        <div className="bg-muted rounded-lg p-4">
          <p className="text-sm text-muted-foreground">
            Платье будет передано в нейтральном чехле без логотипов. 
            Возврат осуществляется в течение 24 часов после окончания аренды.
          </p>
        </div>
      </div>
    </div>
  );
}
