    // =====================================================================
    // Analytics & presentation helpers
    // =====================================================================
    function sumBy(list, fn) { return (list || []).reduce((sum, row) => sum + (Number(fn(row)) || 0), 0); }
    function countBy(list, key) {
      const out = {};
      for (const row of list || []) { const k = row[key]; out[k] = (out[k] || 0) + 1; }
      return out;
    }
    function stockStatus(item) {
      if (!item) return 'ok';
      if (item.stock <= EPS) return 'out';
      if (item.safetyStock > 0 && item.stock < item.safetyStock - EPS) return 'low';
      return 'ok';
    }
    function riskRank(risk) { return { high: 2, medium: 1, low: 0 }[risk] || 0; }
    const toneFor = (map) => (value) => map[value] || 'neutral';
    const soTone = toneFor({ draft: 'neutral', confirmed: 'accent', in_production: 'warn', completed: 'success', cancelled: 'danger' });
    const moTone = toneFor({ planned: 'neutral', released: 'accent', in_progress: 'warn', pending_qc: 'warn', completed: 'success', cancelled: 'danger' });
    const poTone = toneFor({ draft: 'neutral', ordered: 'accent', partial: 'warn', received: 'success', cancelled: 'danger' });
    const qcTone = toneFor({ pending: 'warn', passed: 'success', partial: 'warn', failed: 'danger' });
    const assetTone = toneFor({ running: 'success', standby: 'accent', maintenance: 'warn', fault: 'danger' });
    const maintTone = toneFor({ open: 'warn', in_progress: 'accent', completed: 'success' });
    const riskTone = toneFor({ high: 'danger', medium: 'warn', low: 'success' });
    const stockTone = toneFor({ ok: 'success', low: 'warn', out: 'danger' });
    const priorityTone = toneFor({ P1: 'danger', P2: 'warn', P3: 'neutral' });
    const categoryTone = toneFor({ raw: 'neutral', semi: 'accent', finished: 'success', consumable: 'warn' });
    const moveTone = toneFor({ purchase_in: 'success', production_in: 'success', adjust_in: 'success', purchase_return: 'danger', production_issue: 'warn', sales_out: 'accent', adjust_out: 'warn' });

    function computeAnalytics(state, now = Date.now()) {
      const monthStartDate = new Date(now); monthStartDate.setDate(1); monthStartDate.setHours(0, 0, 0, 0);
      const monthStart = monthStartDate.getTime();
      const shipments = state.shipments || [];
      const monthShipments = shipments.filter((s) => s.at >= monthStart && s.at <= now);
      const revenue = money(sumBy(monthShipments, (s) => s.revenue));
      const cogs = money(sumBy(monthShipments, (s) => s.cogs));
      const profit = money(revenue - cogs);
      const marginPct = revenue > 0 ? (profit / revenue) * 100 : null;

      const salesOrders = state.salesOrders || [];
      const soCounts = countBy(salesOrders, 'status');
      const openSO = salesOrders.filter((s) => ['confirmed', 'in_production'].includes(s.status));
      const openOrderValue = money(sumBy(openSO, (o) => (o.lines || []).reduce((sum, l) => sum + (l.qty - (l.deliveredQty || 0)) * l.price, 0)));

      const items = state.items || [];
      const lowStockItems = items.filter((it) => it.active !== false && it.safetyStock > 0 && it.stock < it.safetyStock - EPS);
      const outItems = items.filter((it) => it.stock <= EPS);
      const inventoryValue = money(sumBy(items, (it) => it.stock * it.avgCost));

      const productionOrders = state.productionOrders || [];
      const prodCounts = countBy(productionOrders, 'status');
      const wipOrders = productionOrders.filter((o) => ['released', 'in_progress', 'pending_qc'].includes(o.status));
      const wipCost = money(sumBy(wipOrders, (o) => o.totalCost));
      const completedMonth = productionOrders.filter((o) => o.status === 'completed' && o.completedAt >= monthStart && o.completedAt <= now);
      const completedQty = qtyRound(sumBy(completedMonth, (o) => o.goodQty));
      const completedValue = money(sumBy(completedMonth, (o) => o.totalCost));
      const scrapMonth = qtyRound(sumBy(completedMonth, (o) => o.scrapQty));

      const inspections = state.inspections || [];
      const pendingQcList = inspections.filter((i) => i.status === 'pending');
      const pendingQcByType = { IQC: 0, IPQC: 0, FQC: 0 };
      for (const insp of pendingQcList) pendingQcByType[insp.type] = (pendingQcByType[insp.type] || 0) + 1;
      const inspectedMonth = inspections.filter((i) => i.status !== 'pending' && i.inspectedAt >= monthStart && i.inspectedAt <= now);
      const inspectedQty = qtyRound(sumBy(inspectedMonth, (i) => i.qty));
      const passedQty = qtyRound(sumBy(inspectedMonth, (i) => i.passedQty || 0));
      const defectQtyMonth = qtyRound(sumBy(inspectedMonth, (i) => i.defectiveQty || 0));
      const passRate = inspectedQty > 0 ? (passedQty / inspectedQty) * 100 : null;

      const purchaseOrders = state.purchaseOrders || [];
      const poCounts = countBy(purchaseOrders, 'status');
      const pendingReceipts = purchaseOrders.filter((p) => ['ordered', 'partial'].includes(p.status));
      const pendingReceiptValue = money(sumBy(pendingReceipts, (o) => (o.lines || []).reduce((sum, l) => sum + (l.qty - (l.receivedQty || 0)) * l.price, 0)));
      const stockMoves = state.stockMoves || [];
      const purchaseInMonth = money(sumBy(stockMoves.filter((m) => m.type === 'purchase_in' && m.at >= monthStart && m.at <= now), (m) => m.amount));

      const assets = state.assets || [];
      const sensorsByAsset = new Map();
      for (const sensor of state.sensors || []) {
        if (!sensorsByAsset.has(sensor.assetId)) sensorsByAsset.set(sensor.assetId, []);
        sensorsByAsset.get(sensor.assetId).push(sensor);
      }
      const analyses = assets.map((asset) => analyzeAsset(asset, sensorsByAsset.get(asset.id) || [], now));
      const sortedAnalyses = [...analyses].sort((a, b) => riskRank(b.risk) - riskRank(a.risk) || a.health - b.health);
      const analysisByAsset = new Map(analyses.map((a) => [a.assetId, a]));
      const avgHealth = assets.length ? Math.round(sumBy(analyses, (a) => a.health) / assets.length) : null;
      const riskCounts = { high: 0, medium: 0, low: 0 };
      for (const a of analyses) riskCounts[a.risk] += 1;
      const maintenance = state.maintenance || [];
      const openMaint = maintenance.filter((o) => o.status !== 'completed');

      const trend = [];
      for (let i = 5; i >= 0; i -= 1) {
        const startDate = new Date(now); startDate.setDate(1); startDate.setHours(0, 0, 0, 0); startDate.setMonth(startDate.getMonth() - i);
        const endDate = new Date(startDate); endDate.setMonth(endDate.getMonth() + 1);
        const start = startDate.getTime(); const end = endDate.getTime();
        const rows = shipments.filter((s) => s.at >= start && s.at < end);
        trend.push({ at: start, revenue: money(sumBy(rows, (s) => s.revenue)), cogs: money(sumBy(rows, (s) => s.cogs)), profit: money(sumBy(rows, (s) => s.revenue) - sumBy(rows, (s) => s.cogs)) });
      }

      const shortages = [];
      for (const mo of productionOrders) {
        if (['planned', 'released'].includes(mo.status) && !mo.issued) {
          for (const gap of computeShortage(state, mo)) shortages.push({ ...gap, moId: mo.id, no: mo.no });
        }
      }

      return {
        monthStart, revenue, cogs, profit, marginPct, monthShipmentCount: monthShipments.length,
        openOrderValue, openOrderCount: openSO.length, soCounts,
        items, lowStockItems, outItems, inventoryValue,
        productionOrders, prodCounts, wipOrders, wipCost, completedMonth, completedQty, completedValue, scrapMonth,
        inspections, pendingQcList, pendingQcByType, pendingQc: pendingQcList.length, inspectedMonth,
        inspectedQty, passedQty, defectQtyMonth, passRate,
        purchaseOrders, poCounts, pendingReceipts, pendingReceiptValue, purchaseInMonth,
        assets, analyses, sortedAnalyses, analysisByAsset, sensorsByAsset, avgHealth, riskCounts, maintenance, openMaint,
        sensorPoints: sumBy(state.sensors || [], (s) => (s.trend ? s.trend.length : 0)),
        trend, shortages, activity: state.activity || [],
      };
    }
    function rulText(analysis, t) {
      if (analysis.rulDays <= 0) return t('pred.reached');
      if (analysis.rulDays > 180) return t('pred.stable');
      return t('pred.days', { n: analysis.rulDays });
    }
    function relativeTime(ts, now, t, localeTag) {
      const diff = Math.max(0, now - ts);
      if (diff < 60 * 1000) return t('time.justNow');
      if (diff < 60 * 60 * 1000) return t('time.minutesAgo', { n: Math.floor(diff / 60000) });
      if (diff < DAY) return t('time.hoursAgo', { n: Math.floor(diff / 3600000) });
      if (diff < 2 * DAY) return t('time.yesterday');
      if (diff < 7 * DAY) return t('time.daysAgo', { n: Math.floor(diff / DAY) });
      return formatDateTime(ts, localeTag);
    }

    // =====================================================================
    // Persistence helpers
    // =====================================================================
    function emptyState() {
      return {
        version: DATA_VERSION, updatedAt: 0, settings: { overheadRate: 8, defaultLaborRate: 80 },
        items: [], boms: [], customers: [], suppliers: [], workCenters: [], salesOrders: [], productionOrders: [],
        purchaseOrders: [], inspections: [], shipments: [], stockMoves: [], assets: [], sensors: [], maintenance: [], activity: [],
      };
    }
    const STATE_KEYS = ['items', 'boms', 'customers', 'suppliers', 'workCenters', 'salesOrders', 'productionOrders', 'purchaseOrders', 'inspections', 'shipments', 'stockMoves', 'assets', 'sensors', 'maintenance', 'activity'];
    function normalizeState(raw) {
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('invalid');
      if (!Array.isArray(raw.items)) throw new Error('invalid');
      let recognized = 0;
      for (const key of STATE_KEYS) if (Array.isArray(raw[key])) recognized += 1;
      if (recognized < 3) throw new Error('invalid');
      const base = emptyState();
      const next = { ...base, version: DATA_VERSION, updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now() };
      for (const key of STATE_KEYS) next[key] = Array.isArray(raw[key]) ? raw[key] : [];
      const settings = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
      next.settings = {
        overheadRate: Number.isFinite(Number(settings.overheadRate)) && Number(settings.overheadRate) >= 0 ? Number(settings.overheadRate) : 8,
        defaultLaborRate: Number.isFinite(Number(settings.defaultLaborRate)) && Number(settings.defaultLaborRate) >= 0 ? Number(settings.defaultLaborRate) : 80,
      };
      return next;
    }
    function exportableState(state) {
      const out = { app: 'dsh-plugin-industrial-suite', version: DATA_VERSION, exportedAt: Date.now(), updatedAt: state.updatedAt || Date.now(), settings: { ...state.settings } };
      for (const key of STATE_KEYS) out[key] = JSON.parse(JSON.stringify(state[key] || []));
      return out;
    }
    function importSummary(raw) {
      try {
        const s = normalizeState(raw);
        return { ok: true, state: s, counts: { items: s.items.length, salesOrders: s.salesOrders.length, productionOrders: s.productionOrders.length, purchaseOrders: s.purchaseOrders.length, assets: s.assets.length, inspections: s.inspections.length } };
      } catch (error) { return { ok: false }; }
    }
    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return normalizeState(JSON.parse(raw));
      } catch (error) { /* fall through to seed */ }
      return seedState();
    }

    // =====================================================================
    // Seed: a complete small factory so every screen has live material.
    // =====================================================================
    function seedState(now = Date.now()) {
      const ago = (days, hour = 10) => { const d = new Date(addDays(now, -days)); d.setHours(hour, 0, 0, 0); return d.getTime(); };
      const soon = (days, hour = 10) => { const d = new Date(addDays(now, days)); d.setHours(hour, 0, 0, 0); return d.getTime(); };
      const docNoAt = (prefix, ts, seq = 1) => `${prefix}-${compactDate(ts)}-${pad(seq, 3)}`;

      const workCenters = [
        ['wc-cutting', 'WC01', '下料', 60], ['wc-machining', 'WC02', '机加工', 110], ['wc-assembly', 'WC03', '装配', 85],
        ['wc-painting', 'WC04', '喷涂', 75], ['wc-commissioning', 'WC05', '调试', 95], ['wc-qc', 'WC06', '质检', 70], ['wc-packing', 'WC07', '包装', 50],
      ].map(([id, code, name, rate], index) => ({ id, code, name, rate, capacity: 480, active: true, createdAt: ago(90), order: index }));

      const customers = [
        ['cus-1', 'C001', '华东物流装备有限公司', '陈立', '0512-6688 1201', '江苏省苏州市工业园区'],
        ['cus-2', 'C002', '江海仓储科技有限公司', '周敏', '021-5588 3042', '上海市嘉定区'],
        ['cus-3', 'C003', '北辰冷链股份有限公司', '刘洋', '010-8822 7710', '北京市顺义区'],
        ['cus-4', 'C004', '鼎盛智能制造有限公司', '赵磊', '0755-2668 4500', '广东省深圳市宝安区'],
      ].map(([id, code, name, contact, phone, address]) => ({ id, code, name, contact, phone, address, note: '', active: true, createdAt: ago(80) }));
      const suppliers = [
        ['sup-1', 'S001', '宏达金属材料有限公司', '王宏', '0510-8822 1100', '江苏省无锡市', 5],
        ['sup-2', 'S002', '恒力传动科技有限公司', '李静', '0574-8771 2200', '浙江省宁波市', 10],
        ['sup-3', 'S003', '华芯电子有限公司', '张涛', '0512-6600 3300', '江苏省苏州市', 14],
        ['sup-4', 'S004', '联创包装制品有限公司', '刘芳', '0512-6533 4400', '江苏省昆山市', 3],
        ['sup-5', 'S005', '润泰化工新材料有限公司', '陈刚', '021-6777 5500', '上海市金山区', 6],
      ].map(([id, code, name, contact, phone, address, leadTime]) => ({ id, code, name, contact, phone, address, leadTime, note: '', active: true, createdAt: ago(80) }));

      const mkItem = (id, code, name, spec, unit, category, source, avgCost, salePrice, stock, safetyStock, leadTime, supplierId) => ({
        id, code, name, spec, unit, category, source, avgCost, salePrice, stock, safetyStock, leadTime, supplierId,
        active: true, createdAt: ago(75), updatedAt: ago(1),
      });
      const items = [
        mkItem('it-rm1001', 'RM-1001', '铝合金型材 6063-T5', '40×40 工业铝型材', '支', 'raw', 'buy', 68, 0, 420, 100, 5, 'sup-1'),
        mkItem('it-rm1002', 'RM-1002', '冷轧钢板', '1.5mm · 1250×2500', '张', 'raw', 'buy', 45, 0, 360, 80, 7, 'sup-1'),
        mkItem('it-rm1003', 'RM-1003', '伺服电机', '750W · 带刹车', '台', 'raw', 'buy', 620, 0, 60, 20, 10, 'sup-2'),
        mkItem('it-rm1004', 'RM-1004', '行星减速机', 'RV40 · 速比 1:20', '台', 'raw', 'buy', 480, 0, 48, 15, 12, 'sup-2'),
        mkItem('it-rm1005', 'RM-1005', '主控板', 'MC-750 · 通用型', '块', 'raw', 'buy', 210, 0, 90, 25, 14, 'sup-3'),
        mkItem('it-rm1006', 'RM-1006', '紧固件套装', 'M6/M8 镀锌', '套', 'raw', 'buy', 12, 0, 1500, 400, 4, 'sup-1'),
        mkItem('it-rm1007', 'RM-1007', '喷涂粉末', '环氧聚酯 · 灰色', 'kg', 'raw', 'buy', 38, 0, 26, 40, 6, 'sup-5'),
        mkItem('it-rm1008', 'RM-1008', '出口包装纸箱', '1200×800×900 五层瓦楞', '个', 'raw', 'buy', 9.5, 0, 380, 200, 3, 'sup-4'),
        mkItem('it-cg4001', 'CG-4001', '工业润滑油', '32# 抗磨液压油 18L', '桶', 'consumable', 'buy', 160, 0, 20, 6, 5, 'sup-5'),
        mkItem('it-sf2001', 'SF-2001', '机架组件', 'XC/FS 系列通用机架', '套', 'semi', 'make', 684, 0, 30, 12, 0, ''),
        mkItem('it-sf2002', 'SF-2002', '驱动模组', '750W 伺服 + RV40 减速机', '套', 'semi', 'make', 1926, 0, 24, 10, 0, ''),
        mkItem('it-fg3001', 'FG-3001', '智能输送机 XC-500', '500mm 带宽 · 2.4m 直线段', '台', 'finished', 'make', 3700, 9800, 9, 3, 0, ''),
        mkItem('it-fg3002', 'FG-3002', '自动分拣单元 FS-200', '交叉带式 · 2000 件/时', '台', 'finished', 'make', 6750, 14800, 4, 2, 0, ''),
      ];

      const mkBom = (id, productId, version, outputQty, lines, ops, note) => ({
        id, productId, version, outputQty,
        lines: lines.map(([itemId, qty, scrapRate]) => ({ itemId, qty, scrapRate: scrapRate || 0 })),
        operations: ops.map(([name, workCenterId, standardHours], index) => ({ id: `${id}-op-${index + 1}`, seq: index + 1, name, workCenterId, standardHours })),
        note: note || '', active: true, createdAt: ago(60), updatedAt: ago(60),
      });
      const bomSf2001 = mkBom('bom-sf2001', 'it-sf2001', 'A.1', 1,
        [['it-rm1001', 6], ['it-rm1002', 4], ['it-rm1006', 8]],
        [['下料', 'wc-cutting', 0.3], ['机加工', 'wc-machining', 0.6], ['装配', 'wc-assembly', 0.5], ['质检', 'wc-qc', 0.2]]);
      const bomSf2002 = mkBom('bom-sf2002', 'it-sf2002', 'A.1', 1,
        [['it-rm1003', 1], ['it-rm1004', 2], ['it-rm1005', 1], ['it-rm1001', 2]],
        [['装配', 'wc-assembly', 0.8], ['调试', 'wc-commissioning', 0.4], ['质检', 'wc-qc', 0.3]]);
      const bomFg3001 = mkBom('bom-fg3001', 'it-fg3001', 'A.2', 1,
        [['it-sf2001', 1], ['it-sf2002', 1], ['it-rm1007', 6], ['it-rm1008', 1], ['it-rm1002', 2], ['it-rm1006', 10]],
        [['下料', 'wc-cutting', 0.3], ['机加工', 'wc-machining', 0.8], ['装配', 'wc-assembly', 1.5], ['喷涂', 'wc-painting', 0.5], ['质检', 'wc-qc', 0.4], ['包装', 'wc-packing', 0.3]],
        '标准配置，含 6kg 喷涂粉末');
      const bomFg3002 = mkBom('bom-fg3002', 'it-fg3002', 'A.1', 1,
        [['it-sf2001', 2], ['it-sf2002', 2], ['it-rm1007', 8], ['it-rm1008', 2], ['it-rm1002', 3], ['it-rm1005', 1]],
        [['下料', 'wc-cutting', 0.2], ['装配', 'wc-assembly', 2.0], ['喷涂', 'wc-painting', 0.8], ['调试', 'wc-commissioning', 1.0], ['质检', 'wc-qc', 0.5], ['包装', 'wc-packing', 0.4]],
        '双机架结构，单台含 2 套驱动模组');
      const boms = [bomSf2001, bomSf2002, bomFg3001, bomFg3002];

      // ---- sales orders ----
      const soF = { id: docNoAt('SO', ago(45), 1), no: docNoAt('SO', ago(45), 1), customerId: 'cus-4', orderDate: ago(45), deliveryDate: soon(-35), status: 'completed', note: '首批试用订单', createdAt: ago(45), updatedAt: ago(38), completedAt: ago(38), confirmedAt: ago(45), lines: [{ id: 'sol-f1', itemId: 'it-fg3002', qty: 1, price: 14700, deliveredQty: 1 }] };
      const soA = { id: docNoAt('SO', ago(25), 1), no: docNoAt('SO', ago(25), 1), customerId: 'cus-1', orderDate: ago(25), deliveryDate: soon(-12), status: 'completed', note: '', createdAt: ago(25), updatedAt: ago(19), completedAt: ago(19), confirmedAt: ago(25), lines: [{ id: 'sol-a1', itemId: 'it-fg3001', qty: 3, price: 9750, deliveredQty: 3 }] };
      const soB = { id: docNoAt('SO', ago(6), 1), no: docNoAt('SO', ago(6), 1), customerId: 'cus-1', orderDate: ago(6), deliveryDate: soon(9), status: 'in_production', note: '客户要求分两批交货', createdAt: ago(6), updatedAt: ago(4), confirmedAt: ago(6), lines: [{ id: 'sol-b1', itemId: 'it-fg3002', qty: 4, price: 14600, deliveredQty: 0 }] };
      const soC = { id: docNoAt('SO', ago(3), 1), no: docNoAt('SO', ago(3), 1), customerId: 'cus-2', orderDate: ago(3), deliveryDate: soon(15), status: 'confirmed', note: '', createdAt: ago(3), updatedAt: ago(3), confirmedAt: ago(2), lines: [{ id: 'sol-c1', itemId: 'it-fg3001', qty: 2, price: 9650, deliveredQty: 0 }] };
      const soD = { id: docNoAt('SO', now, 1), no: docNoAt('SO', now, 1), customerId: 'cus-3', orderDate: ago(0, 9), deliveryDate: soon(25), status: 'draft', note: '待商务确认交期', createdAt: ago(0, 9), updatedAt: ago(0, 9), lines: [{ id: 'sol-d1', itemId: 'it-fg3002', qty: 1, price: 14900, deliveredQty: 0 }] };
      const salesOrders = [soD, soC, soB, soA, soF];

      // ---- purchase orders ----
      const poE = { id: docNoAt('PO', ago(18), 1), no: docNoAt('PO', ago(18), 1), supplierId: 'sup-5', orderDate: ago(18), expectedDate: soon(-12), status: 'received', note: '', createdAt: ago(18), updatedAt: ago(14), orderedAt: ago(18), receivedAt: ago(15), lines: [{ id: 'pol-e1', itemId: 'it-rm1007', qty: 40, price: 39.5, receivedQty: 40 }] };
      const poD = { id: docNoAt('PO', ago(12), 1), no: docNoAt('PO', ago(12), 1), supplierId: 'sup-1', orderDate: ago(12), expectedDate: soon(-7), status: 'received', note: '', createdAt: ago(12), updatedAt: ago(7), orderedAt: ago(12), receivedAt: ago(8), lines: [{ id: 'pol-d1', itemId: 'it-rm1001', qty: 120, price: 67.8, receivedQty: 120 }] };
      const poB = { id: docNoAt('PO', ago(4), 1), no: docNoAt('PO', ago(4), 1), supplierId: 'sup-3', orderDate: ago(4), expectedDate: soon(2), status: 'partial', note: '分两批到货', createdAt: ago(4), updatedAt: ago(1), orderedAt: ago(4), lines: [{ id: 'pol-b1', itemId: 'it-rm1005', qty: 40, price: 205, receivedQty: 20 }] };
      const poA = { id: docNoAt('PO', ago(2), 1), no: docNoAt('PO', ago(2), 1), supplierId: 'sup-2', orderDate: ago(2), expectedDate: soon(5), status: 'ordered', note: '', createdAt: ago(2), updatedAt: ago(2), orderedAt: ago(1), lines: [{ id: 'pol-a1', itemId: 'it-rm1004', qty: 30, price: 470, receivedQty: 0 }, { id: 'pol-a2', itemId: 'it-rm1003', qty: 20, price: 612, receivedQty: 0 }] };
      const poC = { id: docNoAt('PO', now, 1), no: docNoAt('PO', now, 1), supplierId: 'sup-4', orderDate: ago(0, 9), expectedDate: soon(3), status: 'draft', note: '', createdAt: ago(0, 9), updatedAt: ago(0, 9), lines: [{ id: 'pol-c1', itemId: 'it-rm1008', qty: 800, price: 9.2, receivedQty: 0 }] };
      const purchaseOrders = [poC, poA, poB, poD, poE];

      // ---- production orders ----
      const snapshotOf = (bom) => ({ outputQty: bom.outputQty, lines: bom.lines.map((l) => ({ ...l })), operations: bom.operations.map((o) => ({ ...o })) });
      const wo2 = 85; const wo3 = 75; const wo4 = 95;
      const mo0 = {
        id: docNoAt('MO', ago(12), 1), no: docNoAt('MO', ago(12), 1), sourceType: 'stock', salesOrderId: null, salesLineId: null,
        productId: 'it-fg3002', qty: 1, dueDate: ago(2), status: 'completed', issued: true, snapshot: snapshotOf(bomFg3002),
        requirements: requirementsForBom(bomFg3002, 1), materialCost: 5888, laborCost: 319, overheadCost: 496.56, totalCost: 6703.56, unitCost: 6703.56,
        goodQty: 1, scrapQty: 0, note: '', createdAt: ago(12), releasedAt: ago(12), startedAt: ago(11), finishedAt: ago(9), completedAt: ago(6),
        reports: [
          { id: 'rpt-0a', at: ago(11), operationId: 'bom-fg3002-op-2', operationName: '装配', qty: 1, scrapQty: 0, hours: 2.0, worker: '张伟', note: '', rate: wo2, laborCost: 170 },
          { id: 'rpt-0b', at: ago(10), operationId: 'bom-fg3002-op-4', operationName: '调试', qty: 0, scrapQty: 0, hours: 1.2, worker: '王磊', note: '', rate: wo4, laborCost: 114 },
          { id: 'rpt-0c', at: ago(9.5), operationId: 'bom-fg3002-op-5', operationName: '质检', qty: 0, scrapQty: 0, hours: 0.5, worker: '周敏', note: '', rate: 70, laborCost: 35 },
        ],
      };
      const mo1 = {
        id: docNoAt('MO', ago(6), 1), no: docNoAt('MO', ago(6), 1), sourceType: 'sales', salesOrderId: soB.id, salesLineId: 'sol-b1',
        productId: 'it-fg3002', qty: 4, dueDate: soon(9), status: 'in_progress', issued: true, snapshot: snapshotOf(bomFg3002),
        requirements: requirementsForBom(bomFg3002, 4), materialCost: 23552, laborCost: 815.5, overheadCost: 1949.4, totalCost: 26316.9, unitCost: 0,
        goodQty: 2, scrapQty: 0, note: '按销售订单排产', createdAt: ago(6), releasedAt: ago(5), startedAt: ago(4), completedAt: null,
        reports: [
          { id: 'rpt-1a', at: ago(3), operationId: 'bom-fg3002-op-2', operationName: '装配', qty: 2, scrapQty: 0, hours: 5.8, worker: '张伟', note: '首批 2 台完成装配', rate: 85, laborCost: 493 },
          { id: 'rpt-1b', at: ago(2), operationId: 'bom-fg3002-op-3', operationName: '喷涂', qty: 0, scrapQty: 0, hours: 2.4, worker: '李强', note: '', rate: 75, laborCost: 180 },
          { id: 'rpt-1c', at: ago(1), operationId: 'bom-fg3002-op-4', operationName: '调试', qty: 0, scrapQty: 0, hours: 1.5, worker: '王磊', note: '首台联调', rate: 95, laborCost: 142.5 },
        ],
      };
      const mo2 = {
        id: docNoAt('MO', ago(3), 1), no: docNoAt('MO', ago(3), 1), sourceType: 'stock', salesOrderId: null, salesLineId: null,
        productId: 'it-fg3002', qty: 2, dueDate: soon(6), status: 'pending_qc', issued: true, snapshot: snapshotOf(bomFg3002),
        requirements: requirementsForBom(bomFg3002, 2), materialCost: 11776, laborCost: 506, overheadCost: 982.56, totalCost: 13264.56, unitCost: 0,
        goodQty: 2, scrapQty: 0, note: '安全库存补产', createdAt: ago(3), releasedAt: ago(2.8), startedAt: ago(2.5), finishedAt: ago(0.5), completedAt: null,
        reports: [
          { id: 'rpt-2a', at: ago(2), operationId: 'bom-fg3002-op-2', operationName: '装配', qty: 2, scrapQty: 0, hours: 3.2, worker: '张伟', note: '', rate: 85, laborCost: 272 },
          { id: 'rpt-2b', at: ago(1.5), operationId: 'bom-fg3002-op-3', operationName: '喷涂', qty: 0, scrapQty: 0, hours: 1.6, worker: '李强', note: '', rate: 75, laborCost: 120 },
          { id: 'rpt-2c', at: ago(1), operationId: 'bom-fg3002-op-4', operationName: '调试', qty: 0, scrapQty: 0, hours: 1.2, worker: '王磊', note: '', rate: 95, laborCost: 114 },
        ],
      };
      const mo3 = {
        id: docNoAt('MO', now, 1), no: docNoAt('MO', now, 1), sourceType: 'stock', salesOrderId: null, salesLineId: null,
        productId: 'it-fg3002', qty: 4, dueDate: soon(18), status: 'planned', issued: false, snapshot: snapshotOf(bomFg3002),
        requirements: requirementsForBom(bomFg3002, 4), materialCost: 0, laborCost: 0, overheadCost: 0, totalCost: 0, unitCost: 0,
        goodQty: 0, scrapQty: 0, reports: [], note: '月度备货计划', createdAt: ago(0, 9), releasedAt: null, startedAt: null, completedAt: null,
      };
      const productionOrders = [mo3, mo2, mo1, mo0];

      // ---- quality inspections ----
      let qcSeq = 0;
      const qcId = (at) => { qcSeq += 1; return `QC-${compactDate(at)}-${pad(qcSeq, 3)}`; };
      const mkQc = (at, type, refType, refId, refLineId, itemId, qty, extra = {}) => ({
        id: qcId(at), no: '', type, refType, refId, refLineId: refLineId || '', itemId, qty, status: 'pending',
        createdBy: extra.createdBy || 'receive', createdAt: at, note: extra.note || '',
      });
      const qcPendingFqc = mkQc(ago(0.5), 'FQC', 'production', mo2.id, '', 'it-fg3002', 2, { createdBy: 'production' });
      const qcPendingIqc = mkQc(ago(1), 'IQC', 'purchase', poB.id, 'pol-b1', 'it-rm1005', 20);
      const qcPassedRm1001 = mkQc(ago(8), 'IQC', 'purchase', poD.id, 'pol-d1', 'it-rm1001', 120);
      const qcPartialIpqc = mkQc(ago(10), 'IPQC', 'manual', '', '', 'it-sf2001', 5, { createdBy: 'manual', note: '装配过程抽检' });
      const qcPassedRm1007 = mkQc(ago(15), 'IQC', 'purchase', poE.id, 'pol-e1', 'it-rm1007', 40);
      const qcPassedFqcOld = mkQc(ago(9), 'FQC', 'production', mo0.id, '', 'it-fg3002', 1, { createdBy: 'production' });
      const qcPassedIpqc = mkQc(ago(20), 'IPQC', 'manual', '', '', 'it-sf2002', 4, { createdBy: 'manual', note: '驱动模组出厂前抽检' });
      const inspections = [
        { ...qcPendingFqc, no: qcPendingFqc.id },
        { ...qcPendingIqc, no: qcPendingIqc.id },
        { ...qcPassedRm1001, no: qcPassedRm1001.id, status: 'passed', passedQty: 120, defectiveQty: 0, defectDesc: '', inspector: '周敏', inspectedAt: ago(7) },
        { ...qcPartialIpqc, no: qcPartialIpqc.id, status: 'partial', passedQty: 4, defectiveQty: 1, defectDesc: '1 套机架焊缝气孔，已隔离返修', inspector: '周敏', inspectedAt: ago(10) },
        { ...qcPassedRm1007, no: qcPassedRm1007.id, status: 'passed', passedQty: 40, defectiveQty: 0, defectDesc: '', inspector: '周敏', inspectedAt: ago(14) },
        { ...qcPassedFqcOld, no: qcPassedFqcOld.id, status: 'passed', passedQty: 1, defectiveQty: 0, defectDesc: '', inspector: '周敏', inspectedAt: ago(6) },
        { ...qcPassedIpqc, no: qcPassedIpqc.id, status: 'passed', passedQty: 4, defectiveQty: 0, defectDesc: '', inspector: '周敏', inspectedAt: ago(20) },
      ];

      // ---- shipments ----
      const shA = { id: docNoAt('SH', ago(19), 1), no: docNoAt('SH', ago(19), 1), salesOrderId: soA.id, customerId: 'cus-1', at: ago(19), revenue: 29250, cogs: 11100, note: '', lines: [{ itemId: 'it-fg3001', qty: 3, price: 9750, cost: 11100 }] };
      const shF = { id: docNoAt('SH', ago(38), 1), no: docNoAt('SH', ago(38), 1), salesOrderId: soF.id, customerId: 'cus-4', at: ago(38), revenue: 14700, cogs: 6750, note: '', lines: [{ itemId: 'it-fg3002', qty: 1, price: 14700, cost: 6750 }] };
      const shipments = [shA, shF];

      // ---- stock ledger (recent history, balances derived backwards) ----
      const moveSeed = (at, itemId, type, delta, unitCost, refType, refId, note) => ({ at, itemId, type, delta, unitCost, refType, refId, note });
      const movesOldest = [
        moveSeed(ago(19), 'it-fg3001', 'sales_out', -3, 3700, 'salesOrder', soA.id, soA.no),
        moveSeed(ago(15), 'it-rm1007', 'purchase_in', 40, 39.5, 'purchase', poE.id, poE.no),
        moveSeed(ago(8), 'it-rm1001', 'purchase_in', 120, 67.8, 'purchase', poD.id, poD.no),
        moveSeed(ago(4), 'it-sf2001', 'production_issue', -8, 684, 'production', mo1.id, mo1.no),
        moveSeed(ago(4), 'it-sf2002', 'production_issue', -8, 1926, 'production', mo1.id, mo1.no),
        moveSeed(ago(4), 'it-rm1007', 'production_issue', -32, 38, 'production', mo1.id, mo1.no),
        moveSeed(ago(4), 'it-rm1008', 'production_issue', -8, 9.5, 'production', mo1.id, mo1.no),
        moveSeed(ago(4), 'it-rm1002', 'production_issue', -12, 45, 'production', mo1.id, mo1.no),
        moveSeed(ago(4), 'it-rm1005', 'production_issue', -4, 210, 'production', mo1.id, mo1.no),
        moveSeed(ago(2.5), 'it-sf2001', 'production_issue', -4, 684, 'production', mo2.id, mo2.no),
        moveSeed(ago(2.5), 'it-sf2002', 'production_issue', -4, 1926, 'production', mo2.id, mo2.no),
        moveSeed(ago(2.5), 'it-rm1007', 'production_issue', -16, 38, 'production', mo2.id, mo2.no),
        moveSeed(ago(2.5), 'it-rm1008', 'production_issue', -4, 9.5, 'production', mo2.id, mo2.no),
        moveSeed(ago(2.5), 'it-rm1002', 'production_issue', -6, 45, 'production', mo2.id, mo2.no),
        moveSeed(ago(2.5), 'it-rm1005', 'production_issue', -2, 210, 'production', mo2.id, mo2.no),
        moveSeed(ago(1), 'it-rm1005', 'purchase_in', 20, 205, 'purchase', poB.id, poB.no),
      ];
      const runningBalance = {};
      for (const it of items) runningBalance[it.id] = it.stock;
      const stockMoves = [];
      for (let i = movesOldest.length - 1; i >= 0; i -= 1) {
        const m = movesOldest[i];
        const balanceAfter = qtyRound(runningBalance[m.itemId]);
        runningBalance[m.itemId] = qtyRound(runningBalance[m.itemId] - m.delta);
        stockMoves.push({
          id: `mv-seed-${pad(i + 1, 2)}`, at: m.at, itemId: m.itemId, type: m.type, qty: m.delta, unitCost: m.unitCost,
          amount: money(Math.abs(m.delta) * m.unitCost), balanceAfter, refType: m.refType, refId: m.refId, note: m.note,
        });
      }

      // ---- equipment ----
      const mkAsset = (id, name, category, model, location, criticality, status, owner, purchaseAgo, warrantyDays) => ({
        id, code: id, name, category, model, location, criticality, status, owner,
        purchaseDate: addDays(now, -purchaseAgo), warrantyUntil: addDays(now, -purchaseAgo + warrantyDays),
        failureMode: FAILURE_MODES[category], createdAt: addDays(now, -purchaseAgo), updatedAt: ago(1),
      });
      const assets = [
        mkAsset('EQ-0101', '五轴加工中心 #1', 'cnc-machining', 'DMU 50 eVo', '一号车间 · A 线', 'A', 'running', '李强', 620, 730),
        mkAsset('EQ-0102', '注塑机 #1', 'injection', 'MA 1600III', '二号车间 · B 线', 'A', 'running', '赵敏', 800, 730),
        mkAsset('EQ-0103', '六轴焊接机器人', 'robotics', 'M-20iD/25', '焊装车间 · 3 号工位', 'A', 'maintenance', '孙浩', 530, 730),
        mkAsset('EQ-0104', '螺杆式空压机', 'power', 'GA 90 VSD+', '动力站 · 空压机房', 'B', 'running', '周凯', 920, 730),
        mkAsset('EQ-0105', '光纤激光切割机', 'cutting', 'OPTIPLEX 3015', '一号车间 · 激光切割区', 'B', 'standby', '陈晨', 430, 730),
      ];
      const sensorOverrides = {
        'EQ-0101': { temperature: { current: 76.5, slope: 0.8, ripple: 0.25 }, vibration: { current: 5.42, slope: 0.18, ripple: 0.04 }, current: { current: 29.6, slope: 0.35, ripple: 0.25 }, oil: { current: 5.4, slope: 0.05, ripple: 0.1 } },
        'EQ-0102': { temperature: { current: 75, slope: 0.35, ripple: 0.2 }, vibration: { current: 3.1, slope: 0.08, ripple: 0.03 }, current: { current: 38.5, slope: 0.15, ripple: 0.2 }, oil: { current: 8.6, slope: 0.15, ripple: 0.05 } },
        'EQ-0103': { temperature: { current: 73, slope: 0.2, ripple: 0.2 }, vibration: { current: 4.8, slope: 0.35, ripple: 0.04 }, current: { current: 22.3, slope: 0.08, ripple: 0.1 }, oil: { current: 6.4, slope: 0.06, ripple: 0.05 } },
        'EQ-0104': { temperature: { current: 88.8, slope: 0.35, ripple: 0.25 }, vibration: { current: 2.8, slope: 0.03, ripple: 0.03 }, current: { warn: 135, alarm: 155, current: 131, slope: 0.4, ripple: 0.3 }, oil: { current: 3.6, slope: 0.03, ripple: 0.05 } },
        'EQ-0105': { temperature: { current: 38.6, slope: 0.08, ripple: 0.15 }, vibration: { current: 2.1, slope: 0.02, ripple: 0.02 }, current: { current: 14.2, slope: 0.03, ripple: 0.1 }, oil: { current: 3.1, slope: 0.02, ripple: 0.04 } },
      };
      const sensors = assets.flatMap((asset) => makeSensors(asset.id, asset.category, now, sensorOverrides[asset.id] || {}));

      const maintenance = [
        { id: docNoAt('WO', now, 1), no: docNoAt('WO', now, 1), assetId: 'EQ-0101', type: 'predictive', priority: 'P2', title: '主轴轴承振动劣化预警', description: '振动读数持续升高，建议在下一次计划停机窗口检查主轴轴承及润滑状态。', status: 'open', reportedAt: ago(0, 9), laborHours: 0, cost: 0, completedAt: null },
        { id: docNoAt('WO', ago(1), 1), no: docNoAt('WO', ago(1), 1), assetId: 'EQ-0104', type: 'corrective', priority: 'P1', title: '空压机主机温度持续偏高', description: '排气温度逼近告警阈值，检查冷却器与风扇运行情况。', status: 'open', reportedAt: ago(1), laborHours: 0, cost: 0, completedAt: null },
        { id: docNoAt('WO', ago(2), 1), no: docNoAt('WO', ago(2), 1), assetId: 'EQ-0103', type: 'preventive', priority: 'P2', title: '减速机润滑脂更换与复检', description: '按保养周期更换 J1-J3 减速机润滑脂，完成后复测振动。', status: 'in_progress', reportedAt: ago(2), startedAt: ago(1), laborHours: 0, cost: 0, completedAt: null },
        { id: docNoAt('WO', ago(18), 1), no: docNoAt('WO', ago(18), 1), assetId: 'EQ-0105', type: 'corrective', priority: 'P3', title: '切割头镜片清洁', description: '切割断面粗糙，清洁保护镜片后恢复正常。', status: 'completed', reportedAt: ago(18), startedAt: ago(18), laborHours: 1.5, cost: 380, completedAt: ago(17), note: '已更换保护镜片' },
        { id: docNoAt('WO', ago(26), 1), no: docNoAt('WO', ago(26), 1), assetId: 'EQ-0102', type: 'preventive', priority: 'P3', title: '液压油及滤芯更换', description: '季度保养：更换液压油、滤芯并清洗油箱。', status: 'completed', reportedAt: ago(26), startedAt: ago(25), laborHours: 3.5, cost: 1250, completedAt: ago(24) },
      ];

      const activity = [
        { id: 'act-seed-1', at: ago(0, 9.5), code: 'activity.moCreated', data: { no: mo3.no, name: '自动分拣单元 FS-200', qty: 4 } },
        { id: 'act-seed-2', at: ago(0.5), code: 'activity.moFinished', data: { no: mo2.no } },
        { id: 'act-seed-3', at: ago(1), code: 'activity.poReceived', data: { no: poB.no, qty: 20 } },
        { id: 'act-seed-4', at: ago(1), code: 'activity.maintCreated', data: { no: docNoAt('WO', now, 1), asset: '五轴加工中心 #1', title: '主轴轴承振动劣化预警' } },
        { id: 'act-seed-5', at: ago(2), code: 'activity.moReported', data: { no: mo1.no, qty: 2 } },
        { id: 'act-seed-6', at: ago(10), code: 'activity.qcPartial', data: { no: qcPartialIpqc.id, item: '机架组件', passed: 4, qty: 5 } },
        { id: 'act-seed-7', at: ago(19), code: 'activity.shipped', data: { no: soA.no, amount: 29250 } },
      ];

      return {
        version: DATA_VERSION, updatedAt: now, settings: { overheadRate: 8, defaultLaborRate: 80 },
        items, boms, customers, suppliers, workCenters, salesOrders, productionOrders, purchaseOrders, inspections, shipments, stockMoves, assets, sensors, maintenance, activity,
      };
    }
