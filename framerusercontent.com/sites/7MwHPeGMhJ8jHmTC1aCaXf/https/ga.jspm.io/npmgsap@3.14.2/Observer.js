function e(e, t) {
    for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || false;
        r.configurable = true;
        "value" in r && (r.writable = true);
        Object.defineProperty(e, r.key, r)
    }
}

function t(t, n, r) {
    n && e(t.prototype, n);
    r && e(t, r);
    return t
}
/*!
 * Observer 3.14.2
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */
var n, r, i, o, a, s, u, l, c, f, d, g, h, v = function() {
        return n || typeof window !== "undefined" && (n = window.gsap) && n.registerPlugin && n
    },
    p = 1,
    y = [],
    m = [],
    x = [],
    b = Date.now,
    w = function(e, t) {
        return t
    },
    M = function() {
        var e = c.core,
            t = e.bridge || {},
            n = e._scrollers,
            r = e._proxies;
        n.push.apply(n, m);
        r.push.apply(r, x);
        m = n;
        x = r;
        w = function(e, n) {
            return t[e](n)
        }
    },
    _ = function(e, t) {
        return ~x.indexOf(e) && x[x.indexOf(e) + 1][t]
    },
    Y = function(e) {
        return !!~f.indexOf(e)
    },
    D = function(e, t, n, r, i) {
        return e.addEventListener(t, n, {
            passive: r !== false,
            capture: !!i
        })
    },
    X = function(e, t, n, r) {
        return e.removeEventListener(t, n, !!r)
    },
    P = "scrollLeft",
    E = "scrollTop",
    k = function() {
        return d && d.isPressed || m.cache++
    },
    O = function(e, t) {
        var n = function n(r) {
            if (r || r === 0) {
                p && (i.history.scrollRestoration = "manual");
                var o = d && d.isPressed;
                r = n.v = Math.round(r) || (d && d.iOS ? 1 : 0);
                e(r);
                n.cacheID = m.cache;
                o && w("ss", r)
            } else if (t || m.cache !== n.cacheID || w("ref")) {
                n.cacheID = m.cache;
                n.v = e()
            }
            return n.v + n.offset
        };
        n.offset = 0;
        return e && n
    },
    T = {
        s: P,
        p: "left",
        p2: "Left",
        os: "right",
        os2: "Right",
        d: "width",
        d2: "Width",
        a: "x",
        sc: O((function(e) {
            return arguments.length ? i.scrollTo(e, C.sc()) : i.pageXOffset || o[P] || a[P] || s[P] || 0
        }))
    },
    C = {
        s: E,
        p: "top",
        p2: "Top",
        os: "bottom",
        os2: "Bottom",
        d: "height",
        d2: "Height",
        a: "y",
        op: T,
        sc: O((function(e) {
            return arguments.length ? i.scrollTo(T.sc(), e) : i.pageYOffset || o[E] || a[E] || s[E] || 0
        }))
    },
    S = function(e, t) {
        return (t && t._ctx && t._ctx.selector || n.utils.toArray)(e)[0] || (typeof e === "string" && n.config().nullTargetWarn !== false ? console.warn("Element not found:", e) : null)
    },
    A = function(e, t) {
        var n = t.length;
        while (n--)
            if (t[n] === e || t[n].contains(e)) return true;
        return false
    },
    G = function(e, t) {
        var r = t.s,
            i = t.sc;
        Y(e) && (e = o.scrollingElement || a);
        var s = m.indexOf(e),
            u = i === C.sc ? 1 : 2;
        !~s && (s = m.push(e) - 1);
        m[s + u] || D(e, "scroll", k);
        var l = m[s + u],
            c = l || (m[s + u] = O(_(e, r), true) || (Y(e) ? i : O((function(t) {
                return arguments.length ? e[r] = t : e[r]
            }))));
        c.target = e;
        l || (c.smooth = n.getProperty(e, "scrollBehavior") === "smooth");
        return c
    },
    H = function(e, t, n) {
        var r = e,
            i = e,
            o = b(),
            a = o,
            s = t || 50,
            u = Math.max(500, s * 3),
            l = function(e, t) {
                var u = b();
                if (t || u - o > s) {
                    i = r;
                    r = e;
                    a = o;
                    o = u
                } else n ? r += e : r = i + (e - i) / (u - a) * (o - a)
            },
            c = function() {
                i = r = n ? 0 : r;
                a = o = 0
            },
            f = function(e) {
                var t = a,
                    s = i,
                    c = b();
                (e || e === 0) && e !== r && l(e);
                return o === a || c - a > u ? 0 : (r + (n ? s : -s)) / ((n ? c : o) - t) * 1e3
            };
        return {
            update: l,
            reset: c,
            getVelocity: f
        }
    },
    L = function(e, t) {
        t && !e._gsapAllow && e.preventDefault();
        return e.changedTouches ? e.changedTouches[0] : e
    },
    R = function(e) {
        var t = Math.max.apply(Math, e),
            n = Math.min.apply(Math, e);
        return Math.abs(t) >= Math.abs(n) ? t : n
    },
    I = function() {
        c = n.core.globals().ScrollTrigger;
        c && c.core && M()
    },
    B = function(e) {
        n = e || v();
        if (!r && n && typeof document !== "undefined" && document.body) {
            i = window;
            o = document;
            a = o.documentElement;
            s = o.body;
            f = [i, o, a, s];
            n.utils.clamp;
            h = n.core.context || function() {};
            l = "onpointerenter" in s ? "pointer" : "mouse";
            u = F.isTouch = i.matchMedia && i.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in i || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0;
            g = F.eventTypes = ("ontouchstart" in a ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in a ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(",");
            setTimeout((function() {
                return p = 0
            }), 500);
            I();
            r = 1
        }
        return r
    };
T.op = C;
m.cache = 0;
var F = function() {
    function e(e) {
        this.init(e)
    }
    var f = e.prototype;
    f.init = function(e) {
        r || B(n) || console.warn("Please gsap.registerPlugin(Observer)");
        c || I();
        var t = e.tolerance,
            f = e.dragMinimum,
            v = e.type,
            p = e.target,
            m = e.lineHeight,
            x = e.debounce,
            w = e.preventDefault,
            M = e.onStop,
            _ = e.onStopDelay,
            P = e.ignore,
            E = e.wheelSpeed,
            O = e.event,
            F = e.onDragStart,
            N = e.onDragEnd,
            V = e.onDrag,
            W = e.onPress,
            q = e.onRelease,
            j = e.onRight,
            z = e.onLeft,
            U = e.onUp,
            J = e.onDown,
            K = e.onChangeX,
            Q = e.onChangeY,
            Z = e.onChange,
            $ = e.onToggleX,
            ee = e.onToggleY,
            te = e.onHover,
            ne = e.onHoverEnd,
            re = e.onMove,
            ie = e.ignoreCheck,
            oe = e.isNormalizer,
            ae = e.onGestureStart,
            se = e.onGestureEnd,
            ue = e.onWheel,
            le = e.onEnable,
            ce = e.onDisable,
            fe = e.onClick,
            de = e.scrollSpeed,
            ge = e.capture,
            he = e.allowClicks,
            ve = e.lockAxis,
            pe = e.onLockAxis;
        this.target = p = S(p) || a;
        this.vars = e;
        P && (P = n.utils.toArray(P));
        t = t || 1e-9;
        f = f || 0;
        E = E || 1;
        de = de || 1;
        v = v || "wheel,touch,pointer";
        x = x !== false;
        m || (m = parseFloat(i.getComputedStyle(s).lineHeight) || 22);
        var ye, me, xe, be, we, Me, _e, Ye = this,
            De = 0,
            Xe = 0,
            Pe = e.passive || !w && e.passive !== false,
            Ee = G(p, T),
            ke = G(p, C),
            Oe = Ee(),
            Te = ke(),
            Ce = ~v.indexOf("touch") && !~v.indexOf("pointer") && g[0] === "pointerdown",
            Se = Y(p),
            Ae = p.ownerDocument || o,
            Ge = [0, 0, 0],
            He = [0, 0, 0],
            Le = 0,
            Re = function() {
                return Le = b()
            },
            Ie = function(e, t) {
                return (Ye.event = e) && P && A(e.target, P) || t && Ce && e.pointerType !== "touch" || ie && ie(e, t)
            },
            Be = function() {
                Ye._vx.reset();
                Ye._vy.reset();
                me.pause();
                M && M(Ye)
            },
            Fe = function() {
                var e = Ye.deltaX = R(Ge),
                    n = Ye.deltaY = R(He),
                    r = Math.abs(e) >= t,
                    i = Math.abs(n) >= t;
                Z && (r || i) && Z(Ye, e, n, Ge, He);
                if (r) {
                    j && Ye.deltaX > 0 && j(Ye);
                    z && Ye.deltaX < 0 && z(Ye);
                    K && K(Ye);
                    $ && Ye.deltaX < 0 !== De < 0 && $(Ye);
                    De = Ye.deltaX;
                    Ge[0] = Ge[1] = Ge[2] = 0
                }
                if (i) {
                    J && Ye.deltaY > 0 && J(Ye);
                    U && Ye.deltaY < 0 && U(Ye);
                    Q && Q(Ye);
                    ee && Ye.deltaY < 0 !== Xe < 0 && ee(Ye);
                    Xe = Ye.deltaY;
                    He[0] = He[1] = He[2] = 0
                }
                if (be || xe) {
                    re && re(Ye);
                    if (xe) {
                        F && xe === 1 && F(Ye);
                        V && V(Ye);
                        xe = 0
                    }
                    be = false
                }
                Me && !(Me = false) && pe && pe(Ye);
                if (we) {
                    ue(Ye);
                    we = false
                }
                ye = 0
            },
            Ne = function(e, t, n) {
                Ge[n] += e;
                He[n] += t;
                Ye._vx.update(e);
                Ye._vy.update(t);
                x ? ye || (ye = requestAnimationFrame(Fe)) : Fe()
            },
            Ve = function(e, t) {
                if (ve && !_e) {
                    Ye.axis = _e = Math.abs(e) > Math.abs(t) ? "x" : "y";
                    Me = true
                }
                if (_e !== "y") {
                    Ge[2] += e;
                    Ye._vx.update(e, true)
                }
                if (_e !== "x") {
                    He[2] += t;
                    Ye._vy.update(t, true)
                }
                x ? ye || (ye = requestAnimationFrame(Fe)) : Fe()
            },
            We = function(e) {
                if (!Ie(e, 1)) {
                    e = L(e, w);
                    var t = e.clientX,
                        n = e.clientY,
                        r = t - Ye.x,
                        i = n - Ye.y,
                        o = Ye.isDragging;
                    Ye.x = t;
                    Ye.y = n;
                    if (o || (r || i) && (Math.abs(Ye.startX - t) >= f || Math.abs(Ye.startY - n) >= f)) {
                        xe || (xe = o ? 2 : 1);
                        o || (Ye.isDragging = true);
                        Ve(r, i)
                    }
                }
            },
            qe = Ye.onPress = function(e) {
                if (!(Ie(e, 1) || e && e.button)) {
                    Ye.axis = _e = null;
                    me.pause();
                    Ye.isPressed = true;
                    e = L(e);
                    De = Xe = 0;
                    Ye.startX = Ye.x = e.clientX;
                    Ye.startY = Ye.y = e.clientY;
                    Ye._vx.reset();
                    Ye._vy.reset();
                    D(oe ? p : Ae, g[1], We, Pe, true);
                    Ye.deltaX = Ye.deltaY = 0;
                    W && W(Ye)
                }
            },
            je = Ye.onRelease = function(e) {
                if (!Ie(e, 1)) {
                    X(oe ? p : Ae, g[1], We, true);
                    var t = !isNaN(Ye.y - Ye.startY),
                        r = Ye.isDragging,
                        o = r && (Math.abs(Ye.x - Ye.startX) > 3 || Math.abs(Ye.y - Ye.startY) > 3),
                        a = L(e);
                    if (!o && t) {
                        Ye._vx.reset();
                        Ye._vy.reset();
                        w && he && n.delayedCall(.08, (function() {
                            if (b() - Le > 300 && !e.defaultPrevented)
                                if (e.target.click) e.target.click();
                                else if (Ae.createEvent) {
                                var t = Ae.createEvent("MouseEvents");
                                t.initMouseEvent("click", true, true, i, 1, a.screenX, a.screenY, a.clientX, a.clientY, false, false, false, false, 0, null);
                                e.target.dispatchEvent(t)
                            }
                        }))
                    }
                    Ye.isDragging = Ye.isGesturing = Ye.isPressed = false;
                    M && r && !oe && me.restart(true);
                    xe && Fe();
                    N && r && N(Ye);
                    q && q(Ye, o)
                }
            },
            ze = function(e) {
                return e.touches && e.touches.length > 1 && (Ye.isGesturing = true) && ae(e, Ye.isDragging)
            },
            Ue = function() {
                return (Ye.isGesturing = false) || se(Ye)
            },
            Je = function(e) {
                if (!Ie(e)) {
                    var t = Ee(),
                        n = ke();
                    Ne((t - Oe) * de, (n - Te) * de, 1);
                    Oe = t;
                    Te = n;
                    M && me.restart(true)
                }
            },
            Ke = function(e) {
                if (!Ie(e)) {
                    e = L(e, w);
                    ue && (we = true);
                    var t = (e.deltaMode === 1 ? m : e.deltaMode === 2 ? i.innerHeight : 1) * E;
                    Ne(e.deltaX * t, e.deltaY * t, 0);
                    M && !oe && me.restart(true)
                }
            },
            Qe = function(e) {
                if (!Ie(e)) {
                    var t = e.clientX,
                        n = e.clientY,
                        r = t - Ye.x,
                        i = n - Ye.y;
                    Ye.x = t;
                    Ye.y = n;
                    be = true;
                    M && me.restart(true);
                    (r || i) && Ve(r, i)
                }
            },
            Ze = function(e) {
                Ye.event = e;
                te(Ye)
            },
            $e = function(e) {
                Ye.event = e;
                ne(Ye)
            },
            et = function(e) {
                return Ie(e) || L(e, w) && fe(Ye)
            };
        me = Ye._dc = n.delayedCall(_ || .25, Be).pause();
        Ye.deltaX = Ye.deltaY = 0;
        Ye._vx = H(0, 50, true);
        Ye._vy = H(0, 50, true);
        Ye.scrollX = Ee;
        Ye.scrollY = ke;
        Ye.isDragging = Ye.isGesturing = Ye.isPressed = false;
        h(this);
        Ye.enable = function(e) {
            if (!Ye.isEnabled) {
                D(Se ? Ae : p, "scroll", k);
                v.indexOf("scroll") >= 0 && D(Se ? Ae : p, "scroll", Je, Pe, ge);
                v.indexOf("wheel") >= 0 && D(p, "wheel", Ke, Pe, ge);
                if (v.indexOf("touch") >= 0 && u || v.indexOf("pointer") >= 0) {
                    D(p, g[0], qe, Pe, ge);
                    D(Ae, g[2], je);
                    D(Ae, g[3], je);
                    he && D(p, "click", Re, true, true);
                    fe && D(p, "click", et);
                    ae && D(Ae, "gesturestart", ze);
                    se && D(Ae, "gestureend", Ue);
                    te && D(p, l + "enter", Ze);
                    ne && D(p, l + "leave", $e);
                    re && D(p, l + "move", Qe)
                }
                Ye.isEnabled = true;
                Ye.isDragging = Ye.isGesturing = Ye.isPressed = be = xe = false;
                Ye._vx.reset();
                Ye._vy.reset();
                Oe = Ee();
                Te = ke();
                e && e.type && qe(e);
                le && le(Ye)
            }
            return Ye
        };
        Ye.disable = function() {
            if (Ye.isEnabled) {
                y.filter((function(e) {
                    return e !== Ye && Y(e.target)
                })).length || X(Se ? Ae : p, "scroll", k);
                if (Ye.isPressed) {
                    Ye._vx.reset();
                    Ye._vy.reset();
                    X(oe ? p : Ae, g[1], We, true)
                }
                X(Se ? Ae : p, "scroll", Je, ge);
                X(p, "wheel", Ke, ge);
                X(p, g[0], qe, ge);
                X(Ae, g[2], je);
                X(Ae, g[3], je);
                X(p, "click", Re, true);
                X(p, "click", et);
                X(Ae, "gesturestart", ze);
                X(Ae, "gestureend", Ue);
                X(p, l + "enter", Ze);
                X(p, l + "leave", $e);
                X(p, l + "move", Qe);
                Ye.isEnabled = Ye.isPressed = Ye.isDragging = false;
                ce && ce(Ye)
            }
        };
        Ye.kill = Ye.revert = function() {
            Ye.disable();
            var e = y.indexOf(Ye);
            e >= 0 && y.splice(e, 1);
            d === Ye && (d = 0)
        };
        y.push(Ye);
        oe && Y(p) && (d = Ye);
        Ye.enable(O)
    };
    t(e, [{
        key: "velocityX",
        get: function() {
            return this._vx.getVelocity()
        }
    }, {
        key: "velocityY",
        get: function() {
            return this._vy.getVelocity()
        }
    }]);
    return e
}();
F.version = "3.14.2";
F.create = function(e) {
    return new F(e)
};
F.register = B;
F.getAll = function() {
    return y.slice()
};
F.getById = function(e) {
    return y.filter((function(t) {
        return t.vars.id === e
    }))[0]
};
v() && n.registerPlugin(F);
export {
    F as Observer, _ as _getProxyProp, G as _getScrollFunc, S as _getTarget, H as _getVelocityProp, T as _horizontal, Y as _isViewport, x as _proxies, m as _scrollers, C as _vertical, F as
    default
};
//# sourceMappingURL=Observer.js.map