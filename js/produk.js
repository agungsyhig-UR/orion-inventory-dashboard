const OrionProduk = {
  STORAGE_KEY: 'orion_katalog_produk_v2',
  VIEW_KEY: 'orion_produk_view_mode',
  compressedPhotoBase64: null,
  editingId: null,
  editingOriginalPhoto: null,
  currentView: 'grid',
  selectedKategori: 'ALL',
  searchQuery: '',
  origTextMap: new WeakMap(),

  defaultProducts: [
    {
      id: 1,
      sku: 'ORN-001',
      nama: 'Kopi Arabika Gayo 250g',
      kategori: 'Minuman',
      harga: 85000,
      stok: 142,
      catatan: 'Medium Roast • Whole Bean',
      foto: null
    },
    {
      id: 2,
      sku: 'ORN-002',
      nama: 'Tumbler Stainless Orion 500ml',
      kategori: 'Merchandise',
      harga: 149000,
      stok: 64,
      catatan: 'Double Wall • Matte Orange',
      foto: null
    },
    {
      id: 3,
      sku: 'ORN-003',
      nama: 'Matcha Ceremonial Tin 100g',
      kategori: 'Minuman',
      harga: 175000,
      stok: 12,
      catatan: 'First Harvest Uji Kyoto',
      foto: null
    },
    {
      id: 4,
      sku: 'ORN-004',
      nama: 'Dripper V60 Ceramic White',
      kategori: 'Alat Seduh',
      harga: 120000,
      stok: 38,
      catatan: 'Ukuran 02 (1–4 Cups)',
      foto: null
    }
  ],

  escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  },

  isEn() {
    return (localStorage.getItem('orion_active_lang') || 'ID') === 'EN';
  },

  trCategory(cat) {
    if (!this.isEn()) return cat;
    const map = {
      Minuman: 'Beverages',
      Makanan: 'Food',
      Merchandise: 'Merchandise',
      'Alat Seduh': 'Brewing Gear',
      Lainnya: 'Others'
    };
    return map[cat] || cat;
  },

  getModalUiRefs() {
    const stockInput = document.getElementById('inputProdukStok');
    return {
      titleEl:
        document.getElementById('modalProdukTitle') ||
        this.modalEl?.querySelector('.modal-title') ||
        null,
      subtitleEl:
        document.getElementById('modalProdukSubtitle') ||
        this.modalEl?.querySelector('.modal-header .text-white-50') ||
        null,
      stockLabelEl:
        document.getElementById('labelProdukStok') ||
        stockInput?.closest('.col-6, .col-12')?.querySelector('label') ||
        null,
      submitTextEl:
        document.getElementById('btnSubmitProdukText') ||
        this.form?.querySelector('button[type="submit"] span') ||
        null
    };
  },

  updateModalModeUI() {
    const en = this.isEn();
    const isEdit = this.editingId !== null && this.editingId !== '';
    const { titleEl, subtitleEl, stockLabelEl, submitTextEl } = this.getModalUiRefs();

    if (titleEl) {
      titleEl.textContent = isEdit
        ? (en ? 'Edit Product' : 'Edit Produk')
        : (en ? 'Add New Product' : 'Tambah Produk Baru');
    }

    if (subtitleEl) {
      subtitleEl.textContent = isEdit
        ? (en ? 'Update photo, name, price, stock, or product details' : 'Perbarui foto, nama, harga, stok, atau detail produk')
        : (en ? 'Fill in photo, name, price & product details' : 'Lengkapi foto, nama, harga & detail produk');
    }

    if (stockLabelEl) {
      stockLabelEl.textContent = isEdit
        ? (en ? 'Current Stock *' : 'Stok Saat Ini *')
        : (en ? 'Initial Stock *' : 'Stok Awal *');
    }

    if (submitTextEl) {
      submitTextEl.textContent = isEdit
        ? (en ? 'Save Changes' : 'Simpan Perubahan')
        : (en ? 'Save Product' : 'Simpan Produk');
    }
  },

  syncLanguage() {
    const en = this.isEn();
    const textDict = {
      'Tambah Produk Baru': 'Add New Product',
      'Tambah Produk': 'Add Product',
      'Edit Produk': 'Edit Product',
      'Isi detail produk untuk ditambahkan ke katalog Orion': 'Fill in product details to add to the Orion catalog',
      'Lengkapi foto, nama, harga & detail produk': 'Fill in photo, name, price & product details',
      'Perbarui foto, nama, harga, stok, atau detail produk': 'Update photo, name, price, stock, or product details',
      'Foto Produk': 'Product Photo',
      'Foto Produk (Opsional)': 'Product Photo (Optional)',
      'Upload Foto': 'Upload Photo',
      'Pilih Foto': 'Choose Photo',
      'Format JPG/PNG, otomatis dikompresi agar ringan.': 'JPG/PNG format, automatically compressed for fast loading.',
      'Otomatis dikompresi agar hemat penyimpanan browser.': 'Automatically compressed to save browser storage.',
      'Otomatis dikompresi agar ringan & tersimpan.': 'Automatically compressed to stay light & saved.',
      'Nama Produk': 'Product Name',
      'Nama Produk *': 'Product Name *',
      'Kode SKU': 'SKU Code',
      'Kode SKU *': 'SKU Code *',
      'Kode SKU sudah digunakan produk lain.': 'SKU code is already used by another product.',
      'Kode SKU ini sudah dipakai produk lain!': 'This SKU code is already used by another product!',
      'Kategori': 'Category',
      'Kategori *': 'Category *',
      'Semua Kategori': 'All Categories',
      'Minuman': 'Beverages',
      'Makanan': 'Food',
      'Merchandise': 'Merchandise',
      'Alat Seduh': 'Brewing Gear',
      'Lainnya': 'Others',
      'Harga Jual': 'Selling Price',
      'Harga Jual (Rp)': 'Selling Price (Rp)',
      'Harga Jual (Rp) *': 'Selling Price (Rp) *',
      'Stok Awal': 'Initial Stock',
      'Stok Awal (pcs)': 'Initial Stock (pcs)',
      'Stok Awal *': 'Initial Stock *',
      'Stok Saat Ini *': 'Current Stock *',
      'Catatan / Varian': 'Notes / Variant',
      '(Opsional)': '(Optional)',
      'Catatan / Deskripsi': 'Notes / Description',
      'Catatan Produk': 'Product Notes',
      'Catatan': 'Notes',
      'Batal': 'Cancel',
      'Simpan Produk': 'Save Product',
      'Simpan Perubahan': 'Save Changes',
      'Simpan': 'Save'
    };

    const placeholderDict = {
      'Contoh: Kopi Arabika Gayo 250g': 'e.g., Gayo Arabica Coffee 250g',
      'Contoh: Kopi Susu Aren 250ml': 'e.g., Palm Sugar Iced Coffee 250ml',
      'Contoh: Es Kopi Susu Aren 1L': 'e.g., Palm Sugar Iced Coffee 1L',
      'Contoh: Medium Roast • Whole Bean': 'e.g., Medium Roast • Whole Bean',
      'Contoh: Kemasan botol kaca / Medium Roast': 'e.g., Glass bottle / Medium Roast',
      'Contoh: Ukuran 250ml / Varian Pedas': 'e.g., 250ml size / Spicy variant',
      'Opsional: ukuran, rasa, atau kemasan': 'Optional: size, flavor, or packaging',
      'Cari nama produk atau SKU...': 'Search product name or SKU...',
      'Cari nama / SKU...': 'Search name / SKU...'
    };

    const roots = [this.modalEl, document.getElementById('page-produk')].filter(Boolean);
    roots.forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || ['SCRIPT', 'STYLE', 'TEXTAREA'].includes(parent.tagName)) continue;
        if (
          parent.closest(
            '#produkTableBody, #produkGridContainer, #modalProdukTitle, #modalProdukSubtitle, #labelProdukStok, #btnSubmitProdukText'
          )
        ) {
          continue;
        }

        const raw = node.nodeValue;
        const trimmed = raw.trim();
        if (!trimmed) continue;

        if (!this.origTextMap.has(node) && textDict[trimmed]) {
          this.origTextMap.set(node, trimmed);
        }

        const orig = this.origTextMap.get(node);
        if (orig && textDict[orig]) {
          const target = en ? textDict[orig] : orig;
          if (trimmed !== target) {
            node.nodeValue = raw.replace(trimmed, target);
          }
        }
      }

      root.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((inp) => {
        if (!inp.dataset.orionOrigPh) {
          inp.dataset.orionOrigPh = inp.getAttribute('placeholder') || '';
        }
        const origPh = inp.dataset.orionOrigPh;
        if (placeholderDict[origPh]) {
          inp.setAttribute('placeholder', en ? placeholderDict[origPh] : origPh);
        }
      });
    });

    this.updateModalModeUI();
  },

  init() {
    this.tbody = document.getElementById('produkTableBody');
    this.gridContainer = document.getElementById('produkGridContainer');
    this.gridViewWrap = document.getElementById('produkGridView');
    this.listViewWrap = document.getElementById('produkListView');

    this.btnViewList = document.getElementById('btnViewList');
    this.btnViewGrid = document.getElementById('btnViewGrid');
    this.filterSelect = document.getElementById('filterKategoriProduk');

    this.btnOpen = document.getElementById('btnOpenTambahProduk');
    this.modalEl = document.getElementById('modalTambahProduk');
    this.form = document.getElementById('formTambahProduk');
    this.editIdInput = document.getElementById('inputProdukEditId');
    this.fotoInput = document.getElementById('inputProdukFoto');
    this.previewBox = document.getElementById('produkPhotoPreview');

    if (!this.tbody || !this.gridContainer) return;

    this.products = this.loadProducts();
    this.currentView = localStorage.getItem(this.VIEW_KEY) || 'grid';

    this.bindEvents();
    this.applyViewMode(this.currentView);
    this.syncLanguage();
    this.renderAll();
  },

  loadProducts() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return this.defaultProducts.map((p) => ({ ...p }));
  },

  saveProducts() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.products));
      if (typeof OrionStok !== 'undefined' && typeof OrionStok.render === 'function') {
        OrionStok.render();
      }
      if (typeof OrionOpname !== 'undefined' && typeof OrionOpname.render === 'function') {
        OrionOpname.render();
      }
      if (typeof OrionPembelian !== 'undefined' && typeof OrionPembelian.renderAll === 'function') {
        OrionPembelian.renderAll();
      }
    } catch (e) {
      if (typeof OrionNav !== 'undefined') {
        OrionNav.showToast(
          this.isEn()
            ? 'Browser storage is full, please remove some old items.'
            : 'Penyimpanan browser penuh, hapus beberapa item lama.'
        );
      }
    }
  },

  isSkuDuplicate(sku, excludeId = null) {
    const cleanSku = String(sku || '').trim().toLowerCase();
    if (!cleanSku) return false;
    return this.products.some((p) => {
      if (excludeId !== null && excludeId !== '' && String(p.id) === String(excludeId)) {
        return false;
      }
      return String(p.sku || '').trim().toLowerCase() === cleanSku;
    });
  },

  renderPhotoPreview(src, altText = 'Preview') {
    if (!this.previewBox) return;
    if (src) {
      this.previewBox.innerHTML = `<img src="${this.escapeHtml(src)}" alt="${this.escapeHtml(altText)}" />`;
    } else {
      this.previewBox.innerHTML = '<i class="bi bi-camera text-muted fs-4"></i>';
    }
  },

  bindEvents() {
    const searchInput = document.getElementById('searchProdukInput');
    const btnSearchProduk = document.getElementById('btnSearchProduk');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.setSearch(e.target.value));
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.setSearch(searchInput.value);
        }
      });
    }
    if (btnSearchProduk && searchInput) {
      btnSearchProduk.addEventListener('click', () => {
        this.setSearch(searchInput.value);
        searchInput.focus();
      });
    }

    if (this.btnViewList) {
      this.btnViewList.addEventListener('click', () => this.applyViewMode('list'));
    }

    if (this.btnViewGrid) {
      this.btnViewGrid.addEventListener('click', () => this.applyViewMode('grid'));
    }

    if (this.filterSelect) {
      this.filterSelect.addEventListener('change', (e) => {
        this.selectedKategori = e.target.value;
        this.renderAll();
      });
    }

    if (this.modalEl && typeof bootstrap !== 'undefined') {
      this.modalInstance = bootstrap.Modal.getOrCreateInstance(this.modalEl);
      this.modalEl.addEventListener('show.bs.modal', () => this.syncLanguage());
      this.modalEl.addEventListener('hidden.bs.modal', () => this.resetForm());
    }

    if (this.btnOpen && this.modalInstance) {
      this.btnOpen.addEventListener('click', () => {
        this.resetForm();
        this.syncLanguage();
        this.modalInstance.show();
      });
    }

    // Delegasi tombol Edit & Hapus (aman untuk mode Grid & List)
    const pageProduk = document.getElementById('page-produk');
    if (pageProduk) {
      pageProduk.addEventListener('click', (e) => {
        const editBtn = e.target.closest('.btn-edit-produk');
        if (editBtn) {
          this.openEditModal(editBtn.dataset.id);
          return;
        }
        const delBtn = e.target.closest('.btn-delete-row[data-delete-id]');
        if (delBtn) {
          this.deleteProduct(delBtn.dataset.deleteId);
        }
      });
    }

    const skuInput = document.getElementById('inputProdukSku');
    if (skuInput) {
      skuInput.addEventListener('input', () => {
        if (this.isSkuDuplicate(skuInput.value, this.editingId)) {
          skuInput.classList.add('is-invalid');
        } else {
          skuInput.classList.remove('is-invalid');
        }
      });
    }

    if (this.fotoInput) {
      this.fotoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) {
          if (this.editingId !== null && this.editingOriginalPhoto) {
            this.compressedPhotoBase64 = this.editingOriginalPhoto;
            this.renderPhotoPreview(this.editingOriginalPhoto);
          } else {
            this.compressedPhotoBase64 = null;
            this.renderPhotoPreview(null);
          }
          return;
        }
        this.compressImage(file, 260, 0.8, (base64Result) => {
          this.compressedPhotoBase64 = base64Result;
          this.renderPhotoPreview(base64Result);
        });
      });
    }

    if (this.form) {
      this.form.addEventListener('submit', (e) => {
        e.preventDefault();
        const en = this.isEn();
        const isEdit = this.editingId !== null && this.editingId !== '';

        const nama = document.getElementById('inputProdukNama').value.trim();
        const skuField = document.getElementById('inputProdukSku');
        const sku = skuField.value.trim().toUpperCase();

        if (this.isSkuDuplicate(sku, isEdit ? this.editingId : null)) {
          skuField.classList.add('is-invalid');
          skuField.focus();
          if (typeof OrionNav !== 'undefined') {
            OrionNav.showToast(
              en
                ? `Failed: SKU code "${sku}" is already in use!`
                : `Gagal: Kode SKU "${sku}" sudah digunakan!`
            );
          }
          return;
        }

        const kategori = document.getElementById('inputProdukKategori').value;
        const harga = Math.max(0, parseInt(document.getElementById('inputProdukHarga').value, 10) || 0);
        const stok = Math.max(0, parseInt(document.getElementById('inputProdukStok').value, 10) || 0);
        const rawCatatan = document.getElementById('inputProdukCatatan').value.trim();
        const catatan = rawCatatan || (isEdit ? '' : (en ? 'Orion Standard Product' : 'Produk Standar Orion'));

        if (isEdit) {
          const idx = this.products.findIndex((p) => String(p.id) === String(this.editingId));
          if (idx === -1) {
            this.modalInstance?.hide();
            return;
          }

          const existing = this.products[idx];
          this.products[idx] = {
            ...existing,
            sku,
            nama,
            kategori,
            harga,
            stok,
            catatan,
            foto: this.compressedPhotoBase64 ?? existing.foto ?? null
          };

          this.saveProducts();
          this.renderAll();
          this.modalInstance?.hide();
          if (typeof OrionNav !== 'undefined') {
            OrionNav.showToast(
              en
                ? `Product "${nama}" updated successfully!`
                : `Produk "${nama}" berhasil diperbarui!`
            );
          }
          return;
        }

        const newItem = {
          id: Date.now(),
          sku,
          nama,
          kategori,
          harga,
          stok,
          catatan,
          foto: this.compressedPhotoBase64
        };

        this.products.unshift(newItem);
        this.saveProducts();
        this.renderAll();
        this.modalInstance?.hide();
        if (typeof OrionNav !== 'undefined') {
          OrionNav.showToast(
            en
              ? `Product "${nama}" added successfully!`
              : `Produk "${nama}" berhasil ditambahkan!`
          );
        }
      });
    }

    document.addEventListener('click', (e) => {
      if (e.target.closest('.lang-option')) {
        setTimeout(() => {
          this.syncLanguage();
          this.renderAll();
        }, 25);
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'orion_active_lang') {
        this.syncLanguage();
        this.renderAll();
      }
    });
  },

  openEditModal(id) {
    const produk = this.products.find((p) => String(p.id) === String(id));
    if (!produk) return;

    this.editingId = produk.id;
    if (this.editIdInput) this.editIdInput.value = String(produk.id);

    const namaEl = document.getElementById('inputProdukNama');
    const skuEl = document.getElementById('inputProdukSku');
    const kategoriEl = document.getElementById('inputProdukKategori');
    const hargaEl = document.getElementById('inputProdukHarga');
    const stokEl = document.getElementById('inputProdukStok');
    const catatanEl = document.getElementById('inputProdukCatatan');

    if (namaEl) namaEl.value = produk.nama || '';
    if (skuEl) {
      skuEl.value = produk.sku || '';
      skuEl.classList.remove('is-invalid');
    }
    if (kategoriEl && [...kategoriEl.options].some((o) => o.value === produk.kategori)) {
      kategoriEl.value = produk.kategori;
    }
    if (hargaEl) hargaEl.value = produk.harga ?? 0;
    if (stokEl) stokEl.value = produk.stok ?? 0;
    if (catatanEl) catatanEl.value = produk.catatan || '';
    if (this.fotoInput) this.fotoInput.value = '';

    this.editingOriginalPhoto = produk.foto || null;
    this.compressedPhotoBase64 = this.editingOriginalPhoto;
    this.renderPhotoPreview(this.editingOriginalPhoto, produk.nama || 'Preview');

    this.updateModalModeUI();
    if (!this.modalInstance && this.modalEl && typeof bootstrap !== 'undefined') {
      this.modalInstance = bootstrap.Modal.getOrCreateInstance(this.modalEl);
    }
    this.modalInstance?.show();
  },

  applyViewMode(mode) {
    this.currentView = mode;
    localStorage.setItem(this.VIEW_KEY, mode);

    if (mode === 'grid') {
      this.btnViewGrid?.classList.add('active');
      this.btnViewList?.classList.remove('active');
      this.gridViewWrap?.classList.remove('d-none');
      this.listViewWrap?.classList.add('d-none');
    } else {
      this.btnViewList?.classList.add('active');
      this.btnViewGrid?.classList.remove('active');
      this.listViewWrap?.classList.remove('d-none');
      this.gridViewWrap?.classList.add('d-none');
    }
  },

  compressImage(file, maxSize, quality, callback) {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height && width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        callback(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  },

  resetForm() {
    if (this.form) this.form.reset();
    this.editingId = null;
    this.editingOriginalPhoto = null;
    this.compressedPhotoBase64 = null;
    if (this.editIdInput) this.editIdInput.value = '';
    this.renderPhotoPreview(null);

    const skuInput = document.getElementById('inputProdukSku');
    if (skuInput) {
      skuInput.classList.remove('is-invalid');
      let counter = 1;
      let candidate = '';
      do {
        candidate = `ORN-${String(counter).padStart(3, '0')}`;
        counter++;
      } while (this.isSkuDuplicate(candidate));
      skuInput.value = candidate;
    }

    this.updateModalModeUI();
  },

  getCategoryIcon(kategori) {
    const map = {
      Minuman: 'bi-cup-hot',
      Makanan: 'bi-egg-fried',
      Merchandise: 'bi-bag-heart',
      'Alat Seduh': 'bi-funnel'
    };
    return map[kategori] || 'bi-box-seam';
  },

  setSearch(query) {
    this.searchQuery = (query || '').trim().toLowerCase();
    const localInput = document.getElementById('searchProdukInput');
    if (localInput && localInput.value.toLowerCase() !== this.searchQuery) {
      localInput.value = query || '';
    }
    this.renderAll();
  },

  getFilteredProducts() {
    return this.products.filter((p) => {
      const matchKat = this.selectedKategori === 'ALL' || p.kategori === this.selectedKategori;
      if (!matchKat) return false;
      if (!this.searchQuery) return true;
      return (
        String(p.nama || '').toLowerCase().includes(this.searchQuery) ||
        String(p.sku || '').toLowerCase().includes(this.searchQuery) ||
        String(p.kategori || '').toLowerCase().includes(this.searchQuery) ||
        String(p.catatan || '').toLowerCase().includes(this.searchQuery)
      );
    });
  },

  renderAll() {
    const items = this.getFilteredProducts();
    this.renderGridCards(items);
    this.renderListTable(items);
  },

  renderGridCards(items) {
    const en = this.isEn();
    if (items.length === 0) {
      this.gridContainer.innerHTML = `
        <div class="col-12">
          <div class="orion-card text-center py-5 text-muted">
            ${
              en
                ? 'No matching products found. Click <strong>+ Add Product</strong> to add one.'
                : 'Belum ada produk yang cocok. Klik <strong>+ Tambah Produk</strong> untuk menambahkan.'
            }
          </div>
        </div>
      `;
      return;
    }

    this.gridContainer.innerHTML = items
      .map((item) => {
        const safeName = this.escapeHtml(item.nama);
        const safeSku = this.escapeHtml(item.sku);
        const safeNote = this.escapeHtml(item.catatan || '');
        const safeId = this.escapeHtml(item.id);
        const hargaFmt = (Number(item.harga) || 0).toLocaleString('id-ID');

        const mediaHtml = item.foto
          ? `<img src="${this.escapeHtml(item.foto)}" alt="${safeName}" />`
          : `<i class="bi ${this.getCategoryIcon(item.kategori)} fallback-big-icon"></i>`;

        const statusBadge =
          item.stok <= 15
            ? `<span class="badge rounded-pill bg-warning text-dark">${en ? 'Low Stock' : 'Menipis'}</span>`
            : `<span class="kpi-growth positive">${en ? 'Active' : 'Aktif'}</span>`;

        return `
          <div class="col-6 col-md-4 col-xl-3">
            <div class="product-grid-card">
              <div class="product-card-media">
                ${mediaHtml}
                <span class="product-card-sku">${safeSku}</span>
                <div class="product-card-status">${statusBadge}</div>
              </div>
              <div class="product-card-body">
                <div class="product-card-cat">${this.escapeHtml(this.trCategory(item.kategori))}</div>
                <div class="product-card-title">${safeName}</div>
                <div class="product-card-note">${safeNote}</div>
                <div class="product-card-footer">
                  <div class="min-w-0">
                    <div class="product-card-price">Rp ${hargaFmt}</div>
                    <div class="product-card-stock">${en ? 'Stock' : 'Stok'}: ${Number(item.stok) || 0} pcs</div>
                  </div>
                  <div class="d-inline-flex align-items-center gap-1 flex-shrink-0">
                    <button type="button" class="btn-edit-produk" data-id="${safeId}" title="${en ? 'Edit Product' : 'Edit Produk'}">
                      <i class="bi bi-pencil-square"></i>
                      <span class="d-none d-sm-inline">${en ? 'Edit' : 'Edit'}</span>
                    </button>
                    <button type="button" class="btn-delete-row" data-delete-id="${safeId}" title="${en ? 'Delete Product' : 'Hapus Produk'}">
                      <i class="bi bi-trash3"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  },

  renderListTable(items) {
    const en = this.isEn();
    if (items.length === 0) {
      this.tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-4 text-muted">
            ${en ? 'No matching products found.' : 'Belum ada produk yang cocok.'}
          </td>
        </tr>
      `;
      return;
    }

    this.tbody.innerHTML = items
      .map((item) => {
        const safeName = this.escapeHtml(item.nama);
        const safeSku = this.escapeHtml(item.sku);
        const safeNote = this.escapeHtml(item.catatan || '');
        const safeId = this.escapeHtml(item.id);
        const hargaFmt = (Number(item.harga) || 0).toLocaleString('id-ID');

        const thumbHtml = item.foto
          ? `<img src="${this.escapeHtml(item.foto)}" alt="${safeName}" class="product-thumb-img" />`
          : `<span class="product-thumb-fallback"><i class="bi ${this.getCategoryIcon(item.kategori)}"></i></span>`;

        const statusBadge =
          item.stok <= 15
            ? `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis">${en ? 'Low Stock' : 'Menipis'}</span>`
            : `<span class="kpi-growth positive">${en ? 'Active' : 'Aktif'}</span>`;

        return `
          <tr>
            <td>
              <div class="d-flex align-items-center gap-2">
                ${thumbHtml}
                <div>
                  <div class="fw-bold">${safeName}</div>
                  <small class="text-muted fw-normal">${safeNote}</small>
                </div>
              </div>
            </td>
            <td><span class="badge bg-light text-dark border">${safeSku}</span></td>
            <td>${this.escapeHtml(this.trCategory(item.kategori))}</td>
            <td>Rp ${hargaFmt}</td>
            <td>${Number(item.stok) || 0} pcs</td>
            <td class="text-end">
              <div class="d-inline-flex align-items-center gap-2">
                ${statusBadge}
                <button type="button" class="btn-edit-produk" data-id="${safeId}" title="${en ? 'Edit Product' : 'Edit Produk'}">
                  <i class="bi bi-pencil-square"></i>
                  <span>${en ? 'Edit' : 'Edit'}</span>
                </button>
                <button type="button" class="btn-delete-row" data-delete-id="${safeId}" title="${en ? 'Delete Product' : 'Hapus Produk'}">
                  <i class="bi bi-trash3"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');
  },

  deleteProduct(id) {
    this.products = this.products.filter((p) => String(p.id) !== String(id));
    if (this.editingId !== null && String(this.editingId) === String(id)) {
      this.resetForm();
    }
    this.saveProducts();
    this.renderAll();
    if (typeof OrionNav !== 'undefined') {
      OrionNav.showToast(
        this.isEn() ? 'Product removed from catalog.' : 'Produk dihapus dari katalog.'
      );
    }
  }
};

window.OrionProduk = OrionProduk;