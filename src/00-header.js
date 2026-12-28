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
    const CSS_TEXT = /*__STYLES__*/'';
    const DICTS = /*__DICTS__*/{ zh: {}, en: {} };
