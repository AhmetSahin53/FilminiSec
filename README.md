# 🎬 FilminiSeç - Akıllı Film Seçim Platformu

**Karar yorgunluğuna son! Ne izleyeceğinizi seçmek, filmi izlemekten daha uzun sürmesin.**

FilminiSeç, devasa kataloglar arasında kaybolan kullanıcılar için tasarlanmış modern bir full-stack web uygulamasıdır. Kullanıcıların yayın platformlarına (Netflix, Prime Video, Disney+ vb.) göre film keşfetmesini sağlar ve interaktif "Şans Çarkı" özelliği ile karar verme sürecini eğlenceli hale getirir. 

Bilgisayar Mühendisliği bitirme projesi kapsamında, modern web standartlarına ve temiz kod (clean code) prensiplerine uygun olarak sıfırdan geliştirilmiştir.

## ✨ Öne Çıkan Özellikler

* 🎡 **Şans Çarkı (Wheel of Fortune):** Ne izleyeceğine karar veremeyenler için filmleri çarka ekleyip rastgele seçim yapma imkanı. Çark durduğunda kazanan filme tek tıkla yönlendirme.
* 🔄 **Gece Senkronizasyonu (CRON):** Spring Boot arkaplan görevleri (Scheduled Tasks) kullanılarak her gece saat 03:00'te TMDB API üzerinden güncel film veritabanının otomatik olarak yenilenmesi.
* 🧭 **Akıllı Yönlendirme (Routing):** Platform bazlı dinamik geçişler. Film detay sayfasından, doğrudan ilgili yayıncı platformun (Netflix, Amazon Prime, BluTV vb.) kataloğuna pürüzsüz UX deneyimiyle geçiş.
* 🎨 **Modern ve Responsive Arayüz:** Kullanıcı deneyimini merkeze alan, hızlı ve interaktif tasarım.

## 🛠️ Kullanılan Teknolojiler (Tech Stack)

**Frontend:**
* React.js (Vite)
* Tailwind CSS
* Context API (Global State Yönetimi)
* React Router DOM
* `react-custom-roulette`

**Backend:**
* Java / Spring Boot
* Spring Data JPA
* Spring Scheduling (CRON Jobs)
* RESTful API Mimarisi

**Veri Kaynakları:**
* TMDB (The Movie Database) API

## 🚀 Kurulum ve Çalıştırma

Projeyi kendi bilgisayarınızda yerel (local) olarak ayağa kaldırmak için aşağıdaki adımları izleyebilirsiniz.

### 1. Backend Kurulumu (Spring Boot)
1. `movie-api` dizinine gidin.
2. `application.properties` dosyasından veritabanı ayarlarınızı (username/password) ve TMDB API anahtarınızı yapılandırın.
3. Projeyi IDE'niz üzerinden veya terminalden Maven ile çalıştırın:
```bash
   mvn spring-boot:run
2. Frontend Kurulumu (React)
Yeni bir terminal açıp filminisec dizinine gidin.

Bağımlılıkları indirin:npm install --legacy-peer-deps
Geliştirme sunucusunu başlatın:npm run dev

Geliştirici: Ahmet Muhammed Şahin
