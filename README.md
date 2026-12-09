# Kampüs Etkinlikleri

Kampüs etkinliklerini listeleyen, kullanıcıların kayıt olup giriş yaparak kendi etkinliklerini ekleyip düzenleyip silebildiği full-stack uygulama: React arayüzü ve Express + MongoDB REST API.

**Canlı adres (frontend):** https://seymaay-frontend.vercel.app

Öğrenci: Şeyma Ay · 2416501059

## Repo yapısı

```
kampus_etkinlik/
  frontend/   React + TypeScript + Vite (Axios ile API'ye bağlı)
  backend/    Node + Express + Mongoose + JWT
  sprint1/ ... sprint4/   Eski HTML/CSS/JS sürümleri
```

## Çalıştırma

İki ayrı sunucu gerekir, ikisi de açık olmalı.

**Backend** (`http://localhost:3000`):

```
cd backend
npm install
Copy-Item .env.example .env     # sonra .env içini doldur
npm run seed
npm run dev
```

`.env` içinde: `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CORS_ORIGIN` (örn. `http://localhost:5173`).

**Frontend** (`http://localhost:5173`):

```
cd frontend
npm install
Copy-Item .env.example .env     # VITE_API_BASE_URL=http://localhost:3000
npm run dev
```

`.env` dosyaları GitHub'a gönderilmez, örnekleri `.env.example` dosyalarındadır.

## Özellikler

- Liste, detay, arama ve kategori filtresi API'den gelir; ana sayfa yaklaşan etkinlikleri `/events/upcoming`'den alır
- Kayıt, giriş, JWT ile oturum (sayfa yenilenince korunur), çıkış
- Giriş yapan kullanıcı etkinlik ekler; yalnızca sahibi düzenler ve siler (Düzenle/Sil düğmeleri başkasına görünmez, asıl kontrol backend'de)
- Yükleniyor, hata ve boş liste durumları
- CORS yalnızca `CORS_ORIGIN` adresine izin verir

## Route listesi (frontend)

| Adres | Sayfa |
|---|---|
| `/` | HomePage |
| `/events` | EventsPage |
| `/events/:id` | EventDetailPage |
| `/login` | LoginPage |
| `/register` | RegisterPage |
| `/forgot-password` | ForgotPasswordPage |
| `/admin` | AdminPage (giriş gerekir) |
| `/admin/new` | AddEventPage (giriş gerekir) |
| `/admin/:id/edit` | EditEventPage (giriş gerekir) |
| `*` | NotFoundPage |

## API

Ayrıntılı REST sözleşmesi için `backend/README.md` dosyasına bakın. Postman koleksiyonları `backend/requests/` klasöründedir.