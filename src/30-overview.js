    // =====================================================================
    // Shared pills / small presentational helpers
    // =====================================================================
    function SoStatusPill({ status, t }) { return h(Badge, { tone: soTone(status) }, t(`soStatus.${status}`)); }
    function MoStatusPill({ status, t }) { return h(Badge, { tone: moTone(status) }, t(`moStatus.${status}`)); }
    function PoStatusPill({ status, t }) { return h(Badge, { tone: poTone(status) }, t(`poStatus.${status}`)); }
    function QcStatusPill({ status, t }) { return h(Badge, { tone: qcTone(status) }, t(`qcStatus.${status}`)); }
    function AssetStatusPill({ status, t }) { return h(Badge, { tone: assetTone(status) }, t(`assetStatus.${status}`)); }
    function MaintStatusPill({ status, t }) { return h(Badge, { tone: maintTone(status) }, t(`maintStatus.${status}`)); }
    function StockStatusPill({ item, t }) {
      const status = stockStatus(item);
      return h(Badge, { tone: stockTone(status) }, t(`stockStatus.${status}`));
    }
    function RiskPill({ risk, t }) { return h(Badge, { tone: riskTone(risk) }, t(`risk.${risk}`)); }
    function TableFoot({ shown, total, t }) {
      if (shown === undefined || total === undefined) return null;
      return h('div', { className: 'is-table-foot' },
        h('span', null, shown === total ? t('table.count', { n: total }) : t('table.filtered', { shown, total })));
    }
    function activityText(entry, t) {
      try { return t(entry.code, entry.data || {}); } catch (error) { return entry.code; }
    }
    function customerName(state, id) { const c = findIn(state.customers, id); return c ? c.name : '—'; }
    function supplierName(state, id) { const s = findIn(state.suppliers, id); return s ? s.name : '—'; }
    function workCenterName(state, id) { const w = findIn(state.workCenters, id); return w ? w.name : '—'; }
    function itemLabel(state, id) {
      const item = findItem(state, id);
      return item ? `${item.code} · ${item.name}` : id;
    }
    function inspectionSource(state, insp) {
      if (insp.type === 'IQC') {
        const po = findIn(state.purchaseOrders, insp.refId);
        return po ? po.no : (insp.refType === 'manual' ? '' : insp.refId || '');
      }
      if (insp.type === 'FQC') {
        const mo = findIn(state.productionOrders, insp.refId);
        return mo ? mo.no : insp.refId || '';
      }
      return '';
    }

    function TrendBars({ data, t, locale }) {
      const max = Math.max(1, ...data.map((d) => d.revenue || 0));
      return h('div', { className: 'is-trends' }, data.map((d) => h('div', {
        key: d.at, className: 'is-trend-col',
        title: `${formatMonthShort(d.at, locale)} · ${t('dash.revenue')} ${formatMoney(d.revenue, locale)} · ${t('dash.profit')} ${formatMoney(d.profit, locale)}`,
      },
      h('div', { className: 'is-trend-bars' },
        h('span', { className: 'is-trend-bar is-trend-revenue', style: { height: `${Math.max(3, ((d.revenue || 0) / max) * 100)}%` } }),
        h('span', { className: 'is-trend-bar is-trend-profit', style: { height: `${Math.max(2, (Math.max(0, d.profit || 0) / max) * 100)}%` } })),
      h('div', { className: 'is-trend-value' }, formatMoney(d.revenue, locale, true)),
      h('div', { className: 'is-trend-label' }, formatMonthShort(d.at, locale)))));
    }

    // =====================================================================
    // Overview
    // =====================================================================
    function Dashboard({ state, analytics, t, locale, navigate, openModal }) {
      const now = Date.now();
      const marginHint = analytics.marginPct !== null ? t('dash.marginHint', { pct: formatPct(analytics.marginPct) }) : t('dash.noShipments');
      const tasks = [];
      const addTask = (count, key, page, tone, params) => { if (count > 0) tasks.push({ count, key, page, tone, params: params || {} }); };
      addTask(analytics.soCounts.draft || 0, 'soDraft', 'sales', 'warn', { status: 'draft' });
      addTask(analytics.soCounts.confirmed || 0, 'soConfirmed', 'sales', 'accent', { status: 'confirmed' });
      addTask(analytics.prodCounts.planned || 0, 'moPlanned', 'production', 'warn', { status: 'planned' });
      addTask(analytics.prodCounts.released || 0, 'moReleased', 'production', 'accent', { status: 'released' });
      addTask(analytics.pendingQc, 'qcPending', 'quality', 'warn', { status: 'pending' });
      addTask(analytics.poCounts.draft || 0, 'poDraft', 'purchase', 'warn', { status: 'draft' });
      addTask(analytics.pendingReceipts.length, 'poReceiving', 'purchase', 'accent', { status: 'receiving' });
      addTask(analytics.lowStockItems.length, 'lowStock', 'inventory', 'warn', { onlyLow: true });
      addTask(analytics.shortages.length, 'shortage', 'production', 'danger', { shortage: true });
      addTask(analytics.riskCounts.high || 0, 'equipHigh', 'equipment', 'danger', { tab: 'predictive' });
      addTask(analytics.openMaint.length, 'maintOpen', 'equipment', 'accent', { tab: 'maintenance' });

      const activeProd = analytics.productionOrders
        .filter((o) => ['released', 'in_progress', 'pending_qc'].includes(o.status))
        .sort((a, b) => ['in_progress', 'pending_qc', 'released'].indexOf(a.status) - ['in_progress', 'pending_qc', 'released'].indexOf(b.status))
        .slice(0, 5);
      const recent = analytics.activity.slice(0, 7);
      const passTone = analytics.passRate === null ? 'neutral' : analytics.passRate >= 95 ? 'success' : analytics.passRate >= 90 ? 'warn' : 'danger';
      const healthTone = analytics.avgHealth === null ? 'neutral' : analytics.avgHealth >= 85 ? 'success' : analytics.avgHealth >= 70 ? 'warn' : 'danger';

      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('dash.kpi.revenue'), value: formatMoney(analytics.revenue, locale), hint: marginHint, icon: 'cost', tone: 'accent' }),
          h(Kpi, { label: t('dash.kpi.openOrders'), value: formatMoney(analytics.openOrderValue, locale), hint: t('dash.kpi.openOrdersHint', { n: analytics.openOrderCount }), icon: 'sales', tone: 'accent' }),
          h(Kpi, { label: t('dash.kpi.inventory'), value: formatMoney(analytics.inventoryValue, locale), hint: t('dash.kpi.inventoryHint', { n: analytics.lowStockItems.length }), icon: 'warehouse', tone: analytics.lowStockItems.length ? 'warn' : 'accent' }),
          h(Kpi, { label: t('dash.kpi.wip'), value: formatMoney(analytics.wipCost, locale), hint: t('dash.kpi.wipHint', { n: analytics.wipOrders.length }), icon: 'production', tone: 'warn' })),
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('dash.kpi.profit'), value: formatMoney(analytics.profit, locale), hint: marginHint, icon: 'chart', tone: analytics.profit >= 0 ? 'success' : 'danger' }),
          h(Kpi, { label: t('dash.kpi.passRate'), value: formatPct(analytics.passRate), hint: t('dash.kpi.passRateHint', { n: analytics.inspectedMonth.length }), icon: 'quality', tone: passTone }),
          h(Kpi, { label: t('dash.kpi.health'), value: analytics.avgHealth === null ? '—' : String(analytics.avgHealth), hint: t('dash.kpi.healthHint', { n: analytics.riskCounts.high || 0 }), icon: 'cpu', tone: healthTone }),
          h(Kpi, { label: t('dash.kpi.completed'), value: formatNumber(analytics.completedQty, locale), hint: t('dash.kpi.completedHint', { value: formatMoney(analytics.completedValue, locale, true) }), icon: 'checkCircle', tone: 'success' })),
        h('div', { className: 'is-grid' },
          h('div', { className: 'is-stack' },
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.trendTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.trendSub'))),
                h('div', { className: 'is-card-action' },
                  h('div', { className: 'is-inline-badges' },
                    h(Badge, { tone: 'accent', icon: 'circle' }, t('dash.revenue')),
                    h(Badge, { tone: 'success', icon: 'circle' }, t('dash.profit'))))),
              h('div', { className: 'is-card-body' }, h(TrendBars, { data: analytics.trend, t, locale }))),
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.activeTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.activeSub'))),
                h('div', { className: 'is-card-action' },
                  h(Button, { variant: 'subtle', size: 'sm', iconAfter: 'arrowRight', onClick: () => navigate('production') }, t('common.viewAll')))),
              activeProd.length
                ? h('div', { className: 'is-card-body is-list' }, activeProd.map((mo) => {
                  const product = findItem(state, mo.productId);
                  return h('button', {
                    key: mo.id, type: 'button', className: 'is-list-row', onClick: () => openModal({ type: 'productionDetail', id: mo.id }),
                  },
                  h('div', { className: 'is-list-main' },
                    h('div', { className: 'is-list-title' }, `${mo.no} · ${product ? product.name : mo.productId}`),
                    h('div', { className: 'is-list-sub' }, t('dash.activeMeta', { qty: mo.qty, due: formatDate(mo.dueDate, locale) }))),
                  h('div', { className: 'is-list-progress' }, h(ProgressBar, { value: productionProgress(mo), tone: moTone(mo.status) === 'success' ? 'success' : 'accent', label: mo.no })),
                  h(MoStatusPill, { status: mo.status, t }));
                }))
                : h('div', { className: 'is-card-body' }, h(EmptyState, { icon: 'checkCircle', title: t('dash.noActive') })))),
          h('div', { className: 'is-stack' },
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.tasksTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.tasksSub'))),
                tasks.length ? h('div', { className: 'is-card-action' }, h(Badge, { tone: 'warn' }, String(tasks.reduce((sum, task) => sum + task.count, 0)))) : null),
              tasks.length
                ? h('div', { className: 'is-card-body is-task-list' }, tasks.map((task) => h('button', {
                  key: task.key, type: 'button', className: 'is-task-row', onClick: () => navigate(task.page, task.params),
                },
                h('span', { className: `is-task-dot is-text-${task.tone}` }),
                h('span', { className: 'is-task-text' }, t(`task.${task.key}`, { n: task.count })),
                h(Badge, { tone: task.tone }, String(task.count)),
                h(Icon, { name: 'arrowRight', size: 14 }))))
                : h('div', { className: 'is-card-body' }, h(EmptyState, { icon: 'checkCircle', title: t('task.none') }))),
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.activityTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.activitySub')))),
              recent.length
                ? h('div', { className: 'is-card-body is-activity' }, recent.map((entry) => h('div', { key: entry.id, className: 'is-activity-item' },
                  h('span', { className: 'is-activity-dot' }),
                  h('div', { className: 'is-activity-copy' },
                    h('div', { className: 'is-activity-text' }, activityText(entry, t)),
                    h('div', { className: 'is-activity-time' }, relativeTime(entry.at, now, t, locale))))))
                : h('div', { className: 'is-card-body' }, h(EmptyState, { title: t('dash.noActivity') }))))));
    }
