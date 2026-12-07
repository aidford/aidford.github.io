/* Aidford landing: a small template runtime and the three parts of the page
   (Main, Home, House). No dependencies and no build step.

   Templates live in <template id="tpl-main|tpl-home|tpl-house"> in index.html.
   Syntax: {{dotted.path}} holes in text and in attributes whose name starts
   with "h-", <sc-for h-list as>, <sc-if h-value>, <dc-import name ...>.
   Each render builds a light tree and patches the live DOM in place, so CSS
   transitions keep running. */
(function () {
  'use strict';

  var DICT = window.AIDFORD_I18N || {};
  var SHOWN = ['en', 'uk', 'fr'];          // offered to visitors and picked automatically
  var LABEL = { en: 'EN', uk: 'UA', fr: 'FR' };
  var ALIAS = { ua: 'uk' };
  var KEY = 'aidford-language';
  var lang = 'en';
  var T = DICT.en;

  function known(code) {
    code = String(code || '').toLowerCase();
    code = ALIAS[code] || code;
    return Object.prototype.hasOwnProperty.call(DICT, code) ? code : '';
  }

  // Order: explicit ?lang=, the visitor's own earlier choice, the browser's languages, English.
  function detectLanguage() {
    var asked = '';
    try { asked = known(new URLSearchParams(location.search).get('lang')); } catch (e) {}
    if (asked) return asked;
    var saved = '';
    try { saved = known(localStorage.getItem(KEY)); } catch (e) {}
    if (saved) return saved;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (SHOWN.indexOf(code) >= 0) return code;
    }
    return 'en';
  }

  function applyLanguage(code, chosen) {
    lang = code;
    T = DICT[code];
    document.documentElement.lang = code;
    document.title = T.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', T.description);
    if (chosen) {
      try { localStorage.setItem(KEY, code); } catch (e) {}
      try {
        var url = new URL(location.href);
        if (url.searchParams.has('lang')) { url.searchParams.delete('lang'); history.replaceState(null, '', url); }
      } catch (e) {}
      schedule();
    }
  }

  /* ---------- template compiler ---------- */

  var HTML_NS = 'http://www.w3.org/1999/xhtml';

  function parts(text) {
    var out = [], re = /\{\{\s*([\w.$]+)\s*\}\}/g, last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      out.push(m[1].split('.'));
      last = re.lastIndex;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  function isHole(p) { return typeof p !== 'string'; }
  function onePath(text) { return parts(text || '')[0]; }
  function camel(name) { return name.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }

  function compile(parent) {
    var out = [];
    parent.childNodes.forEach(function (c) {
      if (c.nodeType === 3) {
        var s = c.nodeValue.replace(/^\s*\n\s*/, '').replace(/\s*\n\s*$/, '');
        if (!s) return;
        var p = parts(s);
        out.push({ k: 't', p: p, dyn: p.some(isHole) });
        return;
      }
      if (c.nodeType !== 1) return;
      var at = {};
      Array.prototype.forEach.call(c.attributes, function (a) {
        var name = a.name.indexOf('h-') === 0 ? a.name.slice(2) : a.name;
        if (name.indexOf('hint-') !== 0) at[name] = a.value;
      });
      var tag = c.localName;
      if (tag === 'sc-for') { out.push({ k: 'for', list: onePath(at.list), as: at.as, kids: compile(c), dyn: true }); return; }
      if (tag === 'sc-if') { out.push({ k: 'if', val: onePath(at.value), kids: compile(c), dyn: true }); return; }
      if (tag === 'dc-import') {
        var props = [];
        Object.keys(at).forEach(function (name) { if (name !== 'name') props.push([camel(name), parts(at[name])]); });
        out.push({ k: 'c', name: at.name, props: props, inst: null, dyn: true });
        return;
      }
      var fixed = [], attrs = [], ev = [];
      Object.keys(at).forEach(function (name) {
        var p = parts(at[name]);
        if (name.indexOf('on') === 0 && p.length === 1 && isHole(p[0])) ev.push([name.slice(2), p[0]]);
        else if (p.some(isHole)) attrs.push([name, p]);
        else fixed.push([name, at[name]]);
      });
      var kids = compile(c);
      out.push({
        k: 'e', tag: tag, ns: c.namespaceURI === HTML_NS ? null : c.namespaceURI,
        fixed: fixed, attrs: attrs, ev: ev, kids: kids, still: null,
        dyn: attrs.length > 0 || ev.length > 0 || kids.some(function (x) { return x.dyn; })
      });
    });
    return out;
  }

  /* ---------- render: template + values -> light tree ---------- */

  function read(path, scope) {
    var v = scope[path[0]];
    for (var i = 1; i < path.length && v != null; i++) v = v[path[i]];
    return v;
  }
  function join(p, scope) {
    var s = '';
    for (var i = 0; i < p.length; i++) {
      if (typeof p[i] === 'string') s += p[i];
      else { var v = read(p[i], scope); if (v != null) s += v; }
    }
    return s;
  }
  function raw(p, scope) { return p.length === 1 && isHole(p[0]) ? read(p[0], scope) : join(p, scope); }

  var PARTS = {};
  var AST = {};
  var fresh = [];

  function build(nodes, scope, out) {
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i];
      if (n.k === 't') {
        out.push({ a: n, s: join(n.p, scope) });
      } else if (n.k === 'e') {
        if (!n.dyn) {
          if (!n.still) { var sk = []; build(n.kids, scope, sk); n.still = { a: n, attrs: {}, on: null, kids: sk }; }
          out.push(n.still);
          continue;
        }
        var attrs = {}, on = null, kids = [], j;
        for (j = 0; j < n.attrs.length; j++) attrs[n.attrs[j][0]] = join(n.attrs[j][1], scope);
        if (n.ev.length) { on = {}; for (j = 0; j < n.ev.length; j++) on[n.ev[j][0]] = read(n.ev[j][1], scope); }
        build(n.kids, scope, kids);
        out.push({ a: n, attrs: attrs, on: on, kids: kids });
      } else if (n.k === 'for') {
        var list = read(n.list, scope) || [];
        for (var x = 0; x < list.length; x++) {
          var inner = Object.create(scope);
          inner[n.as] = list[x];
          build(n.kids, inner, out);
        }
      } else if (n.k === 'if') {
        // A closed block keeps one empty text node so later siblings stay in place.
        if (read(n.val, scope)) build(n.kids, scope, out); else out.push({ a: n, s: '' });
      } else if (n.k === 'c') {
        if (!n.inst) { n.inst = new PARTS[n.name](); fresh.push(n.inst); }
        var props = {};
        for (var q = 0; q < n.props.length; q++) props[n.props[q][0]] = raw(n.props[q][1], scope);
        n.inst.props = props;
        build(AST[n.name], values(n.inst), out);
      }
    }
  }
  function values(inst) { var v = inst.renderVals(); v.t = T; return v; }

  /* ---------- patch: light tree -> live DOM ---------- */

  function make(v) {
    if (v.s !== undefined) return document.createTextNode(v.s);
    var n = v.a, el = n.ns ? document.createElementNS(n.ns, n.tag) : document.createElement(n.tag), i;
    for (i = 0; i < n.fixed.length; i++) el.setAttribute(n.fixed[i][0], n.fixed[i][1]);
    for (var k in v.attrs) el.setAttribute(k, v.attrs[k]);
    if (v.on) el._on = v.on;
    for (i = 0; i < v.kids.length; i++) el.appendChild(make(v.kids[i]));
    return el;
  }
  function patch(parent, was, now) {
    var live = parent.childNodes, i;
    for (i = 0; i < now.length; i++) {
      var o = was[i], v = now[i];
      if (!o) { parent.appendChild(make(v)); continue; }
      if (o === v) continue;
      var dom = live[i];
      if (o.a !== v.a) { parent.replaceChild(make(v), dom); continue; }
      if (v.s !== undefined) { if (o.s !== v.s) dom.nodeValue = v.s; continue; }
      for (var k in v.attrs) if (o.attrs[k] !== v.attrs[k]) dom.setAttribute(k, v.attrs[k]);
      if (v.on) dom._on = v.on;
      patch(dom, o.kids, v.kids);
    }
    for (i = was.length - 1; i >= now.length; i--) parent.removeChild(live[i]);
  }

  var app = null, root = null, shown = [], queued = false;

  function render() {
    queued = false;
    var next = [];
    build(AST.Main, values(root), next);
    patch(app, shown, next);
    shown = next;
    var born = fresh.splice(0);
    for (var i = 0; i < born.length; i++) if (born[i].mounted) born[i].mounted();
  }
  function schedule() {
    if (queued || !root) return;
    queued = true;
    if (window.requestAnimationFrame) requestAnimationFrame(render); else setTimeout(render, 16);
  }

  class Part {
    constructor() { this.props = {}; this.state = {}; }
    setState(patchState) { Object.assign(this.state, patchState); schedule(); }
  }

  /* ---------- Home: the assistant's main screen ---------- */

  class Home extends Part {
    constructor() { super(); this.state = { t: 0 }; }
    mounted() {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      // The wave moves only while this screen is the one shown in the phone.
      setInterval(() => { if (this.props.live !== 'no' && !document.hidden) this.setState({ t: this.state.t + 1 }); }, 520);
    }
    renderVals() {
      const base = [13, 28, 44, 22, 13, 28, 44, 22, 62, 78, 56, 22, 13, 28, 44, 22, 13, 28, 44];
      const t = this.state.t;
      const bars = base.map((h, i) => {
        const k = 0.55 + 0.45 * Math.abs(Math.sin(t * 0.8 + i * 0.75));
        const p = i / 18;
        const r = Math.round(138 - 11 * p), g = Math.round(180 + 31 * p), b = Math.round(248 - 56 * p);
        return { b: h, k: k.toFixed(3), c: 'rgb(' + r + ',' + g + ',' + b + ')', g: 'rgba(' + r + ',' + g + ',' + b + ',0.35)' };
      });
      const p = this.props.pressed || 'none';
      const hl = (k, idle) => (p === k ? '#8ab4f8' : idle);
      const sc = (k) => (p === k ? 'scale(0.96)' : 'none');
      return {
        bars: bars,
        hl: { voice: hl('voice', '#3b4a61'), add: hl('add', '#313131'), house: hl('house', '#313131') },
        sc: { voice: sc('voice'), add: sc('add'), house: sc('house') }
      };
    }
  }

  /* ---------- House: home devices screen ---------- */

  class House extends Part {
    constructor() { super(); this.state = { ov: {}, ovScene: '', local: '', localFrom: '' }; }
    scene(key) {
      const text = T.d.sc;
      const base = { grid: true, pct: 64, invKind: 'n', isNew: false, outKind: 'w', block: true, now: '58.7%', hl: 'out', floor: true, boiler: true, lights: 3, rule: false, sheet: null };
      const shape = {
        calm: { pct: 100, outKind: 'n', block: false, hl: '' },
        found: { invKind: 'r', isNew: true, outKind: 'n', hl: 'inv' },
        warn: {},
        ask: { sheet: { btn: true, time: '14:05' } },
        charged: { pct: 100, invKind: 'a', hl: 'inv', sheet: { btn: false, time: '14:06' } },
        outage: { grid: false, pct: 96, invKind: 'w', now: '75.4%', floor: false, boiler: false, lights: 2, rule: true, sheet: { btn: false, time: '18:00' } }
      };
      return Object.assign({}, base, text.warn, shape[key], text[key]);
    }
    renderVals() {
      const D = T.d;
      const given = this.props.scene || 'warn';
      let key = this.state.local && this.state.localFrom === given ? this.state.local : given;
      if (!D.sc[key]) key = 'warn';
      const s = this.scene(key);
      const P = { n: ['#2a2a2a', '#d6d6d6'], r: ['#243d5d', '#9bcbff'], w: ['#4a3b25', '#f3d9a4'], a: ['#1f3a2e', '#8fd9b3'] };
      const ov = this.state.ovScene === key ? this.state.ov : {};
      const isOn = (k, def) => (ov[k] === undefined ? def : ov[k]);
      const flip = (k, cur) => () => {
        const next = Object.assign({}, this.state.ovScene === key ? this.state.ov : {});
        next[k] = !cur;
        this.setState({ ov: next, ovScene: key });
      };
      const dev = (k, def, onVal, onSub, offSub) => {
        const on = isOn(k, def);
        return { pressed: on ? 'true' : 'false', flip: flip(k, on), tg: on ? '#6b9be6' : '#3a3a3a', x: on ? '21px' : '3px', val: on ? onVal : D.off, fg: on ? '#f6f6f6' : '#aaaaaa', sub: on ? onSub : offSub };
      };
      const high = s.pct >= 90;
      const sh = s.sheet;
      return {
        net: s.grid ? { text: D.netOn, bg: '#262626', fg: '#f6f6f6', dot: '#83d9b0' } : { text: D.netOff, bg: '#4a3b25', fg: '#f3d9a4', dot: '#eec07e' },
        sum: { title: s.title, sub: s.sub, mh: sh ? '0px' : '96px', op: sh ? 0 : 1 },
        inv: {
          bd: s.hl === 'inv' ? '#5f7fb0' : '#313131', isNew: s.isNew,
          pill: s.invPill, pillBg: P[s.invKind][0], pillFg: P[s.invKind][1],
          pct: s.pct + ' %', fg: key === 'charged' ? '#8fd9b3' : '#f6f6f6', w: s.pct + '%', bar: high ? '#7fd3a6' : '#eec07e',
          load: s.load, left: s.left, sub: s.invSub
        },
        out: { bd: s.hl === 'out' ? '#7d6740' : '#313131', pill: s.outPill, pillBg: P[s.outKind][0], pillFg: P[s.outKind][1], val: s.outVal, hasBlock: s.block, now: s.now },
        floor: dev('floor', s.floor, '24°', D.floorOn, s.rule ? D.offRule : D.offPlain),
        light: dev('light', true, s.lights + D.lightsOf, D.rooms, D.allOff),
        boiler: dev('boiler', s.boiler, '55°', D.heated, s.rule ? D.waitGrid : D.offPlain),
        sheet: {
          op: sh ? 1 : 0, mh: sh ? '240px' : '0px', vis: sh ? 'visible' : 'hidden',
          text: sh ? s.say : '', time: sh ? sh.time : '', hasBtn: !!(sh && sh.btn),
          yes: () => { if (typeof this.props.onYes === 'function') this.props.onYes(); else this.setState({ local: 'charged', localFrom: given }); },
          no: () => this.setState({ local: 'warn', localFrom: given })
        }
      };
    }
  }

  /* ---------- Main: the page and both demos ---------- */

  const ICON = {
    mic: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM5 10v3a7 7 0 0 0 14 0v-3M12 20v3',
    tasks: 'm2 5 2 2 4-4M11 5h10M2 12l2 2 4-4M11 12h10M2 19l2 2 4-4M11 19h10',
    car: 'm3 11 3-7h12l3 7v8H3zM3 11h18M5 19v3m14-3v3M6 15h2m8 0h2',
    home: 'm2 11 10-9 10 9v11h-7v-8H9v8H2z',
    grid: 'M2 2h9v9H2zM13 2h9v9h-9zM2 13h9v9H2zM13 13h9v9h-9z',
    file: 'M7 3h7l4 4v14H7zM14 3v4h4M9.5 13h5M9.5 16.5h5',
    call: 'M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z',
    note: 'M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h3',
    plug: 'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
    send: 'M20.5 3.5L3 10.5l6 2.5 2.5 6.5zM9 13l11.5-9.5',
    wheel: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM4 11h6.5M13.5 11H20M12 13.5v7',
    laptop: 'M5 5.5h14v10H5zM2.5 18.5h19',
    cal: 'M4.5 6h15v14h-15zM4.5 10h15M8.5 3.5v4M15.5 3.5v4',
    shield: 'M12 3l7.5 3v5.5c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5V6z',
    spark: 'M12 3l2.2 6.3L20.5 12l-6.3 2.7L12 21l-2.2-6.3L3.5 12l6.3-2.7z',
    play: 'M8 5.5v13l10.5-6.5z',
    pause: 'M8 5.5v13M16 5.5v13'
  };

  // What does not depend on the language: order of events, icons, state colours.
  // bub: [kind, step it appears at, icon]; pills: one state kind per step;
  // rows: step each row appears at; flow: direction of the dot per step.
  const CHAIN = [
    { key: 'car', icon: ICON.wheel, press: 'voice', screen: 'talk', wIcon: ICON.laptop,
      bub: [['me', 1, ICON.mic], ['bot', 2], ['bot', 3], ['file', 4, ICON.file]],
      pills: 'nrrra', rows: [2, 3, 3, 4], flow: [0, 1, 1, 1, -1] },
    { key: 'call', icon: ICON.call, press: 'none', screen: 'talk', wIcon: ICON.call,
      bub: [['sys', 1], ['bot', 2], ['card', 3], ['card', 4], ['card', 4]],
      pills: 'nrrra', rows: [1, 2, 3, 4], flow: [0, 1, 1, -1, -1] },
    { key: 'note', icon: ICON.note, press: 'add', screen: 'talk', wIcon: ICON.grid,
      bub: [['card', 1, ICON.note], ['bot', 2], ['me', 3, ICON.mic], ['bot', 4]],
      pills: 'nrrra', rows: [2, 3, 4, 4], flow: [0, 1, -1, 1, -1] },
    { key: 'power', icon: ICON.plug, press: 'house', screen: 'house', wIcon: ICON.home,
      bub: [],
      pills: 'nrrwa', rows: [1, 2, 3, 4], flow: [0, 1, -1, -1, 1] },
    { key: 'morning', icon: ICON.send, press: 'none', screen: 'talk', wIcon: ICON.spark,
      bub: [['sys', 1], ['bot', 1], ['card', 2], ['bot', 3], ['bot', 4]],
      pills: 'nrrwa', rows: [1, 2, 3, 4], flow: [0, -1, -1, -1, 1] }
  ];

  class Main extends Part {
    constructor() { super(); this.state = { idx: 0, step: 4, b: 7, playing: true }; this.seen = { live: true, together: true }; }

    mounted() {
      this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (this.still) { this.setState({ playing: false }); return; }
      this.setState({ step: 0, b: 0 });
      // Each demo advances only while it is on screen.
      if ('IntersectionObserver' in window) {
        const watch = new IntersectionObserver((list) => list.forEach((e) => { this.seen[e.target.id] = e.isIntersecting; }));
        Object.keys(this.seen).forEach((id) => { const el = document.getElementById(id); if (el) watch.observe(el); });
      }
      setInterval(() => this.tick(), 1700);
    }

    tick() {
      if (!this.state.playing || document.hidden) return;
      const next = {};
      if (this.seen.live) {
        next.idx = this.state.idx;
        next.step = this.state.step + 1;
        if (next.step > 6) { next.step = 0; next.idx = (next.idx + 1) % CHAIN.length; }
      }
      if (this.seen.together) next.b = this.state.b >= 10 ? 0 : this.state.b + 1;
      if (next.step !== undefined || next.b !== undefined) this.setState(next);
    }

    pick(i) { this.setState({ idx: i, step: this.still ? 4 : 0 }); }

    chains() {
      return CHAIN.map((c, i) => {
        const x = T.chains[i];
        return {
          key: c.key, icon: c.icon, press: c.press, screen: c.screen, wIcon: c.wIcon,
          label: x.label, head: x.head, pTitle: x.title, pCtx: x.ctx, wTitle: x.world, node: x.node,
          bub: c.bub.map((b, j) => Object.assign({ k: b[0], at: b[1], icon: b[2] }, x.bub[j])),
          pills: x.pills.map((p, j) => [p, c.pills[j]]),
          rows: x.rows.map((r, j) => [c.rows[j], r]),
          caps: x.caps,
          flow: x.flow.map((f, j) => [f, c.flow[j]])
        };
      });
    }

    bubble(b, s, go) {
      const v = s >= b.at;
      const me = b.k === 'me';
      const sys = b.k === 'sys';
      const flat = b.k === 'card' || b.k === 'file';
      const done = !!b.btn && s > b.at;
      return {
        text: b.t, sub: b.sub || '', hasSub: !!b.sub, tag: b.tag || '', hasTag: !!b.tag,
        icon: b.icon || '', hasIcon: !!b.icon, icFg: me ? '#a9c8fb' : '#b9b9b9',
        hasBtn: !!b.btn, btn: done ? b.done : (b.btn || ''), go: go,
        btnBg: done ? '#1f3a2e' : '#e8e8e8', btnFg: done ? '#8fd9b3' : '#181818',
        jc: me ? 'flex-end' : (sys ? 'center' : 'flex-start'),
        w: flat ? '100%' : 'auto', mw: flat ? '100%' : '86%',
        bg: me ? '#2c3b52' : (sys ? 'transparent' : (flat ? '#1c1c1c' : '#242424')),
        bd: me ? '#3b4d68' : (sys ? 'transparent' : '#313131'),
        fg: me ? '#eaf1fc' : (sys ? '#aaaaaa' : '#f6f6f6'),
        subFg: '#aaaaaa',
        rad: me ? '20px 20px 6px 20px' : (flat ? '16px' : '20px 20px 20px 6px'),
        pad: sys ? '0 8px' : '12px 15px', fs: sys ? '14px' : '17px',
        op: v ? 1 : 0, tf: v ? 'none' : 'translateY(12px)'
      };
    }

    renderVals() {
      const st = this.state;
      const I = ICON;
      const CH = this.chains();
      const C = CH[st.idx];
      const s = Math.min(st.step, 4);
      const P = { n: ['#3b3b3b', '#e8e8e8'], r: ['#243d5d', '#9bcbff'], w: ['#52402c', '#ffe0a2'], a: ['#244a35', '#96e0ad'] };
      const show = (v) => (v ? 1 : 0);
      const up = (v) => (v ? 'none' : 'translateY(10px)');
      const layer = (v) => ({ op: 1, tf: v ? 'none' : 'translateY(100%)', vis: v ? 'visible' : 'hidden', dur: v ? '0.5s' : '0s' });

      const tabs = CH.map((c, i) => {
        const sel = i === st.idx;
        return { label: c.label, icon: c.icon, ic: sel ? 'nos' : '', lc: sel ? '' : 'nos', sel: sel ? 'true' : 'false', bg: sel ? '#e8e8e8' : '#1c1c1c', bd: sel ? '#e8e8e8' : '#2f2f2f', fg: sel ? '#181818' : '#f1f1f1', pick: () => this.pick(i) };
      });
      const scr = st.step === 0 ? 'home' : C.screen;
      const talkL = layer(scr === 'talk');
      const houseL = layer(scr === 'house');
      const bubbles = C.bub.map((x) => this.bubble(x, s, () => this.setState({ step: x.at + 1 })));
      const pl = P[C.pills[s][1]];
      const rows = C.rows.map((r) => ({ text: r[1], op: show(s >= r[0]), tf: up(s >= r[0]) }));
      const caps = C.caps.map((t, i) => {
        const n = i + 1;
        const done = s >= n;
        const cur = s === n;
        return { n: n, text: t, cur: cur ? 'step' : 'false', bg: cur ? '#232a35' : '#1c1c1c', bd: cur ? '#5f7fb0' : '#2f2f2f', fg: done ? '#f1f1f1' : '#9a9a9a', nbg: done ? '#8ab4f8' : '#2a2a2a', nfg: done ? '#10161f' : '#9a9a9a', go: () => this.setState({ step: n }) };
      });
      const fl = C.flow[s];

      const car = {
        tagOp: show(s >= 3),
        rows: T.carRows.map((p) => ({ name: p[0], val: s >= 3 ? p[2] : p[1], fg: s >= 3 ? '#14532d' : '#181818', bg: s >= 3 ? '#cdeed7' : 'transparent' }))
      };
      const call = {
        pct: s >= 2 ? T.callState[0] : (s >= 1 ? T.callState[1] : T.callState[2]),
        w: s >= 2 ? '100%' : (s >= 1 ? '35%' : '0%'),
        lines: T.callLines.map((t) => ({ text: t, op: show(s >= 2), tf: up(s >= 2), bg: s >= 3 ? '#2a2a2a' : '#1c1c1c', bd: s >= 3 ? '#8a7446' : '#2f2f2f' }))
      };
      const note = {
        appOp: s >= 2 ? 1 : 0.35, appTf: s >= 2 ? 'none' : 'scale(.97)',
        tmOp: show(s >= 4), tmTf: up(s >= 4),
        cells: T.noteCells.map((c) => ({ k: c[0], v: c[1] }))
      };
      const log = [
        [1, '0s', '#b5b5b5'], [1, '.35s', '#f1f1f1'], [1, '.7s', '#b5b5b5'],
        [2, '0s', '#b5b5b5'], [2, '.35s', '#ffe0a2'], [3, '0s', '#ffe0a2'], [4, '0s', '#96e0ad']
      ].map((l, i) => ({ op: show(s >= l[0]), tf: s >= l[0] ? 'none' : 'translateY(6px)', dl: s >= l[0] ? l[1] : '0s', fg: l[2], t: T.log[i] }));
      const booked = s >= 4;
      const mo = {
        sumOp: show(s >= 2),
        sum: booked ? T.mo.booked : T.mo.idle,
        src: [[I.cal, '#8ab4f8'], [I.plug, '#eec07e'], [I.car, '#e7a3b3'], [I.tasks, '#7fd3c0']].map((m, i) => {
          const x = T.mo.src[i];
          const on = s >= 2;
          const hit = booked && i === 2;
          return { icon: m[0], k: x[0], v: hit ? x[2] : x[1], ic: m[1], op: on ? 1 : 0.4, bg: on ? '#212121' : '#1c1c1c', bd: hit ? '#3f7a5c' : (on ? '#454545' : '#2a2a2a'), fg: hit ? '#96e0ad' : '#f1f1f1', dl: (i * 0.12) + 's' };
        })
      };

      const G = T.stage;
      const b = Math.min(st.b, 7);
      const col = b >= 6 ? 4 : (b >= 5 ? 3 : (b >= 4 ? 2 : (b >= 3 ? 1 : 0)));
      const stl = [[0, 'n'], [0, 'n'], [0, 'n'], [1, 'w'], [2, 'r'], [3, 'w'], [4, 'a'], [4, 'a']][b];
      const ap = [[0, 'n'], [0, 'n'], [1, 'r'], [2, 'w'], [3, 'r'], [4, 'w'], [5, 'a'], [5, 'a']][b];
      const bd = {
        ap: G.ap[ap[0]], apBg: P[ap[1]][0], apFg: P[ap[1]][1],
        st: G.st[stl[0]], stBg: P[stl[1]][0], stFg: P[stl[1]][1],
        left: 'calc(' + (col * 20) + '% + 12px)', top: (col * 45 + 5) + 'px', cardOp: show(b >= 2),
        cols: G.cols.map((name, i) => {
          const cur = b >= 2 && i === col;
          const ghost = i === 0 ? G.ghosts[0] : (i === 4 ? G.ghosts[1] : '');
          return { name: name, bg: cur ? '#1c1c1c' : '#1a1a1a', bd: cur ? '#454545' : '#2a2a2a', fg: cur ? '#f1f1f1' : '#9a9a9a', hasGhost: !!ghost, ghost: ghost };
        }),
        crit: G.crit.map((t, i) => ({ t: t, op: show(b >= 3), bg: b >= 5 ? '#244a35' : '#2a2a2a', fg: b >= 5 ? '#96e0ad' : '#b5b5b5', dl: (i * 0.15) + 's' }))
      };
      const term = [
        [4, '0s', '#f1f1f1', '$ aidford code'],
        [4, '.3s', '#9a9a9a', G.term[0]],
        [5, '0s', '#b5b5b5', G.term[1]],
        [5, '.3s', '#96e0ad', '+ rules/power_outage.py  +48'],
        [5, '.6s', '#96e0ad', '+ tests/test_power_outage.py  +61'],
        [5, '.9s', '#9bcbff', G.term[2]],
        [6, '0s', '#f1f1f1', G.term[3]]
      ].map((l) => ({ op: show(b >= l[0]), tf: b >= l[0] ? 'none' : 'translateY(6px)', dl: b >= l[0] ? l[1] : '0s', fg: l[2], t: l[3] }));
      const bb = [
        { k: 'me', at: 1, icon: I.mic, t: G.say },
        { k: 'bot', at: 3, t: G.plan.t, btn: G.plan.btn, done: G.plan.done },
        { k: 'bot', at: 5, t: G.accept.t, btn: G.accept.btn, done: G.accept.done }
      ].map((x) => this.bubble(x, b, () => this.setState({ b: x.at + 1 })));
      const bcaps = ['09:40', '09:40', '09:42', '09:43', '09:51', '10:05', '18:00'].map((time, i) => {
        const n = i + 1;
        const done = b >= n;
        const cur = b === n;
        return { n: n, time: time, text: G.caps[i], cur: cur ? 'step' : 'false', bg: cur ? '#232a35' : '#1c1c1c', bd: cur ? '#5f7fb0' : '#2f2f2f', fg: done ? '#f1f1f1' : '#9a9a9a', tfg: done ? '#8ab4f8' : '#9a9a9a', go: () => this.setState({ b: n }) };
      });
      const out = b >= 7;
      const bnow = bcaps[Math.max(b, 1) - 1];

      const langs = SHOWN.map((code) => {
        const on = code === lang;
        return { code: code, label: LABEL[code], on: on ? 'true' : 'false', bg: on ? '#3b3b3b' : 'transparent', fg: on ? '#f1f1f1' : '#9a9a9a', bd: on ? '#454545' : '#2f2f2f', pick: () => applyLanguage(code, true) };
      });

      return {
        langs: langs,
        tabs: tabs, head: C.head,
        ph: {
          homeVis: scr === 'home' ? 'visible' : 'hidden', homeDl: scr === 'home' ? '0s' : '0.6s', homeLive: scr === 'home' ? 'yes' : 'no',
          pressed: st.step === 0 ? C.press : 'none',
          talkOp: talkL.op, talkTf: talkL.tf, talkVis: talkL.vis, talkDur: talkL.dur,
          houseOp: houseL.op, houseTf: houseL.tf, houseVis: houseL.vis, houseDur: houseL.dur,
          scene: ['found', 'found', 'warn', 'ask', 'charged'][s], yes: () => this.setState({ step: 4 })
        },
        talk: { title: C.pTitle, ctx: C.pCtx },
        bubbles: bubbles,
        flow: { label: fl[0], dir: fl[1] < 0 ? 'reverse' : 'normal', disp: fl[1] === 0 ? 'none' : 'block' },
        w: { icon: C.wIcon, title: C.wTitle, node: C.node, pill: C.pills[s][0], pillBg: pl[0], pillFg: pl[1], vizOp: s >= 1 ? 1 : 0.45 },
        viz: { car: C.key === 'car', call: C.key === 'call', note: C.key === 'note', power: C.key === 'power', morning: C.key === 'morning' },
        car: car, call: call, note: note, log: log, mo: mo, rows: rows, caps: caps,
        play: { label: st.playing ? T.pause : T.play, icon: st.playing ? I.pause : I.play, pressed: st.playing ? 'false' : 'true' },
        toggle: () => this.setState({ playing: !this.state.playing }),
        trust: [[I.spark, '#8ab4f8'], [I.laptop, '#7fd3c0'], [I.shield, '#eec07e']].map((u, i) => ({ icon: u[0], k: T.trust[i][0], v: T.trust[i][1], c: u[1] })),
        dev1: T.dev1.map((t) => ({ t: t })),
        dev2: T.dev2.map((t) => ({ t: t })),
        bcaps: bcaps, bnow: { time: bnow.time, text: bnow.text }, bb: bb, bd: bd, term: term,
        pb: {
          ctx: out ? G.ctxHome : (b >= 3 ? ['', '', '', '09:42', '09:43', '09:51', '10:05'][b] + ' · ' + G.ctxTask : G.ctxCar),
          micOp: b <= 1 ? 1 : 0,
          houseTf: out ? 'none' : 'translateY(100%)', houseVis: out ? 'visible' : 'hidden', houseDur: out ? '0.5s' : '0s'
        }
      };
    }
  }

  PARTS.Home = Home;
  PARTS.House = House;

  /* ---------- start ---------- */

  function start() {
    app = document.getElementById('app');
    if (!app || !DICT.en) return;
    ['Main', 'Home', 'House'].forEach(function (name) {
      AST[name] = compile(document.getElementById('tpl-' + name.toLowerCase()).content);
    });
    applyLanguage(detectLanguage(), false);
    app.addEventListener('click', function (e) {
      for (var n = e.target; n && n !== app; n = n.parentNode) {
        if (n._on && typeof n._on.click === 'function') { n._on.click(e); return; }
      }
    });
    root = new Main();
    fresh.push(root);
    render();   // builds the page and lets every part start its timers
    render();   // applies what the parts changed on start, before the first paint
    if (location.hash.length > 1) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
