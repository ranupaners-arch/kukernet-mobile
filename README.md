# KukerNet Mobile

Aplikasi Android untuk memantau KukerNet dari HP: project, server,
aktivitas, deployment, log, dan ringkasan KukerKey serta KukerHub.

![MIT License](https://img.shields.io/badge/license-MIT-111827)
![Expo](https://img.shields.io/badge/Expo-SDK%2055-111827)
![React Native](https://img.shields.io/badge/React%20Native-0.83-111827)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-111827)

Fork dari [dokploy-mobile](https://github.com/AbdullahNoori/dokploy-mobile)
oleh Abdullah Noori (MIT), di-branding ulang untuk KukerNet dan
ditambah halaman KukerKey/KukerHub. Atribusi upstream dipertahankan;
lihat [Lisensi dan atribusi](#lisensi-dan-atribusi).

## Status jujur (26 Desember 2026)

- APK Android **arm64-v8a** sudah berhasil dibangun lewat GitHub
  Actions dengan signing keystore rilis persisten.
- Login memakai **API key owner** KukerNet yang ditempel di layar
  masuk; tidak ada login email/password di aplikasi.
- **Install dan login di HP asli belum terkonfirmasi** oleh pemilik.
- **Push notification belum jalan.** Kode notifikasi (Expo Push
  Service) sudah ada, tapi butuh project Expo EAS milik sendiri
  (`extra.eas.projectId`) dan kredensial Firebase FCM Android di
  EAS, lalu build ulang. Sampai itu disiapkan, tombol Aktifkan di
  aplikasi tidak akan menghasilkan notifikasi terkirim.
- APK hanya arm64; HP 32-bit (armeabi-v7a) tidak didukung build saat
  ini.

## Fitur

- Tab bawah: Ringkasan, Project, Server, Aktivitas, Kelola.
- Halaman Project dengan pencarian, chip Semua / Perlu dicek /
  Segera berakhir, dan kartu kesehatan layanan.
- Kelola berisi KukerKey dan KukerHub: user, request, revenue,
  pembayaran terakhir, pelanggan, layanan, tagihan, dan status QRIS,
  diambil dari API KukerNet.
- Push notification lewat Expo Push Service: deployment selesai/gagal
  dan tagihan KukerHub lunas. Aktifkan di Kelola, bagian
  Push Notification (lihat syarat EAS + FCM di Status di atas).
- Bahasa Indonesia.

## Struktur

- `app/` — route Expo Router: `(auth)` layar masuk, `(app)` tab dan
  halaman utama.
- `src/` — API client KukerNet (`src/api`), komponen, hooks, store,
  layar, dan tipe.
- `assets/` — ikon dan gambar aplikasi.
- `plugins/` — config plugin Expo (NDK, fmt, Firebase iOS, SDKROOT).
- `.github/workflows/build-android-apk.yml` — build APK arm64 di
  GitHub Actions dengan cache Gradle.
- `design.md` — catatan desain/branding KukerNet Mobile.
- `expo.md`, `uniwind.md` — referensi upstream yang dibawa dari fork.

## Cara pakai

1. Install APK dari artifact workflow "Build Android APK" di GitHub
   Actions repo ini, atau build sendiri (lihat di bawah).
2. Buka aplikasi. Alamat server sudah terisi
   `https://net.kukerjain.dev`.
3. Buat API key di KukerNet web (Pengaturan, API Key) dengan akun
   owner, lalu tempel di layar masuk. API key tidak pernah masuk
   repo atau chat.
4. Untuk push notification: buat project EAS di akun Expo sendiri,
   isi `extra.eas.projectId` di `app.json`, siapkan kredensial FCM
   Android di EAS, lalu build ulang. Di aplikasi buka Kelola,
   Push Notification, tekan Aktifkan, lalu Kirim tes.

## Build

```bash
npm ci
npm run typecheck
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
```

Workflow GitHub Actions `.github/workflows/build-android-apk.yml`
melakukan langkah yang sama (arm64-v8a saja, cache Gradle) dan
mengunggah APK sebagai artifact `kukernet-mobile-apk`. APK
ditandatangani keystore rilis persisten dari GitHub Actions secrets,
jadi update berikutnya bisa menimpa tanpa hapus aplikasi lama.
Keystore dan password tidak ada di repo; kehilangan keystore
berarti tidak bisa update lagi.

## Lisensi dan atribusi

Berdasarkan Dokploy Mobile oleh Abdullah Noori, lisensi MIT.
Lihat file [LICENSE](LICENSE). Nama dan lisensi upstream tidak
dihapus; perubahan KukerNet (branding, KukerKey/KukerHub, push,
signing, workflow build) ada di riwayat commit repo ini.
