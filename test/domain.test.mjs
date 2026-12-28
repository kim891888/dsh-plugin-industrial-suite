import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
const day = 24 * 60 * 60 * 1000;
const now = new Date(2026, 11, 28, 12, 0, 0).getTime();

let captured = null;
let styleText = '';
let styleRemoved = 0;
const sandbox = {
  window: { __ModuleLoader__: { load(definition) { captured = definition; } } },
  document: {
    createElement() { return { dataset: {}, textContent: '', remove() { styleRemoved += 1; } }; },
    head: { appendChild(node) { styleText = node.textContent; } },
  },
  console,
};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
assert.ok(captured, 'client module registers with the DSH module loader');
assert.equal(captured.id, 'dsh-plugin-industrial-suite');

const componentStub = new Proxy({}, { get: () => () => null });
const mod = captured.factory(() => componentStub);
assert.equal(typeof mod.apply, 'function');
assert.deepEqual([...mod.inject].sort(), ['locale', 'slots']);
assert.equal(typeof mod.App, 'function');
assert.ok(mod.CSS_TEXT.includes('.is-root'));
assert.ok(mod.DICTS.zh && mod.DICTS.en);
const T = mod.__test;

// Full locale parity.
const zhKeys = Object.keys(mod.DICTS.zh).sort();
const enKeys = Object.keys(mod.DICTS.en).sort();
assert.deepEqual(zhKeys, enKeys, 'zh/en dictionaries have identical key sets');
for (const key of zhKeys) {
  assert.ok(String(mod.DICTS.zh[key]).length > 0, `zh value for ${key}`);
  assert.ok(String(mod.DICTS.en[key]).length > 0, `en value for ${key}`);
}

// Every literal t('...') usage in the sources resolves in both dictionaries.
const srcDir = path.join(root, 'src');
for (const file of fs.readdirSync(srcDir).filter((name) => name.endsWith('.js'))) {
  const text = fs.readFileSync(path.join(srcDir, file), 'utf8');
  for (const match of text.matchAll(/\bt\(\s*'([^']+)'/g)) {
    assert.ok(match[1] in mod.DICTS.zh, `zh dictionary has ${match[1]} (used in ${file})`);
    assert.ok(match[1] in mod.DICTS.en, `en dictionary has ${match[1]} (used in ${file})`);
  }
}

// The apply path registers dictionaries, scoped CSS and both slots.
let registeredDicts = null;
const registrations = [];
const cleanups = [];
const localeStub = {
  bind(ns) {
    assert.equal(ns, 'dsh-plugin-industrial-suite');
    return (key, params) => {
      let value = (registeredDicts && registeredDicts.zh && registeredDicts.zh[key]) || key;
      if (params) value = value.replace(/\{(\w+)\}/g, (_, name) => (name in params ? String(params[name]) : `{${name}}`));
      return value;
    };
  },
  register(ns, dicts) { registeredDicts = dicts; return () => {}; },
  subscribe() { return () => {}; },
  getSnapshot() { return { active: 'zh', locales: [], revision: 1 }; },
};
const ctx = {
  locale: localeStub,
  slots: {
    register(options, render) { return { options, render, dispose() {} }; },
    inject(name, callback) {
      const reg = callback();
      registrations.push({ name, register: reg });
      return () => { if (reg && typeof reg.dispose === 'function') reg.dispose(); };
    },
  },
  effect(fn) { cleanups.push(fn()); },
};
mod.apply(ctx);
assert.ok(registeredDicts, 'dictionaries registered');
assert.ok(styleText.includes('.is-root'), 'scoped CSS installed');
assert.equal(registrations.length, 2);
assert.ok(registrations.every((r) => r.register && r.register.options));
assert.equal(cleanups.length, 3);
for (const cleanup of cleanups) if (typeof cleanup === 'function') cleanup();
assert.equal(styleRemoved, 1, 'style removed on dispose');

// ---- seed sanity -------------------------------------------------------
const seeded = T.seedState(now);
assert.equal(seeded.items.length, 13);
assert.equal(seeded.salesOrders.length, 5);
assert.equal(seeded.productionOrders.length, 4);
assert.equal(seeded.purchaseOrders.length, 5);
assert.equal(seeded.assets.length, 5);
assert.equal(seeded.sensors.length, 20);
const seededJson = JSON.stringify(seeded);

let analytics = T.computeAnalytics(seeded, now);
assert.equal(analytics.revenue, 29250);
assert.equal(analytics.cogs, 11100);
assert.equal(analytics.profit, 18150);
assert.equal(analytics.openOrderValue, 77700);
assert.equal(analytics.wipCost, 39581.46);
assert.equal(analytics.pendingQc, 2);
assert.equal(analytics.pendingQcByType.IQC, 1);
assert.equal(analytics.pendingQcByType.FQC, 1);
assert.equal(analytics.lowStockItems.length, 1);
assert.equal(analytics.lowStockItems[0].id, 'it-rm1007');
assert.equal(analytics.shortages.length, 1);
assert.equal(analytics.shortages[0].itemId, 'it-rm1007');
assert.equal(analytics.shortages[0].short, 6);
assert.equal(analytics.riskCounts.high >= 1, true);
assert.equal(analytics.trend.length, 6);
assert.equal(analytics.inventoryValue > 0, true);

// Stock ledger seed balances line up with current stock.
for (const item of seeded.items) {
  const latestMove = seeded.stockMoves.find((m) => m.itemId === item.id);
  if (latestMove) assert.equal(latestMove.balanceAfter, item.stock, `latest move balance for ${item.code}`);
}

// ---- end-to-end flow ----------------------------------------------------
let state = seeded;

// 1) sales order lifecycle
let r = T.createSalesOrder(state, {
  customerId: 'cus-2', orderDate: now, deliveryDate: now + 10 * day,
  lines: [{ itemId: 'it-fg3002', qty: 2, price: 14000 }, { itemId: 'it-cg4001', qty: 1, price: 200 }],
  note: 'flow test',
}, now);
assert.equal(r.ok, true);
assert.equal(r.order.status, 'draft');
assert.equal(T.salesOrderAmount(r.order), 28200);
state = r.state;
r = T.confirmSalesOrder(state, r.order.id, now);
assert.equal(r.ok, true);
state = r.state;
const soId = state.salesOrders[state.salesOrders.length - 1].id;
assert.equal(state.salesOrders.find((o) => o.id === soId).status, 'confirmed');

// duplicate / invalid master data
assert.equal(T.createItem(state, { code: 'RM-1001', name: 'dup', category: 'raw' }, now).ok, false);
assert.equal(T.createItem(state, { code: 'RM-9001', name: '', category: 'raw' }, now).ok, false);
const newItem = T.createItem(state, { code: 'RM-9001', name: '测试物料', category: 'raw', unit: '个', avgCost: 10, stock: 5, safetyStock: 2 }, now);
assert.equal(newItem.ok, true);
assert.equal(newItem.item.stock, 5);
assert.equal(newItem.state.stockMoves[0].type, 'adjust_in');
state = newItem.state;

// 2) plan from sales & issue materials
r = T.createProductionFromSales(state, { salesOrderId: soId, salesLineId: state.salesOrders.find((o) => o.id === soId).lines[0].id, qty: 2, dueDate: now + 8 * day }, now);
assert.equal(r.ok, true);
const moId = r.order.id;
state = r.state;
assert.equal(state.salesOrders.find((o) => o.id === soId).status, 'in_production');
assert.equal(r.order.requirements.find((x) => x.itemId === 'it-rm1007').qty, 16);
// cannot over-plan
assert.equal(T.createProductionFromSales(state, { salesOrderId: soId, salesLineId: state.salesOrders.find((o) => o.id === soId).lines[0].id, qty: 1 }, now).ok, false);
// starting before release is rejected
assert.equal(T.startProduction(state, moId, now).error, 'invalid_state');
r = T.releaseProductionOrder(state, moId, now); assert.equal(r.ok, true); state = r.state;
r = T.startProduction(state, moId, now);
assert.equal(r.ok, true);
assert.equal(r.materialCost, 11776);
state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-rm1007').stock, 10);
assert.equal(state.productionOrders.find((o) => o.id === moId).status, 'in_progress');

// 3) reporting & costing, then FQC pass
r = T.reportProduction(state, moId, { operationId: 'bom-fg3002-op-2', qty: 2, hours: 4, worker: '张伟' }, now);
assert.equal(r.ok, true);
state = r.state;
let mo = state.productionOrders.find((o) => o.id === moId);
assert.equal(mo.goodQty, 2);
assert.equal(mo.laborCost, 340);
assert.equal(mo.overheadCost, 969.28);
assert.equal(mo.totalCost, 13085.28);
r = T.finishProduction(state, moId, now);
assert.equal(r.ok, true);
const fqcId = r.inspectionId;
state = r.state;
assert.equal(state.productionOrders.find((o) => o.id === moId).status, 'pending_qc');
assert.equal(T.startProduction(state, moId, now).ok, false);
r = T.inspectOrder(state, fqcId, { passedQty: 2, inspector: '周敏' }, now);
assert.equal(r.ok, true);
state = r.state;
mo = state.productionOrders.find((o) => o.id === moId);
assert.equal(mo.status, 'completed');
assert.equal(mo.unitCost, 6542.64);
const fg = state.items.find((i) => i.id === 'it-fg3002');
assert.equal(fg.stock, 6);
assert.equal(r.stockIn, 2);
const prevAvg = seeded.items.find((i) => i.id === 'it-fg3002').avgCost;
assert.ok(fg.avgCost < prevAvg, 'new average cost reflects actual production cost');
assert.equal(state.inspections.find((i) => i.id === fqcId).status, 'passed');

// 4) partial inspections: create FQC via a short production run, pass part, scrap rest
r = T.createProductionOrder(state, { productId: 'it-fg3001', qty: 1, dueDate: now + 6 * day }, now);
assert.equal(r.ok, true);
const mo2Id = r.order.id; state = r.state;
state = T.releaseProductionOrder(state, mo2Id, now).state;
r = T.startProduction(state, mo2Id, now); assert.equal(r.ok, true); state = r.state;
state = T.reportProduction(state, mo2Id, { operationId: 'bom-fg3001-op-3', qty: 1, scrapQty: 0, hours: 2 }, now).state;
r = T.finishProduction(state, mo2Id, now); assert.equal(r.ok, true);
const fqc2 = r.inspectionId; state = r.state;
const beforeFg3001 = state.items.find((i) => i.id === 'it-fg3001').stock;
const fqc2qty = state.inspections.find((i) => i.id === fqc2).qty;
assert.equal(fqc2qty, 1);
r = T.inspectOrder(state, fqc2, { passedQty: 0.6, defectDesc: '外观划伤', inspector: '周敏' }, now);
assert.equal(r.ok, true);
state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-fg3001').stock, beforeFg3001 + 0.6);
assert.equal(state.productionOrders.find((o) => o.id === mo2Id).scrapQty, 0.4);
assert.equal(state.inspections.find((i) => i.id === fqc2).status, 'partial');

// 5) shipping: partial, then complete
const so = state.salesOrders.find((o) => o.id === soId);
const fgLine = so.lines.find((l) => l.itemId === 'it-fg3002');
const stockBeforeShip = state.items.find((i) => i.id === 'it-fg3002').stock;
r = T.shipSalesOrder(state, { salesOrderId: soId, lines: [{ lineId: fgLine.id, qty: 1 }] }, now);
assert.equal(r.ok, true);
state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-fg3002').stock, stockBeforeShip - 1);
assert.equal(state.salesOrders.find((o) => o.id === soId).lines.find((l) => l.id === fgLine.id).deliveredQty, 1);
assert.equal(state.salesOrders.find((o) => o.id === soId).status, 'in_production');
assert.equal(r.shipment.revenue, 14000);
r = T.shipSalesOrder(state, { salesOrderId: soId, lines: [{ lineId: fgLine.id, qty: 1 }] }, now);
state = r.state;
r = T.shipSalesOrder(state, { salesOrderId: soId, lines: [{ lineId: so.lines[1].id, qty: 1 }] }, now);
assert.equal(r.ok, true);
state = r.state;
assert.equal(state.salesOrders.find((o) => o.id === soId).status, 'completed');
assert.equal(state.items.find((i) => i.id === 'it-cg4001').stock, 19);
// over-shipment is rejected
assert.equal(T.shipSalesOrder(state, { salesOrderId: soId, lines: [{ lineId: fgLine.id, qty: 1 }] }, now).ok, false);

// 6) purchase receipt, quality gate and supplier return
r = T.createPurchaseOrder(state, { supplierId: 'sup-5', lines: [{ itemId: 'it-rm1007', qty: 50, price: 40 }] }, now);
assert.equal(r.ok, true);
const poId = r.order.id; state = r.state;
assert.equal(T.receivePurchaseOrder(state, { purchaseOrderId: poId, receipts: [{ lineId: state.purchaseOrders.find((o) => o.id === poId).lines[0].id, qty: 30 }] }, now).error, 'invalid_state');
state = T.submitPurchaseOrder(state, poId, now).state;
r = T.receivePurchaseOrder(state, { purchaseOrderId: poId, receipts: [{ lineId: state.purchaseOrders.find((o) => o.id === poId).lines[0].id, qty: 30 }] }, now);
assert.equal(r.ok, true);
state = r.state;
assert.equal(state.purchaseOrders.find((o) => o.id === poId).status, 'partial');
assert.equal(state.items.find((i) => i.id === 'it-rm1007').stock, 34);
const iqcId = r.inspectionIds[0];
assert.equal(state.inspections.find((i) => i.id === iqcId).type, 'IQC');
r = T.inspectOrder(state, iqcId, { passedQty: 26, defectDesc: '受潮结块', inspector: '周敏' }, now);
assert.equal(r.ok, true); state = r.state;
assert.equal(state.inspections.find((i) => i.id === iqcId).status, 'partial');
assert.equal(state.items.find((i) => i.id === 'it-rm1007').stock, 30, 'defective 4kg returned to supplier');
assert.equal(state.purchaseOrders.find((o) => o.id === poId).lines[0].receivedQty, 26);
const avgAfterReturn = state.items.find((i) => i.id === 'it-rm1007').avgCost;

// second receipt completes the order
r = T.receivePurchaseOrder(state, { purchaseOrderId: poId, receipts: [{ lineId: state.purchaseOrders.find((o) => o.id === poId).lines[0].id, qty: 24 }] }, now);
assert.equal(r.ok, true); state = r.state;
assert.equal(state.purchaseOrders.find((o) => o.id === poId).status, 'received');
const iqc2 = r.inspectionIds[0];
r = T.inspectOrder(state, iqc2, { passedQty: 24, inspector: '周敏' }, now);
assert.equal(r.ok, true); state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-rm1007').avgCost > avgAfterReturn, true, 'weighted average updated on receipt');

// full rejection returns everything and rolls the line back
const rpo = T.createPurchaseOrder(state, { supplierId: 'sup-1', lines: [{ itemId: 'it-rm1006', qty: 10, price: 13 }] }, now);
assert.equal(rpo.ok, true);
state = T.submitPurchaseOrder(rpo.state, rpo.order.id, now).state;
const rollbackPo = state.purchaseOrders.find((o) => o.id === rpo.order.id);
const stock1006 = state.items.find((i) => i.id === 'it-rm1006').stock;
r = T.receivePurchaseOrder(state, { purchaseOrderId: rollbackPo.id, receipts: [{ lineId: rollbackPo.lines[0].id, qty: 10 }] }, now);
state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-rm1006').stock, stock1006 + 10);
r = T.inspectOrder(state, r.inspectionIds[0], { passedQty: 0, defectDesc: '规格不符' }, now);
assert.equal(r.ok, true); state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-rm1006').stock, stock1006);
assert.equal(state.purchaseOrders.find((o) => o.id === rollbackPo.id).lines[0].receivedQty, 0);
assert.equal(state.purchaseOrders.find((o) => o.id === rollbackPo.id).status, 'ordered');

// 7) shortage blocks material issue
r = T.createProductionOrder(state, { productId: 'it-fg3002', qty: 100, dueDate: now + 30 * day }, now);
state = r.state; const bigMo = r.order.id;
state = T.releaseProductionOrder(state, bigMo, now).state;
r = T.startProduction(state, bigMo, now);
assert.equal(r.ok, false);
assert.equal(r.error, 'shortage');
assert.ok(r.shortages.length >= 1);
state = T.cancelProductionOrder(state, bigMo, now).state;
assert.equal(state.productionOrders.find((o) => o.id === bigMo).status, 'cancelled');

// 7b) fully scrapped production closes and frees the sales line for re-planning
const rso = T.createSalesOrder(state, { customerId: 'cus-1', lines: [{ itemId: 'it-fg3001', qty: 1, price: 9000 }] }, now);
assert.equal(rso.ok, true);
state = T.confirmSalesOrder(rso.state, rso.order.id, now).state;
let mres = T.createProductionFromSales(state, { salesOrderId: rso.order.id, salesLineId: rso.order.lines[0].id, qty: 1, dueDate: now + 5 * day }, now);
assert.equal(mres.ok, true);
const scrapMoId = mres.order.id;
state = T.releaseProductionOrder(mres.state, scrapMoId, now).state;
mres = T.startProduction(state, scrapMoId, now); assert.equal(mres.ok, true); state = mres.state;
mres = T.reportProduction(state, scrapMoId, { operationId: 'bom-fg3001-op-3', qty: 0, scrapQty: 1, hours: 1 }, now);
assert.equal(mres.ok, true); state = mres.state;
const stock3001Before = state.items.find((i) => i.id === 'it-fg3001').stock;
mres = T.finishProduction(state, scrapMoId, now);
assert.equal(mres.ok, true);
assert.equal(mres.closedAsScrap, true);
assert.equal(mres.inspectionId, null);
state = mres.state;
assert.equal(state.productionOrders.find((o) => o.id === scrapMoId).status, 'completed');
assert.equal(state.productionOrders.find((o) => o.id === scrapMoId).goodQty, 0);
assert.equal(state.items.find((i) => i.id === 'it-fg3001').stock, stock3001Before, 'no stock received from a fully scrapped order');
// the same sales line can be planned again because the scrapped order covers zero good units
mres = T.createProductionFromSales(state, { salesOrderId: rso.order.id, salesLineId: rso.order.lines[0].id, qty: 1, dueDate: now + 6 * day }, now);
assert.equal(mres.ok, true, 'the scrapped sales line can be re-planned');
state = mres.state;

// 8) inventory adjustment
const stockBeforeAdj = state.items.find((i) => i.id === 'it-cg4001').stock;
r = T.adjustStock(state, 'it-cg4001', 5, '盘盈', now); assert.equal(r.ok, true); state = r.state;
r = T.adjustStock(state, 'it-cg4001', -(stockBeforeAdj + 5 + 1), '', now);
assert.equal(r.ok, false); assert.equal(r.error, 'insufficient');
r = T.adjustStock(state, 'it-cg4001', -2, '领用', now); assert.equal(r.ok, true); state = r.state;
assert.equal(state.items.find((i) => i.id === 'it-cg4001').stock, stockBeforeAdj + 3);

// 9) equipment predictive & maintenance
const assetId = 'EQ-0101';
const beforeHealth = T.computeAnalytics(state, now).analysisByAsset.get(assetId).health;
r = T.collectReadings(state, { assetId, readings: { temperature: 40, vibration: 1.2, current: 12, oil: 2 } }, now);
assert.equal(r.ok, true); state = r.state;
const afterHealth = T.computeAnalytics(state, now).analysisByAsset.get(assetId).health;
assert.ok(afterHealth > beforeHealth, 'health recovers after benign readings');
r = T.collectReadings(state, { assetId, readings: { temperature: 95, vibration: 6, current: 40, oil: 10 } }, now);
state = r.state;
assert.equal(T.computeAnalytics(state, now).analysisByAsset.get(assetId).risk, 'high');
assert.equal(T.collectReadings(state, { assetId, readings: { temperature: -5 } }, now).ok, false);
r = T.createMaintenanceOrder(state, { assetId, type: 'predictive', priority: 'P1', title: '主轴检查' }, now);
assert.equal(r.ok, true); state = r.state;
const maintId = r.order.id;
state = T.transitionMaintenance(state, maintId, 'start', {}, now).state;
assert.equal(state.assets.find((a) => a.id === assetId).status, 'maintenance');
state = T.transitionMaintenance(state, maintId, 'complete', { laborHours: 2, cost: 500, note: '已更换' }, now).state;
assert.equal(state.assets.find((a) => a.id === assetId).status, 'running');
assert.equal(state.maintenance.find((o) => o.id === maintId).cost, 500);
assert.equal(T.createMaintenanceOrder(state, { assetId: 'nope', title: 'x' }, now).ok, false);

// 10) BOM update deactivates previous versions
const beforeBoms = state.boms.filter((b) => b.productId === 'it-fg3001' && b.active).length;
assert.equal(beforeBoms, 1);
r = T.saveBom(state, {
  productId: 'it-fg3001', version: 'B.1', outputQty: 1,
  lines: [{ itemId: 'it-sf2001', qty: 1 }, { itemId: 'it-sf2002', qty: 1 }, { itemId: 'it-rm1007', qty: 5 }],
  operations: [{ name: '装配', workCenterId: 'wc-assembly', standardHours: 1.4 }],
}, now);
assert.equal(r.ok, true);
state = r.state;
assert.equal(state.boms.filter((b) => b.productId === 'it-fg3001' && b.active).length, 1);
assert.equal(T.getActiveBom(state, 'it-fg3001').version, 'B.1');
assert.equal(T.saveBom(state, { productId: 'it-fg3001', outputQty: 1, lines: [{ itemId: 'it-fg3001', qty: 1 }] }, now).ok, false);
assert.equal(T.saveBom(state, { productId: 'it-fg3001', outputQty: 0, lines: [{ itemId: 'it-rm1007', qty: 1 }] }, now).ok, false);

// 11) settings repricing helper
const repriced = T.repriceProduction({ settings: { overheadRate: 20 } }, { materialCost: 100, laborCost: 50 });
assert.equal(repriced.overheadCost, 30);
assert.equal(repriced.totalCost, 180);

// 12) immutability & portability
assert.equal(JSON.stringify(seeded), seededJson, 'seed state was never mutated by actions');
const exported = T.exportableState(state);
const restored = T.normalizeState(JSON.parse(JSON.stringify(exported)));
assert.equal(restored.items.length, state.items.length);
assert.equal(restored.salesOrders.length, state.salesOrders.length);
assert.equal(T.computeAnalytics(restored, now).revenue, T.computeAnalytics(state, now).revenue);
assert.throws(() => T.normalizeState(null));
assert.throws(() => T.normalizeState({}));
assert.throws(() => T.normalizeState({ items: 'nope' }));
assert.equal(T.importSummary({ nope: true }).ok, false);
assert.equal(T.importSummary(exported).ok, true);
assert.equal(T.dateKey(now), '2026-12-28');
assert.equal(T.parseDateInput('2026-12-28'), new Date(2026, 11, 28, 12).getTime());
assert.equal(T.parseDateInput('2026-02-30'), null);
assert.ok(T.formatMoney(123456, 'zh-CN').includes('123,456'));

console.log('domain tests passed:', {
  items: state.items.length,
  salesOrders: state.salesOrders.length,
  productionOrders: state.productionOrders.length,
  purchaseOrders: state.purchaseOrders.length,
  inspections: state.inspections.length,
  localeKeys: zhKeys.length,
  revenue: T.computeAnalytics(state, now).revenue,
  highRisk: T.computeAnalytics(state, now).riskCounts.high,
});
