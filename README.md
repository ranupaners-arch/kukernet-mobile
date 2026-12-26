# KukerNet Mobile

Aplikasi Android untuk memantau KukerNet dari HP: project, server, deployment,
log, ringkasan KukerKey dan KukerHub. Fork MIT dari
[dokploy-mobile](https://github.com/AbdullahNoori/dokploy-mobile) oleh
Abdullah Noori, di-branding ulang untuk KukerNet.

Status: APK arm64 terbangun, login memakai API key owner, push belum aktif
(butuh Expo EAS + Firebase FCM).

## Cara pakai

Install APK dari artifact workflow "Build Android APK", buka aplikasi (server
sudah terisi `https://net.kukerjain.dev`), tempel API key owner dari KukerNet
web. Build sendiri:

```bash
npm ci && npm run typecheck
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
```

## Lisensi

MIT, lihat [LICENSE](LICENSE). Atribusi upstream Abdullah Noori dipertahankan.
