# Anatomi karakter

## Hierarki
```
chibi (rotasi, lompat)
├── legs
└── hips (y = hip)
    ├── torso (scale W, ty, W) → inner (y = -0.55) → baju, lengan
    └── head (scale h, y = 1.05*ty + 0.76*h)
```
Kepala sengaja di luar `torso` supaya tidak ikut melar.

## Tubuh dasar
- Fungsi `tubuhKaki(g)` dan grup `arms` di inti. Lutut di `lututY()` = (hip + .13) / 2, siku di y -0.3 pada grup lengan. Skill aksi menekuk di titik yang sama.
- Radius tubuh harus lebih kecil dari baju: paha ≤ .17, lengan ≤ .14, badan ≤ .38.
- Lengan baju dipasang lewat `swap('lengan0' | 'lengan1')`; kaki dan celana lewat `swap('kaki')`.

## Proporsi
| Umur | hip | ty | w | h | mata |
|---|---|---|---|---|---|
| Anak | 0.55 | 1 | 1 | 1 | 1 |
| Remaja | 0.95 | 1.22 | 1.02 | 0.8 | 0.9 |
| Dewasa | 1.3 | 1.45 | 1.1 | 0.7 | 0.78 |
| Lansia | 1.15 | 1.35 | 1.14 | 0.7 | 0.7 |

Laki-laki: `W = w * 1.12`, lengan sedikit lebih panjang, mata × 0.9, rona pipi hanya untuk anak.

## Koordinat
- Kepala: bola radius 1 di titik nol, wajah menghadap +z. Tempel detail wajah dengan `onHead(x, y, jarak)` (jarak ≈ 1.00–1.02).
- Lapisan radius: kulit 1.00 < rambut 1.05–1.09 < kerudung 1.09 < topi 1.15.
- Badan (koordinat `inner`): pinggul y 0.55, bahu ≈ 1.52, leher 1.6.

## Resep
- **Rambut / kerudung:** `shell(radius, bukaan, miring, ...)` = bola berlubang bundar di depan. Tepi atas dahi ≈ `bukaan - miring` radian: kecilkan untuk menurunkan poni.
- **Kerudung:** `hood()` + `cape(panjang, lebar)`. Jubah mulai di y -0.62 (kepala) supaya menyambung dengan tudung. Variasi didapat dari panjang jubah plus lilitan (`tube`) atau ujung segitiga (kerucut 4 sisi yang dipipihkan).
- **Rambut panjang:** silinder terbuka di sisi belakang. **Kepang:** deretan bola mengecil, digeser selang-seling. **Keriting:** bola tersebar spiral emas, area wajah dilewati.
- **Baju:** `LatheGeometry` dari profil `[radius, y]`. Baju panjang menghitung ujung bawah dari `hip` supaya tetap sampai mata kaki di semua umur.
- **Celana:** kaki memakai material `pants` (laki-laki atau atasan pendek); selain itu warna kulit.
- **Kacamata:** ada di skill `threejs-character-aksesoris`; inti hanya menyediakan `glasses` kosong dan penanda KACAMATA.
- **Lansia:** alis putih dan garis senyum, plus warna rambut abu-abu di preset.

## Rambut pria: sistem helai
- Koordinat `[azimut, elevasi, radius]`; azimut 0 = depan.
- `scalp(g, r)`: lapisan dasar mengikuti garis rambut (dahi, cambang, belakang telinga, tengkuk). Jangan pakai `shell()` untuk rambut pendek: dari samping turun sampai rahang.
- `lock(g, titik, tebal)`: tabung yang meruncing ke ujung. Ini yang memberi bentuk layer dan helai.
- `fan(g, {front, side, back, sweep, lift, thick, mess, wave, flare})`: helai menyebar dari ubun-ubun. Model baru biasanya cukup mengubah parameternya.
- Saat bertopi (`hatOn`), bagian helai di atas elevasi 0.55 dibuang supaya tidak tembus.
- Telinga hanya ditampilkan untuk laki-laki.

## Rambut perempuan, lansia, dan hijab
- Kamus per kelompok: `femaleHair`, `maleHair`, `kakekHair`, `nenekHair`, `hijab`. `allowed()` menentukan yang tampil menurut gender dan umur.
- Blok bangun: `bangs()` poni, `curtain()` rambut jatuh (`len, wave, flare`), `bun()`, `tail()`, `curls()`, `bow()`. Model baru = kombinasi blok ini.
- `strand()` menerima titik bebas untuk helai yang menjuntai di bawah kepala.
- Hijab = `hood()` + `chin()` lilitan dagu + `cape()`.
- Lansia memakai warna uban.

## Batasan yang diketahui
- Lengan tidak punya siku, kaki belum bisa berjalan.
- Baju lebar bisa ditembus lengan saat melambai.
- Kerudung tidak ikut simulasi kain.
