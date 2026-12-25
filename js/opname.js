(function () {
  const HISTORY_STORAGE_KEY = 'orion_opname_history_v1';
  const DEFAULT_PRODUCT_KEY = 'orion_katalog_produk_v2';
  const origTextMap = new WeakMap();

  // Ubah ke true kalau lagi demo/tes biar muncul selisih contoh saat awal buka
  const ENABLE_SAMPLE_DIFF = false;

  const SAMPLE_OPNAME_DIFFS = {
    'ORN-001': {
      delta: -2,
      noteId: '2 kemasan bocor di gudang',
      noteEn: '2 damaged packs in warehouse'
    },
    'ORN-003': {
      delta: 1,
      noteId: 'Kelebihan 1 unit di rak display',
      noteEn: '1 extra unit on display shelf'
    }
  };

  const state = {
    drafts: {},
    search: '',
    statusFilter: 'ALL',
    categoryFilter: 'ALL',
    history: [],
    activeReport: null,
    pendingSave: null,
    initialized: false
  };

  function isEn() {
    try {
      return (localStorage.getItem('orion_active_lang') || 'ID').toUpperCase() === 'EN';
    } catch (_) {
      return false;
    }
  }

  function toNonNegativeInt(val) {
    const num = Number(val);
    return Number.isFinite(num) ? Math.max(0, Math.floor(num)) : 0;
  }

  function trCategory(cat) {
    if (!isEn()) return cat;
    const map = {
      Minuman: 'Beverages',
      Makanan: 'Food',
      Merchandise: 'Merchandise',
      'Alat Seduh': 'Brewing Gear',
      Umum: 'General'
    };
    return map[cat] || cat;
  }

  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  function escapeCsvCell(value) {
    return `"${String(value ?? '').replace(/"/g, '""')}"`;
  }

  function formatRupiah(num) {
    const val = Math.round(Number(num) || 0);
    const formatted = Math.abs(val).toLocaleString('id-ID');
    if (val < 0) return `-Rp ${formatted}`;
    if (val > 0) return `+Rp ${formatted}`;
    return 'Rp 0';
  }

  function formatRupiahPlain(num) {
    return `Rp ${Math.abs(Math.round(Number(num) || 0)).toLocaleString('id-ID')}`;
  }

  function isAutoNote(note) {
    const trimmed = String(note || '').trim();
    return !trimmed || trimmed === 'Sesuai' || trimmed === 'Matched';
  }

  function findRowElement(key) {
    const rows = document.querySelectorAll('#opnameTableBody tr[data-opname-key]');
    for (let i = 0; i < rows.length; i++) {
      if (rows[i].getAttribute('data-opname-key') === key) return rows[i];
    }
    return null;
  }

  function syncStaticLanguage() {
    const en = isEn();
    const textDict = {
      'Stock Opname & Audit Fisik': 'Stock Opname & Physical Audit',
      'Cocokkan jumlah stok fisik gudang dengan catatan sistem Orion dan simpan berita acara penyesuaian.': 'Reconcile physical warehouse counts with Orion system records and save adjustment reports.',
      'Cocokkan stok fisik gudang dengan stok sistem untuk menjaga akurasi inventaris': 'Reconcile physical warehouse stock with system records to maintain inventory accuracy',
      'Reset': 'Reset',
      'Reset Hitungan': 'Reset Count',
      'Export': 'Export',
      'Export CSV': 'Export CSV',
      'Simpan Opname': 'Save Opname',
      'Simpan Hasil Opname': 'Save Opname Results',
      'Simpan & Sesuaikan': 'Save & Adjust',
      'Total SKU Diaudit': 'Total Audited SKUs',
      'Stok Sesuai': 'Matched Stock',
      'Stok Sesuai Sistem': 'Matched System Stock',
      'Terdapat Selisih': 'Has Variance',
      'Item Berselisih': 'Variance Items',
      'Nilai Selisih Aset': 'Asset Value Variance',
      'Selisih Nilai Aset': 'Asset Value Variance',
      'Lembar Kerja Stock Opname': 'Stock Opname Worksheet',
      'Lembar Hitung Fisik': 'Physical Count Sheet',
      'Semua Hasil Hitung': 'All Count Results',
      'Semua Status': 'All Statuses',
      'Ada Selisih (!= 0)': 'Has Variance (!= 0)',
      'Ada Selisih': 'Has Variance',
      'Selisih Kurang (-)': 'Shortage (-)',
      'Selisih Lebih (+)': 'Overage (+)',
      'Stok Sesuai (0)': 'Matched Stock (0)',
      'Semua Kategori': 'All Categories',
      'Minuman': 'Beverages',
      'Makanan': 'Food',
      'Merchandise': 'Merchandise',
      'Alat Seduh': 'Brewing Gear',
      'Produk & SKU': 'Product & SKU',
      'Stok Sistem': 'System Stock',
      'Stok Fisik': 'Physical Stock',
      'Selisih': 'Variance',
      'Nilai Selisih': 'Variance Value',
      'Catatan / Penyebab': 'Notes / Reason',
      'Catatan Audit': 'Audit Notes',
      'Riwayat Berita Acara Stock Opname': 'Stock Opname Audit Report History',
      'Catatan audit stok yang telah disinkronkan ke inventori Orion': 'Stock audit records synced to Orion inventory',
      'No. Audit & Waktu': 'Audit No. & Time',
      'No. Berita Acara & Waktu': 'Report No. & Time',
      'Petugas': 'Auditor',
      'Petugas Audit': 'Auditor',
      'SKU Diaudit': 'Audited SKUs',
      'Total SKU': 'Total SKUs',
      'Penyesuaian': 'Adjustment',
      'Status Penyesuaian': 'Adjustment Status',
      'Dampak Nilai': 'Value Impact',
      'Detail': 'Details',
      'Aksi': 'Action',
      'Detail Berita Acara Stock Opname': 'Stock Opname Audit Report Details',
      'Berita Acara Stock Opname': 'Stock Opname Audit Report',
      'Salin Laporan': 'Copy Report',
      'Salin Berita Acara': 'Copy Audit Report',
      'Tutup': 'Close'
    };

    const placeholderDict = {
      'Cari produk / SKU...': 'Search product / SKU...',
      'Cari nama produk atau SKU...': 'Search product name or SKU...',
      'Cari nama produk, SKU...': 'Search product name, SKU...'
    };

    const roots = [
      document.getElementById('page-stock-opname'),
      document.getElementById('modalDetailOpname')
    ].filter(Boolean);

    roots.forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      let node;
      while ((node = walker.nextNode())) {
        const parent = node.parentElement;
        if (!parent || ['SCRIPT', 'STYLE', 'TEXTAREA'].includes(parent.tagName)) continue;
        if (parent.closest('#opnameTableBody, #opnameHistoryBody, #opnameModalBody')) continue;

        const raw = node.nodeValue;
        const trimmed = raw.trim();
        if (!trimmed) continue;

        if (!origTextMap.has(node) && textDict[trimmed]) {
          origTextMap.set(node, trimmed);
        }

        const orig = origTextMap.get(node);
        if (orig && textDict[orig]) {
          const target = en ? textDict[orig] : orig;
          if (trimmed !== target) {
            node.nodeValue = raw.replace(trimmed, target);
          }
        }
      }

      root.querySelectorAll('input[placeholder]').forEach((inp) => {
        if (!inp.dataset.orionOrigPh) {
          inp.dataset.orionOrigPh = inp.getAttribute('placeholder') || '';
        }
        const origPh = inp.dataset.orionOrigPh;
        if (placeholderDict[origPh]) {
          inp.setAttribute('placeholder', en ? placeholderDict[origPh] : origPh);
        }
      });
    });
  }

  let fallbackToastTimer = null;
  function notifyUser(message, type = 'success') {
    if (typeof OrionNav !== 'undefined' && OrionNav && typeof OrionNav.showToast === 'function') {
      OrionNav.showToast(message);
      return;
    }

    const toastEl = document.getElementById('orionToast');
    const msgEl = document.getElementById('orionToastMsg');
    if (!toastEl || !msgEl) return;

    const iconEl = toastEl.querySelector('i');
    if (iconEl) {
      if (type === 'error') {
        iconEl.className = 'bi bi-exclamation-triangle-fill text-danger';
      } else if (type === 'info') {
        iconEl.className = 'bi bi-arrow-repeat text-warning';
      } else {
        iconEl.className = 'bi bi-check-circle-fill text-success';
      }
    }

    msgEl.textContent = message;
    toastEl.classList.add('show');

    clearTimeout(fallbackToastTimer);
    fallbackToastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3000);
  }

  function findProductStorageKey() {
    try {
      const directRaw = localStorage.getItem(DEFAULT_PRODUCT_KEY);
      if (directRaw && directRaw[0] === '[') return DEFAULT_PRODUCT_KEY;

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || key === HISTORY_STORAGE_KEY) continue;
        const raw = localStorage.getItem(key);
        if (!raw || raw[0] !== '[') continue;
        const parsed = JSON.parse(raw);
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed[0] &&
          typeof parsed[0] === 'object' &&
          'sku' in parsed[0] &&
          ('stok' in parsed[0] || 'stock' in parsed[0])
        ) {
          return key;
        }
      }
    } catch (_) {}
    return DEFAULT_PRODUCT_KEY;
  }

  function getProductsList() {
    if (typeof OrionProduk !== 'undefined' && OrionProduk) {
      if (typeof OrionProduk.getAll === 'function') {
        const list = OrionProduk.getAll();
        if (Array.isArray(list)) return list;
      }
      if (Array.isArray(OrionProduk.products)) return OrionProduk.products;
      if (Array.isArray(OrionProduk.items)) return OrionProduk.items;
    }

    if (typeof OrionData !== 'undefined' && OrionData && Array.isArray(OrionData.products)) {
      return OrionData.products;
    }

    const storageKey = findProductStorageKey();
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}

    return [
      { id: 'PRD-1', sku: 'ORN-001', nama: 'Kopi Arabika Gayo 250g', kategori: 'Minuman', harga: 85000, stok: 142 },
      { id: 'PRD-2', sku: 'ORN-002', nama: 'Matcha Latte Ceremonial 100g', kategori: 'Minuman', harga: 175000, stok: 12 },
      { id: 'PRD-3', sku: 'ORN-003', nama: 'Tumbler Stainless Orion 500ml', kategori: 'Merchandise', harga: 149000, stok: 64 },
      { id: 'PRD-4', sku: 'ORN-004', nama: 'Dripper V60 Ceramic Putih', kategori: 'Alat Seduh', harga: 120000, stok: 38 }
    ];
  }

  function persistAdjustedStocks(changedItems) {
    const liveList = getProductsList();
    let updatedAny = false;

    changedItems.forEach((row) => {
      const rowSku = String(row.sku || '').toLowerCase();
      const rowId = row.prod && row.prod.id !== undefined ? String(row.prod.id) : '';
      const target = liveList.find((p) => {
        const pSku = String(p.sku || '').toLowerCase();
        const pId = p.id !== undefined ? String(p.id) : '';
        return (rowSku && pSku === rowSku) || (rowId && pId === rowId);
      }) || row.prod;

      if (target) {
        if ('stok' in target || !('stock' in target)) target.stok = row.physicalStock;
        if ('stock' in target) target.stock = row.physicalStock;
        updatedAny = true;
      }
    });

    if (!updatedAny && changedItems.length > 0) return false;

    const storageKey = findProductStorageKey();
    let savedToStorage = false;
    try {
      localStorage.setItem(storageKey, JSON.stringify(liveList));
      savedToStorage = true;
    } catch (e) {
      console.warn('Gagal menyimpan penyesuaian stok ke localStorage:', e);
    }

    if (typeof OrionProduk !== 'undefined' && OrionProduk) {
      if (typeof OrionProduk.saveProducts === 'function') {
        OrionProduk.saveProducts();
        savedToStorage = true;
      } else if (typeof OrionProduk.save === 'function') {
        OrionProduk.save();
        savedToStorage = true;
      } else if (typeof OrionProduk.saveAll === 'function') {
        OrionProduk.saveAll(liveList);
        savedToStorage = true;
      }
    }

    if (typeof OrionData !== 'undefined' && OrionData && typeof OrionData.save === 'function') {
      OrionData.save();
    }

    return savedToStorage;
  }

  function loadHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.history = parsed;
          return;
        }
      }
    } catch (_) {}

    state.history = [
      {
        id: 'OPN-2026-001',
        date: '01 Des 2026, 17:30',
        auditor: 'Orion Team',
        totalSku: 4,
        adjustedSku: 1,
        netDiffUnits: -1,
        netDiffValue: -149000,
        items: [
          {
            sku: 'ORN-003',
            nama: 'Tumbler Stainless Orion 500ml',
            systemStock: 65,
            physicalStock: 64,
            diff: -1,
            diffValue: -149000,
            note: '1 unit sampel display'
          }
        ]
      }
    ];
    saveHistory();
  }

  function saveHistory() {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(state.history));
      return true;
    } catch (e) {
      console.warn('Gagal menyimpan riwayat opname:', e);
      return false;
    }
  }

  function getNextReportId() {
    const year = new Date().getFullYear();
    const prefix = `OPN-${year}-`;
    let maxNum = 0;

    state.history.forEach((h) => {
      const id = String(h && h.id ? h.id : '');
      if (id.startsWith(prefix)) {
        const num = parseInt(id.slice(prefix.length), 10);
        if (Number.isFinite(num) && num > maxNum) maxNum = num;
      }
    });

    return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
  }

  function getItemKey(prod, index) {
    return String(prod.sku || prod.id || `ITEM-${index}`);
  }

  function syncDraftWithProducts(forceReset = false, withSample = false) {
    const products = getProductsList();
    const en = isEn();
    const validKeys = new Set();

    products.forEach((prod, idx) => {
      const key = getItemKey(prod, idx);
      validKeys.add(key);
      const sysStock = toNonNegativeInt(prod.stok ?? prod.stock ?? 0);
      const existing = state.drafts[key];

      if (forceReset || !existing) {
        const sample = withSample && ENABLE_SAMPLE_DIFF
          ? SAMPLE_OPNAME_DIFFS[key.toUpperCase()]
          : null;
        const physical = sample ? Math.max(0, sysStock + sample.delta) : sysStock;
        const note = sample ? (en ? sample.noteEn : sample.noteId) : '';

        state.drafts[key] = {
          physical,
          baseSystemStock: sysStock,
          note,
          dirty: Boolean(sample),
          rawEmpty: false
        };
        return;
      }

      if (existing.baseSystemStock !== sysStock) {
        const delta = sysStock - existing.baseSystemStock;
        existing.baseSystemStock = sysStock;

        if (existing.rawEmpty) {
          return;
        }

        if (!existing.dirty) {
          existing.physical = sysStock;
          existing.note = '';
        } else {
          existing.physical = Math.max(0, toNonNegativeInt(existing.physical) + delta);
        }
      }
    });

    Object.keys(state.drafts).forEach((key) => {
      if (!validKeys.has(key)) delete state.drafts[key];
    });
  }

  function getEvaluatedRows() {
    const products = getProductsList();
    return products.map((prod, idx) => {
      const key = getItemKey(prod, idx);
      const nama = prod.nama || prod.name || (isEn() ? 'Unnamed Product' : 'Produk Tanpa Nama');
      const sku = prod.sku || `SKU-${idx + 1}`;
      const kategori = prod.kategori || prod.category || 'Umum';
      const harga = Number(prod.harga ?? prod.price ?? 0) || 0;
      const systemStock = toNonNegativeInt(prod.stok ?? prod.stock ?? 0);
      const draft = state.drafts[key];
      const physicalStock = draft && !draft.rawEmpty
        ? toNonNegativeInt(draft.physical)
        : systemStock;
      const rawEmpty = Boolean(draft && draft.rawEmpty);
      const diff = rawEmpty ? 0 : physicalStock - systemStock;
      const diffValue = diff * harga;

      return {
        key,
        prod,
        nama,
        sku,
        kategori,
        harga,
        systemStock,
        physicalStock,
        rawEmpty,
        diff,
        diffValue,
        note: draft ? String(draft.note || '') : ''
      };
    });
  }

  function updateKpiSummary(allRows) {
    const en = isEn();
    const locale = en ? 'en-US' : 'id-ID';
    const totalSku = allRows.length;
    const totalSystemUnits = allRows.reduce((acc, r) => acc + r.systemStock, 0);
    const matchRows = allRows.filter((r) => !r.rawEmpty && r.diff === 0);
    const diffRows = allRows.filter((r) => !r.rawEmpty && r.diff !== 0);
    const totalDiffUnits = diffRows.reduce((acc, r) => acc + r.diff, 0);
    const totalDiffValue = diffRows.reduce((acc, r) => acc + r.diffValue, 0);
    const accuracy = totalSku > 0 ? Math.round((matchRows.length / totalSku) * 100) : 100;

    const elTotalSku = document.getElementById('opnameTotalSku');
    const elTotalUnitsSub = document.getElementById('opnameTotalUnitsSub');
    const elMatchCount = document.getElementById('opnameMatchCount');
    const elMatchPct = document.getElementById('opnameMatchPct');
    const elDiffCount = document.getElementById('opnameDiffCount');
    const elDiffUnitsSub = document.getElementById('opnameDiffUnitsSub');
    const elDiffValue = document.getElementById('opnameDiffValue');
    const elLastAudit = document.getElementById('opnameLastAuditText');

    if (elTotalSku) elTotalSku.textContent = `${totalSku} SKU`;
    if (elTotalUnitsSub) {
      elTotalUnitsSub.textContent = en
        ? `${totalSystemUnits.toLocaleString(locale)} units in system`
        : `${totalSystemUnits.toLocaleString(locale)} unit tercatat di sistem`;
    }
    if (elMatchCount) elMatchCount.textContent = `${matchRows.length} SKU`;
    if (elMatchPct) {
      elMatchPct.textContent = en ? `${accuracy}% stock matched` : `${accuracy}% akurasi stok`;
    }
    if (elDiffCount) elDiffCount.textContent = `${diffRows.length} SKU`;

    if (elDiffUnitsSub) {
      const sign = totalDiffUnits > 0 ? '+' : '';
      elDiffUnitsSub.textContent = en
        ? `${sign}${totalDiffUnits} physical variance units`
        : `${sign}${totalDiffUnits} unit selisih fisik`;
    }

    if (elDiffValue) {
      elDiffValue.textContent = formatRupiah(totalDiffValue);
      elDiffValue.classList.remove('text-danger', 'text-success');
      if (totalDiffValue < 0) elDiffValue.classList.add('text-danger');
      if (totalDiffValue > 0) elDiffValue.classList.add('text-success');
    }

    if (elLastAudit) {
      if (state.history.length > 0) {
        elLastAudit.textContent = en
          ? `Last: ${state.history[0].date}`
          : `Terakhir: ${state.history[0].date}`;
      } else {
        elLastAudit.textContent = en
          ? 'No saved stock opname yet'
          : 'Belum ada opname tersimpan';
      }
    }
  }

  function getDiffBadgeHtml(diff, rawEmpty = false) {
    if (rawEmpty) {
      return `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis px-2 py-1">${isEn() ? 'Empty' : 'Kosong'}</span>`;
    }
    if (diff < 0) {
      return `<span class="badge rounded-pill bg-danger-subtle text-danger px-2 py-1">${diff} pcs</span>`;
    }
    if (diff > 0) {
      return `<span class="badge rounded-pill bg-primary-subtle text-primary px-2 py-1">+${diff} pcs</span>`;
    }
    return `<span class="badge rounded-pill bg-success-subtle text-success px-2 py-1">${isEn() ? '0 (Matched)' : '0 (Sesuai)'}</span>`;
  }

  function getNotePlaceholder(diff, en) {
    if (diff === 0) return en ? 'Matched' : 'Sesuai';
    return en ? 'e.g., Display sample / Damaged' : 'Contoh: Sampel display / Rusak';
  }

  function updateSingleRowLive(key, forceSyncInput = false) {
    const en = isEn();
    const allRows = getEvaluatedRows();
    updateKpiSummary(allRows);

    const row = allRows.find((r) => r.key === key);
    const tr = findRowElement(key);
    if (!row || !tr) return;

    tr.classList.toggle('opname-row-diff', !row.rawEmpty && row.diff !== 0);

    const physInput = tr.querySelector('.input-opname-physical');
    if (physInput) {
      physInput.classList.toggle('is-invalid', row.rawEmpty);
      if (forceSyncInput) {
        physInput.value = row.rawEmpty ? '' : String(row.physicalStock);
      }
    }

    const diffCell = tr.querySelector('.opname-diff-cell');
    if (diffCell) diffCell.innerHTML = getDiffBadgeHtml(row.diff, row.rawEmpty);

    const valCell = tr.querySelector('.opname-val-cell');
    if (valCell) {
      valCell.className = 'text-end opname-val-cell ' + (
        row.rawEmpty
          ? 'text-muted'
          : row.diff < 0
            ? 'text-danger fw-bold'
            : row.diff > 0
              ? 'text-primary fw-bold'
              : 'text-muted'
      );
      valCell.textContent = row.rawEmpty ? '-' : formatRupiah(row.diffValue);
    }

    const noteInput = tr.querySelector('.input-opname-note');
    if (noteInput) {
      noteInput.placeholder = getNotePlaceholder(row.diff, en);
    }
  }

  function renderOpnameTable() {
    const tbody = document.getElementById('opnameTableBody');
    if (!tbody) return;

    const en = isEn();
    const allRows = getEvaluatedRows();
    updateKpiSummary(allRows);

    const q = state.search.trim().toLowerCase();
    const filtered = allRows.filter((row) => {
      const matchQuery = !q ||
        row.nama.toLowerCase().includes(q) ||
        row.sku.toLowerCase().includes(q) ||
        row.kategori.toLowerCase().includes(q);

      const matchCat = state.categoryFilter === 'ALL' || row.kategori === state.categoryFilter;

      let matchStatus = true;
      if (state.statusFilter === 'MATCH') matchStatus = !row.rawEmpty && row.diff === 0;
      else if (state.statusFilter === 'DIFF') matchStatus = !row.rawEmpty && row.diff !== 0;
      else if (state.statusFilter === 'MINUS') matchStatus = !row.rawEmpty && row.diff < 0;
      else if (state.statusFilter === 'PLUS') matchStatus = !row.rawEmpty && row.diff > 0;

      return matchQuery && matchCat && matchStatus;
    });

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center text-muted py-4">
            <i class="bi bi-inbox fs-4 d-block mb-1"></i>
            ${en ? 'No products match the Stock Opname filter.' : 'Tidak ada produk yang sesuai dengan filter Stock Opname.'}
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered.map((row) => {
      const safeKey = escapeHtml(row.key);
      const safeNama = escapeHtml(row.nama);
      const safeSku = escapeHtml(row.sku);
      const safeCat = escapeHtml(trCategory(row.kategori));
      const safeNote = escapeHtml(isAutoNote(row.note) ? '' : row.note);
      const safePh = escapeHtml(getNotePlaceholder(row.diff, en));
      const inputVal = row.rawEmpty ? '' : String(row.physicalStock);

      const valClass = row.rawEmpty
        ? 'text-muted'
        : row.diff < 0
          ? 'text-danger fw-bold'
          : row.diff > 0
            ? 'text-primary fw-bold'
            : 'text-muted';

      return `
        <tr class="${!row.rawEmpty && row.diff !== 0 ? 'opname-row-diff' : ''}" data-opname-key="${safeKey}">
          <td>
            <div class="fw-bold text-dark">${safeNama}</div>
            <div class="small text-muted">${safeSku} • ${safeCat} • ${formatRupiahPlain(row.harga)}</div>
          </td>
          <td class="text-center">
            <span class="fw-bold text-secondary">${row.systemStock}</span>
          </td>
          <td class="text-center">
            <div class="stock-stepper">
              <button type="button" class="stock-step-btn btn-opname-step" data-key="${safeKey}" data-delta="-1" aria-label="${en ? 'Decrease physical' : 'Kurangi fisik'}">−</button>
              <input
                type="number"
                class="stock-step-input input-opname-physical${row.rawEmpty ? ' is-invalid' : ''}"
                data-key="${safeKey}"
                value="${inputVal}"
                min="0"
                step="1"
                aria-label="${en ? 'Physical Stock' : 'Stok Fisik'} ${safeNama}"
              />
              <button type="button" class="stock-step-btn btn-opname-step" data-key="${safeKey}" data-delta="1" aria-label="${en ? 'Increase physical' : 'Tambah fisik'}">+</button>
            </div>
          </td>
          <td class="text-center opname-diff-cell">${getDiffBadgeHtml(row.diff, row.rawEmpty)}</td>
          <td class="text-end opname-val-cell ${valClass}">${row.rawEmpty ? '-' : formatRupiah(row.diffValue)}</td>
          <td>
            <input
              type="text"
              class="form-control form-control-sm opname-note-input input-opname-note"
              data-key="${safeKey}"
              value="${safeNote}"
              placeholder="${safePh}"
            />
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderHistoryTable() {
    const tbody = document.getElementById('opnameHistoryBody');
    if (!tbody) return;

    const en = isEn();

    if (state.history.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center text-muted py-4">
            ${en ? 'No Stock Opname audit report history yet.' : 'Belum ada riwayat berita acara Stock Opname.'}
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = state.history.map((item) => {
      const safeId = escapeHtml(item.id);
      const safeDate = escapeHtml(item.date);
      const safeAuditor = escapeHtml(item.auditor);
      const badgeAdj = item.adjustedSku === 0
        ? `<span class="badge rounded-pill bg-success-subtle text-success">${en ? 'All Matched' : 'Semua Sesuai'}</span>`
        : `<span class="badge rounded-pill bg-warning-subtle text-warning-emphasis">${en ? `${item.adjustedSku} SKUs adjusted` : `${item.adjustedSku} SKU disesuaikan`}</span>`;

      const valColor = item.netDiffValue < 0
        ? 'text-danger'
        : item.netDiffValue > 0
          ? 'text-success'
          : 'text-muted';

      return `
        <tr>
          <td>
            <div class="fw-bold text-dark">${safeId}</div>
            <div class="small text-muted">${safeDate}</div>
          </td>
          <td>${safeAuditor}</td>
          <td>${toNonNegativeInt(item.totalSku)} SKU</td>
          <td>${badgeAdj}</td>
          <td class="text-end fw-bold ${valColor}">${formatRupiah(item.netDiffValue)}</td>
          <td class="text-end">
            <button type="button" class="btn-po-eye btn-view-opname-detail" data-report-id="${safeId}" title="${en ? 'View Audit Report' : 'Lihat Berita Acara'}">
              <i class="bi bi-eye"></i>
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function executeSaveOpname(rows, changedItems) {
    const en = isEn();

    if (changedItems.length > 0 && !persistAdjustedStocks(changedItems)) {
      notifyUser(
        en
          ? 'Failed to save adjusted stock to browser storage.'
          : 'Gagal menyimpan penyesuaian stok ke penyimpanan browser.',
        'error'
      );
      return;
    }

    const now = new Date();
    const locale = en ? 'en-US' : 'id-ID';
    const dateStr = now.toLocaleDateString(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }) + ', ' + now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });

    const netDiffUnits = changedItems.reduce((acc, i) => acc + i.diff, 0);
    const netDiffValue = changedItems.reduce((acc, i) => acc + i.diffValue, 0);

    const newReport = {
      id: getNextReportId(),
      date: dateStr,
      auditor: 'Orion Team',
      totalSku: rows.length,
      adjustedSku: changedItems.length,
      netDiffUnits,
      netDiffValue,
      items: changedItems.map((i) => ({
        sku: i.sku,
        nama: i.nama,
        systemStock: i.systemStock,
        physicalStock: i.physicalStock,
        diff: i.diff,
        diffValue: i.diffValue,
        note: !isAutoNote(i.note)
          ? i.note.trim()
          : (en ? 'Stock opname adjustment' : 'Penyesuaian hasil stock opname')
      }))
    };

    state.history.unshift(newReport);
    if (!saveHistory()) {
      notifyUser(
        en
          ? 'Stock updated, but failed to save audit report history.'
          : 'Stok berhasil diperbarui, tapi riwayat berita acara gagal tersimpan.',
        'info'
      );
    }

    state.statusFilter = 'ALL';
    const statusSelect = document.getElementById('filterStatusOpname');
    if (statusSelect) statusSelect.value = 'ALL';
    syncKpiActiveState();

    syncDraftWithProducts(true);
    renderAll();

    if (typeof OrionStok !== 'undefined' && OrionStok && typeof OrionStok.render === 'function') {
      OrionStok.render();
    }
    if (typeof OrionProduk !== 'undefined' && OrionProduk) {
      if (typeof OrionProduk.renderAll === 'function') OrionProduk.renderAll();
      else if (typeof OrionProduk.render === 'function') OrionProduk.render();
    }

    window.dispatchEvent(new CustomEvent('orion:stock-updated', { detail: { source: 'stock-opname' } }));

    const msg = changedItems.length > 0
      ? (en
          ? `Stock Opname saved! ${changedItems.length} SKUs adjusted & inventory updated.`
          : `Stock Opname disimpan! ${changedItems.length} SKU disesuaikan & stok diperbarui.`)
      : (en
          ? 'Stock Opname saved! All physical stock matches the system.'
          : 'Stock Opname disimpan! Seluruh stok fisik sesuai sistem.');
    notifyUser(msg, 'success');
  }

  function openConfirmOpnameModal(rows, changedItems) {
    const en = isEn();
    const modalEl = document.getElementById('modalKonfirmasiOpname');
    if (!modalEl || typeof bootstrap === 'undefined') {
      executeSaveOpname(rows, changedItems);
      return;
    }

    state.pendingSave = { rows, changedItems };

    const titleEl = document.getElementById('opnameConfirmTitle');
    const subEl = document.getElementById('opnameConfirmSubtitle');
    const descEl = document.getElementById('opnameConfirmDesc');
    const listEl = document.getElementById('opnameConfirmList');
    const netLabelEl = document.getElementById('opnameConfirmNetLabel');
    const netValEl = document.getElementById('opnameConfirmNetValue');
    const hintEl = document.getElementById('opnameConfirmHint');
    const cancelBtn = document.getElementById('btnConfirmCancelOpname');
    const confirmTextEl = document.getElementById('btnConfirmSaveOpnameText');

    if (titleEl) {
      titleEl.textContent = en ? 'Confirm Stock Adjustment' : 'Konfirmasi Penyesuaian Stok';
    }
    if (subEl) {
      subEl.textContent = en
        ? 'Review variance summary before applying'
        : 'Cek ulang ringkasan selisih sebelum diterapkan';
    }
    if (descEl) {
      descEl.innerHTML = en
        ? `Adjust system stock for <strong>${changedItems.length} SKU</strong> to match your physical count?`
        : `Sesuaikan stok sistem pada <strong>${changedItems.length} SKU</strong> mengikuti hitungan fisik kamu?`;
    }

    if (listEl) {
      listEl.innerHTML = changedItems.map((it) => {
        const badgeClass = it.diff < 0
          ? 'bg-danger-subtle text-danger'
          : 'bg-primary-subtle text-primary';
        const sign = it.diff > 0 ? '+' : '';
        const noteText = !isAutoNote(it.note)
          ? `<div class="small text-secondary mt-1"><i class="bi bi-chat-left-text me-1"></i>${escapeHtml(it.note.trim())}</div>`
          : '';

        return `
          <div class="opname-confirm-item">
            <div class="min-w-0">
              <div class="fw-bold text-dark small text-truncate">${escapeHtml(it.nama)}</div>
              <div class="text-muted" style="font-size: 0.74rem;">
                ${escapeHtml(it.sku)} &bull; ${en ? `System: ${it.systemStock} → Physical: ${it.physicalStock}` : `Sistem: ${it.systemStock} → Fisik: ${it.physicalStock}`}
              </div>
              ${noteText}
            </div>
            <div class="text-end flex-shrink-0">
              <span class="badge rounded-pill ${badgeClass} px-2 py-1">${sign}${it.diff} pcs</span>
              <div class="small fw-semibold mt-1 ${it.diff < 0 ? 'text-danger' : 'text-primary'}">${formatRupiah(it.diffValue)}</div>
            </div>
          </div>
        `;
      }).join('');
    }

    const netDiffValue = changedItems.reduce((acc, i) => acc + i.diffValue, 0);
    if (netLabelEl) {
      netLabelEl.textContent = en ? 'Total Value Impact' : 'Total Dampak Nilai';
    }
    if (netValEl) {
      netValEl.textContent = formatRupiah(netDiffValue);
      netValEl.className = 'fs-6 ' + (
        netDiffValue < 0 ? 'text-danger' : netDiffValue > 0 ? 'text-success' : 'text-muted'
      );
    }
    if (hintEl) {
      hintEl.textContent = en
        ? 'System stock will be updated right away and logged in Audit Report History.'
        : 'Stok sistem bakal langsung diperbarui dan otomatis tercatat di Riwayat Berita Acara.';
    }
    if (cancelBtn) cancelBtn.textContent = en ? 'Cancel' : 'Batal';
    if (confirmTextEl) confirmTextEl.textContent = en ? 'Yes, Adjust Stock' : 'Ya, Sesuaikan Stok';

    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }

  function handleSaveOpname() {
    const en = isEn();
    syncDraftWithProducts(false);

    let firstInvalidInput = null;
    document.querySelectorAll('.input-opname-physical').forEach((inp) => {
      const key = inp.getAttribute('data-key');
      if (!key || !state.drafts[key]) return;
      const raw = inp.value.trim();
      const parsed = parseInt(raw, 10);

      if (raw === '' || Number.isNaN(parsed) || parsed < 0) {
        state.drafts[key].rawEmpty = true;
        inp.classList.add('is-invalid');
        if (!firstInvalidInput) firstInvalidInput = inp;
        return;
      }

      state.drafts[key].physical = parsed;
      state.drafts[key].rawEmpty = false;
      state.drafts[key].dirty = parsed !== state.drafts[key].baseSystemStock || !isAutoNote(state.drafts[key].note);
      inp.classList.remove('is-invalid');
    });

    document.querySelectorAll('.input-opname-note').forEach((inp) => {
      const key = inp.getAttribute('data-key');
      if (key && state.drafts[key]) {
        const cleaned = inp.value.trim();
        state.drafts[key].note = isAutoNote(cleaned) ? '' : cleaned;
      }
    });

    const hasEmptyHidden = Object.keys(state.drafts).some((k) => state.drafts[k]?.rawEmpty);
    if (firstInvalidInput || hasEmptyHidden) {
      if (firstInvalidInput) firstInvalidInput.focus();
      notifyUser(
        en
          ? 'Please fill in all physical stock fields with valid numbers before saving.'
          : 'Lengkapi dulu kolom stok fisik dengan angka yang valid sebelum menyimpan.',
        'info'
      );
      return;
    }

    const rows = getEvaluatedRows();
    if (rows.length === 0) return;

    const changedItems = rows.filter((r) => r.diff !== 0);
    if (changedItems.length === 0) {
      executeSaveOpname(rows, changedItems);
      return;
    }

    openConfirmOpnameModal(rows, changedItems);
  }

  function handleResetDraft() {
    syncDraftWithProducts(true);
    renderOpnameTable();
    notifyUser(
      isEn()
        ? 'Physical count reset to match system stock.'
        : 'Hitungan fisik berhasil di-reset mengikuti stok sistem.',
      'info'
    );
  }

  function openReportDetailModal(reportId) {
    const report = state.history.find((h) => h.id === reportId);
    if (!report) return;
    state.activeReport = report;
    const en = isEn();

    syncStaticLanguage();

    const subEl = document.getElementById('opnameModalSubtitle');
    const bodyEl = document.getElementById('opnameModalBody');
    if (subEl) subEl.textContent = `${report.id} • ${report.date}`;

    if (bodyEl) {
      const items = Array.isArray(report.items) ? report.items : [];
      const itemsHtml = items.length === 0
        ? `<div class="text-center text-success py-3 fw-semibold"><i class="bi bi-check-circle-fill me-1"></i>${
            en
              ? `All ${toNonNegativeInt(report.totalSku)} SKUs match the system 100%.`
              : `Seluruh ${toNonNegativeInt(report.totalSku)} SKU sesuai 100% dengan sistem.`
          }</div>`
        : items.map((it) => `
            <div class="py-2 border-bottom">
              <div class="d-flex justify-content-between fw-bold text-dark gap-2">
                <span>${escapeHtml(it.nama)} <small class="text-muted">(${escapeHtml(it.sku)})</small></span>
                <span class="flex-shrink-0 ${it.diff < 0 ? 'text-danger' : 'text-primary'}">${it.diff > 0 ? '+' : ''}${it.diff} pcs</span>
              </div>
              <div class="d-flex justify-content-between small text-muted mt-1">
                <span>${en ? `System: ${it.systemStock} → Physical: ${it.physicalStock}` : `Sistem: ${it.systemStock} → Fisik: ${it.physicalStock}`}</span>
                <span>${formatRupiah(it.diffValue)}</span>
              </div>
              <div class="small text-secondary mt-1"><i class="bi bi-chat-left-text me-1"></i>${escapeHtml(it.note)}</div>
            </div>
          `).join('');

      bodyEl.innerHTML = `
        <div class="receipt-line"><span class="text-muted">${en ? 'Audit Report No.' : 'No. Berita Acara'}</span><strong>${escapeHtml(report.id)}</strong></div>
        <div class="receipt-line"><span class="text-muted">${en ? 'Audit Time' : 'Waktu Audit'}</span><strong>${escapeHtml(report.date)}</strong></div>
        <div class="receipt-line"><span class="text-muted">${en ? 'Auditor' : 'Petugas Audit'}</span><strong>${escapeHtml(report.auditor)}</strong></div>
        <div class="receipt-line"><span class="text-muted">${en ? 'Total Audited SKUs' : 'Total SKU Diaudit'}</span><strong>${toNonNegativeInt(report.totalSku)} SKU</strong></div>
        <hr class="my-2" />
        <div class="fw-bold small text-uppercase text-muted mb-1">${en ? 'Stock Adjustment Details' : 'Rincian Penyesuaian Stok'}</div>
        ${itemsHtml}
        <div class="receipt-line mt-3 pt-2 border-top">
          <span class="fw-bold">${en ? 'Total Asset Value Variance' : 'Total Selisih Nilai Aset'}</span>
          <strong class="fs-6 ${report.netDiffValue < 0 ? 'text-danger' : report.netDiffValue > 0 ? 'text-success' : 'text-muted'}">${formatRupiah(report.netDiffValue)}</strong>
        </div>
      `;
    }

    const modalEl = document.getElementById('modalDetailOpname');
    if (modalEl && typeof bootstrap !== 'undefined') {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    }
  }

  function exportOpnameCsv() {
    const en = isEn();
    syncDraftWithProducts(false);
    const rows = getEvaluatedRows();
    const header = en
      ? ['SKU', 'Product Name', 'Category', 'System Stock', 'Physical Stock', 'Variance', 'Variance Value (Rp)', 'Notes']
      : ['SKU', 'Nama Produk', 'Kategori', 'Stok Sistem', 'Stok Fisik', 'Selisih', 'Nilai Selisih (Rp)', 'Catatan'];

    const csvLines = [
      header.map(escapeCsvCell).join(','),
      ...rows.map((r) => {
        const noteText = !isAutoNote(r.note)
          ? r.note.trim()
          : (r.rawEmpty ? (en ? 'Empty' : 'Kosong') : (r.diff === 0 ? (en ? 'Matched' : 'Sesuai') : ''));
        return [
          escapeCsvCell(r.sku),
          escapeCsvCell(r.nama),
          escapeCsvCell(trCategory(r.kategori)),
          r.systemStock,
          r.rawEmpty ? '' : r.physicalStock,
          r.rawEmpty ? '' : r.diff,
          r.rawEmpty ? '' : r.diffValue,
          escapeCsvCell(noteText)
        ].join(',');
      })
    ];

    const blob = new Blob(['\uFEFF' + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orion-stock-opname-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 150);

    notifyUser(
      en
        ? 'Stock Opname CSV report downloaded successfully!'
        : 'Laporan Stock Opname CSV berhasil diunduh!',
      'success'
    );
  }

  async function copyTextSafe(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }

    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    temp.remove();
    return ok;
  }

  function bindEvents() {
    const searchInput = document.getElementById('searchOpnameInput');
    const searchBtn = document.getElementById('btnSearchOpname');
    const statusSelect = document.getElementById('filterStatusOpname');
    const catSelect = document.getElementById('filterKategoriOpname');
    const tbody = document.getElementById('opnameTableBody');
    const historyBody = document.getElementById('opnameHistoryBody');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.search = e.target.value;
        renderOpnameTable();
      });
    }
    if (searchBtn && searchInput) {
      searchBtn.addEventListener('click', () => {
        state.search = searchInput.value;
        renderOpnameTable();
      });
    }

    if (statusSelect) {
      statusSelect.addEventListener('change', (e) => {
        state.statusFilter = e.target.value;
        syncKpiActiveState();
        renderOpnameTable();
      });
    }

    if (catSelect) {
      catSelect.addEventListener('change', (e) => {
        state.categoryFilter = e.target.value;
        renderOpnameTable();
      });
    }

    document.querySelectorAll('.opname-kpi-card').forEach((card) => {
      card.addEventListener('click', () => {
        const filter = card.getAttribute('data-opname-filter') || 'ALL';
        state.statusFilter = filter;
        if (statusSelect) statusSelect.value = filter;
        syncKpiActiveState();
        renderOpnameTable();
      });
    });

    if (tbody) {
      tbody.addEventListener('click', (e) => {
        const stepBtn = e.target.closest('.btn-opname-step');
        if (!stepBtn) return;
        const key = stepBtn.getAttribute('data-key');
        const delta = Number(stepBtn.getAttribute('data-delta') || 0);
        if (!state.drafts[key]) syncDraftWithProducts(false);
        const draft = state.drafts[key];
        if (!draft) return;

        const baseVal = draft.rawEmpty ? draft.baseSystemStock : toNonNegativeInt(draft.physical);
        const nextVal = Math.max(0, baseVal + delta);
        draft.physical = nextVal;
        draft.rawEmpty = false;
        draft.dirty = nextVal !== draft.baseSystemStock || !isAutoNote(draft.note);

        updateSingleRowLive(key, true);
      });

      tbody.addEventListener('input', (e) => {
        const physInput = e.target.closest('.input-opname-physical');
        if (physInput) {
          const key = physInput.getAttribute('data-key');
          if (!state.drafts[key]) syncDraftWithProducts(false);
          const draft = state.drafts[key];
          if (!draft) return;

          const raw = physInput.value.trim();
          const parsed = parseInt(raw, 10);
          if (raw === '' || Number.isNaN(parsed) || parsed < 0) {
            draft.rawEmpty = true;
            updateSingleRowLive(key, false);
            return;
          }

          draft.physical = parsed;
          draft.rawEmpty = false;
          draft.dirty = parsed !== draft.baseSystemStock || !isAutoNote(draft.note);
          updateSingleRowLive(key, false);
          return;
        }

        const noteInput = e.target.closest('.input-opname-note');
        if (noteInput) {
          const key = noteInput.getAttribute('data-key');
          if (!state.drafts[key]) syncDraftWithProducts(false);
          const draft = state.drafts[key];
          if (!draft) return;

          draft.note = noteInput.value;
          draft.dirty = draft.physical !== draft.baseSystemStock || !isAutoNote(draft.note);
        }
      });

      tbody.addEventListener('change', (e) => {
        const physInput = e.target.closest('.input-opname-physical');
        if (physInput) {
          const key = physInput.getAttribute('data-key');
          if (!state.drafts[key]) syncDraftWithProducts(false);
          const draft = state.drafts[key];
          if (!draft) return;

          const raw = physInput.value.trim();
          const parsed = parseInt(raw, 10);
          if (raw === '' || Number.isNaN(parsed) || parsed < 0) {
            draft.rawEmpty = true;
            updateSingleRowLive(key, false);
            return;
          }

          draft.physical = parsed;
          draft.rawEmpty = false;
          draft.dirty = parsed !== draft.baseSystemStock || !isAutoNote(draft.note);
          updateSingleRowLive(key, true);
          return;
        }

        const noteInput = e.target.closest('.input-opname-note');
        if (noteInput) {
          const key = noteInput.getAttribute('data-key');
          if (!state.drafts[key]) syncDraftWithProducts(false);
          const draft = state.drafts[key];
          if (!draft) return;

          const cleaned = noteInput.value.trim();
          draft.note = isAutoNote(cleaned) ? '' : cleaned;
          noteInput.value = draft.note;
          draft.dirty = draft.physical !== draft.baseSystemStock || Boolean(draft.note);
        }
      });
    }

    if (historyBody) {
      historyBody.addEventListener('click', (e) => {
        const btn = e.target.closest('.btn-view-opname-detail');
        if (!btn) return;
        openReportDetailModal(btn.getAttribute('data-report-id'));
      });
    }

    document.getElementById('btnResetOpnameDraft')?.addEventListener('click', handleResetDraft);
    document.getElementById('btnExportOpnameCsv')?.addEventListener('click', exportOpnameCsv);
    document.getElementById('btnSimpanOpname')?.addEventListener('click', handleSaveOpname);

    const btnConfirmSave = document.getElementById('btnConfirmSaveOpname');
    const confirmModalEl = document.getElementById('modalKonfirmasiOpname');
    if (btnConfirmSave) {
      btnConfirmSave.addEventListener('click', () => {
        const pending = state.pendingSave;
        state.pendingSave = null;
        if (confirmModalEl && typeof bootstrap !== 'undefined') {
          bootstrap.Modal.getOrCreateInstance(confirmModalEl).hide();
        }
        if (pending) {
          executeSaveOpname(pending.rows, pending.changedItems);
        }
      });
    }
    if (confirmModalEl) {
      confirmModalEl.addEventListener('hidden.bs.modal', () => {
        state.pendingSave = null;
      });
    }

    document.getElementById('btnCopyOpnameReport')?.addEventListener('click', async () => {
      if (!state.activeReport) return;
      const r = state.activeReport;
      const en = isEn();
      const items = Array.isArray(r.items) ? r.items : [];
      const lines = en
        ? [
            `STOCK OPNAME AUDIT REPORT — ${r.id}`,
            `Time: ${r.date} | Auditor: ${r.auditor}`,
            `Total SKUs: ${r.totalSku} | Adjusted: ${r.adjustedSku} SKUs`,
            `Value Impact: ${formatRupiah(r.netDiffValue)}`,
            '----------------------------------------',
            ...(items.length === 0
              ? ['All physical stock matches the system 100%.']
              : items.map((i) => `- ${i.nama} (${i.sku}): ${i.systemStock} -> ${i.physicalStock} (${i.diff > 0 ? '+' : ''}${i.diff} pcs) | ${i.note}`))
          ]
        : [
            `BERITA ACARA STOCK OPNAME — ${r.id}`,
            `Waktu: ${r.date} | Petugas: ${r.auditor}`,
            `Total SKU: ${r.totalSku} | Disesuaikan: ${r.adjustedSku} SKU`,
            `Dampak Nilai: ${formatRupiah(r.netDiffValue)}`,
            '----------------------------------------',
            ...(items.length === 0
              ? ['Semua stok fisik sesuai 100% dengan sistem.']
              : items.map((i) => `- ${i.nama} (${i.sku}): ${i.systemStock} -> ${i.physicalStock} (${i.diff > 0 ? '+' : ''}${i.diff} pcs) | ${i.note}`))
          ];

      try {
        const copied = await copyTextSafe(lines.join('\n'));
        if (copied) {
          notifyUser(
            en ? 'Audit report copied to clipboard!' : 'Berita acara berhasil disalin ke clipboard!',
            'success'
          );
        } else {
          notifyUser(
            en ? 'Failed to copy audit report.' : 'Gagal menyalin berita acara.',
            'error'
          );
        }
      } catch (_) {
        notifyUser(
          en ? 'Clipboard permission denied.' : 'Akses clipboard ditolak browser.',
          'error'
        );
      }
    });

    // Cocok dengan dispatchEvent dari pembelian.js di window
    window.addEventListener('orion:stock-updated', (e) => {
      if (e.detail && e.detail.source === 'stock-opname') return;
      syncDraftWithProducts(false);
      renderOpnameTable();
    });

    document.querySelectorAll('[data-nav="stock-opname"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => renderAll(), 40);
      });
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.lang-option')) {
        setTimeout(() => renderAll(), 25);
      }
    });

    window.addEventListener('storage', (e) => {
      if (e.key === 'orion_active_lang') {
        renderAll();
        return;
      }
      if (e.key === HISTORY_STORAGE_KEY) {
        loadHistory();
        renderHistoryTable();
        return;
      }
      if (e.key === findProductStorageKey()) {
        syncDraftWithProducts(false);
        renderOpnameTable();
      }
    });
  }

  function syncKpiActiveState() {
    document.querySelectorAll('.opname-kpi-card').forEach((card) => {
      const f = card.getAttribute('data-opname-filter');
      card.classList.toggle('active', f === state.statusFilter);
    });
  }

  function renderAll() {
    syncStaticLanguage();
    syncDraftWithProducts(false);
    renderOpnameTable();
    renderHistoryTable();
  }

  function init() {
    if (state.initialized) return;
    state.initialized = true;
    loadHistory();
    syncDraftWithProducts(true, ENABLE_SAMPLE_DIFF);
    bindEvents();
    renderAll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.OrionOpname = {
    render: renderAll,
    syncLanguage: syncStaticLanguage,
    getSummary: () => {
      syncDraftWithProducts(false);
      const rows = getEvaluatedRows();
      return {
        totalSku: rows.length,
        diffCount: rows.filter((r) => !r.rawEmpty && r.diff !== 0).length,
        lastReport: state.history[0] || null
      };
    }
  };
})();