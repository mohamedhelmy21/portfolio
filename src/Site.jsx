import { Component } from 'preact';
import { CH, PROJ, DEEP, UNI, QA, EMAIL, NOTES } from './content.js';
import { SKY, F5, mix, mixH, rnd, hx } from './paint.js';
import { readHash, writeHash } from './address.js';
import { View } from './View.jsx';
import roadPeople from './assets/road-people.webp';
import highSchool from './assets/high-school.webp';
import seniorYear from './assets/senior-year.webp';
import graduation from './assets/graduation.webp';
import service from './assets/service.webp';
import siemens from './assets/siemens.webp';
import today from './assets/today.webp';
import university from './assets/university.webp';

// Order matters: CH[..].sheet in content.js points into this list
const SHEETS = [highSchool, seniorYear, graduation, service, siemens, today, university];
// On a phone: the ground's height in CSS pixels, and his height in drawn pixels
const FEET = 96;
const HEAD = 122;
// Free key from web3forms.com. It is meant to be public. Without it, the form opens the visitor's email app.
const MAIL_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

const HIDE = [0, 1, 2, 3, 4, 5].map(() => ({ x: '-999px', y: '0px', w: '340px' }));
const picture = (src) => {
  const im = new Image();
  im.src = src;
  return im;
};

// The whole site: the road (this.state.map), the full story (state.ch) and the panel (state.panel).
// Both worlds are painted on canvases every frame; values() is what the HTML in View.jsx shows.
export class Site extends Component {
  constructor(props) {
    super(props);
    const i = 0;
    this.x = CH[i].stop;
    this.target = this.x;
    this.dir = 0;
    this.face1 = 1;
    this.t = 0;
    this.bits = [];
    this.imgs = [];
    this.sheet = CH[i].sheet;
    this.salute = 0;
    this.state = { map: i === 0, ch: i, panel: '', proj: 'siemens', pick: '', reply: 'Hey. Pick a question.', sent: '', apps: false };
    this.draft = {};
    this.noteRef = (el) => {
      this.noteEl = el;
    };
    this.sceneRef = (el) => {
      this.cv = el;
    };
    this.rulerRef = (el) => {
      this.ruler = el;
      this.fitKey = '';
    };
    this.faceRef = (el) => {
      this.fc = el;
    };
    this.worldRef = (el) => {
      this.wcv = el;
      this.geoKey = '';
    };
    this.helloRef = (el) => {
      this.helloEl = el;
    };
    this.peopleRef = (el) => {
      this.pcv = el;
      this.geoKey = '';
    };
    this.zoomRef = (el) => {
      this.zoomEl = el;
    };
    this.sideRef = (el) => {
      this.sideEl = el;
    };
    this.mapRef = (el) => {
      this.mapEl = el;
    };
    this.closeRef = (el) => {
      if (el && !this.closeEl) el.focus({ preventScroll: true });
      this.closeEl = el;
    };
  }
  componentDidMount() {
    this.relayBig = picture(roadPeople);
    this.imgs = SHEETS.map(picture);
    this.onPop = (ev) => {
      if (this.goingBack) {
        this.goingBack = false;
        this.syncAddress();
        return;
      }
      this.show((ev.state && ev.state.view) || readHash());
    };
    window.addEventListener('popstate', this.onPop);
    if (window.location.hash) this.show(readHash());
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    // the park's app list starts open only where the whole first screen still fits
    if (window.innerWidth > 760 && window.innerHeight >= 830) this.setState({ apps: true });
    this.last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - this.last) / 1000);
      this.last = now;
      if (this.state.map) {
        this.t += this.still() ? 0 : dt;
        this.drawMap(dt);
      } else {
        this.step(dt);
        this.draw();
      }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('popstate', this.onPop);
  }
  componentDidUpdate(props, was) {
    const st = this.state;
    if (was.panel && !st.panel && this.opener && this.opener.isConnected) this.opener.focus({ preventScroll: true });
    if (was.sent !== st.sent && st.sent && this.noteEl) this.noteEl.scrollIntoView({ block: 'nearest' });
    if (was.map !== st.map || was.ch !== st.ch || was.panel !== st.panel || was.proj !== st.proj) this.syncAddress(was);
  }
  // ---- the address bar, so Back closes a panel or leaves the story, and #contact or #siemens can be shared ----
  syncAddress(was) {
    if (this.goingBack) return;
    // via: an app's page opened from the Family Park page, so Back returns there
    const { map, ch, panel, proj, via } = this.state,
      view = { map, ch, panel, proj, via: !!(panel && via) },
      depth = (s) => (s.map ? 0 : 1) + (s.panel ? (s.via ? 2 : 1) : 0);
    const mine = (history.state && history.state.mine) || 0,
      d = was ? depth(view) - depth(was) : 0,
      url = location.pathname + location.search + writeHash(view);
    if (this.popped) {
      this.popped = false;
      history.replaceState({ view, mine }, '', url);
    } else if (d > 0) history.pushState({ view, mine: mine + 1 }, '', url);
    else if (d < 0 && mine > 0) {
      this.goingBack = true;
      history.go(Math.max(d, -mine));
    } else history.replaceState({ view, mine }, '', url);
  }
  show(view) {
    const st = this.state,
      moved = view.map !== st.map || (!view.map && view.ch !== st.ch);
    if (!moved && view.panel === st.panel && view.proj === st.proj) return;
    this.popped = true;
    if (moved && !view.map) {
      this.enter(view.ch)();
      this.setState({ panel: view.panel, proj: view.proj, via: view.via });
    } else if (moved) {
      this.toMap();
      this.setState({ panel: view.panel, proj: view.proj, via: view.via });
    } else this.setState({ panel: view.panel, proj: view.proj, via: view.via });
  }
  toMap() {
    this.dir = 0;
    this.sheet = CH[0].sheet;
    this.setState({ map: true, panel: '' });
    requestAnimationFrame(() => {
      this.mapEl.scrollTop = this.keepAt || 0;
      this.sp = null;
    });
  }
  // ---- the message box ----
  send = async (ev) => {
    ev.preventDefault();
    const form = ev.currentTarget,
      f = Object.fromEntries(new FormData(form));
    if (f.botcheck || this.state.sent === 'sending') return;
    if (!MAIL_KEY) {
      this.setState({ sent: 'app' });
      location.href =
        'mailto:' +
        EMAIL +
        '?subject=' +
        encodeURIComponent('Message from ' + f.name) +
        '&body=' +
        encodeURIComponent(f.message + '\n\n' + f.name + '\n' + f.email);
      return;
    }
    this.setState({ sent: 'sending' });
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          access_key: MAIL_KEY,
          subject: 'Portfolio message from ' + f.name,
          name: f.name,
          email: f.email,
          replyto: f.email,
          message: f.message,
        }),
      });
      const answer = await r.json().catch(() => ({}));
      if (!r.ok || !answer.success) throw new Error('not sent');
      this.draft = {};
      form.reset();
      this.setState({ sent: 'yes' });
    } catch {
      this.setState({ sent: 'no' });
    }
  };
  // the stop grows until you are standing in the full scene
  zoomIn(i) {
    return () => {
      const p = (this.state.spots || {})[i],
        el = this.zoomEl,
        go = this.enter(i % 8 || 1);
      if (this.still() || !p || !el || !el.animate) return go();
      el.style.transformOrigin = p.x + 'px ' + (p.y - 50) + 'px';
      this.mapEl.style.overflow = 'hidden';
      if (this.sideEl) this.sideEl.animate([{ opacity: 1 }, { opacity: 0, offset: 0.25 }, { opacity: 0 }], { duration: 750 });
      el.querySelectorAll('.rc').forEach((b) => b.animate([{ opacity: 1 }, { opacity: 0, offset: 0.3 }, { opacity: 0 }], { duration: 750 }));
      const e = el.getBoundingClientRect(),
        v = this.mapEl.getBoundingClientRect(),
        mv = (i % 8 ? [v.left + v.width / 2 - e.left - p.x, v.top + v.height / 2 - e.top - p.y + 50] : [0, 0]).map(Math.round),
        o = p.x + 'px ' + (p.y - 50) + 'px',
        a = el.animate(
          [
            { transformOrigin: o, transform: 'translate(0px, 0px) scale(1)', opacity: 1 },
            { transformOrigin: o, transform: 'translate(' + mv[0] + 'px, ' + mv[1] + 'px) scale(4)', opacity: 1, offset: 0.8 },
            { transformOrigin: o, transform: 'translate(' + mv[0] + 'px, ' + mv[1] + 'px) scale(4.6)', opacity: 0 },
          ],
          { duration: 750, easing: 'cubic-bezier(.6,0,.8,.4)' },
        );
      a.onfinish = () => {
        this.mapEl.style.overflow = '';
        this.mapEl.style.overflowX = 'hidden';
        this.mapEl.style.overflowY = 'auto';
        go();
      };
    };
  }
  enter(i) {
    return () => {
      if (this.state.map && this.mapEl) this.keepAt = this.mapEl.scrollTop;
      this.dir = 0;
      this.sheet = CH[i].sheet;
      this.x = this.still() ? CH[i].stop : Math.max(610, CH[i].from + 30);
      this.target = CH[i].stop;
      this.setState({ map: false, ch: i, panel: '', pick: '' });
    };
  }
  curve(P) {
    const out = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[Math.max(0, i - 1)],
        b = P[i],
        c = P[i + 1],
        d = P[Math.min(P.length - 1, i + 2)];
      for (let k = 0; k < 40; k++) {
        const t = k / 40,
          q = (n) =>
            0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t);
        out.push([q(0), q(1)]);
      }
    }
    out.push(P[P.length - 1]);
    return out;
  }
  q(x, y, w, h, c) {
    this.R(x, y - h, w, h, c);
  } // y = bottom edge on the map
  // ---- the road: one long world, walked by scrolling ----
  // Everything is in map pixels. P = the road; stops = the points where each earlier version waits, newest first
  // Each version waits at the entrance of his own area, so he is the one who walks through it. The bare layout
  // below is moved apart by band: k = 1 service ... 6 high school. A band's card and landmark move together, and
  // the stretch of road after it drops further, onto the next area's ground, where the next version waits.
  geoRoad(small) {
    const g = this.geoBase(small),
      [T, E, C, V] = small ? [70, 56, 0, 20] : [84, 80, 48, 30],
      band = (k) => T + (k > 1 ? V + (k - 1) * (E - C) : 0),
      run = (k) => (k > 5 ? band(6) : band(k) + E + (k === 1 ? V : 0));
    const RUN = small
        ? [
            [5, 9],
            [12, 15],
            [18, 22],
            [25, 28],
            [31, 35],
            [38, 99],
          ]
        : [
            [5, 10],
            [13, 17],
            [19, 24],
            [27, 31],
            [33, 38],
            [41, 99],
          ],
      HEAD = small
        ? [
            [62, 96],
            [62, 128],
            [68, 180],
            [100, 234],
            [150, 240],
            [174, 286],
          ]
        : [
            [404, 248],
            [480, 314],
            [500, 376],
            [556, 408],
            [628, 412],
            [678, 462],
          ];
    const road = g.P.map(([x, y], i) => {
        const r = RUN.findIndex((a) => i >= a[0] && i <= a[1]);
        return [x, y + (r >= 0 ? run(r + 1) : band(RUN.filter((a) => a[1] < i).length + 1))];
      }).slice(4),
      n = HEAD.length - 4,
      dn = (o, k) => {
        const a = o.slice();
        a[1] += band(k);
        return a;
      };
    const base = [g.stage[1], g.siem[1], g.campus[1], g.uni[1]].map((y, i) => y + band(i + 2) + (small ? 45 : 58));
    return {
      ...g,
      P: HEAD.concat(road),
      stops: [4].concat(g.meet.map((i) => i + n)),
      end: g.end + n,
      h: g.h + band(6),
      d1: small ? 232 : 385,
      river: g.wheel[3] + T + (small ? 64 : 62),
      d2: base[0],
      d3: base[1],
      d4: base[2],
      d5: base[3],
      c: g.c.map((o, i) => dn(o, i + 1)),
      tents: g.tents.map((o) => dn(o, 1)),
      pyr: g.pyr.map((o) => dn(o, 1)),
      wheel: [g.wheel[0], g.wheel[1] + T, g.wheel[2], g.wheel[3] + T],
      stage: dn(g.stage, 2),
      siem: dn(g.siem, 3),
      campus: dn(g.campus, 4),
      pwc: dn(g.pwc, 4),
      uni: dn(g.uni, 5),
      school: dn(g.school, 6),
      sign: dn(g.sign, 6),
      offer: dn(g.offer, 6),
      clear: g.clear.map((o, i) => (i ? dn(o, Math.min(i, 6)) : o)),
    };
  }
  geoBase(small) {
    return small
      ? {
          w: 195,
          h: 2377,
          small,
          P: [
            [62, 96],
            [62, 128],
            [112, 152],
            [166, 248],
            [172, 348],
            [166, 443],
            [128, 506],
            [100, 510],
            [58, 510],
            [30, 530],
            [22, 598],
            [22, 698],
            [34, 798],
            [72, 842],
            [128, 844],
            [164, 864],
            [172, 938],
            [172, 1038],
            [166, 1128],
            [128, 1186],
            [100, 1190],
            [58, 1190],
            [30, 1210],
            [22, 1278],
            [22, 1378],
            [34, 1478],
            [72, 1522],
            [128, 1524],
            [164, 1544],
            [172, 1618],
            [172, 1718],
            [166, 1808],
            [128, 1866],
            [100, 1870],
            [58, 1870],
            [30, 1890],
            [22, 1958],
            [22, 2058],
            [34, 2158],
            [72, 2202],
            [128, 2204],
            [160, 2226],
            [160, 2288],
          ],
          start: 1,
          meet: [8, 14, 21, 27, 34],
          end: 42,
          left: [
            [0, 4],
            [2000, 4],
          ],
          right: [
            [0, 192],
            [2000, 192],
          ],
          top: 6,
          d1: 358,
          river: 698,
          d2: 888,
          d3: 1218,
          d4: 1558,
          d5: 1890,
          c: [
            [8, 230],
            [40, 544],
            [8, 894],
            [40, 1226],
            [8, 1574],
            [40, 1908],
          ],
          cw: 142,
          ch: 146,
          offer: [130, 2238],
          siem: [76, 1148],
          campus: [94, 1482],
          pwc: [146, 1482],
          uni: [76, 1826],
          school: [118, 2160],
          sign: [160, 2280],
          gate: [62, 104],
          cab: [40, 218],
          hello: [98, 44],
          tents: [[50, 468]],
          pyr: [[36, 414, 34]],
          wheel: [112, 400, 28, 444],
          stage: [122, 804, 122],
          clear: [
            [0, 10, 195, 214],
            [0, 364, 150, 109],
            [46, 698, 149, 112],
            [0, 1054, 150, 100],
            [46, 1380, 149, 110],
            [0, 1734, 150, 100],
            [46, 2064, 149, 104],
            [0, 2218, 141, 90],
            [135, 2272, 60, 40],
          ],
        }
      : {
          w: 720,
          h: 2714,
          small,
          P: [
            [404, 248],
            [480, 314],
            [566, 322],
            [644, 366],
            [674, 470],
            [646, 590],
            [548, 644],
            [430, 650],
            [336, 650],
            [200, 654],
            [92, 696],
            [56, 790],
            [66, 900],
            [128, 984],
            [250, 1014],
            [420, 1014],
            [540, 1020],
            [640, 1070],
            [676, 1180],
            [648, 1310],
            [548, 1384],
            [430, 1390],
            [336, 1390],
            [200, 1394],
            [92, 1436],
            [56, 1530],
            [66, 1640],
            [128, 1724],
            [250, 1754],
            [420, 1754],
            [540, 1760],
            [640, 1810],
            [676, 1920],
            [648, 2050],
            [548, 2124],
            [430, 2130],
            [336, 2130],
            [200, 2134],
            [92, 2176],
            [56, 2270],
            [66, 2380],
            [128, 2464],
            [250, 2494],
            [420, 2494],
            [494, 2514],
            [530, 2586],
          ],
          start: 1,
          meet: [9, 16, 23, 30, 37],
          end: 45,
          left: [
            [0, 322],
            [330, 318],
            [430, 120],
            [500, 16],
            [2000, 12],
          ],
          right: [
            [0, 640],
            [180, 690],
            [330, 708],
            [2000, 706],
          ],
          top: 128,
          d1: 440,
          river: 806,
          d2: 1140,
          d3: 1520,
          d4: 1890,
          d5: 2260,
          c: [
            [414, 398],
            [138, 768],
            [414, 1128],
            [138, 1506],
            [414, 1868],
            [138, 2246],
          ],
          cw: 170,
          ch: 146,
          offer: [482, 2534],
          siem: [176, 1342],
          campus: [476, 1698],
          pwc: [604, 1698],
          uni: [176, 2082],
          school: [520, 2438],
          sign: [530, 2578],
          gate: [404, 262],
          cab: [669, 272],
          hello: [506, 184],
          tents: [
            [92, 602],
            [190, 608],
          ],
          pyr: [
            [150, 536, 74],
            [78, 540, 46],
          ],
          wheel: [276, 520, 50, 604],
          stage: [520, 956, 230],
          clear: [
            [340, 130, 345, 172],
            [30, 460, 320, 160],
            [390, 830, 270, 135],
            [40, 1200, 290, 150],
            [380, 1575, 285, 132],
            [20, 1945, 310, 145],
            [380, 2308, 290, 138],
            [300, 2514, 195, 120],
            [520, 2540, 90, 50],
          ],
        };
  }
  nz(x, y, k) {
    if (!this.tab) {
      this.tab = new Float32Array(4096);
      for (let i = 0; i < 4096; i++) this.tab[i] = rnd(i + 5);
    }
    const T = this.tab,
      i = Math.floor(x),
      j = Math.floor(y),
      f = (a, b) => T[(a * 73 + b * 1361 + k * 397) & 4095],
      u = x - i,
      v = y - j,
      a = u * u * (3 - 2 * u),
      b = v * v * (3 - 2 * v);
    return (f(i, j) * (1 - a) + f(i + 1, j) * a) * (1 - b) + (f(i, j + 1) * (1 - a) + f(i + 1, j + 1) * a) * b;
  }
  // the road cut into steps of one pixel, so a distance is an index
  measure(P) {
    const c = this.curve(P),
      pts = [],
      at = [];
    let acc = 0;
    for (let i = 0; i < c.length; i++) {
      if (i % 40 === 0) at[i / 40] = pts.length;
      if (i === c.length - 1) {
        pts.push(c[i]);
        break;
      }
      const p = c[i],
        n = c[i + 1],
        L = Math.hypot(n[0] - p[0], n[1] - p[1]);
      while (acc < L) {
        const t = acc / L;
        pts.push([p[0] + (n[0] - p[0]) * t, p[1] + (n[1] - p[1]) * t]);
        acc += 1;
      }
      acc -= L;
    }
    at[P.length - 1] = pts.length - 1;
    return { pts, at };
  }
  buildRoad(geo, h) {
    const w = geo.w,
      cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const g = cv.getContext('2d'),
      im = g.createImageData(w, h),
      D = new Float32Array(w * h),
      px = new Uint32Array(im.data.buffer);
    const col = (c) => {
      const p = hx(c);
      return ((255 << 24) | (p[2] << 16) | (p[1] << 8) | p[0]) >>> 0;
    };
    const edge = (E, y) => {
      let i = 0;
      while (i < E.length - 2 && y > E[i + 1][0]) i++;
      const t = Math.max(0, Math.min(1, (y - E[i][0]) / (E[i + 1][0] - E[i][0])));
      return E[i][1] + (E[i + 1][1] - E[i][1]) * t * t * (3 - 2 * t);
    };
    const G1 = ['#9ccc74', '#8dc067', '#7fb35c', '#73a653'].map(col),
      DS = ['#f0d8a2', '#e8cc93', '#dfc083', '#d3b173'].map(col),
      CT = ['#c3cbc8', '#b7c0be', '#abb5b4', '#9faaa9'].map(col),
      CP = ['#8dcb84', '#7ebd78', '#70ae6d', '#64a063'].map(col),
      UN = ['#b4d68a', '#a6ca7d', '#98bd71', '#8bb066'].map(col),
      SC = ['#d3d79a', '#c7cc8c', '#bac07e', '#aeb473'].map(col),
      G2 = ['#a5d06f', '#96c464', '#87b75a', '#7aa951'].map(col);
    const sea = col('#1f4a7c'),
      s1 = col('#64b7cb'),
      s2 = col('#3f8fb4'),
      s3 = col('#2c6a9c'),
      sand = col('#f3dfae'),
      wet = col('#dcc28a'),
      cl = col('#a97c50'),
      cl2 = col('#7f5a3e'),
      r1 = col('#3c8fb8'),
      r2 = col('#55a7c8'),
      bank = col('#5f9a4c');
    const rv = (x) => geo.river + Math.sin(x / 70) * (geo.small ? 5 : 13) + Math.sin(x / 23) * 3,
      hw = geo.small ? 17 : 21;
    for (let y = 0; y < h; y++) {
      const L = edge(geo.left, y),
        R = edge(geo.right, y);
      for (let x = 0; x < w; x++)
        D[y * w + x] =
          Math.min(x - L, R - x, (y - geo.top) * 1.1, (h - (geo.small ? 34 : 56) - y) * 1.1) +
          (this.nz(x / 34, y / 34, 1) - 0.5) * (geo.small ? 10 : 30) +
          (this.nz(x / 9, y / 9, 2) - 0.5) * 6;
    }
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x,
          d = D[i],
          dz = (x + y) & 1;
        let c;
        if (d > 0) {
          const n = this.nz(x / 22, y / 15, 3) * 0.6 + this.nz(x / 6, y / 5, 4) * 0.4 + (dz - 0.5) * 0.1,
            k = n > 0.64 ? 0 : n > 0.47 ? 1 : n > 0.3 ? 2 : 3;
          const j = (this.nz(x / 30, y / 24, 6) - 0.5) * 120 + (this.nz(x / 7, y / 6, 7) - 0.5) * 34 + (dz - 0.5) * 12,
            e = y - rv(x) + (this.nz(x / 14, y / 14, 8) - 0.5) * 7;
          if (Math.abs(e) < hw) c = Math.abs(e) > hw - 3 ? s1 : k < 2 ? r2 : r1;
          else if (e < 0 && e > -hw - 9 - j * 0.12) c = k < 2 ? G2[2] : bank;
          else if (e > 0) c = (y + j < geo.d2 ? G2 : y + j < geo.d3 ? CT : y + j < geo.d4 ? CP : y + j < geo.d5 ? UN : SC)[k];
          else c = y + j < geo.d1 ? G1[k] : DS[k];
          if (d < 7 && Math.abs(e) >= hw) c = d < 2 ? wet : sand;
        } else {
          let q = 0;
          for (let j = 1; j <= 7; j++)
            if (y - j >= 0 && D[i - j * w] > 0) {
              q = j;
              break;
            }
          c = q ? (q < 4 ? cl : cl2) : d > -7 ? s1 : d > -14 && (d > -11 || dz) ? s2 : d > -26 && (d > -22 || dz) ? s3 : sea;
        }
        px[i] = c;
      }
    g.putImageData(im, 0, 0);
    const keep = this.g;
    this.g = g;
    this.ox = this.oy = 0;
    const m = this.measure(geo.P),
      rd = m.pts,
      W = geo.small ? 20 : 26,
      blob = (p, s, c) => {
        for (let j = -s; j <= s; j++) {
          const q = Math.round(Math.sqrt(s * s - j * j));
          this.R(p[0] - q, p[1] + j * 0.72, q * 2, 1, c);
        }
      };
    // open sand dunes, then the road
    for (let k = 0; k < (geo.small ? 14 : 44); k++) {
      const x = 20 + rnd(k + 31) * (w - 60),
        y = geo.d1 + 40 + rnd(k + 63) * (geo.river - geo.d1 - 90),
        n = 16 + rnd(k) * 22;
      for (let i = 0; i < n; i++) this.R(x + i, y - Math.sin((i / n) * 3.14) * 5, 1, 2, i > n * 0.55 ? '#c9a566' : '#f6e3b4');
    }
    rd.forEach((p) => blob([p[0], p[1] + 2], W / 2 + 2, '#8a6b4c'));
    rd.forEach((p) => blob(p, W / 2, '#f3e2b6'));
    rd.forEach((p, i) => {
      if (i % 3 === 0) this.R(p[0] + (rnd(i) - 0.5) * W * 0.9, p[1] + (rnd(i + 9) - 0.5) * W * 0.55, 2, 1, i % 2 ? '#dcc593' : '#fff3cf');
    });
    // a wooden bridge where the road crosses the river
    const cross = rd.filter((p) => Math.abs(p[1] - rv(p[0])) < hw + 6);
    if (cross.length) {
      const y0 = Math.round(cross[0][1]),
        y1 = Math.round(cross[cross.length - 1][1]);
      let n = 0;
      for (let y = y0; y < y1; y++) {
        const p = cross[Math.min(cross.length - 1, Math.round(((y - y0) / (y1 - y0)) * cross.length))],
          x = Math.round(p[0]) - W / 2 - 1,
          c = n++ % 6;
        this.R(x, y, W + 2, 1, c === 5 ? '#6d4a30' : c === 0 ? '#c99a63' : '#b38351');
        this.R(x - 3, y, 3, 1, '#7a5436');
        this.R(x + W + 2, y, 3, 1, '#7a5436');
        if (n % 13 < 4) {
          this.R(x - 4, y - 3, 4, 2, '#d9ac74');
          this.R(x + W + 2, y - 3, 4, 2, '#d9ac74');
        }
      }
    }
    // where each version of him waits
    geo.stops
      .map((i) => geo.P[i])
      .concat([geo.P[geo.end]])
      .forEach((p) => {
        blob([p[0], p[1] + 1], 19, '#12183a');
        blob(p, 18, '#ffffff');
        blob(p, 14, '#ffd35c');
      });
    // trees, palms, rocks and flowers wherever there is room
    const inBox = (x, y, b, m) => x > b[0] - m && x < b[0] + b[2] + m && y > b[1] - 6 && y < b[1] + b[3] + 34,
      deco = [];
    const split = geo.siem[1] - (geo.small ? 150 : 50),
      last = geo.uni[1] - (geo.small ? 136 : 70);
    for (const [from, to, most, seed] of [
      [geo.top + 24, split, geo.small ? 48 : 175, 0],
      [split, last, geo.small ? 40 : 145, 7000],
      [last, h - 70, geo.small ? 34 : 120, 14000],
    ])
      for (let n = 0, i = 0; n < most && i < 5000; i++) {
        const k = i + seed;
        const x = Math.round(12 + rnd(k * 3 + 1) * (w - 24)),
          y = Math.round(from + rnd(k * 3 + 2) * (to - from)),
          v = rnd(k + 77),
          tiny = v > 0.62;
        if (D[y * w + x] < 14) continue;
        if (Math.abs(y - rv(x)) < hw + 14 || (y > rv(x) - 40 && y < rv(x) + 60 && x < (geo.small ? 60 : 110))) continue;
        if (rd.some((p, i) => i % 5 === 0 && Math.abs(p[0] - x) < W / 2 + 13 && y > p[1] - 11 && y < p[1] + (tiny ? 16 : 46))) continue;
        if (geo.stops.concat([geo.end]).some((i) => Math.abs(geo.P[i][0] - x) < 48 && y > geo.P[i][1] - 20 && y < geo.P[i][1] + 58)) continue;
        if (geo.clear.some((b) => inBox(x, y, b, 14)) || geo.c.some((c) => inBox(x, y, [c[0], c[1], geo.cw + 10, geo.ch], 8))) continue;
        if (deco.some((o) => Math.abs(o.x - x) < (tiny ? 13 : 21) && Math.abs(o.y - y) < 13)) continue;
        const wob = (this.nz(x / 30, y / 24, 6) - 0.5) * 120;
        deco.push({ x, y, v, z: y > rv(x) ? (y + wob < geo.d2 ? 2 : y + wob < geo.d3 ? 3 : y + wob < geo.d5 ? 2 : 4) : y + wob < geo.d1 ? 0 : 1 });
        n++;
      }
    const marks = [
      [geo.gate[1], () => this.gateR(geo)],
      [geo.wheel[3], () => this.campR(geo)],
      [geo.stage[1], () => this.stageR(geo)],
      [geo.siem[1], () => this.siemensR(geo)],
      [
        geo.campus[1],
        () => {
          this.campusR(geo);
          this.pwcR(geo);
        },
      ],
      [geo.uni[1], () => this.uniR(geo)],
      [geo.school[1], () => this.schoolR(geo)],
      [geo.sign[1], () => this.startR(geo)],
    ];
    deco
      .map((o) => [o.y, () => this.plant(o)])
      .concat(marks)
      .sort((a, b) => a[0] - b[0])
      .forEach((o) => o[1]());
    this.g = keep;
    const wet2 = [];
    for (let k = 0; wet2.length < (geo.small ? 20 : 170) && k < 4000; k++) {
      const x = Math.round(rnd(k + 5000) * (w - 12)),
        y = Math.round(rnd(k + 9000) * (h - 4));
      if (D[y * w + x] < -22) wet2.push([x, y, k]);
    }
    return { cv, m, geo, waves: wet2 };
  }
  plant(o) {
    const { x, y, v, z } = o,
      q = (a, b, c, d, e) => this.q(x + a, y - b, c, d, e);
    this.g.globalAlpha = 0.18;
    this.q(x - 9, y + 2, 20, 4, '#12183a');
    this.g.globalAlpha = 1;
    if (z === 3) {
      // town: lamps, benches, planters, round trees
      if (v > 0.84) {
        q(-9, 5, 19, 3, '#9a6b42');
        q(-9, 9, 19, 2, '#b98352');
        q(-8, 0, 2, 5, '#4a5468');
        q(7, 0, 2, 5, '#4a5468');
      } else if (v > 0.6) {
        q(-8, 0, 17, 6, '#8d6f5a');
        q(-8, 5, 17, 1, '#b08e74');
        q(-7, 6, 15, 5, '#4a8b4c');
        q(-4, 10, 8, 3, '#6bae66');
      } else if (v > 0.34) {
        q(0, 0, 2, 30, '#3c465c');
        q(-2, 0, 6, 2, '#2c3448');
        q(-3, 28, 8, 6, '#3c465c');
        q(-2, 29, 6, 4, '#ffe39a');
      } else {
        q(-1, 0, 4, 10, '#694833');
        q(-8, 9, 18, 14, '#3f7d49');
        q(-6, 7, 14, 18, '#3f7d49');
        q(-5, 15, 10, 8, '#56985a');
        q(-3, 19, 5, 3, '#74b86a');
      }
      return;
    }
    if (v > 0.82) {
      if (z === 1) {
        q(-6, 0, 13, 6, '#b58f5a');
        q(-4, 5, 8, 3, '#d9b678');
        q(3, 0, 4, 4, '#96713f');
      } else {
        const c = ['#ffffff', '#ffd35c', '#ff9d8a'][Math.floor(v * 90) % 3];
        [
          [-7, 1],
          [0, 4],
          [6, 0],
        ].forEach((p) => {
          q(p[0], p[1], 1, 4, '#4f8a4a');
          q(p[0] - 1, p[1] + 4, 3, 3, c);
          q(p[0], p[1] + 5, 1, 1, '#c98a2c');
        });
      }
    } else if (v > 0.62) {
      if (z === 1) {
        q(-7, 0, 4, 7, '#a3a35a');
        q(-1, 0, 3, 10, '#8d9150');
        q(4, 0, 4, 6, '#a3a35a');
      } else {
        q(-8, 0, 17, 8, '#4d8a4b');
        q(-6, 7, 13, 4, '#5f9f55');
        q(-4, 8, 5, 2, '#7bb868');
      }
    } else if (z === 1 || (z === 0 && v > 0.46) || (z === 4 && v > 0.3)) {
      for (let j = 0; j < 27; j++) q(Math.round((j * j) / 260), j, 4, 1, j % 5 === 0 ? '#5f452f' : '#7d5b3e');
      const t = '#3b7546',
        l = '#57995a';
      [
        [-13, 24, 13, 3],
        [4, 24, 13, 3],
        [-15, 20, 5, 4],
        [15, 20, 5, 4],
        [-8, 18, 4, 5],
        [9, 18, 4, 5],
      ].forEach((r) => q(...r, t));
      q(-10, 27, 12, 3, l);
      q(4, 27, 12, 3, l);
      q(-3, 29, 11, 3, '#6fb068');
      q(1, 21, 3, 3, '#b3672d');
    } else {
      q(-2, 0, 5, 9, '#694833');
      q(1, 0, 2, 9, '#553826');
      q(-11, 8, 23, 12, '#38733f');
      q(-9, 18, 19, 7, '#4a8b4c');
      q(-6, 24, 13, 5, '#5a9d58');
      q(-9, 13, 8, 5, '#4a8b4c');
      q(-5, 20, 7, 4, '#74b86a');
      q(3, 14, 5, 3, '#4a8b4c');
    }
  }
  txt(s, x, y, k, c) {
    let cx = x;
    for (const l of s) {
      const f = F5[l];
      if (f) for (let i = 0; i < 25; i++) if (f[i] === '1') this.R(cx + (i % 5) * k, y + Math.floor(i / 5) * k, k, k, c);
      cx += (l === ' ' ? 3 : 6) * k;
    }
  }
  // Still parts of each landmark go into the land; what moves is drawn every frame by liveR
  gateR(geo) {
    const [x, y] = geo.gate,
      q = (a, b, c, d, e) => this.q(x + a, y - b, c, d, e);
    this.g.globalAlpha = 0.2;
    this.q(x - 52, y + 6, 112, 8, '#12183a');
    this.g.globalAlpha = 1;
    q(-36, 0, 72, 66, '#ffe9a8');
    q(-28, 0, 56, 66, '#fff2c6');
    q(-16, 0, 32, 66, '#fffbe6');
    [-48, 36].forEach((a) => {
      q(a, 0, 12, 66, '#4c5fc0');
      q(a, 0, 4, 66, '#7d90ee');
      q(a + 10, 0, 2, 66, '#33408c');
      q(a - 2, 0, 16, 5, '#33408c');
    });
    q(-54, 64, 108, 24, '#2f3b8c');
    q(-54, 86, 108, 2, '#7d90ee');
    q(-54, 64, 108, 2, '#222c6e');
    this.txt('NEXT LEVEL', x - 28, y - 78, 1, '#ffffff');
    const [a, b] = geo.cab,
      c = (m, n, o, p, e) => this.q(a + m, b - n, o, p, e);
    this.g.globalAlpha = 0.2;
    this.q(a - 16, b + 4, 38, 6, '#12183a');
    this.g.globalAlpha = 1;
    c(-14, 0, 28, 54, '#c23b22');
    c(10, 0, 4, 54, '#8f2616');
    c(-16, 50, 32, 11, '#ffd35c');
    c(-16, 50, 32, 2, '#d79f2c');
    c(-10, 28, 20, 17, '#101430');
    c(-18, 21, 36, 5, '#5a1a10');
    c(-11, 26, 2, 5, '#ffffff');
    c(-12, 30, 1, 1, '#ffffff');
    c(2, 25, 3, 2, '#ffd35c');
    c(7, 25, 3, 2, '#5fe08a');
    c(-8, 5, 16, 11, '#a83019');
    this.txt('AI', a - 5, b - 58, 1, '#8f2616');
  }
  campR(geo) {
    geo.pyr.forEach(([x, y, s]) => {
      for (let j = 0; j < s; j++) {
        this.R(x - (s - j), y - j, s - j, 1, j % 6 === 0 ? '#c9a566' : '#ddbc7c');
        this.R(x, y - j, s - j, 1, j % 6 === 0 ? '#a3804c' : '#b8945c');
      }
    });
    geo.tents.forEach(([x, y], n) => {
      this.g.globalAlpha = 0.2;
      this.q(x - 44, y + 4, 92, 7, '#12183a');
      this.g.globalAlpha = 1;
      for (let j = 0; j < 46; j++) {
        const w = 84 - j * 1.32;
        this.q(x - w / 2, y - j, w, 1, j % 12 < 1 ? '#746a4c' : j > 40 ? '#b0a27a' : '#978a6b');
        this.q(x + w / 2 - w * 0.24, y - j, w * 0.24, 1, '#82775a');
      }
      for (let j = 0; j < 32; j++) this.q(x - (15 - j * 0.47), y - j, 30 - j * 0.94, 1, '#2c2a3c');
      for (let j = 0; j < 30; j += 1) this.q(x - 15 + j * 0.47 - 3, y - j, 3, 1, '#b0a27a');
      this.q(x - 1, y - 45, 2, 5, '#5c533f');
    });
    const [cx, cy, R, by] = geo.wheel;
    this.g.globalAlpha = 0.2;
    this.q(cx - R * 0.7, by + 4, R * 1.5, 7, '#12183a');
    this.g.globalAlpha = 1;
    for (let j = 0; j < by - cy; j++) {
      const t = j / (by - cy);
      this.q(cx - t * R * 0.55 - 1, cy + j, 4, 1, '#3d5a9a');
      this.q(cx + t * R * 0.55 - 1, cy + j, 4, 1, '#2f4784');
    }
    this.q(cx - 38, by + 1, 78, 13, '#12183a');
    this.q(cx - 37, by, 76, 11, '#ffd35c');
    this.txt('FAMILY PARK', cx - 30, by - 8, 1, '#12183a');
    if (!geo.small) {
      [
        [40, 0],
        [48, 0],
        [44, 8],
      ].forEach(([a, b]) => {
        const x = geo.tents[0][0] + a,
          y = geo.tents[0][1] - b + 4;
        this.q(x, y, 9, 8, '#6f7a45');
        this.q(x, y - 7, 9, 1, '#909c5e');
        this.q(x + 3, y, 2, 8, '#55602f');
      });
    }
  }
  stageR(geo) {
    const [x, y, w] = geo.stage,
      h = geo.small ? 74 : 92,
      q = (a, b, c, d, e) => this.q(x + a, y - b, c, d, e),
      H = w / 2;
    this.g.globalAlpha = 0.2;
    this.q(x - H - 4, y + 6, w + 14, 9, '#12183a');
    this.g.globalAlpha = 1;
    q(-H, 0, w, 12, '#7b3b46');
    q(-H, 10, w, 3, '#b0606a');
    for (let i = 0; i < w; i += 12) q(-H + i, 0, 1, 10, '#5f2c36');
    q(-H + 8, 13, w - 16, h, '#5b3150');
    for (let i = 0; i < w - 18; i += 9) {
      q(-H + 9 + i, 13, 4, h, '#70416a');
      q(-H + 9 + i, 13, 1, h, '#8a5580');
    }
    q(-H + 2, 13, 11, h + 4, '#4a2c48');
    q(H - 13, 13, 11, h + 4, '#4a2c48');
    q(-H + 2, 13, 3, h + 4, '#6c4468');
    q(-H - 4, h + 14, w + 8, 14, '#4a2c48');
    q(-H - 4, h + 26, w + 8, 2, '#8a5580');
    q(-44, h - 22, 88, 22, '#c98a2c');
    q(-42, h - 20, 84, 18, '#ffe3a6');
    this.txt('TOP OF CLASS', x - 33, y - h + 9, 1, '#4a2c48');
    q(-9, 13, 18, 22, '#8a5a34');
    q(-11, 33, 22, 3, '#b37a48');
    q(-3, 20, 6, 6, '#ffd35c');
    const n = geo.small ? 5 : 9,
      gap = (w - 26) / n;
    for (let r = 0; r < 1; r++)
      for (let i = 0; i < n; i++) {
        const a = -H + 20 + i * gap;
        q(a - 1, -7, 17, 12, '#2c2942');
        q(a + 3, 4, 9, 6, i % 3 ? '#8a5a3c' : '#b67d57');
        q(a - 1, 9, 17, 3, '#1c1a2c');
        q(a + 4, 11, 7, 3, '#2c2942');
        q(a + 14, 4, 1, 6, '#ffc629');
      }
  }
  tower(x, y, w, h, c) {
    // c = wall, shade, glass, roof
    const q = (a, b, d, e, f) => this.q(x + a, y - b, d, e, f);
    q(0, 0, w, h, c[0]);
    q(w - 7, 0, 7, h, c[1]);
    q(-2, h, w + 4, 4, c[3]);
    q(-2, 0, w + 4, 5, c[1]);
    for (let j = 24; j < h - 8; j += 10)
      for (let i = 5; i < w - 12; i += 9) {
        const on = rnd(i * 7 + j * 3 + w) > 0.76;
        q(i, j, 6, 6, on ? '#ffe39a' : c[2]);
        q(i, j + 4, 6, 2, on ? '#fff3c9' : '#e2f3f8');
      }
  }
  // a tower with a name on it and a door
  named(x, y, w, h, c, t) {
    const q = (a, b, d, e, f) => this.q(x + a, y - b, d, e, f),
      m = w / 2,
      n = t.length * 6 + 7;
    this.tower(x, y, w, h, c);
    q(m - n / 2 - 1, h - 16, n + 2, 13, '#12183a');
    q(m - n / 2, h - 15, n, 11, '#ffffff');
    this.txt(t, x + m - n / 2 + 4, y - h + 7, 1, '#12183a');
    q(m - 11, 0, 22, 18, '#12183a');
    q(m - 9, 0, 8, 16, '#bfe4ee');
    q(m + 1, 0, 8, 16, '#9fd0de');
    q(m - 14, 18, 28, 4, '#ffd35c');
  }
  siemensR(geo) {
    const [x, y] = geo.siem,
      sm = geo.small,
      h = sm ? 68 : 104,
      S = sm ? 26 : 34;
    this.g.globalAlpha = 0.2;
    this.q(x - (sm ? 66 : 124), y + 6, sm ? 134 : 250, 9, '#12183a');
    this.g.globalAlpha = 1;
    this.tower(x - (sm ? 64 : 88), y, sm ? 30 : 42, sm ? 44 : 66, ['#c9b79a', '#a8967a', '#8fb2c4', '#e6dcc6']);
    this.tower(x + (sm ? 36 : 46), y, sm ? 26 : 46, sm ? 36 : 54, ['#aebbc6', '#8d9ba8', '#9fc6d6', '#dfe7ec']);
    if (!sm) this.tower(x - 122, y, 28, 44, ['#aebbc6', '#8d9ba8', '#9fc6d6', '#dfe7ec']);
    this.named(x - S, y, S * 2, h, ['#4f8f9f', '#3a7282', '#a9d8e6', '#d9eef2'], 'SIEMENS');
    this.q(x + S - 16, y - h - 4, 2, 14, '#e6edf2');
    this.q(x - S + 8, y - h - 4, 14, 6, '#c4d3da');
  }
  pwcR(geo) {
    const [x, y] = geo.pwc,
      sm = geo.small;
    this.g.globalAlpha = 0.2;
    this.q(x - 2, y + 6, sm ? 46 : 66, 9, '#12183a');
    this.g.globalAlpha = 1;
    this.named(x, y, sm ? 42 : 60, sm ? 64 : 100, ['#d08a55', '#ab6a3c', '#f4dcc0', '#f0b483'], 'PWC');
  }
  // the university: a brick library with a clock tower, and the AI lab beside it
  uniR(geo) {
    const [x, y] = geo.uni,
      sm = geo.small,
      q = (a, b, c, d, e) => this.q(x + a, y - b, c, d, e),
      L = sm ? -66 : -124,
      W = sm ? 74 : 142,
      h = sm ? 46 : 62,
      T = sm ? 30 : 38,
      tx = L + W / 2 - T / 2,
      th = sm ? 74 : 104;
    this.g.globalAlpha = 0.2;
    this.q(x + L - 2, y + 6, sm ? 138 : 252, 9, '#12183a');
    this.g.globalAlpha = 1;
    q(L, 0, W, h, '#b5654a');
    for (let j = 4; j < h; j += 5) q(L, j, W, 1, '#a35540');
    q(L + W - 6, 0, 6, h, '#8f4635');
    q(L, 0, W, 6, '#e6dccb');
    q(L - 3, h, W + 6, 5, '#e6dccb');
    q(L - 3, h + 4, W + 6, 1, '#fbf6ea');
    for (let i = L + 6; i < L + W - 14; i += sm ? 14 : 17) {
      if (i + 12 > tx - 2 && i < tx + T + 2) continue;
      q(i, 12, 11, h - 24, '#f1e9d8');
      q(i + 1, 13, 9, h - 26, '#54728f');
      q(i + 1, 13, 9, (h - 26) / 2, '#ffe3a0');
      q(i + 5, 13, 1, h - 26, '#f1e9d8');
      q(i + 2, h - 12, 7, 2, '#f1e9d8');
    }
    q(tx, 0, T, th, '#c27457');
    for (let j = 4; j < th; j += 5) q(tx, j, T, 1, '#b0634a');
    q(tx + T - 5, 0, 5, th, '#9a4e3b');
    q(tx - 3, th, T + 6, 5, '#e6dccb');
    for (let j = 0; j < T / 2; j++) q(tx + j, th + 5 + j, T - j * 2, 1, j < 2 ? '#5b7f9c' : '#456a88');
    q(tx + T / 2 - 1, th + 4 + T / 2, 2, 7, '#ffd35c');
    this.disc(x + tx + T / 2, y - th + 14, sm ? 8 : 10, '#12183a');
    this.disc(x + tx + T / 2, y - th + 14, sm ? 7 : 9, '#fff6dc');
    q(tx + T / 2 - 8, 0, 16, 22, '#e6dccb');
    q(tx + T / 2 - 6, 0, 12, 20, '#4a3428');
    q(tx + T / 2, 0, 1, 20, '#7a5f49');
    for (let i = 0; i < 3; i++) q(tx - 4 + i * 2, -i * 2, T + 8 - i * 4, 2, i % 2 ? '#d3c7ae' : '#f1e9d8');
    const n = 67,
      c = L + W / 2;
    q(c - n / 2 - 1, sm ? 27 : 32, n + 2, 13, '#12183a');
    q(c - n / 2, sm ? 28 : 33, n, 11, '#ffffff');
    this.txt('UNIVERSITY', x + Math.round(c - n / 2) + 4, y - (sm ? 36 : 41), 1, '#8f4635');
    const A = sm ? 14 : 30,
      B = sm ? 52 : 92,
      k = sm ? 42 : 54;
    q(A, 0, B, k, '#dfe9ee');
    q(A, k, B, 4, '#f6fbfd');
    q(A + B - 5, 0, 5, k, '#b4c6d0');
    q(A + 4, 6, B - 12, k - 24, '#2b4a63');
    q(A + B / 2 - 21, k - 14, 42, 13, '#12183a');
    q(A + B / 2 - 20, k - 13, 40, 11, '#5fe0c0');
    this.txt('AI LAB', x + A + B / 2 - 15, y - k + 5, 1, '#12183a');
    if (!sm) {
      [
        [-22, '#c23b22'],
        [-13, '#3d5a9a'],
        [-4, '#ffd35c'],
      ].forEach(([d, e], i) => q(100 + d, -10, 7, 5 + i * 2, e));
      q(72, -13, 34, 3, '#8a5a34');
      q(74, -18, 3, 5, '#6d4a30');
      q(101, -18, 3, 5, '#6d4a30');
    }
  }
  campusR(geo) {
    const [x, y] = geo.campus,
      sm = geo.small,
      W = sm ? 88 : 160,
      H = W / 2,
      h = sm ? 48 : 60,
      q = (a, b, c, d, e) => this.q(x + a, y - b, c, d, e);
    this.g.globalAlpha = 0.2;
    this.q(x - H - 4, y + 6, W + 14, 9, '#12183a');
    this.g.globalAlpha = 1;
    q(-H, 8, W, h, '#e6dccb');
    q(-H, 8, W, 4, '#c9bb9f');
    q(H - 8, 8, 8, h, '#cbbda4');
    q(-H - 4, h + 8, W + 8, 6, '#cbbda4');
    q(-H - 4, h + 13, W + 8, 2, '#f7f0e0');
    for (let i = -H + 8; i < H - 14; i += 17) {
      if (Math.abs(i + 5) < (sm ? 28 : 40)) continue;
      [16, sm ? 34 : 40].forEach((j) => {
        q(i, j, 10, 13, '#7c8fae');
        q(i, j + 8, 10, 5, '#a9bdd6');
        q(i - 1, j - 2, 12, 2, '#fbf6ea');
      });
    }
    const P = sm ? 27 : 40,
      t = h + 15;
    q(-P - 4, 8, P * 2 + 8, h, '#d8ccb6');
    for (let i = 0; i < 5; i++) {
      const c = -P + (i * (P * 2 - 6)) / 4;
      q(c, 8, 7, h, '#fbf6ea');
      q(c + 5, 8, 2, h, '#c3b79f');
      q(c - 1, h + 3, 9, 5, '#ffffff');
    }
    q(-8, 8, 16, 26, '#5a4636');
    q(-6, 8, 5, 24, '#7a5f49');
    q(1, 8, 5, 24, '#7a5f49');
    for (let j = 0; j < P * 0.55; j++) q(-P - 6 + j * 1.9, t + j, (P + 6 - j * 1.9) * 2, 1, j < 3 ? '#ffffff' : '#e0d5c0');
    this.disc(x, y - t - 9, 5, '#ffd35c');
    this.disc(x, y - t - 9, 3, '#c98a2c');
    for (let i = 0; i < 4; i++) q(-P - 10 + i * 3, 8 - i * 0 - 2 * (3 - i), P * 2 + 20 - i * 6, 2, i % 2 ? '#d3c7ae' : '#f1e9d8');
    const s = sm ? 23 : 28;
    q(-s - 1, h - 13, s * 2 + 2, 15, '#12183a');
    q(-s, h - 12, s * 2, 13, '#ffc629');
    this.txt('ENACTUS', x - 20, y - h + 3, 1, '#12183a');
    // the team's table in front
    const T = sm ? 16 : 40;
    q(T, -8, 40, 4, '#b37a48');
    q(T + 2, -16, 3, 8, '#8a5a34');
    q(T + 35, -16, 3, 8, '#8a5a34');
    q(T + 2, -4, 36, 2, '#d9a468');
    q(T + 6, -4, 9, 8, '#12183a');
    q(T + 7, -3, 7, 6, '#8fd0ff');
    q(T + 20, -4, 6, 6, '#ffc629');
    q(T + 29, -4, 5, 9, '#ff8f7a');
  }
  schoolR(geo) {
    const [x, y] = geo.school,
      sm = geo.small,
      q = (a, b, c, d, e) => this.q(x + a, y - b, c, d, e),
      L = sm ? -70 : -146,
      W = sm ? 78 : 164,
      h = sm ? 56 : 80,
      S = sm ? 14 : 30,
      V = sm ? 58 : 108,
      k = sm ? 50 : 68;
    this.g.globalAlpha = 0.2;
    this.q(x + L - 2, y + 6, V + S - L + 12, 9, '#12183a');
    this.g.globalAlpha = 1;
    q(L, 0, W, h, '#ecd7a6');
    q(L + W - 7, 0, 7, h, '#d6bd86');
    q(L, 0, W, 14, '#4f86b8');
    q(L, 14, W, 2, '#3b6c99');
    q(L - 3, h, W + 6, 5, '#c9a86c');
    q(L - 3, h + 4, W + 6, 1, '#f3e2b6');
    q(L, h / 2 + 5, W, 2, '#c9a86c');
    const D = L + W / 2;
    for (let i = L + 7; i < L + W - 16; i += 16)
      [20, h / 2 + 12].forEach((j) => {
        if (Math.abs(i + 5 - D) < 14 && j < 30) return;
        q(i, j, 11, sm ? 11 : 15, '#3f6f94');
        q(i + 1, j + 1, 9, sm ? 9 : 13, '#8fc1dc');
        q(i + 5, j, 1, sm ? 11 : 15, '#3f6f94');
      });
    q(D - 12, 0, 24, 30, '#2f5f8a');
    q(D - 10, 0, 9, 27, '#5d94b8');
    q(D + 1, 0, 9, 27, '#5d94b8');
    q(D - 24, 33, 48, 13, '#12183a');
    q(D - 23, 34, 46, 11, '#ffffff');
    this.txt('SCHOOL', x + D - 17, y - 42, 1, '#2f5f8a');
    // the quiz studio next door
    q(S, 0, V - (sm ? 0 : 0), k, '#16205c');
    q(S - 2, k, V + 4, 5, '#2f49c9');
    q(S + V - 6, 0, 6, k, '#0f1747');
    q(S + V / 2 - 11, 0, 22, 20, '#0a0f2c');
    q(S + V / 2 - 9, 0, 18, 18, '#26337a');
    q(S + V / 2 - 21, 23, 42, 13, '#5a1a10');
    q(S + V / 2 - 20, 24, 40, 11, '#c23b22');
    this.txt('ON AIR', x + S + V / 2 - 16, y - 32, 1, '#ffe9c9');
    q(S + 12, k + 5, 3, 10, '#aab3d6');
    q(S + 5, k + 13, 17, 3, '#e6edf2');
    q(S + 8, k + 16, 11, 2, '#c4cde6');
  }
  startR(geo) {
    const [x, y] = geo.sign,
      a = geo.small ? -17 : 30,
      b = geo.small ? 54 : 10;
    this.q(x + a + 15, y + b, 3, 30, '#8a5a34');
    this.q(x + a - 2, y + b - 17, 38, 15, '#12183a');
    this.q(x + a - 1, y + b - 18, 36, 13, '#ffd35c');
    this.txt('START', x + a + 3, y + b - 27, 1, '#12183a');
  }
  liveR(geo, y0, y1) {
    const t = this.t,
      see = (a, b) => b > y0 && a < y1;
    this.road.waves.forEach(([x, y, k]) => {
      if (!see(y - 4, y + 4)) return;
      const u = Math.sin(t * 1.3 + k * 1.7);
      if (u > -0.2) {
        this.R(x, y, 7 + u * 4, 1, '#34699d');
        this.R(x + 4, y + 2, 5, 1, '#2a5c90');
      }
    });
    const [gx, gy] = geo.gate;
    if (see(gy - 100, gy)) {
      for (let i = 0; i < 12; i++) {
        const on = (i + Math.floor(t * 4)) % 4 === 0;
        this.q(gx - 50 + i * 9, gy - 82, 2, 2, on ? '#ffffff' : '#ffd35c');
        this.q(gx - 50 + i * 9, gy - 66, 2, 2, on ? '#ffffff' : '#ffd35c');
      }
      const [a, b] = geo.cab,
        u = Math.floor(t * 4) % 4;
      this.q(a - 7, b - 36, 14, 2, '#ffffff');
      this.q(a - 7, b - 34, 2, 6, '#5fe08a');
      this.q(a + 5, b - 34, 2, 6, '#5fe08a');
      this.q(a - 8, b - 30, 2 + u * 4, 1, '#ffd35c');
    }
    const [cx, cy, R, by] = geo.wheel;
    if (see(cy - R - 14, by)) {
      const f = geo.tents[0],
        fx = f[0] + (geo.small ? -34 : 47),
        top = f[1] - (geo.small ? 62 : 92),
        s = Math.sin(t * 3);
      this.q(fx, f[1], 2, f[1] - top, '#e8ebf2');
      for (let i = 0; i < 24; i++) {
        const d = Math.round((Math.sin(t * 3 - i * 0.3) * i) / 12);
        this.R(fx + 2 + i, top + 1 + d, 1, 5, '#c8102e');
        this.R(fx + 2 + i, top + 6 + d, 1, 5, '#ffffff');
        this.R(fx + 2 + i, top + 11 + d, 1, 5, '#16161c');
        if (i > 9 && i < 14) this.R(fx + 2 + i, top + 7 + d, 1, 3, '#c09232');
      }
      const N = Math.round(R * 6);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * 6.283;
        this.R(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 2, 2, '#4a67b4');
        this.R(cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6), 1, 1, '#7d98dd');
      }
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * 6.283 + t * 0.3,
          c = Math.cos(a),
          d = Math.sin(a);
        for (let k = 5; k < R; k += 1) this.R(cx + c * k, cy + d * k, 1, 1, '#5f7cc8');
        const x = cx + c * R,
          y = cy + d * R;
        this.R(x - 4, y + 1, 9, 7, '#12183a');
        this.R(x - 3, y + 2, 7, 5, ['#ffd35c', '#ff8f7a', '#9be08f', '#ffffff', '#8fd0ff'][i % 5]);
        this.R(x - 2, y + 3, 5, 2, '#33408c');
      }
      this.disc(cx, cy, 5, '#12183a');
      this.disc(cx, cy, 3, '#ffd35c');
    }
    const [sx, sy, sw] = geo.stage;
    if (see(sy - 150, sy)) {
      const h = geo.small ? 74 : 92;
      for (let i = 0; i < sw / 12; i++) this.q(sx - sw / 2 + 3 + i * 12, sy - h - 19, 3, 3, (i + Math.floor(t * 3)) % 3 ? '#ffd35c' : '#ffffff');
      const n = geo.small ? 3 : 6;
      for (let k = 0; k < n; k++) {
        const u = (t * 0.22 + (k / n) * 1.7) % 1,
          x = sx - sw * 0.38 + (k * sw * 0.76) / (n - 1),
          y = sy - 18 - Math.sin(u * Math.PI) * (geo.small ? 50 : 66);
        if (Math.abs(x - sx) < 54 && !geo.small) continue;
        this.q(x - 7, y, 15, 3, '#1c1a2c');
        this.q(x - 3, y + 3, 8, 3, '#2c2942');
        this.q(x + 6, y + 5, 1, 6, '#ffc629');
      }
    }
    const sm = geo.small,
      [ox, oy] = geo.siem;
    if (see(oy - 160, oy)) {
      // a chat bubble typing by the Siemens tower, and a blinking mast
      const h = sm ? 68 : 104,
        S = sm ? 26 : 34,
        d = Math.round(Math.sin(t * 2)),
        X = ox + S + 6,
        Y = oy - h + (sm ? 16 : 22) + d;
      this.q(ox + S - 17, oy - h - 18, 4, 3, Math.sin(t * 4) > 0 ? '#ff6b57' : '#7d2a20');
      this.q(X - 1, Y + 1, 34, 20, '#12183a');
      this.q(X, Y, 32, 18, '#ffffff');
      this.q(X + 3, Y + 4, 6, 4, '#12183a');
      this.q(X + 4, Y + 3, 4, 3, '#ffffff');
      for (let i = 0; i < 3; i++) this.q(X + 6 + i * 8, Y - 7, 4, 4, Math.floor(t * 3) % 3 === i ? '#5059c9' : '#aab2ee');
    }
    const [vx, vy] = geo.uni;
    if (see(vy - 140, vy)) {
      // the clock runs, and the lab screens learn
      const X = vx + (sm ? -66 : -124) + (sm ? 74 : 142) / 2,
        Y = vy - (sm ? 74 : 104) + 14,
        a = t * 0.9;
      for (let i = 0; i < (sm ? 5 : 7); i++) this.R(X + Math.cos(a) * i, Y + Math.sin(a) * i, 1, 1, '#12183a');
      for (let i = 0; i < 4; i++) this.R(X + Math.cos(a / 12) * i, Y + Math.sin(a / 12) * i, 2, 1, '#c23b22');
      const A = vx + (sm ? 14 : 30) + 7,
        n = sm ? 4 : 9;
      for (let i = 0; i < n; i++) {
        const e = 3 + (sm ? 8 : 18) * (1 - Math.exp((-i / n) * 3)) * (0.88 + 0.12 * Math.sin(t * 3 + i));
        this.q(A + i * 9, vy - 8, 6, e, i % 2 ? '#5fe0c0' : '#8fd0ff');
      }
    }
    const [kx, ky] = geo.campus;
    if (see(ky - 130, ky))
      [
        [-1, '#ffc629'],
        [1, '#c23b22'],
      ].forEach(([e, c]) => {
        const X = kx + (e < 0 ? (sm ? -44 : -80) : sm ? 30 : 58),
          H = sm ? 80 : 104;
        this.q(X, ky, 2, H, '#e8ebf2');
        for (let i = 0; i < (sm ? 12 : 18); i++) this.R(X + 2 + i, ky - H + 1 + Math.round((Math.sin(t * 3 - i * 0.35) * i) / 10), 1, 11, c);
      });
    const [hx0, hy] = geo.school;
    if (see(hy - 140, hy)) {
      const S = sm ? 14 : 30,
        V = sm ? 58 : 108,
        k = sm ? 50 : 68,
        L = sm ? -70 : -146,
        H = sm ? 78 : 116;
      for (let i = 0; i < Math.floor((V - 12) / 9); i++)
        for (let j = 0; j < (sm ? 1 : 3); j++)
          this.q(hx0 + S + 6 + i * 9, hy - 40 - j * 9, 6, 6, Math.sin(t * 2 + i + j * 2) > 0.2 ? '#4a66f0' : '#22348f');
      if (Math.sin(t * 3) > -0.4) this.q(hx0 + S + V / 2 - 19, hy - 25, 38, 1, '#ff8f7a');
      this.q(hx0 + S + 4, hy - k - 1, V - 8, 2, Math.floor(t * 2) % 2 ? '#ffd35c' : '#7d90ee');
      const X = hx0 + L + 8;
      this.q(X, hy, 2, H, '#e8ebf2');
      for (let i = 0; i < 24; i++) {
        const d = Math.round((Math.sin(t * 3 - i * 0.3) * i) / 12),
          T = hy - H;
        this.R(X + 2 + i, T + 1 + d, 1, 5, '#c8102e');
        this.R(X + 2 + i, T + 6 + d, 1, 5, '#ffffff');
        this.R(X + 2 + i, T + 11 + d, 1, 5, '#16161c');
        if (i > 9 && i < 14) this.R(X + 2 + i, T + 7 + d, 1, 3, '#c09232');
      }
    }
  }
  // One of him: row and frame on the sheet; faces right unless flip.
  // The full-size drawings, on their own finer canvas
  man(row, fr, x, y, flip, dy) {
    const g = this.g,
      im = this.relayBig,
      F = 136,
      S = 68 * this.Z,
      cx = 31 * this.Z,
      w = Math.round(12 * this.Z),
      X = Math.round(x),
      Y = Math.round(y) + (dy || 0);
    g.globalAlpha = 0.28;
    this.q(X - w, Math.round(y) + 3, w * 2 + 1, 5, '#12183a');
    g.globalAlpha = 1;
    if (!im || !im.complete || !im.naturalWidth) return;
    const top = Y - 63 * this.Z;
    if (flip) {
      g.save();
      g.translate(X, 0);
      g.scale(-1, 1);
      g.drawImage(im, fr * F, row * F, F, F, -cx, top, S, S);
      g.restore();
    } else g.drawImage(im, fr * F, row * F, F, F, X - cx, top, S, S);
  }
  bubble(s, x, y) {
    const w = s === '...' ? 17 : 13;
    this.R(x - w / 2 - 1, y - 16, w + 2, 15, '#12183a');
    this.R(x - w / 2, y - 15, w, 13, '#ffffff');
    this.R(x - 2, y - 2, 5, 2, '#ffffff');
    this.R(x - 1, y, 3, 2, '#ffffff');
    if (s === '...') for (let i = 0; i < 3; i++) this.R(x - 6 + i * 5, y - 9, 2, 2, '#12183a');
    else {
      this.R(x - 2, y - 13, 5, 2, '#12183a');
      this.R(x + 1, y - 12, 2, 4, '#12183a');
      this.R(x - 1, y - 9, 2, 3, '#12183a');
      this.R(x - 1, y - 5, 2, 2, '#12183a');
    }
  }
  // canvas pixels per map pixel, so the full-size drawings land one to one
  fine(small) {
    return small ? 5 / 3 : 1.5;
  }
  drawFace() {
    if (this.fc && this.imgs[this.sheet] && this.imgs[this.sheet].complete) {
      const f = this.fc.getContext('2d');
      f.imageSmoothingEnabled = false;
      f.clearRect(0, 0, 44, 44);
      const fr = this.talking ? Math.floor(this.t * 7) % 6 : 0;
      f.drawImage(this.imgs[this.sheet], fr * 136 + 42, 272 + 2, 44, 44, 0, 0, 44, 44);
    }
  }
  drawMap(dt) {
    this.drawFace();
    const cv = this.wcv,
      map = this.mapEl,
      box = this.zoomEl;
    if (!cv || !map || !box || !this.pcv) return;
    const cw = map.clientWidth,
      vh = map.clientHeight;
    if (!cw || !vh) return;
    const small = cw <= 760,
      s = cw / (small ? 195 : 720),
      key = [cw, vh].join('x');
    if (key !== this.geoKey) {
      this.geoKey = key;
      const geo = this.geoRoad(small),
        h1 = vh * 0.68,
        y = (i) => geo.P[i][1] * s,
        G = small ? 170 : 200;
      // when each greeting starts and ends, in scrolled pixels; it starts once the waiting one is well on screen
      const from = small ? y(geo.start) - vh * 0.72 : 0,
        G0 = [from],
        G1 = [from];
      geo.stops.forEach((n, i) => {
        const a = Math.max(G1[G1.length - 1] + 200, y(n) - h1);
        G0.push(a);
        G1.push(a + G);
      });
      const k3 = Math.max(G1[6] + 200, y(geo.end) - vh * 0.62);
      this.K = { G0, G1, end: k3 };
      const h = Math.max(geo.h, Math.ceil((k3 + vh + 10) / s));
      this.road = this.buildRoad(geo, h);
      cv.width = geo.w;
      cv.height = h;
      this.pcv.width = geo.w * this.fine(small);
      this.pcv.height = Math.ceil(h * this.fine(small));
      this.sp = null;
      this.fresh = true;
      const at = (i) => ({ x: geo.P[i][0] * s, y: geo.P[i][1] * s }),
        by = (x, y) => ({ x: x * s, y: (y - 30) * s });
      this.setState({
        worldH: Math.ceil(h * s) + 'px',
        spots: {
          6: by(geo.wheel[0], geo.wheel[3]),
          5: by(...geo.stage),
          4: by(...geo.siem),
          3: by(...geo.campus),
          2: by(...geo.uni),
          1: by(...geo.school),
          0: at(geo.end),
          8: at(geo.start),
        },
        cards: geo.c.map((c) => ({
          x: Math.round(c[0] * s) + 'px',
          y: Math.round(c[1] * s) + 'px',
          w: Math.round(small ? 278 : Math.max(326, Math.min(430, 172 * s))) + 'px',
        })),
        hello: {
          x: Math.round(geo.hello[0] * s) + 'px',
          y: Math.round(geo.hello[1] * s) + 'px',
          w: Math.round(small ? cw - geo.hello[0] * s - 8 : Math.max(228, Math.min(290, 126 * s))) + 'px',
        },
        offer: ((w) => ({ x: Math.round(geo.offer[0] * s - w) + 'px', y: Math.round(geo.offer[1] * s) + 'px', w: Math.round(w) + 'px' }))(
          small ? geo.offer[0] * s - 14 : Math.max(350, Math.min(400, 172 * s)),
        ),
      });
    }
    const { geo, m } = this.road,
      land = (this.g = cv.getContext('2d'));
    land.imageSmoothingEnabled = false;
    this.ox = this.oy = 0;
    this.Z = small ? 1.2 : 4 / 3;
    const Z = this.Z,
      sep = Math.round(40 * Z);
    let g = land;
    const want = map.scrollTop - box.offsetTop;
    if (this.sp === null || this.still()) this.sp = want;
    const gap = want - this.sp;
    this.sp += gap * Math.min(1, (dt || 0.016) * 9);
    if (Math.abs(want - this.sp) < 0.4) this.sp = want;
    const moving = Math.abs(gap) > 1.2,
      back = gap < 0,
      p = this.sp,
      K = this.K,
      t = this.t,
      all = this.fresh;
    this.fresh = false;
    const y0 = all ? 0 : Math.max(0, Math.floor(want / s) - 120),
      y1 = all ? cv.height : Math.min(cv.height, Math.ceil((want + vh) / s) + 120);
    if (y1 <= y0) return;
    g.save();
    g.beginPath();
    g.rect(0, y0, geo.w, y1 - y0);
    g.clip();
    g.drawImage(this.road.cv, 0, y0, geo.w, y1 - y0, 0, y0, geo.w, y1 - y0);
    this.liveR(geo, y0, y1);
    // The relay. Seven versions, newest first: each waits at a stop, is greeted, then walks on to greet the next
    const u = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))),
      ROWS = [
        [0, 1, 2],
        [3, 4, 5],
        [7, 8, 9],
        [10, 11, 12],
        [13, 14, 15],
        [21, 22, 23],
        [16, 17, 18],
      ],
      D = geo.stops.map((i) => m.at[i]),
      idle = (n) => Math.floor(t * 5 + n * 2) % 6,
      men = [],
      at = (d) => m.pts[Math.max(0, Math.min(m.pts.length - 1, Math.round(d)))];
    const walk = (n, d) => {
      const q = at(d),
        left = at(d + 14)[0] < at(d - 14)[0] !== (moving && back);
      men.push([q[1], () => this.man(ROWS[n][moving ? 1 : 0], moving ? Math.floor(d / 6 / Z) % 8 : idle(n), q[0], q[1], left)]);
    };
    // host = the one who was waiting. The first greeting is the joke: a hand is offered and a salute comes back
    const greet = (n, i, host) => {
      const v = u(K.G0[i], K.G1[i]),
        on = v > 0 && v < 1,
        q = at(D[i - 1] - (host ? 0 : sep)),
        flip = (i % 2 === 0) !== host;
      let row = ROWS[n][0],
        fr = idle(n),
        extra = null;
      if (on && i === 1 && host) {
        const f = v > 0.9 ? 5 - Math.floor((v - 0.9) / 0.018) : v > 0.24 ? Math.min(5, Math.floor((v - 0.24) / 0.03)) : -1;
        if (f >= 0) {
          row = 6;
          fr = f;
        }
      } else if (on && i === 1) {
        if (v > 0.04 && v < 0.72) {
          row = ROWS[n][2];
          fr = v > 0.1 && v < 0.64 ? 1 : 0;
        }
        if (v > 0.36 && v < 0.98) extra = () => this.bubble(v < 0.64 ? '?' : '...', q[0] + 3, q[1] - 2 - 62 * Z);
      } else if (on && v > 0.03 && v < 0.95) {
        const grip = v > 0.22 && v < 0.84,
          bob = grip ? [0, 1, 0, 2][Math.floor(t * 9) % 4] : 0;
        row = ROWS[n][2];
        fr = grip ? [3, 2, 4][bob] : v > 0.1 && v <= 0.22 ? 1 : 0;
        if (grip && host)
          extra = () => {
            const x = (q[0] + at(D[i - 1] - sep)[0]) / 2,
              y = Math.round(q[1]) - 38 * Z + [0, -1.5, 1.5][bob] * Z,
              im = this.relayBig;
            if (im && im.naturalWidth) this.g.drawImage(im, 0, 3264, 22, 12, x - 5.5 * Z, y, 11 * Z, 6 * Z);
            for (let e = 0; e < 5; e++) {
              const a = -0.5 - e * 0.55,
                c = 9 + ((t * 16 + e * 4) % 9);
              this.R(x + Math.cos(a) * c, y - 2 + Math.sin(a) * c, 2, 2, e % 2 ? '#ffffff' : '#ffd35c');
            }
          };
      }
      men.push([
        q[1] + (host ? 0.1 : 0),
        () => {
          this.man(row, fr, q[0], q[1], flip);
          if (extra) extra();
        },
      ]);
    };
    // at the top of the road he faces the visitor and offers the story; the offer leaves when he does
    const hello = p < K.G0[0] + 6;
    if (this.helloEl) {
      const o = Math.max(0, Math.min(1, 1 - (p - K.G0[0] - 4) / 40));
      this.helloEl.style.opacity = o;
      this.helloEl.style.visibility = o ? 'visible' : 'hidden';
    }
    for (let n = 0; n < 7; n++) {
      if (!n && hello) {
        const q = at(m.at[geo.start]);
        men.push([q[1], () => this.man(20, idle(0), q[0], q[1], false)]);
        continue;
      }
      if (n && p < K.G1[n]) greet(n, n, true);
      else if (n < 6) {
        const a = n ? D[n - 1] : m.at[geo.start];
        if (p < K.G0[n + 1]) walk(n, a + (D[n] - sep - a) * u(K.G1[n], K.G0[n + 1]));
        else greet(n, n + 1, false);
      } else if (p < K.end) walk(n, D[5] + (m.at[geo.end] - D[5]) * u(K.G1[6], K.end));
      else {
        const q = at(m.at[geo.end]);
        men.push([q[1], () => this.man(19, idle(6), q[0], q[1], true)]);
      } // he turns to the visitor
    }
    const k = this.fine(small),
      pg = this.pcv.getContext('2d');
    pg.imageSmoothingEnabled = false;
    pg.setTransform(k, 0, 0, k, 0, 0);
    pg.clearRect(0, y0, geo.w, y1 - y0);
    this.g = g = pg;
    men.sort((a, b) => a[0] - b[0]).forEach((o) => o[1]());
    this.g = g = land;
    for (let k = 0; k < (small ? 5 : 8); k++) {
      const w = geo.w,
        x = ((k * 270 + t * 5) % (w + 160)) - 90,
        y = small ? [40, 640, 1140, 1690, 2030][k] : [150, 480, 745, 1090, 1470, 1830, 2210, 2640][k];
      g.globalAlpha = 0.1;
      this.q(x + 12, y + 44, 66, 10, '#12183a');
      g.globalAlpha = 0.8;
      this.q(x, y, 66, 9, '#ffffff');
      this.q(x + 12, y - 9, 34, 8, '#ffffff');
      this.q(x + 20, y - 16, 16, 5, '#ffffff');
      this.q(x - 8, y + 3, 50, 3, '#dfeaf5');
      g.globalAlpha = 1;
    }
    g.restore();
  }
  still() {
    return this.mq && this.mq.matches;
  }
  go(i) {
    this.dir = 0;
    this.target = CH[i].stop;
    if (this.still()) this.x = this.target;
    if (this.state.panel) this.setState({ panel: '' });
  }
  walkTo(x) {
    this.target = Math.max(600, Math.min(5280, x));
    if (this.still()) this.x = this.target;
  }
  step(dt) {
    if (!this.still()) this.t += dt;
    if (this.dir) this.target = Math.max(600, Math.min(5280, this.x + this.dir * 40));
    const d = this.target - this.x,
      ad = Math.abs(d);
    this.moving = ad > 0.6;
    if (this.moving) {
      const v = this.dir ? 170 : Math.max(120, Math.min(900, ad * 1.6));
      this.pace = v;
      this.face1 = d < 0 ? -1 : 1;
      this.x += Math.sign(d) * Math.min(ad, v * dt);
    } else {
      this.x = this.target;
      this.face1 = 1;
    }
    let ch = 0;
    for (let i = 1; i < CH.length; i++) if (this.x >= CH[i].from) ch = i;
    if (ch !== this.state.ch) this.setState({ ch, pick: '' });
    if (CH[ch].sheet !== this.sheet) {
      this.sheet = CH[ch].sheet;
      if (!this.still()) this.burst(this.x, 60, 26, ['#ffffff', '#ffd35c', '#9fd0ff'], 60);
    }
    if (this.salute > 0) this.salute -= dt;
    this.bits = this.bits.filter((b) => (b.life -= dt) > 0);
    this.bits.forEach((b) => {
      b.vy -= b.g * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
    });
  }
  burst(x, y, n, cols, sp) {
    for (let i = 0; i < n; i++)
      this.bits.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 80,
        vx: (Math.random() - 0.5) * sp,
        vy: Math.random() * sp,
        g: 60,
        life: 0.5 + Math.random() * 0.6,
        c: cols[i % cols.length],
        s: 2,
      });
  }
  R(x, y, w, h, c) {
    const g = this.g;
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  // World rect: x in the world, y = height of its bottom above the ground
  W(x, y, w, h, c) {
    this.R(x - this.cam, this.G - y - h, w, h, c);
  }
  text(s, x, y, k, c) {
    let cx = x;
    for (const l of s) {
      const f = F5[l];
      if (f) for (let i = 0; i < 25; i++) if (f[i] === '1') this.W(cx + (i % 5) * k, y + (4 - Math.floor(i / 5)) * k, k, k, c);
      cx += (l === ' ' ? 3 : 6) * k;
    }
  }
  see(a, b) {
    return b > this.cam && a < this.cam + this.vw;
  }
  scene() {
    this.sky();
    this.city();
    this.ground();
    this.home();
    this.school();
    this.studio();
    this.uni();
    this.far(700, this.campus);
    this.office(2800, 310, 'PWC');
    this.office(3150, 360, 'SIEMENS');
    this.far(780, this.grad);
    this.far(760, this.camp);
    this.far(760, this.next);
    this.hero();
    this.front();
  }
  // How big to draw the story on a phone, so that even the tallest card ends above his head: full size (2) if there is
  // room, a little smaller if not, and then with the cards' text cut to one line. Measured again when the screen changes.
  fitPhone(w, h) {
    const key = w + 'x' + h + (document.fonts.status === 'loaded');
    if (this.fitKey === key || !this.ruler) return this.phone || 2;
    this.fitKey = key;
    const end = (tight) => {
      this.ruler.classList.toggle('tight', tight);
      return Math.max(...[...this.ruler.children].map((el) => el.offsetTop + el.offsetHeight));
    };
    // whole screen pixels per drawn pixel keep the art even
    const dpr = Math.max(2, window.devicePixelRatio || 1),
      sizes = [];
    for (let k = Math.floor(2 * dpr); k / dpr >= 1; k--) sizes.push(k / dpr);
    const fits = (bottom, least) => sizes.find((s) => s >= least && h - FEET - HEAD * s >= bottom + 8);
    const whole = fits(end(false), 1.5);
    this.phone = whole || fits(end(true), 1) || sizes[sizes.length - 1];
    if (this.state.tight !== !whole) this.setState({ tight: !whole });
    return this.phone;
  }
  draw() {
    const cv = this.cv;
    if (!cv) return;
    const cw = cv.clientWidth,
      chh = cv.clientHeight;
    if (!cw || !chh) return;
    const small = cw <= 760,
      s = small ? this.fitPhone(cw, chh) : Math.max(2, Math.min(6, Math.round(chh / 270)));
    const vw = Math.ceil(cw / s),
      vh = Math.ceil(chh / s);
    if (cv.width !== vw || cv.height !== vh) {
      cv.width = vw;
      cv.height = vh;
    }
    const g = (this.g = cv.getContext('2d'));
    g.imageSmoothingEnabled = false;
    this.s = s;
    this.vw = vw;
    this.vh = vh;
    this.G = vh - (small ? Math.round(FEET / s) : Math.max(34, Math.ceil(100 / s)));
    this.cam = Math.round(this.x - vw * (small ? 0.26 : 0.48));
    this.scene();
    this.bits.forEach((b) => this.W(b.x, b.y, b.s, b.s, b.c));
    this.drawFace();
  }
  sky() {
    let i = 0;
    while (i < SKY.length - 2 && this.x > SKY[i + 1][0]) i++;
    const a = SKY[i],
      b = SKY[i + 1],
      t = Math.max(0, Math.min(1, (this.x - a[0]) / (b[0] - a[0])));
    const top = mixH(a[1], b[1], t),
      mid = mixH(a[2], b[2], t),
      low = mixH(a[3], b[3], t);
    this.cityC = mixH(a[4], b[4], t);
    this.low = low;
    this.stars = a[5] + (b[5] - a[5]) * t;
    const n = 15,
      bh = Math.ceil(this.G / n);
    let prev = null;
    for (let k = 0; k < n; k++) {
      const u = k / (n - 1),
        c = u < 0.5 ? mix(top, mid, u * 2) : mix(mid, low, u * 2 - 1);
      this.R(0, k * bh, this.vw, bh, c);
      if (prev) {
        this.g.fillStyle = prev;
        for (let x = 0; x < this.vw; x += 4) this.g.fillRect(x + (k % 2) * 2, k * bh, 2, 2);
      }
      prev = c;
    }
    if (this.stars > 0.05) {
      this.g.globalAlpha = this.stars;
      for (let k = 0; k < 90; k++) {
        const x = (rnd(k) * 900 - this.cam * 0.03) % 900,
          y = rnd(k + 200) * this.G * 0.62;
        const tw = Math.sin(this.t * 2 + k) > 0.85 ? 2 : 1;
        this.R((x + 900) % 900, y, tw, 1, '#fff6d8');
      }
      this.g.globalAlpha = 1;
    }
    const p = (this.x - 560) / 3400; // the sun rises at school and sets at graduation
    if (p > -0.08 && p < 1.08)
      this.disc(
        this.vw * (0.98 - 0.36 * p),
        this.G * (0.2 + 1.5 * Math.pow(p - 0.42, 2) * (p > 0.42 ? 1.3 : 2.2)),
        15,
        p > 0.75 ? '#ffe9a8' : '#fff7d6',
      );
    if (this.x > 4100 && this.x < 4860) {
      const mx = this.vw * (this.mini >= 0 ? 0.9 : 0.8),
        my = this.G * 0.2;
      this.disc(mx, my, 13, '#f4efd9');
      this.disc(mx + 6, my - 3, 11, top);
    }
    if (this.x > 4910) this.disc(this.vw * 0.88, this.G * (1 - Math.min(1, (this.x - 4910) / 260) * 0.45), 18, '#fff0b8');
    if (this.stars < 0.6) {
      this.g.globalAlpha = 0.75 * (1 - this.stars / 0.6);
      for (let k = 0; k < 6; k++) {
        const x = ((((k * 173 - this.cam * 0.12 + this.t * 2) % 1040) + 1040) % 1040) - 80,
          y = 20 + rnd(k + 9) * 60,
          w = 30 + rnd(k) * 34;
        this.R(x, y, w, 5, '#ffffff');
        this.R(x + 8, y - 4, w * 0.5, 4, '#ffffff');
        this.R(x - 6, y + 5, w * 0.8, 2, '#ffffff');
      }
      this.g.globalAlpha = 1;
    }
  }
  disc(x, y, r, c) {
    for (let j = -r; j <= r; j++) {
      const w = Math.round(Math.sqrt(r * r - j * j));
      this.R(x - w, y + j, w * 2, 1, c);
    }
  }
  city() {
    const G = this.G,
      desert = Math.max(0, 1 - Math.abs(this.x - 4500) / 330);
    const farC = mixH(this.cityC, this.low.slice(0, 7), 0.45),
      lit = this.stars > 0.35;
    const sink = desert * 110;
    for (let L = 0; L < 2; L++) {
      const par = L ? 0.4 : 0.18,
        off = this.cam * par,
        step = L ? 46 : 38,
        c = L ? this.cityC : farC;
      for (let k = Math.floor(off / step) - 1; k * step - off < this.vw + 60; k++) {
        const r = rnd(k + L * 500),
          h = (L ? 34 : 62) + r * (L ? 52 : 60),
          w = step - 4 + rnd(k + 70) * 14,
          x = k * step - off,
          y = G - h + sink;
        if (y >= G) continue;
        this.R(x, y, w, h, c);
        if (r > 0.72) {
          this.R(x + 6, y - 8, 9, 6, c);
          this.R(x + 7, y - 2, 1, 2, c);
          this.R(x + 13, y - 2, 1, 2, c);
        } // water tank
        else if (r > 0.45) {
          this.R(x + w - 14, y - 5, 1, 5, c);
          this.R(x + w - 17, y - 8, 6, 3, c);
        } // dish
        else if (r < 0.1) {
          this.R(x + 12, y - 40, 7, 40, c);
          this.R(x + 10, y - 26, 11, 3, c);
          this.R(x + 13, y - 47, 5, 7, c);
          this.R(x + 15, y - 54, 1, 8, c);
        } // minaret
        if (L)
          for (let a = 0; a < 4; a++)
            for (let b = 0; b < 8; b++) {
              const o = rnd(k * 31 + a * 7 + b);
              if (o > (lit ? 0.62 : 0.35) && b * 11 + 7 < h) this.R(x + 5 + a * 10, y + 6 + b * 11, 4, 5, lit ? '#ffcf70' : mixH(c, '#ffffff', 0.22));
            }
      }
    }
    if (desert > 0)
      for (let x = 0; x < this.vw; x += 2) {
        const wx = x + this.cam * 0.4,
          h = (26 + 16 * Math.sin(wx / 70) + 8 * Math.sin(wx / 31)) * desert;
        this.R(x, G - h, 2, h, '#4a4a70');
      }
  }
  ground() {
    const G = this.G,
      h = this.vh - G;
    this.R(0, G, this.vw, h, '#5b6078');
    this.R(0, G, this.vw, 9, '#c9c4bb');
    this.R(0, G + 9, this.vw, 3, '#8f8b90');
    for (let k = Math.floor(this.cam / 24); k * 24 < this.cam + this.vw; k++) {
      this.R(k * 24 - this.cam, G, 1, 9, '#aaa59f');
      if (k % 3 === 0) this.R(k * 24 - this.cam, G + 23, 32, 2, '#e8e2c8');
    }
    const seg = (a, b, c, d) => {
      if (this.see(a, b)) {
        const x = Math.max(a, this.cam - 2),
          w = Math.min(b, this.cam + this.vw + 2) - x;
        this.R(x - this.cam, G, w, h, c);
        this.R(x - this.cam, G, w, 2, d);
      }
    };
    seg(1000, 1350, '#1a2360', '#4a63e0');
    seg(2800, 3110, '#6d7b93', '#dfe6ee');
    seg(3150, 3510, '#6d7b93', '#dfe6ee');
    seg(3580, 4140, '#5f8a4c', '#8fbf63');
    seg(4170, 4830, '#7a6a68', '#b19a84');
    if (this.see(4170, 4830)) for (let k = 0; k < 70; k++) this.W(4175 + rnd(k) * 645, -5 - rnd(k + 40) * 26, 5, 1, '#5f5259');
  }
  palm(x, h, c1, c2) {
    for (let i = 0; i < h; i += 4) this.W(x + Math.sin(i / 24) * 3, i, 5, 4, i % 8 ? c1 : mixH(c1, '#000000', 0.15));
    const tx = x + Math.sin(h / 24) * 3 + 2;
    for (const d of [-1, 1])
      for (let i = 0; i < 24; i += 2) {
        this.W(tx + d * i, h + 4 - (i * i) / 40, 3, 4, c2);
        this.W(tx + d * i * 0.8, h + 10 - (i * i) / 55, 3, 3, mixH(c2, '#ffffff', 0.12));
        this.W(tx + d * i * 0.5, h + 2 - (i * i) / 16, 2, 4, mixH(c2, '#000000', 0.15));
      }
  }
  tree(x, h) {
    this.W(x, 0, 5, h, '#6b4a35');
    for (let j = 0; j < 34; j += 2) {
      const w = Math.round(Math.sqrt(289 - Math.pow(j - 17, 2)) * 1.3);
      this.W(x + 2 - w, h - 8 + j, w * 2, 2, j > 20 ? '#6cab58' : '#4f8c4b');
    }
  }
  lamp(x, on) {
    this.W(x, 0, 3, 96, '#242a4d');
    this.W(x - 2, 0, 7, 4, '#242a4d');
    this.W(x, 96, 18, 3, '#242a4d');
    this.W(x + 11, 91, 9, 5, on ? '#ffe39a' : '#dfe3ea');
    if (on) {
      this.g.globalAlpha = 0.13;
      for (let i = 0; i < 90; i += 2) this.W(x + 15 - i * 0.3, 90 - i, i * 0.6 + 2, 2, '#ffe39a');
      this.g.globalAlpha = 1;
    }
  }
  home() {
    if (!this.see(60, 620)) return;
    this.lamp(388, this.stars > 0.3);
    this.W(410, 14, 62, 4, '#8a5a3c');
    this.W(410, 22, 62, 4, '#9c6a48');
    this.W(410, 30, 62, 4, '#9c6a48');
    this.W(416, 0, 4, 34, '#242a4d');
    this.W(462, 0, 4, 34, '#242a4d');
    this.palm(610, 104, '#5a4350', '#2f5a55');
    this.W(548, 0, 4, 66, '#6b4a35');
    this.W(514, 44, 72, 20, '#ffd35c');
    this.W(586, 48, 4, 12, '#ffd35c');
    this.W(590, 52, 3, 4, '#ffd35c');
    this.text('START', 521, 48, 2, '#12183a');
  }
  school() {
    if (!this.see(620, 1000)) return;
    const w = (x, y) => {
      this.W(x, y, 18, 18, '#6d543c');
      this.W(x + 2, y + 2, 14, 14, '#5d94b8');
      this.W(x + 8, y + 2, 2, 14, '#6d543c');
    };
    this.W(690, 0, 250, 132, '#ecd7a6');
    this.W(690, 132, 250, 5, '#c9a86c');
    this.W(690, 42, 250, 3, '#d8bd85');
    this.W(690, 88, 250, 3, '#d8bd85');
    for (let i = 0; i < 9; i++) {
      w(698 + i * 27, 56);
      w(698 + i * 27, 102);
    }
    this.W(650, 0, 330, 40, '#f4e6c0');
    this.W(650, 0, 330, 15, '#4f86b8');
    this.W(650, 40, 330, 4, '#c9a86c');
    this.W(790, 0, 58, 52, '#c9a86c');
    this.W(795, 0, 48, 46, '#ecd7a6');
    for (let i = 0; i < 7; i++) this.W(797 + i * 7, 0, 3, 44, '#2f5f8a');
    this.W(795, 22, 48, 3, '#2f5f8a');
    this.W(766, 56, 106, 22, '#2f5f8a');
    this.text('SCHOOL', 784, 62, 2, '#ffffff');
    this.W(672, 0, 3, 168, '#8b8f9c');
    const f = Math.round(Math.sin(this.t * 3));
    this.W(675, 156 + f, 34, 7, '#c8102e');
    this.W(675, 149 + f, 34, 7, '#ffffff');
    this.W(675, 142 + f, 34, 7, '#1a1a1a');
    this.W(690, 150 + f, 4, 5, '#c79a2c');
    this.tree(955, 48);
  }
  studio() {
    if (!this.see(990, 1370)) return;
    const g = this.g,
      X = 1000;
    this.W(X, 0, 350, 188, '#0d1440');
    this.W(X, 188, 350, 6, '#2a3470');
    this.W(X, 0, 6, 188, '#2a3470');
    this.W(X + 344, 0, 6, 188, '#2a3470');
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 4; j++) {
        const v = Math.sin(this.t * 1.6 + i * 0.7 + j * 1.1);
        this.W(X + 18 + i * 27, 50 + j * 26, 23, 22, v > 0.4 ? '#2f49c9' : v > -0.3 ? '#22348f' : '#1a2770');
      }
    this.W(X + 6, 170, 338, 4, '#56618f');
    this.W(X + 6, 180, 338, 3, '#56618f');
    for (let i = 0; i < 34; i++) this.W(X + 8 + i * 10, 174, 2, 6, '#56618f');
    g.globalAlpha = 0.16;
    for (let k = 0; k < 4; k++) {
      const sw = Math.sin(this.t * 0.8 + k) * 0.35;
      for (let i = 0; i < 166; i += 2) this.W(X + 50 + k * 82 + i * sw - i * 0.13, 166 - i, i * 0.26 + 4, 2, k % 2 ? '#9fd0ff' : '#ffffff');
    }
    g.globalAlpha = 1;
    for (let k = 0; k < 4; k++) {
      this.W(X + 45 + k * 82, 162, 13, 9, '#0a0f2c');
      this.W(X + 48 + k * 82, 160, 7, 3, '#ffffff');
    }
    this.W(X + 242, 132, 82, 24, '#c23b22');
    this.W(X + 244, 134, 78, 20, '#7d1d12');
    this.text('ON AIR', X + 250, 139, 2, '#ffe9c9');
    // quiz host, an original character
    this.W(1284, 40, 14, 38, '#6a2f4a');
    this.W(1284, 0, 6, 40, '#2b2338');
    this.W(1292, 0, 6, 40, '#2b2338');
    this.W(1286, 78, 10, 13, '#b97a52');
    this.W(1285, 88, 12, 6, '#d9d9e4');
    this.W(1276, 60, 9, 5, '#6a2f4a');
    this.W(1270, 58, 7, 9, '#ffffff');
  }
  campus() {
    if (!this.see(1370, 2090)) return;
    this.tree(1420, 58);
    this.tree(2010, 52);
    this.tree(2050, 66);
    this.W(1480, 0, 470, 118, '#e6dccb');
    this.W(1470, 118, 490, 9, '#cbbda4');
    this.W(1470, 127, 490, 4, '#b5a589');
    for (let j = 0; j < 34; j += 2) this.W(1610 + j * 2.6, 131 + j, 210 - j * 5.2, 2, '#d8ccb6');
    this.disc(1715 - this.cam, this.G - 144, 7, '#8b9fbf');
    for (let i = 0; i < 12; i++) {
      const x = 1492 + i * 38;
      this.W(x, 6, 14, 112, '#f7f1e4');
      this.W(x + 10, 6, 4, 112, '#cfc3ad');
      this.W(x - 2, 112, 18, 6, '#cbbda4');
      this.W(x - 2, 0, 18, 6, '#cbbda4');
      if (i < 11) {
        this.W(x + 18, 18, 16, 76, '#7c8fae');
        this.W(x + 18, 18, 16, 3, '#cbbda4');
        this.W(x + 25, 18, 2, 76, '#a9b7cd');
      }
    }
    this.W(1768, 40, 143, 76, '#ffc629');
    this.W(1768, 112, 143, 4, '#d69c10');
    this.text('ENACTUS', 1778, 88, 3, '#241c12');
    this.W(1778, 78, 123, 2, '#241c12');
    for (let i = 0; i < 3; i++) {
      this.W(1794 + i * 38, 50, 12, 14, '#241c12');
      this.W(1797 + i * 38, 64, 6, 6, '#241c12');
    }
  }
  desk(x, on) {
    this.W(x, 30, 74, 5, '#b98a5c');
    this.W(x + 4, 0, 4, 30, '#5a6478');
    this.W(x + 66, 0, 4, 30, '#5a6478');
    this.W(x + 18, 40, 40, 27, '#1b2140');
    this.W(x + 21, 43, 34, 21, on);
    this.W(x + 35, 35, 6, 5, '#1b2140');
  }
  // draws a scene o pixels further along the street
  far(o, f) {
    this.cam -= o;
    f.call(this);
    this.cam += o;
  }
  uni() {
    if (!this.see(1370, 2090)) return;
    this.tree(1400, 60);
    this.tree(1985, 54);
    this.tree(2052, 66);
    const X = 1430,
      T = 1700;
    this.W(X, 0, 380, 118, '#b5654a');
    for (let j = 4; j < 118; j += 6) this.W(X, j, 380, 1, '#a35540');
    this.W(X, 0, 380, 7, '#e6dccb');
    this.W(X - 5, 118, 390, 8, '#e6dccb');
    this.W(X - 5, 124, 390, 2, '#fbf6ea');
    for (let i = 0; i < 11; i++) {
      const x = X + 12 + i * 34;
      if (x > T - 26 && x < T + 84) continue;
      this.W(x, 20, 20, 80, '#f1e9d8');
      this.W(x + 2, 22, 16, 76, '#54728f');
      this.W(x + 2, 58, 16, 40, '#ffe3a0');
      this.W(x + 9, 22, 2, 76, '#f1e9d8');
      this.W(x + 2, 56, 16, 2, '#f1e9d8');
    }
    this.W(T, 0, 80, 172, '#c27457');
    for (let j = 4; j < 172; j += 6) this.W(T, j, 80, 1, '#b0634a');
    this.W(T + 72, 0, 8, 172, '#9a4e3b');
    this.W(T - 5, 172, 90, 7, '#e6dccb');
    for (let j = 0; j < 38; j++) this.W(T + j, 179 + j * 0.8, 80 - j * 2, 1, '#456a88');
    this.disc(T + 40 - this.cam, this.G - 146, 17, '#12183a');
    this.disc(T + 40 - this.cam, this.G - 146, 15, '#fff6dc');
    const a = this.t * 0.6;
    for (let i = 0; i < 12; i++) this.W(T + 40 + Math.cos(a) * i, 145 - Math.sin(a) * i, 1, 1, '#12183a');
    for (let i = 0; i < 8; i++) this.W(T + 40 + Math.cos(a / 12) * i, 145 - Math.sin(a / 12) * i, 2, 1, '#c23b22');
    this.W(T + 22, 0, 36, 52, '#e6dccb');
    this.W(T + 26, 0, 28, 48, '#4a3428');
    this.W(T + 39, 0, 2, 48, '#7a5f49');
    this.W(T - 26, 88, 132, 22, '#12183a');
    this.W(T - 24, 90, 128, 18, '#ffffff');
    this.text('UNIVERSITY', T - 19, 94, 2, '#8f4635');
    // the Enactus sign-up stand of the first semester
    this.far(-80, () => {
      this.W(1896, 0, 4, 84, '#e8ebf2');
      this.W(2016, 0, 4, 84, '#e8ebf2');
      for (let i = 0; i < 9; i++) {
        this.W(1890 + i * 15, 78, 15, 18, i % 2 ? '#fff6dc' : '#ffc629');
        this.W(1892 + i * 15, 74, 11, 4, i % 2 ? '#fff6dc' : '#ffc629');
      }
      this.W(1904, 48, 108, 21, '#12183a');
      this.text('JOIN ENACTUS', 1919, 56, 1, '#ffc629');
      this.W(1902, 0, 112, 30, '#8a5a34');
      this.W(1898, 30, 120, 5, '#b37a48');
      this.W(1912, 35, 20, 3, '#ffffff');
      this.W(1914, 38, 16, 2, '#dfe6ee');
      this.W(1950, 35, 26, 16, '#1b2140');
      this.W(1952, 37, 22, 12, Math.sin(this.t * 2) > 0 ? '#8fd0ff' : '#a9dcff');
      this.W(1990, 35, 5, 9, '#c23b22');
      this.W(1997, 35, 5, 12, '#3d5a9a');
    });
  }
  office(X, w, name) {
    if (!this.see(X - 10, X + w + 10)) return;
    const g = this.g;
    this.W(X, 160, w, 26, '#41506b');
    this.W(X, 0, 8, 160, '#41506b');
    this.W(X + w - 8, 0, 8, 160, '#41506b');
    this.W(X, 156, w, 4, '#dfe6ee');
    g.globalAlpha = 0.34;
    this.W(X + 8, 0, w - 16, 156, '#e8f3f7');
    g.globalAlpha = 1;
    for (let i = 1; i * 70 < w - 16; i++) this.W(X + 8 + i * 70, 0, 3, 156, '#7c8ca6');
    this.W(X + 8, 74, w - 16, 2, '#7c8ca6');
    for (let i = 0; i * 105 < w - 70; i++) this.W(X + 34 + i * 105, 150, 46, 4, '#fff6cf');
    const n = name.length * 18 + 32,
      L = name === 'PWC' ? 40 : 190;
    this.W(X + L, 104, n, 34, '#ffffff');
    this.text(name, X + L + 17, 113, 3, '#12183a');
    {
      const x = X + 14;
      this.W(x, 0, 16, 14, '#b5573a');
      for (let i = 0; i < 6; i++) this.W(x + 1 + i * 2.6, 12, 3, 16 + rnd(i) * 22, i % 2 ? '#3f7f4c' : '#5a9f5c');
    }
    if (name === 'PWC') {
      this.desk(X + 60, '#f0a060');
      this.desk(X + 170, '#7fb8e0');
      const u = Math.round(Math.sin(this.t * 1.5) * 2);
      this.W(X + 206, 104 + u, 44, 12, '#5aa5e6');
      this.W(X + 214, 114 + u, 28, 8, '#5aa5e6');
      this.W(X + 221, 121 + u, 14, 5, '#5aa5e6');
      this.W(X + 210, 106 + u, 36, 3, '#a9d4f7');
      return;
    }
    // the agent's desk
    this.far(X - 2330, () => {
      this.W(2480, 30, 150, 6, '#b98a5c');
      this.W(2486, 0, 5, 30, '#5a6478');
      this.W(2619, 0, 5, 30, '#5a6478');
      this.W(2502, 40, 92, 56, '#1b2140');
      this.W(2506, 44, 84, 48, '#eef1fd');
      this.W(2540, 36, 16, 4, '#1b2140');
      this.W(2506, 44, 15, 48, '#5059c9');
      const k = Math.floor(this.t * 1.2) % 5;
      [
        ['#d5daf5', 2526, 36],
        ['#8f97ea', 2544, 42],
        ['#d5daf5', 2526, 48],
        ['#8f97ea', 2552, 34],
      ].forEach((m, i) => {
        if (i < k + 1) this.W(m[1], 82 - i * 11, m[2], 8, m[0]);
      });
      for (let i = 0; i < 6; i++) {
        this.W(2648, 4 + i * 15, 34, 13, '#232b48');
        this.W(2652, 9 + i * 15, 3, 3, Math.sin(this.t * 6 + i * 2) > 0 ? '#5fe08a' : '#2b6a48');
        this.W(2658, 9 + i * 15, 18, 2, '#46527a');
      }
    });
  }
  grad() {
    if (!this.see(2770, 3400)) return;
    this.palm(2815, 96, '#6b4540', '#3c6a4a');
    this.palm(3350, 110, '#6b4540', '#3c6a4a');
    this.W(2900, 0, 380, 14, '#7b3b46');
    this.W(2900, 12, 380, 3, '#b0606a');
    this.W(2920, 14, 8, 140, '#4a2c48');
    this.W(3252, 14, 8, 140, '#4a2c48');
    this.W(2912, 150, 356, 10, '#4a2c48');
    this.W(2928, 14, 324, 136, '#6a3a5c');
    for (let i = 0; i < 27; i++) this.W(2928 + i * 12, 14, 5, 136, '#7a4568');
    this.W(3108, 96, 134, 38, '#ffe3a6');
    this.text('GRADUATION', 3116, 113, 2, '#4a2c48');
    this.W(3116, 104, 118, 3, '#c98a4a');
    for (let i = 0; i < 26; i++) {
      const y = 142 - Math.sin(((i % 13) / 13) * Math.PI) * 12;
      this.W(2926 + i * 12.6, y, 3, 4, (i + Math.floor(this.t * 2)) % 3 ? '#ffe39a' : '#ffffff');
    }
    for (let k = 0; k < 7; k++) {
      const u = (this.t * 0.16 + rnd(k)) % 1,
        x = 2940 + k * 46 + Math.sin(u * 5 + k) * 8,
        y = 100 + Math.sin(u * Math.PI) * (54 + rnd(k + 3) * 34);
      this.cap(x, y);
    }
  }
  cap(x, y) {
    this.W(x, y + 4, 18, 3, '#1c1a2c');
    this.W(x + 5, y, 8, 4, '#2c2942');
    this.W(x + 15, y - 3, 2, 7, '#ffc629');
  }
  tent(x) {
    for (let j = 0; j < 62; j += 2) {
      const w = 116 - j * 1.35;
      this.W(x + 58 - w / 2, j, w, 2, j % 14 < 2 ? '#7f7358' : '#978a6b');
    }
    for (let j = 0; j < 44; j += 2) this.W(x + 58 - (22 - j / 2), j, 44 - j, 2, '#2c2a3c');
    this.W(x + 57, 60, 2, 8, '#5c533f');
  }
  camp() {
    if (!this.see(3400, 4090)) return;
    const g = this.g;
    this.tent(3440);
    this.tent(3560);
    this.palm(3990, 120, '#4b4048', '#2c4d4a');
    this.palm(4028, 88, '#4b4048', '#2c4d4a');
    this.W(3700, 0, 3, 150, '#6d7086');
    const f = Math.round(Math.sin(this.t * 2.5));
    this.W(3703, 139 + f, 32, 6, '#a3132b');
    this.W(3703, 133 + f, 32, 6, '#d8d8de');
    this.W(3703, 127 + f, 32, 6, '#111118');
    this.W(3717, 134 + f, 4, 4, '#a98526');
    this.W(3770, 0, 100, 34, '#5f5a49');
    this.W(3770, 32, 100, 4, '#8b8369');
    this.W(3778, 4, 40, 24, '#514c3d');
    this.W(3824, 4, 40, 24, '#514c3d');
    g.globalAlpha = 0.16;
    this.disc(3822 - this.cam, this.G - 92, 48, '#7fd0ff');
    g.globalAlpha = 1;
    this.W(3802, 36, 42, 3, '#aab0c0');
    this.W(3804, 39, 38, 24, '#2b3048');
    this.W(3807, 42, 32, 18, '#8fe0ff');
    // Family Park, glowing above the laptop
    const cx = 3823,
      cy = 100,
      r = 24;
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      this.W(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2, 2, '#bff0ff');
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + this.t * 0.35;
      for (let q = 4; q < r; q += 4) this.W(cx + Math.cos(a) * q, cy + Math.sin(a) * q, 1, 1, '#7fc4ee');
      this.W(cx + Math.cos(a) * r - 2, cy + Math.sin(a) * r - 4, 6, 5, ['#ffd35c', '#ff8f7a', '#9be08f', '#ffffff'][i % 4]);
    }
    for (let i = 0; i < 34; i += 2) {
      this.W(cx - i * 0.45, cy - i, 2, 2, '#bff0ff');
      this.W(cx + i * 0.45, cy - i, 2, 2, '#bff0ff');
    }
    for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) this.W(3896 + i * 9 - j * 4, j * 7, 11, 6, (i + j) % 2 ? '#a08e70' : '#b09d7d');
  }
  next() {
    if (!this.see(4080, 4900)) return;
    this.W(4390, 0, 46, 74, '#c23b22');
    this.W(4390, 74, 52, 36, '#8f2616');
    this.W(4397, 80, 38, 25, '#101430');
    this.W(4390, 110, 52, 14, '#ffd35c');
    this.W(4394, 113, 44, 8, '#ff9f43');
    this.W(4386, 68, 60, 6, '#5a1a10');
    this.W(4398, 74, 4, 6, '#ffffff');
    this.W(4397, 79, 6, 4, '#ffd35c');
    this.W(4414, 74, 5, 3, '#5fe08a');
    this.W(4424, 74, 5, 3, '#9fd0ff');
    this.W(4400, 14, 26, 34, '#a83019');
    const b = (Math.floor(this.t * 2) % 2) * 3;
    this.W(4404, 90 + b, 24, 3, '#ffffff');
    this.W(4403, 86 + b, 5, 11, '#5fe08a');
    this.W(4424, 86 + b, 5, 11, '#5fe08a');
    this.W(4480, 18, 70, 7, '#2c3357');
    this.W(4488, 0, 5, 18, '#5a6478');
    this.W(4538, 0, 5, 18, '#5a6478');
    this.W(4502, 25, 34, 3, '#c5cad8');
    for (const x of [4498, 4532]) this.W(x, 21, 8, 12, '#1b2140');
    this.W(4590, 0, 14, 150, '#4c5fc0');
    this.W(4760, 0, 14, 150, '#4c5fc0');
    this.W(4584, 150, 196, 38, '#3a4aa3');
    this.W(4584, 184, 196, 4, '#7d90ee');
    this.text('NEXT LEVEL', 4599, 160, 3, '#ffffff');
    this.g.globalAlpha = 0.5;
    this.W(4604, 0, 156, 150, '#fff3c4');
    this.g.globalAlpha = 1;
    this.W(4622, 66, 120, 14, '#12183a');
    this.W(4625, 69, 114 * (0.72 + 0.04 * Math.sin(this.t * 2)), 8, '#ffd35c');
    this.palm(4145, 92, '#7a5550', '#4d8060');
  }
  front() {
    if (this.see(1130, 1230)) {
      this.W(1158, 0, 62, 46, '#22348f');
      this.W(1154, 46, 70, 5, '#9fd0ff');
      this.W(1162, 8, 54, 30, '#2f49c9');
      this.W(1184, 51, 12, 4, this.state.pick === 'Siemens' ? '#5fe08a' : '#e8452c');
      this.W(1180, 14, 18, 18, '#ffd35c');
      this.W(1187, 18, 4, 10, '#12183a');
    }
    this.far(700, () => {
      if (this.see(1720, 2010)) {
        this.W(1738, 0, 24, 48, '#7d4f35');
        this.W(1732, 48, 36, 5, '#94613f');
        this.W(1748, 53, 2, 12, '#242a4d');
        this.W(1745, 64, 6, 5, '#242a4d');
        for (let i = 0; i < 9; i++) {
          const x = 1822 + i * 20,
            c = ['#33406e', '#8a4a4a', '#3f6e63', '#6b5a8a'][i % 4];
          this.W(x, 0, 15, 24, c);
          this.W(x + 3, 24, 9, 9, ['#a86f4b', '#c48a62', '#8a5a3c'][i % 3]);
          this.W(x + 2, 29, 11, 6, i % 3 === 1 ? '#d8cfe6' : '#231c2c');
        }
      }
    });
    this.far(780, () => {
      if (this.see(3090, 3280))
        for (let i = 0; i < 7; i++) {
          const x = 3130 + i * 24;
          this.W(x, 0, 16, 26, '#2c2942');
          this.W(x + 4, 26, 9, 8, ['#a86f4b', '#c48a62', '#8a5a3c'][i % 3]);
          this.W(x, 36, 17, 3, '#1c1a2c');
          this.W(x + 4, 33, 9, 3, '#2c2942');
        }
    });
    const mark = { 1: [1187, 70], 2: [1882, 106], 3: [2448, 84], 4: [3368, 146], 6: [4583, 142], 7: [5175, 136] }[this.state.ch];
    if (mark && !this.state.map && !this.state.panel) {
      const y = mark[1] + Math.round(Math.abs(Math.sin(this.t * 3)) * 4);
      this.W(mark[0] - 5, y, 12, 17, '#12183a');
      this.W(mark[0] - 3, y + 2, 8, 13, '#ffd35c');
      this.W(mark[0], y + 7, 2, 6, '#12183a');
      this.W(mark[0], y + 4, 2, 2, '#12183a');
    }
  }
  hero() {
    const im = this.imgs[this.sheet];
    const g = this.g,
      px = Math.round(this.x - this.cam);
    g.globalAlpha = 0.28;
    this.R(px - 20, this.G + 2, 42, 3, '#0a1030');
    this.R(px - 14, this.G + 5, 30, 1, '#0a1030');
    g.globalAlpha = 1;
    if (!im || !im.complete || !im.naturalWidth) return;
    const c = this.mini >= 0 ? this.mini : this.state.ch,
      p = this.state.panel;
    let row = 0,
      fr = Math.floor(this.t * 5) % 6;
    this.talking = p === 'ask';
    if (this.moving) {
      row = 1;
      fr = Math.floor(this.t * Math.min(16, 6 + (this.pace || 0) / 32)) % 8;
    } else if (this.salute > 0 && c === 6) {
      row = 3;
      fr = Math.min(7, Math.floor((1.6 - this.salute) * 5));
    } else if (c === 1 && this.x > 1010) {
      row = 3;
      fr = p === 'quiz' ? Math.floor(this.t * 6) % 6 : 0;
    } else if (p === 'ask') {
      row = 2;
      fr = Math.floor(this.t * 6) % 6;
    } else if (c === 0) {
      row = 3;
      fr = Math.floor(this.t * 4) % 6;
    }
    if (this.mini >= 0) {
      if (c === 6 && this.t % 6 < 1.6) {
        row = 3;
        fr = Math.min(7, Math.floor((this.t % 6) * 5));
      }
    } else {
      if (c === 6 && this.wasMoving && !this.moving) this.salute = 1.6;
      this.wasMoving = this.moving;
    }
    g.save();
    g.translate(px, this.G + 4 - 127);
    if (this.face1 < 0) g.scale(-1, 1);
    g.drawImage(im, fr * 136, row * 136, 136, 136, -62, 0, 136, 136);
    g.restore();
  }
  party(x) {
    if (this.still()) return;
    for (let i = 0; i < 90; i++)
      this.bits.push({
        x: x + (Math.random() - 0.5) * 240,
        y: 60 + Math.random() * 60,
        vx: (Math.random() - 0.5) * 70,
        vy: 40 + Math.random() * 90,
        g: 70,
        life: 1.4 + Math.random() * 1.2,
        c: ['#ffd35c', '#ff8f7a', '#9fd0ff', '#ffffff', '#9be08f'][i % 5],
        s: 2 + (i % 2),
      });
  }
  hold(d) {
    return (e) => {
      if (e.currentTarget.setPointerCapture) e.currentTarget.setPointerCapture(e.pointerId);
      this.dir = d;
    };
  }
  values() {
    const st = this.state,
      c = CH[st.ch],
      open = (panel, more) => () => {
        if (panel && !this.state.panel) this.opener = document.activeElement;
        this.setState({ panel, via: false, ...more });
        requestAnimationFrame(() => {
          const a = this.closeEl && this.closeEl.closest('aside');
          if (a) a.scrollTop = 0;
          if (a && !a.contains(document.activeElement)) this.closeEl.focus({ preventScroll: true });
        });
      };
    const stop = () => {
      if (this.dir) {
        this.dir = 0;
        this.target = this.x;
      }
    };
    const act =
      {
        1: open('quiz', { pick: '' }),
        2: open('case', { proj: 'uni' }),
        3: open('case', { proj: 'senior' }),
        4: open('deep', { proj: 'siemens' }),
        5: () => this.party(3900),
        6: open('deep', { proj: 'park' }),
        7: open('deep', { proj: 'trainer' }),
      }[st.ch] || (() => {});
    const names = {
      cv: 'My CV',
      contact: 'Contact me',
      work: 'The work',
      ask: 'Ask me',
      quiz: 'Question one',
      case: PROJ[st.proj]?.name,
      deep: DEEP[st.proj]?.name,
    };
    return {
      scene: this.sceneRef,
      face: this.faceRef,
      closeRef: this.closeRef,
      inStory: !st.map && st.ch > 0,
      tight: st.tight,
      open: st.open === st.ch,
      toggle: () => this.setState({ open: st.open === st.ch ? 0 : st.ch }),
      rulerRef: this.rulerRef,
      readMore: open('case', { proj: c.more }),
      uniWork: UNI,
      ch: c,
      act,
      openCv: open('cv'),
      openAzure: open('case', { proj: 'azure' }),
      openContact: open('contact', { sent: '' }),
      isContact: st.panel === 'contact',
      draft: this.draft,
      keep: (e) => {
        this.draft[e.target.name] = e.target.value;
      },
      send: this.send,
      sending: st.sent === 'sending',
      sendNote: NOTES[st.sent] || '',
      noteRef: this.noteRef,
      isCv: st.panel === 'cv',
      isDeep: st.panel === 'deep',
      deep: st.proj,
      openAssistant: open('deep', { proj: 'assistant' }),
      openMap: open('deep', { proj: 'map' }),
      openGuest: open('deep', { proj: 'guest' }),
      openWebsite: open('deep', { proj: 'website' }),
      appsOpen: st.apps,
      toggleApps: () => this.setState({ apps: !st.apps }),
      openApp: (k) => open('deep', { proj: k, via: true }),
      panelW: st.panel === 'cv' || st.panel === 'deep' ? 'min(860px, calc(100% - 96px))' : '440px',
      home: () => {
        if (!this.state.map) return this.toMap();
        this.setState({ panel: '' });
        this.mapEl.scrollTo({ top: 0, behavior: this.still() ? 'auto' : 'smooth' });
      },
      world: this.worldRef,
      zoomRef: this.zoomRef,
      sideRef: this.sideRef,
      mapRef: this.mapRef,
      worldH: st.worldH || '2800px',
      people: this.peopleRef,
      camp: (st.cards || HIDE)[0],
      grad: (st.cards || HIDE)[1],
      siem: (st.cards || HIDE)[2],
      senior: (st.cards || HIDE)[3],
      uni: (st.cards || HIDE)[4],
      school: (st.cards || HIDE)[5],
      offer: st.offer || HIDE[0],
      inSiem: this.zoomIn(4),
      inSenior: this.zoomIn(3),
      inUni: this.zoomIn(2),
      senior_: open('case', { proj: 'senior' }),
      inSchool: this.zoomIn(1),
      playStory: this.zoomIn(0),
      playTop: this.zoomIn(8),
      hello: st.hello || HIDE[0],
      helloRef: this.helloRef,
      openQuiz: open('quiz', { pick: '' }),
      inCamp: this.zoomIn(6),
      inGrad: this.zoomIn(5),
      topPad: st.map ? '10px 48px' : '24px 48px',
      mapShow: st.map ? 'flex' : 'none',
      walkShow: st.map ? 'none' : 'flex',
      topBg: st.map ? '#12183a' : 'transparent',
      park: open('deep', { proj: 'park' }),
      siemens: open('deep', { proj: 'siemens' }),
      openSiemens: open('deep', { proj: 'siemens' }),
      openPark: open('deep', { proj: 'park' }),
      openTrainer: open('deep', { proj: 'trainer' }),
      openWork: open('work'),
      openAsk: open('ask'),
      close: open(''),
      chapters: CH.slice(1).map((k, i) => ({
        title: k.title,
        go: () => this.go(i + 1),
        current: st.ch === i + 1 ? 'step' : 'false',
        bg: st.ch === i + 1 ? '#ffd35c' : st.ch > i + 1 ? '#c9d2f5' : '#ffffff',
        fg: '#12183a',
      })),
      hasPanel: !!st.panel,
      panelName: names[st.panel] || '',
      isWork: st.panel === 'work',
      isAsk: st.panel === 'ask',
      isQuiz: st.panel === 'quiz',
      isCase: st.panel === 'case',
      projects: ['park', 'siemens', 'trainer'].map((k) => ({ ...DEEP[k], open: open('deep', { proj: k }) })),
      project: PROJ[st.proj] && {
        ...PROJ[st.proj],
        parts: PROJ[st.proj].parts.map((q) =>
          q.t[0] === '[' ? { ...q, pad: '11px 13px', edge: '2px dashed #8d96cc', ink: '#3a4170' } : { ...q, pad: '0', edge: '0', ink: '#12183a' },
        ),
      },
      answers: ['PwC', 'Siemens', 'Enactus'].map((t) => ({
        t,
        bg: st.pick && t === 'Siemens' ? '#a8ecbb' : st.pick === t ? '#ffc9bf' : '#ffffff',
        pick: () => {
          if (st.pick) return;
          this.setState({ pick: t });
          if (t === 'Siemens') this.party(1180);
        },
      })),
      quizSay: !st.pick ? '' : st.pick === 'Siemens' ? 'Correct. That desk is on the road.' : 'Not quite, it was Siemens. That desk is on the road.',
      reply: st.reply,
      questions: QA.map((q) => ({ q: q.q, ask: () => this.setState({ reply: q.a }) })),
      holdL: this.hold(-1),
      holdR: this.hold(1),
      release: stop,
      down: (e) => {
        this.drag = { x: e.clientX, from: this.target, moved: false };
        e.currentTarget.setPointerCapture(e.pointerId);
      },
      move: (e) => {
        const d = this.drag;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 6) d.moved = true;
        if (d.moved) this.walkTo(d.from - (dx * 1.6) / this.s);
      },
      up: (e) => {
        const d = this.drag;
        this.drag = null;
        if (d && !d.moved && e.type === 'pointerup') {
          const r = e.currentTarget.getBoundingClientRect();
          this.walkTo(this.cam + ((e.clientX - r.left) / r.width) * this.vw);
        }
      },
      wheel: (e) => {
        if (this.state.map || (e.target.closest && e.target.closest('aside'))) return;
        this.walkTo(this.target + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.7);
      },
      keyDown: (e) => {
        if (e.key === 'Escape') {
          if (this.state.panel) {
            e.preventDefault();
            e.stopPropagation();
            this.setState({ panel: '' });
          }
          return;
        }
        if (this.state.map || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
        if (e.key === 'ArrowRight') this.dir = 1;
        else if (e.key === 'ArrowLeft') this.dir = -1;
        else return;
        e.preventDefault();
      },
      keyUp: (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') stop();
      },
    };
  }
  render() {
    return <View v={this.values()} />;
  }
}
