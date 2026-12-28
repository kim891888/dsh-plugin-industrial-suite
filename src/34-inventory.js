    // =====================================================================
    // Inventory ledger & stock movements
    // =====================================================================
    function InventoryPage({ state, analytics, t, locale, openModal, params }) {
      const [tab, setTab] = useState('stock');
      const [search, setSearch] = useState('');
      const [category, setCategory] = useState('all');
      const [onlyLow, setOnlyLow] = useState(!!(params && params.onlyLow));
      const [moveItem, setMoveItem] = useState('all');
      const [moveType, setMoveType] = useState('all');
      const items = state.items || [];
      const kw = search.trim().toLowerCase();
      const stockRows = items
        .filter((it) => category === 'all' || it.category === category)
        .filter((it) => !onlyLow || stockStatus(it) !== 'ok')
        .filter((it) => !kw || `${it.code} ${it.name} ${it.spec || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => a.code.localeCompare(b.code));
      const moves = (state.stockMoves || [])
        .filter((m) => moveItem === 'all' || m.itemId === moveItem)
        .filter((m) => moveType === 'all' || m.type === moveType)
        .slice(0, 120);
      const catOptions = [{ value: 'all', label: t('common.allCategory') }, ...ITEM_CATEGORIES.map((c) => ({ value: c, label: t(`itemCategory.${c}`) }))];
      const stockColumns = [
        { key: 'code', label: t('inventory.col.code'), render: (it) => h('div', null,
          h('div', { className: 'is-cell-title is-mono' }, it.code),
          h('div', { className: 'is-cell-sub' }, it.name + (it.spec ? ` · ${it.spec}` : ''))) },
        { key: 'category', label: t('inventory.col.category'), render: (it) => h(Badge, { tone: categoryTone(it.category) }, t(`itemCategory.${it.category}`)) },
        { key: 'stock', label: t('inventory.col.stock'), align: 'right', render: (it) => h('div', null,
          h('strong', null, formatNumber(it.stock, locale, 3)), h('span', { className: 'is-cell-sub' }, ` ${it.unit}`)) },
        { key: 'safety', label: t('inventory.col.safety'), align: 'right', render: (it) => formatNumber(it.safetyStock, locale, 2) },
        { key: 'status', label: t('inventory.col.status'), render: (it) => h(StockStatusPill, { item: it, t }) },
        { key: 'value', label: t('inventory.col.value'), align: 'right', render: (it) => h('div', null,
          h('strong', null, formatMoney(it.stock * it.avgCost, locale)),
          h('span', { className: 'is-cell-sub' }, `${t('inventory.col.avgCost')} ${formatMoney(it.avgCost, locale)}`)) },
        { key: 'action', label: '', align: 'right', width: '68px', render: (it) => h('div', { className: 'is-row-actions' },
          h(Button, { variant: 'subtle', size: 'sm', icon: 'activity', ariaLabel: t('inventory.moves'), title: t('inventory.moves'), onClick: (event) => { event.stopPropagation(); setTab('moves'); setMoveItem(it.id); setSearch(''); } }),
          h(Button, { variant: 'subtle', size: 'sm', icon: 'edit', ariaLabel: t('inventory.adjust'), title: t('inventory.adjust'), onClick: (event) => { event.stopPropagation(); openModal({ type: 'adjustStock', itemId: it.id }); } })) },
      ];
      const moveColumns = [
        { key: 'at', label: t('inventory.col.time'), render: (m) => formatDateTime(m.at, locale) },
        { key: 'item', label: t('inventory.col.item'), render: (m) => h('div', { className: 'is-cell-title' }, itemLabel(state, m.itemId)) },
        { key: 'type', label: t('inventory.col.type'), render: (m) => h(Badge, { tone: moveTone(m.type) }, t(`moveType.${m.type}`)) },
        { key: 'qty', label: t('inventory.col.qty'), align: 'right', render: (m) => h('strong', { className: m.qty >= 0 ? 'is-text-success' : 'is-text-warn' }, `${m.qty >= 0 ? '+' : ''}${formatNumber(m.qty, locale, 3)}`) },
        { key: 'balance', label: t('inventory.col.balance'), align: 'right', render: (m) => formatNumber(m.balanceAfter, locale, 3) },
        { key: 'amount', label: t('inventory.col.amount'), align: 'right', render: (m) => formatMoney(m.amount, locale) },
        { key: 'ref', label: t('inventory.col.ref'), render: (m) => h('div', null,
          h('div', { className: 'is-cell-title' }, m.note || m.refId || '—'),
          h('div', { className: 'is-cell-sub' }, formatDate(m.at, locale))) },
      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('inventory.kpi.count'), value: formatNumber(items.length, locale), hint: t('inventory.kpi.countHint', { n: items.filter((it) => it.active !== false).length }), icon: 'warehouse', tone: 'accent' }),
          h(Kpi, { label: t('inventory.kpi.value'), value: formatMoney(analytics.inventoryValue, locale), hint: t('inventory.kpi.valueHint'), icon: 'cost', tone: 'accent' }),
          h(Kpi, { label: t('inventory.kpi.low'), value: formatNumber(analytics.lowStockItems.length, locale), hint: t('inventory.kpi.lowHint', { n: analytics.outItems.length }), icon: 'alert', tone: analytics.lowStockItems.length ? 'warn' : 'success' }),
          h(Kpi, { label: t('inventory.kpi.monthIn'), value: formatMoney(analytics.purchaseInMonth, locale), hint: t('inventory.kpi.monthInHint'), icon: 'inbound', tone: 'success' })),
        h('div', { className: 'is-toolbar' },
          h(Segmented, {
            value: tab, onChange: setTab, ariaLabel: t('inventory.tab.label'),
            options: [{ value: 'stock', label: t('inventory.tab.stock'), count: items.length }, { value: 'moves', label: t('inventory.tab.moves'), count: state.stockMoves ? state.stockMoves.length : 0 }],
          }),
          h('div', { className: 'is-toolbar-end' }, h(Button, { variant: 'ghost', size: 'sm', icon: 'rotate', onClick: () => openModal({ type: 'adjustStock' }) }, t('inventory.adjust')))),
        tab === 'stock'
          ? h(React.Fragment, null,
            h('div', { className: 'is-toolbar' },
              h(SearchInput, { value: search, onChange: setSearch, placeholder: t('inventory.search'), clearAriaLabel: t('common.clearSearch') }),
              h('div', { className: 'is-toolbar-end' },
                h('select', { className: 'is-select', value: category, onChange: (event) => setCategory(event.target.value), 'aria-label': t('inventory.col.category') },
                  catOptions.map((o) => h('option', { key: o.value, value: o.value }, o.label))),
                h(Button, {
                  variant: onlyLow ? 'primary' : 'secondary', size: 'sm', icon: 'alert', onClick: () => setOnlyLow((v) => !v),
                }, t('inventory.onlyLow', { n: analytics.lowStockItems.length + analytics.outItems.filter((it) => !analytics.lowStockItems.includes(it)).length })))),
            h('section', { className: 'is-table-card' },
              h(DataTable, {
                columns: stockColumns, rows: stockRows, rowKey: (it) => it.id, emptyText: t('inventory.emptyStock'), minWidth: 640, className: 'is-table-compact',
                footer: h(TableFoot, { shown: stockRows.length, total: items.length, t }),
              })))
          : h(React.Fragment, null,
            h('div', { className: 'is-toolbar' },
              h('select', { className: 'is-select', value: moveItem, onChange: (event) => setMoveItem(event.target.value), 'aria-label': t('inventory.col.item') },
                h('option', { value: 'all' }, t('inventory.allItems')),
                items.map((it) => h('option', { key: it.id, value: it.id }, `${it.code} · ${it.name}`))),
              h('select', { className: 'is-select', value: moveType, onChange: (event) => setMoveType(event.target.value), 'aria-label': t('inventory.col.type') },
                h('option', { value: 'all' }, t('common.allType')),
                MOVE_TYPES.map((type) => h('option', { key: type, value: type }, t(`moveType.${type}`)))),
              h('div', { className: 'is-toolbar-end' },
                h(Button, { variant: 'ghost', size: 'sm', icon: 'x', onClick: () => { setMoveItem('all'); setMoveType('all'); } }, t('inventory.clearFilter')))),
            h('section', { className: 'is-table-card' },
              h(DataTable, { columns: moveColumns, rows: moves, rowKey: (m) => m.id, emptyText: t('inventory.emptyMoves'), minWidth: 760, className: 'is-table-compact' }))));
    }
