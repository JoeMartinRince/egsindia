import {
    gsap as t,
    PropTween as e,
    _round as r,
    _ticker as i,
    _getCache as n,
    _getProperty as s,
    _renderComplexString as a,
    _colorStringFilter as o,
    _numWithUnitExp as f,
    _parseRelative as l,
    _config as p,
    _relExp as u,
    _numExp as c,
    GSCache as h,
    getUnit as g,
    _isString as d,
    _forEachName as m,
    _getSetter as v,
    _isUndefined as y,
    _plugins as x,
    _checkPlugin as b,
    _replaceRandom as O,
    _colorExp as w,
    _missingPlugin as _,
    _sortPropTweensByPriority as M
} from "./gsap-core.js";
var P, C, A, F, Y, z, S, T, X = function() {
        return typeof window !== "undefined"
    },
    k = {},
    B = 180 / Math.PI,
    E = Math.PI / 180,
    I = Math.atan2,
    N = 1e8,
    D = /([A-Z])/g,
    V = /(left|right|width|margin|padding|x)/i,
    j = /[\s,\(]\S/,
    q = {
        autoAlpha: "opacity,visibility",
        scale: "scaleX,scaleY",
        alpha: "opacity"
    },
    L = function(t, e) {
        return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e)
    },
    R = function(t, e) {
        return e.set(e.t, e.p, t === 1 ? e.e : Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e)
    },
    W = function(t, e) {
        return e.set(e.t, e.p, t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b, e)
    },
    Z = function(t, e) {
        return e.set(e.t, e.p, t === 1 ? e.e : t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b, e)
    },
    G = function(t, e) {
        var r = e.s + e.c * t;
        e.set(e.t, e.p, ~~(r + (r < 0 ? -.5 : .5)) + e.u, e)
    },
    H = function(t, e) {
        return e.set(e.t, e.p, t ? e.e : e.b, e)
    },
    $ = function(t, e) {
        return e.set(e.t, e.p, t !== 1 ? e.b : e.e, e)
    },
    U = function(t, e, r) {
        return t.style[e] = r
    },
    J = function(t, e, r) {
        return t.style.setProperty(e, r)
    },
    K = function(t, e, r) {
        return t._gsap[e] = r
    },
    Q = function(t, e, r) {
        return t._gsap.scaleX = t._gsap.scaleY = r
    },
    tt = function(t, e, r, i, n) {
        var s = t._gsap;
        s.scaleX = s.scaleY = r;
        s.renderTransform(n, s)
    },
    et = function(t, e, r, i, n) {
        var s = t._gsap;
        s[e] = r;
        s.renderTransform(n, s)
    },
    rt = "transform",
    it = rt + "Origin",
    nt = function t(e, r) {
        var i = this;
        var n = this.target,
            s = n.style,
            a = n._gsap;
        if (e in k && s) {
            this.tfm = this.tfm || {};
            if (e === "transform") return q.transform.split(",").forEach((function(e) {
                return t.call(i, e, r)
            }));
            e = q[e] || e;
            ~e.indexOf(",") ? e.split(",").forEach((function(t) {
                return i.tfm[t] = wt(n, t)
            })) : this.tfm[e] = a.x ? a[e] : wt(n, e);
            e === it && (this.tfm.zOrigin = a.zOrigin);
            if (this.props.indexOf(rt) >= 0) return;
            if (a.svg) {
                this.svgo = n.getAttribute("data-svg-origin");
                this.props.push(it, r, "")
            }
            e = rt
        }(s || r) && this.props.push(e, r, s[e])
    },
    st = function(t) {
        if (t.translate) {
            t.removeProperty("translate");
            t.removeProperty("scale");
            t.removeProperty("rotate")
        }
    },
    at = function() {
        var t, e, r = this.props,
            i = this.target,
            n = i.style,
            s = i._gsap;
        for (t = 0; t < r.length; t += 3) r[t + 1] ? r[t + 1] === 2 ? i[r[t]](r[t + 2]) : i[r[t]] = r[t + 2] : r[t + 2] ? n[r[t]] = r[t + 2] : n.removeProperty(r[t].substr(0, 2) === "--" ? r[t] : r[t].replace(D, "-$1").toLowerCase());
        if (this.tfm) {
            for (e in this.tfm) s[e] = this.tfm[e];
            if (s.svg) {
                s.renderTransform();
                i.setAttribute("data-svg-origin", this.svgo || "")
            }
            t = S();
            if ((!t || !t.isStart) && !n[rt]) {
                st(n);
                if (s.zOrigin && n[it]) {
                    n[it] += " " + s.zOrigin + "px";
                    s.zOrigin = 0;
                    s.renderTransform()
                }
                s.uncache = 1
            }
        }
    },
    ot = function(e, r) {
        var i = {
            target: e,
            props: [],
            revert: at,
            save: nt
        };
        e._gsap || t.core.getCache(e);
        r && e.style && e.nodeType && r.split(",").forEach((function(t) {
            return i.save(t)
        }));
        return i
    },
    ft = function(t, e) {
        var r = C.createElementNS ? C.createElementNS((e || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t) : C.createElement(t);
        return r && r.style ? r : C.createElement(t)
    },
    lt = function t(e, r, i) {
        var n = getComputedStyle(e);
        return n[r] || n.getPropertyValue(r.replace(D, "-$1").toLowerCase()) || n.getPropertyValue(r) || !i && t(e, ut(r) || r, 1) || ""
    },
    pt = "O,Moz,ms,Ms,Webkit".split(","),
    ut = function(t, e, r) {
        var i = e || Y,
            n = i.style,
            s = 5;
        if (t in n && !r) return t;
        t = t.charAt(0).toUpperCase() + t.substr(1);
        while (s-- && !(pt[s] + t in n));
        return s < 0 ? null : (s === 3 ? "ms" : s >= 0 ? pt[s] : "") + t
    },
    ct = function() {
        if (X() && window.document) {
            P = window;
            C = P.document;
            A = C.documentElement;
            Y = ft("div") || {
                style: {}
            };
            ft("div");
            rt = ut(rt);
            it = rt + "Origin";
            Y.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0";
            T = !!ut("perspective");
            S = t.core.reverting;
            F = 1
        }
    },
    ht = function(t) {
        var e, r = t.ownerSVGElement,
            i = ft("svg", r && r.getAttribute("xmlns") || "http://www.w3.org/2000/svg"),
            n = t.cloneNode(true);
        n.style.display = "block";
        i.appendChild(n);
        A.appendChild(i);
        try {
            e = n.getBBox()
        } catch (t) {}
        i.removeChild(n);
        A.removeChild(i);
        return e
    },
    gt = function(t, e) {
        var r = e.length;
        while (r--)
            if (t.hasAttribute(e[r])) return t.getAttribute(e[r])
    },
    dt = function(t) {
        var e, r;
        try {
            e = t.getBBox()
        } catch (i) {
            e = ht(t);
            r = 1
        }
        e && (e.width || e.height) || r || (e = ht(t));
        return !e || e.width || e.x || e.y ? e : {
            x: +gt(t, ["x", "cx", "x1"]) || 0,
            y: +gt(t, ["y", "cy", "y1"]) || 0,
            width: 0,
            height: 0
        }
    },
    mt = function(t) {
        return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && dt(t))
    },
    vt = function(t, e) {
        if (e) {
            var r, i = t.style;
            e in k && e !== it && (e = rt);
            if (i.removeProperty) {
                r = e.substr(0, 2);
                r !== "ms" && e.substr(0, 6) !== "webkit" || (e = "-" + e);
                i.removeProperty(r === "--" ? e : e.replace(D, "-$1").toLowerCase())
            } else i.removeAttribute(e)
        }
    },
    yt = function(t, r, i, n, s, a) {
        var o = new e(t._pt, r, i, 0, 1, a ? $ : H);
        t._pt = o;
        o.b = n;
        o.e = s;
        t._props.push(i);
        return o
    },
    xt = {
        deg: 1,
        rad: 1,
        turn: 1
    },
    bt = {
        grid: 1,
        flex: 1
    },
    Ot = function t(e, s, a, o) {
        var f, l, p, u, c = parseFloat(a) || 0,
            h = (a + "").trim().substr((c + "").length) || "px",
            g = Y.style,
            d = V.test(s),
            m = e.tagName.toLowerCase() === "svg",
            v = (m ? "client" : "offset") + (d ? "Width" : "Height"),
            y = 100,
            x = o === "px",
            b = o === "%";
        if (o === h || !c || xt[o] || xt[h]) return c;
        h !== "px" && !x && (c = t(e, s, a, "px"));
        u = e.getCTM && mt(e);
        if ((b || h === "%") && (k[s] || ~s.indexOf("adius"))) {
            f = u ? e.getBBox()[d ? "width" : "height"] : e[v];
            return r(b ? c / f * y : c / 100 * f)
        }
        g[d ? "width" : "height"] = y + (x ? h : o);
        l = o !== "rem" && ~s.indexOf("adius") || o === "em" && e.appendChild && !m ? e : e.parentNode;
        u && (l = (e.ownerSVGElement || {}).parentNode);
        l && l !== C && l.appendChild || (l = C.body);
        p = l._gsap;
        if (p && b && p.width && d && p.time === i.time && !p.uncache) return r(c / p.width * y);
        if (!b || s !== "height" && s !== "width") {
            (b || h === "%") && !bt[lt(l, "display")] && (g.position = lt(e, "position"));
            l === e && (g.position = "static");
            l.appendChild(Y);
            f = Y[v];
            l.removeChild(Y);
            g.position = "absolute"
        } else {
            var O = e.style[s];
            e.style[s] = y + o;
            f = e[v];
            O ? e.style[s] = O : vt(e, s)
        }
        if (d && b) {
            p = n(l);
            p.time = i.time;
            p.width = l[v]
        }
        return r(x ? f * c / y : f && c ? y / f * c : 0)
    },
    wt = function(t, e, r, i) {
        var n;
        F || ct();
        if (e in q && e !== "transform") {
            e = q[e];
            ~e.indexOf(",") && (e = e.split(",")[0])
        }
        if (k[e] && e !== "transform") {
            n = kt(t, i);
            n = e !== "transformOrigin" ? n[e] : n.svg ? n.origin : Bt(lt(t, it)) + " " + n.zOrigin + "px"
        } else {
            n = t.style[e];
            (!n || n === "auto" || i || ~(n + "").indexOf("calc(")) && (n = At[e] && At[e](t, e, r) || lt(t, e) || s(t, e) || (e === "opacity" ? 1 : 0))
        }
        return r && !~(n + "").trim().indexOf(" ") ? Ot(t, e, n, r) + r : n
    },
    _t = function(t, r, i, n) {
        if (!i || i === "none") {
            var s = ut(r, t, 1),
                c = s && lt(t, s, 1);
            if (c && c !== i) {
                r = s;
                i = c
            } else r === "borderColor" && (i = lt(t, "borderTopColor"))
        }
        var h, g, d, m, v, y, x, b, O, w, _, M, P = new e(this._pt, t.style, r, 0, 1, a),
            C = 0,
            A = 0;
        P.b = i;
        P.e = n;
        i += "";
        n += "";
        n.substring(0, 6) === "var(--" && (n = lt(t, n.substring(4, n.indexOf(")"))));
        if (n === "auto") {
            y = t.style[r];
            t.style[r] = n;
            n = lt(t, r) || n;
            y ? t.style[r] = y : vt(t, r)
        }
        h = [i, n];
        o(h);
        i = h[0];
        n = h[1];
        d = i.match(f) || [];
        M = n.match(f) || [];
        if (M.length) {
            while (g = f.exec(n)) {
                x = g[0];
                O = n.substring(C, g.index);
                v ? v = (v + 1) % 5 : O.substr(-5) !== "rgba(" && O.substr(-5) !== "hsla(" || (v = 1);
                if (x !== (y = d[A++] || "")) {
                    m = parseFloat(y) || 0;
                    _ = y.substr((m + "").length);
                    x.charAt(1) === "=" && (x = l(m, x) + _);
                    b = parseFloat(x);
                    w = x.substr((b + "").length);
                    C = f.lastIndex - w.length;
                    if (!w) {
                        w = w || p.units[r] || _;
                        if (C === n.length) {
                            n += w;
                            P.e += w
                        }
                    }
                    _ !== w && (m = Ot(t, r, y, w) || 0);
                    P._pt = {
                        _next: P._pt,
                        p: O || A === 1 ? O : ",",
                        s: m,
                        c: b - m,
                        m: v && v < 4 || r === "zIndex" ? Math.round : 0
                    }
                }
            }
            P.c = C < n.length ? n.substring(C, n.length) : ""
        } else P.r = r === "display" && n === "none" ? $ : H;
        u.test(n) && (P.e = 0);
        this._pt = P;
        return P
    },
    Mt = {
        top: "0%",
        bottom: "100%",
        left: "0%",
        right: "100%",
        center: "50%"
    },
    Pt = function(t) {
        var e = t.split(" "),
            r = e[0],
            i = e[1] || "50%";
        if (r === "top" || r === "bottom" || i === "left" || i === "right") {
            t = r;
            r = i;
            i = t
        }
        e[0] = Mt[r] || r;
        e[1] = Mt[i] || i;
        return e.join(" ")
    },
    Ct = function(t, e) {
        if (e.tween && e.tween._time === e.tween._dur) {
            var r, i, n, s = e.t,
                a = s.style,
                o = e.u,
                f = s._gsap;
            if (o === "all" || o === true) {
                a.cssText = "";
                i = 1
            } else {
                o = o.split(",");
                n = o.length;
                while (--n > -1) {
                    r = o[n];
                    if (k[r]) {
                        i = 1;
                        r = r === "transformOrigin" ? it : rt
                    }
                    vt(s, r)
                }
            }
            if (i) {
                vt(s, rt);
                if (f) {
                    f.svg && s.removeAttribute("transform");
                    a.scale = a.rotate = a.translate = "none";
                    kt(s, 1);
                    f.uncache = 1;
                    st(a)
                }
            }
        }
    },
    At = {
        clearProps: function(t, r, i, n, s) {
            if (s.data !== "isFromStart") {
                var a = t._pt = new e(t._pt, r, i, 0, 0, Ct);
                a.u = n;
                a.pr = -10;
                a.tween = s;
                t._props.push(i);
                return 1
            }
        }
    },
    Ft = [1, 0, 0, 1, 0, 0],
    Yt = {},
    zt = function(t) {
        return t === "matrix(1, 0, 0, 1, 0, 0)" || t === "none" || !t
    },
    St = function(t) {
        var e = lt(t, rt);
        return zt(e) ? Ft : e.substr(7).match(c).map(r)
    },
    Tt = function(t, e) {
        var r, i, s, a, o = t._gsap || n(t),
            f = t.style,
            l = St(t);
        if (o.svg && t.getAttribute("transform")) {
            s = t.transform.baseVal.consolidate().matrix;
            l = [s.a, s.b, s.c, s.d, s.e, s.f];
            return l.join(",") === "1,0,0,1,0,0" ? Ft : l
        }
        if (l === Ft && !t.offsetParent && t !== A && !o.svg) {
            s = f.display;
            f.display = "block";
            r = t.parentNode;
            if (!r || !t.offsetParent && !t.getBoundingClientRect().width) {
                a = 1;
                i = t.nextElementSibling;
                A.appendChild(t)
            }
            l = St(t);
            s ? f.display = s : vt(t, "display");
            a && (i ? r.insertBefore(t, i) : r ? r.appendChild(t) : A.removeChild(t))
        }
        return e && l.length > 6 ? [l[0], l[1], l[4], l[5], l[12], l[13]] : l
    },
    Xt = function(t, e, r, i, n, s) {
        var a, o, f, l, p = t._gsap,
            u = n || Tt(t, true),
            c = p.xOrigin || 0,
            h = p.yOrigin || 0,
            g = p.xOffset || 0,
            d = p.yOffset || 0,
            m = u[0],
            v = u[1],
            y = u[2],
            x = u[3],
            b = u[4],
            O = u[5],
            w = e.split(" "),
            _ = parseFloat(w[0]) || 0,
            M = parseFloat(w[1]) || 0;
        if (r) {
            if (u !== Ft && (o = m * x - v * y)) {
                f = _ * (x / o) + M * (-y / o) + (y * O - x * b) / o;
                l = _ * (-v / o) + M * (m / o) - (m * O - v * b) / o;
                _ = f;
                M = l
            }
        } else {
            a = dt(t);
            _ = a.x + (~w[0].indexOf("%") ? _ / 100 * a.width : _);
            M = a.y + (~(w[1] || w[0]).indexOf("%") ? M / 100 * a.height : M)
        }
        if (i || i !== false && p.smooth) {
            b = _ - c;
            O = M - h;
            p.xOffset = g + (b * m + O * y) - b;
            p.yOffset = d + (b * v + O * x) - O
        } else p.xOffset = p.yOffset = 0;
        p.xOrigin = _;
        p.yOrigin = M;
        p.smooth = !!i;
        p.origin = e;
        p.originIsAbsolute = !!r;
        t.style[it] = "0px 0px";
        if (s) {
            yt(s, p, "xOrigin", c, _);
            yt(s, p, "yOrigin", h, M);
            yt(s, p, "xOffset", g, p.xOffset);
            yt(s, p, "yOffset", d, p.yOffset)
        }
        t.setAttribute("data-svg-origin", _ + " " + M)
    },
    kt = function(t, e) {
        var i = t._gsap || new h(t);
        if ("x" in i && !e && !i.uncache) return i;
        var n, s, a, o, f, l, u, c, g, d, m, v, y, x, b, O, w, _, M, P, C, A, F, Y, z, S, X, k, N, D, V, j, q = t.style,
            L = i.scaleX < 0,
            R = "px",
            W = "deg",
            Z = getComputedStyle(t),
            G = lt(t, it) || "0";
        n = s = a = l = u = c = g = d = m = 0;
        o = f = 1;
        i.svg = !!(t.getCTM && mt(t));
        if (Z.translate) {
            Z.translate === "none" && Z.scale === "none" && Z.rotate === "none" || (q[rt] = (Z.translate !== "none" ? "translate3d(" + (Z.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (Z.rotate !== "none" ? "rotate(" + Z.rotate + ") " : "") + (Z.scale !== "none" ? "scale(" + Z.scale.split(" ").join(",") + ") " : "") + (Z[rt] !== "none" ? Z[rt] : ""));
            q.scale = q.rotate = q.translate = "none"
        }
        x = Tt(t, i.svg);
        if (i.svg) {
            if (i.uncache) {
                z = t.getBBox();
                G = i.xOrigin - z.x + "px " + (i.yOrigin - z.y) + "px";
                Y = ""
            } else Y = !e && t.getAttribute("data-svg-origin");
            Xt(t, Y || G, !!Y || i.originIsAbsolute, i.smooth !== false, x)
        }
        v = i.xOrigin || 0;
        y = i.yOrigin || 0;
        if (x !== Ft) {
            _ = x[0];
            M = x[1];
            P = x[2];
            C = x[3];
            n = A = x[4];
            s = F = x[5];
            if (x.length === 6) {
                o = Math.sqrt(_ * _ + M * M);
                f = Math.sqrt(C * C + P * P);
                l = _ || M ? I(M, _) * B : 0;
                g = P || C ? I(P, C) * B + l : 0;
                g && (f *= Math.abs(Math.cos(g * E)));
                if (i.svg) {
                    n -= v - (v * _ + y * P);
                    s -= y - (v * M + y * C)
                }
            } else {
                j = x[6];
                D = x[7];
                X = x[8];
                k = x[9];
                N = x[10];
                V = x[11];
                n = x[12];
                s = x[13];
                a = x[14];
                b = I(j, N);
                u = b * B;
                if (b) {
                    O = Math.cos(-b);
                    w = Math.sin(-b);
                    Y = A * O + X * w;
                    z = F * O + k * w;
                    S = j * O + N * w;
                    X = A * -w + X * O;
                    k = F * -w + k * O;
                    N = j * -w + N * O;
                    V = D * -w + V * O;
                    A = Y;
                    F = z;
                    j = S
                }
                b = I(-P, N);
                c = b * B;
                if (b) {
                    O = Math.cos(-b);
                    w = Math.sin(-b);
                    Y = _ * O - X * w;
                    z = M * O - k * w;
                    S = P * O - N * w;
                    V = C * w + V * O;
                    _ = Y;
                    M = z;
                    P = S
                }
                b = I(M, _);
                l = b * B;
                if (b) {
                    O = Math.cos(b);
                    w = Math.sin(b);
                    Y = _ * O + M * w;
                    z = A * O + F * w;
                    M = M * O - _ * w;
                    F = F * O - A * w;
                    _ = Y;
                    A = z
                }
                if (u && Math.abs(u) + Math.abs(l) > 359.9) {
                    u = l = 0;
                    c = 180 - c
                }
                o = r(Math.sqrt(_ * _ + M * M + P * P));
                f = r(Math.sqrt(F * F + j * j));
                b = I(A, F);
                g = Math.abs(b) > 2e-4 ? b * B : 0;
                m = V ? 1 / (V < 0 ? -V : V) : 0
            }
            if (i.svg) {
                Y = t.getAttribute("transform");
                i.forceCSS = t.setAttribute("transform", "") || !zt(lt(t, rt));
                Y && t.setAttribute("transform", Y)
            }
        }
        if (Math.abs(g) > 90 && Math.abs(g) < 270)
            if (L) {
                o *= -1;
                g += l <= 0 ? 180 : -180;
                l += l <= 0 ? 180 : -180
            } else {
                f *= -1;
                g += g <= 0 ? 180 : -180
            }
        e = e || i.uncache;
        i.x = n - ((i.xPercent = n && (!e && i.xPercent || (Math.round(t.offsetWidth / 2) === Math.round(-n) ? -50 : 0))) ? t.offsetWidth * i.xPercent / 100 : 0) + R;
        i.y = s - ((i.yPercent = s && (!e && i.yPercent || (Math.round(t.offsetHeight / 2) === Math.round(-s) ? -50 : 0))) ? t.offsetHeight * i.yPercent / 100 : 0) + R;
        i.z = a + R;
        i.scaleX = r(o);
        i.scaleY = r(f);
        i.rotation = r(l) + W;
        i.rotationX = r(u) + W;
        i.rotationY = r(c) + W;
        i.skewX = g + W;
        i.skewY = d + W;
        i.transformPerspective = m + R;
        (i.zOrigin = parseFloat(G.split(" ")[2]) || !e && i.zOrigin || 0) && (q[it] = Bt(G));
        i.xOffset = i.yOffset = 0;
        i.force3D = p.force3D;
        i.renderTransform = i.svg ? qt : T ? jt : It;
        i.uncache = 0;
        return i
    },
    Bt = function(t) {
        return (t = t.split(" "))[0] + " " + t[1]
    },
    Et = function(t, e, i) {
        var n = g(e);
        return r(parseFloat(e) + parseFloat(Ot(t, "x", i + "px", n))) + n
    },
    It = function(t, e) {
        e.z = "0px";
        e.rotationY = e.rotationX = "0deg";
        e.force3D = 0;
        jt(t, e)
    },
    Nt = "0deg",
    Dt = "0px",
    Vt = ") ",
    jt = function(t, e) {
        var r = e || this,
            i = r.xPercent,
            n = r.yPercent,
            s = r.x,
            a = r.y,
            o = r.z,
            f = r.rotation,
            l = r.rotationY,
            p = r.rotationX,
            u = r.skewX,
            c = r.skewY,
            h = r.scaleX,
            g = r.scaleY,
            d = r.transformPerspective,
            m = r.force3D,
            v = r.target,
            y = r.zOrigin,
            x = "",
            b = m === "auto" && t && t !== 1 || m === true;
        if (y && (p !== Nt || l !== Nt)) {
            var O, w = parseFloat(l) * E,
                _ = Math.sin(w),
                M = Math.cos(w);
            w = parseFloat(p) * E;
            O = Math.cos(w);
            s = Et(v, s, _ * O * -y);
            a = Et(v, a, -Math.sin(w) * -y);
            o = Et(v, o, M * O * -y + y)
        }
        d !== Dt && (x += "perspective(" + d + Vt);
        (i || n) && (x += "translate(" + i + "%, " + n + "%) ");
        (b || s !== Dt || a !== Dt || o !== Dt) && (x += o !== Dt || b ? "translate3d(" + s + ", " + a + ", " + o + ") " : "translate(" + s + ", " + a + Vt);
        f !== Nt && (x += "rotate(" + f + Vt);
        l !== Nt && (x += "rotateY(" + l + Vt);
        p !== Nt && (x += "rotateX(" + p + Vt);
        u === Nt && c === Nt || (x += "skew(" + u + ", " + c + Vt);
        h === 1 && g === 1 || (x += "scale(" + h + ", " + g + Vt);
        v.style[rt] = x || "translate(0, 0)"
    },
    qt = function(t, e) {
        var i, n, s, a, o, f = e || this,
            l = f.xPercent,
            p = f.yPercent,
            u = f.x,
            c = f.y,
            h = f.rotation,
            g = f.skewX,
            d = f.skewY,
            m = f.scaleX,
            v = f.scaleY,
            y = f.target,
            x = f.xOrigin,
            b = f.yOrigin,
            O = f.xOffset,
            w = f.yOffset,
            _ = f.forceCSS,
            M = parseFloat(u),
            P = parseFloat(c);
        h = parseFloat(h);
        g = parseFloat(g);
        d = parseFloat(d);
        if (d) {
            d = parseFloat(d);
            g += d;
            h += d
        }
        if (h || g) {
            h *= E;
            g *= E;
            i = Math.cos(h) * m;
            n = Math.sin(h) * m;
            s = Math.sin(h - g) * -v;
            a = Math.cos(h - g) * v;
            if (g) {
                d *= E;
                o = Math.tan(g - d);
                o = Math.sqrt(1 + o * o);
                s *= o;
                a *= o;
                if (d) {
                    o = Math.tan(d);
                    o = Math.sqrt(1 + o * o);
                    i *= o;
                    n *= o
                }
            }
            i = r(i);
            n = r(n);
            s = r(s);
            a = r(a)
        } else {
            i = m;
            a = v;
            n = s = 0
        }
        if (M && !~(u + "").indexOf("px") || P && !~(c + "").indexOf("px")) {
            M = Ot(y, "x", u, "px");
            P = Ot(y, "y", c, "px")
        }
        if (x || b || O || w) {
            M = r(M + x - (x * i + b * s) + O);
            P = r(P + b - (x * n + b * a) + w)
        }
        if (l || p) {
            o = y.getBBox();
            M = r(M + l / 100 * o.width);
            P = r(P + p / 100 * o.height)
        }
        o = "matrix(" + i + "," + n + "," + s + "," + a + "," + M + "," + P + ")";
        y.setAttribute("transform", o);
        _ && (y.style[rt] = o)
    },
    Lt = function(t, r, i, n, s) {
        var a, o, f = 360,
            l = d(s),
            p = parseFloat(s) * (l && ~s.indexOf("rad") ? B : 1),
            u = p - n,
            c = n + u + "deg";
        if (l) {
            a = s.split("_")[1];
            if (a === "short") {
                u %= f;
                u !== u % (f / 2) && (u += u < 0 ? f : -f)
            }
            a === "cw" && u < 0 ? u = (u + f * N) % f - ~~(u / f) * f : a === "ccw" && u > 0 && (u = (u - f * N) % f - ~~(u / f) * f)
        }
        t._pt = o = new e(t._pt, r, i, n, u, R);
        o.e = c;
        o.u = "deg";
        t._props.push(i);
        return o
    },
    Rt = function(t, e) {
        for (var r in e) t[r] = e[r];
        return t
    },
    Wt = function(t, r, i) {
        var n, s, a, o, f, l, p, u, c = Rt({}, i._gsap),
            h = "perspective,force3D,transformOrigin,svgOrigin",
            d = i.style;
        if (c.svg) {
            a = i.getAttribute("transform");
            i.setAttribute("transform", "");
            d[rt] = r;
            n = kt(i, 1);
            vt(i, rt);
            i.setAttribute("transform", a)
        } else {
            a = getComputedStyle(i)[rt];
            d[rt] = r;
            n = kt(i, 1);
            d[rt] = a
        }
        for (s in k) {
            a = c[s];
            o = n[s];
            if (a !== o && h.indexOf(s) < 0) {
                p = g(a);
                u = g(o);
                f = p !== u ? Ot(i, s, a, u) : parseFloat(a);
                l = parseFloat(o);
                t._pt = new e(t._pt, n, s, f, l - f, L);
                t._pt.u = u || 0;
                t._props.push(s)
            }
        }
        Rt(n, c)
    };
m("padding,margin,Width,Radius", (function(t, e) {
    var r = "Top",
        i = "Right",
        n = "Bottom",
        s = "Left",
        a = (e < 3 ? [r, i, n, s] : [r + s, r + i, n + i, n + s]).map((function(r) {
            return e < 2 ? t + r : "border" + r + t
        }));
    At[e > 1 ? "border" + t : t] = function(t, e, r, i, n) {
        var s, o;
        if (arguments.length < 4) {
            s = a.map((function(e) {
                return wt(t, e, r)
            }));
            o = s.join(" ");
            return o.split(s[0]).length === 5 ? s[0] : o
        }
        s = (i + "").split(" ");
        o = {};
        a.forEach((function(t, e) {
            return o[t] = s[e] = s[e] || s[(e - 1) / 2 | 0]
        }));
        t.init(e, o, n)
    }
}));
var Zt = {
    name: "css",
    register: ct,
    targetTest: function(t) {
        return t.style && t.nodeType
    },
    init: function(t, r, i, n, s) {
        var a, o, f, u, c, h, m, v, y, P, C, A, Y, z, S, T, X, B = this._props,
            E = t.style,
            I = i.vars.startAt;
        F || ct();
        this.styles = this.styles || ot(t);
        T = this.styles.props;
        this.tween = i;
        for (m in r)
            if (m !== "autoRound") {
                o = r[m];
                if (!x[m] || !b(m, r, i, n, t, s)) {
                    c = typeof o;
                    h = At[m];
                    if (c === "function") {
                        o = o.call(i, n, t, s);
                        c = typeof o
                    }
                    c === "string" && ~o.indexOf("random(") && (o = O(o));
                    if (h) h(this, t, m, o, i) && (S = 1);
                    else if (m.substr(0, 2) === "--") {
                        a = (getComputedStyle(t).getPropertyValue(m) + "").trim();
                        o += "";
                        w.lastIndex = 0;
                        if (!w.test(a)) {
                            v = g(a);
                            y = g(o);
                            y ? v !== y && (a = Ot(t, m, a, y) + y) : v && (o += v)
                        }
                        this.add(E, "setProperty", a, o, n, s, 0, 0, m);
                        B.push(m);
                        T.push(m, 0, E[m])
                    } else if (c !== "undefined") {
                        if (I && m in I) {
                            a = typeof I[m] === "function" ? I[m].call(i, n, t, s) : I[m];
                            d(a) && ~a.indexOf("random(") && (a = O(a));
                            g(a + "") || a === "auto" || (a += p.units[m] || g(wt(t, m)) || "");
                            (a + "").charAt(1) === "=" && (a = wt(t, m))
                        } else a = wt(t, m);
                        u = parseFloat(a);
                        P = c === "string" && o.charAt(1) === "=" && o.substr(0, 2);
                        P && (o = o.substr(2));
                        f = parseFloat(o);
                        if (m in q) {
                            if (m === "autoAlpha") {
                                u === 1 && wt(t, "visibility") === "hidden" && f && (u = 0);
                                T.push("visibility", 0, E.visibility);
                                yt(this, E, "visibility", u ? "inherit" : "hidden", f ? "inherit" : "hidden", !f)
                            }
                            if (m !== "scale" && m !== "transform") {
                                m = q[m];
                                ~m.indexOf(",") && (m = m.split(",")[0])
                            }
                        }
                        C = m in k;
                        if (C) {
                            this.styles.save(m);
                            X = o;
                            if (c === "string" && o.substring(0, 6) === "var(--") {
                                o = lt(t, o.substring(4, o.indexOf(")")));
                                if (o.substring(0, 5) === "calc(") {
                                    var N = t.style.perspective;
                                    t.style.perspective = o;
                                    o = lt(t, "perspective");
                                    N ? t.style.perspective = N : vt(t, "perspective")
                                }
                                f = parseFloat(o)
                            }
                            if (!A) {
                                Y = t._gsap;
                                Y.renderTransform && !r.parseTransform || kt(t, r.parseTransform);
                                z = r.smoothOrigin !== false && Y.smooth;
                                A = this._pt = new e(this._pt, E, rt, 0, 1, Y.renderTransform, Y, 0, -1);
                                A.dep = 1
                            }
                            if (m === "scale") {
                                this._pt = new e(this._pt, Y, "scaleY", Y.scaleY, (P ? l(Y.scaleY, P + f) : f) - Y.scaleY || 0, L);
                                this._pt.u = 0;
                                B.push("scaleY", m);
                                m += "X"
                            } else {
                                if (m === "transformOrigin") {
                                    T.push(it, 0, E[it]);
                                    o = Pt(o);
                                    if (Y.svg) Xt(t, o, 0, z, 0, this);
                                    else {
                                        y = parseFloat(o.split(" ")[2]) || 0;
                                        y !== Y.zOrigin && yt(this, Y, "zOrigin", Y.zOrigin, y);
                                        yt(this, E, m, Bt(a), Bt(o))
                                    }
                                    continue
                                }
                                if (m === "svgOrigin") {
                                    Xt(t, o, 1, z, 0, this);
                                    continue
                                }
                                if (m in Yt) {
                                    Lt(this, Y, m, u, P ? l(u, P + o) : o);
                                    continue
                                }
                                if (m === "smoothOrigin") {
                                    yt(this, Y, "smooth", Y.smooth, o);
                                    continue
                                }
                                if (m === "force3D") {
                                    Y[m] = o;
                                    continue
                                }
                                if (m === "transform") {
                                    Wt(this, o, t);
                                    continue
                                }
                            }
                        } else m in E || (m = ut(m) || m);
                        if (C || (f || f === 0) && (u || u === 0) && !j.test(o) && m in E) {
                            v = (a + "").substr((u + "").length);
                            f || (f = 0);
                            y = g(o) || (m in p.units ? p.units[m] : v);
                            v !== y && (u = Ot(t, m, a, y));
                            this._pt = new e(this._pt, C ? Y : E, m, u, (P ? l(u, P + f) : f) - u, C || y !== "px" && m !== "zIndex" || r.autoRound === false ? L : G);
                            this._pt.u = y || 0;
                            if (C && X !== o) {
                                this._pt.b = a;
                                this._pt.e = X;
                                this._pt.r = Z
                            } else if (v !== y && y !== "%") {
                                this._pt.b = a;
                                this._pt.r = W
                            }
                        } else if (m in E) _t.call(this, t, m, a, P ? P + o : o);
                        else if (m in t) this.add(t, m, a || t[m], P ? P + o : o, n, s);
                        else if (m !== "parseTransform") {
                            _(m, o);
                            continue
                        }
                        C || (m in E ? T.push(m, 0, E[m]) : typeof t[m] === "function" ? T.push(m, 2, t[m]()) : T.push(m, 1, a || t[m]));
                        B.push(m)
                    }
                }
            }
        S && M(this)
    },
    render: function(t, e) {
        if (e.tween._time || !S()) {
            var r = e._pt;
            while (r) {
                r.r(t, r.d);
                r = r._next
            }
        } else e.styles.revert()
    },
    get: wt,
    aliases: q,
    getSetter: function(t, e, r) {
        var i = q[e];
        i && i.indexOf(",") < 0 && (e = i);
        return e in k && e !== it && (t._gsap.x || wt(t, "x")) ? r && z === r ? e === "scale" ? Q : K : (z = r || {}) && (e === "scale" ? tt : et) : t.style && !y(t.style[e]) ? U : ~e.indexOf("-") ? J : v(t, e)
    },
    core: {
        _removeProperty: vt,
        _getMatrix: Tt
    }
};
t.utils.checkPrefix = ut;
t.core.getStyleSaver = ot;
(function(t, e, r, i) {
    var n = m(t + "," + e + "," + r, (function(t) {
        k[t] = 1
    }));
    m(e, (function(t) {
        p.units[t] = "deg";
        Yt[t] = 1
    }));
    q[n[13]] = t + "," + e;
    m(i, (function(t) {
        var e = t.split(":");
        q[e[1]] = n[e[0]]
    }))
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
m("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", (function(t) {
    p.units[t] = "px"
}));
t.registerPlugin(Zt);
export {
    Zt as CSSPlugin, ft as _createElement, dt as _getBBox, ut as checkPrefix, Zt as
    default
};
//# sourceMappingURL=CSSPlugin.js.map