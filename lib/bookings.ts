import type { Dress } from "./dresses";

export interface Booking {
  id: string;
  dress: Dress;
  startDate: Date;
  endDate: Date;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt: Date;
}

// Demo bookings for display purposes
export const demoBookings: Booking[] = [
  {
    id: "b1",
    dress: {
      id: "1",
      brand: "Valentino",
      name: "Вечернее платье с вышивкой",
      price: 185000,
      size: "S-M",
      color: "Изумрудный",
      image: "/images/dress-1.jpg"
    },
    startDate: new Date(2026, 0, 25),
    endDate: new Date(2026, 0, 28),
    status: "confirmed",
    createdAt: new Date(2026, 0, 20)
  },
  {
    id: "b2",
    dress: {
      id: "3",
      brand: "Dior",
      name: "Коктейльное платье",
      price: 150000,
      size: "XS-S",
      color: "Чёрный",
      image: "/images/dress-3.jpg"
    },
    startDate: new Date(2026, 1, 14),
    endDate: new Date(2026, 1, 17),
    status: "pending",
    createdAt: new Date(2026, 0, 21)
  },
  {
    id: "b3",
    dress: {
      id: "2",
      brand: "Elie Saab",
      name: "Шёлковое макси",
      price: 220000,
      size: "M",
      color: "Шампань",
      image: "/images/dress-2.jpg"
    },
    startDate: new Date(2025, 11, 31),
    endDate: new Date(2026, 0, 3),
    status: "completed",
    createdAt: new Date(2025, 11, 25)
  }
];

export function formatDateRange(start: Date, end: Date): string {
  const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  const startStr = start.toLocaleDateString("ru-RU", options);
  const endStr = end.toLocaleDateString("ru-RU", options);
  return `${startStr} — ${endStr}`;
}

export function getStatusLabel(status: Booking["status"]): string {
  const labels = {
    pending: "Ожидает подтверждения",
    confirmed: "Подтверждено",
    completed: "Завершено",
    cancelled: "Отменено"
  };
  return labels[status];
}

export function getStatusColor(status: Booking["status"]): string {
  const colors = {
    pending: "bg-amber-100 text-amber-800",
    confirmed: "bg-emerald-100 text-emerald-800",
    completed: "bg-gray-100 text-gray-600",
    cancelled: "bg-red-100 text-red-800"
  };
  return colors[status];
}
