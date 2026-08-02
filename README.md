# 🏥 MEDARCH - Biometrik Tibbiy Platforma

> **Favqulodda vaziyatlarda tezkor biometrik identifikatsiya va tibbiy ma'lumotlar platformasi.**

---

## 📐 Arxitektura (Architecture)

```
medarch/
├── medarch_app/          # Flutter Mobil Ilovasi (Android / iOS)
├── admin-panel/          # React + Next.js 16 Admin Paneli
└── backend/              # Spring Boot REST API (Java 21)
```

---

## ⚡ Tezkor Ishga Tushirish (Quick Start)

### 1. Mobil Ilova (Flutter)
```bash
cd medarch_app
flutter pub get
flutter run
```

### 2. Admin Paneli (Next.js)
```bash
cd admin-panel
npm install
npm run dev
```

### 3. Backend (Spring Boot)
```bash
cd backend
./gradlew bootRun
```

---

## 🛠 Texnologiyalar To'plami (Tech Stack)

* **Mobile App:** Flutter, Riverpod, Clean Architecture, Dio, Hive, Biometrics (`local_auth`), QR Scanner/Generator.
* **Admin Panel:** Next.js 16, React, TypeScript, Tailwind CSS, Recharts, Framer Motion.
* **Backend API:** Java 21, Spring Boot, Spring Security (JWT), PostgreSQL, Gradle.

---

## ✨ Asosiy Imkoniyatlar (Key Features)

* 🔐 **Biometrik & OTP Autentifikatsiya:** Face ID / Barmoq izi hamda SMS OTP orqali xavfsiz kirish.
* 🚑 **Tezkor Favqulodda Profil:** Favqulodda vaziyatlarda shifokorlar va tibbiy xodimlar uchun QR skaner orqali tezkor profil ko'rish.
* 📑 **Tibbiy Profil & Hujjatlar Ombori:** Allergiyalar, surunkali kasalliklar, dori-darmonlar va tibbiy fayllar boshqaruvi.
* 📊 **Admin Dashboard & Analitika:** Foydalanuvchilar, klinikalar, shifokorlar CRUD boshqaruvi va xavfsizlik audit loglari (Access Logs).
* 🎨 **Premium Glassmorphic UI:** Material 3 va Apple HIG standartlaridagi Dark/Light rejimli zamonaviy interfeys.

---

## 🔐 Demo Kirish Ma'lumotlari

* **OTP Kod:** `123456` (Har qanday telefon raqam uchun)
* **Admin Login:** `admin@medarch.com` / `admin123`
