    // =====================================================================
    // Generic form modal & line editors
    // =====================================================================
    function ConfirmDialog({ title, message, confirmLabel, cancelLabel, closeLabel, danger = false, onCancel, onConfirm }) {
      return h(Modal, {
        title, onClose: onCancel, closeLabel, width: '440px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onCancel, dataAutofocus: true }, cancelLabel),
          h(Button, { variant: danger ? 'danger' : 'primary', onClick: onConfirm }, confirmLabel)),
      }, h('p', { className: 'is-confirm-message' }, message));
    }

    function renderControl(field, value, onChange, t) {
      const id = `${NS}-f-${field.name}`;
      const base = { id, value: value === null || value === undefined ? '' : value };
      if (field.type === 'select') {
        return h('select', { ...base, className: 'is-select', onChange: (event) => onChange(event.target.value) },
          (field.options || []).map((opt) => h('option', { key: opt.value, value: opt.value }, opt.label)));
      }
      if (field.type === 'textarea') {
        return h('textarea', {
          ...base, className: 'is-textarea', rows: field.rows || 3, placeholder: field.placeholder || '',
          onChange: (event) => onChange(event.target.value),
        });
      }
      if (field.type === 'date') {
        return h('input', { ...base, className: 'is-input', type: 'date', onChange: (event) => onChange(event.target.value) });
      }
      if (field.type === 'number') {
        return h('input', {
          ...base, className: 'is-input', type: 'number', step: field.step || 'any',
          min: field.min === undefined ? undefined : field.min, placeholder: field.placeholder || '',
          onChange: (event) => onChange(event.target.value),
        });
      }
      return h('input', {
        ...base, className: 'is-input', type: 'text', autoComplete: 'off', placeholder: field.placeholder || '',
        onChange: (event) => onChange(event.target.value),
      });
    }

    function FormModal({ title, subtitle, fields, initial, onSubmit, onClose, t, width = '560px', submitLabel, submitIcon = 'check' }) {
      const [values, setValues] = useState(() => {
        const out = {};
        for (const f of fields) {
          const supplied = initial && initial[f.name] !== undefined && initial[f.name] !== null;
          const raw = supplied ? initial[f.name] : (f.defaultValue !== undefined ? f.defaultValue : '');
          out[f.name] = f.type === 'date' && Number.isFinite(raw) ? dateKey(raw) : raw;
        }
        return out;
      });
      const [error, setError] = useState('');
      const update = (name, value) => { setValues((prev) => ({ ...prev, [name]: value })); setError(''); };
      const submit = () => {
        const payload = {};
        for (const f of fields) {
          const raw = values[f.name];
          let val;
          if (f.type === 'number') {
            if (raw === '' || raw === null || raw === undefined) val = null;
            else {
              val = Number(raw);
              if (!Number.isFinite(val)) { setError(t('form.invalidField', { label: f.label })); return; }
            }
          } else if (f.type === 'date') {
            val = raw ? parseDateInput(raw) : null;
            if (raw && !val) { setError(t('form.invalidField', { label: f.label })); return; }
          } else {
            val = typeof raw === 'string' ? raw.trim() : raw;
          }
          if (f.required && (val === null || val === undefined || val === '')) {
            setError(t('form.requiredField', { label: f.label })); return;
          }
          if (f.type === 'number' && val !== null && f.min !== undefined && val < f.min) {
            setError(t('form.minField', { label: f.label, min: f.min })); return;
          }
          payload[f.name] = val;
        }
        onSubmit(payload);
      };
      return h(Modal, {
        title, subtitle, onClose, onSubmit: submit, closeLabel: t('common.close'), width,
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: submitIcon }, submitLabel || t('common.save'))),
      },
      h(FormError, null, error),
      h('div', { className: `is-form-grid ${fields.length === 1 ? 'is-form-grid-single' : ''}` }, fields.map((f) => h(Field, {
        key: f.name, label: f.label, htmlFor: `${NS}-f-${f.name}`, required: f.required, hint: f.hint,
        className: f.span === 2 ? 'is-span-2' : '',
      }, renderControl(f, values[f.name], (value) => update(f.name, value), t)))));
    }

    function emptyOrderLine() { return { key: uid('ln'), itemId: '', qty: '1', price: '' }; }

    function OrderLineEditor({ lines, onChange, state, t, kind }) {
      const itemOptions = (state.items || []).filter((it) => it.active !== false);
      const setLine = (key, patch) => onChange(lines.map((l) => (l.key === key ? { ...l, ...patch } : l)));
      const remove = (key) => onChange(lines.length > 1 ? lines.filter((l) => l.key !== key) : lines);
      return h('div', { className: 'is-lines' },
        h('div', { className: 'is-line-row is-line-head' },
          h('span', null, t('form.item')),
          h('span', null, t('form.qty')),
          h('span', null, t('form.price')),
          h('span', null, '')),
        lines.map((line) => h('div', { key: line.key, className: 'is-line-row' },
          h('select', {
            className: 'is-select', value: line.itemId, 'aria-label': t('form.item'),
            onChange: (event) => {
              const it = findItem(state, event.target.value);
              const patch = { itemId: event.target.value };
              if (it && (line.price === '' || line.price === null)) patch.price = kind === 'sales' ? (it.salePrice || '') : (it.avgCost || '');
              setLine(line.key, patch);
            },
          },
          h('option', { value: '' }, t('form.selectItem')),
          itemOptions.map((it) => h('option', { key: it.id, value: it.id }, `${it.code} · ${it.name}${it.unit ? ` (${it.unit})` : ''}`))),
          h('input', {
            className: 'is-input', type: 'number', min: '0', step: 'any', value: line.qty, 'aria-label': t('form.qty'),
            onChange: (event) => setLine(line.key, { qty: event.target.value }),
          }),
          h('input', {
            className: 'is-input', type: 'number', min: '0', step: 'any', value: line.price, 'aria-label': t('form.price'),
            onChange: (event) => setLine(line.key, { price: event.target.value }),
          }),
          h('button', { type: 'button', className: 'is-icon-btn', 'aria-label': t('common.remove'), title: t('common.remove'), onClick: () => remove(line.key) },
            h(Icon, { name: 'trash', size: 15 })))),
        h('button', { type: 'button', className: 'is-add-line', onClick: () => onChange([...lines, emptyOrderLine()]) },
          h(Icon, { name: 'plus', size: 14 }), h('span', null, t('form.addLine'))));
    }

    function parseOrderLines(lines, kind) {
      const out = [];
      for (const line of lines) {
        if (!line.itemId) continue;
        const qty = Number(line.qty);
        const price = Number(line.price);
        if (!Number.isFinite(qty) || qty <= 0 || !Number.isFinite(price) || price < 0) return null;
        out.push(kind === 'sales' ? { itemId: line.itemId, qty, price } : { itemId: line.itemId, qty, price });
      }
      return out;
    }

    function SalesOrderModal({ state, t, onClose, onSubmit }) {
      const customers = (state.customers || []).filter((c) => c.active !== false);
      const [customerId, setCustomerId] = useState(customers[0] ? customers[0].id : '');
      const [orderDate, setOrderDate] = useState(dateKey(Date.now()));
      const [deliveryDate, setDeliveryDate] = useState(dateKey(addDays(Date.now(), 14)));
      const [lines, setLines] = useState([emptyOrderLine()]);
      const [note, setNote] = useState('');
      const [error, setError] = useState('');
      const submit = () => {
        const parsedOrder = parseDateInput(orderDate); const parsedDelivery = parseDateInput(deliveryDate);
        if (!customerId) { setError(t('form.requiredField', { label: t('sales.form.customer') })); return; }
        if (!parsedOrder || !parsedDelivery || parsedDelivery < parsedOrder) { setError(t('form.invalidDateRange')); return; }
        const parsedLines = parseOrderLines(lines, 'sales');
        if (!parsedLines || !parsedLines.length) { setError(t('form.invalidLines')); return; }
        onSubmit({ customerId, orderDate: parsedOrder, deliveryDate: parsedDelivery, lines: parsedLines, note });
      };
      return h(Modal, {
        title: t('sales.form.title'), subtitle: t('sales.form.subtitle'), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '680px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'plus' }, t('sales.form.submit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-form-grid' },
        h(Field, { label: t('sales.form.customer'), htmlFor: `${NS}-so-customer`, required: true, className: 'is-span-2' },
          h('select', { id: `${NS}-so-customer`, className: 'is-select', value: customerId, onChange: (event) => { setCustomerId(event.target.value); setError(''); } },
            customers.length ? customers.map((c) => h('option', { key: c.id, value: c.id }, `${c.code} · ${c.name}`)) : h('option', { value: '' }, t('form.selectCustomer')))),
        h(Field, { label: t('sales.form.orderDate'), htmlFor: `${NS}-so-order`, required: true },
          h('input', { id: `${NS}-so-order`, className: 'is-input', type: 'date', value: orderDate, onChange: (event) => setOrderDate(event.target.value) })),
        h(Field, { label: t('sales.form.delivery'), htmlFor: `${NS}-so-delivery`, required: true },
          h('input', { id: `${NS}-so-delivery`, className: 'is-input', type: 'date', value: deliveryDate, onChange: (event) => setDeliveryDate(event.target.value) }))),
      h('div', { className: 'is-section-title' }, t('sales.form.lines')),
      h(OrderLineEditor, { lines, onChange: (next) => { setLines(next); setError(''); }, state, t, kind: 'sales' }),
      h('div', { className: 'is-form-grid is-form-grid-single' },
        h(Field, { label: t('sales.form.note'), htmlFor: `${NS}-so-note` },
          h('input', { id: `${NS}-so-note`, className: 'is-input', type: 'text', value: note, placeholder: t('sales.form.notePlaceholder'), onChange: (event) => setNote(event.target.value) }))));
    }

    function PurchaseOrderModal({ state, t, onClose, onSubmit }) {
      const suppliers = (state.suppliers || []).filter((s) => s.active !== false);
      const [supplierId, setSupplierId] = useState(suppliers[0] ? suppliers[0].id : '');
      const [orderDate, setOrderDate] = useState(dateKey(Date.now()));
      const [expectedDate, setExpectedDate] = useState(dateKey(addDays(Date.now(), 7)));
      const [lines, setLines] = useState([emptyOrderLine()]);
      const [note, setNote] = useState('');
      const [error, setError] = useState('');
      const submit = () => {
        const parsedOrder = parseDateInput(orderDate); const parsedExpected = parseDateInput(expectedDate);
        if (!supplierId) { setError(t('form.requiredField', { label: t('purchase.form.supplier') })); return; }
        if (!parsedOrder || !parsedExpected || parsedExpected < parsedOrder) { setError(t('form.invalidDateRange')); return; }
        const parsedLines = parseOrderLines(lines, 'purchase');
        if (!parsedLines || !parsedLines.length) { setError(t('form.invalidLines')); return; }
        onSubmit({ supplierId, orderDate: parsedOrder, expectedDate: parsedExpected, lines: parsedLines, note });
      };
      return h(Modal, {
        title: t('purchase.form.title'), subtitle: t('purchase.form.subtitle'), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '680px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'plus' }, t('purchase.form.submit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-form-grid' },
        h(Field, { label: t('purchase.form.supplier'), htmlFor: `${NS}-po-supplier`, required: true, className: 'is-span-2' },
          h('select', { id: `${NS}-po-supplier`, className: 'is-select', value: supplierId, onChange: (event) => { setSupplierId(event.target.value); setError(''); } },
            suppliers.length ? suppliers.map((s) => h('option', { key: s.id, value: s.id }, `${s.code} · ${s.name}`)) : h('option', { value: '' }, t('form.selectSupplier')))),
        h(Field, { label: t('purchase.form.orderDate'), htmlFor: `${NS}-po-order`, required: true },
          h('input', { id: `${NS}-po-order`, className: 'is-input', type: 'date', value: orderDate, onChange: (event) => setOrderDate(event.target.value) })),
        h(Field, { label: t('purchase.form.expected'), htmlFor: `${NS}-po-expected`, required: true },
          h('input', { id: `${NS}-po-expected`, className: 'is-input', type: 'date', value: expectedDate, onChange: (event) => setExpectedDate(event.target.value) }))),
      h('div', { className: 'is-section-title' }, t('purchase.form.lines')),
      h(OrderLineEditor, { lines, onChange: (next) => { setLines(next); setError(''); }, state, t, kind: 'purchase' }),
      h('div', { className: 'is-form-grid is-form-grid-single' },
        h(Field, { label: t('purchase.form.note'), htmlFor: `${NS}-po-note` },
          h('input', { id: `${NS}-po-note`, className: 'is-input', type: 'text', value: note, placeholder: t('purchase.form.notePlaceholder'), onChange: (event) => setNote(event.target.value) }))));
    }

    function PlanFromSalesModal({ state, t, order, line, onClose, onSubmit }) {
      const item = findItem(state, line.itemId);
      const remaining = qtyRound(line.qty - (line.deliveredQty || 0) - activeLinkedQty(state, order.id, line.id));
      return h(FormModal, {
        t, onClose, title: t('sales.plan.title'), subtitle: t('sales.plan.subtitle', { no: order.no }),
        submitLabel: t('sales.plan.submit'), submitIcon: 'plus', width: '520px',
        fields: [
          { name: 'qty', label: t('sales.plan.qty'), type: 'number', required: true, min: 0.0001, defaultValue: String(remaining), hint: t('sales.plan.qtyHint', { n: remaining }) },
          { name: 'dueDate', label: t('sales.plan.due'), type: 'date', required: true, defaultValue: order.deliveryDate },
          { name: 'note', label: t('sales.plan.note'), type: 'text', span: 2 },
        ],
        onSubmit: (payload) => onSubmit({ salesOrderId: order.id, salesLineId: line.id, qty: payload.qty, dueDate: payload.dueDate, note: payload.note }),
      });
    }

    function ShipModal({ state, t, locale, order, onClose, onSubmit }) {
      const [qtys, setQtys] = useState(() => {
        const out = {};
        for (const line of order.lines) {
          const item = findItem(state, line.itemId);
          const remaining = Math.max(0, line.qty - (line.deliveredQty || 0));
          out[line.id] = String(qtyRound(Math.min(remaining, item ? item.stock : 0)));
        }
        return out;
      });
      const [error, setError] = useState('');
      const submit = () => {
        const lines = order.lines.map((line) => ({ lineId: line.id, qty: Number(qtys[line.id]) || 0 }));
        if (!lines.some((l) => l.qty > 0)) { setError(t('ship.none')); return; }
        onSubmit({ salesOrderId: order.id, lines });
      };
      return h(Modal, {
        title: t('ship.title'), subtitle: t('ship.subtitle', { no: order.no }), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '620px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'truck' }, t('ship.submit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-ship-lines' },
        h('div', { className: 'is-line-row is-ship-head' }, h('span', null, t('form.item')), h('span', null, t('ship.remaining')), h('span', null, t('ship.stock')), h('span', null, t('ship.qty'))),
        order.lines.map((line) => {
          const item = findItem(state, line.itemId);
          const remaining = Math.max(0, line.qty - (line.deliveredQty || 0));
          const stock = item ? item.stock : 0;
          return h('div', { key: line.id, className: 'is-line-row is-ship-row' },
            h('span', { className: 'is-cell-title' }, item ? `${item.code} · ${item.name}` : line.itemId),
            h('span', null, formatNumber(remaining, locale, 2)),
            h('span', { className: stock + EPS < remaining ? 'is-text-warn' : '' }, `${formatNumber(stock, locale, 2)} ${item ? item.unit : ''}`),
            h('input', {
              className: 'is-input', type: 'number', min: '0', step: 'any', max: String(remaining), value: qtys[line.id], 'aria-label': t('ship.qty'),
              onChange: (event) => { setQtys((prev) => ({ ...prev, [line.id]: event.target.value })); setError(''); },
            }));
        })),
      h('p', { className: 'is-muted-note' }, t('ship.note')));
    }

    function ReceiveModal({ state, t, locale, order, onClose, onSubmit }) {
      const [qtys, setQtys] = useState(() => {
        const out = {};
        for (const line of order.lines) out[line.id] = String(qtyRound(Math.max(0, line.qty - (line.receivedQty || 0))));
        return out;
      });
      const [error, setError] = useState('');
      const submit = () => {
        const receipts = order.lines.map((line) => ({ lineId: line.id, qty: Number(qtys[line.id]) || 0 }));
        if (!receipts.some((r) => r.qty > 0)) { setError(t('receive.none')); return; }
        onSubmit({ purchaseOrderId: order.id, receipts });
      };
      return h(Modal, {
        title: t('receive.title'), subtitle: t('receive.subtitle', { no: order.no }), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '620px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'inbound' }, t('receive.submit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-ship-lines' },
        h('div', { className: 'is-line-row is-ship-head' }, h('span', null, t('form.item')), h('span', null, t('receive.remaining')), h('span', null, t('receive.price')), h('span', null, t('receive.qty'))),
        order.lines.map((line) => {
          const item = findItem(state, line.itemId);
          const remaining = Math.max(0, line.qty - (line.receivedQty || 0));
          return h('div', { key: line.id, className: 'is-line-row is-ship-row' },
            h('span', { className: 'is-cell-title' }, item ? `${item.code} · ${item.name}` : line.itemId),
            h('span', null, formatNumber(remaining, locale, 2)),
            h('span', null, formatMoney(line.price, locale)),
            h('input', {
              className: 'is-input', type: 'number', min: '0', step: 'any', max: String(remaining), value: qtys[line.id], 'aria-label': t('receive.qty'),
              onChange: (event) => { setQtys((prev) => ({ ...prev, [line.id]: event.target.value })); setError(''); },
            }));
        })),
      h('p', { className: 'is-muted-note' }, t('receive.note')));
    }

    function ReportModal({ state, t, order, onClose, onSubmit }) {
      const remaining = qtyRound(order.qty - (order.goodQty || 0) - (order.scrapQty || 0));
      const ops = order.snapshot.operations || [];
      const fields = [
        { name: 'operationId', label: t('report.operation'), type: 'select', defaultValue: ops[0] ? ops[0].id : '', options: [{ value: '', label: t('report.noOperation') }, ...ops.map((op) => ({ value: op.id, label: `${op.name} · ${t('report.rateHint', { rate: (findIn(state.workCenters, op.workCenterId) || {}).rate || 0 })}` }))] },
        { name: 'worker', label: t('report.worker'), type: 'text', placeholder: t('report.workerPlaceholder') },
        { name: 'qty', label: t('report.qty'), type: 'number', min: 0, defaultValue: String(remaining), hint: t('report.qtyHint', { n: remaining }) },
        { name: 'scrapQty', label: t('report.scrapQty'), type: 'number', min: 0, defaultValue: '0' },
        { name: 'hours', label: t('report.hours'), type: 'number', min: 0, step: '0.1', defaultValue: '' },
        { name: 'note', label: t('report.note'), type: 'text', span: 2 },
      ];
      return h(FormModal, {
        t, onClose, title: t('report.title'), subtitle: t('report.subtitle', { no: order.no }), width: '600px', submitLabel: t('report.submit'), submitIcon: 'plus',
        fields,
        onSubmit: (payload) => onSubmit({ id: order.id, payload: { operationId: payload.operationId || null, qty: payload.qty === null ? 0 : payload.qty, scrapQty: payload.scrapQty === null ? 0 : payload.scrapQty, hours: payload.hours === null ? 0 : payload.hours, worker: payload.worker, note: payload.note } }),
      });
    }

    // =====================================================================
    // Master-data modals
    // =====================================================================
    function ItemModal({ state, t, onClose, onSubmit, item }) {
      const fields = [
        { name: 'code', label: t('itemForm.code'), type: 'text', required: true, placeholder: 'RM-1009' },
        { name: 'name', label: t('itemForm.name'), type: 'text', required: true, span: 2 },
        { name: 'category', label: t('itemForm.category'), type: 'select', required: true, options: ITEM_CATEGORIES.map((c) => ({ value: c, label: t(`itemCategory.${c}`) })) },
        { name: 'source', label: t('itemForm.source'), type: 'select', required: true, options: ITEM_SOURCES.map((s) => ({ value: s, label: t(`itemSource.${s}`) })) },
        { name: 'spec', label: t('itemForm.spec'), type: 'text', span: 2 },
        { name: 'unit', label: t('itemForm.unit'), type: 'text', required: true, defaultValue: '件' },
        { name: 'supplierId', label: t('itemForm.supplier'), type: 'select', options: [{ value: '', label: t('common.none') }, ...(state.suppliers || []).map((s) => ({ value: s.id, label: s.name }))] },
        { name: 'avgCost', label: t('itemForm.avgCost'), type: 'number', min: 0, defaultValue: '0' },
        { name: 'salePrice', label: t('itemForm.salePrice'), type: 'number', min: 0, defaultValue: '0' },
        { name: 'safetyStock', label: t('itemForm.safetyStock'), type: 'number', min: 0, defaultValue: '0' },
        { name: 'leadTime', label: t('itemForm.leadTime'), type: 'number', min: 0, defaultValue: '0' },
      ];
      if (!item) fields.push({ name: 'stock', label: t('itemForm.stock'), type: 'number', min: 0, defaultValue: '0' });
      const initial = item ? { ...item } : { category: 'raw', source: 'buy', unit: '件', avgCost: 0, salePrice: 0, safetyStock: 0, leadTime: 0, supplierId: '' };
      return h(FormModal, {
        t, onClose, fields, initial, width: '620px', title: item ? t('itemForm.editTitle', { code: item.code }) : t('itemForm.title'),
        subtitle: item ? t('itemForm.editSubtitle') : t('itemForm.subtitle'), submitLabel: item ? t('common.save') : t('itemForm.submit'),
        onSubmit,
      });
    }
    function CustomerModal({ t, onClose, onSubmit }) {
      return h(FormModal, {
        t, onClose, title: t('customerForm.title'), width: '560px', submitLabel: t('common.save'), submitIcon: 'plus',
        fields: [
          { name: 'code', label: t('master.col.code'), type: 'text', required: true, placeholder: 'C005' },
          { name: 'name', label: t('master.col.name'), type: 'text', required: true },
          { name: 'contact', label: t('master.col.contact'), type: 'text' },
          { name: 'phone', label: t('master.col.phone'), type: 'text' },
          { name: 'address', label: t('master.col.address'), type: 'text', span: 2 },
        ],
        onSubmit,
      });
    }
    function SupplierModal({ t, onClose, onSubmit }) {
      return h(FormModal, {
        t, onClose, title: t('supplierForm.title'), width: '560px', submitLabel: t('common.save'), submitIcon: 'plus',
        fields: [
          { name: 'code', label: t('master.col.code'), type: 'text', required: true, placeholder: 'S006' },
          { name: 'name', label: t('master.col.name'), type: 'text', required: true },
          { name: 'contact', label: t('master.col.contact'), type: 'text' },
          { name: 'phone', label: t('master.col.phone'), type: 'text' },
          { name: 'leadTime', label: t('master.col.leadTime'), type: 'number', min: 0, defaultValue: '7' },
          { name: 'address', label: t('master.col.address'), type: 'text' },
        ],
        onSubmit,
      });
    }
    function WorkCenterModal({ t, onClose, onSubmit }) {
      return h(FormModal, {
        t, onClose, title: t('wcForm.title'), width: '520px', submitLabel: t('common.save'), submitIcon: 'plus',
        fields: [
          { name: 'code', label: t('master.col.code'), type: 'text', required: true, placeholder: 'WC08' },
          { name: 'name', label: t('master.col.name'), type: 'text', required: true },
          { name: 'rate', label: t('master.col.rate'), type: 'number', required: true, min: 0, defaultValue: '80', hint: t('wcForm.rateHint') },
          { name: 'capacity', label: t('master.col.capacity'), type: 'number', min: 0, defaultValue: '480', hint: t('wcForm.capacityHint') },
        ],
        onSubmit,
      });
    }

    function BomLineEditor({ lines, onChange, itemOptions, t }) {
      const setLine = (key, patch) => onChange(lines.map((l) => (l.key === key ? { ...l, ...patch } : l)));
      const remove = (key) => onChange(lines.length > 1 ? lines.filter((l) => l.key !== key) : lines);
      return h('div', { className: 'is-lines' },
        h('div', { className: 'is-line-row is-bom-head' }, h('span', null, t('form.item')), h('span', null, t('form.qty')), h('span', null, t('bomForm.scrapRate')), h('span', null, '')),
        lines.map((line) => h('div', { key: line.key, className: 'is-line-row is-bom-row' },
          h('select', { className: 'is-select', value: line.itemId, 'aria-label': t('form.item'), onChange: (event) => setLine(line.key, { itemId: event.target.value }) },
            h('option', { value: '' }, t('form.selectItem')),
            itemOptions.map((it) => h('option', { key: it.id, value: it.id }, `${it.code} · ${it.name}`))),
          h('input', { className: 'is-input', type: 'number', min: '0', step: 'any', value: line.qty, 'aria-label': t('form.qty'), onChange: (event) => setLine(line.key, { qty: event.target.value }) }),
          h('input', { className: 'is-input', type: 'number', min: '0', max: '100', step: '0.1', value: line.scrapRate, 'aria-label': t('bomForm.scrapRate'), onChange: (event) => setLine(line.key, { scrapRate: event.target.value }) }),
          h('button', { type: 'button', className: 'is-icon-btn', 'aria-label': t('common.remove'), title: t('common.remove'), onClick: () => remove(line.key) }, h(Icon, { name: 'trash', size: 15 })))),
        h('button', { type: 'button', className: 'is-add-line', onClick: () => onChange([...lines, { key: uid('bl'), itemId: '', qty: '1', scrapRate: '0' }]) },
          h(Icon, { name: 'plus', size: 14 }), h('span', null, t('form.addLine'))));
    }

    function BomOpEditor({ ops, onChange, state, t }) {
      const wcs = (state.workCenters || []).filter((w) => w.active !== false);
      const setOp = (key, patch) => onChange(ops.map((o) => (o.key === key ? { ...o, ...patch } : o)));
      return h('div', { className: 'is-lines' },
        ops.length ? h('div', { className: 'is-line-row is-op-head' }, h('span', null, t('bomForm.opName')), h('span', null, t('bomForm.opWorkCenter')), h('span', null, t('bomForm.opHours')), h('span', null, '')) : null,
        ops.map((op) => h('div', { key: op.key, className: 'is-line-row is-op-row' },
          h('input', { className: 'is-input', type: 'text', value: op.name, placeholder: t('bomForm.opNamePlaceholder'), 'aria-label': t('bomForm.opName'), onChange: (event) => setOp(op.key, { name: event.target.value }) }),
          h('select', { className: 'is-select', value: op.workCenterId, 'aria-label': t('bomForm.opWorkCenter'), onChange: (event) => setOp(op.key, { workCenterId: event.target.value }) },
            wcs.map((w) => h('option', { key: w.id, value: w.id }, `${w.name} · ${w.rate}${t('common.perHour')}`))),
          h('input', { className: 'is-input', type: 'number', min: '0', step: '0.1', value: op.standardHours, 'aria-label': t('bomForm.opHours'), onChange: (event) => setOp(op.key, { standardHours: event.target.value }) }),
          h('button', { type: 'button', className: 'is-icon-btn', 'aria-label': t('common.remove'), title: t('common.remove'), onClick: () => onChange(ops.filter((o) => o.key !== op.key)) }, h(Icon, { name: 'trash', size: 15 })))),
        h('button', { type: 'button', className: 'is-add-line', onClick: () => onChange([...ops, { key: uid('bo'), name: '', workCenterId: wcs[0] ? wcs[0].id : '', standardHours: '0.5' }]) },
          h(Icon, { name: 'plus', size: 14 }), h('span', null, t('bomForm.addOperation'))));
    }

    function BomModal({ state, t, onClose, onSubmit, bom }) {
      const products = (state.items || []).filter((it) => it.active !== false);
      const [productId, setProductId] = useState(bom ? bom.productId : (products[0] ? products[0].id : ''));
      const [version, setVersion] = useState(bom ? bom.version : 'A.1');
      const [outputQty, setOutputQty] = useState(bom ? String(bom.outputQty) : '1');
      const [lines, setLines] = useState(bom && bom.lines.length ? bom.lines.map((l) => ({ key: uid('bl'), itemId: l.itemId, qty: String(l.qty), scrapRate: String(l.scrapRate || 0) })) : [{ key: uid('bl'), itemId: '', qty: '1', scrapRate: '0' }]);
      const [ops, setOps] = useState(bom ? (bom.operations || []).map((o) => ({ key: uid('bo'), name: o.name, workCenterId: o.workCenterId, standardHours: String(o.standardHours) })) : []);
      const [note, setNote] = useState(bom ? bom.note || '' : '');
      const [error, setError] = useState('');
      const submit = () => {
        if (!productId) { setError(t('form.requiredField', { label: t('bomForm.product') })); return; }
        const outQty = Number(outputQty);
        if (!Number.isFinite(outQty) || outQty <= 0) { setError(t('form.invalidField', { label: t('bomForm.outputQty') })); return; }
        const cleanLines = [];
        for (const line of lines) {
          if (!line.itemId) continue;
          const qty = Number(line.qty); const scrap = Number(line.scrapRate) || 0;
          if (!Number.isFinite(qty) || qty <= 0 || scrap < 0 || scrap > 100) { setError(t('form.invalidLines')); return; }
          if (line.itemId === productId) { setError(t('bomForm.selfLine')); return; }
          cleanLines.push({ itemId: line.itemId, qty, scrapRate: scrap });
        }
        if (!cleanLines.length) { setError(t('form.invalidLines')); return; }
        const cleanOps = [];
        for (const op of ops) {
          if (!op.name.trim()) continue;
          const hours = Number(op.standardHours);
          if (!Number.isFinite(hours) || hours < 0 || !op.workCenterId) { setError(t('form.invalidOps')); return; }
          cleanOps.push({ name: op.name.trim(), workCenterId: op.workCenterId, standardHours: hours });
        }
        onSubmit({ productId, version, outputQty: outQty, lines: cleanLines, operations: cleanOps, note });
      };
      return h(Modal, {
        title: bom ? t('bomForm.editTitle') : t('bomForm.title'), subtitle: t('bomForm.subtitle'), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '760px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'check' }, t('common.save'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-form-grid' },
        h(Field, { label: t('bomForm.product'), htmlFor: `${NS}-bom-product`, required: true, className: 'is-span-2' },
          h('select', { id: `${NS}-bom-product`, className: 'is-select', value: productId, onChange: (event) => { setProductId(event.target.value); setError(''); } },
            products.map((it) => h('option', { key: it.id, value: it.id }, `${it.code} · ${it.name}`)))),
        h(Field, { label: t('bomForm.version'), htmlFor: `${NS}-bom-version` },
          h('input', { id: `${NS}-bom-version`, className: 'is-input', type: 'text', value: version, onChange: (event) => setVersion(event.target.value) })),
        h(Field, { label: t('bomForm.outputQty'), htmlFor: `${NS}-bom-output`, required: true, hint: t('bomForm.outputHint') },
          h('input', { id: `${NS}-bom-output`, className: 'is-input', type: 'number', min: '0.0001', step: 'any', value: outputQty, onChange: (event) => setOutputQty(event.target.value) }))),
      h('div', { className: 'is-section-title' }, t('bomForm.lines')),
      h(BomLineEditor, { lines, onChange: (next) => { setLines(next); setError(''); }, itemOptions: products, t }),
      h('div', { className: 'is-section-title' }, t('bomForm.operations')),
      h(BomOpEditor, { ops, onChange: (next) => { setOps(next); setError(''); }, state, t }),
      h('div', { className: 'is-form-grid is-form-grid-single' },
        h(Field, { label: t('bomForm.note'), htmlFor: `${NS}-bom-note` },
          h('input', { id: `${NS}-bom-note`, className: 'is-input', type: 'text', value: note, onChange: (event) => setNote(event.target.value) }))));
    }

    // =====================================================================
    // Business operation modals
    // =====================================================================
    function ProductionOrderModal({ state, t, onClose, onSubmit }) {
      const products = (state.items || []).filter((it) => it.active !== false && getActiveBom(state, it.id));
      return h(FormModal, {
        t, onClose, title: t('moForm.title'), subtitle: t('moForm.subtitle'), width: '540px', submitLabel: t('moForm.submit'), submitIcon: 'plus',
        fields: [
          { name: 'productId', label: t('moForm.product'), type: 'select', required: true, defaultValue: products[0] ? products[0].id : '', options: products.map((it) => ({ value: it.id, label: `${it.code} · ${it.name}` })) },
          { name: 'qty', label: t('moForm.qty'), type: 'number', required: true, min: 0.0001, defaultValue: '1', hint: t('moForm.qtyHint') },
          { name: 'dueDate', label: t('moForm.due'), type: 'date', required: true, defaultValue: addDays(Date.now(), 14) },
          { name: 'note', label: t('moForm.note'), type: 'text', span: 2 },
        ],
        onSubmit,
      });
    }

    function InspectModal({ state, t, locale, inspection, onClose, onSubmit }) {
      const item = findItem(state, inspection.itemId);
      const [passedQty, setPassedQty] = useState('');
      const [defectDesc, setDefectDesc] = useState('');
      const [inspector, setInspector] = useState('');
      const [error, setError] = useState('');
      const rule = inspection.type === 'IQC' ? t('inspect.ruleIqc') : inspection.type === 'FQC' ? t('inspect.ruleFqc') : t('inspect.ruleIpqc');
      const passedNumber = Number(passedQty);
      const defectPreview = passedQty !== '' && Number.isFinite(passedNumber) ? Math.max(0, inspection.qty - passedNumber) : null;
      const submit = () => {
        if (passedQty === '' || passedQty === null || passedQty === undefined) {
          setError(t('form.requiredField', { label: t('inspect.passedQty') }));
          return;
        }
        const n = Number(passedQty);
        if (!Number.isFinite(n) || n < 0 || n > inspection.qty) { setError(t('inspect.invalidQty', { max: formatNumber(inspection.qty, locale, 2) })); return; }
        onSubmit({ id: inspection.id, passedQty: n, defectDesc, inspector });
      };
      return h(Modal, {
        title: t('inspect.title'), subtitle: t('inspect.subtitle', { no: inspection.no }), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '560px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'check' }, t('inspect.submit'))),
      },
      h('div', { className: 'is-info-grid' },
        h('dl', { className: 'is-info-item' }, h('dt', null, t('quality.col.type')), h('dd', null, t(`qcType.${inspection.type}`))),
        h('dl', { className: 'is-info-item' }, h('dt', null, t('quality.col.item')), h('dd', null, item ? `${item.code} · ${item.name}` : inspection.itemId)),
        h('dl', { className: 'is-info-item' }, h('dt', null, t('quality.col.qty')), h('dd', null, `${formatNumber(inspection.qty, locale, 3)} ${item ? item.unit : ''}`)),
        h('dl', { className: 'is-info-item' }, h('dt', null, t('quality.col.source')), h('dd', null, inspectionSource(state, inspection) || t('quality.sourceManual')))),
      h('div', { className: 'is-alert-box is-alert-warn', role: 'note' }, h(Icon, { name: 'alert', size: 16 }), h('span', null, rule)),
      h(FormError, null, error),
      h('div', { className: 'is-form-grid' },
        h(Field, {
          label: t('inspect.passedQty'), htmlFor: `${NS}-inspect-passed`, required: true,
          hint: `${t('inspect.passedHint', { qty: formatNumber(inspection.qty, locale, 3) })}${defectPreview !== null ? ` · ${t('inspect.defectivePreview', { n: formatNumber(defectPreview, locale, 3) })}` : ''}`,
        },
          h('input', { id: `${NS}-inspect-passed`, className: 'is-input', type: 'number', min: '0', max: String(inspection.qty), step: 'any', value: passedQty, onChange: (event) => { setPassedQty(event.target.value); setError(''); } })),
        h(Field, { label: t('inspect.inspector'), htmlFor: `${NS}-inspect-inspector` },
          h('input', { id: `${NS}-inspect-inspector`, className: 'is-input', type: 'text', value: inspector, placeholder: t('inspect.inspectorPlaceholder'), onChange: (event) => setInspector(event.target.value) })),
        h(Field, { label: t('inspect.defectDesc'), htmlFor: `${NS}-inspect-defect`, className: 'is-span-2' },
          h('input', { id: `${NS}-inspect-defect`, className: 'is-input', type: 'text', value: defectDesc, placeholder: t('inspect.defectPlaceholder'), onChange: (event) => setDefectDesc(event.target.value) }))));
    }

    function CollectModal({ state, t, locale, initialAssetId, onClose, onSubmit }) {
      const assets = state.assets || [];
      const [assetId, setAssetId] = useState(initialAssetId || (assets[0] ? assets[0].id : ''));
      const readLatest = (id) => {
        const out = {};
        for (const type of SENSOR_TYPES) {
          const sensor = (state.sensors || []).find((s) => s.assetId === id && s.type === type);
          const latest = latestReading(sensor);
          out[type] = latest === null ? '' : String(latest);
        }
        return out;
      };
      const [values, setValues] = useState(() => readLatest(assetId));
      const [error, setError] = useState('');
      const sensors = SENSOR_TYPES.map((type) => (state.sensors || []).find((s) => s.assetId === assetId && s.type === type)).filter(Boolean);
      const unitOf = (type) => { const s = sensors.find((x) => x.type === type); return s ? s.unit : ''; };
      const limitOf = (type) => { const s = sensors.find((x) => x.type === type); return s ? `${s.warn} / ${s.alarm}` : ''; };
      const submit = () => {
        const readings = {};
        let count = 0;
        for (const type of SENSOR_TYPES) {
          if (values[type] === '' || values[type] === null || values[type] === undefined) continue;
          const n = Number(values[type]);
          if (!Number.isFinite(n) || n < 0) { setError(t('collect.invalid')); return; }
          readings[type] = n; count += 1;
        }
        if (!count) { setError(t('collect.empty')); return; }
        onSubmit({ assetId, readings });
      };
      return h(Modal, {
        title: t('collect.title'), subtitle: t('collect.subtitle'), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '560px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'pulse' }, t('collect.submit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-form-grid is-form-grid-single' },
        h(Field, { label: t('collect.asset'), htmlFor: `${NS}-collect-asset`, required: true },
          h('select', { id: `${NS}-collect-asset`, className: 'is-select', value: assetId, onChange: (event) => { setAssetId(event.target.value); setValues(readLatest(event.target.value)); setError(''); } },
            assets.map((a) => h('option', { key: a.id, value: a.id }, `${a.id} · ${a.name}`))))),
      h('div', { className: 'is-form-grid' }, SENSOR_TYPES.map((type) => h(Field, {
        key: type, label: `${t(`sensor.${type}`)} (${unitOf(type)})`, htmlFor: `${NS}-collect-${type}`, hint: t('collect.limit', { limit: limitOf(type) }),
      }, h('input', {
        id: `${NS}-collect-${type}`, className: 'is-input', type: 'number', min: '0', step: 'any', value: values[type],
        onChange: (event) => { setValues((prev) => ({ ...prev, [type]: event.target.value })); setError(''); },
      })))),
      h('p', { className: 'is-muted-note' }, t('collect.note')));
    }

    function AdjustStockModal({ state, t, locale, initialItemId, onClose, onSubmit }) {
      const items = state.items || [];
      const [itemId, setItemId] = useState(initialItemId || (items[0] ? items[0].id : ''));
      const [direction, setDirection] = useState('in');
      const [qty, setQty] = useState('1');
      const [note, setNote] = useState('');
      const [error, setError] = useState('');
      const item = findItem(state, itemId);
      const numeric = Number(qty);
      const delta = direction === 'in' ? numeric : -numeric;
      const preview = item && Number.isFinite(numeric) ? qtyRound(item.stock + delta) : null;
      const submit = () => {
        if (!item) { setError(t('form.requiredField', { label: t('inventory.col.item') })); return; }
        if (!Number.isFinite(numeric) || numeric <= 0) { setError(t('form.invalidField', { label: t('inventory.col.qty') })); return; }
        if (preview !== null && preview < 0) { setError(t('inventory.insufficient')); return; }
        onSubmit({ itemId, delta, note });
      };
      return h(Modal, {
        title: t('adjust.title'), subtitle: t('adjust.subtitle'), onClose, onSubmit: submit, closeLabel: t('common.close'), width: '540px',
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.cancel')),
          h(Button, { variant: 'primary', type: 'submit', icon: 'check' }, t('adjust.submit'))),
      },
      h(FormError, null, error),
      h('div', { className: 'is-form-grid' },
        h(Field, { label: t('inventory.col.item'), htmlFor: `${NS}-adjust-item`, required: true, className: 'is-span-2' },
          h('select', { id: `${NS}-adjust-item`, className: 'is-select', value: itemId, onChange: (event) => { setItemId(event.target.value); setError(''); } },
            items.map((it) => h('option', { key: it.id, value: it.id }, `${it.code} · ${it.name}`)))),
        h(Field, { label: t('adjust.direction'), htmlFor: `${NS}-adjust-dir`, required: true },
          h('select', { id: `${NS}-adjust-dir`, className: 'is-select', value: direction, onChange: (event) => { setDirection(event.target.value); setError(''); } },
            h('option', { value: 'in' }, t('adjust.in')), h('option', { value: 'out' }, t('adjust.out')))),
        h(Field, { label: t('adjust.qty'), htmlFor: `${NS}-adjust-qty`, required: true },
          h('input', { id: `${NS}-adjust-qty`, className: 'is-input', type: 'number', min: '0', step: 'any', value: qty, onChange: (event) => { setQty(event.target.value); setError(''); } }))),
      item ? h('div', { className: 'is-stock-preview' },
        h('span', null, t('adjust.current', { qty: formatNumber(item.stock, locale, 3), unit: item.unit })),
        h(Icon, { name: 'arrowRight', size: 14 }),
        h('strong', { className: preview !== null && preview < 0 ? 'is-text-danger' : 'is-text-success' }, `${preview !== null ? formatNumber(preview, locale, 3) : '—'} ${item.unit}`)) : null,
      h('div', { className: 'is-form-grid is-form-grid-single' },
        h(Field, { label: t('adjust.note'), htmlFor: `${NS}-adjust-note` },
          h('input', { id: `${NS}-adjust-note`, className: 'is-input', type: 'text', value: note, placeholder: t('adjust.notePlaceholder'), onChange: (event) => setNote(event.target.value) }))));
    }

    function SettingsModal({ state, t, onClose, onSubmit }) {
      const settings = state.settings || {};
      return h(FormModal, {
        t, onClose, title: t('settings.title'), subtitle: t('settings.subtitle'), width: '520px',
        fields: [
          { name: 'overheadRate', label: t('settings.overheadRate'), type: 'number', required: true, min: 0, defaultValue: String(settings.overheadRate || 0), hint: t('settings.overheadHint') },
          { name: 'defaultLaborRate', label: t('settings.laborRate'), type: 'number', required: true, min: 0, defaultValue: String(settings.defaultLaborRate || 0), hint: t('settings.laborHint') },
        ],
        onSubmit,
      });
    }

    function CompleteMaintModal({ t, order, onClose, onSubmit }) {
      return h(FormModal, {
        t, onClose, title: t('maintComplete.title'), subtitle: t('maintComplete.subtitle', { no: order.no }), width: '540px',
        fields: [
          { name: 'laborHours', label: t('maintComplete.hours'), type: 'number', min: 0, step: '0.1', defaultValue: '0' },
          { name: 'cost', label: t('maintComplete.cost'), type: 'number', min: 0, defaultValue: '0' },
          { name: 'note', label: t('maintComplete.note'), type: 'text', span: 2 },
        ],
        onSubmit,
      });
    }

    function AssetModal({ t, onClose, onSubmit }) {
      return h(FormModal, {
        t, onClose, title: t('assetForm.title'), subtitle: t('assetForm.subtitle'), width: '600px', submitLabel: t('assetForm.submit'), submitIcon: 'plus',
        fields: [
          { name: 'name', label: t('assetForm.name'), type: 'text', required: true },
          { name: 'category', label: t('assetForm.category'), type: 'select', required: true, defaultValue: 'cnc-machining', options: ASSET_CATEGORIES.map((c) => ({ value: c, label: t(`assetCategory.${c}`) })) },
          { name: 'model', label: t('assetForm.model'), type: 'text' },
          { name: 'location', label: t('assetForm.location'), type: 'text' },
          { name: 'owner', label: t('assetForm.owner'), type: 'text' },
          { name: 'criticality', label: t('assetForm.criticality'), type: 'select', defaultValue: 'B', options: CRITICALITIES.map((c) => ({ value: c, label: c })) },
          { name: 'status', label: t('assetForm.status'), type: 'select', defaultValue: 'standby', options: ASSET_STATUSES.map((s) => ({ value: s, label: t(`assetStatus.${s}`) })) },
          { name: 'purchaseDate', label: t('assetForm.purchaseDate'), type: 'date' },
          { name: 'warrantyUntil', label: t('assetForm.warranty'), type: 'date' },
        ],
        onSubmit,
      });
    }

    function MaintModal({ state, t, onClose, onSubmit, prefill = {} }) {
      const assets = state.assets || [];
      return h(FormModal, {
        t, onClose, title: t('maintForm.title'), width: '600px', submitLabel: t('maintForm.submit'), submitIcon: 'plus',
        fields: [
          { name: 'assetId', label: t('maintForm.asset'), type: 'select', required: true, defaultValue: prefill.assetId || (assets[0] ? assets[0].id : ''), options: assets.map((a) => ({ value: a.id, label: `${a.id} · ${a.name}` })) },
          { name: 'type', label: t('maintForm.type'), type: 'select', required: true, defaultValue: prefill.maintType || 'corrective', options: MAINT_TYPES.map((m) => ({ value: m, label: t(`maintType.${m}`) })) },
          { name: 'priority', label: t('maintForm.priority'), type: 'select', required: true, defaultValue: 'P2', options: MAINT_PRIORITIES.map((p) => ({ value: p, label: p })) },
          { name: 'title', label: t('maintForm.title'), type: 'text', required: true, span: 2, defaultValue: prefill.title || '' },
          { name: 'description', label: t('maintForm.description'), type: 'textarea', span: 2 },
        ],
        onSubmit,
      });
    }
