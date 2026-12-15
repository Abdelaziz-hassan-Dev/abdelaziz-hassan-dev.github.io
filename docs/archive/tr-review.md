# Türkçe İçerik İnceleme Dosyası (`TR` Review Sheet)

> **Archive Notice:** Approved V1.1 Turkish localization review sheet. Live Turkish content is maintained in [`src/data/site.ts`](../../src/data/site.ts), [`src/i18n/ui.ts`](../../src/i18n/ui.ts), and `src/content/projects/tr/*.mdx`.
> **Durum:** ✅ Ana dili Türkçe olan kişi tarafından incelendi ve onaylandı (2026-12-09).
> **Dal (Branch):** `feat/turkish-i18n`
> **İnceleme Notu (Reviewer için):** Lütfen cümlelerin doğal, akıcı ve Türkiye’deki bir gömülü sistemler / yazılım mühendisinin yazacağı üslupta olup olmadığını kontrol edin. Uluslararası teknik terimler (`FreeRTOS`, `STM32 HAL`, `PID`, `USB CDC`, `PWM`, `OTA`, `Firebase RTDB`, `CI/CD`, `PX4 / Gazebo SITL`) mühendislik dilinde doğal durması için bilinçli olarak İngilizce bırakılmıştır.

---

## 1. Navigasyon, Butonlar ve Altbilgi (`src/i18n/ui.ts`)

| Bölüm | İngilizce | Türkçe Taslak |
| :--- | :--- | :--- |
| Navbar | Projects · Experience · Skills · Contact | Projeler · Deneyim · Yetenekler · İletişim |
| Hero CTA 1 | View Projects | Projeleri İncele |
| Hero CTA 2 | Download CV | CV İndir (EN) |
| Proje Kartı CTA | Full Project Details → | Tüm Proje Detayları → |
| Önceki Çalışma Etiketi | Earlier Work | Erken Dönem Çalışma |
| İletişim Başlık | Get in Touch | İletişime Geçin |
| İletişim Alt Metin | Based in Istanbul — easiest to reach by email or LinkedIn. | İstanbul’dayım — bana en hızlı e-posta veya LinkedIn üzerinden ulaşabilirsiniz. |
| Kopyala Butonu | Copy / Copied! | Kopyala / Kopyalandı! |
| Proje Detay Geri Linki | Back to Projects | Projelere Dön |
| Hızlı Özellikler | My Role · Hardware / MCU · Core Stack · Links | Rolüm · Donanım / MCU · Temel Yığın · Bağlantılar |
| Proje Alt Kartı | Next Case Study / Get in Touch | Sonraki Proje İncelemesi / İletişime Geç |
| Footer | © 2026 Abdelaziz Hassan · Istanbul, Turkey | © 2026 Abdelaziz Hassan · İstanbul, Türkiye |
| Footer Colophon | Spec-driven build (Antigravity) · Automated CI/CD · Source | Spec odaklı geliştirme (Antigravity) · Otomatik CI/CD · Kaynak Kod |

---

## 2. Ana Sayfa (`src/data/site.ts` — `/tr/`)

### Hero
- **Başlık:** Merhaba, ben Abdelaziz Hassan.
- **Unvan:** Gömülü Sistemler & IoT Mühendisi.
- **Biyografi:**
  > Yazılımın donanımla buluştuğu yerde çalışmayı seviyorum: kod yazıp gerçek dünyada bir şeyi hareket ettirdiğini görmek bana heyecan veriyor. Bireysel prototiplerden yarışma ortamında test edilmiş ekip projelerine kadar STM32 ve ESP32 üzerinde gerçek zamanlı firmware ve bağlantılı sistemler geliştiriyorum. Bilgisayar Mühendisliği mezunu (2026), İstanbul.

### Öne Çıkanlar (`Highlights Strip`)
1. **Eğitim:** Bilgisayar Mühendisliği (Lisans) — Altınbaş Üniversitesi
2. **Odak Alanı:** Gerçek Zamanlı Firmware — STM32, ESP32 & FreeRTOS
3. **Liderlik:** Takım & Yazılım Lideri — Teknofest İHA (6 kişi)

### Seçili Projeler Kart Özetleri
1. **IoT Yangın, Gaz & Sıcaklık İzleme Modülü** (`Bitirme Projesi · 11/2025 – 06/2026`):
   > Yangın, gaz/duman ve aşırı ısınmayı algılayıp anında Telegram uyarısı gönderen ESP32 tabanlı tehlike izleme modülü. Çift çekirdekli FreeRTOS görevleri, canlı Firebase web panosu ve OTA güncellemeleriyle çalışır.
2. **Top Dengeleme Robotu** (`Ekip Projesi · Firmware · 09/2025 – 10/2025`):
   > Bir topu platformun merkezinde dengede tutan üç servolu mekanizma. Gerçek zamanlı STM32 kontrol firmware’ini (PID, ters kinematik, PWM) ben yazdım; modelleme, görüntü işleme ve mekanik ekip arkadaşlarım tarafından geliştirildi.
3. **Erken Dönem Çalışma — Gerçek Zamanlı Renk Tanıma** (`10/2024 – 01/2025`):
   > Kalibrasyon moduna sahip TCS3200 sensörüyle geliştirilen erken dönem Arduino Uno projesi; algılanan renkleri I2C LCD ekranda gösterir ve RGB LED ile yeniden üretir.

### Deneyim & Eğitim
- **Öne Çıkan Kart — Takım Lideri & Yazılım Lideri — Teknofest Döner Kanatlı İHA Yarışması** (`Ön Tasarım & Simülasyon · 6 Kişilik Ekip · 02/2026 – 05/2026`):
  - **Takım Liderliği:** Farklı alanlardan 6 kişilik ekibi sıkı teslim tarihleri altında Ön Tasarım Raporu (ÖTR / PDR) aşamasında yönettim.
  - **Yazılım & Simülasyon (ÖTR Yazılım: 8/10):** Algoritma seçimi, donanım–yazılım uyumluluk değerlendirmeleri ve PX4 / Gazebo / QGroundControl SITL doğrulama sürecinde yazılım alt ekibine liderlik ettim.
  - **Proje Planlama (Tam Puana Yakın):** 3–4 aylık proje takvimini, ekipman planını ve ekip organizasyon şemasını hazırladım — bugün tüm projelerimde sürdürdüğüm bir disiplin.
- **Diğer Kartlar:**
  1. **Gömülü Sistemler Kursiyeri — Nwat-Alnahda** (`08/2025 – 10/2025`): Kesme (interrupt), donanım zamanlayıcıları (timer), PWM, UART ve USB CDC haberleşmesini kapsayan yoğun STM32 firmware eğitimini tamamladım.
  2. **Akademik Başarı Ödülü — İlim Talebesi Vakfı** (`08/2025`): İstanbul’daki üniversite öğrencileri arasında akademik başarı nedeniyle ödüle layık görüldüm.
  3. **Bilgisayar Mühendisliği (Lisans) — Altınbaş Üniversitesi, İstanbul** (`2022 – 2026`)
  4. **Freelance Veri Analisti — Upwork** (`06/2023 – 09/2023`): Müşteriler için Excel tabanlı çalışma tabloları, panolar ve tahmin modelleri teslim ettim. (`Upwork Profili ↗`)

### Teknik Yetkinlikler
1. **Gömülü Sistemler:** `C`, `C++`, `FreeRTOS`, `STM32 (HAL)`, `ESP32`, `UART`, `I2C`, `PWM`, `USB CDC`, `OTA`
2. **IoT & Bulut:** `Firebase RTDB`, `Telegram Bot API`, `Google Sheets / Apps Script`, `Web Panoları`
3. **Araçlar & İş Akışı:** `Git / GitHub`, `GitHub Actions (CI/CD)`, `PlatformIO`, `STM32CubeIDE`, `VS Code`, `Linux`, `AI Kodlama Ajanları`

---

## 3. Proje İnceleme Sayfaları (Tam Metinler)

Tam Türkçe metinler doğrudan aşağıdaki iki MDX dosyasındadır (inceleme sırasında doğrudan bu dosyalar üzerinde düzenleme yapılabilir):

1. **IoT Yangın, Gaz & Sıcaklık İzleme Modülü (`/tr/projects/fire-monitoring/`):**
   → [`src/content/projects/tr/fire-monitoring.mdx`](../../src/content/projects/tr/fire-monitoring.mdx)
2. **Top Dengeleme Robotu (`/tr/projects/ball-balancing/`):**
   → [`src/content/projects/tr/ball-balancing.mdx`](../../src/content/projects/tr/ball-balancing.mdx)

---

## 4. İnceleme Onay Listesi (Yayın Öncesi)
- [x] Ana sayfa metinleri (Hero, Highlights, Projeler, Deneyim, Yetenekler, İletişim) ana dili Türkçe olan kişi tarafından incelendi
- [x] `fire-monitoring.mdx` (TR) incelendi
- [x] `ball-balancing.mdx` (TR) incelendi
- [x] Geri bildirimler uygulandı, `npm run build && node scripts/verify-build.mjs --strict-launch` geçti
- [x] `feat/turkish-i18n` dalı `main` ile birleştirildi ve yayınlandı
