    // =====================================================================
    // Domain model · industrial enterprise full-process suite
    // Pure functions: every mutation returns { ok, state, ... } without
    // touching the input state, so the UI and the tests share one kernel.
    // =====================================================================
    const ITEM_CATEGORIES = ['raw', 'semi', 'finished', 'consumable'];
    const ITEM_SOURCES = ['buy', 'make'];
    const SO_STATUSES = ['draft', 'confirmed', 'in_production', 'completed', 'cancelled'];
    const MO_STATUSES = ['planned', 'released', 'in_progress', 'pending_qc', 'completed', 'cancelled'];
    const PO_STATUSES = ['draft', 'ordered', 'partial', 'received', 'cancelled'];
    const QC_TYPES = ['IQC', 'IPQC', 'FQC'];
    const QC_STATUSES = ['pending', 'passed', 'partial', 'failed'];
    const MOVE_TYPES = ['purchase_in', 'purchase_return', 'production_issue', 'production_in', 'sales_out', 'adjust_in', 'adjust_out'];
    const ASSET_STATUSES = ['running', 'standby', 'maintenance', 'fault'];
    const ASSET_CATEGORIES = ['cnc-machining', 'injection', 'robotics', 'power', 'cutting', 'welding', 'logistics', 'cnc-lathe', 'warehousing'];
    const MAINT_STATUSES = ['open', 'in_progress', 'completed'];
    const MAINT_TYPES = ['corrective', 'preventive', 'predictive', 'inspection'];
    const MAINT_PRIORITIES = ['P1', 'P2', 'P3'];
    const CRITICALITIES = ['A', 'B', 'C'];
    const SENSOR_TYPES = ['temperature', 'vibration', 'current', 'oil'];
    const SENSOR_WEIGHTS = { temperature: 24, vibration: 30, current: 16, oil: 20 };
    const RIPPLE_PATTERN = [0.2, -0.35, 0.45, -0.15, 0.3, -0.4, 0.25, -0.2, 0.35, 0];
    const FAILURE_MODES = {
      'cnc-machining': '主轴轴承磨损', injection: '液压系统泄漏', robotics: '减速机润滑劣化', power: '主机轴承过热',
      cutting: '聚焦镜片污染', welding: '输出光纤端面污染', logistics: '驱动电机碳刷磨损', 'cnc-lathe': '导轨润滑不足', warehousing: '行走轮磨损',
    };
    const SENSOR_CATALOG = {
      'cnc-machining': { temperature: { warn: 70, alarm: 85, unit: '°C', baseline: 58 }, vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.2 }, current: { warn: 28, alarm: 35, unit: 'A', baseline: 19 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.6 } },
      injection: { temperature: { warn: 70, alarm: 85, unit: '°C', baseline: 58 }, vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.3 }, current: { warn: 42, alarm: 54, unit: 'A', baseline: 32 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.9 } },
      robotics: { temperature: { warn: 70, alarm: 82, unit: '°C', baseline: 58 }, vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.2 }, current: { warn: 24, alarm: 30, unit: 'A', baseline: 17.5 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.6 } },
      power: { temperature: { warn: 78, alarm: 90, unit: '°C', baseline: 64 }, vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.4 }, current: { warn: 100, alarm: 125, unit: 'A', baseline: 80 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.6 } },
      cutting: { temperature: { warn: 42, alarm: 52, unit: '°C', baseline: 33 }, vibration: { warn: 3.2, alarm: 4.8, unit: 'mm/s', baseline: 1.8 }, current: { warn: 18, alarm: 24, unit: 'A', baseline: 13 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3 } },
      welding: { temperature: { warn: 45, alarm: 55, unit: '°C', baseline: 36 }, vibration: { warn: 3.2, alarm: 4.8, unit: 'mm/s', baseline: 1.8 }, current: { warn: 20, alarm: 26, unit: 'A', baseline: 14 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3 } },
      logistics: { temperature: { warn: 65, alarm: 78, unit: '°C', baseline: 54 }, vibration: { warn: 3.8, alarm: 5.5, unit: 'mm/s', baseline: 2.4 }, current: { warn: 60, alarm: 74, unit: 'A', baseline: 50 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 3.7 } },
      'cnc-lathe': { temperature: { warn: 65, alarm: 78, unit: '°C', baseline: 52 }, vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2 }, current: { warn: 22, alarm: 28, unit: 'A', baseline: 16 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 4.2 } },
      warehousing: { temperature: { warn: 65, alarm: 78, unit: '°C', baseline: 54 }, vibration: { warn: 3.5, alarm: 5.2, unit: 'mm/s', baseline: 2.2 }, current: { warn: 22, alarm: 28, unit: 'A', baseline: 16.5 }, oil: { warn: 6, alarm: 9, unit: 'NAS', baseline: 4.2 } },
    };

    let localSequence = 0;
    function uid(prefix) {
      localSequence += 1;
      return `${prefix}-${Date.now().toString(36)}-${localSequence.toString(36)}`;
    }
    function pad(value, length) { return String(value).padStart(length, '0'); }
    function startOfDay(ts) { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
    function addDays(ts, days) { const d = new Date(ts); d.setDate(d.getDate() + days); return d.getTime(); }
    function dateKey(ts) { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1, 2)}-${pad(d.getDate(), 2)}`; }
    function compactDate(ts) { return dateKey(ts).replace(/-/g, ''); }
    function parseDateInput(value) {
      const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
      if (!match) return null;
      const year = Number(match[1]); const month = Number(match[2]); const day = Number(match[3]);
      const d = new Date(year, month - 1, day, 12, 0, 0, 0);
      if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) return null;
      return d.getTime();
    }
    function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
    function round(value, digits = 1) { const factor = 10 ** digits; return Math.round(value * factor) / factor; }
    function money(value) { return round(Number.isFinite(value) ? value : 0, 2); }
    function qtyRound(value) { return round(Number.isFinite(value) ? value : 0, 4); }
    function asFiniteNumber(value) {
      if (value === '' || value === null || value === undefined) return null;
      const n = Number(value);
      return Number.isFinite(n) ? n : null;
    }
    function localeTagFor(active) { return active === 'zh' ? 'zh-CN' : active === 'en' ? 'en-US' : active || 'en-US'; }
    function formatDate(ts, localeTag) {
      if (!Number.isFinite(ts)) return '—';
      return new Intl.DateTimeFormat(localeTag, { year: 'numeric', month: '2-digit', day: '2-digit' }).format(ts);
    }
    function formatDateTime(ts, localeTag) {
      if (!Number.isFinite(ts)) return '—';
      return new Intl.DateTimeFormat(localeTag, { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(ts);
    }
    function formatMonthShort(ts, localeTag) {
      return new Intl.DateTimeFormat(localeTag, { month: 'short' }).format(ts);
    }
    function formatMoney(value, localeTag, compact = false) {
      const n = Number.isFinite(value) ? value : 0;
      try {
        return new Intl.NumberFormat(localeTag, {
          style: 'currency', currency: 'CNY', notation: compact ? 'compact' : 'standard',
          maximumFractionDigits: compact ? 1 : 0, minimumFractionDigits: 0,
        }).format(n);
      } catch (error) {
        return `¥${Math.round(n).toLocaleString('en-US')}`;
      }
    }
    function formatNumber(value, localeTag, digits = 0) {
      const n = Number.isFinite(value) ? value : 0;
      try { return new Intl.NumberFormat(localeTag, { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(n); }
      catch (error) { return String(round(n, digits)); }
    }
    function formatPct(value) {
      if (value === null || value === undefined || !Number.isFinite(value)) return '—';
      return `${round(value, 1)}%`;
    }
    function nextDocNo(prefix, list, now = Date.now()) {
      const token = compactDate(now);
      const regex = new RegExp(`^${prefix}-${token}-(\\d+)$`);
      let max = 0;
      for (const item of list || []) {
        const match = regex.exec(String(item.id || ''));
        if (match) max = Math.max(max, Number(match[1]));
      }
      return `${prefix}-${token}-${pad(max + 1, 3)}`;
    }
    function nextSeqId(prefix, list, width = 4) {
      const regex = new RegExp(`^${prefix}-(\\d+)$`);
      let max = 0;
      for (const item of list || []) {
        const match = regex.exec(String(item.id || ''));
        if (match) max = Math.max(max, Number(match[1]));
      }
      return `${prefix}-${pad(max + 1, width)}`;
    }
    const EPS = 1e-6;
    function clean(value) { return String(value === null || value === undefined ? '' : value).trim(); }
    function cleanUpper(value) { return clean(value).toUpperCase(); }
    function isPositive(value) { const n = Number(value); return Number.isFinite(n) && n > 0; }
    function isNonNegative(value) { const n = Number(value); return Number.isFinite(n) && n >= 0; }
    function isDate(ts) { return Number.isFinite(ts); }
    function findItem(state, id) { return (state.items || []).find((item) => item.id === id) || null; }
    function findIn(list, id) { return (list || []).find((item) => item.id === id) || null; }
    function fail(error, extra) { return { ok: false, error, ...(extra || {}) }; }
    function ok(state, extra) { return { ok: true, state, ...(extra || {}) }; }
    function withActivity(state, code, data, at = Date.now()) {
      const entry = { id: uid('act'), at, code, data: data || {} };
      return { ...state, updatedAt: at, activity: [entry, ...(state.activity || [])].slice(0, 120) };
    }
    function replaceDoc(state, key, id, updater) {
      return { ...state, [key]: (state[key] || []).map((doc) => (doc.id === id ? updater(doc) : doc)) };
    }

    // ----- inventory kernel ------------------------------------------------
    function applyStockChange(state, itemId, delta, options = {}) {
      const at = options.at || Date.now();
      const item = findItem(state, itemId);
      if (!item) return state;
      const nextStock = qtyRound(item.stock + delta);
      const unitCost = round(options.unitCost !== undefined ? options.unitCost : item.avgCost, 4);
      const items = (state.items || []).map((it) => (it.id === itemId
        ? { ...it, stock: nextStock, avgCost: options.avgCost !== undefined ? round(options.avgCost, 4) : it.avgCost }
        : it));
      const move = {
        id: uid('mv'), at, itemId, type: options.type || 'adjust_in', qty: qtyRound(delta),
        unitCost, amount: money(Math.abs(delta) * unitCost), balanceAfter: nextStock,
        refType: options.refType || '', refId: options.refId || '', note: options.note || '',
      };
      return {
        ...state, items, stockMoves: [move, ...(state.stockMoves || [])].slice(0, 600), updatedAt: at,
      };
    }
    function itemName(state, id) { const item = findItem(state, id); return item ? `${item.code} · ${item.name}` : id; }

    // =====================================================================
    // Master data
    // =====================================================================
    function createItem(state, input, now = Date.now()) {
      const code = cleanUpper(input.code);
      const name = clean(input.name);
      if (!code || !name) return fail('required');
      if ((state.items || []).some((it) => cleanUpper(it.code) === code)) return fail('duplicate');
      const category = ITEM_CATEGORIES.includes(input.category) ? input.category : 'raw';
      const produced = category === 'semi' || category === 'finished';
      const source = ITEM_SOURCES.includes(input.source) ? input.source : (produced ? 'make' : 'buy');
      const item = {
        id: uid('item'), code, name, spec: clean(input.spec), unit: clean(input.unit) || '件', category, source,
        avgCost: isNonNegative(input.avgCost) ? round(Number(input.avgCost), 4) : 0,
        salePrice: isNonNegative(input.salePrice) ? money(Number(input.salePrice)) : 0,
        safetyStock: isNonNegative(input.safetyStock) ? Number(input.safetyStock) : 0,
        leadTime: isNonNegative(input.leadTime) ? Number(input.leadTime) : 0,
        supplierId: input.supplierId || '', stock: isNonNegative(input.stock) ? qtyRound(Number(input.stock)) : 0,
        active: true, createdAt: now, updatedAt: now,
      };
      let next = { ...state, items: [...(state.items || []), item], updatedAt: now };
      if (item.stock > EPS) {
        next = applyStockChange(next, item.id, item.stock, { type: 'adjust_in', unitCost: item.avgCost, refType: 'item', refId: item.id, note: 'opening', at: now, avgCost: item.avgCost });
      }
      return ok(withActivity(next, 'activity.itemCreated', { name: item.name }, now), { item });
    }
    function updateItem(state, id, patch, now = Date.now()) {
      const current = findItem(state, id);
      if (!current) return fail('missing');
      const code = patch.code !== undefined ? cleanUpper(patch.code) : current.code;
      const name = patch.name !== undefined ? clean(patch.name) : current.name;
      if (!code || !name) return fail('required');
      if ((state.items || []).some((it) => it.id !== id && cleanUpper(it.code) === code)) return fail('duplicate');
      const next = {
        ...current,
        code, name,
        spec: patch.spec !== undefined ? clean(patch.spec) : current.spec,
        unit: patch.unit !== undefined ? (clean(patch.unit) || '件') : current.unit,
        category: patch.category !== undefined && ITEM_CATEGORIES.includes(patch.category) ? patch.category : current.category,
        source: patch.source !== undefined && ITEM_SOURCES.includes(patch.source) ? patch.source : current.source,
        avgCost: patch.avgCost !== undefined && isNonNegative(patch.avgCost) ? round(Number(patch.avgCost), 4) : current.avgCost,
        salePrice: patch.salePrice !== undefined && isNonNegative(patch.salePrice) ? money(Number(patch.salePrice)) : current.salePrice,
        safetyStock: patch.safetyStock !== undefined && isNonNegative(patch.safetyStock) ? Number(patch.safetyStock) : current.safetyStock,
        leadTime: patch.leadTime !== undefined && isNonNegative(patch.leadTime) ? Number(patch.leadTime) : current.leadTime,
        supplierId: patch.supplierId !== undefined ? patch.supplierId : current.supplierId,
        updatedAt: now,
      };
      return ok({ ...replaceDoc(state, 'items', id, () => next), updatedAt: now });
    }
    function setItemActive(state, id, active, now = Date.now()) {
      if (!findItem(state, id)) return fail('missing');
      return ok(replaceDoc(state, 'items', id, (it) => ({ ...it, active: !!active, updatedAt: now })));
    }
    function createCustomer(state, input) {
      const code = cleanUpper(input.code); const name = clean(input.name);
      if (!code || !name) return fail('required');
      if ((state.customers || []).some((c) => cleanUpper(c.code) === code)) return fail('duplicate');
      const customer = { id: uid('customer'), code, name, contact: clean(input.contact), phone: clean(input.phone), address: clean(input.address), note: clean(input.note), active: true, createdAt: Date.now() };
      return ok({ ...state, customers: [...(state.customers || []), customer] }, { customer });
    }
    function createSupplier(state, input) {
      const code = cleanUpper(input.code); const name = clean(input.name);
      if (!code || !name) return fail('required');
      if ((state.suppliers || []).some((s) => cleanUpper(s.code) === code)) return fail('duplicate');
      const supplier = { id: uid('supplier'), code, name, contact: clean(input.contact), phone: clean(input.phone), address: clean(input.address), leadTime: isNonNegative(input.leadTime) ? Number(input.leadTime) : 0, note: clean(input.note), active: true, createdAt: Date.now() };
      return ok({ ...state, suppliers: [...(state.suppliers || []), supplier] }, { supplier });
    }
    function createWorkCenter(state, input) {
      const code = cleanUpper(input.code); const name = clean(input.name);
      if (!code || !name) return fail('required');
      if ((state.workCenters || []).some((w) => cleanUpper(w.code) === code)) return fail('duplicate');
      if (!isNonNegative(input.rate)) return fail('invalid');
      const workCenter = { id: uid('wc'), code, name, rate: round(Number(input.rate), 2), capacity: isNonNegative(input.capacity) ? Number(input.capacity) : 0, active: true, createdAt: Date.now() };
      return ok({ ...state, workCenters: [...(state.workCenters || []), workCenter] }, { workCenter });
    }
    function normalizeBomLines(state, lines, productId) {
      const merged = new Map();
      for (const raw of lines || []) {
        const item = findItem(state, raw.itemId);
        if (!item) return fail('missing');
        if (item.id === productId) return fail('invalid_bom');
        if (!isPositive(raw.qty)) return fail('invalid_qty');
        const scrapRate = isNonNegative(raw.scrapRate) ? Number(raw.scrapRate) : 0;
        if (scrapRate > 100) return fail('invalid_qty');
        const prev = merged.get(item.id);
        merged.set(item.id, { itemId: item.id, qty: qtyRound((prev ? prev.qty : 0) + Number(raw.qty)), scrapRate });
      }
      if (!merged.size) return fail('invalid_lines');
      return { ok: true, lines: Array.from(merged.values()) };
    }
    function normalizeBomOperations(state, operations) {
      const list = [];
      for (const raw of operations || []) {
        const name = clean(raw.name);
        if (!name) continue;
        const wc = findIn(state.workCenters, raw.workCenterId);
        if (!wc) return fail('missing');
        if (!isNonNegative(raw.standardHours)) return fail('invalid_qty');
        list.push({ id: uid('op'), seq: list.length + 1, name, workCenterId: wc.id, standardHours: round(Number(raw.standardHours), 2) });
      }
      return { ok: true, operations: list };
    }
    function saveBom(state, input, now = Date.now(), editId = null) {
      const product = findItem(state, input.productId);
      if (!product) return fail('required');
      if (!isPositive(input.outputQty)) return fail('invalid_qty');
      const lines = normalizeBomLines(state, input.lines, product.id);
      if (!lines.ok) return lines;
      const ops = normalizeBomOperations(state, input.operations);
      if (!ops.ok) return ops;
      const existing = editId ? findIn(state.boms, editId) : null;
      if (editId && !existing) return fail('missing');
      const bom = {
        id: existing ? existing.id : uid('bom'),
        productId: product.id,
        version: clean(input.version) || (existing ? existing.version : 'A.1'),
        outputQty: Number(input.outputQty),
        lines: lines.lines,
        operations: ops.operations,
        note: clean(input.note),
        active: true,
        createdAt: existing ? existing.createdAt : now,
        updatedAt: now,
      };
      const boms = (state.boms || []).map((row) => (row.productId === product.id && row.id !== bom.id ? { ...row, active: false } : row));
      const nextList = existing ? boms.map((row) => (row.id === bom.id ? bom : row)) : [...boms, bom];
      let next = { ...state, boms: nextList, updatedAt: now };
      next = replaceDoc(next, 'items', product.id, (it) => ({ ...it, source: 'make', updatedAt: now }));
      return ok(withActivity(next, editId ? 'activity.bomUpdated' : 'activity.bomCreated', { name: product.name, version: bom.version }, now), { bom });
    }
    function getActiveBom(state, productId) {
      const list = (state.boms || []).filter((b) => b.productId === productId);
      const active = list.filter((b) => b.active);
      return active.length ? active[active.length - 1] : (list.length ? list[list.length - 1] : null);
    }
    function bomUnitMaterialCost(state, bom) {
      if (!bom) return 0;
      let total = 0;
      for (const line of bom.lines || []) {
        const item = findItem(state, line.itemId);
        total += (item ? item.avgCost : 0) * line.qty * (1 + (line.scrapRate || 0) / 100);
      }
      return round(total / (bom.outputQty || 1), 4);
    }

    // =====================================================================
    // Sales orders
    // =====================================================================
    function salesOrderAmount(order) {
      return money((order.lines || []).reduce((sum, line) => sum + line.qty * line.price, 0));
    }
    function salesOrderFulfilled(order) {
      const total = (order.lines || []).reduce((sum, line) => sum + line.qty, 0);
      const delivered = (order.lines || []).reduce((sum, line) => sum + Math.min(line.deliveredQty || 0, line.qty), 0);
      return total > 0 ? clamp((delivered / total) * 100, 0, 100) : 0;
    }
    function activeLinkedQty(state, salesOrderId, salesLineId) {
      return (state.productionOrders || [])
        .filter((mo) => mo.salesOrderId === salesOrderId && mo.salesLineId === salesLineId && mo.status !== 'cancelled')
        .reduce((sum, mo) => sum + (mo.status === 'completed' ? Math.min(mo.qty, mo.goodQty || 0) : mo.qty), 0);
    }
    function createSalesOrder(state, input, now = Date.now()) {
      if (!findIn(state.customers, input.customerId)) return fail('required');
      const lines = [];
      for (const raw of input.lines || []) {
        const item = findItem(state, raw.itemId);
        if (!item) return fail('missing');
        if (!isPositive(raw.qty)) return fail('invalid_qty');
        if (!isNonNegative(raw.price)) return fail('invalid_qty');
        lines.push({ id: uid('sol'), itemId: item.id, qty: qtyRound(Number(raw.qty)), price: money(Number(raw.price)), deliveredQty: 0 });
      }
      if (!lines.length) return fail('invalid_lines');
      const orderDate = isDate(input.orderDate) ? input.orderDate : now;
      const deliveryDate = isDate(input.deliveryDate) ? input.deliveryDate : addDays(orderDate, 14);
      if (deliveryDate < orderDate) return fail('invalid_date');
      const no = nextDocNo('SO', state.salesOrders, now);
      const order = { id: no, no, customerId: input.customerId, orderDate, deliveryDate, status: 'draft', lines, note: clean(input.note), createdAt: now, updatedAt: now };
      return ok(withActivity({ ...state, salesOrders: [...(state.salesOrders || []), order] }, 'activity.soCreated', { no }, now), { order });
    }
    function confirmSalesOrder(state, id, now = Date.now()) {
      const order = findIn(state.salesOrders, id);
      if (!order) return fail('missing');
      if (order.status !== 'draft') return fail('invalid_state');
      let next = replaceDoc(state, 'salesOrders', id, (doc) => ({ ...doc, status: 'confirmed', confirmedAt: now, updatedAt: now }));
      return ok(withActivity(next, 'activity.soConfirmed', { no: order.no }, now));
    }
    function cancelSalesOrder(state, id, now = Date.now()) {
      const order = findIn(state.salesOrders, id);
      if (!order) return fail('missing');
      if (!['draft', 'confirmed'].includes(order.status)) return fail('invalid_state');
      if ((order.lines || []).some((l) => (l.deliveredQty || 0) > EPS)) return fail('has_delivery');
      if ((state.productionOrders || []).some((mo) => mo.salesOrderId === id && mo.status !== 'cancelled')) return fail('has_production');
      const next = replaceDoc(state, 'salesOrders', id, (doc) => ({ ...doc, status: 'cancelled', updatedAt: now }));
      return ok(withActivity(next, 'activity.soCancelled', { no: order.no }, now));
    }
    function shipSalesOrder(state, input, now = Date.now()) {
      const order = findIn(state.salesOrders, input.salesOrderId);
      if (!order) return fail('missing');
      if (!['confirmed', 'in_production'].includes(order.status)) return fail('invalid_state');
      const requested = [];
      for (const raw of input.lines || []) {
        const qty = Number(raw.qty);
        if (!(qty > EPS)) continue;
        const line = (order.lines || []).find((l) => l.id === raw.lineId);
        if (!line) return fail('missing');
        const remaining = line.qty - (line.deliveredQty || 0);
        if (qty > remaining + EPS) return fail('over_remaining');
        const item = findItem(state, line.itemId);
        const stock = item ? item.stock : 0;
        if (stock + EPS < qty) return fail('insufficient', { itemIds: [line.itemId], shortages: [{ itemId: line.itemId, need: qty, have: stock }] });
        requested.push({ line, qty: qtyRound(qty), itemId: line.itemId });
      }
      if (!requested.length) return fail('invalid_qty');
      let next = state;
      let revenue = 0; let cogs = 0;
      const shipLines = [];
      for (const row of requested) {
        const item = findItem(next, row.itemId);
        const unitCost = item.avgCost;
        cogs += row.qty * unitCost;
        revenue += row.qty * row.line.price;
        next = applyStockChange(next, row.itemId, -row.qty, {
          type: 'sales_out', unitCost, refType: 'salesOrder', refId: order.id, note: order.no, at: now,
        });
        next = replaceDoc(next, 'salesOrders', order.id, (doc) => ({
          ...doc,
          lines: doc.lines.map((l) => (l.id === row.line.id ? { ...l, deliveredQty: qtyRound((l.deliveredQty || 0) + row.qty) } : l)),
          updatedAt: now,
        }));
        shipLines.push({ itemId: row.itemId, qty: row.qty, price: row.line.price, cost: money(row.qty * unitCost) });
      }
      const current = findIn(next.salesOrders, order.id);
      const done = (current.lines || []).every((l) => (l.deliveredQty || 0) >= l.qty - EPS);
      if (done) next = replaceDoc(next, 'salesOrders', order.id, (doc) => ({ ...doc, status: 'completed', completedAt: now, updatedAt: now }));
      const no = nextDocNo('SH', next.shipments, now);
      const shipment = { id: no, no, salesOrderId: order.id, customerId: order.customerId, at: now, lines: shipLines, revenue: money(revenue), cogs: money(cogs), note: clean(input.note) };
      next = { ...next, shipments: [shipment, ...(next.shipments || [])] };
      return ok(withActivity(next, 'activity.shipped', { no: order.no, amount: money(revenue) }, now), { shipment });
    }

    // =====================================================================
    // Purchase orders
    // =====================================================================
    function purchaseOrderAmount(order) {
      return money((order.lines || []).reduce((sum, line) => sum + line.qty * line.price, 0));
    }
    function purchaseOrderProgress(order) {
      const total = (order.lines || []).reduce((sum, l) => sum + l.qty, 0);
      const received = (order.lines || []).reduce((sum, l) => sum + Math.min(l.receivedQty || 0, l.qty), 0);
      return total > 0 ? clamp((received / total) * 100, 0, 100) : 0;
    }
    function createPurchaseOrder(state, input, now = Date.now()) {
      if (!findIn(state.suppliers, input.supplierId)) return fail('required');
      const lines = [];
      for (const raw of input.lines || []) {
        const item = findItem(state, raw.itemId);
        if (!item) return fail('missing');
        if (!isPositive(raw.qty)) return fail('invalid_qty');
        if (!isNonNegative(raw.price)) return fail('invalid_qty');
        lines.push({ id: uid('pol'), itemId: item.id, qty: qtyRound(Number(raw.qty)), price: money(Number(raw.price)), receivedQty: 0 });
      }
      if (!lines.length) return fail('invalid_lines');
      const orderDate = isDate(input.orderDate) ? input.orderDate : now;
      const expectedDate = isDate(input.expectedDate) ? input.expectedDate : addDays(orderDate, 7);
      if (expectedDate < orderDate) return fail('invalid_date');
      const no = nextDocNo('PO', state.purchaseOrders, now);
      const order = { id: no, no, supplierId: input.supplierId, orderDate, expectedDate, status: 'draft', lines, note: clean(input.note), createdAt: now, updatedAt: now };
      return ok(withActivity({ ...state, purchaseOrders: [...(state.purchaseOrders || []), order] }, 'activity.poCreated', { no }, now), { order });
    }
    function submitPurchaseOrder(state, id, now = Date.now()) {
      const order = findIn(state.purchaseOrders, id);
      if (!order) return fail('missing');
      if (order.status !== 'draft') return fail('invalid_state');
      const next = replaceDoc(state, 'purchaseOrders', id, (doc) => ({ ...doc, status: 'ordered', orderedAt: now, updatedAt: now }));
      return ok(withActivity(next, 'activity.poOrdered', { no: order.no }, now));
    }
    function cancelPurchaseOrder(state, id, now = Date.now()) {
      const order = findIn(state.purchaseOrders, id);
      if (!order) return fail('missing');
      if (!['draft', 'ordered'].includes(order.status)) return fail('invalid_state');
      if ((order.lines || []).some((l) => (l.receivedQty || 0) > EPS)) return fail('has_receipt');
      const next = replaceDoc(state, 'purchaseOrders', id, (doc) => ({ ...doc, status: 'cancelled', updatedAt: now }));
      return ok(withActivity(next, 'activity.poCancelled', { no: order.no }, now));
    }
    function receivePurchaseOrder(state, input, now = Date.now()) {
      const order = findIn(state.purchaseOrders, input.purchaseOrderId);
      if (!order) return fail('missing');
      if (!['ordered', 'partial'].includes(order.status)) return fail('invalid_state');
      const accepted = [];
      for (const raw of input.receipts || []) {
        const qty = Number(raw.qty);
        if (!(qty > EPS)) continue;
        const line = (order.lines || []).find((l) => l.id === raw.lineId);
        if (!line) return fail('missing');
        const remaining = line.qty - (line.receivedQty || 0);
        if (qty > remaining + EPS) return fail('over_remaining');
        accepted.push({ line, qty: qtyRound(qty) });
      }
      if (!accepted.length) return fail('invalid_qty');
      let next = state;
      const inspectionIds = [];
      let totalQty = 0;
      for (const row of accepted) {
        const item = findItem(next, row.line.itemId);
        if (!item) return fail('missing');
        const oldStock = item.stock; const oldAvg = item.avgCost; const price = row.line.price;
        const newStock = oldStock + row.qty;
        const newAvg = newStock > EPS ? (oldStock * oldAvg + row.qty * price) / newStock : price;
        next = applyStockChange(next, item.id, row.qty, {
          type: 'purchase_in', unitCost: price, avgCost: newAvg, refType: 'purchase', refId: order.id, note: `${order.no} · ${item.name}`, at: now,
        });
        next = replaceDoc(next, 'purchaseOrders', order.id, (doc) => ({
          ...doc,
          lines: doc.lines.map((l) => (l.id === row.line.id ? { ...l, receivedQty: qtyRound((l.receivedQty || 0) + row.qty) } : l)),
          updatedAt: now,
        }));
        const qcNo = nextDocNo('QC', next.inspections, now);
        const inspection = {
          id: qcNo, no: qcNo, type: 'IQC', refType: 'purchase', refId: order.id, refLineId: row.line.id,
          itemId: item.id, qty: row.qty, status: 'pending', createdBy: 'receive', createdAt: now, note: '',
        };
        next = { ...next, inspections: [inspection, ...(next.inspections || [])] };
        inspectionIds.push(qcNo);
        totalQty += row.qty;
      }
      const updated = findIn(next.purchaseOrders, order.id);
      const complete = (updated.lines || []).every((l) => (l.receivedQty || 0) >= l.qty - EPS);
      next = replaceDoc(next, 'purchaseOrders', order.id, (doc) => ({ ...doc, status: complete ? 'received' : 'partial', receivedAt: complete ? now : doc.receivedAt || null, updatedAt: now }));
      return ok(withActivity(next, 'activity.poReceived', { no: updated.no, qty: totalQty }, now), { inspectionIds });
    }
