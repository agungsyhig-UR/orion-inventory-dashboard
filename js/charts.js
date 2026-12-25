

const OrionCharts = {
  growthChart: null,
  insightsChart: null,
  sentimentChart: null,
  trafficChart: null,
  activeBarIndex: null,
  currentGrowthPeriod: '6m',
  currentInsightsPeriod: 'week',
  currentPlatformPeriod: 'thisMonth',
  currentHeatmapPeriod: 'today',
  hasAnimatedInitialKpi: false,

  isEn() {
    return (localStorage.getItem('orion_active_lang') || 'ID') === 'EN';
  },

  trLabel(text) {
    if (!this.isEn()) return text;
    const map = {
      
      Mei: 'May',
      Agu: 'Aug',
      Okt: 'Oct',
      Des: 'Dec',
      Januari: 'January',
      Februari: 'February',
      Maret: 'March',
      April: 'April',
      Juni: 'June',
      Juli: 'July',
      Agustus: 'August',
      September: 'September',
      Oktober: 'October',
      November: 'November',
      Desember: 'December',
      
      Sen: 'Mon',
      Sel: 'Tue',
      Rab: 'Wed',
      Kam: 'Thu',
      Jum: 'Fri',
      Sab: 'Sat',
      Min: 'Sun',
      Sepi: 'Quiet',
      Normal: 'Normal',
      Ramai: 'Busy',
      'Puncak Transaksi': 'Peak Hours',
      
      '18-24 Thn': '18-24 Yrs',
      '25-34 Thn': '25-34 Yrs',
      '35-44 Thn': '35-44 Yrs',
      '45+ Thn': '45+ Yrs',
      'Kasir Offline': 'Offline Cashier'
    };
    return map[text] || text;
  },

  init() {
    this.bindRefreshAndFilterControls();
    this.bindLiveDataSync();

    
    setTimeout(() => {
      this.syncAllWithStoreData(true);
    }, 80);
  },

  
  getStoreSnapshot() {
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

    const validSales = sales.filter(
      (s) => !['dibatalkan', 'batal'].includes(String(s.status || '').toLowerCase())
    );
    const cancelledSales = sales.filter((s) =>
      ['dibatalkan', 'batal'].includes(String(s.status || '').toLowerCase())
    );
    const paidSales = validSales.filter(
      (s) => String(s.status || '').toLowerCase() === 'lunas'
    );
    const pendingSales = validSales.filter(
      (s) => String(s.status || '').toLowerCase() === 'menunggu'
    );

    const uniqueCustomers = new Set(
      validSales
        .map((s) => String(s.customer || s.pelanggan || '').trim().toLowerCase())
        .filter(Boolean)
    ).size;

    const liveUnitsSold = validSales.reduce((total, sale) => {
      if (Array.isArray(sale.items)) {
        return total + sale.items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
      }
      return total + (Number(sale.qty) || 1);
    }, 0);

    const cancelledUnits = cancelledSales.reduce((total, sale) => {
      if (Array.isArray(sale.items)) {
        return total + sale.items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
      }
      return total + (Number(sale.qty) || 1);
    }, 0);

    const receivedPoUnits = orders
      .filter((o) => String(o.status || '').toLowerCase() === 'diterima')
      .reduce((total, po) => {
        if (Array.isArray(po.items)) {
          return total + po.items.reduce((sum, it) => sum + (Number(it.qty) || 0), 0);
        }
        return total + (Number(po.totalQty) || 0);
      }, 0);

    const totalStockUnits = products.reduce((sum, p) => sum + (Number(p.stok) || 0), 0);

    return {
      products,
      sales,
      orders,
      validSales,
      cancelledSales,
      paidSales,
      pendingSales,
      uniqueCustomers,
      liveUnitsSold,
      cancelledUnits,
      receivedPoUnits,
      totalStockUnits
    };
  },

  
  syncAllWithStoreData(animateKpi = false) {
    this.updateDashboardKpiFromStore(animateKpi);
    this.renderGrowthTrendChart(this.currentGrowthPeriod);
    this.renderAudienceInsightsChart(this.currentInsightsPeriod);
    this.renderSentimentDonutChart();
    this.renderPlatformTable(this.currentPlatformPeriod);
    this.renderHeatmap(this.currentHeatmapPeriod);
  },

  
  updateDashboardKpiFromStore(animateFromZero = false) {
    const kpiEls = document.querySelectorAll('#page-dashboard .kpi-number[data-target]');
    if (!kpiEls.length) return;

    const snap = this.getStoreSnapshot();

    
    const computedTargets = [
      132540 + snap.uniqueCustomers,          // Total Pelanggan
      48920 + snap.validSales.length,         // Total Transaksi
      1800000 + snap.validSales.length * 45,  // Total Kunjungan (+45/transaksi, sama dgn reach channel)
      142800 + snap.liveUnitsSold             // Produk Terjual (+qty asli terjual)
    ];

    kpiEls.forEach((el, idx) => {
      const nextTarget =
        computedTargets[idx] !== undefined ? computedTargets[idx] : parseFloat(el.dataset.target);
      const prevTarget = parseFloat(el.dataset.currentValue || (animateFromZero ? '0' : nextTarget));
      const format = el.dataset.format;

      el.dataset.target = String(nextTarget);
      el.dataset.currentValue = String(nextTarget);
      el.title = Math.round(nextTarget).toLocaleString(this.isEn() ? 'en-US' : 'id-ID');

      if (!animateFromZero && this.hasAnimatedInitialKpi) {
        this.formatKpiElement(el, nextTarget, format);
        return;
      }

      const duration = 1100;
      const startTime = performance.now();

      const update = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = prevTarget + (nextTarget - prevTarget) * easeOut;

        this.formatKpiElement(el, current, format);

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          this.formatKpiElement(el, nextTarget, format);
        }
      };

      requestAnimationFrame(update);
    });

    this.hasAnimatedInitialKpi = true;
  },

  // Tambahkan helper ini tepat di atas formatKpiElement()
  formatCompact(num) {
    const val = Number(num) || 0;
    const dec = this.isEn() ? '.' : ',';
    const formatNum = (n) => n.toFixed(1).replace(/\.0$/, '').replace('.', dec);

    if (val >= 1000000) {
      return `${formatNum(val / 1000000)}${this.isEn() ? 'M' : ' jt'}`;
    }
    if (val >= 1000) {
      return `${formatNum(val / 1000)}${this.isEn() ? 'K' : ' rb'}`;
    }
    return Math.round(val).toLocaleString(this.isEn() ? 'en-US' : 'id-ID');
  },

  formatKpiElement(el, value, format) {
    const locale = this.isEn() ? 'en-US' : 'id-ID';
    if (format === 'compact' || format === 'million') {
      el.textContent = this.formatCompact(value);
    } else {
      el.textContent = Math.round(value).toLocaleString(locale);
    }
  },

  
  getMergedGrowthDataset(periodKey) {
    const base12 = ORION_DATA.growthTrend['12m'];
    const snap = this.getStoreSnapshot();

    const count = periodKey === '12m' ? 12 : 6;
    const currentMonthIdx = new Date().getMonth();

    const labels = [];
    const fullMonths = [];
    const gained = [];
    const lost = [];

    for (let i = count - 1; i >= 0; i--) {
      const monthIdx = (currentMonthIdx - i + 12) % 12;
      labels.push(this.trLabel(base12.labels[monthIdx]));
      fullMonths.push(this.trLabel(base12.fullMonths[monthIdx]));
      gained.push(base12.gained[monthIdx]);
      lost.push(base12.lost[monthIdx]);
    }

    const lastIdx = gained.length - 1;
    if (lastIdx >= 0) {
      gained[lastIdx] += snap.liveUnitsSold * 12 + snap.receivedPoUnits * 5;
      lost[lastIdx] += snap.cancelledUnits * 10;
    }

    return { labels, fullMonths, gained, lost };
  },
  
  renderGrowthTrendChart(periodKey) {
    const ctx = document.getElementById('growthTrendChart');
    if (!ctx) return;

    this.currentGrowthPeriod = periodKey;
    const dataset = this.getMergedGrowthDataset(periodKey);
    this.activeBarIndex = null;
    this.hideFloatingGrowthCard();

    if (this.growthChart) this.growthChart.destroy();

    const maxStackedVal = Math.max(
      7000,
      ...dataset.gained.map((g, i) => Math.ceil((g + dataset.lost[i]) / 1000) * 1000)
    );

    this.growthChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: dataset.labels,
        datasets: [
          {
            label: this.isEn() ? 'Inflow' : 'Masuk',
            data: dataset.gained,
            backgroundColor: Array(dataset.labels.length).fill('#FF7A45'),
            borderRadius: { bottomLeft: 10, bottomRight: 10, topLeft: 4, topRight: 4 },
            borderSkipped: false,
            barPercentage: 0.65
          },
          {
            label: this.isEn() ? 'Returns' : 'Retur',
            data: dataset.lost,
            backgroundColor: Array(dataset.labels.length).fill('#FDBA9A'),
            borderRadius: { topLeft: 10, topRight: 10 },
            borderSkipped: false,
            barPercentage: 0.65
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 850,
          easing: 'easeOutQuart'
        },
        onHover: (event, elements) => {
          if (event?.native?.target) {
            event.native.target.style.cursor = elements.length > 0 ? 'pointer' : 'default';
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: { enabled: false }
        },
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#9CA3AF', font: { size: 11, weight: '500' } }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            max: maxStackedVal,
            border: { display: false },
            grid: { color: '#F3F4F6' },
            ticks: {
              stepSize: Math.round(maxStackedVal / 4),
              color: '#9CA3AF',
              font: { size: 11 }
            }
          }
        }
      }
    });
  },

  selectGrowthBar(index) {
    if (!this.growthChart) return;
    const periodKey = this.currentGrowthPeriod || '6m';
    const dataset = this.getMergedGrowthDataset(periodKey);

    this.activeBarIndex = index;
    this.growthChart.data.datasets[0].backgroundColor = dataset.labels.map((_, idx) =>
      idx === index ? '#FF6B35' : 'rgba(255, 122, 69, 0.35)'
    );
    this.growthChart.data.datasets[1].backgroundColor = dataset.labels.map((_, idx) =>
      idx === index ? '#FFA982' : 'rgba(253, 186, 154, 0.35)'
    );
    this.growthChart.update('none');
    this.showFloatingGrowthCard(periodKey, index);
  },

  showFloatingGrowthCard(periodKey, index) {
    const dataset = this.getMergedGrowthDataset(periodKey);
    const cardEl = document.getElementById('growthFloatingCard');
    const monthEl = document.getElementById('floatMonthLabel');
    const gainedEl = document.getElementById('floatGainedVal');
    const lostEl = document.getElementById('floatLostVal');
    const noteEl = document.getElementById('floatNoteText');

    if (cardEl && monthEl && gainedEl && lostEl) {
      const gained = dataset.gained[index];
      const lost = dataset.lost[index];
      const net = gained - lost;
      const returPct = gained > 0 ? ((lost / gained) * 100).toFixed(1) : '0.0';
      const locale = this.isEn() ? 'en-US' : 'id-ID';

      monthEl.textContent = dataset.fullMonths[index];
      gainedEl.textContent = gained.toLocaleString(locale);
      lostEl.textContent = lost.toLocaleString(locale);
      if (noteEl) {
        noteEl.textContent = this.isEn()
          ? `Net +${net.toLocaleString(locale)} • Return ${returPct}%`
          : `Bersih +${net.toLocaleString(locale)} • Retur ${returPct}%`;
      }
      cardEl.classList.remove('d-none');
    }
  },

  hideFloatingGrowthCard() {
    const cardEl = document.getElementById('growthFloatingCard');
    if (cardEl) cardEl.classList.add('d-none');
  },

  resetGrowthSelection() {
    this.hideFloatingGrowthCard();
    if (!this.growthChart || this.activeBarIndex === null) return;

    this.activeBarIndex = null;
    const len = this.growthChart.data.labels.length;
    this.growthChart.data.datasets[0].backgroundColor = Array(len).fill('#FF7A45');
    this.growthChart.data.datasets[1].backgroundColor = Array(len).fill('#FDBA9A');
    this.growthChart.update('none');
  },

  
  renderAudienceInsightsChart(periodKey) {
    const ctx = document.getElementById('audienceInsightsChart');
    if (!ctx) return;

    this.currentInsightsPeriod = periodKey;
    const baseInfo = ORION_DATA.audienceInsights[periodKey];
    const snap = this.getStoreSnapshot();

    const values = [...baseInfo.values];
    if (snap.validSales.length > 0 && values.length >= 4) {
      const channelCounts = [0, 0, 0, 0];
      snap.validSales.forEach((s) => {
        const ch = String(s.channel || '').toLowerCase();
        if (ch.includes('offline') || ch.includes('kasir')) channelCounts[0] += 2;
        else if (ch.includes('whatsapp')) channelCounts[1] += 2;
        else if (ch.includes('market')) channelCounts[2] += 2;
        else channelCounts[3] += 2;
      });
      const raw = values.map((v, i) => v + (channelCounts[i] || 0));
      const sum = raw.reduce((a, b) => a + b, 0);
      if (sum > 0) {
        let running = 0;
        for (let i = 0; i < raw.length; i++) {
          if (i === raw.length - 1) {
            values[i] = Math.max(5, 100 - running);
          } else {
            values[i] = Math.round((raw[i] / sum) * 100);
            running += values[i];
          }
        }
      }
    }

    if (this.insightsChart) this.insightsChart.destroy();

    const topPercentagePlugin = {
      id: 'topPercentageLabels',
      afterDatasetsDraw(chart) {
        const { ctx: c } = chart;
        c.save();
        c.font = '700 11px "Plus Jakarta Sans", sans-serif';
        c.fillStyle = '#374151';
        c.textAlign = 'center';

        const meta = chart.getDatasetMeta(0);
        meta.data.forEach((bar, index) => {
          const val = values[index] + '%';
          c.fillText(val, bar.x, bar.y - 7);
        });
        c.restore();
      }
    };

    const maxY = Math.max(65, Math.ceil((Math.max(...values) + 10) / 15) * 15);

    this.insightsChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: baseInfo.labels.map((l) => this.trLabel(l)),
        datasets: [
          {
            data: values,
            backgroundColor: baseInfo.colors,
            borderRadius: 10,
            borderSkipped: false,
            barPercentage: 0.68
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 850,
          easing: 'easeOutBack'
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#181A20',
            padding: 10,
            cornerRadius: 10,
            callbacks: {
              label: (item) =>
                this.isEn() ? ` Buyer Share: ${item.raw}%` : ` Porsi Pembeli: ${item.raw}%`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { color: '#9CA3AF', font: { size: 11, weight: '600' } }
          },
          y: {
            beginAtZero: true,
            max: maxY,
            border: { display: false },
            grid: { color: '#F3F4F6' },
            ticks: {
              stepSize: 15,
              color: '#9CA3AF',
              font: { size: 11 }
            }
          }
        }
      },
      plugins: [topPercentagePlugin]
    });
  },

  
  renderSentimentDonutChart() {
    const ctx = document.getElementById('sentimentDonutChart');
    if (!ctx) return;

    const snap = this.getStoreSnapshot();

    
    const posWeight = 72 + snap.paidSales.length * 2;
    const neuWeight = 20 + snap.pendingSales.length * 2;
    const negWeight = 8 + snap.cancelledSales.length * 3;
    const totalWeight = posWeight + neuWeight + negWeight;

    const posPct = Math.round((posWeight / totalWeight) * 100);
    const neuPct = Math.round((neuWeight / totalWeight) * 100);
    const negPct = Math.max(0, 100 - posPct - neuPct);
    const sentimentValues = [posPct, neuPct, negPct];

    
    const legendVals = document.querySelectorAll('.sentiment-legend .legend-val');
    sentimentValues.forEach((pct, i) => {
      if (legendVals[i]) legendVals[i].textContent = `${pct}%`;
    });

    if (this.sentimentChart) this.sentimentChart.destroy();

    this.sentimentChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.isEn()
          ? ['Positive Reviews', 'Neutral Reviews', 'Negative Reviews']
          : ['Ulasan Positif', 'Ulasan Netral', 'Ulasan Negatif'],
        datasets: [
          {
            data: sentimentValues,
            backgroundColor: ['#FF7A45', '#5CE18E', '#29C5F6'],
            borderWidth: 3,
            borderColor: '#FFFFFF',
            borderRadius: 12,
            hoverOffset: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        animation: {
          animateRotate: true,
          animateScale: true,
          duration: 950
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#181A20',
            cornerRadius: 10,
            callbacks: {
              label: (item) => ` ${item.label}: ${item.raw}%`
            }
          }
        }
      }
    });
  },

  
  renderPlatformTable(periodKey = 'thisMonth') {
    const tbody = document.getElementById('platformTableBody');
    if (!tbody) return;

    this.currentPlatformPeriod = periodKey;
    const baseRows = ORION_DATA.platforms[periodKey] || [];
    const lastMonthRows = ORION_DATA.platforms.lastMonth || [];
    const snap = this.getStoreSnapshot();

    const liveChannelStats = {
      'kasir offline': { count: 0, customers: new Set() },
      whatsapp: { count: 0, customers: new Set() },
      marketplace: { count: 0, customers: new Set() },
      'delivery app': { count: 0, customers: new Set() }
    };

    snap.validSales.forEach((sale) => {
      const key = String(sale.channel || 'Kasir Offline').trim().toLowerCase();
      const target = liveChannelStats[key] || liveChannelStats['kasir offline'];
      target.count += 1;
      if (sale.customer) target.customers.add(sale.customer);
    });

    const parseMetricNum = (str) => {
      const clean = String(str || '0').replace(/[^0-9.]/g, '');
      const val = parseFloat(clean) || 0;
      if (String(str).toUpperCase().includes('M')) return val * 1000000;
      if (String(str).toUpperCase().includes('K')) return val * 1000;
      return val;
    };

    const isThisMonth = periodKey === 'thisMonth';

    const mergedRows = baseRows.map((row) => {
      const channelKey = row.name.toLowerCase();
      const stat = liveChannelStats[channelKey] || { count: 0, customers: new Set() };

      const baseFollowers = parseMetricNum(row.followers);
      const baseOrders = parseMetricNum(row.engagement);
      const baseReach = parseMetricNum(row.reach);

      const totalFollowers = isThisMonth ? baseFollowers + stat.customers.size : baseFollowers;
      const totalOrders = isThisMonth ? baseOrders + stat.count : baseOrders;
      const totalReach = isThisMonth ? baseReach + stat.count * 45 : baseReach;

      let growthText = String(row.growth || '0%').trim();
      if (!growthText.endsWith('%')) growthText += '%';

      if (isThisMonth) {
        const prevRow = lastMonthRows.find((r) => r.name.toLowerCase() === channelKey);
        const prevOrders = prevRow ? parseMetricNum(prevRow.engagement) : 0;
        if (prevOrders > 0) {
          const pct = Math.round(((totalOrders - prevOrders) / prevOrders) * 100);
          growthText = pct > 0 ? `+${pct}%` : `${pct}%`;
        }
      }

      const isNegative = growthText.startsWith('-');

      return {
        name: this.trLabel(row.name),
        badgeClass: row.badgeClass,
        followers: this.formatCompact(totalFollowers),
        engagement: this.formatCompact(totalOrders),
        reach: this.formatCompact(totalReach),
        growth: growthText,
        growthClass: isNegative ? 'text-danger' : 'text-success'
      };
    });

    tbody.innerHTML = mergedRows
      .map(
        (row) => `
      <tr>
        <td><span class="platform-pill ${row.badgeClass}">${row.name}</span></td>
        <td>${row.followers}</td>
        <td>${row.engagement}</td>
        <td>${row.reach}</td>
        <td class="text-end ${row.growthClass} fw-bold">${row.growth}</td>
      </tr>
    `
      )
      .join('');
  },

  
  renderHeatmap(periodKey) {
    const container = document.getElementById('optimalHeatmapContainer');
    if (!container) return;

    this.currentHeatmapPeriod = periodKey;
    const days = ORION_DATA.heatmap.days.map((d) => this.trLabel(d));
    const { times } = ORION_DATA.heatmap;
    const matrix = ORION_DATA.heatmap[periodKey].map((row) => [...row]);
    const snap = this.getStoreSnapshot();

    
    if (snap.validSales.length > 0 && matrix.length > 0) {
      const jsDay = new Date().getDay(); 
      const dayRowIdx = jsDay === 0 ? 6 : jsDay - 1;
      const hour = new Date().getHours();
      const timeColIdx = Math.min(times.length - 1, Math.max(0, Math.floor((hour - 8) / 2)));

      if (matrix[dayRowIdx] && matrix[dayRowIdx][timeColIdx] !== undefined) {
        matrix[dayRowIdx][timeColIdx] = Math.min(3, matrix[dayRowIdx][timeColIdx] + 1);
      }
    }

    const levelDescriptions = this.isEn()
      ? ['Quiet', 'Normal', 'Busy', 'Peak Hours']
      : ['Sepi', 'Normal', 'Ramai', 'Puncak Transaksi'];

    let html = '<div class="heatmap-grid">';

    matrix.forEach((row, dayIdx) => {
      html += `<div class="heatmap-day-label">${days[dayIdx]}</div>`;
      row.forEach((level, timeIdx) => {
        const delay = (dayIdx * 8 + timeIdx) * 10;
        html += `
          <div class="heatmap-cell heat-${level}"
               style="animation-delay: ${delay}ms"
               title="${days[dayIdx]} • ${times[timeIdx]} — ${levelDescriptions[level]}">
          </div>
        `;
      });
    });

    html += '<div></div>';
    times.forEach((t) => {
      html += `<div class="heatmap-time-label">${t}</div>`;
    });

    html += '</div>';
    container.innerHTML = html;
  },
  
  bindRefreshAndFilterControls() {
    if (this.controlsBound) return;
    this.controlsBound = true;

    const growthSelect = document.getElementById('growthPeriodSelect');
    if (growthSelect) {
      growthSelect.addEventListener('change', (e) => {
        this.renderGrowthTrendChart(e.target.value);
      });
    }

    const insightsSelect = document.getElementById('insightsPeriodSelect');
    if (insightsSelect) {
      insightsSelect.addEventListener('change', (e) => {
        this.renderAudienceInsightsChart(e.target.value);
      });
    }

    const platformSelect = document.getElementById('platformPeriodSelect');
    if (platformSelect) {
      platformSelect.addEventListener('change', (e) => {
        this.renderPlatformTable(e.target.value);
      });
    }

    const heatmapSelect = document.getElementById('heatmapPeriodSelect');
    if (heatmapSelect) {
      heatmapSelect.addEventListener('change', (e) => {
        this.renderHeatmap(e.target.value);
      });
    }

    
    const refreshSentimentBtn = document.getElementById('btnSentimentRefresh');
    if (refreshSentimentBtn) {
      refreshSentimentBtn.addEventListener('click', () => {
        const icon = refreshSentimentBtn.querySelector('i');
        if (icon) {
          icon.style.transition = 'transform 0.55s ease';
          icon.style.transform = 'rotate(360deg)';
          setTimeout(() => {
            icon.style.transition = 'none';
            icon.style.transform = 'rotate(0deg)';
          }, 580);
        }

        this.renderSentimentDonutChart();
        if (typeof OrionNav !== 'undefined' && typeof OrionNav.showToast === 'function') {
          OrionNav.showToast(
            this.isEn()
              ? 'Customer review chart updated from latest data.'
              : 'Grafik ulasan pelanggan diperbarui dari data terkini.'
          );
        }
      });
    }

    
    document.addEventListener(
      'pointerdown',
      (e) => {
        const canvas = document.getElementById('growthTrendChart');
        const card = document.getElementById('growthFloatingCard');

        if (card && card.contains(e.target)) return;

        if (canvas && e.target === canvas && this.growthChart) {
          const hitBars = this.growthChart.getElementsAtEventForMode(
            e,
            'nearest',
            { intersect: true },
            true
          );
          if (hitBars.length > 0) {
            this.selectGrowthBar(hitBars[0].index);
            return;
          }
        }

        this.resetGrowthSelection();
      },
      true
    );
  },

  
  bindLiveDataSync() {
    if (this.syncBound) return;
    this.syncBound = true;

    const originalSetItem = localStorage.setItem.bind(localStorage);
    let syncTimer = null;

    localStorage.setItem = (key, value) => {
      originalSetItem(key, value);
      clearTimeout(syncTimer);
      syncTimer = setTimeout(() => {
        this.syncAllWithStoreData(false);
      }, 90);
    };

    window.addEventListener('storage', () => {
      this.syncAllWithStoreData(false);
    });

    document.querySelectorAll('[data-nav="dashboard"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setTimeout(() => this.syncAllWithStoreData(false), 60);
      });
    });

    document.addEventListener('click', (e) => {
      if (e.target.closest('.lang-option')) {
        setTimeout(() => this.syncAllWithStoreData(false), 20);
      }
    });
  }
};