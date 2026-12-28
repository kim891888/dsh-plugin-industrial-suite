/*! dsh-plugin-industrial-suite client v1.0.0 — generated from src/. Do not edit directly. */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-industrial-suite',
  factory(require) {
    'use strict';

    const React = require('react');
    const {
      useState, useEffect, useMemo, useRef, useCallback, useSyncExternalStore,
    } = React;
    const h = React.createElement;

    const NS = 'dsh-plugin-industrial-suite';
    const STORAGE_KEY = 'dsh.industrial-suite.v1';
    const UI_KEY = 'dsh.industrial-suite.ui.v1';
    const DATA_VERSION = 1;
    const DAY = 24 * 60 * 60 * 1000;
    const CSS_TEXT = ".is-panel-icon {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  color: currentColor;\n}\n\n.is-panel-icon[data-active=\"true\"] {\n  color: var(--dsw-alias-brand-primary);\n}\n\n.is-brand-glyph {\n  display: block;\n  flex: none;\n}\n\n.is-root,\n.is-root *,\n.is-root *::before,\n.is-root *::after {\n  box-sizing: border-box;\n}\n\n.is-root {\n  --is-canvas: var(--dsw-alias-bg-base);\n  --is-surface: var(--dsw-alias-bg-layer-1);\n  --is-surface-2: var(--dsw-alias-bg-layer-2);\n  --is-border: var(--dsw-alias-border-l1);\n  --is-border-strong: var(--dsw-alias-border-l2);\n  --is-text: var(--dsw-alias-label-primary);\n  --is-muted: var(--dsw-alias-label-secondary);\n  --is-faint: color-mix(in srgb, var(--dsw-alias-label-secondary) 82%, var(--dsw-alias-label-primary));\n  --is-accent: var(--dsw-alias-brand-primary);\n  --is-success: var(--dsw-alias-state-success-primary);\n  --is-warn: var(--dsw-alias-state-warn-primary);\n  --is-danger: var(--dsw-alias-state-error-primary);\n  --is-idle: var(--dsw-alias-state-idle-primary);\n  --is-on-accent: var(--dsw-alias-bg-base);\n  --is-accent-soft: color-mix(in srgb, var(--is-accent) 11%, transparent);\n  --is-success-soft: color-mix(in srgb, var(--is-success) 12%, transparent);\n  --is-warn-soft: color-mix(in srgb, var(--is-warn) 13%, transparent);\n  --is-danger-soft: color-mix(in srgb, var(--is-danger) 11%, transparent);\n  --is-muted-soft: color-mix(in srgb, var(--is-muted) 13%, transparent);\n  --is-hover: color-mix(in srgb, var(--is-text) 5%, transparent);\n  --is-card-shadow: 0 1px 2px color-mix(in srgb, var(--is-text) 5%, transparent);\n  --is-shadow-lg: 0 22px 64px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent), 0 2px 8px color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);\n  --is-shadow-drawer: -18px 0 50px color-mix(in srgb, var(--dsw-alias-label-primary) 18%, transparent), -2px 0 8px color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  --is-font: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Segoe UI\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif;\n  --is-mono: \"SF Mono\", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n\n  position: relative;\n  display: flex;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--is-canvas);\n  color: var(--is-text);\n  font-family: var(--is-font);\n  font-size: 13px;\n  line-height: 1.5;\n  text-align: left;\n  -webkit-font-smoothing: antialiased;\n}\n\n.is-root button,\n.is-root input,\n.is-root select,\n.is-root textarea {\n  font-family: inherit;\n}\n\n.is-root button {\n  -webkit-appearance: none;\n  appearance: none;\n}\n\n.is-root button:focus-visible,\n.is-root a:focus-visible {\n  outline: 2px solid var(--is-accent);\n  outline-offset: 2px;\n}\n\n.is-icon {\n  display: block;\n  flex: none;\n}\n\n.is-visually-hidden {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  padding: 0 !important;\n  margin: -1px !important;\n  overflow: hidden !important;\n  clip: rect(0 0 0 0) !important;\n  white-space: nowrap !important;\n  border: 0 !important;\n}\n\n.is-text-accent { color: var(--is-accent) !important; }\n.is-text-success { color: var(--is-success) !important; }\n.is-text-warn { color: var(--is-warn) !important; }\n.is-text-danger { color: var(--is-danger) !important; }\n.is-text-neutral { color: var(--is-muted) !important; }\n\n.is-tone-accent { color: var(--is-accent); background: var(--is-accent-soft); }\n.is-tone-success { color: var(--is-success); background: var(--is-success-soft); }\n.is-tone-warn { color: var(--is-warn); background: var(--is-warn-soft); }\n.is-tone-danger { color: var(--is-danger); background: var(--is-danger-soft); }\n.is-tone-neutral { color: var(--is-muted); background: var(--is-muted-soft); }\n\n.is-mono {\n  font-family: var(--is-mono);\n  font-size: 11px;\n  letter-spacing: -0.01em;\n}\n.is-small { font-size: 11px; }\n\n/* Left navigation inside the plugin */\n.is-nav {\n  display: flex;\n  flex-direction: column;\n  flex: none;\n  width: 208px;\n  min-height: 0;\n  padding: 22px 12px 14px;\n  overflow-y: auto;\n  background: var(--is-surface);\n  border-right: 1px solid var(--is-border);\n}\n\n.is-brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 0 6px 16px;\n}\n\n.is-brand-mark {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: var(--is-accent-soft);\n  color: var(--is-accent);\n}\n\n.is-brand-copy {\n  min-width: 0;\n}\n\n.is-brand-name {\n  font-size: 11px;\n  font-weight: 700;\n  line-height: 1.3;\n  letter-spacing: -0.01em;\n  color: var(--is-text);\n  white-space: nowrap;\n}\n\n.is-brand-sub {\n  margin-top: 2px;\n  font-size: 10.5px;\n  line-height: 1.3;\n  color: var(--is-faint);\n  white-space: nowrap;\n}\n\n.is-nav-groups {\n  min-width: 0;\n}\n\n.is-nav-group {\n  margin-top: 12px;\n}\n\n.is-nav-group-label {\n  padding: 0 10px 5px;\n  font-size: 10px;\n  line-height: 1.4;\n  letter-spacing: 0.06em;\n  color: var(--is-faint);\n}\n\n.is-nav-item {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  width: 100%;\n  height: 36px;\n  margin: 1px 0;\n  padding: 0 10px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--is-muted);\n  font-size: 12.5px;\n  font-weight: 500;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;\n}\n\n.is-nav-item:hover {\n  background: var(--is-hover);\n  color: var(--is-text);\n}\n\n.is-nav-item.is-active {\n  background: var(--is-accent-soft);\n  border-color: color-mix(in srgb, var(--is-accent) 18%, transparent);\n  color: var(--is-accent);\n  font-weight: 600;\n}\n\n.is-nav-label {\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n  line-height: 1.25;\n  white-space: normal;\n}\n\n.is-nav-badge {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  min-width: 18px;\n  height: 18px;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n  color: var(--is-muted);\n  font-size: 10px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-nav-item.is-active .is-nav-badge:not(.is-nav-badge-danger) {\n  background: color-mix(in srgb, var(--is-accent) 16%, transparent);\n  color: var(--is-accent);\n}\n\n.is-nav-badge-danger {\n  background: var(--is-danger-soft);\n  color: var(--is-danger);\n}\n\n.is-nav-foot {\n  margin-top: auto;\n  padding: 18px 4px 0;\n}\n\n.is-nav-health {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  padding: 10px 11px;\n  border: 1px solid var(--is-border);\n  border-radius: 10px;\n  background: var(--is-canvas);\n}\n\n.is-nav-health-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 8px;\n  color: var(--is-muted);\n  font-size: 10.5px;\n}\n\n.is-nav-health-head strong {\n  font-size: 16px;\n  font-weight: 650;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-nav-health-note {\n  font-size: 10.5px;\n  line-height: 1.4;\n}\n\n.is-nav-local {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 10px 4px 0;\n  color: var(--is-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n/* Main column */\n.is-main {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  min-height: 0;\n  background: var(--is-canvas);\n  container-type: inline-size;\n  container-name: workbench;\n}\n\n.is-topbar {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  flex: none;\n  gap: 14px;\n  padding: 20px 26px 16px;\n}\n\n.is-topbar-copy {\n  min-width: 0;\n}\n\n.is-topbar-title {\n  margin: 0;\n  color: var(--is-text);\n  font-size: 20px;\n  font-weight: 650;\n  line-height: 28px;\n  letter-spacing: -0.02em;\n}\n\n.is-topbar-subtitle {\n  margin: 3px 0 0;\n  color: var(--is-muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.is-topbar-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 4px;\n  padding-top: 2px;\n}\n\n.is-save-state {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-right: 5px;\n  color: var(--is-faint);\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.is-save-state .is-icon {\n  color: var(--is-success);\n}\n\n.is-save-state.is-error,\n.is-save-state.is-error .is-icon {\n  color: var(--is-danger);\n}\n\n.is-scroll {\n  flex: 1;\n  min-height: 0;\n  padding: 4px 26px 36px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  scrollbar-gutter: stable;\n}\n\n.is-content {\n  width: 100%;\n  max-width: 1380px;\n  min-width: 0;\n  margin: 0 auto;\n}\n\n/* KPI cards */\n.is-kpis {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.is-kpi {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 7px;\n  padding: 14px 15px 13px;\n  border: 1px solid var(--is-border);\n  border-radius: 12px;\n  background: var(--is-surface);\n  box-shadow: var(--is-card-shadow);\n}\n\n.is-kpi-top {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.is-kpi-label {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--is-muted);\n  font-size: 12px;\n  font-weight: 500;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.is-kpi-icon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n}\n\n.is-kpi-value {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 25px;\n  font-weight: 650;\n  line-height: 1.05;\n  letter-spacing: -0.035em;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-kpi-hint {\n  min-height: 1.4em;\n  color: var(--is-muted);\n  font-size: 11.5px;\n  line-height: 1.4;\n}\n\n.is-kpi-compact {\n  gap: 4px;\n  padding: 11px 13px;\n}\n\n.is-kpi-compact .is-kpi-value {\n  font-size: 21px;\n}\n\n/* Hero / predictive signal */\n.is-hero {\n  --is-hero-color: var(--is-accent);\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 20px;\n  min-height: 122px;\n  margin-top: 14px;\n  padding: 18px 20px;\n  overflow: hidden;\n  border: 1px solid color-mix(in srgb, var(--is-hero-color) 26%, var(--is-border));\n  border-radius: 14px;\n  background:\n    radial-gradient(120% 180% at 94% -10%, color-mix(in srgb, var(--is-hero-color) 24%, transparent) 0%, transparent 52%),\n    linear-gradient(120deg, color-mix(in srgb, var(--is-hero-color) 9%, var(--is-surface)) 0%, var(--is-surface) 60%);\n}\n\n.is-hero[data-risk=\"high\"] { --is-hero-color: var(--is-danger); }\n.is-hero[data-risk=\"medium\"] { --is-hero-color: var(--is-warn); }\n.is-hero[data-risk=\"low\"] { --is-hero-color: var(--is-success); }\n\n.is-hero::after {\n  content: \"\";\n  position: absolute;\n  right: 74px;\n  top: -78px;\n  width: 220px;\n  height: 220px;\n  border-radius: 50%;\n  border: 1px solid color-mix(in srgb, var(--is-hero-color) 20%, transparent);\n  box-shadow:\n    0 0 0 26px color-mix(in srgb, var(--is-hero-color) 5%, transparent),\n    0 0 0 54px color-mix(in srgb, var(--is-hero-color) 3%, transparent);\n  pointer-events: none;\n}\n\n.is-hero-copy {\n  position: relative;\n  z-index: 1;\n  flex: 1;\n  min-width: 0;\n}\n\n.is-hero-eyebrow {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin-bottom: 7px;\n  color: var(--is-muted);\n  font-size: 11px;\n  line-height: 1.4;\n}\n\n.is-hero-signal {\n  display: inline-block;\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n  box-shadow: 0 0 0 4px color-mix(in srgb, currentColor 14%, transparent);\n}\n\n.is-hero-title {\n  max-width: 640px;\n  margin: 0;\n  color: var(--is-text);\n  font-size: 16.5px;\n  font-weight: 600;\n  line-height: 1.5;\n  letter-spacing: -0.01em;\n  text-wrap: balance;\n  overflow-wrap: anywhere;\n}\n\n.is-hero-text {\n  max-width: 640px;\n  margin: 4px 0 0;\n  color: var(--is-muted);\n  font-size: 12px;\n  line-height: 1.55;\n}\n\n.is-hero-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 11px;\n}\n\n.is-hero-score {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  gap: 5px;\n  padding: 0 6px;\n}\n\n.is-hero-score-label {\n  color: var(--is-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.is-ring {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n}\n\n.is-ring svg {\n  display: block;\n}\n\n.is-ring-bg {\n  stroke: color-mix(in srgb, var(--is-text) 9%, transparent);\n}\n\n.is-ring-fg {\n  stroke: currentColor;\n  transition: stroke-dashoffset 0.5s ease;\n}\n\n.is-ring-value {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--is-text);\n  font-weight: 650;\n  letter-spacing: -0.04em;\n  line-height: 1;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-health-bar {\n  height: 5px;\n  flex: 1;\n  min-width: 30px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n}\n\n.is-health-fill {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: currentColor;\n}\n\n.is-dot {\n  display: inline-block;\n  flex: none;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n/* Cards, lists and charts */\n.is-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1.55fr) minmax(255px, 1fr);\n  align-items: start;\n  gap: 14px;\n  margin-top: 14px;\n}\n\n.is-stack {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 14px;\n}\n\n.is-card {\n  min-width: 0;\n  overflow: hidden;\n  border: 1px solid var(--is-border);\n  border-radius: 12px;\n  background: var(--is-surface);\n  box-shadow: var(--is-card-shadow);\n}\n\n.is-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 14px 16px 4px;\n}\n\n.is-card-titles {\n  min-width: 0;\n}\n\n.is-card-title {\n  margin: 0;\n  color: var(--is-text);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n  letter-spacing: -0.005em;\n}\n\n.is-card-subtitle {\n  margin: 3px 0 0;\n  color: var(--is-faint);\n  font-size: 11.5px;\n  line-height: 1.45;\n}\n\n.is-card-action {\n  display: flex;\n  align-items: center;\n  flex: none;\n  gap: 4px;\n}\n\n.is-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 5px 8px 8px;\n}\n\n.is-risk-row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 86px auto;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 9px 8px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n}\n\n.is-risk-row:hover {\n  background: var(--is-hover);\n}\n\n.is-risk-main {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  gap: 8px;\n}\n\n.is-risk-text {\n  min-width: 0;\n}\n\n.is-risk-name {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.is-risk-sub {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--is-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.is-health-cell {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  gap: 7px;\n}\n\n.is-health-num {\n  min-width: 22px;\n  color: var(--is-muted);\n  font-size: 11px;\n  font-weight: 600;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-risk-side {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 3px;\n}\n\n.is-risk-rul {\n  color: var(--is-faint);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.is-plan-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 5px 8px 8px;\n}\n\n.is-plan-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px;\n  border-radius: 8px;\n}\n\n.is-plan-row:hover {\n  background: var(--is-hover);\n}\n\n.is-datebox {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 38px;\n  height: 42px;\n  border: 1px solid var(--is-border);\n  border-radius: 8px;\n  background: var(--is-surface-2);\n  line-height: 1;\n}\n\n.is-datebox strong {\n  color: var(--is-text);\n  font-size: 15px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-datebox span {\n  margin-top: 2px;\n  color: var(--is-faint);\n  font-size: 9px;\n}\n\n.is-datebox.is-overdue {\n  border-color: color-mix(in srgb, var(--is-danger) 24%, var(--is-border));\n  background: var(--is-danger-soft);\n}\n\n.is-datebox.is-overdue strong {\n  color: var(--is-danger);\n}\n\n.is-plan-copy {\n  flex: 1;\n  min-width: 0;\n}\n\n.is-plan-name {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 12px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.is-plan-meta {\n  margin-top: 3px;\n  color: var(--is-faint);\n  font-size: 11px;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n\n.is-plan-done {\n  display: inline-flex;\n  align-items: center;\n  flex: none;\n  gap: 4px;\n  padding: 0 3px;\n  color: var(--is-success);\n  font-size: 10.5px;\n  white-space: nowrap;\n}\n\n.is-mini-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n  padding: 10px 12px 12px;\n}\n\n.is-mini {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 9px 10px 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 10px;\n  background: var(--is-canvas);\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background-color 0.15s ease;\n}\n\n.is-mini:hover {\n  border-color: var(--is-border-strong);\n  background: var(--is-surface-2);\n}\n\n.is-mini-top {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.is-mini-count {\n  color: var(--is-text);\n  font-size: 19px;\n  font-weight: 600;\n  line-height: 1.1;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-mini-label {\n  color: var(--is-muted);\n  font-size: 10.5px;\n  line-height: 1.3;\n}\n\n.is-stock-list {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 4px 8px 8px;\n}\n\n.is-stock-row {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  width: 100%;\n  padding: 8px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\n.is-stock-row:hover {\n  background: var(--is-hover);\n}\n\n.is-stock-main {\n  flex: 1;\n  min-width: 0;\n}\n\n.is-stock-name {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 12px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n.is-stock-sub {\n  margin-top: 1px;\n  color: var(--is-faint);\n  font-size: 10px;\n}\n\n.is-stock-bar {\n  height: 4px;\n  margin-top: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n}\n\n.is-stock-bar > span {\n  display: block;\n  height: 100%;\n  min-width: 0;\n  border-radius: inherit;\n  background: currentColor;\n}\n\n.is-stock-level {\n  display: flex;\n  align-items: baseline;\n  flex: none;\n  gap: 2px;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n\n.is-stock-level strong {\n  font-size: 16px;\n  font-weight: 600;\n  line-height: 1;\n}\n\n.is-stock-level span {\n  color: var(--is-faint);\n  font-size: 10.5px;\n}\n\n.is-activity {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 6px 14px 12px;\n  list-style: none;\n}\n\n.is-activity-item {\n  position: relative;\n  display: flex;\n  gap: 9px;\n  padding: 6px 0;\n}\n\n.is-activity-dot {\n  flex: none;\n  width: 6px;\n  height: 6px;\n  margin-top: 6px;\n  border-radius: 50%;\n  background: var(--is-accent);\n  box-shadow: 0 0 0 3px var(--is-accent-soft);\n}\n\n.is-activity-copy {\n  flex: 1;\n  min-width: 0;\n}\n\n.is-activity-text {\n  color: var(--is-muted);\n  font-size: 11.5px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n\n.is-activity-time {\n  margin-top: 1px;\n  color: var(--is-faint);\n  font-size: 10.5px;\n}\n\n.is-empty {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  padding: 32px 20px;\n  text-align: center;\n}\n\n.is-empty-icon {\n  display: grid;\n  place-items: center;\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  background: var(--is-surface-2);\n  color: var(--is-faint);\n}\n\n.is-empty-title {\n  max-width: 320px;\n  color: var(--is-muted);\n  font-size: 12px;\n  line-height: 1.5;\n}\n\n.is-hero-score .is-ring-value {\n  font-size: 20px;\n}\n\n.is-spark {\n  display: block;\n  width: 100%;\n  overflow: visible;\n  color: var(--is-accent);\n}\n.is-spark-line {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 1.8;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n}\n.is-spark-area {\n  fill: currentColor;\n  opacity: 0.08;\n}\n.is-spark-dot {\n  fill: currentColor;\n  stroke: var(--is-surface);\n  stroke-width: 1.5;\n}\n.is-spark-warn {\n  stroke: var(--is-warn);\n  stroke-width: 1;\n  stroke-dasharray: 3 4;\n  opacity: 0.75;\n}\n.is-spark-alarm {\n  stroke: var(--is-danger);\n  stroke-width: 1;\n  stroke-dasharray: 3 4;\n  opacity: 0.65;\n}\n.is-spark-empty {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  border-radius: 6px;\n  background: var(--is-hover);\n  color: var(--is-faint);\n  font-size: 11px;\n}\n\n/* Buttons */\n.is-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  gap: 6px;\n  height: 34px;\n  padding: 0 12px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 550;\n  line-height: 1;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease, opacity 0.15s ease;\n}\n.is-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.is-btn-primary {\n  background: var(--is-accent);\n  border-color: var(--is-accent);\n  color: var(--is-on-accent);\n}\n.is-btn-primary:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--is-accent) 86%, var(--is-text));\n  border-color: color-mix(in srgb, var(--is-accent) 86%, var(--is-text));\n}\n.is-btn-secondary {\n  background: var(--is-surface);\n  border-color: var(--is-border-strong);\n  color: var(--is-text);\n}\n.is-btn-secondary:hover:not(:disabled) {\n  background: var(--is-hover);\n}\n.is-btn-ghost {\n  background: transparent;\n  border-color: transparent;\n  color: var(--is-muted);\n}\n.is-btn-ghost:hover:not(:disabled) {\n  background: var(--is-hover);\n  color: var(--is-text);\n}\n.is-btn-subtle {\n  background: var(--is-accent-soft);\n  border-color: transparent;\n  color: var(--is-accent);\n}\n.is-btn-subtle:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--is-accent) 17%, transparent);\n}\n.is-btn-danger {\n  background: var(--is-danger);\n  border-color: var(--is-danger);\n  color: var(--is-on-accent);\n}\n.is-btn-danger:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--is-danger) 86%, var(--is-text));\n  border-color: color-mix(in srgb, var(--is-danger) 86%, var(--is-text));\n}\n.is-btn-sm {\n  height: 28px;\n  padding: 0 8px;\n  gap: 5px;\n  border-radius: 7px;\n  font-size: 11px;\n}\n.is-btn-label {\n  display: inline-block;\n}\n.is-icon-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--is-muted);\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.is-icon-btn:hover {\n  background: var(--is-hover);\n  color: var(--is-text);\n}\n\n.is-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  font-size: 10.5px;\n  font-weight: 550;\n  line-height: 18px;\n  white-space: nowrap;\n}\n\n/* Inputs and toolbar */\n.is-search {\n  position: relative;\n  display: flex;\n  align-items: center;\n  flex: 1 1 210px;\n  max-width: 360px;\n  min-width: 170px;\n}\n.is-search > .is-icon {\n  position: absolute;\n  left: 11px;\n  color: var(--is-faint);\n  pointer-events: none;\n}\n.is-search input {\n  width: 100%;\n  height: 34px;\n  padding: 0 30px 0 33px;\n  border: 1px solid var(--is-border-strong);\n  border-radius: 8px;\n  outline: none;\n  background: var(--is-surface);\n  color: var(--is-text);\n  font-size: 12px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.is-search input::placeholder {\n  color: var(--is-faint);\n}\n.is-search input:focus {\n  border-color: var(--is-accent);\n  box-shadow: 0 0 0 3px var(--is-accent-soft);\n}\n.is-search-clear {\n  position: absolute;\n  right: 5px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 24px;\n  height: 24px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--is-faint);\n  cursor: pointer;\n}\n.is-search-clear:hover {\n  background: var(--is-hover);\n  color: var(--is-text);\n}\n.is-input,\n.is-select,\n.is-textarea {\n  width: 100%;\n  border: 1px solid var(--is-border-strong);\n  border-radius: 8px;\n  outline: none;\n  background: var(--is-surface);\n  color: var(--is-text);\n  font-size: 12.5px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.is-input,\n.is-select {\n  height: 36px;\n  padding: 0 10px;\n}\n.is-select {\n  padding-right: 7px;\n}\n.is-textarea {\n  min-height: 84px;\n  padding: 9px 10px;\n  line-height: 1.55;\n  resize: vertical;\n}\n.is-input::placeholder,\n.is-textarea::placeholder {\n  color: var(--is-faint);\n  opacity: 0.9;\n}\n.is-input:focus,\n.is-select:focus,\n.is-textarea:focus {\n  border-color: var(--is-accent);\n  box-shadow: 0 0 0 3px var(--is-accent-soft);\n}\n.is-filter-select {\n  flex: none;\n  width: auto;\n  min-width: 118px;\n  max-width: 190px;\n  height: 34px;\n  font-size: 11.5px;\n  color: var(--is-muted);\n}\n.is-toolbar {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 14px;\n}\n.is-toolbar-end {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-left: auto;\n}\n.is-filter-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 10px;\n}\n.is-seg {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  max-width: 100%;\n  padding: 3px;\n  overflow-x: auto;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-surface-2);\n}\n.is-seg button {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 27px;\n  padding: 0 10px;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--is-muted);\n  font-size: 11.5px;\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n}\n.is-seg button:hover {\n  color: var(--is-text);\n}\n.is-seg button.is-active {\n  background: var(--is-surface);\n  color: var(--is-text);\n  font-weight: 600;\n  box-shadow: 0 1px 3px color-mix(in srgb, var(--is-text) 12%, transparent);\n}\n.is-seg-count {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 17px;\n  height: 16px;\n  padding: 0 4px;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n  color: var(--is-muted);\n  font-size: 10px;\n  font-weight: 600;\n}\n.is-seg button.is-active .is-seg-count {\n  background: var(--is-accent-soft);\n  color: var(--is-accent);\n}\n\n/* Tables */\n.is-table-card {\n  min-width: 0;\n  margin-top: 12px;\n  overflow: hidden;\n  border: 1px solid var(--is-border);\n  border-radius: 12px;\n  background: var(--is-surface);\n  box-shadow: var(--is-card-shadow);\n}\n.is-table-wrap {\n  width: 100%;\n  overflow-x: auto;\n}\n.is-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 12px;\n}\n.is-table-assets { min-width: 680px; }\n.is-table-inbound { min-width: 700px; }\n.is-table-parts { min-width: 680px; }\n.is-table-repairs { min-width: 700px; }\n.is-compact-only { display: none; }\n.is-table th {\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--is-border);\n  background: var(--is-surface);\n  color: var(--is-muted);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  text-align: left;\n  white-space: nowrap;\n}\n.is-table td {\n  padding: 10px 12px;\n  border-bottom: 1px solid var(--is-border);\n  color: var(--is-muted);\n  vertical-align: middle;\n}\n.is-table tbody tr:last-child td {\n  border-bottom: 0;\n}\n.is-table tbody tr:hover td {\n  background: var(--is-hover);\n}\n.is-table th.is-th-action,\n.is-table td.is-td-action {\n  text-align: right;\n  white-space: nowrap;\n}\n.is-table td.is-td-action .is-btn {\n  vertical-align: middle;\n}\n.is-row-actions {\n  display: inline-flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 4px;\n  white-space: nowrap;\n}\n.is-cell-link {\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--is-text);\n  font: inherit;\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.4;\n  text-align: left;\n  cursor: pointer;\n}\n.is-cell-link:hover {\n  color: var(--is-accent);\n  text-decoration: underline;\n  text-underline-offset: 3px;\n}\n.is-cell-title {\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.4;\n}\n.is-cell-sub {\n  margin-top: 2px;\n  color: var(--is-faint);\n  font-size: 11px;\n  line-height: 1.4;\n}\n.is-cell-title.is-mono {\n  white-space: nowrap;\n}\n.is-table-foot {\n  padding: 9px 14px;\n  border-top: 1px solid var(--is-border);\n  background: var(--is-surface);\n  color: var(--is-faint);\n  font-size: 11px;\n}\n.is-stock-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 115px;\n}\n.is-stock-cell-num {\n  display: flex;\n  align-items: baseline;\n  gap: 2px;\n}\n.is-stock-cell-num strong {\n  font-size: 13px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.is-stock-cell-num span {\n  color: var(--is-faint);\n  font-size: 10.5px;\n}\n.is-muted-note {\n  padding: 5px 0;\n  color: var(--is-faint);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n/* Predictive-maintenance page */\n.is-callout {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin-top: 14px;\n  padding: 11px 13px;\n  border: 1px solid color-mix(in srgb, var(--is-accent) 16%, transparent);\n  border-radius: 11px;\n  background: var(--is-accent-soft);\n}\n.is-callout-icon {\n  flex: none;\n  margin-top: 1px;\n  color: var(--is-accent);\n}\n.is-callout-text {\n  flex: 1;\n  margin: 0;\n  color: var(--is-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n}\n.is-callout-badge {\n  flex: none;\n  padding: 2px 7px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--is-accent) 10%, transparent);\n  color: var(--is-accent);\n  font-size: 10px;\n  white-space: nowrap;\n}\n.is-pred-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  margin-top: 12px;\n}\n.is-pred-card {\n  --is-risk-color: var(--is-accent);\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  gap: 11px;\n  padding: 14px 15px 12px 17px;\n  overflow: hidden;\n  border: 1px solid var(--is-border);\n  border-radius: 12px;\n  background: var(--is-surface);\n  box-shadow: var(--is-card-shadow);\n}\n.is-pred-card::before {\n  content: \"\";\n  position: absolute;\n  left: 0;\n  top: 0;\n  bottom: 0;\n  width: 3px;\n  background: var(--is-risk-color);\n}\n.is-pred-card[data-risk=\"high\"] { --is-risk-color: var(--is-danger); }\n.is-pred-card[data-risk=\"medium\"] { --is-risk-color: var(--is-warn); }\n.is-pred-card[data-risk=\"low\"] { --is-risk-color: var(--is-success); }\n.is-pred-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n}\n.is-pred-title-wrap {\n  min-width: 0;\n}\n.is-pred-name {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.4;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.is-pred-sub {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--is-faint);\n  font-size: 11px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.is-pred-body {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.is-pred-facts {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.is-pred-health {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n}\n.is-pred-health-label {\n  color: var(--is-muted);\n  font-size: 10.5px;\n  line-height: 1.2;\n  white-space: nowrap;\n}\n.is-fact {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  min-width: 0;\n}\n.is-fact-label {\n  color: var(--is-faint);\n  font-size: 10.5px;\n  line-height: 1.3;\n}\n.is-fact-value {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 11.5px;\n  font-weight: 550;\n  line-height: 1.35;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.is-pred-trend {\n  padding: 8px 10px 6px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-pred-trend-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 4px;\n  color: var(--is-faint);\n  font-size: 10.5px;\n}\n.is-pred-trend-current {\n  color: var(--is-text);\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.is-pred-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n.is-pred-latest {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--is-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n/* Drawers and modals */\n.is-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 50;\n  display: flex;\n  background: color-mix(in srgb, var(--is-canvas) 35%, transparent);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n  overscroll-behavior: contain;\n}\n.is-modal-layer {\n  z-index: 70;\n  align-items: center;\n  justify-content: center;\n  padding: 22px;\n}\n.is-drawer-layer {\n  z-index: 60;\n  justify-content: flex-end;\n}\n.is-modal {\n  display: flex;\n  flex-direction: column;\n  max-width: 100%;\n  max-height: 100%;\n  overflow: hidden;\n  border: 1px solid var(--is-border-strong);\n  border-radius: 14px;\n  background: var(--is-surface);\n  box-shadow: var(--is-shadow-lg);\n}\n.is-modal-form {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-height: 0;\n  overflow: hidden;\n}\n.is-modal-head {\n  display: flex;\n  align-items: flex-start;\n  flex: none;\n  gap: 10px;\n  padding: 18px 20px 0;\n}\n.is-modal-titles {\n  flex: 1;\n  min-width: 0;\n}\n.is-modal-title {\n  margin: 0;\n  color: var(--is-text);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.4;\n  letter-spacing: -0.005em;\n}\n.is-modal-subtitle {\n  margin: 4px 0 0;\n  color: var(--is-muted);\n  font-size: 11.5px;\n  line-height: 1.55;\n}\n.is-modal-close {\n  margin: -4px -6px 0 auto;\n}\n.is-modal-body {\n  flex: 1;\n  min-height: 0;\n  padding: 14px 20px 8px;\n  overflow-y: auto;\n}\n.is-modal-foot {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex: none;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 12px 20px 18px;\n}\n.is-drawer {\n  display: flex;\n  flex-direction: column;\n  width: min(500px, calc(100% - 24px));\n  height: 100%;\n  border-left: 1px solid var(--is-border-strong);\n  background: var(--is-surface);\n  box-shadow: var(--is-shadow-drawer);\n}\n.is-drawer-head {\n  display: flex;\n  align-items: flex-start;\n  flex: none;\n  gap: 10px;\n  padding: 20px 20px 14px;\n  border-bottom: 1px solid var(--is-border);\n}\n.is-drawer-icon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  background: var(--is-accent-soft);\n  color: var(--is-accent);\n}\n.is-drawer-titles {\n  flex: 1;\n  min-width: 0;\n}\n.is-drawer-title {\n  margin: 0;\n  color: var(--is-text);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.45;\n  letter-spacing: -0.005em;\n  overflow-wrap: anywhere;\n}\n.is-drawer-subtitle {\n  margin-top: 3px;\n  color: var(--is-faint);\n  font-size: 11px;\n  line-height: 1.5;\n  overflow-wrap: anywhere;\n}\n.is-drawer-body {\n  flex: 1;\n  min-height: 0;\n  padding: 16px 20px 24px;\n  overflow-y: auto;\n}\n.is-drawer-foot {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex: none;\n  flex-wrap: wrap;\n  gap: 8px;\n  padding: 12px 20px 16px;\n  border-top: 1px solid var(--is-border);\n  background: var(--is-surface);\n}\n.is-confirm-message {\n  margin: 0;\n  color: var(--is-muted);\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n.is-drawer-summary {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 12px;\n  margin-bottom: 14px;\n  padding: 12px;\n  border: 1px solid var(--is-border);\n  border-radius: 11px;\n  background: var(--is-canvas);\n}\n.is-drawer-summary-copy {\n  flex: 1;\n  min-width: 130px;\n}\n.is-inline-badges {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.is-drawer-failure {\n  margin-top: 6px;\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.4;\n  overflow-wrap: anywhere;\n}\n.is-drawer-rul {\n  margin-top: 2px;\n  color: var(--is-faint);\n  font-size: 10.5px;\n  line-height: 1.45;\n}\n.is-drawer-sub {\n  margin-top: 2px;\n  color: var(--is-faint);\n  font-size: 10.5px;\n  line-height: 1.45;\n}\n.is-drawer-status-select {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 118px;\n}\n.is-drawer-status-select label {\n  color: var(--is-faint);\n  font-size: 10px;\n}\n.is-drawer-status-select .is-select {\n  height: 30px;\n  padding: 0 7px;\n  font-size: 11px;\n}\n.is-section-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 16px 0 8px;\n  color: var(--is-text);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\n.is-section-hint {\n  margin: -4px 0 8px;\n  color: var(--is-faint);\n  font-size: 10.5px;\n  line-height: 1.5;\n}\n.is-info-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px 14px;\n  margin: 0;\n}\n.is-info-item {\n  min-width: 0;\n}\n.is-info-item dt {\n  margin-bottom: 2px;\n  color: var(--is-faint);\n  font-size: 10px;\n  line-height: 1.4;\n}\n.is-info-item dd {\n  margin: 0;\n  color: var(--is-text);\n  font-size: 11.5px;\n  font-weight: 500;\n  line-height: 1.45;\n  overflow-wrap: anywhere;\n}\n.is-inline-value {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n}\n.is-sensor-mini-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.is-sensor-mini {\n  min-width: 0;\n  padding: 9px 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-sensor-mini-label {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  overflow: hidden;\n  color: var(--is-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.is-sensor-mini-value {\n  display: flex;\n  align-items: baseline;\n  gap: 4px;\n  margin-top: 3px;\n}\n.is-sensor-mini-value strong {\n  color: var(--is-text);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 1.2;\n  font-variant-numeric: tabular-nums;\n}\n.is-sensor-mini-value span {\n  color: var(--is-faint);\n  font-size: 10px;\n}\n.is-sensor-mini-threshold {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--is-faint);\n  font-size: 9.5px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.is-wo-mini-list {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.is-wo-mini {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.is-wo-mini:hover {\n  border-color: var(--is-border-strong);\n  background: var(--is-surface-2);\n}\n.is-wo-mini-main {\n  min-width: 0;\n}\n.is-wo-mini-title {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 11.5px;\n  font-weight: 550;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n.is-wo-mini-sub {\n  margin-top: 2px;\n  color: var(--is-faint);\n  font-size: 10px;\n}\n\n.is-drawer-description {\n  margin: 10px 0 13px;\n  padding: 9px 11px;\n  border-left: 2px solid var(--is-border-strong);\n  color: var(--is-muted);\n  font-size: 12px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.is-cost-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n}\n.is-cost-grid-two {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  margin-top: 8px;\n}\n.is-cost-item {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  padding: 9px 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-cost-item span {\n  color: var(--is-faint);\n  font-size: 10px;\n}\n.is-cost-item strong {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n  font-variant-numeric: tabular-nums;\n}\n.is-cost-item.is-total {\n  border-color: color-mix(in srgb, var(--is-accent) 25%, var(--is-border));\n  background: var(--is-accent-soft);\n}\n.is-note-box {\n  padding: 10px 11px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n  color: var(--is-muted);\n  font-size: 11.5px;\n  line-height: 1.65;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n}\n.is-used-parts {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n.is-used-part {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 8px 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-used-part-main {\n  min-width: 0;\n}\n.is-used-part-name {\n  color: var(--is-text);\n  font-size: 11.5px;\n  font-weight: 550;\n}\n.is-used-part-side {\n  display: flex;\n  flex: none;\n  flex-direction: column;\n  align-items: flex-end;\n  gap: 1px;\n  font-variant-numeric: tabular-nums;\n}\n.is-used-part-side strong {\n  color: var(--is-text);\n  font-size: 12px;\n}\n.is-used-part-side span {\n  color: var(--is-faint);\n  font-size: 10px;\n}\n.is-part-picker {\n  margin-top: 9px;\n  padding: 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 10px;\n  background: var(--is-surface-2);\n}\n.is-part-picker-row {\n  display: flex;\n  align-items: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.is-part-picker-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.is-part-picker-field label {\n  color: var(--is-faint);\n  font-size: 10px;\n}\n.is-part-picker-field .is-select,\n.is-part-picker-field .is-input {\n  height: 32px;\n  font-size: 11px;\n}\n.is-grow {\n  flex: 1;\n  min-width: 160px;\n}\n.is-qty {\n  flex: none;\n  width: 72px;\n}\n.is-inline-error {\n  margin-top: 6px;\n  color: var(--is-danger);\n  font-size: 11px;\n  line-height: 1.45;\n}\n.is-timeline {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0 0 4px;\n  list-style: none;\n}\n.is-timeline-item {\n  position: relative;\n  display: flex;\n  gap: 10px;\n  padding-bottom: 14px;\n}\n.is-timeline-item:last-child {\n  padding-bottom: 4px;\n}\n.is-timeline-item::before {\n  content: \"\";\n  position: absolute;\n  left: 3.5px;\n  top: 11px;\n  bottom: 0;\n  width: 1px;\n  background: var(--is-border);\n}\n.is-timeline-item:last-child::before {\n  display: none;\n}\n.is-timeline-dot {\n  position: relative;\n  z-index: 1;\n  flex: none;\n  width: 8px;\n  height: 8px;\n  margin-top: 5px;\n  border-radius: 50%;\n  background: var(--is-accent);\n  box-shadow: 0 0 0 3px var(--is-accent-soft);\n}\n.is-timeline-copy {\n  flex: 1;\n  min-width: 0;\n}\n.is-timeline-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n.is-timeline-label {\n  min-width: 0;\n  color: var(--is-text);\n  font-size: 11.5px;\n  font-weight: 550;\n}\n.is-timeline-time {\n  flex: none;\n  color: var(--is-faint);\n  font-size: 10px;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.is-timeline-actor {\n  margin-top: 2px;\n  color: var(--is-faint);\n  font-size: 10px;\n}\n.is-timeline-note {\n  margin-top: 5px;\n  padding: 7px 9px;\n  border-radius: 7px;\n  background: var(--is-surface-2);\n  color: var(--is-muted);\n  font-size: 11px;\n  line-height: 1.6;\n}\n\n.is-alert-box {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin-bottom: 13px;\n  padding: 10px 11px;\n  border: 1px solid transparent;\n  border-radius: 9px;\n  font-size: 11.5px;\n  line-height: 1.6;\n}\n.is-alert-box .is-icon {\n  flex: none;\n  margin-top: 1px;\n}\n.is-alert-danger {\n  border-color: color-mix(in srgb, var(--is-danger) 20%, transparent);\n  background: var(--is-danger-soft);\n  color: var(--is-danger);\n}\n.is-alert-warn {\n  border-color: color-mix(in srgb, var(--is-warn) 20%, transparent);\n  background: var(--is-warn-soft);\n  color: var(--is-warn);\n}\n.is-alert-success {\n  border-color: color-mix(in srgb, var(--is-success) 20%, transparent);\n  background: var(--is-success-soft);\n  color: var(--is-success);\n}\n.is-pred-diagnosis {\n  overflow: hidden;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-pred-diagnosis-row {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 14px;\n  padding: 9px 11px;\n  font-size: 11.5px;\n}\n.is-pred-diagnosis-row + .is-pred-diagnosis-row {\n  border-top: 1px solid var(--is-border);\n}\n.is-pred-diagnosis-row span {\n  flex: none;\n  color: var(--is-faint);\n}\n.is-pred-diagnosis-row strong {\n  color: var(--is-text);\n  font-weight: 550;\n  text-align: right;\n  overflow-wrap: anywhere;\n}\n.is-advice-box {\n  padding: 10px 12px;\n  border: 1px solid var(--is-border);\n  border-left: 3px solid var(--is-accent);\n  border-radius: 0 9px 9px 0;\n  background: var(--is-canvas);\n  color: var(--is-muted);\n  font-size: 11.5px;\n  line-height: 1.7;\n}\n.is-contrib-list {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n.is-contrib {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.is-contrib-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n}\n.is-contrib-name {\n  color: var(--is-text);\n  font-size: 11.5px;\n  font-weight: 550;\n}\n.is-contrib-value {\n  font-size: 11.5px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.is-contrib-bar {\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n}\n.is-contrib-bar span {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: currentColor;\n}\n.is-contrib-meta {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  color: var(--is-faint);\n  font-size: 10px;\n  line-height: 1.4;\n}\n.is-contrib-meta span:last-child {\n  flex: none;\n  white-space: nowrap;\n}\n.is-sensor-chart-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n}\n.is-sensor-chart {\n  min-width: 0;\n  padding: 9px 10px 7px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-sensor-chart-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 6px;\n  color: var(--is-muted);\n  font-size: 10.5px;\n}\n.is-sensor-chart-head strong {\n  font-size: 11.5px;\n  font-weight: 600;\n  white-space: nowrap;\n  font-variant-numeric: tabular-nums;\n}\n.is-sensor-chart-foot {\n  display: flex;\n  justify-content: space-between;\n  gap: 6px;\n  margin-top: 4px;\n  color: var(--is-faint);\n  font-size: 9px;\n  white-space: nowrap;\n}\n\n/* Toasts */\n.is-toast {\n  position: absolute;\n  left: 22px;\n  bottom: 22px;\n  z-index: 90;\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  max-width: min(420px, calc(100% - 44px));\n  padding: 10px 14px;\n  border: 1px solid var(--is-border-strong);\n  border-radius: 10px;\n  background: var(--is-surface);\n  color: var(--is-text);\n  font-size: 12px;\n  line-height: 1.5;\n  box-shadow: var(--is-shadow-lg);\n  pointer-events: none;\n  animation: is-toast-in 0.18s ease-out;\n}\n.is-toast-icon {\n  flex: none;\n  margin-top: 1px;\n}\n.is-toast-success .is-toast-icon { color: var(--is-success); }\n.is-toast-danger .is-toast-icon { color: var(--is-danger); }\n.is-toast-text {\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n@keyframes is-toast-in {\n  from { opacity: 0; transform: translateY(6px); }\n  to { opacity: 1; transform: none; }\n}\n\n/* Forms */\n.is-form-grid {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0 14px;\n}\n.is-form-grid-single {\n  grid-template-columns: 1fr;\n}\n.is-span-2 {\n  grid-column: 1 / -1;\n}\n.is-field {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n  margin-bottom: 12px;\n}\n.is-field-label {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n  color: var(--is-muted);\n  font-size: 11px;\n  font-weight: 500;\n  line-height: 1.4;\n}\n.is-required {\n  margin-left: 1px;\n  color: var(--is-danger);\n  font-weight: 600;\n}\n.is-field-hint {\n  color: var(--is-faint);\n  font-size: 10px;\n  line-height: 1.45;\n}\n.is-form-error {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  margin-bottom: 12px;\n  padding: 9px 11px;\n  border-radius: 8px;\n  background: var(--is-danger-soft);\n  color: var(--is-danger);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n.is-form-error .is-icon {\n  flex: none;\n  margin-top: 1px;\n}\n.is-form-hint {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  margin: 2px 0 12px;\n  padding: 9px 10px;\n  border-radius: 8px;\n  background: var(--is-accent-soft);\n  color: var(--is-muted);\n  font-size: 11px;\n  line-height: 1.55;\n}\n.is-form-hint .is-icon {\n  flex: none;\n  margin-top: 1px;\n  color: var(--is-accent);\n}\n.is-form-hint-tight {\n  margin: 0;\n  padding: 0;\n  background: transparent;\n}\n.is-input-unit {\n  display: flex;\n  align-items: center;\n}\n.is-input-unit .is-input {\n  border-radius: 8px 0 0 8px;\n}\n.is-input-unit > span {\n  display: flex;\n  align-items: center;\n  flex: none;\n  height: 36px;\n  padding: 0 10px;\n  border: 1px solid var(--is-border-strong);\n  border-left: 0;\n  border-radius: 0 8px 8px 0;\n  background: var(--is-surface-2);\n  color: var(--is-muted);\n  font-size: 11.5px;\n  white-space: nowrap;\n}\n\n.is-stock-modal-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 10px;\n}\n.is-stock-modal-name {\n  margin-bottom: 2px;\n  color: var(--is-text);\n  font-size: 13px;\n  font-weight: 600;\n}\n.is-stock-preview {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.is-stock-preview > div {\n  padding: 9px 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n  color: var(--is-muted);\n  font-size: 10.5px;\n  line-height: 1.45;\n}\n.is-stock-preview .is-after {\n  border-color: color-mix(in srgb, var(--is-accent) 25%, var(--is-border));\n  background: var(--is-accent-soft);\n  color: var(--is-accent);\n  font-weight: 600;\n}\n.is-stock-type {\n  display: flex;\n  margin-bottom: 12px;\n}\n.is-complete-summary {\n  margin-bottom: 12px;\n  padding: 9px 11px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n}\n.is-complete-summary-main {\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  line-height: 1.45;\n}\n.is-reading-asset-summary {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin: 0 0 10px;\n  font-size: 11px;\n  line-height: 1.5;\n}\n.is-reading-asset-text {\n  min-width: 0;\n  color: var(--is-muted);\n  overflow-wrap: anywhere;\n}\n.is-reading-toolbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 10px;\n  margin-bottom: 12px;\n}\n\n/* Scrollbars */\n.is-scroll::-webkit-scrollbar,\n.is-drawer-body::-webkit-scrollbar,\n.is-modal-body::-webkit-scrollbar,\n.is-nav::-webkit-scrollbar,\n.is-table-wrap::-webkit-scrollbar,\n.is-seg::-webkit-scrollbar {\n  width: 10px;\n  height: 10px;\n}\n.is-scroll::-webkit-scrollbar-thumb,\n.is-drawer-body::-webkit-scrollbar-thumb,\n.is-modal-body::-webkit-scrollbar-thumb,\n.is-nav::-webkit-scrollbar-thumb,\n.is-table-wrap::-webkit-scrollbar-thumb,\n.is-seg::-webkit-scrollbar-thumb {\n  border: 3px solid transparent;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n  background-clip: content-box;\n}\n\n/* Density and responsive behavior inside the main panel */\n@container workbench (max-width: 760px) {\n  .is-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n@container workbench (max-width: 820px) {\n  .is-col-compact-hide {\n    display: none !important;\n  }\n  .is-compact-only {\n    display: block !important;\n  }\n  .is-root:not(:lang(zh)) .is-save-text {\n    display: none;\n  }\n}\n@container workbench (max-width: 720px) {\n  .is-kpis {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .is-topbar {\n    flex-wrap: wrap;\n  }\n  .is-hero-score {\n    display: none;\n  }\n  .is-pred-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n@container workbench (max-width: 560px) {\n  .is-topbar {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .is-scroll {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n  .is-kpis {\n    gap: 9px;\n  }\n  .is-grid,\n  .is-pred-grid {\n    gap: 10px;\n  }\n  .is-save-text {\n    display: none;\n  }\n  .is-card-head {\n    padding-left: 13px;\n    padding-right: 13px;\n  }\n  .is-risk-row {\n    grid-template-columns: minmax(0, 1fr) 74px auto;\n    gap: 8px;\n    padding-left: 6px;\n    padding-right: 6px;\n  }\n  .is-toolbar-end {\n    width: 100%;\n    margin-left: 0;\n    justify-content: flex-end;\n  }\n  .is-callout-badge {\n    display: none;\n  }\n  .is-search {\n    max-width: none;\n  }\n}\n\n/* The host column becomes narrower than the plugin's two-column shell at this\n   viewport width, so use a compact horizontal tab rail instead. */\n@media (max-width: 1100px) {\n  .is-root {\n    flex-direction: column;\n  }\n  .is-nav {\n    flex-direction: row;\n    align-items: center;\n    width: 100%;\n    height: auto;\n    padding: 10px 14px;\n    overflow-x: auto;\n    overflow-y: hidden;\n    border-right: 0;\n    border-bottom: 1px solid var(--is-border);\n  }\n  .is-brand {\n    flex: none;\n    gap: 8px;\n    padding: 0 8px 0 0;\n  }\n  .is-brand-mark {\n    width: 28px;\n    height: 28px;\n    border-radius: 8px;\n  }\n  .is-brand-mark .is-brand-glyph {\n    width: 22px;\n    height: 22px;\n  }\n  .is-brand-sub {\n    display: none;\n  }\n  .is-brand-name {\n    font-size: 12.5px;\n  }\n  .is-nav-groups {\n    display: flex;\n    align-items: center;\n    flex: none;\n    gap: 3px;\n  }\n  .is-nav-group {\n    display: flex;\n    align-items: center;\n    gap: 2px;\n    margin: 0;\n  }\n  .is-nav-group-label {\n    display: none;\n  }\n  .is-nav-item {\n    width: auto;\n    height: 32px;\n    gap: 6px;\n    margin: 0;\n    padding: 0 9px;\n    font-size: 11.5px;\n  }\n  .is-nav-label {\n    flex: none;\n    white-space: nowrap;\n  }\n  .is-nav-foot {\n    display: none;\n  }\n  .is-main {\n    width: 100%;\n    min-height: 0;\n  }\n  .is-topbar {\n    padding: 16px 20px 12px;\n  }\n  .is-scroll {\n    padding: 4px 20px 28px;\n  }\n}\n@media (max-width: 760px) {\n  .is-brand-name {\n    display: none;\n  }\n}\n@media (max-width: 640px) {\n  .is-modal-layer {\n    padding: 10px;\n  }\n  .is-modal-head {\n    padding: 15px 15px 0;\n  }\n  .is-modal-body {\n    padding: 12px 15px 6px;\n  }\n  .is-modal-foot {\n    padding: 10px 15px 15px;\n  }\n  .is-form-grid {\n    grid-template-columns: 1fr;\n  }\n  .is-span-2 {\n    grid-column: auto;\n  }\n  .is-info-grid {\n    grid-template-columns: 1fr;\n  }\n  .is-stock-preview,\n  .is-cost-grid {\n    grid-template-columns: 1fr;\n  }\n  .is-drawer {\n    width: calc(100% - 12px);\n  }\n  .is-drawer-head {\n    padding: 16px 15px 12px;\n  }\n  .is-drawer-body {\n    padding: 14px 15px 20px;\n  }\n  .is-drawer-foot {\n    padding: 11px 15px 14px;\n  }\n  .is-toast {\n    left: 12px;\n    bottom: 12px;\n    max-width: calc(100% - 24px);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .is-root *,\n  .is-root *::before,\n  .is-root *::after {\n    transition: none !important;\n    animation: none !important;\n  }\n}\n\n/* ===================== full-process suite additions ===================== */\n.is-card-body {\n  padding: 4px 16px 16px;\n}\n.is-card-body-flush {\n  padding: 0;\n}\n.is-flex-grow {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n.is-wrap {\n  flex-wrap: wrap;\n}\n.is-toolbar .is-select {\n  width: auto;\n  min-width: 132px;\n}\n.is-table th.is-align-right,\n.is-table td.is-align-right {\n  text-align: right;\n}\n.is-table .is-cell-sub {\n  display: block;\n  margin-top: 1px;\n  white-space: nowrap;\n}\n.is-row-clickable {\n  cursor: pointer;\n}\n.is-row-clickable:hover td {\n  background: var(--is-hover);\n}\n\n.is-progress {\n  position: relative;\n  width: 100%;\n  height: 6px;\n  overflow: hidden;\n  border-radius: 999px;\n  background: var(--is-muted-soft);\n}\n.is-progress-fill {\n  display: block;\n  min-width: 2px;\n  border-radius: 999px;\n  background: var(--is-accent);\n  transition: width 0.25s ease;\n}\n.is-progress-success .is-progress-fill { background: var(--is-success); }\n.is-progress-warn .is-progress-fill { background: var(--is-warn); }\n.is-progress-danger .is-progress-fill { background: var(--is-danger); }\n.is-progress-neutral .is-progress-fill { background: var(--is-muted); }\n.is-progress-cell {\n  min-width: 110px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n.is-progress-line {\n  margin: 0 0 12px;\n}\n\n.is-trends {\n  display: flex;\n  align-items: stretch;\n  gap: 10px;\n  height: 190px;\n  padding: 12px 2px 0;\n}\n.is-trend-col {\n  flex: 1 1 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  min-width: 0;\n  gap: 5px;\n}\n.is-trend-bars {\n  flex: 1 1 auto;\n  display: flex;\n  align-items: flex-end;\n  gap: 4px;\n  width: 100%;\n  max-width: 56px;\n  padding: 0 4px;\n}\n.is-trend-bar {\n  flex: 1 1 0;\n  min-height: 2px;\n  border-radius: 4px 4px 2px 2px;\n  transition: opacity 0.15s ease;\n}\n.is-trend-revenue { background: var(--is-accent); opacity: 0.85; }\n.is-trend-profit { background: var(--is-success); opacity: 0.8; }\n.is-trend-col:hover .is-trend-bar { opacity: 1; }\n.is-trend-value {\n  color: var(--is-muted);\n  font-size: 10.5px;\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.is-trend-label {\n  color: var(--is-faint);\n  font-size: 10.5px;\n}\n\n.is-list {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding-bottom: 8px;\n}\n.is-list-row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  width: 100%;\n  padding: 9px 10px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.is-list-row:hover { background: var(--is-hover); }\n.is-list-static { cursor: default; }\n.is-list-static:hover { background: transparent; }\n.is-list-main { flex: 1 1 auto; min-width: 0; }\n.is-list-title {\n  overflow: hidden;\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 600;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.is-list-sub {\n  margin-top: 2px;\n  overflow: hidden;\n  color: var(--is-muted);\n  font-size: 11px;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.is-list-progress { flex: 0 0 110px; }\n\n.is-task-list { display: flex; flex-direction: column; gap: 2px; }\n.is-task-row {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  padding: 9px 10px;\n  border: 0;\n  border-radius: 8px;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.is-task-row:hover { background: var(--is-hover); }\n.is-task-dot {\n  width: 7px;\n  height: 7px;\n  flex: none;\n  border-radius: 50%;\n  background: currentColor;\n}\n.is-task-text { flex: 1 1 auto; min-width: 0; color: var(--is-text); font-size: 12px; }\n.is-task-row .is-icon { color: var(--is-faint); flex: none; }\n\n.is-alert-title { font-weight: 600; margin-bottom: 4px; }\n.is-note-box {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n}\n.is-note-box .is-icon { flex: none; margin-top: 2px; }\n.is-note-wide { align-items: center; flex-wrap: wrap; }\n.is-note-wide .is-icon { margin-top: 0; }\n\n.is-asset-cell {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n.is-asset-cell .is-ring { flex: none; }\n\n.is-form-grid .is-field { margin-bottom: 0; }\n.is-form-grid .is-select,\n.is-form-grid .is-input,\n.is-form-grid .is-textarea { width: 100%; }\n.is-modal-body .is-form-grid { margin-bottom: 12px; }\n.is-modal-body .is-section-title { margin-top: 14px; }\n\n.is-lines {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 12px;\n  padding: 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 10px;\n  background: var(--is-canvas);\n  overflow-x: auto;\n}\n.is-line-row {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 86px 110px 32px;\n  align-items: center;\n  gap: 6px;\n  min-width: 430px;\n}\n.is-line-head {\n  color: var(--is-faint);\n  font-size: 10.5px;\n  font-weight: 600;\n  padding: 0 2px;\n}\n.is-line-row.is-bom-head,\n.is-line-row.is-bom-row {\n  grid-template-columns: minmax(0, 1fr) 90px 100px 32px;\n}\n.is-line-row.is-op-head,\n.is-line-row.is-op-row {\n  grid-template-columns: minmax(0, 1fr) minmax(120px, 160px) 110px 32px;\n}\n.is-line-row .is-input,\n.is-line-row .is-select { width: 100%; }\n.is-add-line {\n  display: inline-flex;\n  align-items: center;\n  align-self: flex-start;\n  gap: 5px;\n  margin-top: 2px;\n  padding: 5px 8px;\n  border: 1px dashed var(--is-border-strong);\n  border-radius: 7px;\n  background: transparent;\n  color: var(--is-muted);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n}\n.is-add-line:hover { color: var(--is-accent); border-color: var(--is-accent); }\n\n.is-ship-lines {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin-bottom: 10px;\n  overflow-x: auto;\n}\n.is-line-row.is-ship-head,\n.is-line-row.is-ship-row {\n  grid-template-columns: minmax(0, 1fr) 86px 110px 110px;\n  min-width: 500px;\n}\n\n.is-drawer-summary-row {\n  flex-direction: column;\n  align-items: stretch;\n  gap: 10px;\n}\n.is-metric-grid {\n  display: grid;\n  gap: 8px;\n  width: 100%;\n}\n.is-metric-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }\n.is-metric-grid-5 { grid-template-columns: repeat(5, minmax(0, 1fr)); }\n.is-metric {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  min-width: 0;\n  padding: 8px 9px;\n  border: 1px solid var(--is-border);\n  border-radius: 8px;\n  background: var(--is-surface);\n}\n.is-metric-label {\n  color: var(--is-faint);\n  font-size: 10px;\n  line-height: 1.3;\n}\n.is-metric-value {\n  color: var(--is-text);\n  font-size: 12.5px;\n  font-weight: 650;\n  font-variant-numeric: tabular-nums;\n  overflow-wrap: anywhere;\n}\n.is-drawer-section { margin-top: 4px; }\n.is-section-action { margin-left: auto; }\n.is-drawer .is-section-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.is-drawer .is-note-box { margin-bottom: 10px; }\n.is-drawer .is-table-wrap {\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  overflow: auto;\n}\n.is-drawer .is-table th { font-size: 10px; }\n.is-drawer .is-table td { font-size: 11px; }\n\n.is-stock-preview {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-bottom: 12px;\n  padding: 10px;\n  border: 1px solid var(--is-border);\n  border-radius: 9px;\n  background: var(--is-canvas);\n  color: var(--is-muted);\n  font-size: 11.5px;\n}\n.is-stock-preview strong { font-size: 13px; }\n\n.is-info-item { margin: 0; }\n.is-info-item dt { font-size: 10px; }\n.is-info-item dd { font-size: 11.5px; }\n\n@media (max-width: 980px) {\n  .is-metric-grid-5 { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n}\n@media (max-width: 700px) {\n  .is-metric-grid-4,\n  .is-metric-grid-5 { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n  .is-trends { height: 160px; }\n  .is-list-progress { display: none; }\n}\n\n.is-table-compact th,\n.is-table-compact td {\n  padding: 8px 8px;\n  font-size: 11.5px;\n}\n.is-table-compact th:first-child,\n.is-table-compact td:first-child { padding-left: 12px; }\n.is-table-compact th:last-child,\n.is-table-compact td:last-child { padding-right: 8px; }\n.is-table-compact .is-progress-cell { min-width: 90px; }\n\n.is-toast-warn .is-toast-icon { color: var(--is-warn); }\n.is-toast-warn { border-color: color-mix(in srgb, var(--is-warn) 35%, var(--is-border-strong)); }\n.is-table tr.is-row-clickable:focus-visible {\n  outline: none;\n  box-shadow: inset 0 0 0 2px var(--is-accent);\n}\n.is-table tr.is-row-clickable:focus-visible td { background: var(--is-hover); }\n.is-cell-note {\n  display: block;\n  max-width: 190px;\n  margin-top: 2px;\n  color: var(--is-muted);\n  font-size: 10.5px;\n  line-height: 1.45;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n";
    const DICTS = {"zh":{"nav.title":"新精英工业企业全流程管理","nav.overview":"经营总览","nav.sales":"销售管理","nav.production":"生产管理","nav.purchase":"采购管理","nav.inventory":"仓储管理","nav.quality":"质量管理","nav.equipment":"设备管理","nav.cost":"成本核算","nav.master":"基础资料","nav.group.operate":"经营","nav.group.trade":"业务","nav.group.manufacture":"制造","nav.group.finance":"核算","nav.group.config":"配置","nav.pulse":"本月一次合格率","nav.pulseNote":"待检 {n} 项 · 低库存 {m} 项","nav.local":"本地保存 · 仅此设备","app.brand":"新精英工业企业全流程管理","app.brandSub":"销售 · 生产 · 质量 · 成本","app.saved":"已自动保存","app.saveFailed":"本地保存失败","app.import":"导入","app.export":"导出","app.reset":"重置","page.overview.title":"经营总览","page.overview.subtitle":"从订单到成本，一屏掌握全链路经营状态","page.sales.title":"销售管理","page.sales.subtitle":"客户订单、交期承诺与发货进度","page.production.title":"生产管理","page.production.subtitle":"生产订单、领料、报工与完工质检","page.purchase.title":"采购管理","page.purchase.subtitle":"采购下单、到货入库与来料检验","page.inventory.title":"仓储管理","page.inventory.subtitle":"实时库存、安全库存预警与出入库流水","page.quality.title":"质量管理","page.quality.subtitle":"来料、过程与成品检验的统一台账","page.equipment.title":"设备管理","page.equipment.subtitle":"设备台账、维保工单与预测性维护","page.cost.title":"成本核算","page.cost.subtitle":"材料、人工与制造费用归集，订单毛利一目了然","page.master.title":"基础资料","page.master.subtitle":"物料、BOM、往来单位与工作中心","common.all":"全部","common.allCategory":"全部类别","common.allStatus":"全部状态","common.allType":"全部类型","common.cancel":"取消","common.close":"关闭","common.details":"详情","common.edit":"编辑","common.hour":"小时","common.keep":"暂不","common.none":"无","common.perHour":"/小时","common.remove":"移除","common.save":"保存","common.unitPcs":"件","common.viewAll":"查看全部","table.count":"共 {n} 条","table.filtered":"显示 {shown} / {total} 条","time.justNow":"刚刚","time.minutesAgo":"{n} 分钟前","time.hoursAgo":"{n} 小时前","time.yesterday":"昨天","time.daysAgo":"{n} 天前","soStatus.draft":"草稿","soStatus.confirmed":"已确认","soStatus.in_production":"生产中","soStatus.completed":"已完成","soStatus.cancelled":"已取消","moStatus.planned":"计划中","moStatus.released":"已下达","moStatus.in_progress":"生产中","moStatus.pending_qc":"待检验","moStatus.completed":"已完工","moStatus.cancelled":"已取消","poStatus.draft":"草稿","poStatus.ordered":"已下单","poStatus.partial":"部分到货","poStatus.received":"已到货","poStatus.cancelled":"已取消","qcType.IQC":"来料检验","qcType.IPQC":"过程检验","qcType.FQC":"成品检验","qcStatus.pending":"待检验","qcStatus.passed":"合格","qcStatus.partial":"部分合格","qcStatus.failed":"不合格","stockStatus.ok":"正常","stockStatus.low":"低于安全库存","stockStatus.out":"缺货","risk.high":"高风险","risk.medium":"中风险","risk.low":"低风险","itemCategory.raw":"原材料","itemCategory.semi":"半成品","itemCategory.finished":"成品","itemCategory.consumable":"辅料耗材","itemSource.buy":"外购","itemSource.make":"自制","moveType.purchase_in":"采购入库","moveType.purchase_return":"采购退货","moveType.production_issue":"生产领料","moveType.production_in":"完工入库","moveType.sales_out":"销售出库","moveType.adjust_in":"盘盈/其他入库","moveType.adjust_out":"盘亏/其他出库","assetStatus.running":"运行中","assetStatus.standby":"待机","assetStatus.maintenance":"维保中","assetStatus.fault":"故障","maintStatus.open":"待处理","maintStatus.in_progress":"处理中","maintStatus.completed":"已完成","maintType.corrective":"故障维修","maintType.preventive":"预防保养","maintType.predictive":"预测性检修","maintType.inspection":"点检","assetCategory.cnc-machining":"加工中心","assetCategory.injection":"注塑设备","assetCategory.robotics":"焊接机器人","assetCategory.power":"动力设备","assetCategory.cutting":"激光切割","assetCategory.welding":"激光焊接","assetCategory.logistics":"物流搬运","assetCategory.cnc-lathe":"数控车床","assetCategory.warehousing":"仓储设备","sensor.temperature":"温度","sensor.vibration":"振动","sensor.current":"电流","sensor.oil":"油液","task.soDraft":"待确认销售订单 {n} 张","task.soConfirmed":"待排产/发货销售订单 {n} 张","task.moPlanned":"待下达生产订单 {n} 张","task.moReleased":"待开工生产订单 {n} 张","task.qcPending":"待检验 {n} 项","task.poDraft":"待提交采购订单 {n} 张","task.poReceiving":"待到货采购订单 {n} 张","task.lowStock":"低于安全库存物料 {n} 种","task.shortage":"缺料项 {n} 项","task.equipHigh":"高风险设备 {n} 台","task.maintOpen":"未完成维保工单 {n} 张","task.none":"当前没有待办事项","error.invalid":"操作无效","error.required":"请填写必填信息","error.duplicate":"编码已存在，请更换","error.missing":"未找到相关记录","error.invalid_qty":"数量无效","error.invalid_lines":"明细不能为空","error.invalid_date":"日期无效","error.invalid_state":"当前状态不允许此操作","error.invalid_bom":"BOM 明细无效","error.over_remaining":"数量不能超过剩余可执行数量","error.shortage":"物料不足：{items}","error.insufficient":"库存不足：{items}","error.no_bom":"该物料尚未维护 BOM","error.no_output":"尚无合格产出，无法报检","error.insufficient_to_return":"库存不足，无法退回不合格品","error.has_delivery":"订单已有发货记录，不能取消","error.has_production":"订单已关联生产订单，不能取消","error.has_receipt":"订单已有收货记录，不能取消","form.addLine":"添加一行","form.invalidDateRange":"日期范围不正确：结束日期不能早于开始日期","form.invalidField":"{label} 格式不正确","form.invalidLines":"请至少添加一行有效明细（物料、数量与单价须有效）","form.invalidOps":"工序信息不完整：请填写工序名称、工作中心与标准工时","form.item":"物料","form.minField":"{label} 不能小于 {min}","form.price":"单价","form.qty":"数量","form.requiredField":"请填写{label}","form.selectCustomer":"请选择客户","form.selectItem":"请选择物料","form.selectSupplier":"请选择供应商","toast.soCreated":"已创建销售订单 {no}","toast.soConfirmed":"销售订单 {no} 已确认","toast.soCancelled":"已取消销售订单 {no}","toast.shipped":"已生成发货单 {no}","toast.moCreated":"已创建生产订单 {no}","toast.moFromSales":"已由销售订单生成生产订单 {no}","toast.moReleased":"已下达生产订单 {no}","toast.moStarted":"生产订单 {no} 已开工领料","toast.moReported":"生产订单 {no} 已报工 {qty}","toast.moFinished":"生产订单 {no} 已报检，请到质量管理完成检验","toast.moCancelled":"已取消生产订单 {no}","toast.poCreated":"已创建采购订单 {no}","toast.poOrdered":"采购订单 {no} 已下单","toast.poCancelled":"已取消采购订单 {no}","toast.poReceived":"采购订单 {no} 已到货，生成 {n} 张来料检验","toast.qcCreated":"已创建过程检验 {no}","toast.qcPassed":"检验 {no} 判定合格","toast.qcPartial":"检验 {no} 部分合格","toast.qcFailed":"检验 {no} 判定不合格","toast.stockAdjusted":"库存已调整：{name}","toast.itemCreated":"已新增物料「{name}」","toast.itemUpdated":"已更新物料「{name}」","toast.itemEnabled":"已启用「{name}」","toast.itemDisabled":"已停用「{name}」","toast.bomSaved":"BOM 已保存：{name}","toast.customerCreated":"已新增客户「{name}」","toast.supplierCreated":"已新增供应商「{name}」","toast.workerCreated":"已新增工作中心「{name}」","toast.assetCreated":"已新增设备「{name}」","toast.maintCreated":"已创建维保工单 {no}","toast.maintStarted":"已开始处理维保工单 {no}","toast.maintCompleted":"维保工单 {no} 已完成","toast.readings":"已录入「{name}」监测数据并重新评估","toast.settingsSaved":"成本参数已保存，在制订单已重新计价","toast.resetDone":"已重置为初始演示数据","toast.exported":"数据已导出为 JSON 文件","toast.exportFailed":"导出失败","toast.importFailed":"导入失败：请选择本工具导出的 JSON 数据文件","toast.imported":"数据已导入","confirm.resetTitle":"重置为演示数据？","confirm.resetBody":"物料、订单、库存、质检、设备与成本数据都会恢复为初始演示状态。此操作不可撤销，建议先导出备份。","confirm.resetConfirm":"确认重置","confirm.importTitle":"用导入文件替换当前数据？","confirm.importBody":"文件「{file}」包含 {items} 种物料、{salesOrders} 张销售订单、{productionOrders} 张生产订单和 {assets} 台设备。确认后将替换当前全部本地数据，此操作不可撤销，建议先导出备份。","confirm.importConfirm":"确认导入","confirm.cancelSO.title":"取消销售订单？","confirm.cancelSO.body":"销售订单 {no} 将被取消，未交付明细将不再执行。","confirm.cancelSO.ok":"确认取消","confirm.cancelPO.title":"取消采购订单？","confirm.cancelPO.body":"采购订单 {no} 将被取消，尚未到货的明细将不再执行。","confirm.cancelPO.ok":"确认取消","confirm.cancelMO.title":"取消生产订单？","confirm.cancelMO.body":"生产订单 {no} 将被取消，不再占用物料需求。此操作不可撤销。","confirm.cancelMO.ok":"确认取消","confirm.finishMO.title":"完工并报检？","confirm.finishMO.body":"生产订单 {no} 将以累计合格数量 {qty} 提交成品检验；检验合格后才会入库。","confirm.finishMO.ok":"完工报检","activity.soCreated":"创建销售订单 {no}","activity.soConfirmed":"确认销售订单 {no}","activity.soCancelled":"取消销售订单 {no}","activity.shipped":"销售订单 {no} 发货 ¥{amount}","activity.moCreated":"创建生产订单 {no}：{name} × {qty}","activity.moReleased":"下达生产订单 {no}","activity.moStarted":"生产订单 {no} 开工并完成领料","activity.moReported":"生产订单 {no} 报工 {qty}","activity.moFinished":"生产订单 {no} 报检，等待成品检验","activity.moCompleted":"生产订单 {no} 检验通过并入库 {qty} 件","activity.moCancelled":"取消生产订单 {no}","activity.poCreated":"创建采购订单 {no}","activity.poOrdered":"采购订单 {no} 已下单","activity.poReceived":"采购订单 {no} 到货 {qty}，已生成来料检验","activity.poCancelled":"取消采购订单 {no}","activity.purchaseReturned":"采购订单 {no} 不合格品退货 {qty}","activity.qcCreated":"新建过程检验 {no}","activity.qcPassed":"检验 {no} 合格（{item}）","activity.qcPartial":"检验 {no} 部分合格：{passed} / {qty}（{item}）","activity.qcFailed":"检验 {no} 判定不合格（{item}）","activity.stockAdjusted":"库存调整：{name} {qty}","activity.itemCreated":"新增物料「{name}」","activity.bomCreated":"新建 BOM：{name} · {version}","activity.bomUpdated":"更新 BOM：{name} · {version}","activity.assetCreated":"新增设备「{name}」","activity.maintCreated":"创建维保工单 {no}：{asset} · {title}","activity.maintStarted":"开始处理维保工单 {no}","activity.maintCompleted":"完成维保工单 {no}，费用 ¥{cost}","activity.readingsCollected":"录入「{name}」监测数据","dash.revenue":"销售额","dash.profit":"毛利","dash.kpi.revenue":"本月销售额","dash.kpi.openOrders":"在手订单额","dash.kpi.openOrdersHint":"{n} 张执行中订单","dash.kpi.inventory":"库存资金占用","dash.kpi.inventoryHint":"低于安全库存 {n} 种","dash.kpi.wip":"在制成本","dash.kpi.wipHint":"{n} 张在制/待检订单","dash.kpi.profit":"本月毛利","dash.kpi.passRate":"本月一次合格率","dash.kpi.passRateHint":"已检 {n} 项","dash.kpi.health":"设备平均健康","dash.kpi.healthHint":"高风险 {n} 台","dash.kpi.completed":"本月完工数量","dash.kpi.completedHint":"完工成本 {value}","dash.marginHint":"毛利率 {pct}","dash.noShipments":"本月尚无发货","dash.trendTitle":"近 6 个月销售与毛利","dash.trendSub":"按发货单确认收入，成本按移动加权平均结转","dash.activeTitle":"生产执行","dash.activeSub":"已下达、生产中与待检的生产订单","dash.activeMeta":"计划 {qty} · 交期 {due}","dash.noActive":"当前没有在制的生产订单","dash.tasksTitle":"待办与预警","dash.tasksSub":"点击直达对应模块处理","dash.activityTitle":"最近动态","dash.activitySub":"全链路业务操作记录","dash.noActivity":"暂无动态","sales.col.no":"订单号","sales.col.customer":"客户","sales.col.delivery":"交期","sales.col.amount":"金额","sales.col.progress":"交付进度","sales.col.status":"状态","sales.col.qty":"数量","sales.col.price":"单价","sales.col.delivered":"已交付","sales.kpi.total":"订单总数","sales.kpi.totalHint":"已完成 {n} 张","sales.kpi.draft":"待确认","sales.kpi.draftHint":"草稿状态，可修改后确认","sales.kpi.active":"执行中","sales.kpi.activeHint":"已确认 {a} · 生产中 {b}","sales.kpi.month":"本月发货额","sales.kpi.monthHint":"{n} 张发货单","sales.search":"搜索订单号、客户或备注","sales.create":"新建销售订单","sales.empty":"暂无符合条件的销售订单","sales.overdue":"已逾期","sales.drawer.since":"下单于 {date}","sales.drawer.confirm":"确认订单","sales.drawer.ship":"发货","sales.drawer.cancel":"取消订单","sales.drawer.remaining":"待交付","sales.drawer.lines":"订单明细","sales.drawer.plan":"生成生产订单","sales.drawer.production":"关联生产订单","sales.drawer.planMeta":"计划 {qty} · 交期 {due}","sales.drawer.noProduction":"尚未生成生产订单","sales.drawer.shipments":"发货记录","sales.drawer.shipMeta":"收入 {revenue} · 成本 {cogs}","sales.drawer.shipped":"已发货","sales.drawer.noShipments":"尚未发货","sales.plan.title":"由销售订单排产","sales.plan.subtitle":"来源销售订单 {no}","sales.plan.qty":"排产数量","sales.plan.qtyHint":"最多可排产 {n}","sales.plan.due":"要求完工日期","sales.plan.note":"备注","sales.plan.submit":"生成生产订单","sales.form.title":"新建销售订单","sales.form.subtitle":"草稿保存后确认，可生成生产订单或直接从库存发货","sales.form.customer":"客户","sales.form.orderDate":"下单日期","sales.form.delivery":"交货日期","sales.form.lines":"订单明细","sales.form.note":"备注","sales.form.notePlaceholder":"交期、包装或交付要求","sales.form.submit":"创建销售订单","production.col.no":"生产单号","production.col.product":"产品","production.col.qty":"计划数量","production.col.reported":"报工进度","production.col.due":"交期","production.col.status":"状态","production.create":"新建生产订单","production.empty":"暂无符合条件的生产订单","production.overdue":"已逾期","production.reportedMeta":"合格 {good} · 报废 {scrap}","production.search":"搜索生产单号或产品","production.sourceSales":"按销售订单","production.sourceStock":"备库生产","production.kpi.planned":"待下达/待开工","production.kpi.plannedHint":"其中已下达 {n} 张","production.kpi.active":"生产中","production.kpi.activeHint":"已领料并开始报工","production.kpi.pendingQc":"待质检","production.kpi.pendingQcHint":"完工后等待成品检验","production.kpi.completed":"本月完工数量","production.kpi.completedHint":"完工成本 {value}","production.shortageTitle":"{n} 种物料存在缺料","production.shortageQty":"{qty} {unit}","production.drawer.planQty":"计划数量","production.drawer.due":"交期","production.drawer.good":"合格产出","production.drawer.scrap":"报废","production.drawer.costs":"成本构成","production.drawer.requirements":"物料需求","production.drawer.issued":"已领料","production.drawer.need":"需求量","production.drawer.stock":"可用库存","production.drawer.unitCost":"单位成本","production.drawer.reports":"报工记录","production.drawer.noReports":"尚未报工","production.drawer.time":"时间","production.drawer.operation":"工序","production.drawer.reportQty":"合格数量","production.drawer.labor":"人工","production.drawer.release":"下达订单","production.drawer.start":"开工领料","production.drawer.report":"报工","production.drawer.finish":"完工报检","production.drawer.inspect":"成品检验","production.drawer.goQuality":"前往质量检验","production.drawer.cancel":"取消订单","production.drawer.shortage":"缺料：{items}","production.drawer.fromOrder":"来源：销售订单 {no} · {customer}","purchase.col.no":"采购单号","purchase.col.supplier":"供应商","purchase.col.expected":"预计到货","purchase.col.amount":"金额","purchase.col.progress":"到货进度","purchase.col.status":"状态","purchase.col.qty":"数量","purchase.col.price":"单价","purchase.create":"新建采购订单","purchase.empty":"暂无符合条件的采购订单","purchase.overdue":"已逾期","purchase.search":"搜索采购单号、供应商或备注","purchase.kpi.draft":"待提交","purchase.kpi.draftHint":"草稿状态，提交后向供应商下单","purchase.kpi.receiving":"待到货","purchase.kpi.receivingHint":"未到货金额 {value}","purchase.kpi.monthIn":"本月采购入库额","purchase.kpi.monthInHint":"按已入库金额统计","purchase.kpi.received":"已到货","purchase.kpi.receivedHint":"另有 {n} 张部分到货","purchase.drawer.submit":"提交订单","purchase.drawer.receive":"到货入库","purchase.drawer.cancel":"取消订单","purchase.drawer.received":"已收数量","purchase.drawer.lines":"采购明细","purchase.drawer.inspections":"来料检验","purchase.drawer.qcMeta":"数量 {qty} · 创建于 {date}","purchase.drawer.noInspections":"收货后将自动生成来料检验","purchase.drawer.pending":"待收数量","purchase.form.title":"新建采购订单","purchase.form.subtitle":"草稿保存后提交，到货登记时自动入库并生成来料检验","purchase.form.supplier":"供应商","purchase.form.orderDate":"下单日期","purchase.form.expected":"预计到货","purchase.form.lines":"采购明细","purchase.form.note":"备注","purchase.form.notePlaceholder":"交期、包装或验收要求","purchase.form.submit":"创建采购订单","receive.title":"到货入库","receive.subtitle":"登记采购订单 {no} 的到货，系统自动入库并生成来料检验","receive.remaining":"待收数量","receive.price":"采购单价","receive.qty":"本次到货","receive.note":"到货数量按采购单价计入库存平均成本；来料检验不合格的数量会自动退回并冲减到货。","receive.submit":"确认到货","receive.none":"请至少为一行填写大于 0 的到货数量","inventory.col.code":"编码 / 名称","inventory.col.category":"类别","inventory.col.stock":"当前库存","inventory.col.safety":"安全库存","inventory.col.status":"状态","inventory.col.avgCost":"平均成本","inventory.col.value":"库存金额","inventory.col.time":"时间","inventory.col.item":"物料","inventory.col.type":"类型","inventory.col.qty":"数量","inventory.col.balance":"结存","inventory.col.amount":"金额","inventory.col.ref":"关联单据 / 备注","inventory.kpi.count":"物料种类","inventory.kpi.countHint":"启用 {n} 种","inventory.kpi.value":"库存资金占用","inventory.kpi.valueHint":"按移动加权平均成本","inventory.kpi.low":"低库存预警","inventory.kpi.lowHint":"其中缺货 {n} 种","inventory.kpi.monthIn":"本月采购入库额","inventory.kpi.monthInHint":"含到货后检验退回调整","inventory.search":"搜索物料编码、名称或规格","inventory.onlyLow":"仅看预警 ({n})","inventory.adjust":"调整库存","inventory.moves":"流水","inventory.emptyStock":"暂无符合条件的物料","inventory.emptyMoves":"暂无出入库记录","inventory.allItems":"全部物料","inventory.clearFilter":"清除筛选","inventory.insufficient":"库存不足","inventory.tab.label":"库存视图","inventory.tab.stock":"库存台账","inventory.tab.moves":"出入库流水","adjust.title":"库存调整","adjust.subtitle":"登记盘盈、盘亏或其他出入库，按当前平均成本计价","adjust.direction":"方向","adjust.in":"入库","adjust.out":"出库","adjust.qty":"数量","adjust.note":"备注","adjust.notePlaceholder":"例如：盘点盈余、样品领用","adjust.submit":"确认调整","adjust.current":"当前库存 {qty} {unit}","quality.col.no":"检验单号","quality.col.type":"检验类型","quality.col.item":"物料","quality.col.qty":"送检数量","quality.col.source":"来源单据","quality.col.result":"检验结果","quality.col.inspector":"检验员","quality.passedShort":"合格 {n}","quality.defectMeta":"不良 {n}","quality.inspect":"检验","quality.createIpqc":"新建过程检验","quality.empty":"暂无符合条件的检验单","quality.search":"搜索检验单号、物料或来源单据","quality.ruleNote":"来料检验不合格数量自动退回供应商并冲减到货；成品检验合格数量入库、不合格数量计入报废；过程检验仅记录结果。","quality.sourceManual":"手工录入","quality.kpi.pending":"待检验","quality.kpi.pendingHint":"来料 {a} · 成品 {b}","quality.kpi.passRate":"本月一次合格率","quality.kpi.passRateHint":"本月送检数量 {n}","quality.kpi.inspected":"本月已检批次","quality.kpi.inspectedHint":"按检验完成时间统计","quality.kpi.defect":"本月不良数量","quality.kpi.defectHint":"不合格/部分合格 {n} 批","inspect.title":"检验判定","inspect.subtitle":"检验单 {no}","inspect.passedQty":"合格数量","inspect.passedHint":"送检数量 {qty}，其余计为不良","inspect.inspector":"检验员","inspect.inspectorPlaceholder":"填写检验员姓名","inspect.defectDesc":"不良说明","inspect.defectPlaceholder":"描述不合格现象或处置意见","inspect.submit":"提交判定","inspect.ruleIqc":"来料检验：不合格数量将退回供应商，冲减采购到货数量并扣减库存。","inspect.ruleFqc":"成品检验：合格数量按实际成本入库，不合格数量计入报废。","inspect.ruleIpqc":"过程检验：仅记录检验结果与不良数量，不直接影响库存。","inspect.invalidQty":"合格数量应在 0 到 {max} 之间","ipqc.title":"新建过程检验","ipqc.subtitle":"工序或批次抽检，记录检验结果与不良数量","ipqc.qty":"送检数量","ipqc.qtyHint":"填写本次抽检的样本数量","ipqc.note":"备注","ipqc.submit":"创建检验单","equipment.col.asset":"设备","equipment.col.location":"位置","equipment.col.status":"状态","equipment.col.risk":"健康与风险","equipment.col.maint":"未完成工单","equipment.col.no":"工单号","equipment.col.type":"类型","equipment.col.priority":"优先级","equipment.col.title":"标题","equipment.col.cost":"费用","equipment.kpi.count":"设备台数","equipment.kpi.countHint":"覆盖温度、振动、电流、油液监测","equipment.kpi.health":"平均健康分","equipment.kpi.healthHint":"共 {n} 台设备","equipment.kpi.high":"高风险设备","equipment.kpi.highHint":"另有中风险 {n} 台","equipment.kpi.openMaint":"未完成维保","equipment.kpi.openMaintHint":"待处理或处理中","equipment.tab.label":"设备视图","equipment.tab.assets":"设备台账","equipment.tab.maintenance":"维保工单","equipment.tab.predictive":"预测预警","equipment.search":"搜索设备、工单号或标题","equipment.createMaint":"新建维保工单","equipment.collect":"录入点检","equipment.startMaint":"开始处理","equipment.completeMaint":"完成","equipment.health":"健康分","equipment.rul":"预计剩余","equipment.rulMeta":"剩余 {text}","equipment.failureMode":"典型失效模式","equipment.signal":"主要信号","equipment.latestSample":"最近采样 {time}","equipment.noSensors":"暂无监测数据","equipment.noSignal":"无显著信号","equipment.predictiveTitle":"{asset} · 预测性检修","equipment.toMaint":"生成工单","equipment.emptyAssets":"暂无设备","equipment.emptyMaint":"暂无符合条件的维保工单","equipment.emptyPredictive":"暂无设备监测数据","equipment.alertHigh":"健康度或趋势已触发告警，建议尽快安排检修。","equipment.alertMedium":"存在预警信号或劣化趋势，建议纳入近期保养计划。","equipment.alertLow":"设备状态平稳，按计划点检即可。","equipment.confidence":"置信度","equipment.contributions":"信号贡献","equipment.contributionValue":"贡献 {n} 分","equipment.threshold":"预警 {warn} / 告警 {alarm} {unit}","equipment.trends":"监测趋势","equipment.drawer.info":"设备信息","equipment.drawer.orders":"维保记录","equipment.drawer.noOrders":"暂无维保记录","assetForm.title":"新增设备","assetForm.subtitle":"登记设备并自动初始化温度、振动、电流、油液四个监测点","assetForm.name":"设备名称","assetForm.category":"设备类别","assetForm.model":"规格型号","assetForm.location":"安装位置","assetForm.owner":"责任人","assetForm.criticality":"关键度","assetForm.status":"运行状态","assetForm.purchaseDate":"购置日期","assetForm.warranty":"质保到期","assetForm.submit":"新增设备","maintForm.title":"工单标题","maintForm.asset":"设备","maintForm.type":"工单类型","maintForm.priority":"优先级","maintForm.description":"故障/维保描述","maintForm.submit":"创建工单","maintComplete.title":"完成维保工单","maintComplete.subtitle":"工单 {no}","maintComplete.hours":"工时（小时）","maintComplete.cost":"费用（元）","maintComplete.note":"完成说明","collect.title":"录入监测数据","collect.subtitle":"录入设备点检读数，系统按阈值与退化趋势重新评估健康度","collect.asset":"设备","collect.empty":"请至少填写一项监测读数","collect.invalid":"监测读数应为不小于 0 的数字","collect.limit":"预警 / 告警阈值：{limit}","collect.note":"读数将追加入趋势序列（保留最近 24 个点），并立即重算设备健康分、风险等级与预计剩余天数。","collect.submit":"保存并重新评估","pred.days":"预计 {n} 天","pred.reached":"已超出阈值","pred.stable":"状态稳定（>180 天）","cost.kpi.inventory":"库存资金占用","cost.kpi.inventoryHint":"全部库存按平均成本计","cost.kpi.wip":"在制成本","cost.kpi.wipHint":"在制/待检订单 {n} 张","cost.kpi.completed":"本月完工成本","cost.kpi.completedHint":"完工 {n} 件","cost.kpi.cogs":"本月销售成本","cost.kpi.cogsHint":"按发货结转","cost.kpi.revenue":"本月销售收入","cost.kpi.revenueHint":"按发货单确认","cost.kpi.profit":"本月毛利","cost.kpi.profitHint":"收入减销售成本","cost.kpi.margin":"本月毛利率","cost.kpi.marginHint":"毛利 ÷ 收入","cost.kpi.scrap":"本月报废数量","cost.kpi.scrapHint":"按完工订单统计","cost.method":"成本口径：材料按移动加权平均出库价归集；人工 = 报工工时 × 工作中心费率；制造费用 = （材料 + 人工）× {rate}%。未指定工序的报工按默认人工费率 {labor} 元/小时计。","cost.methodHint":"修改费率只影响在制及后续订单，已完工订单成本保持不变。","cost.settings":"成本参数","cost.prodTitle":"生产订单成本明细","cost.prodSub":"点击行可查看订单领料、报工与质检详情","cost.emptyProd":"暂无生产订单","cost.salesTitle":"销售订单毛利","cost.salesSub":"按发货单确认收入与成本，未发货订单不参与统计","cost.emptySales":"暂无已发货订单","cost.col.no":"单号","cost.col.product":"产品","cost.col.status":"状态","cost.col.qty":"计划 / 完工","cost.col.material":"材料","cost.col.labor":"人工","cost.col.overhead":"制造费用","cost.col.total":"总成本","cost.col.unit":"单位成本","cost.col.customer":"客户","cost.col.revenue":"收入","cost.col.cogs":"销售成本","cost.col.profit":"毛利","cost.col.margin":"毛利率","settings.title":"成本参数","settings.subtitle":"调整制造费用率与默认人工费率","settings.overheadRate":"制造费用率（%）","settings.overheadHint":"按（材料 + 人工）计提制造费用","settings.laborRate":"默认人工费率（元/小时）","settings.laborHint":"报工未指定工序或工序无工作中心时使用","master.col.code":"编码","master.col.name":"名称","master.col.category":"类别","master.col.source":"来源","master.col.unit":"单位","master.col.stock":"库存","master.col.avgCost":"平均成本","master.col.salePrice":"销售价","master.col.active":"状态","master.col.product":"产品","master.col.version":"版本","master.col.output":"产出数量","master.col.components":"组成物料数","master.col.materialCost":"标准材料成本","master.col.operations":"工序数","master.col.updated":"更新时间","master.col.contact":"联系人","master.col.phone":"联系电话","master.col.address":"地址","master.col.leadTime":"采购周期","master.col.rate":"费率","master.col.capacity":"日产能（分钟）","master.active":"启用","master.inactive":"停用","master.enable":"启用","master.disable":"停用","master.days":"{n} 天","master.tab.label":"基础资料分类","master.tab.items":"物料","master.tab.boms":"BOM","master.tab.customers":"客户","master.tab.suppliers":"供应商","master.tab.workCenters":"工作中心","master.createItem":"新建物料","master.createBom":"新建 BOM","master.createCustomer":"新建客户","master.createSupplier":"新建供应商","master.createWorkCenter":"新建工作中心","master.search":"搜索编码或名称","master.empty":"暂无数据","master.costNote":"平均成本由采购入库与完工入库自动加权计算；期初或调整可手工填写。","master.bomNote":"BOM 按产品维护，同一产品只有最新版本生效；生产订单会保存创建时的 BOM 快照。","itemForm.title":"新建物料","itemForm.subtitle":"维护物料主数据、计价与安全库存","itemForm.editTitle":"编辑物料 {code}","itemForm.editSubtitle":"库存数量请通过库存调整或业务单据变更","itemForm.code":"物料编码","itemForm.name":"物料名称","itemForm.category":"物料类别","itemForm.source":"供应来源","itemForm.spec":"规格型号","itemForm.unit":"计量单位","itemForm.supplier":"默认供应商","itemForm.avgCost":"平均成本（元）","itemForm.salePrice":"销售单价（元）","itemForm.safetyStock":"安全库存","itemForm.leadTime":"采购提前期（天）","itemForm.stock":"期初库存","itemForm.submit":"创建物料","bomForm.title":"新建 BOM","bomForm.editTitle":"编辑 BOM","bomForm.subtitle":"维护组成物料、损耗率与工艺路线，用于生产领料与成本估算","bomForm.product":"产品","bomForm.version":"版本","bomForm.outputQty":"产出数量","bomForm.outputHint":"每批 BOM 产出的产品数量，领料量按比例折算","bomForm.lines":"组成物料","bomForm.scrapRate":"损耗率 %","bomForm.operations":"工艺路线（可选）","bomForm.opName":"工序名称","bomForm.opNamePlaceholder":"例如：装配","bomForm.opWorkCenter":"工作中心","bomForm.opHours":"标准工时（小时/单位）","bomForm.addOperation":"添加工序","bomForm.selfLine":"产品不能作为自身的组成物料","bomForm.note":"备注","customerForm.title":"新建客户","supplierForm.title":"新建供应商","wcForm.title":"新建工作中心","wcForm.rateHint":"该工作中心小时人工费率（元/小时）","wcForm.capacityHint":"每日可用产能（分钟）","moForm.title":"新建生产订单","moForm.subtitle":"按产品当前生效 BOM 自动生成领料需求与工艺路线","moForm.product":"产品","moForm.qty":"计划数量","moForm.qtyHint":"确认后可在详情中下达、开工领料并报工","moForm.due":"计划完工日期","moForm.note":"备注","moForm.submit":"创建生产订单","report.title":"生产报工","report.subtitle":"为生产订单 {no} 登记产出与工时","report.operation":"工序（决定人工费率）","report.noOperation":"不指定工序（使用默认人工费率）","report.rateHint":"{rate} 元/小时","report.worker":"报工人","report.workerPlaceholder":"填写报工人姓名","report.qty":"合格数量","report.qtyHint":"最多可报 {n}","report.scrapQty":"报废数量","report.hours":"工时（小时）","report.note":"备注","report.submit":"提交报工","ship.title":"销售发货","ship.subtitle":"从成品/物料库存发货，销售订单 {no}","ship.remaining":"待交付","ship.stock":"可用库存","ship.qty":"本次发货","ship.note":"发货将按移动加权平均成本结转销售成本，并生成发货单。","ship.submit":"确认发货","ship.none":"请至少为一行填写大于 0 的发货数量","common.clearSearch":"清空搜索","toast.qcPassedStockIn":"检验 {no} 判定合格，已入库 {qty} 件；可到销售管理发货","toast.moScrapClosed":"生产订单 {no} 已按报废结案","activity.moScrapClosed":"生产订单 {no} 全部报废结案（{qty} 件）","production.drawer.scrapClose":"报废结案","production.drawer.ship":"去发货","confirm.scrapClose.title":"确认报废结案？","confirm.scrapClose.body":"生产订单 {no} 已全部报工为报废（{qty} 件），结案后不再入库；关联销售订单可重新排产。","confirm.scrapClose.ok":"确认报废结案","inspect.defectivePreview":"将判定不良 {n}"},"en":{"nav.title":"NewTalentX Industrial Enterprise Suite","nav.overview":"Operations overview","nav.sales":"Sales","nav.production":"Production","nav.purchase":"Purchasing","nav.inventory":"Inventory","nav.quality":"Quality","nav.equipment":"Equipment","nav.cost":"Cost accounting","nav.master":"Master data","nav.group.operate":"Operations","nav.group.trade":"Business","nav.group.manufacture":"Manufacturing","nav.group.finance":"Accounting","nav.group.config":"Configuration","nav.pulse":"First-pass yield this month","nav.pulseNote":"{n} pending inspection · {m} low stock","nav.local":"Saved locally · this device only","app.brand":"NewTalentX Suite","app.brandSub":"Sales · Production · Quality · Cost","app.saved":"Autosaved","app.saveFailed":"Local save failed","app.import":"Import","app.export":"Export","app.reset":"Reset","page.overview.title":"Operations overview","page.overview.subtitle":"From orders to cost, the full value chain at a glance","page.sales.title":"Sales management","page.sales.subtitle":"Customer orders, delivery commitments, and shipping progress","page.production.title":"Production management","page.production.subtitle":"Production orders, material issues, operation reports, and final inspection","page.purchase.title":"Purchasing management","page.purchase.subtitle":"Purchase orders, receiving, and incoming inspection","page.inventory.title":"Inventory management","page.inventory.subtitle":"Real-time stock, safety stock alerts, and stock movements","page.quality.title":"Quality management","page.quality.subtitle":"One register for incoming, in-process, and final inspection","page.equipment.title":"Equipment management","page.equipment.subtitle":"Equipment register, maintenance orders, and predictive maintenance","page.cost.title":"Cost accounting","page.cost.subtitle":"Material, labor, and overhead rolled up; order margin at a glance","page.master.title":"Master data","page.master.subtitle":"Items, BOMs, business partners, and work centers","common.all":"All","common.allCategory":"All categories","common.allStatus":"All statuses","common.allType":"All types","common.cancel":"Cancel","common.close":"Close","common.details":"Details","common.edit":"Edit","common.hour":"hour","common.keep":"Keep","common.none":"None","common.perHour":"/hour","common.remove":"Remove","common.save":"Save","common.unitPcs":"pcs","common.viewAll":"View all","table.count":"{n} records","table.filtered":"Showing {shown} of {total}","time.justNow":"Just now","time.minutesAgo":"{n} min ago","time.hoursAgo":"{n} h ago","time.yesterday":"Yesterday","time.daysAgo":"{n} d ago","soStatus.draft":"Draft","soStatus.confirmed":"Confirmed","soStatus.in_production":"In production","soStatus.completed":"Completed","soStatus.cancelled":"Cancelled","moStatus.planned":"Planned","moStatus.released":"Released","moStatus.in_progress":"In progress","moStatus.pending_qc":"Pending inspection","moStatus.completed":"Completed","moStatus.cancelled":"Cancelled","poStatus.draft":"Draft","poStatus.ordered":"Ordered","poStatus.partial":"Partially received","poStatus.received":"Received","poStatus.cancelled":"Cancelled","qcType.IQC":"Incoming inspection","qcType.IPQC":"In-process inspection","qcType.FQC":"Final inspection","qcStatus.pending":"Pending inspection","qcStatus.passed":"Passed","qcStatus.partial":"Partially passed","qcStatus.failed":"Failed","stockStatus.ok":"OK","stockStatus.low":"Below safety stock","stockStatus.out":"Out of stock","risk.high":"High risk","risk.medium":"Medium risk","risk.low":"Low risk","itemCategory.raw":"Raw material","itemCategory.semi":"Semi-finished","itemCategory.finished":"Finished goods","itemCategory.consumable":"Supplies & consumables","itemSource.buy":"Purchased","itemSource.make":"Manufactured","moveType.purchase_in":"Purchase receipt","moveType.purchase_return":"Purchase return","moveType.production_issue":"Material issue","moveType.production_in":"Finished goods receipt","moveType.sales_out":"Sales shipment","moveType.adjust_in":"Stock gain / other receipt","moveType.adjust_out":"Stock loss / other issue","assetStatus.running":"Running","assetStatus.standby":"Standby","assetStatus.maintenance":"Under maintenance","assetStatus.fault":"Fault","maintStatus.open":"Open","maintStatus.in_progress":"In progress","maintStatus.completed":"Completed","maintType.corrective":"Corrective repair","maintType.preventive":"Preventive maintenance","maintType.predictive":"Predictive maintenance","maintType.inspection":"Inspection readings","assetCategory.cnc-machining":"Machining center","assetCategory.injection":"Injection molding","assetCategory.robotics":"Welding robot","assetCategory.power":"Power equipment","assetCategory.cutting":"Laser cutting","assetCategory.welding":"Laser welding","assetCategory.logistics":"Material handling","assetCategory.cnc-lathe":"CNC lathe","assetCategory.warehousing":"Warehousing equipment","sensor.temperature":"Temperature","sensor.vibration":"Vibration","sensor.current":"Current","sensor.oil":"Oil","task.soDraft":"{n} sales orders to confirm","task.soConfirmed":"{n} sales orders to schedule or ship","task.moPlanned":"{n} production orders to release","task.moReleased":"{n} production orders to start","task.qcPending":"{n} pending inspections","task.poDraft":"{n} purchase orders to submit","task.poReceiving":"{n} purchase orders awaiting delivery","task.lowStock":"{n} items below safety stock","task.shortage":"{n} material shortages","task.equipHigh":"{n} high-risk assets","task.maintOpen":"{n} open maintenance orders","task.none":"No pending tasks","error.invalid":"Invalid operation","error.required":"Please fill in the required fields","error.duplicate":"Code already exists; please choose another","error.missing":"Record not found","error.invalid_qty":"Invalid quantity","error.invalid_lines":"Line items cannot be empty","error.invalid_date":"Invalid date","error.invalid_state":"This action is not allowed in the current status","error.invalid_bom":"Invalid BOM lines","error.over_remaining":"Quantity cannot exceed the remaining quantity","error.shortage":"Insufficient material: {items}","error.insufficient":"Insufficient stock: {items}","error.no_bom":"No BOM is maintained for this item","error.no_output":"No passed output yet; cannot submit for inspection","error.insufficient_to_return":"Insufficient stock to return failed items","error.has_delivery":"This order has shipments and cannot be cancelled","error.has_production":"This order has linked production orders and cannot be cancelled","error.has_receipt":"This order has receipts and cannot be cancelled","form.addLine":"Add line","form.invalidDateRange":"Invalid date range: end date cannot be earlier than start date","form.invalidField":"Invalid format for {label}","form.invalidLines":"Add at least one valid line (item, quantity, and unit price must be valid)","form.invalidOps":"Incomplete operation details: fill in operation name, work center, and standard hours","form.item":"Item","form.minField":"{label} cannot be less than {min}","form.price":"Unit price","form.qty":"Quantity","form.requiredField":"Please fill in {label}","form.selectCustomer":"Please select a customer","form.selectItem":"Please select an item","form.selectSupplier":"Please select a supplier","toast.soCreated":"Created sales order {no}","toast.soConfirmed":"Sales order {no} confirmed","toast.soCancelled":"Cancelled sales order {no}","toast.shipped":"Created shipment {no}","toast.moCreated":"Created production order {no}","toast.moFromSales":"Created production order {no} from sales order","toast.moReleased":"Released production order {no}","toast.moStarted":"Production order {no} started; materials issued","toast.moReported":"Reported {qty} for production order {no}","toast.moFinished":"Production order {no} submitted for inspection; complete inspection in Quality","toast.moCancelled":"Cancelled production order {no}","toast.poCreated":"Created purchase order {no}","toast.poOrdered":"Purchase order {no} placed","toast.poCancelled":"Cancelled purchase order {no}","toast.poReceived":"Purchase order {no} received; {n} incoming inspections created","toast.qcCreated":"Created in-process inspection {no}","toast.qcPassed":"Inspection {no} passed","toast.qcPartial":"Inspection {no} partially passed","toast.qcFailed":"Inspection {no} failed","toast.stockAdjusted":"Stock adjusted: {name}","toast.itemCreated":"Created item “{name}”","toast.itemUpdated":"Updated item “{name}”","toast.itemEnabled":"Enabled “{name}”","toast.itemDisabled":"Disabled “{name}”","toast.bomSaved":"BOM saved: {name}","toast.customerCreated":"Created customer “{name}”","toast.supplierCreated":"Created supplier “{name}”","toast.workerCreated":"Created work center “{name}”","toast.assetCreated":"Created asset “{name}”","toast.maintCreated":"Created maintenance order {no}","toast.maintStarted":"Started maintenance order {no}","toast.maintCompleted":"Maintenance order {no} completed","toast.readings":"Recorded readings for “{name}” and re-evaluated","toast.settingsSaved":"Cost parameters saved; WIP orders re-costed","toast.resetDone":"Reset to initial demo data","toast.exported":"Data exported to a JSON file","toast.exportFailed":"Export failed","toast.importFailed":"Import failed: select a JSON file exported by this tool","toast.imported":"Data imported","confirm.resetTitle":"Reset to demo data?","confirm.resetBody":"Items, orders, inventory, inspections, equipment, and cost data will all be restored to the initial demo state. This cannot be undone; consider exporting a backup first.","confirm.resetConfirm":"Reset","confirm.importTitle":"Replace current data with the imported file?","confirm.importBody":"The file “{file}” contains {items} items, {salesOrders} sales orders, {productionOrders} production orders, and {assets} assets. Confirming will replace all current local data. This cannot be undone; consider exporting a backup first.","confirm.importConfirm":"Import","confirm.cancelSO.title":"Cancel sales order?","confirm.cancelSO.body":"Sales order {no} will be cancelled and its undelivered lines will not be fulfilled.","confirm.cancelSO.ok":"Cancel order","confirm.cancelPO.title":"Cancel purchase order?","confirm.cancelPO.body":"Purchase order {no} will be cancelled and lines not yet received will not be fulfilled.","confirm.cancelPO.ok":"Cancel order","confirm.cancelMO.title":"Cancel production order?","confirm.cancelMO.body":"Production order {no} will be cancelled and will no longer reserve material requirements. This cannot be undone.","confirm.cancelMO.ok":"Cancel order","confirm.finishMO.title":"Complete and submit for inspection?","confirm.finishMO.body":"Production order {no} will be submitted for final inspection with a cumulative passed quantity of {qty}; it will be received into stock only after passing.","confirm.finishMO.ok":"Finish & submit for inspection","activity.soCreated":"Sales order {no} created","activity.soConfirmed":"Sales order {no} confirmed","activity.soCancelled":"Sales order {no} cancelled","activity.shipped":"Sales order {no} shipped, ¥{amount}","activity.moCreated":"Production order {no} created: {name} × {qty}","activity.moReleased":"Production order {no} released","activity.moStarted":"Production order {no} started with materials issued","activity.moReported":"Reported {qty} on production order {no}","activity.moFinished":"Production order {no} submitted for final inspection","activity.moCompleted":"Production order {no} passed inspection; {qty} pcs received","activity.moCancelled":"Production order {no} cancelled","activity.poCreated":"Purchase order {no} created","activity.poOrdered":"Purchase order {no} placed","activity.poReceived":"Purchase order {no} received {qty}; incoming inspection created","activity.poCancelled":"Purchase order {no} cancelled","activity.purchaseReturned":"Purchase order {no} returned {qty} failed items","activity.qcCreated":"In-process inspection {no} created","activity.qcPassed":"Inspection {no} passed ({item})","activity.qcPartial":"Inspection {no} partially passed: {passed} / {qty} ({item})","activity.qcFailed":"Inspection {no} failed ({item})","activity.stockAdjusted":"Stock adjusted: {name} {qty}","activity.itemCreated":"Item “{name}” created","activity.bomCreated":"BOM created: {name} · {version}","activity.bomUpdated":"BOM updated: {name} · {version}","activity.assetCreated":"Asset “{name}” created","activity.maintCreated":"Maintenance order {no} created: {asset} · {title}","activity.maintStarted":"Maintenance order {no} started","activity.maintCompleted":"Maintenance order {no} completed; cost ¥{cost}","activity.readingsCollected":"Readings recorded for “{name}”","dash.revenue":"Revenue","dash.profit":"Gross profit","dash.kpi.revenue":"Revenue this month","dash.kpi.openOrders":"Open order value","dash.kpi.openOrdersHint":"{n} orders in progress","dash.kpi.inventory":"Inventory capital","dash.kpi.inventoryHint":"{n} items below safety stock","dash.kpi.wip":"WIP cost","dash.kpi.wipHint":"{n} in-process or pending-inspection orders","dash.kpi.profit":"Gross profit this month","dash.kpi.passRate":"First-pass yield this month","dash.kpi.passRateHint":"{n} inspected","dash.kpi.health":"Average equipment health","dash.kpi.healthHint":"{n} high risk","dash.kpi.completed":"Completed this month","dash.kpi.completedHint":"Completion cost {value}","dash.marginHint":"Gross margin {pct}","dash.noShipments":"No shipments this month","dash.trendTitle":"Sales and gross profit, last 6 months","dash.trendSub":"Revenue recognized on shipment; cost relieved at moving weighted average","dash.activeTitle":"Production execution","dash.activeSub":"Released, in-progress, and pending-inspection production orders","dash.activeMeta":"Planned {qty} · Due {due}","dash.noActive":"No production orders in progress","dash.tasksTitle":"To-dos and alerts","dash.tasksSub":"Click to open the relevant module","dash.activityTitle":"Recent activity","dash.activitySub":"Business activity across the value chain","dash.noActivity":"No activity yet","sales.col.no":"Order no.","sales.col.customer":"Customer","sales.col.delivery":"Due date","sales.col.amount":"Amount","sales.col.progress":"Delivery progress","sales.col.status":"Status","sales.col.qty":"Quantity","sales.col.price":"Unit price","sales.col.delivered":"Delivered","sales.kpi.total":"Total orders","sales.kpi.totalHint":"{n} completed","sales.kpi.draft":"To confirm","sales.kpi.draftHint":"Drafts can be edited before confirmation","sales.kpi.active":"In progress","sales.kpi.activeHint":"{a} confirmed · {b} in production","sales.kpi.month":"Shipments this month","sales.kpi.monthHint":"{n} shipments","sales.search":"Search order no., customer, or notes","sales.create":"New sales order","sales.empty":"No matching sales orders","sales.overdue":"Overdue","sales.drawer.since":"Ordered {date}","sales.drawer.confirm":"Confirm order","sales.drawer.ship":"Ship","sales.drawer.cancel":"Cancel order","sales.drawer.remaining":"Undelivered","sales.drawer.lines":"Order lines","sales.drawer.plan":"Create production order","sales.drawer.production":"Linked production orders","sales.drawer.planMeta":"Planned {qty} · Due {due}","sales.drawer.noProduction":"No production orders yet","sales.drawer.shipments":"Shipments","sales.drawer.shipMeta":"Revenue {revenue} · Cost {cogs}","sales.drawer.shipped":"Shipped","sales.drawer.noShipments":"Not shipped yet","sales.plan.title":"Schedule from sales order","sales.plan.subtitle":"Source sales order {no}","sales.plan.qty":"Quantity to produce","sales.plan.qtyHint":"Up to {n} can be scheduled","sales.plan.due":"Required completion date","sales.plan.note":"Notes","sales.plan.submit":"Create production order","sales.form.title":"New sales order","sales.form.subtitle":"Save as draft, then confirm; create production orders or ship directly from stock","sales.form.customer":"Customer","sales.form.orderDate":"Order date","sales.form.delivery":"Delivery date","sales.form.lines":"Order lines","sales.form.note":"Notes","sales.form.notePlaceholder":"Delivery, packaging, or handover requirements","sales.form.submit":"Create sales order","production.col.no":"Production order no.","production.col.product":"Product","production.col.qty":"Planned quantity","production.col.reported":"Reported progress","production.col.due":"Due date","production.col.status":"Status","production.create":"New production order","production.empty":"No matching production orders","production.overdue":"Overdue","production.reportedMeta":"Passed {good} · Scrapped {scrap}","production.search":"Search production order no. or product","production.sourceSales":"From sales order","production.sourceStock":"Build to stock","production.kpi.planned":"To release / to start","production.kpi.plannedHint":"Includes {n} released","production.kpi.active":"In production","production.kpi.activeHint":"Materials issued and reporting started","production.kpi.pendingQc":"Pending inspection","production.kpi.pendingQcHint":"Awaiting final inspection after completion","production.kpi.completed":"Completed this month","production.kpi.completedHint":"Completion cost {value}","production.shortageTitle":"{n} items short","production.shortageQty":"{qty} {unit}","production.drawer.planQty":"Planned quantity","production.drawer.due":"Due date","production.drawer.good":"Passed output","production.drawer.scrap":"Scrapped","production.drawer.costs":"Cost breakdown","production.drawer.requirements":"Material requirements","production.drawer.issued":"Issued","production.drawer.need":"Required","production.drawer.stock":"Available stock","production.drawer.unitCost":"Unit cost","production.drawer.reports":"Operation reports","production.drawer.noReports":"No operation reports yet","production.drawer.time":"Time","production.drawer.operation":"Operation","production.drawer.reportQty":"Passed quantity","production.drawer.labor":"Labor","production.drawer.release":"Release order","production.drawer.start":"Start & issue materials","production.drawer.report":"Report","production.drawer.finish":"Finish & submit for inspection","production.drawer.inspect":"Final inspection","production.drawer.goQuality":"Go to quality inspection","production.drawer.cancel":"Cancel order","production.drawer.shortage":"Material shortage: {items}","production.drawer.fromOrder":"Source: sales order {no} · {customer}","purchase.col.no":"Purchase order no.","purchase.col.supplier":"Supplier","purchase.col.expected":"Expected arrival","purchase.col.amount":"Amount","purchase.col.progress":"Receipt progress","purchase.col.status":"Status","purchase.col.qty":"Quantity","purchase.col.price":"Unit price","purchase.create":"New purchase order","purchase.empty":"No matching purchase orders","purchase.overdue":"Overdue","purchase.search":"Search purchase order no., supplier, or notes","purchase.kpi.draft":"To submit","purchase.kpi.draftHint":"Drafts; submit to place the order with the supplier","purchase.kpi.receiving":"Awaiting delivery","purchase.kpi.receivingHint":"Undelivered value {value}","purchase.kpi.monthIn":"Purchases received this month","purchase.kpi.monthInHint":"Based on received amount","purchase.kpi.received":"Received","purchase.kpi.receivedHint":"Plus {n} partially received","purchase.drawer.submit":"Submit order","purchase.drawer.receive":"Receive into stock","purchase.drawer.cancel":"Cancel order","purchase.drawer.received":"Received quantity","purchase.drawer.lines":"Purchase lines","purchase.drawer.inspections":"Incoming inspections","purchase.drawer.qcMeta":"Quantity {qty} · Created {date}","purchase.drawer.noInspections":"Incoming inspection is generated automatically upon receipt","purchase.drawer.pending":"Pending quantity","purchase.form.title":"New purchase order","purchase.form.subtitle":"Save as draft, then submit; receiving automatically adds stock and creates incoming inspection","purchase.form.supplier":"Supplier","purchase.form.orderDate":"Order date","purchase.form.expected":"Expected arrival","purchase.form.lines":"Purchase lines","purchase.form.note":"Notes","purchase.form.notePlaceholder":"Delivery, packaging, or acceptance requirements","purchase.form.submit":"Create purchase order","receive.title":"Receive into stock","receive.subtitle":"Record the receipt for purchase order {no}; stock is added and incoming inspection is created automatically","receive.remaining":"Pending quantity","receive.price":"Purchase price","receive.qty":"Receipt quantity","receive.note":"Received quantities are added to inventory at the purchase unit price, affecting average cost; quantities that fail incoming inspection are returned automatically and deducted from the receipt.","receive.submit":"Confirm receipt","receive.none":"Enter a receipt quantity greater than 0 for at least one line","inventory.col.code":"Code / name","inventory.col.category":"Category","inventory.col.stock":"On hand","inventory.col.safety":"Safety stock","inventory.col.status":"Status","inventory.col.avgCost":"Average cost","inventory.col.value":"Stock value","inventory.col.time":"Time","inventory.col.item":"Item","inventory.col.type":"Type","inventory.col.qty":"Quantity","inventory.col.balance":"Balance","inventory.col.amount":"Amount","inventory.col.ref":"Reference / notes","inventory.kpi.count":"Items","inventory.kpi.countHint":"{n} enabled","inventory.kpi.value":"Inventory capital","inventory.kpi.valueHint":"At moving weighted average cost","inventory.kpi.low":"Low stock alerts","inventory.kpi.lowHint":"Includes {n} out of stock","inventory.kpi.monthIn":"Purchases received this month","inventory.kpi.monthInHint":"Includes inspection returns after receipt","inventory.search":"Search item code, name, or specification","inventory.onlyLow":"Alerts only ({n})","inventory.adjust":"Adjust stock","inventory.moves":"Movements","inventory.emptyStock":"No matching items","inventory.emptyMoves":"No stock movements yet","inventory.allItems":"All items","inventory.clearFilter":"Clear filters","inventory.insufficient":"Insufficient stock","inventory.tab.label":"Inventory view","inventory.tab.stock":"Stock ledger","inventory.tab.moves":"Stock movements","adjust.title":"Adjust stock","adjust.subtitle":"Record stock gains, losses, or other receipts and issues at the current average cost","adjust.direction":"Direction","adjust.in":"Receive","adjust.out":"Issue","adjust.qty":"Quantity","adjust.note":"Notes","adjust.notePlaceholder":"e.g. count surplus, sample taken","adjust.submit":"Confirm adjustment","adjust.current":"Current stock {qty} {unit}","quality.col.no":"Inspection no.","quality.col.type":"Inspection type","quality.col.item":"Item","quality.col.qty":"Quantity submitted","quality.col.source":"Source document","quality.col.result":"Result","quality.col.inspector":"Inspector","quality.passedShort":"Passed {n}","quality.defectMeta":"Defective {n}","quality.inspect":"Inspect","quality.createIpqc":"New in-process inspection","quality.empty":"No matching inspections","quality.search":"Search inspection no., item, or source document","quality.ruleNote":"Incoming inspection: failed quantities are returned to the supplier automatically and deducted from the receipt. Final inspection: passed quantities go to stock; failed quantities are scrapped. In-process inspection records results only.","quality.sourceManual":"Manual entry","quality.kpi.pending":"Pending inspection","quality.kpi.pendingHint":"Incoming {a} · Final {b}","quality.kpi.passRate":"First-pass yield this month","quality.kpi.passRateHint":"{n} submitted this month","quality.kpi.inspected":"Batches inspected this month","quality.kpi.inspectedHint":"By inspection completion time","quality.kpi.defect":"Defective quantity this month","quality.kpi.defectHint":"{n} failed or partially passed batches","inspect.title":"Inspection result","inspect.subtitle":"Inspection {no}","inspect.passedQty":"Passed quantity","inspect.passedHint":"Submitted quantity {qty}; the rest counts as defective","inspect.inspector":"Inspector","inspect.inspectorPlaceholder":"Enter inspector name","inspect.defectDesc":"Defect description","inspect.defectPlaceholder":"Describe the nonconformance or disposition","inspect.submit":"Submit result","inspect.ruleIqc":"Incoming inspection: failed quantities are returned to the supplier, deducted from the purchase receipt, and removed from stock.","inspect.ruleFqc":"Final inspection: passed quantities enter stock at actual cost; failed quantities are scrapped.","inspect.ruleIpqc":"In-process inspection: results and defect quantities are recorded only; stock is not affected.","inspect.invalidQty":"Passed quantity must be between 0 and {max}","ipqc.title":"New in-process inspection","ipqc.subtitle":"Sample an operation or batch and record results and defect quantities","ipqc.qty":"Quantity submitted","ipqc.qtyHint":"Enter the sample size for this inspection","ipqc.note":"Notes","ipqc.submit":"Create inspection","equipment.col.asset":"Asset","equipment.col.location":"Location","equipment.col.status":"Status","equipment.col.risk":"Health & risk","equipment.col.maint":"Open orders","equipment.col.no":"Order no.","equipment.col.type":"Type","equipment.col.priority":"Priority","equipment.col.title":"Title","equipment.col.cost":"Cost","equipment.kpi.count":"Assets","equipment.kpi.countHint":"Covers temperature, vibration, current, and oil monitoring","equipment.kpi.health":"Average health score","equipment.kpi.healthHint":"{n} assets","equipment.kpi.high":"High-risk assets","equipment.kpi.highHint":"Plus {n} medium risk","equipment.kpi.openMaint":"Open maintenance","equipment.kpi.openMaintHint":"Open or in progress","equipment.tab.label":"Equipment view","equipment.tab.assets":"Equipment register","equipment.tab.maintenance":"Maintenance orders","equipment.tab.predictive":"Predictive alerts","equipment.search":"Search assets, order no., or title","equipment.createMaint":"New maintenance order","equipment.collect":"Record readings","equipment.startMaint":"Start work","equipment.completeMaint":"Complete","equipment.health":"Health score","equipment.rul":"Remaining life","equipment.rulMeta":"{text} remaining","equipment.failureMode":"Typical failure mode","equipment.signal":"Primary signals","equipment.latestSample":"Last sample {time}","equipment.noSensors":"No monitoring data","equipment.noSignal":"No significant signals","equipment.predictiveTitle":"{asset} · Predictive maintenance","equipment.toMaint":"Create order","equipment.emptyAssets":"No assets","equipment.emptyMaint":"No matching maintenance orders","equipment.emptyPredictive":"No asset monitoring data","equipment.alertHigh":"Health or trend has triggered an alarm; schedule maintenance as soon as possible.","equipment.alertMedium":"Warning signals or a degrading trend; include in the near-term maintenance plan.","equipment.alertLow":"Asset is stable; follow the inspection schedule.","equipment.confidence":"Confidence","equipment.contributions":"Signal contribution","equipment.contributionValue":"{n} points contributed","equipment.threshold":"Warning {warn} / alarm {alarm} {unit}","equipment.trends":"Monitoring trends","equipment.drawer.info":"Asset details","equipment.drawer.orders":"Maintenance history","equipment.drawer.noOrders":"No maintenance history","assetForm.title":"New asset","assetForm.subtitle":"Register an asset and auto-initialize temperature, vibration, current, and oil monitoring points","assetForm.name":"Asset name","assetForm.category":"Asset category","assetForm.model":"Model","assetForm.location":"Location","assetForm.owner":"Owner","assetForm.criticality":"Criticality","assetForm.status":"Operating status","assetForm.purchaseDate":"Purchase date","assetForm.warranty":"Warranty expiry","assetForm.submit":"Create asset","maintForm.title":"Order title","maintForm.asset":"Asset","maintForm.type":"Order type","maintForm.priority":"Priority","maintForm.description":"Fault / maintenance description","maintForm.submit":"Create order","maintComplete.title":"Complete maintenance order","maintComplete.subtitle":"Order {no}","maintComplete.hours":"Labor hours","maintComplete.cost":"Cost (CNY)","maintComplete.note":"Completion notes","collect.title":"Record monitoring readings","collect.subtitle":"Enter inspection readings; health is re-evaluated from thresholds and degradation trends","collect.asset":"Asset","collect.empty":"Enter at least one reading","collect.invalid":"Readings must be numbers greater than or equal to 0","collect.limit":"Warning / alarm thresholds: {limit}","collect.note":"Readings are appended to the trend series (last 24 points kept), and the health score, risk level, and estimated remaining days are recalculated immediately.","collect.submit":"Save & re-evaluate","pred.days":"{n} days estimated","pred.reached":"Threshold exceeded","pred.stable":"Stable (>180 days)","cost.kpi.inventory":"Inventory capital","cost.kpi.inventoryHint":"All stock at average cost","cost.kpi.wip":"WIP cost","cost.kpi.wipHint":"{n} in-process or pending-inspection orders","cost.kpi.completed":"Completion cost this month","cost.kpi.completedHint":"{n} units completed","cost.kpi.cogs":"Cost of sales this month","cost.kpi.cogsHint":"Relieved on shipment","cost.kpi.revenue":"Revenue this month","cost.kpi.revenueHint":"Recognized on shipment","cost.kpi.profit":"Gross profit this month","cost.kpi.profitHint":"Revenue minus cost of sales","cost.kpi.margin":"Gross margin this month","cost.kpi.marginHint":"Gross profit ÷ revenue","cost.kpi.scrap":"Scrapped quantity this month","cost.kpi.scrapHint":"Based on completed orders","cost.method":"Cost basis: materials are issued at moving weighted average; labor = reported hours × work center rate; overhead = (material + labor) × {rate}%. Reports without an operation use the default labor rate of {labor} CNY/hour.","cost.methodHint":"Changing rates affects only WIP and future orders; completed orders keep their cost.","cost.settings":"Cost parameters","cost.prodTitle":"Production order cost details","cost.prodSub":"Click a row to view material issues, operation reports, and inspection details","cost.emptyProd":"No production orders","cost.salesTitle":"Sales order gross profit","cost.salesSub":"Revenue and cost are recognized on shipment; unshipped orders are excluded","cost.emptySales":"No shipped orders","cost.col.no":"Order no.","cost.col.product":"Product","cost.col.status":"Status","cost.col.qty":"Planned / completed","cost.col.material":"Material","cost.col.labor":"Labor","cost.col.overhead":"Overhead","cost.col.total":"Total cost","cost.col.unit":"Unit cost","cost.col.customer":"Customer","cost.col.revenue":"Revenue","cost.col.cogs":"Cost of sales","cost.col.profit":"Gross profit","cost.col.margin":"Gross margin","settings.title":"Cost parameters","settings.subtitle":"Adjust the overhead rate and default labor rate","settings.overheadRate":"Overhead rate (%)","settings.overheadHint":"Applied to (material + labor)","settings.laborRate":"Default labor rate (CNY/hour)","settings.laborHint":"Used when a report has no operation or the operation has no work center","master.col.code":"Code","master.col.name":"Name","master.col.category":"Category","master.col.source":"Source","master.col.unit":"Unit","master.col.stock":"Stock","master.col.avgCost":"Average cost","master.col.salePrice":"Sale price","master.col.active":"Status","master.col.product":"Product","master.col.version":"Version","master.col.output":"Output quantity","master.col.components":"Components","master.col.materialCost":"Standard material cost","master.col.operations":"Operations","master.col.updated":"Updated","master.col.contact":"Contact","master.col.phone":"Phone","master.col.address":"Address","master.col.leadTime":"Lead time","master.col.rate":"Rate","master.col.capacity":"Daily capacity (min)","master.active":"Enabled","master.inactive":"Disabled","master.enable":"Enable","master.disable":"Disable","master.days":"{n} days","master.tab.label":"Master data categories","master.tab.items":"Items","master.tab.boms":"BOMs","master.tab.customers":"Customers","master.tab.suppliers":"Suppliers","master.tab.workCenters":"Work centers","master.createItem":"New item","master.createBom":"New BOM","master.createCustomer":"New customer","master.createSupplier":"New supplier","master.createWorkCenter":"New work center","master.search":"Search code or name","master.empty":"No data","master.costNote":"Average cost is weighted automatically from purchase and completion receipts; opening or adjustment cost can be entered manually.","master.bomNote":"BOMs are maintained per product, and only the latest version is effective. Production orders keep the BOM snapshot taken at creation.","itemForm.title":"New item","itemForm.subtitle":"Maintain item master data, costing, and safety stock","itemForm.editTitle":"Edit item {code}","itemForm.editSubtitle":"Change stock quantities through stock adjustments or business documents","itemForm.code":"Item code","itemForm.name":"Item name","itemForm.category":"Item category","itemForm.source":"Supply source","itemForm.spec":"Specification","itemForm.unit":"Unit of measure","itemForm.supplier":"Default supplier","itemForm.avgCost":"Average cost (CNY)","itemForm.salePrice":"Sale price (CNY)","itemForm.safetyStock":"Safety stock","itemForm.leadTime":"Purchase lead time (days)","itemForm.stock":"Opening stock","itemForm.submit":"Create item","bomForm.title":"New BOM","bomForm.editTitle":"Edit BOM","bomForm.subtitle":"Maintain components, scrap rates, and routing for material issues and cost estimates","bomForm.product":"Product","bomForm.version":"Version","bomForm.outputQty":"Output quantity","bomForm.outputHint":"Quantity produced per BOM batch; material issues are prorated","bomForm.lines":"Components","bomForm.scrapRate":"Scrap rate %","bomForm.operations":"Routing (optional)","bomForm.opName":"Operation name","bomForm.opNamePlaceholder":"e.g. Assembly","bomForm.opWorkCenter":"Work center","bomForm.opHours":"Standard hours (hours/unit)","bomForm.addOperation":"Add operation","bomForm.selfLine":"A product cannot be its own component","bomForm.note":"Notes","customerForm.title":"New customer","supplierForm.title":"New supplier","wcForm.title":"New work center","wcForm.rateHint":"Hourly labor rate for this work center (CNY/hour)","wcForm.capacityHint":"Available capacity per day (minutes)","moForm.title":"New production order","moForm.subtitle":"Material requirements and routing are generated from the product's current effective BOM","moForm.product":"Product","moForm.qty":"Planned quantity","moForm.qtyHint":"After creation, release, start with material issue, and report from the order details","moForm.due":"Planned completion date","moForm.note":"Notes","moForm.submit":"Create production order","report.title":"Operation report","report.subtitle":"Record output and hours for production order {no}","report.operation":"Operation (sets labor rate)","report.noOperation":"No operation (use default labor rate)","report.rateHint":"{rate} CNY/hour","report.worker":"Reported by","report.workerPlaceholder":"Enter reporter name","report.qty":"Passed quantity","report.qtyHint":"Up to {n} can be reported","report.scrapQty":"Scrapped quantity","report.hours":"Hours","report.note":"Notes","report.submit":"Submit report","ship.title":"Sales shipment","ship.subtitle":"Ship from finished goods or item stock for sales order {no}","ship.remaining":"Undelivered","ship.stock":"Available stock","ship.qty":"Ship quantity","ship.note":"Shipments relieve cost of sales at moving weighted average cost and generate a shipment.","ship.submit":"Confirm shipment","ship.none":"Enter a ship quantity greater than 0 for at least one line","common.clearSearch":"Clear search","toast.qcPassedStockIn":"Inspection {no} passed; {qty} units stocked. Ship from Sales.","toast.moScrapClosed":"Production order {no} closed as scrapped","activity.moScrapClosed":"Production order {no} closed as fully scrapped ({qty})","production.drawer.scrapClose":"Close as scrap","production.drawer.ship":"Ship order","confirm.scrapClose.title":"Close as fully scrapped?","confirm.scrapClose.body":"Production order {no} has reported {qty} units as scrap. Closing it posts no stock; the linked sales order can be planned again.","confirm.scrapClose.ok":"Close as scrapped","inspect.defectivePreview":"Defective: {n}"}};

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

    // =====================================================================
    // Shared pills / small presentational helpers
    // =====================================================================
    function SoStatusPill({ status, t }) { return h(Badge, { tone: soTone(status) }, t(`soStatus.${status}`)); }
    function MoStatusPill({ status, t }) { return h(Badge, { tone: moTone(status) }, t(`moStatus.${status}`)); }
    function PoStatusPill({ status, t }) { return h(Badge, { tone: poTone(status) }, t(`poStatus.${status}`)); }
    function QcStatusPill({ status, t }) { return h(Badge, { tone: qcTone(status) }, t(`qcStatus.${status}`)); }
    function AssetStatusPill({ status, t }) { return h(Badge, { tone: assetTone(status) }, t(`assetStatus.${status}`)); }
    function MaintStatusPill({ status, t }) { return h(Badge, { tone: maintTone(status) }, t(`maintStatus.${status}`)); }
    function StockStatusPill({ item, t }) {
      const status = stockStatus(item);
      return h(Badge, { tone: stockTone(status) }, t(`stockStatus.${status}`));
    }
    function RiskPill({ risk, t }) { return h(Badge, { tone: riskTone(risk) }, t(`risk.${risk}`)); }
    function TableFoot({ shown, total, t }) {
      if (shown === undefined || total === undefined) return null;
      return h('div', { className: 'is-table-foot' },
        h('span', null, shown === total ? t('table.count', { n: total }) : t('table.filtered', { shown, total })));
    }
    function activityText(entry, t) {
      try { return t(entry.code, entry.data || {}); } catch (error) { return entry.code; }
    }
    function customerName(state, id) { const c = findIn(state.customers, id); return c ? c.name : '—'; }
    function supplierName(state, id) { const s = findIn(state.suppliers, id); return s ? s.name : '—'; }
    function workCenterName(state, id) { const w = findIn(state.workCenters, id); return w ? w.name : '—'; }
    function itemLabel(state, id) {
      const item = findItem(state, id);
      return item ? `${item.code} · ${item.name}` : id;
    }
    function inspectionSource(state, insp) {
      if (insp.type === 'IQC') {
        const po = findIn(state.purchaseOrders, insp.refId);
        return po ? po.no : (insp.refType === 'manual' ? '' : insp.refId || '');
      }
      if (insp.type === 'FQC') {
        const mo = findIn(state.productionOrders, insp.refId);
        return mo ? mo.no : insp.refId || '';
      }
      return '';
    }

    function TrendBars({ data, t, locale }) {
      const max = Math.max(1, ...data.map((d) => d.revenue || 0));
      return h('div', { className: 'is-trends' }, data.map((d) => h('div', {
        key: d.at, className: 'is-trend-col',
        title: `${formatMonthShort(d.at, locale)} · ${t('dash.revenue')} ${formatMoney(d.revenue, locale)} · ${t('dash.profit')} ${formatMoney(d.profit, locale)}`,
      },
      h('div', { className: 'is-trend-bars' },
        h('span', { className: 'is-trend-bar is-trend-revenue', style: { height: `${Math.max(3, ((d.revenue || 0) / max) * 100)}%` } }),
        h('span', { className: 'is-trend-bar is-trend-profit', style: { height: `${Math.max(2, (Math.max(0, d.profit || 0) / max) * 100)}%` } })),
      h('div', { className: 'is-trend-value' }, formatMoney(d.revenue, locale, true)),
      h('div', { className: 'is-trend-label' }, formatMonthShort(d.at, locale)))));
    }

    // =====================================================================
    // Overview
    // =====================================================================
    function Dashboard({ state, analytics, t, locale, navigate, openModal }) {
      const now = Date.now();
      const marginHint = analytics.marginPct !== null ? t('dash.marginHint', { pct: formatPct(analytics.marginPct) }) : t('dash.noShipments');
      const tasks = [];
      const addTask = (count, key, page, tone, params) => { if (count > 0) tasks.push({ count, key, page, tone, params: params || {} }); };
      addTask(analytics.soCounts.draft || 0, 'soDraft', 'sales', 'warn', { status: 'draft' });
      addTask(analytics.soCounts.confirmed || 0, 'soConfirmed', 'sales', 'accent', { status: 'confirmed' });
      addTask(analytics.prodCounts.planned || 0, 'moPlanned', 'production', 'warn', { status: 'planned' });
      addTask(analytics.prodCounts.released || 0, 'moReleased', 'production', 'accent', { status: 'released' });
      addTask(analytics.pendingQc, 'qcPending', 'quality', 'warn', { status: 'pending' });
      addTask(analytics.poCounts.draft || 0, 'poDraft', 'purchase', 'warn', { status: 'draft' });
      addTask(analytics.pendingReceipts.length, 'poReceiving', 'purchase', 'accent', { status: 'receiving' });
      addTask(analytics.lowStockItems.length, 'lowStock', 'inventory', 'warn', { onlyLow: true });
      addTask(analytics.shortages.length, 'shortage', 'production', 'danger', { shortage: true });
      addTask(analytics.riskCounts.high || 0, 'equipHigh', 'equipment', 'danger', { tab: 'predictive' });
      addTask(analytics.openMaint.length, 'maintOpen', 'equipment', 'accent', { tab: 'maintenance' });

      const activeProd = analytics.productionOrders
        .filter((o) => ['released', 'in_progress', 'pending_qc'].includes(o.status))
        .sort((a, b) => ['in_progress', 'pending_qc', 'released'].indexOf(a.status) - ['in_progress', 'pending_qc', 'released'].indexOf(b.status))
        .slice(0, 5);
      const recent = analytics.activity.slice(0, 7);
      const passTone = analytics.passRate === null ? 'neutral' : analytics.passRate >= 95 ? 'success' : analytics.passRate >= 90 ? 'warn' : 'danger';
      const healthTone = analytics.avgHealth === null ? 'neutral' : analytics.avgHealth >= 85 ? 'success' : analytics.avgHealth >= 70 ? 'warn' : 'danger';

      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('dash.kpi.revenue'), value: formatMoney(analytics.revenue, locale), hint: marginHint, icon: 'cost', tone: 'accent' }),
          h(Kpi, { label: t('dash.kpi.openOrders'), value: formatMoney(analytics.openOrderValue, locale), hint: t('dash.kpi.openOrdersHint', { n: analytics.openOrderCount }), icon: 'sales', tone: 'accent' }),
          h(Kpi, { label: t('dash.kpi.inventory'), value: formatMoney(analytics.inventoryValue, locale), hint: t('dash.kpi.inventoryHint', { n: analytics.lowStockItems.length }), icon: 'warehouse', tone: analytics.lowStockItems.length ? 'warn' : 'accent' }),
          h(Kpi, { label: t('dash.kpi.wip'), value: formatMoney(analytics.wipCost, locale), hint: t('dash.kpi.wipHint', { n: analytics.wipOrders.length }), icon: 'production', tone: 'warn' })),
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('dash.kpi.profit'), value: formatMoney(analytics.profit, locale), hint: marginHint, icon: 'chart', tone: analytics.profit >= 0 ? 'success' : 'danger' }),
          h(Kpi, { label: t('dash.kpi.passRate'), value: formatPct(analytics.passRate), hint: t('dash.kpi.passRateHint', { n: analytics.inspectedMonth.length }), icon: 'quality', tone: passTone }),
          h(Kpi, { label: t('dash.kpi.health'), value: analytics.avgHealth === null ? '—' : String(analytics.avgHealth), hint: t('dash.kpi.healthHint', { n: analytics.riskCounts.high || 0 }), icon: 'cpu', tone: healthTone }),
          h(Kpi, { label: t('dash.kpi.completed'), value: formatNumber(analytics.completedQty, locale), hint: t('dash.kpi.completedHint', { value: formatMoney(analytics.completedValue, locale, true) }), icon: 'checkCircle', tone: 'success' })),
        h('div', { className: 'is-grid' },
          h('div', { className: 'is-stack' },
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.trendTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.trendSub'))),
                h('div', { className: 'is-card-action' },
                  h('div', { className: 'is-inline-badges' },
                    h(Badge, { tone: 'accent', icon: 'circle' }, t('dash.revenue')),
                    h(Badge, { tone: 'success', icon: 'circle' }, t('dash.profit'))))),
              h('div', { className: 'is-card-body' }, h(TrendBars, { data: analytics.trend, t, locale }))),
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.activeTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.activeSub'))),
                h('div', { className: 'is-card-action' },
                  h(Button, { variant: 'subtle', size: 'sm', iconAfter: 'arrowRight', onClick: () => navigate('production') }, t('common.viewAll')))),
              activeProd.length
                ? h('div', { className: 'is-card-body is-list' }, activeProd.map((mo) => {
                  const product = findItem(state, mo.productId);
                  return h('button', {
                    key: mo.id, type: 'button', className: 'is-list-row', onClick: () => openModal({ type: 'productionDetail', id: mo.id }),
                  },
                  h('div', { className: 'is-list-main' },
                    h('div', { className: 'is-list-title' }, `${mo.no} · ${product ? product.name : mo.productId}`),
                    h('div', { className: 'is-list-sub' }, t('dash.activeMeta', { qty: mo.qty, due: formatDate(mo.dueDate, locale) }))),
                  h('div', { className: 'is-list-progress' }, h(ProgressBar, { value: productionProgress(mo), tone: moTone(mo.status) === 'success' ? 'success' : 'accent', label: mo.no })),
                  h(MoStatusPill, { status: mo.status, t }));
                }))
                : h('div', { className: 'is-card-body' }, h(EmptyState, { icon: 'checkCircle', title: t('dash.noActive') })))),
          h('div', { className: 'is-stack' },
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.tasksTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.tasksSub'))),
                tasks.length ? h('div', { className: 'is-card-action' }, h(Badge, { tone: 'warn' }, String(tasks.reduce((sum, task) => sum + task.count, 0)))) : null),
              tasks.length
                ? h('div', { className: 'is-card-body is-task-list' }, tasks.map((task) => h('button', {
                  key: task.key, type: 'button', className: 'is-task-row', onClick: () => navigate(task.page, task.params),
                },
                h('span', { className: `is-task-dot is-text-${task.tone}` }),
                h('span', { className: 'is-task-text' }, t(`task.${task.key}`, { n: task.count })),
                h(Badge, { tone: task.tone }, String(task.count)),
                h(Icon, { name: 'arrowRight', size: 14 }))))
                : h('div', { className: 'is-card-body' }, h(EmptyState, { icon: 'checkCircle', title: t('task.none') }))),
            h('section', { className: 'is-card' },
              h('div', { className: 'is-card-head' },
                h('div', { className: 'is-card-titles' },
                  h('h3', { className: 'is-card-title' }, t('dash.activityTitle')),
                  h('p', { className: 'is-card-subtitle' }, t('dash.activitySub')))),
              recent.length
                ? h('div', { className: 'is-card-body is-activity' }, recent.map((entry) => h('div', { key: entry.id, className: 'is-activity-item' },
                  h('span', { className: 'is-activity-dot' }),
                  h('div', { className: 'is-activity-copy' },
                    h('div', { className: 'is-activity-text' }, activityText(entry, t)),
                    h('div', { className: 'is-activity-time' }, relativeTime(entry.at, now, t, locale))))))
                : h('div', { className: 'is-card-body' }, h(EmptyState, { title: t('dash.noActivity') }))))));
    }

    // =====================================================================
    // Sales orders
    // =====================================================================
    function SalesPage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const now = Date.now();
      const orders = state.salesOrders || [];
      const counts = { all: orders.length };
      for (const s of SO_STATUSES) counts[s] = analytics.soCounts[s] || 0;
      const options = [{ value: 'all', label: t('common.all'), count: counts.all }, ...SO_STATUSES.map((s) => ({ value: s, label: t(`soStatus.${s}`), count: counts[s] }))];
      const kw = search.trim().toLowerCase();
      const rows = orders
        .filter((o) => status === 'all' || o.status === status)
        .filter((o) => !kw || `${o.no} ${customerName(state, o.customerId)} ${o.note || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => b.createdAt - a.createdAt);
      const activeCount = (counts.confirmed || 0) + (counts.in_production || 0);
      const columns = [
        { key: 'no', label: t('sales.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'customer', label: t('sales.col.customer'), render: (o) => h('div', { className: 'is-cell-title' }, customerName(state, o.customerId)) },
        { key: 'delivery', label: t('sales.col.delivery'), render: (o) => {
          const late = o.deliveryDate < now && !['completed', 'cancelled'].includes(o.status);
          return h('div', { className: 'is-inline-value' },
            h('span', null, formatDate(o.deliveryDate, locale)),
            late ? h('span', { className: 'is-text-danger is-small' }, t('sales.overdue')) : null);
        } },
        { key: 'amount', label: t('sales.col.amount'), align: 'right', render: (o) => h('strong', null, formatMoney(salesOrderAmount(o), locale)) },
        { key: 'progress', label: t('sales.col.progress'), render: (o) => {
          const pct = salesOrderFulfilled(o);
          return h('div', { className: 'is-progress-cell' },
            h(ProgressBar, { value: pct, tone: pct >= 100 ? 'success' : 'accent', label: o.no }),
            h('span', { className: 'is-cell-sub' }, `${round(pct, 0)}%`));
        } },
        { key: 'status', label: t('sales.col.status'), render: (o) => h(SoStatusPill, { status: o.status, t }) },
        { key: 'action', label: '', align: 'right', width: '34px', render: (o) => h(Button, {
          variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'),
          onClick: (event) => { event.stopPropagation(); openModal({ type: 'salesDetail', id: o.id }); },
        }) },

      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('sales.kpi.total'), value: formatNumber(orders.length, locale), hint: t('sales.kpi.totalHint', { n: counts.completed || 0 }), icon: 'sales', tone: 'accent' }),
          h(Kpi, { label: t('sales.kpi.draft'), value: formatNumber(counts.draft || 0, locale), hint: t('sales.kpi.draftHint'), icon: 'file', tone: 'warn' }),
          h(Kpi, { label: t('sales.kpi.active'), value: formatNumber(activeCount, locale), hint: t('sales.kpi.activeHint', { a: counts.confirmed || 0, b: counts.in_production || 0 }), icon: 'clock', tone: 'accent' }),
          h(Kpi, { label: t('sales.kpi.month'), value: formatMoney(analytics.revenue, locale), hint: t('sales.kpi.monthHint', { n: analytics.monthShipmentCount }), icon: 'cost', tone: 'success' })),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('sales.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' }, h(Button, {
            variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'salesOrder' }),
          }, t('sales.create')))),
        h('div', { className: 'is-filter-row' }, h(Segmented, { value: status, options, onChange: setStatus, ariaLabel: t('sales.col.status') })),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'salesDetail', id: o.id }),
            emptyText: t('sales.empty'), minWidth: 660, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: orders.length, t }),
          })));
    }

    // =====================================================================
    // Production orders
    // =====================================================================
    function ProductionPage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const orders = state.productionOrders || [];
      const kw = search.trim().toLowerCase();
      const rows = orders
        .filter((o) => status === 'all' || o.status === status)
        .filter((o) => {
          if (!kw) return true;
          const product = findItem(state, o.productId);
          return `${o.no} ${product ? product.code : ''} ${product ? product.name : ''}`.toLowerCase().includes(kw);
        })
        .sort((a, b) => b.createdAt - a.createdAt);
      const produced = orders.filter((o) => ['planned', 'released', 'in_progress', 'pending_qc'].includes(o.status));
      const shortageByItem = new Map();
      for (const gap of analytics.shortages) {
        const prev = shortageByItem.get(gap.itemId) || { itemId: gap.itemId, short: 0, orders: new Set() };
        prev.short = qtyRound(prev.short + gap.short);
        prev.orders.add(gap.no);
        shortageByItem.set(gap.itemId, prev);
      }
      const shortageList = Array.from(shortageByItem.values());
      const columns = [
        { key: 'no', label: t('production.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'product', label: t('production.col.product'), render: (o) => {
          const product = findItem(state, o.productId);
          return h('div', null,
            h('div', { className: 'is-cell-title' }, product ? product.name : o.productId),
            h('div', { className: 'is-cell-sub' }, `${product ? product.code : ''}${o.sourceType === 'sales' ? ` · ${t('production.sourceSales')}` : ` · ${t('production.sourceStock')}`}`));
        } },
        { key: 'qty', label: t('production.col.qty'), align: 'right', render: (o) => h('div', null, h('strong', null, formatNumber(o.qty, locale, 3)), h('span', { className: 'is-cell-sub' }, ` ${(findItem(state, o.productId) || {}).unit || ''}`)) },
        { key: 'progress', label: t('production.col.reported'), render: (o) => {
          const pct = productionProgress(o);
          return h('div', { className: 'is-progress-cell' },
            h(ProgressBar, { value: pct, tone: o.status === 'completed' ? 'success' : 'accent', label: o.no }),
            h('span', { className: 'is-cell-sub' }, t('production.reportedMeta', { good: formatNumber(o.goodQty || 0, locale, 2), scrap: formatNumber(o.scrapQty || 0, locale, 2) })));
        } },
        { key: 'due', label: t('production.col.due'), render: (o) => {
          const late = o.dueDate < Date.now() && !['completed', 'cancelled'].includes(o.status);
          return h('div', { className: 'is-inline-value' },
            h('span', null, formatDate(o.dueDate, locale)),
            late ? h('span', { className: 'is-text-danger is-small' }, t('production.overdue')) : null);
        } },
        { key: 'status', label: t('production.col.status'), render: (o) => h(MoStatusPill, { status: o.status, t }) },
        { key: 'action', label: '', align: 'right', width: '34px', render: (o) => h(Button, {
          variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'),
          onClick: (event) => { event.stopPropagation(); openModal({ type: 'productionDetail', id: o.id }); },
        }) },

      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('production.kpi.planned'), value: formatNumber((analytics.prodCounts.planned || 0) + (analytics.prodCounts.released || 0), locale), hint: t('production.kpi.plannedHint', { n: analytics.prodCounts.released || 0 }), icon: 'clipboard', tone: 'accent' }),
          h(Kpi, { label: t('production.kpi.active'), value: formatNumber(analytics.prodCounts.in_progress || 0, locale), hint: t('production.kpi.activeHint'), icon: 'production', tone: 'warn' }),
          h(Kpi, { label: t('production.kpi.pendingQc'), value: formatNumber(analytics.prodCounts.pending_qc || 0, locale), hint: t('production.kpi.pendingQcHint'), icon: 'quality', tone: 'warn' }),
          h(Kpi, { label: t('production.kpi.completed'), value: formatNumber(analytics.completedQty, locale, 2), hint: t('production.kpi.completedHint', { value: formatMoney(analytics.completedValue, locale, true) }), icon: 'checkCircle', tone: 'success' })),
        shortageList.length
          ? h('div', { className: 'is-alert-box is-alert-warn', role: 'note' },
            h(Icon, { name: 'alert', size: 17 }),
            h('div', { className: 'is-flex-grow' },
              h('div', { className: 'is-alert-title' }, t('production.shortageTitle', { n: shortageList.length })),
              h('div', { className: 'is-inline-badges is-wrap' }, shortageList.map((gap) => {
                const item = findItem(state, gap.itemId);
                return h('span', { key: gap.itemId, className: 'is-pill is-tone-danger' },
                  `${item ? item.code : gap.itemId} · ${t('production.shortageQty', { qty: formatNumber(gap.short, locale, 2), unit: item ? item.unit : '' })}`);
              }))))
          : null,
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('production.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' },
            h('select', { className: 'is-select', value: status, onChange: (event) => setStatus(event.target.value), 'aria-label': t('production.col.status') },
              h('option', { value: 'all' }, t('common.allStatus')),
              MO_STATUSES.map((s) => h('option', { key: s, value: s }, t(`moStatus.${s}`)))),
            h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'productionOrder' }) }, t('production.create')))),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'productionDetail', id: o.id }),
            emptyText: t('production.empty'), minWidth: 700, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: orders.length, t }),
          })));
    }

    // =====================================================================
    // Purchase orders
    // =====================================================================
    function PurchasePage({ state, analytics, t, locale, openModal, params }) {
      const [search, setSearch] = useState('');
      const [status, setStatus] = useState(params && params.status ? params.status : 'all');
      const orders = state.purchaseOrders || [];
      const kw = search.trim().toLowerCase();
      const rows = orders
        .filter((o) => status === 'all' || (status === 'receiving' ? ['ordered', 'partial'].includes(o.status) : o.status === status))
        .filter((o) => !kw || `${o.no} ${supplierName(state, o.supplierId)} ${o.note || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => b.createdAt - a.createdAt);
      const columns = [
        { key: 'no', label: t('purchase.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'supplier', label: t('purchase.col.supplier'), render: (o) => h('div', { className: 'is-cell-title' }, supplierName(state, o.supplierId)) },
        { key: 'expected', label: t('purchase.col.expected'), render: (o) => {
          const late = o.expectedDate < Date.now() && ['ordered', 'partial'].includes(o.status);
          return h('div', { className: 'is-inline-value' },
            h('span', null, formatDate(o.expectedDate, locale)),
            late ? h('span', { className: 'is-text-danger is-small' }, t('purchase.overdue')) : null);
        } },
        { key: 'amount', label: t('purchase.col.amount'), align: 'right', render: (o) => h('strong', null, formatMoney(purchaseOrderAmount(o), locale)) },
        { key: 'progress', label: t('purchase.col.progress'), render: (o) => {
          const pct = purchaseOrderProgress(o);
          return h('div', { className: 'is-progress-cell' },
            h(ProgressBar, { value: pct, tone: pct >= 100 ? 'success' : 'accent', label: o.no }),
            h('span', { className: 'is-cell-sub' }, `${round(pct, 0)}%`));
        } },
        { key: 'status', label: t('purchase.col.status'), render: (o) => h(PoStatusPill, { status: o.status, t }) },
        { key: 'action', label: '', align: 'right', width: '34px', render: (o) => h(Button, {
          variant: 'subtle', size: 'sm', icon: 'arrowRight', ariaLabel: t('common.details'), title: t('common.details'),
          onClick: (event) => { event.stopPropagation(); openModal({ type: 'purchaseDetail', id: o.id }); },
        }) },

      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('purchase.kpi.draft'), value: formatNumber(analytics.poCounts.draft || 0, locale), hint: t('purchase.kpi.draftHint'), icon: 'file', tone: 'warn' }),
          h(Kpi, { label: t('purchase.kpi.receiving'), value: formatNumber(analytics.pendingReceipts.length, locale), hint: t('purchase.kpi.receivingHint', { value: formatMoney(analytics.pendingReceiptValue, locale, true) }), icon: 'truck', tone: 'accent' }),
          h(Kpi, { label: t('purchase.kpi.monthIn'), value: formatMoney(analytics.purchaseInMonth, locale), hint: t('purchase.kpi.monthInHint'), icon: 'warehouse', tone: 'success' }),
          h(Kpi, { label: t('purchase.kpi.received'), value: formatNumber(analytics.poCounts.received || 0, locale), hint: t('purchase.kpi.receivedHint', { n: (analytics.poCounts.partial || 0) }), icon: 'checkCircle', tone: 'success' })),
        h('div', { className: 'is-toolbar' },
          h(SearchInput, { value: search, onChange: setSearch, placeholder: t('purchase.search'), clearAriaLabel: t('common.clearSearch') }),
          h('div', { className: 'is-toolbar-end' },
            h('select', { className: 'is-select', value: status, onChange: (event) => setStatus(event.target.value), 'aria-label': t('purchase.col.status') },
              h('option', { value: 'all' }, t('common.allStatus')),
              h('option', { value: 'receiving' }, t('purchase.kpi.receiving')),
              PO_STATUSES.map((s) => h('option', { key: s, value: s }, t(`poStatus.${s}`)))),
            h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'purchaseOrder' }) }, t('purchase.create')))),
        h('section', { className: 'is-table-card' },
          h(DataTable, {
            columns, rows, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'purchaseDetail', id: o.id }),
            emptyText: t('purchase.empty'), minWidth: 660, className: 'is-table-compact',
            footer: h(TableFoot, { shown: rows.length, total: orders.length, t }),
          })));
    }

    // =====================================================================
    // Inventory ledger & stock movements
    // =====================================================================
    function InventoryPage({ state, analytics, t, locale, openModal, params }) {
      const [tab, setTab] = useState('stock');
      const [search, setSearch] = useState('');
      const [category, setCategory] = useState('all');
      const [onlyLow, setOnlyLow] = useState(!!(params && params.onlyLow));
      const [moveItem, setMoveItem] = useState('all');
      const [moveType, setMoveType] = useState('all');
      const items = state.items || [];
      const kw = search.trim().toLowerCase();
      const stockRows = items
        .filter((it) => category === 'all' || it.category === category)
        .filter((it) => !onlyLow || stockStatus(it) !== 'ok')
        .filter((it) => !kw || `${it.code} ${it.name} ${it.spec || ''}`.toLowerCase().includes(kw))
        .sort((a, b) => a.code.localeCompare(b.code));
      const moves = (state.stockMoves || [])
        .filter((m) => moveItem === 'all' || m.itemId === moveItem)
        .filter((m) => moveType === 'all' || m.type === moveType)
        .slice(0, 120);
      const catOptions = [{ value: 'all', label: t('common.allCategory') }, ...ITEM_CATEGORIES.map((c) => ({ value: c, label: t(`itemCategory.${c}`) }))];
      const stockColumns = [
        { key: 'code', label: t('inventory.col.code'), render: (it) => h('div', null,
          h('div', { className: 'is-cell-title is-mono' }, it.code),
          h('div', { className: 'is-cell-sub' }, it.name + (it.spec ? ` · ${it.spec}` : ''))) },
        { key: 'category', label: t('inventory.col.category'), render: (it) => h(Badge, { tone: categoryTone(it.category) }, t(`itemCategory.${it.category}`)) },
        { key: 'stock', label: t('inventory.col.stock'), align: 'right', render: (it) => h('div', null,
          h('strong', null, formatNumber(it.stock, locale, 3)), h('span', { className: 'is-cell-sub' }, ` ${it.unit}`)) },
        { key: 'safety', label: t('inventory.col.safety'), align: 'right', render: (it) => formatNumber(it.safetyStock, locale, 2) },
        { key: 'status', label: t('inventory.col.status'), render: (it) => h(StockStatusPill, { item: it, t }) },
        { key: 'value', label: t('inventory.col.value'), align: 'right', render: (it) => h('div', null,
          h('strong', null, formatMoney(it.stock * it.avgCost, locale)),
          h('span', { className: 'is-cell-sub' }, `${t('inventory.col.avgCost')} ${formatMoney(it.avgCost, locale)}`)) },
        { key: 'action', label: '', align: 'right', width: '68px', render: (it) => h('div', { className: 'is-row-actions' },
          h(Button, { variant: 'subtle', size: 'sm', icon: 'activity', ariaLabel: t('inventory.moves'), title: t('inventory.moves'), onClick: (event) => { event.stopPropagation(); setTab('moves'); setMoveItem(it.id); setSearch(''); } }),
          h(Button, { variant: 'subtle', size: 'sm', icon: 'edit', ariaLabel: t('inventory.adjust'), title: t('inventory.adjust'), onClick: (event) => { event.stopPropagation(); openModal({ type: 'adjustStock', itemId: it.id }); } })) },
      ];
      const moveColumns = [
        { key: 'at', label: t('inventory.col.time'), render: (m) => formatDateTime(m.at, locale) },
        { key: 'item', label: t('inventory.col.item'), render: (m) => h('div', { className: 'is-cell-title' }, itemLabel(state, m.itemId)) },
        { key: 'type', label: t('inventory.col.type'), render: (m) => h(Badge, { tone: moveTone(m.type) }, t(`moveType.${m.type}`)) },
        { key: 'qty', label: t('inventory.col.qty'), align: 'right', render: (m) => h('strong', { className: m.qty >= 0 ? 'is-text-success' : 'is-text-warn' }, `${m.qty >= 0 ? '+' : ''}${formatNumber(m.qty, locale, 3)}`) },
        { key: 'balance', label: t('inventory.col.balance'), align: 'right', render: (m) => formatNumber(m.balanceAfter, locale, 3) },
        { key: 'amount', label: t('inventory.col.amount'), align: 'right', render: (m) => formatMoney(m.amount, locale) },
        { key: 'ref', label: t('inventory.col.ref'), render: (m) => h('div', null,
          h('div', { className: 'is-cell-title' }, m.note || m.refId || '—'),
          h('div', { className: 'is-cell-sub' }, formatDate(m.at, locale))) },
      ];
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('inventory.kpi.count'), value: formatNumber(items.length, locale), hint: t('inventory.kpi.countHint', { n: items.filter((it) => it.active !== false).length }), icon: 'warehouse', tone: 'accent' }),
          h(Kpi, { label: t('inventory.kpi.value'), value: formatMoney(analytics.inventoryValue, locale), hint: t('inventory.kpi.valueHint'), icon: 'cost', tone: 'accent' }),
          h(Kpi, { label: t('inventory.kpi.low'), value: formatNumber(analytics.lowStockItems.length, locale), hint: t('inventory.kpi.lowHint', { n: analytics.outItems.length }), icon: 'alert', tone: analytics.lowStockItems.length ? 'warn' : 'success' }),
          h(Kpi, { label: t('inventory.kpi.monthIn'), value: formatMoney(analytics.purchaseInMonth, locale), hint: t('inventory.kpi.monthInHint'), icon: 'inbound', tone: 'success' })),
        h('div', { className: 'is-toolbar' },
          h(Segmented, {
            value: tab, onChange: setTab, ariaLabel: t('inventory.tab.label'),
            options: [{ value: 'stock', label: t('inventory.tab.stock'), count: items.length }, { value: 'moves', label: t('inventory.tab.moves'), count: state.stockMoves ? state.stockMoves.length : 0 }],
          }),
          h('div', { className: 'is-toolbar-end' }, h(Button, { variant: 'ghost', size: 'sm', icon: 'rotate', onClick: () => openModal({ type: 'adjustStock' }) }, t('inventory.adjust')))),
        tab === 'stock'
          ? h(React.Fragment, null,
            h('div', { className: 'is-toolbar' },
              h(SearchInput, { value: search, onChange: setSearch, placeholder: t('inventory.search'), clearAriaLabel: t('common.clearSearch') }),
              h('div', { className: 'is-toolbar-end' },
                h('select', { className: 'is-select', value: category, onChange: (event) => setCategory(event.target.value), 'aria-label': t('inventory.col.category') },
                  catOptions.map((o) => h('option', { key: o.value, value: o.value }, o.label))),
                h(Button, {
                  variant: onlyLow ? 'primary' : 'secondary', size: 'sm', icon: 'alert', onClick: () => setOnlyLow((v) => !v),
                }, t('inventory.onlyLow', { n: analytics.lowStockItems.length + analytics.outItems.filter((it) => !analytics.lowStockItems.includes(it)).length })))),
            h('section', { className: 'is-table-card' },
              h(DataTable, {
                columns: stockColumns, rows: stockRows, rowKey: (it) => it.id, emptyText: t('inventory.emptyStock'), minWidth: 640, className: 'is-table-compact',
                footer: h(TableFoot, { shown: stockRows.length, total: items.length, t }),
              })))
          : h(React.Fragment, null,
            h('div', { className: 'is-toolbar' },
              h('select', { className: 'is-select', value: moveItem, onChange: (event) => setMoveItem(event.target.value), 'aria-label': t('inventory.col.item') },
                h('option', { value: 'all' }, t('inventory.allItems')),
                items.map((it) => h('option', { key: it.id, value: it.id }, `${it.code} · ${it.name}`))),
              h('select', { className: 'is-select', value: moveType, onChange: (event) => setMoveType(event.target.value), 'aria-label': t('inventory.col.type') },
                h('option', { value: 'all' }, t('common.allType')),
                MOVE_TYPES.map((type) => h('option', { key: type, value: type }, t(`moveType.${type}`)))),
              h('div', { className: 'is-toolbar-end' },
                h(Button, { variant: 'ghost', size: 'sm', icon: 'x', onClick: () => { setMoveItem('all'); setMoveType('all'); } }, t('inventory.clearFilter')))),
            h('section', { className: 'is-table-card' },
              h(DataTable, { columns: moveColumns, rows: moves, rowKey: (m) => m.id, emptyText: t('inventory.emptyMoves'), minWidth: 760, className: 'is-table-compact' }))));
    }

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

    // =====================================================================
    // Cost accounting
    // =====================================================================
    function CostPage({ state, analytics, t, locale, openModal }) {
      const production = (state.productionOrders || []).filter((o) => o.status !== 'cancelled').sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      const shipmentByOrder = new Map();
      for (const shipment of state.shipments || []) {
        const prev = shipmentByOrder.get(shipment.salesOrderId) || { revenue: 0, cogs: 0, shipments: 0 };
        prev.revenue += shipment.revenue || 0; prev.cogs += shipment.cogs || 0; prev.shipments += 1;
        shipmentByOrder.set(shipment.salesOrderId, prev);
      }
      const salesRows = (state.salesOrders || [])
        .filter((o) => shipmentByOrder.has(o.id))
        .sort((a, b) => b.orderDate - a.orderDate);
      const prodColumns = [
        { key: 'no', label: t('cost.col.no'), render: (o) => h('div', null,
          h('div', { className: 'is-mono is-cell-title' }, o.no),
          h('div', { className: 'is-cell-sub' }, h(MoStatusPill, { status: o.status, t }))) },
        { key: 'product', label: t('cost.col.product'), render: (o) => { const p = findItem(state, o.productId); return h('div', null, h('div', { className: 'is-cell-title' }, p ? p.name : o.productId), h('div', { className: 'is-cell-sub' }, p ? p.code : '')); } },
        { key: 'qty', label: t('cost.col.qty'), align: 'right', render: (o) => `${formatNumber(o.qty, locale, 2)} / ${formatNumber(o.goodQty || 0, locale, 2)}` },
        { key: 'material', label: t('cost.col.material'), align: 'right', render: (o) => formatMoney(o.materialCost || 0, locale) },
        { key: 'labor', label: t('cost.col.labor'), align: 'right', render: (o) => formatMoney(o.laborCost || 0, locale) },
        { key: 'overhead', label: t('cost.col.overhead'), align: 'right', render: (o) => formatMoney(o.overheadCost || 0, locale) },
        { key: 'total', label: t('cost.col.total'), align: 'right', render: (o) => h('strong', null, formatMoney(o.totalCost || 0, locale)) },
        { key: 'unit', label: t('cost.col.unit'), align: 'right', render: (o) => (o.unitCost ? formatMoney(o.unitCost, locale) : '—') },
      ];
      const salesColumns = [
        { key: 'no', label: t('cost.col.no'), render: (o) => h('span', { className: 'is-mono' }, o.no) },
        { key: 'customer', label: t('cost.col.customer'), render: (o) => customerName(state, o.customerId) },
        { key: 'revenue', label: t('cost.col.revenue'), align: 'right', render: (o) => formatMoney((shipmentByOrder.get(o.id) || {}).revenue || 0, locale) },
        { key: 'cogs', label: t('cost.col.cogs'), align: 'right', render: (o) => formatMoney((shipmentByOrder.get(o.id) || {}).cogs || 0, locale) },
        { key: 'profit', label: t('cost.col.profit'), align: 'right', render: (o) => {
          const row = shipmentByOrder.get(o.id) || { revenue: 0, cogs: 0 };
          const profit = row.revenue - row.cogs;
          return h('strong', { className: profit >= 0 ? 'is-text-success' : 'is-text-danger' }, formatMoney(profit, locale));
        } },
        { key: 'margin', label: t('cost.col.margin'), align: 'right', render: (o) => {
          const row = shipmentByOrder.get(o.id) || { revenue: 0, cogs: 0 };
          return row.revenue > 0 ? formatPct(((row.revenue - row.cogs) / row.revenue) * 100) : '—';
        } },
      ];
      const rate = state.settings ? state.settings.overheadRate : 0;
      const laborRate = state.settings ? state.settings.defaultLaborRate : 0;
      return h('div', { className: 'is-stack' },
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('cost.kpi.inventory'), value: formatMoney(analytics.inventoryValue, locale), hint: t('cost.kpi.inventoryHint'), icon: 'warehouse', tone: 'accent' }),
          h(Kpi, { label: t('cost.kpi.wip'), value: formatMoney(analytics.wipCost, locale), hint: t('cost.kpi.wipHint', { n: analytics.wipOrders.length }), icon: 'production', tone: 'warn' }),
          h(Kpi, { label: t('cost.kpi.completed'), value: formatMoney(analytics.completedValue, locale), hint: t('cost.kpi.completedHint', { n: formatNumber(analytics.completedQty, locale, 2) }), icon: 'checkCircle', tone: 'success' }),
          h(Kpi, { label: t('cost.kpi.cogs'), value: formatMoney(analytics.cogs, locale), hint: t('cost.kpi.cogsHint'), icon: 'sales', tone: 'accent' })),
        h('section', { className: 'is-kpis' },
          h(Kpi, { label: t('cost.kpi.revenue'), value: formatMoney(analytics.revenue, locale), hint: t('cost.kpi.revenueHint'), icon: 'cost', tone: 'accent' }),
          h(Kpi, { label: t('cost.kpi.profit'), value: formatMoney(analytics.profit, locale), hint: t('cost.kpi.profitHint'), icon: 'chart', tone: analytics.profit >= 0 ? 'success' : 'danger' }),
          h(Kpi, { label: t('cost.kpi.margin'), value: formatPct(analytics.marginPct), hint: t('cost.kpi.marginHint'), icon: 'spark', tone: 'success' }),
          h(Kpi, { label: t('cost.kpi.scrap'), value: formatNumber(analytics.scrapMonth, locale, 2), hint: t('cost.kpi.scrapHint'), icon: 'alert', tone: analytics.scrapMonth > 0 ? 'warn' : 'success' })),
        h('div', { className: 'is-note-box is-note-wide' },
          h(Icon, { name: 'shield', size: 16 }),
          h('div', { className: 'is-flex-grow' },
            h('div', null, t('cost.method', { rate: formatNumber(rate, locale, 2), labor: formatNumber(laborRate, locale) })),
            h('div', { className: 'is-muted-note' }, t('cost.methodHint'))),
          h(Button, { variant: 'secondary', size: 'sm', icon: 'edit', onClick: () => openModal({ type: 'settings' }) }, t('cost.settings'))),
        h('section', { className: 'is-card' },
          h('div', { className: 'is-card-head' },
            h('div', { className: 'is-card-titles' },
              h('h3', { className: 'is-card-title' }, t('cost.prodTitle')),
              h('p', { className: 'is-card-subtitle' }, t('cost.prodSub')))),
          h('div', { className: 'is-card-body is-card-body-flush' },
            h('div', { className: 'is-table-wrap' },
              h(DataTable, { columns: prodColumns, rows: production, rowKey: (o) => o.id, onRowClick: (o) => openModal({ type: 'productionDetail', id: o.id }), emptyText: t('cost.emptyProd'), minWidth: 700, className: 'is-table-compact' })))),
        h('section', { className: 'is-card' },
          h('div', { className: 'is-card-head' },
            h('div', { className: 'is-card-titles' },
              h('h3', { className: 'is-card-title' }, t('cost.salesTitle')),
              h('p', { className: 'is-card-subtitle' }, t('cost.salesSub')))),
          h('div', { className: 'is-card-body is-card-body-flush' },
            h('div', { className: 'is-table-wrap' },
              h(DataTable, { columns: salesColumns, rows: salesRows, rowKey: (o) => o.id, emptyText: t('cost.emptySales'), minWidth: 620, className: 'is-table-compact' })))));
    }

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

    // =====================================================================
    // Detail drawers (sales, production, purchase, equipment)
    // =====================================================================
    function DrawerSection({ title, children, action }) {
      return h('div', { className: 'is-drawer-section' },
        h('div', { className: 'is-section-title' }, h('span', null, title), action ? h('span', { className: 'is-section-action' }, action) : null),
        children);
    }
    function Metric({ label, value, tone }) {
      return h('div', { className: 'is-metric' },
        h('span', { className: 'is-metric-label' }, label),
        h('strong', { className: `is-metric-value ${tone ? `is-text-${tone}` : ''}`.trim() }, value));
    }

    function SalesDrawer({ state, t, locale, order, onClose, onConfirm, openModal }) {
      const linked = (state.productionOrders || []).filter((mo) => mo.salesOrderId === order.id);
      const shipments = (state.shipments || []).filter((s) => s.salesOrderId === order.id).sort((a, b) => b.at - a.at);
      const cancellable = ['draft', 'confirmed'].includes(order.status) && !linked.some((mo) => mo.status !== 'cancelled') && !(order.lines || []).some((l) => (l.deliveredQty || 0) > 0);
      const shipable = ['confirmed', 'in_production'].includes(order.status) && (order.lines || []).some((l) => (l.qty - (l.deliveredQty || 0)) > 0);
      const lineColumns = [
        { key: 'item', label: t('form.item'), render: (l) => { const item = findItem(state, l.itemId); return h('div', null, h('div', { className: 'is-cell-title' }, item ? item.name : l.itemId), h('div', { className: 'is-cell-sub' }, `${item ? item.code : ''}${item && item.source === 'make' ? ` · ${t('itemSource.make')}` : ''}`)); } },
        { key: 'qty', label: t('sales.col.qty'), align: 'right', render: (l) => formatNumber(l.qty, locale, 2) },
        { key: 'price', label: t('sales.col.price'), align: 'right', render: (l) => formatMoney(l.price, locale) },
        { key: 'amount', label: t('sales.col.amount'), align: 'right', render: (l) => h('strong', null, formatMoney(l.qty * l.price, locale)) },
        { key: 'delivered', label: t('sales.col.delivered'), align: 'right', render: (l) => `${formatNumber(l.deliveredQty || 0, locale, 2)} / ${formatNumber(l.qty, locale, 2)}` },
        { key: 'action', label: '', align: 'right', render: (l) => {
          const remaining = l.qty - (l.deliveredQty || 0) - activeLinkedQty(state, order.id, l.id);
          if (!['confirmed', 'in_production'].includes(order.status) || remaining <= 0) return null;
          return h(Button, { variant: 'subtle', size: 'sm', icon: 'production', onClick: () => openModal({ type: 'planFromSales', orderId: order.id, lineId: l.id }) }, t('sales.drawer.plan'));
        } },
      ];
      return h(Drawer, {
        title: order.no, subtitle: `${customerName(state, order.customerId)} · ${t('sales.drawer.since', { date: formatDate(order.orderDate, locale) })}`,
        icon: 'sales', onClose, closeLabel: t('common.close'),
        footer: h(React.Fragment, null,
          order.status === 'draft' ? h(Button, { variant: 'primary', icon: 'check', onClick: () => onConfirm(order.id) }, t('sales.drawer.confirm')) : null,
          shipable ? h(Button, { variant: 'primary', icon: 'truck', onClick: () => openModal({ type: 'ship', orderId: order.id }) }, t('sales.drawer.ship')) : null,
          cancellable ? h(Button, { variant: 'ghost', icon: 'x', onClick: () => openModal({ type: 'cancelSO', id: order.id }) }, t('sales.drawer.cancel')) : null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.close'))),
      },
      h('div', { className: 'is-drawer-summary is-drawer-summary-row' },
        h(SoStatusPill, { status: order.status, t }),
        h('div', { className: 'is-metric-grid is-metric-grid-4' },
          h(Metric, { label: t('sales.col.amount'), value: formatMoney(salesOrderAmount(order), locale) }),
          h(Metric, { label: t('sales.col.delivery'), value: formatDate(order.deliveryDate, locale) }),
          h(Metric, { label: t('sales.col.delivered'), value: formatPct(salesOrderFulfilled(order)) }),
          h(Metric, { label: t('sales.drawer.remaining'), value: formatNumber((order.lines || []).reduce((sum, l) => sum + (l.qty - (l.deliveredQty || 0)), 0), locale, 2) }))),
      order.note ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'file', size: 15 }), h('span', null, order.note)) : null,
      h(DrawerSection, { title: t('sales.drawer.lines') },
        h('div', { className: 'is-table-wrap' }, h(DataTable, { columns: lineColumns, rows: order.lines || [], rowKey: (l) => l.id, minWidth: 560 }))),
      h(DrawerSection, { title: t('sales.drawer.production') },
        linked.length
          ? h('div', { className: 'is-list' }, linked.map((mo) => {
            const product = findItem(state, mo.productId);
            return h('button', { key: mo.id, type: 'button', className: 'is-list-row', onClick: () => openModal({ type: 'productionDetail', id: mo.id }) },
              h('div', { className: 'is-list-main' },
                h('div', { className: 'is-list-title' }, `${mo.no}${product ? ` · ${product.name}` : ''}`),
                h('div', { className: 'is-list-sub' }, t('sales.drawer.planMeta', { qty: mo.qty, due: formatDate(mo.dueDate, locale) }))),
              h(MoStatusPill, { status: mo.status, t }));
          }))
          : h('div', { className: 'is-muted-note' }, t('sales.drawer.noProduction'))),
      h(DrawerSection, { title: t('sales.drawer.shipments') },
        shipments.length
          ? h('div', { className: 'is-list' }, shipments.map((sh) => h('div', { key: sh.id, className: 'is-list-row is-list-static' },
            h('div', { className: 'is-list-main' },
              h('div', { className: 'is-list-title' }, `${sh.no} · ${formatDateTime(sh.at, locale)}`),
              h('div', { className: 'is-list-sub' }, t('sales.drawer.shipMeta', { revenue: formatMoney(sh.revenue, locale), cogs: formatMoney(sh.cogs, locale) }))),
            h(Badge, { tone: 'success' }, t('sales.drawer.shipped')))))
          : h('div', { className: 'is-muted-note' }, t('sales.drawer.noShipments'))));
    }

    function ProductionDrawer({ state, t, locale, order, onClose, onRelease, onStart, openModal, navigate }) {
      const product = findItem(state, order.productId);
      const salesOrder = order.salesOrderId ? findIn(state.salesOrders, order.salesOrderId) : null;
      const pendingQc = (state.inspections || []).find((i) => i.type === 'FQC' && i.refId === order.id && i.status === 'pending');
      const shortages = computeShortage(state, order);
      const reqRows = (order.requirements || []).map((req) => {
        const item = findItem(state, req.itemId);
        return { id: req.itemId, item, need: req.qty, stock: item ? item.stock : 0 };
      });
      const reqColumns = [
        { key: 'item', label: t('form.item'), render: (r) => h('div', null,
          h('div', { className: 'is-cell-title' }, r.item ? r.item.name : r.id),
          h('div', { className: 'is-cell-sub' }, r.item ? r.item.code : '')) },
        { key: 'need', label: t('production.drawer.need'), align: 'right', render: (r) => `${formatNumber(r.need, locale, 3)} ${r.item ? r.item.unit : ''}` },
        { key: 'stock', label: t('production.drawer.stock'), align: 'right', render: (r) => (order.issued ? h(Badge, { tone: 'success' }, t('production.drawer.issued')) : h('span', { className: r.stock + EPS < r.need ? 'is-text-danger' : '' }, formatNumber(r.stock, locale, 3))) },
      ];
      const repColumns = [
        { key: 'at', label: t('production.drawer.time'), render: (r) => formatDateTime(r.at, locale) },
        { key: 'op', label: t('production.drawer.operation'), render: (r) => r.operationName || t('report.noOperation') },
        { key: 'qty', label: t('production.drawer.reportQty'), align: 'right', render: (r) => formatNumber(r.qty, locale, 2) },
        { key: 'scrap', label: t('report.scrapQty'), align: 'right', render: (r) => formatNumber(r.scrapQty || 0, locale, 2) },
        { key: 'hours', label: t('report.hours'), align: 'right', render: (r) => formatNumber(r.hours, locale, 2) },
        { key: 'labor', label: t('production.drawer.labor'), align: 'right', render: (r) => formatMoney(r.laborCost || 0, locale) },
        { key: 'worker', label: t('report.worker'), render: (r) => r.worker || '—' },
      ];
      const footer = h(React.Fragment, null,
        order.status === 'planned' ? h(Button, { variant: 'primary', icon: 'flag', onClick: () => onRelease(order.id) }, t('production.drawer.release')) : null,
        order.status === 'released' ? h(Button, { variant: 'primary', icon: 'play', onClick: () => onStart(order.id) }, t('production.drawer.start')) : null,
        order.status === 'in_progress' ? h(Button, { variant: 'primary', icon: 'plus', onClick: () => openModal({ type: 'report', id: order.id }) }, t('production.drawer.report')) : null,
        order.status === 'in_progress' && (order.goodQty || 0) > 0 ? h(Button, { variant: 'primary', icon: 'check', onClick: () => openModal({ type: 'finishMO', id: order.id }) }, t('production.drawer.finish')) : null,
        order.status === 'in_progress' && (order.goodQty || 0) <= 0 && (order.scrapQty || 0) > 0 ? h(Button, { variant: 'primary', icon: 'x', onClick: () => openModal({ type: 'scrapClose', id: order.id }) }, t('production.drawer.scrapClose')) : null,
        order.status === 'pending_qc' && pendingQc ? h(Button, { variant: 'primary', icon: 'quality', onClick: () => openModal({ type: 'inspect', id: pendingQc.id }) }, t('production.drawer.inspect')) : null,
        order.status === 'pending_qc' ? h(Button, { variant: 'subtle', icon: 'quality', onClick: () => { onClose(); navigate('quality'); } }, t('production.drawer.goQuality')) : null,
        order.status === 'completed' && salesOrder && !['completed', 'cancelled'].includes(salesOrder.status) && (salesOrder.lines || []).some((l) => (l.qty - (l.deliveredQty || 0)) > EPS) ? h(Button, { variant: 'primary', icon: 'truck', onClick: () => openModal({ type: 'salesDetail', id: salesOrder.id }) }, t('production.drawer.ship')) : null,
        ['planned', 'released'].includes(order.status) ? h(Button, { variant: 'ghost', icon: 'x', onClick: () => openModal({ type: 'cancelMO', id: order.id }) }, t('production.drawer.cancel')) : null,
        h(Button, { variant: 'secondary', onClick: onClose }, t('common.close')));
      return h(Drawer, {
        title: order.no, subtitle: `${product ? `${product.code} · ${product.name}` : order.productId}`, icon: 'production',
        onClose, closeLabel: t('common.close'), footer,
      },
      h('div', { className: 'is-drawer-summary is-drawer-summary-row' },
        h(MoStatusPill, { status: order.status, t }),
        h('div', { className: 'is-metric-grid is-metric-grid-4' },
          h(Metric, { label: t('production.drawer.planQty'), value: formatNumber(order.qty, locale, 2) }),
          h(Metric, { label: t('production.drawer.due'), value: formatDate(order.dueDate, locale) }),
          h(Metric, { label: t('production.drawer.good'), value: formatNumber(order.goodQty || 0, locale, 2) }),
          h(Metric, { label: t('production.drawer.scrap'), value: formatNumber(order.scrapQty || 0, locale, 2), tone: (order.scrapQty || 0) > 0 ? 'danger' : undefined }))),
      h('div', { className: 'is-progress-line' }, h(ProgressBar, { value: productionProgress(order), tone: order.status === 'completed' ? 'success' : 'accent', label: order.no })),
      salesOrder ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'sales', size: 15 }),
        h('span', null, t('production.drawer.fromOrder', { no: salesOrder.no, customer: customerName(state, salesOrder.customerId) }))) : null,
      order.note ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'file', size: 15 }), h('span', null, order.note)) : null,
      shortages.length ? h('div', { className: 'is-alert-box is-alert-danger', role: 'note' }, h(Icon, { name: 'alert', size: 16 }),
        h('span', null, t('production.drawer.shortage', { items: shortages.map((s) => `${itemLabel(state, s.itemId)} × ${formatNumber(s.short, locale, 2)}`).join('、') }))) : null,
      h(DrawerSection, { title: t('production.drawer.costs') },
        h('div', { className: 'is-metric-grid is-metric-grid-5' },
          h(Metric, { label: t('cost.col.material'), value: formatMoney(order.materialCost || 0, locale) }),
          h(Metric, { label: t('cost.col.labor'), value: formatMoney(order.laborCost || 0, locale) }),
          h(Metric, { label: t('cost.col.overhead'), value: formatMoney(order.overheadCost || 0, locale) }),
          h(Metric, { label: t('cost.col.total'), value: formatMoney(order.totalCost || 0, locale), tone: 'accent' }),
          h(Metric, { label: t('cost.col.unit'), value: order.unitCost ? formatMoney(order.unitCost, locale) : (order.status === 'completed' && order.goodQty > 0 ? formatMoney(order.totalCost / order.goodQty, locale) : '—') }))),
      h(DrawerSection, { title: t('production.drawer.requirements'), action: order.issued ? h(Badge, { tone: 'success' }, t('production.drawer.issued')) : null },
        h('div', { className: 'is-table-wrap' }, h(DataTable, { columns: reqColumns, rows: reqRows, rowKey: (r) => r.id, minWidth: 340 }))),
      h(DrawerSection, { title: t('production.drawer.reports') },
        (order.reports || []).length
          ? h('div', { className: 'is-table-wrap' }, h(DataTable, { columns: repColumns, rows: [...(order.reports || [])].sort((a, b) => b.at - a.at), rowKey: (r) => r.id, minWidth: 560 }))
          : h('div', { className: 'is-muted-note' }, t('production.drawer.noReports'))));
    }

    function PurchaseDrawer({ state, t, locale, order, onClose, onSubmitOrder, openModal }) {
      const linkedQc = (state.inspections || []).filter((i) => i.refType === 'purchase' && i.refId === order.id).sort((a, b) => b.createdAt - a.createdAt);
      const canCancel = ['draft', 'ordered'].includes(order.status) && !(order.lines || []).some((l) => (l.receivedQty || 0) > 0);
      const columns = [
        { key: 'item', label: t('form.item'), render: (l) => { const item = findItem(state, l.itemId); return h('div', null, h('div', { className: 'is-cell-title' }, item ? item.name : l.itemId), h('div', { className: 'is-cell-sub' }, item ? `${item.code} · ${item.unit}` : '')); } },
        { key: 'qty', label: t('purchase.col.qty'), align: 'right', render: (l) => formatNumber(l.qty, locale, 2) },
        { key: 'price', label: t('purchase.col.price'), align: 'right', render: (l) => formatMoney(l.price, locale) },
        { key: 'amount', label: t('purchase.col.amount'), align: 'right', render: (l) => h('strong', null, formatMoney(l.qty * l.price, locale)) },
        { key: 'received', label: t('purchase.drawer.received'), align: 'right', render: (l) => `${formatNumber(l.receivedQty || 0, locale, 2)} / ${formatNumber(l.qty, locale, 2)}` },
      ];
      return h(Drawer, {
        title: order.no, subtitle: supplierName(state, order.supplierId), icon: 'purchase', onClose, closeLabel: t('common.close'),
        footer: h(React.Fragment, null,
          order.status === 'draft' ? h(Button, { variant: 'primary', icon: 'check', onClick: () => onSubmitOrder(order.id) }, t('purchase.drawer.submit')) : null,
          ['ordered', 'partial'].includes(order.status) ? h(Button, { variant: 'primary', icon: 'inbound', onClick: () => openModal({ type: 'receive', orderId: order.id }) }, t('purchase.drawer.receive')) : null,
          canCancel ? h(Button, { variant: 'ghost', icon: 'x', onClick: () => openModal({ type: 'cancelPO', id: order.id }) }, t('purchase.drawer.cancel')) : null,
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.close'))),
      },
      h('div', { className: 'is-drawer-summary is-drawer-summary-row' },
        h(PoStatusPill, { status: order.status, t }),
        h('div', { className: 'is-metric-grid is-metric-grid-4' },
          h(Metric, { label: t('purchase.col.amount'), value: formatMoney(purchaseOrderAmount(order), locale) }),
          h(Metric, { label: t('purchase.col.expected'), value: formatDate(order.expectedDate, locale) }),
          h(Metric, { label: t('purchase.col.progress'), value: formatPct(purchaseOrderProgress(order)) }),
          h(Metric, { label: t('purchase.drawer.pending'), value: formatNumber((order.lines || []).reduce((sum, l) => sum + (l.qty - (l.receivedQty || 0)), 0), locale, 2) }))),
      order.note ? h('div', { className: 'is-note-box' }, h(Icon, { name: 'file', size: 15 }), h('span', null, order.note)) : null,
      h(DrawerSection, { title: t('purchase.drawer.lines') },
        h('div', { className: 'is-table-wrap' }, h(DataTable, { columns, rows: order.lines || [], rowKey: (l) => l.id, minWidth: 520 }))),
      h(DrawerSection, { title: t('purchase.drawer.inspections') },
        linkedQc.length
          ? h('div', { className: 'is-list' }, linkedQc.map((insp) => h('div', { key: insp.id, className: 'is-list-row is-list-static' },
            h('div', { className: 'is-list-main' },
              h('div', { className: 'is-list-title' }, `${insp.no} · ${itemLabel(state, insp.itemId)}`),
              h('div', { className: 'is-list-sub' }, t('purchase.drawer.qcMeta', { qty: formatNumber(insp.qty, locale, 2), date: formatDateTime(insp.createdAt, locale) }))),
            insp.status === 'pending'
              ? h(Button, { variant: 'primary', size: 'sm', onClick: () => openModal({ type: 'inspect', id: insp.id }) }, t('quality.inspect'))
              : h(QcStatusPill, { status: insp.status, t }))))
          : h('div', { className: 'is-muted-note' }, t('purchase.drawer.noInspections'))));
    }

    function AssetDrawer({ state, t, locale, asset, analysis, onClose, openModal }) {
      const sensors = analyticsSensorsFor(state, asset.id);
      const orders = (state.maintenance || []).filter((o) => o.assetId === asset.id).sort((a, b) => (b.reportedAt || 0) - (a.reportedAt || 0));
      const tone = analysis ? riskTone(analysis.risk) : 'neutral';
      return h(Drawer, {
        title: asset.name, subtitle: `${asset.id} · ${t(`assetCategory.${asset.category}`)} · ${asset.location || '—'}`, icon: 'cpu',
        onClose, closeLabel: t('common.close'),
        footer: h(React.Fragment, null,
          h(Button, { variant: 'secondary', icon: 'pulse', onClick: () => openModal({ type: 'collect', assetId: asset.id }) }, t('equipment.collect')),
          h(Button, { variant: 'primary', icon: 'wrench', onClick: () => openModal({ type: 'maintOrder', assetId: asset.id }) }, t('equipment.createMaint')),
          h(Button, { variant: 'secondary', onClick: onClose }, t('common.close'))),
      },
      analysis ? h(React.Fragment, null,
        h('div', { className: 'is-drawer-summary' },
          h(HealthRing, { value: analysis.health, size: 72, stroke: 6, tone, label: `${t('equipment.health')} ${analysis.health}` }),
          h('div', { className: 'is-drawer-summary-copy' },
            h('div', { className: 'is-inline-badges' }, h(RiskPill, { risk: analysis.risk, t }), h(AssetStatusPill, { status: asset.status, t })),
            h('div', { className: 'is-drawer-failure' }, analysis.failureMode),
            h('div', { className: 'is-drawer-rul' }, `${t('equipment.rul')} · ${rulText(analysis, t)} · ${t('equipment.confidence')} ${analysis.confidence}%`),
            h('div', { className: 'is-drawer-sub' }, analysis.latestAt ? t('equipment.latestSample', { time: formatDateTime(analysis.latestAt, locale) }) : t('equipment.noSensors')))),
        h('div', { className: `is-alert-box is-alert-${tone}`, role: 'note' },
          h(Icon, { name: analysis.risk === 'low' ? 'checkCircle' : 'alert', size: 17 }),
          h('span', null, t(`equipment.alert${analysis.risk === 'high' ? 'High' : analysis.risk === 'medium' ? 'Medium' : 'Low'}`))),
        h(DrawerSection, { title: t('equipment.contributions') },
          h('div', { className: 'is-contrib-list' }, analysis.contributions.map((item) => {
            const itemTone = item.value >= item.alarm ? 'danger' : item.value >= item.warn ? 'warn' : 'success';
            const width = clamp((Math.max(0, item.severity) / 1.3) * 100, 0, 100);
            return h('div', { key: item.type, className: 'is-contrib' },
              h('div', { className: 'is-contrib-top' },
                h('span', { className: 'is-contrib-name' }, t(`sensor.${item.type}`)),
                h('span', { className: `is-contrib-value is-text-${itemTone}` }, `${item.value} ${item.unit}`)),
              h('div', { className: 'is-contrib-bar' }, h('span', { className: `is-text-${itemTone}`, style: { width: `${width}%` } })),
              h('div', { className: 'is-contrib-meta' },
                h('span', null, t('equipment.threshold', { warn: item.warn, alarm: item.alarm, unit: item.unit })),
                h('span', null, t('equipment.contributionValue', { n: Math.round(item.cost) }))));
          }))),
        h(DrawerSection, { title: t('equipment.trends') },
          h('div', { className: 'is-sensor-chart-grid' }, sensors.map((sensor) => {
            const value = latestReading(sensor);
            const itemTone = value >= sensor.alarm ? 'danger' : value >= sensor.warn ? 'warn' : 'success';
            return h('div', { key: sensor.id, className: 'is-sensor-chart' },
              h('div', { className: 'is-sensor-chart-head' },
                h('span', null, t(`sensor.${sensor.type}`)),
                h('strong', { className: `is-text-${itemTone}` }, `${value} ${sensor.unit}`)),
              h(Sparkline, { sensor, height: 52, tone: itemTone }),
              h('div', { className: 'is-sensor-chart-foot' }, h('span', null, t('equipment.threshold', { warn: sensor.warn, alarm: sensor.alarm, unit: sensor.unit }))));
          })))) : null,
      h(DrawerSection, { title: t('equipment.drawer.info') },
        h('div', { className: 'is-info-grid' },
          h('dl', { className: 'is-info-item' }, h('dt', null, t('equipment.col.location')), h('dd', null, asset.location || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.model')), h('dd', null, asset.model || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.owner')), h('dd', null, asset.owner || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.criticality')), h('dd', null, asset.criticality || '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.purchaseDate')), h('dd', null, asset.purchaseDate ? formatDate(asset.purchaseDate, locale) : '—')),
          h('dl', { className: 'is-info-item' }, h('dt', null, t('assetForm.warranty')), h('dd', null, asset.warrantyUntil ? formatDate(asset.warrantyUntil, locale) : '—')))),
      h(DrawerSection, { title: t('equipment.drawer.orders') },
        orders.length
          ? h('div', { className: 'is-list' }, orders.map((o) => h('div', { key: o.id, className: 'is-list-row is-list-static' },
            h('div', { className: 'is-list-main' },
              h('div', { className: 'is-list-title' }, `${o.no} · ${o.title}`),
              h('div', { className: 'is-list-sub' }, `${t(`maintType.${o.type}`)} · ${formatDateTime(o.reportedAt, locale)}`)),
            h(MaintStatusPill, { status: o.status, t }))))
          : h('div', { className: 'is-muted-note' }, t('equipment.drawer.noOrders'))));
    }
    function analyticsSensorsFor(state, assetId) {
      return (state.sensors || []).filter((s) => s.assetId === assetId);
    }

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

    return {
      inject: ['slots', 'locale'],
      apply,
      App,
      CSS_TEXT,
      DICTS,
      __test: {
        seedState, emptyState, normalizeState, importSummary, exportableState, computeAnalytics,
        createItem, updateItem, setItemActive, createCustomer, createSupplier, createWorkCenter,
        saveBom, getActiveBom, bomUnitMaterialCost,
        createSalesOrder, confirmSalesOrder, cancelSalesOrder, shipSalesOrder, createProductionFromSales,
        createPurchaseOrder, submitPurchaseOrder, cancelPurchaseOrder, receivePurchaseOrder,
        createProductionOrder, releaseProductionOrder, startProduction, reportProduction, finishProduction, cancelProductionOrder,
        computeShortage, requirementsForBom, repriceProduction, productionProgress,
        createInspection, inspectOrder, adjustStock,
        makeSensors, analyzeAsset, createAsset, createMaintenanceOrder, transitionMaintenance, collectReadings,
        latestReading, activityText, formatMoney, formatDate, dateKey, parseDateInput, stockStatus,
        salesOrderAmount, purchaseOrderAmount,
      },
    };
  },
});

