---
name: render-drama-3d
description: Merender adegan three.js (adegan.js + tl.json + audio.wav) menjadi video MP4 dengan Playwright dan ffmpeg, bisa bertahap, di sandbox atau (dengan izin) di komputer user lewat Flow12. Pakai saat mengekspor animasi three.js ke video atau saat render terlalu lama/gagal di sandbox.
---

# Render drama 3D

```bash
npm i three@0.187.0 && pip install playwright --break-system-packages && playwright install chromium
python3 scripts/render.py <folder-proyek> --cek 1 8 16      # PNG untuk diperiksa
python3 scripts/render.py <folder-proyek>                   # video.mp4
```

Video final memakai `tl.json` dari suara asli; hasil `--draf` hanya pratinjau.

Jalankan dari folder yang punya `node_modules`. Folder skill lain dicari di sebelah skill ini (`--skills` untuk mengganti). Opsi: `--ukuran 540x960`, `--fps 24`, `--batas 280`.

- **Selalu lihat frame `--cek` sebelum render penuh**: karakter terpotong, tertutup properti, teks keluar layar.
- Render disimpan per potongan 5 detik di `potongan/`. Dengan `--batas`, skrip berhenti sebelum waktu habis; jalankan lagi untuk melanjutkan. **Hapus `potongan/` setiap kali adegan atau audio berubah.**

## Kalau sandbox tidak sanggup: Flow12

1. Jelaskan kenapa, perkiraan lama, dan apa yang akan dipasang/ditulis di komputer user. **Minta izin dulu; tanpa "ya" yang jelas, jangan jalankan apa pun.**
2. Cek alat terminal Flow12 (`terminal_run`) tersedia; kalau tidak, beri user perintah untuk dijalankan sendiri.
3. Kerjakan di satu folder baru. Cek `node`, `python`, `ffmpeg` dulu; memasang sesuatu perlu izin lagi.
4. Pindahkan file proyek dan skill lewat terminal (misalnya clone repo), lalu render bertahap (maks. 300 detik per perintah).
5. Laporkan lokasi `video.mp4`. Jangan menghapus file yang tidak kamu buat.
