const OrionAssistant = {
  DEFAULT_API_KEY: '',
  MODEL_NAME: 'openai/gpt-oss-120b',
  FALLBACK_MODELS: ['llama-3.3-70b-versatile', 'openai/gpt-oss-20b'],
  chatHistory: [],
  initialized: false,
  isLoading: false,
  _copyTimers: null,

  init() {
    if (this.initialized) return;

    this.toggleBtn = document.getElementById('btnTanyaOrion');
    this.modalEl = document.getElementById('orionAssistantModal');
    this.chatBody = document.getElementById('assistantChatBody');
    this.chatForm = document.getElementById('assistantChatForm');
    this.chatInput = document.getElementById('assistantInput');
    this.sendBtn = this.chatForm ? this.chatForm.querySelector('button[type="submit"]') : null;
    this.modeBadge = document.getElementById('aiModeBadge');

    if (!this.toggleBtn || !this.modalEl || !this.chatBody) return;
    this.initialized = true;
    this._copyTimers = new WeakMap();

    this.modalInstance =
      typeof bootstrap !== 'undefined' && bootstrap.Modal
        ? bootstrap.Modal.getOrCreateInstance(this.modalEl)
        : null;
    this.syncStatusBadge();

    this.toggleBtn.addEventListener('click', () => {
      this.syncStatusBadge();
      if (this.modalInstance) this.modalInstance.show();
    });

    this.modalEl.addEventListener('show.bs.modal', () => {
      this.syncStatusBadge();
    });

    this.modalEl.addEventListener('shown.bs.modal', () => {
      if (this.chatInput && !this.isLoading) this.chatInput.focus();
    });

    this.chatBody.addEventListener('click', (e) => {
      const isEn = this.getActiveLang() === 'EN';

      const copyDraftBtn = e.target.closest('.btn-copy-quote');
      if (copyDraftBtn) {
        const quoteBox = copyDraftBtn.closest('.ai-quote-box');
        const textEl = quoteBox ? quoteBox.querySelector('.ai-quote-text') : null;
        if (textEl) {
          this.copyTextToClipboard(
            textEl.innerText.trim(),
            copyDraftBtn,
            isEn ? 'Copied!' : 'Tersalin!'
          );
        }
        return;
      }

      const copyAllBtn = e.target.closest('.btn-copy-bot-msg');
      if (copyAllBtn) {
        const bubble = copyAllBtn.closest('.chat-bubble.bot');
        const contentEl = bubble ? bubble.querySelector('.bot-reply-content') : null;
        if (contentEl) {
          this.copyTextToClipboard(
            contentEl.innerText.trim(),
            copyAllBtn,
            isEn ? 'Reply copied' : 'Jawaban disalin'
          );
        }
      }
    });

    const quickContainer = document.getElementById('assistantQuickPrompts');
    if (quickContainer) {
      quickContainer.addEventListener('click', (e) => {
        if (this.isLoading) return;
        const chip = e.target.closest('.quick-chip');
        if (!chip) return;
        const text = (chip.getAttribute('data-prompt') || chip.textContent || '').trim();
        if (!text) return;
        this.handleUserQuestion(text);
      });
    }

    if (this.chatForm) {
      this.chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (this.isLoading || !this.chatInput) return;
        const text = this.chatInput.value.trim();
        if (!text) return;
        this.chatInput.value = '';
        this.handleUserQuestion(text);
      });
    }
  },

  getActiveLang() {
    try {
      return (localStorage.getItem('orion_active_lang') || 'ID').toUpperCase() === 'EN'
        ? 'EN'
        : 'ID';
    } catch (_) {
      return 'ID';
    }
  },

  getActivePage() {
    return document.querySelector('.spa-page.active')?.id?.replace('page-', '') || 'dashboard';
  },

  formatRupiah(value) {
    const n = Number(value);
    if (!Number.isFinite(n) || n === 0) return 'Rp 0';
    const sign = n < 0 ? '-' : '';
    return `${sign}Rp ${Math.abs(Math.round(n)).toLocaleString('id-ID')}`;
  },

  hasNumericValue(v) {
    return v !== undefined && v !== null && v !== '' && Number.isFinite(Number(v));
  },

  getSaleInvoice(sale) {
    return String(sale?.invoice || sale?.id || 'INV');
  },

  getSaleCustomer(sale) {
    return String(sale?.customer || sale?.pelanggan || 'Umum');
  },

  getSaleTotal(sale) {
    if (!sale || typeof sale !== 'object') return 0;
    if (this.hasNumericValue(sale.total)) return Math.max(0, Number(sale.total));
    if (this.hasNumericValue(sale.grandTotal)) return Math.max(0, Number(sale.grandTotal));
    if (Array.isArray(sale.items)) {
      return sale.items.reduce(
        (sum, it) => sum + (Number(it?.qty) || 0) * (Number(it?.harga ?? it?.price ?? 0) || 0),
        0
      );
    }
    return 0;
  },

  getPoTotal(order) {
    if (!order || typeof order !== 'object') return 0;
    if (this.hasNumericValue(order.total)) return Math.max(0, Number(order.total));
    if (this.hasNumericValue(order.grandTotal)) return Math.max(0, Number(order.grandTotal));
    const subtotal = Array.isArray(order.items)
      ? order.items.reduce(
          (sum, it) =>
            sum + (Number(it?.qty) || 0) * (Number(it?.hargaBeli ?? it?.harga ?? 0) || 0),
          0
        )
      : 0;
    const ongkir = Number(order.ongkir) || 0;
    const diskon = Number(order.diskon) || 0;
    return Math.max(0, subtotal + ongkir - diskon);
  },

  fallbackCopyText(text) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch (_) {
      return false;
    }
  },

  copyTextToClipboard(text, btnEl, successLabel) {
    if (!text) return;
    const isEn = this.getActiveLang() === 'EN';

    const onSuccess = () => {
      if (btnEl) {
        if (!btnEl.dataset.origHtml) {
          btnEl.dataset.origHtml = btnEl.innerHTML;
        }
        btnEl.innerHTML = `<i class="bi bi-check2 me-1"></i>${this.escapeHtml(successLabel)}`;
        btnEl.classList.add('copied');

        if (!this._copyTimers) this._copyTimers = new WeakMap();
        const prevTimer = this._copyTimers.get(btnEl);
        if (prevTimer) clearTimeout(prevTimer);

        const nextTimer = setTimeout(() => {
          btnEl.innerHTML = btnEl.dataset.origHtml || btnEl.innerHTML;
          btnEl.classList.remove('copied');
          this._copyTimers.delete(btnEl);
        }, 1800);
        this._copyTimers.set(btnEl, nextTimer);
      }

      if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
        OrionNav.showToast(
          isEn ? 'Text copied to clipboard!' : 'Teks berhasil disalin ke clipboard!'
        );
      }
    };

    const onFailure = () => {
      if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
        OrionNav.showToast(
          isEn ? 'Unable to copy automatically.' : 'Gagal menyalin teks secara otomatis.'
        );
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(text)
        .then(onSuccess)
        .catch(() => {
          if (this.fallbackCopyText(text)) onSuccess();
          else onFailure();
        });
    } else if (this.fallbackCopyText(text)) {
      onSuccess();
    } else {
      onFailure();
    }
  },

  isHostedEnv() {
    const host = window.location.hostname;
    return (
      window.location.protocol.startsWith('http') &&
      !['localhost', '127.0.0.1', ''].includes(host)
    );
  },

  getApiKey() {
    const key = (this.DEFAULT_API_KEY || '').trim();
    if (!key || key === 'TEMPEL_API_KEY_GEMINI_KAMU_DI_SINI') return '';
    return key;
  },

  syncStatusBadge() {
    if (!this.modeBadge) return;
    const isOnline = this.getApiKey().length > 10 || this.isHostedEnv();
    const isEn = this.getActiveLang() === 'EN';
    this.modeBadge.textContent = isOnline
      ? isEn
        ? 'AI Active'
        : 'AI Aktif'
      : isEn
      ? 'Local Mode'
      : 'Mode Lokal';
    this.modeBadge.classList.toggle('is-online', isOnline);
  },

  getDeliverySnapshot(sales = []) {
    const hasModule =
      typeof OrionPengiriman !== 'undefined' && Boolean(OrionPengiriman.storeLocation);

    let allOrders = [];
    if (
      hasModule &&
      typeof OrionPengiriman.getAllDeliveryOrders === 'function' &&
      typeof OrionPenjualan !== 'undefined'
    ) {
      try {
        const res = OrionPengiriman.getAllDeliveryOrders();
        if (Array.isArray(res)) allOrders = res;
      } catch (_) {
        allOrders = [];
      }
    } else if (Array.isArray(sales)) {
      allOrders = sales.filter(
        (s) =>
          s &&
          s.pengiriman &&
          !s.pengiriman.isPickup &&
          Number.isFinite(Number(s.pengiriman.lat)) &&
          Number.isFinite(Number(s.pengiriman.lng))
      );
    }

    const packing = allOrders.filter((s) => s.pengiriman?.statusKirim === 'Dikemas');
    const transit = allOrders.filter((s) => s.pengiriman?.statusKirim === 'Dalam Perjalanan');
    const delivered = allOrders.filter((s) => s.pengiriman?.statusKirim === 'Terkirim');
    const pickupCount = (Array.isArray(sales) ? sales : []).filter(
      (s) => s?.pengiriman?.isPickup
    ).length;

    return {
      hasModule,
      storeLocation: hasModule ? OrionPengiriman.storeLocation : null,
      allOrders,
      packing,
      transit,
      delivered,
      pickupCount
    };
  },

  getDashboardInsights() {
    if (typeof ORION_DATA === 'undefined') {
      return {
        channelsText: '',
        topAudienceText: '',
        peakHoursText: '',
        latestGrowthText: ''
      };
    }

    const channels = Array.isArray(ORION_DATA.platforms?.thisMonth)
      ? ORION_DATA.platforms.thisMonth
      : [];
    const channelsText = channels
      .map(
        (c) =>
          `${c.name} (pelanggan ${c.followers}, transaksi ${c.engagement}, jangkauan ${c.reach}, growth ${c.growth})`
      )
      .join('; ');

    const getTopSegment = (bucket) => {
      if (!bucket || !Array.isArray(bucket.labels) || !Array.isArray(bucket.values)) return '';
      if (!bucket.values.length) return '';
      let maxIdx = 0;
      for (let i = 1; i < bucket.values.length; i++) {
        if ((Number(bucket.values[i]) || 0) > (Number(bucket.values[maxIdx]) || 0)) {
          maxIdx = i;
        }
      }
      return `${bucket.labels[maxIdx] || '-'} (${bucket.values[maxIdx] || 0}%)`;
    };

    const topWeek = getTopSegment(ORION_DATA.audienceInsights?.week);
    const topMonth = getTopSegment(ORION_DATA.audienceInsights?.month);
    const topAudienceText =
      topWeek || topMonth
        ? `Minggu ini: ${topWeek || '-'} | Bulan ini: ${topMonth || '-'}`
        : '';

    let peakHoursText = '';
    const hm = ORION_DATA.heatmap;
    if (hm && Array.isArray(hm.days) && Array.isArray(hm.times) && Array.isArray(hm.week)) {
      const peakByDay = hm.week
        .map((row, dIdx) => {
          if (!Array.isArray(row)) return null;
          const peakTimes = row
            .map((val, tIdx) => (Number(val) === 3 ? hm.times[tIdx] : null))
            .filter(Boolean);
          return peakTimes.length ? { day: hm.days[dIdx] || '-', times: peakTimes } : null;
        })
        .filter(Boolean)
        .sort((a, b) => b.times.length - a.times.length)
        .slice(0, 3);

      peakHoursText = peakByDay
        .map((entry) => `${entry.day} (${entry.times.join(', ')})`)
        .join('; ');
    }

    let latestGrowthText = '';
    const trend12m = ORION_DATA.growthTrend?.['12m'];
    if (
      trend12m &&
      Array.isArray(trend12m.fullMonths) &&
      Array.isArray(trend12m.gained) &&
      Array.isArray(trend12m.lost) &&
      trend12m.fullMonths.length
    ) {
      const lastIdx = trend12m.fullMonths.length - 1;
      latestGrowthText = `${trend12m.fullMonths[lastIdx]}: +${(
        Number(trend12m.gained[lastIdx]) || 0
      ).toLocaleString('id-ID')} pelanggan baru, -${(
        Number(trend12m.lost[lastIdx]) || 0
      ).toLocaleString('id-ID')} churn`;
    }

    return {
      channelsText,
      topAudienceText,
      peakHoursText,
      latestGrowthText
    };
  },

  getInboxStatus() {
    let unreadMessages = 0;
    try {
      const raw = localStorage.getItem('orion_inbox_messages_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          unreadMessages = parsed.filter((m) => m && m.unread).length;
        }
      }
    } catch (_) {
      unreadMessages = 0;
    }

    const notifDotEl = document.getElementById('notifUnreadDot');
    const notifSubHeaderEl = document.getElementById('notifSubHeader');
    const hasUnreadNotif = notifDotEl
      ? !notifDotEl.hidden && !notifDotEl.classList.contains('d-none')
      : false;
    const notifSummaryText = notifSubHeaderEl ? notifSubHeaderEl.textContent.trim() : '';

    return {
      unreadMessages,
      hasUnreadNotif,
      notifSummaryText
    };
  },

  getLiveStoreSnapshot() {
    const chartSnap =
      typeof OrionCharts !== 'undefined' && typeof OrionCharts.getStoreSnapshot === 'function'
        ? OrionCharts.getStoreSnapshot()
        : null;

    const products =
      chartSnap && Array.isArray(chartSnap.products)
        ? chartSnap.products
        : typeof OrionProduk !== 'undefined' && Array.isArray(OrionProduk.products)
        ? OrionProduk.products
        : [];
    const sales =
      chartSnap && Array.isArray(chartSnap.sales)
        ? chartSnap.sales
        : typeof OrionPenjualan !== 'undefined' && Array.isArray(OrionPenjualan.sales)
        ? OrionPenjualan.sales
        : [];
    const orders =
      chartSnap && Array.isArray(chartSnap.orders)
        ? chartSnap.orders
        : typeof OrionPembelian !== 'undefined' && Array.isArray(OrionPembelian.orders)
        ? OrionPembelian.orders
        : [];

    const validSales =
      chartSnap && Array.isArray(chartSnap.validSales)
        ? chartSnap.validSales
        : sales.filter(
            (s) => !['dibatalkan', 'batal'].includes(String(s?.status || '').toLowerCase())
          );
    const cancelledSales =
      chartSnap && Array.isArray(chartSnap.cancelledSales)
        ? chartSnap.cancelledSales
        : sales.filter((s) =>
            ['dibatalkan', 'batal'].includes(String(s?.status || '').toLowerCase())
          );
    const paidSales =
      chartSnap && Array.isArray(chartSnap.paidSales)
        ? chartSnap.paidSales
        : validSales.filter((s) => String(s?.status || '').toLowerCase() === 'lunas');
    const pendingSales =
      chartSnap && Array.isArray(chartSnap.pendingSales)
        ? chartSnap.pendingSales
        : validSales.filter((s) => String(s?.status || '').toLowerCase() === 'menunggu');

    const uniqueCustomers = chartSnap
      ? Number(chartSnap.uniqueCustomers) || 0
      : new Set(
          validSales
            .map((s) => this.getSaleCustomer(s).trim().toLowerCase())
            .filter(Boolean)
        ).size;

    const liveUnitsSold = chartSnap
      ? Number(chartSnap.liveUnitsSold) || 0
      : validSales.reduce((total, sale) => {
          if (Array.isArray(sale.items)) {
            return total + sale.items.reduce((sum, it) => sum + (Number(it?.qty) || 0), 0);
          }
          return total + (Number(sale.qty) || 1);
        }, 0);

    const kpi = {
      totalPelanggan: 132540 + uniqueCustomers,
      totalTransaksi: 48920 + validSales.length,
      totalKunjungan: 1800000 + validSales.length * 45,
      totalProdukTerjual: 142800 + liveUnitsSold
    };

    const totalStock = products.reduce(
      (sum, p) => sum + (Number(p?.stok ?? p?.stock ?? 0) || 0),
      0
    );
    const lowStock = products.filter((p) => (Number(p?.stok ?? p?.stock ?? 0) || 0) <= 15);
    const outOfStock = products.filter((p) => (Number(p?.stok ?? p?.stock ?? 0) || 0) <= 0);

    const paidRevenue = paidSales.reduce((sum, s) => sum + this.getSaleTotal(s), 0);
    const pendingRevenue = pendingSales.reduce((sum, s) => sum + this.getSaleTotal(s), 0);

    const activePos = orders.filter(
      (o) => !['diterima', 'dibatalkan'].includes(String(o?.status || '').toLowerCase())
    );
    const unpaidPos = orders.filter((o) => {
      const bayar = String(o?.bayarStatus || o?.paymentStatus || '').toLowerCase();
      return bayar.includes('belum') && String(o?.status || '').toLowerCase() !== 'dibatalkan';
    });
    const unpaidPoTotal = unpaidPos.reduce((sum, o) => sum + this.getPoTotal(o), 0);

    const opnameSummary =
      typeof OrionOpname !== 'undefined' && typeof OrionOpname.getSummary === 'function'
        ? OrionOpname.getSummary()
        : null;
    const opnameHistory = opnameSummary?.lastReport ? [opnameSummary.lastReport] : [];

    const riwayatList =
      typeof OrionRiwayat !== 'undefined' && Array.isArray(OrionRiwayat.transactions)
        ? OrionRiwayat.transactions
        : [];

    const delivery = this.getDeliverySnapshot(sales);
    const insights = this.getDashboardInsights();
    const inbox = this.getInboxStatus();

    return {
      kpi,
      uniqueCustomers,
      liveUnitsSold,
      products,
      totalStock,
      lowStock,
      outOfStock,
      sales,
      validSales,
      cancelledSales,
      paidSales,
      pendingSales,
      paidRevenue,
      pendingRevenue,
      orders,
      activePos,
      unpaidPos,
      unpaidPoTotal,
      opnameSummary,
      opnameHistory,
      riwayatList,
      delivery,
      insights,
      inbox
    };
  },

  buildSystemPrompt() {
    const activeLang = this.getActiveLang();
    const activePage = this.getActivePage();
    const langRule =
      activeLang === 'EN'
        ? '1. Always reply in clear, friendly, concise English (straight to the point).'
        : '1. Selalu jawab dalam Bahasa Indonesia yang ramah, ringkas, dan langsung ke inti (tanpa basa-basi panjang).';

    const snap = this.getLiveStoreSnapshot();

    const catalogLines = snap.products
      .slice(0, 30)
      .map((p) => {
        const stok = Number(p?.stok ?? p?.stock ?? 0) || 0;
        const harga = Number(p?.harga ?? p?.price ?? 0) || 0;
        return `- ${p.nama || p.name || 'Produk'} [${p.sku || '-'}] (${
          p.kategori || 'Umum'
        }): stok ${stok} unit, harga ${this.formatRupiah(harga)}`;
      })
      .join('\n');
    const extraSkuNote =
      snap.products.length > 30
        ? `\n- ...dan ${snap.products.length - 30} SKU lainnya`
        : '';

    const lowStockLines = snap.lowStock
      .map((p) => {
        const stok = Number(p?.stok ?? p?.stock ?? 0) || 0;
        const label = stok <= 0 ? 'HABIS (0 unit)' : `sisa ${stok} unit`;
        return `- ${p.nama || p.name || 'Produk'} (${p.sku || '-'}): ${label}`;
      })
      .join('\n');

    const pendingInvoiceLines = snap.pendingSales
      .map((s) => {
        const itemsDesc = Array.isArray(s.items)
          ? s.items.map((it) => `${it.nama || it.sku || 'Item'} x${it.qty || 1}`).join(', ')
          : '';
        return `- ${this.getSaleInvoice(s)} | Pelanggan: ${this.getSaleCustomer(s)} | Channel: ${
          s.channel || 'Kasir Offline'
        } | Nominal: ${this.formatRupiah(this.getSaleTotal(s))}${
          itemsDesc ? ` | Item: ${itemsDesc}` : ''
        }`;
      })
      .join('\n');

    const activeDelOrders = [...snap.delivery.transit, ...snap.delivery.packing];
    const activeDelLines = activeDelOrders
      .slice(0, 10)
      .map((s) => {
        const p = s.pengiriman || {};
        return `- ${this.getSaleInvoice(s)} (${p.statusKirim || '-'}) | ${this.getSaleCustomer(
          s
        )} | Kurir: ${p.kurir || 'Kurir Toko'} | ${p.alamat || '-'} (${
          p.jarakKm ?? '-'
        } km, ±${p.estimasiMenit ?? '-'} mnt)`;
      })
      .join('\n');

    const storeText = snap.delivery.storeLocation
      ? `${snap.delivery.storeLocation.nama} (${snap.delivery.storeLocation.alamat})`
      : 'Belum diatur / modul peta belum termuat';

    const deliverySection = `- Lokasi Toko Utama: ${storeText}
- Total Pesanan Pengiriman: ${snap.delivery.allOrders.length} (Dikemas: ${snap.delivery.packing.length}, Dalam Perjalanan: ${snap.delivery.transit.length}, Terkirim: ${snap.delivery.delivered.length}) | Ambil di Toko: ${snap.delivery.pickupCount}
${activeDelLines ? 'Detail pengiriman aktif:\n' + activeDelLines : '- Tidak ada pengiriman aktif.'}`;

    const activePoLines = snap.activePos
      .map((o) => {
        const itemsDesc = Array.isArray(o.items)
          ? o.items.map((it) => `${it.nama || it.sku || 'Item'} x${it.qty || 1}`).join(', ')
          : '';
        return `- ${o.id || 'PO'} ke ${o.supplier || 'Supplier'}: status ${
          o.status || '-'
        }, pembayaran ${o.bayarStatus || o.paymentStatus || '-'} (${
          o.metode || '-'
        }), ETA ${o.eta || '-'}, total ${this.formatRupiah(this.getPoTotal(o))}${
          itemsDesc ? ` | Item: ${itemsDesc}` : ''
        }`;
      })
      .join('\n');

    const lastOpname = snap.opnameSummary?.lastReport || null;
    const lastOpnameItems =
      lastOpname && Array.isArray(lastOpname.items) && lastOpname.items.length
        ? lastOpname.items
            .slice(0, 5)
            .map(
              (it) =>
                `  * ${it.sku || '-'} ${it.nama || ''}: sistem ${it.systemStock ?? '-'} vs fisik ${
                  it.physicalStock ?? '-'
                } (${Number(it.diff) > 0 ? '+' : ''}${it.diff ?? 0} pcs, ${this.formatRupiah(
                  it.diffValue
                )}${it.note ? `, catatan: ${it.note}` : ''})`
            )
            .join('\n')
        : '';

    const opnameText = snap.opnameSummary
      ? `SKU diaudit di lembar kerja: ${snap.opnameSummary.totalSku ?? 0} | SKU berselisih saat ini: ${
          snap.opnameSummary.diffCount ?? 0
        }.` +
        (lastOpname
          ? `\n- Berita Acara terakhir (${lastOpname.id || 'OPN'} pada ${
              lastOpname.date || '-'
            }, auditor: ${lastOpname.auditor || '-'}): ${
              lastOpname.adjustedSku ?? lastOpname.diffCount ?? 0
            } SKU disesuaikan, dampak nilai ${this.formatRupiah(
              lastOpname.netDiffValue ?? lastOpname.diffValue ?? 0
            )}.${lastOpnameItems ? '\n' + lastOpnameItems : ''}`
          : '\n- Belum ada riwayat berita acara stock opname tersimpan.')
      : 'Modul Stock Opname belum termuat.';

    const insightsLines = [
      snap.insights.channelsText
        ? `- Performa Channel Bulan Ini: ${snap.insights.channelsText}`
        : '',
      snap.insights.topAudienceText
        ? `- Segmen Pembeli Terbesar: ${snap.insights.topAudienceText}`
        : '',
      snap.insights.peakHoursText ? `- Jam Puncak Transaksi (Mingguan): ${snap.insights.peakHoursText}` : '',
      snap.insights.latestGrowthText
        ? `- Tren Pertumbuhan Terbaru: ${snap.insights.latestGrowthText}`
        : ''
    ]
      .filter(Boolean)
      .join('\n');

    const inboxLine = `- Pesan masuk belum dibaca: ${snap.inbox.unreadMessages} | Notifikasi: ${
      snap.inbox.notifSummaryText || (snap.inbox.hasUnreadNotif ? 'Ada notifikasi belum dibaca' : 'Semua terbaca')
    }`;

    return `Kamu adalah Orion Asisten AI, asisten operasional, inventori, kasir, pembelian, dan pengiriman untuk aplikasi bisnis "Orion" (Owner: Agung S).
Konteks sesi: Bahasa=${activeLang} | Halaman aktif=${activePage}
${inboxLine}

Aturan format & gaya jawaban:
${langRule}
2. Jangan gunakan garis pemisah (---) atau baris kutipan kosong (>).
3. Jika membuatkan draf pesan (seperti WhatsApp penagihan, info pengiriman ke pelanggan, atau PO ke supplier), bungkus seluruh isi draf pesan dengan awalan "> " di setiap barisnya agar tampil dalam kotak salin otomatis.
4. Gunakan daftar poin ("- ") atau angka ("1. ") secara rapi bila merinci data.
5. Jika user bertanya tentang selisih angka KPI Dashboard vs transaksi/omzet lokal hari ini, jelaskan bahwa KPI Dashboard adalah gabungan data historis kumulatif + transaksi live yang tercatat di aplikasi (Total Pelanggan: 132.540 + ${snap.uniqueCustomers} pelanggan live; Total Transaksi: 48.920 + ${snap.validSales.length}; Total Kunjungan: 1.800.000 + ${snap.validSales.length}*45; Produk Terjual: 142.800 + ${snap.liveUnitsSold} unit).

DATA TOKO REAL-TIME SAAT INI:
[KPI DASHBOARD KUMULATIF + LIVE]
- Total Pelanggan: ${snap.kpi.totalPelanggan.toLocaleString('id-ID')} (+8% dari bulan lalu)
- Total Transaksi: ${snap.kpi.totalTransaksi.toLocaleString('id-ID')} (+12% dari bulan lalu)
- Total Kunjungan: ${snap.kpi.totalKunjungan.toLocaleString('id-ID')} (+12% dari bulan lalu)
- Produk Terjual: ${snap.kpi.totalProdukTerjual.toLocaleString('id-ID')} (+8% dari bulan lalu)
${insightsLines}

[KATALOG & STOK]
- Total SKU aktif: ${snap.products.length} produk (${snap.totalStock} unit fisik, ${snap.outOfStock.length} SKU habis)
- Daftar produk:
${catalogLines || '- Belum ada produk'}${extraSkuNote}
- Produk stok menipis (<= 15 unit):
${lowStockLines || '- Semua stok produk aman (> 15 unit)'}

[PENJUALAN & KASIR (DATA LIVE LOKAL)]
- Transaksi Lunas: ${snap.paidSales.length} transaksi (Omzet Lunas: ${this.formatRupiah(snap.paidRevenue)})
- Menunggu Pembayaran: ${snap.pendingSales.length} invoice (Total Tertunda: ${this.formatRupiah(snap.pendingRevenue)})
- Dibatalkan: ${snap.cancelledSales.length} transaksi
${pendingInvoiceLines ? 'Detail invoice menunggu bayar:\n' + pendingInvoiceLines : '- Tidak ada invoice menunggu bayar'}

[PENGIRIMAN & PETA RIAU]
${deliverySection}

[PEMBELIAN / PURCHASE ORDER]
- Total PO tercatat: ${snap.orders.length} PO (${snap.unpaidPos.length} PO belum lunas senilai ${this.formatRupiah(snap.unpaidPoTotal)})
${activePoLines ? 'PO aktif dalam proses/perjalanan:\n' + activePoLines : '- Tidak ada PO aktif yang tertunda'}

[STOCK OPNAME & RIWAYAT]
- ${opnameText}
- Total mutasi tercatat di Riwayat Transaksi: ${snap.riwayatList.length} entri`;
  },

  async handleUserQuestion(question) {
    if (this.isLoading) return;
    this.appendMessage(this.escapeHtml(question), 'user');
    this.setLoadingState(true);
    const typingEl = this.appendTypingIndicator();

    const apiKey = this.getApiKey();
    const canCallOnlineAi = Boolean(apiKey) || this.isHostedEnv();

    try {
      let replyHtml = '';
      if (canCallOnlineAi) {
        const mdReply = await this.callGroqApi(apiKey, question);
        replyHtml = this.formatMarkdownToHtml(mdReply);
      } else {
        await new Promise((r) => setTimeout(r, 350));
        replyHtml = this.generateSmartReply(question);
      }

      typingEl.remove();
      this.appendMessage(replyHtml, 'bot', true);
    } catch (err) {
      console.error('[Orion Groq AI Error]:', err?.message || err);
      typingEl.remove();
      const fallbackHtml = this.generateSmartReply(question);
      const activeLang = this.getActiveLang();
      const isBusy = /rate limit|overloaded|503|429|quota/i.test(err?.message || '');

      const noticeText =
        activeLang === 'EN'
          ? isBusy
            ? 'AI server is temporarily busy. Showing quick summary from local data:'
            : 'AI connection interrupted. Showing summary from local data:'
          : isBusy
          ? 'Server AI sedang padat sementara. Menampilkan ringkasan cepat dari data lokal:'
          : 'Koneksi AI sedang gangguan. Menampilkan ringkasan dari data lokal:';

      this.appendMessage(
        `<div class="text-warning-emphasis small mb-1"><i class="bi bi-info-circle-fill me-1"></i>${noticeText}</div>${fallbackHtml}`,
        'bot',
        true
      );
    } finally {
      this.setLoadingState(false);
    }
  },

  async callGroqApi(apiKey, userText) {
    const modelsToTry = [
      this.MODEL_NAME,
      ...(this.FALLBACK_MODELS || []).filter((m) => m !== this.MODEL_NAME)
    ];

    const messagesPayload = [
      { role: 'system', content: this.buildSystemPrompt() },
      ...this.chatHistory.slice(-8),
      { role: 'user', content: userText }
    ];

    const useServerProxy = this.isHostedEnv() || !apiKey;
    const isEn = this.getActiveLang() === 'EN';
    let lastError = null;

    for (let i = 0; i < modelsToTry.length; i++) {
      const model = modelsToTry[i];

      const directBody = {
        model,
        messages: messagesPayload,
        temperature: 1,
        max_completion_tokens: 2048,
        top_p: 1,
        stream: false
      };
      if (model.startsWith('openai/gpt-oss')) {
        directBody.reasoning_effort = 'medium';
      }

      const response = useServerProxy
        ? await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ model, messages: messagesPayload })
          })
        : await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`
            },
            body: JSON.stringify(directBody)
          });

      const rawText = await response.text();
      let data = null;
      try {
        data = rawText ? JSON.parse(rawText) : null;
      } catch (_) {
        data = null;
      }

      if (!response.ok) {
        const apiMsg = data?.error?.message || `HTTP ${response.status}`;
        lastError = new Error(apiMsg);

        const isRetryable =
          [400, 404, 429, 500, 503].includes(response.status) ||
          /rate limit|overloaded|unavailable|capacity/i.test(apiMsg);

        if (isRetryable && i < modelsToTry.length - 1) {
          await new Promise((r) => setTimeout(r, 600));
          continue;
        }
        throw lastError;
      }

      const replyText =
        data?.choices?.[0]?.message?.content?.trim() ||
        (isEn
          ? 'Sorry, no response was received from AI.'
          : 'Maaf, tidak ada respons yang diterima dari AI.');

      this.chatHistory.push(
        { role: 'user', content: userText },
        { role: 'assistant', content: replyText }
      );
      if (this.chatHistory.length > 20) {
        this.chatHistory = this.chatHistory.slice(-20);
      }

      return replyText;
    }

    throw lastError || new Error('Server AI sedang padat sementara.');
  },

  generateSmartReply(query) {
    const q = String(query || '').toLowerCase();
    const isEn = this.getActiveLang() === 'EN';
    const snap = this.getLiveStoreSnapshot();

    // 1. Stock Opname
    const isKpiSelisih = /dashboard|kpi|pelanggan|132|48\.?920|omzet|kunjungan/i.test(q);
    if (q.includes('opname') || q.includes('audit') || (q.includes('selisih') && !isKpiSelisih)) {
      const summary = snap.opnameSummary;
      const last = summary?.lastReport || null;
      if (!summary && !last) {
        return isEn
          ? 'No <em>Stock Opname</em> audit report saved yet. Open the <strong>Stock Opname</strong> menu to reconcile physical warehouse stock.'
          : 'Belum ada berita acara <em>Stock Opname</em> yang disimpan. Buka menu <strong>Stock Opname</strong> untuk mulai mencocokkan stok fisik gudang.';
      }
      const worksheetLine = summary
        ? isEn
          ? `Worksheet currently has <strong>${summary.diffCount} SKU(s) with variance</strong> out of ${summary.totalSku} SKUs.`
          : `Lembar kerja saat ini mencatat <strong>${summary.diffCount} SKU berselisih</strong> dari ${summary.totalSku} SKU.`
        : '';
      const lastLine = last
        ? isEn
          ? `Last report (<strong>${this.escapeHtml(last.id || 'OPN')}</strong>, ${this.escapeHtml(
              last.date || '-'
            )}): <strong>${last.adjustedSku ?? last.diffCount ?? 0} SKU(s) adjusted</strong> with impact <strong>${this.formatRupiah(
              last.netDiffValue ?? last.diffValue ?? 0
            )}</strong>.`
          : `Berita acara terakhir (<strong>${this.escapeHtml(
              last.id || 'OPN'
            )}</strong>, ${this.escapeHtml(last.date || '-')}): <strong>${
              last.adjustedSku ?? last.diffCount ?? 0
            } SKU disesuaikan</strong> dengan dampak nilai <strong>${this.formatRupiah(
              last.netDiffValue ?? last.diffValue ?? 0
            )}</strong>.`
        : isEn
        ? 'No finalized audit report saved yet.'
        : 'Belum ada riwayat berita acara final tersimpan.';
      return [worksheetLine, lastLine].filter(Boolean).join('<br>');
    }

    // 2. Pengiriman & Peta Riau
    const delMatched = snap.delivery.allOrders.filter((s) => {
      const p = s.pengiriman || {};
      const hay = `${this.getSaleInvoice(s)} ${this.getSaleCustomer(s)} ${p.alamat || ''} ${
        p.kurir || ''
      }`.toLowerCase();
      return q
        .split(/\s+/)
        .filter((tok) => tok.length >= 4 && !['cek', 'cari', 'status', 'untuk', 'yang', 'dari', 'data', 'info', 'pengiriman', 'kirim', 'delivery'].includes(tok))
        .some((tok) => hay.includes(tok));
    });
    const isDeliveryQuery =
      /(kirim|pengiriman|kurir|paket|antar|lacak|peta|riau|panam|gobah|rumbai|marpoyan|pekanbaru|delivery|shipping|track)/i.test(
        q
      ) || delMatched.length > 0;

    if (isDeliveryQuery) {
      const targetList = delMatched.length ? delMatched : snap.delivery.allOrders.slice(0, 5);
      const header = isEn
        ? `Delivery summary: <strong>${snap.delivery.allOrders.length} orders</strong> (Packing: ${snap.delivery.packing.length}, In Transit: ${snap.delivery.transit.length}, Delivered: ${snap.delivery.delivered.length}).`
        : `Ringkasan pengiriman: <strong>${snap.delivery.allOrders.length} pesanan</strong> (Dikemas: ${snap.delivery.packing.length}, Dalam Perjalanan: ${snap.delivery.transit.length}, Terkirim: ${snap.delivery.delivered.length}).`;
      if (!targetList.length) {
        return header;
      }
      const itemsHtml = targetList
        .map((s) => {
          const p = s.pengiriman || {};
          return `<li><strong>${this.escapeHtml(this.getSaleInvoice(s))}</strong> (${this.escapeHtml(
            p.statusKirim || '-'
          )}) — ${this.escapeHtml(this.getSaleCustomer(s))}, ${this.escapeHtml(
            p.kurir || 'Kurir Toko'
          )}, ${this.escapeHtml(p.alamat || '-')} (${this.escapeHtml(
            String(p.jarakKm ?? '-')
          )} km, ±${this.escapeHtml(String(p.estimasiMenit ?? '-'))} mnt)</li>`;
        })
        .join('');
      return `${header}<ul>${itemsHtml}</ul>`;
    }

    // 3. Draf WhatsApp Penagihan
    if (/(draf|draft|whatsapp|\bwa\b)/i.test(q)) {
      const targetInv = snap.pendingSales[0];
      if (!targetInv) {
        return isEn
          ? 'There are currently no invoices with status <strong>Pending Payment</strong>.'
          : 'Saat ini tidak ada invoice yang berstatus <strong>Menunggu Pembayaran</strong>.';
      }
      const custName = this.getSaleCustomer(targetInv).replace(/[\r\n]+/g, ' ');
      const invNo = this.getSaleInvoice(targetInv).replace(/[\r\n]+/g, ' ');
      const amount = this.formatRupiah(this.getSaleTotal(targetInv));
      const draftMd = isEn
        ? `Here is a WhatsApp draft to follow up on the pending invoice:\n> Hi ${custName}, thank you for shopping with us! 😊\n> We would like to follow up on your order awaiting payment:\n> • Invoice No.: ${invNo}\n> • Total Due: ${amount}\n> Please confirm once payment is completed so we can process your order right away. Thank you! 🙏`
        : `Berikut draf pesan WhatsApp untuk menagih invoice tertunda:\n> Halo Kak ${custName}, terima kasih telah berbelanja di toko kami! 😊\n> Kami ingin mengonfirmasi pesanan Anda yang saat ini masih menunggu pembayaran:\n> • No. Invoice: ${invNo}\n> • Total Tagihan: ${amount}\n> Mohon konfirmasinya apabila pembayaran sudah dilakukan agar pesanan segera kami proses. Terima kasih! 🙏`;
      return this.formatMarkdownToHtml(draftMd);
    }

    // 4. Penjelasan KPI Dashboard Kumulatif vs Live Lokal
    if (
      /(kpi|dashboard|kumulatif|historis|132|48\.?920|kunjungan|total pelanggan|angka besar|kenapa.*kecil|kenapa.*beda|omzet.*kecil)/i.test(
        q
      )
    ) {
      if (isEn) {
        return `Dashboard KPI numbers combine <strong>historical cumulative data + live local transactions</strong>:<ul>
          <li><strong>Total Customers:</strong> ${snap.kpi.totalPelanggan.toLocaleString('id-ID')} (132,540 + ${snap.uniqueCustomers} live)</li>
          <li><strong>Total Transactions:</strong> ${snap.kpi.totalTransaksi.toLocaleString('id-ID')} (48,920 + ${snap.validSales.length} live)</li>
          <li><strong>Total Visits:</strong> ${snap.kpi.totalKunjungan.toLocaleString('id-ID')}</li>
          <li><strong>Products Sold:</strong> ${snap.kpi.totalProdukTerjual.toLocaleString('id-ID')} (142,800 + ${snap.liveUnitsSold} live units)</li>
        </ul>Meanwhile, local paid revenue recorded in POS is <strong>${this.formatRupiah(snap.paidRevenue)}</strong> (${snap.paidSales.length} paid invoices).`;
      }
      return `Angka KPI Dashboard adalah <strong>gabungan data historis kumulatif + transaksi live lokal</strong>:<ul>
        <li><strong>Total Pelanggan:</strong> ${snap.kpi.totalPelanggan.toLocaleString('id-ID')} (132.540 + ${snap.uniqueCustomers} live)</li>
        <li><strong>Total Transaksi:</strong> ${snap.kpi.totalTransaksi.toLocaleString('id-ID')} (48.920 + ${snap.validSales.length} live)</li>
        <li><strong>Total Kunjungan:</strong> ${snap.kpi.totalKunjungan.toLocaleString('id-ID')}</li>
        <li><strong>Produk Terjual:</strong> ${snap.kpi.totalProdukTerjual.toLocaleString('id-ID')} (142.800 + ${snap.liveUnitsSold} unit live)</li>
      </ul>Sedangkan omzet lunas dari transaksi live lokal di aplikasi saat ini sebesar <strong>${this.formatRupiah(snap.paidRevenue)}</strong> (${snap.paidSales.length} invoice lunas).`;
    }

    // 5. Stok Menipis
    if (/(stok|stock|menipis|habis|restock|low stock)/i.test(q)) {
      if (snap.lowStock.length === 0) {
        return isEn
          ? 'All product stock levels are currently safe (above 15 units).'
          : 'Semua stok produk saat ini aman (di atas 15 unit).';
      }
      const items = snap.lowStock
        .map((p) => {
          const stok = Number(p?.stok ?? p?.stock ?? 0) || 0;
          const badge = stok <= 0 ? (isEn ? 'OUT OF STOCK (0)' : 'HABIS (0 unit)') : `${stok} unit`;
          return `<li><strong>${this.escapeHtml(p.nama || p.name || 'Produk')}</strong> (${this.escapeHtml(
            p.sku || '-'
          )}) — ${isEn ? 'remaining' : 'sisa'} <strong>${badge}</strong></li>`;
        })
        .join('');
      return isEn
        ? `There are <strong>${snap.lowStock.length} product(s)</strong> with low stock:<ul>${items}</ul>You can create a restock PO in the <strong>Purchases</strong> menu.`
        : `Ada <strong>${snap.lowStock.length} produk</strong> dengan stok menipis:<ul>${items}</ul>Anda bisa langsung membuat PO restock di menu <strong>Pembelian</strong>.`;
    }

    // 6. Purchase Order / Supplier
    if (/(\bpo\b|purchase order|supplier|pembelian|tempo|hutang)/i.test(q)) {
      if (!snap.orders.length) {
        return isEn
          ? 'No Purchase Orders recorded yet.'
          : 'Belum ada Purchase Order yang tercatat.';
      }
      const poLines = (snap.activePos.length ? snap.activePos : snap.orders.slice(0, 5))
        .map(
          (o) =>
            `<li><strong>${this.escapeHtml(o.id || 'PO')}</strong> — ${this.escapeHtml(
              o.supplier || 'Supplier'
            )} (${this.escapeHtml(o.status || '-')}, ${this.escapeHtml(
              o.bayarStatus || o.paymentStatus || '-'
            )}, ETA ${this.escapeHtml(o.eta || '-')}) — <strong>${this.formatRupiah(
              this.getPoTotal(o)
            )}</strong></li>`
        )
        .join('');
      return isEn
        ? `Total <strong>${snap.orders.length} PO(s)</strong> recorded (${snap.unpaidPos.length} unpaid totaling <strong>${this.formatRupiah(
            snap.unpaidPoTotal
          )}</strong>):<ul>${poLines}</ul>`
        : `Total <strong>${snap.orders.length} PO</strong> tercatat (${snap.unpaidPos.length} PO belum lunas senilai <strong>${this.formatRupiah(
            snap.unpaidPoTotal
          )}</strong>):<ul>${poLines}</ul>`;
    }

    // 7. Penjualan / Omzet / Invoice
    if (/(penjualan|omzet|revenue|sales|tagih|invoice|kasir|lunas|pending)/i.test(q)) {
      return isEn
        ? `Current sales summary:<ul>
          <li><strong>Paid Revenue:</strong> ${this.formatRupiah(snap.paidRevenue)} (${snap.paidSales.length} transactions)</li>
          <li><strong>Pending Payment:</strong> ${snap.pendingSales.length} invoice(s) totaling <strong>${this.formatRupiah(snap.pendingRevenue)}</strong></li>
          <li><strong>Cancelled:</strong> ${snap.cancelledSales.length} transaction(s)</li>
        </ul>`
        : `Ringkasan penjualan saat ini:<ul>
          <li><strong>Omzet Lunas:</strong> ${this.formatRupiah(snap.paidRevenue)} (${snap.paidSales.length} transaksi)</li>
          <li><strong>Menunggu Bayar:</strong> ${snap.pendingSales.length} invoice senilai <strong>${this.formatRupiah(snap.pendingRevenue)}</strong></li>
          <li><strong>Dibatalkan:</strong> ${snap.cancelledSales.length} transaksi</li>
        </ul>`;
    }

    // 8. Performa Channel & Jam Ramai
    if (/(channel|platform|ramai|puncak|peak|usia|segmen|demografi|audience)/i.test(q)) {
      const lines = [
        snap.insights.channelsText
          ? `<li><strong>${isEn ? 'Channels (This Month)' : 'Channel Bulan Ini'}:</strong> ${this.escapeHtml(snap.insights.channelsText)}</li>`
          : '',
        snap.insights.topAudienceText
          ? `<li><strong>${isEn ? 'Top Segment' : 'Segmen Terbesar'}:</strong> ${this.escapeHtml(snap.insights.topAudienceText)}</li>`
          : '',
        snap.insights.peakHoursText
          ? `<li><strong>${isEn ? 'Peak Hours' : 'Jam Puncak'}:</strong> ${this.escapeHtml(snap.insights.peakHoursText)}</li>`
          : ''
      ].filter(Boolean);
      if (lines.length) {
        return `${isEn ? 'Dashboard audience & channel insights:' : 'Insight channel & jam ramai dari Dashboard:'}<ul>${lines.join('')}</ul>`;
      }
    }

    // 9. Ringkasan Umum
    return isEn
      ? `Store snapshot: <strong>${snap.products.length} active SKUs</strong> (${snap.lowStock.length} low stock), local paid revenue <strong>${this.formatRupiah(snap.paidRevenue)}</strong>, <strong>${snap.pendingSales.length} pending invoice(s)</strong>, <strong>${snap.activePos.length} active PO(s)</strong>, and <strong>${snap.delivery.packing.length + snap.delivery.transit.length} active delivery order(s)</strong>.`
      : `Ringkasan toko saat ini: <strong>${snap.products.length} SKU aktif</strong> (${snap.lowStock.length} stok menipis), omzet lunas lokal <strong>${this.formatRupiah(snap.paidRevenue)}</strong>, <strong>${snap.pendingSales.length} invoice menunggu bayar</strong>, <strong>${snap.activePos.length} PO aktif</strong>, dan <strong>${snap.delivery.packing.length + snap.delivery.transit.length} pengiriman aktif</strong>.`;
  },

  appendMessage(htmlContent, sender, withCopyFooter = false) {
    const bubble = document.createElement('div');
    bubble.className = `chat-bubble ${sender}`;
    const isEn = this.getActiveLang() === 'EN';

    if (sender === 'bot' && withCopyFooter) {
      bubble.innerHTML = `
        <div class="bot-reply-content">${htmlContent}</div>
        <div class="bot-reply-actions">
          <button type="button" class="btn-copy-bot-msg" title="${
            isEn ? 'Copy full reply' : 'Salin seluruh jawaban'
          }">
            <i class="bi bi-copy me-1"></i>${isEn ? 'Copy reply' : 'Salin jawaban'}
          </button>
        </div>
      `;
    } else {
      bubble.innerHTML = htmlContent;
    }

    this.chatBody.appendChild(bubble);
    this.chatBody.scrollTop = this.chatBody.scrollHeight;
  },

  appendTypingIndicator() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot';
    bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    this.chatBody.appendChild(bubble);
    this.chatBody.scrollTop = this.chatBody.scrollHeight;
    return bubble;
  },

  setLoadingState(isLoading) {
    this.isLoading = Boolean(isLoading);
    if (this.chatInput) this.chatInput.disabled = this.isLoading;
    if (this.sendBtn) this.sendBtn.disabled = this.isLoading;
    if (!this.isLoading && this.chatInput) this.chatInput.focus();
  },

  formatInlineMarkdown(text) {
    return text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*]+?)\*(?!\*)/g, '$1<em>$2</em>')
      .replace(/`([^`]+?)`/g, '<code class="ai-inline-code">$1</code>');
  },

  formatMarkdownToHtml(md) {
    const safe = this.escapeHtml(md);
    const lines = safe.split('\n');
    const isEn = this.getActiveLang() === 'EN';
    let html = '';
    let listType = null;
    let quoteLines = [];

    const closeList = () => {
      if (listType) {
        html += `</${listType}>`;
        listType = null;
      }
    };

    const flushQuote = () => {
      if (!quoteLines.length) return;
      while (quoteLines.length && quoteLines[0] === '') quoteLines.shift();
      while (quoteLines.length && quoteLines[quoteLines.length - 1] === '') quoteLines.pop();

      if (quoteLines.length) {
        const renderedQuote = quoteLines
          .map((qLine) =>
            qLine === '' ? '<div class="my-1"></div>' : this.formatInlineMarkdown(qLine)
          )
          .join('<br>');

        html += `
          <div class="ai-quote-box">
            <div class="ai-quote-header">
              <span><i class="bi bi-chat-square-text-fill me-1"></i>${
                isEn ? 'Message Draft' : 'Draf Pesan'
              }</span>
              <button type="button" class="btn-copy-quote" title="${
                isEn ? 'Copy message draft' : 'Salin draf pesan'
              }">
                <i class="bi bi-clipboard me-1"></i>${isEn ? 'Copy Draft' : 'Salin Draf'}
              </button>
            </div>
            <div class="ai-quote-text">${renderedQuote}</div>
          </div>
        `;
      }
      quoteLines = [];
    };

    lines.forEach((rawLine) => {
      const line = rawLine.trim();

      if (/^&gt;\s?(.*)$/.test(line)) {
        closeList();
        const qContent = line.replace(/^&gt;\s?/, '').trim();
        quoteLines.push(qContent);
        return;
      }

      flushQuote();

      if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
        closeList();
        return;
      }

      if (/^#{1,4}\s+(.+)$/.test(line)) {
        closeList();
        const titleText = line.replace(/^#{1,4}\s+/, '');
        html += `<div class="fw-bold text-dark mt-2 mb-1">${this.formatInlineMarkdown(titleText)}</div>`;
        return;
      }

      if (/^[-*•]\s+(.+)$/.test(line)) {
        if (listType !== 'ul') {
          closeList();
          html += '<ul>';
          listType = 'ul';
        }
        const itemText = line.replace(/^[-*•]\s+/, '');
        html += `<li>${this.formatInlineMarkdown(itemText)}</li>`;
        return;
      }

      if (/^\d+\.\s+(.+)$/.test(line)) {
        if (listType !== 'ol') {
          closeList();
          html += '<ol>';
          listType = 'ol';
        }
        const itemText = line.replace(/^\d+\.\s+/, '');
        html += `<li>${this.formatInlineMarkdown(itemText)}</li>`;
        return;
      }

      closeList();
      if (line.length > 0) {
        html += `<p class="mb-1">${this.formatInlineMarkdown(line)}</p>`;
      }
    });

    flushQuote();
    closeList();
    return html || safe;
  },

  escapeHtml(str) {
    return String(str ?? '').replace(
      /[&<>"']/g,
      (m) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        })[m]
    );
  }
};

document.addEventListener('DOMContentLoaded', () => {
  OrionAssistant.init();
});

window.OrionAssistant = OrionAssistant;