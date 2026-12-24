

document.addEventListener('DOMContentLoaded', () => {
  
  OrionNav.init();
  OrionCharts.init();
  OrionAssistant.init();
  OrionProduk.init();
  OrionStok.init();
  OrionSearch.init();
  OrionPenjualan.init();

  
(function () {
  const OriginalBlob = window.Blob;

  function formatCsvForExcel(rawCsv) {
    if (typeof rawCsv !== 'string') return rawCsv;
    const cleanText = rawCsv.replace(/^\uFEFF/, '');
    const rows = [];
    let currentRow = [];
    let currentField = '';
    let inQuotes = false;

    for (let i = 0; i < cleanText.length; i++) {
      const ch = cleanText[i];
      const next = cleanText[i + 1];

      if (ch === '"') {
        if (inQuotes && next === '"') {
          currentField += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        currentRow.push(currentField);
        currentField = '';
      } else if ((ch === '\r' || ch === '\n') && !inQuotes) {
        if (ch === '\r' && next === '\n') i++;
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }

    if (currentField.length > 0 || currentRow.length > 0) {
      currentRow.push(currentField);
      rows.push(currentRow);
    }

    const excelCsv = rows
      .map((cols) =>
        cols
          .map((val) => {
            const str = String(val ?? '').trim();
            if (/[;"\r\n]/.test(str)) {
              return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
          })
          .join(';')
      )
      .join('\r\n');

    return '\uFEFF' + excelCsv;
  }

  window.Blob = function (parts, options) {
    const mimeType = (options && options.type ? String(options.type) : '').toLowerCase();
    if (mimeType.includes('text/csv') && Array.isArray(parts)) {
      const formattedParts = parts.map((part) =>
        typeof part === 'string' ? formatCsvForExcel(part) : part
      );
      return new OriginalBlob(formattedParts, options);
    }
    return new OriginalBlob(parts, options);
  };
  window.Blob.prototype = OriginalBlob.prototype;

  const originalAnchorClick = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () {
    if (typeof this.href === 'string' && this.href.startsWith('data:text/csv')) {
      try {
        const commaIdx = this.href.indexOf(',');
        if (commaIdx !== -1) {
          const header = this.href.slice(0, commaIdx + 1);
          const decoded = decodeURIComponent(this.href.slice(commaIdx + 1));
          this.href = header + encodeURIComponent(formatCsvForExcel(decoded));
        }
      } catch (e) {}
    }
    return originalAnchorClick.apply(this, arguments);
  };
})();

  
  const growthSelect = document.getElementById('growthPeriodSelect');
  if (growthSelect) {
    growthSelect.addEventListener('change', (e) => {
      OrionCharts.renderGrowthTrendChart(e.target.value);
    });
  }

  
  const insightsSelect = document.getElementById('insightsPeriodSelect');
  if (insightsSelect) {
    insightsSelect.addEventListener('change', (e) => {
      OrionCharts.renderAudienceInsightsChart(e.target.value);
    });
  }

  
  const platformSelect = document.getElementById('platformPeriodSelect');
  if (platformSelect) {
    platformSelect.addEventListener('change', (e) => {
      OrionCharts.renderPlatformTable(e.target.value);
    });
  }

  
  const heatmapSelect = document.getElementById('heatmapPeriodSelect');
  if (heatmapSelect) {
    heatmapSelect.addEventListener('change', (e) => {
      OrionCharts.renderHeatmap(e.target.value);
    });
  }

  
  const btnSentiment = document.getElementById('btnSentimentRefresh');
  if (btnSentiment) {
    btnSentiment.addEventListener('click', () => {
      OrionCharts.renderSentimentDonutChart();
      OrionNav.showToast('Grafik Ulasan Pelanggan diperbarui!');
    });
  }


  
  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const keyword = e.target.value.toLowerCase();
      const rows = document.querySelectorAll('#platformTableBody tr');
      rows.forEach((tr) => {
        const text = tr.textContent.toLowerCase();
        tr.style.display = text.includes(keyword) ? '' : 'none';
      });
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('globalSearchInput');
  const clearBtn = document.getElementById('btnClearGlobalSearch');
  const kbdBadge = document.getElementById('globalSearchKbd');

  if (!searchInput) return;

  function syncSearchControls() {
    const hasText = searchInput.value.trim().length > 0;
    if (clearBtn) clearBtn.hidden = !hasText;
    if (kbdBadge) kbdBadge.hidden = hasText;
  }

  searchInput.addEventListener('input', syncSearchControls);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      syncSearchControls();
      searchInput.dispatchEvent(new Event('input', { bubbles: true }));
      searchInput.focus();
    });
  }

  syncSearchControls();
});


document.addEventListener('DOMContentLoaded', () => {
  const backupBtn = document.getElementById('btnBackupLocalStorage');
  const triggerRestoreBtn = document.getElementById('btnTriggerRestoreLocalStorage');
  const restoreFileInput = document.getElementById('inputRestoreJsonFile');

  const restoreModalEl = document.getElementById('modalRestoreData');
  const restoreFileNameEl = document.getElementById('restoreFileNameText');
  const restoreFileDateEl = document.getElementById('restoreFileDateText');
  const restoreKeyCountEl = document.getElementById('restoreKeyCountText');
  const confirmRestoreBtn = document.getElementById('btnConfirmRestoreLocalStorage');

  const resetModalEl = document.getElementById('modalResetData');
  const storageBadgeEl = document.getElementById('storageKeyCountBadge');
  const confirmResetBtn = document.getElementById('btnConfirmResetLocalStorage');

  let pendingRestoreStorage = null;

  function notifyUser(message) {
    if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
      OrionNav.showToast(message);
      return;
    }
    const toastEl = document.getElementById('orionToast');
    const toastMsg = document.getElementById('orionToastMsg');
    if (toastEl && toastMsg) {
      toastMsg.textContent = message;
      toastEl.classList.add('show');
      setTimeout(() => toastEl.classList.remove('show'), 2800);
    }
  }

  
  if (backupBtn) {
    backupBtn.addEventListener('click', () => {
      const storageSnapshot = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        storageSnapshot[key] = localStorage.getItem(key);
      }

      const backupPayload = {
        app: 'Orion Inventory & Dashboard',
        version: '1.0',
        exportedAt: new Date().toISOString(),
        totalKeys: Object.keys(storageSnapshot).length,
        storage: storageSnapshot
      };

      const blob = new Blob([JSON.stringify(backupPayload, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);

      const now = new Date();
      const dateStamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
        now.getDate()
      ).padStart(2, '0')}`;

      const link = document.createElement('a');
      link.href = url;
      link.download = `orion-backup-${dateStamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      notifyUser(`Backup berhasil diunduh (${backupPayload.totalKeys} item data).`);
    });
  }

  
  if (triggerRestoreBtn && restoreFileInput) {
    triggerRestoreBtn.addEventListener('click', () => {
      restoreFileInput.value = '';
      restoreFileInput.click();
    });

    restoreFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target.result);

          
          const extractedStorage =
            parsed && typeof parsed === 'object' && parsed.storage && typeof parsed.storage === 'object'
              ? parsed.storage
              : parsed;

          if (!extractedStorage || typeof extractedStorage !== 'object' || Array.isArray(extractedStorage)) {
            throw new Error('Format file JSON tidak valid.');
          }

          const keys = Object.keys(extractedStorage);
          if (keys.length === 0) {
            notifyUser('File backup kosong, tidak ada data untuk dipulihkan.');
            return;
          }

          pendingRestoreStorage = extractedStorage;

          if (restoreFileNameEl) restoreFileNameEl.textContent = file.name;
          if (restoreFileDateEl) {
            restoreFileDateEl.textContent = parsed.exportedAt
              ? new Date(parsed.exportedAt).toLocaleString('id-ID', {
                  dateStyle: 'medium',
                  timeStyle: 'short'
                })
              : 'Tidak tercatat';
          }
          if (restoreKeyCountEl) restoreKeyCountEl.textContent = `${keys.length} item data`;

          if (restoreModalEl) {
            bootstrap.Modal.getOrCreateInstance(restoreModalEl).show();
          }
        } catch (err) {
          pendingRestoreStorage = null;
          notifyUser('Gagal membaca file: pastikan file berformat JSON backup Orion.');
        }
      };

      reader.readAsText(file);
    });
  }

  if (confirmRestoreBtn) {
    confirmRestoreBtn.addEventListener('click', () => {
      if (!pendingRestoreStorage) return;

      localStorage.clear();
      Object.entries(pendingRestoreStorage).forEach(([key, value]) => {
        const stringValue = typeof value === 'string' ? value : JSON.stringify(value);
        localStorage.setItem(key, stringValue);
      });

      notifyUser('Data berhasil dipulihkan! Memuat ulang aplikasi...');
      setTimeout(() => {
        window.location.reload();
      }, 650);
    });
  }

  
  if (resetModalEl) {
    resetModalEl.addEventListener('show.bs.modal', () => {
      if (storageBadgeEl) {
        storageBadgeEl.textContent = `${localStorage.length} item tersimpan`;
      }
    });

    document.querySelectorAll('.btn-open-reset-setting').forEach((btn) => {
      btn.addEventListener('click', () => {
        bootstrap.Modal.getOrCreateInstance(resetModalEl).show();
      });
    });
  }

  if (confirmResetBtn) {
    confirmResetBtn.addEventListener('click', () => {
      localStorage.clear();
      sessionStorage.clear();

      notifyUser('Data berhasil direset ke semula! Memuat ulang...');
      setTimeout(() => {
        window.location.reload();
      }, 650);
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_MSG_KEY = 'orion_inbox_messages_v1';
  const STORAGE_READ_NOTIF_KEY = 'orion_read_notifs_v1';

  const msgBtn = document.getElementById('btnMessages');
  const msgListEl = document.getElementById('messagesDropdownList');
  const msgBadgeEl = document.getElementById('msgUnreadBadge');
  const msgSubHeaderEl = document.getElementById('msgSubHeader');
  const markAllMsgBtn = document.getElementById('btnMarkAllMsgRead');
  const openChatFromMsgBtn = document.getElementById('btnOpenChatFromMsg');

  const notifBtn = document.getElementById('btnNotifications');
  const notifListEl = document.getElementById('notificationsDropdownList');
  const notifDotEl = document.getElementById('notifUnreadDot');
  const notifSubHeaderEl = document.getElementById('notifSubHeader');
  const markAllNotifBtn = document.getElementById('btnMarkAllNotifRead');

  let activeNotifKey = null;
  let activeMessageId = null;

  function loadReadNotifKeys() {
    try {
      const saved = localStorage.getItem(STORAGE_READ_NOTIF_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch (e) {}
    return new Set();
  }

  let readNotifKeys = loadReadNotifKeys();

  function saveReadNotifKeys() {
    try {
      localStorage.setItem(STORAGE_READ_NOTIF_KEY, JSON.stringify([...readNotifKeys]));
    } catch (e) {}
  }

  function isEn() {
    return (localStorage.getItem('orion_active_lang') || 'ID') === 'EN';
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRp(num) {
    const locale = isEn() ? 'en-US' : 'id-ID';
    return 'Rp ' + Math.round(Number(num) || 0).toLocaleString(locale);
  }

  function getCurrentTimeLabel() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return isEn() ? `Today, ${hh}:${mm}` : `Hari ini, ${hh}:${mm}`;
  }

  
  function ensureInboxModalsExist() {
    if (!document.getElementById('modalDetailNotif')) {
      const notifModalHtml = `
        <div class="modal fade orion-modal" id="modalDetailNotif" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
              <div class="modal-header assistant-modal-header">
                <div class="d-flex align-items-center gap-2">
                  <span class="assistant-avatar" id="notifModalHeaderIcon">
                    <i class="bi bi-bell-fill"></i>
                  </span>
                  <div>
                    <h5 class="modal-title fw-bold text-white mb-0" style="font-size: 0.98rem;" id="notifModalTitle">Detail Notifikasi</h5>
                    <div class="text-white-50" style="font-size: 0.74rem;" id="notifModalTime">Real-time</div>
                  </div>
                </div>
                <button type="button" class="btn-close-assistant" data-bs-dismiss="modal" aria-label="Tutup">
                  <i class="bi bi-x-lg"></i>
                </button>
              </div>
              <div class="modal-body p-3 p-sm-4" id="notifModalBody"></div>
              <div class="modal-footer border-top bg-white px-3 px-sm-4 py-3 d-flex flex-wrap justify-content-between gap-2">
                <button type="button" class="btn-export-csv" id="btnNotifAskAi">
                  <i class="bi bi-stars text-warning"></i>
                  <span id="btnNotifAskAiText">Tanya Orion AI</span>
                </button>
                <div class="d-flex gap-2 ms-auto">
                  <button type="button" class="btn-export-csv" data-bs-dismiss="modal" id="btnNotifCloseText">Tutup</button>
                  <button type="button" class="btn-share-primary" id="btnNotifGoPage">
                    <span id="btnNotifGoPageText">Buka Halaman</span>
                    <i class="bi bi-arrow-right"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', notifModalHtml);
    }

    if (!document.getElementById('modalReplyMessage')) {
      const msgModalHtml = `
        <div class="modal fade orion-modal" id="modalReplyMessage" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div class="modal-content">
              <div class="modal-header assistant-modal-header">
                <div class="d-flex align-items-center gap-2 min-w-0">
                  <span class="assistant-avatar" id="msgModalHeaderIcon">
                    <i class="bi bi-chat-dots-fill"></i>
                  </span>
                  <div class="min-w-0">
                    <h5 class="modal-title fw-bold text-white text-truncate mb-0" style="font-size: 0.98rem;" id="msgModalSender">Pesan</h5>
                    <div class="text-white-50 text-truncate" style="font-size: 0.74rem;" id="msgModalRole">Koordinasi Operasional</div>
                  </div>
                </div>
                <div class="d-flex align-items-center gap-2 flex-shrink-0">
                  <button type="button" class="btn btn-sm btn-light rounded-pill px-2 py-1 fw-semibold" style="font-size: 0.72rem;" id="btnMsgJumpPage">
                    <i class="bi bi-box-arrow-up-right me-1"></i><span id="btnMsgJumpPageText">Lihat Data</span>
                  </button>
                  <button type="button" class="btn-close-assistant" data-bs-dismiss="modal" aria-label="Tutup">
                    <i class="bi bi-x-lg"></i>
                  </button>
                </div>
              </div>

              <div class="modal-body p-3 p-sm-4 bg-light" id="msgThreadContainer" style="max-height: 340px; overflow-y: auto;"></div>

              <div class="px-3 pt-2 pb-1 bg-white border-top">
                <div class="d-flex flex-wrap gap-1 mb-2" id="msgQuickReplyChips"></div>
                <form id="formReplyMessage" class="d-flex align-items-center gap-2 pb-2">
                  <input
                    type="text"
                    class="form-control rounded-pill"
                    id="inputReplyMessage"
                    placeholder="Tulis balasan pesan..."
                    autocomplete="off"
                    required
                  />
                  <button type="submit" class="btn-share-primary rounded-pill px-3 flex-shrink-0" id="btnSendReplyMsg">
                    <i class="bi bi-send-fill"></i>
                    <span id="btnSendReplyText">Kirim</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.insertAdjacentHTML('beforeend', msgModalHtml);
    }
  }

  ensureInboxModalsExist();

  
  const defaultMessages = [
    {
      id: 'MSG-1',
      senderId: 'PT Nusantara Roastery',
      senderEn: 'PT Nusantara Roastery',
      roleId: 'Supplier • Pengiriman & PO',
      roleEn: 'Supplier • Shipping & PO',
      nav: 'pembelian',
      pageLabelId: 'Buka Pembelian',
      pageLabelEn: 'Open Purchasing',
      icon: 'bi-truck',
      badgeClass: 'bg-blue-soft',
      unread: true,
      thread: [
        {
          from: 'them',
          textId:
            'Halo tim Orion, jadwal pengiriman restock biji kopi Arabika & House Blend siap dikirim besok pagi pukul 09.00 WIB. Mohon konfirmasi jika gudang siap menerima.',
          textEn:
            'Hello Orion team, the Arabica & House Blend coffee bean restock shipment is scheduled for tomorrow at 09:00 AM. Please confirm if the warehouse is ready to receive.',
          timeId: '10 mnt lalu',
          timeEn: '10 mins ago'
        }
      ]
    },
    {
      id: 'MSG-2',
      senderId: 'Order WhatsApp #WA-409',
      senderEn: 'WhatsApp Order #WA-409',
      roleId: 'Pelanggan • Channel WhatsApp',
      roleEn: 'Customer • WhatsApp Channel',
      nav: 'penjualan',
      pageLabelId: 'Buka Penjualan',
      pageLabelEn: 'Open Sales',
      icon: 'bi-whatsapp',
      badgeClass: 'bg-green-soft',
      unread: true,
      thread: [
        {
          from: 'them',
          textId:
            'Halo kak, apakah Es Kopi Susu Aren 1L ready 6 botol untuk dikirim siang ini ke area kantor? Sekalian minta total tagihannya ya kak.',
          textEn:
            'Hi, are 6 bottles of Palm Sugar Iced Latte 1L available for delivery this afternoon to our office? Please share the total bill as well.',
          timeId: '32 mnt lalu',
          timeEn: '32 mins ago'
        }
      ]
    },
    {
      id: 'MSG-3',
      senderId: 'Admin Gudang',
      senderEn: 'Warehouse Admin',
      roleId: 'Internal • Audit Stock Opname',
      roleEn: 'Internal • Stock Opname Audit',
      nav: 'stock-opname',
      pageLabelId: 'Buka Stock Opname',
      pageLabelEn: 'Open Stock Opname',
      icon: 'bi-clipboard-check',
      badgeClass: 'bg-orange-soft',
      unread: true,
      thread: [
        {
          from: 'them',
          textId:
            'Sesi pengecekan fisik rak minuman dan bubuk matcha sudah selesai. Ada sedikit penyesuaian stok fisik, silakan cek dan simpan berita acara di lembar Stock Opname.',
          textEn:
            'Physical inspection of the beverage and matcha powder racks is complete. There is a minor physical count adjustment—please review and save the report on the Stock Opname sheet.',
          timeId: '2 jam lalu',
          timeEn: '2 hours ago'
        }
      ]
    }
  ];

  function loadMessages() {
    try {
      const saved = localStorage.getItem(STORAGE_MSG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(defaultMessages));
  }

  let storeMessages = loadMessages();

  function saveMessages() {
    try {
      localStorage.setItem(STORAGE_MSG_KEY, JSON.stringify(storeMessages));
    } catch (e) {}
  }

  function jumpToPage(navTarget) {
    const navBtn =
      document.querySelector(`.orion-sidebar [data-nav="${navTarget}"]`) ||
      document.querySelector(`.bottom-nav-item[data-nav="${navTarget}"]`) ||
      document.querySelector(`[data-nav="${navTarget}"]`);
    if (navBtn) navBtn.click();
  }

  function renderMessages() {
    if (!msgListEl) return;
    const en = isEn();
    const unreadCount = storeMessages.filter((m) => m.unread).length;

    if (msgBadgeEl) {
      msgBadgeEl.textContent = unreadCount;
      msgBadgeEl.hidden = unreadCount === 0;
    }

    if (msgSubHeaderEl) {
      if (unreadCount > 0) {
        msgSubHeaderEl.textContent = en
          ? `${unreadCount} unread messages`
          : `${unreadCount} pesan belum dibaca`;
      } else {
        msgSubHeaderEl.textContent = en ? 'All messages read' : 'Semua pesan sudah dibaca';
      }
    }

    msgListEl.innerHTML = storeMessages
      .map((m) => {
        const sender = en ? m.senderEn : m.senderId;
        const lastItem = m.thread[m.thread.length - 1];
        const rawPreview = lastItem.customText
          ? `${en ? 'You: ' : 'Anda: '}${lastItem.customText}`
          : en
          ? lastItem.textEn
          : lastItem.textId;
        const time = lastItem.customTime || (en ? lastItem.timeEn : lastItem.timeId);

        return `
          <button type="button" class="drop-feed-item ${m.unread ? 'unread' : ''}" data-msg-id="${m.id}">
            <span class="drop-feed-icon ${m.badgeClass}">
              <i class="bi ${m.icon}"></i>
            </span>
            <div class="flex-grow-1 min-w-0">
              <div class="d-flex justify-content-between align-items-center gap-1">
                <span class="fw-bold text-dark text-truncate" style="font-size: 0.81rem;">${escapeHtml(sender)}</span>
                <small class="text-muted flex-shrink-0" style="font-size: 0.68rem;">${escapeHtml(time)}</small>
              </div>
              <div class="text-secondary text-truncate" style="font-size: 0.75rem;">${escapeHtml(rawPreview)}</div>
            </div>
          </button>
        `;
      })
      .join('');

    msgListEl.querySelectorAll('.drop-feed-item').forEach((item) => {
      item.addEventListener('click', () => {
        const id = item.getAttribute('data-msg-id');
        openMessageReplyModal(id);
      });
    });
  }

  function renderMessageThread(msg) {
    const en = isEn();
    const container = document.getElementById('msgThreadContainer');
    if (!container || !msg) return;

    container.innerHTML = msg.thread
      .map((entry) => {
        const isMe = entry.from === 'me';
        const text = entry.customText || (en ? entry.textEn : entry.textId);
        const time = entry.customTime || (en ? entry.timeEn : entry.timeId);

        if (isMe) {
          return `
            <div class="d-flex flex-column align-items-end mb-3">
              <div class="px-3 py-2 rounded-4 text-white shadow-sm" style="background: linear-gradient(135deg, #FF7A45, #FF5E3A); max-width: 84%; font-size: 0.84rem; line-height: 1.45;">
                ${escapeHtml(text)}
              </div>
              <small class="text-muted mt-1" style="font-size: 0.68rem;">
                ${en ? 'You' : 'Anda'} • ${escapeHtml(time)}
              </small>
            </div>
          `;
        }

        return `
          <div class="d-flex flex-column align-items-start mb-3">
            <div class="px-3 py-2 rounded-4 bg-white border text-dark shadow-sm" style="max-width: 86%; font-size: 0.84rem; line-height: 1.45;">
              ${escapeHtml(text)}
            </div>
            <small class="text-muted mt-1" style="font-size: 0.68rem;">
              ${escapeHtml(en ? msg.senderEn : msg.senderId)} • ${escapeHtml(time)}
            </small>
          </div>
        `;
      })
      .join('');

    container.scrollTop = container.scrollHeight;
  }

  function openMessageReplyModal(msgId) {
    const msg = storeMessages.find((m) => m.id === msgId);
    if (!msg) return;

    activeMessageId = msg.id;
    msg.unread = false;
    saveMessages();
    renderMessages();

    const en = isEn();
    document.getElementById('msgModalSender').textContent = en ? msg.senderEn : msg.senderId;
    document.getElementById('msgModalRole').textContent = en ? msg.roleEn : msg.roleId;
    document.getElementById('msgModalHeaderIcon').innerHTML = `<i class="bi ${msg.icon}"></i>`;
    document.getElementById('btnMsgJumpPageText').textContent = en ? msg.pageLabelEn : msg.pageLabelId;
    document.getElementById('inputReplyMessage').placeholder = en
      ? 'Write a reply...'
      : 'Tulis balasan pesan...';
    document.getElementById('btnSendReplyText').textContent = en ? 'Send' : 'Kirim';

    const jumpBtn = document.getElementById('btnMsgJumpPage');
    jumpBtn.onclick = () => {
      const modalInst = bootstrap.Modal.getInstance(document.getElementById('modalReplyMessage'));
      if (modalInst) modalInst.hide();
      jumpToPage(msg.nav);
    };

    const quickReplies = en
      ? [
          'Confirmed, thank you for the update!',
          'Ready, please proceed right away.',
          'Noted, we will verify it shortly.'
        ]
      : [
          'Siap, terima kasih infonya!',
          'Baik, stok tersedia & siap diproses.',
          'Oke, segera kami cek dan tindak lanjuti.'
        ];

    const chipsWrap = document.getElementById('msgQuickReplyChips');
    chipsWrap.innerHTML = quickReplies
      .map(
        (txt) => `
        <button type="button" class="btn btn-sm btn-light border rounded-pill text-secondary quick-msg-reply-chip" style="font-size: 0.72rem;">
          ${escapeHtml(txt)}
        </button>
      `
      )
      .join('');

    chipsWrap.querySelectorAll('.quick-msg-reply-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const input = document.getElementById('inputReplyMessage');
        input.value = chip.textContent.trim();
        input.focus();
      });
    });

    renderMessageThread(msg);

    const modalEl = document.getElementById('modalReplyMessage');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
    setTimeout(() => document.getElementById('inputReplyMessage')?.focus(), 250);
  }

  
  const replyForm = document.getElementById('formReplyMessage');
  if (replyForm) {
    replyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('inputReplyMessage');
      const text = (input?.value || '').trim();
      if (!text || !activeMessageId) return;

      const msg = storeMessages.find((m) => m.id === activeMessageId);
      if (!msg) return;

      msg.thread.push({
        from: 'me',
        customText: text,
        customTime: getCurrentTimeLabel()
      });

      saveMessages();
      renderMessageThread(msg);
      renderMessages();
      input.value = '';

      if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
        OrionNav.showToast(isEn() ? 'Reply sent!' : 'Balasan pesan terkirim!');
      }
    });
  }

  
  function buildLiveNotifications() {
    const en = isEn();
    const alerts = [];

    
    if (typeof OrionProduk !== 'undefined' && Array.isArray(OrionProduk.products)) {
      const lowStockItems = OrionProduk.products.filter((p) => Number(p.stok) <= 15);
      if (lowStockItems.length > 0) {
        const outCount = lowStockItems.filter((p) => Number(p.stok) <= 0).length;
        const key = `low-${lowStockItems.length}-${outCount}`;
        const rowsHtml = lowStockItems
          .map((p) => {
            const stok = Number(p.stok) || 0;
            const ideal = Number(p.stokIdeal || p.ideal || 50);
            const need = Math.max(0, ideal - stok);
            return `
              <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border bg-light mb-2">
                <div class="min-w-0 pe-2">
                  <div class="fw-bold text-dark text-truncate" style="font-size: 0.83rem;">${escapeHtml(p.nama)}</div>
                  <small class="text-muted">${escapeHtml(p.sku || '-')} • Ideal: ${ideal} pcs</small>
                </div>
                <div class="text-end flex-shrink-0">
                  <span class="badge rounded-pill ${stok <= 0 ? 'bg-danger' : 'bg-warning-subtle text-warning-emphasis'}">
                    ${en ? 'Left' : 'Sisa'} ${stok} pcs
                  </span>
                  <div class="text-danger fw-semibold" style="font-size: 0.7rem;">+${need} pcs</div>
                </div>
              </div>
            `;
          })
          .join('');

        alerts.push({
          key,
          title: en
            ? `${lowStockItems.length} Low Stock Products`
            : `${lowStockItems.length} Produk Stok Menipis`,
          desc: en
            ? `${lowStockItems[0].nama} has ${lowStockItems[0].stok} units left. Restock soon.`
            : `${lowStockItems[0].nama} tersisa ${lowStockItems[0].stok} unit. Segera lakukan restock.`,
          fullBodyHtml: `
            <p class="small text-secondary mb-3">
              ${
                en
                  ? `The following <strong>${lowStockItems.length} products</strong> have fallen below the daily safety stock limit (≤ 15 pcs) and are recommended for immediate restocking:`
                  : `Ditemukan <strong>${lowStockItems.length} produk</strong> berada di bawah batas aman stok harian (≤ 15 pcs) dan disarankan segera di-restock:`
              }
            </p>
            ${rowsHtml}
          `,
          aiPrompt: en
            ? 'Check low stock products and give restock recommendations'
            : 'Cek stok produk yang menipis dan saran restock-nya',
          time: 'Real-time',
          nav: 'stok',
          actionLabel: en ? 'Open Stock Page' : 'Buka Halaman Stok',
          icon: 'bi-exclamation-triangle-fill',
          badgeClass: 'bg-orange-soft',
          unread: !readNotifKeys.has(key)
        });
      }
    }

    
    if (typeof OrionPenjualan !== 'undefined' && Array.isArray(OrionPenjualan.sales)) {
      const pendingSales = OrionPenjualan.sales.filter(
        (s) => String(s.status || '').toLowerCase() === 'menunggu'
      );
      if (pendingSales.length > 0) {
            const key = `inv-${pendingSales.length}-${pendingSales[0].invoice || pendingSales[0].id || ''}`;
        const totalPending = pendingSales.reduce(
          (sum, s) => sum + (Number(s.total || s.grandTotal) || 0),
          0
        );
        const rowsHtml = pendingSales
          .map(
            (s) => `
            <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border bg-light mb-2">
              <div class="min-w-0 pe-2">
                <div class="fw-bold text-dark" style="font-size: 0.83rem;">${escapeHtml(s.invoice || s.id || '-')} • ${escapeHtml(s.customer || s.pelanggan || 'Pelanggan')}</div>
                <small class="text-muted">${escapeHtml(s.channel || 'Kasir Offline')} • ${escapeHtml(s.paymentMethod || s.metode || 'Tempo')}</small>
              </div>
              <div class="fw-bold text-warning-emphasis flex-shrink-0" style="font-size: 0.84rem;">
                ${formatRp(s.total || s.grandTotal)}
              </div>
            </div>
          `
          )
          .join('');

        alerts.push({
          key,
          title: en
            ? `${pendingSales.length} Invoices Awaiting Payment`
            : `${pendingSales.length} Invoice Menunggu Bayar`,
          desc: en
            ? `Invoice ${pendingSales[0].invoice || pendingSales[0].id || ''} has not been settled by the customer.`
            : `Tagihan ${pendingSales[0].invoice || pendingSales[0].id || ''} belum dilunasi pelanggan.`,
        
            fullBodyHtml: `
            <p class="small text-secondary mb-3">
              ${
                en
                  ? `There are <strong>${pendingSales.length} unpaid invoices</strong> totaling <strong>${formatRp(totalPending)}</strong> waiting for customer settlement:`
                  : `Terdapat <strong>${pendingSales.length} invoice belum lunas</strong> dengan total tagihan <strong>${formatRp(totalPending)}</strong> yang menunggu pembayaran pelanggan:`
              }
            </p>
            ${rowsHtml}
          `,
          aiPrompt: en
            ? 'Draft a polite WhatsApp message to follow up on unpaid invoices'
            : 'Buatkan draf pesan WhatsApp untuk menagih invoice yang menunggu bayar',
          time: en ? 'Today' : 'Hari ini',
          nav: 'penjualan',
          actionLabel: en ? 'Open Sales Page' : 'Buka Halaman Penjualan',
          icon: 'bi-hourglass-split',
          badgeClass: 'bg-blue-soft',
          unread: !readNotifKeys.has(key)
        });
      }
    }

    
    if (typeof OrionPembelian !== 'undefined' && Array.isArray(OrionPembelian.orders)) {
      const inTransitPo = OrionPembelian.orders.filter(
        (o) => String(o.status || '').toLowerCase() === 'dalam perjalanan'
      );
      if (inTransitPo.length > 0) {
        const key = `po-${inTransitPo.length}-${inTransitPo[0].id || ''}`;
        const rowsHtml = inTransitPo
          .map((po) => {
            const poTotal =
              typeof OrionPembelian !== 'undefined' && typeof OrionPembelian.calcOrderTotals === 'function'
                ? OrionPembelian.calcOrderTotals(po).total
                : Number(po.total || po.grandTotal) || 0;
            return `
            <div class="d-flex justify-content-between align-items-center p-2 rounded-3 border bg-light mb-2">
              <div class="min-w-0 pe-2">
                <div class="fw-bold text-dark" style="font-size: 0.83rem;">${escapeHtml(po.id || '-')} • ${escapeHtml(po.supplier || '-')}</div>
                <small class="text-muted">ETA: ${escapeHtml(po.eta || '-')} • ${escapeHtml(po.bayarStatus || po.paymentStatus || '-')}</small>
              </div>
              <div class="fw-bold text-primary flex-shrink-0" style="font-size: 0.84rem;">
                ${formatRp(poTotal)}
              </div>
            </div>
          `;
          })
          .join('');

        alerts.push({
          key,
          title: en
            ? `${inTransitPo.length} POs In Transit`
            : `${inTransitPo.length} PO Dalam Perjalanan`,
          desc: en
            ? `Shipment from ${inTransitPo[0].supplier} is ready to confirm upon arrival.`
            : `Kiriman dari ${inTransitPo[0].supplier} siap dikonfirmasi saat tiba.`,
          fullBodyHtml: `
            <p class="small text-secondary mb-3">
              ${
                en
                  ? `You have <strong>${inTransitPo.length} Purchase Orders</strong> currently in transit. Confirm arrival on the Purchasing page to add stock automatically:`
                  : `Saat ini ada <strong>${inTransitPo.length} Purchase Order</strong> yang sedang dikirim oleh supplier. Konfirmasi penerimaan barang agar stok gudang otomatis bertambah:`
              }
            </p>
            ${rowsHtml}
          `,
          aiPrompt: en
            ? 'Check status of stock opname and active purchase orders'
            : 'Cek status stock opname dan PO yang sedang berjalan',
          time: en ? 'Shipping' : 'Pengiriman',
          nav: 'pembelian',
          actionLabel: en ? 'Open Purchasing Page' : 'Buka Halaman Pembelian',
          icon: 'bi-box-seam-fill',
          badgeClass: 'bg-green-soft',
          unread: !readNotifKeys.has(key)
        });
      }
    }

    
    if (alerts.length === 0) {
      alerts.push({
        key: 'all-clear',
        title: en ? 'All Operations Clear' : 'Semua Operasional Aman',
        desc: en
          ? 'Warehouse stock is within ideal limits and no bills are pending.'
          : 'Stok gudang dalam batas ideal dan tidak ada tagihan tertunda.',
        fullBodyHtml: `
          <div class="p-3 rounded-4 border bg-light text-center">
            <i class="bi bi-check-circle-fill text-success fs-2 mb-2 d-block"></i>
            <div class="fw-bold text-dark mb-1">${en ? 'Everything is on track!' : 'Semua kondisi toko terkendali!'}</div>
            <p class="small text-secondary mb-0">
              ${
                en
                  ? 'All catalog products are above the minimum threshold, and there are no overdue customer invoices or delayed supplier shipments.'
                  : 'Seluruh stok produk katalog berada di atas batas minimum, tidak ada tagihan pelanggan yang tertunda, dan seluruh pengiriman supplier berjalan normal.'
              }
            </p>
          </div>
        `,
        aiPrompt: en
          ? 'Give me today’s overall store performance summary'
          : 'Berikan ringkasan performa toko hari ini secara keseluruhan',
        time: en ? 'Just now' : 'Baru saja',
        nav: 'dashboard',
        actionLabel: en ? 'Back to Dashboard' : 'Ke Dashboard',
        icon: 'bi-check-circle-fill',
        badgeClass: 'bg-green-soft',
        unread: false
      });
    }

    return alerts;
  }

  function openNotificationDetailModal(notifItem) {
    if (!notifItem) return;
    activeNotifKey = notifItem.key;

    
    if (notifItem.key && notifItem.key !== 'all-clear') {
      readNotifKeys.add(notifItem.key);
      saveReadNotifKeys();
      renderNotifications(false);
    }

    const en = isEn();
    document.getElementById('notifModalTitle').textContent = notifItem.title;
    document.getElementById('notifModalTime').textContent = notifItem.time;
    document.getElementById('notifModalHeaderIcon').innerHTML = `<i class="bi ${notifItem.icon}"></i>`;
    document.getElementById('notifModalBody').innerHTML = notifItem.fullBodyHtml;
    document.getElementById('btnNotifGoPageText').textContent = notifItem.actionLabel;
    document.getElementById('btnNotifAskAiText').textContent = en ? 'Ask Orion AI' : 'Tanya Orion AI';
    document.getElementById('btnNotifCloseText').textContent = en ? 'Close' : 'Tutup';

    const modalEl = document.getElementById('modalDetailNotif');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

    document.getElementById('btnNotifGoPage').onclick = () => {
      modal.hide();
      jumpToPage(notifItem.nav);
    };

    document.getElementById('btnNotifAskAi').onclick = () => {
      modal.hide();
      const assistantBtn = document.getElementById('btnTanyaOrion');
      const assistantInput = document.getElementById('assistantInput');
      if (assistantBtn) assistantBtn.click();
      if (assistantInput && notifItem.aiPrompt) {
        setTimeout(() => {
          assistantInput.value = notifItem.aiPrompt;
          assistantInput.focus();
        }, 250);
      }
    };

    modal.show();
  }

  function renderNotifications(markAllAsRead = false) {
    if (!notifListEl) return;
    const en = isEn();
    const items = buildLiveNotifications();

    if (markAllAsRead) {
      items.forEach((n) => {
        if (n.key && n.key !== 'all-clear') {
          readNotifKeys.add(n.key);
          n.unread = false;
        }
      });
      saveReadNotifKeys();
    }

    const unreadCount = items.filter((n) => n.unread).length;
    const hasUnread = unreadCount > 0;

    if (notifDotEl) {
      notifDotEl.hidden = !hasUnread;
      notifDotEl.classList.toggle('d-none', !hasUnread);
    }

    if (notifSubHeaderEl) {
      if (hasUnread) {
        notifSubHeaderEl.textContent = en
          ? `${unreadCount} unread notifications`
          : `${unreadCount} notifikasi belum dibaca`;
      } else {
        notifSubHeaderEl.textContent = en
          ? 'All notifications read'
          : 'Semua notifikasi sudah dibaca';
      }
    }

    notifListEl.innerHTML = items
      .map(
        (n, idx) => `
        <button type="button" class="drop-feed-item ${n.unread ? 'unread' : ''}" data-notif-idx="${idx}">
          <span class="drop-feed-icon ${n.badgeClass}">
            <i class="bi ${n.icon}"></i>
          </span>
          <div class="flex-grow-1 min-w-0">
            <div class="d-flex justify-content-between align-items-center gap-1">
              <span class="fw-bold text-dark text-truncate" style="font-size: 0.81rem;">${escapeHtml(n.title)}</span>
              <small class="text-muted flex-shrink-0" style="font-size: 0.68rem;">${escapeHtml(n.time)}</small>
            </div>
            <div class="text-secondary text-truncate" style="font-size: 0.74rem; line-height: 1.35;">${escapeHtml(n.desc)}</div>
          </div>
        </button>
      `
      )
      .join('');

    notifListEl.querySelectorAll('.drop-feed-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-notif-idx'));
        openNotificationDetailModal(items[idx]);
      });
    });
  }

  
  const detailNotifModalEl = document.getElementById('modalDetailNotif');
  if (detailNotifModalEl) {
    detailNotifModalEl.addEventListener('hidden.bs.modal', () => {
      renderNotifications(false);
    });
  }

  if (markAllMsgBtn) {
    markAllMsgBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      storeMessages.forEach((m) => (m.unread = false));
      saveMessages();
      renderMessages();
    });
  }

  if (openChatFromMsgBtn) {
    openChatFromMsgBtn.addEventListener('click', () => {
      const assistantBtn = document.getElementById('btnTanyaOrion');
      if (assistantBtn) assistantBtn.click();
    });
  }

  if (markAllNotifBtn) {
    markAllNotifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderNotifications(true);
    });
  }

  if (notifBtn) {
    notifBtn.addEventListener('show.bs.dropdown', () => renderNotifications(false));
  }
  if (msgBtn) {
    msgBtn.addEventListener('show.bs.dropdown', renderMessages);
  }

  
  document.addEventListener('click', (e) => {
    if (e.target.closest('.lang-option')) {
      setTimeout(() => {
        renderMessages();
        renderNotifications(false);

        const openMsgModal = document.getElementById('modalReplyMessage');
        if (openMsgModal && openMsgModal.classList.contains('show') && activeMessageId) {
          openMessageReplyModal(activeMessageId);
        }

        const openNotifModal = document.getElementById('modalDetailNotif');
        if (openNotifModal && openNotifModal.classList.contains('show') && activeNotifKey) {
          const updated = buildLiveNotifications().find((n) => n.key === activeNotifKey);
          if (updated) openNotificationDetailModal(updated);
        }
      }, 25);
    }
  });

  window.addEventListener('storage', () => renderNotifications(false));
  setInterval(() => renderNotifications(false), 3000);

  renderMessages();
  renderNotifications(false);
});


const OrionDashboardSync = {
  init() {
    this.hookStorageEvents();
    this.bindNavigationSync();

    
    setTimeout(() => this.syncAll(), 120);
  },

  formatRupiah(angka) {
    return 'Rp ' + Math.round(Number(angka) || 0).toLocaleString('id-ID');
  },

  
  extractAmount(item, keys) {
    for (const key of keys) {
      if (item && item[key] !== undefined && item[key] !== null) {
        const num = Number(String(item[key]).replace(/[^0-9.-]/g, ''));
        if (!Number.isNaN(num)) return num;
      }
    }
    return 0;
  },

  getLiveDatasets() {
    const products =
      typeof OrionProduk !== 'undefined' && Array.isArray(OrionProduk.products)
        ? OrionProduk.products
        : [];

    const sales =
      typeof OrionPenjualan !== 'undefined' && Array.isArray(OrionPenjualan.sales)
        ? OrionPenjualan.sales
        : [];

    const orders =
      typeof OrionPembelian !== 'undefined' && Array.isArray(OrionPembelian.orders)
        ? OrionPembelian.orders
        : [];

    return { products, sales, orders };
  },

  syncAll() {
    const { products, sales, orders } = this.getLiveDatasets();

    
    const totalRevenue = sales.reduce((sum, s) => {
      if (String(s.status || '').toLowerCase() === 'batal') return sum;
      return sum + this.extractAmount(s, ['total', 'grandTotal', 'nominal', 'subtotal', 'jumlah']);
    }, 0);

    const validSalesCount = sales.filter(
      (s) => String(s.status || '').toLowerCase() !== 'batal'
    ).length;

    const totalStockUnits = products.reduce((sum, p) => sum + (Number(p.stok) || 0), 0);
    const lowStockCount = products.filter((p) => (Number(p.stok) || 0) <= 15).length;

    const totalPoExpense = orders.reduce((sum, o) => {
      const st = String(o.status || '').toLowerCase();
      if (st === 'batal' || st === 'dibatalkan') return sum;
      if (typeof OrionPembelian !== 'undefined' && typeof OrionPembelian.calcOrderTotals === 'function') {
        return sum + OrionPembelian.calcOrderTotals(o).total;
      }
      return sum + this.extractAmount(o, ['total', 'grandTotal', 'nominal', 'biaya', 'jumlah']);
    }, 0);

    
    const revEl = document.querySelector('[data-kpi="revenue"]');
    const ordEl = document.querySelector('[data-kpi="orders"]');
    const stkEl = document.querySelector('[data-kpi="stock"]');
    const expEl = document.querySelector('[data-kpi="expense"]');

    if (revEl) revEl.textContent = this.formatRupiah(totalRevenue);
    if (ordEl) ordEl.textContent = `${validSalesCount.toLocaleString('id-ID')} Transaksi`;
    if (stkEl) {
      stkEl.textContent = `${totalStockUnits.toLocaleString('id-ID')} Unit`;
      stkEl.title = `${products.length} SKU aktif • ${lowStockCount} stok menipis`;
    }
    if (expEl) expEl.textContent = this.formatRupiah(totalPoExpense);

  
    if (typeof OrionCharts !== 'undefined' && typeof OrionCharts.renderPlatformTable === 'function') {
      const periodSelect = document.getElementById('platformPeriodSelect');
      OrionCharts.renderPlatformTable(periodSelect ? periodSelect.value : 'thisMonth');
    }

    
    this.syncCharts(sales, products);
  },

 
  syncCharts(sales, products) {
    
    if (typeof Chart === 'undefined' || !Chart.instances) return;

    Object.values(Chart.instances).forEach((chartInstance) => {
      if (chartInstance && typeof chartInstance.update === 'function') {
        chartInstance.update();
      }
    });
  },

  bindNavigationSync() {
    
    document.querySelectorAll('[data-nav="dashboard"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => this.syncAll(), 50);
      });
    });
  },

  hookStorageEvents() {
    
    const originalSetItem = localStorage.setItem.bind(localStorage);
    let syncDebounce = null;

    localStorage.setItem = (key, value) => {
      originalSetItem(key, value);
      clearTimeout(syncDebounce);
      syncDebounce = setTimeout(() => {
        this.syncAll();
      }, 80);
    };

    window.addEventListener('storage', () => this.syncAll());
  }
};

document.addEventListener('DOMContentLoaded', () => {
  OrionDashboardSync.init();
});


document.addEventListener('DOMContentLoaded', () => {
  const refreshUlasanBtn = document.getElementById('btnRefreshUlasan');
  if (!refreshUlasanBtn) return;

  refreshUlasanBtn.addEventListener('click', () => {
    
    refreshUlasanBtn.classList.remove('is-refreshing');
    void refreshUlasanBtn.offsetWidth;
    refreshUlasanBtn.classList.add('is-refreshing');

    
    if (typeof OrionDashboardSync !== 'undefined' && typeof OrionDashboardSync.syncAll === 'function') {
      OrionDashboardSync.syncAll();
    }

    if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
      OrionNav.showToast('Data ulasan pelanggan berhasil diperbarui.');
    }

    setTimeout(() => {
      refreshUlasanBtn.classList.remove('is-refreshing');
    }, 680);
  });
});


document.addEventListener('DOMContentLoaded', () => {
  window.__orionLastToastAt = 0;

  
  function showPurchaseToast(message, type = 'success') {
    window.__orionLastToastAt = Date.now();

    const toastEl = document.getElementById('orionToast');
    const toastMsgEl = document.getElementById('orionToastMsg');
    if (!toastEl || !toastMsgEl) return;

    const iconEl = toastEl.querySelector('i');
    if (iconEl) {
      const iconMap = {
        success: 'bi bi-check-circle-fill text-success',
        info: 'bi bi-info-circle-fill text-info',
        warning: 'bi bi-exclamation-triangle-fill text-warning',
        danger: 'bi bi-x-circle-fill text-danger'
      };
      iconEl.className = iconMap[type] || iconMap.success;
    }

    toastMsgEl.textContent = message;
    toastEl.classList.add('show');

    clearTimeout(window.__orionPurchaseToastTimer);
    window.__orionPurchaseToastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2800);
  }

  
  if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
    const originalShowToast = OrionNav.showToast.bind(OrionNav);
    OrionNav.showToast = (msg) => {
      window.__orionLastToastAt = Date.now();
      originalShowToast(msg);
    };
  }

  
  function triggerFallbackToast(message, type = 'success') {
    const clickTimestamp = Date.now();
    setTimeout(() => {
      if (window.__orionLastToastAt < clickTimestamp) {
        showPurchaseToast(message, type);
      }
    }, 60);
  }

  
  const exportPoBtn = document.getElementById('btnExportPembelianCsv');
  if (exportPoBtn) {
    exportPoBtn.addEventListener('click', () => {
      triggerFallbackToast('Laporan Purchase Order (CSV) berhasil diunduh.', 'success');
    });
  }

  const autoRestockBannerBtn = document.getElementById('btnAutoCreateRestockPo');
  if (autoRestockBannerBtn) {
    autoRestockBannerBtn.addEventListener('click', () => {
      triggerFallbackToast('Produk stok menipis otomatis dimuat ke form PO.', 'info');
    });
  }

  const searchPoBtn = document.getElementById('btnSearchPembelian');
  const searchPoInput = document.getElementById('searchPembelianInput');
  if (searchPoBtn && searchPoInput) {
    searchPoBtn.addEventListener('click', () => {
      const q = searchPoInput.value.trim();
      if (!q) {
        searchPoInput.focus();
        triggerFallbackToast('Ketik nomor PO atau nama supplier untuk mencari.', 'info');
      } else {
        triggerFallbackToast(`Menyaring PO dengan kata kunci "${q}".`, 'info');
      }
    });
  }

  
  document.querySelectorAll('.po-kpi-card').forEach((card) => {
    card.addEventListener('click', () => {
      const filter = card.getAttribute('data-po-filter');
      const labelMap = {
        ALL: 'Menampilkan semua Purchase Order.',
        'Dalam Perjalanan': 'Filter aktif: PO Dalam Perjalanan.',
        Diterima: 'Filter aktif: PO Sudah Diterima.',
        UNPAID: 'Filter aktif: Tagihan Tempo / Belum Lunas.'
      };
      triggerFallbackToast(labelMap[filter] || 'Filter daftar PO diperbarui.', 'info');
    });
  });

  
  const pembelianTbody = document.getElementById('pembelianTableBody');
  if (pembelianTbody) {
    pembelianTbody.addEventListener('click', (e) => {
      const quickBtn = e.target.closest('.btn-quick-receive, button');
      if (!quickBtn || quickBtn.classList.contains('btn-po-eye')) return;

      const btnText = quickBtn.textContent.trim().toLowerCase();
      if (btnText.includes('terima')) {
        triggerFallbackToast('Barang PO diterima! Stok gudang otomatis bertambah.', 'success');
      } else if (btnText.includes('kirim')) {
        triggerFallbackToast('Status PO diperbarui: Dalam Perjalanan.', 'info');
      } else if (btnText.includes('lunasi')) {
        triggerFallbackToast('Tagihan supplier berhasil dilunasi.', 'success');
      }
    });
  }

  
  const fillLowStockBtn = document.getElementById('btnPoFillLowStock');
  if (fillLowStockBtn) {
    fillLowStockBtn.addEventListener('click', () => {
      triggerFallbackToast('Produk dengan stok menipis ditambahkan ke keranjang PO.', 'info');
    });
  }

  const addPoItemBtn = document.getElementById('btnPoAddItem');
  if (addPoItemBtn) {
    addPoItemBtn.addEventListener('click', () => {
      const qtyInput = document.getElementById('poProductQty');
      const qty = qtyInput ? Number(qtyInput.value) : 1;
      if (qty > 0) {
        triggerFallbackToast(`Item (${qty} unit) ditambahkan ke keranjang PO.`, 'success');
      } else {
        triggerFallbackToast('Jumlah unit PO minimal 1.', 'warning');
      }
    });
  }

  const poCartContainer = document.getElementById('poCartContainer');
  if (poCartContainer) {
    poCartContainer.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('button');
      if (removeBtn) {
        triggerFallbackToast('Item dihapus dari keranjang PO.', 'warning');
      }
    });
  }

  const formBuatPo = document.getElementById('formBuatPembelian');
  if (formBuatPo) {
    formBuatPo.addEventListener('submit', () => {
      const statusSelect = document.getElementById('poInitialStatus');
      const isDirectReceived = statusSelect && statusSelect.value === 'Diterima';
      const msg = isDirectReceived
        ? 'PO diterbitkan & stok gudang langsung bertambah!'
        : 'Purchase Order (PO) baru berhasil diterbitkan.';
      triggerFallbackToast(msg, 'success');
    });
  }

  
  const poDetailActions = [
    {
      id: 'btnPoCopyWhatsapp',
      msg: 'Rincian PO disalin! Siap ditempel ke WhatsApp supplier.',
      type: 'info'
    },
    {
      id: 'btnPoMarkShipped',
      msg: 'Status PO diperbarui menjadi Dalam Perjalanan.',
      type: 'info'
    },
    {
      id: 'btnPoMarkPaid',
      msg: 'Tagihan PO ditandai Lunas & tercatat di Riwayat Transaksi.',
      type: 'success'
    },
    {
      id: 'btnPoReceiveGoods',
      msg: 'Barang diterima! Stok gudang otomatis bertambah.',
      type: 'success'
    },
    {
      id: 'btnPoCancelOrder',
      msg: 'Purchase Order telah dibatalkan.',
      type: 'danger'
    }
  ];

  poDetailActions.forEach(({ id, msg, type }) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => {
        triggerFallbackToast(msg, type);
      });
    }
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const activeFlagEl = document.getElementById('activeFlag');
  const activeLangTextEl = document.getElementById('activeLangText');
  const langOptions = document.querySelectorAll('.lang-option');

  if (!activeFlagEl || !activeLangTextEl || !langOptions.length) return;

  const FLAG_SVGS = {
    ID: `
      <svg class="flag-svg" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="12" y="0" fill="#E70011" />
        <rect width="24" height="12" y="12" fill="#FFFFFF" />
      </svg>
    `,
    EN: `
      <svg class="flag-svg" viewBox="0 0 24 24" aria-hidden="true">
        <rect width="24" height="24" fill="#FFFFFF" />
        <path d="M0 0h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0zm0 4h24v2H0z" fill="#B22234" />
        <rect width="12" height="13" fill="#3C3B6E" />
        <circle cx="3" cy="3" r="0.85" fill="#FFFFFF" />
        <circle cx="6" cy="3" r="0.85" fill="#FFFFFF" />
        <circle cx="9" cy="3" r="0.85" fill="#FFFFFF" />
        <circle cx="4.5" cy="5.5" r="0.85" fill="#FFFFFF" />
        <circle cx="7.5" cy="5.5" r="0.85" fill="#FFFFFF" />
        <circle cx="3" cy="8" r="0.85" fill="#FFFFFF" />
        <circle cx="6" cy="8" r="0.85" fill="#FFFFFF" />
        <circle cx="9" cy="8" r="0.85" fill="#FFFFFF" />
        <circle cx="4.5" cy="10.5" r="0.85" fill="#FFFFFF" />
        <circle cx="7.5" cy="10.5" r="0.85" fill="#FFFFFF" />
      </svg>
    `
  };

  function applyLanguageUI(langCode, showNotification = false) {
    const code = FLAG_SVGS[langCode] ? langCode : 'ID';
    activeFlagEl.innerHTML = FLAG_SVGS[code];
    activeLangTextEl.textContent = code;

    langOptions.forEach((opt) => {
      const isSelected = opt.getAttribute('data-lang') === code;
      opt.classList.toggle('active', isSelected);
      const checkIcon = opt.querySelector('.lang-check-icon');
      if (checkIcon) checkIcon.classList.toggle('d-none', !isSelected);
    });

    localStorage.setItem('orion_active_lang', code);

    
    if (typeof OrionI18n !== 'undefined' && typeof OrionI18n.setLanguage === 'function') {
      OrionI18n.setLanguage(code);
    }

    if (showNotification && typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
      OrionNav.showToast(
        code === 'ID' ? 'Bahasa diubah ke Indonesia (ID)' : 'Language switched to English (EN)'
      );
    }
  }

  langOptions.forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedLang = opt.getAttribute('data-lang') || 'ID';
      applyLanguageUI(selectedLang, true);
    });
  });

  
  const savedLang = localStorage.getItem('orion_active_lang') || 'ID';
  applyLanguageUI(savedLang, false);
});

