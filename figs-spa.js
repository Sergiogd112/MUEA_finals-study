/* SPA: one solver for every engine of the course, used by all the figures. On-design: manual OD §§5-10. Off-design: manual M §§7-12. */
const Eng = (() => {
  const gas = (g, cp) => ({ g, cp, R: cp * (g - 1) / g, k: (g - 1) / g });
  const C = gas(1.4, 1004.5), HOT = gas(1.3, 1239);
  const H = (M, q) => 1 + (q.g - 1) / 2 * M * M;
  const G = (M, q) => Math.sqrt(q.g) * M * H(M, q) ** (-(q.g + 1) / (2 * (q.g - 1)));
  const L = (z, q) => z <= 1 ? 0 : Math.sqrt(2 / (q.g - 1) * (z ** q.k - 1));
  const L2 = (x, q, en) => { const t = 1 - en * (1 - Math.min(x, 1) ** q.k); return Math.sqrt(2 / (q.g - 1) * (1 / t - 1)); };
  const crit = q => ((q.g + 1) / 2) ** (1 / q.k);
  const etaR = M => M <= 1 ? 1 : 1 - .075 * (M - 1) ** 1.35;
  const isa = h => { const T = h < 11 ? 288.15 - 6.5 * h : 216.65; return { T, P: h < 11 ? 101325 * (T / 288.15) ** 5.2559 : 22632 * Math.exp(-(h - 11) * 1000 * 9.80665 / 287.05 / 216.65) }; };
  const tauC = (p, e) => 1 + (p ** C.k - 1) / e, piC = (t, e) => (1 + e * (t - 1)) ** (1 / C.k);
  const piT = (t, e, q) => (1 - (1 - t) / e) ** (1 / q.k), tauT = (p, e, q) => 1 - e * (1 - p ** q.k);
  const fuel = (T3, T4, d) => (d.hot.cp * T4 - C.cp * T3) / (d.eb * d.hpr - d.hot.cp * T4);
  const sub = (x, q) => { let a = 0, b = 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; G(m, q) < x ? a = m : b = m; } return a; };
  const sup = (x, q) => { let a = 1, b = 8; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; G(m, q) > x ? a = m : b = m; } return a; };
  /* turbine that swallows sqrt(tau)/pi = Q: fixed point, a few passes by hand */
  const match = (Q, e, q, t) => { for (let i = 0; i < 60; i++) { const u = tauT(Math.sqrt(t) / Q, e, q), d = Math.abs(u - t); t = u; if (d < 1e-14) break; } return [t, Math.sqrt(t) / Q]; };
  const flight = (h, M, d) => { const a = isa(h), Tt = a.T * H(M, C); return { h, M0: M, T0: a.T, P0: a.P, V0: M * Math.sqrt(C.g * C.R * a.T), Tt2: Tt, Pt2: a.P * H(M, C) ** (1 / C.k) * d.pid * etaR(M) }; };

  /* nozzle: Tt, Pt at its entry. kind: conv | cd (matched, moving exit) | area (exit area fixed at a9 = A9/A9D) */
  function noz(q, Tt, Pt, P0, n, m) {
    if (n.en) { const thr = crit(q) * (1 - (q.g - 1) / ((q.g + 1) * n.en)) ** (1 / q.k), full = x => H(L2(x, q, n.en), q) ** (1 / q.k) * x, x = P0 / Pt;   // nozzle efficiency given: same thing written as a pressure recovery
      n = { ...n, en: 0, p58: thr, pi: n.kind === 'conv' ? (x <= thr / crit(q) ? thr : full(x)) : full(x) }; }
    const cr = crit(q), o = { kind: n.kind, z: Pt * n.pi / P0, retract: false };
    const conv = p => { o.pi = p; o.z = Pt * p / P0; o.choked = o.z >= cr; o.M9 = o.M8 = o.choked ? 1 : L(o.z, q); o.P9 = o.choked ? Pt * p / cr : P0; o.sub = !o.choked; };
    if (n.kind === 'conv') conv(n.pi);
    else if (n.kind === 'cd') { o.pi = n.pi; o.M9 = L(o.z, q); o.P9 = P0; o.M8 = 1; o.choked = true; if (o.M9 <= 1) { o.retract = true; conv(n.p58); } }
    else {
      const a98 = n.a9 * n.a98D; o.pi = n.pi;
      if (a98 <= 1) { o.retract = o.stop = true; conv(n.p58); }
      else { const x = G(1, q) / a98 * n.p58 / n.pi, Ms = sub(x, q); o.bad = x > G(1, q) * (1 + 1e-9); o.zsub = H(Ms, q) ** (1 / q.k); o.choked = o.z >= o.zsub; if (o.choked) { o.M8 = 1; o.M9 = sup(x, q); o.P9 = Pt * n.pi / H(o.M9, q) ** (1 / q.k); o.shock = P0 / o.P9 > 1 + 2 * q.g / (q.g + 1) * (o.M9 ** 2 - 1); } else { o.M9 = L(o.z, q); o.P9 = P0; o.M8 = sub(G(o.M9, q) * a98 * n.pi / n.p58, q); } }
    }
    o.T9 = Tt / H(o.M9, q); o.V9 = o.M9 * Math.sqrt(q.g * q.R * o.T9); o.Pt9 = Pt * o.pi; o.Tt9 = Tt;
    o.A9 = m => m * Math.sqrt(q.R * Tt) / (o.Pt9 * G(o.M9, q)); o.A8 = m => m * Math.sqrt(q.R * Tt) / (Pt * (o.kind === 'conv' ? n.pi : n.p58) * G(o.M8, q));
    return o;
  }
  const etaProp = (M, m) => M <= .1 ? 10 * M * m : M <= .7 ? m : M <= .85 ? (1 - (M - .7) / 3) * m : NaN;
  function prop(W, s, d) {
    const rho = s.P0 / C.R / s.T0, a0 = Math.sqrt(C.g * C.R * s.T0), e = etaProp(s.M0, d.ep), o = { rho, eta: e };
    if (s.M0 === 0) { const lin = 10 * d.ep * W / a0; o.lin = lin; o.FM = lin ** 1.5 / (Math.sqrt(2 * rho * d.Ad) * W); o.F = o.FM <= 1 ? lin : (2 * rho * d.Ad) ** (1 / 3) * (.75 * W) ** (2 / 3); o.disc = o.F !== lin; }
    else o.F = e * W / s.V0;
    o.vp = (s.V0 + Math.sqrt(s.V0 ** 2 + 2 * o.F / rho / d.Ad)) / 2; o.WD = o.F * o.vp; o.etaL = o.WD / W; o.m = rho * d.Ad * o.vp; o.bad = !(W > 0) || o.etaL > 1 + 1e-9;
    return o;
  }
  /* thrust and efficiencies from a finished station table */
  function perform(e, s, d) {
    const m = e.ma, a = e.a || 0;
    e.Fcore = m * ((1 + e.f) * e.n9.V9 - s.V0) + (e.n9.P9 - s.P0) * e.n9.A9(m * (1 + e.f));
    e.Fsec = a ? a * m * (e.n19.V9 - s.V0) + (e.n19.P9 - s.P0) * e.n19.A9(a * m) : 0;
    e.F = e.Fcore + e.Fsec; let dE = .5 * m * ((1 + e.f) * e.n9.V9 ** 2 + a * (a ? e.n19.V9 ** 2 : 0) - (1 + a) * s.V0 ** 2);
    if (e.Wp && d.prop) { e.p = prop(e.Wp, s, d); e.F += e.p.F; dE += e.p.WD; e.beta = e.p.m / (m * (1 + a)); }
    const Q = e.f * m * d.hpr; e.TSFC = e.f * m / e.F; e.etaT = (dE + (d.prop ? 0 : e.Wp || 0)) / Q; e.etaP = e.F * s.V0 / dE; e.etaO = e.etaT * e.etaP; e.PSFC = e.Wp ? e.f * m / e.Wp : NaN;
    return e;
  }
  /* architecture of each engine: spools, fan, booster (LPC), shaft power out, propeller */
  const T = {
    tj: { n: 'Turbojet, 1 spool' }, twin: { n: 'Turbojet, 2 spools', two: 1, lpc: 1 }, tf1: { n: 'Turbofan, 1 spool', fan: 1 }, tf2: { n: 'Turbofan, 2 spools', two: 1, fan: 1, lpc: 1 },
    ts: { n: 'Turboshaft', two: 1, out: 1 }, tp: { n: 'Turboprop', two: 1, lpc: 1, out: 1, prop: 1 }, or: { n: 'Open rotor', two: 1, lpc: 1, out: 1, prop: 1 }, pf: { n: 'Propfan, ducted fan', two: 1, fan: 1, lpc: 1, out: 1, prop: 1 },
  };
  const base = { hot: HOT, hpr: 42.5e6, eb: .99, pid: .98, pib: .95, ef: .88, eL: .86, eH: .85, etH: .89, etL: .90, em: .99, eg: .98, ep: .85, Ad: 12, noz: { kind: 'conv', pi: .98, p58: .99 }, noz2: { kind: 'conv', pi: .98, p58: .99 } };

  function on(type, inp) {
    const t = T[type], d = { ...base, ...inp, prop: t.prop }, s = d.s || flight(d.h, d.M, d), q = d.hot, e = { type, d, s, Tt2: s.Tt2, Pt2: s.Pt2 };
    e.a = t.fan ? d.a : 0; e.tf = t.fan ? tauC(d.pf, d.ef) : 1; e.pf = t.fan ? d.pf : 1; e.Tt13 = s.Tt2 * e.tf; e.Pt13 = s.Pt2 * e.pf;
    e.pL = t.lpc ? d.pL : 1; e.tL = t.lpc ? tauC(d.pL, d.eL) : 1; e.Tt25 = e.Tt13 * e.tL; e.Pt25 = e.Pt13 * e.pL;
    e.pH = d.pH; e.tH = tauC(d.pH, d.eH); e.Tt3 = e.Tt25 * e.tH; e.Pt3 = e.Pt25 * e.pH;
    e.OPR = e.Pt3 / e.Pt2; e.tO = e.Tt3 / e.Tt2; e.Tt4 = d.Tt4; e.Pt4 = e.Pt3 * d.pib; e.f = fuel(e.Tt3, e.Tt4, d);
    e.wF = (1 + e.a) * C.cp * (e.Tt13 - e.Tt2); e.wL = C.cp * (e.Tt25 - e.Tt13); e.wH = C.cp * (e.Tt3 - e.Tt25);   // J per kg of core air
    const drop = w => w / (d.em * (1 + e.f) * q.cp);
    if (t.two) {
      e.Tt45 = e.Tt4 - drop(e.wH); e.ttH = e.Tt45 / e.Tt4; e.ptH = piT(e.ttH, d.etH, q); e.Pt45 = e.Pt4 * e.ptH;
      if (t.out) { e.ptL = d.ptL; e.ttL = tauT(d.ptL, d.etL, q); e.Tt5 = e.Tt45 * e.ttL; e.wT = (1 + e.f) * q.cp * (e.Tt45 - e.Tt5); e.wp = (t.prop ? d.eg : 1) * (d.em * e.wT - e.wF - e.wL); }
      else { e.Tt5 = e.Tt45 - drop(e.wF + e.wL); e.ttL = e.Tt5 / e.Tt45; e.ptL = piT(e.ttL, d.etL, q); }
    } else { e.ttH = e.ptH = 1; e.Tt45 = e.Tt4; e.Pt45 = e.Pt4; e.Tt5 = e.Tt4 - drop(e.wF + e.wL + e.wH); e.ttL = e.Tt5 / e.Tt4; e.ptL = piT(e.ttL, d.etL, q); }
    e.Pt5 = e.Pt45 * e.ptL; e.ok = e.Tt5 > 0 && e.ptL > 0 && e.Tt3 < e.Tt4; e.ma = d.ma;
    if (!e.ok) return e;
    e.n9 = noz(q, e.Tt5, e.Pt5, s.P0, d.noz); if (e.a) e.n19 = noz(C, e.Tt13, e.Pt13, s.P0, d.noz2);
    e.Wp = t.out ? e.wp * e.ma : 0;
    return perform(e, s, d);
  }

  /* off-design. D = result of on() (or an equivalent table), s = new flight state, o = {Tt4, noz, noz2, split:'K'|'P', a9} */
  function off(D, s, o) { let e; const K = Eng_T(D).fan && o.split !== 'P';
    for (const w of K ? [1, .5] : [1, .5, .2, .06]) { e = pass(D, s, o, w); if (e.conv) break; }
    return e.conv || !K ? e : byFan(D, s, o) || e; }
  const Eng_T = D => T[D.type];
  /* model K, when the pass-by-pass loop diverges: try tau_f, everything else follows, until throat 8 passes the flow of the turbine */
  function byFan(D, s, o) {
    const d = D.d, r = (o.Tt4 / s.Tt2) / (D.Tt4 / D.Tt2), QD = Math.sqrt(D.ttL) / D.ptL;
    const at = tf => { const a = pass(D, s, o, 1, { tf, a: D.a, ttL: D.ttL, ptL: D.ptL }), b = (tf - 1) * (1 + a.aN + a.K) / ((D.tf - 1) * r * (1 + D.a + a.K)), ttL = 1 - b * (1 - D.ttL), ptL = piT(ttL, d.etL, d.hot);
      if (!(ptL > 0 && ptL < 1)) return null; const c = { tf, a: a.aN, ttL, ptL }, x = pass(D, s, o, 1, c).Q * QD - Math.sqrt(ttL) / ptL; return isFinite(x) ? { c, x } : null; };
    let hi = null; const top = 1 + (D.tf - 1) * 1.6;
    for (let i = 0; i <= 60; i++) { const lo = at(1 + (top - 1) * (1 - i / 60.5) ** 1.5); if (lo && hi && lo.x * hi.x <= 0) { let A = lo, B = hi; for (let k = 0; k < 40; k++) { const m = at((A.c.tf + B.c.tf) / 2); if (!m) return null; m.x * B.x <= 0 ? A = m : B = m; } const e = pass(D, s, o, 1, A.c); if (Math.abs(A.x) < 1e-6 * QD && e.n9.z > 1 && e.n19.z > 1) { e.conv = e.done = e.byFan = true; return e; } } hi = lo; }
    return null;
  }
  function pass(D, s, o, w, at) {
    const d = D.d, t = T[D.type], q = d.hot, r = (o.Tt4 / s.Tt2) / (D.Tt4 / D.Tt2), out = [], P = o.split === 'P';
    const keep = (n, r) => n.en ? { ...n, en: 0, pi: r.pi, p58: crit(q) * (1 - (q.g - 1) / ((q.g + 1) * n.en)) ** (1 / q.k) } : n;
    const n1 = { ...keep(d.noz, D.n9), ...o.noz }, n2 = { ...(D.n19 ? { ...d.noz2, en: 0, pi: D.n19.pi } : d.noz2), ...o.noz2 };
    if (n1.kind === 'area') n1.a98D = D.n9.A9(1) / D.n9.A8(1);
    const single = !t.two, core = t.two ? 0 : D.tO, kLP = t.fan ? (single ? (D.tO - D.tf) / (D.tf - 1) : D.tf * (D.tL - 1) / (D.tf - 1)) : 0;
    const tc = t.fan ? D.tf * D.tL : D.tL, Kp = t.fan ? D.a * (D.tf - 1) / ((single ? D.tO : tc) - 1) : 0;
    let { tf, a, ttL, ptL } = at || D;
    for (let i = 0; i < (at ? 1 : 60 / w); i++) {
      const e = { w, type: D.type, d, s, i, r, K: kLP, Kp, tf, a, ttL, ptL, ttH: D.ttH, ptH: D.ptH, Tt2: s.Tt2, Pt2: s.Pt2, Tt4: o.Tt4 }, b = e.b = (1 - ttL) / (1 - D.ttL);
      e.pf = t.fan ? piC(tf, d.ef) : 1; e.Tt13 = s.Tt2 * tf; e.Pt13 = s.Pt2 * e.pf;
      if (single && !t.fan) { e.tH = 1 + (D.tH - 1) * r * b; e.pH = piC(e.tH, d.eH); e.tL = e.pL = 1; e.Tt25 = s.Tt2; e.tO = e.tH; e.OPR = e.pH; }
      else if (single) { e.tL = e.pL = 1; e.Tt25 = e.Tt13;
        if (P) { e.tO = 1 + (D.tO - 1) * r * b; e.OPR = (1 + (D.OPR ** C.k - 1) * r * b) ** (1 / C.k); e.pH = e.OPR / e.pf; e.tH = e.tO / tf; }
        else { e.tO = tf + kLP * (tf - 1); e.tH = e.tO / tf; e.pH = piC(e.tH, d.eH); e.OPR = e.pf * e.pH; } }
      else {
        if (!t.lpc) e.tL = 1; else if (!t.fan) e.tL = 1 + (D.tL - 1) * r * b; else if (P) e.tL = (1 + (tc - 1) * r * b) / tf; else e.tL = 1 + kLP * (tf - 1) / tf;
        e.pL = piC(e.tL, d.eL); e.Tt25 = e.Tt13 * e.tL; e.rH = (o.Tt4 / e.Tt25) / (D.Tt4 / D.Tt25); e.tH = 1 + (D.tH - 1) * e.rH; e.pH = piC(e.tH, d.eH); e.OPR = e.pf * e.pL * e.pH; e.tO = tf * e.tL * e.tH;
      }
      e.Pt25 = e.Pt13 * e.pL; e.Tt3 = s.Tt2 * e.tO; e.Pt3 = s.Pt2 * e.OPR; e.Pt4 = e.Pt3 * d.pib; e.f = fuel(e.Tt3, e.Tt4, d); e.Tt45 = e.Tt4 * D.ttH; e.Pt45 = e.Pt4 * D.ptH; e.Tt5 = e.Tt45 * ttL; e.Pt5 = e.Pt45 * ptL;
      e.n9 = noz(q, e.Tt5, e.Pt5, s.P0, n1);
      if (t.fan) { e.n19 = noz(C, e.Tt13, e.Pt13, s.P0, n2);
        e.aN = D.a * (e.pf / D.pf) / (e.OPR / D.OPR) * Math.sqrt((e.Tt4 / e.Tt13) / (D.Tt4 / D.Tt13)) * G(e.n19.M8, C) / G(D.n19.M8, C) * (n2.a18 || 1);
        e.tfN = P ? 1 + Kp * ((single ? e.tO : tf * e.tL) - 1) / e.aN : 1 + (D.tf - 1) * r * b * (1 + D.a + kLP) / (1 + e.aN + kLP); }
      e.Q = G(e.n9.M8, q) / G(D.n9.M8, q) * (o.a8 || 1); [e.ttN, e.ptN] = Math.abs(e.Q - 1) < 1e-9 ? [D.ttL, D.ptL] : match(Math.max(e.Q, .02) * Math.sqrt(D.ttL) / D.ptL, d.etL, q, D.ttL);
      if (!(e.ptN < 1)) e.ttN = e.ptN = 1;
      out.push(e);
      const dt = Math.abs(e.ttN - ttL), df = t.fan ? Math.abs(e.tfN - tf) + Math.abs(e.aN - a) * 1e-2 : 0;
      e.dt = dt; e.df = t.fan ? Math.abs(e.tfN - tf) : 0; e.done = dt < 2e-6 && df < 2e-6; if (e.done) { ttL = e.ttN; ptL = e.ptN; a = e.aN; break; }
      if (w === 1) { ttL = e.ttN; ptL = e.ptN; } else { ttL += w * (e.ttN - ttL); ptL = piT(ttL, d.etL, q); }
      if (t.fan) { tf += (P ? .5 : 1) * w * (e.tfN - tf); a += w * (e.aN - a); }
    }
    const e = out.at(-1), D4 = D.Pt3; e.ma = D.ma * e.Pt3 / D4 * Math.sqrt(D.Tt4 / e.Tt4); e.passes = out; e.D = D;
    e.a = t.fan ? e.aN : 0; e.Wp = t.out ? D.Wp * (e.ma / D.ma) * (e.Tt4 / D.Tt4) * e.b : 0;
    e.NL = t.two ? Math.sqrt((t.fan ? e.Tt13 - e.Tt2 : e.Tt25 - e.Tt2) / (t.fan ? D.Tt13 - D.Tt2 : D.Tt25 - D.Tt2)) : Math.sqrt((e.Tt3 - e.Tt2) / (D.Tt3 - D.Tt2));
    e.NH = t.two ? Math.sqrt((e.Tt3 - e.Tt25) / (D.Tt3 - D.Tt25)) : NaN; e.conv = !!e.done;
    if (t.fan) { e.NF = Math.sqrt((e.Tt13 - e.Tt2) / (D.Tt13 - D.Tt2)); e.NC = single ? e.NL : t.lpc ? Math.sqrt((e.Tt25 - e.Tt13) / (D.Tt25 - D.Tt13)) : e.NF; }   // K' gives two estimates of the same speed
    return perform(e, s, d);
  }
  return { C, HOT, gas, H, G, L, crit, isa, tauC, piC, piT, tauT, fuel, sub, sup, match, flight, noz, etaProp, prop, perform, T, base, on, off, etaR };
})();
if (typeof module !== 'undefined') module.exports = Eng;

/* ---------------------------------------------------------------- figures ---------------------------------------------------------------- */
if (typeof Lab !== 'undefined') (() => {
  const { C, HOT } = Eng, isNum = Number.isFinite;
  const N = (x, d) => !isNum(x) ? '-' : (d !== undefined ? x.toFixed(d) : Math.abs(x) >= 1000 ? x.toFixed(0) : Math.abs(x) >= 100 ? x.toFixed(1) : Math.abs(x) >= 10 ? x.toFixed(2) : x.toFixed(4));
  const K = x => N(x, 1), bar = x => N(x / 1e5, 3), eq = (l, s, n, r, u = '') => `${l}=${s}=${n}=${r}${u ? `\\ \\mathrm{${u}}` : ''}`;

  /* engine drawing with the values of every station. lock: {H:'ok'|'bad'} colours the turbines */
  function sketch(g, e, o = {}) {
    const t = Eng.T[e.type], one = !t.two, B = [['inlet', null]], st = [['0', e.s.Tt2, NaN], ['2', e.Tt2, e.Pt2]];
    if (t.fan) { B.push(['fan', 'L']); st.push(['13', e.Tt13, e.Pt13]); }
    if (t.lpc) { B.push(['LPC', 'L']); st.push(['25', e.Tt25, e.Pt25]); }
    B.push([one || !t.lpc ? 'C' : 'HPC', 'H']); st.push(['3', e.Tt3, e.Pt3]); B.push(['burner', null]); st.push(['4', e.Tt4, e.Pt4]);
    if (t.two) { B.push(['HPT', 'H']); st.push(['45', e.Tt45, e.Pt45]); B.push(['LPT', 'L']); } else B.push(['T', 'H']);
    st.push(['5', e.Tt5, e.Pt5]); B.push(['nozzle', null]); st.push(['9', e.n9.T9, e.n9.P9]);
    const w = 58, gap = 34, y = t.fan ? 74 : 40, W = Math.max(700, 34 + B.length * (w + gap) + 24), X = i => (W - B.length * (w + gap) + 10) / 2 + i * (w + gap), cx = n => { const i = B.findIndex(b => b[0] === n); return X(i) + w / 2; };
    let m = '';
    st.forEach(([n, T, P], i) => { const x = i ? X(i) - gap / 2 : X(0) - 20; m += `<text class="lab" x="${x}" y="${y - 25}" text-anchor="middle">${n}</text>`; if (i) m += `<text class="mid" x="${x}" y="${y + 56}" text-anchor="middle">${N(T, 0)}</text><text class="mid" x="${x}" y="${y + 71}" text-anchor="middle">${N(P / 1e5, P < 1e6 ? 2 : 1)}</text>`; });
    m += `<text class="mid" x="${X(0) - 26}" y="${y + 56}">K</text><text class="mid" x="${X(0) - 26}" y="${y + 71}">bar</text>`;
    m += `<line class="axis" x1="${X(0) - 30}" x2="${X(B.length) + 6}" y1="${y + 6}" y2="${y + 6}"/>`;
    if (t.fan) m += `<path class="axis" fill="none" d="M${cx('fan')} ${y - 14}V22H${X(B.length) + 6}"/><rect class="soft" x="${X(B.length - 1)}" y="8" width="${w}" height="28" rx="4"/><text x="${X(B.length - 1) + w / 2}" y="26" text-anchor="middle">nozzle</text><text class="mid" x="${(cx('fan') + X(B.length - 1)) / 2}" y="16" text-anchor="middle">bypass, ${N(e.Tt13, 0)} K, ${N(e.Pt13 / 1e5, 2)} bar</text>`;
    const shaft = (a, b, yy, cls, lab) => { m += `<path class="${cls}" fill="none" stroke-width="3" d="M${cx(a[0])} ${y + 24}V${yy}H${cx(b)}V${y + 24}"/>` + a.slice(1).map(q => `<path class="${cls}" fill="none" stroke-width="3" d="M${cx(q)} ${y + 24}V${yy}"/>`).join('') + `<text class="mid" x="${(cx(a.at(-1)) + cx(b)) / 2}" y="${yy + 14}" text-anchor="middle">${lab}</text>`; };
    if (one) shaft([...(t.fan ? ['fan'] : []), 'C'], 'T', y + 86, 'line c0', 'one shaft');
    else { shaft([t.lpc ? 'HPC' : 'C'], 'HPT', y + 86, 'line c1', 'high-pressure shaft'); const l = [...(t.fan ? ['fan'] : []), ...(t.lpc ? ['LPC'] : [])];
      if (l.length) shaft(l, 'LPT', y + 112, 'line c0', 'low-pressure shaft');
      if (t.out) { const xl = cx('LPT'), yy = y + 112, xr = X(B.length - 1) + w / 2 - 6; m += (l.length ? '' : `<path class="line c0" fill="none" d="M${xl} ${y + 24}V${yy}"/>`) + `<path class="line c0" fill="none" d="M${xl} ${yy}H${xr - 34}"/><rect class="soft" x="${xr - 34}" y="${yy - 15}" width="72" height="30" rx="4"/><text x="${xr + 2}" y="${yy + 5}" text-anchor="middle">${t.prop ? 'rotor' : 'shaft'}</text>`; } }
    B.forEach(([n], i) => { const k = n === 'HPT' ? o.H : n === 'LPT' || n === 'T' ? o.L : n === 'nozzle' ? o.N : ''; m += `<rect class="soft" x="${X(i)}" y="${y - 14}" width="${w}" height="40" rx="4"/>` + (k ? `<rect class="${k}" x="${X(i)}" y="${y - 14}" width="${w}" height="40" rx="4"/>` : '') + `<text x="${X(i) + w / 2}" y="${y + 11}" text-anchor="middle">${n}</text>`; });
    g.svg(W, y + (one ? 106 : t.out || t.lpc ? 132 : 106), m, { wide: true, min: 600, title: o.title || 'Total temperature [K] and pressure [bar] at each station (static values at 9)' });
  }
  const nozStep = (e, n, q, Tt, Pt, name, tag, s) => { if (n.z <= 1) return { t: name, m: [`\\frac{P_{t${tag}}}{P_0}=${N(n.z, 3)}\\le1`], say: 'In this trial pass the total pressure is below $P_0$, so no flow can leave the nozzle. The pass has no solution: try again with less turbine expansion.', tone: 'bad' }; const cr = Eng.crit(q), hot = q !== C, z = Pt * n.pi / s.P0, th = tag - 1, pn = hot ? '\\pi_n' : '\\pi_{fn}';
    const m = [`\\frac{P_{t${tag}}}{P_0}=\\frac{${pn} P_{t${hot ? 5 : 13}}}{P_0}=\\frac{${N(n.pi, 3)}\\cdot ${bar(Pt)}}{${bar(s.P0)}}=${N(z, 3)}`];
    let say = n.kind === 'conv' || n.retract ? `Limit for ${hot ? 'hot' : 'cold'} gas: ${N(cr, 3)}. ` + (n.choked ? 'Above it, so the nozzle is **choked**.' : 'Below it, so it is **not choked** and $P_{' + tag + '}=P_0$.') : '';
    if (n.retract) say = (n.stop ? `The commanded exit is not larger than the throat. It stops at $A_{${tag}}=A_{${th}}$` : `The moving exit would give $M_{${tag}}\\le1$, so it closes to $A_{${tag}}=A_{${th}}$`) + ` and works as a convergent nozzle with $${hot ? '\\pi_{58}' : '\\pi_{13,18}'}$. ` + say;
    if (n.kind === 'cd' && !n.retract) say = `Matched exit, $P_{${tag}}=P_0$. $M_{${tag}}>1$, so the throat is **choked**.`;
    if (n.kind === 'area' && !n.retract) say = n.choked ? `Fixed exit area: the area ratio gives $M_{${tag}}$. Limit to stay choked: ${N(n.zsub, 3)}. The throat is **choked**.` + (n.shock ? ' $P_{' + tag + '}$ is so far below $P_0$ that a real nozzle has shocks inside: the thrust shown is outside this model.' : '') : `Below the limit ${N(n.zsub, 3)}: the whole nozzle is subsonic, $P_{${tag}}=P_0$.`;
    m.push(n.P9 === s.P0 && n.M9 !== 1 ? `M_{${tag}}=\\sqrt{\\tfrac{2}{\\gamma-1}\\left[(P_{t${tag}}/P_0)^{k}-1\\right]}=${N(n.M9, 3)}` : `M_{${tag}}=${N(n.M9, 3)},\\quad P_{${tag}}=\\frac{P_{t${tag}}}{H(M_{${tag}})^{1/k}}=${bar(n.P9)}\\ \\mathrm{bar}`);
    m.push(`T_{${tag}}=\\frac{T_{t${tag}}}{H(M_{${tag}})}=${K(n.T9)}\\ \\mathrm K,\\quad V_{${tag}}=M_{${tag}}\\sqrt{\\gamma R T_{${tag}}}=${K(n.V9)}\\ \\mathrm{m/s}`);
    return { t: name, m, say: say.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') }; };
  const perfSteps = (e, s, d) => { const t = Eng.T[e.type], r = [];
    r.push({ t: 'Jet thrust', m: [`F_{core}=\\dot m_a[(1+f)V_9-V_0]+(P_9-P_0)A_9=${N(e.ma, 2)}[${N(1 + e.f, 4)}\\cdot ${K(e.n9.V9)}-${K(s.V0)}]+${N((e.n9.P9 - s.P0) * e.n9.A9(e.ma * (1 + e.f)), 0)}=${N(e.Fcore / 1e3, 2)}\\ \\mathrm{kN}`,
      e.a ? `F_{sec}=\\alpha\\dot m_a(V_{19}-V_0)+(P_{19}-P_0)A_{19}=${N(e.Fsec / 1e3, 2)}\\ \\mathrm{kN}` : ''].filter(Boolean) });
    if (e.p) r.push({ t: 'Propeller', m: e.p.lin !== undefined ? [`F_{lin}=\\frac{10\\,\\eta_{p,\\max}\\dot W_p}{a_0}=${N(e.p.lin / 1e3, 1)}\\ \\mathrm{kN},\\quad FM=${N(e.p.FM, 2)}`, e.p.disc ? `F_p=(2\\rho_0A_D)^{1/3}(0.75\\,\\dot W_p)^{2/3}=${N(e.p.F / 1e3, 1)}\\ \\mathrm{kN}` : `F_p=F_{lin}`]
      : [`\\eta_{prop}=${N(e.p.eta, 3)},\\quad F_p=\\frac{\\eta_{prop}\\dot W_p}{V_0}=\\frac{${N(e.p.eta, 3)}\\cdot ${N(e.Wp / 1e3, 0)}\\cdot10^3}{${K(s.V0)}}=${N(e.p.F / 1e3, 2)}\\ \\mathrm{kN}`, `v_p=\\tfrac12\\left(V_0+\\sqrt{V_0^2+2F_p/(\\rho_0A_D)}\\right)=${K(e.p.vp)}\\ \\mathrm{m/s},\\quad \\beta=${N(e.beta, 1)},\\quad \\eta_L=${N(e.p.etaL, 3)}`],
      say: e.p.lin !== undefined ? (e.p.disc ? 'The simple formula gives $FM>1$, which is impossible, so $FM=0.75$ is used.' : 'The figure of merit is possible.') : e.p.etaL > 1 ? '$\\eta_L>1$ is impossible: this disc is too small for so much power at this speed.' : '', tone: e.p.bad ? 'bad' : '' });
    r.push({ t: 'Result', m: [`F=${N(e.F / 1e3, 2)}\\ \\mathrm{kN},\\quad \\mathrm{TSFC}=\\frac{f\\dot m_a}{F}=${N(e.TSFC * 1e6, 2)}\\ \\mathrm{mg/(N\\,s)}`, t.out && !t.prop ? `\\mathrm{PSFC}=\\frac{f\\dot m_a}{\\dot W}=${N(e.PSFC * 3.6e9, 0)}\\ \\mathrm{g/(kW\\,h)}` : ''].filter(Boolean) });
    return r; };
  const speeds = e => { const t = Eng.T[e.type], two = t.fan && Math.abs(e.NF - e.NC) > 5e-4, n = t.two ? 'N_L' : 'N';   // K' keeps the power split, so fan and core give different speeds
    return [...(two ? [[`$${n}/${n}_D$, core estimate`.replace('N_L_D', 'N_{LD}'), e.NC * 100, '%'], [`$${n}/${n}_D$, fan estimate`.replace('N_L_D', 'N_{LD}'), e.NF * 100, '%']] : e.type === 'tp' ? [] : [[t.two ? '$N_L/N_{LD}$' : '$N/N_D$', e.NL * 100, '%']]), t.two && ['$N_H/N_{HD}$', e.NH * 100, '%']].filter(Boolean); };
  const results = (g, e, D) => { const t = Eng.T[e.type], x = (a, b) => D && b ? ` (${N(a / b * 100, 0)} %)` : '';
    g.out([['Thrust $F$' + x(e.F, D?.F), e.F / 1e3, 'kN'], ['TSFC' + x(e.TSFC, D?.TSFC), e.TSFC * 1e6, 'mg/(N s)'], t.out && ['Shaft power' + x(e.Wp, D?.Wp), e.Wp / 1e6, 'MW'], ['Core air $\\dot m_a$' + x(e.ma, D?.ma), e.ma, 'kg/s'], ...(D ? speeds(e) : []), ['$\\eta_T$', e.etaT * 100, '%'], e.s.V0 > 0 && !(t.out && !t.prop) && ['$\\eta_P$', e.etaP * 100, '%'], t.prop && ['Stream ratio $\\beta$', e.beta], e.a && ['Bypass ratio $\\alpha$', e.a]]); };

  const noProp = e => e.Wp <= 0 && Eng.T[e.type].out ? 'The low-pressure turbine gives less power than the fan and the compressor need, so nothing is left for the shaft. Lower $\\pi_{tL}$ or raise $T_{t4}$.'
    : e.p?.bad ? 'No propulsive solution: $\\eta_L>1$. At this speed the table of $\\eta_{prop}$ asks for more thrust than an ideal disc of this size can give. Use $M_0=0$ (formula with $FM$), a higher $M_0$ or less power.' : !(e.F > 0) ? 'The engine gives no net thrust here, so TSFC has no meaning. Raise $T_{t4}$.' : '';

  /* ---------- on-design, every engine ---------- */
  const EX1 = { eb: .99, hpr: 42.5e6, hot: HOT, pid: .98, pib: .9, ef: .85, eL: .83, eH: .8, etH: .8, etL: .81, em: .95, eg: .99, ep: .9, Ad: Math.PI * 3.93 ** 2 / 4 };
  const onDesign = v => { const d = v.set === 'ex1' ? { ...EX1 } : { ...Eng.base }; const nz = v.set === 'ex1' ? { kind: v.noz, en: .9, pi: .98, p58: .99 } : { kind: v.noz, pi: .98, p58: .99 };
    return Eng.on(v.type, { ...d, h: v.h, M: v.M, Tt4: v.Tt4, pH: v.pH, pL: v.pL, pf: v.pf, a: v.a, ptL: v.ptL, ma: v.ma, noz: nz, noz2: { ...nz, kind: 'conv' } }); };
  function onSteps(e) {
    const t = Eng.T[e.type], d = e.d, s = e.s, r = [], cp = '1004.5', cg = N(d.hot.cp, 0);
    r.push({ t: 'Flight and inlet', m: [`T_{t2}=T_0\\left(1+0.2M_0^2\\right)=${K(s.T0)}(1+0.2\\cdot ${N(s.M0, 2)}^2)=${K(e.Tt2)}\\ \\mathrm K`, `P_{t2}=\\pi_dP_0(T_{t0}/T_0)^{3.5}=${bar(e.Pt2)}\\ \\mathrm{bar},\\quad V_0=${K(s.V0)}\\ \\mathrm{m/s}`] });
    const comp = (name, i, o, Ti, To, Po, p, eta, sub) => r.push({ t: name, m: [`T_{t${o}}=T_{t${i}}\\left[1+\\frac{\\pi_{${sub}}^{k_c}-1}{\\eta_{${sub}}}\\right]=${K(Ti)}\\left[1+\\frac{${N(p, 3)}^{0.2857}-1}{${eta}}\\right]=${K(To)}\\ \\mathrm K`, `P_{t${o}}=\\pi_{${sub}}P_{t${i}}=${bar(Po)}\\ \\mathrm{bar}`] });
    if (t.fan) comp('Fan (all the air)', 2, 13, e.Tt2, e.Tt13, e.Pt13, e.pf, d.ef, 'f');
    if (t.lpc) comp('Low-pressure compressor', t.fan ? 13 : 2, 25, e.Tt13, e.Tt25, e.Pt25, e.pL, d.eL, 'LC');
    comp(t.lpc ? 'High-pressure compressor' : 'Compressor', t.lpc ? 25 : t.fan ? 13 : 2, 3, e.Tt25, e.Tt3, e.Pt3, e.pH, d.eH, t.lpc ? 'HC' : 'c');
    r.push({ t: 'Burner', m: [`f=\\frac{c_{pg}T_{t4}-c_{pc}T_{t3}}{\\eta_bh_{PR}-c_{pg}T_{t4}}=\\frac{${cg}\\cdot ${N(e.Tt4, 0)}-${cp}\\cdot ${K(e.Tt3)}}{${d.eb}\\cdot ${d.hpr / 1e6}\\cdot10^6-${cg}\\cdot ${N(e.Tt4, 0)}}=${N(e.f, 5)}`, `P_{t4}=\\pi_bP_{t3}=${bar(e.Pt4)}\\ \\mathrm{bar}`] });
    const turb = (name, i, o, Ti, To, Po, w, ws, tau, pi, eta, sub) => r.push({ t: name, m: [`w=${ws}=${N(w / 1e3, 1)}\\ \\mathrm{kJ/kg}`, `T_{t${o}}=T_{t${i}}-\\frac{w}{\\eta_m(1+f)c_{pg}}=${K(Ti)}-\\frac{${N(w, 0)}}{${d.em}\\cdot ${N(1 + e.f, 4)}\\cdot ${cg}}=${K(To)}\\ \\mathrm K`, `\\tau_{${sub}}=${N(tau)},\\quad \\pi_{${sub}}=\\left[1-\\frac{1-\\tau_{${sub}}}{${eta}}\\right]^{1/k_g}=${N(pi)},\\quad P_{t${o}}=${bar(Po)}\\ \\mathrm{bar}`] });
    const wH = `c_{pc}(T_{t3}-T_{t${t.lpc ? 25 : 2}})`, wF = '(1+\\alpha)c_{pc}(T_{t13}-T_{t2})', wL = `c_{pc}(T_{t25}-T_{t${t.fan ? 13 : 2}})`;
    if (t.two) { turb('High-pressure turbine: drives the ' + (t.lpc ? 'HPC' : 'compressor'), 4, 45, e.Tt4, e.Tt45, e.Pt45, e.wH, wH, e.ttH, e.ptH, d.etH, 'tH');
      if (t.out) r.push({ t: 'Low-pressure turbine: gives the shaft power', m: [`\\tau_{tL}=1-\\eta_{tL}(1-\\pi_{tL}^{k_g})=${N(e.ttL)},\\quad T_{t5}=\\tau_{tL}T_{t45}=${K(e.Tt5)}\\ \\mathrm K,\\quad P_{t5}=\\pi_{tL}P_{t45}=${bar(e.Pt5)}\\ \\mathrm{bar}`, `\\dot W_{${t.prop ? 'p' : ''}}=${t.prop ? '\\eta_g' : ''}\\dot m_a\\left[\\eta_m(1+f)c_{pg}(T_{t45}-T_{t5})${t.fan ? '-w_f' : ''}${t.lpc ? '-w_{LC}' : ''}\\right]=${N(e.Wp / 1e6, 3)}\\ \\mathrm{MW}`], say: 'There is no fixed load, so $\\pi_{tL}$ is given.', tone: e.Wp <= 0 ? 'bad' : '' });
      else turb('Low-pressure turbine: drives the ' + (t.fan ? 'fan and LPC' : 'LPC'), 45, 5, e.Tt45, e.Tt5, e.Pt5, e.wF + e.wL, t.fan ? wF + '+' + wL : wL, e.ttL, e.ptL, d.etL, 'tL'); }
    else turb('Turbine: drives ' + (t.fan ? 'fan and compressor' : 'the compressor'), 4, 5, e.Tt4, e.Tt5, e.Pt5, e.wF + e.wH, t.fan ? wF + '+c_{pc}(T_{t3}-T_{t13})' : wH, e.ttL, e.ptL, d.etL, 't');
    r.push(nozStep(e, e.n9, d.hot, e.Tt5, e.Pt5, 'Core nozzle', 9, s)); if (e.a) r.push(nozStep(e, e.n19, C, e.Tt13, e.Pt13, 'Bypass nozzle', 19, s));
    return [...r, ...perfSteps(e, s, d)];
  }
  const A = { twin: 'twin', tf2: 'twofan' };
  Lab.fig({ topic: 'cycle', id: 'ondesign', title: 'On-design solver for every engine', lead: 'Choose an engine and change the data. Every step is written out, with the formula first and then the numbers.',
    controls: [
      { id: 'type', label: 'Engine', value: 'tj', options: Object.entries(Eng.T).map(([k, t]) => [k, t.n]) },
      { id: 'set', label: 'Component data', value: 'typ', options: [['typ', 'Typical values'], ['ex1', 'Exercise 1 values']] },
      { id: 'noz', label: 'Core nozzle', value: 'conv', options: [['conv', 'Convergent'], ['cd', 'Convergent–divergent, matched']] },
      { id: 'h', label: 'Altitude', min: 0, max: 14, step: .5, value: 11, unit: 'km' }, { id: 'M', label: '$M_0$', min: 0, max: .85, step: .05, value: .8 },
      { id: 'Tt4', label: '$T_{t4}$', min: 1200, max: 1900, step: 20, value: 1600, unit: 'K' }, { id: 'ma', label: 'Core air $\\dot m_a$', min: 5, max: 70, step: 1, value: 24, unit: 'kg/s' },
      { id: 'pH', label: 'Compressor $\\pi_c$ or $\\pi_{HC}$', min: 3, max: 14, step: .2, value: 8 }, { id: 'pL', label: '$\\pi_{LC}$', min: 1.2, max: 5, step: .1, value: 2.4, when: v => Eng.T[v.type].lpc },
      { id: 'pf', label: 'Fan $\\pi_f$', min: 1.1, max: 1.9, step: .02, value: 1.4, when: v => Eng.T[v.type].fan }, { id: 'a', label: 'Bypass ratio $\\alpha$', min: .5, max: 8, step: .25, value: 4, when: v => Eng.T[v.type].fan },
      { id: 'ptL', label: '$\\pi_{tL}$ (given)', min: .1, max: .8, step: .01, value: .3, when: v => Eng.T[v.type].out }],
    presets: [['Turbojet', { type: 'tj', set: 'typ', pH: 10, h: 11, M: .8, Tt4: 1600, noz: 'cd', ma: 24 }], ['Turbofan of exercise 1A', { type: 'tf2', set: 'ex1', h: 10.98, M: .8, Tt4: 1600, pf: 1.32, pL: 5, pH: 30.6 / 6.6, a: 6, noz: 'conv', ma: 170 / 7 }], ['Open rotor of exercise 1A', { type: 'or', set: 'ex1', h: 10.98, M: .8, Tt4: 1600, pL: 5, pH: 30.6 / 6.6, ptL: .2554, noz: 'conv', ma: 170 / 7 }], ['Propfan', { type: 'pf', set: 'typ', h: 11, M: .75, Tt4: 1600, pf: 1.3, a: 3, pL: 2, pH: 8, ptL: .25, noz: 'conv', ma: 24 }]],
    ask: [{ q: 'A turbofan becomes an open rotor. The compressors, $T_{t4}$ and core air stay the same. What happens to $T_{t3}$?', options: ['It falls', 'It stays the same', 'It rises'], answer: 0, why: 'The fan is gone, so the core compressors start from $T_{t2}$ and not from $T_{t13}$.' },
      { q: 'In a two-spool turbofan, $\\alpha$ increases. Which turbine must give more work?', options: ['HPT', 'LPT', 'Both'], answer: 1, why: 'The fan is on the low-pressure shaft. The HPT only drives the HPC.' }],
    draw(v, g) { const e = onDesign(v);
      if (!e.ok || !isNum(e.F)) return g.say(e.Tt3 >= e.Tt4 ? 'The compressor exit is hotter than $T_{t4}$, so no fuel can be burnt. Lower the pressure ratio.' : 'The turbine cannot give this much work: the pressure after it would be zero. Lower $\\alpha$, $\\pi_f$ or $\\pi_c$, or raise $T_{t4}$.', 'bad');
      const no = noProp(e); if (no) { sketch(g, e); g.say(no, 'bad'); return g.steps(onSteps(e).slice(0, e.Wp <= 0 ? -3 : -1)); }
      sketch(g, e); results(g, e);
      const sweep = f => { const p = []; for (let T = 1200; T <= 1900; T += 20) { const x = onDesign({ ...v, Tt4: T }); p.push([T, x.ok && !noProp(x) ? f(x) : NaN]); } return p; }, ax = { min: 1200, max: 1900, label: 'Turbine inlet temperature Tt4 [K]', short: 'Tt4' };
      const top = (p, k) => Math.max(...p.map(q => q[1]).filter(isNum), 1e-9) * k, a = sweep(x => x.F / x.ma), b = sweep(x => x.TSFC * 1e6);
      if (top(b, 1) < 200) { g.plot({ title: 'Thrust per kg/s of core air [N s/kg]', x: ax, y: { min: 0, max: top(a, 1.1) }, lines: [{ pts: a }], dots: [{ x: v.Tt4, y: e.F / e.ma }] }); g.plot({ title: 'TSFC [mg/(N s)]', x: ax, y: { min: 0, max: top(b, 1.1) }, lines: [{ pts: b, c: 1 }], dots: [{ x: v.Tt4, y: e.TSFC * 1e6, c: 1 }] }); }
      g.steps(onSteps(e)); } });

  /* ---------- areas ---------- */
  Lab.fig({ topic: 'sizing', id: 'mfp', title: 'Mass flow parameter: which area does this flow need?', lead: 'Same flow, $T_t$ and $P_t$. Only the Mach number of the section changes.',
    controls: [{ id: 'M', label: 'Mach number of the section', min: .1, max: 2.4, step: .02, value: .5, play: 7 }, { id: 'gas', label: 'Gas', value: 'c', options: [['c', 'Cold, γ = 1.40'], ['h', 'Hot, γ = 1.30']] }, { id: 'm', label: '$\\dot m$', min: 5, max: 150, step: 5, value: 25, unit: 'kg/s' }, { id: 'T', label: '$T_t$', min: 220, max: 1800, step: 10, value: 290, unit: 'K' }, { id: 'P', label: '$P_t$', min: .2, max: 30, step: .1, value: 1, unit: 'bar' }],
    presets: [['Turbine inlet of the worked example', { M: 1, gas: 'h', m: 25.75, T: 1500, P: 6 }], ['Compressor face', { M: .5, gas: 'c', m: 25, T: 290, P: 1 }]],
    ask: [{ q: 'The flow goes from $M=0.5$ to $M=1$ with the same $T_t$ and $P_t$. The area must…', options: ['grow', 'stay', 'shrink'], answer: 2, why: '$G(M)$ is largest at $M=1$, so the area is smallest there. That is the throat.', set: { M: 1 } }],
    draw(v, g) { const q = v.gas === 'c' ? C : HOT, G = Eng.G(v.M, q), G1 = Eng.G(1, q), f = M => v.m * Math.sqrt(q.R * v.T) / (v.P * 1e5 * Eng.G(M, q)), o = v.M < 1 ? Eng.sup(G, q) : Eng.sub(G, q);
      g.plot({ title: 'G(M)', x: { min: 0, max: 2.5, label: 'Mach number M', short: 'M' }, y: { min: 0, max: .8 }, lines: [{ label: 'cold', f: M => Eng.G(M, C), at: 2.1, dy: -10 }, { label: 'hot', f: M => Eng.G(M, HOT), c: 1, at: 1.9, dy: 22, anchor: 'end' }], v: [{ x: 1 }], h: [{ y: G }], dots: [{ x: v.M, y: G, c: v.gas === 'c' ? 0 : 1 }, ...(Math.abs(v.M - 1) > .03 && o < 2.5 ? [{ x: o, y: G, r: 4, c: v.gas === 'c' ? 0 : 1 }] : [])] });
      const A0 = f(v.M), As = f(1), R = 74, r = R * Math.min(1, Math.sqrt(As / A0) ), k = R, rr = k * Math.sqrt(Math.min(1, A0 / (As * 5.9)));
      g.svg(340, 200, `<circle class="f0 area" cx="170" cy="96" r="${rr}"/><circle class="axis" fill="none" cx="170" cy="96" r="${rr}"/><circle class="ref" cx="170" cy="96" r="${k * Math.sqrt(1 / 5.9)}"/><text class="mid" x="170" y="190" text-anchor="middle">solid: this section · dashed: throat (M = 1)</text>`, { title: 'Section to scale' });
      g.out([['$G(M)$', G], ['Area $A$', A0, 'm²'], ['$A/A^*$', G1 / G], ['Other Mach with the same area', Math.abs(v.M - 1) < .001 ? 'none' : N(o, 3)]]);
      g.steps([{ t: 'Area', m: [`A=\\frac{\\dot m\\sqrt{R\\,T_t}}{P_t\\,G(M)}=\\frac{${N(v.m, 2)}\\sqrt{${N(q.R, 1)}\\cdot ${N(v.T, 0)}}}{${N(v.P, 2)}\\cdot10^5\\cdot ${N(G)}}=${N(A0, 5)}\\ \\mathrm{m^2}`] }]); } });

  /* ---------- operating line ---------- */
  Lab.fig({ topic: 'maps', id: 'opline', title: 'The operating line of a gas generator', lead: 'Move the throttle. The point follows one line while the turbine stays locked. Opening the nozzle throat moves the whole line.',
    controls: [{ id: 'r', label: '$r=\\frac{T_{t4}/T_{t2}}{(T_{t4}/T_{t2})_D}$', min: .5, max: 1.15, step: .01, value: .85, play: 6 }, { id: 'a8', label: 'Throat area $A_8/A_{8D}$', min: .9, max: 1.2, step: .01, value: 1 }, { id: 'p', label: 'Design $\\pi_{cD}$', min: 6, max: 24, step: 1, value: 12 }],
    ask: [{ q: 'You open the nozzle throat at the same $T_{t4}$. The operating line moves…', options: ['towards surge', 'away from surge', 'not at all'], answer: 1, why: 'The turbine expands more and gives more work: $b>1$. For the same $\\pi_c$ the flow is larger, so the point moves right.', set: { a8: 1.15 } }],
    draw(v, g) { const tD = .86, e = .9, pD = Eng.piT(tD, e, HOT), QD = Math.sqrt(tD) / pD, [t] = Eng.match(QD * v.a8, e, HOT, tD), b = (1 - t) / (1 - tD), k = C.k, S = v.p ** k - 1;
      const pc = (r, bb) => (1 + S * r * bb) ** 3.5, m = (r, bb) => pc(r, bb) / v.p / Math.sqrt(r), line = bb => Array.from({ length: 60 }, (_, i) => { const r = .35 + i * .0155; return [100 * m(r, bb), pc(r, bb)]; }), P = pc(v.r, b), top = Math.max(pc(1.25, 1.1), P * 1.05), xm = Math.max(140, Math.ceil(m(v.r, b) * 5.4) * 20);
      const ray = Array.from({ length: 30 }, (_, i) => { const p = 1 + i * (top - 1) / 29; return [100 * p / v.p / Math.sqrt(v.r), p]; }), surge = line(1).map(([x, y]) => [x * .86, 1 + (y - 1) * 1.1]);
      g.plot({ title: 'Compressor map (surge line is only indicative)', x: { min: 0, max: xm, label: 'Corrected flow, % of design', short: 'flow %' }, y: { min: 0, max: Math.ceil(top / 5) * 5, short: 'πc' }, lines: [{ label: 'locked turbine', pts: line(1), at: 45, dx: 10, dy: 18 }, ...(Math.abs(v.a8 - 1) > .004 ? [{ label: 'this throat area', pts: line(b), dash: 1 }] : []), { label: 'constant Tt4/Tt2', pts: ray, c: 2 }, { label: 'surge', pts: surge, c: 4, dash: 1, at: 50, dx: -8, dy: -8, anchor: 'end' }], dots: [{ x: 100, y: v.p, label: 'D', c: 0, r: 4, dy: -10 }, { x: 100 * m(v.r, b), y: P }] });
      g.out([['$\\pi_c$', P], ['Corrected flow', 100 * m(v.r, b), '%'], ['Corrected speed $N_c$', 100 * Math.sqrt(v.r * b), '%'], ['$\\tau_t$ (design 0.86)', t, '', Math.abs(b - 1) > .002 ? 'bad' : 'ok'], ['$b$', b]]);
      g.steps([{ t: 'Compressor from the shaft balance', m: [`\\pi_c=\\left[1+(\\pi_{cD}^{k_c}-1)\\,r\\,b\\right]^{1/k_c}=\\left[1+(${v.p}^{0.2857}-1)\\cdot ${N(v.r, 2)}\\cdot ${N(b, 3)}\\right]^{3.5}=${N(P, 3)}`] }, { t: 'Flow from the choked station 4', m: [`\\frac{\\dot m_{c2}}{\\dot m_{c2D}}=\\frac{\\pi_c/\\pi_{cD}}{\\sqrt r}=\\frac{${N(P / v.p, 4)}}{\\sqrt{${N(v.r, 2)}}}=${N(m(v.r, b), 4)}`] }]); } });

  /* ---------- theta break ---------- */
  Lab.fig({ topic: 'control', id: 'theta', title: 'Theta break: which limit acts?', lead: 'Full throttle. Change the flight and see whether pressure ratio or temperature is the limit.',
    controls: [{ id: 'h', label: 'Altitude', min: 0, max: 16, step: .5, value: 0, unit: 'km' }, { id: 'M', label: '$M_0$', min: 0, max: 2, step: .05, value: 0, play: 6 }, { id: 'dT', label: 'Hot day', min: 0, max: 40, step: 5, value: 0, unit: 'K' }, { id: 'TR', label: 'Throttle ratio $TR$', min: 1, max: 1.3, step: .01, value: 1.1 }, { id: 'Tm', label: '$T_{t4,\\max}$', min: 1500, max: 2100, step: 20, value: 1980, unit: 'K' }],
    presets: [['Take-off', { h: 0, M: 0, dT: 0 }], ['Hot take-off', { h: 0, M: 0, dT: 35 }], ['Cruise', { h: 11, M: .8, dT: 0 }], ['Supersonic cruise', { h: 16, M: 2, dT: 0 }]],
    ask: [{ q: 'With $TR=1.1$ at 11 km and $M_0=0.8$, which limit acts?', options: ['$\\pi_{c,\\max}$', '$T_{t4,\\max}$'], answer: 0, why: '$\\theta_0=0.85$ is below 1.1: the air is cold and the compressor reaches its limit first.', set: { h: 11, M: .8, dT: 0, TR: 1.1 } }],
    draw(v, g) { const a = Eng.isa(v.h), T0 = a.T + v.dT, H = Eng.H(v.M, C), th = T0 / 288.15 * H, br = v.TR, hot = th > br, pm = 20, S = pm ** C.k - 1, T4 = t => Math.min(v.Tm, t * v.Tm / br), pc = t => t <= br ? pm : (1 + S * br / t) ** 3.5, tc = 1 + S / .85, x = { min: .6, max: Math.max(1.8, Math.ceil(th * 10 + .5) / 10), label: 'θ0', short: 'θ0' };
      const F = t => { const p = pc(t); return p / pm; };
      g.plot({ title: 'Compressor pressure ratio (limit 20)', x, y: { min: 0, max: 24 }, lines: [{ f: pc, label: 'πc' }], v: [{ x: br, label: 'break' }], dots: [{ x: th, y: pc(th) }] });
      g.plot({ title: 'Turbine inlet temperature $T_{t4}$ [K]', x, y: { min: 800, max: 2200 }, lines: [{ f: T4, c: 1, label: 'Tt4' }], v: [{ x: br, label: 'break' }], dots: [{ x: th, y: T4(th), c: 1 }] });
      g.say(hot ? '<b>Temperature limit.</b> $T_{t4}=T_{t4,\\max}$. The pressure ratio, corrected speed and corrected flow fall.' : Math.abs(th - br) < 1e-9 ? '<b>Theta break.</b> Both limits act at the same time.' : '<b>Pressure-ratio limit.</b> $\\pi_c$, $N_c$ and corrected flow are at their maximum, and $T_{t4}$ is below its limit.', hot ? 'bad' : 'ok');
      const Mb = 5 * (br * 288.15 / T0 - 1);
      g.steps([{ t: 'Where are we?', m: [`\\theta_0=\\frac{T_0}{T_{ref}}\\left(1+0.2M_0^2\\right)=\\frac{${N(T0, 2)}}{288.15}(1+0.2\\cdot ${N(v.M, 2)}^2)=${N(th)}\\quad ${hot ? '>' : '\\le'}\\quad\\theta_{br}=TR=${N(br, 2)}`] },
        { t: 'Temperature', m: [`T_{t4}=\\min\\left(T_{t4,\\max},\\ \\frac{\\theta_0}{TR}T_{t4,\\max}\\right)=${N(T4(th), 0)}\\ \\mathrm K`] }, { t: 'Compressor exit', m: [hot ? `\\frac{T_{t3}}{T_{ref}}=\\theta_0+TR(\\tau_{c,\\max}-1)=${N(th + br * (tc - 1), 3)}` : `\\frac{T_{t3}}{T_{ref}}=\\theta_0\\,\\tau_{c,\\max}=${N(th * tc, 3)}`] },
        { t: 'Mach number of the break at this altitude', m: Mb >= 0 ? [`M_{0,br}=\\sqrt{5\\left(\\frac{\\theta_{br}T_{ref}}{T_0}-1\\right)}=${N(Math.sqrt(Mb), 3)}`] : [], say: Mb < 0 ? 'The air is so hot that the temperature limit already acts at rest.' : '' }]); } });

  /* ---------- nozzle ---------- */
  Lab.fig({ topic: 'nozzle', id: 'nozzle', title: 'Which nozzle case is it?', lead: 'Lower the pressure slowly and watch when the throat stops being choked.',
    controls: [{ id: 'kind', label: 'Nozzle', value: 'conv', options: [['conv', 'Convergent'], ['cd', 'Conv.–div., matched exit'], ['area', 'Conv.–div., fixed exit']] }, { id: 'z', label: '$P_{t5}/P_0$ (bypass: $P_{t13}/P_0$)', min: 1.05, max: 9, step: .05, value: 3, play: 8 }, { id: 'MD', label: 'Design $M_{9D}$ (bypass: 19)', min: 1.2, max: 2.3, step: .05, value: 1.8, when: v => v.kind !== 'conv' }, { id: 'a9', label: '$A_9/A_{9D}$ (bypass: 19)', min: .7, max: 1.2, step: .01, value: 1, when: v => v.kind === 'area' }, { id: 'gas', label: 'Gas', value: 'h', options: [['h', 'Hot (core)'], ['c', 'Cold (bypass)']] }],
    presets: [['Choked convergent', { kind: 'conv', z: 3 }], ['Unchoked', { kind: 'conv', z: 1.6 }], ['Matched exit', { kind: 'cd', z: 6 }], ['Matched exit closes', { kind: 'cd', z: 1.6 }], ['Overexpanded', { kind: 'area', z: 3, a9: 1, MD: 1.8 }]],
    ask: [{ q: 'A convergent nozzle has $P_{t9}/P_0=1.85$. Hot gas. Choked?', options: ['Yes', 'No'], answer: 0, why: 'The limit is 1.832 for $\\gamma=1.30$. With cold gas it is 1.893 and the answer would be no.', set: { kind: 'conv', z: 1.85 / .98, gas: 'h' } }, { q: 'A fixed convergent–divergent nozzle has a total pressure ratio of 1.5. Can the throat be choked?', options: ['Yes', 'No'], answer: 0, why: 'Its limit is $P_{t9}/P_0=H(M_{sub})^{1/k}$, much lower than 1.83, because the divergent part recovers pressure.', set: { kind: 'area', z: 1.5, a9: 1, MD: 1.8 } }],
    draw(v, g) { const q = v.gas === 'h' ? HOT : C, P0 = 3e4, Pt = v.z * P0, Tt = v.gas === 'h' ? 1100 : 300, n = { kind: v.kind, pi: .98, p58: .99, a9: v.a9, a98D: Eng.G(1, q) / Eng.G(v.MD, q) * .99 / .98 }, o = Eng.noz(q, Tt, Pt, P0, n), a98 = v.kind === 'conv' || o.retract ? 1 : v.kind === 'cd' ? Eng.G(1, q) / Eng.G(o.M9, q) * .99 / .98 : v.a9 * n.a98D;
      const tg = v.gas === 'h' ? ['8', '9', 'Pt5'] : ['18', '19', 'Pt13'];
      if (o.bad) return g.say(`Incompatible area and losses: with $A_{${tg[1]}}/A_{${tg[0]}}=${N(v.a9 * n.a98D, 3)}$ and these pressure losses the exit would need $G>G(1)$, which does not exist. Change $A_{${tg[1]}}/A_{${tg[1]}D}$.`, 'bad');
      const h5 = 56, h8 = 30, h9 = Math.min(74, h8 * a98), x8 = v.kind === 'conv' ? 250 : 200, x9 = 330, Y = 84, under = o.P9 > P0 * 1.01, over = o.P9 < P0 * .99, e = under ? 14 : over ? -10 : 0;
      const w = s => v.kind === 'conv' ? `M20 ${Y + s * h5}H120C180 ${Y + s * h5} 200 ${Y + s * h8} ${x8} ${Y + s * h8}` : `M20 ${Y + s * h5}H100C140 ${Y + s * h5} 170 ${Y + s * h8} ${x8} ${Y + s * h8}L${x9} ${Y + s * h9}`, xe = v.kind === 'conv' ? x8 : x9, he = v.kind === 'conv' ? h8 : h9;
      g.svg(460, 200, `<path class="line c0" d="${w(-1)}"/><path class="line c0" d="${w(1)}"/><path class="line c1" d="M${xe} ${Y - he}Q${xe + 50} ${Y - he - e} 452 ${Y - he - e * 1.2}M${xe} ${Y + he}Q${xe + 50} ${Y + he + e} 452 ${Y + he + e * 1.2}"/><line class="${o.choked ? 'live' : 'ref'}" x1="${x8}" x2="${x8}" y1="${Y - h8}" y2="${Y + h8}"/><text x="24" y="${Y + 4}">${tg[2]}</text><text class="lab" x="${x8 - 8}" y="${Y + 5}" text-anchor="end">M${v.kind === 'conv' ? tg[1] : tg[0]} = ${N(o.M8, 2)}</text>${v.kind === 'conv' ? '' : `<text class="lab" x="${x9 + 12}" y="${Y + 5}">M${tg[1]} = ${N(o.M9, 2)}</text>`}<text class="mid" x="230" y="190" text-anchor="middle">${under ? `jet still expands outside (P${tg[1]} > P0)` : over ? `overexpanded: P${tg[1]} is below P0` : `P${tg[1]} equals P0`}</text>`, { title: 'The nozzle' });
      const F = z => { const y = Eng.noz(q, Tt, z * P0, P0, n); return y.M8; };
      g.plot({ title: `Throat Mach number $M_{${tg[0]}}$`, x: { min: 1, max: 9, label: tg[2] + '/P0', short: tg[2] + '/P0' }, y: { min: 0, max: 1.2 }, lines: [{ f: z => z < 1.04 ? NaN : F(z) }], dots: [{ x: v.z, y: o.M8 }] });
      g.say((v.gas === 'c' ? (o.choked ? '<b>Throat choked.</b> $G(M_{18})$ is at its maximum: use it in the equation of $\\alpha$.' : '<b>Throat not choked.</b> $G(M_{18})$ falls, so the bypass takes less air: use it in the equation of $\\alpha$.')
        : o.choked ? '<b>Throat choked.</b> The turbine before it keeps its design ratios (if it was choked at design with the same area).' : '<b>Throat not choked.</b> $G(M_8)$ falls, so the last turbine changes: find new $\\tau_t$ and $\\pi_t$.')
        + (o.shock ? ' <b>Too much overexpansion:</b> a real nozzle has shocks inside, outside this model.' : ''), o.choked && !o.shock ? 'ok' : 'bad');
      g.out([[`$P_{${tg[1]}}/P_0$`, o.P9 / P0], [`$V_{${tg[1]}}$`, o.V9, 'm/s'], [`$A_{${tg[1]}}/A_{${tg[0]}}$`, a98], [`$G(M_{${tg[0]}})/G(1)$`, Eng.G(o.M8, q) / Eng.G(1, q)]]);
      g.steps([nozStep({}, o, q, Tt, Pt, 'Test', +tg[1], { P0 })]); } });

  /* ---------- off-design ---------- */
  const h2 = Eng.gas(1.3, 287 * 1.3 / .3), W = { hot: h2, hpr: 43e6, eb: .99, pib: .96, ef: .9, eL: .85, eH: .85, etH: .9, etL: .9, em: .99, eg: .98, ep: .86, Ad: 12, pid: 1 }, P = Eng.piC;
  const cruise = { Tt2: 250, Pt2: 50e3, P0: 35e3, V0: 235, T0: 222.51, M0: .7859 }, FL = { same: ['Same as design', null], toff: ['Take-off, at rest', { Tt2: 288.15, Pt2: 101325, P0: 101325, V0: 0, T0: 288.15, M0: 0 }], climb: ['Climb, 5 km, $M_0$ 0.5', (() => { const s = Eng.flight(5, .5, { pid: 1 }); return s; })()] };
  const des = {
    tj: { s: { Tt2: 250, Pt2: 40e3, P0: 26e3, V0: 250, T0: 219, M0: .84 }, pH: 10, ma: 24 }, twin: { pL: P(1.4, .85), pH: P(1.8, .85) },
    tf1: { a: 6, pf: P(1.15, .9), pH: 26 / P(1.15, .9), eH: ((26 / P(1.15, .9)) ** C.k - 1) / (2.8 / 1.15 - 1) }, tf2: { a: 4, pf: P(1.14, .9), pL: P(1.184210526, .85), pH: P(1.75, .85) },
    tp: { pL: 1, pH: P(2.4, .85), ptL: .499625, Wp: 3.96e6 }, or: { pL: P(1.6, .85), pH: P(1.7, .85), ptL: .137547, s: { ...cruise, P0: 52160 }, Wp: 7.56e6 }, pf: { a: 2, pf: P(1.14, .9), pL: P(1.184210526, .85), pH: P(1.75, .85), ptL: .25 } };
  const offline = (type, kind) => { const z = { kind, pi: .98, p58: .99 }, { Wp, ...q } = des[type], D = Eng.on(type, { ...W, s: cruise, Tt4: 1600, ma: 18, noz: z, noz2: { ...z, kind: Eng.T[type].out ? 'conv' : kind }, ...q }); if (Wp) D.Wp = Wp; return D; };
  function offSteps(D, e, v) {
    const t = Eng.T[D.type], one = !t.two, r = [], b = one ? 'b' : 'b_L', PS = v.split === 'P', s = e.s, tq = one ? 't' : 'tL';
    r.push({ t: 'Throttle ratio', m: [`r=\\frac{T_{t4}/T_{t2}}{(T_{t4}/T_{t2})_D}=\\frac{${N(e.Tt4, 0)}/${K(e.Tt2)}}{${N(D.Tt4, 0)}/${K(D.Tt2)}}=${N(e.r)}`], say: e.byFan ? '' : e.i ? `Turbine from the last pass: $${b}=${N(e.b)}$.` : `First pass: the turbine is at design, $${b}=1$.` });
    if (t.fan) r.push({ t: 'Fan', m: [`\\tau_f=${N(e.tf)},\\quad \\pi_f=\\left[1+\\eta_f(\\tau_f-1)\\right]^{1/k_c}=${N(e.pf)},\\quad T_{t13}=\\tau_fT_{t2}=${K(e.Tt13)}\\ \\mathrm K`], say: e.byFan ? 'Value found by trial.' : e.i ? 'Value from the last pass.' : 'First guess: design values of $\\tau_f$ and $\\alpha$.' });
    if (one && !t.fan) r.push({ t: 'Compressor', m: [`\\tau_c=1+(\\tau_{cD}-1)\\,r\\,b=1+${N(D.tH - 1)}\\cdot ${N(e.r)}\\cdot ${N(e.b)}=${N(e.tH)}`, `\\pi_c=\\left[1+\\eta_c(\\tau_c-1)\\right]^{1/k_c}=${N(e.pH, 3)},\\quad T_{t3}=${K(e.Tt3)}\\ \\mathrm K`] });
    else if (one) r.push({ t: PS ? 'Core compression, constant power split' : 'Compressor, constant ratio K', m: PS ? [`\\tau_O=1+(\\tau_{OD}-1)\\,r\\,b=1+${N(D.tO - 1)}\\cdot ${N(e.r)}\\cdot ${N(e.b)}=${N(e.tO)}`, `\\Pi=\\left[1+(\\Pi_D^{k_c}-1)\\,r\\,b\\right]^{1/k_c}=${N(e.OPR, 3)}`] : [`K=\\left[\\frac{\\tau_O-\\tau_f}{\\tau_f-1}\\right]_D=${N(e.K, 3)},\\quad \\tau_O=\\tau_f+K(\\tau_f-1)=${N(e.tO)}`, `\\Pi=\\pi_f\\left[1+\\eta_c\\left(\\tfrac{\\tau_O}{\\tau_f}-1\\right)\\right]^{1/k_c}=${N(e.OPR, 3)}`] });
    else {
      if (t.lpc && !(D.type === 'tp')) r.push({ t: 'Low-pressure compressor', m: [!t.fan ? `\\tau_{LC}=1+(\\tau_{LC,D}-1)\\,r\\,b_L=1+${N(D.tL - 1)}\\cdot ${N(e.r)}\\cdot ${N(e.b)}=${N(e.tL)}` : PS ? `\\tau_f\\tau_{LC}=1+\\left[(\\tau_f\\tau_{LC})_D-1\\right]r\\,b_L=${N(e.tf * e.tL)}\\ \\rightarrow\\ \\tau_{LC}=${N(e.tL)}` : `K=\\left[\\frac{\\tau_f(\\tau_{LC}-1)}{\\tau_f-1}\\right]_D=${N(e.K, 3)},\\quad \\tau_{LC}=1+K\\frac{\\tau_f-1}{\\tau_f}=${N(e.tL)}`, `T_{t25}=\\tau_{LC}T_{t${t.fan ? 13 : 2}}=${K(e.Tt25)}\\ \\mathrm K,\\quad \\pi_{LC}=${N(e.pL)}`] });
      r.push({ t: D.type === 'tp' ? 'Compressor (HPT is locked)' : 'High-pressure compressor (HPT is locked)', m: D.type === 'tp' ? [`\\tau_c=1+(\\tau_{cD}-1)\\,r=1+${N(D.tH - 1)}\\cdot ${N(e.r)}=${N(e.tH)},\\quad \\pi_c=${N(e.pH, 3)}`, `T_{t3}=${K(e.Tt3)}\\ \\mathrm K`] : [`r_H=\\frac{T_{t4}/T_{t25}}{(T_{t4}/T_{t25})_D}=\\frac{${N(e.Tt4, 0)}/${K(e.Tt25)}}{${N(D.Tt4, 0)}/${K(D.Tt25)}}=${N(e.rH)}`, `\\tau_{HC}=1+(\\tau_{HC,D}-1)r_H=${N(e.tH)},\\quad \\pi_{HC}=${N(e.pH, 3)},\\quad T_{t3}=${K(e.Tt3)}\\ \\mathrm K,\\quad \\Pi=${N(e.OPR, 3)}`] });
    }
    r.push({ t: 'Burner and turbines', m: [`f=${N(e.f, 5)},\\quad T_{t5}=T_{t4}\\,${one ? '\\tau_t' : '\\tau_{tH}\\tau_{tL}'}=${K(e.Tt5)}\\ \\mathrm K`, `P_{t5}=P_{t2}\\,${one && !t.fan ? '\\pi_c' : '\\Pi'}\\,\\pi_b\\,${one ? '\\pi_t' : '\\pi_{tH}\\pi_{tL}'}=${bar(e.Pt5)}\\ \\mathrm{bar}`] });
    r.push(nozStep(e, e.n9, D.d.hot, e.Tt5, e.Pt5, 'Core nozzle: is the throat choked?', 9, s)); if (t.fan) r.push(nozStep(e, e.n19, C, e.Tt13, e.Pt13, 'Bypass nozzle', 19, s));
    if (t.fan) r.push({ t: 'New bypass ratio and fan', m: [`\\alpha=\\alpha_D\\frac{\\pi_f/\\pi_{fD}}{\\Pi/\\Pi_D}\\sqrt{\\frac{T_{t4}/T_{t13}}{(T_{t4}/T_{t13})_D}}\\frac{G(M_{18})}{G(M_{18D})}=${N(e.aN)}`, PS ? `\\tau_f=1+K'\\,\\frac{${one ? '\\tau_O' : '\\tau_f\\tau_{LC}'}-1}{\\alpha}=1+${N(e.Kp)}\\cdot\\frac{${N((one ? e.tO : e.tf * e.tL) - 1)}}{${N(e.aN)}}=${N(e.tfN)}` : `\\tau_f=1+(\\tau_{fD}-1)\\,r\\,${b}\\,\\frac{1+\\alpha_D+K}{1+\\alpha+K}=${N(e.tfN)}`], say: e.done ? '' : PS || e.w < 1 ? `Next pass: $\\tau_f+\\lambda(\\tau_{f,new}-\\tau_f)$ with $\\lambda=${N(PS ? e.w / 2 : e.w, 3)}$, that is ${N(e.tf + (PS ? .5 : 1) * e.w * (e.tfN - e.tf))}. The full step ${PS ? 'oscillates' : 'diverges'}.` : 'The next pass uses these values.' });
    const mv = Math.max(e.dt, e.df), end = e.done ? ' <b>Nothing changes any more: converged.</b>' : mv < 1e-4 ? ` Largest change of $\\tau$: ${mv.toExponential(0)}. By hand you can stop here.` : ` Largest change of $\\tau$: ${N(mv, 4)}, so another pass is needed.`;
    if (e.n9.z <= 1) r.push({ t: 'Last turbine: numerical retry', say: `No value of $Q$ can be calculated from this pass. The next pass only takes a smaller expansion ($\\tau_{${tq}}$ closer to 1).`, tone: 'bad' });
    else if (e.byFan) r.push({ t: 'Throat 8 closes the problem', m: [`b=\\frac{(\\tau_f-1)(1+\\alpha+K)}{(\\tau_{fD}-1)\\,r\\,(1+\\alpha_D+K)}=${N(e.b)}\\ \\rightarrow\\ \\tau_{${tq}}=${N(e.ttL)},\\quad \\pi_{${tq}}=${N(e.ptL)}`, `\\frac{Q}{Q_D}=\\frac{\\sqrt{\\tau_{${tq}}}/\\pi_{${tq}}}{Q_D}=${N(e.Q)}=\\frac{G(M_8)}{G(M_{8D})}`], say: 'Both sides are equal, so this $\\tau_f$ is the solution.', tone: 'ok' });
    else r.push(Math.abs(e.Q - 1) < 1e-9 ? { t: 'Last turbine', say: `$M_8=${N(e.n9.M8, 2)}$ and the throat area are as at design, so $\\tau_{${tq}}$ and $\\pi_{${tq}}$ do not change.${end}`, tone: 'ok' } : { t: 'Last turbine must change', m: [`\\frac{Q}{Q_D}=\\frac{A_8\\,G(M_8)}{A_{8D}\\,G(M_{8D})}=${N(e.Q)}\\ \\rightarrow\\ \\tau_{${tq}}=${N(e.ttN)},\\quad \\pi_{${tq}}=${N(e.ptN)}`], say: `$M_8=${N(e.n9.M8, 3)}$, at design ${N(D.n9.M8, 3)}. ` + (e.done ? '' : e.w < 1 ? `Go back to the compressors, but move only ${N(e.w * 100, 0)} % of the way: the full step diverges here.` : 'Go back to the compressors with the new turbine.') + end, tone: 'bad' });
    return r;
  }
  function offFig(o) {
    const t = Eng.T[o.type], kinds = t.out ? [['conv', 'Convergent']] : [['cd', 'Conv.–div., matched exit'], ['area', 'Conv.–div., fixed exit'], ['conv', 'Convergent']];
    const D0 = Object.fromEntries(['cd', 'conv'].map(k => [k, offline(o.type, k)]));
    const solve = v => { const D = D0[v.noz === 'conv' || t.out ? 'conv' : 'cd'], s = FL[v.fl][1] || (o.type === 'or' ? cruise : D.s); return Eng.off(D, s, { Tt4: v.Tt4, split: v.split, a8: v.a8, noz: { kind: v.noz === 'area' ? 'area' : D.d.noz.kind, a9: 1 } }); };
    Lab.fig({ topic: o.topic, id: o.id, title: o.title, lead: o.lead, after: o.after,
      controls: [{ id: 'Tt4', label: '$T_{t4}$ (design 1600 K)', min: 900, max: 1800, step: 4, value: o.Tt4 || 1440, unit: 'K' }, { id: 'fl', label: 'Flight', value: 'same', options: Object.entries(FL).map(([k, [n]]) => [k, o.type === 'or' && k === 'same' ? 'Cruise of the example' : n]) },
        ...(kinds.length > 1 ? [{ id: 'noz', label: t.fan ? 'Both nozzles' : 'Nozzle', value: 'cd', options: t.fan ? [kinds[0], kinds[2]] : kinds }] : []), ...(t.fan && !t.out ? [{ id: 'split', label: 'Fan model', value: o.split || 'K', options: [['K', 'K: equal shaft speed'], ['P', 'K′: constant power split']] }] : []),
        ...(t.out || t.fan ? [] : [{ id: 'a8', label: 'Throat area $A_8/A_{8D}$', min: .9, max: 1.2, step: .01, value: 1, when: v => v.noz !== 'area' }]), { id: 'pass', label: 'Show pass', min: 1, max: 13, step: 1, value: 1, fmt: x => x > 12 ? 'final' : N(x, 0) }],
      presets: o.presets, ask: o.ask,
      draw(v, g) { if (t.out) v.noz = 'conv'; if (v.noz === 'area') v.a8 = 1; const e = solve(v), D = e.D, n = e.passes.length, sh = n > 13 ? [...e.passes.slice(0, 12), null, e] : e.passes;
        if (!e.conv || !isNum(e.F)) return g.say('Numerical matching failed at this point, so no result is shown. This is a limit of the calculation, not a conclusion about the engine. Move $T_{t4}$ a little.', 'bad');
        if (e.n9.z <= 1.001 || !(e.F > 0)) return g.say('Too little power for this flight: there is no net thrust. Raise $T_{t4}$.', 'bad');
        const no = noProp(e); if (no) return g.say(no, 'bad');
        const chg = Math.abs(e.ttL / D.ttL - 1) > 1e-4, i = v.pass > 12 ? n - 1 : Math.min(v.pass, n) - 1, q = e.passes[i];
        g.say((chg ? `<b>${t.two ? 'The LPT' : 'The turbine'} leaves its design point</b>, because ${Math.abs((v.a8 || 1) - 1) > .001 ? 'the throat area changed' : e.n9.M8 < D.n9.M8 ? (D.n9.M8 === 1 ? 'the throat is no longer choked' : 'the throat is slower than at design') : 'the throat was subsonic at design and is now faster'}. ` : `<b>${t.two ? 'Both turbines stay' : 'The turbine stays'} at design</b>: the throat works as at design. `) + (e.byFan ? 'The loop of passes diverges here. Solved instead by trying $\\tau_f$: $\\alpha$, $\\tau_O$ and $b$ follow from it, until the flow through throat 8 fits the turbine.' : n > 1 ? `Solved in ${n} passes (to 6 digits; by hand stop when $\\tau$ changes less than $10^{-4}$).` : 'One pass is enough.') + (e.n9.shock || e.n19?.shock ? ' <b>Too much overexpansion:</b> a real nozzle has shocks inside, so this thrust is outside the model.' : ''), chg ? 'bad' : 'ok');
        sketch(g, e, { H: 'ok', L: chg ? 'bad' : 'ok', title: 'Green: turbine at design. Red: turbine changed. Total temperature [K] and pressure [bar]' }); results(g, e, D);
        const f1 = x => ({ v: x }), head = ['Pass', ...(t.fan ? ['$\\tau_f$', '$\\alpha$'] : []), t.two ? '$\\tau_{tL}$' : '$\\tau_t$', t.two ? '$b_L$' : '$b$', ...(t.lpc && o.type !== 'tp' ? ['$\\pi_{LC}$', '$\\pi_{HC}$'] : []), t.two || t.fan ? '$\\Pi$' : '$\\pi_c$', '$P_{t9}/P_0$', '$M_8$'];
        g.table(head, sh.map((x, k) => !x ? head.map(() => '…') : [String(x.i + 1), ...(t.fan ? [N(x.tf), N(x.a, 3)] : []), N(x.ttL), N(x.b), ...(t.lpc && o.type !== 'tp' ? [N(x.pL, 3), N(x.pH, 3)] : []), N(x.OPR, 3), N(x.n9.z, 3), N(x.n9.M8, 3)]), { hi: n > 13 && i > 11 ? (i === n - 1 ? 13 : 12) : i, title: 'Iterations' });
        const Ts = Array.from({ length: 31 }, (_, k) => 900 + 30 * k), all = Ts.map(T => { const x = solve({ ...v, Tt4: T }); return x.conv && isNum(x.F) && x.n9.z > 1.001 && x.F > .03 * D.F && !noProp(x) ? x : null; }), ax = { min: 900, max: 1800, label: 'Turbine inlet temperature Tt4 [K]', short: 'Tt4' }, mx = a => Math.max(...a.filter(isNum)) * 1.12;
        const p = f => all.map((x, k) => [Ts[k], x ? f(x) : NaN]), F = p(x => x.F / 1e3), S = p(x => Math.min(x.TSFC * 1e6, 3 * D.TSFC * 1e6));
        const un = all.findIndex(x => x && Math.abs(x.n9.M8 - 1) < 1e-6);
        const mark = un > 0 ? [{ x: Ts[un], label: 'throat chokes' }] : [];
        const big = e.TSFC > 3 * D.TSFC;   // nearly no thrust: the value is in the cards, the plot keeps a useful scale
        g.plot({ title: 'Thrust [kN]', x: ax, y: { min: 0, max: mx([...F.map(q => q[1]), e.F / 1e3]) }, lines: [{ pts: F }], v: mark, dots: [{ x: v.Tt4, y: e.F / 1e3 }] }); g.plot({ title: 'TSFC [mg/(N s)]', x: ax, y: { min: 0, max: mx([...S.map(q => q[1]), ...(big ? [] : [e.TSFC * 1e6])]) }, lines: [{ pts: S, c: 1 }], v: mark, dots: big ? [] : [{ x: v.Tt4, y: e.TSFC * 1e6, c: 1 }] });
        const last = i === n - 1; g.say(`<b>Pass ${i + 1} of ${n}</b>` + (last ? ', the final one.' : '.') + (v.pass > n && v.pass < 13 ? ' There are no more passes.' : ''));
        g.steps([...offSteps(D, q, v), ...(last ? [{ t: 'Core air and speed', m: [`\\dot m_a=\\dot m_{aD}\\frac{P_{t3}}{P_{t3D}}\\sqrt{\\frac{T_{t4D}}{T_{t4}}}=${N(D.ma, 0)}\\cdot\\frac{${bar(e.Pt3)}}{${bar(D.Pt3)}}\\sqrt{\\frac{${N(D.Tt4, 0)}}{${N(e.Tt4, 0)}}}=${N(e.ma, 3)}\\ \\mathrm{kg/s}`, t.two ? (o.type === 'tp' ? `\\frac{N_H}{N_{HD}}=${N(e.NH, 3)}` : (v.split === 'P' ? `\\frac{N_L}{N_{LD}}=${N(e.NC, 3)}\\ \\text{(LPC)},\\quad ${N(e.NF, 3)}\\ \\text{(fan)}` : `\\frac{N_L}{N_{LD}}=${N(e.NL, 3)}`) + `,\\quad \\frac{N_H}{N_{HD}}=${N(e.NH, 3)}`) : v.split === 'P' ? `\\frac{N}{N_D}=${N(e.NC, 3)}\\ \\text{(core)},\\quad ${N(e.NF, 3)}\\ \\text{(fan)}` : `\\frac{N}{N_D}=${N(e.NL, 3)}`] },
          t.out && { t: 'Shaft power', m: [`\\dot W_p=\\dot W_{pD}\\frac{\\dot m_a}{\\dot m_{aD}}\\frac{T_{t4}}{T_{t4D}}\\,b_L=${N(D.Wp / 1e6, 3)}\\cdot ${N(e.ma / D.ma)}\\cdot ${N(e.Tt4 / D.Tt4)}\\cdot ${N(e.b)}=${N(e.Wp / 1e6, 3)}\\ \\mathrm{MW}`] }, ...perfSteps(e, e.s, D.d)] : [])]); } });
  }
  offFig({ type: 'tj', topic: 'jet', id: 'off-jet', title: 'Off-design solver: one-spool turbojet', lead: 'Lower $T_{t4}$ until the throat unchokes. Then the loop needs more than one pass.', Tt4: 1512,
    presets: [['Cruise, less power', { Tt4: 1440, fl: 'same', noz: 'cd', a8: 1, pass: 1 }], ['Take-off, low power', { Tt4: 960, fl: 'toff', noz: 'cd', a8: 1, pass: 1 }], ['Open the throat 10 %', { Tt4: 1600, fl: 'same', noz: 'cd', a8: 1.1, pass: 2 }]],
    ask: [{ q: 'The throat stays choked and $A_8$ is fixed. $T_{t4}$ falls. What happens to $\\tau_t$?', options: ['Falls', 'Does not change', 'Rises'], answer: 1, why: 'Stations 4 and 8 are both choked with fixed areas, so $\\sqrt{\\tau_t}/\\pi_t$ is fixed.' }, { q: 'The throat unchokes. $\\tau_t$…', options: ['rises, less turbine work', 'falls, more turbine work'], answer: 0, why: '$G(M_8)$ falls, so $Q$ falls, $\\pi_t$ and $\\tau_t$ rise and $b<1$.', set: { Tt4: 960, fl: 'toff', noz: 'cd', a8: 1, pass: 1 } }] });
  offFig({ type: 'twin', topic: 'twin', id: 'off-twin', title: 'Off-design solver: two-spool turbojet', lead: 'The HPT is always green. Only the LPT can change.',
    presets: [['Worked example', { Tt4: 1440, fl: 'same', noz: 'cd', a8: 1, pass: 1 }], ['Take-off, low power', { Tt4: 1000, fl: 'toff', noz: 'conv', a8: 1, pass: 1 }], ['Open the throat 10 %', { Tt4: 1600, fl: 'same', noz: 'cd', a8: 1.1, pass: 2 }]],
    ask: [{ q: 'The nozzle unchokes. Which turbine changes?', options: ['HPT', 'LPT', 'Both'], answer: 1, why: 'The HPT is between 4 and 45, both choked. Only the LPT sees the nozzle throat.', set: { Tt4: 1000, fl: 'toff', noz: 'conv', a8: 1, pass: 1 } }] });
  offFig({ type: 'tf1', topic: 'fan', id: 'off-fan', title: 'Off-design solver: one-spool turbofan', lead: 'Fan and bypass ratio depend on each other. Go through the passes and watch them converge.', Tt4: 1760, split: 'P',
    presets: [['Worked example, K′', { Tt4: 1760, fl: 'same', noz: 'cd', split: 'P', pass: 1 }], ['Same data with K', { Tt4: 1760, fl: 'same', noz: 'cd', split: 'K', pass: 1 }], ['Less power', { Tt4: 1360, fl: 'same', noz: 'cd', split: 'P', pass: 1 }], ['Convergent nozzles', { Tt4: 1440, fl: 'same', noz: 'conv', split: 'K', pass: 1 }], ['Take-off, very little power', { Tt4: 1300, fl: 'toff', noz: 'conv', split: 'K', pass: 1 }]],
    ask: [{ q: '$T_{t4}$ falls. The bypass ratio…', options: ['falls', 'does not change', 'rises'], answer: 2, why: 'The core pressure falls faster than the fan pressure, so the core swallows less of the air.', set: { Tt4: 1360, fl: 'same', noz: 'cd', pass: 1 } }] });
  offFig({ type: 'tf2', topic: 'twofan', id: 'off-twofan', title: 'Off-design solver: two-spool turbofan', lead: 'HPC from the HPT, fan and LPC from the LPT, and the bypass ratio from the two throats.', Tt4: 1504,
    presets: [['Worked example, K', { Tt4: 1504, fl: 'same', noz: 'cd', split: 'K', pass: 1 }], ['Same data with K′', { Tt4: 1504, fl: 'same', noz: 'cd', split: 'P', pass: 1 }], ['Take-off', { Tt4: 1600, fl: 'toff', noz: 'conv', split: 'K', pass: 1 }]],
    ask: [{ q: 'In model K′, which value is found only once if the core throat is choked?', options: ['$\\tau_f$', '$\\alpha$', '$T_{t25}$'], answer: 2, why: '$\\tau_f\\tau_{LC}=1+(\\cdot)_D\\,r\\,b_L$ does not contain $\\alpha$, so $T_{t25}$ and the whole HPC are fixed.', set: { Tt4: 1504, fl: 'same', noz: 'cd', split: 'P', pass: 3 } }] });
  offFig({ type: 'tp', topic: 'prop', id: 'off-prop', title: 'Off-design solver: free-turbine turboprop', lead: 'The gas generator is solved once. Only the free turbine and the nozzle can iterate.', Tt4: 1520,
    presets: [['Worked example', { Tt4: 1520, fl: 'same', pass: 1 }], ['Take-off', { Tt4: 1600, fl: 'toff', pass: 1 }], ['Climb, less power', { Tt4: 1360, fl: 'climb', pass: 1 }]],
    ask: [{ q: 'The nozzle unchokes. Does the compressor pressure ratio change?', options: ['Yes', 'No'], answer: 1, why: 'The compressor is driven by the HPT, which is locked. Only the free turbine changes.', set: { Tt4: 1200, fl: 'toff', pass: 1 } }] });
  offFig({ type: 'or', topic: 'rotor', id: 'off-rotor', title: 'Off-design solver: open rotor', lead: 'At design the core nozzle is subsonic ($M_9=0.65$). In cruise it chokes, so the LPT must change. The design point of this example is artificial: $P_{0D}=52.16$ kPa with $P_{t2D}=50$ kPa, which means $\\pi_{dD}\\approx0.64$.', Tt4: 1680,
    presets: [['Worked example', { Tt4: 1680, fl: 'same', pass: 1 }], ['Second pass', { Tt4: 1680, fl: 'same', pass: 2 }], ['Take-off', { Tt4: 1600, fl: 'toff', pass: 1 }]],
    ask: [{ q: 'The nozzle goes from $M_9=0.65$ at design to choked. The LPT gives…', options: ['less work', 'the same work', 'more work'], answer: 2, why: '$G(1)>G(0.65)$, so $Q$ rises, $\\tau_{tL}$ falls and $b_L>1$.', set: { Tt4: 1680, fl: 'same', pass: 2 } }] });
  offFig({ type: 'pf', topic: 'rotor', id: 'off-propfan', title: 'Off-design solver: propfan with a ducted fan', lead: 'The fan loop of the two-spool turbofan plus the rotor power.', Tt4: 1504, presets: [['Less power', { Tt4: 1504, fl: 'same', pass: 1 }], ['Take-off', { Tt4: 1600, fl: 'toff', pass: 1 }]] });
})();
