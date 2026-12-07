# Absen Pegawai - Versi GitHub Pages

## 1. Apps Script (sekali saja)
1. Buka proyek Apps Script absen Anda.
2. Klik **+** di samping Files > **Script** > beri nama `Api` > tempel isi `Api.gs`.
   (Jika `Code.gs` sudah punya `doPost`, hapus salah satunya.)
3. **Deploy > Manage deployments > ikon pensil > Version: New version > Deploy.**
   Pastikan *Execute as: Me* dan *Who has access: Anyone*. URL `/exec` tidak berubah.

## 2. GitHub
1. Buat repo baru, upload semua file ini ke root: `index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`.
2. **Settings > Pages > Branch `main` / root > Save.** Tunggu 1-2 menit.
3. Buka `https://<user>.github.io/<repo>/` di Chrome HP > menu titik tiga > **Install app / Add to Home screen**.

## Catatan
- URL Web App ada di `index.html` pada baris `var WEB_APP_URL`.
- Setiap `index.html` diubah, naikkan `CACHE = 'absen-v1'` di `sw.js` (v2, v3, ...).
- Kamera dan GPS butuh HTTPS; GitHub Pages sudah HTTPS.
- Gagal "Tidak bisa terhubung": akses deployment belum *Anyone*, atau belum New version.
