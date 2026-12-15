# 🎮 KÜN-ESPOR Üyelik ve Turnuva Web Portalı

Bu proje, **Kapadokya Üniversitesi E-Spor ve Teknoloji Topluluğu (KÜN-ESPOR)** için geliştirilmiş **Supabase** veritabanı bağlantılı bir web uygulamasıdır. Öğrencilerin topluluğa çevrimiçi üye olmasını ve kayıtlı üyelerin gerçek zamanlı görüntülenmesini sağlar.

## 🛠️ Kullanılan Teknolojiler
* **Ön Yüz (Frontend):** HTML5, CSS3, JavaScript (ES6+)
* **Arka Yüz & Veritabanı:** Supabase (PostgreSQL & Row Level Security)

## 📂 Dosya Yapısı
* `index.html` — Uygulamanın ana sayfa yapısı
* `style.css` — Arayüz stilleri ve duyarlı (responsive) tasarım
* `app.js` — Supabase veritabanı okuma (`SELECT`) ve yazma (`INSERT`) işlemleri
* `supabase_kurulum.sql` — Veritabanı tabloları, RLS güvenlik politikaları ve örnek veriler
* `README.md` — Proje dokümantasyonu

## 🚀 Kurulum
1. Supabase üzerinde yeni bir proje oluşturun ve `supabase_kurulum.sql` dosyasındaki sorguları **SQL Editor** üzerinden çalıştırın.
2. `app.js` dosyasındaki `SUPABASE_URL` ve `SUPABASE_ANON_KEY` alanlarını kendi proje bilgilerinizle güncelleyin.
3. `index.html` dosyasını tarayıcıda açarak uygulamayı kullanın.