# MEDARCH - Biometrik Tibbiy Platforma

> **DEMO MVP** - Favqulodda vaziyatlarda tezkor kirish imkoniyatiga ega bo'lgan premium biometrik tibbiy identifikatsiya platformasi.

## Arxitektura sharhi (Architecture Overview)

```
medarch/
├── medarch_app/          # Flutter Mobil Ilovasi (Android APK)
├── admin-panel/         # React + Next.js Admin Paneli
├── backend/             # Spring Boot REST API
└── README.md            # Loyiha hujjatlari (ushbu fayl)
```

## Tezkor ishga tushirish (Quick Start)

### 1. Mobil ilova (Flutter)
Mobil ilovani ishga tushirish uchun quyidagi buyruqlarni bajaring:
```bash
cd medarch_app
flutter pub get
flutter run              # Ulangan qurilma yoki emulyatorda ishga tushirish
flutter build apk --debug  # Test APK yig'ish (tayyor APK: build/app/outputs/flutter-apk/app-debug.apk)
```

### 2. Admin paneli (Next.js)
Tizim ma'murlari uchun veb-interfeys:
```bash
cd admin-panel
npm install
npm run dev              # Mahalliy server: http://localhost:3000
npm run build            # Production (ishchi) talqinini yig'ish
```

### 3. Backend (Spring Boot)
API serverni ishga tushirish:
```bash
cd backend
./gradlew bootRun        # Mahalliy server: http://localhost:8080
# Yoki JAR fayl orqali ishga tushirish:
java -jar build/libs/medarch-backend-0.0.1-SNAPSHOT.jar
```

## Texnologiyalar to'plami (Tech Stack)

### Mobil ilova (Flutter)
- **Holatni boshqarish (State Management):** Riverpod
- **Arxitektura:** Clean Architecture (Toza arxitektura)
- **Tarmoq bilan ishlash:** Dio
- **Mahalliy ma'lumotlar ombori:** Flutter Secure Storage, Hive
- **Ruting (Routlash):** Go Router
- **Biometrika:** local_auth (Face ID / Barmoq izi)
- **Grafiklar va diagrammalar:** fl_chart
- **QR Kod:** qr_flutter, mobile_scanner

### Admin Paneli (React / Next.js)
- **Karkas (Framework):** Next.js 16 + TypeScript
- **UI & Stil:** Tailwind CSS + Glassmorphism (Oynasimon dizayn)
- **Grafiklar:** Recharts
- **Animatsiyalar:** Framer Motion

### Backend API (Spring Boot)
- **Dasturlash tili:** Java 21
- **Xavfsizlik:** Spring Security + JWT
- **Ma'lumotlar bazasi:** PostgreSQL (sozlangan), In-memory (demo/vaqtinchalik ombor)
- **Yig'ish tizimi:** Gradle

## Demo kirish ma'lumotlari (Demo Credentials)

| Rol | Kirish ma'lumotlari |
|------|-------|
| **Har qanday telefon raqam** | OTP Kod: `123456` |
| **Admin (Administrator)** | Login: `admin@medarch.com` / Ixtiyoriy parol |
| **Biometrik kirish** | Face ID / Barmoq izi (simulyatsiya qilingan) |

## Imkoniyatlar (Features)

### Mobil ilova
- **Splash Screen:** MEDARCH logotipi animatsiyasi bilan.
- **Onboarding:** Foydalanuvchini platforma bilan tanishtiruvchi 3 ta ekran.
- **OTP Autentifikatsiya:** Demo rejimda har qanday raqam va `123456` kodi bilan kirish.
- **Biometrik Kirish:** Face ID yoki Barmoq izi orqali tezkor kirish.
- **Rollar tizimi:** Foydalanuvchi turini tanlash (Bemor, Shifokor, Favqulodda xodim, Klinika, Admin).
- **Bemor paneli (Patient Dashboard):** Salomatlik ko'rsatkichlari, dinamik grafiklar, tezkor harakatlar.
- **Tibbiy Profil (Medical Profile):** To'liq CRUD operatsiyalari (allergiyalar, dori-darmonlar, kasalliklar, sug'urta).
- **Hujjatlar ombori:** Tibbiy hujjatlarni yuklash, ko'rish, o'chirish va qidirish (PDF/PNG/JPG).
- **Tezkor tibbiy ma'lumotnoma (Emergency Profile):** Favqulodda vaziyatlarda shifokorlar ko'rishi uchun qisqa tibbiy karta.
- **Favqulodda kontaktlar:** Kontaktlarni qo'shish, tahrirlash, o'chirish, tezkor qo'ng'iroq va SMS yuborish.
- **Bildirishnomalar:** Push bildirishnomalar simulyatsiyasi, qabullarni eslatish, ogohlantirishlar.
- **Tizimga kirish jurnallari (Access Logs):** Profilga kimlar qachon kirganini kuzatish (qidiruv va filtr bilan).
- **QR Kod tizimi:** Har bir bemor uchun noyob MEDARCH QR kodi va favqulodda xodimlar uchun QR skaner.
- **Admin Panel integratsiyasi:** Boshqaruv paneli orqali foydalanuvchilar, klinikalar va tahlillarni boshqarish.
- **Tungi va Kunduzgi rejim (Dark/Light mode)**.
- **Premium Dizayn:** Glassmorphism effektlari, silliq o'tishlar.
- **Kutish holatlari:** Shimmer yuklanishlar, skelet (skeleton) ekranlar, xatolik va bo'sh holat ekranlari.

### Admin Paneli (Veb)
- **Tahliliy Dashboard:** Umumiy statistika (1000+ Bemor, 250+ Shifokor, 100+ Klinika, 500+ Hujjat).
- **Foydalanuvchilarni boshqarish:** Foydalanuvchilarni qo'shish, o'chirish, tahrirlash (CRUD).
- **Klinikalarni boshqarish:** Klinikalar ro'yxati va CRUD.
- **Shifokorlarni boshqarish:** Shifokorlar ma'lumotlar bazasi va CRUD.
- **Dinamik tahlillar:** Foydalanuvchilar o'sishi, Favqulodda kirishlar, Hujjat turlari va rollar taqsimoti grafiklari.
- **Xavfsizlik jurnallari:** Kirish loglarini ko'rish, filtrlash, qidirish va eksport qilish.
- **Bildirishnomalar yuborish:** Tizimli xabarlarni yaratish va yuborish.
- **Tizim sozlamalari:** Xavfsizlik va bildirishnoma konfiguratsiyalari.
- **Dizayn:** Tungi/Kunduzgi rejim va Framer Motion animatsiyalari bilan boyitilgan interfeys.

### Backend API
- 21 dan ortiq tayyor REST API so'rov nuqtalari.
- JWT xavfsizlik tokenlari.
- Xotiradagi (In-memory) ma'lumotlar bazasi (20+ foydalanuvchi, 5 klinika, 15 shifokor bilan oldindan to'ldirilgan).
- CORS yoqilgan (Cross-Origin Resource Sharing).
- Barcha sub-tizimlar uchun to'liq CRUD funksionalligi.

## API So'rov nuqtalari (API Endpoints)

### Avtorizatsiya (Auth)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| POST | `/api/auth/login` | Telefon raqam va OTP kod orqali kirish |
| POST | `/api/auth/biometric` | Biometrik autentifikatsiya |
| POST | `/api/auth/refresh` | JWT tokenni yangilash |

### Foydalanuvchilar (Users)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/users` | Barcha foydalanuvchilar ro'yxati |
| GET | `/api/users/{id}` | ID bo'yicha foydalanuvchini olish |
| POST | `/api/users` | Yangi foydalanuvchi yaratish |
| PUT | `/api/users/{id}` | Foydalanuvchini tahrirlash |
| DELETE | `/api/users/{id}` | Foydalanuvchini o'chirish |

### Tibbiy Profil (Medical Profile)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/patients/{id}/profile` | Tibbiy profilni olish |
| PUT | `/api/patients/{id}/profile` | Tibbiy profilni yangilash |

### Hujjatlar (Documents)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/patients/{id}/documents` | Bemor hujjatlari ro'yxati |
| POST | `/api/patients/{id}/documents` | Yangi hujjat yuklash |
| GET | `/api/documents/{id}` | Hujjat tafsilotlarini olish |
| DELETE | `/api/documents/{id}` | Hujjatni o'chirish |
| GET | `/api/documents/{id}/download` | Hujjatni yuklab olish |

### Favqulodda Kontaktlar (Emergency Contacts)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/patients/{id}/emergency-contacts` | Kontaktlar ro'yxatini olish |
| POST | `/api/patients/{id}/emergency-contacts` | Yangi kontakt qo'shish |
| PUT | `/api/emergency-contacts/{id}` | Kontaktni tahrirlash |
| DELETE | `/api/emergency-contacts/{id}` | Kontaktni o'chirish |

### Bildirishnomalar (Notifications)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/notifications?userId={id}` | Foydalanuvchi bildirishnomalari |
| POST | `/api/notifications` | Bildirishnoma yuborish |
| PUT | `/api/notifications/{id}/read` | Bildirishnomani o'qilgan deb belgilash |
| DELETE | `/api/notifications/{id}` | Bildirishnomani o'chirish |

### Kirish Loglari (Access Logs)
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/access-logs?userId={id}` | Foydalanuvchi kirish jurnallari |
| GET | `/api/access-logs` | Barcha loglar (faqat admin uchun) |
| POST | `/api/access-logs` | Yangi log yozuvini yaratish |

### Admin paneli uchun API
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/admin/dashboard` | Dashboard statistikasi |
| GET | `/api/admin/analytics/users-growth` | Foydalanuvchilar o'sishi grafigi ma'lumotlari |
| GET | `/api/admin/analytics/emergency-access` | Favqulodda vaziyatlarda kirish grafigi ma'lumotlari |
| GET | `/api/admin/analytics/documents` | Hujjatlar grafigi ma'lumotlari |
| GET | `/api/admin/analytics/roles` | Rollar taqsimoti grafigi ma'lumotlari |

### QR Kod API
| Metod | So'rov nuqtasi | Tavsifi |
|--------|----------|-------------|
| GET | `/api/qr/{userId}` | QR kod ma'lumotlarini olish |
| GET | `/api/qr/scan/{qrData}` | QR kodni skanerlash → favqulodda profilni ko'rish |

## Ma'lumotlar bazasi sxemasi (PostgreSQL)

### Foydalanuvchilar (Users)
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    full_name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    role VARCHAR(50),
    blood_type VARCHAR(10),
    status VARCHAR(50),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### Tibbiy profillar (Medical Profiles)
```sql
CREATE TABLE medical_profiles (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    full_name VARCHAR(255),
    birth_date DATE,
    gender VARCHAR(50),
    blood_type VARCHAR(10),
    allergies TEXT[],
    chronic_diseases TEXT[],
    current_medications TEXT[],
    insurance_provider VARCHAR(255),
    insurance_policy_no VARCHAR(255),
    insurance_expiry DATE,
    updated_at TIMESTAMP
);
```

### Hujjatlar (Documents)
```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY,
    patient_id UUID REFERENCES users(id),
    name VARCHAR(255),
    type VARCHAR(100),
    file_size DOUBLE PRECISION,
    notes TEXT,
    uploaded_at TIMESTAMP
);
```

### Favqulodda kontaktlar (Emergency Contacts)
```sql
CREATE TABLE emergency_contacts (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    full_name VARCHAR(255),
    relationship VARCHAR(100),
    phone VARCHAR(50),
    email VARCHAR(255),
    is_primary BOOLEAN
);
```

### Bildirishnomalar (Notifications)
```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    title VARCHAR(255),
    body TEXT,
    type VARCHAR(100),
    is_read BOOLEAN,
    created_at TIMESTAMP
);
```

### Kirish loglari (Access Logs)
```sql
CREATE TABLE access_logs (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    accessed_by VARCHAR(255),
    action VARCHAR(255),
    resource VARCHAR(255),
    ip_address VARCHAR(50),
    accessed_at TIMESTAMP
);
```

## Ranglar palitrasi (Color Palette)

| Rang | Vazifasi | Hex kodi |
|-------|-------|-----|
| **Asosiy (Primary)** | Moviy (Blue) | `#0F6FFF` |
| **Yordamchi (Secondary)** | Yashil (Green) | `#00C896` |
| **Fon (Background)** | Och kulrang | `#F8FAFC` |
| **Favqulodda (Emergency)** | Qizil (Red) | `#FF4D4F` |
| **To'q fon (Dark)** | Tungi rejim foni | `#0D1117` |

## Dizayn tizimi (Design System)

- **Uslub:** Minimalistik Premium Tibbiy Dizayn.
- **Effektlar:** Glassmorphism, yumshoq soyalar (Soft Shadows).
- **Rejimlar:** Dark (To'q) / Light (Yorug').
- **Qoidalar:** Material 3 va Apple HIG standartlari.
- **Shrift (Font):** Inter (Google Fonts).
- **Animatsiyalar:** Framer Motion (veb uchun), Hero/Fade/Slide (mobil uchun).

## Yig'ilgan fayllar (Build Outputs)

- **Mobil APK:** `medarch_app/build/app/outputs/flutter-apk/app-debug.apk`
- **Backend JAR:** `backend/build/libs/medarch-backend-0.0.1-SNAPSHOT.jar`
- **Admin Panel:** `admin-panel/.next/` (ishchi talqini)

## Xavfsizlik (Security)

- Simulyatsiya qilingan JWT tokenlar.
- Rollarga asoslangan kirish huquqi (RBAC - Role-Based Access Control).
- Biometrik autentifikatsiya (`local_auth` orqali).
- Tokenlarni xavfsiz saqlash (Flutter Secure Storage).
- Seans muddati simulyatsiyasi.
- Har bir kirish uchun batafsil audit jurnali (Audit Logs).
- AES shifrlash simulyatsiyasi.
- HTTPS sozlangan infratuzilma.
