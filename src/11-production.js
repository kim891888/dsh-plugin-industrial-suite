    // =====================================================================
    // Production: plans, material issue, reporting, completion & costing
    // =====================================================================
    function requirementsForBom(bom, qty) {
      const factor = Number(qty) / (bom.outputQty || 1);
      const merged = new Map();
      for (const line of bom.lines || []) {
        const need = qtyRound(line.qty * factor * (1 + (line.scrapRate || 0) / 100));
        merged.set(line.itemId, qtyRound((merged.get(line.itemId) || 0) + need));
      }
      return Array.from(merged.entries()).map(([itemId, need]) => ({ itemId, qty: need }));
    }
    function repriceProduction(state, doc) {
      const rate = state.settings && isNonNegative(state.settings.overheadRate) ? Number(state.settings.overheadRate) : 0;
      const overheadCost = money((doc.materialCost + doc.laborCost) * rate / 100);
      return { ...doc, overheadCost, totalCost: money(doc.materialCost + doc.laborCost + overheadCost) };
    }
    function computeShortage(state, order) {
      if (!order || order.issued || !['planned', 'released'].includes(order.status)) return [];
      const shortages = [];
      for (const req of order.requirements || []) {
        const item = findItem(state, req.itemId);
        const have = item ? item.stock : 0;
        if (have + EPS < req.qty) shortages.push({ itemId: req.itemId, need: req.qty, have, short: qtyRound(req.qty - have) });
      }
      return shortages;
    }
    function productionProgress(order) {
      const total = order.qty || 0;
      const done = (order.goodQty || 0) + (order.scrapQty || 0);
      return total > 0 ? clamp((done / total) * 100, 0, 100) : 0;
    }
    function createProductionOrder(state, input, now = Date.now()) {
      const product = findItem(state, input.productId);
      if (!product) return fail('required');
      if (!isPositive(input.qty)) return fail('invalid_qty');
      const bom = getActiveBom(state, product.id);
      if (!bom) return fail('no_bom');
      const qty = qtyRound(Number(input.qty));
      let salesOrder = null; let salesLine = null;
      if (input.salesOrderId) {
        salesOrder = findIn(state.salesOrders, input.salesOrderId);
        if (!salesOrder || !['confirmed', 'in_production'].includes(salesOrder.status)) return fail('invalid_state');
        if (input.salesLineId) {
          salesLine = (salesOrder.lines || []).find((l) => l.id === input.salesLineId);
          if (!salesLine || salesLine.itemId !== product.id) return fail('invalid');
          const remaining = salesLine.qty - (salesLine.deliveredQty || 0) - activeLinkedQty(state, salesOrder.id, salesLine.id);
          if (qty > remaining + EPS) return fail('over_remaining');
        }
      }
      const dueDate = isDate(input.dueDate) ? input.dueDate : addDays(now, 14);
      const operations = (bom.operations || []).map((op) => ({ ...op }));
      const no = nextDocNo('MO', state.productionOrders, now);
      const order = {
        id: no, no, sourceType: salesOrder ? 'sales' : 'stock', salesOrderId: salesOrder ? salesOrder.id : null,
        salesLineId: salesLine ? salesLine.id : null, productId: product.id, qty, dueDate,
        status: 'planned', issued: false,
        snapshot: {
          outputQty: bom.outputQty,
          lines: (bom.lines || []).map((l) => ({ ...l })),
          operations,
        },
        requirements: requirementsForBom(bom, qty),
        materialCost: 0, laborCost: 0, overheadCost: 0, totalCost: 0, unitCost: 0,
        goodQty: 0, scrapQty: 0, reports: [], note: clean(input.note), createdAt: now, updatedAt: now,
      };
      let next = { ...state, productionOrders: [...(state.productionOrders || []), order] };
      if (salesOrder) {
        if (salesOrder.status === 'confirmed') {
          next = replaceDoc(next, 'salesOrders', salesOrder.id, (doc) => ({ ...doc, status: 'in_production', updatedAt: now }));
        }
      }
      return ok(withActivity(next, 'activity.moCreated', { no, name: product.name, qty }, now), { order });
    }
    function createProductionFromSales(state, input, now = Date.now()) {
      const order = findIn(state.salesOrders, input.salesOrderId);
      if (!order) return fail('missing');
      if (!['confirmed', 'in_production'].includes(order.status)) return fail('invalid_state');
      const line = (order.lines || []).find((l) => l.id === input.salesLineId);
      if (!line) return fail('missing');
      const remaining = line.qty - (line.deliveredQty || 0) - activeLinkedQty(state, order.id, line.id);
      if (!isPositive(input.qty)) return fail('invalid_qty');
      if (Number(input.qty) > remaining + EPS) return fail('over_remaining');
      return createProductionOrder(state, {
        productId: line.itemId, qty: Number(input.qty), dueDate: isDate(input.dueDate) ? input.dueDate : order.deliveryDate,
        salesOrderId: order.id, salesLineId: line.id, note: input.note || '',
      }, now);
    }
    function releaseProductionOrder(state, id, now = Date.now()) {
      const order = findIn(state.productionOrders, id);
      if (!order) return fail('missing');
      if (order.status !== 'planned') return fail('invalid_state');
      const next = replaceDoc(state, 'productionOrders', id, (doc) => ({ ...doc, status: 'released', releasedAt: now, updatedAt: now }));
      return ok(withActivity(next, 'activity.moReleased', { no: order.no }, now));
    }
    function startProduction(state, id, now = Date.now()) {
      const order = findIn(state.productionOrders, id);
      if (!order) return fail('missing');
      if (order.status !== 'released' || order.issued) return fail('invalid_state');
      const shortages = [];
      for (const req of order.requirements || []) {
        const item = findItem(state, req.itemId);
        const have = item ? item.stock : 0;
        if (have + EPS < req.qty) shortages.push({ itemId: req.itemId, need: req.qty, have, short: qtyRound(req.qty - have) });
      }
      if (shortages.length) return fail('shortage', { shortages });
      let next = state; let materialCost = 0;
      for (const req of order.requirements || []) {
        const item = findItem(next, req.itemId);
        materialCost += req.qty * item.avgCost;
        next = applyStockChange(next, req.itemId, -req.qty, {
          type: 'production_issue', unitCost: item.avgCost, refType: 'production', refId: order.id, note: `${order.no} · 领料`, at: now,
        });
      }
      next = replaceDoc(next, 'productionOrders', id, (doc) => repriceProduction(next, {
        ...doc, status: 'in_progress', issued: true, materialCost: money(materialCost), startedAt: now, updatedAt: now,
      }));
      return ok(withActivity(next, 'activity.moStarted', { no: order.no }, now), { materialCost: money(materialCost) });
    }
    function reportProduction(state, id, input, now = Date.now()) {
      const order = findIn(state.productionOrders, id);
      if (!order) return fail('missing');
      if (order.status !== 'in_progress') return fail('invalid_state');
      const qty = isNonNegative(input.qty) ? qtyRound(Number(input.qty)) : 0;
      const scrapQty = isNonNegative(input.scrapQty) ? qtyRound(Number(input.scrapQty)) : 0;
      const hours = isNonNegative(input.hours) ? round(Number(input.hours), 2) : 0;
      if (qty <= EPS && scrapQty <= EPS && hours <= EPS) return fail('invalid_qty');
      const remaining = qtyRound(order.qty - (order.goodQty || 0) - (order.scrapQty || 0));
      if (qty + scrapQty > remaining + EPS) return fail('over_remaining');
      let operation = null;
      if (input.operationId) {
        operation = (order.snapshot.operations || []).find((op) => op.id === input.operationId) || null;
        if (!operation) return fail('invalid');
      }
      const wc = operation ? findIn(state.workCenters, operation.workCenterId) : null;
      const fallbackRate = state.settings && isNonNegative(state.settings.defaultLaborRate) ? Number(state.settings.defaultLaborRate) : 80;
      const rate = wc ? wc.rate : fallbackRate;
      const laborCost = money(hours * rate);
      const report = {
        id: uid('rpt'), at: now, operationId: operation ? operation.id : null, operationName: operation ? operation.name : '',
        qty, scrapQty, hours, worker: clean(input.worker), note: clean(input.note), rate, laborCost,
      };
      const next = replaceDoc(state, 'productionOrders', id, (doc) => repriceProduction(state, {
        ...doc, goodQty: qtyRound((doc.goodQty || 0) + qty), scrapQty: qtyRound((doc.scrapQty || 0) + scrapQty),
        laborCost: money((doc.laborCost || 0) + laborCost), reports: [...(doc.reports || []), report], updatedAt: now,
      }));
      return ok(withActivity(next, 'activity.moReported', { no: order.no, qty: qty + scrapQty }, now), { report });
    }
    function finishProduction(state, id, now = Date.now()) {
      const order = findIn(state.productionOrders, id);
      if (!order) return fail('missing');
      if (order.status !== 'in_progress') return fail('invalid_state');
      if ((order.goodQty || 0) <= EPS) {
        if ((order.scrapQty || 0) >= order.qty - EPS && (order.scrapQty || 0) > EPS) {
          const closed = replaceDoc(state, 'productionOrders', id, (doc) => ({
            ...repriceProduction(state, doc), status: 'completed', goodQty: 0, unitCost: 0, completedAt: now, updatedAt: now,
          }));
          return ok(withActivity(closed, 'activity.moScrapClosed', { no: order.no, qty: order.scrapQty }, now), { inspectionId: null, closedAsScrap: true });
        }
        return fail('no_output');
      }
      let next = replaceDoc(state, 'productionOrders', id, (doc) => ({ ...repriceProduction(state, doc), status: 'pending_qc', finishedAt: now, updatedAt: now }));
      const qcNo = nextDocNo('QC', next.inspections, now);
      const inspection = {
        id: qcNo, no: qcNo, type: 'FQC', refType: 'production', refId: order.id, refLineId: '', itemId: order.productId,
        qty: order.goodQty, status: 'pending', createdBy: 'production', createdAt: now, note: '',
      };
      next = { ...next, inspections: [inspection, ...(next.inspections || [])] };
      return ok(withActivity(next, 'activity.moFinished', { no: order.no }, now), { inspectionId: qcNo });
    }
    function cancelProductionOrder(state, id, now = Date.now()) {
      const order = findIn(state.productionOrders, id);
      if (!order) return fail('missing');
      if (!['planned', 'released'].includes(order.status) || order.issued) return fail('invalid_state');
      let next = replaceDoc(state, 'productionOrders', id, (doc) => ({ ...doc, status: 'cancelled', updatedAt: now }));
      if (order.salesOrderId) {
        const stillActive = (next.productionOrders || []).some((mo) => mo.id !== id && mo.salesOrderId === order.salesOrderId && mo.status !== 'cancelled');
        const so = findIn(next.salesOrders, order.salesOrderId);
        if (so && so.status === 'in_production' && !stillActive) {
          next = replaceDoc(next, 'salesOrders', so.id, (doc) => ({ ...doc, status: 'confirmed', updatedAt: now }));
        }
      }
      return ok(withActivity(next, 'activity.moCancelled', { no: order.no }, now));
    }

    // =====================================================================
    // Quality inspections (IQC = incoming, IPQC = in-process, FQC = final)
    // =====================================================================
    function createInspection(state, input, now = Date.now()) {
      const item = findItem(state, input.itemId);
      if (!item) return fail('required');
      if (!isPositive(input.qty)) return fail('invalid_qty');
      const type = input.type && QC_TYPES.includes(input.type) ? input.type : 'IPQC';
      if (type !== 'IPQC') return fail('invalid');
      const no = nextDocNo('QC', state.inspections, now);
      const inspection = {
        id: no, no, type, refType: 'manual', refId: '', refLineId: '', itemId: item.id, qty: qtyRound(Number(input.qty)),
        status: 'pending', createdBy: 'manual', createdAt: now, note: clean(input.note),
      };
      return ok(withActivity({ ...state, inspections: [inspection, ...(state.inspections || [])] }, 'activity.qcCreated', { no, qty: inspection.qty }, now), { inspection });
    }
    function inspectOrder(state, id, input, now = Date.now()) {
      const inspection = findIn(state.inspections, id);
      if (!inspection) return fail('missing');
      if (inspection.status !== 'pending') return fail('invalid_state');
      const passed = Number(input.passedQty);
      if (!Number.isFinite(passed) || passed < -EPS || passed > inspection.qty + EPS) return fail('invalid_qty');
      const passedQty = qtyRound(clamp(passed, 0, inspection.qty));
      const defective = qtyRound(Math.max(0, inspection.qty - passedQty));
      const status = defective <= EPS ? 'passed' : passedQty <= EPS ? 'failed' : 'partial';
      let next = replaceDoc(state, 'inspections', id, (doc) => ({
        ...doc, status, passedQty, defectiveQty: defective, defectDesc: clean(input.defectDesc),
        inspector: clean(input.inspector), inspectedAt: now,
      }));
      const eventCode = status === 'passed' ? 'activity.qcPassed' : status === 'failed' ? 'activity.qcFailed' : 'activity.qcPartial';
      next = withActivity(next, eventCode, { no: inspection.no, item: itemName(state, inspection.itemId), passed: passedQty, qty: inspection.qty }, now);
      if (inspection.type === 'IQC') {
        if (inspection.refType === 'purchase' && defective > EPS) {
          const item = findItem(next, inspection.itemId);
          if (!item) return fail('missing');
          if (item.stock + EPS < defective) return fail('insufficient_to_return');
          next = applyStockChange(next, item.id, -defective, {
            type: 'purchase_return', unitCost: item.avgCost, refType: 'purchase', refId: inspection.refId,
            note: `${inspection.no} · 进货检验退货`, at: now,
          });
          const po = findIn(next.purchaseOrders, inspection.refId);
          if (po) {
            next = replaceDoc(next, 'purchaseOrders', po.id, (doc) => {
              const lines = doc.lines.map((l) => (l.id === inspection.refLineId ? { ...l, receivedQty: qtyRound(Math.max(0, (l.receivedQty || 0) - defective)) } : l));
              const all = lines.every((l) => (l.receivedQty || 0) >= l.qty - EPS);
              const any = lines.some((l) => (l.receivedQty || 0) > EPS);
              return { ...doc, lines, status: all ? 'received' : any ? 'partial' : doc.status === 'received' ? 'ordered' : doc.status, updatedAt: now };
            });
            next = withActivity(next, 'activity.purchaseReturned', { no: po.no, qty: defective }, now);
          }
        }
      } else if (inspection.type === 'FQC') {
        if (inspection.refType === 'production') {
          const mo = findIn(next.productionOrders, inspection.refId);
          if (!mo || mo.status !== 'pending_qc') return fail('invalid_state');
          const item = findItem(next, inspection.itemId);
          if (!item) return fail('missing');
          let completedQty = passedQty;
          let unitCost = 0;
          let stockIn = 0;
          if (passedQty > EPS) {
            unitCost = round((mo.totalCost || 0) / passedQty, 4);
            const oldStock = item.stock; const oldAvg = item.avgCost; const newStock = oldStock + passedQty;
            const newAvg = newStock > EPS ? (oldStock * oldAvg + passedQty * unitCost) / newStock : unitCost;
            next = applyStockChange(next, item.id, passedQty, {
              type: 'production_in', unitCost, avgCost: newAvg, refType: 'production', refId: mo.id, note: `${mo.no} · 完工入库`, at: now,
            });
            stockIn = passedQty;
          } else {
            completedQty = 0;
          }
          const finishedQty = (mo.goodQty || 0);
          next = replaceDoc(next, 'productionOrders', mo.id, (doc) => ({
            ...doc, status: 'completed', goodQty: completedQty, scrapQty: qtyRound((doc.scrapQty || 0) + defective),
            unitCost, completedAt: now, updatedAt: now,
          }));
          next = withActivity(next, 'activity.moCompleted', { no: mo.no, qty: completedQty }, now);
          return ok(next, { inspection: findIn(next.inspections, id), stockIn, unitCost, finishedQty });
        }
      }
      return ok(next, { inspection: findIn(next.inspections, id) });
    }

    // =====================================================================
    // Inventory adjustment
    // =====================================================================
    function adjustStock(state, itemId, delta, note, now = Date.now()) {
      const item = findItem(state, itemId);
      if (!item) return fail('missing');
      const amount = Number(delta);
      if (!Number.isFinite(amount) || Math.abs(amount) <= EPS) return fail('invalid_qty');
      if (amount < 0 && item.stock + amount < -EPS) return fail('insufficient');
      let next = applyStockChange(state, itemId, amount, {
        type: amount > 0 ? 'adjust_in' : 'adjust_out', unitCost: item.avgCost,
        refType: 'manual', note: clean(note), at: now,
      });
      next = withActivity(next, 'activity.stockAdjusted', { name: item.name, qty: qtyRound(amount) }, now);
      return ok(next, { item: findItem(next, itemId) });
    }

    // =====================================================================
    // Equipment assets & predictive maintenance (rule-based, explainable)
    // =====================================================================
    function makeSensors(assetId, category, now, overrides = {}, options = {}) {
      const catalog = SENSOR_CATALOG[category] || SENSOR_CATALOG['cnc-machining'];
      const count = options.count || 10;
      const intervalDays = options.intervalDays || 7;
      return SENSOR_TYPES.map((type) => {
        const base = catalog[type];
        const custom = overrides[type] || {};
        const current = custom.current ?? base.baseline;
        const slope = custom.slope ?? 0;
        const ripple = custom.ripple ?? 0;
        const digits = type === 'vibration' ? 2 : 1;
        const trend = Array.from({ length: count }, (_, index) => {
          const ageSteps = count - 1 - index;
          const wave = index === count - 1 ? 0 : ripple * (RIPPLE_PATTERN[index % RIPPLE_PATTERN.length] || 0);
          return { at: addDays(now, -ageSteps * intervalDays), value: round(Math.max(0, current - slope * ageSteps + wave), digits) };
        });
        return {
          id: `${assetId}-${type}`, assetId, type, unit: custom.unit || base.unit,
          warn: custom.warn ?? base.warn, alarm: custom.alarm ?? base.alarm, trend,
        };
      });
    }
    function latestReading(sensor) {
      const last = sensor && sensor.trend && sensor.trend.length ? sensor.trend[sensor.trend.length - 1] : null;
      return last ? Number(last.value) : null;
    }
    function median(values) {
      if (!values.length) return 0;
      const sorted = [...values].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
    }
    function degradationSlope(trend) {
      if (!trend || trend.length < 2) return 0;
      const points = trend.slice(-8);
      const slopes = [];
      for (let i = 1; i < points.length; i += 1) {
        const dtDays = (points[i].at - points[i - 1].at) / DAY;
        if (dtDays >= 0.5) slopes.push((points[i].value - points[i - 1].value) / dtDays);
      }
      return slopes.length ? median(slopes) : 0;
    }
    function analyzeAsset(asset, sensors, now) {
      const list = Array.isArray(sensors) ? sensors : [];
      const contributions = [];
      let penalty = 0; let anyAlarm = false; let anyWarning = false;
      for (const sensor of list) {
        const value = latestReading(sensor);
        if (value === null) continue;
        const span = sensor.alarm - sensor.warn;
        const rawRatio = span > 0 ? (value - sensor.warn) / span : (value >= sensor.alarm ? 1.3 : 0);
        const severity = clamp(rawRatio, 0, 1.3);
        const weight = SENSOR_WEIGHTS[sensor.type] || 10;
        const cost = Math.max(0, severity) * weight;
        penalty += cost;
        if (value >= sensor.alarm) anyAlarm = true;
        if (value >= sensor.warn) anyWarning = true;
        contributions.push({ type: sensor.type, value, warn: sensor.warn, alarm: sensor.alarm, unit: sensor.unit, ratio: rawRatio, severity, weight, cost, sensor });
      }
      contributions.sort((a, b) => b.cost - a.cost || b.ratio - a.ratio || SENSOR_TYPES.indexOf(a.type) - SENSOR_TYPES.indexOf(b.type));
      const health = Math.round(clamp(100 - penalty, 12, 100));
      let rulDays = null;
      for (const sensor of list) {
        const value = latestReading(sensor);
        if (value === null) continue;
        if (value >= sensor.alarm) { rulDays = 0; break; }
        const slope = degradationSlope(sensor.trend);
        if (slope > 0.0005) {
          const days = (sensor.alarm - value) / slope;
          if (days >= 0) rulDays = rulDays === null ? days : Math.min(rulDays, days);
        }
      }
      if (rulDays === null) {
        rulDays = list.length === 0 ? 240 : health >= 90 ? 220 : health >= 80 ? 150 : health >= 65 ? 75 : 40;
      }
      rulDays = Math.round(clamp(rulDays, 0, 365));
      let risk = 'low';
      if (asset.status === 'fault' || anyAlarm || health < 55 || rulDays <= 14) risk = 'high';
      else if (health < 80 || rulDays <= 35 || anyWarning) risk = 'medium';
      const primary = contributions.find((item) => item.cost > 0)
        || [...contributions].sort((a, b) => (b.value / (b.alarm || 1)) - (a.value / (a.alarm || 1)))[0] || null;
      const longestTrend = list.reduce((max, sensor) => Math.max(max, sensor.trend ? sensor.trend.length : 0), 0);
      const confidence = list.length === 0 ? 0 : Math.round(clamp(55 + list.length * 5 + Math.min(longestTrend, 16) * 2 + (anyWarning ? 3 : 0), 60, 97));
      const latestAt = list.reduce((max, sensor) => {
        const last = sensor.trend && sensor.trend.length ? sensor.trend[sensor.trend.length - 1] : null;
        return last ? Math.max(max, last.at) : max;
      }, 0);
      return {
        assetId: asset.id, health, risk, rulDays, confidence, contributions, primary,
        signalType: primary ? primary.type : null,
        failureMode: asset.failureMode || FAILURE_MODES[asset.category] || '设备劣化', latestAt,
      };
    }
    function createAsset(state, input, now = Date.now()) {
      const name = clean(input.name);
      if (!name) return fail('required');
      const category = ASSET_CATEGORIES.includes(input.category) ? input.category : 'cnc-machining';
      const id = nextSeqId('EQ', state.assets, 4);
      const asset = {
        id, code: id, name, category,
        model: clean(input.model), location: clean(input.location), owner: clean(input.owner),
        criticality: CRITICALITIES.includes(input.criticality) ? input.criticality : 'B',
        status: ASSET_STATUSES.includes(input.status) ? input.status : 'standby',
        purchaseDate: isDate(input.purchaseDate) ? input.purchaseDate : null,
        warrantyUntil: isDate(input.warrantyUntil) ? input.warrantyUntil : null,
        createdAt: now, updatedAt: now,
      };
      const sensors = makeSensors(id, category, now);
      const next = {
        ...state, assets: [...(state.assets || []), asset], sensors: [...(state.sensors || []), ...sensors], updatedAt: now,
      };
      return ok(withActivity(next, 'activity.assetCreated', { name }, now), { asset });
    }
    function createMaintenanceOrder(state, input, now = Date.now()) {
      const asset = findIn(state.assets, input.assetId);
      if (!asset) return fail('required');
      const title = clean(input.title);
      if (!title) return fail('required');
      const no = nextDocNo('WO', state.maintenance, now);
      const order = {
        id: no, no, assetId: asset.id, type: MAINT_TYPES.includes(input.type) ? input.type : 'corrective',
        priority: MAINT_PRIORITIES.includes(input.priority) ? input.priority : 'P2', title,
        description: clean(input.description), status: 'open', reportedAt: now,
        laborHours: 0, cost: 0, completedAt: null, note: '',
      };
      return ok(withActivity({ ...state, maintenance: [order, ...(state.maintenance || [])] }, 'activity.maintCreated', { no, asset: asset.name, title }, now), { order });
    }
    function transitionMaintenance(state, id, action, payload = {}, now = Date.now()) {
      const order = findIn(state.maintenance, id);
      if (!order) return fail('missing');
      if (action === 'start') {
        if (order.status !== 'open') return fail('invalid_state');
        let next = replaceDoc(state, 'maintenance', id, (doc) => ({ ...doc, status: 'in_progress', startedAt: now }));
        next = replaceDoc(next, 'assets', order.assetId, (asset) => ({ ...asset, status: 'maintenance', updatedAt: now }));
        return ok(withActivity(next, 'activity.maintStarted', { no: order.no, asset: order.assetId }, now));
      }
      if (action === 'complete') {
        if (!['open', 'in_progress'].includes(order.status)) return fail('invalid_state');
        const hours = isNonNegative(payload.laborHours) ? round(Number(payload.laborHours), 2) : 0;
        const cost = isNonNegative(payload.cost) ? money(Number(payload.cost)) : 0;
        let next = replaceDoc(state, 'maintenance', id, (doc) => ({
          ...doc, status: 'completed', laborHours: hours, cost, note: clean(payload.note), completedAt: now,
        }));
        next = replaceDoc(next, 'assets', order.assetId, (asset) => (
          asset.status === 'maintenance' || asset.status === 'fault' ? { ...asset, status: 'running', updatedAt: now } : asset
        ));
        return ok(withActivity(next, 'activity.maintCompleted', { no: order.no, cost }, now));
      }
      return fail('invalid');
    }
    function collectReadings(state, input, now = Date.now()) {
      const asset = findIn(state.assets, input.assetId);
      if (!asset) return fail('missing');
      let touched = 0;
      const sensors = (state.sensors || []).map((sensor) => {
        if (sensor.assetId !== asset.id) return sensor;
        const incoming = input.readings ? input.readings[sensor.type] : undefined;
        if (incoming === undefined || incoming === null || incoming === '' || !Number.isFinite(Number(incoming)) || Number(incoming) < 0) return sensor;
        touched += 1;
        const trend = [...(sensor.trend || []), { at: now, value: round(Number(incoming), sensor.type === 'vibration' ? 2 : 1) }].slice(-24);
        return { ...sensor, trend };
      });
      if (!touched) return fail('invalid_qty');
      return ok(withActivity({ ...state, sensors, updatedAt: now }, 'activity.readingsCollected', { name: asset.name }, now), { touched });
    }
