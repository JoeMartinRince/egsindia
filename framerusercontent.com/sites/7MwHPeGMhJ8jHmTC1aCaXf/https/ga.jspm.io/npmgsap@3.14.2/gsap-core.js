function t(t) {
    if (t === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return t
}

function e(t, e) {
    t.prototype = Object.create(e.prototype);
    t.prototype.constructor = t;
    t.__proto__ = e
}
/*!
 * GSAP 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var i, r, n, s, a, o, u, h, f, l, _, c = {
        autoSleep: 120,
        force3D: "auto",
        nullTargetWarn: 1,
        units: {
            lineHeight: ""
        }
    },
    d = {
        duration: .5,
        overwrite: false,
        delay: 0
    },
    p = 1e8,
    m = 1 / p,
    v = Math.PI * 2,
    g = v / 4,
    y = 0,
    T = Math.sqrt,
    w = Math.cos,
    b = Math.sin,
    k = function(t) {
        return typeof t === "string"
    },
    x = function(t) {
        return typeof t === "function"
    },
    D = function(t) {
        return typeof t === "number"
    },
    M = function(t) {
        return typeof t === "undefined"
    },
    A = function(t) {
        return typeof t === "object"
    },
    R = function(t) {
        return t !== false
    },
    C = function() {
        return typeof window !== "undefined"
    },
    E = function(t) {
        return x(t) || k(t)
    },
    S = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {},
    z = Array.isArray,
    O = /random\([^)]+\)/g,
    P = /,\s*/g,
    I = /(?:-?\.?\d|\.)+/gi,
    L = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
    F = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
    U = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
    B = /[+-]=-?[.\d]+/,
    q = /[^,'"\[\]\s]+/gi,
    N = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
    j = {},
    Q = {},
    V = function(t) {
        return (Q = wt(t, j)) && Bi
    },
    G = function(t, e) {
        return console.warn("Invalid property", t, "set to", e, "Missing plugin? gsap.registerPlugin()")
    },
    W = function(t, e) {
        return !e && console.warn(t)
    },
    H = function(t, e) {
        return t && (j[t] = e) && Q && (Q[t] = e) || j
    },
    Y = function() {
        return 0
    },
    $ = {
        suppressEvents: true,
        isStart: true,
        kill: false
    },
    J = {
        suppressEvents: true,
        kill: false
    },
    K = {
        suppressEvents: true
    },
    X = {},
    Z = [],
    tt = {},
    et = {},
    it = {},
    rt = 30,
    nt = [],
    st = "",
    at = function(t) {
        var e, i, r = t[0];
        A(r) || x(r) || (t = [t]);
        if (!(e = (r._gsap || {}).harness)) {
            i = nt.length;
            while (i-- && !nt[i].targetTest(r));
            e = nt[i]
        }
        i = t.length;
        while (i--) t[i] && (t[i]._gsap || (t[i]._gsap = new $e(t[i], e))) || t.splice(i, 1);
        return t
    },
    ot = function(t) {
        return t._gsap || at(ne(t))[0]._gsap
    },
    ut = function(t, e, i) {
        return (i = t[e]) && x(i) ? t[e]() : M(i) && t.getAttribute && t.getAttribute(e) || i
    },
    ht = function(t, e) {
        return (t = t.split(",")).forEach(e) || t
    },
    ft = function(t) {
        return Math.round(t * 1e5) / 1e5 || 0
    },
    lt = function(t) {
        return Math.round(t * 1e7) / 1e7 || 0
    },
    _t = function(t, e) {
        var i = e.charAt(0),
            r = parseFloat(e.substr(2));
        t = parseFloat(t);
        return i === "+" ? t + r : i === "-" ? t - r : i === "*" ? t * r : t / r
    },
    ct = function(t, e) {
        var i = e.length,
            r = 0;
        for (; t.indexOf(e[r]) < 0 && ++r < i;);
        return r < i
    },
    dt = function() {
        var t, e, i = Z.length,
            r = Z.slice(0);
        tt = {};
        Z.length = 0;
        for (t = 0; t < i; t++) {
            e = r[t];
            e && e._lazy && (e.render(e._lazy[0], e._lazy[1], true)._lazy = 0)
        }
    },
    pt = function(t) {
        return !!(t._initted || t._startAt || t.add)
    },
    mt = function(t, e, i, n) {
        Z.length && !r && dt();
        t.render(e, i, n || !!(r && e < 0 && pt(t)));
        Z.length && !r && dt()
    },
    vt = function(t) {
        var e = parseFloat(t);
        return (e || e === 0) && (t + "").match(q).length < 2 ? e : k(t) ? t.trim() : t
    },
    gt = function(t) {
        return t
    },
    yt = function(t, e) {
        for (var i in e) i in t || (t[i] = e[i]);
        return t
    },
    Tt = function(t) {
        return function(e, i) {
            for (var r in i) r in e || r === "duration" && t || r === "ease" || (e[r] = i[r])
        }
    },
    wt = function(t, e) {
        for (var i in e) t[i] = e[i];
        return t
    },
    bt = function t(e, i) {
        for (var r in i) r !== "__proto__" && r !== "constructor" && r !== "prototype" && (e[r] = A(i[r]) ? t(e[r] || (e[r] = {}), i[r]) : i[r]);
        return e
    },
    kt = function(t, e) {
        var i, r = {};
        for (i in t) i in e || (r[i] = t[i]);
        return r
    },
    xt = function(t) {
        var e = t.parent || s,
            i = t.keyframes ? Tt(z(t.keyframes)) : yt;
        if (R(t.inherit))
            while (e) {
                i(t, e.vars.defaults);
                e = e.parent || e._dp
            }
        return t
    },
    Dt = function(t, e) {
        var i = t.length,
            r = i === e.length;
        while (r && i-- && t[i] === e[i]);
        return i < 0
    },
    Mt = function(t, e, i, r, n) {
        i === void 0 && (i = "_first");
        r === void 0 && (r = "_last");
        var s, a = t[r];
        if (n) {
            s = e[n];
            while (a && a[n] > s) a = a._prev
        }
        if (a) {
            e._next = a._next;
            a._next = e
        } else {
            e._next = t[i];
            t[i] = e
        }
        e._next ? e._next._prev = e : t[r] = e;
        e._prev = a;
        e.parent = e._dp = t;
        return e
    },
    At = function(t, e, i, r) {
        i === void 0 && (i = "_first");
        r === void 0 && (r = "_last");
        var n = e._prev,
            s = e._next;
        n ? n._next = s : t[i] === e && (t[i] = s);
        s ? s._prev = n : t[r] === e && (t[r] = n);
        e._next = e._prev = e.parent = null
    },
    Rt = function(t, e) {
        t.parent && (!e || t.parent.autoRemoveChildren) && t.parent.remove && t.parent.remove(t);
        t._act = 0
    },
    Ct = function(t, e) {
        if (t && (!e || e._end > t._dur || e._start < 0)) {
            var i = t;
            while (i) {
                i._dirty = 1;
                i = i.parent
            }
        }
        return t
    },
    Et = function(t) {
        var e = t.parent;
        while (e && e.parent) {
            e._dirty = 1;
            e.totalDuration();
            e = e.parent
        }
        return t
    },
    St = function(t, e, i, n) {
        return t._startAt && (r ? t._startAt.revert(J) : t.vars.immediateRender && !t.vars.autoRevert || t._startAt.render(e, true, n))
    },
    zt = function t(e) {
        return !e || e._ts && t(e.parent)
    },
    Ot = function(t) {
        return t._repeat ? Pt(t._tTime, t = t.duration() + t._rDelay) * t : 0
    },
    Pt = function(t, e) {
        var i = Math.floor(t = lt(t / e));
        return t && i === t ? i - 1 : i
    },
    It = function(t, e) {
        return (t - e._start) * e._ts + (e._ts >= 0 ? 0 : e._dirty ? e.totalDuration() : e._tDur)
    },
    Lt = function(t) {
        return t._end = lt(t._start + (t._tDur / Math.abs(t._ts || t._rts || m) || 0))
    },
    Ft = function(t, e) {
        var i = t._dp;
        if (i && i.smoothChildTiming && t._ts) {
            t._start = lt(i._time - (t._ts > 0 ? e / t._ts : ((t._dirty ? t.totalDuration() : t._tDur) - e) / -t._ts));
            Lt(t);
            i._dirty || Ct(i, t)
        }
        return t
    },
    Ut = function(t, e) {
        var i;
        if (e._time || !e._dur && e._initted || e._start < t._time && (e._dur || !e.add)) {
            i = It(t.rawTime(), e);
            (!e._dur || Xt(0, e.totalDuration(), i) - e._tTime > m) && e.render(i, true)
        }
        if (Ct(t, e)._dp && t._initted && t._time >= t._dur && t._ts) {
            if (t._dur < t.duration()) {
                i = t;
                while (i._dp) {
                    i.rawTime() >= 0 && i.totalTime(i._tTime);
                    i = i._dp
                }
            }
            t._zTime = -m
        }
    },
    Bt = function(t, e, i, r) {
        e.parent && Rt(e);
        e._start = lt((D(i) ? i : i || t !== s ? $t(t, i, e) : t._time) + e._delay);
        e._end = lt(e._start + (e.totalDuration() / Math.abs(e.timeScale()) || 0));
        Mt(t, e, "_first", "_last", t._sort ? "_start" : 0);
        Qt(e) || (t._recent = e);
        r || Ut(t, e);
        t._ts < 0 && Ft(t, t._tTime);
        return t
    },
    qt = function(t, e) {
        return (j.ScrollTrigger || G("scrollTrigger", e)) && j.ScrollTrigger.create(e, t)
    },
    Nt = function(t, e, i, n, s) {
        ni(t, e, s);
        if (!t._initted) return 1;
        if (!i && t._pt && !r && (t._dur && t.vars.lazy !== false || !t._dur && t.vars.lazy) && f !== Pe.frame) {
            Z.push(t);
            t._lazy = [s, n];
            return 1
        }
    },
    jt = function t(e) {
        var i = e.parent;
        return i && i._ts && i._initted && !i._lock && (i.rawTime() < 0 || t(i))
    },
    Qt = function(t) {
        var e = t.data;
        return e === "isFromStart" || e === "isStart"
    },
    Vt = function(t, e, i, n) {
        var s, a, o, u = t.ratio,
            h = e < 0 || !e && (!t._start && jt(t) && !(!t._initted && Qt(t)) || (t._ts < 0 || t._dp._ts < 0) && !Qt(t)) ? 0 : 1,
            f = t._rDelay,
            l = 0;
        if (f && t._repeat) {
            l = Xt(0, t._tDur, e);
            a = Pt(l, f);
            t._yoyo && a & 1 && (h = 1 - h);
            if (a !== Pt(t._tTime, f)) {
                u = 1 - h;
                t.vars.repeatRefresh && t._initted && t.invalidate()
            }
        }
        if (h !== u || r || n || t._zTime === m || !e && t._zTime) {
            if (!t._initted && Nt(t, e, n, i, l)) return;
            o = t._zTime;
            t._zTime = e || (i ? m : 0);
            i || (i = e && !o);
            t.ratio = h;
            t._from && (h = 1 - h);
            t._time = 0;
            t._tTime = l;
            s = t._pt;
            while (s) {
                s.r(h, s.d);
                s = s._next
            }
            e < 0 && St(t, e, i, true);
            t._onUpdate && !i && we(t, "onUpdate");
            l && t._repeat && !i && t.parent && we(t, "onRepeat");
            if ((e >= t._tDur || e < 0) && t.ratio === h) {
                h && Rt(t, 1);
                if (!i && !r) {
                    we(t, h ? "onComplete" : "onReverseComplete", true);
                    t._prom && t._prom()
                }
            }
        } else t._zTime || (t._zTime = e)
    },
    Gt = function(t, e, i) {
        var r;
        if (i > e) {
            r = t._first;
            while (r && r._start <= i) {
                if (r.data === "isPause" && r._start > e) return r;
                r = r._next
            }
        } else {
            r = t._last;
            while (r && r._start >= i) {
                if (r.data === "isPause" && r._start < e) return r;
                r = r._prev
            }
        }
    },
    Wt = function(t, e, i, r) {
        var n = t._repeat,
            s = lt(e) || 0,
            a = t._tTime / t._tDur;
        a && !r && (t._time *= s / t._dur);
        t._dur = s;
        t._tDur = n ? n < 0 ? 1e10 : lt(s * (n + 1) + t._rDelay * n) : s;
        a > 0 && !r && Ft(t, t._tTime = t._tDur * a);
        t.parent && Lt(t);
        i || Ct(t.parent, t);
        return t
    },
    Ht = function(t) {
        return t instanceof Ke ? Ct(t) : Wt(t, t._dur)
    },
    Yt = {
        _start: 0,
        endTime: Y,
        totalDuration: Y
    },
    $t = function t(e, i, r) {
        var n, s, a, o = e.labels,
            u = e._recent || Yt,
            h = e.duration() >= p ? u.endTime(false) : e._dur;
        if (k(i) && (isNaN(i) || i in o)) {
            s = i.charAt(0);
            a = i.substr(-1) === "%";
            n = i.indexOf("=");
            if (s === "<" || s === ">") {
                n >= 0 && (i = i.replace(/=/, ""));
                return (s === "<" ? u._start : u.endTime(u._repeat >= 0)) + (parseFloat(i.substr(1)) || 0) * (a ? (n < 0 ? u : r).totalDuration() / 100 : 1)
            }
            if (n < 0) {
                i in o || (o[i] = h);
                return o[i]
            }
            s = parseFloat(i.charAt(n - 1) + i.substr(n + 1));
            a && r && (s = s / 100 * (z(r) ? r[0] : r).totalDuration());
            return n > 1 ? t(e, i.substr(0, n - 1), r) + s : h + s
        }
        return i == null ? h : +i
    },
    Jt = function(t, e, i) {
        var r, n, s = D(e[1]),
            a = (s ? 2 : 1) + (t < 2 ? 0 : 1),
            o = e[a];
        s && (o.duration = e[1]);
        o.parent = i;
        if (t) {
            r = o;
            n = i;
            while (n && !("immediateRender" in r)) {
                r = n.vars.defaults || {};
                n = R(n.vars.inherit) && n.parent
            }
            o.immediateRender = R(r.immediateRender);
            t < 2 ? o.runBackwards = 1 : o.startAt = e[a - 1]
        }
        return new li(e[0], o, e[a + 1])
    },
    Kt = function(t, e) {
        return t || t === 0 ? e(t) : e
    },
    Xt = function(t, e, i) {
        return i < t ? t : i > e ? e : i
    },
    Zt = function(t, e) {
        return k(t) && (e = N.exec(t)) ? e[1] : ""
    },
    te = function(t, e, i) {
        return Kt(i, (function(i) {
            return Xt(t, e, i)
        }))
    },
    ee = [].slice,
    ie = function(t, e) {
        return t && A(t) && "length" in t && (!e && !t.length || t.length - 1 in t && A(t[0])) && !t.nodeType && t !== a
    },
    re = function(t, e, i) {
        i === void 0 && (i = []);
        return t.forEach((function(t) {
            var r;
            return k(t) && !e || ie(t, 1) ? (r = i).push.apply(r, ne(t)) : i.push(t)
        })) || i
    },
    ne = function(t, e, i) {
        return n && !e && n.selector ? n.selector(t) : !k(t) || i || !o && Ie() ? z(t) ? re(t, i) : ie(t) ? ee.call(t, 0) : t ? [t] : [] : ee.call((e || u).querySelectorAll(t), 0)
    },
    se = function(t) {
        t = ne(t)[0] || W("Invalid scope") || {};
        return function(e) {
            var i = t.current || t.nativeElement || t;
            return ne(e, i.querySelectorAll ? i : i === t ? W("Invalid scope") || u.createElement("div") : t)
        }
    },
    ae = function(t) {
        return t.sort((function() {
            return .5 - Math.random()
        }))
    },
    oe = function(t) {
        if (x(t)) return t;
        var e = A(t) ? t : {
                each: t
            },
            i = Ve(e.ease),
            r = e.from || 0,
            n = parseFloat(e.base) || 0,
            s = {},
            a = r > 0 && r < 1,
            o = isNaN(r) || a,
            u = e.axis,
            h = r,
            f = r;
        if (k(r)) h = f = {
            center: .5,
            edges: .5,
            end: 1
        }[r] || 0;
        else if (!a && o) {
            h = r[0];
            f = r[1]
        }
        return function(t, a, l) {
            var _, c, d, m, v, g, y, w, b, k = (l || e).length,
                x = s[k];
            if (!x) {
                b = e.grid === "auto" ? 0 : (e.grid || [1, p])[1];
                if (!b) {
                    y = -p;
                    while (y < (y = l[b++].getBoundingClientRect().left) && b < k);
                    b < k && b--
                }
                x = s[k] = [];
                _ = o ? Math.min(b, k) * h - .5 : r % b;
                c = b === p ? 0 : o ? k * f / b - .5 : r / b | 0;
                y = 0;
                w = p;
                for (g = 0; g < k; g++) {
                    d = g % b - _;
                    m = c - (g / b | 0);
                    x[g] = v = u ? Math.abs(u === "y" ? m : d) : T(d * d + m * m);
                    v > y && (y = v);
                    v < w && (w = v)
                }
                r === "random" && ae(x);
                x.max = y - w;
                x.min = w;
                x.v = k = (parseFloat(e.amount) || parseFloat(e.each) * (b > k ? k - 1 : u ? u === "y" ? k / b : b : Math.max(b, k / b)) || 0) * (r === "edges" ? -1 : 1);
                x.b = k < 0 ? n - k : n;
                x.u = Zt(e.amount || e.each) || 0;
                i = i && k < 0 ? je(i) : i
            }
            k = (x[t] - x.min) / x.max || 0;
            return lt(x.b + (i ? i(k) : k) * x.v) + x.u
        }
    },
    ue = function(t) {
        var e = Math.pow(10, ((t + "").split(".")[1] || "").length);
        return function(i) {
            var r = lt(Math.round(parseFloat(i) / t) * t * e);
            return (r - r % 1) / e + (D(i) ? 0 : Zt(i))
        }
    },
    he = function(t, e) {
        var i, r, n = z(t);
        if (!n && A(t)) {
            i = n = t.radius || p;
            if (t.values) {
                t = ne(t.values);
                (r = !D(t[0])) && (i *= i)
            } else t = ue(t.increment)
        }
        return Kt(e, n ? x(t) ? function(e) {
            r = t(e);
            return Math.abs(r - e) <= i ? r : e
        } : function(e) {
            var n, s, a = parseFloat(r ? e.x : e),
                o = parseFloat(r ? e.y : 0),
                u = p,
                h = 0,
                f = t.length;
            while (f--) {
                if (r) {
                    n = t[f].x - a;
                    s = t[f].y - o;
                    n = n * n + s * s
                } else n = Math.abs(t[f] - a);
                if (n < u) {
                    u = n;
                    h = f
                }
            }
            h = !i || u <= i ? t[h] : e;
            return r || h === e || D(e) ? h : h + Zt(e)
        } : ue(t))
    },
    fe = function(t, e, i, r) {
        return Kt(z(t) ? !e : i === true ? !!(i = 0) : !r, (function() {
            return z(t) ? t[~~(Math.random() * t.length)] : (i = i || 1e-5) && (r = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) && Math.floor(Math.round((t - i / 2 + Math.random() * (e - t + i * .99)) / i) * i * r) / r
        }))
    },
    le = function() {
        for (var t = arguments.length, e = new Array(t), i = 0; i < t; i++) e[i] = arguments[i];
        return function(t) {
            return e.reduce((function(t, e) {
                return e(t)
            }), t)
        }
    },
    _e = function(t, e) {
        return function(i) {
            return t(parseFloat(i)) + (e || Zt(i))
        }
    },
    ce = function(t, e, i) {
        return ge(t, e, 0, 1, i)
    },
    de = function(t, e, i) {
        return Kt(i, (function(i) {
            return t[~~e(i)]
        }))
    },
    pe = function t(e, i, r) {
        var n = i - e;
        return z(e) ? de(e, t(0, e.length), i) : Kt(r, (function(t) {
            return (n + (t - e) % n) % n + e
        }))
    },
    me = function t(e, i, r) {
        var n = i - e,
            s = n * 2;
        return z(e) ? de(e, t(0, e.length - 1), i) : Kt(r, (function(t) {
            t = (s + (t - e) % s) % s || 0;
            return e + (t > n ? s - t : t)
        }))
    },
    ve = function(t) {
        return t.replace(O, (function(t) {
            var e = t.indexOf("[") + 1,
                i = t.substring(e || 7, e ? t.indexOf("]") : t.length - 1).split(P);
            return fe(e ? i : +i[0], e ? 0 : +i[1], +i[2] || 1e-5)
        }))
    },
    ge = function(t, e, i, r, n) {
        var s = e - t,
            a = r - i;
        return Kt(n, (function(e) {
            return i + ((e - t) / s * a || 0)
        }))
    },
    ye = function t(e, i, r, n) {
        var s = isNaN(e + i) ? 0 : function(t) {
            return (1 - t) * e + t * i
        };
        if (!s) {
            var a, o, u, h, f, l = k(e),
                _ = {};
            r === true && (n = 1) && (r = null);
            if (l) {
                e = {
                    p: e
                };
                i = {
                    p: i
                }
            } else if (z(e) && !z(i)) {
                u = [];
                h = e.length;
                f = h - 2;
                for (o = 1; o < h; o++) u.push(t(e[o - 1], e[o]));
                h--;
                s = function(t) {
                    t *= h;
                    var e = Math.min(f, ~~t);
                    return u[e](t - e)
                };
                r = i
            } else n || (e = wt(z(e) ? [] : {}, e));
            if (!u) {
                for (a in i) ei.call(_, e, a, "get", i[a]);
                s = function(t) {
                    return Ti(t, _) || (l ? e.p : e)
                }
            }
        }
        return Kt(r, s)
    },
    Te = function(t, e, i) {
        var r, n, s, a = t.labels,
            o = p;
        for (r in a) {
            n = a[r] - e;
            if (n < 0 === !!i && n && o > (n = Math.abs(n))) {
                s = r;
                o = n
            }
        }
        return s
    },
    we = function(t, e, i) {
        var r, s, a, o = t.vars,
            u = o[e],
            h = n,
            f = t._ctx;
        if (u) {
            r = o[e + "Params"];
            s = o.callbackScope || t;
            i && Z.length && dt();
            f && (n = f);
            a = r ? u.apply(s, r) : u.call(s);
            n = h;
            return a
        }
    },
    be = function(t) {
        Rt(t);
        t.scrollTrigger && t.scrollTrigger.kill(!!r);
        t.progress() < 1 && we(t, "onInterrupt");
        return t
    },
    ke = [],
    xe = function(t) {
        if (t) {
            t = !t.name && t.default || t;
            if (C() || t.headless) {
                var e = t.name,
                    i = x(t),
                    r = e && !i && t.init ? function() {
                        this._props = []
                    } : t,
                    n = {
                        init: Y,
                        render: Ti,
                        add: ei,
                        kill: bi,
                        modifier: wi,
                        rawVars: 0
                    },
                    s = {
                        targetTest: 0,
                        get: 0,
                        getSetter: mi,
                        aliases: {},
                        register: 0
                    };
                Ie();
                if (t !== r) {
                    if (et[e]) return;
                    yt(r, yt(kt(t, n), s));
                    wt(r.prototype, wt(n, kt(t, s)));
                    et[r.prop = e] = r;
                    if (t.targetTest) {
                        nt.push(r);
                        X[e] = 1
                    }
                    e = (e === "css" ? "CSS" : e.charAt(0).toUpperCase() + e.substr(1)) + "Plugin"
                }
                H(e, r);
                t.register && t.register(Bi, r, Di)
            } else ke.push(t)
        }
    },
    De = 255,
    Me = {
        aqua: [0, De, De],
        lime: [0, De, 0],
        silver: [192, 192, 192],
        black: [0, 0, 0],
        maroon: [128, 0, 0],
        teal: [0, 128, 128],
        blue: [0, 0, De],
        navy: [0, 0, 128],
        white: [De, De, De],
        olive: [128, 128, 0],
        yellow: [De, De, 0],
        orange: [De, 165, 0],
        gray: [128, 128, 128],
        purple: [128, 0, 128],
        green: [0, 128, 0],
        red: [De, 0, 0],
        pink: [De, 192, 203],
        cyan: [0, De, De],
        transparent: [De, De, De, 0]
    },
    Ae = function(t, e, i) {
        t += t < 0 ? 1 : t > 1 ? -1 : 0;
        return (t * 6 < 1 ? e + (i - e) * t * 6 : t < .5 ? i : t * 3 < 2 ? e + (i - e) * (2 / 3 - t) * 6 : e) * De + .5 | 0
    },
    Re = function(t, e, i) {
        var r, n, s, a, o, u, h, f, l, _, c = t ? D(t) ? [t >> 16, t >> 8 & De, t & De] : 0 : Me.black;
        if (!c) {
            t.substr(-1) === "," && (t = t.substr(0, t.length - 1));
            if (Me[t]) c = Me[t];
            else if (t.charAt(0) === "#") {
                if (t.length < 6) {
                    r = t.charAt(1);
                    n = t.charAt(2);
                    s = t.charAt(3);
                    t = "#" + r + r + n + n + s + s + (t.length === 5 ? t.charAt(4) + t.charAt(4) : "")
                }
                if (t.length === 9) {
                    c = parseInt(t.substr(1, 6), 16);
                    return [c >> 16, c >> 8 & De, c & De, parseInt(t.substr(7), 16) / 255]
                }
                t = parseInt(t.substr(1), 16);
                c = [t >> 16, t >> 8 & De, t & De]
            } else if (t.substr(0, 3) === "hsl") {
                c = _ = t.match(I);
                if (e) {
                    if (~t.indexOf("=")) {
                        c = t.match(L);
                        i && c.length < 4 && (c[3] = 1);
                        return c
                    }
                } else {
                    a = +c[0] % 360 / 360;
                    o = +c[1] / 100;
                    u = +c[2] / 100;
                    n = u <= .5 ? u * (o + 1) : u + o - u * o;
                    r = u * 2 - n;
                    c.length > 3 && (c[3] *= 1);
                    c[0] = Ae(a + 1 / 3, r, n);
                    c[1] = Ae(a, r, n);
                    c[2] = Ae(a - 1 / 3, r, n)
                }
            } else c = t.match(I) || Me.transparent;
            c = c.map(Number)
        }
        if (e && !_) {
            r = c[0] / De;
            n = c[1] / De;
            s = c[2] / De;
            h = Math.max(r, n, s);
            f = Math.min(r, n, s);
            u = (h + f) / 2;
            if (h === f) a = o = 0;
            else {
                l = h - f;
                o = u > .5 ? l / (2 - h - f) : l / (h + f);
                a = h === r ? (n - s) / l + (n < s ? 6 : 0) : h === n ? (s - r) / l + 2 : (r - n) / l + 4;
                a *= 60
            }
            c[0] = ~~(a + .5);
            c[1] = ~~(o * 100 + .5);
            c[2] = ~~(u * 100 + .5)
        }
        i && c.length < 4 && (c[3] = 1);
        return c
    },
    Ce = function(t) {
        var e = [],
            i = [],
            r = -1;
        t.split(Se).forEach((function(t) {
            var n = t.match(F) || [];
            e.push.apply(e, n);
            i.push(r += n.length + 1)
        }));
        e.c = i;
        return e
    },
    Ee = function(t, e, i) {
        var r, n, s, a, o = "",
            u = (t + o).match(Se),
            h = e ? "hsla(" : "rgba(",
            f = 0;
        if (!u) return t;
        u = u.map((function(t) {
            return (t = Re(t, e, 1)) && h + (e ? t[0] + "," + t[1] + "%," + t[2] + "%," + t[3] : t.join(",")) + ")"
        }));
        if (i) {
            s = Ce(t);
            r = i.c;
            if (r.join(o) !== s.c.join(o)) {
                n = t.replace(Se, "1").split(F);
                a = n.length - 1;
                for (; f < a; f++) o += n[f] + (~r.indexOf(f) ? u.shift() || h + "0,0,0,0)" : (s.length ? s : u.length ? u : i).shift())
            }
        }
        if (!n) {
            n = t.split(Se);
            a = n.length - 1;
            for (; f < a; f++) o += n[f] + u[f]
        }
        return o + n[a]
    },
    Se = function() {
        var t, e = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";
        for (t in Me) e += "|" + t + "\\b";
        return new RegExp(e + ")", "gi")
    }(),
    ze = /hsl[a]?\(/,
    Oe = function(t) {
        var e, i = t.join(" ");
        Se.lastIndex = 0;
        if (Se.test(i)) {
            e = ze.test(i);
            t[1] = Ee(t[1], e);
            t[0] = Ee(t[0], e, Ce(t[1]));
            return true
        }
    },
    Pe = function() {
        var t, e, i, r, n, s, f = Date.now,
            l = 500,
            c = 33,
            d = f(),
            p = d,
            m = 1e3 / 240,
            v = m,
            g = [],
            y = function i(a) {
                var o, u, h, _, y = f() - p,
                    T = a === true;
                (y > l || y < 0) && (d += y - c);
                p += y;
                h = p - d;
                o = h - v;
                if (o > 0 || T) {
                    _ = ++r.frame;
                    n = h - r.time * 1e3;
                    r.time = h /= 1e3;
                    v += o + (o >= m ? 4 : m - o);
                    u = 1
                }
                T || (t = e(i));
                if (u)
                    for (s = 0; s < g.length; s++) g[s](h, n, _, a)
            };
        r = {
            time: 0,
            frame: 0,
            tick: function() {
                y(true)
            },
            deltaRatio: function(t) {
                return n / (1e3 / (t || 60))
            },
            wake: function() {
                if (h) {
                    if (!o && C()) {
                        a = o = window;
                        u = a.document || {};
                        j.gsap = Bi;
                        (a.gsapVersions || (a.gsapVersions = [])).push(Bi.version);
                        V(Q || a.GreenSockGlobals || !a.gsap && a || {});
                        ke.forEach(xe)
                    }
                    i = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame;
                    t && r.sleep();
                    e = i || function(t) {
                        return setTimeout(t, v - r.time * 1e3 + 1 | 0)
                    };
                    _ = 1;
                    y(2)
                }
            },
            sleep: function() {
                (i ? cancelAnimationFrame : clearTimeout)(t);
                _ = 0;
                e = Y
            },
            lagSmoothing: function(t, e) {
                l = t || Infinity;
                c = Math.min(e || 33, l)
            },
            fps: function(t) {
                m = 1e3 / (t || 240);
                v = r.time * 1e3 + m
            },
            add: function(t, e, i) {
                var n = e ? function(e, i, s, a) {
                    t(e, i, s, a);
                    r.remove(n)
                } : t;
                r.remove(t);
                g[i ? "unshift" : "push"](n);
                Ie();
                return n
            },
            remove: function(t, e) {
                ~(e = g.indexOf(t)) && g.splice(e, 1) && s >= e && s--
            },
            _listeners: g
        };
        return r
    }(),
    Ie = function() {
        return !_ && Pe.wake()
    },
    Le = {},
    Fe = /^[\d.\-M][\d.\-,\s]/,
    Ue = /["']/g,
    Be = function(t) {
        var e, i, r, n = {},
            s = t.substr(1, t.length - 3).split(":"),
            a = s[0],
            o = 1,
            u = s.length;
        for (; o < u; o++) {
            i = s[o];
            e = o !== u - 1 ? i.lastIndexOf(",") : i.length;
            r = i.substr(0, e);
            n[a] = isNaN(r) ? r.replace(Ue, "").trim() : +r;
            a = i.substr(e + 1).trim()
        }
        return n
    },
    qe = function(t) {
        var e = t.indexOf("(") + 1,
            i = t.indexOf(")"),
            r = t.indexOf("(", e);
        return t.substring(e, ~r && r < i ? t.indexOf(")", i + 1) : i)
    },
    Ne = function(t) {
        var e = (t + "").split("("),
            i = Le[e[0]];
        return i && e.length > 1 && i.config ? i.config.apply(null, ~t.indexOf("{") ? [Be(e[1])] : qe(t).split(",").map(vt)) : Le._CE && Fe.test(t) ? Le._CE("", t) : i
    },
    je = function(t) {
        return function(e) {
            return 1 - t(1 - e)
        }
    },
    Qe = function t(e, i) {
        var r, n = e._first;
        while (n) {
            if (n instanceof Ke) t(n, i);
            else if (n.vars.yoyoEase && (!n._yoyo || !n._repeat) && n._yoyo !== i)
                if (n.timeline) t(n.timeline, i);
                else {
                    r = n._ease;
                    n._ease = n._yEase;
                    n._yEase = r;
                    n._yoyo = i
                }
            n = n._next
        }
    },
    Ve = function(t, e) {
        return t && (x(t) ? t : Le[t] || Ne(t)) || e
    },
    Ge = function(t, e, i, r) {
        i === void 0 && (i = function(t) {
            return 1 - e(1 - t)
        });
        r === void 0 && (r = function(t) {
            return t < .5 ? e(t * 2) / 2 : 1 - e(2 * (1 - t)) / 2
        });
        var n, s = {
            easeIn: e,
            easeOut: i,
            easeInOut: r
        };
        ht(t, (function(t) {
            Le[t] = j[t] = s;
            Le[n = t.toLowerCase()] = i;
            for (var e in s) Le[n + (e === "easeIn" ? ".in" : e === "easeOut" ? ".out" : ".inOut")] = Le[t + "." + e] = s[e]
        }));
        return s
    },
    We = function(t) {
        return function(e) {
            return e < .5 ? (1 - t(1 - e * 2)) / 2 : .5 + t(2 * (e - .5)) / 2
        }
    },
    He = function t(e, i, r) {
        var n = i >= 1 ? i : 1,
            s = (r || (e ? .3 : .45)) / (i < 1 ? i : 1),
            a = s / v * (Math.asin(1 / n) || 0),
            o = function(t) {
                return t === 1 ? 1 : n * Math.pow(2, -10 * t) * b((t - a) * s) + 1
            },
            u = e === "out" ? o : e === "in" ? function(t) {
                return 1 - o(1 - t)
            } : We(o);
        s = v / s;
        u.config = function(i, r) {
            return t(e, i, r)
        };
        return u
    },
    Ye = function t(e, i) {
        i === void 0 && (i = 1.70158);
        var r = function(t) {
                return t ? --t * t * ((i + 1) * t + i) + 1 : 0
            },
            n = e === "out" ? r : e === "in" ? function(t) {
                return 1 - r(1 - t)
            } : We(r);
        n.config = function(i) {
            return t(e, i)
        };
        return n
    };
ht("Linear,Quad,Cubic,Quart,Quint,Strong", (function(t, e) {
    var i = e < 5 ? e + 1 : e;
    Ge(t + ",Power" + (i - 1), e ? function(t) {
        return Math.pow(t, i)
    } : function(t) {
        return t
    }, (function(t) {
        return 1 - Math.pow(1 - t, i)
    }), (function(t) {
        return t < .5 ? Math.pow(t * 2, i) / 2 : 1 - Math.pow(2 * (1 - t), i) / 2
    }))
}));
Le.Linear.easeNone = Le.none = Le.Linear.easeIn;
Ge("Elastic", He("in"), He("out"), He());
(function(t, e) {
    var i = 1 / e,
        r = 2 * i,
        n = 2.5 * i,
        s = function(s) {
            return s < i ? t * s * s : s < r ? t * Math.pow(s - 1.5 / e, 2) + .75 : s < n ? t * (s -= 2.25 / e) * s + .9375 : t * Math.pow(s - 2.625 / e, 2) + .984375
        };
    Ge("Bounce", (function(t) {
        return 1 - s(1 - t)
    }), s)
})(7.5625, 2.75);
Ge("Expo", (function(t) {
    return Math.pow(2, 10 * (t - 1)) * t + t * t * t * t * t * t * (1 - t)
}));
Ge("Circ", (function(t) {
    return -(T(1 - t * t) - 1)
}));
Ge("Sine", (function(t) {
    return t === 1 ? 1 : 1 - w(t * g)
}));
Ge("Back", Ye("in"), Ye("out"), Ye());
Le.SteppedEase = Le.steps = j.SteppedEase = {
    config: function(t, e) {
        t === void 0 && (t = 1);
        var i = 1 / t,
            r = t + (e ? 0 : 1),
            n = e ? 1 : 0,
            s = 1 - m;
        return function(t) {
            return ((r * Xt(0, s, t) | 0) + n) * i
        }
    }
};
d.ease = Le["quad.out"];
ht("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", (function(t) {
    return st += t + "," + t + "Params,"
}));
var $e = function(t, e) {
    this.id = y++;
    t._gsap = this;
    this.target = t;
    this.harness = e;
    this.get = e ? e.get : ut;
    this.set = e ? e.getSetter : mi
};
var Je = function() {
    function t(t) {
        this.vars = t;
        this._delay = +t.delay || 0;
        if (this._repeat = t.repeat === Infinity ? -2 : t.repeat || 0) {
            this._rDelay = t.repeatDelay || 0;
            this._yoyo = !!t.yoyo || !!t.yoyoEase
        }
        this._ts = 1;
        Wt(this, +t.duration, 1, 1);
        this.data = t.data;
        if (n) {
            this._ctx = n;
            n.data.push(this)
        }
        _ || Pe.wake()
    }
    var e = t.prototype;
    e.delay = function(t) {
        if (t || t === 0) {
            this.parent && this.parent.smoothChildTiming && this.startTime(this._start + t - this._delay);
            this._delay = t;
            return this
        }
        return this._delay
    };
    e.duration = function(t) {
        return arguments.length ? this.totalDuration(this._repeat > 0 ? t + (t + this._rDelay) * this._repeat : t) : this.totalDuration() && this._dur
    };
    e.totalDuration = function(t) {
        if (!arguments.length) return this._tDur;
        this._dirty = 0;
        return Wt(this, this._repeat < 0 ? t : (t - this._repeat * this._rDelay) / (this._repeat + 1))
    };
    e.totalTime = function(t, e) {
        Ie();
        if (!arguments.length) return this._tTime;
        var i = this._dp;
        if (i && i.smoothChildTiming && this._ts) {
            Ft(this, t);
            !i._dp || i.parent || Ut(i, this);
            while (i && i.parent) {
                i.parent._time !== i._start + (i._ts >= 0 ? i._tTime / i._ts : (i.totalDuration() - i._tTime) / -i._ts) && i.totalTime(i._tTime, true);
                i = i.parent
            }!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && t < this._tDur || this._ts < 0 && t > 0 || !this._tDur && !t) && Bt(this._dp, this, this._start - this._delay)
        }
        if (this._tTime !== t || !this._dur && !e || this._initted && Math.abs(this._zTime) === m || !this._initted && this._dur && t || !t && !this._initted && (this.add || this._ptLookup)) {
            this._ts || (this._pTime = t);
            mt(this, t, e)
        }
        return this
    };
    e.time = function(t, e) {
        return arguments.length ? this.totalTime(Math.min(this.totalDuration(), t + Ot(this)) % (this._dur + this._rDelay) || (t ? this._dur : 0), e) : this._time
    };
    e.totalProgress = function(t, e) {
        return arguments.length ? this.totalTime(this.totalDuration() * t, e) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0
    };
    e.progress = function(t, e) {
        return arguments.length ? this.totalTime(this.duration() * (!this._yoyo || this.iteration() & 1 ? t : 1 - t) + Ot(this), e) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0
    };
    e.iteration = function(t, e) {
        var i = this.duration() + this._rDelay;
        return arguments.length ? this.totalTime(this._time + (t - 1) * i, e) : this._repeat ? Pt(this._tTime, i) + 1 : 1
    };
    e.timeScale = function(t, e) {
        if (!arguments.length) return this._rts === -m ? 0 : this._rts;
        if (this._rts === t) return this;
        var i = this.parent && this._ts ? It(this.parent._time, this) : this._tTime;
        this._rts = +t || 0;
        this._ts = this._ps || t === -m ? 0 : this._rts;
        this.totalTime(Xt(-Math.abs(this._delay), this.totalDuration(), i), e !== false);
        Lt(this);
        return Et(this)
    };
    e.paused = function(t) {
        if (!arguments.length) return this._ps;
        if (this._ps !== t) {
            this._ps = t;
            if (t) {
                this._pTime = this._tTime || Math.max(-this._delay, this.rawTime());
                this._ts = this._act = 0
            } else {
                Ie();
                this._ts = this._rts;
                this.totalTime(this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, this.progress() === 1 && Math.abs(this._zTime) !== m && (this._tTime -= m))
            }
        }
        return this
    };
    e.startTime = function(t) {
        if (arguments.length) {
            this._start = lt(t);
            var e = this.parent || this._dp;
            e && (e._sort || !this.parent) && Bt(e, this, this._start - this._delay);
            return this
        }
        return this._start
    };
    e.endTime = function(t) {
        return this._start + (R(t) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1)
    };
    e.rawTime = function(t) {
        var e = this.parent || this._dp;
        return e ? t && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? It(e.rawTime(t), this) : this._tTime : this._tTime
    };
    e.revert = function(t) {
        t === void 0 && (t = K);
        var e = r;
        r = t;
        if (pt(this)) {
            this.timeline && this.timeline.revert(t);
            this.totalTime(-.01, t.suppressEvents)
        }
        this.data !== "nested" && t.kill !== false && this.kill();
        r = e;
        return this
    };
    e.globalTime = function(t) {
        var e = this,
            i = arguments.length ? t : e.rawTime();
        while (e) {
            i = e._start + i / (Math.abs(e._ts) || 1);
            e = e._dp
        }
        return !this.parent && this._sat ? this._sat.globalTime(t) : i
    };
    e.repeat = function(t) {
        if (arguments.length) {
            this._repeat = t === Infinity ? -2 : t;
            return Ht(this)
        }
        return this._repeat === -2 ? Infinity : this._repeat
    };
    e.repeatDelay = function(t) {
        if (arguments.length) {
            var e = this._time;
            this._rDelay = t;
            Ht(this);
            return e ? this.time(e) : this
        }
        return this._rDelay
    };
    e.yoyo = function(t) {
        if (arguments.length) {
            this._yoyo = t;
            return this
        }
        return this._yoyo
    };
    e.seek = function(t, e) {
        return this.totalTime($t(this, t), R(e))
    };
    e.restart = function(t, e) {
        this.play().totalTime(t ? -this._delay : 0, R(e));
        this._dur || (this._zTime = -m);
        return this
    };
    e.play = function(t, e) {
        t != null && this.seek(t, e);
        return this.reversed(false).paused(false)
    };
    e.reverse = function(t, e) {
        t != null && this.seek(t || this.totalDuration(), e);
        return this.reversed(true).paused(false)
    };
    e.pause = function(t, e) {
        t != null && this.seek(t, e);
        return this.paused(true)
    };
    e.resume = function() {
        return this.paused(false)
    };
    e.reversed = function(t) {
        if (arguments.length) {
            !!t !== this.reversed() && this.timeScale(-this._rts || (t ? -m : 0));
            return this
        }
        return this._rts < 0
    };
    e.invalidate = function() {
        this._initted = this._act = 0;
        this._zTime = -m;
        return this
    };
    e.isActive = function() {
        var t, e = this.parent || this._dp,
            i = this._start;
        return !!(!e || this._ts && this._initted && e.isActive() && (t = e.rawTime(true)) >= i && t < this.endTime(true) - m)
    };
    e.eventCallback = function(t, e, i) {
        var r = this.vars;
        if (arguments.length > 1) {
            if (e) {
                r[t] = e;
                i && (r[t + "Params"] = i);
                t === "onUpdate" && (this._onUpdate = e)
            } else delete r[t];
            return this
        }
        return r[t]
    };
    e.then = function(t) {
        var e = this,
            i = e._prom;
        return new Promise((function(r) {
            var n = x(t) ? t : gt,
                s = function() {
                    var t = e.then;
                    e.then = null;
                    i && i();
                    x(n) && (n = n(e)) && (n.then || n === e) && (e.then = t);
                    r(n);
                    e.then = t
                };
            e._initted && e.totalProgress() === 1 && e._ts >= 0 || !e._tTime && e._ts < 0 ? s() : e._prom = s
        }))
    };
    e.kill = function() {
        be(this)
    };
    return t
}();
yt(Je.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: false,
    parent: null,
    _initted: false,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -m,
    _prom: 0,
    _ps: false,
    _rts: 1
});
var Ke = function(i) {
    e(n, i);

    function n(e, r) {
        var n;
        e === void 0 && (e = {});
        n = i.call(this, e) || this;
        n.labels = {};
        n.smoothChildTiming = !!e.smoothChildTiming;
        n.autoRemoveChildren = !!e.autoRemoveChildren;
        n._sort = R(e.sortChildren);
        s && Bt(e.parent || s, t(n), r);
        e.reversed && n.reverse();
        e.paused && n.paused(true);
        e.scrollTrigger && qt(t(n), e.scrollTrigger);
        return n
    }
    var a = n.prototype;
    a.to = function(t, e, i) {
        Jt(0, arguments, this);
        return this
    };
    a.from = function(t, e, i) {
        Jt(1, arguments, this);
        return this
    };
    a.fromTo = function(t, e, i, r) {
        Jt(2, arguments, this);
        return this
    };
    a.set = function(t, e, i) {
        e.duration = 0;
        e.parent = this;
        xt(e).repeatDelay || (e.repeat = 0);
        e.immediateRender = !!e.immediateRender;
        new li(t, e, $t(this, i), 1);
        return this
    };
    a.call = function(t, e, i) {
        return Bt(this, li.delayedCall(0, t, e), i)
    };
    a.staggerTo = function(t, e, i, r, n, s, a) {
        i.duration = e;
        i.stagger = i.stagger || r;
        i.onComplete = s;
        i.onCompleteParams = a;
        i.parent = this;
        new li(t, i, $t(this, n));
        return this
    };
    a.staggerFrom = function(t, e, i, r, n, s, a) {
        i.runBackwards = 1;
        xt(i).immediateRender = R(i.immediateRender);
        return this.staggerTo(t, e, i, r, n, s, a)
    };
    a.staggerFromTo = function(t, e, i, r, n, s, a, o) {
        r.startAt = i;
        xt(r).immediateRender = R(r.immediateRender);
        return this.staggerTo(t, e, r, n, s, a, o)
    };
    a.render = function(t, e, i) {
        var n, a, o, u, h, f, l, _, c, d, p, v, g = this._time,
            y = this._dirty ? this.totalDuration() : this._tDur,
            T = this._dur,
            w = t <= 0 ? 0 : lt(t),
            b = this._zTime < 0 !== t < 0 && (this._initted || !T);
        this !== s && w > y && t >= 0 && (w = y);
        if (w !== this._tTime || i || b) {
            if (g !== this._time && T) {
                w += this._time - g;
                t += this._time - g
            }
            n = w;
            c = this._start;
            _ = this._ts;
            f = !_;
            if (b) {
                T || (g = this._zTime);
                (t || !e) && (this._zTime = t)
            }
            if (this._repeat) {
                p = this._yoyo;
                h = T + this._rDelay;
                if (this._repeat < -1 && t < 0) return this.totalTime(h * 100 + t, e, i);
                n = lt(w % h);
                if (w === y) {
                    u = this._repeat;
                    n = T
                } else {
                    d = lt(w / h);
                    u = ~~d;
                    if (u && u === d) {
                        n = T;
                        u--
                    }
                    n > T && (n = T)
                }
                d = Pt(this._tTime, h);
                !g && this._tTime && d !== u && this._tTime - d * h - this._dur <= 0 && (d = u);
                if (p && u & 1) {
                    n = T - n;
                    v = 1
                }
                if (u !== d && !this._lock) {
                    var k = p && d & 1,
                        x = k === (p && u & 1);
                    u < d && (k = !k);
                    g = k ? 0 : w % T ? T : w;
                    this._lock = 1;
                    this.render(g || (v ? 0 : lt(u * h)), e, !T)._lock = 0;
                    this._tTime = w;
                    !e && this.parent && we(this, "onRepeat");
                    if (this.vars.repeatRefresh && !v) {
                        this.invalidate()._lock = 1;
                        d = u
                    }
                    if (g && g !== this._time || f !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) return this;
                    T = this._dur;
                    y = this._tDur;
                    if (x) {
                        this._lock = 2;
                        g = k ? T : -1e-4;
                        this.render(g, true);
                        this.vars.repeatRefresh && !v && this.invalidate()
                    }
                    this._lock = 0;
                    if (!this._ts && !f) return this;
                    Qe(this, v)
                }
            }
            if (this._hasPause && !this._forcing && this._lock < 2) {
                l = Gt(this, lt(g), lt(n));
                l && (w -= n - (n = l._start))
            }
            this._tTime = w;
            this._time = n;
            this._act = !_;
            if (!this._initted) {
                this._onUpdate = this.vars.onUpdate;
                this._initted = 1;
                this._zTime = t;
                g = 0
            }
            if (!g && w && T && !e && !d) {
                we(this, "onStart");
                if (this._tTime !== w) return this
            }
            if (n >= g && t >= 0) {
                a = this._first;
                while (a) {
                    o = a._next;
                    if ((a._act || n >= a._start) && a._ts && l !== a) {
                        if (a.parent !== this) return this.render(t, e, i);
                        a.render(a._ts > 0 ? (n - a._start) * a._ts : (a._dirty ? a.totalDuration() : a._tDur) + (n - a._start) * a._ts, e, i);
                        if (n !== this._time || !this._ts && !f) {
                            l = 0;
                            o && (w += this._zTime = -m);
                            break
                        }
                    }
                    a = o
                }
            } else {
                a = this._last;
                var D = t < 0 ? t : n;
                while (a) {
                    o = a._prev;
                    if ((a._act || D <= a._end) && a._ts && l !== a) {
                        if (a.parent !== this) return this.render(t, e, i);
                        a.render(a._ts > 0 ? (D - a._start) * a._ts : (a._dirty ? a.totalDuration() : a._tDur) + (D - a._start) * a._ts, e, i || r && pt(a));
                        if (n !== this._time || !this._ts && !f) {
                            l = 0;
                            o && (w += this._zTime = D ? -m : m);
                            break
                        }
                    }
                    a = o
                }
            }
            if (l && !e) {
                this.pause();
                l.render(n >= g ? 0 : -m)._zTime = n >= g ? 1 : -1;
                if (this._ts) {
                    this._start = c;
                    Lt(this);
                    return this.render(t, e, i)
                }
            }
            this._onUpdate && !e && we(this, "onUpdate", true);
            if ((w === y && this._tTime >= this.totalDuration() || !w && g) && (c === this._start || Math.abs(_) !== Math.abs(this._ts)) && !this._lock) {
                (t || !T) && (w === y && this._ts > 0 || !w && this._ts < 0) && Rt(this, 1);
                if (!e && !(t < 0 && !g) && (w || g || !y)) {
                    we(this, w === y && t >= 0 ? "onComplete" : "onReverseComplete", true);
                    this._prom && !(w < y && this.timeScale() > 0) && this._prom()
                }
            }
        }
        return this
    };
    a.add = function(t, e) {
        var i = this;
        D(e) || (e = $t(this, e, t));
        if (!(t instanceof Je)) {
            if (z(t)) {
                t.forEach((function(t) {
                    return i.add(t, e)
                }));
                return this
            }
            if (k(t)) return this.addLabel(t, e);
            if (!x(t)) return this;
            t = li.delayedCall(0, t)
        }
        return this !== t ? Bt(this, t, e) : this
    };
    a.getChildren = function(t, e, i, r) {
        t === void 0 && (t = true);
        e === void 0 && (e = true);
        i === void 0 && (i = true);
        r === void 0 && (r = -p);
        var n = [],
            s = this._first;
        while (s) {
            if (s._start >= r)
                if (s instanceof li) e && n.push(s);
                else {
                    i && n.push(s);
                    t && n.push.apply(n, s.getChildren(true, e, i))
                }
            s = s._next
        }
        return n
    };
    a.getById = function(t) {
        var e = this.getChildren(1, 1, 1),
            i = e.length;
        while (i--)
            if (e[i].vars.id === t) return e[i]
    };
    a.remove = function(t) {
        if (k(t)) return this.removeLabel(t);
        if (x(t)) return this.killTweensOf(t);
        t.parent === this && At(this, t);
        t === this._recent && (this._recent = this._last);
        return Ct(this)
    };
    a.totalTime = function(t, e) {
        if (!arguments.length) return this._tTime;
        this._forcing = 1;
        !this._dp && this._ts && (this._start = lt(Pe.time - (this._ts > 0 ? t / this._ts : (this.totalDuration() - t) / -this._ts)));
        i.prototype.totalTime.call(this, t, e);
        this._forcing = 0;
        return this
    };
    a.addLabel = function(t, e) {
        this.labels[t] = $t(this, e);
        return this
    };
    a.removeLabel = function(t) {
        delete this.labels[t];
        return this
    };
    a.addPause = function(t, e, i) {
        var r = li.delayedCall(0, e || Y, i);
        r.data = "isPause";
        this._hasPause = 1;
        return Bt(this, r, $t(this, t))
    };
    a.removePause = function(t) {
        var e = this._first;
        t = $t(this, t);
        while (e) {
            e._start === t && e.data === "isPause" && Rt(e);
            e = e._next
        }
    };
    a.killTweensOf = function(t, e, i) {
        var r = this.getTweensOf(t, i),
            n = r.length;
        while (n--) Xe !== r[n] && r[n].kill(t, e);
        return this
    };
    a.getTweensOf = function(t, e) {
        var i, r = [],
            n = ne(t),
            s = this._first,
            a = D(e);
        while (s) {
            s instanceof li ? ct(s._targets, n) && (a ? (!Xe || s._initted && s._ts) && s.globalTime(0) <= e && s.globalTime(s.totalDuration()) > e : !e || s.isActive()) && r.push(s) : (i = s.getTweensOf(n, e)).length && r.push.apply(r, i);
            s = s._next
        }
        return r
    };
    a.tweenTo = function(t, e) {
        e = e || {};
        var i, r = this,
            n = $t(r, t),
            s = e,
            a = s.startAt,
            o = s.onStart,
            u = s.onStartParams,
            h = s.immediateRender,
            f = li.to(r, yt({
                ease: e.ease || "none",
                lazy: false,
                immediateRender: false,
                time: n,
                overwrite: "auto",
                duration: e.duration || Math.abs((n - (a && "time" in a ? a.time : r._time)) / r.timeScale()) || m,
                onStart: function() {
                    r.pause();
                    if (!i) {
                        var t = e.duration || Math.abs((n - (a && "time" in a ? a.time : r._time)) / r.timeScale());
                        f._dur !== t && Wt(f, t, 0, 1).render(f._time, true, true);
                        i = 1
                    }
                    o && o.apply(f, u || [])
                }
            }, e));
        return h ? f.render(0) : f
    };
    a.tweenFromTo = function(t, e, i) {
        return this.tweenTo(e, yt({
            startAt: {
                time: $t(this, t)
            }
        }, i))
    };
    a.recent = function() {
        return this._recent
    };
    a.nextLabel = function(t) {
        t === void 0 && (t = this._time);
        return Te(this, $t(this, t))
    };
    a.previousLabel = function(t) {
        t === void 0 && (t = this._time);
        return Te(this, $t(this, t), 1)
    };
    a.currentLabel = function(t) {
        return arguments.length ? this.seek(t, true) : this.previousLabel(this._time + m)
    };
    a.shiftChildren = function(t, e, i) {
        i === void 0 && (i = 0);
        var r, n = this._first,
            s = this.labels;
        t = lt(t);
        while (n) {
            if (n._start >= i) {
                n._start += t;
                n._end += t
            }
            n = n._next
        }
        if (e)
            for (r in s) s[r] >= i && (s[r] += t);
        return Ct(this)
    };
    a.invalidate = function(t) {
        var e = this._first;
        this._lock = 0;
        while (e) {
            e.invalidate(t);
            e = e._next
        }
        return i.prototype.invalidate.call(this, t)
    };
    a.clear = function(t) {
        t === void 0 && (t = true);
        var e, i = this._first;
        while (i) {
            e = i._next;
            this.remove(i);
            i = e
        }
        this._dp && (this._time = this._tTime = this._pTime = 0);
        t && (this.labels = {});
        return Ct(this)
    };
    a.totalDuration = function(t) {
        var e, i, r, n = 0,
            a = this,
            o = a._last,
            u = p;
        if (arguments.length) return a.timeScale((a._repeat < 0 ? a.duration() : a.totalDuration()) / (a.reversed() ? -t : t));
        if (a._dirty) {
            r = a.parent;
            while (o) {
                e = o._prev;
                o._dirty && o.totalDuration();
                i = o._start;
                if (i > u && a._sort && o._ts && !a._lock) {
                    a._lock = 1;
                    Bt(a, o, i - o._delay, 1)._lock = 0
                } else u = i;
                if (i < 0 && o._ts) {
                    n -= i;
                    if (!r && !a._dp || r && r.smoothChildTiming) {
                        a._start += lt(i / a._ts);
                        a._time -= i;
                        a._tTime -= i
                    }
                    a.shiftChildren(-i, false, -Infinity);
                    u = 0
                }
                o._end > n && o._ts && (n = o._end);
                o = e
            }
            Wt(a, a === s && a._time > n ? a._time : n, 1, 1);
            a._dirty = 0
        }
        return a._tDur
    };
    n.updateRoot = function(t) {
        if (s._ts) {
            mt(s, It(t, s));
            f = Pe.frame
        }
        if (Pe.frame >= rt) {
            rt += c.autoSleep || 120;
            var e = s._first;
            if ((!e || !e._ts) && c.autoSleep && Pe._listeners.length < 2) {
                while (e && !e._ts) e = e._next;
                e || Pe.sleep()
            }
        }
    };
    return n
}(Je);
yt(Ke.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
});
var Xe, Ze, ti = function(t, e, i, r, n, s, a) {
        var o, u, h, f, l, _, c, d, p = new Di(this._pt, t, e, 0, 1, yi, null, n),
            m = 0,
            v = 0;
        p.b = i;
        p.e = r;
        i += "";
        r += "";
        (c = ~r.indexOf("random(")) && (r = ve(r));
        if (s) {
            d = [i, r];
            s(d, t, e);
            i = d[0];
            r = d[1]
        }
        u = i.match(U) || [];
        while (o = U.exec(r)) {
            f = o[0];
            l = r.substring(m, o.index);
            h ? h = (h + 1) % 5 : l.substr(-5) === "rgba(" && (h = 1);
            if (f !== u[v++]) {
                _ = parseFloat(u[v - 1]) || 0;
                p._pt = {
                    _next: p._pt,
                    p: l || v === 1 ? l : ",",
                    s: _,
                    c: f.charAt(1) === "=" ? _t(_, f) - _ : parseFloat(f) - _,
                    m: h && h < 4 ? Math.round : 0
                };
                m = U.lastIndex
            }
        }
        p.c = m < r.length ? r.substring(m, r.length) : "";
        p.fp = a;
        (B.test(r) || c) && (p.e = 0);
        this._pt = p;
        return p
    },
    ei = function(t, e, i, r, n, s, a, o, u, h) {
        x(r) && (r = r(n || 0, t, s));
        var f, l = t[e],
            _ = i !== "get" ? i : x(l) ? u ? t[e.indexOf("set") || !x(t["get" + e.substr(3)]) ? e : "get" + e.substr(3)](u) : t[e]() : l,
            d = x(l) ? u ? di : ci : _i;
        if (k(r)) {
            ~r.indexOf("random(") && (r = ve(r));
            if (r.charAt(1) === "=") {
                f = _t(_, r) + (Zt(_) || 0);
                (f || f === 0) && (r = f)
            }
        }
        if (!h || _ !== r || Ze) {
            if (!isNaN(_ * r) && r !== "") {
                f = new Di(this._pt, t, e, +_ || 0, r - (_ || 0), typeof l === "boolean" ? gi : vi, 0, d);
                u && (f.fp = u);
                a && f.modifier(a, this, t);
                return this._pt = f
            }!l && !(e in t) && G(e, r);
            return ti.call(this, t, e, _, r, d, o || c.stringFilter, u)
        }
    },
    ii = function(t, e, i, r, n) {
        x(t) && (t = ui(t, n, e, i, r));
        if (!A(t) || t.style && t.nodeType || z(t) || S(t)) return k(t) ? ui(t, n, e, i, r) : t;
        var s, a = {};
        for (s in t) a[s] = ui(t[s], n, e, i, r);
        return a
    },
    ri = function(t, e, i, r, n, s) {
        var a, o, u, h;
        if (et[t] && (a = new et[t]).init(n, a.rawVars ? e[t] : ii(e[t], r, n, s, i), i, r, s) !== false) {
            i._pt = o = new Di(i._pt, n, t, 0, 1, a.render, a, 0, a.priority);
            if (i !== l) {
                u = i._ptLookup[i._targets.indexOf(n)];
                h = a._props.length;
                while (h--) u[a._props[h]] = o
            }
        }
        return a
    },
    ni = function t(e, n, a) {
        var o, u, h, f, l, _, c, v, g, y, T, w, b, k = e.vars,
            x = k.ease,
            D = k.startAt,
            M = k.immediateRender,
            A = k.lazy,
            C = k.onUpdate,
            E = k.runBackwards,
            S = k.yoyoEase,
            z = k.keyframes,
            O = k.autoRevert,
            P = e._dur,
            I = e._startAt,
            L = e._targets,
            F = e.parent,
            U = F && F.data === "nested" ? F.vars.targets : L,
            B = e._overwrite === "auto" && !i,
            q = e.timeline;
        q && (!z || !x) && (x = "none");
        e._ease = Ve(x, d.ease);
        e._yEase = S ? je(Ve(S === true ? x : S, d.ease)) : 0;
        if (S && e._yoyo && !e._repeat) {
            S = e._yEase;
            e._yEase = e._ease;
            e._ease = S
        }
        e._from = !q && !!k.runBackwards;
        if (!q || z && !k.stagger) {
            v = L[0] ? ot(L[0]).harness : 0;
            w = v && k[v.prop];
            o = kt(k, X);
            if (I) {
                I._zTime < 0 && I.progress(1);
                n < 0 && E && M && !O ? I.render(-1, true) : I.revert(E && P ? J : $);
                I._lazy = 0
            }
            if (D) {
                Rt(e._startAt = li.set(L, yt({
                    data: "isStart",
                    overwrite: false,
                    parent: F,
                    immediateRender: true,
                    lazy: !I && R(A),
                    startAt: null,
                    delay: 0,
                    onUpdate: C && function() {
                        return we(e, "onUpdate")
                    },
                    stagger: 0
                }, D)));
                e._startAt._dp = 0;
                e._startAt._sat = e;
                n < 0 && (r || !M && !O) && e._startAt.revert(J);
                if (M && P && n <= 0 && a <= 0) {
                    n && (e._zTime = n);
                    return
                }
            } else if (E && P && !I) {
                n && (M = false);
                h = yt({
                    overwrite: false,
                    data: "isFromStart",
                    lazy: M && !I && R(A),
                    immediateRender: M,
                    stagger: 0,
                    parent: F
                }, o);
                w && (h[v.prop] = w);
                Rt(e._startAt = li.set(L, h));
                e._startAt._dp = 0;
                e._startAt._sat = e;
                n < 0 && (r ? e._startAt.revert(J) : e._startAt.render(-1, true));
                e._zTime = n;
                if (M) {
                    if (!n) return
                } else t(e._startAt, m, m)
            }
            e._pt = e._ptCache = 0;
            A = P && R(A) || A && !P;
            for (u = 0; u < L.length; u++) {
                l = L[u];
                c = l._gsap || at(L)[u]._gsap;
                e._ptLookup[u] = y = {};
                tt[c.id] && Z.length && dt();
                T = U === L ? u : U.indexOf(l);
                if (v && (g = new v).init(l, w || o, e, T, U) !== false) {
                    e._pt = f = new Di(e._pt, l, g.name, 0, 1, g.render, g, 0, g.priority);
                    g._props.forEach((function(t) {
                        y[t] = f
                    }));
                    g.priority && (_ = 1)
                }
                if (!v || w)
                    for (h in o) et[h] && (g = ri(h, o, e, T, l, U)) ? g.priority && (_ = 1) : y[h] = f = ei.call(e, l, h, "get", o[h], T, U, 0, k.stringFilter);
                e._op && e._op[u] && e.kill(l, e._op[u]);
                if (B && e._pt) {
                    Xe = e;
                    s.killTweensOf(l, y, e.globalTime(n));
                    b = !e.parent;
                    Xe = 0
                }
                e._pt && A && (tt[c.id] = 1)
            }
            _ && xi(e);
            e._onInit && e._onInit(e)
        }
        e._onUpdate = C;
        e._initted = (!e._op || e._pt) && !b;
        z && n <= 0 && q.render(p, true, true)
    },
    si = function(t, e, i, r, n, s, a, o) {
        var u, h, f, l, _ = (t._pt && t._ptCache || (t._ptCache = {}))[e];
        if (!_) {
            _ = t._ptCache[e] = [];
            f = t._ptLookup;
            l = t._targets.length;
            while (l--) {
                u = f[l][e];
                if (u && u.d && u.d._pt) {
                    u = u.d._pt;
                    while (u && u.p !== e && u.fp !== e) u = u._next
                }
                if (!u) {
                    Ze = 1;
                    t.vars[e] = "+=0";
                    ni(t, a);
                    Ze = 0;
                    return o ? W(e + " not eligible for reset") : 1
                }
                _.push(u)
            }
        }
        l = _.length;
        while (l--) {
            h = _[l];
            u = h._pt || h;
            u.s = !r && r !== 0 || n ? u.s + (r || 0) + s * u.c : r;
            u.c = i - u.s;
            h.e && (h.e = ft(i) + Zt(h.e));
            h.b && (h.b = u.s + Zt(h.b))
        }
    },
    ai = function(t, e) {
        var i, r, n, s, a = t[0] ? ot(t[0]).harness : 0,
            o = a && a.aliases;
        if (!o) return e;
        i = wt({}, e);
        for (r in o)
            if (r in i) {
                s = o[r].split(",");
                n = s.length;
                while (n--) i[s[n]] = i[r]
            }
        return i
    },
    oi = function(t, e, i, r) {
        var n, s, a = e.ease || r || "power1.inOut";
        if (z(e)) {
            s = i[t] || (i[t] = []);
            e.forEach((function(t, i) {
                return s.push({
                    t: i / (e.length - 1) * 100,
                    v: t,
                    e: a
                })
            }))
        } else
            for (n in e) {
                s = i[n] || (i[n] = []);
                n === "ease" || s.push({
                    t: parseFloat(t),
                    v: e[n],
                    e: a
                })
            }
    },
    ui = function(t, e, i, r, n) {
        return x(t) ? t.call(e, i, r, n) : k(t) && ~t.indexOf("random(") ? ve(t) : t
    },
    hi = st + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
    fi = {};
ht(hi + ",id,stagger,delay,duration,paused,scrollTrigger", (function(t) {
    return fi[t] = 1
}));
var li = function(n) {
    e(a, n);

    function a(e, r, a, o) {
        var u;
        if (typeof r === "number") {
            a.duration = r;
            r = a;
            a = null
        }
        u = n.call(this, o ? r : xt(r)) || this;
        var h, f, l, _, d, p, v, g, y = u.vars,
            T = y.duration,
            w = y.delay,
            b = y.immediateRender,
            k = y.stagger,
            x = y.overwrite,
            M = y.keyframes,
            C = y.defaults,
            O = y.scrollTrigger,
            P = y.yoyoEase,
            I = r.parent || s,
            L = (z(e) || S(e) ? D(e[0]) : "length" in r) ? [e] : ne(e);
        u._targets = L.length ? at(L) : W("GSAP target " + e + " not found. https://gsap.com", !c.nullTargetWarn) || [];
        u._ptLookup = [];
        u._overwrite = x;
        if (M || k || E(T) || E(w)) {
            r = u.vars;
            h = u.timeline = new Ke({
                data: "nested",
                defaults: C || {},
                targets: I && I.data === "nested" ? I.vars.targets : L
            });
            h.kill();
            h.parent = h._dp = t(u);
            h._start = 0;
            if (k || E(T) || E(w)) {
                _ = L.length;
                v = k && oe(k);
                if (A(k))
                    for (d in k)
                        if (~hi.indexOf(d)) {
                            g || (g = {});
                            g[d] = k[d]
                        }
                for (f = 0; f < _; f++) {
                    l = kt(r, fi);
                    l.stagger = 0;
                    P && (l.yoyoEase = P);
                    g && wt(l, g);
                    p = L[f];
                    l.duration = +ui(T, t(u), f, p, L);
                    l.delay = (+ui(w, t(u), f, p, L) || 0) - u._delay;
                    if (!k && _ === 1 && l.delay) {
                        u._delay = w = l.delay;
                        u._start += w;
                        l.delay = 0
                    }
                    h.to(p, l, v ? v(f, p, L) : 0);
                    h._ease = Le.none
                }
                h.duration() ? T = w = 0 : u.timeline = 0
            } else if (M) {
                xt(yt(h.vars.defaults, {
                    ease: "none"
                }));
                h._ease = Ve(M.ease || r.ease || "none");
                var F, U, B, q = 0;
                if (z(M)) {
                    M.forEach((function(t) {
                        return h.to(L, t, ">")
                    }));
                    h.duration()
                } else {
                    l = {};
                    for (d in M) d === "ease" || d === "easeEach" || oi(d, M[d], l, M.easeEach);
                    for (d in l) {
                        F = l[d].sort((function(t, e) {
                            return t.t - e.t
                        }));
                        q = 0;
                        for (f = 0; f < F.length; f++) {
                            U = F[f];
                            B = {
                                ease: U.e,
                                duration: (U.t - (f ? F[f - 1].t : 0)) / 100 * T
                            };
                            B[d] = U.v;
                            h.to(L, B, q);
                            q += B.duration
                        }
                    }
                    h.duration() < T && h.to({}, {
                        duration: T - h.duration()
                    })
                }
            }
            T || u.duration(T = h.duration())
        } else u.timeline = 0;
        if (x === true && !i) {
            Xe = t(u);
            s.killTweensOf(L);
            Xe = 0
        }
        Bt(I, t(u), a);
        r.reversed && u.reverse();
        r.paused && u.paused(true);
        if (b || !T && !M && u._start === lt(I._time) && R(b) && zt(t(u)) && I.data !== "nested") {
            u._tTime = -m;
            u.render(Math.max(0, -w) || 0)
        }
        O && qt(t(u), O);
        return u
    }
    var o = a.prototype;
    o.render = function(t, e, i) {
        var r, n, s, a, o, u, h, f, l, _ = this._time,
            c = this._tDur,
            d = this._dur,
            p = t < 0,
            v = t > c - m && !p ? c : t < m ? 0 : t;
        if (d) {
            if (v !== this._tTime || !t || i || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== p || this._lazy) {
                r = v;
                f = this.timeline;
                if (this._repeat) {
                    a = d + this._rDelay;
                    if (this._repeat < -1 && p) return this.totalTime(a * 100 + t, e, i);
                    r = lt(v % a);
                    if (v === c) {
                        s = this._repeat;
                        r = d
                    } else {
                        o = lt(v / a);
                        s = ~~o;
                        if (s && s === o) {
                            r = d;
                            s--
                        } else r > d && (r = d)
                    }
                    u = this._yoyo && s & 1;
                    if (u) {
                        l = this._yEase;
                        r = d - r
                    }
                    o = Pt(this._tTime, a);
                    if (r === _ && !i && this._initted && s === o) {
                        this._tTime = v;
                        return this
                    }
                    if (s !== o) {
                        f && this._yEase && Qe(f, u);
                        if (this.vars.repeatRefresh && !u && !this._lock && r !== a && this._initted) {
                            this._lock = i = 1;
                            this.render(lt(a * s), true).invalidate()._lock = 0
                        }
                    }
                }
                if (!this._initted) {
                    if (Nt(this, p ? t : r, i, e, v)) {
                        this._tTime = 0;
                        return this
                    }
                    if (_ !== this._time && !(i && this.vars.repeatRefresh && s !== o)) return this;
                    if (d !== this._dur) return this.render(t, e, i)
                }
                this._tTime = v;
                this._time = r;
                if (!this._act && this._ts) {
                    this._act = 1;
                    this._lazy = 0
                }
                this.ratio = h = (l || this._ease)(r / d);
                this._from && (this.ratio = h = 1 - h);
                if (!_ && v && !e && !o) {
                    we(this, "onStart");
                    if (this._tTime !== v) return this
                }
                n = this._pt;
                while (n) {
                    n.r(h, n.d);
                    n = n._next
                }
                f && f.render(t < 0 ? t : f._dur * f._ease(r / this._dur), e, i) || this._startAt && (this._zTime = t);
                if (this._onUpdate && !e) {
                    p && St(this, t, e, i);
                    we(this, "onUpdate")
                }
                this._repeat && s !== o && this.vars.onRepeat && !e && this.parent && we(this, "onRepeat");
                if ((v === this._tDur || !v) && this._tTime === v) {
                    p && !this._onUpdate && St(this, t, true, true);
                    (t || !d) && (v === this._tDur && this._ts > 0 || !v && this._ts < 0) && Rt(this, 1);
                    if (!e && !(p && !_) && (v || _ || u)) {
                        we(this, v === c ? "onComplete" : "onReverseComplete", true);
                        this._prom && !(v < c && this.timeScale() > 0) && this._prom()
                    }
                }
            }
        } else Vt(this, t, e, i);
        return this
    };
    o.targets = function() {
        return this._targets
    };
    o.invalidate = function(t) {
        (!t || !this.vars.runBackwards) && (this._startAt = 0);
        this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0;
        this._ptLookup = [];
        this.timeline && this.timeline.invalidate(t);
        return n.prototype.invalidate.call(this, t)
    };
    o.resetTo = function(t, e, i, r, n) {
        _ || Pe.wake();
        this._ts || this.play();
        var s, a = Math.min(this._dur, (this._dp._time - this._start) * this._ts);
        this._initted || ni(this, a);
        s = this._ease(a / this._dur);
        if (si(this, t, e, i, r, s, a, n)) return this.resetTo(t, e, i, r, 1);
        Ft(this, 0);
        this.parent || Mt(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0);
        return this.render(0)
    };
    o.kill = function(t, e) {
        e === void 0 && (e = "all");
        if (!t && (!e || e === "all")) {
            this._lazy = this._pt = 0;
            this.parent ? be(this) : this.scrollTrigger && this.scrollTrigger.kill(!!r);
            return this
        }
        if (this.timeline) {
            var i = this.timeline.totalDuration();
            this.timeline.killTweensOf(t, e, Xe && Xe.vars.overwrite !== true)._first || be(this);
            this.parent && i !== this.timeline.totalDuration() && Wt(this, this._dur * this.timeline._tDur / i, 0, 1);
            return this
        }
        var n, s, a, o, u, h, f, l = this._targets,
            _ = t ? ne(t) : l,
            c = this._ptLookup,
            d = this._pt;
        if ((!e || e === "all") && Dt(l, _)) {
            e === "all" && (this._pt = 0);
            return be(this)
        }
        n = this._op = this._op || [];
        if (e !== "all") {
            if (k(e)) {
                u = {};
                ht(e, (function(t) {
                    return u[t] = 1
                }));
                e = u
            }
            e = ai(l, e)
        }
        f = l.length;
        while (f--)
            if (~_.indexOf(l[f])) {
                s = c[f];
                if (e === "all") {
                    n[f] = e;
                    o = s;
                    a = {}
                } else {
                    a = n[f] = n[f] || {};
                    o = e
                }
                for (u in o) {
                    h = s && s[u];
                    if (h) {
                        "kill" in h.d && h.d.kill(u) !== true || At(this, h, "_pt");
                        delete s[u]
                    }
                    a !== "all" && (a[u] = 1)
                }
            }
        this._initted && !this._pt && d && be(this);
        return this
    };
    a.to = function(t, e) {
        return new a(t, e, arguments[2])
    };
    a.from = function(t, e) {
        return Jt(1, arguments)
    };
    a.delayedCall = function(t, e, i, r) {
        return new a(e, 0, {
            immediateRender: false,
            lazy: false,
            overwrite: false,
            delay: t,
            onComplete: e,
            onReverseComplete: e,
            onCompleteParams: i,
            onReverseCompleteParams: i,
            callbackScope: r
        })
    };
    a.fromTo = function(t, e, i) {
        return Jt(2, arguments)
    };
    a.set = function(t, e) {
        e.duration = 0;
        e.repeatDelay || (e.repeat = 0);
        return new a(t, e)
    };
    a.killTweensOf = function(t, e, i) {
        return s.killTweensOf(t, e, i)
    };
    return a
}(Je);
yt(li.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
});
ht("staggerTo,staggerFrom,staggerFromTo", (function(t) {
    li[t] = function() {
        var e = new Ke,
            i = ee.call(arguments, 0);
        i.splice(t === "staggerFromTo" ? 5 : 4, 0, 0);
        return e[t].apply(e, i)
    }
}));
var _i = function(t, e, i) {
        return t[e] = i
    },
    ci = function(t, e, i) {
        return t[e](i)
    },
    di = function(t, e, i, r) {
        return t[e](r.fp, i)
    },
    pi = function(t, e, i) {
        return t.setAttribute(e, i)
    },
    mi = function(t, e) {
        return x(t[e]) ? ci : M(t[e]) && t.setAttribute ? pi : _i
    },
    vi = function(t, e) {
        return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e6) / 1e6, e)
    },
    gi = function(t, e) {
        return e.set(e.t, e.p, !!(e.s + e.c * t), e)
    },
    yi = function(t, e) {
        var i = e._pt,
            r = "";
        if (!t && e.b) r = e.b;
        else if (t === 1 && e.e) r = e.e;
        else {
            while (i) {
                r = i.p + (i.m ? i.m(i.s + i.c * t) : Math.round((i.s + i.c * t) * 1e4) / 1e4) + r;
                i = i._next
            }
            r += e.c
        }
        e.set(e.t, e.p, r, e)
    },
    Ti = function(t, e) {
        var i = e._pt;
        while (i) {
            i.r(t, i.d);
            i = i._next
        }
    },
    wi = function(t, e, i, r) {
        var n, s = this._pt;
        while (s) {
            n = s._next;
            s.p === r && s.modifier(t, e, i);
            s = n
        }
    },
    bi = function(t) {
        var e, i, r = this._pt;
        while (r) {
            i = r._next;
            r.p === t && !r.op || r.op === t ? At(this, r, "_pt") : r.dep || (e = 1);
            r = i
        }
        return !e
    },
    ki = function(t, e, i, r) {
        r.mSet(t, e, r.m.call(r.tween, i, r.mt), r)
    },
    xi = function(t) {
        var e, i, r, n, s = t._pt;
        while (s) {
            e = s._next;
            i = r;
            while (i && i.pr > s.pr) i = i._next;
            (s._prev = i ? i._prev : n) ? s._prev._next = s: r = s;
            (s._next = i) ? i._prev = s: n = s;
            s = e
        }
        t._pt = r
    };
var Di = function() {
    function t(t, e, i, r, n, s, a, o, u) {
        this.t = e;
        this.s = r;
        this.c = n;
        this.p = i;
        this.r = s || vi;
        this.d = a || this;
        this.set = o || _i;
        this.pr = u || 0;
        this._next = t;
        t && (t._prev = this)
    }
    var e = t.prototype;
    e.modifier = function(t, e, i) {
        this.mSet = this.mSet || this.set;
        this.set = ki;
        this.m = t;
        this.mt = i;
        this.tween = e
    };
    return t
}();
ht(st + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger", (function(t) {
    return X[t] = 1
}));
j.TweenMax = j.TweenLite = li;
j.TimelineLite = j.TimelineMax = Ke;
s = new Ke({
    sortChildren: false,
    defaults: d,
    autoRemoveChildren: true,
    id: "root",
    smoothChildTiming: true
});
c.stringFilter = Oe;
var Mi = [],
    Ai = {},
    Ri = [],
    Ci = 0,
    Ei = 0,
    Si = function(t) {
        return (Ai[t] || Ri).map((function(t) {
            return t()
        }))
    },
    zi = function() {
        var t = Date.now(),
            e = [];
        if (t - Ci > 2) {
            Si("matchMediaInit");
            Mi.forEach((function(t) {
                var i, r, n, s, o = t.queries,
                    u = t.conditions;
                for (r in o) {
                    i = a.matchMedia(o[r]).matches;
                    i && (n = 1);
                    if (i !== u[r]) {
                        u[r] = i;
                        s = 1
                    }
                }
                if (s) {
                    t.revert();
                    n && e.push(t)
                }
            }));
            Si("matchMediaRevert");
            e.forEach((function(t) {
                return t.onMatch(t, (function(e) {
                    return t.add(null, e)
                }))
            }));
            Ci = t;
            Si("matchMedia")
        }
    };
var Oi = function() {
    function t(t, e) {
        this.selector = e && se(e);
        this.data = [];
        this._r = [];
        this.isReverted = false;
        this.id = Ei++;
        t && this.add(t)
    }
    var e = t.prototype;
    e.add = function(t, e, i) {
        if (x(t)) {
            i = e;
            e = t;
            t = x
        }
        var r = this,
            s = function() {
                var t, s = n,
                    a = r.selector;
                s && s !== r && s.data.push(r);
                i && (r.selector = se(i));
                n = r;
                t = e.apply(r, arguments);
                x(t) && r._r.push(t);
                n = s;
                r.selector = a;
                r.isReverted = false;
                return t
            };
        r.last = s;
        return t === x ? s(r, (function(t) {
            return r.add(null, t)
        })) : t ? r[t] = s : s
    };
    e.ignore = function(t) {
        var e = n;
        n = null;
        t(this);
        n = e
    };
    e.getTweens = function() {
        var e = [];
        this.data.forEach((function(i) {
            return i instanceof t ? e.push.apply(e, i.getTweens()) : i instanceof li && !(i.parent && i.parent.data === "nested") && e.push(i)
        }));
        return e
    };
    e.clear = function() {
        this._r.length = this.data.length = 0
    };
    e.kill = function(t, e) {
        var i = this;
        t ? function() {
            var e, r = i.getTweens(),
                n = i.data.length;
            while (n--) {
                e = i.data[n];
                if (e.data === "isFlip") {
                    e.revert();
                    e.getChildren(true, true, false).forEach((function(t) {
                        return r.splice(r.indexOf(t), 1)
                    }))
                }
            }
            r.map((function(t) {
                return {
                    g: t._dur || t._delay || t._sat && !t._sat.vars.immediateRender ? t.globalTime(0) : -Infinity,
                    t: t
                }
            })).sort((function(t, e) {
                return e.g - t.g || -Infinity
            })).forEach((function(e) {
                return e.t.revert(t)
            }));
            n = i.data.length;
            while (n--) {
                e = i.data[n];
                if (e instanceof Ke) {
                    if (e.data !== "nested") {
                        e.scrollTrigger && e.scrollTrigger.revert();
                        e.kill()
                    }
                } else !(e instanceof li) && e.revert && e.revert(t)
            }
            i._r.forEach((function(e) {
                return e(t, i)
            }));
            i.isReverted = true
        }() : this.data.forEach((function(t) {
            return t.kill && t.kill()
        }));
        this.clear();
        if (e) {
            var r = Mi.length;
            while (r--) Mi[r].id === this.id && Mi.splice(r, 1)
        }
    };
    e.revert = function(t) {
        this.kill(t || {})
    };
    return t
}();
var Pi = function() {
    function t(t) {
        this.contexts = [];
        this.scope = t;
        n && n.data.push(this)
    }
    var e = t.prototype;
    e.add = function(t, e, i) {
        A(t) || (t = {
            matches: t
        });
        var r, s, o, u = new Oi(0, i || this.scope),
            h = u.conditions = {};
        n && !u.selector && (u.selector = n.selector);
        this.contexts.push(u);
        e = u.add("onMatch", e);
        u.queries = t;
        for (s in t)
            if (s === "all") o = 1;
            else {
                r = a.matchMedia(t[s]);
                if (r) {
                    Mi.indexOf(u) < 0 && Mi.push(u);
                    (h[s] = r.matches) && (o = 1);
                    r.addListener ? r.addListener(zi) : r.addEventListener("change", zi)
                }
            }
        o && e(u, (function(t) {
            return u.add(null, t)
        }));
        return this
    };
    e.revert = function(t) {
        this.kill(t || {})
    };
    e.kill = function(t) {
        this.contexts.forEach((function(e) {
            return e.kill(t, true)
        }))
    };
    return t
}();
var Ii = {
    registerPlugin: function() {
        for (var t = arguments.length, e = new Array(t), i = 0; i < t; i++) e[i] = arguments[i];
        e.forEach((function(t) {
            return xe(t)
        }))
    },
    timeline: function(t) {
        return new Ke(t)
    },
    getTweensOf: function(t, e) {
        return s.getTweensOf(t, e)
    },
    getProperty: function(t, e, i, r) {
        k(t) && (t = ne(t)[0]);
        var n = ot(t || {}).get,
            s = i ? gt : vt;
        i === "native" && (i = "");
        return t ? e ? s((et[e] && et[e].get || n)(t, e, i, r)) : function(e, i, r) {
            return s((et[e] && et[e].get || n)(t, e, i, r))
        } : t
    },
    quickSetter: function(t, e, i) {
        t = ne(t);
        if (t.length > 1) {
            var r = t.map((function(t) {
                    return Bi.quickSetter(t, e, i)
                })),
                n = r.length;
            return function(t) {
                var e = n;
                while (e--) r[e](t)
            }
        }
        t = t[0] || {};
        var s = et[e],
            a = ot(t),
            o = a.harness && (a.harness.aliases || {})[e] || e,
            u = s ? function(e) {
                var r = new s;
                l._pt = 0;
                r.init(t, i ? e + i : e, l, 0, [t]);
                r.render(1, r);
                l._pt && Ti(1, l)
            } : a.set(t, o);
        return s ? u : function(e) {
            return u(t, o, i ? e + i : e, a, 1)
        }
    },
    quickTo: function(t, e, i) {
        var r;
        var n = Bi.to(t, yt((r = {}, r[e] = "+=0.1", r.paused = true, r.stagger = 0, r), i || {})),
            s = function(t, i, r) {
                return n.resetTo(e, t, i, r)
            };
        s.tween = n;
        return s
    },
    isTweening: function(t) {
        return s.getTweensOf(t, true).length > 0
    },
    defaults: function(t) {
        t && t.ease && (t.ease = Ve(t.ease, d.ease));
        return bt(d, t || {})
    },
    config: function(t) {
        return bt(c, t || {})
    },
    registerEffect: function(t) {
        var e = t.name,
            i = t.effect,
            r = t.plugins,
            n = t.defaults,
            s = t.extendTimeline;
        (r || "").split(",").forEach((function(t) {
            return t && !et[t] && !j[t] && W(e + " effect requires " + t + " plugin.")
        }));
        it[e] = function(t, e, r) {
            return i(ne(t), yt(e || {}, n), r)
        };
        s && (Ke.prototype[e] = function(t, i, r) {
            return this.add(it[e](t, A(i) ? i : (r = i) && {}, this), r)
        })
    },
    registerEase: function(t, e) {
        Le[t] = Ve(e)
    },
    parseEase: function(t, e) {
        return arguments.length ? Ve(t, e) : Le
    },
    getById: function(t) {
        return s.getById(t)
    },
    exportRoot: function(t, e) {
        t === void 0 && (t = {});
        var i, r, n = new Ke(t);
        n.smoothChildTiming = R(t.smoothChildTiming);
        s.remove(n);
        n._dp = 0;
        n._time = n._tTime = s._time;
        i = s._first;
        while (i) {
            r = i._next;
            !e && !i._dur && i instanceof li && i.vars.onComplete === i._targets[0] || Bt(n, i, i._start - i._delay);
            i = r
        }
        Bt(s, n, 0);
        return n
    },
    context: function(t, e) {
        return t ? new Oi(t, e) : n
    },
    matchMedia: function(t) {
        return new Pi(t)
    },
    matchMediaRefresh: function() {
        return Mi.forEach((function(t) {
            var e, i, r = t.conditions;
            for (i in r)
                if (r[i]) {
                    r[i] = false;
                    e = 1
                }
            e && t.revert()
        })) || zi()
    },
    addEventListener: function(t, e) {
        var i = Ai[t] || (Ai[t] = []);
        ~i.indexOf(e) || i.push(e)
    },
    removeEventListener: function(t, e) {
        var i = Ai[t],
            r = i && i.indexOf(e);
        r >= 0 && i.splice(r, 1)
    },
    utils: {
        wrap: pe,
        wrapYoyo: me,
        distribute: oe,
        random: fe,
        snap: he,
        normalize: ce,
        getUnit: Zt,
        clamp: te,
        splitColor: Re,
        toArray: ne,
        selector: se,
        mapRange: ge,
        pipe: le,
        unitize: _e,
        interpolate: ye,
        shuffle: ae
    },
    install: V,
    effects: it,
    ticker: Pe,
    updateRoot: Ke.updateRoot,
    plugins: et,
    globalTimeline: s,
    core: {
        PropTween: Di,
        globals: H,
        Tween: li,
        Timeline: Ke,
        Animation: Je,
        getCache: ot,
        _removeLinkedListItem: At,
        reverting: function() {
            return r
        },
        context: function(t) {
            if (t && n) {
                n.data.push(t);
                t._ctx = n
            }
            return n
        },
        suppressOverwrites: function(t) {
            return i = t
        }
    }
};
ht("to,from,fromTo,delayedCall,set,killTweensOf", (function(t) {
    return Ii[t] = li[t]
}));
Pe.add(Ke.updateRoot);
l = Ii.to({}, {
    duration: 0
});
var Li = function(t, e) {
        var i = t._pt;
        while (i && i.p !== e && i.op !== e && i.fp !== e) i = i._next;
        return i
    },
    Fi = function(t, e) {
        var i, r, n, s = t._targets;
        for (i in e) {
            r = s.length;
            while (r--) {
                n = t._ptLookup[r][i];
                if (n && (n = n.d)) {
                    n._pt && (n = Li(n, i));
                    n && n.modifier && n.modifier(e[i], t, s[r], i)
                }
            }
        }
    },
    Ui = function(t, e) {
        return {
            name: t,
            headless: 1,
            rawVars: 1,
            init: function(t, i, r) {
                r._onInit = function(t) {
                    var r, n;
                    if (k(i)) {
                        r = {};
                        ht(i, (function(t) {
                            return r[t] = 1
                        }));
                        i = r
                    }
                    if (e) {
                        r = {};
                        for (n in i) r[n] = e(i[n]);
                        i = r
                    }
                    Fi(t, i)
                }
            }
        }
    };
var Bi = Ii.registerPlugin({
    name: "attr",
    init: function(t, e, i, r, n) {
        var s, a, o;
        this.tween = i;
        for (s in e) {
            o = t.getAttribute(s) || "";
            a = this.add(t, "setAttribute", (o || 0) + "", e[s], r, n, 0, 0, s);
            a.op = s;
            a.b = o;
            this._props.push(s)
        }
    },
    render: function(t, e) {
        var i = e._pt;
        while (i) {
            r ? i.set(i.t, i.p, i.b, i) : i.r(t, i.d);
            i = i._next
        }
    }
}, {
    name: "endArray",
    headless: 1,
    init: function(t, e) {
        var i = e.length;
        while (i--) this.add(t, i, t[i] || 0, e[i], 0, 0, 0, 0, 0, 1)
    }
}, Ui("roundProps", ue), Ui("modifiers"), Ui("snap", he)) || Ii;
li.version = Ke.version = Bi.version = "3.14.2";
h = 1;
C() && Ie();
var qi = Le.Power0,
    Ni = Le.Power1,
    ji = Le.Power2,
    Qi = Le.Power3,
    Vi = Le.Power4,
    Gi = Le.Linear,
    Wi = Le.Quad,
    Hi = Le.Cubic,
    Yi = Le.Quart,
    $i = Le.Quint,
    Ji = Le.Strong,
    Ki = Le.Elastic,
    Xi = Le.Back,
    Zi = Le.SteppedEase,
    tr = Le.Bounce,
    er = Le.Sine,
    ir = Le.Expo,
    rr = Le.Circ;
export {
    Je as Animation, Xi as Back, tr as Bounce, rr as Circ, Hi as Cubic, Ki as Elastic, ir as Expo, $e as GSCache, Gi as Linear, qi as Power0, Ni as Power1, ji as Power2, Qi as Power3, Vi as Power4, Di as PropTween, Wi as Quad, Yi as Quart, $i as Quint, er as Sine, Zi as SteppedEase, Ji as Strong, Ke as Timeline, Ke as TimelineLite, Ke as TimelineMax, li as Tween, li as TweenLite, li as TweenMax, ri as _checkPlugin, Se as _colorExp, Oe as _colorStringFilter, c as _config, ht as _forEachName, ot as _getCache, ut as _getProperty, mi as _getSetter, k as _isString, M as _isUndefined, G as _missingPlugin, L as _numExp, F as _numWithUnitExp, _t as _parseRelative, et as _plugins, B as _relExp, At as _removeLinkedListItem, yi as _renderComplexString, ve as _replaceRandom, ft as _round, ue as _roundModifier, yt as _setDefaults, xi as _sortPropTweensByPriority, Pe as _ticker, te as clamp, Bi as
    default, oe as distribute, Zt as getUnit, Bi as gsap, ye as interpolate, ge as mapRange, ce as normalize, le as pipe, fe as random, se as selector, ae as shuffle, he as snap, Re as splitColor, ne as toArray, _e as unitize, pe as wrap, me as wrapYoyo
};
//# sourceMappingURL=gsap-core.js.map