    // =====================================================================
    // Quality inspections
    // =====================================================================
    function QualityPage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [type, setType] = useState('all');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const inspections = state.inspections || [];
      const kw = search.trim().toLowerCase();
      const rows = inspections
        .filter((i) => type === 'all' || i.type === type)
        .filter((i) => status === 'all' || i.status === status)
        .filter((i) => {
          if (!kw) return true;
          const item = findItem(state, i.itemId);
          const source = inspectionSource(state, i);
          return `${i.no} ${item ? item.code : ''} ${item ? item.name : ''} ${source}`.toLowerCase().includes(kw);
        })
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const typeCounts = { all: inspections.length, IQC: 0, IPQC: 0, FQC: 0 };
      for (const insp of inspections) typeCounts[insp.type] = (typeCounts[insp.type] || 0) + 1;
      const columns = [
        { key: 'no', label: t('quality.col.no'), render: (i) => h('div', null,
          h('div', { className: 'is-mono is-cell-title' }, i.no),
          h('div', { className: 'is-cell-sub' }, `${formatDateTime(i.createdAt, locale)} · ${inspectionSource(state, i) || t('quality.sourceManual')}`)) },
        { key: 'type', label: t('quality.col.type'), render: (i) => h(Badge, { tone: i.type === 'IQC' ? 'accent' : i.type === 'FQC' ? 'success' : 'neutral' }, t(`qcType.${i.type}`)) },
        { key: 'item', label: t('quality.col.item'), render: (i) => {
          const item = findItem(state, i.itemId);
          return h('div', null,
            h('div', { className: 'is-cell-title' }, item ? item.name : i.itemId),
            h('div', { className: 'is-cell-sub' }, item ? item.code : ''));
        } },
        { key: 'qty', label: t('quality.col.qty'), align: 'right', render: (i) => h('div', null,
          h('strong', null, formatNumber(i.qty, locale, 3)),
          i.status !== 'pending' ? h('span', { className: 'is-cell-sub' }, ` · ${t('quality.passedShort', { n: formatNumber(i.passedQty || 0, locale, 3) })}`) : null) },
        { key: 'status', label: t('quality.col.result'), render: (i) => h('div', { className: 'is-inline-value' },
          h(QcStatusPill, { status: i.status, t }),
          i.status !== 'pending' && (i.defectiveQty || 0) > 0
            ? h('span', { className: 'is-text-danger is-small' }, t('quality.defectMeta', { n: formatNumber(i.defectiveQty, locale, 3) })) : null,
          h('span', { className: 'is-cell-sub' }, i.inspector ? `${i.inspector}${i.inspectedAt ? ` · ${formatDateTime(i.inspectedAt, locale)}` : ''}` : '—'),
          i.defectDesc ? h('span', { className: 'is-cell-note' }, i.defectDesc) : null) },
        { key: 'action', label: '', align: 'right', width: '64px', render: (i) => i.status === 'pending' ? h(Button, {
          variant: 'primary', size: 'sm', onClick: (event) => { event.stopPropagation(); openModal({ type: 'inspect', id: i.id }); },
        }, t('quality.inspect')) : null },
      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('quality.kpi.pending'), value: formatNumber(analytics.pendingQc, locale), hint: t('quality.kpi.pendingHint', { a: analytics.pendingQcByType.IQC || 0, b: analytics.pendingQcByType.FQC || 0 }), icon: 'clipboard', tone: 'warn' }),
          h(Kpi, { label: t('quality.kpi.passRate'), value: formatPct(analytics.passRate), hint: t('quality.kpi.passRateHint', { n: analytics.inspectedQty }), icon: 'quality', tone: analytics.passRate === null ? 'neutral' : analytics.passRate >= 95 ? 'success' : 'warn' }),
          h(Kpi, { label: t('quality.kpi.inspected'), value: formatNumber(analytics.inspectedMonth.length, locale), hint: t('quality.kpi.inspectedHint'), icon: 'checkCircle', tone: 'accent' }),
          h(Kpi, { label: t('quality.kpi.defect'), value: formatNumber(analytics.defectQtyMonth, locale, 2), hint: t('quality.kpi.defectHint', { n: formatNumber(analytics.inspections.filter((i) => i.status === 'failed' || i.status === 'partial').length, locale) }), icon: 'alert', tone: analytics.defectQtyMonth > 0 ? 'warn' : 'success' })),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('quality.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' },
            h('select', { className: 'is-select', value: status, onChange: (event) => setStatus(event.target.value), 'aria-label': t('quality.col.result') },
              h('option', { value: 'all' }, t('common.allStatus')),
              QC_STATUSES.map((s) => h('option', { key: s, value: s }, t(`qcStatus.${s}`)))),
            h(Button, { variant: 'secondary', icon: 'plus', onClick: () => openModal({ type: 'ipqc' }) }, t('quality.createIpqc')))),
        h('div', { className: 'is-filter-row' }, h(Segmented, {
          value: type, onChange: setType, ariaLabel: t('quality.col.type'),
          options: [{ value: 'all', label: t('common.all'), count: typeCounts.all }, ...QC_TYPES.map((code) => ({ value: code, label: t(`qcType.${code}`), count: typeCounts[code] || 0 }))],
        })),
        h('div', { className: 'is-note-box' }, h(Icon, { name: 'shield', size: 16 }), h('span', null, t('quality.ruleNote'))),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (i) => i.id, emptyText: t('quality.empty'), minWidth: 620, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: inspections.length, t }),
          })));
    }
