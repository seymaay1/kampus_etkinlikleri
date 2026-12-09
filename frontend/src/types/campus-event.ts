export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Konser" | "Spor";

export const categories: Category[] = [
  "Seminer",
  "Atölye",
  "Söyleşi",
  "Konser",
  "Spor",
];

// API'den gelen etkinlik: _id ve owner var, tarih GG-AA-YYYY
export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  date: string; // GG-AA-YYYY
  time: string;
  location: string;
  capacity: number;
  description: string;
  owner: string;
}

// Form hep metin verir; tarih kutu biçiminde (YYYY-AA-GG)
export interface EventFormData {
  title: string;
  category: Category | "";
  date: string;
  time: string;
  location: string;
  capacity: string;
  description: string;
}

export type EventFormErrors = Partial<Record<keyof EventFormData, string>>;

// API'ye giden gövde (owner YOK, token'dan gelir)
export interface EventPayload {
  title: string;
  category: Category;
  date: string; // GG-AA-YYYY
  time: string;
  location: string;
  capacity: number;
  description: string;
}