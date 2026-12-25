const OrionPembelian = {
  STORAGE_KEY: 'orion_pembelian_v1',
  CATALOG_KEY: 'orion_katalog_produk_v2',
  LOW_STOCK_THRESHOLD: 20,
  IDEAL_STOCK_TARGET: 50,

  orders: [],
  cart: [],
  cartError: false,
  activePoId: null,
  eventsBound: false,
  spendChart: null,
  supplierChart: null,
  toastTimer: null,

  init() {
    this.loadOrders();
    if (!this.eventsBound) {
      this.bindEvents();
      this.eventsBound = true;
    }
    this.renderAll();
  },

  /* ==================== HELPERS ==================== */

  isEnglish() {
    try {
      return (
        (document.documentElement.lang || '').toLowerCase() === 'en' ||
        (localStorage.getItem('orion_active_lang') || '').toUpperCase() === 'EN'
      );
    } catch (_) {
      return false;
    }
  },

  t(key, fallback = '') {
    if (window.OrionModalI18n && typeof OrionModalI18n.t === 'function') {
      const translated = OrionModalI18n.t(key);
      if (translated && translated !== key) return translated;
    }
    return fallback;
  },

  escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  escapeCsvCell(value) {
    const str = String(value ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  },

  formatRupiah(num) {
    return 'Rp ' + Math.round(Number(num) || 0).toLocaleString('id-ID');
  },

  getSafeStock(product) {
    const raw = product?.stok;
    if (raw === '' || raw === null || raw === undefined) return 0;
    const num = Number(raw);
    return Number.isFinite(num) ? Math.max(0, num) : 0;
  },

  getLocalIsoDate(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  formatIsoToDisplayDate(isoStr) {
    if (!isoStr) return 'Segera';
    const parts = String(isoStr).split('-').map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return String(isoStr);
    const localDate = new Date(parts[0], parts[1] - 1, parts[2]);
    return localDate.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  },

  showToast(message, type = 'success') {
    const toast = document.getElementById('orionToast');
    const msgEl = document.getElementById('orionToastMsg');
    if (!toast || !msgEl) {
      if (window.OrionNav && typeof OrionNav.showToast === 'function') {
        OrionNav.showToast(message);
      }
      return;
    }

    const iconMap = {
      success: 'bi bi-check-circle-fill text-success',
      info: 'bi bi-info-circle-fill text-primary',
      warning: 'bi bi-exclamation-triangle-fill text-warning',
      danger: 'bi bi-x-circle-fill text-danger'
    };

    const iconEl = toast.querySelector('i');
    if (iconEl) iconEl.className = iconMap[type] || iconMap.success;

    toast.style.zIndex = '1090';
    msgEl.textContent = message;
    toast.classList.add('show');

    clearTimeout(this.toastTimer);
    if (window.OrionNav && window.OrionNav.toastTimer) {
      clearTimeout(window.OrionNav.toastTimer);
    }

    this.toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);

    if (window.OrionNav) {
      window.OrionNav.toastTimer = this.toastTimer;
    }
  },

  generateNextPoId() {
    const year = new Date().getFullYear();
    const maxNum = this.orders.reduce((max, o) => {
      const match = String(o.id || '').match(/(\d+)$/);
      const num = match ? parseInt(match[1], 10) : 0;
      return Number.isFinite(num) && num > max ? num : max;
    }, 883);
    return `PO-${year}-${maxNum + 1}`;
  },

  normalizeOrder(o) {
    const validStatuses = ['Diproses', 'Dalam Perjalanan', 'Diterima', 'Dibatalkan'];
    return {
      id: String(o?.id || ''),
      supplier: String(o?.supplier || 'Supplier Umum'),
      tanggal: String(o?.tanggal || '-'),
      eta: String(o?.eta || '-'),
      metode: String(o?.metode || 'Transfer Bank'),
      bayarStatus: o?.bayarStatus === 'Lunas' ? 'Lunas' : 'Belum Lunas',
      status: validStatuses.includes(o?.status) ? o.status : 'Diproses',
      ongkir: Math.max(0, Number(o?.ongkir) || 0),
      diskon: Math.max(0, Number(o?.diskon) || 0),
      items: Array.isArray(o?.items)
        ? o.items.map((it) => ({
            sku: String(it?.sku || ''),
            nama: String(it?.nama || it?.sku || 'Produk'),
            qty: Math.max(1, Number(it?.qty) || 1),
            hargaBeli: Math.max(0, Number(it?.hargaBeli) || 0)
          }))
        : []
    };
  },

  getCatalogRef() {
    if (typeof OrionProduk !== 'undefined' && Array.isArray(OrionProduk.products)) {
      return OrionProduk;
    }
    if (window.OrionProduk && Array.isArray(window.OrionProduk.products)) {
      return window.OrionProduk;
    }
    return null;
  },

  getCatalogProducts() {
    const prodRef = this.getCatalogRef();
    if (prodRef && prodRef.products.length) return prodRef.products;

    try {
      const saved = localStorage.getItem(this.CATALOG_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed) && parsed.length) return parsed;
    } catch (_) {}

    return [
      { id: 1, nama: 'Kopi Arabika Gayo 250g', sku: 'ORN-001', kategori: 'Minuman', harga: 85000, stok: 142 },
      { id: 2, nama: 'Matcha Latte Ceremonial 100g', sku: 'ORN-002', kategori: 'Minuman', harga: 135000, stok: 14 },
      { id: 3, nama: 'Tumbler Stainless Orion 500ml', sku: 'ORN-003', kategori: 'Merchandise', harga: 165000, stok: 64 },
      { id: 4, nama: 'Dripper V60 Ceramic Putih', sku: 'ORN-004', kategori: 'Alat Seduh', harga: 120000, stok: 12 }
    ];
  },

  getLowStockProducts() {
    return this.getCatalogProducts().filter(
      (p) => this.getSafeStock(p) <= this.LOW_STOCK_THRESHOLD
    );
  },

  /* ==================== STORAGE ==================== */

  loadOrders() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          this.orders = parsed.map((o) => this.normalizeOrder(o));
          return;
        }
      }
    } catch (e) {
      console.warn('Gagal membaca storage pembelian:', e);
    }

    this.orders = [
      {
        id: 'PO-2026-881',
        supplier: 'PT Nusantara Roastery',
        tanggal: '06 Des 2026',
        eta: '07 Des 2026',
        metode: 'Transfer Bank',
        bayarStatus: 'Lunas',
        status: 'Diterima',
        ongkir: 50000,
        diskon: 150000,
        items: [
          { sku: 'ORN-001', nama: 'Kopi Arabika Gayo 250g', qty: 125, hargaBeli: 52000 }
        ]
      },
      {
        id: 'PO-2026-882',
        supplier: 'CV Kemasan Prima',
        tanggal: '07 Des 2026',
        eta: '09 Des 2026',
        metode: 'Virtual Account',
        bayarStatus: 'Lunas',
        status: 'Dalam Perjalanan',
        ongkir: 50000,
        diskon: 0,
        items: [
          { sku: 'ORN-003', nama: 'Tumbler Stainless Orion 500ml', qty: 20, hargaBeli: 105000 }
        ]
      },
      {
        id: 'PO-2026-883',
        supplier: 'Kyoto Tea Importir',
        tanggal: '07 Des 2026',
        eta: '10 Des 2026',
        metode: 'Tempo Net 14',
        bayarStatus: 'Belum Lunas',
        status: 'Diproses',
        ongkir: 100000,
        diskon: 0,
        items: [
          { sku: 'ORN-002', nama: 'Matcha Latte Ceremonial 100g', qty: 40, hargaBeli: 85000 },
          { sku: 'ORN-004', nama: 'Dripper V60 Ceramic Putih', qty: 20, hargaBeli: 70000 }
        ]
      }
    ];
    this.saveOrders();
  },

  saveOrders() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.orders));
      return true;
    } catch (e) {
      console.warn('Gagal menyimpan data pembelian:', e);
      return false;
    }
  },

  calcOrderTotals(order) {
    const items = Array.isArray(order?.items) ? order.items : [];
    const subtotal = items.reduce(
      (sum, it) => sum + (Number(it.qty) || 0) * (Number(it.hargaBeli) || 0),
      0
    );
    const ongkir = Math.max(0, Number(order?.ongkir) || 0);
    const rawDiskon = Math.max(0, Number(order?.diskon) || 0);
    const diskon = Math.min(rawDiskon, subtotal + ongkir);
    const total = Math.max(0, subtotal + ongkir - diskon);
    return { subtotal, ongkir, diskon, total };
  },

  /* ==================== EVENTS ==================== */

  bindEvents() {
    document.getElementById('btnOpenBuatPembelian')?.addEventListener('click', () => {
      this.openCreateModal(false);
    });

    document.getElementById('btnAutoCreateRestockPo')?.addEventListener('click', () => {
      this.openCreateModal(true);
    });

    document.getElementById('btnPoFillLowStock')?.addEventListener('click', () => {
      const changed = this.fillLowStockToCart();
      if (changed) this.renderCart();
    });

    const supplierSelect = document.getElementById('poSupplierPreset');
    const supplierCustom = document.getElementById('poSupplierCustomInput');
    if (supplierSelect && supplierCustom) {
      supplierSelect.addEventListener('change', () => {
        const isCustom = supplierSelect.value === 'CUSTOM';
        supplierCustom.classList.toggle('d-none', !isCustom);
        supplierCustom.classList.remove('is-invalid');
        if (isCustom) supplierCustom.focus();
      });
      supplierCustom.addEventListener('input', () => {
        if (supplierCustom.value.trim()) supplierCustom.classList.remove('is-invalid');
      });
    }

    document.getElementById('poProductSelect')?.addEventListener('change', () => {
      this.syncDefaultUnitCost();
    });

    document.getElementById('btnPoAddItem')?.addEventListener('click', () => {
      this.handleAddCartItem();
    });

    ['poShippingInput', 'poDiscountInput'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', () => {
        this.updateCartSummary();
      });
    });

    document.getElementById('formBuatPembelian')?.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmitNewPo();
    });

    const searchInput = document.getElementById('searchPembelianInput');
    const btnSearch = document.getElementById('btnSearchPembelian');
    const filterStatus = document.getElementById('filterStatusPembelian');
    const filterBayar = document.getElementById('filterBayarPembelian');

    searchInput?.addEventListener('input', () => this.renderTable());
    btnSearch?.addEventListener('click', () => this.renderTable());
    filterStatus?.addEventListener('change', () => {
      this.syncKpiActiveState(filterStatus.value);
      this.renderTable();
    });
    filterBayar?.addEventListener('change', () => {
      if (filterBayar.value === 'Belum Lunas' && filterStatus?.value === 'ALL') {
        this.syncKpiActiveState('UNPAID');
      } else if (filterStatus) {
        this.syncKpiActiveState(filterStatus.value);
      }
      this.renderTable();
    });

    document.querySelectorAll('.po-kpi-card').forEach((card) => {
      card.addEventListener('click', () => {
        const filterVal = card.getAttribute('data-po-filter') || 'ALL';
        this.syncKpiActiveState(filterVal);

        if (filterVal === 'UNPAID') {
          if (filterStatus) filterStatus.value = 'ALL';
          if (filterBayar) filterBayar.value = 'Belum Lunas';
        } else {
          if (filterBayar) filterBayar.value = 'ALL';
          if (filterStatus) filterStatus.value = filterVal;
        }
        this.renderTable();
      });
    });

    document.getElementById('btnExportPembelianCsv')?.addEventListener('click', () => {
      this.exportCsv();
    });

    document.getElementById('btnPoReceiveGoods')?.addEventListener('click', () => {
      if (this.activePoId) this.receivePoGoods(this.activePoId);
    });
    document.getElementById('btnPoMarkShipped')?.addEventListener('click', () => {
      if (this.activePoId) this.updatePoStatus(this.activePoId, 'Dalam Perjalanan');
    });
    document.getElementById('btnPoMarkPaid')?.addEventListener('click', () => {
      if (this.activePoId) this.markPoPaid(this.activePoId);
    });
    document.getElementById('btnPoCancelOrder')?.addEventListener('click', () => {
      if (this.activePoId) this.updatePoStatus(this.activePoId, 'Dibatalkan');
    });
    document.getElementById('btnPoCopyWhatsapp')?.addEventListener('click', () => {
      if (this.activePoId) this.copyPoToClipboard(this.activePoId);
    });

    document.getElementById('modalDetailPembelian')?.addEventListener('hidden.bs.modal', () => {
      this.activePoId = null;
    });

    document.getElementById('poSpendChartSelect')?.addEventListener('change', (e) => {
      this.renderSpendChart(e.target.value);
    });
    document.getElementById('poSupplierChartSelect')?.addEventListener('change', (e) => {
      this.renderSupplierChart(e.target.value);
    });

    this.initChartCarousel();

    document.querySelectorAll('[data-nav="pembelian"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => this.renderAll(), 60);
      });
    });

    window.addEventListener('orion:stock-updated', (e) => {
      if (e.detail && e.detail.source === 'pembelian') return;
      this.renderSmartRestockBanner();
    });
    document.getElementById('modalBuatPembelian')?.addEventListener('shown.bs.modal', () => {
      this.syncLowStockButtonState();
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.lang-option')) {
        setTimeout(() => this.syncLowStockButtonState(), 40);
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'orion_active_lang' || e.key === this.CATALOG_KEY) {
        this.renderSmartRestockBanner();
      }
    });
  },

  initChartCarousel() {
    const scrollTrack = document.getElementById('poChartsScrollTrack');
    const btnLeft = document.getElementById('btnScrollPoLeft');
    const btnRight = document.getElementById('btnScrollPoRight');
    const dots = document.querySelectorAll('#poCarouselDots .sales-dot-btn');
    const counterBadge = document.getElementById('poCarouselCounter');

    if (!scrollTrack) return;

    const getSlides = () => scrollTrack.querySelectorAll('.sales-carousel-slide');

    const goToSlide = (index) => {
      const target = getSlides()[index];
      if (target) {
        scrollTrack.scrollTo({
          left: target.offsetLeft - scrollTrack.offsetLeft,
          behavior: 'smooth'
        });
      }
    };

    const syncIndicators = () => {
      const totalSlides = getSlides().length || dots.length || 2;
      const slideWidth = scrollTrack.clientWidth || 1;
      const activeIdx = Math.min(
        totalSlides - 1,
        Math.max(0, Math.round(scrollTrack.scrollLeft / slideWidth))
      );
      dots.forEach((dot, idx) => dot.classList.toggle('active', idx === activeIdx));
      if (counterBadge) counterBadge.textContent = `${activeIdx + 1} / ${totalSlides}`;
    };

    btnLeft?.addEventListener('click', () => {
      const maxIdx = Math.max(0, (getSlides().length || 2) - 1);
      const current = Math.round(scrollTrack.scrollLeft / (scrollTrack.clientWidth || 1));
      goToSlide(current <= 0 ? maxIdx : current - 1);
    });

    btnRight?.addEventListener('click', () => {
      const maxIdx = Math.max(0, (getSlides().length || 2) - 1);
      const current = Math.round(scrollTrack.scrollLeft / (scrollTrack.clientWidth || 1));
      goToSlide(current >= maxIdx ? 0 : current + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(parseInt(dot.getAttribute('data-slide'), 10) || 0);
      });
    });

    let ticking = false;
    scrollTrack.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          syncIndicators();
          ticking = false;
        });
        ticking = true;
      }
    });
  },

  syncKpiActiveState(activeVal) {
    document.querySelectorAll('.po-kpi-card').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-po-filter') === activeVal);
    });
  },

  syncLowStockButtonState() {
    const btn = document.getElementById('btnPoFillLowStock');
    if (!btn) return;

    const isEn = this.isEnglish();
    const products = this.getCatalogProducts();
    const lowCount = this.getLowStockProducts().length;
    const isAllSafe = products.length > 0 && lowCount === 0;

    btn.classList.toggle('is-all-safe', isAllSafe);

    const iconEl = btn.querySelector('i');
    const labelEl = btn.querySelector('span');
    if (labelEl && labelEl.hasAttribute('data-modal-i18n')) {
      labelEl.removeAttribute('data-modal-i18n');
    }

    if (isAllSafe) {
      const safeLabel = isEn ? 'Stock Sufficient' : 'Stok Sudah Cukup';
      if (iconEl) iconEl.className = 'bi bi-check-circle-fill me-1';
      if (labelEl) {
        labelEl.textContent = safeLabel;
      } else {
        btn.textContent = safeLabel;
      }
      btn.title = isEn
        ? 'All product stock levels are currently sufficient'
        : 'Semua stok produk saat ini sudah cukup';
      return;
    }

    const defaultLabel = this.t(
      'po.autoFillLow',
      isEn ? 'Auto-Fill Low Stock' : 'Isi Otomatis Stok Menipis'
    );
    if (iconEl) iconEl.className = 'bi bi-magic me-1';
    if (labelEl) {
      labelEl.textContent = defaultLabel;
    } else {
      btn.textContent = defaultLabel;
    }
    btn.title = lowCount > 0
      ? isEn
        ? `Add ${lowCount} low-stock products to this PO`
        : `Masukkan ${lowCount} produk stok menipis ke PO`
      : isEn
        ? 'Product catalog is empty'
        : 'Katalog produk masih kosong';
  },

  /* ==================== RENDERING ==================== */

  renderAll() {
    this.renderKpis();
    this.renderSmartRestockBanner();
    this.renderTable();
    const spendMode = document.getElementById('poSpendChartSelect')?.value || 'recent';
    const supMode = document.getElementById('poSupplierChartSelect')?.value || 'supplier';
    this.renderSpendChart(spendMode);
    this.renderSupplierChart(supMode);
  },

  renderKpis() {
    const validOrders = this.orders.filter((o) => o.status !== 'Dibatalkan');
    const totalSpend = validOrders.reduce((acc, o) => acc + this.calcOrderTotals(o).total, 0);

    const inTransit = validOrders.filter((o) => o.status === 'Dalam Perjalanan');
    const inTransitNominal = inTransit.reduce((acc, o) => acc + this.calcOrderTotals(o).total, 0);

    const received = validOrders.filter((o) => o.status === 'Diterima');
    const receivedUnits = received.reduce(
      (acc, o) => acc + (o.items || []).reduce((s, it) => s + Number(it.qty || 0), 0),
      0
    );

    const unpaid = validOrders.filter((o) => o.bayarStatus === 'Belum Lunas');
    const unpaidNominal = unpaid.reduce((acc, o) => acc + this.calcOrderTotals(o).total, 0);

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setEl('poTotalSpend', this.formatRupiah(totalSpend));
    setEl('poTotalCountSub', `Dari ${validOrders.length} Purchase Order aktif`);
    setEl('poInTransitCount', `${inTransit.length} PO`);
    setEl('poInTransitNominal', `Senilai ${this.formatRupiah(inTransitNominal)}`);
    setEl('poReceivedCount', `${received.length} PO`);
    setEl('poReceivedUnits', `${receivedUnits.toLocaleString('id-ID')} unit masuk stok`);
    setEl('poUnpaidNominal', this.formatRupiah(unpaidNominal));
    setEl('poUnpaidCount', `${unpaid.length} PO belum lunas`);
  },

  renderSmartRestockBanner() {
    this.syncLowStockButtonState();

    const banner = document.getElementById('poSmartRestockBanner');
    const textEl = document.getElementById('poSmartRestockText');
    if (!banner || !textEl) return;

    const lowProducts = this.getLowStockProducts();
    if (!lowProducts.length) {
      banner.classList.add('d-none');
      return;
    }

    banner.classList.remove('d-none');
    const names = lowProducts
      .slice(0, 2)
      .map((p) => `${this.escapeHtml(p.nama)} (${this.getSafeStock(p)} pcs)`)
      .join(', ');
    const extra = lowProducts.length > 2 ? ` & ${lowProducts.length - 2} produk lainnya` : '';
    textEl.innerHTML = `Stok menipis pada <strong>${names}${extra}</strong>. Siap dibuatkan PO otomatis.`;
  },

  getStatusBadgeHtml(status) {
    if (status === 'Diterima') {
      return `<span class="kpi-growth positive"><i class="bi bi-check-circle-fill me-1"></i>${this.escapeHtml(this.t('po.stReceived', 'Diterima'))}</span>`;
    }
    if (status === 'Dalam Perjalanan') {
      return `<span class="badge rounded-pill bg-primary-subtle text-primary px-2 py-1"><i class="bi bi-truck me-1"></i>${this.escapeHtml(this.t('po.stInTransit', 'Dalam Perjalanan'))}</span>`;
    }
    if (status === 'Dibatalkan') {
      return `<span class="badge rounded-pill bg-danger-subtle text-danger px-2 py-1">${this.escapeHtml(this.t('po.stCancelled', 'Dibatalkan'))}</span>`;
    }
    return `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis px-2 py-1"><i class="bi bi-hourglass-split me-1"></i>${this.escapeHtml(this.t('po.stProcessing', 'Diproses'))}</span>`;
  },

  renderTable() {
    const tbody = document.getElementById('pembelianTableBody');
    if (!tbody) return;

    const keyword = (document.getElementById('searchPembelianInput')?.value || '').trim().toLowerCase();
    const statusFilter = document.getElementById('filterStatusPembelian')?.value || 'ALL';
    const bayarFilter = document.getElementById('filterBayarPembelian')?.value || 'ALL';

    const filtered = this.orders.filter((o) => {
      const matchStatus = statusFilter === 'ALL' || o.status === statusFilter;
      const matchBayar = bayarFilter === 'ALL' || o.bayarStatus === bayarFilter;
      const itemText = (o.items || [])
        .map((i) => `${String(i.nama || '')} ${String(i.sku || '')}`.toLowerCase())
        .join(' ');
      const matchQuery =
        !keyword ||
        o.id.toLowerCase().includes(keyword) ||
        o.supplier.toLowerCase().includes(keyword) ||
        itemText.includes(keyword);
      return matchStatus && matchBayar && matchQuery;
    });

    if (!filtered.length) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" class="text-center text-muted py-4">
            <i class="bi bi-inbox fs-4 d-block mb-1"></i>
            Tidak ada Purchase Order yang sesuai filter.
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .map((o) => {
        const safeId = this.escapeHtml(o.id);
        const items = Array.isArray(o.items) ? o.items : [];
        const { total } = this.calcOrderTotals(o);
        const totalQty = items.reduce((s, it) => s + Number(it.qty || 0), 0);
        const firstItem = items[0]
          ? `${this.escapeHtml(items[0].nama)} (${Number(items[0].qty) || 0} pcs)`
          : '-';
        const moreText = items.length > 1 ? ` +${items.length - 1} item lainnya` : '';

        const payBadge =
          o.bayarStatus === 'Lunas'
            ? `<span class="badge rounded-pill bg-success-subtle text-success">Lunas</span>`
            : `<span class="badge rounded-pill bg-danger-subtle text-danger">Belum Lunas</span>`;

        const quickReceiveBtn =
          o.status !== 'Diterima' && o.status !== 'Dibatalkan'
            ? `<button type="button" class="btn-quick-receive" data-quick-receive="${safeId}" title="Konfirmasi barang tiba &amp; tambah stok">
                 <i class="bi bi-box-arrow-in-down"></i>
                 <span>Terima</span>
               </button>`
            : '';

        return `
          <tr data-po-id="${safeId}">
            <td>
              <strong class="text-dark">#${safeId}</strong>
              <div class="text-muted fw-normal" style="font-size: 0.72rem;">${this.escapeHtml(o.tanggal)}</div>
            </td>
            <td>
              <div class="fw-bold text-dark">${this.escapeHtml(o.supplier)}</div>
              <div class="text-muted fw-normal" style="font-size: 0.72rem;">ETA: ${this.escapeHtml(o.eta || '-')}</div>
            </td>
            <td>
              <div class="text-dark" style="font-size: 0.82rem;">${firstItem}<span class="text-muted">${moreText}</span></div>
              <div class="text-muted fw-normal" style="font-size: 0.72rem;">Total ${totalQty} unit</div>
            </td>
            <td class="fw-bold text-dark">${this.formatRupiah(total)}</td>
            <td>
              ${payBadge}
              <div class="text-muted fw-normal mt-1" style="font-size: 0.7rem;">${this.escapeHtml(o.metode)}</div>
            </td>
            <td>${this.getStatusBadgeHtml(o.status)}</td>
            <td class="text-end" onclick="event.stopPropagation();">
              <div class="po-table-actions">
                ${quickReceiveBtn}
                <button type="button" class="btn-po-eye" data-open-po="${safeId}" title="Lihat Detail PO" aria-label="Lihat Detail PO">
                  <i class="bi bi-eye"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    tbody.querySelectorAll('tr[data-po-id]').forEach((row) => {
      row.addEventListener('click', () => {
        this.openDetailModal(row.getAttribute('data-po-id'));
      });
    });

    tbody.querySelectorAll('[data-open-po]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.openDetailModal(btn.getAttribute('data-open-po'));
      });
    });

    tbody.querySelectorAll('[data-quick-receive]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.receivePoGoods(btn.getAttribute('data-quick-receive'));
      });
    });
  },

  /* ==================== CREATE PO MODAL & CART ==================== */

  openCreateModal(autoFillLowStock = false) {
    this.cart = [];
    this.cartError = false;
    this.populateProductDropdown();

    const supplierSelect = document.getElementById('poSupplierPreset');
    const supplierCustom = document.getElementById('poSupplierCustomInput');
    if (supplierSelect) supplierSelect.selectedIndex = 0;
    if (supplierCustom) {
      supplierCustom.value = '';
      supplierCustom.classList.add('d-none');
      supplierCustom.classList.remove('is-invalid');
    }

    const etaInput = document.getElementById('poEtaDate');
    if (etaInput) etaInput.value = this.getLocalIsoDate(2);

    const statusInput = document.getElementById('poInitialStatus');
    const methodInput = document.getElementById('poPaymentMethod');
    const payStatusInput = document.getElementById('poPaymentStatus');
    const qtyInput = document.getElementById('poProductQty');
    const shipInput = document.getElementById('poShippingInput');
    const discInput = document.getElementById('poDiscountInput');
    if (statusInput) statusInput.value = 'Diproses';
    if (methodInput) methodInput.selectedIndex = 0;
    if (payStatusInput) payStatusInput.value = 'Lunas';
    if (qtyInput) qtyInput.value = '10';
    if (shipInput) shipInput.value = '0';
    if (discInput) discInput.value = '0';

    this.syncLowStockButtonState();

    if (autoFillLowStock) {
      this.fillLowStockToCart();
    }

    this.renderCart();

    const modalEl = document.getElementById('modalBuatPembelian');
    if (modalEl && typeof bootstrap !== 'undefined') {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  },

  populateProductDropdown() {
    const select = document.getElementById('poProductSelect');
    const btnAdd = document.getElementById('btnPoAddItem');
    if (!select) return;

    const products = this.getCatalogProducts();
    if (!products.length) {
      select.innerHTML = `<option value="">${this.isEnglish() ? 'No products in catalog' : 'Katalog produk kosong'}</option>`;
      if (btnAdd) btnAdd.disabled = true;
      return;
    }

    if (btnAdd) btnAdd.disabled = false;
    const remLabel = this.t('po.remStock', this.isEnglish() ? 'Stock left' : 'Sisa Stok');
    select.innerHTML = products
      .map(
        (p) =>
          `<option value="${this.escapeHtml(p.sku)}" data-harga="${Number(p.harga) || 0}" data-nama="${this.escapeHtml(p.nama)}">
            ${this.escapeHtml(p.nama)} (${this.escapeHtml(remLabel)}: ${this.getSafeStock(p)})
          </option>`
      )
      .join('');

    this.syncDefaultUnitCost();
  },

  syncDefaultUnitCost() {
    const select = document.getElementById('poProductSelect');
    const costInput = document.getElementById('poUnitCostInput');
    if (!select || !costInput) return;

    const opt = select.options[select.selectedIndex];
    const sellPrice = Number(opt?.getAttribute('data-harga')) || 50000;
    costInput.value = Math.max(0, Math.round((sellPrice * 0.6) / 500) * 500);
  },

  fillLowStockToCart() {
    const products = this.getCatalogProducts();
    if (!products.length) {
      this.syncLowStockButtonState();
      this.showToast(
        this.isEnglish()
          ? 'Product catalog is empty. Add a product first.'
          : 'Katalog produk masih kosong. Tambahkan produk terlebih dahulu.',
        'warning'
      );
      return false;
    }

    const lowItems = this.getLowStockProducts();
    if (!lowItems.length) {
      this.syncLowStockButtonState();
      this.showToast(
        this.isEnglish()
          ? 'All product stock is already sufficient! No low-stock items right now.'
          : 'Semua stok produk sudah cukup! Tidak ada stok yang menipis saat ini.',
        'info'
      );
      return false;
    }

    let addedCount = 0;
    let updatedCount = 0;

    lowItems.forEach((p) => {
      const currentStock = this.getSafeStock(p);
      const neededQty = Math.max(10, this.IDEAL_STOCK_TARGET - currentStock);
      const estCost = Math.max(0, Math.round((Number(p.harga || 50000) * 0.6) / 500) * 500);
      const pSku = String(p.sku || '').toLowerCase();
      const existing = this.cart.find((c) => pSku && String(c.sku || '').toLowerCase() === pSku);

      if (existing) {
        if (existing.qty < neededQty) {
          existing.qty = neededQty;
          updatedCount += 1;
        }
      } else {
        this.cart.push({
          sku: p.sku,
          nama: p.nama,
          qty: neededQty,
          hargaBeli: estCost
        });
        addedCount += 1;
      }
    });

    if (addedCount === 0 && updatedCount === 0) {
      this.showToast(
        this.isEnglish()
          ? 'All low-stock products are already in the PO list with sufficient quantity.'
          : 'Semua produk menipis sudah masuk ke daftar PO dengan jumlah cukup.',
        'info'
      );
      return false;
    }

    this.cartError = false;
    const isEn = this.isEnglish();
    let msg;
    if (addedCount > 0 && updatedCount > 0) {
      msg = isEn
        ? `${addedCount} low-stock products added & ${updatedCount} quantities updated!`
        : `${addedCount} produk menipis ditambahkan & ${updatedCount} jumlah diperbarui!`;
    } else if (addedCount > 0) {
      msg = isEn
        ? `${addedCount} low-stock products added to the PO list!`
        : `${addedCount} produk menipis otomatis dimasukkan ke daftar PO!`;
    } else {
      msg = isEn
        ? `Updated quantities for ${updatedCount} low-stock products to ideal target!`
        : `Jumlah ${updatedCount} produk menipis diperbarui ke target stok ideal!`;
    }

    this.showToast(msg, 'success');
    return true;
  },

  handleAddCartItem() {
    const select = document.getElementById('poProductSelect');
    const qtyInput = document.getElementById('poProductQty');
    const costInput = document.getElementById('poUnitCostInput');
    if (!select || !qtyInput || !costInput) return;

    const sku = select.value;
    if (!sku) {
      this.showToast(
        this.isEnglish()
          ? 'Select a valid product first.'
          : 'Pilih produk yang valid terlebih dahulu.',
        'warning'
      );
      return;
    }

    const parsedQty = parseInt(qtyInput.value, 10);
    if (!Number.isFinite(parsedQty) || parsedQty < 1) {
      qtyInput.focus();
      this.showToast(
        this.isEnglish() ? 'Minimum PO quantity is 1.' : 'Jumlah unit PO minimal 1.',
        'warning'
      );
      return;
    }

    const opt = select.options[select.selectedIndex];
    const nama = opt?.getAttribute('data-nama') || sku;
    const hargaBeli = Math.max(0, Math.round(Number(costInput.value) || 0));
    const skuLower = String(sku).toLowerCase();

    const existing = this.cart.find((c) => String(c.sku || '').toLowerCase() === skuLower);
    if (existing) {
      existing.qty += parsedQty;
      existing.hargaBeli = hargaBeli;
    } else {
      this.cart.push({ sku, nama, qty: parsedQty, hargaBeli });
    }

    this.cartError = false;
    qtyInput.value = '10';
    this.renderCart();
    this.showToast(
      this.isEnglish()
        ? `${nama} (${parsedQty} pcs) added to the PO list.`
        : `${nama} (${parsedQty} unit) ditambahkan ke keranjang PO.`,
      'success'
    );
  },

  renderCart() {
    const container = document.getElementById('poCartContainer');
    if (!container) return;

    if (!this.cart.length) {
      const isEn = this.isEnglish();
      if (this.cartError) {
        container.innerHTML = `
          <div class="alert alert-danger d-flex align-items-center gap-2 py-2 px-3 mb-0 small" role="alert">
            <i class="bi bi-exclamation-triangle-fill flex-shrink-0"></i>
            <div>
              <strong>${isEn ? 'No products added yet!' : 'Produk belum ditambahkan!'}</strong>
              ${isEn ? 'Add at least 1 product before saving this Purchase Order.' : 'Tambahkan minimal 1 produk sebelum menyimpan Purchase Order.'}
            </div>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="text-center text-muted py-3 px-2 small border border-dashed rounded-3">
            <i class="bi bi-cart-x fs-5 d-block mb-1 opacity-75"></i>
            <div class="fw-semibold text-dark">${isEn ? 'No products added yet.' : 'Produk belum ditambahkan.'}</div>
            <div style="font-size: 0.74rem;">
              ${isEn
                ? 'Choose a product above and click Add, or use Auto-Fill Low Stock.'
                : 'Pilih produk di atas lalu klik Tambah, atau gunakan Isi Otomatis Stok Menipis.'}
            </div>
          </div>
        `;
      }
      this.updateCartSummary();
      return;
    }

    this.cartError = false;
    const costLabel = this.t('po.costUnit', this.isEnglish() ? 'Buy price' : 'Harga beli');

    container.innerHTML = this.cart
      .map(
        (item, idx) => `
        <div class="pos-cart-item">
          <div>
            <div class="fw-bold text-dark" style="font-size: 0.84rem;">${this.escapeHtml(item.nama)}</div>
            <div class="text-muted" style="font-size: 0.72rem;">SKU: ${this.escapeHtml(item.sku)} • ${this.escapeHtml(costLabel)} ${this.formatRupiah(item.hargaBeli)}/unit</div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <div class="stock-stepper">
              <button type="button" class="stock-step-btn" data-po-dec="${idx}" aria-label="Kurangi jumlah">-</button>
              <input type="number" class="stock-step-input" value="${Number(item.qty) || 1}" min="1" data-po-qty="${idx}" aria-label="Jumlah item" />
              <button type="button" class="stock-step-btn" data-po-inc="${idx}" aria-label="Tambah jumlah">+</button>
            </div>
            <strong class="text-dark" style="text-align: right; font-size: 0.84rem;">
              ${this.formatRupiah((Number(item.qty) || 0) * (Number(item.hargaBeli) || 0))}
            </strong>
            <button type="button" class="btn-delete-row" data-po-del="${idx}" aria-label="Hapus item">
              <i class="bi bi-trash"></i>
            </button>
          </div>
        </div>
      `
      )
      .join('');

    container.querySelectorAll('[data-po-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-po-dec'));
        if (this.cart[i] && this.cart[i].qty > 1) {
          this.cart[i].qty -= 1;
          this.renderCart();
        }
      });
    });

    container.querySelectorAll('[data-po-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-po-inc'));
        if (this.cart[i]) {
          this.cart[i].qty += 1;
          this.renderCart();
        }
      });
    });

    container.querySelectorAll('[data-po-qty]').forEach((inp) => {
      inp.addEventListener('change', () => {
        const i = Number(inp.getAttribute('data-po-qty'));
        if (this.cart[i]) {
          this.cart[i].qty = Math.max(1, parseInt(inp.value, 10) || 1);
          this.renderCart();
        }
      });
    });

    container.querySelectorAll('[data-po-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-po-del'));
        const removed = this.cart.splice(i, 1)[0];
        this.renderCart();
        if (removed) {
          this.showToast(
            this.isEnglish()
              ? `${removed.nama} removed from the PO list.`
              : `${removed.nama} dihapus dari keranjang PO.`,
            'info'
          );
        }
      });
    });

    this.updateCartSummary();
  },

  updateCartSummary() {
    const subtotal = this.cart.reduce(
      (s, it) => s + (Number(it.qty) || 0) * (Number(it.hargaBeli) || 0),
      0
    );
    const ongkir = Math.max(0, Number(document.getElementById('poShippingInput')?.value) || 0);
    const rawDiskon = Math.max(0, Number(document.getElementById('poDiscountInput')?.value) || 0);
    const diskon = Math.min(rawDiskon, subtotal + ongkir);
    const grandTotal = Math.max(0, subtotal + ongkir - diskon);

    const subEl = document.getElementById('poSubtotalText');
    const grandEl = document.getElementById('poGrandTotalText');
    if (subEl) subEl.textContent = this.formatRupiah(subtotal);
    if (grandEl) grandEl.textContent = this.formatRupiah(grandTotal);
  },

  handleSubmitNewPo() {
    if (!this.cart.length) {
      this.cartError = true;
      this.renderCart();
      document.getElementById('poCartContainer')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      document.getElementById('poProductSelect')?.focus();
      this.showToast(
        this.isEnglish()
          ? 'No products added yet! Add at least 1 product to this Purchase Order.'
          : 'Produk belum ditambahkan! Tambahkan minimal 1 produk ke dalam Purchase Order.',
        'warning'
      );
      return;
    }

    const preset = document.getElementById('poSupplierPreset')?.value || 'PT Nusantara Roastery';
    const customInput = document.getElementById('poSupplierCustomInput');
    const customName = (customInput?.value || '').trim();
    if (preset === 'CUSTOM' && !customName) {
      customInput?.classList.add('is-invalid');
      customInput?.focus();
      this.showToast(
        this.isEnglish() ? 'Please enter the supplier name.' : 'Isi nama supplier terlebih dahulu.',
        'warning'
      );
      return;
    }
    const supplier = preset === 'CUSTOM' ? customName : preset;

    const subtotal = this.cart.reduce(
      (s, it) => s + (Number(it.qty) || 0) * (Number(it.hargaBeli) || 0),
      0
    );
    const ongkir = Math.max(0, Number(document.getElementById('poShippingInput')?.value) || 0);
    const discInput = document.getElementById('poDiscountInput');
    const diskon = Math.max(0, Number(discInput?.value) || 0);

    if (diskon > subtotal + ongkir) {
      discInput?.focus();
      this.showToast(
        this.isEnglish()
          ? 'Discount cannot exceed subtotal + shipping.'
          : 'Diskon tidak boleh melebihi total subtotal + ongkos kirim.',
        'warning'
      );
      return;
    }

    const etaRaw = document.getElementById('poEtaDate')?.value || '';
    const etaFormatted = this.formatIsoToDisplayDate(etaRaw);
    const todayFormatted = new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    const status = document.getElementById('poInitialStatus')?.value || 'Diproses';
    const metode = document.getElementById('poPaymentMethod')?.value || 'Transfer Bank';
    const bayarStatus = document.getElementById('poPaymentStatus')?.value || 'Lunas';

    const newPo = this.normalizeOrder({
      id: this.generateNextPoId(),
      supplier,
      tanggal: todayFormatted,
      eta: etaFormatted,
      metode,
      bayarStatus,
      status,
      ongkir,
      diskon,
      items: this.cart.map((c) => ({ ...c }))
    });

    this.orders.unshift(newPo);
    if (!this.saveOrders()) {
      this.orders.shift();
      this.showToast(
        this.isEnglish()
          ? 'Failed to save Purchase Order to browser storage.'
          : 'Gagal menyimpan Purchase Order ke penyimpanan browser.',
        'danger'
      );
      return;
    }

    this.cart = [];
    this.cartError = false;

    let addedInfo = { matched: 0, addedUnits: 0 };
    if (status === 'Diterima') {
      addedInfo = this.applyStockAddition(newPo.items);
    }

    const modalEl = document.getElementById('modalBuatPembelian');
    if (modalEl && typeof bootstrap !== 'undefined') {
      bootstrap.Modal.getOrCreateInstance(modalEl).hide();
    }

    this.renderAll();

    if (status === 'Diterima' && addedInfo.addedUnits === 0) {
      this.showToast(
        `PO #${newPo.id} disimpan, tapi tidak ada SKU yang cocok di katalog (stok tidak berubah).`,
        'warning'
      );
    } else if (status === 'Diterima') {
      this.showToast(
        `PO #${newPo.id} disimpan & +${addedInfo.addedUnits} unit masuk ke stok gudang!`,
        'success'
      );
    } else {
      this.showToast(`Purchase Order #${newPo.id} berhasil diterbitkan!`, 'success');
    }
  },

  /* ==================== STOCK SYNC & ACTIONS ==================== */

  applyStockAddition(items) {
    const prodRef = this.getCatalogRef();
    let products = prodRef && Array.isArray(prodRef.products) ? prodRef.products : null;

    if (!products) {
      try {
        const saved = localStorage.getItem(this.CATALOG_KEY);
        const parsed = saved ? JSON.parse(saved) : null;
        if (Array.isArray(parsed)) products = parsed;
      } catch (_) {}
    }

    if (!Array.isArray(products)) return { matched: 0, addedUnits: 0 };

    let matched = 0;
    let addedUnits = 0;
    (items || []).forEach((it) => {
      const itSku = String(it.sku || '').toLowerCase();
      const itNama = String(it.nama || '').toLowerCase();
      const qty = Math.max(0, Number(it.qty || 0));
      const prod =
        (itSku && products.find((p) => String(p.sku || '').toLowerCase() === itSku)) ||
        (itNama && products.find((p) => String(p.nama || '').toLowerCase() === itNama)) ||
        null;

      if (prod) {
        prod.stok = this.getSafeStock(prod) + qty;
        matched += 1;
        addedUnits += qty;
      }
    });

    if (matched > 0) {
      if (prodRef && typeof prodRef.saveProducts === 'function') {
        prodRef.saveProducts();
      } else {
        try {
          localStorage.setItem(this.CATALOG_KEY, JSON.stringify(products));
        } catch (_) {}
      }

      if (prodRef && typeof prodRef.renderAll === 'function') prodRef.renderAll();
      if (typeof OrionStok !== 'undefined' && typeof OrionStok.render === 'function') OrionStok.render();
      if (typeof OrionOpname !== 'undefined' && typeof OrionOpname.render === 'function') OrionOpname.render();
      if (typeof OrionRiwayat !== 'undefined' && typeof OrionRiwayat.render === 'function') OrionRiwayat.render();

      window.dispatchEvent(new CustomEvent('orion:stock-updated', { detail: { source: 'pembelian' } }));
    }

    return { matched, addedUnits };
  },

  refreshDetailIfOpen(poId) {
    const modalEl = document.getElementById('modalDetailPembelian');
    if (this.activePoId === poId && modalEl && modalEl.classList.contains('show')) {
      const po = this.orders.find((o) => o.id === poId);
      if (po) this.renderDetailModalContent(po);
    }
  },

  receivePoGoods(poId) {
    const po = this.orders.find((o) => o.id === poId);
    if (!po || po.status === 'Diterima' || po.status === 'Dibatalkan') return;

    const prevStatus = po.status;
    po.status = 'Diterima';
    if (!this.saveOrders()) {
      po.status = prevStatus;
      this.showToast('Gagal menyimpan perubahan status PO.', 'danger');
      return;
    }

    const { addedUnits } = this.applyStockAddition(po.items);
    this.renderAll();
    this.refreshDetailIfOpen(poId);

    this.showToast(
      addedUnits > 0
        ? `Barang #${po.id} diterima! +${addedUnits} unit ditambahkan ke stok gudang.`
        : `Status #${po.id} diubah ke Diterima, tapi tidak ada SKU cocok di katalog (stok tidak bertambah).`,
      addedUnits > 0 ? 'success' : 'warning'
    );
  },

  updatePoStatus(poId, newStatus) {
    const po = this.orders.find((o) => o.id === poId);
    if (!po || po.status === 'Diterima' || po.status === 'Dibatalkan') return;

    if (newStatus === 'Diterima') {
      this.receivePoGoods(poId);
      return;
    }

    const prevStatus = po.status;
    po.status = newStatus;
    if (!this.saveOrders()) {
      po.status = prevStatus;
      this.showToast('Gagal menyimpan perubahan status PO.', 'danger');
      return;
    }

    this.renderAll();
    this.refreshDetailIfOpen(poId);
    this.showToast(
      `Status #${po.id} diperbarui menjadi "${newStatus}".`,
      newStatus === 'Dibatalkan' ? 'warning' : 'info'
    );
  },

  markPoPaid(poId) {
    const po = this.orders.find((o) => o.id === poId);
    if (!po || po.status === 'Dibatalkan' || po.bayarStatus === 'Lunas') return;

    const prevBayar = po.bayarStatus;
    po.bayarStatus = 'Lunas';
    if (!this.saveOrders()) {
      po.bayarStatus = prevBayar;
      this.showToast('Gagal menyimpan perubahan status pembayaran.', 'danger');
      return;
    }

    this.renderAll();
    this.refreshDetailIfOpen(poId);
    this.showToast(`Tagihan #${po.id} telah ditandai Lunas!`, 'success');
  },

  /* ==================== DETAIL MODAL ==================== */

  renderDetailModalContent(po) {
    const { subtotal, ongkir, diskon, total } = this.calcOrderTotals(po);

    const subEl = document.getElementById('poDetailSubtitle');
    if (subEl) subEl.textContent = `#${po.id} • ${po.supplier}`;

    const payStatusLabel =
      po.bayarStatus === 'Lunas'
        ? this.t('common.paid', 'Lunas')
        : this.t('poDetail.unpaid', 'Belum Lunas');

    const bodyEl = document.getElementById('poDetailBody');
    if (bodyEl) {
      const itemsHtml = (po.items || [])
        .map(
          (it) => `
          <div class="receipt-line">
            <div>
              <div class="fw-semibold text-dark">${this.escapeHtml(it.nama)}</div>
              <div class="text-muted" style="font-size: 0.72rem;">${Number(it.qty) || 0} pcs × ${this.formatRupiah(it.hargaBeli)}</div>
            </div>
            <strong class="text-dark">${this.formatRupiah((Number(it.qty) || 0) * (Number(it.hargaBeli) || 0))}</strong>
          </div>
        `
        )
        .join('');

      bodyEl.innerHTML = `
        <div class="d-flex justify-content-between align-items-start border-bottom pb-2 mb-2">
          <div>
            <div class="fw-extrabold text-dark fs-6">PURCHASE ORDER</div>
            <div class="text-muted" style="font-size: 0.75rem;">${this.escapeHtml(this.t('poDetail.date', 'Tanggal'))}: ${this.escapeHtml(po.tanggal)} • ETA: ${this.escapeHtml(po.eta || '-')}</div>
          </div>
          <div>${this.getStatusBadgeHtml(po.status)}</div>
        </div>

        <div class="mb-2 pb-2 border-bottom">
          <div class="receipt-line"><span class="text-muted">${this.escapeHtml(this.t('poDetail.supplier', 'Supplier'))}</span><strong>${this.escapeHtml(po.supplier)}</strong></div>
          <div class="receipt-line"><span class="text-muted">${this.escapeHtml(this.t('poDetail.payment', 'Pembayaran'))}</span><span>${this.escapeHtml(po.metode)} (${this.escapeHtml(payStatusLabel)})</span></div>
        </div>

        <div class="mb-2 pb-2 border-bottom">
          ${itemsHtml || `<div class="text-muted small py-2">${this.isEnglish() ? 'No items recorded.' : 'Tidak ada item.'}</div>`}
        </div>

        <div>
          <div class="receipt-line text-muted"><span>${this.escapeHtml(this.t('po.subtotalLabel', 'Subtotal'))}</span><span>${this.formatRupiah(subtotal)}</span></div>
          <div class="receipt-line text-muted"><span>${this.escapeHtml(this.t('poDetail.shipping', 'Ongkos Kirim'))}</span><span>+ ${this.formatRupiah(ongkir)}</span></div>
          <div class="receipt-line text-success"><span>${this.escapeHtml(this.t('po.discountLabel', 'Diskon Supplier'))}</span><span>- ${this.formatRupiah(diskon)}</span></div>
          <div class="receipt-line pt-2 mt-1 border-top">
            <strong class="text-dark">${this.escapeHtml(this.t('po.grandTotalLabel', 'Total Tagihan'))}</strong>
            <strong class="fs-5 text-danger">${this.formatRupiah(total)}</strong>
          </div>
        </div>
      `;
    }

    const isDone = po.status === 'Diterima' || po.status === 'Dibatalkan';
    const canReceive = !isDone;
    const canShip = po.status === 'Diproses';
    const canPay = po.bayarStatus !== 'Lunas' && po.status !== 'Dibatalkan';
    const canCancel = !isDone;

    document.getElementById('poDetailPrimaryWrap')?.classList.toggle('d-none', !canReceive);
    document.getElementById('btnPoReceiveGoods')?.classList.toggle('d-none', !canReceive);
    document.getElementById('btnPoMarkShipped')?.classList.toggle('d-none', !canShip);
    document.getElementById('btnPoMarkPaid')?.classList.toggle('d-none', !canPay);
    document.getElementById('btnPoCancelOrder')?.classList.toggle('d-none', !canCancel);
    document.getElementById('poDetailDangerWrap')?.classList.toggle('d-none', !canCancel);

    const secondaryGrid = document.getElementById('poDetailSecondaryGrid');
    if (secondaryGrid) {
      const visibleCount = Array.from(secondaryGrid.querySelectorAll('button')).filter(
        (btn) => !btn.classList.contains('d-none')
      ).length;
      secondaryGrid.dataset.count = String(Math.max(1, visibleCount));
    }
  },

  openDetailModal(poId) {
    const po = this.orders.find((o) => o.id === poId);
    if (!po) return;

    this.activePoId = poId;
    this.renderDetailModalContent(po);

    const modalEl = document.getElementById('modalDetailPembelian');
    if (modalEl && typeof bootstrap !== 'undefined') {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  },

  /* ==================== CLIPBOARD & EXPORT ==================== */

  async copyPoToClipboard(poId) {
    const po = this.orders.find((o) => o.id === poId);
    if (!po) return;

    const { total } = this.calcOrderTotals(po);
    const text = [
      `*PURCHASE ORDER ORION — #${po.id}*`,
      `Kepada: ${po.supplier}`,
      `Tanggal: ${po.tanggal} | Target Tiba: ${po.eta || '-'}`,
      `--------------------------------`,
      ...(po.items || []).map(
        (it) =>
          `• ${it.nama} (${Number(it.qty) || 0} pcs) = ${this.formatRupiah(
            (Number(it.qty) || 0) * (Number(it.hargaBeli) || 0)
          )}`
      ),
      `--------------------------------`,
      `*Total Tagihan: ${this.formatRupiah(total)}* (${po.metode} - ${po.bayarStatus})`,
      `Mohon konfirmasi ketersediaan & jadwal kirim. Terima kasih!`
    ].join('\n');

    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        copied = true;
      } catch (_) {}
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (_) {}
    }

    this.showToast(
      copied
        ? `Format PO #${po.id} disalin! Siap ditempel ke WhatsApp supplier.`
        : `Gagal menyalin format PO #${po.id} secara otomatis.`,
      copied ? 'success' : 'danger'
    );
  },

  exportCsv() {
    const headers = [
      'No PO',
      'Tanggal',
      'ETA',
      'Supplier',
      'Jumlah Item',
      'Total Tagihan',
      'Metode',
      'Status Bayar',
      'Status Pengiriman'
    ];
    const rows = this.orders.map((o) => {
      const { total } = this.calcOrderTotals(o);
      const totalUnit = (o.items || []).reduce((s, it) => s + Number(it.qty || 0), 0);
      return [
        o.id,
        o.tanggal,
        o.eta || '-',
        o.supplier,
        totalUnit,
        total,
        o.metode,
        o.bayarStatus,
        o.status
      ]
        .map((cell) => this.escapeCsvCell(cell))
        .join(',');
    });

    const csvString = '\uFEFF' + [headers.map((h) => this.escapeCsvCell(h)).join(','), ...rows].join('\n');
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'laporan-pembelian-orion.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    this.showToast('Laporan Pembelian CSV berhasil diunduh!', 'success');
  },

  /* ==================== CHARTS ==================== */

  renderSpendChart(mode = 'recent') {
    const canvas = document.getElementById('pembelianSpendChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const existing = Chart.getChart(canvas);
    if (existing) existing.destroy();

    const validOrders = this.orders.filter((o) => o.status !== 'Dibatalkan');

    if (mode === 'status') {
      const statuses = ['Diproses', 'Dalam Perjalanan', 'Diterima'];
      const totals = statuses.map((st) =>
        validOrders
          .filter((o) => o.status === st)
          .reduce((sum, o) => sum + this.calcOrderTotals(o).total, 0)
      );

      this.spendChart = new Chart(canvas, {
        type: 'bar',
        data: {
          labels: statuses,
          datasets: [
            {
              label: 'Nilai PO (Rp)',
              data: totals,
              backgroundColor: ['#FF9A5A', '#29C5F6', '#5CE18E'],
              borderRadius: 10,
              barThickness: 34
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: (ctx) => this.formatRupiah(ctx.raw) } }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: { callback: (v) => 'Rp ' + (v / 1000000).toFixed(1) + ' jt' }
            },
            x: { grid: { display: false } }
          }
        }
      });
      return;
    }

    const recent = [...validOrders].slice(0, 6).reverse();
    this.spendChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: recent.map((o) => `#${o.id.replace(/^PO-\d{4}-/, '')}`),
        datasets: [
          {
            label: 'Total Tagihan PO',
            data: recent.map((o) => this.calcOrderTotals(o).total),
            backgroundColor: '#FF7A45',
            hoverBackgroundColor: '#FF6B35',
            borderRadius: 10,
            barThickness: 30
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
              label: (ctx) => `${recent[ctx.dataIndex]?.supplier || ''}: ${this.formatRupiah(ctx.raw)}`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (v) => 'Rp ' + (v / 1000000).toFixed(1) + ' jt' }
          },
          x: { grid: { display: false } }
        }
      }
    });
  },

  renderSupplierChart(mode = 'supplier') {
    const canvas = document.getElementById('pembelianSupplierChart');
    if (!canvas || typeof Chart === 'undefined') return;

    const existing = Chart.getChart(canvas);
    if (existing) existing.destroy();

    const validOrders = this.orders.filter((o) => o.status !== 'Dibatalkan');

    const doughnutPercentPlugin = {
      id: 'poDoughnutPercentLabels',
      afterDatasetsDraw(chart) {
        const { ctx } = chart;
        const dataset = chart.data.datasets[0];
        if (!dataset || !Array.isArray(dataset.data)) return;

        const visibleTotal = dataset.data.reduce((sum, val, idx) => {
          if (typeof chart.getDataVisibility === 'function' && !chart.getDataVisibility(idx)) return sum;
          return sum + (Number(val) || 0);
        }, 0);
        if (visibleTotal <= 0) return;

        const meta = chart.getDatasetMeta(0);
        ctx.save();
        meta.data.forEach((arc, index) => {
          if (typeof chart.getDataVisibility === 'function' && !chart.getDataVisibility(index)) return;
          const value = Number(dataset.data[index]) || 0;
          const pct = (value / visibleTotal) * 100;
          if (pct < 6) return;

          const pos = arc.tooltipPosition();
          ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
          ctx.shadowBlur = 4;
          ctx.fillText(`${Math.round(pct)}%`, pos.x, pos.y);
        });
        ctx.restore();
      }
    };

    if (mode === 'payment') {
      const lunasTotal = validOrders
        .filter((o) => o.bayarStatus === 'Lunas')
        .reduce((s, o) => s + this.calcOrderTotals(o).total, 0);
      const tempoTotal = validOrders
        .filter((o) => o.bayarStatus === 'Belum Lunas')
        .reduce((s, o) => s + this.calcOrderTotals(o).total, 0);

      const values = [lunasTotal, tempoTotal];
      const grand = lunasTotal + tempoTotal;
      const baseLabels = ['Sudah Lunas', 'Belum Lunas / Tempo'];

      this.supplierChart = new Chart(canvas, {
        type: 'doughnut',
        plugins: [doughnutPercentPlugin],
        data: {
          labels: baseLabels.map((lbl, i) => {
            const pct = grand > 0 ? Math.round((values[i] / grand) * 100) : 0;
            return `${lbl} (${pct}%)`;
          }),
          datasets: [
            {
              data: values,
              backgroundColor: ['#5CE18E', '#FF7A45'],
              borderWidth: 2,
              borderColor: '#FFFFFF'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '60%',
          plugins: {
            legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } },
            tooltip: {
              callbacks: {
                label: (ctx) => {
                  const val = Number(ctx.raw) || 0;
                  const pct = grand > 0 ? ((val / grand) * 100).toFixed(1) : '0.0';
                  return ` ${this.formatRupiah(val)} (${pct}%)`;
                }
              }
            }
          }
        }
      });
      return;
    }

    const supplierMap = {};
    validOrders.forEach((o) => {
      supplierMap[o.supplier] = (supplierMap[o.supplier] || 0) + this.calcOrderTotals(o).total;
    });

    const entries = Object.entries(supplierMap).sort((a, b) => b[1] - a[1]);
    const totalAll = entries.reduce((sum, [, val]) => sum + val, 0);

    this.supplierChart = new Chart(canvas, {
      type: 'doughnut',
      plugins: [doughnutPercentPlugin],
      data: {
        labels: entries.map(([sup, val]) => {
          const pct = totalAll > 0 ? Math.round((val / totalAll) * 100) : 0;
          return `${sup} (${pct}%)`;
        }),
        datasets: [
          {
            data: entries.map(([, val]) => val),
            backgroundColor: ['#FF7A45', '#29C5F6', '#5CE18E', '#D95BFF', '#FDBA9A'],
            borderWidth: 2,
            borderColor: '#FFFFFF'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '58%',
        plugins: {
          legend: { position: 'bottom', labels: { boxWidth: 11, font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const val = Number(ctx.raw) || 0;
                const pct = totalAll > 0 ? ((val / totalAll) * 100).toFixed(1) : '0.0';
                return ` ${this.formatRupiah(val)} (${pct}%)`;
              }
            }
          }
        }
      }
    });
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => OrionPembelian.init());
} else {
  OrionPembelian.init();
}