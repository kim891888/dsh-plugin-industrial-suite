    // =====================================================================
    // Equipment: asset ledger, maintenance orders, predictive maintenance
    // =====================================================================
    function EquipmentPage({ state, analytics, t, locale, openModal, onStartMaint, params }) {
      const [tab, setTab] = useState(params && ['assets', 'maintenance', 'predictive'].includes(params.tab) ? params.tab : 'assets');
      const [search, setSearch] = useState('');
      const [maintStatus, setMaintStatus] = useState('all');
      const now = Date.now();
      const assets = state.assets || [];
      const kw = search.trim().toLowerCase();
      const assetById = new Map(assets.map((a) => [a.id, a]));
      const openMaintByAsset = new Map();
      for (const order of analytics.openMaint) openMaintByAsset.set(order.assetId, (openMaintByAsset.get(order.assetId) || 0) + 1);

      const sortedAssets = [...assets].sort((a, b) => {
        const aa = analytics.analysisByAsset.get(a.id); const bb = analytics.analysisByAsset.get(b.id);
        return riskRank(bb ? bb.risk : 'low') - riskRank(aa ? aa.risk : 'low') || (aa ? aa.health : 100) - (bb ? bb.health : 100);
      }).filter((a) => !kw || `${a.name} ${a.id} ${a.model || ''} ${a.location || ''}`.toLowerCase().includes(kw));

      const assetColumns = [
        { key: 'name', label: t('equipment.col.asset'), render: (a) => {
          const analysis = analytics.analysisByAsset.get(a.id);
          const tone = analysis ? riskTone(analysis.risk) : 'neutral';
          return h('div', { className: 'is-asset-cell' },
            h(HealthRing, { value: analysis ? analysis.health : 100, size: 44, stroke: 4, tone, label: a.name }),
            h('div', null,
              h('div', { className: 'is-cell-title' }, a.name),
              h('div', { className: 'is-cell-sub' }, `${a.id} · ${t(`assetCategory.${a.category}`)} · ${a.model || '—'}`)));
        } },
        { key: 'location', label: t('equipment.col.location'), render: (a) => a.location || '—' },
        { key: 'status', label: t('equipment.col.status'), render: (a) => h(AssetStatusPill, { status: a.status, t }) },
        { key: 'risk', label: t('equipment.col.risk'), render: (a) => {
          const analysis = analytics.analysisByAsset.get(a.id);
          return analysis ? h('div', { className: 'is-inline-value' },
            h(RiskPill, { risk: analysis.risk, t }),
            h('span', { className: 'is-cell-sub' }, t('equipment.rulMeta', { text: rulText(analysis, t) }))) : '—';
        } },
        { key: 'action', label: '', align: 'right', width: '76px', render: (a) => h('div', { className: 'is-row-actions' },
          h(Button, { variant: 'subtle', size: 'sm', icon: 'pulse', ariaLabel: t('equipment.collect'), title: t('equipment.collect'), onClick: () => openModal({ type: 'collect', assetId: a.id }) }),
          h(Button, { variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'), onClick: () => openModal({ type: 'assetDetail', id: a.id }) })) },
      ];

      const maintenance = (state.maintenance || [])
        .filter((o) => maintStatus === 'all' || o.status === maintStatus)
        .filter((o) => {
          if (!kw) return true;
          const asset = assetById.get(o.assetId);
          return `${o.no} ${o.title} ${asset ? asset.name : ''}`.toLowerCase().includes(kw);
        })
        .sort((a, b) => (b.reportedAt || 0) - (a.reportedAt || 0));
      const maintColumns = [
        { key: 'no', label: t('equipment.col.no'), render: (o) => h('div', null,
          h('div', { className: 'is-mono is-cell-title' }, o.no),
          h('div', { className: 'is-cell-sub' }, formatDateTime(o.reportedAt, locale))) },
        { key: 'asset', label: t('equipment.col.asset'), render: (o) => { const a = assetById.get(o.assetId); return a ? a.name : o.assetId; } },
        { key: 'title', label: t('equipment.col.title'), render: (o) => h('div', null,
          h('div', { className: 'is-cell-title' }, o.title),
          h('div', { className: 'is-cell-sub' }, `${t(`maintType.${o.type}`)} · ${o.priority}`)) },
        { key: 'status', label: t('equipment.col.status'), render: (o) => h('div', { className: 'is-inline-value' },
          h(MaintStatusPill, { status: o.status, t }),
          o.status === 'completed' ? h('span', { className: 'is-cell-sub' }, formatMoney(o.cost || 0, locale)) : null) },
        { key: 'action', label: '', align: 'right', width: '48px', render: (o) => {
          if (o.status === 'open') return h(Button, { variant: 'primary', size: 'sm', icon: 'play', ariaLabel: t('equipment.startMaint'), title: t('equipment.startMaint'), onClick: () => onStartMaint(o.id) });
          if (o.status === 'in_progress') return h(Button, { variant: 'primary', size: 'sm', icon: 'check', ariaLabel: t('equipment.completeMaint'), title: t('equipment.completeMaint'), onClick: () => openModal({ type: 'completeMaint', id: o.id }) });
          return null;
        } },
      ];

      const predictive = analytics.sortedAnalyses.filter((analysis) => {
        if (!kw) return true;
        const asset = assetById.get(analysis.assetId);
        return asset && `${asset.name} ${asset.id} ${asset.model || ''}`.toLowerCase().includes(kw);
      });

      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('equipment.kpi.count'), value: formatNumber(assets.length, locale), hint: t('equipment.kpi.countHint'), icon: 'cpu', tone: 'accent' }),
          h(Kpi, { label: t('equipment.kpi.health'), value: analytics.avgHealth === null ? '—' : String(analytics.avgHealth), hint: t('equipment.kpi.healthHint', { n: assets.length }), icon: 'pulse', tone: analytics.avgHealth !== null && analytics.avgHealth >= 80 ? 'success' : 'warn' }),
          h(Kpi, { label: t('equipment.kpi.high'), value: formatNumber(analytics.riskCounts.high || 0, locale), hint: t('equipment.kpi.highHint', { n: analytics.riskCounts.medium || 0 }), icon: 'alert', tone: (analytics.riskCounts.high || 0) ? 'danger' : 'success' }),
          h(Kpi, { label: t('equipment.kpi.openMaint'), value: formatNumber(analytics.openMaint.length, locale), hint: t('equipment.kpi.openMaintHint'), icon: 'wrench', tone: analytics.openMaint.length ? 'warn' : 'success' })),
        h('div', { className: 'is-toolbar' },
          h(Segmented, {
            value: tab, onChange: setTab, ariaLabel: t('equipment.tab.label'),
            options: [
              { value: 'assets', label: t('equipment.tab.assets'), count: assets.length },
              { value: 'maintenance', label: t('equipment.tab.maintenance'), count: (state.maintenance || []).filter((o) => o.status !== 'completed').length },
              { value: 'predictive', label: t('equipment.tab.predictive'), count: (analytics.riskCounts.high || 0) + (analytics.riskCounts.medium || 0) },
            ],
          }),
          h('div', { className: 'is-toolbar-end' },
            tab === 'maintenance' ? h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'maintOrder' }) }, t('equipment.createMaint'))
              : tab === 'predictive' ? h(Button, { variant: 'primary', icon: 'pulse', onClick: () => openModal({ type: 'collect' }) }, t('equipment.collect'))
                : null)),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('equipment.search'), clearAriaLabel: t('common.clearSearch') }),
          tab === 'maintenance'
            ? h('div', { className: 'is-toolbar-end' }, h('select', { className: 'is-select', value: maintStatus, onChange: (event) => setMaintStatus(event.target.value), 'aria-label': t('equipment.col.status') },
              h('option', { value: 'all' }, t('common.allStatus')),
              MAINT_STATUSES.map((s) => h('option', { key: s, value: s }, t(`maintStatus.${s}`)))))
            : null),
        tab === 'assets'
          ? h('section', { className: 'is-table-card' },
            h(DataTable, { columns: assetColumns, rows: sortedAssets, rowKey: (a) => a.id, emptyText: t('equipment.emptyAssets'), minWidth: 700, className: 'is-table-compact' }))
          : tab === 'maintenance'
            ? h('section', { className: 'is-table-card' },
              h(DataTable, { columns: maintColumns, rows: maintenance, rowKey: (o) => o.id, emptyText: t('equipment.emptyMaint'), minWidth: 680, className: 'is-table-compact' }))
            : (predictive.length
              ? h('div', { className: 'is-pred-grid' }, predictive.map((analysis) => {
                const asset = assetById.get(analysis.assetId);
                if (!asset) return null;
                const tone = riskTone(analysis.risk);
                const sensors = analytics.sensorsByAsset.get(asset.id) || [];
                const primarySensor = analysis.primary ? analysis.primary.sensor : sensors[0];
                const signal = analysis.signalType ? t(`sensor.${analysis.signalType}`) : t('equipment.noSignal');
                return h('article', { key: asset.id, className: 'is-pred-card', 'data-risk': analysis.risk },
                  h('div', { className: 'is-pred-head' },
                    h('div', { className: 'is-pred-title-wrap' },
                      h('div', { className: 'is-pred-name' }, asset.name),
                      h('div', { className: 'is-pred-sub' }, `${asset.id} · ${t(`assetCategory.${asset.category}`)}`)),
                    h(RiskPill, { risk: analysis.risk, t })),
                  h('div', { className: 'is-pred-body' },
                    h('div', { className: 'is-pred-health' },
                      h(HealthRing, { value: analysis.health, size: 58, stroke: 5, tone, label: `${t('equipment.health')} ${analysis.health}` }),
                      h('span', { className: 'is-pred-health-label' }, t('equipment.health'))),
                    h('div', { className: 'is-pred-facts' },
                      h('div', { className: 'is-fact' }, h('span', { className: 'is-fact-label' }, t('equipment.failureMode')), h('span', { className: 'is-fact-value' }, analysis.failureMode)),
                      h('div', { className: 'is-fact' }, h('span', { className: 'is-fact-label' }, t('equipment.rul')), h('span', { className: `is-fact-value is-text-${tone}` }, rulText(analysis, t))),
                      h('div', { className: 'is-fact' }, h('span', { className: 'is-fact-label' }, t('equipment.signal')), h('span', { className: 'is-fact-value' }, signal)))),
                  h('div', { className: 'is-pred-trend' },
                    h('div', { className: 'is-pred-trend-head' },
                      h('span', null, signal),
                      h('span', { className: 'is-pred-trend-current' }, analysis.primary ? `${analysis.primary.value} ${analysis.primary.unit}` : '—')),
                    primarySensor ? h(Sparkline, { sensor: primarySensor, height: 38, tone }) : h('div', { className: 'is-spark-empty', style: { height: 38 } }, '—')),
                  h('div', { className: 'is-pred-foot' },
                    h('span', { className: 'is-pred-latest' }, analysis.latestAt ? t('equipment.latestSample', { time: relativeTime(analysis.latestAt, now, t, locale) }) : t('equipment.noSensors')),
                    h('div', { className: 'is-row-actions' },
                      h(Button, { variant: 'subtle', size: 'sm', icon: 'pulse', onClick: () => openModal({ type: 'collect', assetId: asset.id }) }, t('equipment.collect')),
                      h(Button, {
                        variant: 'subtle', size: 'sm', iconAfter: 'arrowRight',
                        onClick: () => openModal({ type: 'maintOrder', assetId: asset.id, maintType: 'predictive', title: t('equipment.predictiveTitle', { asset: asset.name }) }),
                      }, t('equipment.toMaint')))));
              }))
              : h('section', { className: 'is-table-card' }, h(EmptyState, { icon: 'cpu', title: t('equipment.emptyPredictive') }))));
    }
