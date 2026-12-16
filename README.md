# Antarala — antarala.co.id

Website statis Antarala. Isinya dibangun dari `content/` jadi HTML siap tayang di `public/`.

- `content/artikel.json` — artikel Opini & Feature (urutan = urutan di website; 3 teratas jadi sorotan beranda)
- `content/berita/<slug>.json` — satu file per update/berita (urut otomatis berdasarkan tanggal + jam)
- `content/taksonomi.json` — cadangan topik/tag/judulSeo per slug; dipakai build kalau data dari editor belum punya field itu
- `static/` — CSS, logo, favicon, foto cover (`static/assets/img/cover-<slug>.jpg`), `.htaccess`, `brief.html`, `kol.html`
- `tools/gen.js` — generator halaman (dipakai juga oleh Antarala Editor; kalau diubah, salin juga ke file `gen.js` di artifact editor)
- `tools/build.mjs` — build: `node tools/build.mjs` (butuh Node 18+ dan Python 3 + Pillow untuk cover otomatis & WebP)
- `public/` — hasil build, ini yang disalin ke cPanel
- `deploy.sh` — dijalankan Cron Job cPanel tiap 15 menit: `git pull` lalu salin `public/` ke folder subdomain

## Field konten (SEO)
Selain field lama (slug, judul, ringkas, penulis, kategori, isi, referensi, dst.):
- `topik`: `musik` | `konser` | `film` | `kultur` (berita sepak bola masuk `kultur`) (default musik) → halaman `topik/<topik>.html`
- `tag`: teks dipisah koma, mis. `"Hindia, Lafa Pratomo, Rilisan Baru"` → halaman `tag/<slug>.html`. Tag yang punya ≥2 tulisan diindeks Google dan otomatis ditautkan dari isi artikel.
- `judulSeo`: judul pendek ±60 karakter untuk Google (opsional)
- `faq`: array `[[pertanyaan, jawaban], ...]` (opsional) → bagian "Pertanyaan yang sering ditanyakan" + schema FAQPage. Pakai di artikel SEO.
- `sorot`: `true` = tampil di slider beranda (boleh juga untuk Update). Maks 4, yang terbaru di depan; slot sisanya diisi 4 artikel teratas dari urutan editor. Di editor: centang "Tampilkan di slider beranda".
- `poin`: array 2–3 kalimat "Intinya" di atas artikel (opsional; bagus untuk Google & asisten AI)

## Halaman yang dibuat otomatis
Beranda, `update.html`, `opini.html`, `feature.html` (12 per halaman), `topik/*`, `tag/*`, `penulis/*`, artikel, `tentang.html`, `pedoman.html`, `kontak.html`, `cari.html` + `search.json`, `404.html`, `sitemap.xml`, `news-sitemap.xml`, `feed.xml`, `robots.txt`, `llms.txt`.

## Domain
Domain utama: https://antarala.co.id (addon domain di cPanel, folder yang sama dengan antarala.futurinc.co.id). Alamat lama antarala.futurinc.co.id dialihkan 301 ke domain baru lewat `static/.htaccess`. `SITE` di `tools/gen.js` (dan gen.js di editor) harus selalu https://antarala.co.id/.

Berita harian ditulis otomatis oleh Claude tiap pagi, di-build, lalu di-push ke repo ini.

## Artikel SEO harian
`content/rencana-seo.json` berisi rencana artikel SEO (kata kunci, sudut, jadwal, status). Tugas harian menerbitkan 3 update berita + 2 artikel SEO per hari. Artikel SEO disimpan seperti berita (`content/berita/<slug>.json` + database editor `berita/<slug>`) dengan `kategori: "Feature"` dan `penulis: "Redaksi Antarala"`, 600–1000 kata, wajib `judulSeo`, `poin`, `tag`, `topik`, dan 3–5 `faq`. Aturan lengkap ada di skill `antarala-seo-konten`.

## Edisi English (/en/)

- Terjemahan disimpan di `content/en/<slug>.json` (slug sama dengan versi Indonesia). Field: `slug`, `dari` (nilai `diperbarui`/`tanggal` versi Indonesia yang diterjemahkan), `judul`, `judulSeo` (45–60 karakter), `ringkas` (110–160), `alt`, `poin`, `faq` (kalau versi Indonesia punya), `isi` (struktur sama persis dengan versi Indonesia).
- `tools/build.mjs` membaca folder ini dan `gen.js` membuat `/en/` (beranda, update, opinion, feature, topic/*, tag/*, author/*, artikel/*, about, feed.xml) lengkap dengan `hreflang` id/en/x-default, tombol EN/ID di header, sitemap dengan `xhtml:link`, dan news-sitemap bahasa `en`. Cover otomatis versi English dibuat sebagai `cover-en-<slug>.jpg`.
- Link internal di isi tetap ditulis `/artikel/<slug>.html`; untuk halaman English otomatis diarahkan ke `/en/artikel/<slug>.html` kalau terjemahannya ada.
- Build memberi peringatan `EN belum ada terjemahan` / `EN perlu diperbarui` kalau ada tulisan Indonesia yang belum/lebih baru dari terjemahannya.
- Judul lagu tetap bahasa asli dalam “...”, judul album/film tetap dalam `<i>...</i>`. Jangan pernah menulis lirik.
- Pratinjau Antarala Editor tidak menampilkan versi English (editor memanggil build tanpa `opts.en`).


## Agenda terdekat (beranda)
`content/agenda.json` berisi daftar acara (konser/festival) yang tanggal dan venue-nya sudah resmi dan sudah punya artikel di situs. Field: `mulai` (YYYY-MM-DD), `selesai` (opsional), `nama`, `venue`, `slug` (artikel yang ditautkan), `label`/`label_en` (opsional, untuk tanggal tidak berurutan, mis. "26, 27 & 29 Des"). Beranda menampilkan 5 acara terdekat yang belum lewat (dihitung saat build, WIB) di kotak "Agenda terdekat" / "Upcoming events".

## Kalender film (beranda, topik Film, artikel film)
`content/film.json` berisi film yang tanggal tayangnya sudah resmi dan sudah dibahas di situs. Field: `mulai` (tanggal tayang, YYYY-MM-DD), `nama` (judul film), `info` (baris kecil: sutradara/rumah produksi/genre), `info_en` (opsional, kalau `info` perlu diterjemahkan), `slug` (artikel paling lengkap soal film itu, wajib ada). Beranda menampilkan 5 film terdekat yang belum tayang ("Film tayang terdekat" / "Upcoming films"), halaman topik Film menampilkan 8 ("Kalender film"), dan setiap artikel bertopik film atau yang slug-nya ada di kalender menampilkan 6 film terdekat di bawah isi (film dari artikel itu sendiri ditandai, tanpa tautan). Build memperingatkan `Film: slug tidak ada` kalau slug salah. Film yang tanggal tayangnya sudah lewat otomatis hilang dari kotak.

## Tombol WhatsApp (semua halaman)
`static/assets/wa.js` membuat tombol WhatsApp mengambang dan jendela perkenalan (layanan, klien, tautan Futurinc) sebelum lanjut ke chat. Nomor (`NO`), layanan (`svc`), dan klien (`KLIEN`) diubah di file itu, versi Indonesia dan English. Dipasang lewat `tools/gen.js` (tidak di pratinjau editor) dan `static/brief.html`.

`static/brief.html` = formulir inquiry singkat (nama, artis/brand, WhatsApp, email, kebutuhan, cerita). Terkirim ke Google Sheet brief yang lama lewat Apps Script; kebutuhan masuk kolom `medium` dan `campaign`, cerita masuk `catatan`, `rilisan` diisi "Inquiry website". Script itu juga mengirim email notifikasi ke antarala@futurinc.co.id dan essammes@gmail.com.
