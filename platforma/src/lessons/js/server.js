// Mashq serveri: darslikdagi /api/... manzillari shu yerdan javob oladi, tarmoqqa chiqilmaydi.
// Worker, sahifa oynasi (iframe) va test:jsdocs (Node) uchun bitta. Javoblar har doim bir xil, kechikish esa haqiqiydek.
// Sahifa oynasi saytdan ajratilgani uchun unda localStorage va cookie yo'q: ularning o'rnida xotiradagi nusxasi turadi.
(function (G) {
  'use strict';
  const BASE = 'https://mashq.uz';
  const later = ms => new Promise(ok => G.setTimeout(ok, ms));
  const json = (x, status = 200, headers = {}) => ({ status, body: JSON.stringify(x), headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers } });
  const text = (s, status = 200, headers = {}) => ({ status, body: s, headers: { 'Content-Type': 'text/plain; charset=utf-8', ...headers } });
  const people = [{ id: 1, ism: 'Aziza', shahar: 'Toshkent' }, { id: 2, ism: 'Bobur', shahar: 'Samarqand' }, { id: 3, ism: 'Dilnoza', shahar: 'Buxoro' }];
  const STATUS = { 200: 'OK', 201: 'Created', 204: 'No Content', 400: 'Bad Request', 404: 'Not Found', 405: 'Method Not Allowed', 500: 'Internal Server Error' };

  // { usul, url, headers, body } → { status, body, headers, ms, chunks }. null — manzil serverda yo'q, 'uzildi' — tarmoq xatosi
  async function answer({ method, url, headers, body }) {
    const p = url.pathname;
    if (p === '/api/uzilgan') return 'uzildi';
    if (p === '/api/sekin') return { ...json({ holat: 'tayyor' }), ms: 400 };
    if (p === '/api/xato') return text('Serverda nosozlik', 500);
    if (p === '/api/matn') return text("Salom, bu serverdan kelgan matn.");
    if (p === '/api/aks') return json({ usul: method, sorov: Object.fromEntries(url.searchParams), turi: headers.get('content-type'), tana: body });
    if (p === '/api/katta') return { ...text(''), body: null, chunks: Array.from({ length: 5 }, (_, i) => String(i + 1).repeat(2000)), headers: { 'Content-Type': 'text/plain', 'Content-Length': '10000' } };
    const m = p.match(/^\/api\/foydalanuvchilar(?:\/(\w+))?$/);
    if (!m) return json({ xato: 'Bunday manzil yo\'q' }, 404);
    if (!m[1]) {
      if (method === 'GET') { const s = url.searchParams.get('shahar'); return json(s ? people.filter(x => x.shahar === s) : people); }
      if (method !== 'POST') return json({ xato: 'Bu usul qabul qilinmaydi' }, 405, { Allow: 'GET, POST' });
      let x; try { x = JSON.parse(body); } catch { return json({ xato: 'Tana JSON emas' }, 400); }
      return x?.ism ? json({ id: 4, ...x }, 201, { Location: '/api/foydalanuvchilar/4' }) : json({ xato: 'ism kiritilmagan' }, 400);
    }
    const one = people.find(x => x.id === Number(m[1]));
    if (!one) return json({ xato: 'Topilmadi' }, 404);
    if (method === 'DELETE') return { status: 204, body: null, headers: {} };
    if (method === 'PATCH' || method === 'PUT') { try { return json({ ...(method === 'PATCH' ? one : { id: one.id }), ...JSON.parse(body) }); } catch { return json({ xato: 'Tana JSON emas' }, 400); } }
    return json(one);
  }
  const ours = u => { try { const url = new G.URL(String(u), BASE); return url.origin === BASE && url.pathname.startsWith('/api/') ? url : null; } catch { return null; } };
  const bodyText = async b => {
    if (b == null) return '';
    if (typeof b === 'string') return b;
    return new G.Request(BASE, { method: 'POST', body: b, ...(b instanceof (G.ReadableStream || Object) && b.getReader ? { duplex: 'half' } : {}) }).text();
  };
  const stream = (chunks, signal) => {
    let i = 0;
    const enc = new G.TextEncoder();
    return new G.ReadableStream({
      async pull(c) {
        await later(15);
        if (signal?.aborted) { c.error(signal.reason); return; }
        if (i < chunks.length) c.enqueue(enc.encode(chunks[i++])); else c.close();
      },
    }, { highWaterMark: 0 });
  };

  if (G.Request && G.Response) {
    const real = G.fetch;
    G.fetch = function fetch(input, init) {
      const url = ours(input?.url ?? input);
      if (!url) return real ? real.call(G, input, init) : Promise.reject(new TypeError('Failed to fetch'));
      return (async () => {
        const req = new G.Request(typeof input === 'object' && 'method' in input ? input : url, init);
        const signal = init?.signal ?? req.signal;
        if (signal?.aborted) throw signal.reason;
        const res = await answer({ method: req.method, url, headers: req.headers, body: await req.text() });
        await new Promise((ok, no) => {
          const id = G.setTimeout(ok, res.ms ?? 25);
          signal?.addEventListener('abort', () => { G.clearTimeout(id); no(signal.reason); }, { once: true });
        });
        if (res === 'uzildi') throw new TypeError('Failed to fetch');
        const r = new G.Response(res.chunks ? stream(res.chunks, signal) : res.body, { status: res.status, statusText: STATUS[res.status], headers: res.headers });
        Object.defineProperty(r, 'url', { value: url.href });
        return r;
      })();
    };
  }

  // XMLHttpRequest: faqat mashq serveri bilan ishlaydi
  if (G.EventTarget && G.Event) {
    const fire = (t, type, x = {}) => { const e = Object.assign(new G.Event(type), {}); for (const [k, v] of Object.entries(x)) Object.defineProperty(e, k, { value: v, enumerable: true }); t[`on${type}`]?.call(t, e); t.dispatchEvent(e); };
    class Upload extends G.EventTarget {}
    G.XMLHttpRequest = class XMLHttpRequest extends G.EventTarget {
      readyState = 0; status = 0; statusText = ''; response = null; responseType = ''; timeout = 0; upload = new Upload();
      #o = null; #h = {}; #res = null; #n = 0;
      get responseText() { return this.#res ? this.#text : ''; }
      #text = '';
      #state(n) { this.readyState = n; fire(this, 'readystatechange'); }
      open(method, url) { this.#o = { method: method.toUpperCase(), url: ours(url) }; this.#h = {}; this.#state(1); }
      setRequestHeader(k, v) { if (this.readyState !== 1) throw new Error('InvalidStateError'); this.#h[k] = v; }
      getResponseHeader(k) { return this.#res ? new G.Headers(this.#res.headers).get(k) : null; }
      getAllResponseHeaders() { return this.#res ? [...new G.Headers(this.#res.headers)].map(([k, v]) => `${k}: ${v}\r\n`).join('') : ''; }
      abort() { if (this.readyState > 0 && this.readyState < 4) { this.#n++; this.status = 0; this.readyState = 4; fire(this, 'abort'); fire(this, 'loadend'); this.readyState = 0; } }
      async send(body = null) {
        const n = ++this.#n, dead = () => n !== this.#n, t0 = Date.now();
        const h = new G.Headers(this.#h), raw = await bodyText(body);
        if (dead()) return;
        const over = () => this.timeout && Date.now() - t0 >= this.timeout;
        const size = new G.TextEncoder().encode(raw).length;
        for (let k = 1; size && k <= 4; k++) { await later(10); if (dead()) return; fire(this.upload, 'progress', { loaded: Math.round(size * k / 4), total: size, lengthComputable: true }); }
        if (size) fire(this.upload, 'load');
        const res = this.#o.url ? await answer({ ...this.#o, headers: h, body: raw }) : 'uzildi';
        const wait = res.ms ?? 25, left = this.timeout ? this.timeout - (Date.now() - t0) : Infinity;
        await later(Math.min(wait, Math.max(0, left)));
        if (dead()) return;
        if (left < wait || over() && wait > 25) { this.#n++; this.readyState = 4; fire(this, 'timeout'); fire(this, 'loadend'); return; }
        if (res === 'uzildi') { this.readyState = 4; fire(this, 'error'); fire(this, 'loadend'); return; }
        this.#res = res; this.status = res.status; this.statusText = STATUS[res.status]; this.#state(2);
        const chunks = res.chunks ?? [res.body ?? ''], total = Number(res.headers['Content-Length'] ?? 0);
        for (const c of chunks) { if (res.chunks) await later(15); if (dead()) return; this.#text += c; this.#state(3); fire(this, 'progress', { loaded: this.#text.length, total, lengthComputable: !!total }); }
        const T = this.#text;
        if (this.responseType === 'json') { try { this.response = JSON.parse(T); } catch { this.response = null; } } else if (this.responseType === 'blob') this.response = new G.Blob([T]); else if (this.responseType === 'arraybuffer') this.response = new G.TextEncoder().encode(T).buffer; else this.response = T;
        this.#state(4); fire(this, 'load', { loaded: T.length, total: T.length }); fire(this, 'loadend');
      }
    };

    // wss://mashq.uz/aks — kelgan xabarni qaytaradi, "yop" desangiz ulanishni o'zi yopadi
    const RealWS = G.WebSocket;
    class WS extends G.EventTarget {
      static CONNECTING = 0; static OPEN = 1; static CLOSING = 2; static CLOSED = 3;
      readyState = 0; bufferedAmount = 0; binaryType = 'blob'; protocol = '';
      constructor(url) {
        super(); this.url = String(url);
        G.setTimeout(() => { if (this.readyState) return; if (!/\/aks$/.test(this.url)) { fire(this, 'error'); this.#end(1006, '', false); return; } this.readyState = 1; fire(this, 'open'); }, 20);
      }
      #end(code, reason, wasClean) { if (this.readyState === 3) return; this.readyState = 3; fire(this, 'close', { code, reason, wasClean }); }
      send(data) {
        if (this.readyState === 0) throw new Error("InvalidStateError: ulanish hali ochilmagan");
        if (this.readyState > 1) return;
        G.setTimeout(() => { if (this.readyState !== 1) return; if (data === 'yop') this.#end(1001, 'Server yopildi', true); else fire(this, 'message', { data }); }, 20);
      }
      close(code = 1005, reason = '') { if (this.readyState > 1) return; this.readyState = 2; G.setTimeout(() => this.#end(code, reason, true), 10); }
    }
    G.WebSocket = new Proxy(WS, { construct: (T, a, N) => (/^wss?:\/\/mashq\.uz\//.test(String(a[0])) || !RealWS ? Reflect.construct(T, a, N) : new RealWS(...a)) });

    // /api/oqim — 3 ta xabar yuborib, ulanishni uzadi; brauzer kabi qayta ulanadi va Last-Event-ID dan davom etadi
    G.EventSource = class EventSource extends G.EventTarget {
      static CONNECTING = 0; static OPEN = 1; static CLOSED = 2;
      readyState = 0; #last = 0;
      constructor(url) { super(); this.url = String(url); this.#run(); }
      async #run() {
        const url = ours(this.url);
        while (this.readyState !== 2) {
          await later(20); if (this.readyState === 2) return;
          if (url?.pathname !== '/api/oqim') { this.readyState = 2; fire(this, 'error'); return; }
          this.readyState = 1; fire(this, 'open');
          for (let i = 0; i < 3; i++) {
            await later(15); if (this.readyState === 2) return;
            const n = ++this.#last;
            fire(this, n % 3 === 0 ? 'narx' : 'message', { data: n % 3 === 0 ? JSON.stringify({ dollar: 12000 + n }) : `${n}-xabar`, lastEventId: String(n) });
          }
          if (this.readyState === 2) return;
          this.readyState = 0; fire(this, 'error');
          await later(30);
        }
      }
      close() { this.readyState = 2; }
    };
  }

  // ---- sahifa oynasi: vaqtinchalik localStorage, sessionStorage va cookie
  if (!G.document) return;
  const memory = () => {
    const m = new Map();
    const api = {
      getItem: k => (m.has(String(k)) ? m.get(String(k)) : null),
      setItem: (k, v) => { v = String(v); let n = v.length; for (const [a, b] of m) if (a !== String(k)) n += a.length + b.length; if (n > 5e6) throw new G.DOMException('Xotira chegarasi (5 MB) oshib ketdi', 'QuotaExceededError'); m.set(String(k), v); },
      removeItem: k => { m.delete(String(k)); }, clear: () => m.clear(), key: i => [...m.keys()][i] ?? null,
    };
    return new Proxy(Object.create({ ...api, get length() { return m.size; } }), {
      get: (t, k, r) => (k === 'length' ? m.size : k in api ? api[k] : typeof k === 'string' && m.has(k) ? m.get(k) : Reflect.get(t, k, r)),
      set: (t, k, v) => { api.setItem(k, v); return true; },
      deleteProperty: (t, k) => { m.delete(k); return true; },
      has: (t, k) => m.has(k) || k in t,
      ownKeys: () => [...m.keys()],
      getOwnPropertyDescriptor: (t, k) => (m.has(k) ? { value: m.get(k), writable: true, enumerable: true, configurable: true } : undefined),
    });
  };
  for (const k of ['localStorage', 'sessionStorage']) { const v = memory(); Object.defineProperty(G, k, { get: () => v, configurable: true }); }
  const jar = new Map();
  Object.defineProperty(G.document, 'cookie', {
    configurable: true,
    get: () => { for (const [k, c] of jar) if (c.until <= Date.now()) jar.delete(k); return [...jar].map(([k, c]) => `${k}=${c.value}`).join('; '); },
    set: s => {
      const [pair, ...opts] = String(s).split(';').map(x => x.trim());
      const i = pair.indexOf('='), name = i < 0 ? '' : pair.slice(0, i).trim(), value = pair.slice(i + 1).trim();
      const o = Object.fromEntries(opts.map(x => { const j = x.indexOf('='); return j < 0 ? [x.toLowerCase(), true] : [x.slice(0, j).toLowerCase(), x.slice(j + 1)]; }));
      if (o.httponly || pair.length > 4096) return;
      const until = 'max-age' in o ? Date.now() + Number(o['max-age']) * 1000 : o.expires ? Date.parse(o.expires) : Infinity;
      if (until <= Date.now()) jar.delete(name); else jar.set(name, { value, until });
    },
  });
})(globalThis);
