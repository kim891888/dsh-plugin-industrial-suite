    // =====================================================================
    // Sales orders
    // =====================================================================
    function SalesPage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const now = Date.now();
      const orders = state.salesOrders || [];
      const counts = { all: orders.length };
      for (const s of SO_STATUSES) counts[s] = analytics.soCounts[s] || 0;
      const options = [{ value: 'all', label: t('common.all'), count: counts.all }, ...SO_STATUSES.map((s) => ({ value: s, label: t(`soStatus.${s}`), count: counts[s] }))];
      const kw = search.trim().toLowerCase();
      const rows = orders
        .filter((o) => status === 'all' || o.status === status)
        .filter((o) => !kw || `${o.no} ${customerName(state, o.customerId)} ${o.note || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => b.createdAt - a.createdAt);
      const activeCount = (counts.confirmed || 0) + (counts.in_production || 0);
      const columns = [
        { key: 'no', label: t('sales.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'customer', label: t('sales.col.customer'), render: (o) => h('div', { className: 'is-cell-title' }, customerName(state, o.customerId)) },
        { key: 'delivery', label: t('sales.col.delivery'), render: (o) => {
          const late = o.deliveryDate < now && !['completed', 'cancelled'].includes(o.status);
          return h('div', { className: 'is-inline-value' },
            h('span', null, formatDate(o.deliveryDate, locale)),
            late ? h('span', { className: 'is-text-danger is-small' }, t('sales.overdue')) : null);
        } },
        { key: 'amount', label: t('sales.col.amount'), align: 'right', render: (o) => h('strong', null, formatMoney(salesOrderAmount(o), locale)) },
        { key: 'progress', label: t('sales.col.progress'), render: (o) => {
          const pct = salesOrderFulfilled(o);
          return h('div', { className: 'is-progress-cell' },
            h(ProgressBar, { value: pct, tone: pct >= 100 ? 'success' : 'accent', label: o.no }),
            h('span', { className: 'is-cell-sub' }, `${round(pct, 0)}%`));
        } },
        { key: 'status', label: t('sales.col.status'), render: (o) => h(SoStatusPill, { status: o.status, t }) },
        { key: 'action', label: '', align: 'right', width: '34px', render: (o) => h(Button, {
          variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'),
          onClick: (event) => { event.stopPropagation(); openModal({ type: 'salesDetail', id: o.id }); },
        }) },

      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('sales.kpi.total'), value: formatNumber(orders.length, locale), hint: t('sales.kpi.totalHint', { n: counts.completed || 0 }), icon: 'sales', tone: 'accent' }),
          h(Kpi, { label: t('sales.kpi.draft'), value: formatNumber(counts.draft || 0, locale), hint: t('sales.kpi.draftHint'), icon: 'file', tone: 'warn' }),
          h(Kpi, { label: t('sales.kpi.active'), value: formatNumber(activeCount, locale), hint: t('sales.kpi.activeHint', { a: counts.confirmed || 0, b: counts.in_production || 0 }), icon: 'clock', tone: 'accent' }),
          h(Kpi, { label: t('sales.kpi.month'), value: formatMoney(analytics.revenue, locale), hint: t('sales.kpi.monthHint', { n: analytics.monthShipmentCount }), icon: 'cost', tone: 'success' })),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('sales.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' }, h(Button, {
            variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'salesOrder' }),
          }, t('sales.create')))),
        h('div', { className: 'is-filter-row' }, h(Segmented, { value: status, options, onChange: setStatus, ariaLabel: t('sales.col.status') })),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'salesDetail', id: o.id }),
            emptyText: t('sales.empty'), minWidth: 660, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: orders.length, t }),
          })));
    }
