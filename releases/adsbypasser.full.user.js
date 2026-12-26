// ==UserScript==
// @name           AdsBypasser
// @namespace      AdsBypasser
// @description    Bypass Ads
// @author         AdsBypasser Team
// @version        8.35.0
// @license        BSD-3-Clause
// @homepageURL    https://adsbypasser.github.io/
// @supportURL     https://github.com/adsbypasser/adsbypasser/issues
// @updateURL      https://adsbypasser.github.io/releases/adsbypasser.full.meta.js
// @downloadURL    https://adsbypasser.github.io/releases/adsbypasser.full.user.js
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
// @match          *://*.2i.cz/*
// @match          *://*.2i.sk/*
// @match          *://*.2minx.com/*
// @match          *://*.3sporn.com/*
// @match          *://*.3xpla.net/*
// @match          *://*.3xplanet.com/*
// @match          *://*.3xplanet.net/*
// @match          *://*.3xplanet.xyz/*
// @match          *://*.a2zapk.dev/*
// @match          *://*.a2zapk.io/*
// @match          *://*.adfoc.us/*
// @match          *://*.adshnk.com/*
// @match          *://*.african18.com/*
// @match          *://*.ai18.pics/*
// @match          *://*.aixxx.vip/*
// @match          *://*.american18.vip/*
// @match          *://*.anchoreth.com/*
// @match          *://*.anime-jav.vip/*
// @match          *://*.apunkasoftware.net/*
// @match          *://*.ashnk.com/*
// @match          *://*.bayimg.com/*
// @match          *://*.bbcuck.com/*
// @match          *://*.beeimg.com/*
// @match          *://*.blogmado.com/*
// @match          *://*.boost.ink/*
// @match          *://*.brazilian18.com/*
// @match          *://*.british18.com/*
// @match          *://*.casimages.com/*
// @match          *://*.chinese-pics.vip/*
// @match          *://*.cloudgallery.net/*
// @match          *://*.cn-av.vip/*
// @match          *://*.cn1min.com/*
// @match          *://*.cnpics.org/*
// @match          *://*.cnxxx.org/*
// @match          *://*.colombian18.com/*
// @match          *://*.cosplaytele.vip/*
// @match          *://*.cowgirl18.vip/*
// @match          *://*.cpmlink.net/*
// @match          *://*.croea.com/*
// @match          *://*.cubeupload.com/*
// @match          *://*.cumshotvid.vip/*
// @match          *://*.cute-porn.com/*
// @match          *://*.cuttty.com/*
// @match          *://*.cuty.io/*
// @match          *://*.depic.me/*
// @match          *://*.directupload.eu/*
// @match          *://*.dpic.me/*
// @match          *://*.exe.io/*
// @match          *://*.exeo.app/*
// @match          *://*.exeygo.com/*
// @match          *://*.f95zone.to/*
// @match          *://*.fappic.com/*
// @match          *://*.fastpic.org/*
// @match          *://*.fc2ppv.me/*
// @match          *://*.fc2ppv.stream/*
// @match          *://*.fc2ppv.vip/*
// @match          *://*.fir3.net/*
// @match          *://*.forumdinheiro.com/*
// @match          *://*.french18.com/*
// @match          *://*.german18.com/*
// @match          *://*.get-click2.blogspot.com/*
// @match          *://*.giantxporn.com/*
// @match          *://*.giphy.com/*
// @match          *://*.girlxxx.vip/*
// @match          *://*.goo.st/*
// @match          *://*.goonbox.cr/*
// @match          *://*.gplinks.co/*
// @match          *://*.gplinks.com/*
// @match          *://*.guis2.com/*
// @match          *://*.hen-tay.net/*
// @match          *://*.hentai-games.net/*
// @match          *://*.hentai-manga.org/*
// @match          *://*.hentai4f.com/*
// @match          *://*.hentaishine.com/*
// @match          *://*.homexxx.vip/*
// @match          *://*.hostpic.org/*
// @match          *://*.housewife.homes/*
// @match          *://*.ibb.co/*
// @match          *://*.icutlink.com/*
// @match          *://*.im.ge/*
// @match          *://*.imagebam.com/*
// @match          *://*.imageban.ru/*
// @match          *://*.imagehaha.com/*
// @match          *://*.imagenetz.de/*
// @match          *://*.imagenpic.com/*
// @match          *://*.imageshack.com/*
// @match          *://*.imageshimage.com/*
// @match          *://*.imagetwist.com/*
// @match          *://*.imagetwist.netlify.app/*
// @match          *://*.imageup.ru/*
// @match          *://*.imagevenue.com/*
// @match          *://*.imagexport.com/*
// @match          *://*.imgair.net/*
// @match          *://*.imgbase.ru/*
// @match          *://*.imgbb.com/*
// @match          *://*.imgblaze.net/*
// @match          *://*.imgbox.com/*
// @match          *://*.imgflip.com/*
// @match          *://*.imgfrost.net/*
// @match          *://*.imghit.com/*
// @match          *://*.imgouskel.sbs/*
// @match          *://*.imgpv.com/*
// @match          *://*.imgtraffic.com/*
// @match          *://*.imgxxt.in/*
// @match          *://*.imx.to/*
// @match          *://*.indianx.vip/*
// @match          *://*.italian18.com/*
// @match          *://*.jav-load.com/*
// @match          *://*.jav1min.com/*
// @match          *://*.javball.com/*
// @match          *://*.javbee.co/*
// @match          *://*.javlibrary.com/*
// @match          *://*.javstore.net/*
// @match          *://*.javtele.net/*
// @match          *://*.javtele.org/*
// @match          *://*.javtenshi.com/*
// @match          *://*.javxspot.com/*
// @match          *://*.jvs91.net/*
// @match          *://*.katfile.co/*
// @match          *://*.katfile.com/*
// @match          *://*.keeplinks.org/*
// @match          *://*.keptarolo.hu/*
// @match          *://*.kimochi.info/*
// @match          *://*.kingofshrink.com/*
// @match          *://*.kr-av.com/*
// @match          *://*.kr1min.com/*
// @match          *://*.linegee.net/*
// @match          *://*.linkify.ru/*
// @match          *://*.lnk2.cc/*
// @match          *://*.lolinez.com/*
// @match          *://*.lookmyimg.com/*
// @match          *://*.mirrored.to/*
// @match          *://*.misa.homes/*
// @match          *://*.multiup.io/*
// @match          *://*.myfirsttime.vip/*
// @match          *://*.network-loop.com/*
// @match          *://*.nmac.to/*
// @match          *://*.noelshack.com/*
// @match          *://*.nudestreet.vip/*
// @match          *://*.old-young.vip/*
// @match          *://*.orangepix.is/*
// @match          *://*.otomi-games.com/*
// @match          *://*.ouo.io/*
// @match          *://*.ouo.press/*
// @match          *://*.photosex.biz/*
// @match          *://*.pic-upload.de/*
// @match          *://*.picforall.eu/*
// @match          *://*.picshick.com/*
// @match          *://*.picstate.com/*
// @match          *://*.picturelol.com/*
// @match          *://*.pig69.vip/*
// @match          *://*.pilot007.org/*
// @match          *://*.pimpandhost.com/*
// @match          *://*.pipefitter.in/*
// @match          *://*.pixfy.cfd/*
// @match          *://*.pixho.st/*
// @match          *://*.pixhost.cc/*
// @match          *://*.pixhost.to/*
// @match          *://*.pixsera.net/*
// @match          *://*.porn-pig.com/*
// @match          *://*.postimages.org/*
// @match          *://*.postimg.cc/*
// @match          *://*.prnt.sc/*
// @match          *://*.ria-kurumi.vip/*
// @match          *://*.rintor.space/*
// @match          *://*.rlu.ru/*
// @match          *://*.russian18.vip/*
// @match          *://*.ryuugames.com/*
// @match          *://*.s-porn.com/*
// @match          *://*.sfile.co/*
// @match          *://*.shotcan.com/*
// @match          *://*.shrink-service.it/*
// @match          *://*.sht-link.com/*
// @match          *://*.similarsites.com/*
// @match          *://*.simpcity.cr/*
// @match          *://*.spanish18.vip/*
// @match          *://*.spaste.com/*
// @match          *://*.stits.vip/*
// @match          *://*.supercheats.com/*
// @match          *://*.swzz.xyz/*
// @match          *://*.tarviral.com/*
// @match          *://*.tenor.com/*
// @match          *://*.thaiav.org/*
// @match          *://*.thefileslocker.net/*
// @match          *://*.thinfi.com/*
// @match          *://*.tight-pussy.com/*
// @match          *://*.trafficimage.club/*
// @match          *://*.tribuntekno.com/*
// @match          *://*.turboimagehost.com/*
// @match          *://*.tutwuri.id/*
// @match          *://*.umconto.com/*
// @match          *://*.uncenav.com/*
// @match          *://*.uploadhaven.com/*
// @match          *://*.uploadrar.com/*
// @match          *://*.urlcash.com/*
// @match          *://*.urlgalleries.net/*
// @match          *://*.usersdrive.com/*
// @match          *://*.vipr.im/*
// @match          *://*.vplink.in/*
// @match          *://*.xvintage.org/*
// @match          *://*.xxpics.org/*
// @match          *://*.xxxfans.org/*
// @match          *://*.xxxwebdlxxx.org/*
// @match          *://*.xxxwebdlxxx.top/*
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
  async function rebuildDocument() {
    await waitDOM();
    const doc = usw.document;
    doc.open();
    doc.close();
    if (doc.adoptedStyleSheets?.length) {
      doc.adoptedStyleSheets.length = 0;
    }
    removeAllTimer();
    disableLeavePrompt(doc.body);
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
  async function openImage(imgSrc, options = {}) {
    const replace = !!options.replace;
    const referer = !!options.referer;
    if (replace) {
      await replaceBody(imgSrc);
      return;
    }
    const redirectImage = await GMAPI.getValue("redirect_image");
    if (redirectImage) {
      await openLink(imgSrc, { referer });
    }
  }
  function scaleImage(img) {
    let resizable = false;
    let shrinked = false;
    function applyStyle() {
      img.style.maxWidth = shrinked ? "100%" : "";
      img.style.maxHeight = shrinked ? "100%" : "";
      if (!resizable) {
        img.style.cursor = "";
      } else {
        img.style.cursor = shrinked ? "zoom-in" : "zoom-out";
      }
    }
    function toggleShrinking(event) {
      if (!shrinked) {
        shrinked = true;
        applyStyle();
        return;
      }
      const before = img.getBoundingClientRect();
      const rx = (event.clientX - before.left) / before.width;
      const ry = (event.clientY - before.top) / before.height;
      shrinked = false;
      applyStyle();
      const after = img.getBoundingClientRect();
      window.scrollBy(
        after.left + rx * after.width - event.clientX,
        after.top + ry * after.height - event.clientY,
      );
    }
    function checkScaling() {
      const nw = img.naturalWidth;
      const nh = img.naturalHeight;
      const cw = document.documentElement.clientWidth;
      const ch = document.documentElement.clientHeight;
      if ((nw > cw || nh > ch) && !resizable) {
        resizable = true;
        shrinked = true;
        img.addEventListener("click", toggleShrinking);
      } else if (nw <= cw && nh <= ch && resizable) {
        img.removeEventListener("click", toggleShrinking);
        resizable = false;
        shrinked = false;
      }
      applyStyle();
    }
    if (img.naturalWidth && img.naturalHeight) {
      checkScaling();
    } else {
      img.addEventListener("load", checkScaling);
    }
    let h = 0;
    window.addEventListener("resize", () => {
      clearTimeout(h);
      h = setTimeout(checkScaling, 100);
    });
  }
  function changeBackground() {
    document.body.style.backgroundColor = "#222222";
  }
  function alignCenter(wrapper, img) {
    document.documentElement.style.height = "100%";
    document.body.style.height = "100%";
    document.body.style.margin = "0";
    wrapper.style.display = "flex";
    wrapper.style.width = "100%";
    wrapper.style.height = "100%";
    img.style.margin = "auto";
    img.style.flex = "none";
  }
  async function replaceBody(imgSrc) {
    const redirectImage = await GMAPI.getValue("redirect_image");
    if (!redirectImage || !imgSrc) {
      if (!imgSrc) {
        warn("false url");
      }
      return;
    }
    info(`replacing body with \`${imgSrc}\` ...`);
    const ac = await GMAPI.getValue("align_center");
    const si = await GMAPI.getValue("scale_image");
    const cb = await GMAPI.getValue("change_background");
    await rebuildDocument();
    const wrapper = document.createElement("div");
    document.body.appendChild(wrapper);
    const img = document.createElement("img");
    img.src = imgSrc;
    wrapper.appendChild(img);
    if (ac) {
      alignCenter(wrapper, img);
    }
    if (cb) {
      changeBackground();
    }
    if (si) {
      scaleImage(img);
    }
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
  $.openImage = openImage;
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
  _.register({
    rule: {
      host: [
        /^3xpla\.net/,
        /^3xplanet\.(com|net|xyz)$/,
        /^jav-load\.com$/,
        /^javtenshi\.com$/,
        /^javxspot\.com$/,
        /^uncenav\.com$/,
      ],
      path: /^\/viewimage\//,
    },
    async ready() {
      const o = $("#show_image");
      await $.openImage(o.src);
    },
  });
  _.register({
    rule: {
      host: /^bayimg\.com$/,
    },
    async ready() {
      const i = $("#mainImage");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^beeimg\.com$/,
    },
    async ready() {
      const img = $("#beeimage");
      await $.openImage(img.src);
    },
  });
  _.register({
    rule: {
      host: /^www\.casimages\.com$/,
    },
    async ready() {
      const img = $("div.logo a img");
      await $.openImage(img.src);
    },
  });
  _.register({
    rule: {
      host: [
        /^(img\.)?trafficimage\.club$/,
        /^img\.javstore\.net$/,
        /^imgxxt\.in$/,
        /^lookmyimg\.com$/,
        /^orangepix\.is$/,
        /^pilot007\.org$/,
        /^pixfy\.cfd$/,
        /^rintor\.space$/,
        /^shotcan\.com$/,
        /^www\.2i\.(cz|sk)$/,
        /^www\.imghit\.com$/,
      ],
      path: /^\/(image|i)\/.*/,
    },
    async ready() {
      const l = $('link[rel="image_src"]');
      await $.openImage(l.href);
    },
  });
  _.register({
    rule: {
      host: /^cubeupload\.com$/,
    },
    async ready() {
      const img = $("img.galleryBigImg");
      await $.openImage(img.src);
    },
  });
  _.register({
    rule: {
      host: /^(depic|dpic)\.me$/,
    },
    async ready() {
      const i = $("#pic");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: [/^www\.directupload\.eu$/, /^www\.noelshack\.com$/],
    },
    async ready() {
      const i = $('meta[property="og:image"]');
      await $.openImage(i.content);
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?fappic\.com$/,
    },
    async ready() {
      const i = $(".pic");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^fastpic\.org$/,
      path: [/^\/view\//, /^\/fullview\//],
    },
    async ready() {
      const extraRedirect = () => {
        const bodyText = (document.body?.textContent || "").toLowerCase();
        const hasContinueButton = [
          ...document.querySelectorAll("a, button"),
        ].some((el) => {
          const text = (el.textContent || "").trim().toLowerCase();
          return (
            text.includes("continue to image") ||
            text.includes("click to continue to image") ||
            text.includes("перейти к изображению")
          );
        });
        const hasFallbackText =
          bodyText.includes("button not working?") &&
          bodyText.includes("open the image page with this link");
        if (!hasContinueButton || !hasFallbackText) {
          return null;
        }
        const fallbackText = [...document.querySelectorAll("body *")].find(
          (el) => {
            const text = (el.textContent || "").trim().toLowerCase();
            return (
              text.includes("button not working?") &&
              text.includes("open the image page with this link") &&
              [...el.querySelectorAll("a[href]")].length > 0
            );
          },
        );
        if (fallbackText) {
          const link = fallbackText.querySelector("a[href]");
          if (link?.href) {
            return link.href;
          }
        }
      };
      const extraRedirectUrl = extraRedirect();
      if (extraRedirectUrl) {
        await $.openLink(extraRedirectUrl);
        return;
      }
      const directUrl = $.searchFromScripts(/pp0\["sr"\+"c"\]="([^"]+)"/);
      if (directUrl?.[1]) {
        await $.openLink(directUrl[1]);
        return;
      }
      const a = $.$("#imglink, #imga");
      if (a?.href) {
        await $.openLink(a.href);
      }
    },
  });
  _.register({
    rule: {
      host: /^giphy\.com$/,
      path: /^\/gifs\//,
    },
    async ready() {
      const i = $('meta[property="og:image"]');
      await $.openLink(i.content);
    },
  });
  _.register({
    rule: {
      host: /^media[0-9]\.giphy\.com$/,
    },
    async ready() {
      const img = $("img.block");
      await $.openImage(img.src);
    },
  });
  _.register({
    rule: {
      host: /^goonbox\.cr$/,
    },
    async ready() {
      await _.wait(600);
      const a = $(".btn-primary");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^www\.hostpic\.org$/,
    },
    async ready() {
      const i = $("#photo");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^im\.ge$/,
      path: /^\/i\//,
    },
    async ready() {
      const i = $('meta[property="og:image"]');
      await $.openImage(i.content);
    },
  });
  _.register({
    rule: {
      host: /^imagebam\.com$/,
    },
    async ready() {
      let a = $.$("#continue > a");
      if (a) {
        a.click();
      }
      a = $(".main-image");
      await $.openImage(a.src);
    },
  });
  _.register({
    rule: {
      host: /^imageban\.ru$/,
    },
    async ready() {
      const i = $("#img_main");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^www\.imagenetz\.de$/,
    },
    async ready() {
      const img = $(".img-rounded.img-responsive");
      await $.openImage(img.src);
    },
  });
  _.register({
    rule: {
      host: /^imageshack\.com$/,
      path: /^\/i\//,
    },
    async ready() {
      const i = $("#lp-image");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: [
        /^(?:phun\.)?imagetwist\.com$/,
        /^croea\.com$/,
        /^imagehaha\.com$/,
        /^imagenpic\.com$/,
        /^imageshimage\.com$/,
        /^imagexport\.com$/,
        /^picshick\.com$/,
        /^picturelol\.com$/,
      ],
    },
    async ready() {
      const i = $("img.pic");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: [/^imageup\.ru$/, /^imgbox\.com$/],
    },
    async ready() {
      const i = $("#img, #image");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^www\.imagevenue\.com$/,
    },
    async ready() {
      const i = $.$("#main-image");
      if (i) {
        await $.openImage(i.src);
        return;
      }
      const a = $('a[title="Continue to ImageVenue"]');
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: [
        /^cloudgallery\.net$/,
        /^img[a-z]{2,10}\.sbs$/,
        /^imgair\.net$/,
        /^imgblaze\.net$/,
        /^imgfrost\.net$/,
        /^pixsera\.net$/,
      ],
    },
    async ready() {
      const matches = $.searchFromScripts(/imgbg\.src = "([^"]+)";/);
      await $.openImage(matches[1], { referer: true });
    },
  });
  _.register({
    rule: {
      host: [/^imgbase\.ru$/, /^picforall\.eu$/],
    },
    async ready() {
      let i = $("#pay_thumb_img img, #d1 table tbody tr td img");
      i = i.getAttribute("onclick");
      i = i.match(/mshow\('(.+)'\)/);
      i = i[1];
      await $.openImage(i);
    },
  });
  _.register({
    rule: {
      host: [/^ibb\.co$/, /^imgbb\.com$/],
    },
    async ready() {
      const l = $('link[rel="image_src"]');
      await $.openImage(l.href);
    },
  });
  _.register({
    rule: {
      host: /^imgflip\.com$/,
    },
    async ready() {
      const i = $("#im");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^imgpv\.com$/,
    },
    async ready() {
      const a = $("#img-preview");
      await $.openImage(a.src, {
        replace: true,
      });
    },
  });
  _.register({
    rule: {
      host: /^imgtraffic\.com$/,
      path: /^\/a-1\/(.+)\.jpeg\.html/,
    },
    async start() {
      const path = window.location.href.replace("/a-", "/").replace(".html", "");
      await $.openImage(path);
    },
  });
  _.register({
    rule: {
      host: /^imgtraffic\.com$/,
      path: /^\/i-1\/(.+)\.jpeg\.html/,
    },
    async start() {
      const path = window.location.href.replace("/i-", "/").replace(".html", "");
      await $.openImage(path);
    },
  });
  _.register({
    rule: {
      host: /^imgtraffic\.com$/,
      path: /^\/n-1\/(.+)\.jpeg\.html/,
    },
    async start() {
      const path = window.location.href.replace("/n-", "/").replace(".html", "");
      await $.openImage(path);
    },
  });
  _.register({
    rule: {
      host: /^imgtraffic\.com$/,
      path: /^\/z-1\/(.+)\.jpeg\.html/,
    },
    async start() {
      const path = window.location.href.replace("/z-", "/").replace(".html", "");
      await $.openImage(path);
    },
  });
  _.register({
    rule: {
      host: /^imx\.to$/,
    },
    async ready() {
      let a = $.$(".btn");
      if (a) {
        a.click();
      }
      a = $(".img-photo");
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: [
      "https://2minx.com/upload/en/*",
      "https://3sporn.com/s/en/*",
      "https://african18.com/a/en/*",
      "https://ai18.pics/upload/en/*",
      "https://aixxx.vip/upload/en/*",
      "https://american18.vip/a/en/*",
      "https://anime-jav.vip/upload/en/*",
      "https://bbcuck.com/upload/en/*",
      "https://brazilian18.com/b/en/*",
      "https://british18.com/b/en/*",
      "https://chinese-pics.vip/upload/en/*",
      "https://cn-av.vip/upload/en/*",
      "https://cn1min.com/upload/en/*",
      "https://cnpics.org/upload/en/*",
      "https://cnxxx.org/upload/en/*",
      "https://colombian18.com/c/en/*",
      "https://cosplaytele.vip/upload/en/*",
      "https://cowgirl18.vip/c/en/*",
      "https://cumshotvid.vip/c/en/*",
      "https://cute-porn.com/c/en/*",
      "https://fc2ppv.me/upload/en/*",
      "https://fc2ppv.stream/upload/en/*",
      "https://fc2ppv.vip/upload/en/*",
      "https://french18.com/f/en/*",
      "https://german18.com/g/en/*",
      "https://giantxporn.com/g/en/*",
      "https://girlxxx.vip/upload/en/*",
      "https://hentai-manga.org/upload/en/*",
      "https://hentai4f.com/upload/en/*",
      "https://hentaishine.com/upload/en/*",
      "https://homexxx.vip/upload/en/*",
      "https://housewife.homes/h/en/*",
      "https://indianx.vip/i/en/*",
      "https://italian18.com/i/en/*",
      "https://jav1min.com/upload/en/*",
      "https://javball.com/upload/en/*",
      "https://javbee.co/upload/en/*",
      "https://javtele.net/upload/en/*",
      "https://javtele.org/upload/en/*",
      "https://kr-av.com/upload/en/*",
      "https://kr1min.com/upload/en/*",
      "https://misa.homes/upload/en/*",
      "https://myfirsttime.vip/m/en/*",
      "https://nudestreet.vip/img/en/*",
      "https://old-young.vip/upload/en/*",
      "https://pig69.vip/upload/en/*",
      "https://porn-pig.com/upload/en/*",
      "https://ria-kurumi.vip/upload/en/*",
      "https://russian18.vip/upload/en/*",
      "https://s-porn.com/upload/en/*",
      "https://sht-link.com/upload/en/*",
      "https://spanish18.vip/s/en/*",
      "https://stits.vip/s/en/*",
      "https://thaiav.org/upload/en/*",
      "https://tight-pussy.com/t/en/*",
      "https://xvintage.org/x/en/*",
      "https://xxpics.org/upload/en/*",
      "https://xxxfans.org/upload/en/*",
    ],
    async ready() {
      const m = $('meta[property="og:image"]');
      await $.openImage(m.content);
    },
  });
  _.register({
    rule: {
      host: /^jvs91\.net$/,
    },
    async ready() {
      const a = $('[class="button"]');
      await $.openLink(a.href);
    },
  });
  _.register({
    rule: {
      host: /^keptarolo\.hu$/,
      path: /^(\/[^/]+\/[^/]+)$/,
    },
    async start(m) {
      await $.openImage("http://www.keptarolo.hu/kep" + m.path[1]);
    },
  });
  _.register({
    rule: {
      host: /^photosex\.biz$/,
    },
    async ready() {
      const i = $("#img");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^www\.pic-upload\.de$/,
    },
    async ready() {
      const i = $(".preview_picture_2b");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^picstate\.com$/,
      path: /^\/view\/full\/.*/,
    },
    async ready() {
      const i = $("#image_container a img");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?pimpandhost\.com$/,
      path: /^\/image\/\d+/,
      query: /^\?size=original/,
    },
    async ready() {
      const img = $("#overflow-wrapper img.original");
      await $.openImage(img.src);
    },
  });
  _.register({
    rule: {
      host: /^(www\.)?pimpandhost\.com$/,
      path: /^\/image\/\d+/,
    },
    async start(m) {
      await $.openImage(m.path[0] + "?size=original");
    },
  });
  _.register({
    rule: {
      host: [/^(www\.)?pixhost\.(cc|to)$/, /^pixho\.st$/],
      path: /^\/show\//,
    },
    async ready() {
      let b = $.$(".age-gate__enter");
      if (b) {
        b.click();
      }
      await _.wait(3000);
      b = $("#image");
      await $.openImage(b.src);
    },
  });
  _.register({
    rule: {
      host: [/^postimages\.org$/, /^postimg\.cc$/],
    },
    async ready() {
      const ele = $("#download");
      const img = ele.href.replace("?dl=1", "");
      await $.openImage(img, { referer: true });
    },
  });
  _.register({
    rule: {
      host: /^prnt\.sc$/,
      path: /\.html$/,
    },
  });
  _.register({
    rule: {
      host: /^prnt\.sc$/,
    },
    async ready() {
      const i = $("#screenshot-image");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^tenor\.com$/,
      path: /^\/view\//,
    },
    async ready() {
      const img = $('meta[property="og:url"]');
      await $.openImage(img.content);
    },
  });
  _.register({
    rule: {
      host: /^media[0-9]\.tenor\.com$/,
    },
    async ready() {
      const i = $("a#media-link.file img");
      await $.openLink(i.src);
    },
  });
  _.register({
    rule: {
      host: /^www\.turboimagehost\.com$/,
      path: /^\/p\//,
    },
    async ready() {
      const i = $("#imageid");
      await $.openImage(i.src);
    },
  });
  _.register({
    rule: {
      host: /^vipr\.im$/,
    },
    async ready() {
      const i = $(".pic");
      await $.openImage(i.src, {
        replace: true,
      });
    },
  });
  _.register({
    rule: {
      host: /^xxxwebdlxxx\.(org|top)$/,
    },
    async ready() {
      const a = $(".centred, .centred_resized");
      await $.openImage(a.src);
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
