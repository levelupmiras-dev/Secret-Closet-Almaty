export interface Application {
  id: string;
  name: string;
  instagram: string;
  phone: string;
  date: string;
  status: "pending" | "approved" | "rejected";
}

export interface Order {
  id: string;
  dressImage: string;
  dressBrand: string;
  dressName: string;
  clientName: string;
  clientInitials: string;
  startDate: string;
  endDate: string;
  status: "active" | "cleaning" | "returning" | "overdue";
  statusLabel: string;
  logistics: "waiting" | "courier-en-route" | "delivered";
  logisticsLabel: string;
}

export interface InventoryItem {
  id: string;
  dressImage: string;
  dressBrand: string;
  dressName: string;
  size: string;
  location: "owner" | "hub" | "client" | "cleaning";
  locationLabel: string;
  condition: "excellent" | "good" | "needs-repair";
  rentCount: number;
}

export const mockApplications: Application[] = [
  { id: "a1", name: "Айгерим К.", instagram: "@aigerim.style", phone: "+7 700 123 4567", date: "14 фев 2026", status: "pending" },
  { id: "a2", name: "Дана М.", instagram: "@dana_almaty", phone: "+7 701 987 6543", date: "14 фев 2026", status: "pending" },
  { id: "a3", name: "Мадина Т.", instagram: "@madina.t", phone: "+7 707 555 1234", date: "13 фев 2026", status: "pending" },
  { id: "a4", name: "Камила Р.", instagram: "@kamila.fashion", phone: "+7 702 111 2233", date: "13 фев 2026", status: "pending" },
  { id: "a5", name: "Асель Б.", instagram: "@asel.beauty", phone: "+7 705 444 5566", date: "12 фев 2026", status: "pending" },
];

export const mockOrders: Order[] = [
  { id: "o1", dressImage: "/images/dress-1.jpg", dressBrand: "Valentino", dressName: "Вечернее с вышивкой", clientName: "Резидент #12", clientInitials: "АК", startDate: "12 фев", endDate: "15 фев", status: "active", statusLabel: "У клиента", logistics: "delivered", logisticsLabel: "Доставлено" },
  { id: "o2", dressImage: "/images/dress-2.jpg", dressBrand: "Elie Saab", dressName: "Шёлковое макси", clientName: "Резидент #08", clientInitials: "ДМ", startDate: "10 фев", endDate: "13 фев", status: "overdue", statusLabel: "Просрочено", logistics: "waiting", logisticsLabel: "Ожидает вызова" },
  { id: "o3", dressImage: "/images/dress-3.jpg", dressBrand: "Dior", dressName: "Коктейльное платье", clientName: "Резидент #15", clientInitials: "МТ", startDate: "13 фев", endDate: "16 фев", status: "cleaning", statusLabel: "В химчистке", logistics: "delivered", logisticsLabel: "Доставлено" },
  { id: "o4", dressImage: "/images/dress-5.jpg", dressBrand: "Chanel", dressName: "Твидовое миди", clientName: "Резидент #03", clientInitials: "КР", startDate: "14 фев", endDate: "17 фев", status: "returning", statusLabel: "Возврат сегодня", logistics: "courier-en-route", logisticsLabel: "Курьер в пути" },
];

export const mockInventory: InventoryItem[] = [
  { id: "i1", dressImage: "/images/dress-1.jpg", dressBrand: "Valentino", dressName: "Вечернее с вышивкой", size: "S/M", location: "client", locationLabel: "У клиента", condition: "excellent", rentCount: 8 },
  { id: "i2", dressImage: "/images/dress-2.jpg", dressBrand: "Elie Saab", dressName: "Шёлковое макси", size: "M", location: "cleaning", locationLabel: "Химчистка", condition: "good", rentCount: 12 },
  { id: "i3", dressImage: "/images/dress-3.jpg", dressBrand: "Dior", dressName: "Коктейльное платье", size: "XS/S", location: "hub", locationLabel: "В Хабе", condition: "excellent", rentCount: 5 },
  { id: "i4", dressImage: "/images/dress-4.jpg", dressBrand: "Oscar de la Renta", dressName: "Бальное платье", size: "S", location: "hub", locationLabel: "В Хабе", condition: "excellent", rentCount: 3 },
  { id: "i5", dressImage: "/images/dress-5.jpg", dressBrand: "Chanel", dressName: "Твидовое миди", size: "M/L", location: "client", locationLabel: "У клиента", condition: "good", rentCount: 7 },
  { id: "i6", dressImage: "/images/dress-6.jpg", dressBrand: "Zuhair Murad", dressName: "Кружевное платье", size: "S", location: "owner", locationLabel: "У Владельца", condition: "needs-repair", rentCount: 15 },
];

export const sparklineData = {
  applications: [2, 4, 3, 5, 7, 6, 8],
  rentals: [3, 5, 4, 6, 5, 7, 4],
  cleaning: [1, 2, 1, 3, 2, 1, 2],
  revenue: [120, 180, 150, 220, 280, 250, 340],
};
