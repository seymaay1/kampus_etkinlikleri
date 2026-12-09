# Kampüs Etkinlikleri API

Express ve Mongoose ile yazılmış REST API. Etkinlikler MongoDB Atlas'ta saklanır. Kayıt, giriş ve JWT ile yetkilendirme vardır. Frontend (React) bu API'ye Axios ile bağlanır.

Öğrenci: Şeyma Ay · 2416501059

## Çalıştırma

```
cd backend
npm install
Copy-Item .env.example .env
npm run seed
npm run dev
```

macOS/Linux'ta `.env` oluşturmak için: `cp .env.example .env`

API `http://localhost:3000` adresinde çalışır. `npm run seed` kullanıcıları ve etkinlikleri siler, bir seed kullanıcısı ve 6 örnek etkinlik ekler. Frontend ile birlikte kullanırken ikisi de açık olmalıdır.

## Ortam değişkenleri

| Değişken | Açıklama |
|---|---|
| PORT | Sunucu portu (3000) |
| MONGODB_URI | MongoDB bağlantı adresi (sonu `/kampus`) |
| JWT_SECRET | Token imzalama anahtarı (uzun, rastgele). Yoksa sunucu açılmaz |
| JWT_EXPIRES_IN | Token süresi (örn. `1h`) |
| CORS_ORIGIN | İzin verilen frontend adresi (örn. `http://localhost:5173`, sonunda `/` yok). Yoksa sunucu açılmaz |

`.env` GitHub'a gönderilmez. Secret üretmek için:

```
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## REST sözleşmesi

| Method | Endpoint | Amaç | Başarılı | Hata | Token |
|---|---|---|---|---|---|
| GET | /health | Sunucu durumu | 200 | - | Hayır |
| POST | /auth/register | Kayıt | 201 | 400, 409 | Hayır |
| POST | /auth/login | Giriş, `{ token, user }` | 200 | 401 | Hayır |
| GET | /auth/me | Token sahibi | 200 | 401 | Evet |
| GET | /events | Liste (`?search=`, `?category=`) | 200 | - | Hayır |
| GET | /events/upcoming | Bugün ve sonrası | 200 | - | Hayır |
| GET | /events/:id | Tek etkinlik | 200 | 404 | Hayır |
| POST | /events | Yeni etkinlik (owner token'dan) | 201 | 400, 401 | Evet |
| PATCH | /events/:id | Günceller (yalnızca sahibi) | 200 | 400, 401, 403, 404 | Evet |
| DELETE | /events/:id | Siler (yalnızca sahibi) | 204 | 401, 403, 404 | Evet |

Korumalı isteklerde başlık: `Authorization: Bearer <token>`.

## Status code'lar

- 200 tamam, 201 oluşturuldu, 204 içerik yok
- 400 eksik veya yanlış veri
- 401 token yok, bozuk, süresi dolmuş ya da giriş bilgisi hatalı
- 403 geçerli token ama etkinlik başkasına ait
- 404 bulunamadı
- 409 e-posta zaten kayıtlı

Hata biçimi: `{ "error": { "message": "..." } }`

## Örnekler

Kayıt:

```json
{ "name": "Ayşe", "email": "ayse@ornek.com", "password": "gizli123" }
```

Yanıt 201: `_id`, `name`, `email` (parola hash'i hiçbir yanıtta yoktur).

Giriş yanıtı:

```json
{ "token": "eyJ...", "user": { "_id": "...", "name": "Ayşe", "email": "ayse@ornek.com" } }
```

Etkinlik oluşturma (`owner` gönderilse bile yok sayılır, token sahibi atanır):

```json
{ "title": "Git Atölyesi", "category": "Atölye", "date": "01-12-2026" }
```

Tarih `GG-AA-YYYY` biçimindedir. Kategori: Seminer, Atölye, Söyleşi, Konser, Spor. `owner` ve `_id` PATCH ile değiştirilemez. Kayıtlarda `id` yerine MongoDB `_id` döner.

## CORS

API yalnızca `CORS_ORIGIN` adresinden gelen tarayıcı isteklerine izin verir.

## Klasör yapısı

```
backend/
  src/
    config/database.js
    middleware/auth.js          JWT doğrulama
    models/                     event-model.js, user-model.js
    controllers/                event-controller.js, auth-controller.js
    routes/                     event-routes.js, auth-routes.js
    utils/date.js
    data/seed-events.js
    seed.js  app.js  server.js
  requests/                     Postman koleksiyonları
  .env.example  .gitignore  package.json
```