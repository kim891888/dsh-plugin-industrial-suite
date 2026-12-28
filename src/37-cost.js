    // =====================================================================
    // Cost accounting
    // =====================================================================
    function CostPage({ state, analytics, t, locale, openModal }) {
      const production = (state.productionOrders || []).filter((o) => o.status !== 'cancelled').sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const shipmentByOrder = new Map();
      for (const shipment of state.shipments || []) {
        const prev = shipmentByOrder.get(shipment.salesOrderId) || { revenue: 0, cogs: 0, shipments: 0 };
        prev.revenue += shipment.revenue || 0; prev.cogs += shipment.cogs || 0; prev.shipments += 1;
        shipmentByOrder.set(shipment.salesOrderId, prev);
      }
      const salesRows = (state.salesOrders || [])
        .filter((o) => shipmentByOrder.has(o.id))
        .sort((a, b) => b.orderDate - a.orderDate);
      const prodColumns = [
        { key: 'no', label: t('cost.col.no'), render: (o) => h('div', null,
          h('div', { className: 'is-mono is-cell-title' }, o.no),
          h('div', { className: 'is-cell-sub' }, h(MoStatusPill, { status: o.status, t }))) },
        { key: 'product', label: t('cost.col.product'), render: (o) => { const p = findItem(state, o.productId); return h('div', null, h('div', { className: 'is-cell-title' }, p ? p.name : o.productId), h('div', { className: 'is-cell-sub' }, p ? p.code : '')); } },
        { key: 'qty', label: t('cost.col.qty'), align: 'right', render: (o) => `${formatNumber(o.qty, locale, 2)} / ${formatNumber(o.goodQty || 0, locale, 2)}` },
        { key: 'material', label: t('cost.col.material'), align: 'right', render: (o) => formatMoney(o.materialCost || 0, locale) },
        { key: 'labor', label: t('cost.col.labor'), align: 'right', render: (o) => formatMoney(o.laborCost || 0, locale) },
        { key: 'overhead', label: t('cost.col.overhead'), align: 'right', render: (o) => formatMoney(o.overheadCost || 0, locale) },
        { key: 'total', label: t('cost.col.total'), align: 'right', render: (o) => h('strong', null, formatMoney(o.totalCost || 0, locale)) },
        { key: 'unit', label: t('cost.col.unit'), align: 'right', render: (o) => (o.unitCost ? formatMoney(o.unitCost, locale) : '—') },
      ];
      const salesColumns = [
        { key: 'no', label: t('cost.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'customer', label: t('cost.col.customer'), render: (o) => customerName(state, o.customerId) },
        { key: 'revenue', label: t('cost.col.revenue'), align: 'right', render: (o) => formatMoney((shipmentByOrder.get(o.id) || {}).revenue || 0, locale) },
        { key: 'cogs', label: t('cost.col.cogs'), align: 'right', render: (o) => formatMoney((shipmentByOrder.get(o.id) || {}).cogs || 0, locale) },
        { key: 'profit', label: t('cost.col.profit'), align: 'right', render: (o) => {
          const row = shipmentByOrder.get(o.id) || { revenue: 0, cogs: 0 };
          const profit = row.revenue - row.cogs;
          return h('strong', { className: profit >= 0 ? 'is-text-success' : 'is-text-danger' }, formatMoney(profit, locale));
        } },
        { key: 'margin', label: t('cost.col.margin'), align: 'right', render: (o) => {
          const row = shipmentByOrder.get(o.id) || { revenue: 0, cogs: 0 };
          return row.revenue > 0 ? formatPct(((row.revenue - row.cogs) / row.revenue) * 100) : '—';
        } },
      ];
      const rate = state.settings ? state.settings.overheadRate : 0;
      const laborRate = state.settings ? state.settings.defaultLaborRate : 0;
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('cost.kpi.inventory'), value: formatMoney(analytics.inventoryValue, locale), hint: t('cost.kpi.inventoryHint'), icon: 'warehouse', tone: 'accent' }),
          h(Kpi, { label: t('cost.kpi.wip'), value: formatMoney(analytics.wipCost, locale), hint: t('cost.kpi.wipHint', { n: analytics.wipOrders.length }), icon: 'production', tone: 'warn' }),
          h(Kpi, { label: t('cost.kpi.completed'), value: formatMoney(analytics.completedValue, locale), hint: t('cost.kpi.completedHint', { n: formatNumber(analytics.completedQty, locale, 2) }), icon: 'checkCircle', tone: 'success' }),
          h(Kpi, { label: t('cost.kpi.cogs'), value: formatMoney(analytics.cogs, locale), hint: t('cost.kpi.cogsHint'), icon: 'sales', tone: 'accent' })),
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('cost.kpi.revenue'), value: formatMoney(analytics.revenue, locale), hint: t('cost.kpi.revenueHint'), icon: 'cost', tone: 'accent' }),
          h(Kpi, { label: t('cost.kpi.profit'), value: formatMoney(analytics.profit, locale), hint: t('cost.kpi.profitHint'), icon: 'chart', tone: analytics.profit >= 0 ? 'success' : 'danger' }),
          h(Kpi, { label: t('cost.kpi.margin'), value: formatPct(analytics.marginPct), hint: t('cost.kpi.marginHint'), icon: 'spark', tone: 'success' }),
          h(Kpi, { label: t('cost.kpi.scrap'), value: formatNumber(analytics.scrapMonth, locale, 2), hint: t('cost.kpi.scrapHint'), icon: 'alert', tone: analytics.scrapMonth > 0 ? 'warn' : 'success' })),
        h('div', { className: 'is-note-box is-note-wide' },
          h(Icon, { name: 'shield', size: 16 }),
          h('div', { className: 'is-flex-grow' },
            h('div', null, t('cost.method', { rate: formatNumber(rate, locale, 2), labor: formatNumber(laborRate, locale) })),
            h('div', { className: 'is-muted-note' }, t('cost.methodHint'))),
          h(Button, { variant: 'secondary', size: 'sm', icon: 'edit', onClick: () => openModal({ type: 'settings' }) }, t('cost.settings'))),
        h('section', { className: 'is-card' },
          h('div', { className: 'is-card-head' },
            h('div', { className: 'is-card-titles' },
              h('h3', { className: 'is-card-title' }, t('cost.prodTitle')),
              h('p', { className: 'is-card-subtitle' }, t('cost.prodSub')))),
          h('div', { className: 'is-card-body is-card-body-flush' },
            h('div', { className: 'is-table-wrap' },
              h(DataTable, { columns: prodColumns, rows: production, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'productionDetail', id: o.id }), emptyText: t('cost.emptyProd'), minWidth: 700, className: 'is-table-compact' })))),
        h('section', { className: 'is-card' },
          h('div', { className: 'is-card-head' },
            h('div', { className: 'is-card-titles' },
              h('h3', { className: 'is-card-title' }, t('cost.salesTitle')),
              h('p', { className: 'is-card-subtitle' }, t('cost.salesSub')))),
          h('div', { className: 'is-card-body is-card-body-flush' },
            h('div', { className: 'is-table-wrap' },
              h(DataTable, { columns: salesColumns, rows: salesRows, rowKey: (o) => o.id, emptyText: t('cost.emptySales'), minWidth: 620, className: 'is-table-compact' })))));
    }
