<p align="center">
  <img src=".claude-plugin/icon.png" alt="clauderie logo" width="120" />
</p>

<h1 align="center">clauderie</h1>

<p align="center">
  <img src="https://github.com/evanalmunawar/clauderie/actions/workflows/validate-skills.yml/badge.svg" alt="Validate skills" />
</p>

Kumpulan **skill** untuk Claude — tempat nyimpen dan ngembangin skill lintas topik, bukan cuma satu arah. Dimulai dari skill-skill desain frontend: bikin desain baru yang catchy/tidak generik, revisi elemen spesifik lewat varian interaktif, dan bikin produk turunan yang "sekeluarga" dengan desain induk yang sudah ada.

Repo ini dikemas sebagai **Claude Code plugin**, jadi bisa diinstall satu baris lewat marketplace lokal — tapi tiap skill juga bisa dipakai lepas (copy folder-nya saja) kalau tidak mau pakai sistem plugin.

Repo ini akan terus bertambah skill-nya seiring waktu, nggak cuma soal desain — tinggal tambah folder baru di `skills/`.

## Isi

| Skill | Dipakai kapan |
|---|---|
| [`catchy-frontend-design`](skills/catchy-frontend-design/SKILL.md) | Pelengkap skill `frontend-design` bawaan Claude — aturan konkret soal spacing, navbar, anti-card-generik, dan background kreatif supaya hasil desain tidak terasa template SaaS pada umumnya. |
| [`design-revision-flow`](skills/design-revision-flow/SKILL.md) | Saat user komplain satu elemen spesifik di desain yang sudah ada (misal "CTA jangan card") — menawarkan beberapa varian ringan lewat satu artifact dengan toggle, bukan langsung redesain total. |
| [`design-family`](skills/design-family/SKILL.md) | Saat user mau bikin produk/halaman baru yang jadi "turunan" dari desain yang sudah ada — DNA (warna, font, spacing, navbar/footer) dipertahankan, tapi layout dan section isi boleh disesuaikan total untuk kebutuhan produk baru. |
| [`threejs-motion`](skills/threejs-motion/SKILL.md) | Saat membuat visual 3D atau motion dengan three.js — animasi, interaksi, model, lighting/shader, visualisasi/simulasi, dan performa di HP. |
| [`threejs-character`](skills/threejs-character/SKILL.md) | Saat membuat karakter/NPC 3D gaya chibi — tubuh, wajah, rambut, umur, gender, preset NPC. Induk skill karakter lain. |
| [`threejs-character-aksesoris`](skills/threejs-character-aksesoris/SKILL.md) | Saat menambah topi, kacamata, tas, dasi, jam tangan, atau jepit rambut. |
| [`threejs-character-fashion`](skills/threejs-character-fashion/SKILL.md) | Saat mengganti atasan, celana, rok, outer, sepatu, kerudung, bentuk kepala, atau paket outfit. |
| [`threejs-character-action`](skills/threejs-character-action/SKILL.md) | Saat karakter perlu bergerak: jalan, lari, lompat, duduk, berbaring, jatuh, nangis, ketawa, dan lainnya. |
| [`threejs-building-props`](skills/threejs-building-props/SKILL.md) | Saat menambah pohon, tanaman, tempat sampah, bangku, halte, tiang listrik, pos ronda, gerobak, atau pagar. |
| [`threejs-building-interior`](skills/threejs-building-interior/SKILL.md) | Saat membuat perabot rumah atau ruangan: ruang tamu, kamar tidur, dapur, kamar mandi. |
| [`threejs-building-vehicle`](skills/threejs-building-vehicle/SKILL.md) | Saat membuat motor, sepeda, mobil, becak, bajaj, bus, truk, atau lalu lintas. |
| [`threejs-building-world`](skills/threejs-building-world/SKILL.md) | Saat merakit kampung atau kota dari bangunan, jalan, benda, dan karakter. |
| [`threejs-building-street`](skills/threejs-building-street/SKILL.md) | Saat membuat jalan 3D: kota, taman, desa, rusak, tol, gerbang tol, layang, bawah tanah, tikungan, persimpangan, rel kereta. |
| [`threejs-building`](skills/threejs-building/SKILL.md) | Saat membuat bangunan 3D gaya mainan: rumah, warung, ruko, sekolah, masjid, rumah sakit, apartemen. |
| [`drama-3d`](skills/drama-3d/SKILL.md) | Peta: membuat video drama/cerita 3D (MP4), mengatur skill di bawah. |
| [`naskah-drama-3d`](skills/naskah-drama-3d/SKILL.md) | Naskah dan dialog multi-pemeran. |
| [`set-drama-3d`](skills/set-drama-3d/SKILL.md) | Tempat, cuaca, dan kamera. |
| [`papan-tulis-drama-3d`](skills/papan-tulis-drama-3d/SKILL.md) | Papan tulis penjelasan dan subtitle. |
| [`audio-drama-3d`](skills/audio-drama-3d/SKILL.md) | Gabungan suara buatan user, efek suara, hewan, cuaca, dan musik. |
| [`render-drama-3d`](skills/render-drama-3d/SKILL.md) | Ekspor ke MP4, di sandbox atau lewat Flow12. |

Skill `drama-3d` dan kawan-kawan dipasang bersama (saling memanggil lewat folder bersebelahan), tapi di-update satu per satu.

Tiga skill desain ini saling melengkapi dan dirancang untuk dipakai bersama skill `frontend-design` bawaan Claude (bukan pengganti).

---

## Cara install

### A. Di Claude Code (sebagai plugin)

**Opsi 1 — lewat marketplace (repo ini sendiri jadi marketplace-nya):**

```bash
/plugin marketplace add evanalmunawar/clauderie
/plugin install clauderie@clauderie-marketplace
```

**Opsi 2 — langsung dari folder lokal (tanpa publish/tanpa git), cocok untuk development:**

```bash
claude --plugin-dir /path/ke/repo/ini
```

**Opsi 3 — clone dulu baru add sebagai marketplace lokal:**

```bash
git clone https://github.com/evanalmunawar/clauderie.git
cd clauderie
claude
# di dalam sesi Claude Code:
/plugin marketplace add .
/plugin install clauderie@clauderie-marketplace
```

Setelah terinstall, skill-skill di dalamnya otomatis aktif sesuai konteks (Claude akan pakai sendiri saat relevan — tidak perlu dipanggil manual), dan juga bisa dijalankan sebagai command langsung, misal `/clauderie:catchy-frontend-design`.

Cek status plugin kapan saja dengan `/plugin`.

### B. Di claude.ai (chat biasa, bukan Claude Code)

Sistem plugin di atas khusus Claude Code. Di claude.ai, upload isi salah satu folder `skills/<nama-skill>/` (minimal file `SKILL.md`-nya) sebagai skill custom lewat menu skill di pengaturan, atau cukup lampirkan file `SKILL.md`-nya ke percakapan dan minta Claude membacanya sebagai panduan sebelum mengerjakan desain.

---

## Struktur repo

```
.
├── .claude-plugin/
│   ├── plugin.json        # manifest plugin
│   └── marketplace.json   # katalog, supaya repo ini bisa langsung di-add sebagai marketplace
├── skills/
│   ├── catchy-frontend-design/
│   │   └── SKILL.md
│   ├── design-revision-flow/
│   │   └── SKILL.md
│   ├── design-family/
│   │   └── SKILL.md
│   ├── threejs-character/
│   │   ├── SKILL.md
│   │   ├── references/
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-character-fashion/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-character-aksesoris/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-character-action/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-building/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-building-props/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-building-interior/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-building-street/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-building-vehicle/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   ├── threejs-building-world/
│   │   ├── SKILL.md
│   │   ├── assets/
│   │   └── scripts/
│   └── threejs-motion/
│       ├── SKILL.md
│       ├── references/
│       ├── assets/
│       └── scripts/
└── README.md
```

## Menambah skill baru

1. Buat folder baru di `skills/<nama-skill-kebab-case>/`
2. Isi dengan `SKILL.md` (format: frontmatter `name` + `description`, lalu isi panduan)
3. Tidak perlu daftarkan manual di `plugin.json` — field `"skills": "./skills"` sudah membuat Claude Code auto-discover semua subfolder di dalamnya
4. Update tabel "Isi" di README ini

## Validasi

Repo ini punya dua lapis validasi:

1. **`claude plugin validate .`** — validasi bawaan Claude Code, cek manifest `plugin.json` sesuai spesifikasi resmi.
2. **`scripts/validate_skills.py`** — script tambahan yang mengecek tiap `SKILL.md`: frontmatter ada (`name` + `description`), nama di frontmatter konsisten dengan nama foldernya, folder pakai kebab-case, dan body panduan tidak kosong. Otomatis jalan lewat **GitHub Actions** (lihat badge di atas) setiap ada push atau pull request — kalau ada skill yang nggak valid, check-nya bakal merah.

Jalankan manual di lokal:

```bash
python3 scripts/validate_skills.py
```
