    // =====================================================================
    // Purchase orders
    // =====================================================================
    function PurchasePage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const orders = state.purchaseOrders || [];
      const kw = search.trim().toLowerCase();
      const rows = orders
        .filter((o) => status === 'all' || (status === 'receiving' ? ['ordered', 'partial'].includes(o.status) : o.status === status))
        .filter((o) => !kw || `${o.no} ${supplierName(state, o.supplierId)} ${o.note || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => b.createdAt - a.createdAt);
      const columns = [
        { key: 'no', label: t('purchase.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'supplier', label: t('purchase.col.supplier'), render: (o) => h('div', { className: 'is-cell-title' }, supplierName(state, o.supplierId)) },
        { key: 'expected', label: t('purchase.col.expected'), render: (o) => {
          const late = o.expectedDate < Date.now() && ['ordered', 'partial'].includes(o.status);
          return h('div', { className: 'is-inline-value' },
            h('span', null, formatDate(o.expectedDate, locale)),
            late ? h('span', { className: 'is-text-danger is-small' }, t('purchase.overdue')) : null);
        } },
        { key: 'amount', label: t('purchase.col.amount'), align: 'right', render: (o) => h('strong', null, formatMoney(purchaseOrderAmount(o), locale)) },
        { key: 'progress', label: t('purchase.col.progress'), render: (o) => {
          const pct = purchaseOrderProgress(o);
          return h('div', { className: 'is-progress-cell' },
            h(ProgressBar, { value: pct, tone: pct >= 100 ? 'success' : 'accent', label: o.no }),
            h('span', { className: 'is-cell-sub' }, `${round(pct, 0)}%`));
        } },
        { key: 'status', label: t('purchase.col.status'), render: (o) => h(PoStatusPill, { status: o.status, t }) },
        { key: 'action', label: '', align: 'right', width: '34px', render: (o) => h(Button, {
          variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'),
          onClick: (event) => { event.stopPropagation(); openModal({ type: 'purchaseDetail', id: o.id }); },
        }) },

      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('purchase.kpi.draft'), value: formatNumber(analytics.poCounts.draft || 0, locale), hint: t('purchase.kpi.draftHint'), icon: 'file', tone: 'warn' }),
          h(Kpi, { label: t('purchase.kpi.receiving'), value: formatNumber(analytics.pendingReceipts.length, locale), hint: t('purchase.kpi.receivingHint', { value: formatMoney(analytics.pendingReceiptValue, locale, true) }), icon: 'truck', tone: 'accent' }),
          h(Kpi, { label: t('purchase.kpi.monthIn'), value: formatMoney(analytics.purchaseInMonth, locale), hint: t('purchase.kpi.monthInHint'), icon: 'warehouse', tone: 'success' }),
          h(Kpi, { label: t('purchase.kpi.received'), value: formatNumber(analytics.poCounts.received || 0, locale), hint: t('purchase.kpi.receivedHint', { n: (analytics.poCounts.partial || 0) }), icon: 'checkCircle', tone: 'success' })),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('purchase.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' },
            h('select', { className: 'is-select', value: status, onChange: (event) => setStatus(event.target.value), 'aria-label': t('purchase.col.status') },
              h('option', { value: 'all' }, t('common.allStatus')),
              h('option', { value: 'receiving' }, t('purchase.kpi.receiving')),
              PO_STATUSES.map((s) => h('option', { key: s, value: s }, t(`poStatus.${s}`)))),
            h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'purchaseOrder' }) }, t('purchase.create')))),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'purchaseDetail', id: o.id }),
            emptyText: t('purchase.empty'), minWidth: 660, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: orders.length, t }),
          })));
    }
