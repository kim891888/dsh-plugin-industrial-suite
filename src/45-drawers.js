    // =====================================================================
    // Detail drawers (sales, production, purchase, equipment)
    // =====================================================================
    function DrawerSection({ title, children, action }) {
      return h('div', { className: 'is-drawer-section' },
        h('div', { className: 'is-section-title' }, h('span', null, title), action ? h('span', { className: 'is-section-action' }, action) : null),
        children);
    }
    function Metric({ label, value, tone }) {
      return h('div', { className: 'is-metric' },
        h('span', { className: 'is-metric-label' }, label),
        h('strong', { className: `is-metric-value ${tone ? `is-text-${tone}` : ''}`.trim() }, value));
    }

    function SalesDrawer({ state, t, locale, order, onClose, onConfirm, openModal }) {
      const linked = (state.productionOrders || []).filter((mo) => mo.salesOrderId === order.id);
      const shipments = (state.shipments || []).filter((s) => s.salesOrderId === order.id).sort((a, b) => b.at - a.at);
      const cancellable = ['draft', 'confirmed'].includes(order.status) && !linked.some((mo) => mo.status !== 'cancelled') && !(order.lines || []).some((l) => (l.deliveredQty || 0) > 0);
      const shipable = ['confirmed', 'in_production'].includes(order.status) && (order.lines || []).some((l) => (l.qty - (l.deliveredQty || 0)) > 0);
      const lineColumns = [
        { key: 'item', label: t('form.item'), render: (l) => { const item = findItem(state, l.itemId); return h('div', null, h('div', { className: 'is-cell-title' }, item ? item.name : l.itemId), h('div', { className: 'is-cell-sub' }, `${item ? item.code : ''}${item && item.source === 'make' ? ` · ${t('itemSource.make')}` : ''}`)); } },
        { key: 'qty', label: t('sales.col.qty'), align: 'right', render: (l) => formatNumber(l.qty, locale, 2) },
        { key: 'price', label: t('sales.col.price'), align: 'right', render: (l) => formatMoney(l.price, locale) },
        { key: 'amount', label: t('sales.col.amount'), align: 'right', render: (l) => h('strong', null, formatMoney(l.qty * l.price, locale)) },
        { key: 'delivered', label: t('sales.col.delivered'), align: 'right', render: (l) => `${formatNumber(l.deliveredQty || 0, locale, 2)} / ${formatNumber(l.qty, locale, 2)}` },
        { key: 'action', label: '', align: 'right', render: (l) => {
          const remaining = l.qty - (l.deliveredQty || 0) - activeLinkedQty(state, order.id, l.id);
          if (!['confirmed', 'in_production'].includes(order.status) || remaining <= 0) return null;
          return h(Button, { variant: 'subtle', size: 'sm', icon: 'production', onClick: () => openModal({ type: 'planFromSales', orderId: order.id, lineId: l.id }) }, t('sales.drawer.plan'));
        } },
      ];
      return h(Drawer, {
        title: order.no, subtitle: `${customerName(state, order.customerId)} · ${t('sales.drawer.since', { date: formatDate(order.orderDate, locale) })}`,
        icon: 'sales', onClose, closeLabel: t('common.close'),
        footer: h(React.Fragment, null,
          order.status === 'draft' ? h(Button, { variant: 'primary', icon: 'check', onClick: () => onConfirm(order.id) }, t('sales.drawer.confirm')) : null,
          shipable ? h(Button, { variant: 'primary', icon: 'truck', onClick: () => openModal({ type: 'ship', orderId: order.id }) }, t('sales.drawer.ship')) : null,
          cancellable ? h(Button, { variant: 'ghost', icon: 'x', onClick: () => openModal({ type: 'cancelSO', id: order.id }) }, t('sales.drawer.cancel')) : null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.close'))),
      },
      h('div', { className: 'is-drawer-summary is-drawer-summary-row' },
        h(SoStatusPill, { status: order.status, t }),
        h('div', { className: 'is-metric-grid is-metric-grid-4' },
          h(Metric, { label: t('sales.col.amount'), value: formatMoney(salesOrderAmount(order), locale) }),
          h(Metric, { label: t('sales.col.delivery'), value: formatDate(order.deliveryDate, locale) }),
          h(Metric, { label: t('sales.col.delivered'), value: formatPct(salesOrderFulfilled(order)) }),
          h(Metric, { label: t('sales.drawer.remaining'), value: formatNumber((order.lines || []).reduce((sum, l) => sum + (l.qty - (l.deliveredQty || 0)), 0), locale, 2) }))),
      order.note ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'file', size: 15 }), h('span', null, order.note)) : null,
      h(DrawerSection, { title: t('sales.drawer.lines') },
        h('div', { className: 'is-table-wrap' }, h(DataTable, { columns: lineColumns, rows: order.lines || [], rowKey: (l) => l.id, minWidth: 560 }))),
      h(DrawerSection, { title: t('sales.drawer.production') },
        linked.length
          ? h('div', { className: 'is-list' }, linked.map((mo) => {
            const product = findItem(state, mo.productId);
            return h('button', { key: mo.id, type: 'button', className: 'is-list-row', onClick: () => openModal({ type: 'productionDetail', id: mo.id }) },
              h('div', { className: 'is-list-main' },
                h('div', { className: 'is-list-title' }, `${mo.no}${product ? ` · ${product.name}` : ''}`),
                h('div', { className: 'is-list-sub' }, t('sales.drawer.planMeta', { qty: mo.qty, due: formatDate(mo.dueDate, locale) }))),
              h(MoStatusPill, { status: mo.status, t }));
          }))
          : h('div', { className: 'is-muted-note' }, t('sales.drawer.noProduction'))),
      h(DrawerSection, { title: t('sales.drawer.shipments') },
        shipments.length
          ? h('div', { className: 'is-list' }, shipments.map((sh) => h('div', { key: sh.id, className: 'is-list-row is-list-static' },
            h('div', { className: 'is-list-main' },
              h('div', { className: 'is-list-title' }, `${sh.no} · ${formatDateTime(sh.at, locale)}`),
              h('div', { className: 'is-list-sub' }, t('sales.drawer.shipMeta', { revenue: formatMoney(sh.revenue, locale), cogs: formatMoney(sh.cogs, locale) }))),
            h(Badge, { tone: 'success' }, t('sales.drawer.shipped')))))
          : h('div', { className: 'is-muted-note' }, t('sales.drawer.noShipments'))));
    }

    function ProductionDrawer({ state, t, locale, order, onClose, onRelease, onStart, openModal, navigate }) {
      const product = findItem(state, order.productId);
      const salesOrder = order.salesOrderId ? findIn(state.salesOrders, order.salesOrderId) : null;
      const pendingQc = (state.inspections || []).find((i) => i.type === 'FQC' && i.refId === order.id && i.status === 'pending');
      const shortages = computeShortage(state, order);
      const reqRows = (order.requirements || []).map((req) => {
        const item = findItem(state, req.itemId);
        return { id: req.itemId, item, need: req.qty, stock: item ? item.stock : 0 };
      });
      const reqColumns = [
        { key: 'item', label: t('form.item'), render: (r) => h('div', null,
          h('div', { className: 'is-cell-title' }, r.item ? r.item.name : r.id),
          h('div', { className: 'is-cell-sub' }, r.item ? r.item.code : '')) },
        { key: 'need', label: t('production.drawer.need'), align: 'right', render: (r) => `${formatNumber(r.need, locale, 3)} ${r.item ? r.item.unit : ''}` },
        { key: 'stock', label: t('production.drawer.stock'), align: 'right', render: (r) => (order.issued ? h(Badge, { tone: 'success' }, t('production.drawer.issued')) : h('span', { className: r.stock + EPS < r.need ? 'is-text-danger' : '' }, formatNumber(r.stock, locale, 3))) },
      ];
      const repColumns = [
        { key: 'at', label: t('production.drawer.time'), render: (r) => formatDateTime(r.at, locale) },
        { key: 'op', label: t('production.drawer.operation'), render: (r) => r.operationName || t('report.noOperation') },
        { key: 'qty', label: t('production.drawer.reportQty'), align: 'right', render: (r) => formatNumber(r.qty, locale, 2) },
        { key: 'scrap', label: t('report.scrapQty'), align: 'right', render: (r) => formatNumber(r.scrapQty || 0, locale, 2) },
        { key: 'hours', label: t('report.hours'), align: 'right', render: (r) => formatNumber(r.hours, locale, 2) },
        { key: 'labor', label: t('production.drawer.labor'), align: 'right', render: (r) => formatMoney(r.laborCost || 0, locale) },
        { key: 'worker', label: t('report.worker'), render: (r) => r.worker || '—' },
      ];
      const footer = h(React.Fragment, null,
        order.status === 'planned' ? h(Button, { variant: 'primary', icon: 'flag', onClick: () => onRelease(order.id) }, t('production.drawer.release')) : null,
        order.status === 'released' ? h(Button, { variant: 'primary', icon: 'play', onClick: () => onStart(order.id) }, t('production.drawer.start')) : null,
        order.status === 'in_progress' ? h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'report', id: order.id }) }, t('production.drawer.report')) : null,
        order.status === 'in_progress' && (order.goodQty || 0) > 0 ? h(Button, { variant: 'primary', icon: 'check', onClick: () => openModal({ type: 'finishMO', id: order.id }) }, t('production.drawer.finish')) : null,
        order.status === 'in_progress' && (order.goodQty || 0) <= 0 && (order.scrapQty || 0) > 0 ? h(Button, { variant: 'primary', icon: 'x', onClick: () => openModal({ type: 'scrapClose', id: order.id }) }, t('production.drawer.scrapClose')) : null,
        order.status === 'pending_qc' && pendingQc ? h(Button, { variant: 'primary', icon: 'quality', onClick: () => openModal({ type: 'inspect', id: pendingQc.id }) }, t('production.drawer.inspect')) : null,
        order.status === 'pending_qc' ? h(Button, { variant: 'subtle', icon: 'quality', onClick: () => { onClose(); navigate('quality'); } }, t('production.drawer.goQuality')) : null,
        order.status === 'completed' && salesOrder && !['completed', 'cancelled'].includes(salesOrder.status) && (salesOrder.lines || []).some((l) => (l.qty - (l.deliveredQty || 0)) > EPS) ? h(Button, { variant: 'primary', icon: 'truck', onClick: () => openModal({ type: 'salesDetail', id: salesOrder.id }) }, t('production.drawer.ship')) : null,
        ['planned', 'released'].includes(order.status) ? h(Button, { variant: 'ghost', icon: 'x', onClick: () => openModal({ type: 'cancelMO', id: order.id }) }, t('production.drawer.cancel')) : null,
        h(Button, { variant: 'secondary', onClick: onClose }, t('common.close')));
      return h(Drawer, {
        title: order.no, subtitle: `${product ? `${product.code} · ${product.name}` : order.productId}`, icon: 'production',
        onClose, closeLabel: t('common.close'), footer,
      },
      h('div', { className: 'is-drawer-summary is-drawer-summary-row' },
        h(MoStatusPill, { status: order.status, t }),
        h('div', { className: 'is-metric-grid is-metric-grid-4' },
          h(Metric, { label: t('production.drawer.planQty'), value: formatNumber(order.qty, locale, 2) }),
          h(Metric, { label: t('production.drawer.due'), value: formatDate(order.dueDate, locale) }),
          h(Metric, { label: t('production.drawer.good'), value: formatNumber(order.goodQty || 0, locale, 2) }),
          h(Metric, { label: t('production.drawer.scrap'), value: formatNumber(order.scrapQty || 0, locale, 2), tone: (order.scrapQty || 0) > 0 ? 'danger' : undefined }))),
      h('div', { className: 'is-progress-line' }, h(ProgressBar, { value: productionProgress(order), tone: order.status === 'completed' ? 'success' : 'accent', label: order.no })),
      salesOrder ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'sales', size: 15 }),
        h('span', null, t('production.drawer.fromOrder', { no: salesOrder.no, customer: customerName(state, salesOrder.customerId) }))) : null,
      order.note ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'file', size: 15 }), h('span', null, order.note)) : null,
      shortages.length ? h('div', { className: 'is-alert-box is-alert-danger', role: 'note' }, h(Icon, { name: 'alert', size: 16 }),
        h('span', null, t('production.drawer.shortage', { items: shortages.map((s) => `${itemLabel(state, s.itemId)} × ${formatNumber(s.short, locale, 2)}`).join('、') }))) : null,
      h(DrawerSection, { title: t('production.drawer.costs') },
        h('div', { className: 'is-metric-grid is-metric-grid-5' },
          h(Metric, { label: t('cost.col.material'), value: formatMoney(order.materialCost || 0, locale) }),
          h(Metric, { label: t('cost.col.labor'), value: formatMoney(order.laborCost || 0, locale) }),
          h(Metric, { label: t('cost.col.overhead'), value: formatMoney(order.overheadCost || 0, locale) }),
          h(Metric, { label: t('cost.col.total'), value: formatMoney(order.totalCost || 0, locale), tone: 'accent' }),
          h(Metric, { label: t('cost.col.unit'), value: order.unitCost ? formatMoney(order.unitCost, locale) : (order.status === 'completed' && order.goodQty > 0 ? formatMoney(order.totalCost / order.goodQty, locale) : '—') }))),
      h(DrawerSection, { title: t('production.drawer.requirements'), action: order.issued ? h(Badge, { tone: 'success' }, t('production.drawer.issued')) : null },
        h('div', { className: 'is-table-wrap' }, h(DataTable, { columns: reqColumns, rows: reqRows, rowKey: (r) => r.id, minWidth: 340 }))),
      h(DrawerSection, { title: t('production.drawer.reports') },
        (order.reports || []).length
          ? h('div', { className: 'is-table-wrap' }, h(DataTable, { columns: repColumns, rows: [...(order.reports || [])].sort((a, b) => b.at - a.at), rowKey: (r) => r.id, minWidth: 560 }))
          : h('div', { className: 'is-muted-note' }, t('production.drawer.noReports'))));
    }

    function PurchaseDrawer({ state, t, locale, order, onClose, onSubmitOrder, openModal }) {
      const linkedQc = (state.inspections || []).filter((i) => i.refType === 'purchase' && i.refId === order.id).sort((a, b) => b.createdAt - a.createdAt);
      const canCancel = ['draft', 'ordered'].includes(order.status) && !(order.lines || []).some((l) => (l.receivedQty || 0) > 0);
      const columns = [
        { key: 'item', label: t('form.item'), render: (l) => { const item = findItem(state, l.itemId); return h('div', null, h('div', { className: 'is-cell-title' }, item ? item.name : l.itemId), h('div', { className: 'is-cell-sub' }, item ? `${item.code} · ${item.unit}` : '')); } },
        { key: 'qty', label: t('purchase.col.qty'), align: 'right', render: (l) => formatNumber(l.qty, locale, 2) },
        { key: 'price', label: t('purchase.col.price'), align: 'right', render: (l) => formatMoney(l.price, locale) },
        { key: 'amount', label: t('purchase.col.amount'), align: 'right', render: (l) => h('strong', null, formatMoney(l.qty * l.price, locale)) },
        { key: 'received', label: t('purchase.drawer.received'), align: 'right', render: (l) => `${formatNumber(l.receivedQty || 0, locale, 2)} / ${formatNumber(l.qty, locale, 2)}` },
      ];
      return h(Drawer, {
        title: order.no, subtitle: supplierName(state, order.supplierId), icon: 'purchase', onClose, closeLabel: t('common.close'),
        footer: h(React.Fragment, null,
          order.status === 'draft' ? h(Button, { variant: 'primary', icon: 'check', onClick: () => onSubmitOrder(order.id) }, t('purchase.drawer.submit')) : null,
          ['ordered', 'partial'].includes(order.status) ? h(Button, { variant: 'primary', icon: 'inbound', onClick: () => openModal({ type: 'receive', orderId: order.id }) }, t('purchase.drawer.receive')) : null,
          canCancel ? h(Button, { variant: 'ghost', icon: 'x', onClick: () => openModal({ type: 'cancelPO', id: order.id }) }, t('purchase.drawer.cancel')) : null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.close'))),
      },
      h('div', { className: 'is-drawer-summary is-drawer-summary-row' },
        h(PoStatusPill, { status: order.status, t }),
        h('div', { className: 'is-metric-grid is-metric-grid-4' },
          h(Metric, { label: t('purchase.col.amount'), value: formatMoney(purchaseOrderAmount(order), locale) }),
          h(Metric, { label: t('purchase.col.expected'), value: formatDate(order.expectedDate, locale) }),
          h(Metric, { label: t('purchase.col.progress'), value: formatPct(purchaseOrderProgress(order)) }),
          h(Metric, { label: t('purchase.drawer.pending'), value: formatNumber((order.lines || []).reduce((sum, l) => sum + (l.qty - (l.receivedQty || 0)), 0), locale, 2) }))),
      order.note ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'file', size: 15 }), h('span', null, order.note)) : null,
      h(DrawerSection, { title: t('purchase.drawer.lines') },
        h('div', { className: 'is-table-wrap' }, h(DataTable, { columns, rows: order.lines || [], rowKey: (l) => l.id, minWidth: 520 }))),
      h(DrawerSection, { title: t('purchase.drawer.inspections') },
        linkedQc.length
          ? h('div', { className: 'is-list' }, linkedQc.map((insp) => h('div', { key: insp.id, className: 'is-list-row is-list-static' },
            h('div', { className: 'is-list-main' },
              h('div', { className: 'is-list-title' }, `${insp.no} · ${itemLabel(state, insp.itemId)}`),
              h('div', { className: 'is-list-sub' }, t('purchase.drawer.qcMeta', { qty: formatNumber(insp.qty, locale, 2), date: formatDateTime(insp.createdAt, locale) }))),
            insp.status === 'pending'
              ? h(Button, { variant: 'primary', size: 'sm', onClick: () => openModal({ type: 'inspect', id: insp.id }) }, t('quality.inspect'))
              : h(QcStatusPill, { status: insp.status, t }))))
          : h('div', { className: 'is-muted-note' }, t('purchase.drawer.noInspections'))));
    }

    function AssetDrawer({ state, t, locale, asset, analysis, onClose, openModal }) {
      const sensors = analyticsSensorsFor(state, asset.id);
      const orders = (state.maintenance || []).filter((o) => o.assetId === asset.id).sort((a, b) => (b.reportedAt || 0) - (a.reportedAt || 0));
      const tone = analysis ? riskTone(analysis.risk) : 'neutral';
      return h(Drawer, {
        title: asset.name, subtitle: `${asset.id} · ${t(`assetCategory.${asset.category}`)} · ${asset.location || '—'}`, icon: 'cpu',
        onClose, closeLabel: t('common.close'),
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', icon: 'pulse', onClick: () => openModal({ type: 'collect', assetId: asset.id }) }, t('equipment.collect')),
          h(Button, { variant: 'primary', icon: 'wrench', onClick: () => openModal({ type: 'maintOrder', assetId: asset.id }) }, t('equipment.createMaint')),
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.close'))),
      },
      analysis ? h(React.Fragment, null,
        h('div', { className: 'is-drawer-summary' },
          h(HealthRing, { value: analysis.health, size: 72, stroke: 6, tone, label: `${t('equipment.health')} ${analysis.health}` }),
          h('div', { className: 'is-drawer-summary-copy' },
            h('div', { className: 'is-inline-badges' }, h(RiskPill, { risk: analysis.risk, t }), h(AssetStatusPill, { status: asset.status, t })),
            h('div', { className: 'is-drawer-failure' }, analysis.failureMode),
            h('div', { className: 'is-drawer-rul' }, `${t('equipment.rul')} · ${rulText(analysis, t)} · ${t('equipment.confidence')} ${analysis.confidence}%`),
            h('div', { className: 'is-drawer-sub' }, analysis.latestAt ? t('equipment.latestSample', { time: formatDateTime(analysis.latestAt, locale) }) : t('equipment.noSensors')))),
        h('div', { className: `is-alert-box is-alert-${tone}`, role: 'note' },
          h(Icon, { name: analysis.risk === 'low' ? 'checkCircle' : 'alert', size: 17 }),
          h('span', null, t(`equipment.alert${analysis.risk === 'high' ? 'High' : analysis.risk === 'medium' ? 'Medium' : 'Low'}`))),
        h(DrawerSection, { title: t('equipment.contributions') },
          h('div', { className: 'is-contrib-list' }, analysis.contributions.map((item) => {
            const itemTone = item.value >= item.alarm ? 'danger' : item.value >= item.warn ? 'warn' : 'success';
            const width = clamp((Math.max(0, item.severity) / 1.3) * 100, 0, 100);
            return h('div', { key: item.type, className: 'is-contrib' },
              h('div', { className: 'is-contrib-top' },
                h('span', { className: 'is-contrib-name' }, t(`sensor.${item.type}`)),
                h('span', { className: `is-contrib-value is-text-${itemTone}` }, `${item.value} ${item.unit}`)),
              h('div', { className: 'is-contrib-bar' }, h('span', { className: `is-text-${itemTone}`, style: { width: `${width}%` } })),
              h('div', { className: 'is-contrib-meta' },
                h('span', null, t('equipment.threshold', { warn: item.warn, alarm: item.alarm, unit: item.unit })),
                h('span', null, t('equipment.contributionValue', { n: Math.round(item.cost) }))));
          }))),
        h(DrawerSection, { title: t('equipment.trends') },
          h('div', { className: 'is-sensor-chart-grid' }, sensors.map((sensor) => {
            const value = latestReading(sensor);
            const itemTone = value >= sensor.alarm ? 'danger' : value >= sensor.warn ? 'warn' : 'success';
            return h('div', { key: sensor.id, className: 'is-sensor-chart' },
              h('div', { className: 'is-sensor-chart-head' },
                h('span', null, t(`sensor.${sensor.type}`)),
                h('strong', { className: `is-text-${itemTone}` }, `${value} ${sensor.unit}`)),
              h(Sparkline, { sensor, height: 52, tone: itemTone }),
              h('div', { className: 'is-sensor-chart-foot' }, h('span', null, t('equipment.threshold', { warn: sensor.warn, alarm: sensor.alarm, unit: sensor.unit }))));
          })))) : null,
      h(DrawerSection, { title: t('equipment.drawer.info') },
        h('div', { className: 'is-info-grid' },
          h('dl', { className: 'is-info-item' }, h('dt', null, t('equipment.col.location')), h('dd', null, asset.location || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.model')), h('dd', null, asset.model || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.owner')), h('dd', null, asset.owner || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.criticality')), h('dd', null, asset.criticality || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.purchaseDate')), h('dd', null, asset.purchaseDate ? formatDate(asset.purchaseDate, locale) : '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.warranty')), h('dd', null, asset.warrantyUntil ? formatDate(asset.warrantyUntil, locale) : '—')))),
      h(DrawerSection, { title: t('equipment.drawer.orders') },
        orders.length
          ? h('div', { className: 'is-list' }, orders.map((o) => h('div', { key: o.id, className: 'is-list-row is-list-static' },
            h('div', { className: 'is-list-main' },
              h('div', { className: 'is-list-title' }, `${o.no} · ${o.title}`),
              h('div', { className: 'is-list-sub' }, `${t(`maintType.${o.type}`)} · ${formatDateTime(o.reportedAt, locale)}`)),
            h(MaintStatusPill, { status: o.status, t }))))
          : h('div', { className: 'is-muted-note' }, t('equipment.drawer.noOrders'))));
    }
    function analyticsSensorsFor(state, assetId) {
      return (state.sensors || []).filter((s) => s.assetId === assetId);
    }
