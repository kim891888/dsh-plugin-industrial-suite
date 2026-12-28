    const PAGES = ['overview', 'sales', 'production', 'purchase', 'inventory', 'quality', 'equipment', 'cost', 'master'];

    function readInitialNav() {
      try {
        const raw = localStorage.getItem(UI_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && PAGES.includes(parsed.page)) return { page: parsed.page, params: {}, nonce: 0 };
        }
      } catch (error) { /* noop */ }
      return { page: 'overview', params: {}, nonce: 0 };
    }

    function App({ ctx, t }) {
      const [state, setState] = useState(loadState);
      const [nav, setNav] = useState(readInitialNav);
      const [modal, setModal] = useState(null);
      const [toast, setToast] = useState(null);
      const [saved, setSaved] = useState(true);
      const [clock, setClock] = useState(() => Date.now());
      const fileInputRef = useRef(null);
      const scrollRef = useRef(null);
      const locale = localeTagFor(ctx.locale.getSnapshot().active);
      const analytics = useMemo(() => computeAnalytics(state, Math.max(clock, Date.now())), [state, clock]);

      useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          setSaved(true);
        } catch (error) { setSaved(false); }
      }, [state]);
      useEffect(() => {
        try { localStorage.setItem(UI_KEY, JSON.stringify({ page: nav.page })); } catch (error) { /* noop */ }
      }, [nav.page]);
      useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0; }, [nav.page, nav.nonce]);
      useEffect(() => {
        const timer = setInterval(() => setClock(Date.now()), 60000);
        return () => clearInterval(timer);
      }, []);
      useEffect(() => {
        if (!toast) return undefined;
        const timer = setTimeout(() => setToast(null), toast.tone === 'danger' || toast.tone === 'warn' ? 6500 : 4200);
        return () => clearTimeout(timer);
      }, [toast]);

      function showToast(message, tone = 'success') { setToast({ id: uid('toast'), message, tone }); }
      function navigate(page, params = {}) {
        if (!PAGES.includes(page)) return;
        setNav((prev) => ({ page, params: params || {}, nonce: prev.nonce + 1 }));
      }
      function closeOverlay() { setModal(null); }
      function errorMessage(result) {
        if (result.error === 'shortage' && result.shortages) {
          return t('error.shortage', { items: result.shortages.map((s) => `${itemLabel(state, s.itemId)} × ${formatNumber(s.short, locale, 2)}`).join('、') });
        }
        if (result.error === 'insufficient' && result.shortages) {
          return t('error.insufficient', { items: result.shortages.map((s) => `${itemLabel(state, s.itemId)} × ${formatNumber(s.short, locale, 2)}`).join('、') });
        }
        return t(`error.${result.error || 'invalid'}`);
      }
      function commit(result, successKey, params, close = false) {
        if (!result.ok) { showToast(errorMessage(result), 'danger'); return false; }
        setState(result.state);
        if (successKey) showToast(t(successKey, params || {}));
        if (close) setModal(null);
        return true;
      }
      function now() { return Date.now(); }

      // ---- master data ----
      function handleSaveItem(payload) {
        const editing = modal && modal.type === 'item' && modal.id ? findItem(state, modal.id) : null;
        const result = editing ? updateItem(state, editing.id, payload, now()) : createItem(state, payload, now());
        if (commit(result, editing ? 'toast.itemUpdated' : 'toast.itemCreated', { name: payload.name }, true)) return;
      }
      function handleToggleItem(id, active) {
        const item = findItem(state, id);
        commit(setItemActive(state, id, active, now()), active ? 'toast.itemEnabled' : 'toast.itemDisabled', { name: item ? item.name : id });
      }
      function handleSaveBom(payload) {
        const editingId = modal && modal.type === 'bom' && modal.id ? modal.id : null;
        const result = saveBom(state, payload, now(), editingId);
        commit(result, 'toast.bomSaved', { name: itemName(state, payload.productId) }, true);
      }
      function handleCreateCustomer(payload) {
        commit(createCustomer(state, payload), 'toast.customerCreated', { name: payload.name }, true);
      }
      function handleCreateSupplier(payload) {
        commit(createSupplier(state, payload), 'toast.supplierCreated', { name: payload.name }, true);
      }
      function handleCreateWorkCenter(payload) {
        commit(createWorkCenter(state, payload), 'toast.workerCreated', { name: payload.name }, true);
      }

      // ---- sales ----
      function handleCreateSO(payload) {
        const result = createSalesOrder(state, payload, now());
        commit(result, 'toast.soCreated', { no: result.ok ? result.order.no : '' }, true);
      }
      function handleConfirmSO(id) {
        const order = findIn(state.salesOrders, id);
        commit(confirmSalesOrder(state, id, now()), 'toast.soConfirmed', { no: order ? order.no : id });
      }
      function handleCancelSO(id) {
        const order = findIn(state.salesOrders, id);
        commit(cancelSalesOrder(state, id, now()), 'toast.soCancelled', { no: order ? order.no : id }, true);
      }
      function handlePlanFromSales(payload) {
        const result = createProductionFromSales(state, payload, now());
        if (!commit(result, 'toast.moFromSales', { no: result.ok ? result.order.no : '' })) return;
        navigate('production');
        setModal({ type: 'productionDetail', id: result.order.id });
      }
      function handleShip(payload) {
        const result = shipSalesOrder(state, payload, now());
        if (!commit(result, 'toast.shipped', { no: result.ok ? result.shipment.no : '' })) return;
        setModal({ type: 'salesDetail', id: payload.salesOrderId });
      }

      // ---- purchase ----
      function handleCreatePO(payload) {
        const result = createPurchaseOrder(state, payload, now());
        commit(result, 'toast.poCreated', { no: result.ok ? result.order.no : '' }, true);
      }
      function handleSubmitPO(id) {
        const order = findIn(state.purchaseOrders, id);
        commit(submitPurchaseOrder(state, id, now()), 'toast.poOrdered', { no: order ? order.no : id });
      }
      function handleCancelPO(id) {
        const order = findIn(state.purchaseOrders, id);
        commit(cancelPurchaseOrder(state, id, now()), 'toast.poCancelled', { no: order ? order.no : id }, true);
      }
      function handleReceivePO(payload) {
        const order = findIn(state.purchaseOrders, payload.purchaseOrderId);
        const result = receivePurchaseOrder(state, payload, now());
        if (!commit(result, 'toast.poReceived', { no: order ? order.no : '', n: result.ok ? result.inspectionIds.length : 0 })) return;
        setModal({ type: 'purchaseDetail', id: payload.purchaseOrderId });
      }

      // ---- production ----
      function handleCreateMO(payload) {
        const result = createProductionOrder(state, payload, now());
        commit(result, 'toast.moCreated', { no: result.ok ? result.order.no : '' }, true);
      }
      function handleReleaseMO(id) {
        const order = findIn(state.productionOrders, id);
        commit(releaseProductionOrder(state, id, now()), 'toast.moReleased', { no: order ? order.no : id });
      }
      function handleStartMO(id) {
        const order = findIn(state.productionOrders, id);
        commit(startProduction(state, id, now()), 'toast.moStarted', { no: order ? order.no : id });
      }
      function handleReportMO(id, payload) {
        const order = findIn(state.productionOrders, id);
        const result = reportProduction(state, id, payload, now());
        if (!commit(result, 'toast.moReported', { no: order ? order.no : id, qty: formatNumber((payload.qty || 0) + (payload.scrapQty || 0), locale, 2) })) return;
        setModal({ type: 'productionDetail', id });
      }
      function handleFinishMO(id) {
        const order = findIn(state.productionOrders, id);
        const result = finishProduction(state, id, now());
        if (!result.ok) { showToast(errorMessage(result), 'danger'); return; }
        setState(result.state);
        if (result.closedAsScrap) {
          showToast(t('toast.moScrapClosed', { no: order ? order.no : id }), 'warn');
          setModal(null);
          return;
        }
        showToast(t('toast.moFinished', { no: order ? order.no : id }));
        setModal({ type: 'productionDetail', id });
      }
      function handleCancelMO(id) {
        const order = findIn(state.productionOrders, id);
        commit(cancelProductionOrder(state, id, now()), 'toast.moCancelled', { no: order ? order.no : id }, true);
      }

      // ---- quality ----
      function handleCreateIpqc(payload) {
        const result = createInspection(state, payload, now());
        commit(result, 'toast.qcCreated', { no: result.ok ? result.inspection.no : '' }, true);
      }
      function handleInspect(payload) {
        const result = inspectOrder(state, payload.id, payload, now());
        if (!result.ok) { showToast(errorMessage(result), 'danger'); return; }
        setState(result.state);
        const status = result.inspection.status;
        if (result.inspection.type === 'FQC' && status === 'passed' && result.stockIn > 0) {
          showToast(t('toast.qcPassedStockIn', { no: result.inspection.no, qty: formatNumber(result.stockIn, locale, 2) }));
        } else {
          showToast(t(status === 'passed' ? 'toast.qcPassed' : status === 'partial' ? 'toast.qcPartial' : 'toast.qcFailed', { no: result.inspection.no }), status === 'passed' ? 'success' : status === 'failed' ? 'danger' : 'warn');
        }
        setModal(null);
      }

      // ---- inventory / equipment / settings ----
      function handleAdjustStock(payload) {
        const result = adjustStock(state, payload.itemId, payload.delta, payload.note, now());
        commit(result, 'toast.stockAdjusted', { name: itemLabel(state, payload.itemId) }, true);
      }
      function handleCreateAsset(payload) {
        commit(createAsset(state, payload, now()), 'toast.assetCreated', { name: payload.name }, true);
      }
      function handleCreateMaint(payload) {
        const result = createMaintenanceOrder(state, payload, now());
        commit(result, 'toast.maintCreated', { no: result.ok ? result.order.no : '' }, true);
      }
      function handleStartMaint(id) {
        const order = findIn(state.maintenance, id);
        commit(transitionMaintenance(state, id, 'start', {}, now()), 'toast.maintStarted', { no: order ? order.no : id });
      }
      function handleCompleteMaint(id, payload) {
        const order = findIn(state.maintenance, id);
        commit(transitionMaintenance(state, id, 'complete', payload, now()), 'toast.maintCompleted', { no: order ? order.no : id }, true);
      }
      function handleCollect(payload) {
        const asset = findIn(state.assets, payload.assetId);
        commit(collectReadings(state, payload, now()), 'toast.readings', { name: asset ? asset.name : payload.assetId }, true);
      }
      function handleSettings(payload) {
        const settings = {
          overheadRate: isNonNegative(payload.overheadRate) ? Number(payload.overheadRate) : 0,
          defaultLaborRate: isNonNegative(payload.defaultLaborRate) ? Number(payload.defaultLaborRate) : 0,
        };
        const base = { ...state, settings };
        const next = {
          ...base,
          productionOrders: (state.productionOrders || []).map((mo) => (['planned', 'released', 'in_progress', 'pending_qc'].includes(mo.status) ? repriceProduction(base, mo) : mo)),
          updatedAt: now(),
        };
        setState(next);
        showToast(t('toast.settingsSaved'));
        setModal(null);
      }

      // ---- data portability ----
      function handleReset() {
        setState(seedState(now()));
        setModal(null);
        setNav((prev) => ({ page: 'overview', params: {}, nonce: prev.nonce + 1 }));
        showToast(t('toast.resetDone'));
      }
      function handleExport() {
        try {
          const blob = new Blob([JSON.stringify(exportableState(state), null, 2)], { type: 'application/json' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url; link.download = `industrial-suite-${dateKey(now())}.json`; link.style.display = 'none';
          document.body.appendChild(link); link.click(); link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          showToast(t('toast.exported'));
        } catch (error) { showToast(t('toast.exportFailed'), 'danger'); }
      }
      async function handleImportFile(event) {
        const input = event.target;
        const file = input.files && input.files[0];
        input.value = '';
        if (!file) return;
        try {
          const raw = JSON.parse(await file.text());
          const summary = importSummary(raw);
          if (!summary.ok) { showToast(t('toast.importFailed'), 'danger'); return; }
          setModal({ type: 'importConfirm', next: summary.state, fileName: file.name || 'data.json', counts: summary.counts });
        } catch (error) { showToast(t('toast.importFailed'), 'danger'); }
      }
      function handleImportConfirm() {
        if (!modal || modal.type !== 'importConfirm' || !modal.next) return;
        setState({ ...modal.next, updatedAt: now() });
        setModal(null);
        setNav((prev) => ({ page: 'overview', params: {}, nonce: prev.nonce + 1 }));
        showToast(t('toast.imported'));
      }

      // ---- overlays ----
      function renderOverlay() {
        if (!modal) return null;
        const type = modal.type;
        const order = modal.orderId ? findIn(state.salesOrders, modal.orderId) : null;
        const po = modal.orderId ? findIn(state.purchaseOrders, modal.orderId) : null;
        const mo = modal.id ? findIn(state.productionOrders, modal.id) : null;
        const so = modal.id ? findIn(state.salesOrders, modal.id) : null;
        const inspection = modal.id ? findIn(state.inspections, modal.id) : null;
        const bom = modal.id && type === 'bom' ? findIn(state.boms, modal.id) : null;
        const item = modal.id && type === 'item' ? findItem(state, modal.id) : null;
        const asset = modal.id ? findIn(state.assets, modal.id) : null;
        const maint = modal.id && (type === 'completeMaint') ? findIn(state.maintenance, modal.id) : null;

        if (type === 'salesOrder') return h(SalesOrderModal, { state, t, onClose: closeOverlay, onSubmit: handleCreateSO });
        if (type === 'salesDetail' && so) return h(SalesDrawer, { state, t, locale, order: so, onClose: closeOverlay, onConfirm: handleConfirmSO, openModal: setModal });
        if (type === 'ship' && order) return h(ShipModal, { state, t, locale, order, onClose: closeOverlay, onSubmit: handleShip });
        if (type === 'planFromSales' && order) {
          const line = (order.lines || []).find((l) => l.id === modal.lineId);
          if (line) return h(PlanFromSalesModal, { state, t, order, line, onClose: closeOverlay, onSubmit: handlePlanFromSales });
        }
        if (type === 'purchaseOrder') return h(PurchaseOrderModal, { state, t, onClose: closeOverlay, onSubmit: handleCreatePO });
        if (type === 'purchaseDetail' && po) return h(PurchaseDrawer, { state, t, locale, order: po, onClose: closeOverlay, onSubmitOrder: handleSubmitPO, openModal: setModal });
        if (type === 'receive' && po) return h(ReceiveModal, { state, t, locale, order: po, onClose: closeOverlay, onSubmit: handleReceivePO });
        if (type === 'productionOrder') return h(ProductionOrderModal, { state, t, onClose: closeOverlay, onSubmit: handleCreateMO });
        if (type === 'productionDetail' && mo) return h(ProductionDrawer, { state, t, locale, order: mo, onClose: closeOverlay, onRelease: handleReleaseMO, onStart: handleStartMO, openModal: setModal, navigate });
        if (type === 'report' && mo) return h(ReportModal, { state, t, order: mo, onClose: closeOverlay, onSubmit: (data) => handleReportMO(data.id, data.payload) });
        if (type === 'inspect' && inspection) return h(InspectModal, { state, t, locale, inspection, onClose: closeOverlay, onSubmit: handleInspect });
        if (type === 'ipqc') return h(FormModal, {
          t, onClose: closeOverlay, title: t('ipqc.title'), subtitle: t('ipqc.subtitle'), width: '520px', submitLabel: t('ipqc.submit'), submitIcon: 'plus',
          fields: [
            { name: 'itemId', label: t('quality.col.item'), type: 'select', required: true, defaultValue: (state.items[0] || {}).id || '', options: (state.items || []).map((it) => ({ value: it.id, label: `${it.code} · ${it.name}` })) },
            { name: 'qty', label: t('ipqc.qty'), type: 'number', required: true, min: 0.0001, defaultValue: '1', hint: t('ipqc.qtyHint') },
            { name: 'note', label: t('ipqc.note'), type: 'text', span: 2 },
          ],
          onSubmit: (payload) => handleCreateIpqc({ ...payload, type: 'IPQC' }),
        });
        if (type === 'adjustStock') return h(AdjustStockModal, { state, t, locale, initialItemId: modal.itemId, onClose: closeOverlay, onSubmit: handleAdjustStock });
        if (type === 'item') return h(ItemModal, { state, t, item, onClose: closeOverlay, onSubmit: handleSaveItem });
        if (type === 'bom') return h(BomModal, { state, t, bom, onClose: closeOverlay, onSubmit: handleSaveBom });
        if (type === 'customer') return h(CustomerModal, { t, onClose: closeOverlay, onSubmit: handleCreateCustomer });
        if (type === 'supplier') return h(SupplierModal, { t, onClose: closeOverlay, onSubmit: handleCreateSupplier });
        if (type === 'workCenter') return h(WorkCenterModal, { t, onClose: closeOverlay, onSubmit: handleCreateWorkCenter });
        if (type === 'asset') return h(AssetModal, { t, onClose: closeOverlay, onSubmit: handleCreateAsset });
        if (type === 'maintOrder') return h(MaintModal, { state, t, onClose: closeOverlay, onSubmit: handleCreateMaint, prefill: { assetId: modal.assetId, maintType: modal.maintType, title: modal.title } });
        if (type === 'collect') return h(CollectModal, { state, t, locale, initialAssetId: modal.assetId, onClose: closeOverlay, onSubmit: handleCollect });
        if (type === 'completeMaint' && maint) return h(CompleteMaintModal, { t, order: maint, onClose: closeOverlay, onSubmit: (payload) => handleCompleteMaint(maint.id, payload) });
        if (type === 'assetDetail' && asset) return h(AssetDrawer, { state, t, locale, asset, analysis: analytics.analysisByAsset.get(asset.id), onClose: closeOverlay, openModal: setModal });
        if (type === 'settings') return h(SettingsModal, { state, t, onClose: closeOverlay, onSubmit: handleSettings });
        if (type === 'reset') return h(ConfirmDialog, { title: t('confirm.resetTitle'), message: t('confirm.resetBody'), confirmLabel: t('confirm.resetConfirm'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'), danger: true, onCancel: closeOverlay, onConfirm: handleReset });
        if (type === 'importConfirm' && modal.next) return h(ConfirmDialog, {
          title: t('confirm.importTitle'),
          message: t('confirm.importBody', { file: modal.fileName, items: modal.counts.items, salesOrders: modal.counts.salesOrders, productionOrders: modal.counts.productionOrders, assets: modal.counts.assets }),
          confirmLabel: t('confirm.importConfirm'), cancelLabel: t('common.cancel'), closeLabel: t('common.close'), danger: true, onCancel: closeOverlay, onConfirm: handleImportConfirm,
        });
        if (type === 'cancelSO' && so) return h(ConfirmDialog, { title: t('confirm.cancelSO.title'), message: t('confirm.cancelSO.body', { no: so.no }), confirmLabel: t('confirm.cancelSO.ok'), cancelLabel: t('common.keep'), closeLabel: t('common.close'), danger: true, onCancel: closeOverlay, onConfirm: () => handleCancelSO(so.id) });
        if (type === 'cancelPO' && modal.id) { const target = findIn(state.purchaseOrders, modal.id); if (target) return h(ConfirmDialog, { title: t('confirm.cancelPO.title'), message: t('confirm.cancelPO.body', { no: target.no }), confirmLabel: t('confirm.cancelPO.ok'), cancelLabel: t('common.keep'), closeLabel: t('common.close'), danger: true, onCancel: closeOverlay, onConfirm: () => handleCancelPO(target.id) }); }
        if (type === 'cancelMO' && mo) return h(ConfirmDialog, { title: t('confirm.cancelMO.title'), message: t('confirm.cancelMO.body', { no: mo.no }), confirmLabel: t('confirm.cancelMO.ok'), cancelLabel: t('common.keep'), closeLabel: t('common.close'), danger: true, onCancel: closeOverlay, onConfirm: () => handleCancelMO(mo.id) });
        if (type === 'finishMO' && mo) return h(ConfirmDialog, { title: t('confirm.finishMO.title'), message: t('confirm.finishMO.body', { no: mo.no, qty: formatNumber(mo.goodQty || 0, locale, 2) }), confirmLabel: t('confirm.finishMO.ok'), cancelLabel: t('common.keep'), closeLabel: t('common.close'), onCancel: closeOverlay, onConfirm: () => handleFinishMO(mo.id) });
        if (type === 'scrapClose' && mo) return h(ConfirmDialog, { title: t('confirm.scrapClose.title'), message: t('confirm.scrapClose.body', { no: mo.no, qty: formatNumber(mo.scrapQty || 0, locale, 2) }), confirmLabel: t('confirm.scrapClose.ok'), cancelLabel: t('common.keep'), closeLabel: t('common.close'), danger: true, onCancel: closeOverlay, onConfirm: () => handleFinishMO(mo.id) });
        return null;
      }

      // ---- navigation ----
      const soCounts = analytics.soCounts;
      const badges = {
        sales: (soCounts.draft || 0) + (soCounts.confirmed || 0),
        purchase: (analytics.poCounts.draft || 0) + analytics.pendingReceipts.length,
        inventory: analytics.lowStockItems.length,
        production: (analytics.prodCounts.planned || 0) + (analytics.prodCounts.released || 0),
        quality: analytics.pendingQc,
        equipment: (analytics.riskCounts.high || 0) + analytics.openMaint.length,
      };
      const dangerBadges = { inventory: true, quality: true, equipment: true };
      const navGroups = [
        { label: t('nav.group.operate'), items: [{ id: 'overview', icon: 'dashboard' }] },
        { label: t('nav.group.trade'), items: [{ id: 'sales', icon: 'sales' }, { id: 'purchase', icon: 'purchase' }, { id: 'inventory', icon: 'warehouse' }] },
        { label: t('nav.group.manufacture'), items: [{ id: 'production', icon: 'production' }, { id: 'quality', icon: 'quality' }, { id: 'equipment', icon: 'wrench' }] },
        { label: t('nav.group.finance'), items: [{ id: 'cost', icon: 'cost' }] },
        { label: t('nav.group.config'), items: [{ id: 'master', icon: 'master' }] },
      ];
      const navNode = h('nav', { className: 'is-nav', 'aria-label': t('nav.title') },
        h('div', { className: 'is-brand' },
          h('div', { className: 'is-brand-mark' }, h(BrandGlyph, { size: 27 })),
          h('div', { className: 'is-brand-copy' },
            h('div', { className: 'is-brand-name' }, t('app.brand')),
            h('div', { className: 'is-brand-sub' }, t('app.brandSub')))),
        h('div', { className: 'is-nav-groups' }, navGroups.map((group) => h('div', { key: group.label, className: 'is-nav-group' },
          h('div', { className: 'is-nav-group-label' }, group.label),
          group.items.map((item) => h('button', {
            key: item.id, type: 'button',
            className: `is-nav-item ${nav.page === item.id ? 'is-active' : ''}`.trim(),
            'aria-current': nav.page === item.id ? 'page' : undefined,
            title: t(`nav.${item.id}`),
            onClick: () => navigate(item.id),
          },
          h(Icon, { name: item.icon, size: 17 }),
          h('span', { className: 'is-nav-label' }, t(`nav.${item.id}`)),
          badges[item.id] ? h('span', { className: `is-nav-badge ${dangerBadges[item.id] ? 'is-nav-badge-danger' : ''}`.trim() }, badges[item.id]) : null))))),
        h('div', { className: 'is-nav-foot' },
          h('div', { className: 'is-nav-health' },
            h('div', { className: 'is-nav-health-head' },
              h('span', null, t('nav.pulse')), h('strong', null, formatPct(analytics.passRate))),
            h('div', { className: 'is-nav-health-note' }, t('nav.pulseNote', { n: analytics.pendingQc, m: analytics.lowStockItems.length }))),
          h('div', { className: 'is-nav-local' }, h(Icon, { name: 'shield', size: 13 }), h('span', null, t('nav.local')))));

      const topbar = h('header', { className: 'is-topbar' },
        h('div', { className: 'is-topbar-copy' },
          h('h1', { className: 'is-topbar-title' }, t(`page.${nav.page}.title`)),
          h('p', { className: 'is-topbar-subtitle' }, t(`page.${nav.page}.subtitle`))),
        h('div', { className: 'is-topbar-actions' },
          h('span', { className: `is-save-state ${saved ? '' : 'is-error'}`.trim(), title: saved ? t('app.saved') : t('app.saveFailed') },
            h(Icon, { name: saved ? 'checkCircle' : 'alert', size: 14 }),
            h('span', { className: 'is-save-text' }, saved ? t('app.saved') : t('app.saveFailed'))),
          h(Button, { variant: 'ghost', size: 'sm', icon: 'upload', onClick: () => fileInputRef.current && fileInputRef.current.click() }, t('app.import')),
          h(Button, { variant: 'ghost', size: 'sm', icon: 'download', onClick: handleExport }, t('app.export')),
          h(Button, { variant: 'ghost', size: 'sm', icon: 'rotate', onClick: () => setModal({ type: 'reset' }) }, t('app.reset'))));

      const pageProps = { state, analytics, t, locale, navigate, openModal: setModal, params: nav.params || {} };
      let pageNode = null;
      if (nav.page === 'overview') pageNode = h(Dashboard, pageProps);
      else if (nav.page === 'sales') pageNode = h(SalesPage, pageProps);
      else if (nav.page === 'production') pageNode = h(ProductionPage, pageProps);
      else if (nav.page === 'purchase') pageNode = h(PurchasePage, pageProps);
      else if (nav.page === 'inventory') pageNode = h(InventoryPage, pageProps);
      else if (nav.page === 'quality') pageNode = h(QualityPage, pageProps);
      else if (nav.page === 'equipment') pageNode = h(EquipmentPage, { ...pageProps, onStartMaint: handleStartMaint });
      else if (nav.page === 'cost') pageNode = h(CostPage, pageProps);
      else if (nav.page === 'master') pageNode = h(MasterPage, { ...pageProps, onToggleItem: handleToggleItem });

      return h('div', { className: 'is-root' },
        navNode,
        h('main', { className: 'is-main' },
          topbar,
          h('div', { className: 'is-scroll', id: 'is-main-scroll', ref: scrollRef },
            h('div', { className: 'is-content', key: `${nav.page}-${nav.nonce}` }, pageNode))),
        renderOverlay(),
        h(Toast, { toast }),
        h('input', {
          ref: fileInputRef, type: 'file', accept: '.json,application/json', className: 'is-visually-hidden',
          tabIndex: -1, 'aria-hidden': 'true', onChange: handleImportFile,
        }));
    }

    function PanelIcon({ size = 18, active = false }) {
      return h('span', {
        className: 'is-panel-icon', 'data-active': active ? 'true' : 'false',
        style: { width: size, height: size },
      }, h(BrandGlyph, { size: Math.max(17, Math.round(size * 1.06)) }));
    }

    function apply(ctx) {
      const t = ctx.locale.bind(NS);
      ctx.effect(() => ctx.locale.register(NS, DICTS), 'industrial-suite: dictionaries');
      ctx.effect(() => {
        const style = document.createElement('style');
        style.dataset.plugin = NS;
        style.dataset.pluginCss = 'industrial-suite.css';
        style.textContent = CSS_TEXT;
        document.head.appendChild(style);
        return () => { style.remove(); };
      }, 'industrial-suite: styles');

      function Workbench() {
        const subscribe = useCallback((callback) => ctx.locale.subscribe(callback), [ctx]);
        const getSnapshot = useCallback(() => ctx.locale.getSnapshot(), [ctx]);
        useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
        return h(App, { ctx, t });
      }

      ctx.effect(() => {
        const disposeMain = ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: NS, locale: NS,
        }, () => h(Workbench)));
        const disposeNav = ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: NS, order: 31, label: () => t('nav.title'), locale: NS,
        }, (props) => h(PanelIcon, { size: props && typeof props.size === 'number' ? props.size : 18, active: !!(props && props.active) })));
        return () => {
          if (typeof disposeMain === 'function') disposeMain();
          if (typeof disposeNav === 'function') disposeNav();
        };
      }, 'industrial-suite: slots');
    }
