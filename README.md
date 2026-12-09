<div align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=18&duration=3000&pause=1000&color=FFFFFF&center=true&vCenter=true&width=600&lines=Orion+—+Dashboard+Analisis+Dan+Manajemen+Inventori+UMKM" alt="Typing SVG" />
</div>

---

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** A

**Tim:** Orion

**Perguruan Tinggi:** Universitas Riau

**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek

Pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di sektor ritel maupun F&B sering menghadapi kendala pencatatan persediaan yang terpisah antara transaksi kasir, pemesanan barang ke pemasok, dan kondisi stok fisik di gudang. Ketidaksinkronan ini kerap memicu kehabisan stok mendadak, selisih pencatatan arus kas, hingga beban biaya operasional yang tinggi apabila harus berlangganan sistem ERP atau POS berbasis *cloud server*.

**Orion** hadir sebagai solusi aplikasi web *Single Page Application* (SPA) berbasis *offline-first* yang dirancang khusus untuk pemilik usaha (*owner*). Aplikasi ini menyatukan Dashboard Analisis Real-Time, Katalog Produk, Kasir Penjualan (POS), Purchase Order (PO) dengan fitur *Smart Restock*, Monitoring Stok, Audit *Stock Opname*, Log Arus Kas, serta **Orion Asisten AI** dalam satu antarmuka terpadu yang cepat, responsif, dan tanpa biaya operasional server.

## 2. Kategori Studi Kasus

Pilih **satu** kategori yang sesuai:

- **A. Business & Enterprise Digitalization:** digitalisasi proses bisnis, produk, transaksi, dan persediaan.
- **B. Organizational Management & Governance:** pengajuan layanan, persetujuan, dan pemantauan administrasi organisasi.
- **C. Collaborative Digital Enterprise Platform:** manajemen proyek, kolaborasi, pembagian tugas, dan ringkasan aktivitas.

**Kategori terpilih:** **A. Business & Enterprise Digitalization** — Aplikasi Orion secara langsung mendigitalisasi siklus operasional inti bisnis ritel dan F&B, mulai dari pengelolaan katalog produk, pencatatan transaksi kasir penjualan (POS), pengadaan barang ke supplier (Purchase Order), pemantauan batas aman persediaan gudang, hingga audit fisik (*stock opname*) dan pelaporan arus kas secara terintegrasi.

## 3. Fitur Utama

| No. | Fitur | Peran pengguna | Keterangan |
| --- | --- | --- | --- |
| 1 | Navigasi SPA Multi-Modul | Owner | Perpindahan instan antar-7 halaman utama (Dashboard, Produk, Penjualan, Pembelian, Stok, Riwayat Transaksi, Stock Opname) melalui sidebar kolapsibel (`Ctrl+B`), *bottom navigation* mobile, dan *mobile drawer*. |
| 2 | Pencarian Global & Penyaringan Cepat | Owner | Pencarian lintas modul dengan pintasan papan ketik (`Ctrl/Cmd + F`), filter kategori/status/channel, serta kartu KPI interaktif yang berfungsi sebagai tombol filter sekali klik. |
| 3 | Dashboard Analisis Real-Time | Owner | Visualisasi KPI bisnis dinamis, grafik tren barang masuk vs retur (6 & 12 bulan) dengan kartu detail interaktif, segmen pembeli, donat ulasan pelanggan, performa channel, serta *heatmap* jam ramai transaksi. |
| 4 | Kasir Penjualan (POS) & Invoice | Owner | Pencatatan transaksi penjualan multi-channel dan multi-metode bayar dengan pemotongan stok gudang otomatis, pelunasan tagihan tempo, pembatalan dengan pengembalian stok otomatis, serta salin struk digital. |
| 5 | Pembelian (PO) & Smart Restock | Owner | Pengelolaan Purchase Order ke supplier, fitur *Isi Otomatis Stok Menipis*, pelacakan pengiriman, dan penambahan stok gudang otomatis saat barang dikonfirmasi *Diterima*. |
| 6 | Monitoring Stok & Stock Opname | Owner | Pemantauan status stok (*Perlu Restock*, *Ideal*, *Berlebih*) dengan tombol *Isi Ideal Semua*, serta lembar kerja audit fisik *Stock Opname* untuk mencocokkan stok sistem dengan fisik lapangan dan menerbitkan Berita Acara. |
| 7 | Riwayat Transaksi & Arus Kas | Owner | Buku besar terpadu yang merekam pemasukan penjualan, pengeluaran PO, serta pencatatan mutasi operasional manual lengkap dengan grafik perbandingan arus kas. |
| 8 | Orion Asisten AI & Utilitas Data | Owner | Asisten interaktif untuk mengecek stok kritis, ringkasan omzet, dan menyusun draf penagihan WhatsApp; pengalih bahasa ID/EN; serta Backup/Restore JSON dan Export CSV. |

## 4. Teknologi yang Digunakan

- **Teknologi frontend:** HTML5, CSS3 (tipografi *Plus Jakarta Sans*), Bootstrap 5.3.3, Bootstrap Icons 1.11.3, Vanilla JavaScript (ES6+ Modular Architecture), dan Chart.js 4.4.3 untuk visualisasi grafik interaktif.
- **Sumber data:** Dataset awal simulasi bisnis (`js/data.js`) yang dikelola secara dinamis dan persisten pada sisi klien melalui Web Storage API (`localStorage`), dilengkapi fitur Backup/Restore file JSON dan Export CSV.
- **Hosting:** Vercel (`https://orion-website-ku.vercel.app/`).

## 5. Alur Pengguna

1. **Pemantauan Performa Bisnis (Dashboard):** Owner membuka halaman utama untuk memantau ringkasan KPI pelanggan, transaksi, kunjungan, dan produk terjual. Owner dapat mengeklik batang grafik *Tren Pertumbuhan* untuk melihat rincian masuk vs retur per bulan, mengganti periode waktu, atau memeriksa tabel performa channel dan jam ramai transaksi.
2. **Transaksi Kasir & Pembaruan Stok Otomatis (Penjualan):** Owner membuka menu **Penjualan**, mengeklik **Buat Penjualan**, mengisi data pelanggan, channel, metode pembayaran, serta memilih produk ke keranjang. Saat disimpan, sistem otomatis memotong stok produk di gudang, memperbarui grafik omzet, dan mencatat pemasukan pada **Riwayat Transaksi**.
3. **Pengadaan Barang & Restock Otomatis (Pembelian):** Saat peringatan stok menipis muncul di notifikasi maupun banner halaman, Owner membuka menu **Pembelian**, mengeklik **Buat PO Baru**, menggunakan tombol **Isi Otomatis Stok Menipis**, lalu menerbitkan PO. Ketika barang tiba dan Owner mengeklik **Terima & +Stok**, jumlah stok gudang otomatis bertambah sesuai kuantitas PO.
4. **Audit Fisik & Konsultasi AI (Stock Opname & Orion Asisten):** Owner mencocokkan angka stok fisik pada menu **Stock Opname** dan menyimpan Berita Acara penyesuaian stok. Owner juga dapat mengeklik tombol mengambang **Tanya Orion** kapan saja untuk menanyakan stok kritis, ringkasan omzet, atau membuat draf pesan penagihan WhatsApp.
   
## 6. Menjalankan Karya

Aplikasi ini dibangun menggunakan arsitektur *client-side* murni tanpa proses *build* sehingga dapat langsung dijalankan baik secara daring maupun lokal:

1. **Akses Langsung (Online):** Buka tautan deploy [https://orion-website-ku.vercel.app/](https://orion-website-ku.vercel.app/) melalui browser modern (Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari).
2. **Menjalankan Secara Lokal:**
   - Clone atau unduh repositori ini:
     ```bash
     git clone [https://github.com/agungsyhig-UR/orion-inventory-dashboard.git](https://github.com/agungsyhig-UR/orion-inventory-dashboard.git)
     ```
   - Buka berkas `index.html` langsung di browser, atau jalankan server lokal statis seperti ekstensi **Live Server** di Visual Studio Code maupun perintah `npx serve .` (Node.js v18+ opsional).

## 7. Pengujian Fungsional

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- |
| Buka menu utama | Halaman tujuan tampil | Seluruh 7 halaman SPA (Dashboard, Produk, Penjualan, Pembelian, Stok, Riwayat Transaksi, Stock Opname) tampil instan tanpa *reload* halaman dan tanpa galat konsol. | Lulus |
| Coba fitur utama | Hasil sesuai tugas pengguna | Pembuatan transaksi penjualan otomatis memotong stok dan menambah omzet; penerimaan PO otomatis menambah stok; simpan *Stock Opname* menyinkronkan stok fisik; fitur Backup/Restore JSON & Export CSV berjalan normal. | Lulus |
| Navigasi papan ketik | Fokus dapat diikuti | Pintasan `Ctrl/Cmd + F` memfokuskan kolom pencarian global, `Ctrl + B` membuka/menutup sidebar, serta tombol navigasi dan modal dapat diakses berurutan dengan tombol `Tab` dan `Enter`. | Lulus |
| Tampilan mobile | Antarmuka responsif | Pada layar ponsel, sidebar beralih otomatis menjadi *bottom navigation bar* dan *offcanvas drawer*, tabel dapat digeser horizontal, serta grafik analitik tertata dalam *carousel* responsif. | Lulus |

## 8. Tautan Karya

- **Website yang sudah di-deploy:** https://orion-website-ku.vercel.app/
- **Repository source code:** https://github.com/agungsyhig-UR/orion-inventory-dashboard
- **Video demo (maksimal 3 menit):** https://youtu.be/FYGLmaHfREs?si=blpZ4H9fQuziD9_4
- **Dokumen ringkasan PDF (3 sampai 5 halaman):** https://docs.google.com/document/d/11VDDFKxgkQBFsFzQklXyz_IVE77tf83bOCMA6vPDDsY/edit?usp=sharing

Pastikan seluruh tautan dapat diakses oleh dewan juri selama penjurian.

## 9. Akun Demonstrasi untuk Juri

Aplikasi Orion dirancang dengan arsitektur *offline-first* akses langsung tanpa halaman *login* (*authentication wall*), sehingga dewan juri dapat langsung menguji seluruh modul dan fitur begitu membuka tautan website. Apabila ingin mengembalikan data simulasi ke kondisi awal setelah pengujian, dewan juri dapat mengeklik menu profil **Agung S (Owner)** di pojok kanan atas lalu memilih **Reset Data ke Semula**.

## 10. Tim Pengembang

- **Agung Syahro Nauli** — Frontend Developer
- **Agung Denata** — Frontend Developer

## 11. Lisensi dan Atribusi

- **Lisensi Karya:** Proyek ini dilisensikan di bawah **MIT License**.
- **Atribusi Library & Aset Pihak Ketiga:**
  - [Bootstrap 5.3.3](https://getbootstrap.com/) (MIT License) — Sistem grid responsif, komponen modal, dropdown, dan utilitas tata letak.
  - [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) (MIT License) — Pustaka ikon antarmuka pengguna.
  - [Chart.js 4.4.3](https://www.chartjs.org/) (MIT License) — Pustaka visualisasi grafik batang, garis, dan donat interaktif.
  - [Google Fonts — Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (SIL Open Font License) — Tipografi utama antarmuka.
  - Seluruh aset visual identitas aplikasi (`assets/Logo.png`, `assets/Avatar.png`, `assets/icon.png`) dibuat khusus untuk pengembangan aplikasi Orion.

---

**AXIS 2026**  
*Where Innovation Meets Web Technology.*
