    // =====================================================================
    // Production orders
    // =====================================================================
    function ProductionPage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const orders = state.productionOrders || [];
      const kw = search.trim().toLowerCase();
      const rows = orders
        .filter((o) => status === 'all' || o.status === status)
        .filter((o) => {
          if (!kw) return true;
          const product = findItem(state, o.productId);
          return `${o.no} ${product ? product.code : ''} ${product ? product.name : ''}`.toLowerCase().includes(kw);
        })
        .sort((a, b) => b.createdAt - a.createdAt);
      const produced = orders.filter((o) => ['planned', 'released', 'in_progress', 'pending_qc'].includes(o.status));
      const shortageByItem = new Map();
      for (const gap of analytics.shortages) {
        const prev = shortageByItem.get(gap.itemId) || { itemId: gap.itemId, short: 0, orders: new Set() };
        prev.short = qtyRound(prev.short + gap.short);
        prev.orders.add(gap.no);
        shortageByItem.set(gap.itemId, prev);
      }
      const shortageList = Array.from(shortageByItem.values());
      const columns = [
        { key: 'no', label: t('production.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'product', label: t('production.col.product'), render: (o) => {
          const product = findItem(state, o.productId);
          return h('div', null,
            h('div', { className: 'is-cell-title' }, product ? product.name : o.productId),
            h('div', { className: 'is-cell-sub' }, `${product ? product.code : ''}${o.sourceType === 'sales' ? ` · ${t('production.sourceSales')}` : ` · ${t('production.sourceStock')}`}`));
        } },
        { key: 'qty', label: t('production.col.qty'), align: 'right', render: (o) => h('div', null, h('strong', null, formatNumber(o.qty, locale, 3)), h('span', { className: 'is-cell-sub' }, ` ${(findItem(state, o.productId) || {}).unit || ''}`)) },
        { key: 'progress', label: t('production.col.reported'), render: (o) => {
          const pct = productionProgress(o);
          return h('div', { className: 'is-progress-cell' },
            h(ProgressBar, { value: pct, tone: o.status === 'completed' ? 'success' : 'accent', label: o.no }),
            h('span', { className: 'is-cell-sub' }, t('production.reportedMeta', { good: formatNumber(o.goodQty || 0, locale, 2), scrap: formatNumber(o.scrapQty || 0, locale, 2) })));
        } },
        { key: 'due', label: t('production.col.due'), render: (o) => {
          const late = o.dueDate < Date.now() && !['completed', 'cancelled'].includes(o.status);
          return h('div', { className: 'is-inline-value' },
            h('span', null, formatDate(o.dueDate, locale)),
            late ? h('span', { className: 'is-text-danger is-small' }, t('production.overdue')) : null);
        } },
        { key: 'status', label: t('production.col.status'), render: (o) => h(MoStatusPill, { status: o.status, t }) },
        { key: 'action', label: '', align: 'right', width: '34px', render: (o) => h(Button, {
          variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'),
          onClick: (event) => { event.stopPropagation(); openModal({ type: 'productionDetail', id: o.id }); },
        }) },

      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('production.kpi.planned'), value: formatNumber((analytics.prodCounts.planned || 0) + (analytics.prodCounts.released || 0), locale), hint: t('production.kpi.plannedHint', { n: analytics.prodCounts.released || 0 }), icon: 'clipboard', tone: 'accent' }),
          h(Kpi, { label: t('production.kpi.active'), value: formatNumber(analytics.prodCounts.in_progress || 0, locale), hint: t('production.kpi.activeHint'), icon: 'production', tone: 'warn' }),
          h(Kpi, { label: t('production.kpi.pendingQc'), value: formatNumber(analytics.prodCounts.pending_qc || 0, locale), hint: t('production.kpi.pendingQcHint'), icon: 'quality', tone: 'warn' }),
          h(Kpi, { label: t('production.kpi.completed'), value: formatNumber(analytics.completedQty, locale, 2), hint: t('production.kpi.completedHint', { value: formatMoney(analytics.completedValue, locale, true) }), icon: 'checkCircle', tone: 'success' })),
        shortageList.length
          ? h('div', { className: 'is-alert-box is-alert-warn', role: 'note' },
            h(Icon, { name: 'alert', size: 17 }),
            h('div', { className: 'is-flex-grow' },
              h('div', { className: 'is-alert-title' }, t('production.shortageTitle', { n: shortageList.length })),
              h('div', { className: 'is-inline-badges is-wrap' }, shortageList.map((gap) => {
                const item = findItem(state, gap.itemId);
                return h('span', { key: gap.itemId, className: 'is-pill is-tone-danger' },
                  `${item ? item.code : gap.itemId} · ${t('production.shortageQty', { qty: formatNumber(gap.short, locale, 2), unit: item ? item.unit : '' })}`);
              }))))
          : null,
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('production.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' },
            h('select', { className: 'is-select', value: status, onChange: (event) => setStatus(event.target.value), 'aria-label': t('production.col.status') },
              h('option', { value: 'all' }, t('common.allStatus')),
              MO_STATUSES.map((s) => h('option', { key: s, value: s }, t(`moStatus.${s}`)))),
            h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'productionOrder' }) }, t('production.create')))),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'productionDetail', id: o.id }),
            emptyText: t('production.empty'), minWidth: 700, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: orders.length, t }),
          })));
    }
