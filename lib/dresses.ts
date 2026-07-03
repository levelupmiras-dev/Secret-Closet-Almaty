export interface Dress {
  id: string;
  brand: string;
  name: string;
  price: number;
  deposit: number;
  size: string;
  color: string;
  material: string;
  modelHeight: string;
  images: string[];
  bookedDates: string[]; // ISO date strings of booked dates
}

export const dresses: Dress[] = [
  {
    id: "1",
    brand: "Valentino",
    name: "Вечернее платье с вышивкой",
    price: 185000,
    deposit: 250000,
    size: "S / M",
    color: "Изумрудный",
    material: "Шёлк, ручная вышивка",
    modelHeight: "175 см",
    images: ["/images/dress-1.jpg", "/images/dress-1-2.jpg", "/images/dress-1-3.jpg"],
    bookedDates: ["2026-01-25", "2026-01-26", "2026-01-27", "2026-02-01", "2026-02-02", "2026-02-03"]
  },
  {
    id: "2",
    brand: "Elie Saab",
    name: "Шёлковое макси",
    price: 220000,
    deposit: 300000,
    size: "M",
    color: "Шампань",
    material: "100% натуральный шёлк",
    modelHeight: "178 см",
    images: ["/images/dress-2.jpg", "/images/dress-2-2.jpg", "/images/dress-2-3.jpg"],
    bookedDates: ["2026-01-28", "2026-01-29", "2026-01-30"]
  },
  {
    id: "3",
    brand: "Dior",
    name: "Коктейльное платье",
    price: 150000,
    deposit: 200000,
    size: "XS / S",
    color: "Чёрный",
    material: "Крепдешин, кружево Шантильи",
    modelHeight: "172 см",
    images: ["/images/dress-3.jpg", "/images/dress-3-2.jpg", "/images/dress-3-3.jpg"],
    bookedDates: []
  },
  {
    id: "4",
    brand: "Oscar de la Renta",
    name: "Бальное платье",
    price: 280000,
    deposit: 400000,
    size: "S",
    color: "Слоновая кость",
    material: "Органза, микадо",
    modelHeight: "176 см",
    images: ["/images/dress-4.jpg", "/images/dress-4-2.jpg", "/images/dress-4-3.jpg"],
    bookedDates: ["2026-02-05", "2026-02-06", "2026-02-07", "2026-02-14", "2026-02-15", "2026-02-16"]
  },
  {
    id: "5",
    brand: "Chanel",
    name: "Твидовое миди",
    price: 175000,
    deposit: 250000,
    size: "M / L",
    color: "Розовый",
    material: "Твид Lesage, шёлковая подкладка",
    modelHeight: "174 см",
    images: ["/images/dress-5.jpg", "/images/dress-5-2.jpg", "/images/dress-5-3.jpg"],
    bookedDates: ["2026-01-31", "2026-02-01", "2026-02-02"]
  },
  {
    id: "6",
    brand: "Zuhair Murad",
    name: "Кружевное платье",
    price: 250000,
    deposit: 350000,
    size: "S",
    color: "Nude",
    material: "Французское кружево, тюль",
    modelHeight: "177 см",
    images: ["/images/dress-6.jpg", "/images/dress-6-2.jpg", "/images/dress-6-3.jpg"],
    bookedDates: []
  }
];
