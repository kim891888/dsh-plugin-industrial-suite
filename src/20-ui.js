    const ICONS = {
      dashboard: [
        ['rect', { x: 3.5, y: 3.5, width: 7, height: 7, rx: 1.5 }],
        ['rect', { x: 13.5, y: 3.5, width: 7, height: 7, rx: 1.5 }],
        ['rect', { x: 3.5, y: 13.5, width: 7, height: 7, rx: 1.5 }],
        ['rect', { x: 13.5, y: 13.5, width: 7, height: 7, rx: 1.5 }],
      ],
      assets: [
        ['path', { d: 'M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z' }],
        ['path', { d: 'M4 7.5 12 12l8-4.5M12 12v9' }],
      ],
      inbound: [
        ['path', { d: 'M4 13v5.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V13' }],
        ['path', { d: 'M12 3v11m0 0 4-4m-4 4-4-4' }],
      ],
      parts: [
        ['path', { d: 'm12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z' }],
        ['path', { d: 'M8.2 8.9 12 11l3.8-2.1M12 11v5.2' }],
        ['circle', { cx: 12, cy: 11, r: 1.5 }],
      ],
      wrench: [
        ['path', { d: 'M14.5 6.2a4.5 4.5 0 0 0-5.8 5.8L3.8 16.9a2.1 2.1 0 0 0 3 3l4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.7 2.7-2.3-.6-.6-2.3 2.6-2.8Z' }],
      ],
      pulse: [
        ['path', { d: 'M3 12h4l2.2-6 4.1 13 2.4-7H21' }],
      ],
      activity: [
        ['path', { d: 'M3 12h4l2.2-6 4.1 13 2.4-7H21' }],
      ],
      download: [
        ['path', { d: 'M12 3v12m0 0 4-4m-4 4-4-4M4 18v2h16v-2' }],
      ],
      upload: [
        ['path', { d: 'M12 15V3m0 0 4 4m-4-4L8 7M4 18v2h16v-2' }],
      ],
      rotate: [
        ['path', { d: 'M20 11a8 8 0 1 0-2.3 6.3' }],
        ['path', { d: 'M20 4v7h-7' }],
      ],
      search: [
        ['circle', { cx: 10.5, cy: 10.5, r: 6.5 }],
        ['path', { d: 'm15.5 15.5 5 5' }],
      ],
      plus: [
        ['path', { d: 'M12 5v14M5 12h14' }],
      ],
      x: [
        ['path', { d: 'm6 6 12 12M18 6 6 18' }],
      ],
      arrowRight: [
        ['path', { d: 'M4 12h15m0 0-5-5m5 5-5 5' }],
      ],
      chevronDown: [
        ['path', { d: 'm6 9 6 6 6-6' }],
      ],
      alert: [
        ['path', { d: 'M10.3 4.4 2.8 17.2A1.8 1.8 0 0 0 4.4 20h15.2a1.8 1.8 0 0 0 1.6-2.8L13.7 4.4a2 2 0 0 0-3.4 0Z' }],
        ['path', { d: 'M12 9v4.5M12 17h.01' }],
      ],
      check: [
        ['path', { d: 'm5 12.5 4.3 4.3L19 7' }],
      ],
      checkCircle: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['path', { d: 'm8 12.2 2.8 2.8L16.2 9' }],
      ],
      calendar: [
        ['rect', { x: 3.5, y: 5, width: 17, height: 16, rx: 2.2 }],
        ['path', { d: 'M7.5 3v4M16.5 3v4M3.5 10h17' }],
      ],
      clock: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['path', { d: 'M12 7v5l3 2' }],
      ],
      cpu: [
        ['rect', { x: 6, y: 6, width: 12, height: 12, rx: 2 }],
        ['path', { d: 'M9 2.5v3.5M15 2.5v3.5M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5' }],
        ['rect', { x: 9.5, y: 9.5, width: 5, height: 5, rx: 0.8 }],
      ],
      shield: [
        ['path', { d: 'M12 3 4.5 6v5.5c0 4.6 3 7.8 7.5 9.5 4.5-1.7 7.5-4.9 7.5-9.5V6L12 3Z' }],
        ['path', { d: 'm8.7 12.2 2.2 2.2 4.5-4.7' }],
      ],
      arrowUpRight: [
        ['path', { d: 'M7 17 17 7m0 0H8m9 0v9' }],
      ],
      package: [
        ['path', { d: 'M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z' }],
        ['path', { d: 'M4 7.5 12 12l8-4.5M12 12v9' }],
      ],
      file: [
        ['path', { d: 'M6 3h8l4 4v14H6V3Z' }],
        ['path', { d: 'M14 3v5h4M9 13h6M9 17h4' }],
      ],
      spark: [
        ['path', { d: 'm12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z' }],
        ['path', { d: 'M19 15.5v4M17 17.5h4' }],
      ],
      circle: [
        ['circle', { cx: 12, cy: 12, r: 8 }],
      ],
    };

    Object.assign(ICONS, {
      sales: [
        ['path', { d: 'M3 4h2.2l2.1 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6.2' }],
        ['circle', { cx: 10, cy: 20, r: 1.4 }],
        ['circle', { cx: 17.5, cy: 20, r: 1.4 }],
      ],
      production: [
        ['path', { d: 'M3 21V10l5 3V10l5 3V10l6 3v8H3Z' }],
        ['path', { d: 'M7 21v-4h3v4M18 4v6M3 21h18' }],
      ],
      purchase: [
        ['path', { d: 'M6 3h12l1 18H5L6 3Z' }],
        ['path', { d: 'M9 8V6a3 3 0 0 1 6 0v2' }],
      ],
      warehouse: [
        ['path', { d: 'M3 21V9l9-5 9 5v12' }],
        ['path', { d: 'M7 21v-7h10v7M7 17h10M12 4v4' }],
      ],
      quality: [
        ['circle', { cx: 12, cy: 8, r: 5 }],
        ['path', { d: 'm8.8 11.6-1.8 9 5-2.8 5 2.8-1.8-9' }],
        ['path', { d: 'm9.8 8 1.6 1.6L14.4 6.6' }],
      ],
      cost: [
        ['rect', { x: 3.5, y: 6, width: 17, height: 13, rx: 2 }],
        ['path', { d: 'M3.5 10h17M7 15h4' }],
      ],
      master: [
        ['ellipse', { cx: 12, cy: 6, rx: 8, ry: 3 }],
        ['path', { d: 'M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6' }],
      ],
      truck: [
        ['rect', { x: 1.5, y: 6, width: 13, height: 10, rx: 1.5 }],
        ['path', { d: 'M14.5 9h4l3 3.2V16h-7M1.5 16h1' }],
        ['circle', { cx: 6, cy: 18.5, r: 1.8 }],
        ['circle', { cx: 17.5, cy: 18.5, r: 1.8 }],
      ],
      chart: [
        ['path', { d: 'M4 4v16h16' }],
        ['path', { d: 'm7 15 4-4 3 3 5-6' }],
      ],
      users: [
        ['circle', { cx: 9, cy: 8, r: 3.5 }],
        ['path', { d: 'M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M17 14a6 6 0 0 1 4.5 5.5' }],
      ],
      layers: [
        ['path', { d: 'M12 3 3 8l9 5 9-5-9-5Z' }],
        ['path', { d: 'm3 13 9 5 9-5M3 17.5l9 5 9-5' }],
      ],
      play: [
        ['path', { d: 'M7 5l12 7-12 7V5Z' }],
      ],
      edit: [
        ['path', { d: 'M4 20h4L19 9l-4-4L4 16v4Z' }],
        ['path', { d: 'm13.5 6.5 4 4' }],
      ],
      trash: [
        ['path', { d: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6' }],
      ],
      flag: [
        ['path', { d: 'M5 21V4M5 4h11l-2 4 2 4H5' }],
      ],
      clipboard: [
        ['rect', { x: 5, y: 4, width: 14, height: 17, rx: 2 }],
        ['path', { d: 'M9 4.5h6v3H9zM9 12h6M9 16h4' }],
      ],
    });

    function Icon({ name, size = 18, strokeWidth = 1.7, className = '' }) {
      const shapes = ICONS[name] || ICONS.circle;
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 24 24',
        fill: 'none', stroke: 'currentColor', strokeWidth, strokeLinecap: 'round',
        strokeLinejoin: 'round', 'aria-hidden': 'true', focusable: 'false',
        className: `is-icon ${className}`.trim(),
      }, shapes.map((shape, index) => h(shape[0], { key: index, ...shape[1] })));
    }

    function BrandGlyph({ size = 32 }) {
      return h('svg', {
        xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, viewBox: '0 0 36 36',
        fill: 'none', 'aria-hidden': 'true', focusable: 'false', className: 'is-brand-glyph',
      },
      h('path', {
        d: 'M17.6 3.6a1.8 1.8 0 0 1 1.8 0l10.4 6a1.8 1.8 0 0 1 .9 1.56v11.7a1.8 1.8 0 0 1-.9 1.56l-10.4 6a1.8 1.8 0 0 1-1.8 0l-10.4-6a1.8 1.8 0 0 1-.9-1.56v-11.7a1.8 1.8 0 0 1 .9-1.56l10.4-6Z',
        fill: 'currentColor',
      }),
      h('circle', { cx: 18.5, cy: 15.3, r: 4.2, stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 2.2 }),
      h('path', {
        d: 'M18.6 15.4h3.1l1.6-2.3 2 4.6 1.7-2.3h4.4',
        stroke: 'var(--dsw-alias-bg-base)', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    function Button({
      children, icon, iconAfter, variant = 'secondary', size = 'md', onClick, disabled = false,
      title, ariaLabel, type = 'button', className = '', form, dataAutofocus = false,
    }) {
      return h('button', {
        type, onClick, disabled, title: title || undefined,
        'aria-label': ariaLabel || undefined, className: `is-btn is-btn-${variant} is-btn-${size} ${className}`.trim(),
        form: form || undefined, 'data-autofocus': dataAutofocus ? '' : undefined,
      },
      icon ? h(Icon, { name: icon, size: size === 'sm' ? 14 : 16 }) : null,
      children !== undefined && children !== null ? h('span', { className: 'is-btn-label' }, children) : null,
      iconAfter ? h(Icon, { name: iconAfter, size: size === 'sm' ? 14 : 16 }) : null);
    }

    function Badge({ tone = 'neutral', children, icon }) {
      return h('span', { className: `is-pill is-tone-${tone}` },
        icon ? h(Icon, { name: icon, size: 12, strokeWidth: 2 }) : null,
        h('span', null, children));
    }

    function Kpi({ label, value, hint, icon, tone = 'accent', compact = false, title }) {
      return h('div', { className: `is-kpi ${compact ? 'is-kpi-compact' : ''}`.trim() },
        h('div', { className: 'is-kpi-top' },
          h('span', { className: 'is-kpi-label' }, label),
          icon ? h('span', { className: `is-kpi-icon is-tone-${tone}` }, h(Icon, { name: icon, size: compact ? 15 : 17 })) : null),
        h('div', { className: 'is-kpi-value', title: title || undefined }, value),
        hint ? h('div', { className: 'is-kpi-hint' }, hint) : null);
    }

    function SearchInput({ value, onChange, placeholder, ariaLabel, clearAriaLabel }) {
      return h('div', { className: 'is-search' },
        h(Icon, { name: 'search', size: 16 }),
        h('input', {
          type: 'text', value, onChange: (event) => onChange(event.target.value), placeholder,
          'aria-label': ariaLabel || placeholder, spellCheck: false, autoComplete: 'off',
        }),
        value ? h('button', {
          type: 'button', className: 'is-search-clear', 'aria-label': clearAriaLabel || ariaLabel || placeholder,
          onClick: () => onChange(''),
        }, h(Icon, { name: 'x', size: 13, strokeWidth: 2 })) : null);
    }

    function Segmented({ value, options, onChange, ariaLabel }) {
      return h('div', { className: 'is-seg', role: 'group', 'aria-label': ariaLabel },
        options.map((option) => h('button', {
          key: option.value, type: 'button',
          className: value === option.value ? 'is-active' : '',
          'aria-pressed': value === option.value,
          onClick: () => onChange(option.value),
        },
        option.label,
        option.count !== undefined ? h('span', { className: 'is-seg-count' }, option.count) : null)));
    }

    function Field({ label, htmlFor, required = false, hint, children, className = '' }) {
      return h('div', { className: `is-field ${className}`.trim() },
        h('label', { htmlFor, className: 'is-field-label' },
          label,
          required ? h('span', { className: 'is-required', 'aria-hidden': 'true' }, '*') : null),
        children,
        hint ? h('div', { className: 'is-field-hint' }, hint) : null);
    }

    function FormError({ children }) {
      if (!children) return null;
      return h('div', { className: 'is-form-error', role: 'alert' },
        h(Icon, { name: 'alert', size: 15 }), h('span', null, children));
    }

    function useOverlay(ref, onClose) {
      const closeRef = useRef(onClose);
      closeRef.current = onClose;
      useEffect(() => {
        const node = ref.current;
        if (!node) return undefined;
        const previous = document.activeElement;
        const getFocusable = () => Array.from(node.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        )).filter((el) => el.offsetParent !== null || el === document.activeElement);
        const preferred = node.querySelector('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled])')
          || node.querySelector('[data-autofocus]:not([disabled])')
          || getFocusable()[0]
          || node;
        const timer = setTimeout(() => {
          try { preferred.focus({ preventScroll: true }); } catch (error) { /* noop */ }
        }, 0);
        const onKeyDown = (event) => {
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeRef.current();
            return;
          }
          if (event.key !== 'Tab') return;
          const focusable = getFocusable();
          if (!focusable.length) {
            event.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && (document.activeElement === first || !node.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && (document.activeElement === last || !node.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
          }
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
          clearTimeout(timer);
          document.removeEventListener('keydown', onKeyDown, true);
          if (previous && previous.isConnected && typeof previous.focus === 'function') {
            try { previous.focus({ preventScroll: true }); } catch (error) { /* noop */ }
          }
        };
      }, [ref]);
    }

    function Modal({
      title, subtitle, onClose, onSubmit, children, footer, width = '560px', className = '', closeLabel = 'Close',
    }) {
      const layerRef = useRef(null);
      useOverlay(layerRef, onClose);
      const head = h('div', { className: 'is-modal-head' },
        h('div', { className: 'is-modal-titles' },
          h('h2', { className: 'is-modal-title' }, title),
          subtitle ? h('p', { className: 'is-modal-subtitle' }, subtitle) : null),
        h('button', {
          type: 'button', className: 'is-icon-btn is-modal-close', 'aria-label': closeLabel, title: closeLabel,
          onClick: onClose,
        }, h(Icon, { name: 'x', size: 17 })));
      const body = h('div', { className: 'is-modal-body' }, children);
      const foot = footer ? h('div', { className: 'is-modal-foot' }, footer) : null;
      return h('div', {
        className: 'is-overlay is-modal-layer', ref: layerRef,
        onMouseDown: (event) => { if (event.target === event.currentTarget) onClose(); },
      }, h('section', {
        className: `is-modal ${className}`.trim(), role: 'dialog', 'aria-modal': 'true', 'aria-label': title,
        style: { width }, tabIndex: -1,
      }, head,
      onSubmit
        ? h('form', {
          className: 'is-modal-form', noValidate: true,
          onSubmit: (event) => { event.preventDefault(); onSubmit(); },
        }, body, foot)
        : h(React.Fragment, null, body, foot)));
    }

    function Drawer({ title, subtitle, onClose, children, footer, icon, closeLabel = 'Close' }) {
      const layerRef = useRef(null);
      useOverlay(layerRef, onClose);
      return h('div', {
        className: 'is-overlay is-drawer-layer', ref: layerRef,
        onMouseDown: (event) => { if (event.target === event.currentTarget) onClose(); },
      }, h('aside', {
        className: 'is-drawer', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabIndex: -1,
      },
      h('div', { className: 'is-drawer-head' },
        icon ? h('div', { className: 'is-drawer-icon' }, h(Icon, { name: icon, size: 20 })) : null,
        h('div', { className: 'is-drawer-titles' },
          h('h2', { className: 'is-drawer-title' }, title),
          subtitle ? h('div', { className: 'is-drawer-subtitle' }, subtitle) : null),
        h('button', {
          type: 'button', className: 'is-icon-btn', 'aria-label': closeLabel, title: closeLabel, onClick: onClose,
        }, h(Icon, { name: 'x', size: 17 }))),
      h('div', { className: 'is-drawer-body' }, children),
      footer ? h('div', { className: 'is-drawer-foot' }, footer) : null));
    }

    function Toast({ toast }) {
      if (!toast) return null;
      const tone = toast.tone || 'success';
      const warning = tone === 'danger' || tone === 'warn';
      return h('div', { className: `is-toast is-toast-${tone}`, role: warning ? 'alert' : 'status', 'aria-live': warning ? 'assertive' : 'polite' },
        h('span', { className: 'is-toast-icon' }, h(Icon, { name: warning ? 'alert' : 'checkCircle', size: 17 })),
        h('span', { className: 'is-toast-text' }, toast.message));
    }

    function HealthRing({ value, size = 54, stroke = 5, tone = 'accent', label }) {
      const radius = (size - stroke) / 2;
      const circumference = 2 * Math.PI * radius;
      const safeValue = clamp(Number(value) || 0, 0, 100);
      const dashOffset = circumference * (1 - safeValue / 100);
      return h('div', {
        className: `is-ring is-text-${tone}`, style: { width: size, height: size },
        role: 'img', 'aria-label': label || String(value),
      },
      h('svg', { width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': 'true' },
        h('circle', { className: 'is-ring-bg', cx: size / 2, cy: size / 2, r: radius, fill: 'none', strokeWidth: stroke }),
        h('circle', {
          className: 'is-ring-fg', cx: size / 2, cy: size / 2, r: radius, fill: 'none', strokeWidth: stroke,
          strokeDasharray: `${circumference} ${circumference}`, strokeDashoffset: dashOffset,
          strokeLinecap: 'round', transform: `rotate(-90 ${size / 2} ${size / 2})`,
        })),
      h('span', { className: 'is-ring-value', style: { fontSize: Math.max(12, Math.round(size * 0.27)) } }, safeValue));
    }

    function Sparkline({ sensor, height = 40, tone = 'accent' }) {
      const trend = sensor && Array.isArray(sensor.trend) ? sensor.trend : [];
      if (trend.length < 2) {
        return h('div', { className: 'is-spark-empty', style: { height } }, '—');
      }
      const values = trend.map((point) => Number(point.value));
      const low = Math.min(...values, sensor.warn, sensor.alarm);
      const high = Math.max(...values, sensor.warn, sensor.alarm);
      const span = Math.max(high - low, 0.001);
      const width = 180;
      const heightUnit = 44;
      const pad = 4;
      const xFor = (index) => pad + index * ((width - pad * 2) / Math.max(1, trend.length - 1));
      const yFor = (value) => pad + ((high - value) / span) * (heightUnit - pad * 2);
      const line = trend.map((point, index) => `${index === 0 ? 'M' : 'L'}${xFor(index).toFixed(1)} ${yFor(Number(point.value)).toFixed(1)}`).join(' ');
      const area = `${line} L ${xFor(trend.length - 1).toFixed(1)} ${heightUnit - pad} L ${xFor(0).toFixed(1)} ${heightUnit - pad} Z`;
      return h('svg', {
        className: `is-spark is-text-${tone}`, viewBox: `0 0 ${width} ${heightUnit}`,
        preserveAspectRatio: 'none', style: { height }, width: '100%', 'aria-hidden': 'true', focusable: 'false',
      },
      h('line', {
        x1: pad, x2: width - pad, y1: yFor(sensor.warn), y2: yFor(sensor.warn),
        className: 'is-spark-warn', vectorEffect: 'non-scaling-stroke',
      }),
      h('line', {
        x1: pad, x2: width - pad, y1: yFor(sensor.alarm), y2: yFor(sensor.alarm),
        className: 'is-spark-alarm', vectorEffect: 'non-scaling-stroke',
      }),
      h('path', { d: area, className: 'is-spark-area' }),
      h('path', { d: line, className: 'is-spark-line', vectorEffect: 'non-scaling-stroke' }),
      h('circle', {
        cx: xFor(trend.length - 1), cy: yFor(values[values.length - 1]), r: 2.5,
        className: 'is-spark-dot', vectorEffect: 'non-scaling-stroke',
      }));
    }

    function EmptyState({ icon = 'file', title, action }) {
      return h('div', { className: 'is-empty' },
        h('div', { className: 'is-empty-icon' }, h(Icon, { name: icon, size: 24 })),
        h('div', { className: 'is-empty-title' }, title),
        action || null);
    }

    function CardHeader({ title, subtitle, action }) {
      return h('div', { className: 'is-card-head' },
        h('div', { className: 'is-card-titles' },
          h('h3', { className: 'is-card-title' }, title),
          subtitle ? h('p', { className: 'is-card-subtitle' }, subtitle) : null),
        action ? h('div', { className: 'is-card-action' }, action) : null);
    }

    function ProgressBar({ value, tone = 'accent', height = 6, label }) {
      const safe = clamp(Number(value) || 0, 0, 100);
      return h('div', {
        className: `is-progress is-progress-${tone}`, role: 'progressbar',
        'aria-valuenow': Math.round(safe), 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': label || undefined,
      }, h('span', { className: 'is-progress-fill', style: { width: `${safe}%`, height } }));
    }

    function DataTable({ columns, rows, rowKey, onRowClick, emptyText, footer, className = '', minWidth }) {
      const cols = columns || [];
      return h('div', { className: 'is-table-wrap' },
        h('table', { className: `is-table ${className}`.trim(), style: minWidth ? { minWidth } : undefined },
          h('thead', null, h('tr', null, cols.map((col) => h('th', {
            key: col.key,
            className: [col.align ? `is-align-${col.align}` : '', col.className || ''].join(' ').trim(),
            style: col.width ? { width: col.width } : undefined,
          }, col.label)))),
          h('tbody', null, rows && rows.length
            ? rows.map((row, index) => h('tr', {
              key: rowKey ? rowKey(row) : (row && row.id) || index,
              className: onRowClick ? 'is-row-clickable' : undefined,
              onClick: onRowClick ? () => onRowClick(row) : undefined,
              tabIndex: onRowClick ? 0 : undefined,
              onKeyDown: onRowClick ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onRowClick(row); }
              } : undefined,
            }, cols.map((col) => h('td', {
              key: col.key,
              className: [col.align ? `is-align-${col.align}` : '', col.className || ''].join(' ').trim() || undefined,
            }, col.render ? col.render(row) : (row ? row[col.key] : '')))))
            : h('tr', null, h('td', { colSpan: Math.max(1, cols.length) }, h(EmptyState, { title: emptyText || '—' }))))),
        footer || null);
    }
