// ==UserScript==
// @name           AdsBypasser Lite
// @namespace      AdsBypasser
// @description    Bypass Ads
// @author         AdsBypasser Team
// @version        8.35.0
// @license        BSD-3-Clause
// @homepageURL    https://adsbypasser.github.io/
// @supportURL     https://github.com/adsbypasser/adsbypasser/issues
// @updateURL      https://adsbypasser.github.io/releases/adsbypasser.lite.meta.js
// @downloadURL    https://adsbypasser.github.io/releases/adsbypasser.lite.user.js
// @icon           https://adsbypasser.github.io/assets/img/logo.png
// @grant          GM_deleteValue
// @grant          GM_getValue
// @grant          GM_info
// @grant          GM_openInTab
// @grant          GM_registerMenuCommand
// @grant          GM_setValue
// @grant          GM_xmlhttpRequest
// @grant          GM.deleteValue
// @grant          GM.getValue
// @grant          GM.info
// @grant          GM.openInTab
// @grant          GM.registerMenuCommand
// @grant          GM.setValue
// @grant          GM.xmlHttpRequest
// @grant          unsafeWindow
// @noframes
// @run-at         document-start
// @connect        *
// @match          *://adsbypasser.github.io/*
// @match          *://*.1ink.cc/*
// @match          *://*.a2zapk.dev/*
// @match          *://*.a2zapk.io/*
// @match          *://*.adfoc.us/*
// @match          *://*.adshnk.com/*
// @match          *://*.anchoreth.com/*
// @match          *://*.apunkasoftware.net/*
// @match          *://*.ashnk.com/*
// @match          *://*.blogmado.com/*
// @match          *://*.boost.ink/*
// @match          *://*.cpmlink.net/*
// @match          *://*.cuttty.com/*
// @match          *://*.cuty.io/*
// @match          *://*.exe.io/*
// @match          *://*.exeo.app/*
// @match          *://*.exeygo.com/*
// @match          *://*.f95zone.to/*
// @match          *://*.fir3.net/*
// @match          *://*.forumdinheiro.com/*
// @match          *://*.get-click2.blogspot.com/*
// @match          *://*.goo.st/*
// @match          *://*.gplinks.co/*
// @match          *://*.gplinks.com/*
// @match          *://*.guis2.com/*
// @match          *://*.hen-tay.net/*
// @match          *://*.hentai-games.net/*
// @match          *://*.icutlink.com/*
// @match          *://*.imagetwist.netlify.app/*
// @match          *://*.javlibrary.com/*
// @match          *://*.katfile.co/*
// @match          *://*.katfile.com/*
// @match          *://*.keeplinks.org/*
// @match          *://*.kimochi.info/*
// @match          *://*.kingofshrink.com/*
// @match          *://*.linegee.net/*
// @match          *://*.linkify.ru/*
// @match          *://*.lnk2.cc/*
// @match          *://*.lolinez.com/*
// @match          *://*.mirrored.to/*
// @match          *://*.multiup.io/*
// @match          *://*.network-loop.com/*
// @match          *://*.nmac.to/*
// @match          *://*.otomi-games.com/*
// @match          *://*.ouo.io/*
// @match          *://*.ouo.press/*
// @match          *://*.pipefitter.in/*
// @match          *://*.rlu.ru/*
// @match          *://*.ryuugames.com/*
// @match          *://*.sfile.co/*
// @match          *://*.shrink-service.it/*
// @match          *://*.similarsites.com/*
// @match          *://*.simpcity.cr/*
// @match          *://*.spaste.com/*
// @match          *://*.supercheats.com/*
// @match          *://*.swzz.xyz/*
// @match          *://*.tarviral.com/*
// @match          *://*.thefileslocker.net/*
// @match          *://*.thinfi.com/*
// @match          *://*.tribuntekno.com/*
// @match          *://*.tutwuri.id/*
// @match          *://*.umconto.com/*
// @match          *://*.uploadhaven.com/*
// @match          *://*.uploadrar.com/*
// @match          *://*.urlcash.com/*
// @match          *://*.urlgalleries.net/*
// @match          *://*.usersdrive.com/*
// @match          *://*.vplink.in/*
// @match          *://*.yasir252.com/*
// ==/UserScript==

(function () {
  'use strict';
  class AdsBypasserError extends Error {
    constructor(message) {
      super(message);
    }
    get name() {
      return "AdsBypasserError";
    }
  }
  function forEach(collection, fn) {
    if (isArrayLike(collection)) {
      return Array.prototype.forEach.call(collection, fn);
    }
    return Object.keys(collection).forEach((k) =>
      fn(collection[k], k, collection),
    );
  }
  function every(collection, fn) {
    if (isArrayLike(collection)) {
      return Array.prototype.every.call(collection, fn);
    }
    return Object.keys(collection).every((k) => fn(collection[k], k, collection));
  }
  function map(collection, fn) {
    if (isArrayLike(collection)) {
      return Array.prototype.map.call(collection, fn);
    }
    const mapped = Object.assign({}, collection);
    Object.getOwnPropertyNames(mapped).forEach((k) => {
      mapped[k] = fn(collection[k], k, collection);
    });
    return mapped;
  }
  function find(collection, fn) {
    for (const [k, v] of enumerate(collection)) {
      const r = fn(v, k, collection);
      if (r !== none) {
        return [k, v, r];
      }
    }
    return [none, none, none];
  }
  function* enumerate(collection) {
    if (isArrayLike(collection)) {
      yield* Array.prototype.entries.call(collection);
      return;
    }
    const keys = Object.getOwnPropertyNames(collection);
    for (const k of keys) {
      yield [k, collection[k]];
    }
  }
  function isArrayLike(collection) {
    return Array.isArray(collection) || isNodeList(collection);
  }
  function isNodeList(collection) {
    return collection.constructor.name === "NodeList";
  }
  function partial(fn, ...args) {
    if (typeof fn !== "function") {
      throw new AdsBypasserError("must give a function");
    }
    return (...innerArgs) => fn(...args.concat(innerArgs));
  }
  function isString(value) {
    return typeof value === "string" || value instanceof String;
  }
  function nop() {}
  const none = nop;
  function wait(msDelay) {
    return new Promise((resolve) => setTimeout(resolve, msDelay));
  }
  function tryEvery(msInterval, fn, maxAttempts) {
    if (
      maxAttempts !== undefined &&
      (!Number.isInteger(maxAttempts) || maxAttempts <= 0)
    ) {
      throw new AdsBypasserError("maxAttempts must be a positive integer");
    }
    return new Promise((resolve, reject) => {
      let attempts = 0;
      const handle = setInterval(() => {
        let result;
        try {
          result = fn();
        } catch (error) {
          clearInterval(handle);
          reject(error);
          return;
        }
        attempts += 1;
        if (result !== none) {
          clearInterval(handle);
          resolve(result);
        } else if (attempts === maxAttempts) {
          clearInterval(handle);
          reject(new AdsBypasserError("maximum attempts reached"));
        }
      }, msInterval);
    });
  }
  const patterns = [];
  function register(pattern) {
    patterns.push(pattern);
  }
  function dispatchByObject(rule, urlObj) {
    const matched = map(rule, (pattern, part) => {
      if (pattern instanceof RegExp) {
        return urlObj[part].match(pattern);
      }
      if (Array.isArray(pattern)) {
        const [, , r] = find(pattern, (sp) => {
          const m = urlObj[part].match(sp);
          return m || none;
        });
        return r !== none ? r : null;
      }
      throw new AdsBypasserError("invalid rule");
    });
    const passed = every(matched, (v) => !!v);
    return passed ? matched : null;
  }
  function dispatchByRegExp(rule, url) {
    return url.match(rule);
  }
  function dispatchByArray(rules, url1, url3, url6) {
    const [, , r] = find(rules, (rule) => {
      const m = dispatch(rule, url1, url3, url6);
      return m ? m : none;
    });
    return r !== none ? r : null;
  }
  function dispatchByString(rule, urlObj) {
    const schemeRegex = /\*|https?|file/;
    const hostRegex = /\*|(\*\.)?([^/*]+)/;
    const pathRegex = /\/.*/;
    const tmp = `^(${schemeRegex.source})://(${hostRegex.source})?(${pathRegex.source})$`;
    const up = new RegExp(tmp);
    const matched = rule.match(up);
    if (!matched) {
      return null;
    }
    const [, scheme, host, wc, sd, path] = matched;
    if (scheme === "*") {
      if (!/https?/.test(urlObj.scheme)) {
        return null;
      }
    } else if (scheme !== urlObj.scheme) {
      return null;
    }
    if (scheme !== "file" && !host) {
      return null;
    }
    if (scheme !== "file" && host !== "*") {
      if (wc) {
        const idx = urlObj.host.indexOf(sd);
        if (idx <= 0 || idx + sd.length !== urlObj.host.length) {
          return null;
        }
      } else if (host !== urlObj.host) {
        return null;
      }
    }
    const pathRegexFinal = new RegExp(
      `^${path.replace(/[*.[\]?+#]/g, (c) => (c === "*" ? ".*" : "\\" + c))}$`,
    );
    if (!pathRegexFinal.test(urlObj.path)) {
      return null;
    }
    return urlObj;
  }
  function dispatch(rule, url1, url3, url6) {
    if (Array.isArray(rule)) {
      return dispatchByArray(rule, url1, url3, url6);
    }
    if (rule instanceof RegExp) {
      return dispatchByRegExp(rule, url1);
    }
    if (isString(rule)) {
      return dispatchByString(rule, url3);
    }
    return dispatchByObject(rule, url6);
  }
  function findHandler() {
    const url1 = window.location.toString();
    const url3 = {
      scheme: window.location.protocol.slice(0, -1),
      host: window.location.host,
      path:
        window.location.pathname + window.location.search + window.location.hash,
    };
    const url6 = {
      scheme: window.location.protocol,
      host: window.location.hostname,
      port: window.location.port,
      path: window.location.pathname,
      query: window.location.search,
      hash: window.location.hash,
    };
    const [i, pattern, matched] = find(patterns, (pattern) => {
      const m = dispatch(pattern.rule, url1, url3, url6);
      return m ? m : none;
    });
    if (i === none) {
      return null;
    }
    if (!pattern.start && !pattern.ready) {
      return null;
    }
    return {
      start: pattern.start ? partial(pattern.start, matched) : nop,
      ready: pattern.ready ? partial(pattern.ready, matched) : nop,
    };
  }
  function log(method, args) {
    args = Array.prototype.slice.call(args);
    if (isString(args[0])) {
      args[0] = "AdsBypasser: " + args[0];
    } else {
      args.unshift("AdsBypasser:");
    }
    const fn = console[method];
    if (typeof fn === "function") {
      fn.apply(console, args);
    }
  }
  function debug() {
    log("debug", arguments);
  }
  function info() {
    log("info", arguments);
  }
  function warn() {
    log("warn", arguments);
  }
  class DomNotFoundError extends AdsBypasserError {
    constructor(selector) {
      super(`\`${selector}\` not found`);
    }
    get name() {
      return "DomNotFoundError";
    }
  }
  function querySelector(selector, context) {
    if (!context || !context.querySelector) {
      context = document;
    }
    const node = context.querySelector(selector);
    if (!node) {
      throw new DomNotFoundError(selector);
    }
    return node;
  }
  function querySelectorOrNull(selector, context) {
    try {
      return querySelector(selector, context);
    } catch {
      return null;
    }
  }
  function querySelectorAll(selector, context) {
    if (!context || !context.querySelectorAll) {
      context = document;
    }
    return context.querySelectorAll(selector);
  }
  function toDOM(rawHTML) {
    try {
      const parser = new DOMParser();
      return parser.parseFromString(rawHTML, "text/html");
    } catch {
      throw new AdsBypasserError("could not parse HTML to DOM");
    }
  }
  function remove(selector, context) {
    const nodes = querySelectorAll(selector, context);
    forEach(nodes, (el) => {
      debug("removed", el);
      el.remove();
    });
  }
  function block(selector, context = document) {
    let fn;
    if (isString(selector)) {
      fn = () => remove(selector, context);
    } else if (typeof selector === "function") {
      fn = (mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (selector(node)) {
            node.parentNode.removeChild(node);
          }
        });
      };
    } else {
      throw new TypeError("wrong selector");
    }
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => fn(mutation));
    });
    observer.observe(context, {
      childList: true,
      subtree: true,
    });
  }
  function searchFromScriptsByRegExp(pattern, context) {
    const scripts = querySelectorAll("script", context);
    const [, , m] = find(scripts, (s) => {
      const match = s.textContent.match(pattern);
      return match || none;
    });
    return m === none ? null : m;
  }
  function searchFromScriptsByString(pattern, context) {
    const scripts = querySelectorAll("script", context);
    const [, m] = find(scripts, (s) => {
      const idx = s.textContent.indexOf(pattern);
      return idx < 0 ? none : idx;
    });
    return m === none ? null : m.textContent;
  }
  function searchFromScripts(pattern, context) {
    if (pattern instanceof RegExp) {
      return searchFromScriptsByRegExp(pattern, context);
    }
    if (isString(pattern)) {
      return searchFromScriptsByString(pattern, context);
    }
    return null;
  }
  function waitDOM() {
    return new Promise((resolve) => {
      if (document.readyState !== "loading") {
        resolve();
        return;
      }
      document.addEventListener("DOMContentLoaded", () => resolve());
    });
  }
  function getCurrentURL() {
    return new URL(window.location.href);
  }
  const rawUSW = getUnsafeWindow();
  const usw = getUnsafeWindowProxy();
  const GMAPI = getGreaseMonkeyAPI();
  function getUnsafeWindow() {
    let w = null;
    try {
      w = unsafeWindow;
    } catch {
      try {
        w = (0, eval)("this").global;
      } catch {
      }
    }
    return w ? w : (0, eval)("this").window;
  }
  function getGreaseMonkeyAPI() {
    if (rawUSW.global) {
      return null;
    }
    return {
      openInTab: GM?.openInTab ?? GM_openInTab,
      getValue: GM?.getValue ?? promisify(GM_getValue),
      setValue: GM?.setValue ?? promisify(GM_setValue),
      deleteValue: GM?.deleteValue ?? promisify(GM_deleteValue),
      xmlHttpRequest: GM?.xmlHttpRequest ?? GM_xmlhttpRequest,
      registerMenuCommand: GM?.registerMenuCommand ?? GM_registerMenuCommand,
    };
  }
  function promisify(fn) {
    return (...args) => Promise.resolve(fn(...args));
  }
  function getGMInfo() {
    return GM?.info ?? GM_info ?? {};
  }
  function needStructuredClone() {
    const isFirefox = typeof mozInnerScreenX === "number";
    if (!isFirefox) {
      return false;
    }
    const { scriptHandler } = getGMInfo();
    const excludedHandlers = new Set(["Tampermonkey", "Violentmonkey"]);
    return !excludedHandlers.has(scriptHandler);
  }
  const MAGIC_KEY = "__adsbypasser_reverse_proxy__";
  function getUnsafeWindowProxy() {
    if (!needStructuredClone()) {
      return rawUSW;
    }
    const decorator = {
      set(target, key, value) {
        if (key === MAGIC_KEY) {
          return false;
        } else {
          target[key] = clone(value);
        }
        return true;
      },
      get(target, key) {
        if (key === MAGIC_KEY) {
          return target;
        }
        const value = target[key];
        const type = typeof value;
        if (value === null || (type !== "function" && type !== "object")) {
          return value;
        }
        return new Proxy(value, decorator);
      },
      apply(target, self, args) {
        args = Array.prototype.slice.call(args);
        if (target === unsafeWindow.Object.defineProperty) {
          args[0] = args[0][MAGIC_KEY];
        }
        if (target === unsafeWindow.Function.apply) {
          self = self[MAGIC_KEY];
          args[1] = Array.prototype.slice.call(args[1]);
        }
        if (target === unsafeWindow.document.querySelector) {
          self = self[MAGIC_KEY];
        }
        if (
          target === unsafeWindow.document.open ||
          target === unsafeWindow.document.close
        ) {
          self = self[MAGIC_KEY];
        }
        const usargs = clone(args);
        return target.apply(self, usargs);
      },
      construct(target, args) {
        args = Array.prototype.slice.call(args);
        args.unshift(undefined);
        const usargs = clone(args);
        const bind = unsafeWindow.Function.prototype.bind;
        return new (bind.apply(target, usargs))();
      },
    };
    return new Proxy(unsafeWindow, decorator);
  }
  function clone(safe) {
    if (safe === null || !(safe instanceof Object)) {
      return safe;
    }
    if (safe === unsafeWindow) {
      return safe;
    }
    if (safe instanceof String) {
      return safe.toString();
    }
    if (safe instanceof Function) {
      return exportFunction(safe, unsafeWindow, {
        allowCrossOriginArguments: true,
      });
    }
    if (safe instanceof Array) {
      const unsafe = new unsafeWindow.Array();
      for (let i = 0; i < safe.length; i++) {
        unsafe.push(clone(safe[i]));
      }
      return unsafe;
    }
    const unsafe = new unsafeWindow.Object();
    forEach(safe, (v, k) => {
      unsafe[k] = clone(v);
    });
    return unsafe;
  }
  const isSafari =
    Object.prototype.toString.call(window.HTMLElement).indexOf("Constructor") > 0;
  function removeAllTimer() {
    let handle = window.setInterval(nop, 10);
    while (handle > 0) {
      window.clearInterval(handle--);
    }
    handle = window.setTimeout(nop, 10);
    while (handle > 0) {
      window.clearTimeout(handle--);
    }
  }
  function disableLeavePrompt(element) {
    if (!element) {
      return;
    }
    const seal = {
      set: () => info("blocked onbeforeunload"),
    };
    element.onbeforeunload = undefined;
    if (isSafari) {
      element.__defineSetter__("onbeforeunload", seal.set);
    } else {
      usw.Object.defineProperty(element, "onbeforeunload", {
        configurable: true,
        enumerable: false,
        get: undefined,
        set: seal.set,
      });
    }
    const originalAddEventListener = element.addEventListener;
    element.addEventListener = function (type) {
      if (type === "beforeunload") {
        info("blocked addEventListener onbeforeunload");
        return;
      }
      return originalAddEventListener.apply(this, arguments);
    };
  }
  function generateRandomIP() {
    return [0, 0, 0, 0].map(() => Math.floor(Math.random() * 256)).join(".");
  }
  function evil(script) {
    return ((
      GM,
      GM_deleteValue,
      GM_getValue,
      GM_openInTab,
      GM_registerMenuCommand,
      GM_setValue,
      GM_xmlhttpRequest,
      unsafeWindow,
      window,
    ) => {
      return eval(script);
    })();
  }
  const MANIFEST = [
    {
      key: "version",
      default_: 0,
      verify: (v) => typeof v === "number" && v >= 0,
      normalize: parseInt,
    },
    {
      key: "align_center",
      default_: true,
      verify: (v) => typeof v === "boolean",
      normalize: Boolean,
      label: "Align Center",
      help: "Align image to the center if possible.",
      type: "checkbox",
    },
    {
      key: "change_background",
      default_: true,
      verify: (v) => typeof v === "boolean",
      normalize: Boolean,
      label: "Change Background",
      help: "Use dark image background.",
      type: "checkbox",
    },
    {
      key: "redirect_image",
      default_: true,
      verify: (v) => typeof v === "boolean",
      normalize: Boolean,
      label: "Redirect Image",
      help: "Directly open image link if possible.",
      type: "checkbox",
    },
    {
      key: "scale_image",
      default_: true,
      verify: (v) => typeof v === "boolean",
      normalize: Boolean,
      label: "Scale Image",
      help: "Scale image to fit window.",
      type: "checkbox",
    },
    {
      key: "log_level",
      default_: 1,
      verify: (v) => typeof v === "number" && v >= 0 && v <= 2,
      normalize: parseInt,
      label: "Log Level",
      help: "0: quiet, 1: default, 2: verbose",
      type: "select",
      menu: [
        [0, "0 (quiet)"],
        [1, "1 (default)"],
        [2, "2 (verbose)"],
      ],
    },
  ];
  async function sanityCheck() {
    const values = await Promise.all(MANIFEST.map((d) => GMAPI.getValue(d.key)));
    const updates = {};
    MANIFEST.forEach((d, i) => {
      let val = values[i];
      if (!d.verify(val)) {
        val = d.default_;
      }
      updates[d.key] = val;
    });
    await Promise.all(
      Object.entries(updates).map(([k, v]) => GMAPI.setValue(k, v)),
    );
  }
  function waitForPage() {
    return new Promise((resolve) => {
      if (document.readyState === "complete" && usw.render) {
        return resolve();
      }
      const check = () => {
        if (document.readyState === "complete" && usw.render) {
          clearInterval(interval);
          resolve();
        }
      };
      const interval = setInterval(check, 50);
      document.addEventListener("DOMContentLoaded", check);
    });
  }
  async function dumpConfig() {
    const values = await Promise.all(MANIFEST.map((d) => GMAPI.getValue(d.key)));
    const o = {};
    MANIFEST.forEach((d, i) => (o[d.key] = values[i]));
    return o;
  }
  async function loadConfig() {
    await sanityCheck();
    register({
      rule: { host: /^adsbypasser\.github\.io$/, path: /^\/configure\.html$/ },
      async ready() {
        await waitForPage();
        usw.commit = async (data) => {
          for (const [k, v] of Object.entries(data)) {
            await GMAPI.setValue(k, v);
          }
        };
        const config = await dumpConfig();
        const options = MANIFEST.reduce((acc, d) => {
          if (!d.type || d.key === "version") {
            return acc;
          }
          acc[d.key] = {
            type: d.type,
            value: config[d.key],
            label: d.label,
            help: d.help,
          };
          if (d.type === "select") {
            acc[d.key].menu = d.menu;
          }
          return acc;
        }, {});
        usw.render({ version: config.version, options });
      },
    });
  }
  class AjaxError extends AdsBypasserError {
    constructor(method, url, data, headers, status, response) {
      super(`${method} ${url} got ${status}`);
      this._method = method;
      this._url = url;
      this._data = data;
      this._headers = headers;
      this._status = status;
      this._response = response;
    }
    get name() {
      return "AjaxError";
    }
    get method() {
      return this._method;
    }
    get url() {
      return this._url;
    }
    get data() {
      return this._data;
    }
    get headers() {
      return this._headers;
    }
    get status() {
      return this._status;
    }
    get response() {
      return this._response;
    }
  }
  function* flattenObject(object) {
    if (!object) {
      return;
    }
    for (const [k, v] of Object.entries(object)) {
      if (Array.isArray(v)) {
        for (const v_ of v) {
          yield [[k, ""], v_];
        }
      } else if (typeof v === "object") {
        for (const [k_, v_] of flattenObject(v)) {
          yield [[k, ...k_], v_];
        }
      } else {
        yield [[k], v];
      }
    }
  }
  function flattenKey(keyList) {
    const [head, ...rest] = keyList;
    return `${head}${rest.map((_) => `[${_}]`)}`;
  }
  function deepJoin(prefix, object) {
    const keys = Object.getOwnPropertyNames(object);
    const mapped = map(keys, (k) => {
      const v = object[k];
      const key = `${prefix}[${k}]`;
      if (typeof v === "object") {
        return deepJoin(key, v);
      }
      return [key, v].map(encodeURIComponent).join("=");
    });
    return mapped.join("&");
  }
  function toQuery(data) {
    const type = typeof data;
    if (data === null || (type !== "string" && type !== "object")) {
      return "";
    }
    if (type === "string") {
      return data;
    }
    if (data instanceof String) {
      return data.toString();
    }
    const keys = Object.getOwnPropertyNames(data);
    return map(keys, (k) => {
      const v = data[k];
      if (typeof v === "object") {
        return deepJoin(k, v);
      }
      return [k, v].map(encodeURIComponent).join("=");
    }).join("&");
  }
  function toForm(data) {
    const type = typeof data;
    if (data === null || (type !== "string" && type !== "object")) {
      return "";
    }
    if (type === "string") {
      return data;
    }
    if (data instanceof String) {
      return data.toString();
    }
    const form = new FormData();
    for (const [k, v] of flattenObject(data)) {
      form.append(flattenKey(k), v);
    }
    return form;
  }
  function ajax(method, url, data, headers) {
    debug("ajax", method, url, data, headers);
    const l = document.createElement("a");
    l.href = url;
    const reqHost = l.hostname;
    const overrideHeaders = {
      Host: reqHost || window.location.host,
      Origin: window.location.origin,
      Referer: window.location.href,
      "X-Requested-With": "XMLHttpRequest",
    };
    forEach(overrideHeaders, (v, k) => {
      if (headers[k] === none) {
        delete headers[k];
      } else {
        headers[k] = v;
      }
    });
    if (data) {
      if (headers["Content-Type"]?.indexOf("json") >= 0) {
        data = JSON.stringify(data);
      } else if (headers["Content-Type"]?.indexOf("multipart") >= 0) {
        data = toForm(data);
      } else {
        data = toQuery(data);
      }
      headers["Content-Length"] = String(data.length);
    }
    return new Promise((resolve, reject) => {
      GMAPI.xmlHttpRequest({
        method,
        url,
        data,
        headers,
        onload(response) {
          response =
            typeof response.responseText !== "undefined" ? response : this;
          if (response.status !== 200) {
            reject(
              new AjaxError(
                method,
                url,
                data,
                headers,
                response.status,
                response.responseText,
              ),
            );
          } else {
            resolve(response.responseText);
          }
        },
        onerror(response) {
          response =
            typeof response.responseText !== "undefined" ? response : this;
          reject(
            new AjaxError(
              method,
              url,
              data,
              headers,
              response.status,
              response.responseText,
            ),
          );
        },
      });
    });
  }
  function get$1(url, data, headers) {
    data = toQuery(data);
    data = data ? `?${data}` : "";
    headers = headers || {};
    return ajax("GET", url + data, "", headers);
  }
  function post$1(url, data, headers) {
    const h = {
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    };
    if (headers) {
      forEach(headers, (v, k) => {
        h[k] = v;
      });
    }
    return ajax("POST", url, data, h);
  }
  function setCookie(key, value) {
    document.cookie = `${key}=${value};path=${location.pathname};`;
  }
  function getCookie(key) {
    const [, c] = find(document.cookie.split(";"), (v) => {
      const k = v.replace(/^\s*([a-zA-Z0-9-_]+)=.+$/, "$1");
      if (k !== key) {
        return none;
      }
    });
    if (c === none) {
      return null;
    }
    const match = c.replace(/^\s*[a-zA-Z0-9-_]+=([^;]+).?$/, "$1");
    return match || null;
  }
  function resetCookies() {
    const domainFull = location.hostname;
    const domainNoWWW = domainFull.replace(/^www\./, "");
    const domainRoot = domainFull.replace(/^(\w+\.)+?(\w+\.\w+)$/, "$2");
    const expired = new Date(1e3).toUTCString();
    forEach(document.cookie.split(";"), (v) => {
      const k = v.replace(/^\s*(\w+)=.+$/, "$1");
      document.cookie = `${k}=;expires=${expired};`;
      document.cookie = `${k}=;path=/;expires=${expired};`;
      const cookieString = (key, dom, exp) =>
        `${key}=;path=/;domain=${dom};expires=${exp};`;
      document.cookie = cookieString(k, domainFull, expired);
      document.cookie = cookieString(k, domainNoWWW, expired);
      document.cookie = cookieString(k, domainRoot, expired);
    });
  }
  function prepare(element) {
    if (!document.body) {
      document.body = document.createElement("body");
    }
    document.body.appendChild(element);
    return wait(0);
  }
  async function get(url) {
    const a = document.createElement("a");
    a.href = url;
    let clicked = false;
    a.addEventListener(
      "click",
      (event) => {
        event.stopPropagation();
        clicked = true;
      },
      true,
    );
    await prepare(a);
    a.click();
    const tick = setInterval(() => {
      if (clicked) {
        info("already clicked");
        clearInterval(tick);
        return;
      }
      info("try again");
      a.click();
    }, 500);
  }
  async function post(path, params = {}) {
    const form = document.createElement("form");
    form.method = "post";
    form.action = path;
    forEach(params, (value, key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value;
      form.appendChild(input);
    });
    await prepare(form);
    form.submit();
  }
  async function openLink(to, options = {}) {
    if (!isString(to) || !to) {
      warn("false URL");
      return;
    }
    const withReferer =
      typeof options.referer === "undefined" ? true : options.referer;
    const postData = options.post;
    const from = window.location.toString();
    info(`${from} -> ${to}`);
    if (postData) {
      await post(to, postData);
      return;
    }
    if (withReferer) {
      await get(to);
      return;
    }
    window.top.location.replace(to);
  }
  const _ = {
    AdsBypasserError,
    evil,
    find,
    forEach,
    generateRandomIP,
    info,
    none,
    partial,
    register,
    tryEvery,
    wait,
    warn,
  };
  function $(selector, context) {
    return querySelector(selector, context);
  }
  $.$ = querySelectorOrNull;
  $.$$ = querySelectorAll;
  $.block = block;
  $.get = get$1;
  $.getCookie = getCookie;
  $.openLink = openLink;
  $.post = post$1;
  $.remove = remove;
  $.removeAllTimer = removeAllTimer;
  $.resetCookies = resetCookies;
  $.searchFromScripts = searchFromScripts;
  $.setCookie = setCookie;
  $.toDOM = toDOM;
  $.window = usw;
  Object.defineProperty($, 'url', {
    get: getCurrentURL,
    enumerable: true,
  });
  _.register({
    rule: {
      host: /^(www\.)?apunkasoftware\.net$/,
    },
    async ready() {
      const a = $("div#proceed-now > a#dlink");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^thefileslocker\.net$/,
    },
    async ready() {
      const button = $("#downloadbtn");
      button.click();
    },
  });
  _.register({
    rule: {
      host: [/^katfile\.co$/, /^katfile\.com$/],
    },
    async ready() {
      await _.wait(1000);
      const b = $(".btn.btn-default");
      b.click();
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?keeplinks\.org$/,
    },
    async ready() {
      const button = $('[id="btnproceedsubmit"]');
      button.click();
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?mirrored\.to$/,
      path: /^\/files\//,
    },
    async ready() {
      const a = $(".secondary");
      a.click();
    },
  });
  _.register({
    rule: {
      host: /^multiup\.io$/,
    },
    async ready() {
      const b = $("#download-button");
      b.click();
    },
  });
  _.register({
    rule: {
      host: /^sfile\.co$/,
    },
    async ready() {
      await _.wait(8000);
      const a = $('a[id="download"]');
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^uploadhaven\.com$/,
      path: /^\/download\//,
    },
    async ready() {
      await _.wait(18000);
      const f = $("#submitFree");
      f.click();
    },
  });
  _.register({
    rule: {
      host: /^uploadrar\.com$/,
    },
    async ready() {
      const btn = $("button#downloadbtn.downloadbtn");
      btn.removeAttribute("disabled");
      btn.click();
    },
  });
  _.register({
    rule: {
      host: /^usersdrive\.com$/,
    },
    async ready() {
      const a = $(".btn-download");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^1ink\.cc$/,
    },
    async ready() {
      const a = $("#countingbtn");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: [/^a2zapk\.dev$/, /^a2zapk\.io$/],
    },
    async ready() {
      const a = $("#dlbtn li a");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^adfoc\.us$/,
    },
    async ready() {
      const a = $(".skip");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: [
        /^(?:\w+\.)?adshnk\.com$/,
        /^(?:\w+\.)?ashnk\.com$/,
        /^(?:\w+\.)?shrink-service\.it$/,
      ],
      path: /^\/(?:(?:btn|s)\/)?([A-Za-z0-9]{2,})\/?$/,
    },
    async start(m) {
      const forcedDomain = "adshnk.com";
      const cookieBypassV1 = $.getCookie("cookie_bypass_v1") || "false";
      const uri = `https://${forcedDomain}/${m.path[1]}`;
      const response = await $.post(
        "https://www.shrink-service.it/v3/api/prototype/init",
        {
          req: "init",
          uri,
          cookie_bypass_v1: cookieBypassV1,
        },
        {
          Origin: _.none,
          Referer: _.none,
          "X-Requested-With": _.none,
        },
      );
      const entries = JSON.parse(response);
      const response0 = entries["0"];
      if (!response0) {
        _.warn("destination link not found");
        return;
      }
      let destination;
      if (response0.metadata) {
        try {
          destination = JSON.parse(response0.metadata).url;
        } catch {
        }
      }
      if (!destination && response0.destination) {
        destination = response0.destination.replace(
          /&[a-zA-Z0-9#]+;/g,
          (entity) => $.toDOM(entity).body.textContent,
        );
      }
      if (!destination) {
        _.warn("destination link not found");
        return;
      }
      await $.openLink(destination);
    },
  });
  _.register({
    rule: {
      host: /^anchoreth\.com$/,
      query: /[?&]v=/,
    },
    async start() {
      await $.openLink(atob($.url.searchParams.get("v")));
    },
  });
  _.register({
    rule: {
      host: /^blogmado\.com/,
    },
    async ready() {
      await _.wait(3000);
      const b = $(".btn");
      b.click();
    },
  });
  _.register({
    rule: {
      host: /^boost\.ink$/,
    },
    async start() {
      const b = $("body").getAttribute("result");
      if (b) {
        await $.openLink(atob(b));
      } else {
        return;
      }
    },
  });
  _.register({
    rule: {
      host: /^cpmlink\.net$/,
    },
    async ready() {
      const a = $("#btn-main");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: [/^cutty\.com$/, /^cuty\.io$/],
    },
    async ready() {
      await _.wait(9000);
      const b = $("#submit-button");
      b.click();
    },
  });
  _.register({
    rule: {
      host: [/^exe\.io$/, /^exeo\.app$/, /^exeygo\.com$/],
    },
    async ready() {
      await _.wait(2000);
      const a = $("#submit-button");
      a.click();
      await _.wait(2000);
      const b = $("#submit-button");
      b.click();
      await _.wait(6000);
      const c = $("#submit-button");
      c.click();
    },
  });
  _.register({
    rule: {
      host: /^f95zone\.to$/,
      path: [/^\/masked\//],
    },
    async ready() {
      const a = await _.tryEvery(500, () => $.$(".host_link") ?? _.none);
      a.click();
    },
  });
  _.register({
    rule: {
      host: /^fir3\.net$/,
    },
    async ready() {
      await _.wait(12000);
      const b = $(".btn.btn-success.btn-lg.get-link");
      b.click();
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?(forumdinheiro|guis2|tarviral|umconto)\.com$/,
    },
    async start() {
      const api = `${window.location.origin}/api`;
      const session = JSON.parse(await $.get(`${api}/session-info`));
      if (!session.hasSession) {
        return;
      }
      for (
        let progress = session.stageNumber + 1;
        progress <= session.totalStage + 1;
        progress++
      ) {
        const text = await $.get(
          `${api}/trpc/linkSession.nextStage`,
          {
            batch: 1,
            input: JSON.stringify({
              0: {
                json: {
                  token: session.sessionToken,
                  progress,
                  stageId: session.stageId,
                },
              },
            }),
          },
          { "trpc-accept": "application/jsonl" },
        );
        const m = text.match(/"destinationLink":("(?:[^"\\]|\\.)*")/);
        if (m) {
          await $.openLink(JSON.parse(m[1]));
          return;
        }
      }
      _.warn("destination link not found");
    },
  });
  _.register({
    rule: {
      host: /^get-click2\.blogspot\.com$/,
    },
    async ready() {
      const clbt = $("button#gotolink");
      clbt.removeAttribute("disabled");
      await _.wait(1);
      clbt.click();
    },
  });
  _.register({
    rule: {
      host: /^go\.linkify\.ru$/,
    },
    async ready() {
      const url = $.searchFromScripts(
        /https:\/\/go\.linkify\.ru\/get\/[^"]+/,
      )?.[0];
      await $.openLink(url);
    },
  });
  _.register({
    rule: {
      host: [/^goo\.st$/, /^swzz\.xyz$/],
    },
    async ready() {
      const button = $(".btn-primary");
      button.click();
    },
  });
  _.register({
    rule: {
      host: [/^gplinks\.co$/, /^gplinks\.com$/],
    },
    async ready() {
      await _.wait(8000);
      const d = $(".get-link");
      d.click();
    },
  });
  _.register({
    rule: {
      host: [/^hen-tay\.net$/, /^hentai-games\.net$/],
      path: /^\/go\//,
    },
    async ready() {
      const h = $("#download_url div a");
      await $.openLink(h.href);
    },
  });
  _.register({
    rule: {
      host: /^icutlink\.com$/,
    },
    async ready() {
      await _.wait(10000);
      const a = $(".btn-success.btn-lg.get-link");
      await $.openLink(a);
    },
  });
  _.register({
    rule: {
      host: /^imagetwist\.netlify\.app$/,
    },
    async ready() {
      const a = $("center h2 p a, .btn-dark");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^www\.javlibrary\.com$/,
      query: /[?&]url=/,
    },
    async start() {
      await $.openLink($.url.searchParams.get("url"));
    },
  });
  _.register({
    rule: {
      host: /^kimochi\.info$/,
      path: /^\/inter$/,
    },
    async ready() {
      const ma = $("a#next");
      await $.openLink(ma.href);
    },
  });
  _.register({
    rule: {
      host: /^kimochi\.info$/,
      path: /^\/download\/(?!file\/?$).+/,
    },
    async ready() {
      const isReady = (button) => {
        if (!button || button.disabled || button.hasAttribute("disabled")) {
          return false;
        }
        const form = button.closest("form") || document;
        const turnstileWidget = $.$(".cf-turnstile", form);
        if (turnstileWidget) {
          const turnstileInput = $.$('input[name="cf-turnstile-response"]', form);
          if (!turnstileInput || !turnstileInput.value) {
            return false;
          }
        }
        return true;
      };
      if (!$.$("#downloadBtn")) {
        return;
      }
      const button = await _.tryEvery(200, () => {
        const el = $.$("#downloadBtn");
        return isReady(el) ? el : _.none;
      });
      button.click();
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?kingofshrink\.com$/,
    },
    async ready() {
      const l = $("#textresult > a");
      await $.openLink(l.href);
    },
  });
  _.register({
    rule: {
      host: /^linegee\.net$/,
    },
    async ready() {
      await _.wait(3000);
      const b = $(".btn-xs");
      b.click();
    },
  });
  _.register({
    rule: {
      host: /^lnk2\.cc$/,
      path: /^\/go\//,
    },
    async ready() {
      $.remove("iframe, .popupOverlay");
      await _.wait(18000);
      const b = $("#getLink");
      b.click();
    },
  });
  _.register({
    rule: {
      host: /^www\.lolinez\.com$/,
      query: /^\?./,
    },
    async start() {
      await $.openLink($.url.search.slice(1));
    },
  });
  _.register({
    rule: {
      host: /^network-loop\.com$/,
      query: /[?&]u=/,
    },
    async start() {
      await _.wait(3000);
      const shadowHost = document.querySelector("#print_button");
      const shadowRoot = shadowHost.shadowRoot;
      const buttonInShadow = shadowRoot.querySelector("a#pb_2");
      await $.openLink(buttonInShadow.href);
    },
  });
  _.register({
    rule: {
      host: /^nmac\.to$/,
      path: /^\/ads\/(.+)$/,
    },
    async start(m) {
      try {
        const b64 = m.path[1];
        const decoded = atob(b64);
        await $.openLink(decoded);
      } catch (e) {
        _.warn("Failed to decode nmac.to ads url", e);
      }
    },
  });
  _.register({
    rule: {
      host: /^otomi-games\.com$/,
      path: /^\/go\//,
    },
    async ready() {
      const ma = $("#wpsafe-link a");
      await $.openLink(ma.href);
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?ouo\.(io|press)$/,
      path: /(^\/\w+$|^\/go\/\w+$)/,
    },
    async ready() {
      $("form").submit();
    },
  });
  _.register({
    rule: {
      host: /^preview\.rlu\.ru$/,
    },
    async ready() {
      const a = $("#content > .long_url > a");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^www\.ryuugames\.com$/,
      path: /^\/processing(?:\/download)?\/?$/,
    },
    async ready() {
      const isHttpUrl = (url) =>
        typeof url === "string" && /^https?:\/\//i.test(url);
      const form = $.$("#continueForm");
      if (form) {
        const hostInput = $.$('input[name="host"]', form);
        if (hostInput && hostInput.value) {
          try {
            const normalized = hostInput.value
              .trim()
              .replace(/-/g, "+")
              .replace(/_/g, "/");
            const padded = normalized.padEnd(
              Math.ceil(normalized.length / 4) * 4,
              "=",
            );
            const payload = JSON.parse(atob(padded));
            if (payload && isHttpUrl(payload.url)) {
              await $.openLink(payload.url);
              return;
            }
          } catch (e) {
            _.warn("failed to decode host payload from processing page", e);
          }
        }
        form.submit();
        return;
      }
      const container = $.$(".ryuu-sl-container[data-api-url]");
      const apiUrl = container?.getAttribute("data-api-url");
      if (apiUrl) {
        try {
          const response = await $.get(apiUrl);
          const data = JSON.parse(response);
          if (data && data.success && isHttpUrl(data.url)) {
            await $.openLink(data.url);
            return;
          }
        } catch (e) {
          _.warn("failed to fetch safelink API", e);
        }
      }
      const button = $.$("#ryuu-sl-download-btn");
      if (button) {
        button.disabled = false;
        button.classList.add("ryuu-sl-ready");
        button.classList.remove("ryuu-sl-disabled");
        button.style.display = "";
        button.click();
      }
    },
  });
  _.register({
    rule: {
      host: /^www\.ryuugames\.com$/,
      query: /^\?eroge=/,
    },
    async ready() {
      const ma = $("#wpsafe-link a");
      await $.openLink(ma.href);
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?similarsites\.com$/,
      path: /^\/goto\/([^?]+)/,
    },
    async start(m) {
      let l = m.path[1];
      if (!/^https?:\/\//.test(l)) {
        l = "http://" + l;
      }
      await $.openLink(l);
    },
  });
  _.register({
    rule: {
      host: /^simpcity\.cr$/,
      path: /^\/redirect\/?$/,
      query: /(?:\?|&)to=([^&]+)/,
    },
    async start(m) {
      await $.openLink(atob(decodeURIComponent(m.query[1])));
    },
  });
  _.register({
    rule: {
      host: /^www\.spaste\.com$/,
      path: /^\/site\//,
    },
    async ready() {
      await _.wait(15000);
      $("#template-contactform-submit").click();
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?supercheats\.com$/,
      path: /^\/interstitial\.html$/,
      query: /[?&]oldurl=/,
    },
    async start() {
      await $.openLink($.url.searchParams.get("oldurl"));
    },
  });
  _.register({
    rule: {
      host: /^thinfi\.com$/,
    },
    async ready() {
      const a = $("div p a");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^tribuntekno\.com$/,
    },
    async ready() {
      const b = $.$("#lite-human-verif-button");
      if (b) {
        b.click();
      }
      const c = $.$("#lite-start-sora-button");
      if (c) {
        c.click();
      }
    },
  });
  _.register({
    rule: {
      host: /^tutwuri\.id$/,
    },
    async ready() {
      await _.wait(1000);
      const a = $("#btn-1");
      a.click();
      await _.wait(12000);
      const b = $("#btn-2");
      b.click();
      const c = $("#btn-3");
      c.click();
    },
  });
  _.register({
    rule: {
      host: /(^|\.)urlcash\.com$/,
    },
    async ready() {
      if ($.window && $.window.linkDestUrl) {
        await $.openLink($.window.linkDestUrl);
        return;
      }
      const matches = document.body.innerHTML.match(/linkDestUrl = '(.+)'/);
      if (matches) {
        await $.openLink(matches[1]);
        return;
      }
    },
  });
  _.register({
    rule: {
      host: /^urlgalleries\.net$/,
    },
    async ready() {
      await _.wait(1000);
      const b = $("#overlay.butstyle");
      b.click();
    },
  });
  (() => {
    const isHttpLink = (link) => {
      if (!link) {
        return false;
      }
      const rawHref = link.getAttribute("href") || "";
      return (
        !rawHref.startsWith("#") &&
        !/^javascript:/i.test(rawHref) &&
        /^https?:\/\//i.test(link.href)
      );
    };
    _.register({
      rule: {
        host: /^(www\.)?pipefitter\.in$/,
      },
      async ready() {
        const stepOneLink = $.$("#tp-snp2")?.closest("a");
        if (isHttpLink(stepOneLink)) {
          await _.wait(6000);
          await $.openLink(stepOneLink.href);
          return;
        }
        const stepTwoLink = $.$("#btn1");
        if ($.$("#btn7") && isHttpLink(stepTwoLink)) {
          await _.wait(6000);
          document.cookie =
            "iotes=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
          await $.openLink(stepTwoLink.href);
        }
      },
    });
    _.register({
      rule: {
        host: /^(www\.)?vplink\.in$/,
        path: /^\/[^/]+$/,
      },
      async ready() {
        if ($.getCookie("ab") === "1") {
          document.cookie = "ab=2; path=/";
        }
        if ($.$("#get-link")) {
          const target = await _.tryEvery(200, () => {
            const link = $.$("#get-link");
            if (
              link &&
              !link.classList.contains("disabled") &&
              isHttpLink(link)
            ) {
              return link.href;
            }
            return _.none;
          });
          await $.openLink(target);
          return;
        }
        const redirectLink = $.$("body > center a[href]");
        if (isHttpLink(redirectLink)) {
          await $.openLink(redirectLink.href);
        }
      },
    });
  })();
  _.register({
    rule: {
      host: /^download\.yasir252\.com$/,
    },
    async ready() {
      const a = $('a[id="downloadBtn"]');
      await $.openLink(a.href);
    },
  });
  function disableWindowOpen() {
    try {
      usw.open = () => ({ closed: false });
    } catch {
      warn("cannot mock window.open");
    }
    usw.alert = nop;
    usw.confirm = nop;
  }
  async function beforeDOMReady(handler) {
    const config = await dumpConfig();
    info(
      "working on\n%s \nwith\n%s",
      window.location.toString(),
      JSON.stringify(config),
    );
    disableLeavePrompt(usw);
    disableWindowOpen();
    await handler.start();
  }
  async function afterDOMReady(handler) {
    disableLeavePrompt(usw.document.body);
    await handler.ready();
  }
  async function main() {
    if (rawUSW.top !== rawUSW.self) {
      return;
    }
    GMAPI.registerMenuCommand("AdsBypasser - Configure", () => {
      GMAPI.openInTab("https://adsbypasser.github.io/configure.html");
    });
    await loadConfig();
    const handler = findHandler();
    if (handler) {
      await beforeDOMReady(handler);
      await waitDOM();
      await afterDOMReady(handler);
    }
  }
  main().catch((_) => warn(_));
})();
