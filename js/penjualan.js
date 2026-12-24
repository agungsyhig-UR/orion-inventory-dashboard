
window.OrionModalI18n = window.OrionModalI18n || {
  dict: {
    ID: {
      'common.add': 'Tambah',
      'common.cancel': 'Batal',
      'common.close': 'Tutup',
      'common.paid': 'Lunas',
      'common.cash': 'Tunai',
      'pos.title': 'Buat Transaksi Penjualan',
      'pos.subtitle': 'Pilih produk — stok otomatis berkurang saat disimpan',
      'pos.customerLabel': 'Nama Pelanggan',
      'pos.customerPlaceholder': 'Pelanggan Umum',
      'pos.channelLabel': 'Channel Penjualan',
      'pos.chOffline': 'Kasir Offline',
      'pos.methodLabel': 'Metode Pembayaran',
      'pos.methodCash': 'Tunai (Cash)',
      'pos.methodTransfer': 'Transfer Bank',
      'pos.methodCredit': 'Tempo / Belum Bayar',
      'pos.statusLabel': 'Status Pembayaran',
      'pos.statusPaidOpt': 'Lunas (Langsung Masuk Omzet)',
      'pos.statusPendingOpt': 'Menunggu Pembayaran',
      'pos.addProdTitle': 'Tambah Produk ke Keranjang',
      'pos.emptyCart': 'Keranjang masih kosong. Pilih produk di atas lalu klik <strong>Tambah</strong>.',
      'pos.discountLabel': 'Potongan Diskon (Opsional)',
      'pos.subtotalLabel': 'Subtotal Keranjang',
      'pos.grandTotalLabel': 'Total Akhir',
      'pos.saveBtn': 'Simpan Penjualan',
      'pos.stockOut': 'Stok Habis',
      'pos.stockLabel': 'Stok',
      'pos.noCatalog': 'Belum ada produk di katalog',
      'receipt.title': 'Detail Struk Penjualan',
      'receipt.official': 'Struk Transaksi Resmi',
      'receipt.invNo': 'No. Invoice',
      'receipt.customer': 'Pelanggan',
      'receipt.chMethod': 'Channel / Metode',
      'receipt.status': 'Status',
      'receipt.awaiting': 'Menunggu Bayar',
      'receipt.subtotal': 'Subtotal',
      'receipt.discount': 'Diskon',
      'receipt.totalPaid': 'Total Bayar',
      'receipt.cancelStock': 'Batalkan & Kembalikan Stok',
      'receipt.copy': 'Salin Struk',
      'receipt.markPaid': 'Tandai Lunas',
      'po.title': 'Buat Purchase Order (PO)',
      'po.subtitle': 'Pesan stok ke supplier — otomatis masuk gudang saat status Diterima',
      'po.supplierLabel': 'Pilih Supplier *',
      'po.customSupplierOpt': '+ Ketik Nama Supplier Baru...',
      'po.customSupplierPh': 'Masukkan nama supplier baru...',
      'po.etaLabel': 'Estimasi Tiba (ETA)',
      'po.initStatusLabel': 'Status Awal PO',
      'po.stProcessing': 'Diproses',
      'po.stInTransit': 'Dalam Perjalanan',
      'po.stReceivedNow': 'Langsung Diterima (+Stok)',
      'po.stReceived': 'Diterima',
      'po.stCancelled': 'Dibatalkan',
      'po.methodLabel': 'Metode Pembayaran',
      'po.methodNet14': 'Tempo (Net 14 Hari)',
      'po.methodCod': 'COD / Tunai',
      'po.payStatusLabel': 'Status Pembayaran',
      'po.unpaidCredit': 'Belum Lunas / Tempo',
      'po.selectProdTitle': 'Pilih Produk untuk Di-restock',
      'po.autoFillLow': 'Isi Otomatis Stok Menipis',
      'po.catalogProdLabel': 'Produk Katalog',
      'po.unitCostLabel': 'Harga Beli / Unit (Rp)',
      'po.emptyCart': 'Belum ada item PO. Pilih produk di atas atau klik <strong>Isi Otomatis Stok Menipis</strong>.',
      'po.shippingLabel': 'Ongkir / Kirim',
      'po.discountLabel': 'Diskon Supplier',
      'po.subtotalLabel': 'Subtotal Barang',
      'po.grandTotalLabel': 'Total Tagihan PO',
      'po.issueBtn': 'Terbitkan PO',
      'po.remStock': 'Sisa Stok',
      'po.costUnit': 'Modal',
      'poDetail.title': 'Detail Purchase Order',
      'poDetail.date': 'Tanggal',
      'poDetail.supplier': 'Supplier',
      'poDetail.payment': 'Pembayaran',
      'poDetail.unpaid': 'Belum Lunas',
      'poDetail.shipping': 'Ongkos Kirim',
      'poDetail.cancelPo': 'Batalkan PO',
      'poDetail.copyPo': 'Salin PO',
      'poDetail.ship': 'Kirim',
      'poDetail.markPaid': 'Lunasi',
      'poDetail.receiveGoods': 'Terima & +Stok',
      'mutasi.title': 'Catat Mutasi Kas Manual',
      'mutasi.subtitle': 'Tambahkan biaya operasional, listrik, gaji, atau pemasukan lain',
      'mutasi.directionLabel': 'Arah Arus Kas *',
      'mutasi.outOpt': 'Pengeluaran (-)',
      'mutasi.inOpt': 'Pemasukan (+)',
      'mutasi.statusLabel': 'Status Pembayaran',
      'mutasi.paidOpt': 'Lunas / Selesai',
      'mutasi.pendingOpt': 'Menunggu / Tempo',
      'mutasi.partyLabel': 'Pihak / Penerima / Sumber *',
      'mutasi.partyPh': 'Contoh: PLN / Sewa Ruko / Investor',
      'mutasi.amountLabel': 'Nominal (Rp) *',
      'mutasi.methodLabel': 'Metode Pembayaran',
      'mutasi.noteLabel': 'Keterangan Transaksi *',
      'mutasi.notePh': 'Contoh: Tagihan listrik & internet toko bulan ini',
      'mutasi.saveBtn': 'Simpan Mutasi',
      'audit.title': 'Bukti & Detail Mutasi',
      'audit.paperHeader': 'BUKTI AUDIT TRANSAKSI',
      'audit.source': 'Sumber Modul',
      'audit.party': 'Pihak Terkait',
      'audit.method': 'Metode Bayar',
      'audit.items': 'Rincian Item:',
      'audit.note': 'Keterangan:',
      'audit.total': 'Total Mutasi',
      'audit.in': 'MASUK',
      'audit.out': 'KELUAR',
      'audit.pending': 'Menunggu',
      'audit.typeSale': 'Penjualan',
      'audit.typePurchase': 'Pembelian',
      'audit.typeOps': 'Operasional',
      'audit.delete': 'Hapus Catatan',
      'audit.copy': 'Salin Bukti'
    },
    EN: {
      'common.add': 'Add',
      'common.cancel': 'Cancel',
      'common.close': 'Close',
      'common.paid': 'Paid',
      'common.cash': 'Cash',
      'pos.title': 'Create Sales Transaction',
      'pos.subtitle': 'Select products — stock automatically decreases when saved',
      'pos.customerLabel': 'Customer Name',
      'pos.customerPlaceholder': 'Walk-in Customer',
      'pos.channelLabel': 'Sales Channel',
      'pos.chOffline': 'Offline Cashier',
      'pos.methodLabel': 'Payment Method',
      'pos.methodCash': 'Cash',
      'pos.methodTransfer': 'Bank Transfer',
      'pos.methodCredit': 'Credit / Unpaid',
      'pos.statusLabel': 'Payment Status',
      'pos.statusPaidOpt': 'Paid (Added to Revenue)',
      'pos.statusPendingOpt': 'Awaiting Payment',
      'pos.addProdTitle': 'Add Product to Cart',
      'pos.emptyCart': 'Cart is still empty. Select a product above and click <strong>Add</strong>.',
      'pos.discountLabel': 'Discount (Optional)',
      'pos.subtotalLabel': 'Cart Subtotal',
      'pos.grandTotalLabel': 'Grand Total',
      'pos.saveBtn': 'Save Sale',
      'pos.stockOut': 'Out of Stock',
      'pos.stockLabel': 'Stock',
      'pos.noCatalog': 'No products in catalog yet',
      'receipt.title': 'Sales Receipt Details',
      'receipt.official': 'Official Transaction Receipt',
      'receipt.invNo': 'Invoice No.',
      'receipt.customer': 'Customer',
      'receipt.chMethod': 'Channel / Method',
      'receipt.status': 'Status',
      'receipt.awaiting': 'Awaiting Payment',
      'receipt.subtotal': 'Subtotal',
      'receipt.discount': 'Discount',
      'receipt.totalPaid': 'Total Paid',
      'receipt.cancelStock': 'Cancel & Restore Stock',
      'receipt.copy': 'Copy Receipt',
      'receipt.markPaid': 'Mark as Paid',
      'po.title': 'Create Purchase Order (PO)',
      'po.subtitle': 'Order stock from supplier — automatically added to warehouse when Received',
      'po.supplierLabel': 'Select Supplier *',
      'po.customSupplierOpt': '+ Enter New Supplier Name...',
      'po.customSupplierPh': 'Enter new supplier name...',
      'po.etaLabel': 'Estimated Arrival (ETA)',
      'po.initStatusLabel': 'Initial PO Status',
      'po.stProcessing': 'Processing',
      'po.stInTransit': 'In Transit',
      'po.stReceivedNow': 'Received Immediately (+Stock)',
      'po.stReceived': 'Received',
      'po.stCancelled': 'Cancelled',
      'po.methodLabel': 'Payment Method',
      'po.methodNet14': 'Credit (Net 14 Days)',
      'po.methodCod': 'COD / Cash',
      'po.payStatusLabel': 'Payment Status',
      'po.unpaidCredit': 'Unpaid / Credit',
      'po.selectProdTitle': 'Select Product to Restock',
      'po.autoFillLow': 'Auto-Fill Low Stock',
      'po.catalogProdLabel': 'Catalog Product',
      'po.unitCostLabel': 'Unit Cost (Rp)',
      'po.emptyCart': 'No PO items yet. Select a product above or click <strong>Auto-Fill Low Stock</strong>.',
      'po.shippingLabel': 'Shipping Fee',
      'po.discountLabel': 'Supplier Discount',
      'po.subtotalLabel': 'Items Subtotal',
      'po.grandTotalLabel': 'Total PO Bill',
      'po.issueBtn': 'Issue PO',
      'po.remStock': 'Stock Left',
      'po.costUnit': 'Cost',
      'poDetail.title': 'Purchase Order Details',
      'poDetail.date': 'Date',
      'poDetail.supplier': 'Supplier',
      'poDetail.payment': 'Payment',
      'poDetail.unpaid': 'Unpaid',
      'poDetail.shipping': 'Shipping Fee',
      'poDetail.cancelPo': 'Cancel PO',
      'poDetail.copyPo': 'Copy PO',
      'poDetail.ship': 'Ship',
      'poDetail.markPaid': 'Mark Paid',
      'poDetail.receiveGoods': 'Receive & +Stock',
      'mutasi.title': 'Record Manual Cash Mutation',
      'mutasi.subtitle': 'Add operational expenses, utilities, payroll, or other income',
      'mutasi.directionLabel': 'Cash Flow Direction *',
      'mutasi.outOpt': 'Expense (-)',
      'mutasi.inOpt': 'Income (+)',
      'mutasi.statusLabel': 'Payment Status',
      'mutasi.paidOpt': 'Paid / Completed',
      'mutasi.pendingOpt': 'Pending / Credit',
      'mutasi.partyLabel': 'Party / Recipient / Source *',
      'mutasi.partyPh': 'e.g., Electricity / Store Rent / Investor',
      'mutasi.amountLabel': 'Amount (Rp) *',
      'mutasi.methodLabel': 'Payment Method',
      'mutasi.noteLabel': 'Transaction Description *',
      'mutasi.notePh': 'e.g., Monthly electricity & internet bill',
      'mutasi.saveBtn': 'Save Mutation',
      'audit.title': 'Mutation Proof & Details',
      'audit.paperHeader': 'TRANSACTION AUDIT RECEIPT',
      'audit.source': 'Source Module',
      'audit.party': 'Related Party',
      'audit.method': 'Payment Method',
      'audit.items': 'Item Details:',
      'audit.note': 'Description:',
      'audit.total': 'Total Mutation',
      'audit.in': 'IN',
      'audit.out': 'OUT',
      'audit.pending': 'Pending',
      'audit.typeSale': 'Sales',
      'audit.typePurchase': 'Purchase',
      'audit.typeOps': 'Operational',
      'audit.delete': 'Delete Entry',
      'audit.copy': 'Copy Proof'
    }
  },

  getLang() {
    const activeText = (document.getElementById('activeLangText')?.textContent || '').trim().toUpperCase();
    if (activeText === 'EN' || activeText === 'ID') return activeText;
    const saved = (localStorage.getItem('orion_lang') || document.documentElement.lang || 'ID').toUpperCase();
    return saved.startsWith('EN') ? 'EN' : 'ID';
  },

  t(key) {
    const lang = this.getLang();
    return (this.dict[lang] && this.dict[lang][key]) || this.dict.ID[key] || key;
  },

  applyToModals() {
    const modalIds = [
      'modalBuatPenjualan',
      'modalDetailInvoice',
      'modalBuatPembelian',
      'modalDetailPembelian',
      'modalCatatMutasi',
      'modalDetailRiwayat'
    ];

    modalIds.forEach((id) => {
      const root = document.getElementById(id);
      if (!root) return;

      root.querySelectorAll('[data-modal-i18n]').forEach((el) => {
        const key = el.getAttribute('data-modal-i18n');
        const val = this.t(key);
        if (val.includes('<')) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      });

      root.querySelectorAll('[data-modal-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-modal-i18n-placeholder');
        el.setAttribute('placeholder', this.t(key));
      });
    });

    
    if (window.OrionPenjualan) {
      OrionPenjualan.populateProductDropdown();
      OrionPenjualan.renderCart();
      if (OrionPenjualan.activeReceiptId && document.getElementById('modalDetailInvoice')?.classList.contains('show')) {
        OrionPenjualan.openReceiptModal(OrionPenjualan.activeReceiptId);
      }
    }
    if (window.OrionPembelian) {
      OrionPembelian.populateProductDropdown();
      OrionPembelian.renderCart();
      if (OrionPembelian.activePoId && document.getElementById('modalDetailPembelian')?.classList.contains('show')) {
        OrionPembelian.openDetailModal(OrionPembelian.activePoId);
      }
    }
    if (window.OrionRiwayat && OrionRiwayat.activeDetailId && document.getElementById('modalDetailRiwayat')?.classList.contains('show')) {
      OrionRiwayat.openDetailModal(OrionRiwayat.activeDetailId);
    }
  },

  init() {
    if (this._initialized) return;
    this._initialized = true;

    document.querySelectorAll('.lang-option').forEach((btn) => {
      btn.addEventListener('click', () => setTimeout(() => this.applyToModals(), 30));
    });

    const langBadge = document.getElementById('activeLangText');
    if (langBadge && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => this.applyToModals()).observe(langBadge, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    setTimeout(() => this.applyToModals(), 80);
  }
};

document.addEventListener('DOMContentLoaded', () => OrionModalI18n.init());



const OrionPenjualan = {
  STORAGE_KEY: 'orion_penjualan_v1',
  filterStatus: 'ALL',
  filterChannel: 'ALL',
  searchQuery: '',
  cart: [],
  secondaryChart: null,
  activeReceiptId: null,
  salesChart: null,

  getDefaultSales() {
    const today = this.getTodayStr();
    return [
      {
        id: 101,
        invoice: 'INV-2026-104',
        tanggal: today,
        waktu: '14:22',
        customer: 'Raka Pratama',
        channel: 'Kasir Offline',
        metode: 'QRIS',
        status: 'Lunas',
        diskon: 0,
        items: [
          { productId: 1, sku: 'ORN-001', nama: 'Kopi Arabika Gayo 250g', harga: 85000, qty: 2 },
          { productId: 4, sku: 'ORN-004', nama: 'Dripper V60 Ceramic White', harga: 120000, qty: 1 }
        ],
        total: 290000
      },
      {
        id: 102,
        invoice: 'INV-2026-103',
        tanggal: today,
        waktu: '13:05',
        customer: 'Nadia Safitri',
        channel: 'WhatsApp',
        metode: 'Transfer Bank',
        status: 'Lunas',
        diskon: 10000,
        items: [
          { productId: 2, sku: 'ORN-002', nama: 'Tumbler Stainless Orion 500ml', harga: 149000, qty: 2 },
          { productId: 3, sku: 'ORN-003', nama: 'Matcha Ceremonial Tin 100g', harga: 175000, qty: 1 }
        ],
        total: 463000
      },
      {
        id: 103,
        invoice: 'INV-2026-102',
        tanggal: today,
        waktu: '11:40',
        customer: 'Kafe Sudut Kota',
        channel: 'WhatsApp',
        metode: 'Tempo / Pending',
        status: 'Menunggu',
        diskon: 0,
        items: [
          { productId: 1, sku: 'ORN-001', nama: 'Kopi Arabika Gayo 250g', harga: 85000, qty: 4 }
        ],
        total: 340000
      },
      {
        id: 104,
        invoice: 'INV-2026-101',
        tanggal: 'Kemarin',
        waktu: '16:15',
        customer: 'Dimas Anggara',
        channel: 'Marketplace',
        metode: 'QRIS',
        status: 'Lunas',
        diskon: 0,
        items: [
          { productId: 3, sku: 'ORN-003', nama: 'Matcha Ceremonial Tin 100g', harga: 175000, qty: 2 }
        ],
        total: 350000
      }
    ];
  },

  getTodayStr() {
    return new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  },

  init() {
    this.tbody = document.getElementById('penjualanTableBody');
    if (!this.tbody) return;

    this.sales = this.loadSales();
    this.bindEvents();
    this.renderAll();
  },

  loadSales() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? JSON.parse(saved) : this.getDefaultSales();
    } catch (e) {
      return this.getDefaultSales();
    }
  },

  saveSales() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.sales));
    } catch (e) {
      OrionNav.showToast('Penyimpanan browser penuh.');
    }
  },

  bindEvents() {
    
    const btnOpen = document.getElementById('btnOpenBuatPenjualan');
    const modalBuatEl = document.getElementById('modalBuatPenjualan');
    if (btnOpen && modalBuatEl) {
      this.modalBuat = new bootstrap.Modal(modalBuatEl);
      btnOpen.addEventListener('click', () => {
        this.openPosModal();
      });
    }

    
    const modalReceiptEl = document.getElementById('modalDetailInvoice');
    if (modalReceiptEl) {
      this.modalReceipt = new bootstrap.Modal(modalReceiptEl);
    }

    
    document.querySelectorAll('.sales-kpi-card').forEach((card) => {
      card.addEventListener('click', () => {
        const filterVal = card.getAttribute('data-sales-filter') || 'ALL';
        this.setFilterStatus(filterVal);
      });
    });

    
    const statusSel = document.getElementById('filterStatusPenjualan');
    if (statusSel) {
      statusSel.addEventListener('change', (e) => this.setFilterStatus(e.target.value));
    }

    const channelSel = document.getElementById('filterChannelPenjualan');
    if (channelSel) {
      channelSel.addEventListener('change', (e) => {
        this.filterChannel = e.target.value;
        this.renderTable();
      });
    }

    
    const searchInput = document.getElementById('searchPenjualanInput');
    const btnSearch = document.getElementById('btnSearchPenjualan');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.setSearch(e.target.value));
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.setSearch(searchInput.value);
        }
      });
    }
    if (btnSearch && searchInput) {
      btnSearch.addEventListener('click', () => {
        this.setSearch(searchInput.value);
        searchInput.focus();
      });
    }

    
    const btnExport = document.getElementById('btnExportPenjualanCsv');
    if (btnExport) {
      btnExport.addEventListener('click', () => this.exportCsv());
    }

    
    const metodeSel = document.getElementById('posPaymentMethod');
    const statusPosSel = document.getElementById('posPaymentStatus');
    if (metodeSel && statusPosSel) {
      metodeSel.addEventListener('change', () => {
        if (metodeSel.value === 'Tempo / Pending') {
          statusPosSel.value = 'Menunggu';
        } else {
          statusPosSel.value = 'Lunas';
        }
      });
    }

    
    const btnAddPos = document.getElementById('btnPosAddItem');
    if (btnAddPos) {
      btnAddPos.addEventListener('click', () => this.addItemToCart());
    }

    
    const diskonInput = document.getElementById('posDiscountInput');
    if (diskonInput) {
      diskonInput.addEventListener('input', () => this.renderCart());
    }

    
    const formPos = document.getElementById('formBuatPenjualan');
    if (formPos) {
      formPos.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitSale();
      });
    }

    
    const btnMarkPaid = document.getElementById('btnReceiptMarkPaid');
    if (btnMarkPaid) {
      btnMarkPaid.addEventListener('click', () => {
        if (this.activeReceiptId) {
          this.markAsPaid(this.activeReceiptId);
          this.modalReceipt.hide();
        }
      });
    }

    const btnCopy = document.getElementById('btnReceiptCopy');
    if (btnCopy) {
      btnCopy.addEventListener('click', () => this.copyReceiptText());
    }

    const btnCancel = document.getElementById('btnReceiptCancel');
    if (btnCancel) {
      btnCancel.addEventListener('click', () => {
        if (this.activeReceiptId) {
          this.cancelAndRestoreStock(this.activeReceiptId);
          this.modalReceipt.hide();
        }
      });
    }

    
    const chartSelect = document.getElementById('salesChartPeriodSelect');
    if (chartSelect) {
      chartSelect.addEventListener('change', (e) => this.renderChart(e.target.value));
    }

    
    const secondChartSelect = document.getElementById('salesSecondChartSelect');
    if (secondChartSelect) {
      secondChartSelect.addEventListener('change', (e) => this.renderSecondaryChart(e.target.value));
    }

   
    const scrollTrack = document.getElementById('salesChartsScrollTrack');
    const btnLeft = document.getElementById('btnScrollChartLeft');
    const btnRight = document.getElementById('btnScrollChartRight');
    const dots = document.querySelectorAll('#salesCarouselDots .sales-dot-btn');
    const counterBadge = document.getElementById('salesCarouselCounter');

    if (scrollTrack) {
      const goToSlide = (index) => {
        const slides = scrollTrack.querySelectorAll('.sales-carousel-slide');
        const target = slides[index];
        if (target) {
          scrollTrack.scrollTo({ left: target.offsetLeft - scrollTrack.offsetLeft, behavior: 'smooth' });
        }
      };

      const syncIndicators = () => {
        const slideWidth = scrollTrack.clientWidth || 1;
        const activeIdx = Math.min(1, Math.max(0, Math.round(scrollTrack.scrollLeft / slideWidth)));
        dots.forEach((dot, idx) => dot.classList.toggle('active', idx === activeIdx));
        if (counterBadge) counterBadge.textContent = `${activeIdx + 1} / ${dots.length || 2}`;
      };

      if (btnLeft) {
        btnLeft.addEventListener('click', () => {
          const current = Math.round(scrollTrack.scrollLeft / (scrollTrack.clientWidth || 1));
          goToSlide(current <= 0 ? 1 : current - 1);
        });
      }

      if (btnRight) {
        btnRight.addEventListener('click', () => {
          const current = Math.round(scrollTrack.scrollLeft / (scrollTrack.clientWidth || 1));
          goToSlide(current >= 1 ? 0 : current + 1);
        });
      }

      dots.forEach((dot) => {
        dot.addEventListener('click', () => {
          const idx = parseInt(dot.getAttribute('data-slide'), 10) || 0;
          goToSlide(idx);
        });
      });

      let scrollTicking = false;
      scrollTrack.addEventListener('scroll', () => {
        if (!scrollTicking) {
          window.requestAnimationFrame(() => {
            syncIndicators();
            scrollTicking = false;
          });
          scrollTicking = true;
        }
      });
    }
  },


  setFilterStatus(status) {
    this.filterStatus = status;
    const statusSel = document.getElementById('filterStatusPenjualan');
    if (statusSel) statusSel.value = status;

    document.querySelectorAll('.sales-kpi-card').forEach((card) => {
      card.classList.toggle('active', card.getAttribute('data-sales-filter') === status);
    });

    this.renderTable();
  },

  setSearch(query) {
    this.searchQuery = (query || '').trim().toLowerCase();
    const localInput = document.getElementById('searchPenjualanInput');
    if (localInput && localInput.value.toLowerCase() !== this.searchQuery) {
      localInput.value = query || '';
    }
    this.renderTable();
  },

  openPosModal() {
    this.cart = [];
    const form = document.getElementById('formBuatPenjualan');
    if (form) form.reset();

    const custInput = document.getElementById('posCustomerName');
    if (custInput) custInput.value = OrionModalI18n.t('pos.customerPlaceholder');

    const diskonInput = document.getElementById('posDiscountInput');
    if (diskonInput) diskonInput.value = '0';

    this.populateProductDropdown();
    this.renderCart();
    if (window.OrionPengiriman) OrionPengiriman.resetPosPicker();
    if (this.modalBuat) this.modalBuat.show();
  },

  populateProductDropdown() {
    const select = document.getElementById('posProductSelect');
    if (!select || typeof OrionProduk === 'undefined') return;

    const availableProducts = OrionProduk.products;
    if (availableProducts.length === 0) {
      select.innerHTML = `<option value="">${OrionModalI18n.t('pos.noCatalog')}</option>`;
      return;
    }

    select.innerHTML = availableProducts
      .map((p) => {
        const disabled = p.stok <= 0 ? 'disabled' : '';
        const stockLabel = p.stok <= 0 ? OrionModalI18n.t('pos.stockOut') : `${OrionModalI18n.t('pos.stockLabel')}: ${p.stok}`;
        return `<option value="${p.id}" ${disabled}>${p.nama} (${p.sku}) — Rp ${p.harga.toLocaleString('id-ID')} [${stockLabel}]</option>`;
      })
      .join('');
  },

  addItemToCart() {
    const select = document.getElementById('posProductSelect');
    const qtyInput = document.getElementById('posProductQty');
    if (!select || !qtyInput || typeof OrionProduk === 'undefined') return;

    const productId = parseInt(select.value, 10);
    const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
    const product = OrionProduk.products.find((p) => p.id === productId);

    if (!product) {
      OrionNav.showToast('Pilih produk terlebih dahulu.');
      return;
    }

    if (product.stok <= 0) {
      OrionNav.showToast(`Stok "${product.nama}" sedang habis!`);
      return;
    }

    const existing = this.cart.find((c) => c.productId === productId);
    const currentQtyInCart = existing ? existing.qty : 0;

    if (currentQtyInCart + qty > product.stok) {
      OrionNav.showToast(`Stok "${product.nama}" tidak cukup (tersisa ${product.stok} pcs).`);
      return;
    }

    if (existing) {
      existing.qty += qty;
    } else {
      this.cart.push({
        productId: product.id,
        sku: product.sku,
        nama: product.nama,
        harga: product.harga,
        qty
      });
    }

    qtyInput.value = '1';
    this.renderCart();
  },

  updateCartQty(productId, delta) {
    const item = this.cart.find((c) => c.productId === productId);
    if (!item) return;

    const product = OrionProduk.products.find((p) => p.id === productId);
    const maxStock = product ? product.stok : 999;

    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      this.removeCartItem(productId);
      return;
    }
    if (nextQty > maxStock) {
      OrionNav.showToast(`Maksimal stok tersedia hanya ${maxStock} pcs.`);
      return;
    }

    item.qty = nextQty;
    this.renderCart();
  },

  removeCartItem(productId) {
    this.cart = this.cart.filter((c) => c.productId !== productId);
    this.renderCart();
  },

  renderCart() {
    const container = document.getElementById('posCartContainer');
    const subEl = document.getElementById('posSubtotalText');
    const grandEl = document.getElementById('posGrandTotalText');
    const diskonInput = document.getElementById('posDiscountInput');
    if (!container) return;

    if (this.cart.length === 0) {
      container.innerHTML = `<div class="text-center text-muted py-3 small">${OrionModalI18n.t('pos.emptyCart')}</div>`;
      if (subEl) subEl.textContent = 'Rp 0';
      if (grandEl) grandEl.textContent = 'Rp 0';
      return;
    }

    let subtotal = 0;
    container.innerHTML = this.cart
      .map((item) => {
        const lineTotal = item.harga * item.qty;
        subtotal += lineTotal;
        return `
          <div class="pos-cart-item">
            <div class="text-truncate">
              <div class="fw-bold text-truncate" style="font-size: 0.84rem;">${item.nama}</div>
              <small class="text-muted">${item.sku} • Rp ${item.harga.toLocaleString('id-ID')} × ${item.qty}</small>
            </div>
            <div class="d-flex align-items-center gap-2 flex-shrink-0">
              <div class="stock-stepper" style="height: 30px;">
                <button type="button" class="stock-step-btn" style="width:26px;height:28px;" onclick="OrionPenjualan.updateCartQty(${item.productId}, -1)">−</button>
                <span class="px-2 fw-bold small">${item.qty}</span>
                <button type="button" class="stock-step-btn" style="width:26px;height:28px;" onclick="OrionPenjualan.updateCartQty(${item.productId}, 1)">+</button>
              </div>
              <span class="fw-bold small" style="min-width: 82px; text-align: right;">Rp ${lineTotal.toLocaleString('id-ID')}</span>
              <button type="button" class="btn-delete-row" onclick="OrionPenjualan.removeCartItem(${item.productId})">
                <i class="bi bi-x-lg"></i>
              </button>
            </div>
          </div>
        `;
      })
      .join('');

    const diskon = Math.max(0, parseInt(diskonInput ? diskonInput.value : 0, 10) || 0);
    const grandTotal = Math.max(0, subtotal - diskon);

    if (subEl) subEl.textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
    if (grandEl) grandEl.textContent = `Rp ${grandTotal.toLocaleString('id-ID')}`;
  },

  submitSale() {
    if (this.cart.length === 0) {
      OrionNav.showToast('Tambahkan minimal 1 produk ke keranjang!');
      return;
    }

    const customer = document.getElementById('posCustomerName').value.trim() || 'Pelanggan Umum';
    const channel = document.getElementById('posChannel').value;
    const metode = document.getElementById('posPaymentMethod').value;
    const status = document.getElementById('posPaymentStatus').value;
    const diskon = Math.max(0, parseInt(document.getElementById('posDiscountInput').value, 10) || 0);

    const subtotal = this.cart.reduce((acc, item) => acc + item.harga * item.qty, 0);
    const total = Math.max(0, subtotal - diskon);

    
    if (typeof OrionProduk !== 'undefined') {
      this.cart.forEach((cartItem) => {
        const prod = OrionProduk.products.find((p) => p.id === cartItem.productId);
        if (prod) {
          prod.stok = Math.max(0, prod.stok - cartItem.qty);
        }
      });
      OrionProduk.saveProducts();
      OrionProduk.renderAll();
    }

    
    const nextNum = 101 + this.sales.length;
    const now = new Date();
    const waktu = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');

    const pengiriman = window.OrionPengiriman
      ? OrionPengiriman.getPosDeliveryPayload(channel)
      : null;

    const newSale = {
      id: Date.now(),
      invoice: `INV-2026-${nextNum}`,
      tanggal: this.getTodayStr(),
      waktu,
      customer,
      channel,
      metode,
      status,
      diskon,
      items: JSON.parse(JSON.stringify(this.cart)),
      total,
      pengiriman
    };

    this.sales.unshift(newSale);
    this.saveSales();
    this.renderAll();
    this.syncToRiwayatTransaksi();

    if (this.modalBuat) this.modalBuat.hide();
    OrionNav.showToast(`Transaksi ${newSale.invoice} berhasil disimpan & stok diperbarui!`);
    if (pengiriman && !pengiriman.isPickup && window.OrionPengiriman) {
      setTimeout(() => OrionPengiriman.focusOrder(newSale.id, true), 300);
    }
  },

  markAsPaid(id) {
    const sale = this.sales.find((s) => s.id === id);
    if (!sale || sale.status === 'Lunas') return;

    sale.status = 'Lunas';
    if (sale.metode === 'Tempo / Pending') sale.metode = 'Transfer Bank';
    this.saveSales();
    this.renderAll();
    OrionNav.showToast(`Invoice ${sale.invoice} ditandai Lunas!`);
  },

  cancelAndRestoreStock(id) {
    const sale = this.sales.find((s) => s.id === id);
    if (!sale) return;

    
    if (typeof OrionProduk !== 'undefined') {
      sale.items.forEach((item) => {
        const prod = OrionProduk.products.find((p) => p.id === item.productId || p.sku === item.sku);
        if (prod) {
          prod.stok += item.qty;
        }
      });
      OrionProduk.saveProducts();
      OrionProduk.renderAll();
    }

    this.sales = this.sales.filter((s) => s.id !== id);
    this.saveSales();
    this.renderAll();
    this.syncToRiwayatTransaksi();
    OrionNav.showToast(`Invoice ${sale.invoice} dibatalkan & stok dikembalikan.`);
  },

  openReceiptModal(id) {
    const sale = this.sales.find((s) => s.id === id);
    if (!sale) return;

    const deliveryHtml = window.OrionPengiriman ? OrionPengiriman.getReceiptSectionHtml(sale) : '';
    const t = (k) => OrionModalI18n.t(k);
    this.activeReceiptId = id;
    const subEl = document.getElementById('receiptSubtitle');
    const bodyEl = document.getElementById('receiptContentBody');
    const btnPaid = document.getElementById('btnReceiptMarkPaid');

    if (subEl) subEl.textContent = `${sale.invoice} • ${sale.tanggal}, ${sale.waktu}`;

    const subtotal = sale.items.reduce((sum, i) => sum + i.harga * i.qty, 0);
    const itemsHtml = sale.items
      .map(
        (i) => `
        <div class="receipt-line">
          <div>
            <div class="fw-semibold">${i.nama}</div>
            <small class="text-muted">${i.qty} × Rp ${i.harga.toLocaleString('id-ID')}</small>
          </div>
          <span class="fw-bold">Rp ${(i.qty * i.harga).toLocaleString('id-ID')}</span>
        </div>
      `
      )
      .join('');

    const statusBadge =
      sale.status === 'Lunas'
        ? `<span class="kpi-growth positive">${t('common.paid')}</span>`
        : `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis">${t('receipt.awaiting')}</span>`;

    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="text-center border-bottom pb-2 mb-2">
          <div class="fw-bold fs-6">ORION STORE</div>
          <div class="text-muted small">${t('receipt.official')}</div>
        </div>
        <div class="receipt-line"><span class="text-muted">${t('receipt.invNo')}</span><strong>${sale.invoice}</strong></div>
        <div class="receipt-line"><span class="text-muted">${t('receipt.customer')}</span><span>${sale.customer}</span></div>
        <div class="receipt-line"><span class="text-muted">${t('receipt.chMethod')}</span><span>${sale.channel} • ${sale.metode}</span></div>
        <div class="receipt-line border-bottom pb-2 mb-2"><span class="text-muted">${t('receipt.status')}</span>${statusBadge}</div>
        ${deliveryHtml}
        <div class="mb-2">${itemsHtml}</div>
        <div class="border-top pt-2">
          <div class="receipt-line"><span class="text-muted">${t('receipt.subtotal')}</span><span>Rp ${subtotal.toLocaleString('id-ID')}</span></div>
          <div class="receipt-line"><span class="text-muted">${t('receipt.discount')}</span><span>- Rp ${sale.diskon.toLocaleString('id-ID')}</span></div>
          <div class="receipt-line fw-bold fs-6 mt-1"><span>${t('receipt.totalPaid')}</span><span class="text-danger">Rp ${sale.total.toLocaleString('id-ID')}</span></div>
        </div>
      `;
    }

    if (btnPaid) {
      btnPaid.classList.toggle('d-none', sale.status === 'Lunas');
    }

    if (this.modalReceipt) this.modalReceipt.show();
  },

  copyReceiptText() {
    const sale = this.sales.find((s) => s.id === this.activeReceiptId);
    if (!sale) return;

    const lines = [
      `*STRUK ORION STORE — ${sale.invoice}*`,
      `Tanggal: ${sale.tanggal} (${sale.waktu})`,
      `Pelanggan: ${sale.customer}`,
      `Metode: ${sale.metode} (${sale.status})`,
      ...(window.OrionPengiriman ? OrionPengiriman.getReceiptTextLines(sale) : []),
      `--------------------------`,
      ...sale.items.map((i) => `• ${i.nama} (${i.qty}x) = Rp ${(i.qty * i.harga).toLocaleString('id-ID')}`),
      `--------------------------`,
      sale.diskon > 0 ? `Diskon: -Rp ${sale.diskon.toLocaleString('id-ID')}` : null,
      `*TOTAL: Rp ${sale.total.toLocaleString('id-ID')}*`
    ].filter(Boolean);

    navigator.clipboard?.writeText(lines.join('\n'));
    OrionNav.showToast('Teks struk disalin ke clipboard!');
  },
  
  renderAll() {
    this.renderKpis();
    this.renderTable();
    const chartSelect = document.getElementById('salesChartPeriodSelect');
    this.renderChart(chartSelect ? chartSelect.value : '7d');
    const secondSelect = document.getElementById('salesSecondChartSelect');
    this.renderSecondaryChart(secondSelect ? secondSelect.value : 'topProducts');
    if (window.OrionPengiriman && OrionPengiriman.initialized) {
      OrionPengiriman.render();
    }
  },

  renderKpis() {
    const todayStr = this.getTodayStr();
    const lunasList = this.sales.filter((s) => s.status === 'Lunas');
    const pendingList = this.sales.filter((s) => s.status === 'Menunggu');

    const omzetToday = lunasList
      .filter((s) => s.tanggal === todayStr)
      .reduce((sum, s) => sum + s.total, 0);

    const totalLunasNominal = lunasList.reduce((sum, s) => sum + s.total, 0);
    const avgBasket = lunasList.length > 0 ? Math.round(totalLunasNominal / lunasList.length) : 0;
    const totalPendingNominal = pendingList.reduce((sum, s) => sum + s.total, 0);

    const omzetEl = document.getElementById('salesOmzetHariIni');
    const omzetSubEl = document.getElementById('salesOmzetSub');
    const countLunasEl = document.getElementById('salesCountLunas');
    const avgEl = document.getElementById('salesAvgBasket');
    const countPendEl = document.getElementById('salesCountPending');
    const nomPendEl = document.getElementById('salesNominalPending');

    if (omzetEl) omzetEl.textContent = `Rp ${omzetToday.toLocaleString('id-ID')}`;
    if (omzetSubEl) omzetSubEl.textContent = `Total lunas keseluruhan Rp ${totalLunasNominal.toLocaleString('id-ID')}`;
    if (countLunasEl) countLunasEl.textContent = `${lunasList.length} Invoice`;
    if (avgEl) avgEl.textContent = `Rata-rata keranjang Rp ${avgBasket.toLocaleString('id-ID')}`;
    if (countPendEl) countPendEl.textContent = `${pendingList.length} Invoice`;
    if (nomPendEl) nomPendEl.textContent = `Total tagihan Rp ${totalPendingNominal.toLocaleString('id-ID')}`;
  },

  renderTable() {
    const filtered = this.sales.filter((s) => {
      const matchStatus = this.filterStatus === 'ALL' || s.status === this.filterStatus;
      const matchChannel = this.filterChannel === 'ALL' || s.channel === this.filterChannel;
      if (!matchStatus || !matchChannel) return false;
      if (!this.searchQuery) return true;

      const itemNames = s.items.map((i) => i.nama.toLowerCase()).join(' ');
      return (
        s.invoice.toLowerCase().includes(this.searchQuery) ||
        s.customer.toLowerCase().includes(this.searchQuery) ||
        s.metode.toLowerCase().includes(this.searchQuery) ||
        itemNames.includes(this.searchQuery)
      );
    });

    if (filtered.length === 0) {
      this.tbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center py-4 text-muted">
            Tidak ada data penjualan pada filter ini. Klik <strong>+ Buat Penjualan</strong> untuk mencatat transaksi baru.
          </td>
        </tr>
      `;
      return;
    }

    this.tbody.innerHTML = filtered
      .map((s) => {
        const summaryItems =
          s.items.length === 1
            ? `${s.items[0].nama} (${s.items[0].qty}x)`
            : `${s.items[0].nama} (${s.items[0].qty}x) +${s.items.length - 1} lainnya`;

        const statusBadge =
          s.status === 'Lunas'
            ? `<span class="kpi-growth positive">Lunas</span>`
            : `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis">Menunggu</span>`;

        const quickLunasBtn =
          s.status === 'Menunggu'
            ? `<button type="button" class="btn-quick-lunas" onclick="event.stopPropagation(); OrionPenjualan.markAsPaid(${s.id})" title="Tandai Lunas">Lunasi</button>`
            : '';

        const shipBadge = window.OrionPengiriman ? OrionPengiriman.getTableBadgeHtml(s) : '';
        const mapJumpBtn = window.OrionPengiriman ? OrionPengiriman.getMapButtonHtml(s) : '';

        return `
          <tr onclick="OrionPenjualan.openReceiptModal(${s.id})">
            <td><strong>${s.invoice}</strong></td>
            <td>
              <div class="fw-bold">${s.customer}</div>
              <small class="text-muted">${s.tanggal}, ${s.waktu}</small>
            </td>
            <td><span class="small">${summaryItems}</span></td>
            <td>
              <div class="small fw-semibold">${s.channel}</div>
              <small class="text-muted">${s.metode}</small>
              ${shipBadge}
            </td>
            <td class="fw-bold">Rp ${s.total.toLocaleString('id-ID')}</td>
            <td>${statusBadge}</td>
            <td class="text-end">
              <div class="d-inline-flex align-items-center gap-1">
                ${quickLunasBtn}${mapJumpBtn}
                <button type="button" class="btn-delete-row text-primary" onclick="event.stopPropagation(); OrionPenjualan.openReceiptModal(${s.id})" title="Lihat Struk">
                  <i class="bi bi-receipt"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  },

  syncToRiwayatTransaksi() {
    const riwayatTbody = document.querySelector('#page-riwayat-transaksi tbody');
    if (!riwayatTbody) return;

    const salesRows = this.sales
      .slice(0, 6)
      .map(
        (s) => `
        <tr>
          <td><strong>#${s.invoice}</strong></td>
          <td>${s.tanggal}, ${s.waktu}</td>
          <td><span class="kpi-growth positive">Penjualan (${s.status})</span></td>
          <td>${s.metode}</td>
          <td class="text-end text-success">+ Rp ${s.total.toLocaleString('id-ID')}</td>
        </tr>
      `
      )
      .join('');

    riwayatTbody.innerHTML =
      salesRows +
      `
      <tr>
        <td><strong>#TRX-9939</strong></td>
        <td>Kemarin, 17:40</td>
        <td><span class="badge rounded-pill bg-secondary-subtle text-secondary">Pembelian</span></td>
        <td>Virtual Account</td>
        <td class="text-end text-danger">- Rp 2.150.000</td>
      </tr>
    `;
  },

  renderChart(mode = '7d') {
    const canvas = document.getElementById('dashboardTrafficChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const existingChart = Chart.getChart(canvas);
    if (existingChart) existingChart.destroy();

    const todayStr = this.getTodayStr();
    const todayTotal = this.sales
      .filter((s) => s.status === 'Lunas' && s.tanggal === todayStr)
      .reduce((sum, s) => sum + s.total, 0);

    let labels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Hari Ini'];
    let dataValues = [1850000, 2400000, 2100000, 2950000, 3400000, 3850000, todayTotal];

    if (mode === 'channel') {
      const channels = ['Kasir Offline', 'WhatsApp', 'Marketplace', 'Delivery App'];
      labels = channels;
      dataValues = channels.map((ch) =>
        this.sales.filter((s) => s.status === 'Lunas' && s.channel === ch).reduce((sum, s) => sum + s.total, 0)
      );
    }

    this.salesChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Omzet Lunas (Rp)',
            data: dataValues,
            backgroundColor: labels.map((_, idx) => (idx === labels.length - 1 && mode === '7d' ? '#FF7A45' : '#FFD8C7')),
            hoverBackgroundColor: '#FF6B35',
            borderRadius: 10,
            barThickness: 28
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `Rp ${Number(ctx.raw).toLocaleString('id-ID')}`
            }
          }
        },
        scales: {
          x: { grid: { display: false } },
          y: {
            beginAtZero: true,
            ticks: {
              callback: (val) => (val >= 1000000 ? `Rp ${(val / 1000000).toFixed(1)}jt` : `Rp ${val / 1000}rb`)
            }
          }
        }
      }
    });
  },

  renderSecondaryChart(mode = 'topProducts') {
    const canvas = document.getElementById('salesSecondaryChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const existingChart = Chart.getChart(canvas);
    if (existingChart) existingChart.destroy();

    if (mode === 'paymentMethods') {
      const methods = ['QRIS', 'Tunai', 'Transfer Bank', 'Tempo / Pending'];
      const counts = methods.map((m) => this.sales.filter((s) => s.metode === m).length);
      const totalTrx = counts.reduce((sum, val) => sum + val, 0);

      const formatPct = (val) => {
        if (totalTrx <= 0) return '0%';
        const pct = (val / totalTrx) * 100;
        return `${pct % 1 === 0 ? pct.toFixed(0) : pct.toFixed(1)}%`;
      };

      
      const doughnutPercentPlugin = {
        id: 'doughnutPercentPlugin',
        afterDatasetsDraw(chart) {
          if (totalTrx <= 0) return;
          const { ctx } = chart;
          const meta = chart.getDatasetMeta(0);

          ctx.save();
          ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = 'rgba(15, 23, 42, 0.5)';
          ctx.shadowBlur = 4;

          meta.data.forEach((arc, index) => {
            if (typeof chart.getDataVisibility === 'function' && !chart.getDataVisibility(index)) return;
            const val = counts[index] || 0;
            const pct = (val / totalTrx) * 100;
            if (pct < 8) return; 

            const pos = arc.tooltipPosition();
            ctx.fillText(formatPct(val), pos.x, pos.y);
          });

          ctx.restore();
        }
      };

      this.secondaryChart = new Chart(canvas, {
        type: 'doughnut',
        data: {
          labels: methods,
          datasets: [
            {
              data: counts,
              backgroundColor: ['#FF7A45', '#5CE18E', '#29C5F6', '#D95BFF'],
              borderWidth: 2,
              borderColor: '#FFFFFF',
              hoverOffset: 5
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '62%',
          plugins: {
            legend: {
              position: 'right',
              labels: {
                boxWidth: 12,
                font: { size: 11 },
                generateLabels(chart) {
                  const original = Chart.overrides.doughnut.plugins.legend.labels.generateLabels(chart);
                  return original.map((item, idx) => {
                    const val = counts[idx] || 0;
                    item.text = `${methods[idx]} (${formatPct(val)})`;
                    return item;
                  });
                }
              }
            },
            tooltip: {
              callbacks: {
                label(ctx) {
                  const val = Number(ctx.raw) || 0;
                  return ` ${ctx.label}: ${val} transaksi (${formatPct(val)})`;
                }
              }
            }
          }
        },
        plugins: [doughnutPercentPlugin]
      });
      return;
    }

    
    const productQtyMap = {};
    this.sales.forEach((sale) => {
      sale.items.forEach((item) => {
        productQtyMap[item.nama] = (productQtyMap[item.nama] || 0) + item.qty;
      });
    });

    const sortedProducts = Object.entries(productQtyMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const labels = sortedProducts.length
      ? sortedProducts.map(([name]) => (name.length > 18 ? name.slice(0, 18) + '…' : name))
      : ['Belum ada data'];
    const values = sortedProducts.length ? sortedProducts.map(([, qty]) => qty) : [0];

    this.secondaryChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Unit Terjual (pcs)',
            data: values,
            backgroundColor: ['#FF7A45', '#29C5F6', '#5CE18E', '#D95BFF', '#FFB088'],
            borderRadius: 8,
            barThickness: 20
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.raw} pcs terjual`
            }
          }
        },
        scales: {
          x: { beginAtZero: true, ticks: { precision: 0 } },
          y: { grid: { display: false } }
        }
      }
    });
  },

  exportCsv() {
    const header = ['No Invoice', 'Tanggal', 'Waktu', 'Pelanggan', 'Channel', 'Metode', 'Status', 'Total'];
    const rows = this.sales.map((s) => [s.invoice, s.tanggal, s.waktu, s.customer, s.channel, s.metode, s.status, s.total]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [header, ...rows].map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');

    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', `Laporan_Penjualan_Orion_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    OrionNav.showToast('Laporan penjualan berhasil diunduh (CSV)!');
  }
};