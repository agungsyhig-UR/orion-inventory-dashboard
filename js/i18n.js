const OrionI18n = {
  currentLang: 'ID',
  observer: null,
  textState: new WeakMap(),
  attrState: new WeakMap(),
  ATTRS: ['placeholder', 'title', 'aria-label', 'data-prompt', 'data-bs-original-title'],

  DICT: {
    // ===== TITLE, SIDEBAR, NAVIGASI & DRAWER =====
    'Orion — Dashboard & Manajemen Inventori': 'Orion — Dashboard & Inventory Management',
    'Orion Menu': 'Orion Menu',
    'MENU UTAMA': 'MAIN MENU',
    'OPERASIONAL': 'OPERATIONS',
    'OPERASIONAL & AUDIT': 'OPERATIONS & AUDIT',
    'Produk': 'Products',
    'Penjualan': 'Sales',
    'Pembelian': 'Purchasing',
    'Stok': 'Inventory',
    'Riwayat Transaksi': 'Transaction History',
    'Arus Kas': 'Cash Flow',
    'Audit Fisik': 'Physical Audit',
    'Navigasi Lengkap & Operasional': 'Full Navigation & Operations',
    'Semua data tersimpan otomatis di perangkat Anda.': 'All data is automatically saved on your device.',
    'Tutup / Buka Sidebar (Ctrl+B)': 'Close / Open Sidebar (Ctrl+B)',
    'Toggle Sidebar': 'Toggle Sidebar',
    'Navigasi Bawah HP': 'Mobile Bottom Navigation',
    'Menu Lainnya': 'More Menu',
    'Buka Menu Lainnya': 'Open More Menu',

    // ===== TOPBAR, PESAN, NOTIFIKASI, BAHASA & AKUN =====
    'Cari produk, transaksi, channel...': 'Search products, transactions, channels...',
    'Hapus pencarian': 'Clear search',
    'Cari': 'Search',
    'Tombol Cari': 'Search button',
    'Pesan': 'Messages',
    'Pesan & Koordinasi': 'Messages & Coordination',
    'Tandai dibaca': 'Mark all read',
    'Tandai Dibaca': 'Mark all read',
    'Semua pesan sudah dibaca': 'All messages read',
    'Tanya Orion Asisten untuk Tindak Lanjut': 'Ask Orion Assistant for Follow-Up',
    'Notifikasi': 'Notifications',
    'Notifikasi Sistem': 'System Notifications',
    'Memantau stok & transaksi': 'Monitoring stock & transactions',
    'Bersihkan titik': 'Clear dot',
    'Lihat Semua Log & Riwayat Transaksi': 'View All Logs & Transaction History',
    'Pilih Bahasa': 'Choose Language',
    'Akun & Pengaturan Data': 'Account & Data Settings',
    'CADANGKAN & PULIHKAN DATA': 'BACKUP & RESTORE DATA',
    'Backup Data (JSON)': 'Backup Data (JSON)',
    'Unduh salinan seluruh data toko': 'Download a copy of all store data',
    'Restore Data (JSON)': 'Restore Data (JSON)',
    'Pulihkan data dari file backup': 'Restore data from a backup file',
    'PENGATURAN SISTEM': 'SYSTEM SETTINGS',
    'Reset Data ke Semula': 'Reset Data to Default',
    'Hapus perubahan & muat data awal': 'Clear changes & load initial data',
    'Detail Notifikasi': 'Notification Details',
    'Koordinasi Operasional': 'Operations Coordination',
    'Tulis balasan pesan...': 'Write a reply...',
    'Lihat Data': 'View Data',
    'Buka Halaman': 'Open Page',

    // ===== DASHBOARD ANALISIS =====
    'Dashboard Analisis': 'Analytics Dashboard',
    'Pantau performa penjualan, pergerakan stok, dan tren transaksi bisnis Anda dalam satu layar.':
      'Monitor sales performance, inventory movement, and business transaction trends in one screen.',
    'Total Pelanggan': 'Total Customers',
    'Total Transaksi': 'Total Transactions',
    'Total Kunjungan': 'Total Visits',
    'Produk Terjual': 'Products Sold',
    'dari bulan lalu': 'from last month',
    'Tren Pertumbuhan': 'Growth Trend',
    'Klik batang bulan untuk detail': 'Click a monthly bar for details',
    '6 Bulan': '6 Months',
    '12 Bulan': '12 Months',
    'Masuk': 'Inflow',
    'Retur': 'Returns',
    'Segmen Pembeli': 'Buyer Segments',
    'Minggu Ini': 'This Week',
    'Bulan Ini': 'This Month',
    'Bulan Lalu': 'Last Month',
    'Ulasan Pelanggan': 'Customer Reviews',
    'Animasi Ulang Grafik': 'Replay Chart Animation',
    'Ulasan Positif': 'Positive Reviews',
    'Ulasan Netral': 'Neutral Reviews',
    'Ulasan Negatif': 'Negative Reviews',
    'Performa Channel Penjualan': 'Sales Channel Performance',
    'Pelanggan': 'Customers',
    'Transaksi': 'Transactions',
    'Jangkauan': 'Reach',
    'Pertumbuhan': 'Growth',
    'Jam Ramai Transaksi': 'Peak Transaction Hours',
    'Hari Ini': 'Today',
    'Kemarin': 'Yesterday',
    'Besok': 'Tomorrow',

    // ===== KATALOG PRODUK & MODAL PRODUK =====
    'Katalog Produk': 'Product Catalog',
    'Kelola daftar produk, foto, harga jual, dan stok dengan tampilan List atau Card.':
      'Manage product lists, photos, selling prices, and stock in List or Card view.',
    'Cari nama / SKU...': 'Search name / SKU...',
    'Cari Produk': 'Search Products',
    'Semua Kategori': 'All Categories',
    'Minuman': 'Beverages',
    'Makanan': 'Food',
    'Alat Seduh': 'Brewing Gear',
    'Pilih Tampilan Produk': 'Choose Product View',
    'Tampilan List': 'List View',
    'Tampilan Kotak Card': 'Card Grid View',
    'Tambah Produk': 'Add Product',
    'Tambah Produk Baru': 'Add New Product',
    'Edit Produk': 'Edit Product',
    'Lengkapi foto, nama, harga & detail produk': 'Fill in product photo, name, price & details',
    'Foto Produk': 'Product Photo',
    '(Opsional)': '(Optional)',
    'Otomatis dikompresi agar ringan & tersimpan.': 'Automatically compressed to keep storage light.',
    'Nama Produk *': 'Product Name *',
    'Contoh: Es Kopi Susu Aren 1L': 'e.g., Iced Palm Sugar Latte 1L',
    'Kode SKU *': 'SKU Code *',
    'Kode SKU ini sudah dipakai produk lain!': 'This SKU code is already used by another product!',
    'Kategori': 'Category',
    'Harga Jual': 'Selling Price',
    'Harga Jual (Rp) *': 'Selling Price (Rp) *',
    'Stok Awal *': 'Initial Stock *',
    'Catatan / Varian': 'Notes / Variant',
    'Contoh: Kemasan botol kaca / Medium Roast': 'e.g., Glass bottle packaging / Medium Roast',
    'Simpan Produk': 'Save Product',
    'Perbarui Produk': 'Update Product',
    'Status & Aksi': 'Status & Actions',
    'Stok Aman': 'In Stock',
    'Stok Menipis': 'Low Stock',
    'Stok Habis': 'Out of Stock',

    // ===== PENJUALAN & KASIR POS =====
    'Data & Kasir Penjualan': 'Sales Data & POS',
    'Catat transaksi penjualan, pantau status pembayaran, dan potong stok gudang secara otomatis.':
      'Record sales transactions, track payment status, and deduct warehouse stock automatically.',
    'Cari no. invoice / pelanggan...': 'Search invoice no. / customer...',
    'Cari Penjualan': 'Search Sales',
    'Unduh Laporan Penjualan CSV': 'Download Sales Report CSV',
    'Buat Penjualan': 'Create Sale',
    '+ Buat Penjualan': '+ Create Sale',
    'Omzet Lunas Hari Ini': 'Paid Revenue Today',
    'Invoice Lunas': 'Paid Invoices',
    'Menunggu Bayar': 'Awaiting Payment',
    'Menunggu': 'Pending',
    'Lunas': 'Paid',
    'Diretur': 'Returned',
    'Daftar Invoice Penjualan': 'Sales Invoice List',
    'Klik baris invoice untuk melihat struk, lunasi tagihan, atau batalkan pesanan':
      'Click an invoice row to view receipt, settle payment, or cancel order',
    'Semua Status': 'All Statuses',
    'Semua Channel': 'All Channels',
    'No. Invoice': 'Invoice No.',
    'Pelanggan & Waktu': 'Customer & Time',
    'Item Dibeli': 'Items Purchased',
    'Channel & Metode': 'Channel & Method',
    'Aksi': 'Actions',
    'Lunasi': 'Settle',
    'Analitik Penjualan': 'Sales Analytics',
    'Grafik Omzet Penjualan': 'Sales Revenue Chart',
    'Otomatis terbarui saat transaksi lunas': 'Automatically updates when sales are paid',
    '7 Hari Terakhir': 'Last 7 Days',
    'Per Channel': 'By Channel',
    'Performa Item & Pembayaran': 'Item & Payment Performance',
    'Berdasarkan volume transaksi tercatat': 'Based on recorded transaction volume',
    'Produk Terlaris': 'Top Products',
    'Metode Bayar': 'Payment Methods',
    'Grafik Sebelumnya': 'Previous Chart',
    'Grafik Berikutnya': 'Next Chart',
    'Grafik 1': 'Chart 1',
    'Grafik 2': 'Chart 2',
    'Belum ada data': 'No data yet',
    'Tidak ada data penjualan pada filter ini. Klik': 'No sales data for this filter. Click',
    'untuk mencatat transaksi baru.': 'to record a new transaction.',
    'Klik untuk menampilkan semua transaksi': 'Click to show all transactions',
    'Klik untuk menyaring invoice Lunas': 'Click to filter paid invoices',
    'Klik untuk menyaring invoice yang belum dibayar': 'Click to filter unpaid invoices',
    'Lihat Struk': 'View Receipt',
    'Tandai Lunas': 'Mark as Paid',
    'Omzet Lunas (Rp)': 'Paid Revenue (Rp)',
    'Unit Terjual (pcs)': 'Units Sold (pcs)',
    'Tempo / Pending': 'Term / Pending',
    'Transfer Bank': 'Bank Transfer',
    'Kasir Offline': 'Offline Cashier',
    'Pelanggan Umum': 'Walk-in Customer',
    'Ya': 'Yes',
    'Tidak': 'No',

    // ===== PEMBELIAN & PURCHASE ORDER =====
    'Pembelian & Restock Supplier': 'Purchasing & Supplier Restock',
    'Kelola Purchase Order (PO), lacak pengiriman pemasok, dan tambah stok gudang otomatis saat barang tiba.':
      'Manage Purchase Orders (PO), track supplier deliveries, and add stock automatically upon arrival.',
    'Cari no. PO / supplier...': 'Search PO no. / supplier...',
    'Cari PO': 'Search PO',
    'Unduh Laporan Pembelian CSV': 'Download Purchasing Report CSV',
    'Buat PO Baru': 'Create New PO',
    'Total Belanja PO': 'Total PO Spend',
    'Dalam Perjalanan': 'In Transit',
    'Sudah Diterima': 'Received',
    'Diterima': 'Received',
    'Diproses': 'Processing',
    'Dibatalkan': 'Cancelled',
    'Tagihan Tempo': 'Payable / Due',
    'Rekomendasi Restock Otomatis': 'Auto Restock Recommendation',
    'Ditemukan produk dengan stok menipis yang siap dibuatkan PO.': 'Low-stock products found and ready for a PO.',
    'Buat PO Produk Menipis': 'Create PO for Low Stock',
    'Daftar Purchase Order (PO)': 'Purchase Order (PO) List',
    'Klik baris PO untuk melihat rincian, konfirmasi barang tiba, atau salin ke supplier':
      'Click a PO row to view details, confirm arrival, or copy to supplier',
    'Semua Status PO': 'All PO Statuses',
    'Semua Pembayaran': 'All Payments',
    'Belum Lunas / Tempo': 'Unpaid / Term',
    'Belum Lunas': 'Unpaid',
    'Supplier & ETA': 'Supplier & ETA',
    'Item Restock': 'Restock Items',
    'Total Tagihan': 'Total Bill',
    'Total Tagihan PO': 'Total PO Bill',
    'Pembayaran': 'Payment',
    'Status Pengiriman': 'Shipping Status',
    'Terima': 'Receive',
    'Kirim': 'Ship',
    'Analitik Pembelian & Supplier': 'Purchasing & Supplier Analytics',
    'Tren Pengeluaran Pembelian': 'Purchasing Spend Trend',
    'Total nilai PO berdasarkan tanggal transaksi': 'Total PO value by transaction date',
    'PO Terbaru': 'Recent POs',
    'Per Status PO': 'By PO Status',
    'Alokasi Belanja Supplier': 'Supplier Spend Allocation',
    'Pemasok dengan kontribusi stok terbesar': 'Suppliers with largest stock contribution',
    'Per Supplier': 'By Supplier',
    'Status Tagihan': 'Billing Status',
    'Tampilkan semua PO': 'Show all POs',
    'Filter PO yang sedang dikirim': 'Filter POs in transit',
    'Filter PO yang sudah masuk gudang': 'Filter POs received at warehouse',
    'Filter tagihan supplier belum lunas': 'Filter unpaid supplier bills',
    'Lihat Detail PO': 'View PO Details',
    'Konfirmasi barang tiba & tambah stok': 'Confirm arrival & add stock',
    'Stok menipis pada': 'Low stock on',
    '. Siap dibuatkan PO otomatis.': '. Ready to create an automatic PO.',

    // ===== STOK & INVENTORI =====
    'Monitoring & Estimasi Stok': 'Stock Monitoring & Valuation',
    'Klik kartu ringkasan untuk menyaring cepat atau ubah jumlah stok secara langsung.':
      'Click summary cards to filter quickly or adjust stock quantities directly.',
    'Cari produk / SKU...': 'Search product / SKU...',
    'Cari Stok': 'Search Stock',
    'Mode Tampilan Stok': 'Stock View Mode',
    'Tampilan Tabel Padat': 'Compact Table View',
    'Tampilan Kartu Ringkas': 'Compact Card View',
    'Perlu Restock': 'Needs Restock',
    'Stok Ideal': 'Ideal Stock',
    'Stok Berlebih': 'Overstock',
    'Berlebih': 'Overstock',
    'Pas': 'Exact',
    'Total Unit Fisik': 'Total Physical Units',
    'Di bawah batas aman': 'Below safety threshold',
    'Estimasi Nilai Aset Stok': 'Estimated Stock Asset Value',
    'Berdasarkan harga jual katalog': 'Based on catalog selling price',
    'Prioritas Restock': 'Restock Priority',
    'Produk menipis yang perlu segera ditambah': 'Low-stock products needing immediate restock',
    'Isi Ideal Semua': 'Fill All to Ideal',
    'Kapasitas Stok': 'Stock Capacity',
    'Perkiraan Ideal (14 Hari)': 'Ideal Estimate (14 Days)',
    'Ubah Stok Cepat': 'Quick Stock Edit',
    'Tampilkan semua stok': 'Show all stock',
    'Klik untuk melihat produk yang perlu restock': 'Click to view products needing restock',
    'Klik untuk melihat produk dengan stok aman': 'Click to view products in safe stock',
    'Set ke stok ideal': 'Set to ideal stock',

    // ===== RIWAYAT TRANSAKSI & ARUS KAS =====
    'Riwayat Transaksi & Arus Kas': 'Transaction History & Cash Flow',
    'Log terpadu seluruh pemasukan penjualan, pengeluaran PO supplier, dan biaya operasional.':
      'Unified log of all sales income, supplier PO expenses, and operational costs.',
    'Cari ID, pelanggan, supplier...': 'Search ID, customer, supplier...',
    'Cari Riwayat': 'Search History',
    'Unduh Buku Besar CSV': 'Download Ledger CSV',
    'Catat Mutasi': 'Record Entry',
    'Total Pemasukan': 'Total Income',
    'Total Pengeluaran': 'Total Expenses',
    'Selisih Arus Kas': 'Net Cash Flow',
    'Log Mutasi Transaksi': 'Transaction Mutation Log',
    'Otomatis tersinkron dari Penjualan & Pembelian • Klik baris untuk bukti audit':
      'Auto-synced from Sales & Purchasing • Click a row for audit proof',
    'Otomatis tersinkron dari Penjualan & Pembelian': 'Auto-synced from Sales & Purchasing',
    'Klik baris untuk bukti audit': 'Click a row for audit proof',
    'Semua Jenis': 'All Types',
    'Penjualan (POS)': 'Sales (POS)',
    'Pembelian (PO)': 'Purchasing (PO)',
    'Pembelian PO': 'PO Purchase',
    'Operasional / Manual': 'Operational / Manual',
    'Operasional': 'Operational',
    'Lunas / Selesai': 'Paid / Completed',
    'Menunggu / Tempo': 'Pending / Term',
    'Semua Metode': 'All Methods',
    'Tunai / Cash': 'Cash',
    'Tunai': 'Cash',
    'ID & Waktu': 'ID & Time',
    'Jenis & Pihak': 'Type & Party',
    'Keterangan': 'Description',
    'Metode': 'Method',
    'Nominal': 'Amount',
    'Bukti': 'Receipt',
    'Analitik Arus Kas & Metode': 'Cash Flow & Method Analytics',
    'Perbandingan Pemasukan & Pengeluaran': 'Income vs Expense Comparison',
    'Akumulasi arus kas masuk vs keluar': 'Accumulated cash inflow vs outflow',
    'Masuk vs Keluar': 'Inflow vs Outflow',
    'Per Kategori': 'By Category',
    'Proporsi Metode Pembayaran': 'Payment Method Share',
    'Persentase frekuensi penggunaan metode': 'Payment method usage frequency percentage',
    'Status Lunas vs Tempo': 'Paid vs Term Status',
    'Pemasukan Lunas': 'Paid Income',
    'Pengeluaran Lunas': 'Paid Expenses',
    'Total Nominal (Rp)': 'Total Amount (Rp)',
    'PLN & Internet Toko': 'Store Electricity & Internet',
    'Pembayaran listrik & Wi-Fi operasional bulanan': 'Monthly electricity & Wi-Fi payment',
    'Tampilkan transaksi masuk': 'Show incoming transactions',
    'Tampilkan transaksi keluar': 'Show outgoing transactions',
    'Tampilkan semua mutasi': 'Show all entries',
    'Tampilkan transaksi tempo / belum lunas': 'Show term / unpaid transactions',
    'Lihat Bukti Audit': 'View Audit Proof',

    // ===== STOCK OPNAME & BERITA ACARA =====
    'Stock Opname & Audit Fisik': 'Stock Opname & Physical Audit',
    'Cocokkan jumlah stok fisik gudang dengan catatan sistem Orion dan simpan berita acara penyesuaian.':
      'Reconcile physical warehouse stock counts with Orion system records and save adjustment reports.',
    'Cari Produk Opname': 'Search Opname Products',
    'Unduh Laporan Stock Opname CSV': 'Download Stock Opname Report CSV',
    'Samakan semua stok fisik dengan stok sistem': 'Match all physical stock to system stock',
    'Simpan Opname': 'Save Opname',
    'Simpan & Sesuaikan': 'Save & Adjust',
    'Total SKU Diaudit': 'Total Audited SKUs',
    'Stok Sesuai': 'Matched Stock',
    'Terdapat Selisih': 'Discrepancies Found',
    'Nilai Selisih Aset': 'Discrepancy Asset Value',
    'Belum ada opname tersimpan': 'No saved opname yet',
    'Lembar Kerja Stock Opname': 'Stock Opname Worksheet',
    'Ubah angka': 'Edit the',
    'sesuai hitungan gudang, lalu klik': 'figures to match the warehouse count, then click',
    'untuk memperbarui stok': 'to update stock',
    'Semua Hasil Hitung': 'All Count Results',
    'Ada Selisih (!= 0)': 'Has Variance (!= 0)',
    'Selisih Kurang (-)': 'Shortage (-)',
    'Selisih Lebih (+)': 'Surplus (+)',
    'Stok Sesuai (0)': 'Matched Stock (0)',
    'Produk & SKU': 'Product & SKU',
    'Stok Sistem': 'System Stock',
    'Stok Fisik': 'Physical Stock',
    'Selisih': 'Variance',
    'Nilai Selisih': 'Variance Value',
    'Catatan / Penyebab': 'Notes / Cause',
    'Riwayat Berita Acara Stock Opname': 'Stock Opname Report History',
    'Catatan audit stok yang telah disinkronkan ke inventori Orion':
      'Stock audit records synced to Orion inventory',
    'Berita Acara Stock Opname': 'Stock Opname Report',
    'Salin Laporan': 'Copy Report',
    'No. Audit & Waktu': 'Audit No. & Time',
    'Petugas': 'Officer',
    'SKU Diaudit': 'Audited SKUs',
    'Penyesuaian': 'Adjustments',
    'Dampak Nilai': 'Value Impact',
    'Total Dampak Nilai': 'Total Value Impact',
    'Detail': 'Details',
    'Konfirmasi Penyesuaian Stok': 'Confirm Stock Adjustment',
    'Cek ulang ringkasan selisih sebelum diterapkan': 'Review the variance summary before applying',
    'Stok sistem bakal langsung diperbarui dan otomatis tercatat di Riwayat Berita Acara.':
      'System stock will be updated immediately and logged in the Report History.',
    'Ya, Sesuaikan Stok': 'Yes, Adjust Stock',
    'Tampilkan semua produk': 'Show all products',
    'Filter produk dengan stok sesuai': 'Filter matched products',
    'Filter produk yang memiliki selisih': 'Filter products with variance',
    'Estimasi nilai selisih aset': 'Estimated asset value variance',

    // ===== ORION ASISTEN AI & MODAL BACKUP/RESTORE/RESET =====
    'Tanya Orion': 'Ask Orion',
    'Orion Asisten AI': 'Orion AI Assistant',
    'Orion Asisten': 'Orion Assistant',
    'Tanya Orion Asisten': 'Ask Orion Assistant',
    'Tanya Orion AI': 'Ask Orion AI',
    'AI Aktif': 'AI Active',
    'Mode Lokal': 'Local Mode',
    'Cek stok, omzet & insight tanpa pindah halaman': 'Check stock, revenue & insights without switching pages',
    'Ketik pertanyaan ke Orion...': 'Ask Orion anything...',
    'Halo! Saya': 'Hello! I am',
    '. Saya sudah terhubung dengan data stok, kasir, PO, dan stock opname toko Anda. Silakan tanya apa saja atau pilih pintasan di bawah:':
      ". I am connected to your store's stock, POS, PO, and stock opname data. Ask anything or pick a shortcut below:",
    'Cek stok menipis': 'Check low stock',
    'Omzet & tagihan': 'Revenue & bills',
    'Draf tagih WA': 'WA billing draft',
    'Status opname & PO': 'Opname & PO status',
    'Cek stok produk yang menipis dan saran restock-nya': 'Check low stock products and suggest restocking',
    'Ringkasan penjualan hari ini dan invoice yang belum dibayar': "Summarize today's sales and unpaid invoices",
    'Buatkan draf pesan WhatsApp untuk menagih invoice yang menunggu bayar':
      'Draft a WhatsApp billing message for invoices awaiting payment',
    'Cek status stock opname dan PO yang sedang berjalan': 'Check stock opname status and ongoing POs',
    'Pintasan cepat Orion': 'Orion quick shortcuts',
    'Salin jawaban': 'Copy answer',
    'Salin Draf': 'Copy Draft',
    'Draf Pesan': 'Message Draft',
    'Pulihkan Data Backup': 'Restore Backup Data',
    'Konfirmasi impor file cadangan JSON': 'Confirm JSON backup import',
    'Informasi File Backup': 'Backup File Information',
    'Nama File:': 'File Name:',
    'Waktu Backup:': 'Backup Time:',
    'Jumlah Data:': 'Data Count:',
    'Data saat ini di browser akan digantikan dengan isi file backup di atas, lalu halaman akan dimuat ulang otomatis.':
      'Current browser data will be replaced with the backup above, then the page will reload automatically.',
    'Perhatian': 'Warning',
    'Kembalikan seluruh data ke pengaturan awal': 'Return all data to the initial settings',
    'Seluruh perubahan produk, penjualan, PO pembelian, stok, dan riwayat audit di browser ini akan dihapus permanen.':
      'All product, sales, purchase order, stock, and audit history changes in this browser will be permanently deleted.',
    'Disarankan mengunduh': 'It is recommended to download',
    'terlebih dahulu sebelum melakukan reset.': 'before resetting.',
    'Penyimpanan Lokal (LocalStorage)': 'Local Storage',
    'Tidak tercatat': 'Not recorded',
    'Batal': 'Cancel',
    'Tutup': 'Close',
    'Simpan': 'Save',
    'Pulihkan Sekarang': 'Restore Now',
    'Reset Sekarang': 'Reset Now',

    // ===== PENGIRIMAN, KURIR, JARAK, ONGKIR & STATUS ANTAR =====
    'Pengiriman': 'Delivery',
    'Pengiriman & Peta': 'Delivery & Map',
    'Pengiriman & Peta Riau': 'Delivery & Riau Map',
    'Pengiriman & Kurir': 'Delivery & Courier',
    'Pengiriman Lokal': 'Local Delivery',
    'Pengiriman Instan': 'Instant Delivery',
    'Pengiriman Reguler': 'Regular Delivery',
    'Pengiriman Same Day': 'Same-Day Delivery',
    'Pengiriman Luar Kota': 'Out-of-Town Delivery',
    'Pengiriman Aktif': 'Active Deliveries',
    'Monitoring Pengiriman': 'Delivery Monitoring',
    'Pelacakan Pengiriman': 'Delivery Tracking',
    'Daftar Pengiriman': 'Delivery List',
    'Antrean Pengiriman': 'Delivery Queue',
    'Riwayat Pengiriman': 'Delivery History',
    'Ringkasan Pengiriman': 'Delivery Summary',
    'Total Pengiriman': 'Total Deliveries',
    'Belum Ada Pengiriman': 'No Deliveries Yet',
    'Metode Pengiriman': 'Delivery Method',
    'Opsi Pengiriman': 'Delivery Options',
    'Jenis Pengiriman': 'Delivery Type',
    'Status Antar': 'Delivery Status',
    'Detail Pengiriman': 'Delivery Details',
    'Info Pengiriman': 'Delivery Info',
    'Atur Pengiriman': 'Set Delivery',
    'Ubah Pengiriman': 'Edit Delivery',
    'Aktifkan Pengiriman': 'Enable Delivery',
    'Perlu Diantar': 'Needs Delivery',
    'Antar ke Alamat': 'Deliver to Address',
    'Kirim ke Alamat': 'Ship to Address',
    'Kirim ke Pelanggan': 'Deliver to Customer',
    'Diantar Kurir': 'Delivered by Courier',
    'Kurir Toko': 'Store Courier',
    'Kurir Instan': 'Instant Courier',
    'Kurir Ekspedisi': 'Express Courier',
    'Kurir Online': 'Online Courier',
    'Kurir': 'Courier',
    'Nama Kurir': 'Courier Name',
    'No. HP Kurir': 'Courier Phone',
    'Catatan Kurir': 'Courier Notes',
    'Ambil di Toko': 'Store Pickup',
    'Ambil Sendiri': 'Self Pickup',
    'Ambil di Tempat': 'In-Store Pickup',
    'Pickup di Toko': 'Store Pickup',
    'Pick-up Toko': 'Store Pickup',
    'Penerima': 'Recipient',
    'Nama Penerima': 'Recipient Name',
    'No. HP Penerima': 'Recipient Phone',
    'No. Telepon': 'Phone Number',
    'No. WhatsApp': 'WhatsApp Number',
    'Nomor Resi': 'Tracking No.',
    'No. Resi': 'Tracking No.',
    'Resi': 'Tracking No.',
    'Catatan Pengiriman': 'Delivery Notes',
    'Bukti Pengiriman': 'Delivery Proof',
    'Foto Bukti': 'Proof Photo',
    'Bisa COD': 'COD Available',
    'Bayar di Tempat': 'Cash on Delivery',
    'Jarak': 'Distance',
    'Jarak Pengiriman': 'Delivery Distance',
    'Jarak Tempuh': 'Travel Distance',
    'Jarak dari Toko': 'Distance from Store',
    'Jarak Estimasi': 'Estimated Distance',
    'Estimasi Jarak': 'Estimated Distance',
    'Estimasi Waktu': 'Estimated Time',
    'Estimasi Tiba': 'Estimated Arrival',
    'Estimasi Pengiriman': 'Estimated Delivery',
    'Estimasi Antar': 'Estimated Delivery',
    'Estimasi Ongkir': 'Estimated Shipping Fee',
    'Target Tiba': 'Target Arrival',
    'Hitung Jarak': 'Calculate Distance',
    'Hitung Ongkir': 'Calculate Shipping',
    'Ongkir': 'Shipping Fee',
    'Ongkos Kirim': 'Shipping Fee',
    'Biaya Kirim': 'Shipping Cost',
    'Biaya Pengiriman': 'Delivery Fee',
    'Tarif Ongkir': 'Shipping Rate',
    'Gratis Ongkir': 'Free Shipping',
    'Rute': 'Route',
    'Rute Maps': 'Maps Route',
    'Rute Pengiriman': 'Delivery Route',
    'Rute Kurir': 'Courier Route',
    'Rute Terdekat': 'Nearest Route',
    'Rute Perjalanan': 'Travel Route',
    'Tampilkan Rute': 'Show Route',
    'Sembunyikan Rute': 'Hide Route',
    'Garis Rute': 'Route Line',
    'Salin Rute': 'Copy Route',
    'Salin Rute Maps': 'Copy Maps Route',
    'Salin Link Maps': 'Copy Maps Link',
    'Buka Rute Maps': 'Open Maps Route',
    'Buka Google Maps': 'Open in Google Maps',
    'Lihat Rute': 'View Route',
    'Lihat Rute di Google Maps': 'View Route in Google Maps',
    'Menunggu Kurir': 'Awaiting Courier',
    'Menunggu Pengiriman': 'Awaiting Dispatch',
    'Menunggu Diantar': 'Awaiting Delivery',
    'Menunggu Diambil': 'Awaiting Pickup',
    'Siap Diantar': 'Ready for Delivery',
    'Siap Dikirim': 'Ready to Ship',
    'Siap Diambil': 'Ready for Pickup',
    'Status: Dikemas': 'Status: Packing',
    'Status: Dalam Perjalanan': 'Status: In Transit',
    'Status: Terkirim': 'Status: Delivered',
    'Status: Dibatalkan': 'Status: Cancelled',
    'Sedang Dikemas': 'Packing',
    'Dikemas': 'Packing',
    'Sedang Diantar': 'Out for Delivery',
    'Sedang Dikirim': 'In Transit',
    'Dalam Pengiriman': 'Out for Delivery',
    'Terkirim': 'Delivered',
    'Sudah Terkirim': 'Delivered',
    'Sudah Diambil': 'Picked Up',
    'Selesai Diantar': 'Delivery Completed',
    'Gagal Kirim': 'Delivery Failed',
    'Kirim Sekarang': 'Dispatch Now',
    'Berangkat Antar': 'Out for Delivery',
    'Tandai Dikemas': 'Mark as Packing',
    'Tandai Dikirim': 'Mark as In Transit',
    'Tandai Terkirim': 'Mark as Delivered',
    'Tandai Selesai': 'Mark as Completed',
    'Pesanan Aktif': 'Active Orders',
    'Semua Pengiriman': 'All Deliveries',
    'Filter Pengiriman': 'Filter Deliveries',
    'Dalam Jangkauan': 'Within Delivery Area',
    'Di Luar Jangkauan': 'Out of Delivery Area',
    'Radius Pengiriman': 'Delivery Radius',

    // ===== PETA (LEAFLET), TITIK LOKASI, PIN, GPS & KOORDINAT =====
    'Peta': 'Map',
    'Peta Lokasi': 'Location Map',
    'Peta Pengiriman': 'Delivery Map',
    'Peta Pengiriman Riau': 'Riau Delivery Map',
    'Peta Pengiriman Pekanbaru': 'Pekanbaru Delivery Map',
    'Peta Interaktif': 'Interactive Map',
    'Peta Rute': 'Route Map',
    'Tampilkan Peta': 'Show Map',
    'Sembunyikan Peta': 'Hide Map',
    'Pusatkan Peta': 'Center Map',
    'Pusatkan ke Toko': 'Center on Store',
    'Lihat di Peta': 'View on Map',
    'Buka di Peta': 'Open on Map',
    'Perbesar': 'Zoom In',
    'Perkecil': 'Zoom Out',
    'Perbesar Peta': 'Zoom In Map',
    'Perkecil Peta': 'Zoom Out Map',
    'Layar Penuh': 'Fullscreen',
    'Keluar Layar Penuh': 'Exit Fullscreen',
    'Memuat peta...': 'Loading map...',
    'Mencari lokasi...': 'Searching location...',
    'Titik': 'Pin',
    'Titik Lokasi': 'Location Pin',
    'Titik Lokasi Toko': 'Store Location Pin',
    'Titik Lokasi Pelanggan': 'Customer Location Pin',
    'Titik Lokasi Pengiriman': 'Delivery Location Pin',
    'Titik Lokasi Tujuan': 'Destination Location Pin',
    'Titik Lokasi Asal': 'Origin Location Pin',
    'Titik Lokasi Penjemputan': 'Pickup Location Pin',
    'Titik Lokasi Antar': 'Drop-off Location Pin',
    'Titik Lokasi Dipilih': 'Selected Location Pin',
    'Titik Lokasi Terpilih': 'Selected Location Pin',
    'Titik Lokasi Belum Dipilih': 'Location Pin Not Selected',
    'Titik Lokasi Belum Diatur': 'Location Pin Not Set',
    'Pilih Titik Lokasi': 'Select Location Pin',
    'Pilih Titik Lokasi di Peta': 'Pick Location Pin on Map',
    'Tentukan Titik Lokasi': 'Set Location Pin',
    'Atur Titik Lokasi': 'Set Location Pin',
    'Ubah Titik Lokasi': 'Change Location Pin',
    'Geser Titik Lokasi': 'Drag Location Pin',
    'Kunci Titik Lokasi': 'Lock Location Pin',
    'Simpan Titik Lokasi': 'Save Location Pin',
    'Reset Titik Lokasi': 'Reset Location Pin',
    'Hapus Titik Lokasi': 'Clear Location Pin',
    'Titik Toko': 'Store Pin',
    'Titik Toko Utama': 'Main Store Pin',
    'Titik Asal': 'Origin Point',
    'Titik Tujuan': 'Destination Point',
    'Titik Jemput': 'Pickup Point',
    'Titik Antar': 'Drop-off Point',
    'Titik Awal': 'Starting Point',
    'Titik Akhir': 'End Point',
    'Titik Pelanggan': 'Customer Pin',
    'Titik Pengiriman': 'Delivery Pin',
    'Titik Koordinat': 'Coordinates',
    'Pin Lokasi': 'Location Pin',
    'Pin Toko': 'Store Pin',
    'Pin Pelanggan': 'Customer Pin',
    'Pin Tujuan': 'Destination Pin',
    'Geser pin': 'Drag pin',
    'Geser pin untuk menyesuaikan posisi': 'Drag the pin to adjust the position',
    'Klik peta untuk memindahkan pin': 'Click the map to move the pin',
    'Klik peta atau geser pin ke lokasi pelanggan': 'Click the map or drag the pin to the customer location',
    'Klik pada peta untuk menentukan titik lokasi toko': 'Click the map to set the store location pin',
    'Klik pada peta untuk menentukan lokasi pengiriman': 'Click the map to set the delivery location',
    'Klik peta untuk memilih lokasi': 'Click the map to select a location',
    'Klik titik pada peta': 'Click a point on the map',
    'Titik berada di luar wilayah Riau': 'Pin is outside the Riau area',
    'Lokasi': 'Location',
    'Lokasi Toko': 'Store Location',
    'Lokasi Toko (Pusat)': 'Store Location (Main)',
    'Lokasi Toko Utama': 'Main Store Location',
    'Lokasi Pelanggan': 'Customer Location',
    'Lokasi Pengiriman': 'Delivery Location',
    'Lokasi Tujuan': 'Destination Location',
    'Lokasi Asal': 'Origin Location',
    'Lokasi Pick-up': 'Pickup Location',
    'Lokasi Pickup': 'Pickup Location',
    'Lokasi Penjemputan': 'Pickup Location',
    'Lokasi Saat Ini': 'Current Location',
    'Lokasi Saya': 'My Location',
    'Lokasi Terpilih': 'Selected Location',
    'Lokasi Dipilih': 'Selected Location',
    'Lokasi Belum Diatur': 'Location Not Set',
    'Lokasi Belum Dipilih': 'Location Not Selected',
    'Atur Lokasi Toko': 'Set Store Location',
    'Ubah Lokasi Toko': 'Change Store Location',
    'Gunakan Lokasi Saat Ini': 'Use Current Location',
    'Gunakan GPS': 'Use GPS',
    'Gunakan GPS Saya': 'Use My GPS',
    'Aktifkan GPS': 'Enable GPS',
    'Ambil Lokasi GPS': 'Get GPS Location',
    'Set Lokasi Toko': 'Set Store Location',
    'Set ke Pusat Pekanbaru': 'Set to Central Pekanbaru',
    'Cari Lokasi': 'Search Location',
    'Cari lokasi...': 'Search location...',
    'Cari Titik': 'Search Pin',
    'Cari Alamat': 'Search Address',
    'Cari alamat...': 'Search address...',
    'Cari alamat atau nama jalan...': 'Search address or street name...',
    'Cari nama jalan atau area...': 'Search street name or area...',
    'Cari Kota / Kecamatan': 'Search City / District',
    'Cari area Riau (contoh: Panam, Rumbai, Dumai, Siak)...':
      'Search a Riau area (e.g. Panam, Rumbai, Dumai, Siak)...',
    'Lompat ke kota/kabupaten di Riau': 'Jump to a city/regency in Riau',
    'Pilih Kota / Wilayah': 'Select City / Region',
    'Pilih Kecamatan': 'Select District',
    'Koordinat': 'Coordinates',
    'Koordinat GPS': 'GPS Coordinates',
    'Koordinat Toko': 'Store Coordinates',
    'Koordinat Tujuan': 'Destination Coordinates',
    'Koordinat Pelanggan': 'Customer Coordinates',
    'Koordinat Lokasi': 'Location Coordinates',
    'Salin Koordinat': 'Copy Coordinates',
    'Latitude': 'Latitude',
    'Longitude': 'Longitude',
    'Garis Lintang': 'Latitude',
    'Garis Bujur': 'Longitude',
    'Akurasi GPS': 'GPS Accuracy',
    'Toko Orion': 'Orion Store',
    'Gudang Utama': 'Main Warehouse',
    'Gudang Pusat': 'Central Warehouse',
    'Cabang Utama': 'Main Branch',
    'Cabang': 'Branch',
    'Pusat': 'Central',

    // ===== ALAMAT, JALAN & PATOKAN =====
    'Alamat': 'Address',
    'Alamat Lengkap': 'Full Address',
    'Alamat Pengiriman': 'Delivery Address',
    'Alamat Tujuan': 'Destination Address',
    'Alamat Pelanggan': 'Customer Address',
    'Alamat Toko': 'Store Address',
    'Alamat Jalan': 'Street Address',
    'Alamat Penerima': 'Recipient Address',
    'Detail Alamat': 'Address Details',
    'Catatan Alamat': 'Address Notes',
    'Salin Alamat': 'Copy Address',
    'Alamat lengkap / patokan rumah di Riau...': 'Full address / house landmark in Riau...',
    'Alamat lengkap / patokan rumah...': 'Full address / house landmark...',
    'Masukkan alamat lengkap...': 'Enter full address...',
    'Patokan': 'Landmark',
    'Patokan Lokasi': 'Location Landmark',
    'Patokan Rumah': 'House Landmark',
    'Patokan / Catatan Kurir': 'Landmark / Courier Notes',
    'Contoh: Depan minimarket / pagar hitam': 'e.g., Across from convenience store / black gate',
    'Jalan': 'Street',
    'Nama Jalan': 'Street Name',
    'Akses Jalan': 'Road Access',
    'Rute Jalan': 'Road Route',
    'Jalan Raya': 'Main Road',
    'Jalan Utama': 'Main Street',
    'Jalan Protokol': 'Main Avenue',
    'Jalan Lintas': 'Cross Highway',
    'Jalan Tol': 'Toll Road',
    'Jalan Lingkar': 'Ring Road',
    'Jalan Setapak': 'Footpath',
    'Jalan Besar': 'Main Road',
    'Gang': 'Alley',
    'Lorong': 'Lane',
    'Komplek': 'Complex',
    'Kompleks': 'Complex',
    'Perumahan': 'Housing Estate',
    'Ruko': 'Shophouse',
    'Blok': 'Block',
    'Nomor Rumah': 'House No.',
    'Lantai': 'Floor',
    'Simpang': 'Junction',
    'Simpang Jalan': 'Road Junction',
    'Persimpangan': 'Intersection',
    'Perempatan': 'Crossroads',
    'Bundaran': 'Roundabout',
    'Jembatan': 'Bridge',
    'Pasar': 'Market',
    'Depan': 'In front of',
    'Samping': 'Next to',
    'Belakang': 'Behind',
    'Seberang': 'Across from',
    'Dekat': 'Near',
    'Kecamatan': 'District',
    'Kelurahan': 'Sub-district',
    'Desa': 'Village',
    'Kota': 'City',
    'Kabupaten': 'Regency',
    'Provinsi': 'Province',
    'Kode Pos': 'Postal Code',
    'Wilayah': 'Region',
    'Area': 'Area',
    'Zona': 'Zone',
    'Zona Pengiriman': 'Delivery Zone',

    // ===== PEKANBARU PUSAT, WILAYAH PEKANBARU & RIAU =====
    'Pekanbaru Pusat': 'Central Pekanbaru',
    'Pusat Pekanbaru': 'Central Pekanbaru',
    'Pusat Kota Pekanbaru': 'Downtown Pekanbaru',
    'Pusat Kota': 'City Center',
    'Pusat Toko': 'Store Hub',
    'Pusat Distribusi': 'Distribution Center',
    'Pekanbaru Kota': 'Pekanbaru City',
    'Kota Pekanbaru': 'Pekanbaru City',
    'Pekanbaru Utara': 'North Pekanbaru',
    'Pekanbaru Selatan': 'South Pekanbaru',
    'Pekanbaru Timur': 'East Pekanbaru',
    'Pekanbaru Barat': 'West Pekanbaru',
    'Rumbai Barat': 'West Rumbai',
    'Rumbai Timur': 'East Rumbai',
    'Pekanbaru & Sekitarnya': 'Pekanbaru & Surroundings',
    'Area Pekanbaru': 'Pekanbaru Area',
    'Wilayah Pekanbaru': 'Pekanbaru Region',
    'Area Riau': 'Riau Area',
    'Wilayah Riau': 'Riau Region',
    'Seluruh Riau': 'All Riau',
    'Riau Daratan': 'Mainland Riau',
    'Provinsi Riau': 'Riau Province',
    'Dalam Kota': 'Within City',
    'Luar Kota': 'Out of Town',
    'Semua Area': 'All Areas',
    'Semua Kota': 'All Cities',
    'Semua Wilayah': 'All Regions',
    'Kota Dumai': 'Dumai City',
    'Kabupaten Kampar': 'Kampar Regency',
    'Kab. Kampar': 'Kampar Regency',
    'Kabupaten Pelalawan': 'Pelalawan Regency',
    'Kab. Pelalawan': 'Pelalawan Regency',
    'Kabupaten Siak': 'Siak Regency',
    'Kab. Siak': 'Siak Regency',
    'Kabupaten Bengkalis': 'Bengkalis Regency',
    'Kab. Bengkalis': 'Bengkalis Regency',
    'Kabupaten Rokan Hulu': 'Rokan Hulu Regency',
    'Kab. Rokan Hulu': 'Rokan Hulu Regency',
    'Kabupaten Rokan Hilir': 'Rokan Hilir Regency',
    'Kab. Rokan Hilir': 'Rokan Hilir Regency',
    'Kabupaten Indragiri Hulu': 'Indragiri Hulu Regency',
    'Kab. Indragiri Hulu': 'Indragiri Hulu Regency',
    'Kabupaten Indragiri Hilir': 'Indragiri Hilir Regency',
    'Kab. Indragiri Hilir': 'Indragiri Hilir Regency',
    'Kabupaten Kuantan Singingi': 'Kuantan Singingi Regency',
    'Kab. Kuantan Singingi': 'Kuantan Singingi Regency',
    'Kabupaten Kepulauan Meranti': 'Meranti Islands Regency',
    'Kab. Kepulauan Meranti': 'Meranti Islands Regency',
    'Kepulauan Meranti': 'Meranti Islands',
    'Utara': 'North',
    'Selatan': 'South',
    'Timur': 'East',
    'Barat': 'West',

    // ===== HARI, TOAST, ERROR, A11Y & LABEL EKSPOR =====
    'Sen': 'Mon',
    'Sel': 'Tue',
    'Rab': 'Wed',
    'Kam': 'Thu',
    'Jum': 'Fri',
    'Sab': 'Sat',
    'Min': 'Sun',
    'Baru saja': 'Just now',
    'Jumlah beli': 'Purchase quantity',
    'Jumlah item': 'Item quantity',
    'Kurangi jumlah': 'Decrease quantity',
    'Tambah jumlah': 'Increase quantity',
    'Hapus item': 'Remove item',
    'Grafik Ulasan Pelanggan diperbarui!': 'Customer review chart refreshed!',
    'Data ulasan pelanggan berhasil diperbarui.': 'Customer review data updated.',
    'Laporan CSV Orion berhasil diunduh!': 'Orion CSV report downloaded!',
    'Link laporan Orion berhasil disalin!': 'Orion report link copied!',
    'Laporan Pembelian CSV berhasil diunduh!': 'Purchasing CSV report downloaded!',
    'Riwayat Transaksi CSV berhasil diunduh!': 'Transaction history CSV downloaded!',
    'Ketik nama produk, SKU, transaksi, atau channel.': 'Type a product name, SKU, transaction, or channel.',
    'File backup kosong, tidak ada data untuk dipulihkan.': 'The backup file is empty, nothing to restore.',
    'Gagal membaca file: pastikan file berformat JSON backup Orion.': 'Could not read the file: make sure it is an Orion JSON backup.',
    'Format file JSON tidak valid.': 'Invalid JSON file format.',
    'Data berhasil dipulihkan! Memuat ulang aplikasi...': 'Data restored! Reloading the app...',
    'Data berhasil direset ke semula! Memuat ulang...': 'Data reset! Reloading...',
    'Gagal menyimpan perubahan status PO.': 'Failed to save the PO status.',
    'Gagal menyimpan perubahan status pembayaran.': 'Failed to save the payment status.',
    'Penyimpanan browser penuh.': 'Browser storage is full.',
    'Browser tidak mendukung GPS.': 'This browser does not support GPS.',
    'Mencari koordinat GPS perangkat...': 'Getting device GPS coordinates...',
    'Izin GPS ditolak. Gunakan tombol "Lokasi Toko" lalu klik di peta.':
      'GPS permission denied. Use the "Store Location" button, then click the map.',
    'Titik lokasi toko diperbarui & jarak dihitung ulang!': 'Store location pin updated & distances recalculated!',
    'Titik lokasi berhasil disimpan!': 'Location pin saved!',
    'Titik lokasi berhasil diperbarui!': 'Location pin updated!',
    'Titik lokasi berhasil direset!': 'Location pin reset!',
    'Alamat berhasil disalin!': 'Address copied!',
    'Koordinat berhasil disalin!': 'Coordinates copied!',
    'Lokasi ditemukan! Geser pin jika perlu penyesuaian.': 'Location found! Drag the pin if needed.',
    'Alamat tidak ditemukan di Riau. Klik langsung titiknya di peta.':
      'Address not found in Riau. Click the point on the map.',
    'Pencarian online dibatasi. Ketik nama kecamatan/kota Riau atau klik peta langsung.':
      'Online search is limited. Type a Riau district/city or click the map.',
    'ID Transaksi': 'Transaction ID',
    'Tanggal': 'Date',
    'Waktu': 'Time',
    'Jenis': 'Type',
    'Arah': 'Direction',
    'Pihak Terkait': 'Related Party',
    'Pihak': 'Party',
    'Status': 'Status',
    'Kepada': 'To',
    'Alasan': 'Reason',
    'Catatan': 'Notes',
    'Diskon': 'Discount',
    'MASUK': 'IN',
    'KELUAR': 'OUT',
    'Tidak dikembalikan ke rak jualan': 'Not returned to sellable shelf',
    'Dikembalikan ke gudang': 'Returned to warehouse',
    'Mohon konfirmasi ketersediaan & jadwal kirim. Terima kasih!':
      'Please confirm availability & delivery schedule. Thank you!',
    'No PO': 'PO No.',
    'No Invoice': 'Invoice No.',
    'Jumlah Item': 'Item Count',
    'Status Bayar': 'Payment Status',
    'Alasan / Catatan': 'Reason / Notes',
    'Tempo Net 14': 'Net 14 Term'
  },

  DYNAMIC_PATTERNS: [
    // Statistik, KPI & tabel
    [/^Pembayaran listrik & Wi-Fi operasional bulan ini$/i, "This month's electricity & Wi-Fi payment"],
    [/^Pembayaran listrik & Wi-Fi operasional bulan…$/i, 'Electricity & Wi-Fi payment for this month…'],
    [/^\*Total Tagihan: (.+?)\* \((.+) - (.+)\)$/, (m, total, method, status) => `*Total Bill: ${total}* (${OrionI18n.t(method)} - ${OrionI18n.t(status)})`],
    [/^\*Nominal: (.+)\*$/, '*Amount: $1*'],
    [/^Dari (\d+) transaksi lunas$/i, 'From $1 paid transactions'],
    [/^Total lunas (.+)$/i, 'Total paid $1'],
    [/^Rata-rata keranjang (.+)$/i, 'Average basket $1'],
    [/^Dari (\d+) Purchase Order aktif$/i, 'From $1 active Purchase Orders'],
    [/^Dari (\d+) Purchase Order$/i, 'From $1 Purchase Orders'],
    [/^Dari (\d+) SKU di katalog$/i, 'From $1 SKUs in catalog'],
    [/^Dari (\d+) SKU aktif$/i, 'From $1 active SKUs'],
    [/^(\d+) Invoice$/i, (m, n) => `${n} ${Number(n) === 1 ? 'Invoice' : 'Invoices'}`],
    [/^(\d+) diretur$/i, '$1 returned'],
    [/^Total tagihan (.+)$/i, 'Total due $1'],
    [/^Senilai (.+)$/i, 'Worth $1'],
    [/^(\d+) produk di bawah batas aman harian$/i, '$1 products below the daily safety level'],
    [/^(\d+) unit masuk stok$/i, '$1 units added to stock'],
    [/^(\d+) PO belum lunas$/i, '$1 unpaid POs'],
    [/^(\d+) transaksi masuk lunas$/i, '$1 paid incoming transactions'],
    [/^(\d+) transaksi keluar lunas$/i, '$1 paid outgoing transactions'],
    [/^(\d+) transaksi masuk$/i, '$1 incoming transactions'],
    [/^(\d+) transaksi keluar$/i, '$1 outgoing transactions'],
    [/^(\d+) transaksi belum lunas$/i, '$1 unpaid transactions'],
    [/^(\d+) transaksi tertunda$/i, '$1 pending transactions'],
    [/^([\d.,]+) transaksi(?= \(|$)/i, (m, n) => `${n} ${n === '1' ? 'transaction' : 'transactions'}`],
    [/^([\d.,]+) Transaksi$/, '$1 Transactions'],
    [/^([\d.,]+) pcs terjual$/i, '$1 pcs sold'],
    [/^Total (\d+) mutasi tercatat$/i, 'Total $1 entries recorded'],
    [/^(\d+) unit tercatat di sistem$/i, '$1 units recorded in system'],
    [/^(\d+)% akurasi stok$/i, '$1% stock accuracy'],
    [/^(\d+) unit selisih fisik$/i, '$1 units physical variance'],
    [/^(\d+) item tersimpan$/i, '$1 items saved'],
    [/^(\d+) item data$/i, '$1 data items'],
    [/^(\d+) pembaruan sistem aktif$/i, '$1 active system updates'],
    [/^(\d+) pesan belum dibaca$/i, '$1 unread messages'],
    [/^(\d+) produk menipis$/i, '$1 low-stock products'],
    [/^(.+) \+(\d+) lainnya$/i, '$1 +$2 more'],
    [/^Bersih (.+)$/i, 'Net $1'],
    [/^Retur ([\d.,]+%)$/i, 'Return $1'],
    [/^(\d+) menit lalu$/i, '$1 mins ago'],
    [/^(\d+) jam lalu$/i, '$1 hours ago'],
    [/^(\d+) hari lalu$/i, '$1 days ago'],

    // Toast & aksi
    [/^Backup berhasil diunduh \((\d+) item data\)\.$/i, 'Backup downloaded ($1 data items).'],
    [/^Purchase Order #(.+) berhasil diterbitkan!$/i, 'Purchase Order #$1 issued!'],
    [/^Tagihan #(.+) telah ditandai Lunas!$/i, 'Bill #$1 marked as paid!'],
    [/^Stok "(.+)" (?:sedang )?habis!$/i, 'Stock of "$1" is out!'],
    [/^Maksimal stok tersedia hanya (\d+) pcs\.$/i, 'Maximum available stock is $1 pcs.'],
    [/^Mutasi #(.+) berhasil dicatat ke riwayat!$/i, 'Entry #$1 recorded in history!'],
    [/^Catatan manual #(.+) telah dihapus\.$/i, 'Manual entry #$1 deleted.'],
    [/^Bukti transaksi #(.+) disalin!$/i, 'Transaction proof #$1 copied!'],
    [/^Menyaring hasil "(.+)" di halaman ini\.$/i, 'Filtering "$1" results on this page.'],
    [/^Mencari invoice "(.+)"$/i, 'Searching invoice "$1"'],
    [/^Mencari PO "(.+)"$/i, 'Searching PO "$1"'],
    [/^Mencari transaksi "(.+)"$/i, 'Searching transaction "$1"'],
    [/^Menampilkan channel "(.+)"$/i, 'Showing channel "$1"'],
    [/^Menampilkan hasil pencarian "(.+)"$/i, 'Showing search results for "$1"'],
    [/^Stok "(.+)" diperbarui menjadi (\d+) pcs$/i, 'Stock of "$1" updated to $2 pcs'],
    [/^(\d+) produk menipis berhasil diisi ke stok ideal!$/i, '$1 low-stock products filled to ideal stock!'],
    [/^\*STRUK ORION STORE — (.+)\*$/, '*ORION STORE RECEIPT — $1*'],
    [/^\*BUKTI TRANSAKSI ORION — (.+)\*$/, '*ORION TRANSACTION PROOF — $1*'],

    // Peta, titik lokasi, jarak, ongkir & pengiriman
    [/^Lokasi "(.+)" ditemukan\. Geser pin jika perlu\.$/i, 'Location "$1" found. Drag the pin if needed.'],
    [/^Status kirim (.+) diperbarui menjadi "(.+)"\.$/i, (m, inv, st) => `Delivery status of ${inv} updated to "${OrionI18n.t(st)}".`],
    [/^Link rute Google Maps (.+) disalin! Siap kirim ke kurir\.$/i, 'Google Maps route link for $1 copied! Ready to send to the courier.'],
    [/^Titik lokasi berhasil (disimpan|diperbarui|direset)!$/i, (m, act) => {
      const map = { disimpan: 'saved', diperbarui: 'updated', direset: 'reset' };
      return `Location pin ${map[act.toLowerCase()] || 'updated'}!`;
    }],
    [/^Lokasi Toko berhasil (disimpan|diperbarui)!$/i, (m, act) => `Store location ${act.toLowerCase() === 'disimpan' ? 'saved' : 'updated'}!`],
    [/^Pin (?:dipindah|berpindah) ke (.+)$/i, (m, loc) => `Pin moved to ${OrionI18n.t(loc)}`],
    [/^Titik lokasi di (.+)$/i, (m, loc) => `Location pin at ${OrionI18n.t(loc)}`],
    [/^([\d.,]+)\s*km dari toko$/i, '$1 km from store'],
    [/^Estimasi (?:±|~)?\s*(\d+)\s*-\s*(\d+)\s*menit$/i, 'ETA $1-$2 mins'],
    [/^Estimasi (?:±|~)?\s*([\d.,]+)\s*menit$/i, 'ETA ~$1 mins'],
    [/^Estimasi (?:±|~)?\s*([\d.,]+)\s*jam$/i, 'ETA ~$1 hrs'],
    [/^Estimasi (?:±|~)?\s*([\d.,]+)\s*hari$/i, 'ETA ~$1 days'],
    [/^±\s*([\d.,]+)\s*menit$/i, '~$1 mins'],
    [/^Radius\s*([\d.,]+)\s*km$/i, '$1 km radius'],
    [/^Di luar jangkauan\s*\((.+)\)$/i, 'Out of range ($1)'],
    [/^(\d+)\s*pengiriman aktif$/i, (m, n) => `${n} active ${Number(n) === 1 ? 'delivery' : 'deliveries'}`],
    [/^(\d+)\s*pesanan siap (?:kirim|diantar)$/i, (m, n) => `${n} ${Number(n) === 1 ? 'order' : 'orders'} ready to ship`],
    [/^(\d+)\s*pesanan dalam perjalanan$/i, (m, n) => `${n} ${Number(n) === 1 ? 'order' : 'orders'} in transit`],
    [/^(\d+)\s*pesanan terkirim$/i, (m, n) => `${n} delivered ${Number(n) === 1 ? 'order' : 'orders'}`],
    [/^(\d+)\s*titik lokasi$/i, (m, n) => `${n} location ${Number(n) === 1 ? 'pin' : 'pins'}`]
  ],

  ADDRESS_PATTERNS: [
    [/^(?:Jalan|Jl\.?)\s+Tol\s+(.+)$/i, '$1 Toll Road'],
    [/^(?:Jalan|Jl\.?)\s+Raya\s+(.+)$/i, '$1 Main Road'],
    [/^(?:Jalan|Jl\.?)\s+Lintas\s+(Timur|Barat|Utara|Selatan|Tengah)$/i, (m, dir) => `${OrionI18n.t(dir)} Cross Highway`],
    [/^(?:Jalan|Jl\.?)\s+Lintas\s+(.+)$/i, '$1 Cross Highway'],
    [/^(?:Jalan|Jl\.?)\s+Lingkar\s+(Timur|Barat|Utara|Selatan|Luar|Dalam)$/i, (m, dir) => {
      const map = { timur: 'East', barat: 'West', utara: 'North', selatan: 'South', luar: 'Outer', dalam: 'Inner' };
      return `${map[dir.toLowerCase()] || dir} Ring Road`;
    }],
    [/^(?:Jalan|Jl\.?)\s+Lingkar\s+(.+)$/i, '$1 Ring Road'],
    [/^(?:Jalan|Jl\.?)\s+Utama\s+(.+)$/i, '$1 Main Street'],
    [/^(?:Jalan|jl\.?|Jl\.?)\s+([A-Z][^,\n]*?)(\s+(?:No|Nomor)\.?\s*[^,\n]+)?$/, (m, name, no) => {
      const cleanNo = no ? no.replace(/Nomor/i, 'No.') : '';
      return `${name.trim()} St.${cleanNo}`;
    }],
    [/^(?:Gang|Gg\.?)\s+([A-Z][^,\n]*)$/, '$1 Alley'],
    [/^(?:Kec\.?|Kecamatan)\s+(.+)$/i, (m, name) => `${OrionI18n.t(name)} District`],
    [/^(?:Kel\.?|Kelurahan)\s+(.+)$/i, (m, name) => `${OrionI18n.t(name)} Sub-district`],
    [/^Desa\s+(.+)$/i, (m, name) => `${name.trim()} Village`],
    [/^(?:Kab\.?|Kabupaten)\s+(.+)$/i, (m, name) => `${OrionI18n.t(name)} Regency`],
    [/^Kota\s+([A-Z][^,\n]*)$/, (m, name) => `${name.trim()} City`],
    [/^(?:Prov\.?|Provinsi)\s+(.+)$/i, (m, name) => `${name.trim()} Province`],
    [/^Kode Pos\s+(\d{5})$/i, 'Postal Code $1'],
    [/^Km\.?\s*([\d.,]+)$/i, 'KM $1']
  ],

  init() {
    if (this.initialized) return;
    this.initialized = true;
    window.OrionI18n = this;
    this.currentLang = localStorage.getItem('orion_active_lang') || 'ID';

    this.hookCharts();
    this.hookExports();
    this.startObserver();

    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-option');
      if (!langBtn) return;
      this.setLanguage(langBtn.getAttribute('data-lang') || 'ID');
    });

    this.setLanguage(this.currentLang);
  },

  translateSegment(text) {
    if (Object.prototype.hasOwnProperty.call(this.DICT, text)) return this.DICT[text];

    for (const [regex, replacement] of this.DYNAMIC_PATTERNS) {
      if (regex.test(text)) return text.replace(regex, replacement);
    }

    for (const [regex, replacement] of this.ADDRESS_PATTERNS) {
      if (regex.test(text)) return text.replace(regex, replacement);
    }

    return null;
  },

  t(rawText) {
    if (!rawText || typeof rawText !== 'string') return rawText;
    const text = rawText.replace(/\s+/g, ' ').trim();
    if (!text) return rawText;

    const direct = this.translateSegment(text);
    if (direct !== null) return direct;

    // Teks gabungan, mis. "ORN-001 • Minuman" atau "Kurir Toko | Pekanbaru Pusat"
    const sepParts = text.split(/( • | \| )/);
    if (sepParts.length > 1) {
      return sepParts.map((part, i) => (i % 2 ? part : this.t(part))).join('');
    }

    // "Label: nilai" dan "Nilai (Status)"
    let m = text.match(/^([^:]{2,35}): (.+)$/);
    if (m && Object.prototype.hasOwnProperty.call(this.DICT, m[1])) {
      return `${this.DICT[m[1]]}: ${this.t(m[2])}`;
    }

    m = text.match(/^(.+?) \(([^()]+)\)$/);
    if (m && (this.translateSegment(m[1]) !== null || this.translateSegment(m[2]) !== null)) {
      return `${this.t(m[1])} (${this.t(m[2])})`;
    }

    // Alamat dipisah koma, mis. "Jl. Sudirman No. 12, Kec. Sukajadi, Pekanbaru Pusat"
    if (text.includes(', ') && text.length < 180) {
      const commaParts = text.split(', ');
      let changed = false;
      const mapped = commaParts.map((part) => {
        const res = this.translateSegment(part.trim());
        if (res !== null && res !== part.trim()) {
          changed = true;
          return res;
        }
        return part;
      });
      if (changed) return mapped.join(', ');
    }

    return text
      .replace(/\b(\d{1,2}) Mei\b/g, '$1 May')
      .replace(/\b(\d{1,2}) Agu\b/g, '$1 Aug')
      .replace(/\b(\d{1,2}) Okt\b/g, '$1 Oct')
      .replace(/\b(\d{1,2}) Des\b/g, '$1 Dec')
      .replace(/\bPekanbaru Pusat\b/g, 'Central Pekanbaru')
      .replace(/\bPekanbaru Kota\b/g, 'Pekanbaru City')
      .replace(/\bPekanbaru Utara\b/g, 'North Pekanbaru')
      .replace(/\bPekanbaru Selatan\b/g, 'South Pekanbaru')
      .replace(/\bPekanbaru Timur\b/g, 'East Pekanbaru')
      .replace(/\bPekanbaru Barat\b/g, 'West Pekanbaru')
      .replace(/\bTitik Lokasi\b/g, 'Location Pin')
      .replace(/\bLokasi Toko\b/g, 'Store Location')
      .replace(/\bKasir Offline\b/g, 'Offline Cashier')
      .replace(/\bKurir Toko\b/g, 'Store Courier')
      .replace(/\bAmbil di Toko\b/g, 'Store Pickup');
  },

  keepSpace(source) {
    const clean = source.replace(/\s+/g, ' ').trim();
    const out = this.t(clean);
    if (out === clean) return source;
    return source.match(/^\s*/)[0] + out + source.match(/\s*$/)[0];
  },

  syncLangSelectorUi(code) {
    const activeText = document.getElementById('activeLangText');
    if (activeText && activeText.textContent.trim().toUpperCase() !== code) {
      activeText.textContent = code;
    }

    const activeFlag = document.getElementById('activeFlag');
    const selectedOpt = document.querySelector(`.lang-option[data-lang="${code}"]`);
    if (activeFlag && selectedOpt) {
      const optFlag = selectedOpt.querySelector('.flag-circle');
      if (optFlag && activeFlag.innerHTML.trim() !== optFlag.innerHTML.trim()) {
        activeFlag.innerHTML = optFlag.innerHTML;
      }
    }

    document.querySelectorAll('.lang-option').forEach((btn) => {
      const isActive = (btn.getAttribute('data-lang') || '').toUpperCase() === code;
      btn.classList.toggle('active', isActive);
      const checkIcon = btn.querySelector('.lang-check-icon');
      if (checkIcon) checkIcon.classList.toggle('d-none', !isActive);
    });
  },

  setLanguage(langCode) {
    const code = langCode === 'EN' ? 'EN' : 'ID';
    this.currentLang = code;
    localStorage.setItem('orion_active_lang', code);
    document.documentElement.lang = code.toLowerCase();
    this.syncLangSelectorUi(code);
    this.applyToDocument(code);
    this.refreshCharts();
    document.dispatchEvent(new CustomEvent('orion:lang-changed', { detail: { lang: code } }));
  },

  applyToDocument(langCode, rootNode = document.body) {
    if (!rootNode) return;
    if (rootNode.nodeType === Node.TEXT_NODE) {
      this.translateText(rootNode, langCode);
      return;
    }

    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) this.translateText(node, langCode);

    if (!rootNode.querySelectorAll) return;
    const selector = this.ATTRS.map((a) => `[${a}]`).join(',') + ',option,#posCustomerName';
    [rootNode, ...rootNode.querySelectorAll(selector)].forEach((el) => this.translateAttrs(el, langCode));
  },

  translateText(node, langCode) {
    const parent = node.parentElement;
    if (
      !parent ||
      parent.closest('script, style, noscript, textarea, .bot-reply-content, .lang-option, [data-modal-i18n], #modalKonfirmasiBatalPenjualan')
    ) return;

    const value = node.nodeValue;
    if (!value || !value.trim()) return;

    // Kunci value <option> agar logika filter/form tidak ikut berubah
    if (parent.tagName === 'OPTION' && !parent.hasAttribute('value')) {
      parent.setAttribute('value', parent.value);
    }

    let state = this.textState.get(node);
    if (!state || state.out !== value) state = { src: value, out: value };
    state.out = langCode === 'EN' ? this.keepSpace(state.src) : state.src;
    this.textState.set(node, state);
    if (value !== state.out) node.nodeValue = state.out;
  },

  translateAttrs(el, langCode) {
    if (!el.getAttribute) return;

    if (el.id === 'posCustomerName') {
      const from = langCode === 'EN' ? 'Pelanggan Umum' : 'Walk-in Customer';
      const to = langCode === 'EN' ? 'Walk-in Customer' : 'Pelanggan Umum';
      if (el.value === from) el.value = to;
      if (el.getAttribute('value') === from) el.setAttribute('value', to);
    }

    let states = this.attrState.get(el);
    if (!states) this.attrState.set(el, (states = {}));

    this.ATTRS.forEach((attr) => {
      if (attr === 'placeholder' && el.hasAttribute('data-modal-i18n-placeholder')) return;
      const value = el.getAttribute(attr);
      if (value === null) return;
      let state = states[attr];
      if (!state || state.out !== value) state = states[attr] = { src: value, out: value };
      state.out = langCode === 'EN' ? this.t(state.src) : state.src;
      if (value !== state.out) el.setAttribute(attr, state.out);
    });
  },

  startObserver() {
    if (this.observer || !document.body) return;

    this.observer = new MutationObserver((mutations) => {
      if (this.currentLang !== 'EN') return;
      mutations.forEach((m) => {
        if (m.type === 'characterData') this.translateText(m.target, 'EN');
        else if (m.type === 'attributes') this.translateAttrs(m.target, 'EN');
        else {
          m.addedNodes.forEach((n) => {
            if (n.nodeType === Node.ELEMENT_NODE || n.nodeType === Node.TEXT_NODE) {
              this.applyToDocument('EN', n);
            }
          });
        }
      });
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: this.ATTRS
    });
  },

  // ---------- Grafik (Chart.js): label, nama dataset, dan tooltip ----------
  hookCharts() {
    if (typeof Chart === 'undefined' || typeof Chart.register !== 'function') return;
    const cache = new WeakMap();
    const en = () => this.currentLang === 'EN';
    const swap = (owner, key) => {
      const value = owner[key];
      if (value === undefined || value === null) return;
      let all = cache.get(owner);
      if (!all) cache.set(owner, (all = {}));
      let state = all[key];
      if (!state || state.out !== value) state = all[key] = { src: value, out: value };
      const tr = (v) => (typeof v === 'string' ? this.t(v) : Array.isArray(v) ? v.map(tr) : v);
      state.out = en() ? (Array.isArray(state.src) ? state.src.map(tr) : tr(state.src)) : state.src;
      owner[key] = state.out;
    };

    Chart.register({
      id: 'orionI18n',
      beforeUpdate: (chart) => {
        const { data, options } = chart.config;
        if (data) {
          swap(data, 'labels');
          (data.datasets || []).forEach((ds) => swap(ds, 'label'));
        }
        const callbacks = options?.plugins?.tooltip?.callbacks;
        const label = callbacks?.label;
        if (label && !label.orionWrapped) {
          callbacks.label = (...args) => {
            const out = label(...args);
            return en() && typeof out === 'string' ? this.keepSpace(out) : out;
          };
          callbacks.label.orionWrapped = true;
        }
      }
    });
  },

  refreshCharts() {
    if (typeof Chart === 'undefined' || !Chart.instances) return;
    Object.values(Chart.instances).forEach((chart) => chart.update('none'));
  },

  // ---------- Salin teks (struk/PO/bukti) & unduhan CSV ----------
  translateLines(text) {
    return String(text).split('\n').map((line) => this.keepSpace(line)).join('\n');
  },

  translateCsv(csv) {
    const header = csv.split(/\r?\n/)[0];
    if (!header) return csv;
    const sep = header.includes(';') ? ';' : ',';
    const splitter = new RegExp(`${sep}(?=(?:[^"]*"[^"]*")*[^"]*$)`);
    return csv.split(/(\r?\n)/).map((line) =>
      line.split(splitter).map((cell) => {
        const m = cell.match(/^(\uFEFF?)("?)([\s\S]*?)("?)$/);
        if (!m) return cell;
        const out = this.t(m[3]);
        return out === m[3].trim() ? cell : m[1] + m[2] + out + m[4];
      }).join(sep)
    ).join('');
  },

  hookExports() {
    const self = this;

    if (navigator.clipboard?.writeText) {
      const write = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = (text) =>
        write(self.currentLang === 'EN' ? self.translateLines(text) : text);
    }

    const NativeBlob = window.Blob;
    window.Blob = class extends NativeBlob {
      constructor(parts = [], options = {}) {
        if (self.currentLang === 'EN' && String(options.type).startsWith('text/csv')) {
          const bom = String(parts[0]).startsWith('\uFEFF') ? '\uFEFF' : '';
          parts = [bom + self.translateCsv(parts.join('').replace(/^\uFEFF/, ''))];
        }
        super(parts, options);
      }
    };

    document.addEventListener('click', (e) => {
      const link = e.target.closest?.('a[href^="data:text/csv"]');
      if (!link || self.currentLang !== 'EN') return;
      const href = link.getAttribute('href');
      const comma = href.indexOf(',');
      const csv = decodeURI(href.slice(comma + 1));
      link.setAttribute('href', href.slice(0, comma + 1) + encodeURI(self.translateCsv(csv)));
    }, true);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  OrionI18n.init();
});