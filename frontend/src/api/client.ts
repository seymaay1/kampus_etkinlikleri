import axios from "axios";

export const TOKEN_KEY = "token";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Her istekten önce token varsa Authorization başlığına ekler
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Hata durum kodu (yanıt yoksa undefined)
export function getStatus(err: unknown): number | undefined {
  return axios.isAxiosError(err) ? err.response?.status : undefined;
}

// Hatayı kullanıcıya gösterilecek tek cümleye çevirir
export function getErrorMessage(err: unknown): string {
  if (!axios.isAxiosError(err)) return "Beklenmeyen bir hata oluştu.";
  if (!err.response) return "Sunucuya ulaşılamadı.";
  if (err.response.status === 401) return "Giriş yapmalısınız.";
  if (err.response.status === 403) return "Bu etkinlik size ait değil.";
  if (err.response.status === 404) return "Kayıt bulunamadı.";
  return err.response.data?.error?.message ?? "Bir hata oluştu.";
}