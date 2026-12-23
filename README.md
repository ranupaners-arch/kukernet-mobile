# KukerNet Mobile

Aplikasi Android untuk memantau KukerNet dari HP: project, server,
aktivitas, deployment, log, dan ringkasan KukerKey serta KukerHub.

![MIT License](https://img.shields.io/badge/license-MIT-111827)
![Expo](https://img.shields.io/badge/Expo-SDK%2055-111827)
![React Native](https://img.shields.io/badge/React%20Native-0.83-111827)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-111827)

## Fitur

- Tab bawah: Ringkasan, Project, Server, Aktivitas, Kelola.
- Halaman Project dengan pencarian, chip Semua / Perlu dicek /
  Segera berakhir, dan kartu kesehatan layanan.
- Kelola berisi KukerKey dan KukerHub: user, request, revenue,
  pembayaran terakhir, pelanggan, layanan, tagihan, dan status QRIS,
  diambil dari API KukerNet.
- Push notification lewat Expo Push Service: deployment selesai/gagal
  dan tagihan KukerHub lunas. Aktifkan di Kelola, bagian
  Push Notification.
- Bahasa Indonesia.

## Cara pakai

1. Install APK dari artifact workflow "Build Android APK" di GitHub
   Actions repo ini, atau build sendiri (lihat di bawah).
2. Buka aplikasi. Alamat server sudah terisi
   `https://net.kukerjain.dev`.
3. Buat API key di KukerNet web (Pengaturan, API Key) dengan akun
   owner, lalu tempel di layar masuk.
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
melakukan langkah yang sama dan mengunggah APK sebagai artifact
`kukernet-mobile-apk`. APK ditandatangani keystore rilis persisten
dari GitHub Actions secrets, jadi update berikutnya bisa menimpa
tanpa hapus aplikasi lama. Keystore dan password tidak ada di repo;
kehilangan keystore berarti tidak bisa update lagi.

## Lisensi dan atribusi

Berdasarkan Dokploy Mobile oleh Abdullah Noori, lisensi MIT.
Lihat file [LICENSE](LICENSE).
