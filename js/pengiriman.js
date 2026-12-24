const OrionPengiriman = {
  STORE_LOC_KEY: 'orion_store_location_v1',
  mapLocked: false,
  _wasMobile: null,
  _mapResizeObserver: null,

  // Batas geografis Provinsi Riau
  RIAU_BOUNDS: [
    [-1.35, 99.80],
    [2.75, 104.05]
  ],

  DEFAULT_STORE: {
    nama: 'Orion Store Pekanbaru',
    alamat: 'Jl. Jenderal Sudirman, Pusat Kota Pekanbaru, Riau',
    lat: 0.5071,
    lng: 101.4478
  },

  // Preset kota / kabupaten di Riau untuk lompat cepat & pencarian lokal
  RIAU_CITIES: [
    { id: 'pekanbaru', nama: 'Pekanbaru (Pusat)', lat: 0.5071, lng: 101.4478, zoom: 12 },
    { id: 'dumai', nama: 'Kota Dumai', lat: 1.6671, lng: 101.4432, zoom: 12 },
    { id: 'kampar', nama: 'Kampar (Bangkinang)', lat: 0.3358, lng: 101.0267, zoom: 12 },
    { id: 'siak', nama: 'Siak Sri Indrapura', lat: 0.7937, lng: 102.0432, zoom: 12 },
    { id: 'pelalawan', nama: 'Pelalawan (Pkl. Kerinci)', lat: 0.4046, lng: 101.8559, zoom: 12 },
    { id: 'bengkalis', nama: 'Bengkalis', lat: 1.4748, lng: 102.1190, zoom: 12 },
    { id: 'inhu', nama: 'Indragiri Hulu (Rengat)', lat: -0.3712, lng: 102.5484, zoom: 12 },
    { id: 'inhil', nama: 'Indragiri Hilir (Tembilahan)', lat: -0.3190, lng: 103.1605, zoom: 12 },
    { id: 'kuansing', nama: 'Kuansing (Teluk Kuantan)', lat: -0.5313, lng: 101.5608, zoom: 12 },
    { id: 'rohul', nama: 'Rokan Hulu (Pasir Pengaraian)', lat: 0.8586, lng: 100.3036, zoom: 12 },
    { id: 'rohil', nama: 'Rokan Hilir (Bagansiapiapi)', lat: 2.1597, lng: 100.8124, zoom: 12 },
    { id: 'meranti', nama: 'Kep. Meranti (Selatpanjang)', lat: 1.0136, lng: 102.7126, zoom: 12 }
  ],

  LOCAL_RIAU_PLACES: [
    { keys: ['sudirman', 'pusat kota', 'pekanbaru kota'], label: 'Jl. Jenderal Sudirman, Pekanbaru, Riau', lat: 0.5071, lng: 101.4478 },
    { keys: ['panam', 'tampan', 'hr soebrantas', 'soebrantas', 'tuah madani'], label: 'Kawasan Panam / Jl. HR Soebrantas, Pekanbaru', lat: 0.4638, lng: 101.3845 },
    { keys: ['marpoyan', 'marpoyan damai', 'kaharuddin nasution', 'paus'], label: 'Marpoyan Damai, Pekanbaru, Riau', lat: 0.4535, lng: 101.4342 },
    { keys: ['rumbai', 'yossudarso', 'yos sudarso', 'umbai'], label: 'Rumbai, Pekanbaru, Riau', lat: 0.5731, lng: 101.4285 },
    { keys: ['tenayan', 'tenayan raya', 'hangtuah'], label: 'Tenayan Raya, Pekanbaru, Riau', lat: 0.5050, lng: 101.5170 },
    { keys: ['gobah', 'sail', 'diponegoro', 'thamrin'], label: 'Gobah / Sail, Pekanbaru, Riau', lat: 0.5175, lng: 101.4645 },
    { keys: ['arengka', 'soekarno hatta', 'sukajadi', 'nangka', 'tuanku tambusai'], label: 'Arengka / Jl. Tuanku Tambusai, Pekanbaru', lat: 0.5130, lng: 101.4280 },
    { keys: ['dumai'], label: 'Kota Dumai, Riau', lat: 1.6671, lng: 101.4432 },
    { keys: ['kampar', 'bangkinang'], label: 'Bangkinang, Kampar, Riau', lat: 0.3358, lng: 101.0267 },
    { keys: ['siak', 'sri indrapura'], label: 'Siak Sri Indrapura, Riau', lat: 0.7937, lng: 102.0432 },
    { keys: ['pelalawan', 'kerinci', 'pangkalan kerinci'], label: 'Pangkalan Kerinci, Pelalawan, Riau', lat: 0.4046, lng: 101.8559 },
    { keys: ['bengkalis', 'duri'], label: 'Bengkalis, Riau', lat: 1.4748, lng: 102.1190 },
    { keys: ['rengat', 'inhu', 'indragiri hulu'], label: 'Rengat, Indragiri Hulu, Riau', lat: -0.3712, lng: 102.5484 },
    { keys: ['tembilahan', 'inhil', 'indragiri hilir'], label: 'Tembilahan, Indragiri Hilir, Riau', lat: -0.3190, lng: 103.1605 },
    { keys: ['kuansing', 'teluk kuantan'], label: 'Teluk Kuantan, Kuantan Singingi, Riau', lat: -0.5313, lng: 101.5608 },
    { keys: ['rohul', 'pasir pengaraian', 'rokan hulu'], label: 'Pasir Pengaraian, Rokan Hulu, Riau', lat: 0.8586, lng: 100.3036 },
    { keys: ['rohil', 'bagansiapiapi', 'bagan siapi api', 'rokan hilir'], label: 'Bagansiapiapi, Rokan Hilir, Riau', lat: 2.1597, lng: 100.8124 },
    { keys: ['meranti', 'selatpanjang'], label: 'Selatpanjang, Kepulauan Meranti, Riau', lat: 1.0136, lng: 102.7126 }
  ],

  // Provider peta Esri gratis tanpa API key & tanpa blokir Referer
  TILE_LAYERS: {
    street: {
      label: 'Jalan Riau',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      options: {
        attribution: 'Peta &copy; Esri',
        maxZoom: 19
      }
    },
    clean: {
      label: 'Minimalis',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      options: {
        attribution: 'Peta &copy; Esri',
        maxZoom: 19,
        className: 'orion-tile-minimal'
      }
    },
    satelit: {
      label: 'Satelit',
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      options: {
        attribution: 'Citra &copy; Esri',
        maxZoom: 19
      }
    }
  },

  storeLocation: null,
  mainMap: null,
  pickerMap: null,
  mainTileLayer: null,
  pickerTileLayer: null,
  activeLayerKey: 'street',
  markersLayer: null,
  routeLayer: null,
  storeMarker: null,
  pickerMarker: null,
  pickerPos: null,
  orderMarkersMap: {},
  routeCache: {},
  routeReqToken: 0,
  activeOrderId: null,
  filterStatus: 'ALL',
  settingStoreMode: false,
  initialized: false,
  _retryCount: 0,

  isEn() {
    return (localStorage.getItem('orion_active_lang') || 'ID') === 'EN';
  },

  isMobileViewport() {
    return window.innerWidth < 992;
  },

  getPopupOptions() {
    const mobile = this.isMobileViewport();
    return {
      maxWidth: mobile ? 245 : 290,
      minWidth: mobile ? 190 : 225,
      autoPanPaddingTopLeft: [14, mobile ? 54 : 20],
      autoPanPaddingBottomRight: [14, 20]
    };
  },

  setMapLocked(locked) {
    this.mapLocked = Boolean(locked);
    const canvas = document.getElementById('deliveryMapCanvas');
    canvas?.classList.toggle('is-touch-locked', this.mapLocked);

    if (this.mainMap) {
      if (this.mapLocked) {
        this.mainMap.dragging.disable();
        this.mainMap.touchZoom.disable();
        this.mainMap.doubleClickZoom.disable();
      } else {
        this.mainMap.dragging.enable();
        this.mainMap.touchZoom.enable();
        this.mainMap.doubleClickZoom.enable();
      }
    }

    this.syncMapLockUI();
  },

  syncMapLockUI() {
    const btn = document.getElementById('btnToggleMapLock');
    if (!btn) return;
    const en = this.isEn();

    if (this.mapLocked) {
      btn.classList.remove('is-unlocked');
      btn.innerHTML = `<i class="bi bi-arrows-move"></i><span>${en ? 'Pan Map' : 'Geser Peta'}</span>`;
    } else {
      btn.classList.add('is-unlocked');
      btn.innerHTML = `<i class="bi bi-lock-fill"></i><span>${en ? 'Lock Map' : 'Kunci Peta'}</span>`;
    }
  },

  scrollOrderCardIntoView(saleId) {
    const listEl = document.getElementById('deliveryOrderList');
    if (!listEl || listEl.scrollWidth <= listEl.clientWidth) return;

    const card = listEl.querySelector(`[data-order-id="${saleId}"]`);
    if (!card) return;

    const listRect = listEl.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const nextLeft = listEl.scrollLeft + (cardRect.left - listRect.left) - (listRect.width - cardRect.width) / 2;
    listEl.scrollTo({ left: Math.max(0, nextLeft), behavior: 'smooth' });
  },

  escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  },

  formatRp(num) {
    const locale = this.isEn() ? 'en-US' : 'id-ID';
    return 'Rp ' + Math.round(Number(num) || 0).toLocaleString(locale);
  },

  toast(msg) {
    if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
      OrionNav.showToast(msg);
    }
  },

  attachTileLayer(map, layerKey, allowFallback = true) {
    const cfg = this.TILE_LAYERS[layerKey] || this.TILE_LAYERS.street;
    const layer = L.tileLayer(cfg.url, cfg.options).addTo(map);

    if (allowFallback) {
      let errCount = 0;
      let switched = false;
      layer.on('tileerror', () => {
        errCount += 1;
        if (!switched && errCount >= 3) {
          switched = true;
          const fallbackKey = layerKey === 'satelit' ? 'street' : 'satelit';
          const fb = this.TILE_LAYERS[fallbackKey];
          if (map.hasLayer(layer)) map.removeLayer(layer);
          const fbLayer = L.tileLayer(fb.url, fb.options).addTo(map);
          if (map === this.mainMap) {
            this.mainTileLayer = fbLayer;
            this.activeLayerKey = fallbackKey;
            this.syncLayerButtons();
          } else if (map === this.pickerMap) {
            this.pickerTileLayer = fbLayer;
          }
        }
      });
    }

    return layer;
  },

  switchTileLayer(layerKey) {
    if (!this.mainMap || !this.TILE_LAYERS[layerKey] || this.activeLayerKey === layerKey) return;
    if (this.mainTileLayer && this.mainMap.hasLayer(this.mainTileLayer)) {
      this.mainMap.removeLayer(this.mainTileLayer);
    }
    this.activeLayerKey = layerKey;
    this.mainTileLayer = this.attachTileLayer(this.mainMap, layerKey, true);
    this.syncLayerButtons();
  },

  syncLayerButtons() {
    document.querySelectorAll('.delivery-layer-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-layer') === this.activeLayerKey);
    });
  },

  init() {
    if (this.initialized) return;

    const penjualanPage = document.getElementById('page-penjualan');
    if (!penjualanPage) return;

    if (typeof OrionPenjualan === 'undefined' || !Array.isArray(OrionPenjualan.sales)) {
      if (this._retryCount < 10) {
        this._retryCount += 1;
        setTimeout(() => this.init(), 120);
      }
      return;
    }

    this.initialized = true;
    this.storeLocation = this.loadStoreLocation();
    this.hydrateExistingSales();

    this.mountMapCard();
    this.mountPosPicker();
    this.bindGlobalEvents();

    if (typeof OrionPenjualan.renderTable === 'function') {
      OrionPenjualan.renderTable();
    }

    this.render();
  },

  loadStoreLocation() {
    try {
      const raw = localStorage.getItem(this.STORE_LOC_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Number.isFinite(Number(parsed.lat)) && Number.isFinite(Number(parsed.lng))) {
          return {
            nama: parsed.nama || this.DEFAULT_STORE.nama,
            alamat: parsed.alamat || this.DEFAULT_STORE.alamat,
            lat: Number(parsed.lat),
            lng: Number(parsed.lng)
          };
        }
      }
    } catch (_) {}
    return { ...this.DEFAULT_STORE };
  },

  saveStoreLocation() {
    try {
      localStorage.setItem(this.STORE_LOC_KEY, JSON.stringify(this.storeLocation));
    } catch (_) {}
  },

  // Beri titik contoh area Pekanbaru / Riau untuk transaksi bawaan
  hydrateExistingSales() {
    const s = this.storeLocation;
    const oldGenericAddrs = new Set([
      'Komplek Perkantoran Blok B No. 12, Area Timur',
      'Ruko Sudut Kota No. 45, Area Barat',
      'Perumahan Taman Hijau No. 8, Area Utara',
      'Cluster Mawar No. 17, Area Selatan'
    ]);

    const demoRiau = [
      { lat: 0.5175, lng: 101.4645, statusKirim: 'Dalam Perjalanan', kurir: 'GoSend Instant', alamat: 'Jl. Diponegoro / Gobah, Pekanbaru, Riau' },
      { lat: 0.4638, lng: 101.3845, statusKirim: 'Dikemas', kurir: 'Kurir Toko', alamat: 'Jl. HR Soebrantas, Panam, Pekanbaru, Riau' },
      { lat: 0.4535, lng: 101.4342, statusKirim: 'Terkirim', kurir: 'GrabExpress', alamat: 'Marpoyan Damai, Pekanbaru, Riau' },
      { lat: 0.5731, lng: 101.4285, statusKirim: 'Dikemas', kurir: 'J&T Express', alamat: 'Jl. Yos Sudarso, Rumbai, Pekanbaru, Riau' }
    ];

    let changed = false;
    let demoIdx = 0;

    OrionPenjualan.sales.forEach((sale) => {
      if (sale.pengiriman && !oldGenericAddrs.has(sale.pengiriman.alamat)) return;

      changed = true;
      const ch = String(sale.channel || '').toLowerCase();
      if (ch.includes('offline') || ch.includes('kasir')) {
        sale.pengiriman = { isPickup: true, statusKirim: 'Ambil di Toko' };
      } else {
        const preset = demoRiau[demoIdx % demoRiau.length];
        demoIdx += 1;
        const jarakKm = this.calcDistanceKm(s.lat, s.lng, preset.lat, preset.lng);
        sale.pengiriman = {
          isPickup: false,
          statusKirim: preset.statusKirim,
          kurir: preset.kurir,
          alamat: preset.alamat,
          lat: preset.lat,
          lng: preset.lng,
          jarakKm,
          estimasiMenit: this.estimateMinutes(jarakKm)
        };
      }
    });

    if (changed) {
      try {
        localStorage.setItem(OrionPenjualan.STORAGE_KEY, JSON.stringify(OrionPenjualan.sales));
      } catch (_) {}
    }
  },

  isDeliveryOrder(sale) {
    return Boolean(
      sale &&
      sale.pengiriman &&
      !sale.pengiriman.isPickup &&
      Number.isFinite(Number(sale.pengiriman.lat)) &&
      Number.isFinite(Number(sale.pengiriman.lng))
    );
  },

  calcDistanceKm(lat1, lng1, lat2, lng2) {
    const toRad = (v) => (v * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const straight = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Number((straight * 1.25).toFixed(1));
  },

  estimateMinutes(km) {
    return Math.max(8, Math.round((Number(km || 1) / 22) * 60) + 5);
  },

  getStatusMeta(status) {
    const en = this.isEn();
    if (status === 'Dalam Perjalanan') {
      return { label: en ? 'In Transit' : 'Dalam Perjalanan', cls: 'is-perjalanan', color: '#0284C7', icon: 'bi-truck' };
    }
    if (status === 'Terkirim') {
      return { label: en ? 'Delivered' : 'Terkirim', cls: 'is-terkirim', color: '#16A34A', icon: 'bi-check-circle-fill' };
    }
    if (status === 'Ambil di Toko') {
      return { label: en ? 'Store Pickup' : 'Ambil di Toko', cls: 'is-pickup', color: '#64748B', icon: 'bi-shop' };
    }
    return { label: en ? 'Packing' : 'Dikemas', cls: 'is-dikemas', color: '#FF7A45', icon: 'bi-box-seam' };
  },

  getGoogleMapsDirUrl(sale) {
    const d = sale.pengiriman;
    const s = this.storeLocation;
    return `https://www.google.com/maps/dir/?api=1&origin=${s.lat},${s.lng}&destination=${d.lat},${d.lng}&travelmode=driving`;
  },

  getTableBadgeHtml(sale) {
    if (!sale || !sale.pengiriman) return '';
    const meta = this.getStatusMeta(sale.pengiriman.statusKirim);
    return `<div class="mt-1"><span class="delivery-status-badge ${meta.cls}"><i class="bi ${meta.icon}"></i>${meta.label}</span></div>`;
  },

  getMapButtonHtml(sale) {
    if (!this.isDeliveryOrder(sale)) return '';
    const title = this.isEn() ? 'Show on delivery map' : 'Lihat di peta pengiriman';
    return `<button type="button" class="btn-table-map" onclick="event.stopPropagation(); OrionPengiriman.focusOrder(${sale.id}, true)" title="${title}"><i class="bi bi-geo-alt-fill"></i></button>`;
  },

  getReceiptSectionHtml(sale) {
    if (!sale || !sale.pengiriman) return '';
    const en = this.isEn();
    const p = sale.pengiriman;
    const meta = this.getStatusMeta(p.statusKirim);

    if (p.isPickup) {
      return `
        <div class="mb-2 pb-2 border-bottom">
          <div class="receipt-line">
            <span class="text-muted">${en ? 'Delivery' : 'Pengiriman'}</span>
            <span class="delivery-status-badge ${meta.cls}"><i class="bi ${meta.icon}"></i>${meta.label}</span>
          </div>
        </div>
      `;
    }

    const url = this.getGoogleMapsDirUrl(sale);
    return `
      <div class="mb-2 pb-2 border-bottom">
        <div class="receipt-line">
          <span class="text-muted">${en ? 'Shipping Status' : 'Status Kirim'}</span>
          <span class="delivery-status-badge ${meta.cls}"><i class="bi ${meta.icon}"></i>${meta.label}</span>
        </div>
        <div class="receipt-line">
          <span class="text-muted">${en ? 'Courier' : 'Kurir'}</span>
          <strong>${this.escapeHtml(p.kurir || 'Kurir Toko')}</strong>
        </div>
        <div class="receipt-line">
          <span class="text-muted">${en ? 'Est. Distance' : 'Estimasi Rute'}</span>
          <span>${p.jarakKm || '-'} km • ±${p.estimasiMenit || '-'} mnt</span>
        </div>
        <div class="small text-muted mt-1">
          <i class="bi bi-geo-alt-fill text-danger me-1"></i>${this.escapeHtml(p.alamat || '-')}
        </div>
        <a href="${url}" target="_blank" rel="noopener" class="btn btn-sm btn-outline-primary rounded-pill mt-2 w-100" style="font-size: 0.74rem;">
          <i class="bi bi-map me-1"></i>${en ? 'Open Route in Google Maps' : 'Buka Rute di Google Maps'}
        </a>
      </div>
    `;
  },

  getReceiptTextLines(sale) {
    if (!sale || !sale.pengiriman) return [];
    const p = sale.pengiriman;
    if (p.isPickup) return ['Pengiriman: Ambil di Toko'];
    return [
      `Pengiriman: ${p.statusKirim} (${p.kurir || 'Kurir Toko'})`,
      `Alamat: ${p.alamat || '-'}`,
      `Rute Maps: ${this.getGoogleMapsDirUrl(sale)}`
    ];
  },

  mountMapCard() {
    if (document.getElementById('orionDeliveryMapCard')) return;

    const penjualanPage = document.getElementById('page-penjualan');
    const tbody = document.getElementById('penjualanTableBody');
    const tableCard = tbody ? tbody.closest('.orion-card') : null;

    const cityOptions = this.RIAU_CITIES
      .map((c) => `<option value="${c.id}">${c.nama}</option>`)
      .join('');

    const card = document.createElement('div');
    card.id = 'orionDeliveryMapCard';
    card.className = 'orion-card delivery-map-card';
    card.innerHTML = `
      <div class="delivery-map-header">
        <div class="d-flex align-items-center gap-2">
          <span class="delivery-header-icon"><i class="bi bi-geo-alt-fill"></i></span>
          <div>
            <h6 class="fw-bold mb-0" data-del-i18n="title">Peta Pengiriman Riau</h6>
            <div class="text-muted" style="font-size: 0.74rem;" data-del-i18n="subtitle">
              Peta wilayah Provinsi Riau — klik pin atau pesanan untuk lihat rute kurir
            </div>
          </div>
        </div>
        <div class="delivery-toolbar-btns">
          <select id="deliveryCitySelect" class="delivery-city-select" title="Lompat ke kota/kabupaten di Riau">
            ${cityOptions}
          </select>
          <div class="delivery-layer-group">
            <button type="button" class="delivery-layer-btn active" data-layer="street">Jalan</button>
            <button type="button" class="delivery-layer-btn" data-layer="clean">Minimalis</button>
            <button type="button" class="delivery-layer-btn" data-layer="satelit">Satelit</button>
          </div>
          <button type="button" class="delivery-tool-btn" id="btnSetStoreLocation">
            <i class="bi bi-shop"></i>
            <span data-del-i18n="setStore">Lokasi Toko</span>
          </button>
          <button type="button" class="delivery-tool-btn" id="btnUseGpsStore">
            <i class="bi bi-crosshair"></i>
            <span>GPS</span>
          </button>
          <button type="button" class="delivery-tool-btn" id="btnFitAllDeliveries">
            <i class="bi bi-arrows-fullscreen"></i>
            <span data-del-i18n="fitAll">Lihat Semua</span>
          </button>
        </div>
      </div>

      <div class="delivery-store-banner d-none" id="deliveryStoreModeBanner">
        <span><i class="bi bi-hand-index-thumb me-1"></i><span data-del-i18n="storeHint">Klik langsung pada peta Riau untuk memindahkan lokasi toko utama.</span></span>
        <button type="button" class="btn btn-sm btn-light rounded-pill py-0 px-2 fw-bold" id="btnCancelStoreMode" style="font-size: 0.72rem;">Batal</button>
      </div>

      <div class="delivery-filter-pills" id="deliveryFilterPills">
        <button type="button" class="delivery-pill-btn active" data-del-filter="ALL">
          <span data-del-i18n="all">Semua</span> <span class="pill-count" id="delCountAll">0</span>
        </button>
        <button type="button" class="delivery-pill-btn" data-del-filter="Dikemas">
          <i class="bi bi-box-seam" style="color:#FF7A45;"></i>
          <span data-del-i18n="packing">Dikemas</span> <span class="pill-count" id="delCountPacking">0</span>
        </button>
        <button type="button" class="delivery-pill-btn" data-del-filter="Dalam Perjalanan">
          <i class="bi bi-truck" style="color:#0284C7;"></i>
          <span data-del-i18n="transit">Dalam Perjalanan</span> <span class="pill-count" id="delCountTransit">0</span>
        </button>
        <button type="button" class="delivery-pill-btn" data-del-filter="Terkirim">
          <i class="bi bi-check-circle-fill" style="color:#16A34A;"></i>
          <span data-del-i18n="delivered">Terkirim</span> <span class="pill-count" id="delCountDelivered">0</span>
        </button>
      </div>

      <div class="delivery-map-layout">
        <div class="delivery-map-stage">
          <div class="delivery-map-frame">
            <button type="button" class="delivery-map-lock-btn d-lg-none" id="btnToggleMapLock">
              <i class="bi bi-arrows-move"></i><span>Geser Peta</span>
            </button>
            <div id="deliveryMapCanvas"></div>
          </div>
          <div class="delivery-route-summary" id="deliveryRouteSummary">
            <span class="text-muted"><i class="bi bi-signpost-2 me-1"></i>Pilih salah satu pesanan untuk menampilkan rute pengiriman.</span>
          </div>
        </div>
        <div class="delivery-order-list" id="deliveryOrderList"></div>
      </div>
    `;

    if (tableCard && tableCard.parentElement) {
      tableCard.parentElement.insertBefore(card, tableCard);
    } else if (penjualanPage) {
      penjualanPage.appendChild(card);
    }

    document.getElementById('deliveryCitySelect')?.addEventListener('change', (e) => {
      this.jumpToCity(e.target.value);
    });

    card.querySelectorAll('.delivery-layer-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.switchTileLayer(btn.getAttribute('data-layer')));
    });

    document.getElementById('btnToggleMapLock')?.addEventListener('click', () => {
      this.setMapLocked(!this.mapLocked);
    });

    document.getElementById('btnSetStoreLocation')?.addEventListener('click', () => {
      this.toggleStoreMode(!this.settingStoreMode);
    });
    document.getElementById('btnCancelStoreMode')?.addEventListener('click', () => {
      this.toggleStoreMode(false);
    });
    document.getElementById('btnUseGpsStore')?.addEventListener('click', () => {
      this.useGpsForStore();
    });
    document.getElementById('btnFitAllDeliveries')?.addEventListener('click', () => {
      this.fitAllPins();
    });

    card.querySelectorAll('.delivery-pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filterStatus = btn.getAttribute('data-del-filter') || 'ALL';
        card.querySelectorAll('.delivery-pill-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        this.render();
      });
    });

    this.syncLanguage();
  },

  jumpToCity(cityId) {
    const city = this.RIAU_CITIES.find((c) => c.id === cityId);
    if (!city || !this.mainMap) return;
    this.mainMap.setView([city.lat, city.lng], city.zoom);
  },

  mountPosPicker() {
    if (document.getElementById('posDeliverySection')) return;
    const form = document.getElementById('formBuatPenjualan');
    if (!form) return;

    const channelEl = document.getElementById('posChannel');
    const anchorRow = channelEl ? channelEl.closest('.row') : null;
    const cartWrap = document.getElementById('posCartContainer');

    const box = document.createElement('div');
    box.id = 'posDeliverySection';
    box.className = 'pos-delivery-box';
    box.innerHTML = `
      <div class="d-flex justify-content-between align-items-center gap-2">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-geo-alt-fill text-danger"></i>
          <div>
            <div class="fw-bold" style="font-size: 0.84rem;" data-del-i18n="posTitle">Lokasi Pengiriman (Peta Riau)</div>
            <div class="text-muted" style="font-size: 0.71rem;" data-del-i18n="posSub">Aktifkan untuk menaruh pin tujuan di peta pengiriman</div>
          </div>
        </div>
        <div class="form-check form-switch mb-0">
          <input class="form-check-input" type="checkbox" id="posEnableDelivery" />
        </div>
      </div>

      <div id="posDeliveryFields" class="mt-3 d-none">
        <div class="input-group input-group-sm mb-2">
          <input type="text" class="form-control" id="posDeliverySearchInput" placeholder="Cari area Riau (contoh: Panam, Rumbai, Dumai, Siak)..." />
          <button type="button" class="btn btn-outline-secondary" id="btnPosSearchAddress">
            <i class="bi bi-search"></i>
          </button>
        </div>

        <div id="posPickerMapCanvas" class="mb-2"></div>
        <div class="d-flex justify-content-between align-items-center mb-2" style="font-size: 0.72rem;">
          <span class="text-muted"><i class="bi bi-hand-index-thumb me-1"></i>Klik peta atau geser pin ke lokasi pelanggan</span>
          <span class="fw-bold text-primary" id="posDistancePreview">- km</span>
        </div>

        <div class="row g-2">
          <div class="col-12">
            <input type="text" class="form-control form-control-sm" id="posDeliveryAddress" placeholder="Alamat lengkap / patokan rumah di Riau..." />
          </div>
          <div class="col-6">
            <select class="form-select form-select-sm" id="posDeliveryCourier">
              <option value="Kurir Toko">Kurir Toko</option>
              <option value="GoSend Instant">GoSend Instant</option>
              <option value="GrabExpress">GrabExpress</option>
              <option value="J&T Express">J&T Express</option>
              <option value="JNE Reguler">JNE Reguler</option>
            </select>
          </div>
          <div class="col-6">
            <select class="form-select form-select-sm" id="posDeliveryStatus">
              <option value="Dikemas">Status: Dikemas</option>
              <option value="Dalam Perjalanan">Status: Dalam Perjalanan</option>
              <option value="Terkirim">Status: Terkirim</option>
            </select>
          </div>
        </div>
      </div>
    `;

    if (anchorRow && anchorRow.parentElement) {
      anchorRow.parentElement.insertBefore(box, anchorRow.nextSibling);
    } else if (cartWrap && cartWrap.parentElement) {
      cartWrap.parentElement.insertBefore(box, cartWrap);
    } else {
      form.prepend(box);
    }

    const enableCb = document.getElementById('posEnableDelivery');
    const fieldsWrap = document.getElementById('posDeliveryFields');
    const searchInput = document.getElementById('posDeliverySearchInput');
    const searchBtn = document.getElementById('btnPosSearchAddress');

    enableCb?.addEventListener('change', () => {
      const active = enableCb.checked;
      fieldsWrap?.classList.toggle('d-none', !active);
      if (active) setTimeout(() => this.initPickerMap(), 100);
    });

    channelEl?.addEventListener('change', () => {
      const isOffline = String(channelEl.value).toLowerCase().includes('offline');
      if (enableCb) {
        enableCb.checked = !isOffline;
        fieldsWrap?.classList.toggle('d-none', isOffline);
        if (!isOffline) setTimeout(() => this.initPickerMap(), 100);
      }
    });

    searchBtn?.addEventListener('click', () => this.searchAddressInPicker());
    searchInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.searchAddressInPicker();
      }
    });

    const modalEl = document.getElementById('modalBuatPenjualan');
    modalEl?.addEventListener('shown.bs.modal', () => {
      if (enableCb?.checked) {
        this.initPickerMap();
        setTimeout(() => this.pickerMap?.invalidateSize(), 120);
      }
    });
  },

  resetPosPicker() {
    const channelEl = document.getElementById('posChannel');
    const enableCb = document.getElementById('posEnableDelivery');
    const fieldsWrap = document.getElementById('posDeliveryFields');
    const addrInput = document.getElementById('posDeliveryAddress');
    const searchInput = document.getElementById('posDeliverySearchInput');
    const courierEl = document.getElementById('posDeliveryCourier');
    const statusEl = document.getElementById('posDeliveryStatus');

    const isOffline = String(channelEl?.value || 'Kasir Offline').toLowerCase().includes('offline');
    if (enableCb) enableCb.checked = !isOffline;
    fieldsWrap?.classList.toggle('d-none', isOffline);
    if (addrInput) addrInput.value = '';
    if (searchInput) searchInput.value = '';
    if (courierEl) courierEl.value = 'Kurir Toko';
    if (statusEl) statusEl.value = 'Dikemas';

    this.pickerPos = {
      lat: Number((this.storeLocation.lat + 0.01).toFixed(6)),
      lng: Number((this.storeLocation.lng + 0.01).toFixed(6))
    };

    if (this.pickerMarker && this.pickerMap) {
      this.pickerMarker.setLatLng([this.pickerPos.lat, this.pickerPos.lng]);
      this.pickerMap.setView([this.pickerPos.lat, this.pickerPos.lng], 13);
    }
    this.updatePickerDistanceLabel();
  },

  initPickerMap() {
    const container = document.getElementById('posPickerMapCanvas');
    if (!container) return;

    if (typeof L === 'undefined') {
      container.innerHTML = `<div class="d-flex align-items-center justify-content-center h-100 text-muted small px-3 text-center">Peta belum termuat. Periksa koneksi internet Anda.</div>`;
      return;
    }

    if (!this.pickerPos) {
      this.pickerPos = {
        lat: Number((this.storeLocation.lat + 0.01).toFixed(6)),
        lng: Number((this.storeLocation.lng + 0.01).toFixed(6))
      };
    }

    if (!this.pickerMap) {
      this.pickerMap = L.map(container, {
        maxBounds: this.RIAU_BOUNDS,
        maxBoundsViscosity: 0.85,
        minZoom: 7
      }).setView([this.pickerPos.lat, this.pickerPos.lng], 12);

      this.pickerTileLayer = this.attachTileLayer(this.pickerMap, 'street', true);

      L.marker([this.storeLocation.lat, this.storeLocation.lng], {
        icon: this.createPinIcon('store'),
        interactive: false
      }).addTo(this.pickerMap);

      this.pickerMarker = L.marker([this.pickerPos.lat, this.pickerPos.lng], {
        draggable: true,
        icon: this.createPinIcon('Dikemas')
      }).addTo(this.pickerMap);

      this.pickerMarker.on('dragend', () => {
        const ll = this.pickerMarker.getLatLng();
        this.pickerPos = { lat: Number(ll.lat.toFixed(6)), lng: Number(ll.lng.toFixed(6)) };
        this.updatePickerDistanceLabel();
      });

      this.pickerMap.on('click', (e) => {
        this.pickerPos = { lat: Number(e.latlng.lat.toFixed(6)), lng: Number(e.latlng.lng.toFixed(6)) };
        this.pickerMarker.setLatLng([this.pickerPos.lat, this.pickerPos.lng]);
        this.updatePickerDistanceLabel();
      });
    } else {
      this.pickerMap.invalidateSize();
      this.pickerMarker.setLatLng([this.pickerPos.lat, this.pickerPos.lng]);
    }

    this.updatePickerDistanceLabel();
  },

  updatePickerDistanceLabel() {
    const el = document.getElementById('posDistancePreview');
    if (!el || !this.pickerPos) return;
    const km = this.calcDistanceKm(this.storeLocation.lat, this.storeLocation.lng, this.pickerPos.lat, this.pickerPos.lng);
    const min = this.estimateMinutes(km);
    el.textContent = `${km} km • ±${min} mnt`;
  },

  async searchAddressInPicker() {
    const input = document.getElementById('posDeliverySearchInput');
    const addrInput = document.getElementById('posDeliveryAddress');
    const btn = document.getElementById('btnPosSearchAddress');
    const query = (input?.value || '').trim();
    if (!query) return;

    const qLower = query.toLowerCase();
    // Cek kamus lokal area Pekanbaru & kota di Riau terlebih dahulu
    const localHit = this.LOCAL_RIAU_PLACES.find((p) => p.keys.some((k) => qLower.includes(k)));
    if (localHit) {
      this.pickerPos = { lat: localHit.lat, lng: localHit.lng };
      if (this.pickerMap && this.pickerMarker) {
        this.pickerMarker.setLatLng([localHit.lat, localHit.lng]);
        this.pickerMap.setView([localHit.lat, localHit.lng], 14);
      }
      if (addrInput && !addrInput.value.trim()) addrInput.value = localHit.label;
      this.updatePickerDistanceLabel();
      this.toast(`Lokasi "${localHit.label}" ditemukan. Geser pin jika perlu.`);
      return;
    }

    const origHtml = btn ? btn.innerHTML : '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm"></span>';
    }

    try {
      const searchQ = qLower.includes('riau') ? query : `${query}, Riau`;
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=id&viewbox=99.80,2.75,104.05,-1.35&bounded=1&q=${encodeURIComponent(searchQ)}`;
      const res = await fetch(url, { headers: { 'Accept-Language': 'id' } });
      const data = await res.json();

      if (Array.isArray(data) && data.length > 0) {
        const hit = data[0];
        this.pickerPos = { lat: Number(parseFloat(hit.lat).toFixed(6)), lng: Number(parseFloat(hit.lon).toFixed(6)) };
        if (this.pickerMap && this.pickerMarker) {
          this.pickerMarker.setLatLng([this.pickerPos.lat, this.pickerPos.lng]);
          this.pickerMap.setView([this.pickerPos.lat, this.pickerPos.lng], 15);
        }
        if (addrInput && !addrInput.value.trim()) {
          addrInput.value = hit.display_name.split(',').slice(0, 3).join(', ');
        }
        this.updatePickerDistanceLabel();
        this.toast('Lokasi ditemukan! Geser pin jika perlu penyesuaian.');
      } else {
        this.toast('Alamat tidak ditemukan di Riau. Klik langsung titiknya di peta.');
      }
    } catch (_) {
      this.toast('Pencarian online dibatasi. Ketik nama kecamatan/kota Riau atau klik peta langsung.');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = origHtml;
      }
    }
  },

  getPosDeliveryPayload(channel) {
    const enableCb = document.getElementById('posEnableDelivery');
    const isEnabled = enableCb ? enableCb.checked : !String(channel || '').toLowerCase().includes('offline');

    if (!isEnabled) {
      return { isPickup: true, statusKirim: 'Ambil di Toko' };
    }

    const pos = this.pickerPos || {
      lat: Number((this.storeLocation.lat + 0.01).toFixed(6)),
      lng: Number((this.storeLocation.lng + 0.01).toFixed(6))
    };

    const alamat = (document.getElementById('posDeliveryAddress')?.value || '').trim() || 'Titik lokasi peta Riau';
    const kurir = document.getElementById('posDeliveryCourier')?.value || 'Kurir Toko';
    const statusKirim = document.getElementById('posDeliveryStatus')?.value || 'Dikemas';
    const jarakKm = this.calcDistanceKm(this.storeLocation.lat, this.storeLocation.lng, pos.lat, pos.lng);

    return {
      isPickup: false,
      statusKirim,
      kurir,
      alamat,
      lat: pos.lat,
      lng: pos.lng,
      jarakKm,
      estimasiMenit: this.estimateMinutes(jarakKm)
    };
  },

  createPinIcon(type) {
    let cls = 'is-dikemas';
    let icon = 'bi-box-seam';

    if (type === 'store') {
      cls = 'is-store';
      icon = 'bi-shop';
    } else if (type === 'Dalam Perjalanan') {
      cls = 'is-perjalanan';
      icon = 'bi-truck';
    } else if (type === 'Terkirim') {
      cls = 'is-terkirim';
      icon = 'bi-check-lg';
    }

    const size = type === 'store' ? [38, 38] : [34, 34];
    const anchor = type === 'store' ? [19, 38] : [17, 34];

    return L.divIcon({
      className: 'orion-map-marker',
      html: `<div class="orion-pin-bubble ${cls}"><i class="bi ${icon}"></i></div>`,
      iconSize: size,
      iconAnchor: anchor,
      popupAnchor: [0, -34]
    });
  },

  bindGlobalEvents() {
    document.querySelectorAll('[data-nav="penjualan"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => this.invalidateAndRender(), 120);
      });
    });

    const pageEl = document.getElementById('page-penjualan');
    if (pageEl && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => {
        if (pageEl.classList.contains('active')) {
          setTimeout(() => this.invalidateAndRender(), 120);
        }
      }).observe(pageEl, { attributes: true, attributeFilter: ['class'] });
    }

    const handleViewportChange = () => {
      if (this.mainMap) this.mainMap.invalidateSize({ pan: false });
      if (this.pickerMap) this.pickerMap.invalidateSize({ pan: false });

      const nowMobile = this.isMobileViewport();
      if (this._wasMobile !== null && nowMobile !== this._wasMobile) {
        this._wasMobile = nowMobile;
        this.setMapLocked(nowMobile);
      }
    };

    window.addEventListener('resize', handleViewportChange);
    window.addEventListener('orientationchange', () => {
      setTimeout(handleViewportChange, 180);
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.lang-option')) {
        setTimeout(() => {
          this.syncLanguage();
          this.render();
          if (typeof OrionPenjualan.renderTable === 'function') OrionPenjualan.renderTable();
        }, 30);
      }
    });
  },

  invalidateAndRender() {
    this.render();
    if (this.mainMap) {
      this.mainMap.invalidateSize();
    }
  },

  initMainMap() {
    const container = document.getElementById('deliveryMapCanvas');
    if (!container) return;

    if (typeof L === 'undefined') {
      container.innerHTML = `
        <div class="d-flex flex-column align-items-center justify-content-center h-100 text-muted small px-3 text-center">
          <i class="bi bi-wifi-off fs-2 mb-2"></i>
          <div>Peta Leaflet tidak dapat dimuat. Pastikan koneksi internet aktif.</div>
        </div>
      `;
      return;
    }

    if (this.mainMap) return;

    this.mainMap = L.map(container, {
      maxBounds: this.RIAU_BOUNDS,
      maxBoundsViscosity: 0.85,
      minZoom: 7
    }).setView([this.storeLocation.lat, this.storeLocation.lng], 12);

    this.mainTileLayer = this.attachTileLayer(this.mainMap, this.activeLayerKey, true);
    this.markersLayer = L.layerGroup().addTo(this.mainMap);
    this.routeLayer = L.layerGroup().addTo(this.mainMap);

    // Di HP default terkunci agar scroll halaman tidak nyangkut di peta
    this._wasMobile = this.isMobileViewport();
    this.setMapLocked(this._wasMobile);

    if (typeof ResizeObserver !== 'undefined' && !this._mapResizeObserver) {
      this._mapResizeObserver = new ResizeObserver(() => {
        if (this.mainMap) this.mainMap.invalidateSize({ pan: false });
      });
      this._mapResizeObserver.observe(container);
    }

    this.mainMap.on('click', (e) => {
      if (!this.settingStoreMode) return;
      this.setStoreCoords(e.latlng.lat, e.latlng.lng, 'Lokasi toko dipilih dari peta Riau');
      this.toggleStoreMode(false);
    });
  },

  toggleStoreMode(active) {
    this.settingStoreMode = Boolean(active);
    document.getElementById('btnSetStoreLocation')?.classList.toggle('is-active', this.settingStoreMode);
    document.getElementById('deliveryStoreModeBanner')?.classList.toggle('d-none', !this.settingStoreMode);
    document.getElementById('deliveryMapCanvas')?.classList.toggle('is-picking-store', this.settingStoreMode);

    if (this.settingStoreMode && this.isMobileViewport() && this.mapLocked) {
      this.setMapLocked(false);
    }
  },

  useGpsForStore() {
    if (!navigator.geolocation) {
      this.toast('Browser tidak mendukung GPS.');
      return;
    }
    this.toast('Mencari koordinat GPS perangkat...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        this.setStoreCoords(pos.coords.latitude, pos.coords.longitude, 'Lokasi toko disesuaikan dari GPS');
      },
      () => {
        this.toast('Izin GPS ditolak. Gunakan tombol "Lokasi Toko" lalu klik di peta.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  },

  setStoreCoords(lat, lng, note) {
    this.storeLocation.lat = Number(Number(lat).toFixed(6));
    this.storeLocation.lng = Number(Number(lng).toFixed(6));
    this.storeLocation.alamat = note || this.storeLocation.alamat;
    this.saveStoreLocation();

    this.routeCache = {};
    OrionPenjualan.sales.forEach((s) => {
      if (this.isDeliveryOrder(s)) {
        const km = this.calcDistanceKm(this.storeLocation.lat, this.storeLocation.lng, s.pengiriman.lat, s.pengiriman.lng);
        s.pengiriman.jarakKm = km;
        s.pengiriman.estimasiMenit = this.estimateMinutes(km);
      }
    });
    OrionPenjualan.saveSales();
    this.render();
    if (this.mainMap) this.mainMap.panTo([this.storeLocation.lat, this.storeLocation.lng]);
    this.toast('Titik lokasi toko diperbarui & jarak dihitung ulang!');
  },

  getAllDeliveryOrders() {
    return (OrionPenjualan.sales || []).filter((s) => this.isDeliveryOrder(s));
  },

  getFilteredDeliveryOrders() {
    const all = this.getAllDeliveryOrders();
    if (this.filterStatus === 'ALL') return all;
    return all.filter((s) => s.pengiriman.statusKirim === this.filterStatus);
  },

  render() {
    if (!document.getElementById('orionDeliveryMapCard')) return;

    this.initMainMap();

    const all = this.getAllDeliveryOrders();
    const filtered = this.getFilteredDeliveryOrders();

    const setCount = (id, n) => {
      const el = document.getElementById(id);
      if (el) el.textContent = n;
    };
    setCount('delCountAll', all.length);
    setCount('delCountPacking', all.filter((s) => s.pengiriman.statusKirim === 'Dikemas').length);
    setCount('delCountTransit', all.filter((s) => s.pengiriman.statusKirim === 'Dalam Perjalanan').length);
    setCount('delCountDelivered', all.filter((s) => s.pengiriman.statusKirim === 'Terkirim').length);

    this.renderOrderList(filtered);
    this.renderMarkers(filtered);

    if (this.activeOrderId) {
      const stillExists = all.find((s) => s.id === this.activeOrderId);
      if (stillExists) {
        this.drawRouteTo(stillExists, false);
      } else {
        this.activeOrderId = null;
        this.routeLayer?.clearLayers();
        this.renderDefaultRouteSummary();
      }
    } else {
      this.renderDefaultRouteSummary();
    }
  },

  renderOrderList(orders) {
    const listEl = document.getElementById('deliveryOrderList');
    if (!listEl) return;
    const en = this.isEn();

    if (!orders.length) {
      listEl.innerHTML = `
        <div class="text-center text-muted small py-4 px-2 border rounded-3 bg-light">
          <i class="bi bi-map fs-4 d-block mb-1"></i>
          ${en ? 'No delivery orders in this status.' : 'Belum ada pengiriman pada filter ini.'}
        </div>
      `;
      return;
    }

    listEl.innerHTML = orders
      .map((s) => {
        const p = s.pengiriman;
        const meta = this.getStatusMeta(p.statusKirim);
        const activeCls = s.id === this.activeOrderId ? 'active' : '';
        return `
          <button type="button" class="delivery-order-item ${activeCls}" data-order-id="${s.id}" onclick="OrionPengiriman.selectOrder(${s.id}, true)">
            <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
              <strong class="text-dark" style="font-size: 0.8rem;">${this.escapeHtml(s.invoice)}</strong>
              <span class="delivery-status-badge ${meta.cls}"><i class="bi ${meta.icon}"></i>${meta.label}</span>
            </div>
            <div class="fw-semibold text-dark text-truncate" style="font-size: 0.82rem;">${this.escapeHtml(s.customer)}</div>
            <div class="text-muted text-truncate" style="font-size: 0.72rem;">
              <i class="bi bi-geo-alt me-1"></i>${this.escapeHtml(p.alamat || '-')}
            </div>
            <div class="d-flex justify-content-between align-items-center mt-2 pt-1 border-top" style="font-size: 0.71rem;">
              <span class="text-secondary"><i class="bi bi-bicycle me-1"></i>${this.escapeHtml(p.kurir || 'Kurir Toko')}</span>
              <span class="fw-bold text-dark">${p.jarakKm || '-'} km • ±${p.estimasiMenit || '-'} mnt</span>
            </div>
          </button>
        `;
      })
      .join('');
  },

  renderMarkers(orders) {
    if (!this.mainMap || !this.markersLayer || typeof L === 'undefined') return;

    this.markersLayer.clearLayers();
    this.orderMarkersMap = {};

    const popupOpts = this.getPopupOptions();

    this.storeMarker = L.marker([this.storeLocation.lat, this.storeLocation.lng], {
      icon: this.createPinIcon('store')
    }).addTo(this.markersLayer);

    this.storeMarker.bindPopup(`
      <div class="orion-popup-card">
        <div class="fw-bold text-dark mb-1"><i class="bi bi-shop me-1"></i>${this.escapeHtml(this.storeLocation.nama)}</div>
        <div class="text-muted small">${this.escapeHtml(this.storeLocation.alamat)}</div>
      </div>
    `, popupOpts);

    orders.forEach((s) => {
      const p = s.pengiriman;
      const meta = this.getStatusMeta(p.statusKirim);
      const marker = L.marker([p.lat, p.lng], {
        icon: this.createPinIcon(p.statusKirim)
      }).addTo(this.markersLayer);

      const actionBtn =
        p.statusKirim === 'Dikemas'
          ? `<button type="button" class="orion-popup-btn is-primary" onclick="OrionPengiriman.updateDeliveryStatus(${s.id}, 'Dalam Perjalanan')"><i class="bi bi-truck"></i>Kirim</button>`
          : p.statusKirim === 'Dalam Perjalanan'
          ? `<button type="button" class="orion-popup-btn is-success" onclick="OrionPengiriman.updateDeliveryStatus(${s.id}, 'Terkirim')"><i class="bi bi-check2"></i>Selesai</button>`
          : '';

      marker.bindPopup(`
        <div class="orion-popup-card">
          <div class="d-flex justify-content-between align-items-center gap-2 mb-1">
            <strong class="text-dark" style="font-size: 0.82rem;">${this.escapeHtml(s.invoice)}</strong>
            <span class="delivery-status-badge ${meta.cls}">${meta.label}</span>
          </div>
          <div class="fw-bold text-dark" style="font-size: 0.85rem;">${this.escapeHtml(s.customer)}</div>
          <div class="text-muted small mb-1">${this.escapeHtml(p.alamat || '-')}</div>
          <div class="small text-secondary">
            <i class="bi bi-truck me-1"></i>${this.escapeHtml(p.kurir || 'Kurir Toko')} • <strong>${this.formatRp(s.total)}</strong>
          </div>
          <div class="small text-muted">${p.jarakKm || '-'} km • ±${p.estimasiMenit || '-'} mnt</div>
          <div class="orion-popup-actions">
            ${actionBtn}
            <button type="button" class="orion-popup-btn" onclick="OrionPengiriman.copyMapsLink(${s.id})"><i class="bi bi-link-45deg"></i>Maps</button>
            <button type="button" class="orion-popup-btn" onclick="OrionPenjualan.openReceiptModal(${s.id})"><i class="bi bi-receipt"></i>Struk</button>
          </div>
        </div>
      `, popupOpts);

      marker.on('click', () => this.selectOrder(s.id, false));
      this.orderMarkersMap[s.id] = marker;
    });
  },

  focusOrder(saleId, scrollToMap = false) {
    const sale = (OrionPenjualan.sales || []).find((s) => s.id === saleId);
    if (!this.isDeliveryOrder(sale)) return;

    if (this.filterStatus !== 'ALL' && sale.pengiriman.statusKirim !== this.filterStatus) {
      this.filterStatus = 'ALL';
      document.querySelectorAll('#deliveryFilterPills .delivery-pill-btn').forEach((b) => {
        b.classList.toggle('active', b.getAttribute('data-del-filter') === 'ALL');
      });
      this.render();
    }

    if (scrollToMap) {
      document.getElementById('orionDeliveryMapCard')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    setTimeout(() => {
      this.mainMap?.invalidateSize();
      this.selectOrder(saleId, true);
    }, scrollToMap ? 260 : 0);
  },

  selectOrder(saleId, openPopupAndFit = true) {
    const sale = (OrionPenjualan.sales || []).find((s) => s.id === saleId);
    if (!this.isDeliveryOrder(sale)) return;

    this.activeOrderId = saleId;
    this.renderOrderList(this.getFilteredDeliveryOrders());
    this.scrollOrderCardIntoView(saleId);

    const marker = this.orderMarkersMap[saleId];
    if (openPopupAndFit && marker) {
      marker.openPopup();
    }

    this.drawRouteTo(sale, openPopupAndFit);
  },

  async drawRouteTo(sale, fitRoute = false) {
    if (!this.mainMap || !this.routeLayer || typeof L === 'undefined') return;
    const p = sale.pengiriman;
    const s = this.storeLocation;
    const meta = this.getStatusMeta(p.statusKirim);

    this.routeLayer.clearLayers();
    const myToken = ++this.routeReqToken;

    const fallbackLine = L.polyline(
      [[s.lat, s.lng], [p.lat, p.lng]],
      { color: meta.color, weight: 4, opacity: 0.72, dashArray: '8 8' }
    ).addTo(this.routeLayer);

    this.renderRouteSummary(sale, p.jarakKm, p.estimasiMenit, false);

    if (fitRoute) {
      this.mainMap.fitBounds(fallbackLine.getBounds(), { padding: [55, 55], maxZoom: 15 });
    }

    const cacheKey = `${s.lat.toFixed(4)},${s.lng.toFixed(4)}_${p.lat.toFixed(4)},${p.lng.toFixed(4)}`;
    let routeData = this.routeCache[cacheKey];

    if (!routeData) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 4500);
        const url = `https://router.project-osrm.org/route/v1/driving/${s.lng},${s.lat};${p.lng},${p.lat}?overview=full&geometries=geojson`;
        const res = await fetch(url, { signal: ctrl.signal });
        clearTimeout(timer);

        const json = await res.json();
        if (json?.routes?.[0]?.geometry?.coordinates?.length) {
          const r = json.routes[0];
          routeData = {
            coords: r.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
            km: Number((r.distance / 1000).toFixed(1)),
            min: Math.max(1, Math.round(r.duration / 60))
          };
          this.routeCache[cacheKey] = routeData;
        }
      } catch (_) {}
    }

    if (myToken !== this.routeReqToken || !routeData) return;

    this.routeLayer.clearLayers();
    const roadLine = L.polyline(routeData.coords, {
      color: meta.color,
      weight: 5,
      opacity: 0.9
    }).addTo(this.routeLayer);

    this.renderRouteSummary(sale, routeData.km, routeData.min, true);

    if (fitRoute) {
      this.mainMap.fitBounds(roadLine.getBounds(), { padding: [55, 55], maxZoom: 15 });
    }
  },

  renderDefaultRouteSummary() {
    const el = document.getElementById('deliveryRouteSummary');
    if (!el) return;
    const en = this.isEn();
    el.innerHTML = `<span class="text-muted"><i class="bi bi-signpost-2 me-1"></i>${
      en
        ? 'Select an order to display its delivery route & quick actions.'
        : 'Pilih salah satu pesanan untuk menampilkan rute pengiriman & aksi cepat.'
    }</span>`;
  },

  renderRouteSummary(sale, km, min, isExactRoad) {
    const el = document.getElementById('deliveryRouteSummary');
    if (!el) return;
    const p = sale.pengiriman;
    const meta = this.getStatusMeta(p.statusKirim);
    const routeTag = isExactRoad ? 'rute jalan' : 'estimasi';

    const nextAction =
      p.statusKirim === 'Dikemas'
        ? `<button type="button" class="orion-popup-btn is-primary" onclick="OrionPengiriman.updateDeliveryStatus(${sale.id}, 'Dalam Perjalanan')"><i class="bi bi-truck"></i>Mulai Kirim</button>`
        : p.statusKirim === 'Dalam Perjalanan'
        ? `<button type="button" class="orion-popup-btn is-success" onclick="OrionPengiriman.updateDeliveryStatus(${sale.id}, 'Terkirim')"><i class="bi bi-check2"></i>Tandai Terkirim</button>`
        : '';

    el.innerHTML = `
      <div class="d-flex flex-wrap align-items-center gap-2 min-w-0">
        <strong class="text-dark">${this.escapeHtml(sale.invoice)}</strong>
        <span class="delivery-status-badge ${meta.cls}">${meta.label}</span>
        <span class="text-secondary"><i class="bi bi-signpost-split me-1"></i><strong>${km} km</strong> • ±${min} mnt <small class="text-muted">(${routeTag})</small></span>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-1">
        ${nextAction}
        <button type="button" class="orion-popup-btn" onclick="OrionPengiriman.copyMapsLink(${sale.id})">
          <i class="bi bi-link-45deg"></i>Salin Link Maps
        </button>
      </div>
    `;
  },

  fitAllPins() {
    if (!this.mainMap || typeof L === 'undefined') return;
    const points = [[this.storeLocation.lat, this.storeLocation.lng]];
    this.getFilteredDeliveryOrders().forEach((s) => {
      points.push([s.pengiriman.lat, s.pengiriman.lng]);
    });

    if (points.length === 1) {
      this.mainMap.setView(points[0], 13);
    } else {
      this.mainMap.fitBounds(L.latLngBounds(points), { padding: [48, 48], maxZoom: 15 });
    }
  },

  updateDeliveryStatus(saleId, newStatus) {
    const sale = (OrionPenjualan.sales || []).find((s) => s.id === saleId);
    if (!sale || !sale.pengiriman) return;

    sale.pengiriman.statusKirim = newStatus;
    OrionPenjualan.saveSales();
    if (typeof OrionPenjualan.renderTable === 'function') OrionPenjualan.renderTable();

    this.activeOrderId = saleId;
    this.render();
    this.toast(`Status kirim ${sale.invoice} diperbarui menjadi "${newStatus}".`);
  },

  copyMapsLink(saleId) {
    const sale = (OrionPenjualan.sales || []).find((s) => s.id === saleId);
    if (!this.isDeliveryOrder(sale)) return;
    const url = this.getGoogleMapsDirUrl(sale);
    navigator.clipboard?.writeText(url);
    this.toast(`Link rute Google Maps ${sale.invoice} disalin! Siap kirim ke kurir.`);
  },

  syncLanguage() {
    const en = this.isEn();
    const dict = {
      title: en ? 'Riau Delivery Map' : 'Peta Pengiriman Riau',
      subtitle: en
        ? 'Riau Province map — click a pin or order to view courier route'
        : 'Peta wilayah Provinsi Riau — klik pin atau pesanan untuk lihat rute kurir',
      setStore: en ? 'Store Pin' : 'Lokasi Toko',
      fitAll: en ? 'Fit All' : 'Lihat Semua',
      storeHint: en
        ? 'Click anywhere on the Riau map to move your main store pin.'
        : 'Klik langsung pada peta Riau untuk memindahkan lokasi toko utama.',
      all: en ? 'All' : 'Semua',
      packing: en ? 'Packing' : 'Dikemas',
      transit: en ? 'In Transit' : 'Dalam Perjalanan',
      delivered: en ? 'Delivered' : 'Terkirim',
      posTitle: en ? 'Delivery Location (Riau Map)' : 'Lokasi Pengiriman (Peta Riau)',
      posSub: en
        ? 'Enable to pin customer drop-off on the delivery map'
        : 'Aktifkan untuk menaruh pin tujuan di peta pengiriman'
    };

    document.querySelectorAll('[data-del-i18n]').forEach((el) => {
      const key = el.getAttribute('data-del-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    this.syncMapLockUI();
  }
};

window.OrionPengiriman = OrionPengiriman;
document.addEventListener('DOMContentLoaded', () => OrionPengiriman.init());