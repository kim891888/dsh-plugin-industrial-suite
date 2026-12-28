/**
 * Standalone boot for the industrial suite.
 *
 * Reuses the exact same client bundle as the DSH plugin. The bundle registers
 * itself with the DSH module loader; here a tiny shim captures that factory
 * and mounts the App with React UMD. Language: ?lang=zh|en (defaults to the
 * browser language). All data stays in this browser's localStorage.
 */
(function () {
  'use strict';
  var root = document.getElementById('app');
  var definition = window.__SUITE_DEFINITION__;
  if (!definition || !window.React || !window.ReactDOM) {
    root.innerHTML = '<div class="suite-boot-error">The suite bundle or React runtime failed to load. Serve this folder over HTTP and reload the page.</div>';
    return;
  }
  var mod = definition.factory(function (name) {
    if (name === 'react') return window.React;
    throw new Error('Unsupported module: ' + name);
  });
  var params = new URLSearchParams(window.location.search);
  var lang = params.get('lang');
  if (lang !== 'zh' && lang !== 'en') {
    lang = (navigator.language || 'zh').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'en';
  }
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = lang === 'zh' ? '新精英工业企业全流程管理' : 'NewTalentX Industrial Enterprise Suite';
  var dictionaries = mod.DICTS || { zh: {}, en: {} };
  var dict = dictionaries[lang] || {};
  var fallback = dictionaries.zh || {};
  function t(key, values) {
    var text = dict[key];
    if (text === undefined) text = fallback[key];
    if (text === undefined) text = key;
    if (values) {
      text = String(text).replace(/\{(\w+)\}/g, function (match, name) {
        return Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match;
      });
    }
    return text;
  }
  var style = document.createElement('style');
  style.dataset.plugin = 'dsh-plugin-industrial-suite';
  style.textContent = mod.CSS_TEXT || '';
  document.head.appendChild(style);
  var ctx = { locale: { getSnapshot: function () { return { active: lang }; } } };
  var element = window.React.createElement(mod.App, { ctx: ctx, t: t });
  if (window.ReactDOM.createRoot) {
    window.ReactDOM.createRoot(root).render(element);
  } else {
    window.ReactDOM.render(element, root);
  }
}());
