    // =====================================================================
    // Master data: items, BOMs, customers, suppliers, work centers
    // =====================================================================
    function MasterPage({ state, analytics, t, locale, openModal, onToggleItem }) {
      const [tab, setTab] = useState('items');
      const [search, setSearch] = useState('');
      const [category, setCategory] = useState('all');
      const kw = search.trim().toLowerCase();
      const items = state.items || [];
      const counts = { items: items.length, boms: (state.boms || []).length, customers: (state.customers || []).length, suppliers: (state.suppliers || []).length, workCenters: (state.workCenters || []).length };
      const itemRows = items
        .filter((it) => category === 'all' || it.category === category)
        .filter((it) => !kw || `${it.code} ${it.name} ${it.spec || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => a.code.localeCompare(b.code));
      const itemColumns = [
        { key: 'item', label: t('master.col.code'), render: (it) => h('div', null,
          h('div', { className: 'is-cell-title' }, it.name),
          h('div', { className: 'is-cell-sub is-mono' }, `${it.code}${it.spec ? ` · ${it.spec}` : ''}`)) },
        { key: 'category', label: t('master.col.category'), render: (it) => h('div', { className: 'is-inline-value' },
          h(Badge, { tone: categoryTone(it.category) }, t(`itemCategory.${it.category}`)),
          h('span', { className: 'is-cell-sub' }, t(`itemSource.${it.source}`))) },
        { key: 'unit', label: t('master.col.unit'), render: (it) => it.unit },
        { key: 'stock', label: t('master.col.stock'), align: 'right', render: (it) => formatNumber(it.stock, locale, 3) },
        { key: 'avgCost', label: t('master.col.avgCost'), align: 'right', render: (it) => formatMoney(it.avgCost, locale) },
        { key: 'active', label: t('master.col.active'), render: (it) => h(Badge, { tone: it.active === false ? 'neutral' : 'success' }, it.active === false ? t('master.inactive') : t('master.active')) },
        { key: 'action', label: '', align: 'right', width: '68px', render: (it) => h('div', { className: 'is-row-actions' },
          h(Button, { variant: 'subtle', size: 'sm', icon: 'edit', ariaLabel: t('common.edit'), title: t('common.edit'), onClick: () => openModal({ type: 'item', id: it.id }) }),
          h(Button, { variant: 'subtle', size: 'sm', icon: 'rotate', ariaLabel: it.active === false ? t('master.enable') : t('master.disable'), title: it.active === false ? t('master.enable') : t('master.disable'), onClick: () => onToggleItem(it.id, it.active === false) })) },
      ];
      const boms = (state.boms || []).filter((b) => {
        if (!kw) return true;
        const product = findItem(state, b.productId);
        return `${product ? product.code : ''} ${product ? product.name : ''} ${b.version}`.toLowerCase().includes(kw);
      }).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      const bomColumns = [
        { key: 'product', label: t('master.col.product'), render: (b) => { const p = findItem(state, b.productId); return h('div', null, h('div', { className: 'is-cell-title' }, p ? p.name : b.productId), h('div', { className: 'is-cell-sub' }, p ? p.code : '')); } },
        { key: 'version', label: t('master.col.version'), render: (b) => h('div', null,
          h('span', { className: 'is-mono' }, b.version),
          h('span', { className: 'is-cell-sub' }, formatDate(b.updatedAt || b.createdAt, locale))) },
        { key: 'output', label: t('master.col.output'), align: 'right', render: (b) => formatNumber(b.outputQty, locale, 3) },
        { key: 'materialCost', label: t('master.col.materialCost'), align: 'right', render: (b) => formatMoney(bomUnitMaterialCost(state, b), locale) },
        { key: 'active', label: t('master.col.active'), render: (b) => h(Badge, { tone: b.active ? 'success' : 'neutral' }, b.active ? t('master.active') : t('master.inactive')) },
        { key: 'action', label: '', align: 'right', width: '48px', render: (b) => h(Button, { variant: 'subtle', size: 'sm', icon: 'edit', ariaLabel: t('common.edit'), title: t('common.edit'), onClick: () => openModal({ type: 'bom', id: b.id }) }) },
      ];
      const simpleRows = (list, predicate) => (list || []).filter((row) => !kw || predicate(row).toLowerCase().includes(kw));
      const customerColumns = [
        { key: 'code', label: t('master.col.code'), render: (c) => h('span', { className: 'is-mono' }, c.code) },
        { key: 'name', label: t('master.col.name'), render: (c) => h('div', { className: 'is-cell-title' }, c.name) },
        { key: 'contact', label: t('master.col.contact'), render: (c) => c.contact || '—' },
        { key: 'phone', label: t('master.col.phone'), render: (c) => c.phone || '—' },
        { key: 'address', label: t('master.col.address'), render: (c) => c.address || '—' },
      ];
      const supplierColumns = [
        { key: 'code', label: t('master.col.code'), render: (s) => h('span', { className: 'is-mono' }, s.code) },
        { key: 'name', label: t('master.col.name'), render: (s) => h('div', { className: 'is-cell-title' }, s.name) },
        { key: 'contact', label: t('master.col.contact'), render: (s) => s.contact || '—' },
        { key: 'phone', label: t('master.col.phone'), render: (s) => s.phone || '—' },
        { key: 'leadTime', label: t('master.col.leadTime'), align: 'right', render: (s) => t('master.days', { n: s.leadTime || 0 }) },
        { key: 'address', label: t('master.col.address'), render: (s) => s.address || '—' },
      ];
      const wcColumns = [
        { key: 'code', label: t('master.col.code'), render: (w) => h('span', { className: 'is-mono' }, w.code) },
        { key: 'name', label: t('master.col.name'), render: (w) => h('div', { className: 'is-cell-title' }, w.name) },
        { key: 'rate', label: t('master.col.rate'), align: 'right', render: (w) => `${formatMoney(w.rate, locale)} / ${t('common.hour')}` },
        { key: 'capacity', label: t('master.col.capacity'), align: 'right', render: (w) => formatNumber(w.capacity || 0, locale) },
      ];
      const createButton = tab === 'items' ? { type: 'item', label: t('master.createItem') }
        : tab === 'boms' ? { type: 'bom', label: t('master.createBom') }
          : tab === 'customers' ? { type: 'customer', label: t('master.createCustomer') }
            : tab === 'suppliers' ? { type: 'supplier', label: t('master.createSupplier') }
              : { type: 'workCenter', label: t('master.createWorkCenter') };
      let body = null;
      if (tab === 'items') {
        body = h(React.Fragment, null,
          h('div', { className: 'is-toolbar' },
            h('div', { className: 'is-toolbar-end' },
              h('select', { className: 'is-select', value: category, onChange: (event) => setCategory(event.target.value), 'aria-label': t('master.col.category') },
                h('option', { value: 'all' }, t('common.allCategory')),
                ITEM_CATEGORIES.map((c) => h('option', { key: c, value: c }, t(`itemCategory.${c}`)))))),
          h('section', { className: 'is-table-card' }, h(DataTable, { columns: itemColumns, rows: itemRows, rowKey: (it) => it.id, emptyText: t('master.empty'), minWidth: 600, className: 'is-table-compact' })));
      } else if (tab === 'boms') {
        body = h('section', { className: 'is-table-card' }, h(DataTable, { columns: bomColumns, rows: boms, rowKey: (b) => b.id, emptyText: t('master.empty'), minWidth: 600, className: 'is-table-compact' }));
      } else if (tab === 'customers') {
        body = h('section', { className: 'is-table-card' }, h(DataTable, { columns: customerColumns, rows: simpleRows(state.customers, (c) => `${c.code} ${c.name} ${c.contact || ''}`), rowKey: (c) => c.id, emptyText: t('master.empty'), minWidth: 760 }));
      } else if (tab === 'suppliers') {
        body = h('section', { className: 'is-table-card' }, h(DataTable, { columns: supplierColumns, rows: simpleRows(state.suppliers, (s) => `${s.code} ${s.name} ${s.contact || ''}`), rowKey: (s) => s.id, emptyText: t('master.empty'), minWidth: 860 }));
      } else {
        body = h('section', { className: 'is-table-card' }, h(DataTable, { columns: wcColumns, rows: simpleRows(state.workCenters, (w) => `${w.code} ${w.name}`), rowKey: (w) => w.id, emptyText: t('master.empty'), minWidth: 600 }));
      }
      return h('div', { className: 'is-stack' },
        h('div', { className: 'is-toolbar' },
          h(Segmented, {
            value: tab, onChange: setTab, ariaLabel: t('master.tab.label'),
            options: [
              { value: 'items', label: t('master.tab.items'), count: counts.items },
              { value: 'boms', label: t('master.tab.boms'), count: counts.boms },
              { value: 'customers', label: t('master.tab.customers'), count: counts.customers },
              { value: 'suppliers', label: t('master.tab.suppliers'), count: counts.suppliers },
              { value: 'workCenters', label: t('master.tab.workCenters'), count: counts.workCenters },
            ],
          })),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('master.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' }, h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: createButton.type }) }, createButton.label))),
        tab === 'items'
          ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'shield', size: 16 }), h('span', null, t('master.costNote')))
          : tab === 'boms'
            ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'layers', size: 16 }), h('span', null, t('master.bomNote')))
            : null,
        body);
    }
