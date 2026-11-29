var x0 = Object.defineProperty;
var g0 = (e, t, n) =>
  t in e
    ? x0(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
    : (e[t] = n);
var it = (e, t, n) => g0(e, typeof t != "symbol" ? t + "" : t, n);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) s(l);
  new MutationObserver((l) => {
    for (const a of l)
      if (a.type === "childList")
        for (const i of a.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && s(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const a = {};
    return (
      l.integrity && (a.integrity = l.integrity),
      l.referrerPolicy && (a.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (a.credentials = "include")
        : l.crossOrigin === "anonymous"
          ? (a.credentials = "omit")
          : (a.credentials = "same-origin"),
      a
    );
  }
  function s(l) {
    if (l.ep) return;
    l.ep = !0;
    const a = n(l);
    fetch(l.href, a);
  }
})();
var ac = { exports: {} },
  $s = {},
  ic = { exports: {} },
  te = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Lr = Symbol.for("react.element"),
  v0 = Symbol.for("react.portal"),
  y0 = Symbol.for("react.fragment"),
  b0 = Symbol.for("react.strict_mode"),
  w0 = Symbol.for("react.profiler"),
  j0 = Symbol.for("react.provider"),
  N0 = Symbol.for("react.context"),
  k0 = Symbol.for("react.forward_ref"),
  S0 = Symbol.for("react.suspense"),
  C0 = Symbol.for("react.memo"),
  M0 = Symbol.for("react.lazy"),
  Oi = Symbol.iterator;
function T0(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Oi && e[Oi]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var oc = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  cc = Object.assign,
  dc = {};
function qn(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = dc),
    (this.updater = n || oc));
}
qn.prototype.isReactComponent = {};
qn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
qn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function uc() {}
uc.prototype = qn.prototype;
function La(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = dc),
    (this.updater = n || oc));
}
var Da = (La.prototype = new uc());
Da.constructor = La;
cc(Da, qn.prototype);
Da.isPureReactComponent = !0;
var $i = Array.isArray,
  pc = Object.prototype.hasOwnProperty,
  Fa = { current: null },
  hc = { key: !0, ref: !0, __self: !0, __source: !0 };
function fc(e, t, n) {
  var s,
    l = {},
    a = null,
    i = null;
  if (t != null)
    for (s in (t.ref !== void 0 && (i = t.ref),
    t.key !== void 0 && (a = "" + t.key),
    t))
      pc.call(t, s) && !hc.hasOwnProperty(s) && (l[s] = t[s]);
  var o = arguments.length - 2;
  if (o === 1) l.children = n;
  else if (1 < o) {
    for (var c = Array(o), h = 0; h < o; h++) c[h] = arguments[h + 2];
    l.children = c;
  }
  if (e && e.defaultProps)
    for (s in ((o = e.defaultProps), o)) l[s] === void 0 && (l[s] = o[s]);
  return {
    $$typeof: Lr,
    type: e,
    key: a,
    ref: i,
    props: l,
    _owner: Fa.current,
  };
}
function E0(e, t) {
  return {
    $$typeof: Lr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Ra(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Lr;
}
function P0(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Hi = /\/+/g;
function il(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? P0("" + e.key)
    : t.toString(36);
}
function ts(e, t, n, s, l) {
  var a = typeof e;
  (a === "undefined" || a === "boolean") && (e = null);
  var i = !1;
  if (e === null) i = !0;
  else
    switch (a) {
      case "string":
      case "number":
        i = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Lr:
          case v0:
            i = !0;
        }
    }
  if (i)
    return (
      (i = e),
      (l = l(i)),
      (e = s === "" ? "." + il(i, 0) : s),
      $i(l)
        ? ((n = ""),
          e != null && (n = e.replace(Hi, "$&/") + "/"),
          ts(l, t, n, "", function (h) {
            return h;
          }))
        : l != null &&
          (Ra(l) &&
            (l = E0(
              l,
              n +
                (!l.key || (i && i.key === l.key)
                  ? ""
                  : ("" + l.key).replace(Hi, "$&/") + "/") +
                e,
            )),
          t.push(l)),
      1
    );
  if (((i = 0), (s = s === "" ? "." : s + ":"), $i(e)))
    for (var o = 0; o < e.length; o++) {
      a = e[o];
      var c = s + il(a, o);
      i += ts(a, t, n, c, l);
    }
  else if (((c = T0(e)), typeof c == "function"))
    for (e = c.call(e), o = 0; !(a = e.next()).done; )
      ((a = a.value), (c = s + il(a, o++)), (i += ts(a, t, n, c, l)));
  else if (a === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return i;
}
function Ir(e, t, n) {
  if (e == null) return e;
  var s = [],
    l = 0;
  return (
    ts(e, s, "", "", function (a) {
      return t.call(n, a, l++);
    }),
    s
  );
}
function _0(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var De = { current: null },
  ns = { transition: null },
  z0 = {
    ReactCurrentDispatcher: De,
    ReactCurrentBatchConfig: ns,
    ReactCurrentOwner: Fa,
  };
function mc() {
  throw Error("act(...) is not supported in production builds of React.");
}
te.Children = {
  map: Ir,
  forEach: function (e, t, n) {
    Ir(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Ir(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Ir(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Ra(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
te.Component = qn;
te.Fragment = y0;
te.Profiler = w0;
te.PureComponent = La;
te.StrictMode = b0;
te.Suspense = S0;
te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = z0;
te.act = mc;
te.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var s = cc({}, e.props),
    l = e.key,
    a = e.ref,
    i = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((a = t.ref), (i = Fa.current)),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var o = e.type.defaultProps;
    for (c in t)
      pc.call(t, c) &&
        !hc.hasOwnProperty(c) &&
        (s[c] = t[c] === void 0 && o !== void 0 ? o[c] : t[c]);
  }
  var c = arguments.length - 2;
  if (c === 1) s.children = n;
  else if (1 < c) {
    o = Array(c);
    for (var h = 0; h < c; h++) o[h] = arguments[h + 2];
    s.children = o;
  }
  return { $$typeof: Lr, type: e.type, key: l, ref: a, props: s, _owner: i };
};
te.createContext = function (e) {
  return (
    (e = {
      $$typeof: N0,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: j0, _context: e }),
    (e.Consumer = e)
  );
};
te.createElement = fc;
te.createFactory = function (e) {
  var t = fc.bind(null, e);
  return ((t.type = e), t);
};
te.createRef = function () {
  return { current: null };
};
te.forwardRef = function (e) {
  return { $$typeof: k0, render: e };
};
te.isValidElement = Ra;
te.lazy = function (e) {
  return { $$typeof: M0, _payload: { _status: -1, _result: e }, _init: _0 };
};
te.memo = function (e, t) {
  return { $$typeof: C0, type: e, compare: t === void 0 ? null : t };
};
te.startTransition = function (e) {
  var t = ns.transition;
  ns.transition = {};
  try {
    e();
  } finally {
    ns.transition = t;
  }
};
te.unstable_act = mc;
te.useCallback = function (e, t) {
  return De.current.useCallback(e, t);
};
te.useContext = function (e) {
  return De.current.useContext(e);
};
te.useDebugValue = function () {};
te.useDeferredValue = function (e) {
  return De.current.useDeferredValue(e);
};
te.useEffect = function (e, t) {
  return De.current.useEffect(e, t);
};
te.useId = function () {
  return De.current.useId();
};
te.useImperativeHandle = function (e, t, n) {
  return De.current.useImperativeHandle(e, t, n);
};
te.useInsertionEffect = function (e, t) {
  return De.current.useInsertionEffect(e, t);
};
te.useLayoutEffect = function (e, t) {
  return De.current.useLayoutEffect(e, t);
};
te.useMemo = function (e, t) {
  return De.current.useMemo(e, t);
};
te.useReducer = function (e, t, n) {
  return De.current.useReducer(e, t, n);
};
te.useRef = function (e) {
  return De.current.useRef(e);
};
te.useState = function (e) {
  return De.current.useState(e);
};
te.useSyncExternalStore = function (e, t, n) {
  return De.current.useSyncExternalStore(e, t, n);
};
te.useTransition = function () {
  return De.current.useTransition();
};
te.version = "18.3.1";
ic.exports = te;
var T = ic.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var L0 = T,
  D0 = Symbol.for("react.element"),
  F0 = Symbol.for("react.fragment"),
  R0 = Object.prototype.hasOwnProperty,
  A0 = L0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  I0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function xc(e, t, n) {
  var s,
    l = {},
    a = null,
    i = null;
  (n !== void 0 && (a = "" + n),
    t.key !== void 0 && (a = "" + t.key),
    t.ref !== void 0 && (i = t.ref));
  for (s in t) R0.call(t, s) && !I0.hasOwnProperty(s) && (l[s] = t[s]);
  if (e && e.defaultProps)
    for (s in ((t = e.defaultProps), t)) l[s] === void 0 && (l[s] = t[s]);
  return {
    $$typeof: D0,
    type: e,
    key: a,
    ref: i,
    props: l,
    _owner: A0.current,
  };
}
$s.Fragment = F0;
$s.jsx = xc;
$s.jsxs = xc;
ac.exports = $s;
var r = ac.exports,
  gc = { exports: {} },
  Ve = {},
  vc = { exports: {} },
  yc = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(E, P) {
    var m = E.length;
    E.push(P);
    e: for (; 0 < m; ) {
      var p = (m - 1) >>> 1,
        M = E[p];
      if (0 < l(M, P)) ((E[p] = P), (E[m] = M), (m = p));
      else break e;
    }
  }
  function n(E) {
    return E.length === 0 ? null : E[0];
  }
  function s(E) {
    if (E.length === 0) return null;
    var P = E[0],
      m = E.pop();
    if (m !== P) {
      E[0] = m;
      e: for (var p = 0, M = E.length, F = M >>> 1; p < F; ) {
        var _ = 2 * (p + 1) - 1,
          R = E[_],
          I = _ + 1,
          A = E[I];
        if (0 > l(R, m))
          I < M && 0 > l(A, R)
            ? ((E[p] = A), (E[I] = m), (p = I))
            : ((E[p] = R), (E[_] = m), (p = _));
        else if (I < M && 0 > l(A, m)) ((E[p] = A), (E[I] = m), (p = I));
        else break e;
      }
    }
    return P;
  }
  function l(E, P) {
    var m = E.sortIndex - P.sortIndex;
    return m !== 0 ? m : E.id - P.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var a = performance;
    e.unstable_now = function () {
      return a.now();
    };
  } else {
    var i = Date,
      o = i.now();
    e.unstable_now = function () {
      return i.now() - o;
    };
  }
  var c = [],
    h = [],
    g = 1,
    v = null,
    y = 3,
    N = !1,
    b = !1,
    k = !1,
    z = typeof setTimeout == "function" ? setTimeout : null,
    d = typeof clearTimeout == "function" ? clearTimeout : null,
    u = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function f(E) {
    for (var P = n(h); P !== null; ) {
      if (P.callback === null) s(h);
      else if (P.startTime <= E)
        (s(h), (P.sortIndex = P.expirationTime), t(c, P));
      else break;
      P = n(h);
    }
  }
  function x(E) {
    if (((k = !1), f(E), !b))
      if (n(c) !== null) ((b = !0), J(w));
      else {
        var P = n(h);
        P !== null && se(x, P.startTime - E);
      }
  }
  function w(E, P) {
    ((b = !1), k && ((k = !1), d(C), (C = -1)), (N = !0));
    var m = y;
    try {
      for (
        f(P), v = n(c);
        v !== null && (!(v.expirationTime > P) || (E && !Z()));
      ) {
        var p = v.callback;
        if (typeof p == "function") {
          ((v.callback = null), (y = v.priorityLevel));
          var M = p(v.expirationTime <= P);
          ((P = e.unstable_now()),
            typeof M == "function" ? (v.callback = M) : v === n(c) && s(c),
            f(P));
        } else s(c);
        v = n(c);
      }
      if (v !== null) var F = !0;
      else {
        var _ = n(h);
        (_ !== null && se(x, _.startTime - P), (F = !1));
      }
      return F;
    } finally {
      ((v = null), (y = m), (N = !1));
    }
  }
  var S = !1,
    j = null,
    C = -1,
    X = 5,
    D = -1;
  function Z() {
    return !(e.unstable_now() - D < X);
  }
  function W() {
    if (j !== null) {
      var E = e.unstable_now();
      D = E;
      var P = !0;
      try {
        P = j(!0, E);
      } finally {
        P ? K() : ((S = !1), (j = null));
      }
    } else S = !1;
  }
  var K;
  if (typeof u == "function")
    K = function () {
      u(W);
    };
  else if (typeof MessageChannel < "u") {
    var q = new MessageChannel(),
      Q = q.port2;
    ((q.port1.onmessage = W),
      (K = function () {
        Q.postMessage(null);
      }));
  } else
    K = function () {
      z(W, 0);
    };
  function J(E) {
    ((j = E), S || ((S = !0), K()));
  }
  function se(E, P) {
    C = z(function () {
      E(e.unstable_now());
    }, P);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (E) {
      E.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      b || N || ((b = !0), J(w));
    }),
    (e.unstable_forceFrameRate = function (E) {
      0 > E || 125 < E
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (X = 0 < E ? Math.floor(1e3 / E) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return y;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(c);
    }),
    (e.unstable_next = function (E) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var P = 3;
          break;
        default:
          P = y;
      }
      var m = y;
      y = P;
      try {
        return E();
      } finally {
        y = m;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (E, P) {
      switch (E) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          E = 3;
      }
      var m = y;
      y = E;
      try {
        return P();
      } finally {
        y = m;
      }
    }),
    (e.unstable_scheduleCallback = function (E, P, m) {
      var p = e.unstable_now();
      switch (
        (typeof m == "object" && m !== null
          ? ((m = m.delay), (m = typeof m == "number" && 0 < m ? p + m : p))
          : (m = p),
        E)
      ) {
        case 1:
          var M = -1;
          break;
        case 2:
          M = 250;
          break;
        case 5:
          M = 1073741823;
          break;
        case 4:
          M = 1e4;
          break;
        default:
          M = 5e3;
      }
      return (
        (M = m + M),
        (E = {
          id: g++,
          callback: P,
          priorityLevel: E,
          startTime: m,
          expirationTime: M,
          sortIndex: -1,
        }),
        m > p
          ? ((E.sortIndex = m),
            t(h, E),
            n(c) === null &&
              E === n(h) &&
              (k ? (d(C), (C = -1)) : (k = !0), se(x, m - p)))
          : ((E.sortIndex = M), t(c, E), b || N || ((b = !0), J(w))),
        E
      );
    }),
    (e.unstable_shouldYield = Z),
    (e.unstable_wrapCallback = function (E) {
      var P = y;
      return function () {
        var m = y;
        y = P;
        try {
          return E.apply(this, arguments);
        } finally {
          y = m;
        }
      };
    }));
})(yc);
vc.exports = yc;
var O0 = vc.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var $0 = T,
  Ue = O0;
function L(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var bc = new Set(),
  fr = {};
function dn(e, t) {
  (_n(e, t), _n(e + "Capture", t));
}
function _n(e, t) {
  for (fr[e] = t, e = 0; e < t.length; e++) bc.add(t[e]);
}
var vt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Rl = Object.prototype.hasOwnProperty,
  H0 =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Bi = {},
  qi = {};
function B0(e) {
  return Rl.call(qi, e)
    ? !0
    : Rl.call(Bi, e)
      ? !1
      : H0.test(e)
        ? (qi[e] = !0)
        : ((Bi[e] = !0), !1);
}
function q0(e, t, n, s) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return s
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function U0(e, t, n, s) {
  if (t === null || typeof t > "u" || q0(e, t, n, s)) return !0;
  if (s) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Fe(e, t, n, s, l, a, i) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = s),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = a),
    (this.removeEmptyString = i));
}
var Me = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    Me[e] = new Fe(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  Me[t] = new Fe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  Me[e] = new Fe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  Me[e] = new Fe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    Me[e] = new Fe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  Me[e] = new Fe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  Me[e] = new Fe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  Me[e] = new Fe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  Me[e] = new Fe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Aa = /[\-:]([a-z])/g;
function Ia(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Aa, Ia);
    Me[t] = new Fe(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Aa, Ia);
    Me[t] = new Fe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Aa, Ia);
  Me[t] = new Fe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  Me[e] = new Fe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
Me.xlinkHref = new Fe(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  Me[e] = new Fe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Oa(e, t, n, s) {
  var l = Me.hasOwnProperty(t) ? Me[t] : null;
  (l !== null
    ? l.type !== 0
    : s ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (U0(t, n, l, s) && (n = null),
    s || l === null
      ? B0(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : l.mustUseProperty
        ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
        : ((t = l.attributeName),
          (s = l.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((l = l.type),
              (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
              s ? e.setAttributeNS(s, t, n) : e.setAttribute(t, n))));
}
var jt = $0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Or = Symbol.for("react.element"),
  hn = Symbol.for("react.portal"),
  fn = Symbol.for("react.fragment"),
  $a = Symbol.for("react.strict_mode"),
  Al = Symbol.for("react.profiler"),
  wc = Symbol.for("react.provider"),
  jc = Symbol.for("react.context"),
  Ha = Symbol.for("react.forward_ref"),
  Il = Symbol.for("react.suspense"),
  Ol = Symbol.for("react.suspense_list"),
  Ba = Symbol.for("react.memo"),
  kt = Symbol.for("react.lazy"),
  Nc = Symbol.for("react.offscreen"),
  Ui = Symbol.iterator;
function Wn(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Ui && e[Ui]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var fe = Object.assign,
  ol;
function er(e) {
  if (ol === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      ol = (t && t[1]) || "";
    }
  return (
    `
` +
    ol +
    e
  );
}
var cl = !1;
function dl(e, t) {
  if (!e || cl) return "";
  cl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (h) {
          var s = h;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (h) {
          s = h;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (h) {
        s = h;
      }
      e();
    }
  } catch (h) {
    if (h && s && typeof h.stack == "string") {
      for (
        var l = h.stack.split(`
`),
          a = s.stack.split(`
`),
          i = l.length - 1,
          o = a.length - 1;
        1 <= i && 0 <= o && l[i] !== a[o];
      )
        o--;
      for (; 1 <= i && 0 <= o; i--, o--)
        if (l[i] !== a[o]) {
          if (i !== 1 || o !== 1)
            do
              if ((i--, o--, 0 > o || l[i] !== a[o])) {
                var c =
                  `
` + l[i].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    c.includes("<anonymous>") &&
                    (c = c.replace("<anonymous>", e.displayName)),
                  c
                );
              }
            while (1 <= i && 0 <= o);
          break;
        }
    }
  } finally {
    ((cl = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? er(e) : "";
}
function V0(e) {
  switch (e.tag) {
    case 5:
      return er(e.type);
    case 16:
      return er("Lazy");
    case 13:
      return er("Suspense");
    case 19:
      return er("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = dl(e.type, !1)), e);
    case 11:
      return ((e = dl(e.type.render, !1)), e);
    case 1:
      return ((e = dl(e.type, !0)), e);
    default:
      return "";
  }
}
function $l(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case fn:
      return "Fragment";
    case hn:
      return "Portal";
    case Al:
      return "Profiler";
    case $a:
      return "StrictMode";
    case Il:
      return "Suspense";
    case Ol:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case jc:
        return (e.displayName || "Context") + ".Consumer";
      case wc:
        return (e._context.displayName || "Context") + ".Provider";
      case Ha:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Ba:
        return (
          (t = e.displayName || null),
          t !== null ? t : $l(e.type) || "Memo"
        );
      case kt:
        ((t = e._payload), (e = e._init));
        try {
          return $l(e(t));
        } catch {}
    }
  return null;
}
function W0(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return $l(t);
    case 8:
      return t === $a ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function $t(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function kc(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function G0(e) {
  var t = kc(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    s = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var l = n.get,
      a = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (i) {
          ((s = "" + i), a.call(this, i));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return s;
        },
        setValue: function (i) {
          s = "" + i;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function $r(e) {
  e._valueTracker || (e._valueTracker = G0(e));
}
function Sc(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    s = "";
  return (
    e && (s = kc(e) ? (e.checked ? "true" : "false") : e.value),
    (e = s),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function hs(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Hl(e, t) {
  var n = t.checked;
  return fe({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Vi(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    s = t.checked != null ? t.checked : t.defaultChecked;
  ((n = $t(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: s,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function Cc(e, t) {
  ((t = t.checked), t != null && Oa(e, "checked", t, !1));
}
function Bl(e, t) {
  Cc(e, t);
  var n = $t(t.value),
    s = t.type;
  if (n != null)
    s === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (s === "submit" || s === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? ql(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && ql(e, t.type, $t(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function Wi(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var s = t.type;
    if (
      !(
        (s !== "submit" && s !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function ql(e, t, n) {
  (t !== "number" || hs(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var tr = Array.isArray;
function Sn(e, t, n, s) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      ((l = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && s && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + $t(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        ((e[l].selected = !0), s && (e[l].defaultSelected = !0));
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Ul(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(L(91));
  return fe({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Gi(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(L(92));
      if (tr(n)) {
        if (1 < n.length) throw Error(L(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: $t(n) };
}
function Mc(e, t) {
  var n = $t(t.value),
    s = $t(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    s != null && (e.defaultValue = "" + s));
}
function Qi(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Tc(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Vl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Tc(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var Hr,
  Ec = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, s, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, s, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        Hr = Hr || document.createElement("div"),
          Hr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Hr.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function mr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var sr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Q0 = ["Webkit", "ms", "Moz", "O"];
Object.keys(sr).forEach(function (e) {
  Q0.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (sr[t] = sr[e]));
  });
});
function Pc(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (sr.hasOwnProperty(e) && sr[e])
      ? ("" + t).trim()
      : t + "px";
}
function _c(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var s = n.indexOf("--") === 0,
        l = Pc(n, t[n], s);
      (n === "float" && (n = "cssFloat"), s ? e.setProperty(n, l) : (e[n] = l));
    }
}
var K0 = fe(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function Wl(e, t) {
  if (t) {
    if (K0[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(L(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(L(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(L(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(L(62));
  }
}
function Gl(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Ql = null;
function qa(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Kl = null,
  Cn = null,
  Mn = null;
function Ki(e) {
  if ((e = Rr(e))) {
    if (typeof Kl != "function") throw Error(L(280));
    var t = e.stateNode;
    t && ((t = Vs(t)), Kl(e.stateNode, e.type, t));
  }
}
function zc(e) {
  Cn ? (Mn ? Mn.push(e) : (Mn = [e])) : (Cn = e);
}
function Lc() {
  if (Cn) {
    var e = Cn,
      t = Mn;
    if (((Mn = Cn = null), Ki(e), t)) for (e = 0; e < t.length; e++) Ki(t[e]);
  }
}
function Dc(e, t) {
  return e(t);
}
function Fc() {}
var ul = !1;
function Rc(e, t, n) {
  if (ul) return e(t, n);
  ul = !0;
  try {
    return Dc(e, t, n);
  } finally {
    ((ul = !1), (Cn !== null || Mn !== null) && (Fc(), Lc()));
  }
}
function xr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var s = Vs(n);
  if (s === null) return null;
  n = s[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((s = !s.disabled) ||
        ((e = e.type),
        (s = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !s));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(L(231, t, typeof n));
  return n;
}
var Yl = !1;
if (vt)
  try {
    var Gn = {};
    (Object.defineProperty(Gn, "passive", {
      get: function () {
        Yl = !0;
      },
    }),
      window.addEventListener("test", Gn, Gn),
      window.removeEventListener("test", Gn, Gn));
  } catch {
    Yl = !1;
  }
function Y0(e, t, n, s, l, a, i, o, c) {
  var h = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, h);
  } catch (g) {
    this.onError(g);
  }
}
var lr = !1,
  fs = null,
  ms = !1,
  Xl = null,
  X0 = {
    onError: function (e) {
      ((lr = !0), (fs = e));
    },
  };
function Z0(e, t, n, s, l, a, i, o, c) {
  ((lr = !1), (fs = null), Y0.apply(X0, arguments));
}
function J0(e, t, n, s, l, a, i, o, c) {
  if ((Z0.apply(this, arguments), lr)) {
    if (lr) {
      var h = fs;
      ((lr = !1), (fs = null));
    } else throw Error(L(198));
    ms || ((ms = !0), (Xl = h));
  }
}
function un(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Ac(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Yi(e) {
  if (un(e) !== e) throw Error(L(188));
}
function ep(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = un(e)), t === null)) throw Error(L(188));
    return t !== e ? null : e;
  }
  for (var n = e, s = t; ; ) {
    var l = n.return;
    if (l === null) break;
    var a = l.alternate;
    if (a === null) {
      if (((s = l.return), s !== null)) {
        n = s;
        continue;
      }
      break;
    }
    if (l.child === a.child) {
      for (a = l.child; a; ) {
        if (a === n) return (Yi(l), e);
        if (a === s) return (Yi(l), t);
        a = a.sibling;
      }
      throw Error(L(188));
    }
    if (n.return !== s.return) ((n = l), (s = a));
    else {
      for (var i = !1, o = l.child; o; ) {
        if (o === n) {
          ((i = !0), (n = l), (s = a));
          break;
        }
        if (o === s) {
          ((i = !0), (s = l), (n = a));
          break;
        }
        o = o.sibling;
      }
      if (!i) {
        for (o = a.child; o; ) {
          if (o === n) {
            ((i = !0), (n = a), (s = l));
            break;
          }
          if (o === s) {
            ((i = !0), (s = a), (n = l));
            break;
          }
          o = o.sibling;
        }
        if (!i) throw Error(L(189));
      }
    }
    if (n.alternate !== s) throw Error(L(190));
  }
  if (n.tag !== 3) throw Error(L(188));
  return n.stateNode.current === n ? e : t;
}
function Ic(e) {
  return ((e = ep(e)), e !== null ? Oc(e) : null);
}
function Oc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Oc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var $c = Ue.unstable_scheduleCallback,
  Xi = Ue.unstable_cancelCallback,
  tp = Ue.unstable_shouldYield,
  np = Ue.unstable_requestPaint,
  ge = Ue.unstable_now,
  rp = Ue.unstable_getCurrentPriorityLevel,
  Ua = Ue.unstable_ImmediatePriority,
  Hc = Ue.unstable_UserBlockingPriority,
  xs = Ue.unstable_NormalPriority,
  sp = Ue.unstable_LowPriority,
  Bc = Ue.unstable_IdlePriority,
  Hs = null,
  ut = null;
function lp(e) {
  if (ut && typeof ut.onCommitFiberRoot == "function")
    try {
      ut.onCommitFiberRoot(Hs, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var st = Math.clz32 ? Math.clz32 : op,
  ap = Math.log,
  ip = Math.LN2;
function op(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((ap(e) / ip) | 0)) | 0);
}
var Br = 64,
  qr = 4194304;
function nr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function gs(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var s = 0,
    l = e.suspendedLanes,
    a = e.pingedLanes,
    i = n & 268435455;
  if (i !== 0) {
    var o = i & ~l;
    o !== 0 ? (s = nr(o)) : ((a &= i), a !== 0 && (s = nr(a)));
  } else ((i = n & ~l), i !== 0 ? (s = nr(i)) : a !== 0 && (s = nr(a)));
  if (s === 0) return 0;
  if (
    t !== 0 &&
    t !== s &&
    !(t & l) &&
    ((l = s & -s), (a = t & -t), l >= a || (l === 16 && (a & 4194240) !== 0))
  )
    return t;
  if ((s & 4 && (s |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= s; 0 < t; )
      ((n = 31 - st(t)), (l = 1 << n), (s |= e[n]), (t &= ~l));
  return s;
}
function cp(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function dp(e, t) {
  for (
    var n = e.suspendedLanes,
      s = e.pingedLanes,
      l = e.expirationTimes,
      a = e.pendingLanes;
    0 < a;
  ) {
    var i = 31 - st(a),
      o = 1 << i,
      c = l[i];
    (c === -1
      ? (!(o & n) || o & s) && (l[i] = cp(o, t))
      : c <= t && (e.expiredLanes |= o),
      (a &= ~o));
  }
}
function Zl(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function qc() {
  var e = Br;
  return ((Br <<= 1), !(Br & 4194240) && (Br = 64), e);
}
function pl(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Dr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - st(t)),
    (e[t] = n));
}
function up(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var s = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var l = 31 - st(n),
      a = 1 << l;
    ((t[l] = 0), (s[l] = -1), (e[l] = -1), (n &= ~a));
  }
}
function Va(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var s = 31 - st(n),
      l = 1 << s;
    ((l & t) | (e[s] & t) && (e[s] |= t), (n &= ~l));
  }
}
var re = 0;
function Uc(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var Vc,
  Wa,
  Wc,
  Gc,
  Qc,
  Jl = !1,
  Ur = [],
  zt = null,
  Lt = null,
  Dt = null,
  gr = new Map(),
  vr = new Map(),
  Ct = [],
  pp =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Zi(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      zt = null;
      break;
    case "dragenter":
    case "dragleave":
      Lt = null;
      break;
    case "mouseover":
    case "mouseout":
      Dt = null;
      break;
    case "pointerover":
    case "pointerout":
      gr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      vr.delete(t.pointerId);
  }
}
function Qn(e, t, n, s, l, a) {
  return e === null || e.nativeEvent !== a
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: s,
        nativeEvent: a,
        targetContainers: [l],
      }),
      t !== null && ((t = Rr(t)), t !== null && Wa(t)),
      e)
    : ((e.eventSystemFlags |= s),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function hp(e, t, n, s, l) {
  switch (t) {
    case "focusin":
      return ((zt = Qn(zt, e, t, n, s, l)), !0);
    case "dragenter":
      return ((Lt = Qn(Lt, e, t, n, s, l)), !0);
    case "mouseover":
      return ((Dt = Qn(Dt, e, t, n, s, l)), !0);
    case "pointerover":
      var a = l.pointerId;
      return (gr.set(a, Qn(gr.get(a) || null, e, t, n, s, l)), !0);
    case "gotpointercapture":
      return (
        (a = l.pointerId),
        vr.set(a, Qn(vr.get(a) || null, e, t, n, s, l)),
        !0
      );
  }
  return !1;
}
function Kc(e) {
  var t = Yt(e.target);
  if (t !== null) {
    var n = un(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Ac(n)), t !== null)) {
          ((e.blockedOn = t),
            Qc(e.priority, function () {
              Wc(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function rs(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = ea(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var s = new n.constructor(n.type, n);
      ((Ql = s), n.target.dispatchEvent(s), (Ql = null));
    } else return ((t = Rr(n)), t !== null && Wa(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Ji(e, t, n) {
  rs(e) && n.delete(t);
}
function fp() {
  ((Jl = !1),
    zt !== null && rs(zt) && (zt = null),
    Lt !== null && rs(Lt) && (Lt = null),
    Dt !== null && rs(Dt) && (Dt = null),
    gr.forEach(Ji),
    vr.forEach(Ji));
}
function Kn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    Jl ||
      ((Jl = !0),
      Ue.unstable_scheduleCallback(Ue.unstable_NormalPriority, fp)));
}
function yr(e) {
  function t(l) {
    return Kn(l, e);
  }
  if (0 < Ur.length) {
    Kn(Ur[0], e);
    for (var n = 1; n < Ur.length; n++) {
      var s = Ur[n];
      s.blockedOn === e && (s.blockedOn = null);
    }
  }
  for (
    zt !== null && Kn(zt, e),
      Lt !== null && Kn(Lt, e),
      Dt !== null && Kn(Dt, e),
      gr.forEach(t),
      vr.forEach(t),
      n = 0;
    n < Ct.length;
    n++
  )
    ((s = Ct[n]), s.blockedOn === e && (s.blockedOn = null));
  for (; 0 < Ct.length && ((n = Ct[0]), n.blockedOn === null); )
    (Kc(n), n.blockedOn === null && Ct.shift());
}
var Tn = jt.ReactCurrentBatchConfig,
  vs = !0;
function mp(e, t, n, s) {
  var l = re,
    a = Tn.transition;
  Tn.transition = null;
  try {
    ((re = 1), Ga(e, t, n, s));
  } finally {
    ((re = l), (Tn.transition = a));
  }
}
function xp(e, t, n, s) {
  var l = re,
    a = Tn.transition;
  Tn.transition = null;
  try {
    ((re = 4), Ga(e, t, n, s));
  } finally {
    ((re = l), (Tn.transition = a));
  }
}
function Ga(e, t, n, s) {
  if (vs) {
    var l = ea(e, t, n, s);
    if (l === null) (jl(e, t, s, ys, n), Zi(e, s));
    else if (hp(l, e, t, n, s)) s.stopPropagation();
    else if ((Zi(e, s), t & 4 && -1 < pp.indexOf(e))) {
      for (; l !== null; ) {
        var a = Rr(l);
        if (
          (a !== null && Vc(a),
          (a = ea(e, t, n, s)),
          a === null && jl(e, t, s, ys, n),
          a === l)
        )
          break;
        l = a;
      }
      l !== null && s.stopPropagation();
    } else jl(e, t, s, null, n);
  }
}
var ys = null;
function ea(e, t, n, s) {
  if (((ys = null), (e = qa(s)), (e = Yt(e)), e !== null))
    if (((t = un(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Ac(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((ys = e), null);
}
function Yc(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (rp()) {
        case Ua:
          return 1;
        case Hc:
          return 4;
        case xs:
        case sp:
          return 16;
        case Bc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Tt = null,
  Qa = null,
  ss = null;
function Xc() {
  if (ss) return ss;
  var e,
    t = Qa,
    n = t.length,
    s,
    l = "value" in Tt ? Tt.value : Tt.textContent,
    a = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var i = n - e;
  for (s = 1; s <= i && t[n - s] === l[a - s]; s++);
  return (ss = l.slice(e, 1 < s ? 1 - s : void 0));
}
function ls(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Vr() {
  return !0;
}
function eo() {
  return !1;
}
function We(e) {
  function t(n, s, l, a, i) {
    ((this._reactName = n),
      (this._targetInst = l),
      (this.type = s),
      (this.nativeEvent = a),
      (this.target = i),
      (this.currentTarget = null));
    for (var o in e)
      e.hasOwnProperty(o) && ((n = e[o]), (this[o] = n ? n(a) : a[o]));
    return (
      (this.isDefaultPrevented = (
        a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1
      )
        ? Vr
        : eo),
      (this.isPropagationStopped = eo),
      this
    );
  }
  return (
    fe(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Vr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Vr));
      },
      persist: function () {},
      isPersistent: Vr,
    }),
    t
  );
}
var Un = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Ka = We(Un),
  Fr = fe({}, Un, { view: 0, detail: 0 }),
  gp = We(Fr),
  hl,
  fl,
  Yn,
  Bs = fe({}, Fr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Ya,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Yn &&
            (Yn && e.type === "mousemove"
              ? ((hl = e.screenX - Yn.screenX), (fl = e.screenY - Yn.screenY))
              : (fl = hl = 0),
            (Yn = e)),
          hl);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : fl;
    },
  }),
  to = We(Bs),
  vp = fe({}, Bs, { dataTransfer: 0 }),
  yp = We(vp),
  bp = fe({}, Fr, { relatedTarget: 0 }),
  ml = We(bp),
  wp = fe({}, Un, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  jp = We(wp),
  Np = fe({}, Un, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  kp = We(Np),
  Sp = fe({}, Un, { data: 0 }),
  no = We(Sp),
  Cp = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Mp = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Tp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function Ep(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Tp[e]) ? !!t[e] : !1;
}
function Ya() {
  return Ep;
}
var Pp = fe({}, Fr, {
    key: function (e) {
      if (e.key) {
        var t = Cp[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = ls(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Mp[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Ya,
    charCode: function (e) {
      return e.type === "keypress" ? ls(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? ls(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  _p = We(Pp),
  zp = fe({}, Bs, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  ro = We(zp),
  Lp = fe({}, Fr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Ya,
  }),
  Dp = We(Lp),
  Fp = fe({}, Un, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Rp = We(Fp),
  Ap = fe({}, Bs, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Ip = We(Ap),
  Op = [9, 13, 27, 32],
  Xa = vt && "CompositionEvent" in window,
  ar = null;
vt && "documentMode" in document && (ar = document.documentMode);
var $p = vt && "TextEvent" in window && !ar,
  Zc = vt && (!Xa || (ar && 8 < ar && 11 >= ar)),
  so = " ",
  lo = !1;
function Jc(e, t) {
  switch (e) {
    case "keyup":
      return Op.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function ed(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var mn = !1;
function Hp(e, t) {
  switch (e) {
    case "compositionend":
      return ed(t);
    case "keypress":
      return t.which !== 32 ? null : ((lo = !0), so);
    case "textInput":
      return ((e = t.data), e === so && lo ? null : e);
    default:
      return null;
  }
}
function Bp(e, t) {
  if (mn)
    return e === "compositionend" || (!Xa && Jc(e, t))
      ? ((e = Xc()), (ss = Qa = Tt = null), (mn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return Zc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var qp = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function ao(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!qp[e.type] : t === "textarea";
}
function td(e, t, n, s) {
  (zc(s),
    (t = bs(t, "onChange")),
    0 < t.length &&
      ((n = new Ka("onChange", "change", null, n, s)),
      e.push({ event: n, listeners: t })));
}
var ir = null,
  br = null;
function Up(e) {
  pd(e, 0);
}
function qs(e) {
  var t = vn(e);
  if (Sc(t)) return e;
}
function Vp(e, t) {
  if (e === "change") return t;
}
var nd = !1;
if (vt) {
  var xl;
  if (vt) {
    var gl = "oninput" in document;
    if (!gl) {
      var io = document.createElement("div");
      (io.setAttribute("oninput", "return;"),
        (gl = typeof io.oninput == "function"));
    }
    xl = gl;
  } else xl = !1;
  nd = xl && (!document.documentMode || 9 < document.documentMode);
}
function oo() {
  ir && (ir.detachEvent("onpropertychange", rd), (br = ir = null));
}
function rd(e) {
  if (e.propertyName === "value" && qs(br)) {
    var t = [];
    (td(t, br, e, qa(e)), Rc(Up, t));
  }
}
function Wp(e, t, n) {
  e === "focusin"
    ? (oo(), (ir = t), (br = n), ir.attachEvent("onpropertychange", rd))
    : e === "focusout" && oo();
}
function Gp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return qs(br);
}
function Qp(e, t) {
  if (e === "click") return qs(t);
}
function Kp(e, t) {
  if (e === "input" || e === "change") return qs(t);
}
function Yp(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var at = typeof Object.is == "function" ? Object.is : Yp;
function wr(e, t) {
  if (at(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    s = Object.keys(t);
  if (n.length !== s.length) return !1;
  for (s = 0; s < n.length; s++) {
    var l = n[s];
    if (!Rl.call(t, l) || !at(e[l], t[l])) return !1;
  }
  return !0;
}
function co(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function uo(e, t) {
  var n = co(e);
  e = 0;
  for (var s; n; ) {
    if (n.nodeType === 3) {
      if (((s = e + n.textContent.length), e <= t && s >= t))
        return { node: n, offset: t - e };
      e = s;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = co(n);
  }
}
function sd(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? sd(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function ld() {
  for (var e = window, t = hs(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = hs(e.document);
  }
  return t;
}
function Za(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function Xp(e) {
  var t = ld(),
    n = e.focusedElem,
    s = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    sd(n.ownerDocument.documentElement, n)
  ) {
    if (s !== null && Za(n)) {
      if (
        ((t = s.start),
        (e = s.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          a = Math.min(s.start, l);
        ((s = s.end === void 0 ? a : Math.min(s.end, l)),
          !e.extend && a > s && ((l = s), (s = a), (a = l)),
          (l = uo(n, a)));
        var i = uo(n, s);
        l &&
          i &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== i.node ||
            e.focusOffset !== i.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          a > s
            ? (e.addRange(t), e.extend(i.node, i.offset))
            : (t.setEnd(i.node, i.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var Zp = vt && "documentMode" in document && 11 >= document.documentMode,
  xn = null,
  ta = null,
  or = null,
  na = !1;
function po(e, t, n) {
  var s = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  na ||
    xn == null ||
    xn !== hs(s) ||
    ((s = xn),
    "selectionStart" in s && Za(s)
      ? (s = { start: s.selectionStart, end: s.selectionEnd })
      : ((s = (
          (s.ownerDocument && s.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (s = {
          anchorNode: s.anchorNode,
          anchorOffset: s.anchorOffset,
          focusNode: s.focusNode,
          focusOffset: s.focusOffset,
        })),
    (or && wr(or, s)) ||
      ((or = s),
      (s = bs(ta, "onSelect")),
      0 < s.length &&
        ((t = new Ka("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: s }),
        (t.target = xn))));
}
function Wr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var gn = {
    animationend: Wr("Animation", "AnimationEnd"),
    animationiteration: Wr("Animation", "AnimationIteration"),
    animationstart: Wr("Animation", "AnimationStart"),
    transitionend: Wr("Transition", "TransitionEnd"),
  },
  vl = {},
  ad = {};
vt &&
  ((ad = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete gn.animationend.animation,
    delete gn.animationiteration.animation,
    delete gn.animationstart.animation),
  "TransitionEvent" in window || delete gn.transitionend.transition);
function Us(e) {
  if (vl[e]) return vl[e];
  if (!gn[e]) return e;
  var t = gn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in ad) return (vl[e] = t[n]);
  return e;
}
var id = Us("animationend"),
  od = Us("animationiteration"),
  cd = Us("animationstart"),
  dd = Us("transitionend"),
  ud = new Map(),
  ho =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Bt(e, t) {
  (ud.set(e, t), dn(t, [e]));
}
for (var yl = 0; yl < ho.length; yl++) {
  var bl = ho[yl],
    Jp = bl.toLowerCase(),
    eh = bl[0].toUpperCase() + bl.slice(1);
  Bt(Jp, "on" + eh);
}
Bt(id, "onAnimationEnd");
Bt(od, "onAnimationIteration");
Bt(cd, "onAnimationStart");
Bt("dblclick", "onDoubleClick");
Bt("focusin", "onFocus");
Bt("focusout", "onBlur");
Bt(dd, "onTransitionEnd");
_n("onMouseEnter", ["mouseout", "mouseover"]);
_n("onMouseLeave", ["mouseout", "mouseover"]);
_n("onPointerEnter", ["pointerout", "pointerover"]);
_n("onPointerLeave", ["pointerout", "pointerover"]);
dn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
dn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
dn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
dn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
dn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
dn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var rr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  th = new Set("cancel close invalid load scroll toggle".split(" ").concat(rr));
function fo(e, t, n) {
  var s = e.type || "unknown-event";
  ((e.currentTarget = n), J0(s, t, void 0, e), (e.currentTarget = null));
}
function pd(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var s = e[n],
      l = s.event;
    s = s.listeners;
    e: {
      var a = void 0;
      if (t)
        for (var i = s.length - 1; 0 <= i; i--) {
          var o = s[i],
            c = o.instance,
            h = o.currentTarget;
          if (((o = o.listener), c !== a && l.isPropagationStopped())) break e;
          (fo(l, o, h), (a = c));
        }
      else
        for (i = 0; i < s.length; i++) {
          if (
            ((o = s[i]),
            (c = o.instance),
            (h = o.currentTarget),
            (o = o.listener),
            c !== a && l.isPropagationStopped())
          )
            break e;
          (fo(l, o, h), (a = c));
        }
    }
  }
  if (ms) throw ((e = Xl), (ms = !1), (Xl = null), e);
}
function ie(e, t) {
  var n = t[ia];
  n === void 0 && (n = t[ia] = new Set());
  var s = e + "__bubble";
  n.has(s) || (hd(t, e, 2, !1), n.add(s));
}
function wl(e, t, n) {
  var s = 0;
  (t && (s |= 4), hd(n, e, s, t));
}
var Gr = "_reactListening" + Math.random().toString(36).slice(2);
function jr(e) {
  if (!e[Gr]) {
    ((e[Gr] = !0),
      bc.forEach(function (n) {
        n !== "selectionchange" && (th.has(n) || wl(n, !1, e), wl(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Gr] || ((t[Gr] = !0), wl("selectionchange", !1, t));
  }
}
function hd(e, t, n, s) {
  switch (Yc(t)) {
    case 1:
      var l = mp;
      break;
    case 4:
      l = xp;
      break;
    default:
      l = Ga;
  }
  ((n = l.bind(null, t, n, e)),
    (l = void 0),
    !Yl ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (l = !0),
    s
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
        ? e.addEventListener(t, n, { passive: l })
        : e.addEventListener(t, n, !1));
}
function jl(e, t, n, s, l) {
  var a = s;
  if (!(t & 1) && !(t & 2) && s !== null)
    e: for (;;) {
      if (s === null) return;
      var i = s.tag;
      if (i === 3 || i === 4) {
        var o = s.stateNode.containerInfo;
        if (o === l || (o.nodeType === 8 && o.parentNode === l)) break;
        if (i === 4)
          for (i = s.return; i !== null; ) {
            var c = i.tag;
            if (
              (c === 3 || c === 4) &&
              ((c = i.stateNode.containerInfo),
              c === l || (c.nodeType === 8 && c.parentNode === l))
            )
              return;
            i = i.return;
          }
        for (; o !== null; ) {
          if (((i = Yt(o)), i === null)) return;
          if (((c = i.tag), c === 5 || c === 6)) {
            s = a = i;
            continue e;
          }
          o = o.parentNode;
        }
      }
      s = s.return;
    }
  Rc(function () {
    var h = a,
      g = qa(n),
      v = [];
    e: {
      var y = ud.get(e);
      if (y !== void 0) {
        var N = Ka,
          b = e;
        switch (e) {
          case "keypress":
            if (ls(n) === 0) break e;
          case "keydown":
          case "keyup":
            N = _p;
            break;
          case "focusin":
            ((b = "focus"), (N = ml));
            break;
          case "focusout":
            ((b = "blur"), (N = ml));
            break;
          case "beforeblur":
          case "afterblur":
            N = ml;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            N = to;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            N = yp;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            N = Dp;
            break;
          case id:
          case od:
          case cd:
            N = jp;
            break;
          case dd:
            N = Rp;
            break;
          case "scroll":
            N = gp;
            break;
          case "wheel":
            N = Ip;
            break;
          case "copy":
          case "cut":
          case "paste":
            N = kp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            N = ro;
        }
        var k = (t & 4) !== 0,
          z = !k && e === "scroll",
          d = k ? (y !== null ? y + "Capture" : null) : y;
        k = [];
        for (var u = h, f; u !== null; ) {
          f = u;
          var x = f.stateNode;
          if (
            (f.tag === 5 &&
              x !== null &&
              ((f = x),
              d !== null && ((x = xr(u, d)), x != null && k.push(Nr(u, x, f)))),
            z)
          )
            break;
          u = u.return;
        }
        0 < k.length &&
          ((y = new N(y, b, null, n, g)), v.push({ event: y, listeners: k }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((y = e === "mouseover" || e === "pointerover"),
          (N = e === "mouseout" || e === "pointerout"),
          y &&
            n !== Ql &&
            (b = n.relatedTarget || n.fromElement) &&
            (Yt(b) || b[yt]))
        )
          break e;
        if (
          (N || y) &&
          ((y =
            g.window === g
              ? g
              : (y = g.ownerDocument)
                ? y.defaultView || y.parentWindow
                : window),
          N
            ? ((b = n.relatedTarget || n.toElement),
              (N = h),
              (b = b ? Yt(b) : null),
              b !== null &&
                ((z = un(b)), b !== z || (b.tag !== 5 && b.tag !== 6)) &&
                (b = null))
            : ((N = null), (b = h)),
          N !== b)
        ) {
          if (
            ((k = to),
            (x = "onMouseLeave"),
            (d = "onMouseEnter"),
            (u = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((k = ro),
              (x = "onPointerLeave"),
              (d = "onPointerEnter"),
              (u = "pointer")),
            (z = N == null ? y : vn(N)),
            (f = b == null ? y : vn(b)),
            (y = new k(x, u + "leave", N, n, g)),
            (y.target = z),
            (y.relatedTarget = f),
            (x = null),
            Yt(g) === h &&
              ((k = new k(d, u + "enter", b, n, g)),
              (k.target = f),
              (k.relatedTarget = z),
              (x = k)),
            (z = x),
            N && b)
          )
            t: {
              for (k = N, d = b, u = 0, f = k; f; f = pn(f)) u++;
              for (f = 0, x = d; x; x = pn(x)) f++;
              for (; 0 < u - f; ) ((k = pn(k)), u--);
              for (; 0 < f - u; ) ((d = pn(d)), f--);
              for (; u--; ) {
                if (k === d || (d !== null && k === d.alternate)) break t;
                ((k = pn(k)), (d = pn(d)));
              }
              k = null;
            }
          else k = null;
          (N !== null && mo(v, y, N, k, !1),
            b !== null && z !== null && mo(v, z, b, k, !0));
        }
      }
      e: {
        if (
          ((y = h ? vn(h) : window),
          (N = y.nodeName && y.nodeName.toLowerCase()),
          N === "select" || (N === "input" && y.type === "file"))
        )
          var w = Vp;
        else if (ao(y))
          if (nd) w = Kp;
          else {
            w = Gp;
            var S = Wp;
          }
        else
          (N = y.nodeName) &&
            N.toLowerCase() === "input" &&
            (y.type === "checkbox" || y.type === "radio") &&
            (w = Qp);
        if (w && (w = w(e, h))) {
          td(v, w, n, g);
          break e;
        }
        (S && S(e, y, h),
          e === "focusout" &&
            (S = y._wrapperState) &&
            S.controlled &&
            y.type === "number" &&
            ql(y, "number", y.value));
      }
      switch (((S = h ? vn(h) : window), e)) {
        case "focusin":
          (ao(S) || S.contentEditable === "true") &&
            ((xn = S), (ta = h), (or = null));
          break;
        case "focusout":
          or = ta = xn = null;
          break;
        case "mousedown":
          na = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((na = !1), po(v, n, g));
          break;
        case "selectionchange":
          if (Zp) break;
        case "keydown":
        case "keyup":
          po(v, n, g);
      }
      var j;
      if (Xa)
        e: {
          switch (e) {
            case "compositionstart":
              var C = "onCompositionStart";
              break e;
            case "compositionend":
              C = "onCompositionEnd";
              break e;
            case "compositionupdate":
              C = "onCompositionUpdate";
              break e;
          }
          C = void 0;
        }
      else
        mn
          ? Jc(e, n) && (C = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (C = "onCompositionStart");
      (C &&
        (Zc &&
          n.locale !== "ko" &&
          (mn || C !== "onCompositionStart"
            ? C === "onCompositionEnd" && mn && (j = Xc())
            : ((Tt = g),
              (Qa = "value" in Tt ? Tt.value : Tt.textContent),
              (mn = !0))),
        (S = bs(h, C)),
        0 < S.length &&
          ((C = new no(C, e, null, n, g)),
          v.push({ event: C, listeners: S }),
          j ? (C.data = j) : ((j = ed(n)), j !== null && (C.data = j)))),
        (j = $p ? Hp(e, n) : Bp(e, n)) &&
          ((h = bs(h, "onBeforeInput")),
          0 < h.length &&
            ((g = new no("onBeforeInput", "beforeinput", null, n, g)),
            v.push({ event: g, listeners: h }),
            (g.data = j))));
    }
    pd(v, t);
  });
}
function Nr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function bs(e, t) {
  for (var n = t + "Capture", s = []; e !== null; ) {
    var l = e,
      a = l.stateNode;
    (l.tag === 5 &&
      a !== null &&
      ((l = a),
      (a = xr(e, n)),
      a != null && s.unshift(Nr(e, a, l)),
      (a = xr(e, t)),
      a != null && s.push(Nr(e, a, l))),
      (e = e.return));
  }
  return s;
}
function pn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function mo(e, t, n, s, l) {
  for (var a = t._reactName, i = []; n !== null && n !== s; ) {
    var o = n,
      c = o.alternate,
      h = o.stateNode;
    if (c !== null && c === s) break;
    (o.tag === 5 &&
      h !== null &&
      ((o = h),
      l
        ? ((c = xr(n, a)), c != null && i.unshift(Nr(n, c, o)))
        : l || ((c = xr(n, a)), c != null && i.push(Nr(n, c, o)))),
      (n = n.return));
  }
  i.length !== 0 && e.push({ event: t, listeners: i });
}
var nh = /\r\n?/g,
  rh = /\u0000|\uFFFD/g;
function xo(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      nh,
      `
`,
    )
    .replace(rh, "");
}
function Qr(e, t, n) {
  if (((t = xo(t)), xo(e) !== t && n)) throw Error(L(425));
}
function ws() {}
var ra = null,
  sa = null;
function la(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var aa = typeof setTimeout == "function" ? setTimeout : void 0,
  sh = typeof clearTimeout == "function" ? clearTimeout : void 0,
  go = typeof Promise == "function" ? Promise : void 0,
  lh =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof go < "u"
        ? function (e) {
            return go.resolve(null).then(e).catch(ah);
          }
        : aa;
function ah(e) {
  setTimeout(function () {
    throw e;
  });
}
function Nl(e, t) {
  var n = t,
    s = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === "/$")) {
        if (s === 0) {
          (e.removeChild(l), yr(t));
          return;
        }
        s--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || s++;
    n = l;
  } while (n);
  yr(t);
}
function Ft(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function vo(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var Vn = Math.random().toString(36).slice(2),
  dt = "__reactFiber$" + Vn,
  kr = "__reactProps$" + Vn,
  yt = "__reactContainer$" + Vn,
  ia = "__reactEvents$" + Vn,
  ih = "__reactListeners$" + Vn,
  oh = "__reactHandles$" + Vn;
function Yt(e) {
  var t = e[dt];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[yt] || n[dt])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = vo(e); e !== null; ) {
          if ((n = e[dt])) return n;
          e = vo(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function Rr(e) {
  return (
    (e = e[dt] || e[yt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function vn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(L(33));
}
function Vs(e) {
  return e[kr] || null;
}
var oa = [],
  yn = -1;
function qt(e) {
  return { current: e };
}
function oe(e) {
  0 > yn || ((e.current = oa[yn]), (oa[yn] = null), yn--);
}
function ae(e, t) {
  (yn++, (oa[yn] = e.current), (e.current = t));
}
var Ht = {},
  _e = qt(Ht),
  Ie = qt(!1),
  tn = Ht;
function zn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Ht;
  var s = e.stateNode;
  if (s && s.__reactInternalMemoizedUnmaskedChildContext === t)
    return s.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    a;
  for (a in n) l[a] = t[a];
  return (
    s &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function Oe(e) {
  return ((e = e.childContextTypes), e != null);
}
function js() {
  (oe(Ie), oe(_e));
}
function yo(e, t, n) {
  if (_e.current !== Ht) throw Error(L(168));
  (ae(_e, t), ae(Ie, n));
}
function fd(e, t, n) {
  var s = e.stateNode;
  if (((t = t.childContextTypes), typeof s.getChildContext != "function"))
    return n;
  s = s.getChildContext();
  for (var l in s) if (!(l in t)) throw Error(L(108, W0(e) || "Unknown", l));
  return fe({}, n, s);
}
function Ns(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Ht),
    (tn = _e.current),
    ae(_e, e),
    ae(Ie, Ie.current),
    !0
  );
}
function bo(e, t, n) {
  var s = e.stateNode;
  if (!s) throw Error(L(169));
  (n
    ? ((e = fd(e, t, tn)),
      (s.__reactInternalMemoizedMergedChildContext = e),
      oe(Ie),
      oe(_e),
      ae(_e, e))
    : oe(Ie),
    ae(Ie, n));
}
var ft = null,
  Ws = !1,
  kl = !1;
function md(e) {
  ft === null ? (ft = [e]) : ft.push(e);
}
function ch(e) {
  ((Ws = !0), md(e));
}
function Ut() {
  if (!kl && ft !== null) {
    kl = !0;
    var e = 0,
      t = re;
    try {
      var n = ft;
      for (re = 1; e < n.length; e++) {
        var s = n[e];
        do s = s(!0);
        while (s !== null);
      }
      ((ft = null), (Ws = !1));
    } catch (l) {
      throw (ft !== null && (ft = ft.slice(e + 1)), $c(Ua, Ut), l);
    } finally {
      ((re = t), (kl = !1));
    }
  }
  return null;
}
var bn = [],
  wn = 0,
  ks = null,
  Ss = 0,
  Ge = [],
  Qe = 0,
  nn = null,
  mt = 1,
  xt = "";
function Gt(e, t) {
  ((bn[wn++] = Ss), (bn[wn++] = ks), (ks = e), (Ss = t));
}
function xd(e, t, n) {
  ((Ge[Qe++] = mt), (Ge[Qe++] = xt), (Ge[Qe++] = nn), (nn = e));
  var s = mt;
  e = xt;
  var l = 32 - st(s) - 1;
  ((s &= ~(1 << l)), (n += 1));
  var a = 32 - st(t) + l;
  if (30 < a) {
    var i = l - (l % 5);
    ((a = (s & ((1 << i) - 1)).toString(32)),
      (s >>= i),
      (l -= i),
      (mt = (1 << (32 - st(t) + l)) | (n << l) | s),
      (xt = a + e));
  } else ((mt = (1 << a) | (n << l) | s), (xt = e));
}
function Ja(e) {
  e.return !== null && (Gt(e, 1), xd(e, 1, 0));
}
function ei(e) {
  for (; e === ks; )
    ((ks = bn[--wn]), (bn[wn] = null), (Ss = bn[--wn]), (bn[wn] = null));
  for (; e === nn; )
    ((nn = Ge[--Qe]),
      (Ge[Qe] = null),
      (xt = Ge[--Qe]),
      (Ge[Qe] = null),
      (mt = Ge[--Qe]),
      (Ge[Qe] = null));
}
var qe = null,
  Be = null,
  ue = !1,
  rt = null;
function gd(e, t) {
  var n = Ke(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function wo(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (qe = e), (Be = Ft(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (qe = e), (Be = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = nn !== null ? { id: mt, overflow: xt } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Ke(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (qe = e),
            (Be = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function ca(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function da(e) {
  if (ue) {
    var t = Be;
    if (t) {
      var n = t;
      if (!wo(e, t)) {
        if (ca(e)) throw Error(L(418));
        t = Ft(n.nextSibling);
        var s = qe;
        t && wo(e, t)
          ? gd(s, n)
          : ((e.flags = (e.flags & -4097) | 2), (ue = !1), (qe = e));
      }
    } else {
      if (ca(e)) throw Error(L(418));
      ((e.flags = (e.flags & -4097) | 2), (ue = !1), (qe = e));
    }
  }
}
function jo(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  qe = e;
}
function Kr(e) {
  if (e !== qe) return !1;
  if (!ue) return (jo(e), (ue = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !la(e.type, e.memoizedProps))),
    t && (t = Be))
  ) {
    if (ca(e)) throw (vd(), Error(L(418)));
    for (; t; ) (gd(e, t), (t = Ft(t.nextSibling)));
  }
  if ((jo(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(L(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Be = Ft(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Be = null;
    }
  } else Be = qe ? Ft(e.stateNode.nextSibling) : null;
  return !0;
}
function vd() {
  for (var e = Be; e; ) e = Ft(e.nextSibling);
}
function Ln() {
  ((Be = qe = null), (ue = !1));
}
function ti(e) {
  rt === null ? (rt = [e]) : rt.push(e);
}
var dh = jt.ReactCurrentBatchConfig;
function Xn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(L(309));
        var s = n.stateNode;
      }
      if (!s) throw Error(L(147, e));
      var l = s,
        a = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === a
        ? t.ref
        : ((t = function (i) {
            var o = l.refs;
            i === null ? delete o[a] : (o[a] = i);
          }),
          (t._stringRef = a),
          t);
    }
    if (typeof e != "string") throw Error(L(284));
    if (!n._owner) throw Error(L(290, e));
  }
  return e;
}
function Yr(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      L(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function No(e) {
  var t = e._init;
  return t(e._payload);
}
function yd(e) {
  function t(d, u) {
    if (e) {
      var f = d.deletions;
      f === null ? ((d.deletions = [u]), (d.flags |= 16)) : f.push(u);
    }
  }
  function n(d, u) {
    if (!e) return null;
    for (; u !== null; ) (t(d, u), (u = u.sibling));
    return null;
  }
  function s(d, u) {
    for (d = new Map(); u !== null; )
      (u.key !== null ? d.set(u.key, u) : d.set(u.index, u), (u = u.sibling));
    return d;
  }
  function l(d, u) {
    return ((d = Ot(d, u)), (d.index = 0), (d.sibling = null), d);
  }
  function a(d, u, f) {
    return (
      (d.index = f),
      e
        ? ((f = d.alternate),
          f !== null
            ? ((f = f.index), f < u ? ((d.flags |= 2), u) : f)
            : ((d.flags |= 2), u))
        : ((d.flags |= 1048576), u)
    );
  }
  function i(d) {
    return (e && d.alternate === null && (d.flags |= 2), d);
  }
  function o(d, u, f, x) {
    return u === null || u.tag !== 6
      ? ((u = _l(f, d.mode, x)), (u.return = d), u)
      : ((u = l(u, f)), (u.return = d), u);
  }
  function c(d, u, f, x) {
    var w = f.type;
    return w === fn
      ? g(d, u, f.props.children, x, f.key)
      : u !== null &&
          (u.elementType === w ||
            (typeof w == "object" &&
              w !== null &&
              w.$$typeof === kt &&
              No(w) === u.type))
        ? ((x = l(u, f.props)), (x.ref = Xn(d, u, f)), (x.return = d), x)
        : ((x = ps(f.type, f.key, f.props, null, d.mode, x)),
          (x.ref = Xn(d, u, f)),
          (x.return = d),
          x);
  }
  function h(d, u, f, x) {
    return u === null ||
      u.tag !== 4 ||
      u.stateNode.containerInfo !== f.containerInfo ||
      u.stateNode.implementation !== f.implementation
      ? ((u = zl(f, d.mode, x)), (u.return = d), u)
      : ((u = l(u, f.children || [])), (u.return = d), u);
  }
  function g(d, u, f, x, w) {
    return u === null || u.tag !== 7
      ? ((u = en(f, d.mode, x, w)), (u.return = d), u)
      : ((u = l(u, f)), (u.return = d), u);
  }
  function v(d, u, f) {
    if ((typeof u == "string" && u !== "") || typeof u == "number")
      return ((u = _l("" + u, d.mode, f)), (u.return = d), u);
    if (typeof u == "object" && u !== null) {
      switch (u.$$typeof) {
        case Or:
          return (
            (f = ps(u.type, u.key, u.props, null, d.mode, f)),
            (f.ref = Xn(d, null, u)),
            (f.return = d),
            f
          );
        case hn:
          return ((u = zl(u, d.mode, f)), (u.return = d), u);
        case kt:
          var x = u._init;
          return v(d, x(u._payload), f);
      }
      if (tr(u) || Wn(u))
        return ((u = en(u, d.mode, f, null)), (u.return = d), u);
      Yr(d, u);
    }
    return null;
  }
  function y(d, u, f, x) {
    var w = u !== null ? u.key : null;
    if ((typeof f == "string" && f !== "") || typeof f == "number")
      return w !== null ? null : o(d, u, "" + f, x);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Or:
          return f.key === w ? c(d, u, f, x) : null;
        case hn:
          return f.key === w ? h(d, u, f, x) : null;
        case kt:
          return ((w = f._init), y(d, u, w(f._payload), x));
      }
      if (tr(f) || Wn(f)) return w !== null ? null : g(d, u, f, x, null);
      Yr(d, f);
    }
    return null;
  }
  function N(d, u, f, x, w) {
    if ((typeof x == "string" && x !== "") || typeof x == "number")
      return ((d = d.get(f) || null), o(u, d, "" + x, w));
    if (typeof x == "object" && x !== null) {
      switch (x.$$typeof) {
        case Or:
          return (
            (d = d.get(x.key === null ? f : x.key) || null),
            c(u, d, x, w)
          );
        case hn:
          return (
            (d = d.get(x.key === null ? f : x.key) || null),
            h(u, d, x, w)
          );
        case kt:
          var S = x._init;
          return N(d, u, f, S(x._payload), w);
      }
      if (tr(x) || Wn(x)) return ((d = d.get(f) || null), g(u, d, x, w, null));
      Yr(u, x);
    }
    return null;
  }
  function b(d, u, f, x) {
    for (
      var w = null, S = null, j = u, C = (u = 0), X = null;
      j !== null && C < f.length;
      C++
    ) {
      j.index > C ? ((X = j), (j = null)) : (X = j.sibling);
      var D = y(d, j, f[C], x);
      if (D === null) {
        j === null && (j = X);
        break;
      }
      (e && j && D.alternate === null && t(d, j),
        (u = a(D, u, C)),
        S === null ? (w = D) : (S.sibling = D),
        (S = D),
        (j = X));
    }
    if (C === f.length) return (n(d, j), ue && Gt(d, C), w);
    if (j === null) {
      for (; C < f.length; C++)
        ((j = v(d, f[C], x)),
          j !== null &&
            ((u = a(j, u, C)),
            S === null ? (w = j) : (S.sibling = j),
            (S = j)));
      return (ue && Gt(d, C), w);
    }
    for (j = s(d, j); C < f.length; C++)
      ((X = N(j, d, C, f[C], x)),
        X !== null &&
          (e && X.alternate !== null && j.delete(X.key === null ? C : X.key),
          (u = a(X, u, C)),
          S === null ? (w = X) : (S.sibling = X),
          (S = X)));
    return (
      e &&
        j.forEach(function (Z) {
          return t(d, Z);
        }),
      ue && Gt(d, C),
      w
    );
  }
  function k(d, u, f, x) {
    var w = Wn(f);
    if (typeof w != "function") throw Error(L(150));
    if (((f = w.call(f)), f == null)) throw Error(L(151));
    for (
      var S = (w = null), j = u, C = (u = 0), X = null, D = f.next();
      j !== null && !D.done;
      C++, D = f.next()
    ) {
      j.index > C ? ((X = j), (j = null)) : (X = j.sibling);
      var Z = y(d, j, D.value, x);
      if (Z === null) {
        j === null && (j = X);
        break;
      }
      (e && j && Z.alternate === null && t(d, j),
        (u = a(Z, u, C)),
        S === null ? (w = Z) : (S.sibling = Z),
        (S = Z),
        (j = X));
    }
    if (D.done) return (n(d, j), ue && Gt(d, C), w);
    if (j === null) {
      for (; !D.done; C++, D = f.next())
        ((D = v(d, D.value, x)),
          D !== null &&
            ((u = a(D, u, C)),
            S === null ? (w = D) : (S.sibling = D),
            (S = D)));
      return (ue && Gt(d, C), w);
    }
    for (j = s(d, j); !D.done; C++, D = f.next())
      ((D = N(j, d, C, D.value, x)),
        D !== null &&
          (e && D.alternate !== null && j.delete(D.key === null ? C : D.key),
          (u = a(D, u, C)),
          S === null ? (w = D) : (S.sibling = D),
          (S = D)));
    return (
      e &&
        j.forEach(function (W) {
          return t(d, W);
        }),
      ue && Gt(d, C),
      w
    );
  }
  function z(d, u, f, x) {
    if (
      (typeof f == "object" &&
        f !== null &&
        f.type === fn &&
        f.key === null &&
        (f = f.props.children),
      typeof f == "object" && f !== null)
    ) {
      switch (f.$$typeof) {
        case Or:
          e: {
            for (var w = f.key, S = u; S !== null; ) {
              if (S.key === w) {
                if (((w = f.type), w === fn)) {
                  if (S.tag === 7) {
                    (n(d, S.sibling),
                      (u = l(S, f.props.children)),
                      (u.return = d),
                      (d = u));
                    break e;
                  }
                } else if (
                  S.elementType === w ||
                  (typeof w == "object" &&
                    w !== null &&
                    w.$$typeof === kt &&
                    No(w) === S.type)
                ) {
                  (n(d, S.sibling),
                    (u = l(S, f.props)),
                    (u.ref = Xn(d, S, f)),
                    (u.return = d),
                    (d = u));
                  break e;
                }
                n(d, S);
                break;
              } else t(d, S);
              S = S.sibling;
            }
            f.type === fn
              ? ((u = en(f.props.children, d.mode, x, f.key)),
                (u.return = d),
                (d = u))
              : ((x = ps(f.type, f.key, f.props, null, d.mode, x)),
                (x.ref = Xn(d, u, f)),
                (x.return = d),
                (d = x));
          }
          return i(d);
        case hn:
          e: {
            for (S = f.key; u !== null; ) {
              if (u.key === S)
                if (
                  u.tag === 4 &&
                  u.stateNode.containerInfo === f.containerInfo &&
                  u.stateNode.implementation === f.implementation
                ) {
                  (n(d, u.sibling),
                    (u = l(u, f.children || [])),
                    (u.return = d),
                    (d = u));
                  break e;
                } else {
                  n(d, u);
                  break;
                }
              else t(d, u);
              u = u.sibling;
            }
            ((u = zl(f, d.mode, x)), (u.return = d), (d = u));
          }
          return i(d);
        case kt:
          return ((S = f._init), z(d, u, S(f._payload), x));
      }
      if (tr(f)) return b(d, u, f, x);
      if (Wn(f)) return k(d, u, f, x);
      Yr(d, f);
    }
    return (typeof f == "string" && f !== "") || typeof f == "number"
      ? ((f = "" + f),
        u !== null && u.tag === 6
          ? (n(d, u.sibling), (u = l(u, f)), (u.return = d), (d = u))
          : (n(d, u), (u = _l(f, d.mode, x)), (u.return = d), (d = u)),
        i(d))
      : n(d, u);
  }
  return z;
}
var Dn = yd(!0),
  bd = yd(!1),
  Cs = qt(null),
  Ms = null,
  jn = null,
  ni = null;
function ri() {
  ni = jn = Ms = null;
}
function si(e) {
  var t = Cs.current;
  (oe(Cs), (e._currentValue = t));
}
function ua(e, t, n) {
  for (; e !== null; ) {
    var s = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), s !== null && (s.childLanes |= t))
        : s !== null && (s.childLanes & t) !== t && (s.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function En(e, t) {
  ((Ms = e),
    (ni = jn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (Ae = !0), (e.firstContext = null)));
}
function Ze(e) {
  var t = e._currentValue;
  if (ni !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), jn === null)) {
      if (Ms === null) throw Error(L(308));
      ((jn = e), (Ms.dependencies = { lanes: 0, firstContext: e }));
    } else jn = jn.next = e;
  return t;
}
var Xt = null;
function li(e) {
  Xt === null ? (Xt = [e]) : Xt.push(e);
}
function wd(e, t, n, s) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), li(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    bt(e, s)
  );
}
function bt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var St = !1;
function ai(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function jd(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function gt(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Rt(e, t, n) {
  var s = e.updateQueue;
  if (s === null) return null;
  if (((s = s.shared), ne & 2)) {
    var l = s.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (s.pending = t),
      bt(e, n)
    );
  }
  return (
    (l = s.interleaved),
    l === null ? ((t.next = t), li(s)) : ((t.next = l.next), (l.next = t)),
    (s.interleaved = t),
    bt(e, n)
  );
}
function as(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var s = t.lanes;
    ((s &= e.pendingLanes), (n |= s), (t.lanes = n), Va(e, n));
  }
}
function ko(e, t) {
  var n = e.updateQueue,
    s = e.alternate;
  if (s !== null && ((s = s.updateQueue), n === s)) {
    var l = null,
      a = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var i = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (a === null ? (l = a = i) : (a = a.next = i), (n = n.next));
      } while (n !== null);
      a === null ? (l = a = t) : (a = a.next = t);
    } else l = a = t;
    ((n = {
      baseState: s.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: a,
      shared: s.shared,
      effects: s.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function Ts(e, t, n, s) {
  var l = e.updateQueue;
  St = !1;
  var a = l.firstBaseUpdate,
    i = l.lastBaseUpdate,
    o = l.shared.pending;
  if (o !== null) {
    l.shared.pending = null;
    var c = o,
      h = c.next;
    ((c.next = null), i === null ? (a = h) : (i.next = h), (i = c));
    var g = e.alternate;
    g !== null &&
      ((g = g.updateQueue),
      (o = g.lastBaseUpdate),
      o !== i &&
        (o === null ? (g.firstBaseUpdate = h) : (o.next = h),
        (g.lastBaseUpdate = c)));
  }
  if (a !== null) {
    var v = l.baseState;
    ((i = 0), (g = h = c = null), (o = a));
    do {
      var y = o.lane,
        N = o.eventTime;
      if ((s & y) === y) {
        g !== null &&
          (g = g.next =
            {
              eventTime: N,
              lane: 0,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            });
        e: {
          var b = e,
            k = o;
          switch (((y = t), (N = n), k.tag)) {
            case 1:
              if (((b = k.payload), typeof b == "function")) {
                v = b.call(N, v, y);
                break e;
              }
              v = b;
              break e;
            case 3:
              b.flags = (b.flags & -65537) | 128;
            case 0:
              if (
                ((b = k.payload),
                (y = typeof b == "function" ? b.call(N, v, y) : b),
                y == null)
              )
                break e;
              v = fe({}, v, y);
              break e;
            case 2:
              St = !0;
          }
        }
        o.callback !== null &&
          o.lane !== 0 &&
          ((e.flags |= 64),
          (y = l.effects),
          y === null ? (l.effects = [o]) : y.push(o));
      } else
        ((N = {
          eventTime: N,
          lane: y,
          tag: o.tag,
          payload: o.payload,
          callback: o.callback,
          next: null,
        }),
          g === null ? ((h = g = N), (c = v)) : (g = g.next = N),
          (i |= y));
      if (((o = o.next), o === null)) {
        if (((o = l.shared.pending), o === null)) break;
        ((y = o),
          (o = y.next),
          (y.next = null),
          (l.lastBaseUpdate = y),
          (l.shared.pending = null));
      }
    } while (!0);
    if (
      (g === null && (c = v),
      (l.baseState = c),
      (l.firstBaseUpdate = h),
      (l.lastBaseUpdate = g),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do ((i |= l.lane), (l = l.next));
      while (l !== t);
    } else a === null && (l.shared.lanes = 0);
    ((sn |= i), (e.lanes = i), (e.memoizedState = v));
  }
}
function So(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var s = e[t],
        l = s.callback;
      if (l !== null) {
        if (((s.callback = null), (s = n), typeof l != "function"))
          throw Error(L(191, l));
        l.call(s);
      }
    }
}
var Ar = {},
  pt = qt(Ar),
  Sr = qt(Ar),
  Cr = qt(Ar);
function Zt(e) {
  if (e === Ar) throw Error(L(174));
  return e;
}
function ii(e, t) {
  switch ((ae(Cr, t), ae(Sr, e), ae(pt, Ar), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Vl(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Vl(t, e)));
  }
  (oe(pt), ae(pt, t));
}
function Fn() {
  (oe(pt), oe(Sr), oe(Cr));
}
function Nd(e) {
  Zt(Cr.current);
  var t = Zt(pt.current),
    n = Vl(t, e.type);
  t !== n && (ae(Sr, e), ae(pt, n));
}
function oi(e) {
  Sr.current === e && (oe(pt), oe(Sr));
}
var pe = qt(0);
function Es(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var Sl = [];
function ci() {
  for (var e = 0; e < Sl.length; e++)
    Sl[e]._workInProgressVersionPrimary = null;
  Sl.length = 0;
}
var is = jt.ReactCurrentDispatcher,
  Cl = jt.ReactCurrentBatchConfig,
  rn = 0,
  he = null,
  we = null,
  Ne = null,
  Ps = !1,
  cr = !1,
  Mr = 0,
  uh = 0;
function Te() {
  throw Error(L(321));
}
function di(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!at(e[n], t[n])) return !1;
  return !0;
}
function ui(e, t, n, s, l, a) {
  if (
    ((rn = a),
    (he = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (is.current = e === null || e.memoizedState === null ? mh : xh),
    (e = n(s, l)),
    cr)
  ) {
    a = 0;
    do {
      if (((cr = !1), (Mr = 0), 25 <= a)) throw Error(L(301));
      ((a += 1),
        (Ne = we = null),
        (t.updateQueue = null),
        (is.current = gh),
        (e = n(s, l)));
    } while (cr);
  }
  if (
    ((is.current = _s),
    (t = we !== null && we.next !== null),
    (rn = 0),
    (Ne = we = he = null),
    (Ps = !1),
    t)
  )
    throw Error(L(300));
  return e;
}
function pi() {
  var e = Mr !== 0;
  return ((Mr = 0), e);
}
function ct() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (Ne === null ? (he.memoizedState = Ne = e) : (Ne = Ne.next = e), Ne);
}
function Je() {
  if (we === null) {
    var e = he.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = we.next;
  var t = Ne === null ? he.memoizedState : Ne.next;
  if (t !== null) ((Ne = t), (we = e));
  else {
    if (e === null) throw Error(L(310));
    ((we = e),
      (e = {
        memoizedState: we.memoizedState,
        baseState: we.baseState,
        baseQueue: we.baseQueue,
        queue: we.queue,
        next: null,
      }),
      Ne === null ? (he.memoizedState = Ne = e) : (Ne = Ne.next = e));
  }
  return Ne;
}
function Tr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ml(e) {
  var t = Je(),
    n = t.queue;
  if (n === null) throw Error(L(311));
  n.lastRenderedReducer = e;
  var s = we,
    l = s.baseQueue,
    a = n.pending;
  if (a !== null) {
    if (l !== null) {
      var i = l.next;
      ((l.next = a.next), (a.next = i));
    }
    ((s.baseQueue = l = a), (n.pending = null));
  }
  if (l !== null) {
    ((a = l.next), (s = s.baseState));
    var o = (i = null),
      c = null,
      h = a;
    do {
      var g = h.lane;
      if ((rn & g) === g)
        (c !== null &&
          (c = c.next =
            {
              lane: 0,
              action: h.action,
              hasEagerState: h.hasEagerState,
              eagerState: h.eagerState,
              next: null,
            }),
          (s = h.hasEagerState ? h.eagerState : e(s, h.action)));
      else {
        var v = {
          lane: g,
          action: h.action,
          hasEagerState: h.hasEagerState,
          eagerState: h.eagerState,
          next: null,
        };
        (c === null ? ((o = c = v), (i = s)) : (c = c.next = v),
          (he.lanes |= g),
          (sn |= g));
      }
      h = h.next;
    } while (h !== null && h !== a);
    (c === null ? (i = s) : (c.next = o),
      at(s, t.memoizedState) || (Ae = !0),
      (t.memoizedState = s),
      (t.baseState = i),
      (t.baseQueue = c),
      (n.lastRenderedState = s));
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do ((a = l.lane), (he.lanes |= a), (sn |= a), (l = l.next));
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Tl(e) {
  var t = Je(),
    n = t.queue;
  if (n === null) throw Error(L(311));
  n.lastRenderedReducer = e;
  var s = n.dispatch,
    l = n.pending,
    a = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var i = (l = l.next);
    do ((a = e(a, i.action)), (i = i.next));
    while (i !== l);
    (at(a, t.memoizedState) || (Ae = !0),
      (t.memoizedState = a),
      t.baseQueue === null && (t.baseState = a),
      (n.lastRenderedState = a));
  }
  return [a, s];
}
function kd() {}
function Sd(e, t) {
  var n = he,
    s = Je(),
    l = t(),
    a = !at(s.memoizedState, l);
  if (
    (a && ((s.memoizedState = l), (Ae = !0)),
    (s = s.queue),
    hi(Td.bind(null, n, s, e), [e]),
    s.getSnapshot !== t || a || (Ne !== null && Ne.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Er(9, Md.bind(null, n, s, l, t), void 0, null),
      ke === null)
    )
      throw Error(L(349));
    rn & 30 || Cd(n, t, l);
  }
  return l;
}
function Cd(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = he.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (he.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function Md(e, t, n, s) {
  ((t.value = n), (t.getSnapshot = s), Ed(t) && Pd(e));
}
function Td(e, t, n) {
  return n(function () {
    Ed(t) && Pd(e);
  });
}
function Ed(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !at(e, n);
  } catch {
    return !0;
  }
}
function Pd(e) {
  var t = bt(e, 1);
  t !== null && lt(t, e, 1, -1);
}
function Co(e) {
  var t = ct();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Tr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = fh.bind(null, he, e)),
    [t.memoizedState, e]
  );
}
function Er(e, t, n, s) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: s, next: null }),
    (t = he.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (he.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((s = n.next), (n.next = e), (e.next = s), (t.lastEffect = e))),
    e
  );
}
function _d() {
  return Je().memoizedState;
}
function os(e, t, n, s) {
  var l = ct();
  ((he.flags |= e),
    (l.memoizedState = Er(1 | t, n, void 0, s === void 0 ? null : s)));
}
function Gs(e, t, n, s) {
  var l = Je();
  s = s === void 0 ? null : s;
  var a = void 0;
  if (we !== null) {
    var i = we.memoizedState;
    if (((a = i.destroy), s !== null && di(s, i.deps))) {
      l.memoizedState = Er(t, n, a, s);
      return;
    }
  }
  ((he.flags |= e), (l.memoizedState = Er(1 | t, n, a, s)));
}
function Mo(e, t) {
  return os(8390656, 8, e, t);
}
function hi(e, t) {
  return Gs(2048, 8, e, t);
}
function zd(e, t) {
  return Gs(4, 2, e, t);
}
function Ld(e, t) {
  return Gs(4, 4, e, t);
}
function Dd(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Fd(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Gs(4, 4, Dd.bind(null, t, e), n)
  );
}
function fi() {}
function Rd(e, t) {
  var n = Je();
  t = t === void 0 ? null : t;
  var s = n.memoizedState;
  return s !== null && t !== null && di(t, s[1])
    ? s[0]
    : ((n.memoizedState = [e, t]), e);
}
function Ad(e, t) {
  var n = Je();
  t = t === void 0 ? null : t;
  var s = n.memoizedState;
  return s !== null && t !== null && di(t, s[1])
    ? s[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Id(e, t, n) {
  return rn & 21
    ? (at(n, t) || ((n = qc()), (he.lanes |= n), (sn |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (Ae = !0)), (e.memoizedState = n));
}
function ph(e, t) {
  var n = re;
  ((re = n !== 0 && 4 > n ? n : 4), e(!0));
  var s = Cl.transition;
  Cl.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((re = n), (Cl.transition = s));
  }
}
function Od() {
  return Je().memoizedState;
}
function hh(e, t, n) {
  var s = It(e);
  if (
    ((n = {
      lane: s,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    $d(e))
  )
    Hd(t, n);
  else if (((n = wd(e, t, n, s)), n !== null)) {
    var l = Le();
    (lt(n, e, s, l), Bd(n, t, s));
  }
}
function fh(e, t, n) {
  var s = It(e),
    l = { lane: s, action: n, hasEagerState: !1, eagerState: null, next: null };
  if ($d(e)) Hd(t, l);
  else {
    var a = e.alternate;
    if (
      e.lanes === 0 &&
      (a === null || a.lanes === 0) &&
      ((a = t.lastRenderedReducer), a !== null)
    )
      try {
        var i = t.lastRenderedState,
          o = a(i, n);
        if (((l.hasEagerState = !0), (l.eagerState = o), at(o, i))) {
          var c = t.interleaved;
          (c === null
            ? ((l.next = l), li(t))
            : ((l.next = c.next), (c.next = l)),
            (t.interleaved = l));
          return;
        }
      } catch {
      } finally {
      }
    ((n = wd(e, t, l, s)),
      n !== null && ((l = Le()), lt(n, e, s, l), Bd(n, t, s)));
  }
}
function $d(e) {
  var t = e.alternate;
  return e === he || (t !== null && t === he);
}
function Hd(e, t) {
  cr = Ps = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function Bd(e, t, n) {
  if (n & 4194240) {
    var s = t.lanes;
    ((s &= e.pendingLanes), (n |= s), (t.lanes = n), Va(e, n));
  }
}
var _s = {
    readContext: Ze,
    useCallback: Te,
    useContext: Te,
    useEffect: Te,
    useImperativeHandle: Te,
    useInsertionEffect: Te,
    useLayoutEffect: Te,
    useMemo: Te,
    useReducer: Te,
    useRef: Te,
    useState: Te,
    useDebugValue: Te,
    useDeferredValue: Te,
    useTransition: Te,
    useMutableSource: Te,
    useSyncExternalStore: Te,
    useId: Te,
    unstable_isNewReconciler: !1,
  },
  mh = {
    readContext: Ze,
    useCallback: function (e, t) {
      return ((ct().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Ze,
    useEffect: Mo,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        os(4194308, 4, Dd.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return os(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return os(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = ct();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var s = ct();
      return (
        (t = n !== void 0 ? n(t) : t),
        (s.memoizedState = s.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (s.queue = e),
        (e = e.dispatch = hh.bind(null, he, e)),
        [s.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = ct();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: Co,
    useDebugValue: fi,
    useDeferredValue: function (e) {
      return (ct().memoizedState = e);
    },
    useTransition: function () {
      var e = Co(!1),
        t = e[0];
      return ((e = ph.bind(null, e[1])), (ct().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var s = he,
        l = ct();
      if (ue) {
        if (n === void 0) throw Error(L(407));
        n = n();
      } else {
        if (((n = t()), ke === null)) throw Error(L(349));
        rn & 30 || Cd(s, t, n);
      }
      l.memoizedState = n;
      var a = { value: n, getSnapshot: t };
      return (
        (l.queue = a),
        Mo(Td.bind(null, s, a, e), [e]),
        (s.flags |= 2048),
        Er(9, Md.bind(null, s, a, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = ct(),
        t = ke.identifierPrefix;
      if (ue) {
        var n = xt,
          s = mt;
        ((n = (s & ~(1 << (32 - st(s) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Mr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = uh++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  xh = {
    readContext: Ze,
    useCallback: Rd,
    useContext: Ze,
    useEffect: hi,
    useImperativeHandle: Fd,
    useInsertionEffect: zd,
    useLayoutEffect: Ld,
    useMemo: Ad,
    useReducer: Ml,
    useRef: _d,
    useState: function () {
      return Ml(Tr);
    },
    useDebugValue: fi,
    useDeferredValue: function (e) {
      var t = Je();
      return Id(t, we.memoizedState, e);
    },
    useTransition: function () {
      var e = Ml(Tr)[0],
        t = Je().memoizedState;
      return [e, t];
    },
    useMutableSource: kd,
    useSyncExternalStore: Sd,
    useId: Od,
    unstable_isNewReconciler: !1,
  },
  gh = {
    readContext: Ze,
    useCallback: Rd,
    useContext: Ze,
    useEffect: hi,
    useImperativeHandle: Fd,
    useInsertionEffect: zd,
    useLayoutEffect: Ld,
    useMemo: Ad,
    useReducer: Tl,
    useRef: _d,
    useState: function () {
      return Tl(Tr);
    },
    useDebugValue: fi,
    useDeferredValue: function (e) {
      var t = Je();
      return we === null ? (t.memoizedState = e) : Id(t, we.memoizedState, e);
    },
    useTransition: function () {
      var e = Tl(Tr)[0],
        t = Je().memoizedState;
      return [e, t];
    },
    useMutableSource: kd,
    useSyncExternalStore: Sd,
    useId: Od,
    unstable_isNewReconciler: !1,
  };
function tt(e, t) {
  if (e && e.defaultProps) {
    ((t = fe({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function pa(e, t, n, s) {
  ((t = e.memoizedState),
    (n = n(s, t)),
    (n = n == null ? t : fe({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var Qs = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? un(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var s = Le(),
      l = It(e),
      a = gt(s, l);
    ((a.payload = t),
      n != null && (a.callback = n),
      (t = Rt(e, a, l)),
      t !== null && (lt(t, e, l, s), as(t, e, l)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var s = Le(),
      l = It(e),
      a = gt(s, l);
    ((a.tag = 1),
      (a.payload = t),
      n != null && (a.callback = n),
      (t = Rt(e, a, l)),
      t !== null && (lt(t, e, l, s), as(t, e, l)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Le(),
      s = It(e),
      l = gt(n, s);
    ((l.tag = 2),
      t != null && (l.callback = t),
      (t = Rt(e, l, s)),
      t !== null && (lt(t, e, s, n), as(t, e, s)));
  },
};
function To(e, t, n, s, l, a, i) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(s, a, i)
      : t.prototype && t.prototype.isPureReactComponent
        ? !wr(n, s) || !wr(l, a)
        : !0
  );
}
function qd(e, t, n) {
  var s = !1,
    l = Ht,
    a = t.contextType;
  return (
    typeof a == "object" && a !== null
      ? (a = Ze(a))
      : ((l = Oe(t) ? tn : _e.current),
        (s = t.contextTypes),
        (a = (s = s != null) ? zn(e, l) : Ht)),
    (t = new t(n, a)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Qs),
    (e.stateNode = t),
    (t._reactInternals = e),
    s &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = a)),
    t
  );
}
function Eo(e, t, n, s) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, s),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, s),
    t.state !== e && Qs.enqueueReplaceState(t, t.state, null));
}
function ha(e, t, n, s) {
  var l = e.stateNode;
  ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), ai(e));
  var a = t.contextType;
  (typeof a == "object" && a !== null
    ? (l.context = Ze(a))
    : ((a = Oe(t) ? tn : _e.current), (l.context = zn(e, a))),
    (l.state = e.memoizedState),
    (a = t.getDerivedStateFromProps),
    typeof a == "function" && (pa(e, t, a, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((t = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      t !== l.state && Qs.enqueueReplaceState(l, l.state, null),
      Ts(e, n, l, s),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308));
}
function Rn(e, t) {
  try {
    var n = "",
      s = t;
    do ((n += V0(s)), (s = s.return));
    while (s);
    var l = n;
  } catch (a) {
    l =
      `
Error generating stack: ` +
      a.message +
      `
` +
      a.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function El(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function fa(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var vh = typeof WeakMap == "function" ? WeakMap : Map;
function Ud(e, t, n) {
  ((n = gt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var s = t.value;
  return (
    (n.callback = function () {
      (Ls || ((Ls = !0), (ka = s)), fa(e, t));
    }),
    n
  );
}
function Vd(e, t, n) {
  ((n = gt(-1, n)), (n.tag = 3));
  var s = e.type.getDerivedStateFromError;
  if (typeof s == "function") {
    var l = t.value;
    ((n.payload = function () {
      return s(l);
    }),
      (n.callback = function () {
        fa(e, t);
      }));
  }
  var a = e.stateNode;
  return (
    a !== null &&
      typeof a.componentDidCatch == "function" &&
      (n.callback = function () {
        (fa(e, t),
          typeof s != "function" &&
            (At === null ? (At = new Set([this])) : At.add(this)));
        var i = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: i !== null ? i : "",
        });
      }),
    n
  );
}
function Po(e, t, n) {
  var s = e.pingCache;
  if (s === null) {
    s = e.pingCache = new vh();
    var l = new Set();
    s.set(t, l);
  } else ((l = s.get(t)), l === void 0 && ((l = new Set()), s.set(t, l)));
  l.has(n) || (l.add(n), (e = zh.bind(null, e, t, n)), t.then(e, e));
}
function _o(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function zo(e, t, n, s, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = gt(-1, 1)), (t.tag = 2), Rt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var yh = jt.ReactCurrentOwner,
  Ae = !1;
function ze(e, t, n, s) {
  t.child = e === null ? bd(t, null, n, s) : Dn(t, e.child, n, s);
}
function Lo(e, t, n, s, l) {
  n = n.render;
  var a = t.ref;
  return (
    En(t, l),
    (s = ui(e, t, n, s, a, l)),
    (n = pi()),
    e !== null && !Ae
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        wt(e, t, l))
      : (ue && n && Ja(t), (t.flags |= 1), ze(e, t, s, l), t.child)
  );
}
function Do(e, t, n, s, l) {
  if (e === null) {
    var a = n.type;
    return typeof a == "function" &&
      !ji(a) &&
      a.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = a), Wd(e, t, a, s, l))
      : ((e = ps(n.type, null, s, t, t.mode, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((a = e.child), !(e.lanes & l))) {
    var i = a.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : wr), n(i, s) && e.ref === t.ref)
    )
      return wt(e, t, l);
  }
  return (
    (t.flags |= 1),
    (e = Ot(a, s)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Wd(e, t, n, s, l) {
  if (e !== null) {
    var a = e.memoizedProps;
    if (wr(a, s) && e.ref === t.ref)
      if (((Ae = !1), (t.pendingProps = s = a), (e.lanes & l) !== 0))
        e.flags & 131072 && (Ae = !0);
      else return ((t.lanes = e.lanes), wt(e, t, l));
  }
  return ma(e, t, n, s, l);
}
function Gd(e, t, n) {
  var s = t.pendingProps,
    l = s.children,
    a = e !== null ? e.memoizedState : null;
  if (s.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        ae(kn, He),
        (He |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = a !== null ? a.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          ae(kn, He),
          (He |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (s = a !== null ? a.baseLanes : n),
        ae(kn, He),
        (He |= s));
    }
  else
    (a !== null ? ((s = a.baseLanes | n), (t.memoizedState = null)) : (s = n),
      ae(kn, He),
      (He |= s));
  return (ze(e, t, l, n), t.child);
}
function Qd(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function ma(e, t, n, s, l) {
  var a = Oe(n) ? tn : _e.current;
  return (
    (a = zn(t, a)),
    En(t, l),
    (n = ui(e, t, n, s, a, l)),
    (s = pi()),
    e !== null && !Ae
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        wt(e, t, l))
      : (ue && s && Ja(t), (t.flags |= 1), ze(e, t, n, l), t.child)
  );
}
function Fo(e, t, n, s, l) {
  if (Oe(n)) {
    var a = !0;
    Ns(t);
  } else a = !1;
  if ((En(t, l), t.stateNode === null))
    (cs(e, t), qd(t, n, s), ha(t, n, s, l), (s = !0));
  else if (e === null) {
    var i = t.stateNode,
      o = t.memoizedProps;
    i.props = o;
    var c = i.context,
      h = n.contextType;
    typeof h == "object" && h !== null
      ? (h = Ze(h))
      : ((h = Oe(n) ? tn : _e.current), (h = zn(t, h)));
    var g = n.getDerivedStateFromProps,
      v =
        typeof g == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function";
    (v ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((o !== s || c !== h) && Eo(t, i, s, h)),
      (St = !1));
    var y = t.memoizedState;
    ((i.state = y),
      Ts(t, s, i, l),
      (c = t.memoizedState),
      o !== s || y !== c || Ie.current || St
        ? (typeof g == "function" && (pa(t, n, g, s), (c = t.memoizedState)),
          (o = St || To(t, n, o, s, y, c, h))
            ? (v ||
                (typeof i.UNSAFE_componentWillMount != "function" &&
                  typeof i.componentWillMount != "function") ||
                (typeof i.componentWillMount == "function" &&
                  i.componentWillMount(),
                typeof i.UNSAFE_componentWillMount == "function" &&
                  i.UNSAFE_componentWillMount()),
              typeof i.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = s),
              (t.memoizedState = c)),
          (i.props = s),
          (i.state = c),
          (i.context = h),
          (s = o))
        : (typeof i.componentDidMount == "function" && (t.flags |= 4194308),
          (s = !1)));
  } else {
    ((i = t.stateNode),
      jd(e, t),
      (o = t.memoizedProps),
      (h = t.type === t.elementType ? o : tt(t.type, o)),
      (i.props = h),
      (v = t.pendingProps),
      (y = i.context),
      (c = n.contextType),
      typeof c == "object" && c !== null
        ? (c = Ze(c))
        : ((c = Oe(n) ? tn : _e.current), (c = zn(t, c))));
    var N = n.getDerivedStateFromProps;
    ((g =
      typeof N == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function") ||
      (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
        typeof i.componentWillReceiveProps != "function") ||
      ((o !== v || y !== c) && Eo(t, i, s, c)),
      (St = !1),
      (y = t.memoizedState),
      (i.state = y),
      Ts(t, s, i, l));
    var b = t.memoizedState;
    o !== v || y !== b || Ie.current || St
      ? (typeof N == "function" && (pa(t, n, N, s), (b = t.memoizedState)),
        (h = St || To(t, n, h, s, y, b, c) || !1)
          ? (g ||
              (typeof i.UNSAFE_componentWillUpdate != "function" &&
                typeof i.componentWillUpdate != "function") ||
              (typeof i.componentWillUpdate == "function" &&
                i.componentWillUpdate(s, b, c),
              typeof i.UNSAFE_componentWillUpdate == "function" &&
                i.UNSAFE_componentWillUpdate(s, b, c)),
            typeof i.componentDidUpdate == "function" && (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof i.componentDidUpdate != "function" ||
              (o === e.memoizedProps && y === e.memoizedState) ||
              (t.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (o === e.memoizedProps && y === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = s),
            (t.memoizedState = b)),
        (i.props = s),
        (i.state = b),
        (i.context = c),
        (s = h))
      : (typeof i.componentDidUpdate != "function" ||
          (o === e.memoizedProps && y === e.memoizedState) ||
          (t.flags |= 4),
        typeof i.getSnapshotBeforeUpdate != "function" ||
          (o === e.memoizedProps && y === e.memoizedState) ||
          (t.flags |= 1024),
        (s = !1));
  }
  return xa(e, t, n, s, a, l);
}
function xa(e, t, n, s, l, a) {
  Qd(e, t);
  var i = (t.flags & 128) !== 0;
  if (!s && !i) return (l && bo(t, n, !1), wt(e, t, a));
  ((s = t.stateNode), (yh.current = t));
  var o =
    i && typeof n.getDerivedStateFromError != "function" ? null : s.render();
  return (
    (t.flags |= 1),
    e !== null && i
      ? ((t.child = Dn(t, e.child, null, a)), (t.child = Dn(t, null, o, a)))
      : ze(e, t, o, a),
    (t.memoizedState = s.state),
    l && bo(t, n, !0),
    t.child
  );
}
function Kd(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? yo(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && yo(e, t.context, !1),
    ii(e, t.containerInfo));
}
function Ro(e, t, n, s, l) {
  return (Ln(), ti(l), (t.flags |= 256), ze(e, t, n, s), t.child);
}
var ga = { dehydrated: null, treeContext: null, retryLane: 0 };
function va(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function Yd(e, t, n) {
  var s = t.pendingProps,
    l = pe.current,
    a = !1,
    i = (t.flags & 128) !== 0,
    o;
  if (
    ((o = i) ||
      (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    o
      ? ((a = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    ae(pe, l & 1),
    e === null)
  )
    return (
      da(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((i = s.children),
          (e = s.fallback),
          a
            ? ((s = t.mode),
              (a = t.child),
              (i = { mode: "hidden", children: i }),
              !(s & 1) && a !== null
                ? ((a.childLanes = 0), (a.pendingProps = i))
                : (a = Xs(i, s, 0, null)),
              (e = en(e, s, n, null)),
              (a.return = t),
              (e.return = t),
              (a.sibling = e),
              (t.child = a),
              (t.child.memoizedState = va(n)),
              (t.memoizedState = ga),
              e)
            : mi(t, i))
    );
  if (((l = e.memoizedState), l !== null && ((o = l.dehydrated), o !== null)))
    return bh(e, t, i, s, o, l, n);
  if (a) {
    ((a = s.fallback), (i = t.mode), (l = e.child), (o = l.sibling));
    var c = { mode: "hidden", children: s.children };
    return (
      !(i & 1) && t.child !== l
        ? ((s = t.child),
          (s.childLanes = 0),
          (s.pendingProps = c),
          (t.deletions = null))
        : ((s = Ot(l, c)), (s.subtreeFlags = l.subtreeFlags & 14680064)),
      o !== null ? (a = Ot(o, a)) : ((a = en(a, i, n, null)), (a.flags |= 2)),
      (a.return = t),
      (s.return = t),
      (s.sibling = a),
      (t.child = s),
      (s = a),
      (a = t.child),
      (i = e.child.memoizedState),
      (i =
        i === null
          ? va(n)
          : {
              baseLanes: i.baseLanes | n,
              cachePool: null,
              transitions: i.transitions,
            }),
      (a.memoizedState = i),
      (a.childLanes = e.childLanes & ~n),
      (t.memoizedState = ga),
      s
    );
  }
  return (
    (a = e.child),
    (e = a.sibling),
    (s = Ot(a, { mode: "visible", children: s.children })),
    !(t.mode & 1) && (s.lanes = n),
    (s.return = t),
    (s.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = s),
    (t.memoizedState = null),
    s
  );
}
function mi(e, t) {
  return (
    (t = Xs({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Xr(e, t, n, s) {
  return (
    s !== null && ti(s),
    Dn(t, e.child, null, n),
    (e = mi(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function bh(e, t, n, s, l, a, i) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (s = El(Error(L(422)))), Xr(e, t, i, s))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((a = s.fallback),
          (l = t.mode),
          (s = Xs({ mode: "visible", children: s.children }, l, 0, null)),
          (a = en(a, l, i, null)),
          (a.flags |= 2),
          (s.return = t),
          (a.return = t),
          (s.sibling = a),
          (t.child = s),
          t.mode & 1 && Dn(t, e.child, null, i),
          (t.child.memoizedState = va(i)),
          (t.memoizedState = ga),
          a);
  if (!(t.mode & 1)) return Xr(e, t, i, null);
  if (l.data === "$!") {
    if (((s = l.nextSibling && l.nextSibling.dataset), s)) var o = s.dgst;
    return (
      (s = o),
      (a = Error(L(419))),
      (s = El(a, s, void 0)),
      Xr(e, t, i, s)
    );
  }
  if (((o = (i & e.childLanes) !== 0), Ae || o)) {
    if (((s = ke), s !== null)) {
      switch (i & -i) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      ((l = l & (s.suspendedLanes | i) ? 0 : l),
        l !== 0 &&
          l !== a.retryLane &&
          ((a.retryLane = l), bt(e, l), lt(s, e, l, -1)));
    }
    return (wi(), (s = El(Error(L(421)))), Xr(e, t, i, s));
  }
  return l.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Lh.bind(null, e)),
      (l._reactRetry = t),
      null)
    : ((e = a.treeContext),
      (Be = Ft(l.nextSibling)),
      (qe = t),
      (ue = !0),
      (rt = null),
      e !== null &&
        ((Ge[Qe++] = mt),
        (Ge[Qe++] = xt),
        (Ge[Qe++] = nn),
        (mt = e.id),
        (xt = e.overflow),
        (nn = t)),
      (t = mi(t, s.children)),
      (t.flags |= 4096),
      t);
}
function Ao(e, t, n) {
  e.lanes |= t;
  var s = e.alternate;
  (s !== null && (s.lanes |= t), ua(e.return, t, n));
}
function Pl(e, t, n, s, l) {
  var a = e.memoizedState;
  a === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: s,
        tail: n,
        tailMode: l,
      })
    : ((a.isBackwards = t),
      (a.rendering = null),
      (a.renderingStartTime = 0),
      (a.last = s),
      (a.tail = n),
      (a.tailMode = l));
}
function Xd(e, t, n) {
  var s = t.pendingProps,
    l = s.revealOrder,
    a = s.tail;
  if ((ze(e, t, s.children, n), (s = pe.current), s & 2))
    ((s = (s & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Ao(e, n, t);
        else if (e.tag === 19) Ao(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    s &= 1;
  }
  if ((ae(pe, s), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; )
          ((e = n.alternate),
            e !== null && Es(e) === null && (l = n),
            (n = n.sibling));
        ((n = l),
          n === null
            ? ((l = t.child), (t.child = null))
            : ((l = n.sibling), (n.sibling = null)),
          Pl(t, !1, l, n, a));
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (((e = l.alternate), e !== null && Es(e) === null)) {
            t.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
        }
        Pl(t, !0, n, null, a);
        break;
      case "together":
        Pl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function cs(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function wt(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (sn |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(L(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Ot(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = Ot(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function wh(e, t, n) {
  switch (t.tag) {
    case 3:
      (Kd(t), Ln());
      break;
    case 5:
      Nd(t);
      break;
    case 1:
      Oe(t.type) && Ns(t);
      break;
    case 4:
      ii(t, t.stateNode.containerInfo);
      break;
    case 10:
      var s = t.type._context,
        l = t.memoizedProps.value;
      (ae(Cs, s._currentValue), (s._currentValue = l));
      break;
    case 13:
      if (((s = t.memoizedState), s !== null))
        return s.dehydrated !== null
          ? (ae(pe, pe.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? Yd(e, t, n)
            : (ae(pe, pe.current & 1),
              (e = wt(e, t, n)),
              e !== null ? e.sibling : null);
      ae(pe, pe.current & 1);
      break;
    case 19:
      if (((s = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (s) return Xd(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        ae(pe, pe.current),
        s)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), Gd(e, t, n));
  }
  return wt(e, t, n);
}
var Zd, ya, Jd, eu;
Zd = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
ya = function () {};
Jd = function (e, t, n, s) {
  var l = e.memoizedProps;
  if (l !== s) {
    ((e = t.stateNode), Zt(pt.current));
    var a = null;
    switch (n) {
      case "input":
        ((l = Hl(e, l)), (s = Hl(e, s)), (a = []));
        break;
      case "select":
        ((l = fe({}, l, { value: void 0 })),
          (s = fe({}, s, { value: void 0 })),
          (a = []));
        break;
      case "textarea":
        ((l = Ul(e, l)), (s = Ul(e, s)), (a = []));
        break;
      default:
        typeof l.onClick != "function" &&
          typeof s.onClick == "function" &&
          (e.onclick = ws);
    }
    Wl(n, s);
    var i;
    n = null;
    for (h in l)
      if (!s.hasOwnProperty(h) && l.hasOwnProperty(h) && l[h] != null)
        if (h === "style") {
          var o = l[h];
          for (i in o) o.hasOwnProperty(i) && (n || (n = {}), (n[i] = ""));
        } else
          h !== "dangerouslySetInnerHTML" &&
            h !== "children" &&
            h !== "suppressContentEditableWarning" &&
            h !== "suppressHydrationWarning" &&
            h !== "autoFocus" &&
            (fr.hasOwnProperty(h)
              ? a || (a = [])
              : (a = a || []).push(h, null));
    for (h in s) {
      var c = s[h];
      if (
        ((o = l != null ? l[h] : void 0),
        s.hasOwnProperty(h) && c !== o && (c != null || o != null))
      )
        if (h === "style")
          if (o) {
            for (i in o)
              !o.hasOwnProperty(i) ||
                (c && c.hasOwnProperty(i)) ||
                (n || (n = {}), (n[i] = ""));
            for (i in c)
              c.hasOwnProperty(i) &&
                o[i] !== c[i] &&
                (n || (n = {}), (n[i] = c[i]));
          } else (n || (a || (a = []), a.push(h, n)), (n = c));
        else
          h === "dangerouslySetInnerHTML"
            ? ((c = c ? c.__html : void 0),
              (o = o ? o.__html : void 0),
              c != null && o !== c && (a = a || []).push(h, c))
            : h === "children"
              ? (typeof c != "string" && typeof c != "number") ||
                (a = a || []).push(h, "" + c)
              : h !== "suppressContentEditableWarning" &&
                h !== "suppressHydrationWarning" &&
                (fr.hasOwnProperty(h)
                  ? (c != null && h === "onScroll" && ie("scroll", e),
                    a || o === c || (a = []))
                  : (a = a || []).push(h, c));
    }
    n && (a = a || []).push("style", n);
    var h = a;
    (t.updateQueue = h) && (t.flags |= 4);
  }
};
eu = function (e, t, n, s) {
  n !== s && (t.flags |= 4);
};
function Zn(e, t) {
  if (!ue)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var s = null; n !== null; )
          (n.alternate !== null && (s = n), (n = n.sibling));
        s === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (s.sibling = null);
    }
}
function Ee(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    s = 0;
  if (t)
    for (var l = e.child; l !== null; )
      ((n |= l.lanes | l.childLanes),
        (s |= l.subtreeFlags & 14680064),
        (s |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling));
  else
    for (l = e.child; l !== null; )
      ((n |= l.lanes | l.childLanes),
        (s |= l.subtreeFlags),
        (s |= l.flags),
        (l.return = e),
        (l = l.sibling));
  return ((e.subtreeFlags |= s), (e.childLanes = n), t);
}
function jh(e, t, n) {
  var s = t.pendingProps;
  switch ((ei(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (Ee(t), null);
    case 1:
      return (Oe(t.type) && js(), Ee(t), null);
    case 3:
      return (
        (s = t.stateNode),
        Fn(),
        oe(Ie),
        oe(_e),
        ci(),
        s.pendingContext &&
          ((s.context = s.pendingContext), (s.pendingContext = null)),
        (e === null || e.child === null) &&
          (Kr(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), rt !== null && (Ma(rt), (rt = null)))),
        ya(e, t),
        Ee(t),
        null
      );
    case 5:
      oi(t);
      var l = Zt(Cr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Jd(e, t, n, s, l),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!s) {
          if (t.stateNode === null) throw Error(L(166));
          return (Ee(t), null);
        }
        if (((e = Zt(pt.current)), Kr(t))) {
          ((s = t.stateNode), (n = t.type));
          var a = t.memoizedProps;
          switch (((s[dt] = t), (s[kr] = a), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (ie("cancel", s), ie("close", s));
              break;
            case "iframe":
            case "object":
            case "embed":
              ie("load", s);
              break;
            case "video":
            case "audio":
              for (l = 0; l < rr.length; l++) ie(rr[l], s);
              break;
            case "source":
              ie("error", s);
              break;
            case "img":
            case "image":
            case "link":
              (ie("error", s), ie("load", s));
              break;
            case "details":
              ie("toggle", s);
              break;
            case "input":
              (Vi(s, a), ie("invalid", s));
              break;
            case "select":
              ((s._wrapperState = { wasMultiple: !!a.multiple }),
                ie("invalid", s));
              break;
            case "textarea":
              (Gi(s, a), ie("invalid", s));
          }
          (Wl(n, a), (l = null));
          for (var i in a)
            if (a.hasOwnProperty(i)) {
              var o = a[i];
              i === "children"
                ? typeof o == "string"
                  ? s.textContent !== o &&
                    (a.suppressHydrationWarning !== !0 &&
                      Qr(s.textContent, o, e),
                    (l = ["children", o]))
                  : typeof o == "number" &&
                    s.textContent !== "" + o &&
                    (a.suppressHydrationWarning !== !0 &&
                      Qr(s.textContent, o, e),
                    (l = ["children", "" + o]))
                : fr.hasOwnProperty(i) &&
                  o != null &&
                  i === "onScroll" &&
                  ie("scroll", s);
            }
          switch (n) {
            case "input":
              ($r(s), Wi(s, a, !0));
              break;
            case "textarea":
              ($r(s), Qi(s));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof a.onClick == "function" && (s.onclick = ws);
          }
          ((s = l), (t.updateQueue = s), s !== null && (t.flags |= 4));
        } else {
          ((i = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Tc(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = i.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof s.is == "string"
                  ? (e = i.createElement(n, { is: s.is }))
                  : ((e = i.createElement(n)),
                    n === "select" &&
                      ((i = e),
                      s.multiple
                        ? (i.multiple = !0)
                        : s.size && (i.size = s.size)))
              : (e = i.createElementNS(e, n)),
            (e[dt] = t),
            (e[kr] = s),
            Zd(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((i = Gl(n, s)), n)) {
              case "dialog":
                (ie("cancel", e), ie("close", e), (l = s));
                break;
              case "iframe":
              case "object":
              case "embed":
                (ie("load", e), (l = s));
                break;
              case "video":
              case "audio":
                for (l = 0; l < rr.length; l++) ie(rr[l], e);
                l = s;
                break;
              case "source":
                (ie("error", e), (l = s));
                break;
              case "img":
              case "image":
              case "link":
                (ie("error", e), ie("load", e), (l = s));
                break;
              case "details":
                (ie("toggle", e), (l = s));
                break;
              case "input":
                (Vi(e, s), (l = Hl(e, s)), ie("invalid", e));
                break;
              case "option":
                l = s;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!s.multiple }),
                  (l = fe({}, s, { value: void 0 })),
                  ie("invalid", e));
                break;
              case "textarea":
                (Gi(e, s), (l = Ul(e, s)), ie("invalid", e));
                break;
              default:
                l = s;
            }
            (Wl(n, l), (o = l));
            for (a in o)
              if (o.hasOwnProperty(a)) {
                var c = o[a];
                a === "style"
                  ? _c(e, c)
                  : a === "dangerouslySetInnerHTML"
                    ? ((c = c ? c.__html : void 0), c != null && Ec(e, c))
                    : a === "children"
                      ? typeof c == "string"
                        ? (n !== "textarea" || c !== "") && mr(e, c)
                        : typeof c == "number" && mr(e, "" + c)
                      : a !== "suppressContentEditableWarning" &&
                        a !== "suppressHydrationWarning" &&
                        a !== "autoFocus" &&
                        (fr.hasOwnProperty(a)
                          ? c != null && a === "onScroll" && ie("scroll", e)
                          : c != null && Oa(e, a, c, i));
              }
            switch (n) {
              case "input":
                ($r(e), Wi(e, s, !1));
                break;
              case "textarea":
                ($r(e), Qi(e));
                break;
              case "option":
                s.value != null && e.setAttribute("value", "" + $t(s.value));
                break;
              case "select":
                ((e.multiple = !!s.multiple),
                  (a = s.value),
                  a != null
                    ? Sn(e, !!s.multiple, a, !1)
                    : s.defaultValue != null &&
                      Sn(e, !!s.multiple, s.defaultValue, !0));
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = ws);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                s = !!s.autoFocus;
                break e;
              case "img":
                s = !0;
                break e;
              default:
                s = !1;
            }
          }
          s && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (Ee(t), null);
    case 6:
      if (e && t.stateNode != null) eu(e, t, e.memoizedProps, s);
      else {
        if (typeof s != "string" && t.stateNode === null) throw Error(L(166));
        if (((n = Zt(Cr.current)), Zt(pt.current), Kr(t))) {
          if (
            ((s = t.stateNode),
            (n = t.memoizedProps),
            (s[dt] = t),
            (a = s.nodeValue !== n) && ((e = qe), e !== null))
          )
            switch (e.tag) {
              case 3:
                Qr(s.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Qr(s.nodeValue, n, (e.mode & 1) !== 0);
            }
          a && (t.flags |= 4);
        } else
          ((s = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(s)),
            (s[dt] = t),
            (t.stateNode = s));
      }
      return (Ee(t), null);
    case 13:
      if (
        (oe(pe),
        (s = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (ue && Be !== null && t.mode & 1 && !(t.flags & 128))
          (vd(), Ln(), (t.flags |= 98560), (a = !1));
        else if (((a = Kr(t)), s !== null && s.dehydrated !== null)) {
          if (e === null) {
            if (!a) throw Error(L(318));
            if (
              ((a = t.memoizedState),
              (a = a !== null ? a.dehydrated : null),
              !a)
            )
              throw Error(L(317));
            a[dt] = t;
          } else
            (Ln(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (Ee(t), (a = !1));
        } else (rt !== null && (Ma(rt), (rt = null)), (a = !0));
        if (!a) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((s = s !== null),
          s !== (e !== null && e.memoizedState !== null) &&
            s &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || pe.current & 1 ? je === 0 && (je = 3) : wi())),
          t.updateQueue !== null && (t.flags |= 4),
          Ee(t),
          null);
    case 4:
      return (
        Fn(),
        ya(e, t),
        e === null && jr(t.stateNode.containerInfo),
        Ee(t),
        null
      );
    case 10:
      return (si(t.type._context), Ee(t), null);
    case 17:
      return (Oe(t.type) && js(), Ee(t), null);
    case 19:
      if ((oe(pe), (a = t.memoizedState), a === null)) return (Ee(t), null);
      if (((s = (t.flags & 128) !== 0), (i = a.rendering), i === null))
        if (s) Zn(a, !1);
        else {
          if (je !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((i = Es(e)), i !== null)) {
                for (
                  t.flags |= 128,
                    Zn(a, !1),
                    s = i.updateQueue,
                    s !== null && ((t.updateQueue = s), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    s = n,
                    n = t.child;
                  n !== null;
                )
                  ((a = n),
                    (e = s),
                    (a.flags &= 14680066),
                    (i = a.alternate),
                    i === null
                      ? ((a.childLanes = 0),
                        (a.lanes = e),
                        (a.child = null),
                        (a.subtreeFlags = 0),
                        (a.memoizedProps = null),
                        (a.memoizedState = null),
                        (a.updateQueue = null),
                        (a.dependencies = null),
                        (a.stateNode = null))
                      : ((a.childLanes = i.childLanes),
                        (a.lanes = i.lanes),
                        (a.child = i.child),
                        (a.subtreeFlags = 0),
                        (a.deletions = null),
                        (a.memoizedProps = i.memoizedProps),
                        (a.memoizedState = i.memoizedState),
                        (a.updateQueue = i.updateQueue),
                        (a.type = i.type),
                        (e = i.dependencies),
                        (a.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (ae(pe, (pe.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          a.tail !== null &&
            ge() > An &&
            ((t.flags |= 128), (s = !0), Zn(a, !1), (t.lanes = 4194304));
        }
      else {
        if (!s)
          if (((e = Es(i)), e !== null)) {
            if (
              ((t.flags |= 128),
              (s = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              Zn(a, !0),
              a.tail === null && a.tailMode === "hidden" && !i.alternate && !ue)
            )
              return (Ee(t), null);
          } else
            2 * ge() - a.renderingStartTime > An &&
              n !== 1073741824 &&
              ((t.flags |= 128), (s = !0), Zn(a, !1), (t.lanes = 4194304));
        a.isBackwards
          ? ((i.sibling = t.child), (t.child = i))
          : ((n = a.last),
            n !== null ? (n.sibling = i) : (t.child = i),
            (a.last = i));
      }
      return a.tail !== null
        ? ((t = a.tail),
          (a.rendering = t),
          (a.tail = t.sibling),
          (a.renderingStartTime = ge()),
          (t.sibling = null),
          (n = pe.current),
          ae(pe, s ? (n & 1) | 2 : n & 1),
          t)
        : (Ee(t), null);
    case 22:
    case 23:
      return (
        bi(),
        (s = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== s && (t.flags |= 8192),
        s && t.mode & 1
          ? He & 1073741824 && (Ee(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : Ee(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(L(156, t.tag));
}
function Nh(e, t) {
  switch ((ei(t), t.tag)) {
    case 1:
      return (
        Oe(t.type) && js(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Fn(),
        oe(Ie),
        oe(_e),
        ci(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (oi(t), null);
    case 13:
      if (
        (oe(pe), (e = t.memoizedState), e !== null && e.dehydrated !== null)
      ) {
        if (t.alternate === null) throw Error(L(340));
        Ln();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (oe(pe), null);
    case 4:
      return (Fn(), null);
    case 10:
      return (si(t.type._context), null);
    case 22:
    case 23:
      return (bi(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Zr = !1,
  Pe = !1,
  kh = typeof WeakSet == "function" ? WeakSet : Set,
  $ = null;
function Nn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (s) {
        xe(e, t, s);
      }
    else n.current = null;
}
function ba(e, t, n) {
  try {
    n();
  } catch (s) {
    xe(e, t, s);
  }
}
var Io = !1;
function Sh(e, t) {
  if (((ra = vs), (e = ld()), Za(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var s = n.getSelection && n.getSelection();
        if (s && s.rangeCount !== 0) {
          n = s.anchorNode;
          var l = s.anchorOffset,
            a = s.focusNode;
          s = s.focusOffset;
          try {
            (n.nodeType, a.nodeType);
          } catch {
            n = null;
            break e;
          }
          var i = 0,
            o = -1,
            c = -1,
            h = 0,
            g = 0,
            v = e,
            y = null;
          t: for (;;) {
            for (
              var N;
              v !== n || (l !== 0 && v.nodeType !== 3) || (o = i + l),
                v !== a || (s !== 0 && v.nodeType !== 3) || (c = i + s),
                v.nodeType === 3 && (i += v.nodeValue.length),
                (N = v.firstChild) !== null;
            )
              ((y = v), (v = N));
            for (;;) {
              if (v === e) break t;
              if (
                (y === n && ++h === l && (o = i),
                y === a && ++g === s && (c = i),
                (N = v.nextSibling) !== null)
              )
                break;
              ((v = y), (y = v.parentNode));
            }
            v = N;
          }
          n = o === -1 || c === -1 ? null : { start: o, end: c };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (sa = { focusedElem: e, selectionRange: n }, vs = !1, $ = t; $ !== null; )
    if (((t = $), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), ($ = e));
    else
      for (; $ !== null; ) {
        t = $;
        try {
          var b = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (b !== null) {
                  var k = b.memoizedProps,
                    z = b.memoizedState,
                    d = t.stateNode,
                    u = d.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? k : tt(t.type, k),
                      z,
                    );
                  d.__reactInternalSnapshotBeforeUpdate = u;
                }
                break;
              case 3:
                var f = t.stateNode.containerInfo;
                f.nodeType === 1
                  ? (f.textContent = "")
                  : f.nodeType === 9 &&
                    f.documentElement &&
                    f.removeChild(f.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(L(163));
            }
        } catch (x) {
          xe(t, t.return, x);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), ($ = e));
          break;
        }
        $ = t.return;
      }
  return ((b = Io), (Io = !1), b);
}
function dr(e, t, n) {
  var s = t.updateQueue;
  if (((s = s !== null ? s.lastEffect : null), s !== null)) {
    var l = (s = s.next);
    do {
      if ((l.tag & e) === e) {
        var a = l.destroy;
        ((l.destroy = void 0), a !== void 0 && ba(t, n, a));
      }
      l = l.next;
    } while (l !== s);
  }
}
function Ks(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var s = n.create;
        n.destroy = s();
      }
      n = n.next;
    } while (n !== t);
  }
}
function wa(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function tu(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), tu(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[dt], delete t[kr], delete t[ia], delete t[ih], delete t[oh])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function nu(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Oo(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || nu(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ja(e, t, n) {
  var s = e.tag;
  if (s === 5 || s === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = ws)));
  else if (s !== 4 && ((e = e.child), e !== null))
    for (ja(e, t, n), e = e.sibling; e !== null; )
      (ja(e, t, n), (e = e.sibling));
}
function Na(e, t, n) {
  var s = e.tag;
  if (s === 5 || s === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (s !== 4 && ((e = e.child), e !== null))
    for (Na(e, t, n), e = e.sibling; e !== null; )
      (Na(e, t, n), (e = e.sibling));
}
var Se = null,
  nt = !1;
function Nt(e, t, n) {
  for (n = n.child; n !== null; ) (ru(e, t, n), (n = n.sibling));
}
function ru(e, t, n) {
  if (ut && typeof ut.onCommitFiberUnmount == "function")
    try {
      ut.onCommitFiberUnmount(Hs, n);
    } catch {}
  switch (n.tag) {
    case 5:
      Pe || Nn(n, t);
    case 6:
      var s = Se,
        l = nt;
      ((Se = null),
        Nt(e, t, n),
        (Se = s),
        (nt = l),
        Se !== null &&
          (nt
            ? ((e = Se),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : Se.removeChild(n.stateNode)));
      break;
    case 18:
      Se !== null &&
        (nt
          ? ((e = Se),
            (n = n.stateNode),
            e.nodeType === 8
              ? Nl(e.parentNode, n)
              : e.nodeType === 1 && Nl(e, n),
            yr(e))
          : Nl(Se, n.stateNode));
      break;
    case 4:
      ((s = Se),
        (l = nt),
        (Se = n.stateNode.containerInfo),
        (nt = !0),
        Nt(e, t, n),
        (Se = s),
        (nt = l));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !Pe &&
        ((s = n.updateQueue), s !== null && ((s = s.lastEffect), s !== null))
      ) {
        l = s = s.next;
        do {
          var a = l,
            i = a.destroy;
          ((a = a.tag),
            i !== void 0 && (a & 2 || a & 4) && ba(n, t, i),
            (l = l.next));
        } while (l !== s);
      }
      Nt(e, t, n);
      break;
    case 1:
      if (
        !Pe &&
        (Nn(n, t),
        (s = n.stateNode),
        typeof s.componentWillUnmount == "function")
      )
        try {
          ((s.props = n.memoizedProps),
            (s.state = n.memoizedState),
            s.componentWillUnmount());
        } catch (o) {
          xe(n, t, o);
        }
      Nt(e, t, n);
      break;
    case 21:
      Nt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((Pe = (s = Pe) || n.memoizedState !== null), Nt(e, t, n), (Pe = s))
        : Nt(e, t, n);
      break;
    default:
      Nt(e, t, n);
  }
}
function $o(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new kh()),
      t.forEach(function (s) {
        var l = Dh.bind(null, e, s);
        n.has(s) || (n.add(s), s.then(l, l));
      }));
  }
}
function et(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var s = 0; s < n.length; s++) {
      var l = n[s];
      try {
        var a = e,
          i = t,
          o = i;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 5:
              ((Se = o.stateNode), (nt = !1));
              break e;
            case 3:
              ((Se = o.stateNode.containerInfo), (nt = !0));
              break e;
            case 4:
              ((Se = o.stateNode.containerInfo), (nt = !0));
              break e;
          }
          o = o.return;
        }
        if (Se === null) throw Error(L(160));
        (ru(a, i, l), (Se = null), (nt = !1));
        var c = l.alternate;
        (c !== null && (c.return = null), (l.return = null));
      } catch (h) {
        xe(l, t, h);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (su(t, e), (t = t.sibling));
}
function su(e, t) {
  var n = e.alternate,
    s = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((et(t, e), ot(e), s & 4)) {
        try {
          (dr(3, e, e.return), Ks(3, e));
        } catch (k) {
          xe(e, e.return, k);
        }
        try {
          dr(5, e, e.return);
        } catch (k) {
          xe(e, e.return, k);
        }
      }
      break;
    case 1:
      (et(t, e), ot(e), s & 512 && n !== null && Nn(n, n.return));
      break;
    case 5:
      if (
        (et(t, e),
        ot(e),
        s & 512 && n !== null && Nn(n, n.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          mr(l, "");
        } catch (k) {
          xe(e, e.return, k);
        }
      }
      if (s & 4 && ((l = e.stateNode), l != null)) {
        var a = e.memoizedProps,
          i = n !== null ? n.memoizedProps : a,
          o = e.type,
          c = e.updateQueue;
        if (((e.updateQueue = null), c !== null))
          try {
            (o === "input" && a.type === "radio" && a.name != null && Cc(l, a),
              Gl(o, i));
            var h = Gl(o, a);
            for (i = 0; i < c.length; i += 2) {
              var g = c[i],
                v = c[i + 1];
              g === "style"
                ? _c(l, v)
                : g === "dangerouslySetInnerHTML"
                  ? Ec(l, v)
                  : g === "children"
                    ? mr(l, v)
                    : Oa(l, g, v, h);
            }
            switch (o) {
              case "input":
                Bl(l, a);
                break;
              case "textarea":
                Mc(l, a);
                break;
              case "select":
                var y = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!a.multiple;
                var N = a.value;
                N != null
                  ? Sn(l, !!a.multiple, N, !1)
                  : y !== !!a.multiple &&
                    (a.defaultValue != null
                      ? Sn(l, !!a.multiple, a.defaultValue, !0)
                      : Sn(l, !!a.multiple, a.multiple ? [] : "", !1));
            }
            l[kr] = a;
          } catch (k) {
            xe(e, e.return, k);
          }
      }
      break;
    case 6:
      if ((et(t, e), ot(e), s & 4)) {
        if (e.stateNode === null) throw Error(L(162));
        ((l = e.stateNode), (a = e.memoizedProps));
        try {
          l.nodeValue = a;
        } catch (k) {
          xe(e, e.return, k);
        }
      }
      break;
    case 3:
      if (
        (et(t, e), ot(e), s & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          yr(t.containerInfo);
        } catch (k) {
          xe(e, e.return, k);
        }
      break;
    case 4:
      (et(t, e), ot(e));
      break;
    case 13:
      (et(t, e),
        ot(e),
        (l = e.child),
        l.flags & 8192 &&
          ((a = l.memoizedState !== null),
          (l.stateNode.isHidden = a),
          !a ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (vi = ge())),
        s & 4 && $o(e));
      break;
    case 22:
      if (
        ((g = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((Pe = (h = Pe) || g), et(t, e), (Pe = h)) : et(t, e),
        ot(e),
        s & 8192)
      ) {
        if (
          ((h = e.memoizedState !== null),
          (e.stateNode.isHidden = h) && !g && e.mode & 1)
        )
          for ($ = e, g = e.child; g !== null; ) {
            for (v = $ = g; $ !== null; ) {
              switch (((y = $), (N = y.child), y.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  dr(4, y, y.return);
                  break;
                case 1:
                  Nn(y, y.return);
                  var b = y.stateNode;
                  if (typeof b.componentWillUnmount == "function") {
                    ((s = y), (n = y.return));
                    try {
                      ((t = s),
                        (b.props = t.memoizedProps),
                        (b.state = t.memoizedState),
                        b.componentWillUnmount());
                    } catch (k) {
                      xe(s, n, k);
                    }
                  }
                  break;
                case 5:
                  Nn(y, y.return);
                  break;
                case 22:
                  if (y.memoizedState !== null) {
                    Bo(v);
                    continue;
                  }
              }
              N !== null ? ((N.return = y), ($ = N)) : Bo(v);
            }
            g = g.sibling;
          }
        e: for (g = null, v = e; ; ) {
          if (v.tag === 5) {
            if (g === null) {
              g = v;
              try {
                ((l = v.stateNode),
                  h
                    ? ((a = l.style),
                      typeof a.setProperty == "function"
                        ? a.setProperty("display", "none", "important")
                        : (a.display = "none"))
                    : ((o = v.stateNode),
                      (c = v.memoizedProps.style),
                      (i =
                        c != null && c.hasOwnProperty("display")
                          ? c.display
                          : null),
                      (o.style.display = Pc("display", i))));
              } catch (k) {
                xe(e, e.return, k);
              }
            }
          } else if (v.tag === 6) {
            if (g === null)
              try {
                v.stateNode.nodeValue = h ? "" : v.memoizedProps;
              } catch (k) {
                xe(e, e.return, k);
              }
          } else if (
            ((v.tag !== 22 && v.tag !== 23) ||
              v.memoizedState === null ||
              v === e) &&
            v.child !== null
          ) {
            ((v.child.return = v), (v = v.child));
            continue;
          }
          if (v === e) break e;
          for (; v.sibling === null; ) {
            if (v.return === null || v.return === e) break e;
            (g === v && (g = null), (v = v.return));
          }
          (g === v && (g = null),
            (v.sibling.return = v.return),
            (v = v.sibling));
        }
      }
      break;
    case 19:
      (et(t, e), ot(e), s & 4 && $o(e));
      break;
    case 21:
      break;
    default:
      (et(t, e), ot(e));
  }
}
function ot(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (nu(n)) {
            var s = n;
            break e;
          }
          n = n.return;
        }
        throw Error(L(160));
      }
      switch (s.tag) {
        case 5:
          var l = s.stateNode;
          s.flags & 32 && (mr(l, ""), (s.flags &= -33));
          var a = Oo(e);
          Na(e, a, l);
          break;
        case 3:
        case 4:
          var i = s.stateNode.containerInfo,
            o = Oo(e);
          ja(e, o, i);
          break;
        default:
          throw Error(L(161));
      }
    } catch (c) {
      xe(e, e.return, c);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Ch(e, t, n) {
  (($ = e), lu(e));
}
function lu(e, t, n) {
  for (var s = (e.mode & 1) !== 0; $ !== null; ) {
    var l = $,
      a = l.child;
    if (l.tag === 22 && s) {
      var i = l.memoizedState !== null || Zr;
      if (!i) {
        var o = l.alternate,
          c = (o !== null && o.memoizedState !== null) || Pe;
        o = Zr;
        var h = Pe;
        if (((Zr = i), (Pe = c) && !h))
          for ($ = l; $ !== null; )
            ((i = $),
              (c = i.child),
              i.tag === 22 && i.memoizedState !== null
                ? qo(l)
                : c !== null
                  ? ((c.return = i), ($ = c))
                  : qo(l));
        for (; a !== null; ) (($ = a), lu(a), (a = a.sibling));
        (($ = l), (Zr = o), (Pe = h));
      }
      Ho(e);
    } else
      l.subtreeFlags & 8772 && a !== null ? ((a.return = l), ($ = a)) : Ho(e);
  }
}
function Ho(e) {
  for (; $ !== null; ) {
    var t = $;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Pe || Ks(5, t);
              break;
            case 1:
              var s = t.stateNode;
              if (t.flags & 4 && !Pe)
                if (n === null) s.componentDidMount();
                else {
                  var l =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : tt(t.type, n.memoizedProps);
                  s.componentDidUpdate(
                    l,
                    n.memoizedState,
                    s.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var a = t.updateQueue;
              a !== null && So(t, a, s);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                So(t, i, n);
              }
              break;
            case 5:
              var o = t.stateNode;
              if (n === null && t.flags & 4) {
                n = o;
                var c = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    c.autoFocus && n.focus();
                    break;
                  case "img":
                    c.src && (n.src = c.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var h = t.alternate;
                if (h !== null) {
                  var g = h.memoizedState;
                  if (g !== null) {
                    var v = g.dehydrated;
                    v !== null && yr(v);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(L(163));
          }
        Pe || (t.flags & 512 && wa(t));
      } catch (y) {
        xe(t, t.return, y);
      }
    }
    if (t === e) {
      $ = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), ($ = n));
      break;
    }
    $ = t.return;
  }
}
function Bo(e) {
  for (; $ !== null; ) {
    var t = $;
    if (t === e) {
      $ = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), ($ = n));
      break;
    }
    $ = t.return;
  }
}
function qo(e) {
  for (; $ !== null; ) {
    var t = $;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Ks(4, t);
          } catch (c) {
            xe(t, n, c);
          }
          break;
        case 1:
          var s = t.stateNode;
          if (typeof s.componentDidMount == "function") {
            var l = t.return;
            try {
              s.componentDidMount();
            } catch (c) {
              xe(t, l, c);
            }
          }
          var a = t.return;
          try {
            wa(t);
          } catch (c) {
            xe(t, a, c);
          }
          break;
        case 5:
          var i = t.return;
          try {
            wa(t);
          } catch (c) {
            xe(t, i, c);
          }
      }
    } catch (c) {
      xe(t, t.return, c);
    }
    if (t === e) {
      $ = null;
      break;
    }
    var o = t.sibling;
    if (o !== null) {
      ((o.return = t.return), ($ = o));
      break;
    }
    $ = t.return;
  }
}
var Mh = Math.ceil,
  zs = jt.ReactCurrentDispatcher,
  xi = jt.ReactCurrentOwner,
  Ye = jt.ReactCurrentBatchConfig,
  ne = 0,
  ke = null,
  ye = null,
  Ce = 0,
  He = 0,
  kn = qt(0),
  je = 0,
  Pr = null,
  sn = 0,
  Ys = 0,
  gi = 0,
  ur = null,
  Re = null,
  vi = 0,
  An = 1 / 0,
  ht = null,
  Ls = !1,
  ka = null,
  At = null,
  Jr = !1,
  Et = null,
  Ds = 0,
  pr = 0,
  Sa = null,
  ds = -1,
  us = 0;
function Le() {
  return ne & 6 ? ge() : ds !== -1 ? ds : (ds = ge());
}
function It(e) {
  return e.mode & 1
    ? ne & 2 && Ce !== 0
      ? Ce & -Ce
      : dh.transition !== null
        ? (us === 0 && (us = qc()), us)
        : ((e = re),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : Yc(e.type))),
          e)
    : 1;
}
function lt(e, t, n, s) {
  if (50 < pr) throw ((pr = 0), (Sa = null), Error(L(185)));
  (Dr(e, n, s),
    (!(ne & 2) || e !== ke) &&
      (e === ke && (!(ne & 2) && (Ys |= n), je === 4 && Mt(e, Ce)),
      $e(e, s),
      n === 1 && ne === 0 && !(t.mode & 1) && ((An = ge() + 500), Ws && Ut())));
}
function $e(e, t) {
  var n = e.callbackNode;
  dp(e, t);
  var s = gs(e, e === ke ? Ce : 0);
  if (s === 0)
    (n !== null && Xi(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = s & -s), e.callbackPriority !== t)) {
    if ((n != null && Xi(n), t === 1))
      (e.tag === 0 ? ch(Uo.bind(null, e)) : md(Uo.bind(null, e)),
        lh(function () {
          !(ne & 6) && Ut();
        }),
        (n = null));
    else {
      switch (Uc(s)) {
        case 1:
          n = Ua;
          break;
        case 4:
          n = Hc;
          break;
        case 16:
          n = xs;
          break;
        case 536870912:
          n = Bc;
          break;
        default:
          n = xs;
      }
      n = hu(n, au.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function au(e, t) {
  if (((ds = -1), (us = 0), ne & 6)) throw Error(L(327));
  var n = e.callbackNode;
  if (Pn() && e.callbackNode !== n) return null;
  var s = gs(e, e === ke ? Ce : 0);
  if (s === 0) return null;
  if (s & 30 || s & e.expiredLanes || t) t = Fs(e, s);
  else {
    t = s;
    var l = ne;
    ne |= 2;
    var a = ou();
    (ke !== e || Ce !== t) && ((ht = null), (An = ge() + 500), Jt(e, t));
    do
      try {
        Ph();
        break;
      } catch (o) {
        iu(e, o);
      }
    while (!0);
    (ri(),
      (zs.current = a),
      (ne = l),
      ye !== null ? (t = 0) : ((ke = null), (Ce = 0), (t = je)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((l = Zl(e)), l !== 0 && ((s = l), (t = Ca(e, l)))), t === 1)
    )
      throw ((n = Pr), Jt(e, 0), Mt(e, s), $e(e, ge()), n);
    if (t === 6) Mt(e, s);
    else {
      if (
        ((l = e.current.alternate),
        !(s & 30) &&
          !Th(l) &&
          ((t = Fs(e, s)),
          t === 2 && ((a = Zl(e)), a !== 0 && ((s = a), (t = Ca(e, a)))),
          t === 1))
      )
        throw ((n = Pr), Jt(e, 0), Mt(e, s), $e(e, ge()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = s), t)) {
        case 0:
        case 1:
          throw Error(L(345));
        case 2:
          Qt(e, Re, ht);
          break;
        case 3:
          if (
            (Mt(e, s), (s & 130023424) === s && ((t = vi + 500 - ge()), 10 < t))
          ) {
            if (gs(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & s) !== s)) {
              (Le(), (e.pingedLanes |= e.suspendedLanes & l));
              break;
            }
            e.timeoutHandle = aa(Qt.bind(null, e, Re, ht), t);
            break;
          }
          Qt(e, Re, ht);
          break;
        case 4:
          if ((Mt(e, s), (s & 4194240) === s)) break;
          for (t = e.eventTimes, l = -1; 0 < s; ) {
            var i = 31 - st(s);
            ((a = 1 << i), (i = t[i]), i > l && (l = i), (s &= ~a));
          }
          if (
            ((s = l),
            (s = ge() - s),
            (s =
              (120 > s
                ? 120
                : 480 > s
                  ? 480
                  : 1080 > s
                    ? 1080
                    : 1920 > s
                      ? 1920
                      : 3e3 > s
                        ? 3e3
                        : 4320 > s
                          ? 4320
                          : 1960 * Mh(s / 1960)) - s),
            10 < s)
          ) {
            e.timeoutHandle = aa(Qt.bind(null, e, Re, ht), s);
            break;
          }
          Qt(e, Re, ht);
          break;
        case 5:
          Qt(e, Re, ht);
          break;
        default:
          throw Error(L(329));
      }
    }
  }
  return ($e(e, ge()), e.callbackNode === n ? au.bind(null, e) : null);
}
function Ca(e, t) {
  var n = ur;
  return (
    e.current.memoizedState.isDehydrated && (Jt(e, t).flags |= 256),
    (e = Fs(e, t)),
    e !== 2 && ((t = Re), (Re = n), t !== null && Ma(t)),
    e
  );
}
function Ma(e) {
  Re === null ? (Re = e) : Re.push.apply(Re, e);
}
function Th(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var s = 0; s < n.length; s++) {
          var l = n[s],
            a = l.getSnapshot;
          l = l.value;
          try {
            if (!at(a(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function Mt(e, t) {
  for (
    t &= ~gi,
      t &= ~Ys,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - st(t),
      s = 1 << n;
    ((e[n] = -1), (t &= ~s));
  }
}
function Uo(e) {
  if (ne & 6) throw Error(L(327));
  Pn();
  var t = gs(e, 0);
  if (!(t & 1)) return ($e(e, ge()), null);
  var n = Fs(e, t);
  if (e.tag !== 0 && n === 2) {
    var s = Zl(e);
    s !== 0 && ((t = s), (n = Ca(e, s)));
  }
  if (n === 1) throw ((n = Pr), Jt(e, 0), Mt(e, t), $e(e, ge()), n);
  if (n === 6) throw Error(L(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Qt(e, Re, ht),
    $e(e, ge()),
    null
  );
}
function yi(e, t) {
  var n = ne;
  ne |= 1;
  try {
    return e(t);
  } finally {
    ((ne = n), ne === 0 && ((An = ge() + 500), Ws && Ut()));
  }
}
function ln(e) {
  Et !== null && Et.tag === 0 && !(ne & 6) && Pn();
  var t = ne;
  ne |= 1;
  var n = Ye.transition,
    s = re;
  try {
    if (((Ye.transition = null), (re = 1), e)) return e();
  } finally {
    ((re = s), (Ye.transition = n), (ne = t), !(ne & 6) && Ut());
  }
}
function bi() {
  ((He = kn.current), oe(kn));
}
function Jt(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), sh(n)), ye !== null))
    for (n = ye.return; n !== null; ) {
      var s = n;
      switch ((ei(s), s.tag)) {
        case 1:
          ((s = s.type.childContextTypes), s != null && js());
          break;
        case 3:
          (Fn(), oe(Ie), oe(_e), ci());
          break;
        case 5:
          oi(s);
          break;
        case 4:
          Fn();
          break;
        case 13:
          oe(pe);
          break;
        case 19:
          oe(pe);
          break;
        case 10:
          si(s.type._context);
          break;
        case 22:
        case 23:
          bi();
      }
      n = n.return;
    }
  if (
    ((ke = e),
    (ye = e = Ot(e.current, null)),
    (Ce = He = t),
    (je = 0),
    (Pr = null),
    (gi = Ys = sn = 0),
    (Re = ur = null),
    Xt !== null)
  ) {
    for (t = 0; t < Xt.length; t++)
      if (((n = Xt[t]), (s = n.interleaved), s !== null)) {
        n.interleaved = null;
        var l = s.next,
          a = n.pending;
        if (a !== null) {
          var i = a.next;
          ((a.next = l), (s.next = i));
        }
        n.pending = s;
      }
    Xt = null;
  }
  return e;
}
function iu(e, t) {
  do {
    var n = ye;
    try {
      if ((ri(), (is.current = _s), Ps)) {
        for (var s = he.memoizedState; s !== null; ) {
          var l = s.queue;
          (l !== null && (l.pending = null), (s = s.next));
        }
        Ps = !1;
      }
      if (
        ((rn = 0),
        (Ne = we = he = null),
        (cr = !1),
        (Mr = 0),
        (xi.current = null),
        n === null || n.return === null)
      ) {
        ((je = 1), (Pr = t), (ye = null));
        break;
      }
      e: {
        var a = e,
          i = n.return,
          o = n,
          c = t;
        if (
          ((t = Ce),
          (o.flags |= 32768),
          c !== null && typeof c == "object" && typeof c.then == "function")
        ) {
          var h = c,
            g = o,
            v = g.tag;
          if (!(g.mode & 1) && (v === 0 || v === 11 || v === 15)) {
            var y = g.alternate;
            y
              ? ((g.updateQueue = y.updateQueue),
                (g.memoizedState = y.memoizedState),
                (g.lanes = y.lanes))
              : ((g.updateQueue = null), (g.memoizedState = null));
          }
          var N = _o(i);
          if (N !== null) {
            ((N.flags &= -257),
              zo(N, i, o, a, t),
              N.mode & 1 && Po(a, h, t),
              (t = N),
              (c = h));
            var b = t.updateQueue;
            if (b === null) {
              var k = new Set();
              (k.add(c), (t.updateQueue = k));
            } else b.add(c);
            break e;
          } else {
            if (!(t & 1)) {
              (Po(a, h, t), wi());
              break e;
            }
            c = Error(L(426));
          }
        } else if (ue && o.mode & 1) {
          var z = _o(i);
          if (z !== null) {
            (!(z.flags & 65536) && (z.flags |= 256),
              zo(z, i, o, a, t),
              ti(Rn(c, o)));
            break e;
          }
        }
        ((a = c = Rn(c, o)),
          je !== 4 && (je = 2),
          ur === null ? (ur = [a]) : ur.push(a),
          (a = i));
        do {
          switch (a.tag) {
            case 3:
              ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
              var d = Ud(a, c, t);
              ko(a, d);
              break e;
            case 1:
              o = c;
              var u = a.type,
                f = a.stateNode;
              if (
                !(a.flags & 128) &&
                (typeof u.getDerivedStateFromError == "function" ||
                  (f !== null &&
                    typeof f.componentDidCatch == "function" &&
                    (At === null || !At.has(f))))
              ) {
                ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                var x = Vd(a, o, t);
                ko(a, x);
                break e;
              }
          }
          a = a.return;
        } while (a !== null);
      }
      du(n);
    } catch (w) {
      ((t = w), ye === n && n !== null && (ye = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function ou() {
  var e = zs.current;
  return ((zs.current = _s), e === null ? _s : e);
}
function wi() {
  ((je === 0 || je === 3 || je === 2) && (je = 4),
    ke === null || (!(sn & 268435455) && !(Ys & 268435455)) || Mt(ke, Ce));
}
function Fs(e, t) {
  var n = ne;
  ne |= 2;
  var s = ou();
  (ke !== e || Ce !== t) && ((ht = null), Jt(e, t));
  do
    try {
      Eh();
      break;
    } catch (l) {
      iu(e, l);
    }
  while (!0);
  if ((ri(), (ne = n), (zs.current = s), ye !== null)) throw Error(L(261));
  return ((ke = null), (Ce = 0), je);
}
function Eh() {
  for (; ye !== null; ) cu(ye);
}
function Ph() {
  for (; ye !== null && !tp(); ) cu(ye);
}
function cu(e) {
  var t = pu(e.alternate, e, He);
  ((e.memoizedProps = e.pendingProps),
    t === null ? du(e) : (ye = t),
    (xi.current = null));
}
function du(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = Nh(n, t)), n !== null)) {
        ((n.flags &= 32767), (ye = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((je = 6), (ye = null));
        return;
      }
    } else if (((n = jh(n, t, He)), n !== null)) {
      ye = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ye = t;
      return;
    }
    ye = t = e;
  } while (t !== null);
  je === 0 && (je = 5);
}
function Qt(e, t, n) {
  var s = re,
    l = Ye.transition;
  try {
    ((Ye.transition = null), (re = 1), _h(e, t, n, s));
  } finally {
    ((Ye.transition = l), (re = s));
  }
  return null;
}
function _h(e, t, n, s) {
  do Pn();
  while (Et !== null);
  if (ne & 6) throw Error(L(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(L(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var a = n.lanes | n.childLanes;
  if (
    (up(e, a),
    e === ke && ((ye = ke = null), (Ce = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Jr ||
      ((Jr = !0),
      hu(xs, function () {
        return (Pn(), null);
      })),
    (a = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || a)
  ) {
    ((a = Ye.transition), (Ye.transition = null));
    var i = re;
    re = 1;
    var o = ne;
    ((ne |= 4),
      (xi.current = null),
      Sh(e, n),
      su(n, e),
      Xp(sa),
      (vs = !!ra),
      (sa = ra = null),
      (e.current = n),
      Ch(n),
      np(),
      (ne = o),
      (re = i),
      (Ye.transition = a));
  } else e.current = n;
  if (
    (Jr && ((Jr = !1), (Et = e), (Ds = l)),
    (a = e.pendingLanes),
    a === 0 && (At = null),
    lp(n.stateNode),
    $e(e, ge()),
    t !== null)
  )
    for (s = e.onRecoverableError, n = 0; n < t.length; n++)
      ((l = t[n]), s(l.value, { componentStack: l.stack, digest: l.digest }));
  if (Ls) throw ((Ls = !1), (e = ka), (ka = null), e);
  return (
    Ds & 1 && e.tag !== 0 && Pn(),
    (a = e.pendingLanes),
    a & 1 ? (e === Sa ? pr++ : ((pr = 0), (Sa = e))) : (pr = 0),
    Ut(),
    null
  );
}
function Pn() {
  if (Et !== null) {
    var e = Uc(Ds),
      t = Ye.transition,
      n = re;
    try {
      if (((Ye.transition = null), (re = 16 > e ? 16 : e), Et === null))
        var s = !1;
      else {
        if (((e = Et), (Et = null), (Ds = 0), ne & 6)) throw Error(L(331));
        var l = ne;
        for (ne |= 4, $ = e.current; $ !== null; ) {
          var a = $,
            i = a.child;
          if ($.flags & 16) {
            var o = a.deletions;
            if (o !== null) {
              for (var c = 0; c < o.length; c++) {
                var h = o[c];
                for ($ = h; $ !== null; ) {
                  var g = $;
                  switch (g.tag) {
                    case 0:
                    case 11:
                    case 15:
                      dr(8, g, a);
                  }
                  var v = g.child;
                  if (v !== null) ((v.return = g), ($ = v));
                  else
                    for (; $ !== null; ) {
                      g = $;
                      var y = g.sibling,
                        N = g.return;
                      if ((tu(g), g === h)) {
                        $ = null;
                        break;
                      }
                      if (y !== null) {
                        ((y.return = N), ($ = y));
                        break;
                      }
                      $ = N;
                    }
                }
              }
              var b = a.alternate;
              if (b !== null) {
                var k = b.child;
                if (k !== null) {
                  b.child = null;
                  do {
                    var z = k.sibling;
                    ((k.sibling = null), (k = z));
                  } while (k !== null);
                }
              }
              $ = a;
            }
          }
          if (a.subtreeFlags & 2064 && i !== null) ((i.return = a), ($ = i));
          else
            e: for (; $ !== null; ) {
              if (((a = $), a.flags & 2048))
                switch (a.tag) {
                  case 0:
                  case 11:
                  case 15:
                    dr(9, a, a.return);
                }
              var d = a.sibling;
              if (d !== null) {
                ((d.return = a.return), ($ = d));
                break e;
              }
              $ = a.return;
            }
        }
        var u = e.current;
        for ($ = u; $ !== null; ) {
          i = $;
          var f = i.child;
          if (i.subtreeFlags & 2064 && f !== null) ((f.return = i), ($ = f));
          else
            e: for (i = u; $ !== null; ) {
              if (((o = $), o.flags & 2048))
                try {
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Ks(9, o);
                  }
                } catch (w) {
                  xe(o, o.return, w);
                }
              if (o === i) {
                $ = null;
                break e;
              }
              var x = o.sibling;
              if (x !== null) {
                ((x.return = o.return), ($ = x));
                break e;
              }
              $ = o.return;
            }
        }
        if (
          ((ne = l), Ut(), ut && typeof ut.onPostCommitFiberRoot == "function")
        )
          try {
            ut.onPostCommitFiberRoot(Hs, e);
          } catch {}
        s = !0;
      }
      return s;
    } finally {
      ((re = n), (Ye.transition = t));
    }
  }
  return !1;
}
function Vo(e, t, n) {
  ((t = Rn(n, t)),
    (t = Ud(e, t, 1)),
    (e = Rt(e, t, 1)),
    (t = Le()),
    e !== null && (Dr(e, 1, t), $e(e, t)));
}
function xe(e, t, n) {
  if (e.tag === 3) Vo(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Vo(t, e, n);
        break;
      } else if (t.tag === 1) {
        var s = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof s.componentDidCatch == "function" &&
            (At === null || !At.has(s)))
        ) {
          ((e = Rn(n, e)),
            (e = Vd(t, e, 1)),
            (t = Rt(t, e, 1)),
            (e = Le()),
            t !== null && (Dr(t, 1, e), $e(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function zh(e, t, n) {
  var s = e.pingCache;
  (s !== null && s.delete(t),
    (t = Le()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ke === e &&
      (Ce & n) === n &&
      (je === 4 || (je === 3 && (Ce & 130023424) === Ce && 500 > ge() - vi)
        ? Jt(e, 0)
        : (gi |= n)),
    $e(e, t));
}
function uu(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = qr), (qr <<= 1), !(qr & 130023424) && (qr = 4194304))
      : (t = 1));
  var n = Le();
  ((e = bt(e, t)), e !== null && (Dr(e, t, n), $e(e, n)));
}
function Lh(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), uu(e, n));
}
function Dh(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var s = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      s = e.stateNode;
      break;
    default:
      throw Error(L(314));
  }
  (s !== null && s.delete(t), uu(e, n));
}
var pu;
pu = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Ie.current) Ae = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((Ae = !1), wh(e, t, n));
      Ae = !!(e.flags & 131072);
    }
  else ((Ae = !1), ue && t.flags & 1048576 && xd(t, Ss, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var s = t.type;
      (cs(e, t), (e = t.pendingProps));
      var l = zn(t, _e.current);
      (En(t, n), (l = ui(null, t, s, e, l, n)));
      var a = pi();
      return (
        (t.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Oe(s) ? ((a = !0), Ns(t)) : (a = !1),
            (t.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            ai(t),
            (l.updater = Qs),
            (t.stateNode = l),
            (l._reactInternals = t),
            ha(t, s, e, n),
            (t = xa(null, t, s, !0, a, n)))
          : ((t.tag = 0), ue && a && Ja(t), ze(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      s = t.elementType;
      e: {
        switch (
          (cs(e, t),
          (e = t.pendingProps),
          (l = s._init),
          (s = l(s._payload)),
          (t.type = s),
          (l = t.tag = Rh(s)),
          (e = tt(s, e)),
          l)
        ) {
          case 0:
            t = ma(null, t, s, e, n);
            break e;
          case 1:
            t = Fo(null, t, s, e, n);
            break e;
          case 11:
            t = Lo(null, t, s, e, n);
            break e;
          case 14:
            t = Do(null, t, s, tt(s.type, e), n);
            break e;
        }
        throw Error(L(306, s, ""));
      }
      return t;
    case 0:
      return (
        (s = t.type),
        (l = t.pendingProps),
        (l = t.elementType === s ? l : tt(s, l)),
        ma(e, t, s, l, n)
      );
    case 1:
      return (
        (s = t.type),
        (l = t.pendingProps),
        (l = t.elementType === s ? l : tt(s, l)),
        Fo(e, t, s, l, n)
      );
    case 3:
      e: {
        if ((Kd(t), e === null)) throw Error(L(387));
        ((s = t.pendingProps),
          (a = t.memoizedState),
          (l = a.element),
          jd(e, t),
          Ts(t, s, null, n));
        var i = t.memoizedState;
        if (((s = i.element), a.isDehydrated))
          if (
            ((a = {
              element: s,
              isDehydrated: !1,
              cache: i.cache,
              pendingSuspenseBoundaries: i.pendingSuspenseBoundaries,
              transitions: i.transitions,
            }),
            (t.updateQueue.baseState = a),
            (t.memoizedState = a),
            t.flags & 256)
          ) {
            ((l = Rn(Error(L(423)), t)), (t = Ro(e, t, s, n, l)));
            break e;
          } else if (s !== l) {
            ((l = Rn(Error(L(424)), t)), (t = Ro(e, t, s, n, l)));
            break e;
          } else
            for (
              Be = Ft(t.stateNode.containerInfo.firstChild),
                qe = t,
                ue = !0,
                rt = null,
                n = bd(t, null, s, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((Ln(), s === l)) {
            t = wt(e, t, n);
            break e;
          }
          ze(e, t, s, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Nd(t),
        e === null && da(t),
        (s = t.type),
        (l = t.pendingProps),
        (a = e !== null ? e.memoizedProps : null),
        (i = l.children),
        la(s, l) ? (i = null) : a !== null && la(s, a) && (t.flags |= 32),
        Qd(e, t),
        ze(e, t, i, n),
        t.child
      );
    case 6:
      return (e === null && da(t), null);
    case 13:
      return Yd(e, t, n);
    case 4:
      return (
        ii(t, t.stateNode.containerInfo),
        (s = t.pendingProps),
        e === null ? (t.child = Dn(t, null, s, n)) : ze(e, t, s, n),
        t.child
      );
    case 11:
      return (
        (s = t.type),
        (l = t.pendingProps),
        (l = t.elementType === s ? l : tt(s, l)),
        Lo(e, t, s, l, n)
      );
    case 7:
      return (ze(e, t, t.pendingProps, n), t.child);
    case 8:
      return (ze(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (ze(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((s = t.type._context),
          (l = t.pendingProps),
          (a = t.memoizedProps),
          (i = l.value),
          ae(Cs, s._currentValue),
          (s._currentValue = i),
          a !== null)
        )
          if (at(a.value, i)) {
            if (a.children === l.children && !Ie.current) {
              t = wt(e, t, n);
              break e;
            }
          } else
            for (a = t.child, a !== null && (a.return = t); a !== null; ) {
              var o = a.dependencies;
              if (o !== null) {
                i = a.child;
                for (var c = o.firstContext; c !== null; ) {
                  if (c.context === s) {
                    if (a.tag === 1) {
                      ((c = gt(-1, n & -n)), (c.tag = 2));
                      var h = a.updateQueue;
                      if (h !== null) {
                        h = h.shared;
                        var g = h.pending;
                        (g === null
                          ? (c.next = c)
                          : ((c.next = g.next), (g.next = c)),
                          (h.pending = c));
                      }
                    }
                    ((a.lanes |= n),
                      (c = a.alternate),
                      c !== null && (c.lanes |= n),
                      ua(a.return, n, t),
                      (o.lanes |= n));
                    break;
                  }
                  c = c.next;
                }
              } else if (a.tag === 10) i = a.type === t.type ? null : a.child;
              else if (a.tag === 18) {
                if (((i = a.return), i === null)) throw Error(L(341));
                ((i.lanes |= n),
                  (o = i.alternate),
                  o !== null && (o.lanes |= n),
                  ua(i, n, t),
                  (i = a.sibling));
              } else i = a.child;
              if (i !== null) i.return = a;
              else
                for (i = a; i !== null; ) {
                  if (i === t) {
                    i = null;
                    break;
                  }
                  if (((a = i.sibling), a !== null)) {
                    ((a.return = i.return), (i = a));
                    break;
                  }
                  i = i.return;
                }
              a = i;
            }
        (ze(e, t, l.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (s = t.pendingProps.children),
        En(t, n),
        (l = Ze(l)),
        (s = s(l)),
        (t.flags |= 1),
        ze(e, t, s, n),
        t.child
      );
    case 14:
      return (
        (s = t.type),
        (l = tt(s, t.pendingProps)),
        (l = tt(s.type, l)),
        Do(e, t, s, l, n)
      );
    case 15:
      return Wd(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (s = t.type),
        (l = t.pendingProps),
        (l = t.elementType === s ? l : tt(s, l)),
        cs(e, t),
        (t.tag = 1),
        Oe(s) ? ((e = !0), Ns(t)) : (e = !1),
        En(t, n),
        qd(t, s, l),
        ha(t, s, l, n),
        xa(null, t, s, !0, e, n)
      );
    case 19:
      return Xd(e, t, n);
    case 22:
      return Gd(e, t, n);
  }
  throw Error(L(156, t.tag));
};
function hu(e, t) {
  return $c(e, t);
}
function Fh(e, t, n, s) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = s),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Ke(e, t, n, s) {
  return new Fh(e, t, n, s);
}
function ji(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Rh(e) {
  if (typeof e == "function") return ji(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Ha)) return 11;
    if (e === Ba) return 14;
  }
  return 2;
}
function Ot(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Ke(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function ps(e, t, n, s, l, a) {
  var i = 2;
  if (((s = e), typeof e == "function")) ji(e) && (i = 1);
  else if (typeof e == "string") i = 5;
  else
    e: switch (e) {
      case fn:
        return en(n.children, l, a, t);
      case $a:
        ((i = 8), (l |= 8));
        break;
      case Al:
        return (
          (e = Ke(12, n, t, l | 2)),
          (e.elementType = Al),
          (e.lanes = a),
          e
        );
      case Il:
        return ((e = Ke(13, n, t, l)), (e.elementType = Il), (e.lanes = a), e);
      case Ol:
        return ((e = Ke(19, n, t, l)), (e.elementType = Ol), (e.lanes = a), e);
      case Nc:
        return Xs(n, l, a, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case wc:
              i = 10;
              break e;
            case jc:
              i = 9;
              break e;
            case Ha:
              i = 11;
              break e;
            case Ba:
              i = 14;
              break e;
            case kt:
              ((i = 16), (s = null));
              break e;
          }
        throw Error(L(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Ke(i, n, t, l)),
    (t.elementType = e),
    (t.type = s),
    (t.lanes = a),
    t
  );
}
function en(e, t, n, s) {
  return ((e = Ke(7, e, s, t)), (e.lanes = n), e);
}
function Xs(e, t, n, s) {
  return (
    (e = Ke(22, e, s, t)),
    (e.elementType = Nc),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function _l(e, t, n) {
  return ((e = Ke(6, e, null, t)), (e.lanes = n), e);
}
function zl(e, t, n) {
  return (
    (t = Ke(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Ah(e, t, n, s, l) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = pl(0)),
    (this.expirationTimes = pl(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = pl(0)),
    (this.identifierPrefix = s),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null));
}
function Ni(e, t, n, s, l, a, i, o, c) {
  return (
    (e = new Ah(e, t, n, o, c)),
    t === 1 ? ((t = 1), a === !0 && (t |= 8)) : (t = 0),
    (a = Ke(3, null, null, t)),
    (e.current = a),
    (a.stateNode = e),
    (a.memoizedState = {
      element: s,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    ai(a),
    e
  );
}
function Ih(e, t, n) {
  var s = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: hn,
    key: s == null ? null : "" + s,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function fu(e) {
  if (!e) return Ht;
  e = e._reactInternals;
  e: {
    if (un(e) !== e || e.tag !== 1) throw Error(L(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Oe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(L(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Oe(n)) return fd(e, n, t);
  }
  return t;
}
function mu(e, t, n, s, l, a, i, o, c) {
  return (
    (e = Ni(n, s, !0, e, l, a, i, o, c)),
    (e.context = fu(null)),
    (n = e.current),
    (s = Le()),
    (l = It(n)),
    (a = gt(s, l)),
    (a.callback = t ?? null),
    Rt(n, a, l),
    (e.current.lanes = l),
    Dr(e, l, s),
    $e(e, s),
    e
  );
}
function Zs(e, t, n, s) {
  var l = t.current,
    a = Le(),
    i = It(l);
  return (
    (n = fu(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = gt(a, i)),
    (t.payload = { element: e }),
    (s = s === void 0 ? null : s),
    s !== null && (t.callback = s),
    (e = Rt(l, t, i)),
    e !== null && (lt(e, l, i, a), as(e, l, i)),
    i
  );
}
function Rs(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Wo(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function ki(e, t) {
  (Wo(e, t), (e = e.alternate) && Wo(e, t));
}
function Oh() {
  return null;
}
var xu =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function Si(e) {
  this._internalRoot = e;
}
Js.prototype.render = Si.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(L(409));
  Zs(e, t, null, null);
};
Js.prototype.unmount = Si.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (ln(function () {
      Zs(null, e, null, null);
    }),
      (t[yt] = null));
  }
};
function Js(e) {
  this._internalRoot = e;
}
Js.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Gc();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Ct.length && t !== 0 && t < Ct[n].priority; n++);
    (Ct.splice(n, 0, e), n === 0 && Kc(e));
  }
};
function Ci(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function el(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Go() {}
function $h(e, t, n, s, l) {
  if (l) {
    if (typeof s == "function") {
      var a = s;
      s = function () {
        var h = Rs(i);
        a.call(h);
      };
    }
    var i = mu(t, s, e, 0, null, !1, !1, "", Go);
    return (
      (e._reactRootContainer = i),
      (e[yt] = i.current),
      jr(e.nodeType === 8 ? e.parentNode : e),
      ln(),
      i
    );
  }
  for (; (l = e.lastChild); ) e.removeChild(l);
  if (typeof s == "function") {
    var o = s;
    s = function () {
      var h = Rs(c);
      o.call(h);
    };
  }
  var c = Ni(e, 0, !1, null, null, !1, !1, "", Go);
  return (
    (e._reactRootContainer = c),
    (e[yt] = c.current),
    jr(e.nodeType === 8 ? e.parentNode : e),
    ln(function () {
      Zs(t, c, n, s);
    }),
    c
  );
}
function tl(e, t, n, s, l) {
  var a = n._reactRootContainer;
  if (a) {
    var i = a;
    if (typeof l == "function") {
      var o = l;
      l = function () {
        var c = Rs(i);
        o.call(c);
      };
    }
    Zs(t, i, e, l);
  } else i = $h(n, t, e, l, s);
  return Rs(i);
}
Vc = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = nr(t.pendingLanes);
        n !== 0 &&
          (Va(t, n | 1), $e(t, ge()), !(ne & 6) && ((An = ge() + 500), Ut()));
      }
      break;
    case 13:
      (ln(function () {
        var s = bt(e, 1);
        if (s !== null) {
          var l = Le();
          lt(s, e, 1, l);
        }
      }),
        ki(e, 1));
  }
};
Wa = function (e) {
  if (e.tag === 13) {
    var t = bt(e, 134217728);
    if (t !== null) {
      var n = Le();
      lt(t, e, 134217728, n);
    }
    ki(e, 134217728);
  }
};
Wc = function (e) {
  if (e.tag === 13) {
    var t = It(e),
      n = bt(e, t);
    if (n !== null) {
      var s = Le();
      lt(n, e, t, s);
    }
    ki(e, t);
  }
};
Gc = function () {
  return re;
};
Qc = function (e, t) {
  var n = re;
  try {
    return ((re = e), t());
  } finally {
    re = n;
  }
};
Kl = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Bl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var s = n[t];
          if (s !== e && s.form === e.form) {
            var l = Vs(s);
            if (!l) throw Error(L(90));
            (Sc(s), Bl(s, l));
          }
        }
      }
      break;
    case "textarea":
      Mc(e, n);
      break;
    case "select":
      ((t = n.value), t != null && Sn(e, !!n.multiple, t, !1));
  }
};
Dc = yi;
Fc = ln;
var Hh = { usingClientEntryPoint: !1, Events: [Rr, vn, Vs, zc, Lc, yi] },
  Jn = {
    findFiberByHostInstance: Yt,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  Bh = {
    bundleType: Jn.bundleType,
    version: Jn.version,
    rendererPackageName: Jn.rendererPackageName,
    rendererConfig: Jn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: jt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = Ic(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: Jn.findFiberByHostInstance || Oh,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var es = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!es.isDisabled && es.supportsFiber)
    try {
      ((Hs = es.inject(Bh)), (ut = es));
    } catch {}
}
Ve.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Hh;
Ve.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Ci(t)) throw Error(L(200));
  return Ih(e, t, null, n);
};
Ve.createRoot = function (e, t) {
  if (!Ci(e)) throw Error(L(299));
  var n = !1,
    s = "",
    l = xu;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (s = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = Ni(e, 1, !1, null, null, n, !1, s, l)),
    (e[yt] = t.current),
    jr(e.nodeType === 8 ? e.parentNode : e),
    new Si(t)
  );
};
Ve.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(L(188))
      : ((e = Object.keys(e).join(",")), Error(L(268, e)));
  return ((e = Ic(t)), (e = e === null ? null : e.stateNode), e);
};
Ve.flushSync = function (e) {
  return ln(e);
};
Ve.hydrate = function (e, t, n) {
  if (!el(t)) throw Error(L(200));
  return tl(null, e, t, !0, n);
};
Ve.hydrateRoot = function (e, t, n) {
  if (!Ci(e)) throw Error(L(405));
  var s = (n != null && n.hydratedSources) || null,
    l = !1,
    a = "",
    i = xu;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (i = n.onRecoverableError)),
    (t = mu(t, null, e, 1, n ?? null, l, !1, a, i)),
    (e[yt] = t.current),
    jr(e),
    s)
  )
    for (e = 0; e < s.length; e++)
      ((n = s[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l));
  return new Js(t);
};
Ve.render = function (e, t, n) {
  if (!el(t)) throw Error(L(200));
  return tl(null, e, t, !1, n);
};
Ve.unmountComponentAtNode = function (e) {
  if (!el(e)) throw Error(L(40));
  return e._reactRootContainer
    ? (ln(function () {
        tl(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[yt] = null));
        });
      }),
      !0)
    : !1;
};
Ve.unstable_batchedUpdates = yi;
Ve.unstable_renderSubtreeIntoContainer = function (e, t, n, s) {
  if (!el(n)) throw Error(L(200));
  if (e == null || e._reactInternals === void 0) throw Error(L(38));
  return tl(e, t, n, !1, s);
};
Ve.version = "18.3.1-next-f1338f8080-20240426";
function gu() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gu);
    } catch (e) {
      console.error(e);
    }
}
(gu(), (gc.exports = Ve));
var qh = gc.exports,
  vu,
  Qo = qh;
((vu = Qo.createRoot), Qo.hydrateRoot);
const Uh = "dorsalflow_screen_calibration",
  Vh = atob("cGF0aF9zY3JlZW5fY2FsaWJyYXRpb24=");
function Wh() {
  return {
    viewingDistanceCm: 57,
    screenWidthMm: window.screen.width / 3.7795,
    screenWidthPx: window.screen.width,
    pixelsPerDegree: 38,
    calibrated: !1,
  };
}
function Gh() {
  try {
    const e = localStorage.getItem(Uh) || localStorage.getItem(Vh);
    if (e) return JSON.parse(e);
  } catch {}
  return Wh();
}
const yu = "dorsalflow_user_progress",
  _r = "dorsalflow_training_sessions",
  bu = "dorsalflow_custom_config";
function Ko() {
  return {
    currentMotionLevel: 1,
    currentTwoStepLevel: 1,
    currentAudioLevel: 1,
    activeProgram: "motion",
    replicationsAtCurrentLevel: 0,
  };
}
function Qh() {
  try {
    const e = localStorage.getItem(yu);
    if (e) {
      const t = JSON.parse(e);
      return { ...Ko(), ...t };
    }
  } catch {}
  return Ko();
}
function Yo(e) {
  try {
    localStorage.setItem(yu, JSON.stringify(e));
  } catch {}
}
function As() {
  try {
    const e = localStorage.getItem(_r);
    if (e) {
      const t = JSON.parse(e);
      let n = !1;
      const s = t.map((l) => {
        let a = !1;
        const i = l.results.map((o) => {
          if (o.contrastThreshold > 0) {
            const c = 1 / o.contrastThreshold;
            if (o.contrastSensitivity > c * 5)
              return ((a = !0), (n = !0), { ...o, contrastSensitivity: c });
          }
          return o;
        });
        if (a) {
          const o = {};
          return (
            [0.25, 0.5, 1, 2].forEach((c) => {
              const h = i.filter((g) => g.testSpatialFreqCpd === c);
              o[c] = h.length
                ? h.reduce((g, v) => g + v.contrastSensitivity, 0) / h.length
                : 0;
            }),
            { ...l, results: i, meanCSByFreq: o }
          );
        }
        return l;
      });
      return (n && localStorage.setItem(_r, JSON.stringify(s)), s);
    }
  } catch {}
  return [];
}
function Xo(e) {
  try {
    const t = As();
    (t.push(e), localStorage.setItem(_r, JSON.stringify(t)));
  } catch {}
}
function Kh(e) {
  try {
    const t = As().filter((n) => n.id !== e);
    return (localStorage.setItem(_r, JSON.stringify(t)), t);
  } catch {
    return As();
  }
}
function Yh() {
  try {
    localStorage.removeItem(_r);
  } catch {}
}
function Ta() {
  return {
    sequenceLength: 1,
    stimulusDurationMs: 500,
    stimulusIsiMs: 250,
    maxTrialsPerCondition: 20,
    minReversals: 5,
    initialContrast: 0.05,
    apertureShape: "elliptical-gabor",
    level: 1,
    name: "Custom Protocol",
    backgroundType: "dynamic-noise",
    completionRule: "fixed-trials",
    aoreEnabled: !0,
    aoreMode: "oblique-alternating",
    aoreCustomAngleDeg: 90,
    directionMode: "2-direction",
  };
}
function Xh() {
  try {
    const e = localStorage.getItem(bu);
    if (e) {
      const t = JSON.parse(e),
        n = { ...Ta(), ...t };
      return (
        n.apertureShape === "circle"
          ? (n.apertureShape = "circular-gabor")
          : n.apertureShape === "gabor" &&
            (n.apertureShape = "elliptical-gabor"),
        typeof n.stimulusDurationMs == "number"
          ? (n.stimulusDurationMs = Math.max(150, n.stimulusDurationMs))
          : (n.stimulusDurationMs = 500),
        n
      );
    }
  } catch {}
  return Ta();
}
function Zh(e) {
  try {
    localStorage.setItem(bu, JSON.stringify(e));
  } catch {}
}
const Jh = [0.25, 0.5, 1, 2],
  /*
   * Mindbuild edit, not upstream: the background is always fine grain. A
   * coarse grain (3-5px) is nothing like the Gabor's bars and never blends
   * with them, so it masks nothing and only changes how the screen looks.
   * The five passes per frequency stay, so a session keeps its 20 blocks,
   * each now at 1px.
   */
  ef = [1, 2, 3, 4, 5].map((k) => ({ name: "Fine Grain (1px)", scale: 1, pass: k })),
  Xe = [
    {
      level: 1,
      patternSpeedHz: 6,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.04,
      speedName: "Theta (6.0 Hz)",
    },
    {
      level: 2,
      patternSpeedHz: 6,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.08,
      speedName: "Theta (6.0 Hz)",
    },
    {
      level: 3,
      patternSpeedHz: 6,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.15,
      speedName: "Theta (6.0 Hz)",
    },
    {
      level: 4,
      patternSpeedHz: 6,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.25,
      speedName: "Theta (6.0 Hz)",
    },
    {
      level: 5,
      patternSpeedHz: 8.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.04,
      speedName: "Theta-Alpha (8.5 Hz)",
    },
    {
      level: 6,
      patternSpeedHz: 8.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.08,
      speedName: "Theta-Alpha (8.5 Hz)",
    },
    {
      level: 7,
      patternSpeedHz: 8.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.15,
      speedName: "Theta-Alpha (8.5 Hz)",
    },
    {
      level: 8,
      patternSpeedHz: 8.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.25,
      speedName: "Theta-Alpha (8.5 Hz)",
    },
    {
      level: 9,
      patternSpeedHz: 11,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.04,
      speedName: "Alpha (11.0 Hz)",
    },
    {
      level: 10,
      patternSpeedHz: 11,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.08,
      speedName: "Alpha (11.0 Hz)",
    },
    {
      level: 11,
      patternSpeedHz: 11,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.15,
      speedName: "Alpha (11.0 Hz)",
    },
    {
      level: 12,
      patternSpeedHz: 11,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.25,
      speedName: "Alpha (11.0 Hz)",
    },
    {
      level: 13,
      patternSpeedHz: 13.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.04,
      speedName: "High Alpha (13.5 Hz)",
    },
    {
      level: 14,
      patternSpeedHz: 13.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.08,
      speedName: "High Alpha (13.5 Hz)",
    },
    {
      level: 15,
      patternSpeedHz: 13.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.15,
      speedName: "High Alpha (13.5 Hz)",
    },
    {
      level: 16,
      patternSpeedHz: 13.5,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.25,
      speedName: "High Alpha (13.5 Hz)",
    },
    {
      level: 17,
      patternSpeedHz: 16,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.04,
      speedName: "Beta-Gamma (16.0 Hz)",
    },
    {
      level: 18,
      patternSpeedHz: 16,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.08,
      speedName: "Beta-Gamma (16.0 Hz)",
    },
    {
      level: 19,
      patternSpeedHz: 16,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.15,
      speedName: "Beta-Gamma (16.0 Hz)",
    },
    {
      level: 20,
      patternSpeedHz: 16,
      backgroundStructure: "broadband-noise",
      backgroundContrast: 0.25,
      speedName: "Beta-Gamma (16.0 Hz)",
    },
  ];
function Mi() {
  const e = [];
  let t = 1;
  for (const n of Jh)
    for (const s of ef)
      e.push({
        id: `df-cond-${n}cpd-noise-s${s.scale}-p${s.pass}`,
        testSpatialFreqCpd: n,
        noiseGrainScale: s.scale,
        noiseGrainName: s.name,
        backgroundSpatialFreqCpd: 0,
        octaveOffset: 0,
        conditionIndex: t++,
      });
  return e;
}
const Ea = 500,
  tf = 300,
  wu = 0.05,
  Ti = 0.01;
class nl {
  constructor() {
    it(this, "noiseCanvas");
    it(this, "noiseCtx");
    it(this, "crossStripCanvas");
    it(this, "crossStripCtx");
    it(this, "testStripCanvas");
    it(this, "testStripCtx");
    it(this, "lastNoiseKey", "");
    it(this, "lastCrossKey", "");
    ((this.noiseCanvas = document.createElement("canvas")),
      (this.noiseCtx = this.noiseCanvas.getContext("2d", {
        willReadFrequently: !1,
      })),
      (this.crossStripCanvas = document.createElement("canvas")),
      (this.crossStripCtx = this.crossStripCanvas.getContext("2d", {
        willReadFrequently: !1,
      })),
      (this.testStripCanvas = document.createElement("canvas")),
      (this.testStripCtx = this.testStripCanvas.getContext("2d", {
        willReadFrequently: !1,
      })));
  }
  render(t) {
    const {
        canvas: n,
        testSpatialFreqCpd: s,
        testContrast: l,
        levelConfig: a,
        pixelsPerDegree: i,
        direction: o,
        elapsedMs: c,
        showCenterMoving: h,
        apertureShape: g = "elliptical-gabor",
        noiseGrainScale: v = 2,
        customSpeedHz: y,
        customBackgroundContrast: N,
        /* Moving static by default (Mindbuild edit): fresh noise every frame, like real static. */
        backgroundType: b = "dynamic-noise",
        backgroundOrientationDeg: k = 90,
        showFixation: z,
      } = t,
      d = n.getContext("2d");
    if (!d) return;
    const u = n.width,
      f = n.height;
    if (u === 0 || f === 0) return;
    const x = u / 2,
      w = f / 2,
      S = 128,
      j = N !== void 0 ? N : a.backgroundContrast,
      C = y !== void 0 ? y : a.patternSpeedHz;
    if (b === "uniform-gray" || j <= 0.001)
      ((d.fillStyle = `rgb(${S}, ${S}, ${S})`), d.fillRect(0, 0, u, f));
    else if (b === "dynamic-noise") {
      /*
       * Fine grain always (see ef), and a different frame of static each
       * time, drawn from twelve made once a block: generating a full screen
       * of noise every frame took long enough to unsettle the drift timing.
       * Never the same frame twice running.
       */
      const D = 1,
        Z = `${u}_${f}_${j}_${D}`;
      if (this.staticKey !== Z || !this.staticFrames) {
        this.staticFrames = [];
        for (let k = 0; k < 12; k++) {
          this.updateNoiseBackground(u, f, S, j, D);
          const F = document.createElement("canvas");
          ((F.width = u), (F.height = f), F.getContext("2d").drawImage(this.noiseCanvas, 0, 0));
          this.staticFrames.push(F);
        }
        ((this.staticKey = Z), (this.lastNoiseKey = ""));
      }
      let k = Math.floor(Math.random() * this.staticFrames.length);
      (k === this.staticLast && (k = (k + 1) % this.staticFrames.length),
        (this.staticLast = k),
        (d.imageSmoothingEnabled = !1),
        d.drawImage(this.staticFrames[k], 0, 0, u, f));
    } else if (b === "cross-oriented-grating") {
      const D = a.level || 1,
        Z = 0.5 + ((D - 1) / 19) * 2,
        W = ((D * 137.5) % 360) * (Math.PI / 180),
        K = i > 0 ? i : 38,
        q = Math.ceil(Math.hypot(u, f)),
        Q = `${q}_${j}_${Z.toFixed(3)}_${W.toFixed(3)}_${K.toFixed(1)}`;
      ((this.lastCrossKey !== Q || this.crossStripCanvas.height !== q) &&
        (this.updateCrossOrientedGrating(q, S, j, Z, W, K),
        (this.lastCrossKey = Q)),
        d.save(),
        d.translate(x, w));
      const J = ((k - 90) * Math.PI) / 180;
      (d.rotate(J),
        (d.imageSmoothingEnabled = !1),
        d.drawImage(this.crossStripCanvas, 0, 0, 1, q, -q / 2, -q / 2, q, q),
        d.restore());
    } else {
      /* Fine grain always (see ef), whatever grain a program asks for. */
      const D = 1,
        Z = `${u}_${f}_${j}_${D}`;
      ((this.lastNoiseKey !== Z ||
        this.noiseCanvas.width !== u ||
        this.noiseCanvas.height !== f) &&
        (this.updateNoiseBackground(u, f, S, j, D), (this.lastNoiseKey = Z)),
        (d.imageSmoothingEnabled = !1),
        d.drawImage(this.noiseCanvas, 0, 0, u, f));
    }
    if (h) {
      const D = o === "up" || o === "down",
        Z = g === "circular-gabor" || g === "circle";
      let W, K;
      if (Z) {
        const q = Math.round(4.6 * i);
        ((W = q), (K = q));
      } else {
        const q = Math.round(6 * i),
          Q = Math.round(3.4 * i);
        ((W = D ? Q : q), (K = D ? q : Q));
      }
      (this.updateTestStrip(u, f, S, s, l, C, o, c, i),
        d.save(),
        this.renderGaborCenter(d, x, w, W, K, u, f, D),
        d.restore());
    }
    (z !== void 0 ? z : !h) && this.renderFixationCross(d, x, w, i);
  }
  renderFixationCross(t, n, s, l) {
    const a = Math.max(5, Math.round(0.18 * l));
    (t.save(),
      (t.strokeStyle = "rgba(0, 0, 0, 0.8)"),
      (t.lineWidth = 3.5),
      (t.lineCap = "round"),
      t.beginPath(),
      t.moveTo(n - a, s),
      t.lineTo(n + a, s),
      t.moveTo(n, s - a),
      t.lineTo(n, s + a),
      t.stroke(),
      (t.strokeStyle = "rgba(255, 255, 255, 0.95)"),
      (t.lineWidth = 1.5),
      t.beginPath(),
      t.moveTo(n - a, s),
      t.lineTo(n + a, s),
      t.moveTo(n, s - a),
      t.lineTo(n, s + a),
      t.stroke(),
      (t.fillStyle = "rgba(255, 255, 255, 0.95)"),
      t.beginPath(),
      t.arc(n, s, 1.2, 0, Math.PI * 2),
      t.fill(),
      t.restore());
  }
  updateNoiseBackground(t, n, s, l, a) {
    const i = Math.ceil(t / a),
      o = Math.ceil(n / a);
    (this.noiseCanvas.width !== t || this.noiseCanvas.height !== n) &&
      ((this.noiseCanvas.width = t), (this.noiseCanvas.height = n));
    const c = document.createElement("canvas");
    ((c.width = i), (c.height = o));
    const h = c.getContext("2d");
    if (!h || !this.noiseCtx) return;
    const g = h.createImageData(i, o),
      v = g.data;
    for (let y = 0; y < v.length; y += 4) {
      const N = (Math.random() - 0.5) * 2,
        b = Math.round(s * (1 + l * N)),
        k = Math.max(0, Math.min(255, b));
      ((v[y] = k), (v[y + 1] = k), (v[y + 2] = k), (v[y + 3] = 255));
    }
    (h.putImageData(g, 0, 0),
      (this.noiseCtx.imageSmoothingEnabled = !1),
      this.noiseCtx.drawImage(c, 0, 0, i, o, 0, 0, t, n));
  }
  updateCrossOrientedGrating(t, n, s, l, a, i) {
    (this.crossStripCanvas.width !== 1 || this.crossStripCanvas.height !== t) &&
      ((this.crossStripCanvas.width = 1), (this.crossStripCanvas.height = t));
    const o = this.crossStripCtx;
    if (!o) return;
    const c = o.createImageData(1, t),
      h = c.data,
      g = (2 * Math.PI * l) / i;
    for (let v = 0; v < t; v++) {
      const y = Math.sin(g * v + a),
        N = Math.round(n * (1 + s * y)),
        b = Math.max(0, Math.min(255, N)),
        k = v * 4;
      ((h[k] = b), (h[k + 1] = b), (h[k + 2] = b), (h[k + 3] = 255));
    }
    o.putImageData(c, 0, 0);
  }
  updateTestStrip(t, n, s, l, a, i, o, c, h) {
    const g = o === "up" || o === "down",
      v = this.testStripCtx;
    if (!v) return;
    const y = (2 * Math.PI * l) / h,
      b =
        (o === "right" || o === "down" ? -1 : 1) * 2 * Math.PI * i * (c / 1e3);
    if (g) {
      (this.testStripCanvas.width !== 1 || this.testStripCanvas.height !== n) &&
        ((this.testStripCanvas.width = 1), (this.testStripCanvas.height = n));
      const k = v.createImageData(1, n),
        z = k.data;
      for (let d = 0; d < n; d++) {
        const u = Math.sin(y * d + b),
          f = Math.round(s * (1 + a * u)),
          x = Math.max(0, Math.min(255, f)),
          w = d * 4;
        ((z[w] = x), (z[w + 1] = x), (z[w + 2] = x), (z[w + 3] = 255));
      }
      v.putImageData(k, 0, 0);
    } else {
      (this.testStripCanvas.width !== t || this.testStripCanvas.height !== 1) &&
        ((this.testStripCanvas.width = t), (this.testStripCanvas.height = 1));
      const k = v.createImageData(t, 1),
        z = k.data;
      for (let d = 0; d < t; d++) {
        const u = Math.sin(y * d + b),
          f = Math.round(s * (1 + a * u)),
          x = Math.max(0, Math.min(255, f)),
          w = d * 4;
        ((z[w] = x), (z[w + 1] = x), (z[w + 2] = x), (z[w + 3] = 255));
      }
      v.putImageData(k, 0, 0);
    }
  }
  renderGaborCenter(t, n, s, l, a, i, o, c) {
    (t.save(),
      t.beginPath(),
      t.ellipse(n, s, l / 2, a / 2, 0, 0, Math.PI * 2),
      t.clip(),
      c
        ? t.drawImage(this.testStripCanvas, 0, 0, 1, o, 0, 0, i, o)
        : t.drawImage(this.testStripCanvas, 0, 0, i, 1, 0, 0, i, o),
      t.restore(),
      t.save());
    const h = t.createRadialGradient(
      n,
      s,
      Math.min(l, a) * 0.225,
      n,
      s,
      Math.max(l, a) / 2,
    );
    (h.addColorStop(0, "rgba(128, 128, 128, 0)"),
      h.addColorStop(1, "rgba(128, 128, 128, 0.95)"),
      (t.fillStyle = h),
      t.beginPath(),
      t.ellipse(n, s, l / 2, a / 2, 0, 0, Math.PI * 2),
      t.fill(),
      t.restore());
  }
}
const Kt = 90,
  ju = 35,
  Nu = 145;
function nf(e) {
  return isNaN(e) ? Kt : Math.max(ju, Math.min(Nu, Math.round(e)));
}
function ku(e) {
  const t = Math.round(e);
  return t < ju || t > Nu
    ? {
        type: "forbidden",
        name: "Forbidden Zone",
        badgeClass: "bg-rose-950/80 text-rose-400 border-rose-800/60",
        description:
          "Strictly Banned: Causes collinear receptive field bleed and crowding into vertical target.",
      }
    : t === Kt
      ? {
          type: "cardinal",
          name: "90° Horizontal Baseline",
          badgeClass:
            "bg-emerald-950/80 text-emerald-400 border-emerald-800/60",
          description:
            "Pure horizontal baseline entry. Maximum cross-stream orientation disparity.",
        }
      : t === 45 || t === 135
        ? {
            type: "optimal-oblique",
            name: `${t}° Oblique Alternating`,
            badgeClass: "bg-purple-950/80 text-purple-400 border-purple-800/60",
            description:
              "Peak V1 Difficulty: Alternating 45° ⇄ 135° opposite diagonals to challenge both left and right orientation columns.",
          }
        : t === 70 || t === 110
          ? {
              type: "transition",
              name: `${t}° Moderate Alternating`,
              badgeClass: "bg-blue-950/80 text-blue-400 border-blue-800/60",
              description:
                "Moderate Tier: Alternating 70° ⇄ 110° opposite tilt symmetric around horizontal.",
            }
          : (t >= 35 && t <= 55) || (t >= 125 && t <= 145)
            ? {
                type: "optimal-oblique",
                name: "Optimal Oblique Zone",
                badgeClass:
                  "bg-purple-950/80 text-purple-400 border-purple-800/60",
                description:
                  "Peak V1 Difficulty: Maximum divisive cross-orientation inhibition.",
              }
            : {
                type: "transition",
                name: "Transition Zone",
                badgeClass: "bg-blue-950/80 text-blue-400 border-blue-800/60",
                description:
                  "Moderate Hard Tier: Steeper orientation disparity than cardinal anchor.",
              };
}
function Zo(e, t, n = 20, s = 0) {
  if (e.backgroundType !== "cross-oriented-grating" || e.aoreEnabled === !1)
    return Kt;
  const l = e.aoreMode || "oblique-alternating";
  if (l === "90-fixed" || l === "cardinal-anchor") return Kt;
  if (l === "custom-angle") return nf(e.aoreCustomAngleDeg ?? Kt);
  if (l === "moderate-alternating" || l === "transition-zone")
    return (t + s) % 2 === 0 ? 70 : 110;
  if (l === "oblique-alternating" || l === "optimal-oblique")
    return (t + s) % 2 === 0 ? 45 : 135;
  const a = Math.max(1, Math.floor(n * 0.2)),
    i = Math.max(a + 1, Math.floor(n * 0.5));
  return t < a
    ? Kt
    : t < i
      ? (t - a + s) % 2 === 0
        ? 70
        : 110
      : (t - i + s) % 2 === 0
        ? 45
        : 135;
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rf = (e) =>
  e == null ? void 0 : e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ function sf(e, t, n = []) {
  if (t == null)
    throw new Error("[lucide]: iconNode is required when icon name is used");
  return {
    name: rf(e),
    size: 24,
    node: t,
    ...(n.length > 0 ? { aliases: n } : {}),
  };
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lf = (e) => {
  let t = "",
    n = !1;
  for (const s of e) {
    if (s === "-" || s === "_" || s <= " ") {
      n = t.length > 0;
      continue;
    }
    (t.length === 0 ? (t += s.toLowerCase()) : (t += n ? s.toUpperCase() : s),
      (n = !1));
  }
  return t;
};
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const af = (e) => {
  const t = lf(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pa = (...e) =>
  e
    .filter((t, n, s) => !!t && t.trim() !== "" && s.indexOf(t) === n)
    .join(" ")
    .trim();
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  "stroke-width": 2,
  "stroke-linecap": "round",
  "stroke-linejoin": "round",
};
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ function Ll(e) {
  return e != null;
}
function of(e, t = {}) {
  var y, N;
  const n = t.attributeNames ?? {},
    s = (b) => n[b] ?? b,
    l = e.size ?? e.width ?? Wt.width,
    a = e.size ?? e.height ?? Wt.height,
    i =
      ((y = e.aliases) == null
        ? void 0
        : y
            .filter((b) => typeof b == "string" && b.trim() !== "")
            .map((b) => `lucide-${b}`)) ?? [],
    o = [...(e.name ? [`lucide-${e.name}`] : []), ...i],
    c =
      ((N = t.className) == null ? void 0 : N.split(" ").filter(Boolean)) ?? [],
    h = t.includeDefaultClasses === !1 ? Pa(...c) : Pa("lucide", ...o, ...c),
    g = t.absoluteStrokeWidth
      ? (Number(t.strokeWidth ?? Wt["stroke-width"]) *
          Number(e.size ?? e.width ?? Wt.width)) /
        Number(t.size ?? t.width ?? Wt.width)
      : (t.strokeWidth ?? Wt["stroke-width"]);
  return [
    "svg",
    {
      ...Object.entries(Wt).reduce((b, [k, z]) => ((b[s(k)] = z), b), {}),
      ...("color" in t && t.color && { [s("stroke")]: t.color }),
      ...("size" in t &&
        Ll(t.size) && { [s("width")]: t.size, [s("height")]: t.size }),
      ...("width" in t && Ll(t.width) && { [s("width")]: t.width }),
      ...("height" in t && Ll(t.height) && { [s("height")]: t.height }),
      [s("stroke-width")]: g,
      ...(h && { [s("class")]: h }),
      [s("viewBox")]: `0 0 ${l} ${a}`,
      ...(t.hasA11yProp === !1 ? { [s("aria-hidden")]: "true" } : {}),
      ...("attributes" in t && t.attributes),
    },
    e.node.map((b) => {
      const [k, z, d] = b,
        u = t.nonScalingStroke
          ? { [s("vector-effect")]: "non-scaling-stroke", ...z }
          : z;
      return d ? [k, u, d] : [k, u];
    }),
  ];
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ function cf(e, t = {}) {
  return of(e, {
    ...t,
    attributeNames: {
      ...t.attributeNames,
      class: "className",
      "stroke-width": "strokeWidth",
      "stroke-linecap": "strokeLinecap",
      "stroke-linejoin": "strokeLinejoin",
      "vector-effect": "vectorEffect",
    },
  });
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const df = (e) => {
    for (const t in e)
      if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
    return !1;
  },
  uf = T.createContext({}),
  pf = () => T.useContext(uf),
  hf = T.forwardRef(
    (
      {
        color: e,
        size: t,
        width: n,
        height: s,
        strokeWidth: l,
        absoluteStrokeWidth: a,
        nonScalingStroke: i,
        className: o = "",
        children: c,
        iconNode: h = [],
        icon: g = { node: h, aliases: [], size: 24 },
        ...v
      },
      y,
    ) => {
      const {
          size: N = 24,
          strokeWidth: b = 2,
          absoluteStrokeWidth: k = !1,
          nonScalingStroke: z = !1,
          color: d = "currentColor",
          className: u = "",
        } = pf() ?? {},
        f = !!c || df(v),
        [x, w, S = []] = cf(g, {
          color: e ?? d,
          width: n ?? t ?? N,
          height: s ?? t ?? N,
          strokeWidth: l ?? b,
          absoluteStrokeWidth: a ?? k,
          nonScalingStroke: i ?? z,
          className: Pa(u, o),
          hasA11yProp: f,
          attributes: v,
        });
      return T.createElement(x, { ref: y, ...w }, [
        ...S.map(([j, C]) => T.createElement(j, C)),
        ...(Array.isArray(c) ? c : [c]),
      ]);
    },
  );
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ function ee(e, t = [], n = []) {
  const s = typeof e == "string" ? sf(e, t, n) : e,
    l = T.forwardRef(({ className: a, ...i }, o) =>
      T.createElement(hf, { ref: o, icon: s, className: a, ...i }),
    );
  return (s.name && (l.displayName = af(s.name)), l);
}
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Su = {
  name: "activity",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
        key: "169zse",
      },
    ],
  ],
};
Su.node;
const zr = ee(Su);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cu = {
  name: "arrow-down-right",
  size: 24,
  node: [
    ["path", { d: "m7 7 10 10", key: "1fmybs" }],
    ["path", { d: "M17 7v10H7", key: "6fjiku" }],
  ],
};
Cu.node;
const ff = ee(Cu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Mu = {
  name: "arrow-down",
  size: 24,
  node: [
    ["path", { d: "M12 5v14", key: "s699le" }],
    ["path", { d: "m19 12-7 7-7-7", key: "1idqje" }],
  ],
};
Mu.node;
const Jo = ee(Mu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Tu = {
  name: "arrow-left",
  size: 24,
  node: [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }],
  ],
};
Tu.node;
const Pt = ee(Tu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Eu = {
  name: "arrow-right",
  size: 24,
  node: [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
};
Eu.node;
const _t = ee(Eu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pu = {
  name: "arrow-up-right",
  size: 24,
  node: [
    ["path", { d: "M7 7h10v10", key: "1tivn9" }],
    ["path", { d: "M7 17 17 7", key: "1vkiza" }],
  ],
};
Pu.node;
const mf = ee(Pu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _u = {
  name: "arrow-up",
  size: 24,
  node: [
    ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
    ["path", { d: "M12 19V5", key: "x0mq9r" }],
  ],
};
_u.node;
const ec = ee(_u);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zu = {
  name: "award",
  size: 24,
  node: [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv",
      },
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ],
};
zu.node;
const Lu = ee(zu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Du = {
  name: "book-open",
  size: 24,
  node: [
    ["path", { d: "M12 5v16", key: "1f6ucr" }],
    [
      "path",
      {
        d: "M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",
        key: "1fyvmf",
      },
    ],
  ],
};
Du.node;
const _a = ee(Du);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Fu = {
  name: "brain",
  size: 24,
  node: [
    ["path", { d: "M12 18V5", key: "adv99a" }],
    [
      "path",
      { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" },
    ],
    [
      "path",
      { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" },
    ],
    ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }],
    ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }],
    [
      "path",
      {
        d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",
        key: "1gq6am",
      },
    ],
    ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }],
    ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }],
  ],
};
Fu.node;
const tc = ee(Fu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ru = {
  name: "calendar",
  size: 24,
  node: [
    ["path", { d: "M8 2v3", key: "1ioesn" }],
    ["path", { d: "M16 2v3", key: "otl347" }],
    [
      "rect",
      { x: "3", y: "3", width: "18", height: "18", rx: "2", key: "h1oib" },
    ],
    ["path", { d: "M3 9h18", key: "1pudct" }],
  ],
};
Ru.node;
const xf = ee(Ru);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Au = {
  name: "chart-no-axes-column",
  size: 24,
  node: [
    ["path", { d: "M5 21v-6", key: "1hz6c0" }],
    ["path", { d: "M12 21V3", key: "1lcnhd" }],
    ["path", { d: "M19 21V9", key: "unv183" }],
  ],
  aliases: ["bar-chart-2"],
};
Au.node;
const Iu = ee(Au);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ou = {
  name: "chevron-down",
  size: 24,
  node: [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]],
};
Ou.node;
const gf = ee(Ou);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $u = {
  name: "chevron-right",
  size: 24,
  node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
};
$u.node;
const an = ee($u);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Hu = {
  name: "circle-alert",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
    ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
  ],
  aliases: ["alert-circle"],
};
Hu.node;
const vf = ee(Hu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bu = {
  name: "circle-check",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }],
  ],
  aliases: ["check-circle-2"],
};
Bu.node;
const on = ee(Bu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qu = {
  name: "compass",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    [
      "path",
      {
        d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
        key: "9ktpf1",
      },
    ],
  ],
};
qu.node;
const hr = ee(qu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uu = {
  name: "eye",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ],
};
Uu.node;
const In = ee(Uu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Vu = {
  name: "file-spreadsheet",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M8 13h2", key: "yr2amv" }],
    ["path", { d: "M14 13h2", key: "un5t4a" }],
    ["path", { d: "M8 17h2", key: "2yhykz" }],
    ["path", { d: "M14 17h2", key: "10kma7" }],
  ],
};
Vu.node;
const yf = ee(Vu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wu = {
  name: "file-text",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
        key: "1oefj6",
      },
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5", key: "wfsgrz" }],
    ["path", { d: "M10 9H8", key: "b1mrlr" }],
    ["path", { d: "M16 13H8", key: "t4e002" }],
    ["path", { d: "M16 17H8", key: "z1uh3a" }],
  ],
};
Wu.node;
const bf = ee(Wu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Gu = {
  name: "funnel",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
        key: "sc7q7i",
      },
    ],
  ],
  aliases: ["filter"],
};
Gu.node;
const wf = ee(Gu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qu = {
  name: "gauge",
  size: 24,
  node: [
    ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
    ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }],
  ],
};
Qu.node;
const za = ee(Qu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ku = {
  name: "layers",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo",
      },
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc",
      },
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6",
      },
    ],
  ],
  aliases: ["layers-3"],
};
Ku.node;
const On = ee(Ku);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yu = {
  name: "play",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
        key: "10ikf1",
      },
    ],
  ],
};
Yu.node;
const cn = ee(Yu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xu = {
  name: "rotate-ccw",
  size: 24,
  node: [
    [
      "path",
      { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" },
    ],
    ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ],
};
Xu.node;
const jf = ee(Xu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zu = {
  name: "search",
  size: 24,
  node: [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ],
};
Zu.node;
const Nf = ee(Zu);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ju = {
  name: "sliders-vertical",
  size: 24,
  node: [
    ["path", { d: "M10 8h4", key: "1sr2af" }],
    ["path", { d: "M12 21v-9", key: "17s77i" }],
    ["path", { d: "M12 8V3", key: "13r4qs" }],
    ["path", { d: "M17 16h4", key: "h1uq16" }],
    ["path", { d: "M19 12V3", key: "o1uvq1" }],
    ["path", { d: "M19 21v-5", key: "qua636" }],
    ["path", { d: "M3 14h4", key: "bcjad9" }],
    ["path", { d: "M5 10V3", key: "cb8scm" }],
    ["path", { d: "M5 21v-7", key: "1w1uti" }],
  ],
  aliases: ["sliders"],
};
Ju.node;
const Is = ee(Ju);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const e0 = {
  name: "sparkles",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr",
      },
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
  ],
  aliases: ["stars"],
};
e0.node;
const rl = ee(e0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const t0 = {
  name: "target",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ],
};
t0.node;
const $n = ee(t0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const n0 = {
  name: "text-align-justify",
  size: 24,
  node: [
    ["path", { d: "M3 5h18", key: "1u36vt" }],
    ["path", { d: "M3 12h18", key: "1i2n21" }],
    ["path", { d: "M3 19h18", key: "awlh7x" }],
  ],
  aliases: ["align-justify"],
};
n0.node;
const kf = ee(n0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const r0 = {
  name: "timer",
  size: 24,
  node: [
    ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
    ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
    ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }],
  ],
};
r0.node;
const Sf = ee(r0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const s0 = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
  ],
  aliases: ["trash-2"],
};
s0.node;
const Dl = ee(s0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const l0 = {
  name: "trending-up",
  size: 24,
  node: [
    ["path", { d: "M16 7h6v6", key: "box55l" }],
    ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }],
  ],
};
l0.node;
const nc = ee(l0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const a0 = {
  name: "tv",
  size: 24,
  node: [
    ["path", { d: "m17 2-5 5-5-5", key: "16satq" }],
    [
      "rect",
      { width: "20", height: "15", x: "2", y: "7", rx: "2", key: "1e6viu" },
    ],
  ],
};
a0.node;
const Os = ee(a0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const i0 = {
  name: "undo-2",
  size: 24,
  node: [
    ["path", { d: "M9 14 4 9l5-5", key: "102s5s" }],
    [
      "path",
      {
        d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",
        key: "f3b9sd",
      },
    ],
  ],
};
i0.node;
const Cf = ee(i0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const o0 = {
  name: "workflow",
  size: 24,
  node: [
    [
      "rect",
      { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" },
    ],
    ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
    [
      "rect",
      { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" },
    ],
  ],
};
o0.node;
const Mf = ee(o0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const c0 = {
  name: "x",
  size: 24,
  node: [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
};
c0.node;
const Tf = ee(c0);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const d0 = {
  name: "zap",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M15.914 4a1.5 1.5 0 00-2.474-1.561l-9 9A1.5 1.5 0 005.5 14h4.002a.5.5 0 01.471.666L8.086 20a1.5 1.5 0 002.475 1.56l9-9A1.5 1.5 0 0018.5 10h-3.997a.5.5 0 01-.472-.667z",
        key: "1v7up4",
      },
    ],
  ],
};
d0.node;
const Ei = ee(d0),
  Ef = ({ config: e, calibration: t, onChangeConfig: n, onLaunch: s }) => {
    const l = T.useRef(null),
      a = T.useRef(new nl()),
      i = T.useRef(0),
      o = Xe.find((d) => d.level === e.level) || Xe[0],
      c = e.customSpeedHz ?? o.patternSpeedHz,
      h = e.customNoiseContrast ?? o.backgroundContrast,
      [g, v] = T.useState("first"),
      [y, N] = T.useState("right"),
      b = T.useMemo(() => {
        const d = e.aoreMode || "oblique-alternating";
        return e.backgroundType !== "cross-oriented-grating" ||
          e.aoreEnabled === !1 ||
          d === "90-fixed" ||
          d === "cardinal-anchor"
          ? 90
          : d === "moderate-alternating" || d === "transition-zone"
            ? g === "first"
              ? 70
              : 110
            : g === "first"
              ? 45
              : 135;
      }, [e.backgroundType, e.aoreEnabled, e.aoreMode, g]),
      k = T.useMemo(() => ku(b), [b]);
    T.useEffect(() => {
      let d = !1;
      const u = (f) => {
        if (d) return;
        const x = l.current;
        if (x) {
          const w = window.devicePixelRatio || 1,
            S = x.clientWidth * w,
            j = x.clientHeight * w;
          ((x.width !== S || x.height !== j) && ((x.width = S), (x.height = j)),
            a.current.render({
              canvas: x,
              testSpatialFreqCpd: 1,
              testContrast: e.initialContrast || 0.05,
              levelConfig: o,
              pixelsPerDegree: t.pixelsPerDegree * w,
              direction: y,
              elapsedMs: f,
              showCenterMoving: !0,
              apertureShape: e.apertureShape,
              noiseGrainScale: 2,
              customSpeedHz: e.customSpeedHz,
              customBackgroundContrast: e.customNoiseContrast,
              backgroundType: e.backgroundType,
              backgroundOrientationDeg: b,
            }));
        }
        i.current = requestAnimationFrame(u);
      };
      return (
        (i.current = requestAnimationFrame(u)),
        () => {
          ((d = !0), cancelAnimationFrame(i.current));
        }
      );
    }, [e, o, t, b, y]);
    const z = [
      {
        type: "broadband-noise",
        title: "Broadband Static Noise",
        desc: "Standard visual noise mask with pseudo-random spatial grain.",
        icon: r.jsx(On, { className: "h-4 w-4 text-cyan-400" }),
      },
      {
        type: "cross-oriented-grating",
        title: "Static Cross-Oriented (90°)",
        desc: "Orthogonal horizontal bars with level-by-level frequency & phase roving.",
        icon: r.jsx(kf, { className: "h-4 w-4 text-purple-400" }),
      },
      {
        type: "dynamic-noise",
        title: "Dynamic Flicker Noise",
        desc: "Active frame-by-frame TV snow, fine grain. The default.",
        icon: r.jsx(Os, { className: "h-4 w-4 text-yellow-400" }),
      },
      {
        type: "uniform-gray",
        title: "Uniform Mid-Gray",
        desc: "Solid 0% noise. Easiest option — beginner baseline only, not recommended for active training.",
        badge: "Beginner / Baseline Only",
        isSubdued: !0,
        icon: r.jsx(In, { className: "h-4 w-4 text-slate-500" }),
      },
    ];
    return r.jsxs("div", {
      className: "space-y-8 animate-fade-in",
      children: [
        r.jsx("div", {
          className:
            "df-hero relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-800/40 p-6 sm:p-8 shadow-2xl backdrop-blur-md",
          children: r.jsxs("div", {
            className:
              "relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6",
            children: [
              r.jsxs("div", {
                className: "max-w-2xl space-y-3",
                children: [
                  r.jsxs("div", {
                    className:
                      "inline-flex items-center gap-2 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400 border border-cyan-500/20",
                    children: [
                      r.jsx(Is, { className: "h-3.5 w-3.5" }),
                      r.jsx("span", {
                        children: "Experimental Psychophysics Studio",
                      }),
                    ],
                  }),
                  r.jsx("h2", {
                    className:
                      "text-2xl sm:text-3xl font-black text-white tracking-tight",
                    children: "Custom Lab & Natural Progression",
                  }),
                  r.jsxs("p", {
                    className:
                      "text-xs sm:text-sm text-slate-300 leading-relaxed",
                    children: [
                      "Customize temporal drift speed (Hz), background visual noise %, background mask structures, and scale up to ",
                      r.jsx("strong", { children: "20 sequential steps" }),
                      " with custom flash durations (e.g. 500 ms).",
                    ],
                  }),
                  r.jsx("div", {
                    className: "pt-2 flex items-center gap-2",
                    children: r.jsxs("button", {
                      onClick: () => n(Ta()),
                      className:
                        "inline-flex items-center gap-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-all border border-slate-700/60 shadow-sm",
                      title: "Reset all settings to default values",
                      children: [
                        r.jsx(jf, { className: "h-3.5 w-3.5 text-slate-400" }),
                        r.jsx("span", { children: "Reset to Defaults" }),
                      ],
                    }),
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "w-full lg:w-72 flex-shrink-0 flex flex-col items-center",
                children: [
                  r.jsxs("div", {
                    className:
                      "relative w-full h-44 rounded-2xl overflow-hidden border border-cyan-600/40 shadow-2xl bg-slate-900",
                    children: [
                      r.jsx("canvas", {
                        ref: l,
                        className: "w-full h-full block",
                      }),
                      r.jsx("div", {
                        className:
                          "absolute top-2 left-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] font-mono text-cyan-300 border border-slate-800 backdrop-blur-sm",
                        children: "Live Preview",
                      }),
                      r.jsxs("div", {
                        className:
                          "absolute bottom-2 right-2 rounded-md bg-slate-950/80 px-2 py-0.5 text-[10px] font-mono text-slate-400 border border-slate-800 backdrop-blur-sm",
                        children: [
                          c.toFixed(1),
                          " Hz • ",
                          (h * 100).toFixed(0),
                          "%",
                          e.backgroundType === "cross-oriented-grating"
                            ? ` • ${b}° (${k.name.split(" ")[0]})`
                            : " Noise",
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "flex items-center justify-between w-full mt-2 px-1",
                    children: [
                      r.jsx("span", {
                        className: "text-[10px] text-slate-400 font-mono",
                        children: "Test Axis:",
                      }),
                      r.jsx("div", {
                        className: "flex gap-1",
                        children: ["left", "right", "up", "down"].map((d) =>
                          r.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => N(d),
                              className: `px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${y === d ? "bg-cyan-600 text-white border-cyan-400 shadow-sm" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,
                              children:
                                d === "left"
                                  ? "← L"
                                  : d === "right"
                                    ? "→ R"
                                    : d === "up"
                                      ? "↑ U"
                                      : "↓ D",
                            },
                            d,
                          ),
                        ),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        }),
        r.jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-2 gap-6 items-start",
          children: [
            r.jsxs("div", {
              className:
                "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl h-fit",
              children: [
                r.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        r.jsx("div", {
                          className:
                            "flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950 text-purple-400 border border-purple-800/50",
                          children: r.jsx(On, { className: "h-5 w-5" }),
                        }),
                        r.jsxs("div", {
                          children: [
                            r.jsx("h3", {
                              className: "text-base font-bold text-white",
                              children: "Sequential Steps (N-Mode)",
                            }),
                            r.jsx("p", {
                              className: "text-xs text-slate-400",
                              children:
                                "Sequential movements presented per trial (1 to 20).",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-2xl border border-purple-500/50 shadow-inner",
                      children: [
                        r.jsx("span", {
                          className: "text-[11px] font-bold text-slate-400",
                          children: "N =",
                        }),
                        r.jsx("input", {
                          type: "number",
                          min: "1",
                          max: "20",
                          value: e.sequenceLength,
                          onChange: (d) => {
                            const u = Math.max(
                              1,
                              Math.min(20, parseInt(d.target.value, 10) || 1),
                            );
                            n({ sequenceLength: u });
                          },
                          className:
                            "w-12 bg-transparent text-center font-mono font-black text-white text-base focus:outline-none",
                        }),
                        r.jsx("span", {
                          className: "text-[10px] text-purple-400 font-bold",
                          children: "/ 20",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "space-y-1 pt-1",
                  children: [
                    r.jsx("input", {
                      type: "range",
                      min: "1",
                      max: "20",
                      value: e.sequenceLength,
                      onChange: (d) =>
                        n({ sequenceLength: Number(d.target.value) }),
                      className: "w-full accent-purple-500 cursor-pointer",
                    }),
                    r.jsxs("div", {
                      className:
                        "flex justify-between text-[10px] text-slate-500 font-mono",
                      children: [
                        r.jsx("span", { children: "1 (Single)" }),
                        r.jsx("span", { children: "5" }),
                        r.jsx("span", { children: "10" }),
                        r.jsx("span", { children: "15" }),
                        r.jsx("span", { children: "20 (Max)" }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("p", {
                  className:
                    "text-[11px] text-slate-400 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 leading-relaxed",
                  children: [
                    e.sequenceLength === 1 &&
                      r.jsxs(r.Fragment, {
                        children: [
                          r.jsx("strong", { children: "Single Motion:" }),
                          " Standard motion direction discrimination test.",
                        ],
                      }),
                    e.sequenceLength === 2 &&
                      r.jsxs(r.Fragment, {
                        children: [
                          r.jsx("strong", { children: "2-Step Pair:" }),
                          " Sequential direction memory test.",
                        ],
                      }),
                    e.sequenceLength === 3 &&
                      r.jsxs(r.Fragment, {
                        children: [
                          r.jsx("strong", { children: "3-Step Triple:" }),
                          " Working memory temporal ordering challenge.",
                        ],
                      }),
                    e.sequenceLength >= 4 &&
                      r.jsxs(r.Fragment, {
                        children: [
                          r.jsxs("strong", {
                            children: [
                              e.sequenceLength,
                              "-Step Extreme Sequence:",
                            ],
                          }),
                          " Memorize and enter ",
                          e.sequenceLength,
                          " motion directions sequentially.",
                        ],
                      }),
                  ],
                }),
                r.jsxs("div", {
                  className: "pt-3 border-t border-slate-800/80 space-y-2.5",
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center justify-between",
                      children: [
                        r.jsx("span", {
                          className: "text-xs font-bold text-slate-300",
                          children: "Motion Direction Axis",
                        }),
                        r.jsx("span", {
                          className:
                            "text-[10px] font-mono font-bold text-purple-400",
                          children:
                            e.directionMode === "4-direction"
                              ? "4 Cardinal Axes"
                              : "2 Horizontal Axes",
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className: "grid grid-cols-2 gap-2",
                      children: [
                        r.jsxs("button", {
                          type: "button",
                          onClick: () => n({ directionMode: "2-direction" }),
                          className: `p-2.5 rounded-xl border text-left transition-all ${(e.directionMode || "2-direction") === "2-direction" ? "border-purple-500 bg-purple-950/60 text-white ring-1 ring-purple-500/50 shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 font-bold text-xs",
                              children: [
                                r.jsx("span", { children: "← →" }),
                                r.jsx("span", { children: "2 Directions" }),
                              ],
                            }),
                            r.jsx("p", {
                              className:
                                "text-[10px] text-slate-400 mt-1 leading-tight",
                              children: "Horizontal axis (Left & Right).",
                            }),
                          ],
                        }),
                        r.jsxs("button", {
                          type: "button",
                          onClick: () =>
                            n({
                              directionMode: "4-direction",
                              apertureShape: "circular-gabor",
                            }),
                          className: `p-2.5 rounded-xl border text-left transition-all ${e.directionMode === "4-direction" ? "border-purple-500 bg-purple-950/60 text-white ring-1 ring-purple-500/50 shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                          children: [
                            r.jsxs("div", {
                              className: "flex items-center justify-between",
                              children: [
                                r.jsxs("div", {
                                  className:
                                    "flex items-center gap-1.5 font-bold text-xs",
                                  children: [
                                    r.jsx("span", { children: "← → ↑ ↓" }),
                                    r.jsx("span", { children: "4 Directions" }),
                                  ],
                                }),
                                r.jsx("span", {
                                  className:
                                    "text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-900 text-purple-300 border border-purple-700/50",
                                  children: "2D",
                                }),
                              ],
                            }),
                            r.jsx("p", {
                              className:
                                "text-[10px] text-slate-400 mt-1 leading-tight",
                              children:
                                "Cardinal axes (Left, Right, Up, Down).",
                            }),
                          ],
                        }),
                      ],
                    }),
                    e.directionMode === "4-direction" &&
                      r.jsxs("div", {
                        className:
                          "rounded-xl bg-amber-950/30 border border-amber-500/50 p-3 space-y-1.5 text-xs animate-fade-in shadow-inner",
                        children: [
                          r.jsxs("div", {
                            className:
                              "flex items-center gap-2 text-amber-300 font-bold",
                            children: [
                              r.jsx(hr, {
                                className:
                                  "h-4 w-4 text-amber-400 flex-shrink-0",
                              }),
                              r.jsx("span", {
                                children:
                                  "Psychophysical Advice: Background Orientation & Gabor Envelope",
                              }),
                            ],
                          }),
                          r.jsxs("p", {
                            className:
                              "text-[11px] text-amber-200/90 leading-relaxed",
                            children: [
                              "In 4-Direction mode, grating movements occur along both ",
                              r.jsx("strong", { children: "horizontal (←/→)" }),
                              " and ",
                              r.jsx("strong", { children: "vertical (↑/↓)" }),
                              " axes. If using the ",
                              r.jsx("em", { children: "Stationary Grating" }),
                              " background, ",
                              r.jsx("strong", {
                                children: "use an angled roving mode",
                              }),
                              " (such as ",
                              r.jsx("strong", {
                                children: "45° ⇄ 135° Oblique",
                              }),
                              " or ",
                              r.jsx("strong", {
                                children: "70° ⇄ 110° Moderate",
                              }),
                              ").",
                            ],
                          }),
                          r.jsxs("p", {
                            className:
                              "text-[11px] text-amber-200/80 leading-relaxed",
                            children: [
                              r.jsx("strong", { children: "Why?" }),
                              " A fixed 90° background grating has horizontal bars parallel/collinear with Up/Down motion, eliminating cross-orientation lateral inhibition. An angled roving background ensures symmetric, robust lateral inhibition across all 4 directions!",
                            ],
                          }),
                          r.jsxs("p", {
                            className:
                              "text-[11px] text-purple-300/90 leading-relaxed",
                            children: [
                              r.jsx("strong", {
                                children: "Circular Gabor Auto-Selected:",
                              }),
                              " The stimulus aperture has been automatically switched to an isotropic ",
                              r.jsx("strong", { children: "Circular Gabor" }),
                              " envelope to provide balanced spatial integration across all 4 directions without elongation bias.",
                            ],
                          }),
                          e.backgroundType === "cross-oriented-grating" &&
                            e.aoreMode === "90-fixed" &&
                            r.jsxs("div", {
                              className:
                                "pt-1.5 flex items-center justify-between gap-2 border-t border-amber-500/30",
                              children: [
                                r.jsx("span", {
                                  className:
                                    "text-[10px] text-amber-300 font-bold",
                                  children: "Currently using 90° Fixed:",
                                }),
                                r.jsx("button", {
                                  type: "button",
                                  onClick: () =>
                                    n({
                                      aoreMode: "oblique-alternating",
                                      aoreEnabled: !0,
                                    }),
                                  className:
                                    "px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-[11px] font-black hover:bg-amber-400 transition-all shadow cursor-pointer",
                                  children: "Switch to 45° ⇄ 135° Oblique",
                                }),
                              ],
                            }),
                        ],
                      }),
                  ],
                }),
              ],
            }),
            r.jsxs("div", {
              className:
                "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl h-fit",
              children: [
                r.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        r.jsx("div", {
                          className:
                            "flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-blue-400 border border-blue-800/50",
                          children: r.jsx(zr, { className: "h-5 w-5" }),
                        }),
                        r.jsxs("div", {
                          children: [
                            r.jsx("h3", {
                              className: "text-base font-bold text-white",
                              children: "Temporal Speed (Hz)",
                            }),
                            r.jsx("p", {
                              className: "text-xs text-slate-400",
                              children:
                                "Oscillation frequency of the drifting grating.",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-2xl border border-blue-500/50 shadow-inner",
                      children: [
                        r.jsx("input", {
                          type: "number",
                          min: "1.0",
                          max: "25.0",
                          step: "0.5",
                          value: c,
                          onChange: (d) => {
                            const u = Math.max(
                              1,
                              Math.min(25, parseFloat(d.target.value) || 6),
                            );
                            n({ customSpeedHz: u });
                          },
                          className:
                            "w-16 bg-transparent text-center font-mono font-black text-white text-base focus:outline-none",
                        }),
                        r.jsx("span", {
                          className: "text-[10px] text-blue-400 font-bold",
                          children: "Hz",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "space-y-1 pt-1",
                  children: [
                    r.jsx("input", {
                      type: "range",
                      min: "1.0",
                      max: "25.0",
                      step: "0.5",
                      value: c,
                      onChange: (d) =>
                        n({ customSpeedHz: Number(d.target.value) }),
                      className: "w-full accent-blue-500 cursor-pointer",
                    }),
                    r.jsxs("div", {
                      className:
                        "flex justify-between text-[10px] text-slate-500 font-mono",
                      children: [
                        r.jsx("span", { children: "1.0 Hz" }),
                        r.jsx("span", { children: "6.0 Hz (Theta)" }),
                        r.jsx("span", { children: "11.0 Hz (Alpha)" }),
                        r.jsx("span", { children: "16.0 Hz (Beta)" }),
                        r.jsx("span", { children: "25.0 Hz" }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "flex flex-wrap gap-1.5 pt-1",
                  children: [
                    [4, 6, 8.5, 11, 13.5, 16, 20].map((d) => {
                      const u = c === d;
                      return r.jsxs(
                        "button",
                        {
                          onClick: () => n({ customSpeedHz: d }),
                          className: `py-1 px-2.5 rounded-xl text-xs font-bold transition-all border ${u ? "border-blue-500 bg-blue-600 text-white shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-white"}`,
                          children: [d.toFixed(1), " Hz"],
                        },
                        d,
                      );
                    }),
                    e.customSpeedHz !== void 0 &&
                      r.jsx("button", {
                        onClick: () => n({ customSpeedHz: void 0 }),
                        className:
                          "py-1 px-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-300 border border-slate-800 hover:border-slate-700",
                        children: "Reset to Level Speed",
                      }),
                  ],
                }),
              ],
            }),
            r.jsxs("div", {
              className:
                "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl h-fit",
              children: [
                r.jsxs("div", {
                  className: "flex items-center justify-between",
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        r.jsx("div", {
                          className:
                            "flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/50",
                          children: r.jsx(Is, { className: "h-5 w-5" }),
                        }),
                        r.jsxs("div", {
                          children: [
                            r.jsx("h3", {
                              className: "text-base font-bold text-white",
                              children: "Background Noise %",
                            }),
                            r.jsx("p", {
                              className: "text-xs text-slate-400",
                              children:
                                "Luminance contrast of the background mask.",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-2xl border border-cyan-500/50 shadow-inner",
                      children: [
                        r.jsx("input", {
                          type: "number",
                          min: "0",
                          max: "40",
                          step: "1",
                          value: Math.round(h * 100),
                          onChange: (d) => {
                            const u =
                              Math.max(
                                0,
                                Math.min(40, parseInt(d.target.value, 10) || 0),
                              ) / 100;
                            n({ customNoiseContrast: u });
                          },
                          className:
                            "w-12 bg-transparent text-center font-mono font-black text-white text-base focus:outline-none",
                        }),
                        r.jsx("span", {
                          className: "text-[10px] text-cyan-400 font-bold",
                          children: "%",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "space-y-1 pt-1",
                  children: [
                    r.jsx("input", {
                      type: "range",
                      min: "0",
                      max: "0.40",
                      step: "0.01",
                      value: h,
                      onChange: (d) =>
                        n({ customNoiseContrast: Number(d.target.value) }),
                      className: "w-full accent-cyan-500 cursor-pointer",
                    }),
                    r.jsxs("div", {
                      className:
                        "flex justify-between text-[10px] text-slate-500 font-mono",
                      children: [
                        r.jsx("span", { children: "0% (Clean)" }),
                        r.jsx("span", { children: "8%" }),
                        r.jsx("span", { children: "15%" }),
                        r.jsx("span", { children: "25%" }),
                        r.jsx("span", { children: "40% (Heavy)" }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "flex flex-wrap gap-1.5 pt-1",
                  children: [
                    [0, 0.04, 0.08, 0.15, 0.25, 0.35].map((d) => {
                      const u = Math.abs(h - d) < 0.005;
                      return r.jsxs(
                        "button",
                        {
                          onClick: () => n({ customNoiseContrast: d }),
                          className: `py-1 px-2.5 rounded-xl text-xs font-bold transition-all border ${u ? "border-cyan-500 bg-cyan-600 text-white shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-white"}`,
                          children: [(d * 100).toFixed(0), "%"],
                        },
                        d,
                      );
                    }),
                    e.customNoiseContrast !== void 0 &&
                      r.jsx("button", {
                        onClick: () => n({ customNoiseContrast: void 0 }),
                        className:
                          "py-1 px-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-300 border border-slate-800 hover:border-slate-700",
                        children: "Reset to Level Noise",
                      }),
                  ],
                }),
              ],
            }),
            r.jsxs("div", {
              className:
                "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl h-fit",
              children: [
                r.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    r.jsx("div", {
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/50",
                      children: r.jsx(Sf, { className: "h-5 w-5" }),
                    }),
                    r.jsxs("div", {
                      children: [
                        r.jsx("h3", {
                          className: "text-base font-bold text-white",
                          children: "Flash Duration & Envelope",
                        }),
                        r.jsx("p", {
                          className: "text-xs text-slate-400",
                          children:
                            "Stimulus presentation timing and aperture mask.",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  children: [
                    r.jsxs("div", {
                      className: "flex justify-between text-xs mb-1.5",
                      children: [
                        r.jsx("span", {
                          className: "text-slate-300 font-semibold",
                          children: "Flash Display Duration",
                        }),
                        r.jsxs("span", {
                          className: "font-mono font-bold text-cyan-400",
                          children: [
                            e.stimulusDurationMs,
                            " ms ",
                            e.stimulusDurationMs >= 500
                              ? "(Default)"
                              : e.stimulusDurationMs <= 150
                                ? "⚡ (Fast)"
                                : "",
                          ],
                        }),
                      ],
                    }),
                    r.jsx("input", {
                      type: "range",
                      min: "150",
                      max: "500",
                      step: "25",
                      value: Math.min(500, Math.max(150, e.stimulusDurationMs)),
                      onChange: (d) =>
                        n({ stimulusDurationMs: Number(d.target.value) }),
                      className: "w-full accent-cyan-500 cursor-pointer",
                    }),
                    r.jsxs("div", {
                      className:
                        "flex justify-between text-[10px] text-slate-500 mt-1 font-mono",
                      children: [
                        r.jsx("span", { children: "150 ms (Fast)" }),
                        r.jsx("span", { children: "250 ms" }),
                        r.jsx("span", { children: "375 ms" }),
                        r.jsx("span", { children: "500 ms (Default)" }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className:
                    "pt-2 border-t border-slate-800/60 grid grid-cols-2 gap-3",
                  children: [
                    r.jsxs("div", {
                      children: [
                        r.jsx("span", {
                          className:
                            "text-slate-300 font-semibold text-xs block mb-1.5",
                          children: "Gabor Envelope",
                        }),
                        r.jsxs("div", {
                          className: "flex gap-1.5",
                          children: [
                            r.jsx("button", {
                              type: "button",
                              onClick: () =>
                                n({ apertureShape: "elliptical-gabor" }),
                              className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border ${e.apertureShape === "elliptical-gabor" || e.apertureShape === "gabor" ? "border-cyan-500 bg-cyan-600 text-white shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                              title:
                                "Elongated elliptical Gabor oriented along the motion axis",
                              children: "Elliptical",
                            }),
                            r.jsx("button", {
                              type: "button",
                              onClick: () =>
                                n({ apertureShape: "circular-gabor" }),
                              className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border ${e.apertureShape === "circular-gabor" || e.apertureShape === "circle" ? "border-cyan-500 bg-cyan-600 text-white shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                              title:
                                "Isotropic circular Gabor with smooth Gaussian fade (ideal for 4-direction)",
                              children: "Circular",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      children: [
                        r.jsxs("div", {
                          className: "flex justify-between text-xs mb-1.5",
                          children: [
                            r.jsx("span", {
                              className: "text-slate-300 font-semibold",
                              children: "Start Contrast",
                            }),
                            r.jsxs("span", {
                              className: "font-mono font-bold text-amber-400",
                              children: [
                                (e.initialContrast * 100).toFixed(0),
                                "%",
                              ],
                            }),
                          ],
                        }),
                        r.jsx("input", {
                          type: "range",
                          min: "0.01",
                          max: "0.20",
                          step: "0.01",
                          value: e.initialContrast,
                          onChange: (d) =>
                            n({ initialContrast: Number(d.target.value) }),
                          className: "w-full accent-amber-500 cursor-pointer",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            r.jsxs("div", {
              className:
                "md:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl h-fit",
              children: [
                r.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    r.jsx("div", {
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-amber-950 text-amber-400 border border-amber-800/50",
                      children: r.jsx(Os, { className: "h-5 w-5" }),
                    }),
                    r.jsxs("div", {
                      children: [
                        r.jsx("h3", {
                          className: "text-base font-bold text-white",
                          children: "Background Visual Structure",
                        }),
                        r.jsx("p", {
                          className: "text-xs text-slate-400",
                          children:
                            "Choose the visual mask pattern surrounding the stimulus.",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsx("div", {
                  className:
                    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-1",
                  children: z.map((d) => {
                    const u = e.backgroundType === d.type;
                    return r.jsxs(
                      "button",
                      {
                        onClick: () => n({ backgroundType: d.type }),
                        className: `flex flex-col text-left p-3 rounded-2xl transition-all border relative ${u ? (d.isSubdued ? "border-slate-500 bg-slate-800/80 text-white shadow-md ring-1 ring-slate-500/40" : "border-amber-500 bg-amber-950/50 text-white shadow-lg ring-1 ring-amber-500/50") : d.isSubdued ? "border-slate-800/60 bg-slate-950/40 text-slate-500 hover:border-slate-700 hover:text-slate-400 opacity-80 hover:opacity-100" : "border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,
                        children: [
                          r.jsxs("div", {
                            className:
                              "flex items-center justify-between gap-2",
                            children: [
                              r.jsxs("div", {
                                className:
                                  "flex items-center gap-2 font-bold text-xs",
                                children: [
                                  d.icon,
                                  r.jsx("span", {
                                    className:
                                      d.isSubdued && !u ? "text-slate-400" : "",
                                    children: d.title,
                                  }),
                                ],
                              }),
                              d.badge &&
                                r.jsx("span", {
                                  className:
                                    "text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-amber-400/90 border border-amber-500/20 whitespace-nowrap",
                                  children: d.badge,
                                }),
                            ],
                          }),
                          r.jsx("p", {
                            className: `text-[10px] mt-1.5 leading-snug ${(d.isSubdued, "text-slate-400")}`,
                            children: d.desc,
                          }),
                        ],
                      },
                      d.type,
                    );
                  }),
                }),
                e.backgroundType === "cross-oriented-grating" &&
                  r.jsxs("div", {
                    className:
                      "mt-4 rounded-2xl border border-purple-500/40 bg-purple-950/20 p-4 space-y-3.5 animate-fade-in shadow-inner",
                    children: [
                      r.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [
                          r.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              r.jsx("div", {
                                className:
                                  "flex h-7 w-7 items-center justify-center rounded-lg bg-purple-900/60 text-purple-300 border border-purple-700/50",
                                children: r.jsx(hr, {
                                  className: "h-3.5 w-3.5",
                                }),
                              }),
                              r.jsxs("div", {
                                children: [
                                  r.jsx("h4", {
                                    className:
                                      "text-xs font-bold text-white tracking-wide",
                                    children: "Orientation Roving Modes (AORE)",
                                  }),
                                  r.jsx("p", {
                                    className: "text-[10px] text-slate-400",
                                    children:
                                      "Roves background tilt between opposite symmetric orientations to prevent V1 notch-filtering.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          r.jsx("div", {
                            className:
                              "text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-900/50 text-purple-300 border border-purple-700/40",
                            children:
                              e.aoreMode === "90-fixed"
                                ? "90° Static"
                                : e.aoreMode === "moderate-alternating"
                                  ? "70° ⇄ 110° Alternating"
                                  : "45° ⇄ 135° Alternating",
                          }),
                        ],
                      }),
                      e.directionMode === "4-direction" &&
                        e.aoreMode === "90-fixed" &&
                        r.jsxs("div", {
                          className:
                            "rounded-xl bg-amber-950/40 border border-amber-500/50 p-3 text-xs text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-sm animate-fade-in",
                          children: [
                            r.jsxs("div", {
                              className: "flex items-center gap-2",
                              children: [
                                r.jsx(hr, {
                                  className:
                                    "h-4 w-4 text-amber-400 flex-shrink-0",
                                }),
                                r.jsxs("span", {
                                  children: [
                                    r.jsx("strong", {
                                      children: "4-Direction Mode Notice:",
                                    }),
                                    " 90° pure horizontal bars are collinear with Up/Down targets (eliminating lateral inhibition). We recommend switching to ",
                                    r.jsx("strong", {
                                      children: "45° ⇄ 135° Oblique",
                                    }),
                                    " or ",
                                    r.jsx("strong", {
                                      children: "70° ⇄ 110° Moderate",
                                    }),
                                    ".",
                                  ],
                                }),
                              ],
                            }),
                            r.jsx("button", {
                              type: "button",
                              onClick: () => {
                                (n({
                                  aoreMode: "oblique-alternating",
                                  aoreEnabled: !0,
                                }),
                                  v("first"));
                              },
                              className:
                                "px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 whitespace-nowrap shadow cursor-pointer transition-all self-end sm:self-auto",
                              children: "Switch to 45° ⇄ 135°",
                            }),
                          ],
                        }),
                      r.jsxs("div", {
                        className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
                        children: [
                          r.jsxs("button", {
                            type: "button",
                            onClick: () => {
                              (n({ aoreMode: "90-fixed", aoreEnabled: !0 }),
                                v("first"));
                            },
                            className: `flex flex-col text-left p-3 rounded-xl border transition-all ${e.aoreMode === "90-fixed" ? "border-emerald-500 bg-emerald-950/50 text-white shadow-lg ring-1 ring-emerald-500/50" : "border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,
                            children: [
                              r.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [
                                  r.jsx("span", {
                                    className:
                                      "text-sm font-black font-mono text-white",
                                    children: "90°",
                                  }),
                                  e.directionMode === "4-direction"
                                    ? r.jsx("span", {
                                        className:
                                          "text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800/60",
                                        children: "⚠️ Collinear in 4-Dir",
                                      })
                                    : r.jsx("span", {
                                        className:
                                          "text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800/60",
                                        children: "Baseline",
                                      }),
                                ],
                              }),
                              r.jsx("div", {
                                className:
                                  "text-xs font-bold text-slate-200 mt-1",
                                children: "Pure Horizontal",
                              }),
                              r.jsx("p", {
                                className:
                                  "text-[10px] text-slate-400 mt-1 leading-snug",
                                children:
                                  e.directionMode === "4-direction"
                                    ? "Static horizontal bars. Note: Collinear with Up/Down targets (loss of lateral inhibition)."
                                    : "Static horizontal bars without angular shifts.",
                              }),
                            ],
                          }),
                          r.jsxs("button", {
                            type: "button",
                            onClick: () => {
                              (n({
                                aoreMode: "moderate-alternating",
                                aoreEnabled: !0,
                              }),
                                v("first"));
                            },
                            className: `flex flex-col text-left p-3 rounded-xl border transition-all ${e.aoreMode === "moderate-alternating" ? "border-blue-500 bg-blue-950/50 text-white shadow-lg ring-1 ring-blue-500/50" : "border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,
                            children: [
                              r.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [
                                  r.jsx("span", {
                                    className:
                                      "text-sm font-black font-mono text-white",
                                    children: "70° ⇄ 110°",
                                  }),
                                  r.jsx("span", {
                                    className:
                                      "text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-800/60",
                                    children: "Easier Mode",
                                  }),
                                ],
                              }),
                              r.jsx("div", {
                                className:
                                  "text-xs font-bold text-slate-200 mt-1",
                                children: "Moderate Alternating",
                              }),
                              r.jsx("p", {
                                className:
                                  "text-[10px] text-slate-400 mt-1 leading-snug",
                                children:
                                  "Alternates opposite ±20° tilt each block (random start). Prevents collinear overlap in 4-Dir.",
                              }),
                            ],
                          }),
                          r.jsxs("button", {
                            type: "button",
                            onClick: () => {
                              (n({
                                aoreMode: "oblique-alternating",
                                aoreEnabled: !0,
                              }),
                                v("first"));
                            },
                            className: `flex flex-col text-left p-3 rounded-xl border transition-all ${(e.aoreMode || "oblique-alternating") === "oblique-alternating" ? "border-purple-500 bg-purple-950/50 text-white shadow-lg ring-1 ring-purple-500/50" : "border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,
                            children: [
                              r.jsxs("div", {
                                className: "flex items-center justify-between",
                                children: [
                                  r.jsx("span", {
                                    className:
                                      "text-sm font-black font-mono text-white",
                                    children: "45° ⇄ 135°",
                                  }),
                                  e.directionMode === "4-direction"
                                    ? r.jsx("span", {
                                        className:
                                          "text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-700/60",
                                        children: "★ Optimal for 4-Dir",
                                      })
                                    : r.jsx("span", {
                                        className:
                                          "text-[9px] font-bold px-1.5 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800/60",
                                        children: "Peak / Hard",
                                      }),
                                ],
                              }),
                              r.jsx("div", {
                                className:
                                  "text-xs font-bold text-slate-200 mt-1",
                                children: "Oblique Alternating",
                              }),
                              r.jsx("p", {
                                className:
                                  "text-[10px] text-slate-400 mt-1 leading-snug",
                                children:
                                  e.directionMode === "4-direction"
                                    ? "Alternates 45° & 135° diagonals each block. Symmetric 45° lateral inhibition for all 4 axes."
                                    : "Alternates 45° & 135° diagonals each block (random start).",
                              }),
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("div", {
                        className:
                          "flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-slate-950/80 px-3 py-2 border border-slate-800 text-[11px]",
                        children: [
                          r.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              r.jsx("span", {
                                className: "text-slate-400",
                                children: "Previewing Tilt:",
                              }),
                              r.jsxs("span", {
                                className:
                                  "font-mono font-bold text-white text-xs bg-slate-900 px-2 py-0.5 rounded border border-slate-700",
                                children: [b, "°"],
                              }),
                              r.jsx("span", {
                                className: "text-slate-400",
                                children:
                                  e.aoreMode === "90-fixed"
                                    ? "(Pure Horizontal)"
                                    : e.aoreMode === "moderate-alternating"
                                      ? "(70° / 110° Roving)"
                                      : "(45° / 135° Roving)",
                              }),
                            ],
                          }),
                          e.aoreMode !== "90-fixed" &&
                            r.jsxs("div", {
                              className: "flex items-center gap-1.5",
                              children: [
                                r.jsx("span", {
                                  className: "text-[10px] text-slate-400",
                                  children: "Flip Preview:",
                                }),
                                e.aoreMode === "moderate-alternating"
                                  ? r.jsxs(r.Fragment, {
                                      children: [
                                        r.jsx("button", {
                                          type: "button",
                                          onClick: () => v("first"),
                                          className: `px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${g === "first" ? "bg-blue-600 text-white border-blue-400" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,
                                          children: "70°",
                                        }),
                                        r.jsx("button", {
                                          type: "button",
                                          onClick: () => v("second"),
                                          className: `px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${g === "second" ? "bg-blue-600 text-white border-blue-400" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,
                                          children: "110°",
                                        }),
                                      ],
                                    })
                                  : r.jsxs(r.Fragment, {
                                      children: [
                                        r.jsx("button", {
                                          type: "button",
                                          onClick: () => v("first"),
                                          className: `px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${g === "first" ? "bg-purple-600 text-white border-purple-400" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,
                                          children: "45°",
                                        }),
                                        r.jsx("button", {
                                          type: "button",
                                          onClick: () => v("second"),
                                          className: `px-2 py-0.5 rounded text-[10px] font-bold border transition-all ${g === "second" ? "bg-purple-600 text-white border-purple-400" : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"}`,
                                          children: "135°",
                                        }),
                                      ],
                                    }),
                              ],
                            }),
                        ],
                      }),
                    ],
                  }),
              ],
            }),
            r.jsxs("div", {
              className:
                "md:col-span-2 rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl h-fit",
              children: [
                r.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    r.jsx("div", {
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/50",
                      children: r.jsx(za, { className: "h-5 w-5" }),
                    }),
                    r.jsxs("div", {
                      children: [
                        r.jsx("h3", {
                          className: "text-base font-bold text-white",
                          children: "Block Completion Rule & Volume",
                        }),
                        r.jsx("p", {
                          className: "text-xs text-slate-400",
                          children:
                            "Control whether blocks finish by exact trial count or by reversals.",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1",
                  children: [
                    r.jsxs("button", {
                      onClick: () => n({ completionRule: "fixed-trials" }),
                      className: `p-3 rounded-2xl text-left border transition-all ${e.completionRule === "fixed-trials" ? "border-emerald-500 bg-emerald-950/60 text-white ring-1 ring-emerald-500/50 shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                      children: [
                        r.jsx("span", {
                          className: "font-bold text-xs block text-emerald-400",
                          children: "⏱️ Exact Trial Count",
                        }),
                        r.jsxs("span", {
                          className:
                            "text-[10px] text-slate-400 block mt-0.5 leading-snug",
                          children: [
                            "Runs for exactly ",
                            e.maxTrialsPerCondition,
                            " trials. Reversals will never end the session early.",
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("button", {
                      onClick: () =>
                        n({ completionRule: "adaptive-reversals" }),
                      className: `p-3 rounded-2xl text-left border transition-all ${e.completionRule === "adaptive-reversals" ? "border-yellow-500 bg-yellow-950/60 text-white ring-1 ring-yellow-500/50 shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                      children: [
                        r.jsx("span", {
                          className: "font-bold text-xs block text-yellow-400",
                          children: "🎯 Adaptive Reversals",
                        }),
                        r.jsxs("span", {
                          className:
                            "text-[10px] text-slate-400 block mt-0.5 leading-snug",
                          children: [
                            "Finishes as soon as ",
                            e.minReversals,
                            " turning points are reached (trial count is safety cap).",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "space-y-1 pt-2 border-t border-slate-800/60",
                  children: [
                    r.jsxs("div", {
                      className: "flex justify-between text-xs mb-1.5",
                      children: [
                        r.jsx("span", {
                          className: "text-slate-300 font-semibold",
                          children:
                            e.completionRule === "fixed-trials"
                              ? "Exact Trials to Play"
                              : "Maximum Trials Cap",
                        }),
                        r.jsxs("span", {
                          className: "font-mono font-bold text-emerald-400",
                          children: [e.maxTrialsPerCondition, " trials"],
                        }),
                      ],
                    }),
                    r.jsx("input", {
                      type: "range",
                      min: "10",
                      max: "50",
                      step: "5",
                      value: e.maxTrialsPerCondition,
                      onChange: (d) =>
                        n({ maxTrialsPerCondition: Number(d.target.value) }),
                      className: "w-full accent-emerald-500 cursor-pointer",
                    }),
                    r.jsxs("div", {
                      className:
                        "flex justify-between text-[10px] text-slate-500 font-mono",
                      children: [
                        r.jsx("span", { children: "10 (Quick)" }),
                        r.jsx("span", { children: "20 (Standard)" }),
                        r.jsx("span", { children: "35" }),
                        r.jsx("span", { children: "50 (Deep)" }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "pt-2 border-t border-slate-800/60",
                  children: [
                    r.jsxs("div", {
                      className:
                        "flex justify-between items-center text-xs mb-1.5",
                      children: [
                        r.jsxs("div", {
                          children: [
                            r.jsx("span", {
                              className: "text-slate-300 font-semibold block",
                              children: "Precision Turning Points",
                            }),
                            r.jsx("span", {
                              className: "text-[10px] text-slate-500",
                              children:
                                "Direction changes before calculating score",
                            }),
                          ],
                        }),
                        r.jsxs("span", {
                          className:
                            "font-mono font-bold text-yellow-400 text-sm",
                          children: [e.minReversals, " turns"],
                        }),
                      ],
                    }),
                    r.jsx("div", {
                      className: "flex gap-2",
                      children: [3, 4, 5, 6, 8, 10].map((d) =>
                        r.jsx(
                          "button",
                          {
                            onClick: () => n({ minReversals: d }),
                            className: `flex-1 py-1.5 rounded-xl text-xs font-bold transition-all border ${e.minReversals === d ? "border-yellow-500 bg-yellow-600 text-white shadow-md" : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"}`,
                            children: d,
                          },
                          d,
                        ),
                      ),
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        r.jsxs("div", {
          className:
            "rounded-3xl border border-slate-800 bg-slate-900/60 p-6 space-y-4 shadow-xl",
          children: [
            r.jsxs("div", {
              className:
                "flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4",
              children: [
                r.jsxs("div", {
                  children: [
                    r.jsx("h3", {
                      className: "text-base font-bold text-white",
                      children: "Progression Level Base (1 – 20)",
                    }),
                    r.jsx("p", {
                      className: "text-xs text-slate-400",
                      children:
                        "Select which level's motion frequency and background profile to start from. Custom sliders above will override these defaults.",
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "text-xs text-slate-400",
                  children: [
                    "Selected Base: ",
                    r.jsxs("strong", {
                      className: "text-cyan-400 font-mono",
                      children: ["Level ", e.level],
                    }),
                    " • ",
                    o.speedName,
                  ],
                }),
              ],
            }),
            r.jsx("div", {
              className:
                "grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2",
              children: Xe.map((d) => {
                const u = d.level === e.level;
                return r.jsxs(
                  "button",
                  {
                    onClick: () => n({ level: d.level }),
                    className: `flex flex-col items-center justify-center rounded-xl p-2.5 text-xs font-bold transition-all border ${u ? "border-cyan-500 bg-cyan-600 text-white shadow-lg scale-105" : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-white"}`,
                    children: [
                      r.jsx("span", {
                        className: "font-mono text-sm",
                        children: d.level,
                      }),
                      r.jsxs("span", {
                        className: "text-[9px] opacity-75 font-normal",
                        children: [
                          (d.backgroundContrast * 100).toFixed(0),
                          "%",
                        ],
                      }),
                    ],
                  },
                  d.level,
                );
              }),
            }),
          ],
        }),
        r.jsxs("div", {
          className:
            "df-launchbar sticky bottom-6 z-30 rounded-3xl bg-slate-900/95 border border-cyan-600/40 p-4 shadow-2xl backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4",
          children: [
            r.jsxs("div", {
              className: "df-launchbar__info flex items-center gap-3 text-xs",
              children: [
                r.jsxs("div", {
                  className:
                    "flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-600 text-white font-black",
                  children: ["L", e.level],
                }),
                r.jsxs("div", {
                  children: [
                    r.jsxs("span", {
                      className: "font-bold text-white block",
                      children: [
                        "Level ",
                        e.level,
                        " • ",
                        e.sequenceLength,
                        "-Step • ",
                        e.stimulusDurationMs,
                        " ms • ",
                        c.toFixed(1),
                        " Hz",
                      ],
                    }),
                    r.jsxs("span", {
                      className: "text-[11px] text-slate-400",
                      children: [
                        "Noise: ",
                        (h * 100).toFixed(0),
                        "% (",
                        e.backgroundType.replace(/-/g, " "),
                        ") •",
                        " ",
                        e.completionRule === "fixed-trials"
                          ? `Fixed ${e.maxTrialsPerCondition} Trials`
                          : `${e.minReversals} Reversals`,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            r.jsxs("button", {
              onClick: () => s(e),
              className:
                "w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3.5 text-sm font-black text-white shadow-xl hover:from-cyan-500 hover:to-blue-500 active:scale-95 transition-all cursor-pointer",
              children: [
                r.jsx(cn, { className: "h-4 w-4 fill-white" }),
                r.jsx("span", { children: "Launch Custom Session" }),
                r.jsx(an, { className: "h-4 w-4" }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  rc = [
    {
      term: "Aperture (Envelope)",
      category: "Stimulus",
      shortDef:
        "The boundary mask through which the moving stimulus is viewed.",
      detail:
        "DorsalFlow provides two aperture shapes: an Elliptical Gabor patch (with soft, tapered Gaussian edges oriented along the motion vector) and an isotropic Circular Gabor (with radially symmetric Gaussian feathering that eliminates cardinal elongation bias).",
    },
    {
      term: "Area MT / V5",
      category: "Neuroscience",
      shortDef:
        "The primary motion-processing hub of the primate and human visual cortex.",
      detail:
        "Located in the middle temporal visual area (parietal pathway). MT neurons have large receptive fields and are tuned for directional velocity, motion integration, and motion segmentation across visual noise.",
    },
    {
      term: "Cross-Oriented Grating (90°)",
      category: "Stimulus",
      shortDef:
        "Static horizontal sinusoidal grating oriented orthogonal (90°) to the vertical test grating.",
      detail:
        "Eliminates spatial frequency collisions along the horizontal motion axis while driving V1 divisive cross-orientation suppression (COS). Features level-by-level spatial frequency and phase roving.",
    },
    {
      term: "Broadband (White) Noise",
      category: "Stimulus",
      shortDef:
        "Noise containing all spatial frequencies equally, like visual TV static.",
      detail:
        "Pixel luminance values fluctuate pseudo-randomly around mean gray (128). Used to measure external noise masking and calculate calculation efficiency (Pelli 1985; Lu & Dosher 1999).",
    },
    {
      term: "Contrast (Michelson)",
      category: "Psychophysics",
      shortDef:
        "The ratio of luminance modulation to the mean background brightness.",
      detail:
        "For periodic sinusoidal gratings, Michelson contrast is calculated as (L_max - L_min) / (L_max + L_min). At 5% contrast, stripes fluctuate subtly between 121 and 134 gray levels around 128.",
      formula: "C_{Michelson} = \\frac{L_{max} - L_{min}}{L_{max} + L_{min}}",
    },
    {
      term: "Contrast (RMS)",
      category: "Psychophysics",
      shortDef:
        "Root-Mean-Square contrast: the standard deviation of pixel luminance divided by mean luminance.",
      detail:
        'Used for complex or random textures like visual noise masks where clear sine peaks do not exist. Represents the effective physical energy or "volume" of the background static.',
      formula: "C_{RMS} = \\frac{\\sigma_L}{L_0}",
    },
    {
      term: "Contrast Sensitivity (CS)",
      category: "Psychophysics",
      shortDef: "The inverse of the contrast detection threshold.",
      detail:
        "Measures how delicately your visual system can perceive subtle patterns. A threshold of 1% (0.01) yields a contrast sensitivity of 100. Lower threshold = higher sensitivity.",
      formula: "CS = \\frac{1}{\\text{Threshold}}",
    },
    {
      term: "Contrast Threshold",
      category: "Psychophysics",
      shortDef:
        "The minimum contrast at which motion direction can be reliably discriminated.",
      detail:
        "In a 3-down / 1-up staircase, the threshold corresponds to the 79.4% correct detection probability point, calculated by averaging the reversal points (turning peaks and troughs).",
    },
    {
      term: "CPD (Cycles Per Degree)",
      category: "Stimulus",
      shortDef: "The fundamental unit of spatial frequency in vision science.",
      detail:
        "Indicates how many complete dark-and-light pairs of stripes fit into one degree of visual angle on your retina. 0.25 cpd = very broad/thick bars; 2.0 cpd = fine, dense bars.",
    },
    {
      term: "Cross-Orientation Suppression (COS)",
      category: "Neuroscience",
      shortDef:
        "Divisive cortical inhibition produced by patterns oriented orthogonal (90°) to the target.",
      detail:
        "When you view vertical moving bars against horizontal stationary bars, V1 horizontal detectors divisively suppress vertical detectors. Measuring COS evaluates cortical GABAergic inhibitory tone.",
    },
    {
      term: "Divisive Normalization",
      category: "Neuroscience",
      shortDef:
        "The canonical computation of the visual cortex (Carandini & Heeger model).",
      detail:
        "The response of an individual cortical neuron is divided by the pooled activity of its surrounding neighbors. Normalization prevents response saturation and enables gain control across broad contrast ranges.",
    },
    {
      term: 'Dorsal Stream ("Where / How" Pathway)',
      category: "Neuroscience",
      shortDef:
        "The visual processing highway flowing from V1 through V2/V3 to Area MT/V5 and parietal cortex.",
      detail:
        "Specialized for motion detection, spatial awareness, optical flow, and visual-motor coordination. Fed primarily by high-speed, high-contrast-sensitivity Magnocellular (M) retinal ganglion cells.",
    },
    {
      term: "Dynamic Flicker Noise",
      category: "Stimulus",
      shortDef:
        "Visual noise that regenerates on every screen refresh (flickering TV snow).",
      detail:
        "Unlike static noise, dynamic noise introduces strong temporal visual clutter. This forces your dorsal stream motion filters to integrate signals across time to separate coherent drift from random temporal flicker.",
    },
    {
      term: "Gabor Patch",
      category: "Stimulus",
      shortDef: "A sinusoidal grating multiplied by a Gaussian window.",
      detail:
        "The universal gold standard in visual psychophysics (Gabor 1946). Gabor patches achieve the theoretical minimum mathematical uncertainty simultaneously in space and spatial frequency, perfectly matching simple cell receptive fields in V1.",
    },
    {
      term: "ISI (Inter-Stimulus Interval)",
      category: "Stimulus",
      shortDef:
        "The brief rest duration between successive stimuli in a sequence.",
      detail:
        "During an N-step sequence, each movement flash is separated by an ISI (e.g. 250 ms) of neutral gray or background mask, resetting local motion energy before the next directional vector begins.",
    },
    {
      term: "Levitt 3-Down / 1-Up Staircase",
      category: "Algorithm",
      shortDef:
        "An adaptive psychophysical algorithm converging to the 79.4% correct psychometric point.",
      detail:
        "Developed by H. Levitt (1971). Contrast only steps down (harder) after 3 consecutive correct responses, but steps up (easier) after a single error. This guarantees asymptotic convergence to the threshold.",
    },
    {
      term: "Magnocellular (M) Pathway",
      category: "Neuroscience",
      shortDef:
        "The high-velocity, high-sensitivity neural channel of the primate visual system.",
      detail:
        "Originates from parasol retinal ganglion cells with thick axons and fast conduction velocities. Highly sensitive to low contrast and high temporal flicker, feeding directly into Area MT for motion perception.",
    },
    {
      term: "Mean Luminance (Mid-Gray 128)",
      category: "Psychophysics",
      shortDef:
        "The neutral baseline brightness held constant across the entire screen.",
      detail:
        "Held at 128 (out of 255) to provide equal dynamic range for bright peaks (+127) and dark troughs (-128). Mid-gray locks pupil diameter and retinal adaptation in a stable operating state throughout testing.",
    },
    {
      term: "Uniform Mid-Gray (0% Noise)",
      category: "Stimulus",
      shortDef:
        "Clean neutral gray background with zero noise texture or suppression.",
      detail:
        "The easiest stimulus condition. While holding mean luminance at 128 is physically necessary for contrast symmetry, a uniform gray background provides zero external masking and tests only internal neural noise. It is useful as a baseline calibration for beginners, but is not recommended for dorsal stream motion training, which requires external noise or cross-orientation suppression.",
    },
    {
      term: "N-Step Sequence (Working Memory Load)",
      category: "Algorithm",
      shortDef:
        "A multi-step perceptual sequence presenting N movements in a single trial.",
      detail:
        "Requires observers to perceive, hold, and recall sequential motion vectors (e.g. Left -> Right -> Left). Tests dorsal stream motion perception under parietal visual working memory load.",
    },
    {
      term: "Reversal Point (Turning Point)",
      category: "Algorithm",
      shortDef:
        "A trial where the staircase changes direction from decreasing to increasing (or vice versa).",
      detail:
        "Reversals represent peaks (errors after descending) and valleys (successes after ascending). Averaging the contrast levels of the last 4 to 6 reversals yields the definitive threshold estimate.",
    },
    {
      term: "Roving (Phase & Frequency)",
      category: "Psychophysics",
      shortDef:
        "Systematically jittering background parameters across trials to prevent cue memorization.",
      detail:
        "In psychophysics, roving shifts the spatial phase or frequency of background masks. This prevents observers from using local pixel luminance boundaries as an artificial visual cheat.",
    },
    {
      term: "Temporal Frequency (Hz)",
      category: "Stimulus",
      shortDef:
        "The speed of drift of the grating in cycles per second (Hertz).",
      detail:
        "Determines how rapidly dark and bright bars pass a point in space. Tested across five neural oscillation bands: Theta (6.0 Hz), Theta-Alpha (8.5 Hz), Alpha (11.0 Hz), High Alpha (13.5 Hz), and Beta-Gamma (16.0 Hz).",
    },
  ],
  Pf = () => {
    const [e, t] = T.useState("walkthrough"),
      [n, s] = T.useState(""),
      [l, a] = T.useState("All"),
      i = T.useMemo(
        () =>
          rc.filter((c) => {
            const h =
                c.term.toLowerCase().includes(n.toLowerCase()) ||
                c.shortDef.toLowerCase().includes(n.toLowerCase()) ||
                c.detail.toLowerCase().includes(n.toLowerCase()),
              g = l === "All" || c.category === l;
            return h && g;
          }),
        [n, l],
      ),
      o = [
        {
          id: "walkthrough",
          label: "Task Walkthrough",
          icon: r.jsx(hr, { className: "h-4 w-4" }),
        },
        {
          id: "neuroscience",
          label: "Psychophysics & Neuroscience",
          icon: r.jsx(tc, { className: "h-4 w-4" }),
        },
        {
          id: "staircase",
          label: "Adaptive Staircase & Scoring",
          icon: r.jsx(za, { className: "h-4 w-4" }),
        },
        {
          id: "glossary",
          label: "A–Z Terminology Glossary",
          icon: r.jsx(_a, { className: "h-4 w-4" }),
        },
      ];
    return r.jsxs("div", {
      className: "space-y-8 animate-fade-in text-slate-100 max-w-5xl mx-auto",
      children: [
        r.jsx("div", {
          className:
            "df-hero relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 p-6 sm:p-8 shadow-2xl backdrop-blur-md",
          children: r.jsxs("div", {
            className: "relative z-10 space-y-3",
            children: [
              r.jsxs("div", {
                className:
                  "inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20",
                children: [
                  r.jsx(_a, { className: "h-3.5 w-3.5" }),
                  r.jsx("span", { children: "Open-Science Reference & Guide" }),
                ],
              }),
              r.jsx("h2", {
                className:
                  "text-2xl sm:text-3xl font-black text-white tracking-tight",
                children: "Protocol Guide & Psychophysics Terminology",
              }),
              r.jsx("p", {
                className:
                  "text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed",
                children:
                  "Understand how DorsalFlow measures dorsal stream visual sensitivity, how the adaptive staircase algorithm converges on your detection threshold, and explore the mathematical and neuroscience principles governing visual perception.",
              }),
              r.jsx("div", {
                className: "pt-3 flex flex-wrap gap-2",
                children: o.map((c) =>
                  r.jsxs(
                    "button",
                    {
                      onClick: () => t(c.id),
                      className: `flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all border ${e === c.id ? "border-indigo-500 bg-indigo-600 text-white shadow-lg" : "border-slate-800 bg-slate-900/80 text-slate-400 hover:text-white hover:border-slate-700"}`,
                      children: [c.icon, r.jsx("span", { children: c.label })],
                    },
                    c.id,
                  ),
                ),
              }),
            ],
          }),
        }),
        e === "walkthrough" &&
          r.jsxs("div", {
            className: "space-y-6",
            children: [
              r.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-3 gap-4",
                children: [
                  r.jsxs("div", {
                    className:
                      "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-950 text-blue-400 font-black text-sm border border-blue-800/50",
                        children: "1",
                      }),
                      r.jsx("h3", {
                        className: "text-sm font-bold text-white",
                        children: "Fixation & Baseline",
                      }),
                      r.jsx("p", {
                        className: "text-xs text-slate-400 leading-relaxed",
                        children:
                          "Position yourself approximately an arm's length (~50–60 cm) from your display. Look at the center of the screen. Keep your eyes steady without tracking individual background noise grains.",
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-950 text-cyan-400 font-black text-sm border border-cyan-800/50",
                        children: "2",
                      }),
                      r.jsx("h3", {
                        className: "text-sm font-bold text-white",
                        children: "Visual Presentation",
                      }),
                      r.jsxs("p", {
                        className: "text-xs text-slate-400 leading-relaxed",
                        children: [
                          "A moving striped patch (Elliptical or Circular Gabor) appears briefly (default 500 ms or down to 150 ms) drifting ",
                          r.jsx("strong", { children: "LEFT" }),
                          " or ",
                          r.jsx("strong", { children: "RIGHT" }),
                          " immersed in the background visual structure.",
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-9 w-9 items-center justify-center rounded-xl bg-purple-950 text-purple-400 font-black text-sm border border-purple-800/50",
                        children: "3",
                      }),
                      r.jsx("h3", {
                        className: "text-sm font-bold text-white",
                        children: "Input Response",
                      }),
                      r.jsxs("p", {
                        className: "text-xs text-slate-400 leading-relaxed",
                        children: [
                          "Respond with the direction of motion. In ",
                          r.jsx("strong", { children: "N-step mode" }),
                          ", observe all sequential flashes first, then enter the movements in order.",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("h3", {
                    className:
                      "text-base font-bold text-white flex items-center gap-2",
                    children: [
                      r.jsx(hr, { className: "h-5 w-5 text-indigo-400" }),
                      r.jsx("span", { children: "Input Controls & Shortcuts" }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-1",
                    children: [
                      r.jsxs("div", {
                        className:
                          "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                        children: [
                          r.jsx("div", {
                            className:
                              "text-xs font-mono font-bold text-cyan-400",
                            children: "Arrow Keys",
                          }),
                          r.jsxs("div", {
                            className: "text-[11px] text-slate-300",
                            children: [
                              "Press ",
                              r.jsx("kbd", {
                                className:
                                  "px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-white",
                                children: "←",
                              }),
                              " for Left or ",
                              r.jsx("kbd", {
                                className:
                                  "px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-white",
                                children: "→",
                              }),
                              " for Right.",
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("div", {
                        className:
                          "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                        children: [
                          r.jsx("div", {
                            className:
                              "text-xs font-mono font-bold text-indigo-400",
                            children: "Gaming Keys (A / D)",
                          }),
                          r.jsxs("div", {
                            className: "text-[11px] text-slate-300",
                            children: [
                              "Press ",
                              r.jsx("kbd", {
                                className:
                                  "px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-white",
                                children: "A",
                              }),
                              " for Left or ",
                              r.jsx("kbd", {
                                className:
                                  "px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-white",
                                children: "D",
                              }),
                              " for Right.",
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("div", {
                        className:
                          "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                        children: [
                          r.jsx("div", {
                            className:
                              "text-xs font-mono font-bold text-purple-400",
                            children: "N-Mode Sequence Input",
                          }),
                          r.jsxs("div", {
                            className: "text-[11px] text-slate-300",
                            children: [
                              "In N ≥ 2 mode, enter sequence directions. Press ",
                              r.jsx("kbd", {
                                className:
                                  "px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-white",
                                children: "Backspace",
                              }),
                              " or ",
                              r.jsx("kbd", {
                                className:
                                  "px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 font-mono text-white",
                                children: "U",
                              }),
                              " to undo.",
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("div", {
                        className:
                          "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                        children: [
                          r.jsx("div", {
                            className:
                              "text-xs font-mono font-bold text-emerald-400",
                            children: "On-Screen Buttons",
                          }),
                          r.jsx("div", {
                            className: "text-[11px] text-slate-300",
                            children:
                              "Large touch-friendly buttons are available on touchscreens and tablets.",
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950 text-purple-400 border border-purple-800/50",
                        children: r.jsx(On, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children: "How Sequential Steps (N-Mode) Work",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Coupling early sensory motion discrimination with parietal visual working memory.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsxs("p", {
                        children: [
                          "In ",
                          r.jsx("strong", { children: "Standard Mode (N=1)" }),
                          ", you judge a single movement. The staircase adjusts contrast immediately after each response.",
                        ],
                      }),
                      r.jsxs("p", {
                        children: [
                          "In ",
                          r.jsx("strong", {
                            children: "Sequential Mode (N=2 to 20)",
                          }),
                          ", each trial presents a rapid series of directional movements separated by brief intervals (Inter-Stimulus Interval, ISI):",
                        ],
                      }),
                      r.jsxs("div", {
                        className:
                          "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-cyan-300 flex flex-wrap items-center justify-center gap-2",
                        children: [
                          r.jsx("span", {
                            className:
                              "px-2 py-1 rounded bg-slate-900 border border-slate-800 text-white",
                            children: "[Step 1: ← (500ms)]",
                          }),
                          r.jsx("span", {
                            className: "text-slate-500",
                            children: "→ (ISI 250ms) →",
                          }),
                          r.jsx("span", {
                            className:
                              "px-2 py-1 rounded bg-slate-900 border border-slate-800 text-white",
                            children: "[Step 2: → (500ms)]",
                          }),
                          r.jsx("span", {
                            className: "text-slate-500",
                            children: "→ (ISI 250ms) →",
                          }),
                          r.jsx("span", {
                            className:
                              "px-2 py-1 rounded bg-slate-900 border border-slate-800 text-white",
                            children: "[Step 3: ← (500ms)]",
                          }),
                        ],
                      }),
                      r.jsxs("p", {
                        children: [
                          "Once all flashes complete, the response tracker activates: ",
                          r.jsx("span", {
                            className: "font-mono text-purple-300 font-bold",
                            children: "[←] [→] [?]",
                          }),
                          ". If you reproduce the entire trajectory accurately, the staircase advances to a fainter contrast. A single mistake triggers the adaptive recovery rule.",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        e === "neuroscience" &&
          r.jsxs("div", {
            className: "space-y-6",
            children: [
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-blue-400 border border-blue-800/50",
                        children: r.jsx(tc, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children:
                              "The Dorsal Visual Stream (M-Pathway → V1 → MT/V5)",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Why motion discrimination specifically isolates dorsal cortical integrity.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsx("p", {
                        children:
                          "Visual information leaves the retina along two primary anatomical highways:",
                      }),
                      r.jsxs("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",
                        children: [
                          r.jsxs("div", {
                            className:
                              "p-4 rounded-2xl bg-blue-950/40 border border-blue-800/40 space-y-1.5",
                            children: [
                              r.jsxs("div", {
                                className:
                                  "font-bold text-sm text-blue-400 flex items-center gap-2",
                                children: [
                                  r.jsx(zr, { className: "h-4 w-4" }),
                                  r.jsx("span", {
                                    children: 'Dorsal Stream ("Where / How")',
                                  }),
                                ],
                              }),
                              r.jsxs("p", {
                                className:
                                  "text-[11px] text-slate-300 leading-snug",
                                children: [
                                  "Fed by ",
                                  r.jsx("strong", {
                                    children: "Magnocellular (M) neurons",
                                  }),
                                  " with thick, rapidly-conducting axons. Highly sensitive to low contrast, rapid temporal flicker, and directional motion. Projects through Primary Visual Cortex (V1) to ",
                                  r.jsx("strong", { children: "Area MT / V5" }),
                                  " and parietal cortex.",
                                ],
                              }),
                            ],
                          }),
                          r.jsxs("div", {
                            className:
                              "p-4 rounded-2xl bg-purple-950/40 border border-purple-800/40 space-y-1.5",
                            children: [
                              r.jsxs("div", {
                                className:
                                  "font-bold text-sm text-purple-400 flex items-center gap-2",
                                children: [
                                  r.jsx(In, { className: "h-4 w-4" }),
                                  r.jsx("span", {
                                    children: 'Ventral Stream ("What")',
                                  }),
                                ],
                              }),
                              r.jsxs("p", {
                                className:
                                  "text-[11px] text-slate-300 leading-snug",
                                children: [
                                  "Fed by ",
                                  r.jsx("strong", {
                                    children: "Parvocellular (P) neurons",
                                  }),
                                  ". Slower conduction velocity, high spatial resolution, sensitive to fine static details and chromatic color. Projects to temporal cortex for object identification and facial recognition.",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("p", {
                        children: [
                          "DorsalFlow uses brief stimulus durations, rapid temporal drift (6–16 Hz), and low contrast thresholds to specifically engage and isolate the ",
                          r.jsx("strong", {
                            children: "Magnocellular-Dorsal pathway",
                          }),
                          ".",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/50",
                        children: r.jsx(In, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children: "Why Mid-Gray (L₀ = 128) Is Fundamental",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Zero-mean contrast modulation and stable retinal adaptation.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsx("p", {
                        children:
                          "A visual grating is a mathematical sine wave: half of each cycle is brighter than the background, and the other half is darker:",
                      }),
                      r.jsx("div", {
                        className:
                          "p-3 rounded-xl bg-slate-950 font-mono text-center text-xs text-emerald-400 border border-slate-800",
                        children: "L(x) = L₀ × [1 + C × sin(2πfx + φ)]",
                      }),
                      r.jsxs("ul", {
                        className:
                          "list-disc list-inside space-y-1 text-slate-400",
                        children: [
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Symmetrical Headroom:",
                              }),
                              " On an 8-bit display (0–255), setting mean gray to L₀ = 128 allows bright crests to reach up to +127 and dark troughs to dive down to -128 without non-linear clipping.",
                            ],
                          }),
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Zero Retinal Adaptation Transients:",
                              }),
                              " Holding average screen luminance steady locks your pupil diameter and photoreceptor bleached states, measuring pure cortical sensitivity without optical interference.",
                            ],
                          }),
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Retinal ON/OFF Balance:",
                              }),
                              " Stimulates ON-center and OFF-center retinal ganglion cells with equal physiological symmetry.",
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("div", {
                        className:
                          "rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-1.5 mt-3",
                        children: [
                          r.jsxs("div", {
                            className:
                              "flex items-center gap-2 text-xs font-bold text-amber-400",
                            children: [
                              r.jsx(vf, { className: "h-4 w-4 shrink-0" }),
                              r.jsx("span", {
                                children:
                                  "Uniform Mid-Gray (0% Noise): Baseline Only — Not Recommended for Training",
                              }),
                            ],
                          }),
                          r.jsxs("p", {
                            className:
                              "text-[11px] text-slate-300 leading-relaxed",
                            children: [
                              "While maintaining mean luminance at L₀ = 128 is physically necessary to preserve dynamic range and pupil stability, running tests on a ",
                              r.jsx("strong", {
                                children:
                                  "solid uniform mid-gray background (0% external noise)",
                              }),
                              " is the easiest possible condition. It tests only internal neural noise limit and absolute contrast sensitivity. Dorsal stream motion filtering and Area MT calculation efficiency are only challenged and strengthened when visual motion must be extracted from ",
                              r.jsx("strong", {
                                children:
                                  "external visual noise (broadband or dynamic flicker)",
                              }),
                              " or processed under ",
                              r.jsx("strong", {
                                children:
                                  "divisive cross-orientation suppression",
                              }),
                              ". Uniform gray is provided strictly as a beginner baseline or calibration reference; it is not recommended for active visual training.",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-950 text-yellow-400 border border-yellow-800/50",
                        children: r.jsx(Os, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children:
                              "The Equivalent Noise Paradigm (Pelli 1985; Lu & Dosher 1999)",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Separating internal neural noise from external noise calculation efficiency.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsx("p", {
                        children:
                          "Why does DorsalFlow test across background noise levels (0%, 4%, 8%, 15%, 25%)?",
                      }),
                      r.jsx("p", {
                        children:
                          "In visual psychophysics, an observer's ability to detect a signal is governed by two independent bottlenecks:",
                      }),
                      r.jsxs("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",
                        children: [
                          r.jsxs("div", {
                            className:
                              "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                            children: [
                              r.jsx("div", {
                                className: "font-bold text-xs text-yellow-400",
                                children: "1. Internal Neural Noise (N_int)",
                              }),
                              r.jsxs("div", {
                                className: "text-[11px] text-slate-300",
                                children: [
                                  "Spontaneous firing fluctuations and synaptic stochasticity in your retina and V1. Measured at ",
                                  r.jsx("strong", {
                                    children: "0% to 4% background noise",
                                  }),
                                  ".",
                                ],
                              }),
                            ],
                          }),
                          r.jsxs("div", {
                            className:
                              "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                            children: [
                              r.jsx("div", {
                                className: "font-bold text-xs text-cyan-400",
                                children:
                                  "2. Calculation Efficiency (Filter Quality)",
                              }),
                              r.jsxs("div", {
                                className: "text-[11px] text-slate-300",
                                children: [
                                  "How cleanly Area MT/V5 can filter out high visual clutter and integrate directional signal. Measured at ",
                                  r.jsx("strong", {
                                    children: "15% to 25% background noise",
                                  }),
                                  ".",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950 text-purple-400 border border-purple-800/50",
                        children: r.jsx(On, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children:
                              "Cross-Orientation Suppression (90° Grating) & Roving",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Orthogonal divisive normalization without multi-frequency motion collisions.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsxs("p", {
                        children: [
                          "When you select the ",
                          r.jsx("strong", {
                            children: "Static Cross-Oriented (90°) Grating",
                          }),
                          ":",
                        ],
                      }),
                      r.jsxs("ul", {
                        className:
                          "list-disc list-inside space-y-1 text-slate-400",
                        children: [
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Zero Frequency Along Motion:",
                              }),
                              " The test grating drifts horizontally along X. The background bars vary strictly along Y. Along the X axis, background spatial frequency is zero, preventing moiré beats or phase locking.",
                            ],
                          }),
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Cortical Inhibition:",
                              }),
                              " In V1, neurons tuned to horizontal bars divisively inhibit vertical motion-tuned cells (canonical normalization), evaluating cortical GABAergic inhibitory tone.",
                            ],
                          }),
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Phase & Frequency Roving:",
                              }),
                              " Background bars shift their vertical phase and spatial frequency level-by-level, preventing observers from using a local edge as an artificial visual reference.",
                            ],
                          }),
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children:
                                  "Adaptive Orientation Roving Engine (AORE):",
                              }),
                              " Shifts the background angular tilt across blocks into strictly non-decreasing difficulty tiers (Cardinal Anchor 90° ➔ Transition Zone 60°–75°/105°–120° ➔ Optimal Oblique Zone 35°–55°/125°–145°). Permanently bans angles within ±30° of vertical (< 35° and > 145°) to prevent collinear receptive field bleed and crowding.",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        e === "staircase" &&
          r.jsxs("div", {
            className: "space-y-6",
            children: [
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-blue-400 border border-blue-800/50",
                        children: r.jsx(za, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children:
                              "The Levitt (1971) 3-Down / 1-Up Adaptive Staircase",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Mathematical convergence to the 79.4% psychometric threshold.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsx("p", {
                        children:
                          "Why not test contrast randomly? An adaptive staircase concentrates all testing trials right around your perceptual detection boundary.",
                      }),
                      r.jsxs("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",
                        children: [
                          r.jsxs("div", {
                            className:
                              "p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                            children: [
                              r.jsxs("div", {
                                className:
                                  "font-bold text-xs text-cyan-400 flex items-center gap-2",
                                children: [
                                  r.jsx(Ei, { className: "h-4 w-4" }),
                                  r.jsx("span", {
                                    children: "Phase 1: Rapid Initial Descent",
                                  }),
                                ],
                              }),
                              r.jsx("p", {
                                className: "text-[11px] text-slate-300",
                                children:
                                  "Starts at baseline (5% contrast). For every correct response, contrast drops by a fast factor of ×1.35. This plunges you into threshold territory within just 3–5 trials without wasting time.",
                              }),
                            ],
                          }),
                          r.jsxs("div", {
                            className:
                              "p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                            children: [
                              r.jsxs("div", {
                                className:
                                  "font-bold text-xs text-yellow-400 flex items-center gap-2",
                                children: [
                                  r.jsx($n, { className: "h-4 w-4" }),
                                  r.jsx("span", {
                                    children:
                                      "Phase 2: Fine 3-Down / 1-Up Tracking",
                                  }),
                                ],
                              }),
                              r.jsxs("p", {
                                className: "text-[11px] text-slate-300",
                                children: [
                                  "Triggered by the first error. To step down (harder), you must get ",
                                  r.jsx("strong", {
                                    children: "3 consecutive correct answers",
                                  }),
                                  " (streak dots ● ● ●). A ",
                                  r.jsx("strong", { children: "single error" }),
                                  " steps contrast up (easier) by ×1.22.",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      r.jsx("div", {
                        className:
                          "p-3 rounded-xl bg-slate-950 font-mono text-center text-xs text-blue-400 border border-slate-800",
                        children:
                          "Convergence Point: p³ = 0.50 ⟹ p = 0.7937 (79.4% accuracy threshold)",
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-amber-950 text-amber-400 border border-amber-800/50",
                        children: r.jsx($n, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children: "What Are Reversals (Turning Points)?",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "How the final threshold is calculated from staircase peaks and valleys.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: [
                      r.jsxs("p", {
                        children: [
                          "A ",
                          r.jsx("strong", { children: "reversal" }),
                          " occurs whenever the direction of contrast adjustment changes:",
                        ],
                      }),
                      r.jsxs("ul", {
                        className:
                          "list-disc list-inside space-y-1 text-slate-400",
                        children: [
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Peak Reversal:",
                              }),
                              " Contrast was descending (getting fainter), and an error forced it to step back up.",
                            ],
                          }),
                          r.jsxs("li", {
                            children: [
                              r.jsx("strong", {
                                className: "text-slate-200",
                                children: "Valley Reversal:",
                              }),
                              " Contrast was ascending (getting easier), and 3 correct answers turned it back down.",
                            ],
                          }),
                        ],
                      }),
                      r.jsxs("p", {
                        children: [
                          "As trials proceed, the contrast oscillates tightly around your true perceptual limit. At block completion, the engine discards the initial descent and averages the contrast of the ",
                          r.jsx("strong", {
                            children: "last 4 to 6 reversal points",
                          }),
                          ".",
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/50",
                        children: r.jsx(Lu, { className: "h-5 w-5" }),
                      }),
                      r.jsxs("div", {
                        children: [
                          r.jsx("h3", {
                            className: "text-base font-bold text-white",
                            children:
                              "Contrast Sensitivity & Block Completion Rules",
                          }),
                          r.jsx("p", {
                            className: "text-xs text-slate-400",
                            children:
                              "Interpreting your scores and selecting training volume.",
                          }),
                        ],
                      }),
                    ],
                  }),
                  r.jsx("div", {
                    className:
                      "space-y-3 text-xs text-slate-300 leading-relaxed",
                    children: r.jsxs("div", {
                      className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",
                      children: [
                        r.jsxs("div", {
                          className:
                            "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                          children: [
                            r.jsx("div", {
                              className: "font-bold text-xs text-emerald-400",
                              children: "Contrast Sensitivity (CS)",
                            }),
                            r.jsxs("div", {
                              className: "text-[11px] text-slate-300",
                              children: [
                                "Calculated as ",
                                r.jsx("code", {
                                  className: "text-emerald-300 font-mono",
                                  children: "1 / Threshold",
                                }),
                                ".",
                                r.jsx("br", {}),
                                "• Threshold = 0.05 (5%) ⟹ CS = 20",
                                r.jsx("br", {}),
                                "• Threshold = 0.01 (1%) ⟹ CS = 100",
                                r.jsx("br", {}),
                                "• Threshold = 0.005 (0.5%) ⟹ CS = 200",
                              ],
                            }),
                          ],
                        }),
                        r.jsxs("div", {
                          className:
                            "p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1",
                          children: [
                            r.jsx("div", {
                              className: "font-bold text-xs text-cyan-400",
                              children: "Block Completion Rules",
                            }),
                            r.jsxs("div", {
                              className: "text-[11px] text-slate-300",
                              children: [
                                "• ",
                                r.jsx("strong", {
                                  children: "Exact Trial Count:",
                                }),
                                " Guarantees the block runs for exactly N trials (e.g. 20, 30). Reversals will never end early.",
                                r.jsx("br", {}),
                                "• ",
                                r.jsx("strong", {
                                  children: "Adaptive Reversals:",
                                }),
                                " Ends as soon as target turning points (e.g. 5) are reached.",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        e === "glossary" &&
          r.jsxs("div", {
            className: "space-y-6",
            children: [
              r.jsxs("div", {
                className:
                  "rounded-3xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 shadow-xl",
                children: [
                  r.jsxs("div", {
                    className:
                      "flex flex-col sm:flex-row gap-3 items-center justify-between",
                    children: [
                      r.jsxs("div", {
                        className: "relative w-full sm:w-80",
                        children: [
                          r.jsx(Nf, {
                            className:
                              "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400",
                          }),
                          r.jsx("input", {
                            type: "text",
                            placeholder:
                              "Search terms, formulas, or concepts...",
                            value: n,
                            onChange: (c) => s(c.target.value),
                            className:
                              "w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all",
                          }),
                        ],
                      }),
                      r.jsx("div", {
                        className: "flex flex-wrap gap-1.5 w-full sm:w-auto",
                        children: [
                          "All",
                          "Neuroscience",
                          "Psychophysics",
                          "Stimulus",
                          "Algorithm",
                        ].map((c) =>
                          r.jsx(
                            "button",
                            {
                              onClick: () => a(c),
                              className: `px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${l === c ? "border-indigo-500 bg-indigo-600 text-white shadow-sm" : "border-slate-800 bg-slate-950 text-slate-400 hover:text-white"}`,
                              children: c,
                            },
                            c,
                          ),
                        ),
                      }),
                    ],
                  }),
                  r.jsxs("div", {
                    className: "text-[11px] text-slate-500 font-mono",
                    children: [
                      "Showing ",
                      i.length,
                      " of ",
                      rc.length,
                      " terms",
                    ],
                  }),
                ],
              }),
              r.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                children: i.map((c) =>
                  r.jsxs(
                    "div",
                    {
                      className:
                        "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2.5 shadow-lg hover:border-indigo-500/40 transition-all",
                      children: [
                        r.jsxs("div", {
                          className: "flex items-start justify-between gap-2",
                          children: [
                            r.jsx("h4", {
                              className:
                                "text-sm font-bold text-white tracking-tight",
                              children: c.term,
                            }),
                            r.jsx("span", {
                              className: `text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold border ${c.category === "Neuroscience" ? "bg-blue-950/80 text-blue-400 border-blue-800/60" : c.category === "Psychophysics" ? "bg-emerald-950/80 text-emerald-400 border-emerald-800/60" : c.category === "Stimulus" ? "bg-purple-950/80 text-purple-400 border-purple-800/60" : "bg-yellow-950/80 text-yellow-400 border-yellow-800/60"}`,
                              children: c.category,
                            }),
                          ],
                        }),
                        r.jsx("p", {
                          className: "text-xs font-semibold text-slate-300",
                          children: c.shortDef,
                        }),
                        r.jsx("p", {
                          className:
                            "text-[11px] text-slate-400 leading-relaxed",
                          children: c.detail,
                        }),
                        c.formula &&
                          r.jsx("div", {
                            className: "pt-1",
                            children: r.jsx("div", {
                              className:
                                "inline-block px-3 py-1 rounded-lg bg-slate-950 font-mono text-[11px] text-cyan-300 border border-slate-800",
                              children: c.formula,
                            }),
                          }),
                      ],
                    },
                    c.term,
                  ),
                ),
              }),
              i.length === 0 &&
                r.jsxs("div", {
                  className: "text-center py-12 text-slate-500 text-xs",
                  children: [
                    'No matching terms found for "',
                    n,
                    '". Try a different keyword.',
                  ],
                }),
            ],
          }),
      ],
    });
  },
  _f = ({
    sessions: e,
    onDeleteSession: t,
    onClearSessions: n,
    onStartSession: s,
    onNavigateTab: l,
  }) => {
    const [a, i] = T.useState("all"),
      [o, c] = T.useState(null),
      [h, g] = T.useState(!1),
      [v, y] = T.useState(null),
      N = T.useMemo(
        () => (a === "all" ? e : e.filter((x) => x.mode === a)),
        [e, a],
      ),
      b = T.useMemo(() => {
        if (e.length === 0)
          return {
            totalSessions: 0,
            totalTrials: 0,
            peakCS: 0,
            lowestThresholdPct: 0,
            highestLevelCleared: 0,
            mean2CpdCS: 0,
            allTimeMeanCSByFreq: { 0.25: 0, 0.5: 0, 1: 0, 2: 0 },
            latestSession: null,
          };
        let x = 0,
          w = 0,
          S = 1,
          j = 0;
        const C = {
          0.25: { sum: 0, count: 0 },
          0.5: { sum: 0, count: 0 },
          1: { sum: 0, count: 0 },
          2: { sum: 0, count: 0 },
        };
        N.forEach((Z) => {
          (Z.passedLevel && Z.complexityLevel > j && (j = Z.complexityLevel),
            Z.results.forEach((W) => {
              ((x += W.trialsCount || 0),
                W.contrastSensitivity > w && (w = W.contrastSensitivity),
                W.contrastThreshold > 0 &&
                  W.contrastThreshold < S &&
                  (S = W.contrastThreshold));
              const K = W.testSpatialFreqCpd;
              C[K] && ((C[K].sum += W.contrastSensitivity), (C[K].count += 1));
            }));
        });
        const X = {
            0.25: C[0.25].count ? C[0.25].sum / C[0.25].count : 0,
            0.5: C[0.5].count ? C[0.5].sum / C[0.5].count : 0,
            1: C[1].count ? C[1].sum / C[1].count : 0,
            2: C[2].count ? C[2].sum / C[2].count : 0,
          },
          D = N.length > 0 ? N[N.length - 1] : null;
        return {
          totalSessions: N.length,
          totalTrials: x,
          peakCS: w,
          lowestThresholdPct: S < 1 ? S * 100 : 0,
          highestLevelCleared: j,
          mean2CpdCS: X[2] || 0,
          allTimeMeanCSByFreq: X,
          latestSession: D,
        };
      }, [e, N]),
      k = T.useMemo(() => {
        const x = {
          "Low Noise (4%)": { sumCS: 0, count: 0 },
          "Medium Noise (8%)": { sumCS: 0, count: 0 },
          "High Noise (15%)": { sumCS: 0, count: 0 },
          "Heavy Noise (25%)": { sumCS: 0, count: 0 },
        };
        return (
          e.forEach((w) => {
            w.results.forEach((S) => {
              const j = (S.noiseGrainName || "").toLowerCase();
              let C = "Medium Noise (8%)";
              (j.includes("4%") || j.includes("fine")
                ? (C = "Low Noise (4%)")
                : j.includes("8%") || j.includes("medium")
                  ? (C = "Medium Noise (8%)")
                  : j.includes("15%") || j.includes("coarse")
                    ? (C = "High Noise (15%)")
                    : (j.includes("25%") || j.includes("heavy")) &&
                      (C = "Heavy Noise (25%)"),
                (x[C].sumCS += S.contrastSensitivity),
                (x[C].count += 1));
            });
          }),
          Object.entries(x).map(([w, S]) => ({
            name: w,
            meanCS: S.count > 0 ? S.sumCS / S.count : 0,
            count: S.count,
          }))
        );
      }, [e]),
      z = () => {
        if (e.length === 0) return;
        const w = [
          [
            "SessionID",
            "Date",
            "Mode",
            "Level",
            "PassedLevel",
            "SequenceSteps",
            "FlashDurationMs",
            "ConditionID",
            "SpatialFreqCPD",
            "NoiseMask",
            "TrialsCount",
            "ContrastThreshold",
            "ContrastSensitivity",
          ].join(","),
        ];
        e.forEach((C) => {
          var q, Q;
          const X = C.mode,
            D = C.complexityLevel,
            Z = C.passedLevel ? "TRUE" : "FALSE",
            W =
              ((q = C.customConfig) == null ? void 0 : q.sequenceLength) ||
              (X === "two-step-direction" ? 2 : 1),
            K =
              ((Q = C.customConfig) == null ? void 0 : Q.stimulusDurationMs) ||
              350;
          C.results.forEach((J) => {
            w.push(
              [
                `"${C.id}"`,
                `"${C.date}"`,
                `"${X}"`,
                D,
                Z,
                W,
                K,
                `"${J.conditionId}"`,
                J.testSpatialFreqCpd,
                `"${J.noiseGrainName || "Standard"}"`,
                J.trialsCount,
                J.contrastThreshold.toFixed(4),
                J.contrastSensitivity.toFixed(2),
              ].join(","),
            );
          });
        });
        const S =
            "data:text/csv;charset=utf-8," +
            encodeURIComponent(
              w.join(`
`),
            ),
          j = document.createElement("a");
        (j.setAttribute("href", S),
          j.setAttribute(
            "download",
            `dorsalflow-sessions-${new Date().toISOString().slice(0, 10)}.csv`,
          ),
          document.body.appendChild(j),
          j.click(),
          document.body.removeChild(j));
      },
      d = () => {
        if (e.length === 0) return;
        const x = JSON.stringify(e, null, 2),
          w = new Blob([x], { type: "application/json" }),
          S = URL.createObjectURL(w),
          j = document.createElement("a");
        ((j.href = S),
          (j.download = `dorsalflow-export-${new Date().toISOString().slice(0, 10)}.json`),
          document.body.appendChild(j),
          j.click(),
          document.body.removeChild(j),
          URL.revokeObjectURL(S));
      },
      u = () => {
        const x = [0.25, 0.5, 1, 2],
          w = 500,
          S = 220,
          j = 55,
          C = 30,
          X = w - j * 2,
          D = S - C * 2,
          Z = Math.max(
            120,
            ...x.map((E) => b.allTimeMeanCSByFreq[E] || 0),
            ...x.map(
              (E) => (b.latestSession && b.latestSession.meanCSByFreq[E]) || 0,
            ),
          ),
          W = (E) => j + (E / (x.length - 1)) * X,
          K = (E) => S - C - (Math.max(0, E) / Z) * D,
          q = x.map((E, P) => ({
            x: W(P),
            y: K(b.allTimeMeanCSByFreq[E] || 0),
          })),
          Q = q.reduce(
            (E, P, m) => (m === 0 ? `M ${P.x},${P.y}` : `${E} L ${P.x},${P.y}`),
            "",
          ),
          J = b.latestSession
            ? x.map((E, P) => {
                var m;
                return {
                  x: W(P),
                  y: K(
                    ((m = b.latestSession) == null
                      ? void 0
                      : m.meanCSByFreq[E]) || 0,
                  ),
                };
              })
            : [],
          se =
            J.length > 0
              ? J.reduce(
                  (E, P, m) =>
                    m === 0 ? `M ${P.x},${P.y}` : `${E} L ${P.x},${P.y}`,
                  "",
                )
              : "";
        return r.jsxs("div", {
          className: "df-chart relative w-full overflow-x-auto",
          children: [
            r.jsxs("svg", {
              viewBox: `0 0 ${w} ${S}`,
              className: "w-full h-auto min-w-[340px]",
              children: [
                r.jsxs("defs", {
                  children: [
                    r.jsxs("linearGradient", {
                      id: "allTimeGradient",
                      x1: "0",
                      y1: "0",
                      x2: "0",
                      y2: "1",
                      children: [
                        r.jsx("stop", {
                          offset: "0%",
                          stopColor: "#3b82f6",
                          stopOpacity: "0.25",
                        }),
                        r.jsx("stop", {
                          offset: "100%",
                          stopColor: "#3b82f6",
                          stopOpacity: "0.0",
                        }),
                      ],
                    }),
                    r.jsxs("linearGradient", {
                      id: "latestGradient",
                      x1: "0",
                      y1: "0",
                      x2: "0",
                      y2: "1",
                      children: [
                        r.jsx("stop", {
                          offset: "0%",
                          stopColor: "#10b981",
                          stopOpacity: "0.3",
                        }),
                        r.jsx("stop", {
                          offset: "100%",
                          stopColor: "#10b981",
                          stopOpacity: "0.0",
                        }),
                      ],
                    }),
                  ],
                }),
                [0.25, 0.5, 0.75, 1].map((E, P) => {
                  const m = S - C - E * D,
                    p = Math.round(E * Z);
                  return r.jsxs(
                    "g",
                    {
                      children: [
                        r.jsx("line", {
                          x1: j,
                          y1: m,
                          x2: w - j,
                          y2: m,
                          stroke: "#334155",
                          strokeWidth: "1",
                          strokeDasharray: "4 4",
                        }),
                        r.jsx("text", {
                          x: j - 8,
                          y: m + 3,
                          fill: "#94a3b8",
                          fontSize: "9",
                          textAnchor: "end",
                          fontFamily: "monospace",
                          children: p,
                        }),
                      ],
                    },
                    P,
                  );
                }),
                r.jsx("line", {
                  x1: j,
                  y1: S - C,
                  x2: w - j,
                  y2: S - C,
                  stroke: "#475569",
                  strokeWidth: "1.5",
                }),
                Q &&
                  r.jsxs(r.Fragment, {
                    children: [
                      r.jsx("path", {
                        d: `${Q} L ${W(x.length - 1)},${S - C} L ${W(0)},${S - C} Z`,
                        fill: "url(#allTimeGradient)",
                      }),
                      r.jsx("path", {
                        d: Q,
                        fill: "none",
                        stroke: "#3b82f6",
                        strokeWidth: "2.5",
                      }),
                      q.map((E, P) =>
                        r.jsxs(
                          "g",
                          {
                            children: [
                              r.jsx("circle", {
                                cx: E.x,
                                cy: E.y,
                                r: "4",
                                fill: "#3b82f6",
                                stroke: "#1e293b",
                                strokeWidth: "2",
                              }),
                              r.jsx("text", {
                                x: E.x,
                                y: E.y - 8,
                                fill: "#60a5fa",
                                fontSize: "9",
                                fontWeight: "bold",
                                textAnchor: "middle",
                                fontFamily: "monospace",
                                children:
                                  b.allTimeMeanCSByFreq[x[P]].toFixed(0),
                              }),
                            ],
                          },
                          `at-${P}`,
                        ),
                      ),
                    ],
                  }),
                se &&
                  r.jsxs(r.Fragment, {
                    children: [
                      r.jsx("path", {
                        d: `${se} L ${W(x.length - 1)},${S - C} L ${W(0)},${S - C} Z`,
                        fill: "url(#latestGradient)",
                      }),
                      r.jsx("path", {
                        d: se,
                        fill: "none",
                        stroke: "#10b981",
                        strokeWidth: "2",
                        strokeDasharray: "5 3",
                      }),
                      J.map((E, P) => {
                        var m, p;
                        return r.jsxs(
                          "g",
                          {
                            children: [
                              r.jsx("circle", {
                                cx: E.x,
                                cy: E.y,
                                r: "3.5",
                                fill: "#10b981",
                                stroke: "#064e3b",
                                strokeWidth: "1.5",
                              }),
                              r.jsx("text", {
                                x: E.x,
                                y: E.y + 14,
                                fill: "#34d399",
                                fontSize: "8.5",
                                fontWeight: "bold",
                                textAnchor: "middle",
                                fontFamily: "monospace",
                                children:
                                  ((p =
                                    (m = b.latestSession) == null
                                      ? void 0
                                      : m.meanCSByFreq[x[P]]) == null
                                    ? void 0
                                    : p.toFixed(0)) || "0",
                              }),
                            ],
                          },
                          `lt-${P}`,
                        );
                      }),
                    ],
                  }),
                x.map((E, P) => {
                  const m = W(P);
                  return r.jsx(
                    "g",
                    {
                      children: r.jsxs("text", {
                        x: m,
                        y: S - C + 16,
                        fill: "#cbd5e1",
                        fontSize: "10",
                        fontWeight: "bold",
                        textAnchor: "middle",
                        fontFamily: "monospace",
                        children: [E, " cpd"],
                      }),
                    },
                    `lbl-${P}`,
                  );
                }),
              ],
            }),
            r.jsxs("div", {
              className: "flex items-center justify-center gap-6 mt-3 text-xs",
              children: [
                r.jsxs("div", {
                  className: "flex items-center gap-2",
                  children: [
                    r.jsx("span", {
                      className: "h-2.5 w-5 rounded bg-blue-500 inline-block",
                    }),
                    r.jsx("span", {
                      className: "text-slate-300 font-semibold",
                      children: "All-Time Average CSF",
                    }),
                  ],
                }),
                b.latestSession &&
                  r.jsxs("div", {
                    className: "flex items-center gap-2",
                    children: [
                      r.jsx("span", {
                        className:
                          "h-0.5 w-5 border-t-2 border-dashed border-emerald-400 inline-block",
                      }),
                      r.jsx("span", {
                        className: "text-emerald-400 font-semibold",
                        children: "Latest Session",
                      }),
                    ],
                  }),
              ],
            }),
          ],
        });
      },
      f = () => {
        var se, E;
        if (N.length < 2)
          return r.jsx("div", {
            className: "p-8 text-center text-xs text-slate-500",
            children:
              "Complete 2 or more sessions to visualize your longitudinal perceptual learning curve.",
          });
        const x = 500,
          w = 180,
          S = 45,
          j = 25,
          C = x - S * 2,
          X = w - j * 2,
          D = N.map((P) => {
            const m = Object.values(P.meanCSByFreq).reduce((M, F) => M + F, 0),
              p = Object.values(P.meanCSByFreq).length || 1;
            return m / p;
          }),
          Z = Math.max(100, ...D),
          W = Math.max(0, Math.min(...D) - 10),
          K = (P) => S + (P / (N.length - 1)) * C,
          q = (P) => w - j - ((P - W) / (Z - W || 1)) * X,
          Q = D.map((P, m) => ({ x: K(m), y: q(P), cs: P, session: N[m] })),
          J = Q.reduce(
            (P, m, p) => (p === 0 ? `M ${m.x},${m.y}` : `${P} L ${m.x},${m.y}`),
            "",
          );
        return r.jsxs("div", {
          className: "df-chart relative w-full overflow-x-auto",
          children: [
            r.jsxs("svg", {
              viewBox: `0 0 ${x} ${w}`,
              className: "w-full h-auto min-w-[340px]",
              children: [
                r.jsx("defs", {
                  children: r.jsxs("linearGradient", {
                    id: "progressGrad",
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      r.jsx("stop", {
                        offset: "0%",
                        stopColor: "#8b5cf6",
                        stopOpacity: "0.3",
                      }),
                      r.jsx("stop", {
                        offset: "100%",
                        stopColor: "#8b5cf6",
                        stopOpacity: "0.0",
                      }),
                    ],
                  }),
                }),
                [0, 0.5, 1].map((P, m) => {
                  const p = w - j - P * X,
                    M = Math.round(W + P * (Z - W));
                  return r.jsxs(
                    "g",
                    {
                      children: [
                        r.jsx("line", {
                          x1: S,
                          y1: p,
                          x2: x - S,
                          y2: p,
                          stroke: "#334155",
                          strokeWidth: "1",
                          strokeDasharray: "3 3",
                        }),
                        r.jsx("text", {
                          x: S - 8,
                          y: p + 3,
                          fill: "#94a3b8",
                          fontSize: "8.5",
                          textAnchor: "end",
                          fontFamily: "monospace",
                          children: M,
                        }),
                      ],
                    },
                    m,
                  );
                }),
                r.jsx("path", {
                  d: `${J} L ${K(Q.length - 1)},${w - j} L ${K(0)},${w - j} Z`,
                  fill: "url(#progressGrad)",
                }),
                r.jsx("path", {
                  d: J,
                  fill: "none",
                  stroke: "#a855f7",
                  strokeWidth: "2.5",
                }),
                Q.map((P, m) => {
                  const p = P.session.passedLevel;
                  return r.jsx(
                    "g",
                    {
                      children: r.jsx("circle", {
                        cx: P.x,
                        cy: P.y,
                        r: "3.5",
                        fill: p ? "#10b981" : "#a855f7",
                        stroke: "#0f172a",
                        strokeWidth: "1.5",
                      }),
                    },
                    m,
                  );
                }),
                r.jsx("text", {
                  x: S,
                  y: w - j + 15,
                  fill: "#94a3b8",
                  fontSize: "9",
                  fontFamily: "monospace",
                  children: "Session #1",
                }),
                r.jsxs("text", {
                  x: x - S,
                  y: w - j + 15,
                  fill: "#94a3b8",
                  fontSize: "9",
                  textAnchor: "end",
                  fontFamily: "monospace",
                  children: ["Session #", N.length],
                }),
              ],
            }),
            r.jsxs("div", {
              className:
                "flex items-center justify-between px-4 mt-2 text-[11px] text-slate-400",
              children: [
                r.jsxs("span", {
                  children: [
                    "First: ",
                    (se = D[0]) == null ? void 0 : se.toFixed(1),
                    " CS",
                  ],
                }),
                r.jsx("span", {
                  className: "text-purple-400 font-bold",
                  children:
                    D[D.length - 1] >= D[0]
                      ? r.jsxs("span", {
                          className:
                            "inline-flex items-center gap-1 text-emerald-400",
                          children: [
                            r.jsx(mf, { className: "h-3.5 w-3.5" }),
                            "+",
                            (D[D.length - 1] - D[0]).toFixed(1),
                            " CS Improvement",
                          ],
                        })
                      : r.jsxs("span", {
                          className:
                            "inline-flex items-center gap-1 text-amber-400",
                          children: [
                            r.jsx(ff, { className: "h-3.5 w-3.5" }),
                            (D[D.length - 1] - D[0]).toFixed(1),
                            " CS",
                          ],
                        }),
                }),
                r.jsxs("span", {
                  children: [
                    "Latest: ",
                    (E = D[D.length - 1]) == null ? void 0 : E.toFixed(1),
                    " CS",
                  ],
                }),
              ],
            }),
          ],
        });
      };
    return r.jsxs("div", {
      className: "space-y-8 animate-fade-in",
      children: [
        r.jsx("div", {
          className:
            "df-hero relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 p-6 sm:p-8 shadow-2xl backdrop-blur-md",
          children: r.jsxs("div", {
            className:
              "relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6",
            children: [
              r.jsxs("div", {
                className: "max-w-2xl space-y-3",
                children: [
                  r.jsxs("div", {
                    className:
                      "inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20",
                    children: [
                      r.jsx(nc, { className: "h-3.5 w-3.5" }),
                      r.jsx("span", {
                        children:
                          "Psychophysics Analytics & Perceptual Learning",
                      }),
                    ],
                  }),
                  r.jsx("h2", {
                    className:
                      "text-2xl sm:text-3xl font-black text-white tracking-tight",
                    children: "Stats, History & Visual Acuity",
                  }),
                ],
              }),
              r.jsxs("div", {
                className: "flex flex-wrap items-center gap-2 shrink-0",
                children: [
                  r.jsxs("button", {
                    onClick: z,
                    disabled: e.length === 0,
                    className:
                      "inline-flex items-center gap-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed px-3.5 py-2 text-xs font-bold text-slate-200 transition-all border border-slate-700/60 shadow-md",
                    title: "Export all data to spreadsheet CSV",
                    children: [
                      r.jsx(yf, { className: "h-4 w-4 text-emerald-400" }),
                      r.jsx("span", { children: "Export CSV" }),
                    ],
                  }),
                  r.jsxs("button", {
                    onClick: d,
                    disabled: e.length === 0,
                    className:
                      "inline-flex items-center gap-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed px-3.5 py-2 text-xs font-bold text-slate-200 transition-all border border-slate-700/60 shadow-md",
                    title: "Export raw JSON data",
                    children: [
                      r.jsx(bf, { className: "h-4 w-4 text-cyan-400" }),
                      r.jsx("span", { children: "Export JSON" }),
                    ],
                  }),
                  e.length > 0 &&
                    r.jsxs("button", {
                      onClick: () => g(!0),
                      className:
                        "inline-flex items-center gap-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-400 px-3 py-2 text-xs font-bold transition-all border border-red-800/40 shadow-sm",
                      title: "Clear all stored session logs",
                      children: [
                        r.jsx(Dl, { className: "h-3.5 w-3.5" }),
                        r.jsx("span", { children: "Clear" }),
                      ],
                    }),
                ],
              }),
            ],
          }),
        }),
        r.jsxs("div", {
          className:
            "flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",
          children: [
            r.jsxs("div", {
              className: "df-tabs df-filter flex items-center gap-1.5",
              children: [
                r.jsx(wf, { className: "h-4 w-4 text-slate-400 mr-1" }),
                r.jsx("span", {
                  className:
                    "text-xs font-bold uppercase tracking-wider text-slate-400 mr-2",
                  children: "Mode:",
                }),
                [
                  { id: "all", label: "All Modes" },
                  { id: "motion", label: "Standard Motion" },
                  { id: "two-step-direction", label: "2-Step Memory" },
                  { id: "audio-flow", label: "AudioFlow" },
                  { id: "av-flow", label: "Mixed" },
                  { id: "av-two-step", label: "Mixed Memory" },
                  { id: "custom-n-step", label: "Custom Lab" },
                ].map((x) =>
                  r.jsx(
                    "button",
                    {
                      onClick: () => i(x.id),
                      className: `px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${a === x.id ? "border-indigo-500 bg-indigo-600 text-white shadow-md" : "border-slate-800 bg-slate-900/80 text-slate-400 hover:border-slate-700 hover:text-slate-200"}`,
                      children: x.label,
                    },
                    x.id,
                  ),
                ),
              ],
            }),
            r.jsxs("div", {
              className: "text-xs font-mono text-slate-400",
              children: [
                "Showing ",
                r.jsx("strong", { children: N.length }),
                " of ",
                e.length,
                " sessions",
              ],
            }),
          ],
        }),
        e.length === 0
          ? r.jsxs("div", {
              className:
                "rounded-3xl border border-slate-800 bg-slate-900/60 p-12 text-center space-y-6 shadow-2xl",
              children: [
                r.jsx("div", {
                  className:
                    "mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-950 text-indigo-400 border border-indigo-800/50 shadow-inner",
                  children: r.jsx(Iu, { className: "h-10 w-10" }),
                }),
                r.jsxs("div", {
                  className: "max-w-md mx-auto space-y-2",
                  children: [
                    r.jsx("h3", {
                      className: "text-xl font-black text-white",
                      children: "No Testing Sessions Recorded Yet",
                    }),
                    r.jsx("p", {
                      className: "text-xs text-slate-400 leading-relaxed",
                      children:
                        "Complete your first visual motion discrimination session to unlock real-time Spatial Contrast Sensitivity (CSF) curves, perceptual learning trends, and calculation efficiency analytics.",
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className:
                    "pt-2 flex flex-wrap items-center justify-center gap-3",
                  children: [
                    r.jsxs("button", {
                      onClick: () => s("motion"),
                      className:
                        "inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-xs sm:text-sm font-bold text-white shadow-xl hover:bg-blue-500 active:scale-95 transition-all",
                      children: [
                        r.jsx(cn, { className: "h-4 w-4 fill-white" }),
                        r.jsx("span", {
                          children: "Launch Motion Discrimination (Level 1)",
                        }),
                      ],
                    }),
                    r.jsxs("button", {
                      onClick: () => l("custom"),
                      className:
                        "inline-flex items-center gap-2 rounded-2xl bg-slate-800 px-6 py-3 text-xs sm:text-sm font-bold text-slate-200 hover:bg-slate-700 active:scale-95 transition-all border border-slate-700",
                      children: [
                        r.jsx(Is, { className: "h-4 w-4 text-cyan-400" }),
                        r.jsx("span", { children: "Configure Custom Lab" }),
                      ],
                    }),
                  ],
                }),
              ],
            })
          : r.jsxs(r.Fragment, {
              children: [
                r.jsxs("div", {
                  className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
                  children: [
                    r.jsxs("div", {
                      className:
                        "rounded-3xl border border-slate-800 bg-slate-900/80 p-5 space-y-2 shadow-lg",
                      children: [
                        r.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            r.jsx("span", {
                              className:
                                "text-[11px] font-bold uppercase tracking-wider text-slate-400",
                              children: "Total Volume",
                            }),
                            r.jsx(zr, { className: "h-4 w-4 text-blue-400" }),
                          ],
                        }),
                        r.jsxs("div", {
                          className:
                            "text-2xl sm:text-3xl font-black font-mono text-white",
                          children: [
                            b.totalSessions,
                            r.jsx("span", {
                              className:
                                "text-xs font-normal text-slate-400 ml-1.5",
                              children: "sessions",
                            }),
                          ],
                        }),
                        r.jsxs("p", {
                          className: "text-[11px] text-slate-400",
                          children: [
                            r.jsx("strong", {
                              className: "text-slate-200 font-mono",
                              children: b.totalTrials,
                            }),
                            " total motion judgments",
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "rounded-3xl border border-slate-800 bg-slate-900/80 p-5 space-y-2 shadow-lg",
                      children: [
                        r.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            r.jsx("span", {
                              className:
                                "text-[11px] font-bold uppercase tracking-wider text-slate-400",
                              children: "Peak Sensitivity",
                            }),
                            r.jsx($n, {
                              className: "h-4 w-4 text-emerald-400",
                            }),
                          ],
                        }),
                        r.jsxs("div", {
                          className:
                            "text-2xl sm:text-3xl font-black font-mono text-emerald-400",
                          children: [
                            b.peakCS > 0 ? b.peakCS.toFixed(1) : "—",
                            r.jsx("span", {
                              className:
                                "text-xs font-normal text-slate-400 ml-1",
                              children: "CS",
                            }),
                          ],
                        }),
                        r.jsxs("p", {
                          className: "text-[11px] text-slate-400",
                          children: [
                            "Lowest threshold:",
                            " ",
                            r.jsx("strong", {
                              className: "text-slate-200 font-mono",
                              children:
                                b.lowestThresholdPct > 0
                                  ? `${b.lowestThresholdPct.toFixed(2)}%`
                                  : "—",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "rounded-3xl border border-slate-800 bg-slate-900/80 p-5 space-y-2 shadow-lg",
                      children: [
                        r.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            r.jsx("span", {
                              className:
                                "text-[11px] font-bold uppercase tracking-wider text-slate-400",
                              children: "2.0 cpd Acuity",
                            }),
                            r.jsx(In, { className: "h-4 w-4 text-cyan-400" }),
                          ],
                        }),
                        r.jsxs("div", {
                          className:
                            "text-2xl sm:text-3xl font-black font-mono text-cyan-400",
                          children: [
                            b.mean2CpdCS > 0 ? b.mean2CpdCS.toFixed(1) : "—",
                            r.jsx("span", {
                              className:
                                "text-xs font-normal text-slate-400 ml-1",
                              children: "CS",
                            }),
                          ],
                        }),
                        r.jsxs("p", {
                          className: "text-[11px] text-slate-400",
                          children: [
                            "Pass criterion:",
                            " ",
                            r.jsx("span", {
                              className:
                                b.mean2CpdCS >= 100
                                  ? "text-emerald-400 font-bold"
                                  : "text-slate-400",
                              children: "≥ 100 CS (≤ 1.0%)",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "rounded-3xl border border-slate-800 bg-slate-900/80 p-5 space-y-2 shadow-lg",
                      children: [
                        r.jsxs("div", {
                          className: "flex items-center justify-between",
                          children: [
                            r.jsx("span", {
                              className:
                                "text-[11px] font-bold uppercase tracking-wider text-slate-400",
                              children: "Highest Cleared",
                            }),
                            r.jsx(Lu, { className: "h-4 w-4 text-yellow-400" }),
                          ],
                        }),
                        r.jsx("div", {
                          className:
                            "text-2xl sm:text-3xl font-black font-mono text-yellow-400",
                          children:
                            b.highestLevelCleared > 0
                              ? `Level ${b.highestLevelCleared}`
                              : "Baseline",
                        }),
                        r.jsx("p", {
                          className: "text-[11px] text-slate-400",
                          children: "Standard progression out of 20",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                  children: [
                    r.jsxs("div", {
                      className:
                        "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                      children: [
                        r.jsx("div", {
                          className: "flex items-center justify-between",
                          children: r.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              r.jsx("div", {
                                className:
                                  "flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-blue-400 border border-blue-800/50",
                                children: r.jsx(nc, { className: "h-5 w-5" }),
                              }),
                              r.jsx("div", {
                                children: r.jsx("h3", {
                                  className: "text-base font-bold text-white",
                                  children:
                                    "Spatial Contrast Sensitivity Function (CSF)",
                                }),
                              }),
                            ],
                          }),
                        }),
                        u(),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                      children: [
                        r.jsx("div", {
                          className: "flex items-center justify-between",
                          children: r.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              r.jsx("div", {
                                className:
                                  "flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950 text-purple-400 border border-purple-800/50",
                                children: r.jsx(zr, { className: "h-5 w-5" }),
                              }),
                              r.jsxs("div", {
                                children: [
                                  r.jsx("h3", {
                                    className: "text-base font-bold text-white",
                                    children:
                                      "Longitudinal Perceptual Learning Curve",
                                  }),
                                  r.jsx("p", {
                                    className: "text-xs text-slate-400",
                                    children:
                                      "Session-by-session tracking of overall motion discrimination sensitivity.",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        f(),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className:
                    "rounded-3xl border border-slate-800 bg-slate-900/60 p-6 space-y-4 shadow-xl",
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-3",
                      children: [
                        r.jsx("div", {
                          className:
                            "flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-800/50",
                          children: r.jsx(Os, { className: "h-5 w-5" }),
                        }),
                        r.jsxs("div", {
                          children: [
                            r.jsx("h3", {
                              className: "text-base font-bold text-white",
                              children:
                                "Noise Masking & Calculation Efficiency (Pelli 1985)",
                            }),
                            r.jsx("p", {
                              className: "text-xs text-slate-400",
                              children:
                                "Performance across visual noise masking levels (separating internal neural noise from external noise calculation).",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsx("div", {
                      className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2",
                      children: k.map((x) =>
                        r.jsxs(
                          "div",
                          {
                            className:
                              "rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-2 text-center",
                            children: [
                              r.jsx("span", {
                                className:
                                  "text-[11px] font-bold text-slate-400 block",
                                children: x.name,
                              }),
                              r.jsxs("div", {
                                className:
                                  "text-xl font-black font-mono text-cyan-300",
                                children: [
                                  x.count > 0 ? x.meanCS.toFixed(1) : "—",
                                  r.jsx("span", {
                                    className:
                                      "text-[10px] font-normal text-slate-500 ml-1",
                                    children: "CS",
                                  }),
                                ],
                              }),
                              r.jsxs("span", {
                                className:
                                  "text-[10px] text-slate-500 font-mono block",
                                children: [
                                  x.count,
                                  " condition",
                                  x.count === 1 ? "" : "s",
                                ],
                              }),
                            ],
                          },
                          x.name,
                        ),
                      ),
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className:
                    "rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4 shadow-xl",
                  children: [
                    r.jsxs("div", {
                      className:
                        "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4",
                      children: [
                        r.jsxs("div", {
                          children: [
                            r.jsx("h3", {
                              className: "text-base font-bold text-white",
                              children: "Session History Log",
                            }),
                            r.jsx("p", {
                              className: "text-xs text-slate-400",
                              children:
                                "Click any row to inspect condition-by-condition threshold and staircase results.",
                            }),
                          ],
                        }),
                        r.jsxs("div", {
                          className: "text-xs font-mono text-slate-400",
                          children: [N.length, " total logged"],
                        }),
                      ],
                    }),
                    r.jsx("div", {
                      className: "space-y-2",
                      children: N.slice()
                        .reverse()
                        .map((x) => {
                          var D, Z, W, K, q;
                          const w = o === x.id,
                            S = new Date(x.date).toLocaleDateString(void 0, {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            }),
                            j = Object.values(x.meanCSByFreq),
                            C =
                              j.length > 0
                                ? j.reduce((Q, J) => Q + J, 0) / j.length
                                : 0,
                            X = C > 0 ? (1 / C) * 100 : 0;
                          return r.jsxs(
                            "div",
                            {
                              className:
                                "rounded-2xl border border-slate-800/80 bg-slate-900/90 overflow-hidden transition-all hover:border-slate-700",
                              children: [
                                r.jsxs("div", {
                                  onClick: () => c(w ? null : x.id),
                                  className:
                                    "flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-3 cursor-pointer select-none",
                                  children: [
                                    r.jsxs("div", {
                                      className: "flex items-center gap-3",
                                      children: [
                                        r.jsx("button", {
                                          className:
                                            "flex h-7 w-7 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white transition-all",
                                          children: w
                                            ? r.jsx(gf, {
                                                className: "h-4 w-4",
                                              })
                                            : r.jsx(an, {
                                                className: "h-4 w-4",
                                              }),
                                        }),
                                        r.jsxs("div", {
                                          className: "space-y-0.5",
                                          children: [
                                            r.jsxs("div", {
                                              className:
                                                "flex items-center gap-2",
                                              children: [
                                                x.mode === "motion" &&
                                                  r.jsx("span", {
                                                    className:
                                                      "text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-950 text-blue-400 border border-blue-800/60",
                                                    children: "Standard Motion",
                                                  }),
                                                x.mode ===
                                                  "two-step-direction" &&
                                                  r.jsx("span", {
                                                    className:
                                                      "text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-950 text-purple-400 border border-purple-800/60",
                                                    children: "2-Step Memory",
                                                  }),
                                                x.mode === "audio-flow" &&
                                                  r.jsx("span", {
                                                    className:
                                                      "text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-400 border border-emerald-800/60",
                                                    children: "AudioFlow",
                                                  }),
                                                (x.mode === "av-flow" || x.mode === "av-two-step") &&
                                                  r.jsx("span", {
                                                    className:
                                                      "text-[10px] font-bold px-2 py-0.5 rounded-md av-badge-sm",
                                                    children: x.mode === "av-flow" ? "Mixed" : "Mixed Memory",
                                                  }),
                                                x.mode === "custom-n-step" &&
                                                  r.jsxs("span", {
                                                    className:
                                                      "text-[10px] font-bold px-2 py-0.5 rounded-md bg-cyan-950 text-cyan-400 border border-cyan-800/60",
                                                    children: [
                                                      "Custom (N=",
                                                      ((D = x.customConfig) ==
                                                      null
                                                        ? void 0
                                                        : D.sequenceLength) ||
                                                        1,
                                                      ")",
                                                    ],
                                                  }),
                                                r.jsxs("span", {
                                                  className:
                                                    "font-mono text-xs font-bold text-white",
                                                  children: [
                                                    "Level ",
                                                    x.complexityLevel,
                                                  ],
                                                }),
                                                x.passedLevel
                                                  ? r.jsxs("span", {
                                                      className:
                                                        "inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-400 border border-emerald-800/60",
                                                      children: [
                                                        r.jsx(on, {
                                                          className: "h-3 w-3",
                                                        }),
                                                        "Cleared",
                                                      ],
                                                    })
                                                  : r.jsx("span", {
                                                      className:
                                                        "text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 border border-slate-700",
                                                      children: "Completed",
                                                    }),
                                              ],
                                            }),
                                            r.jsxs("div", {
                                              className:
                                                "text-[11px] text-slate-400 flex items-center gap-2",
                                              children: [
                                                r.jsx(xf, {
                                                  className:
                                                    "h-3 w-3 inline text-slate-500",
                                                }),
                                                r.jsx("span", { children: S }),
                                                r.jsx("span", {
                                                  children: "•",
                                                }),
                                                r.jsxs("span", {
                                                  children: [
                                                    x.results.length,
                                                    " blocks evaluated",
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    r.jsxs("div", {
                                      className:
                                        "flex items-center justify-between sm:justify-end gap-5",
                                      children: [
                                        r.jsxs("div", {
                                          className: "text-right",
                                          children: [
                                            r.jsx("span", {
                                              className:
                                                "text-[10px] uppercase font-semibold text-slate-400 block",
                                              children: "Mean Sensitivity",
                                            }),
                                            r.jsxs("span", {
                                              className:
                                                "font-mono text-sm font-black text-white",
                                              children: [
                                                C.toFixed(1),
                                                " ",
                                                r.jsx("span", {
                                                  className:
                                                    "text-xs font-normal text-slate-400",
                                                  children: "CS",
                                                }),
                                              ],
                                            }),
                                            r.jsxs("span", {
                                              className:
                                                "text-[10px] text-slate-500 block font-mono",
                                              children: [
                                                "(",
                                                X.toFixed(2),
                                                "% threshold)",
                                              ],
                                            }),
                                          ],
                                        }),
                                        r.jsx("button", {
                                          onClick: (Q) => {
                                            (Q.stopPropagation(), y(x.id));
                                          },
                                          className:
                                            "p-2 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-950/40 transition-all",
                                          title: "Delete this session record",
                                          children: r.jsx(Dl, {
                                            className: "h-4 w-4",
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                w &&
                                  r.jsxs("div", {
                                    className:
                                      "border-t border-slate-800 bg-slate-950/60 p-4 sm:p-5 space-y-3",
                                    children: [
                                      r.jsxs("div", {
                                        className:
                                          "flex items-center justify-between",
                                        children: [
                                          r.jsx("h4", {
                                            className:
                                              "text-xs font-bold uppercase tracking-wider text-slate-400",
                                            children:
                                              "Condition-by-Condition Threshold Data",
                                          }),
                                          r.jsxs("div", {
                                            className:
                                              "flex items-center gap-3 text-xs font-mono text-slate-400",
                                            children: [
                                              r.jsxs("span", {
                                                children: [
                                                  "0.25 cpd: ",
                                                  r.jsx("strong", {
                                                    children:
                                                      ((Z =
                                                        x.meanCSByFreq[0.25]) ==
                                                      null
                                                        ? void 0
                                                        : Z.toFixed(0)) || "—",
                                                  }),
                                                ],
                                              }),
                                              r.jsxs("span", {
                                                children: [
                                                  "0.5 cpd: ",
                                                  r.jsx("strong", {
                                                    children:
                                                      ((W =
                                                        x.meanCSByFreq[0.5]) ==
                                                      null
                                                        ? void 0
                                                        : W.toFixed(0)) || "—",
                                                  }),
                                                ],
                                              }),
                                              r.jsxs("span", {
                                                children: [
                                                  "1.0 cpd: ",
                                                  r.jsx("strong", {
                                                    children:
                                                      ((K =
                                                        x.meanCSByFreq[1]) ==
                                                      null
                                                        ? void 0
                                                        : K.toFixed(0)) || "—",
                                                  }),
                                                ],
                                              }),
                                              r.jsxs("span", {
                                                children: [
                                                  "2.0 cpd: ",
                                                  r.jsx("strong", {
                                                    children:
                                                      ((q =
                                                        x.meanCSByFreq[2]) ==
                                                      null
                                                        ? void 0
                                                        : q.toFixed(0)) || "—",
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      r.jsx("div", {
                                        className: "overflow-x-auto",
                                        children: r.jsxs("table", {
                                          className:
                                            "w-full text-left text-xs font-mono",
                                          children: [
                                            r.jsx("thead", {
                                              children: r.jsxs("tr", {
                                                className:
                                                  "border-b border-slate-800 text-[10px] uppercase tracking-wider text-slate-500",
                                                children: [
                                                  r.jsx("th", {
                                                    className: "py-2 px-3",
                                                    children: "#",
                                                  }),
                                                  r.jsx("th", {
                                                    className: "py-2 px-3",
                                                    children: "Spatial Freq",
                                                  }),
                                                  r.jsx("th", {
                                                    className: "py-2 px-3",
                                                    children:
                                                      "Noise / Structure",
                                                  }),
                                                  r.jsx("th", {
                                                    className: "py-2 px-3",
                                                    children: "Trials",
                                                  }),
                                                  r.jsx("th", {
                                                    className: "py-2 px-3",
                                                    children: "Threshold (%)",
                                                  }),
                                                  r.jsx("th", {
                                                    className:
                                                      "py-2 px-3 text-right",
                                                    children:
                                                      "Sensitivity (CS)",
                                                  }),
                                                ],
                                              }),
                                            }),
                                            r.jsx("tbody", {
                                              className:
                                                "divide-y divide-slate-850",
                                              children: x.results.map((Q, J) =>
                                                r.jsxs(
                                                  "tr",
                                                  {
                                                    className:
                                                      "hover:bg-slate-900/60",
                                                    children: [
                                                      r.jsx("td", {
                                                        className:
                                                          "py-2 px-3 text-slate-500 font-bold",
                                                        children: J + 1,
                                                      }),
                                                      r.jsxs("td", {
                                                        className:
                                                          "py-2 px-3 text-blue-400 font-bold",
                                                        children: [
                                                          Q.testSpatialFreqCpd,
                                                          " cpd",
                                                        ],
                                                      }),
                                                      r.jsx("td", {
                                                        className:
                                                          "py-2 px-3 text-slate-300",
                                                        children:
                                                          Q.noiseGrainName ||
                                                          "Standard Noise",
                                                      }),
                                                      r.jsx("td", {
                                                        className:
                                                          "py-2 px-3 text-slate-400",
                                                        children: Q.trialsCount,
                                                      }),
                                                      r.jsxs("td", {
                                                        className:
                                                          "py-2 px-3 text-white font-bold",
                                                        children: [
                                                          (
                                                            Q.contrastThreshold *
                                                            100
                                                          ).toFixed(2),
                                                          "%",
                                                        ],
                                                      }),
                                                      r.jsx("td", {
                                                        className:
                                                          "py-2 px-3 text-right text-emerald-400 font-bold",
                                                        children:
                                                          Q.contrastSensitivity.toFixed(
                                                            1,
                                                          ),
                                                      }),
                                                    ],
                                                  },
                                                  Q.conditionId || J,
                                                ),
                                              ),
                                            }),
                                          ],
                                        }),
                                      }),
                                    ],
                                  }),
                              ],
                            },
                            x.id,
                          );
                        }),
                    }),
                  ],
                }),
              ],
            }),
        h &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm",
            children: r.jsxs("div", {
              className:
                "w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-4",
              children: [
                r.jsxs("div", {
                  className: "flex items-center gap-3 text-red-400",
                  children: [
                    r.jsx("div", {
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-red-950 border border-red-800/60",
                      children: r.jsx(Dl, { className: "h-5 w-5" }),
                    }),
                    r.jsx("h3", {
                      className: "text-base font-bold text-white",
                      children: "Clear All Training History?",
                    }),
                  ],
                }),
                r.jsxs("p", {
                  className: "text-xs text-slate-400 leading-relaxed",
                  children: [
                    "This will permanently delete all ",
                    e.length,
                    " logged training sessions and reset your historical Contrast Sensitivity Functions. This action cannot be undone.",
                  ],
                }),
                r.jsxs("div", {
                  className: "flex justify-end gap-2 pt-2",
                  children: [
                    r.jsx("button", {
                      onClick: () => g(!1),
                      className:
                        "px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-all border border-slate-700",
                      children: "Cancel",
                    }),
                    r.jsx("button", {
                      onClick: () => {
                        (n(), g(!1));
                      },
                      className:
                        "px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg transition-all",
                      children: "Yes, Clear All",
                    }),
                  ],
                }),
              ],
            }),
          }),
        v &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm",
            children: r.jsxs("div", {
              className:
                "w-full max-w-md rounded-3xl bg-slate-900 border border-slate-800 p-6 shadow-2xl space-y-4",
              children: [
                r.jsx("h3", {
                  className: "text-base font-bold text-white",
                  children: "Delete Session Record?",
                }),
                r.jsx("p", {
                  className: "text-xs text-slate-400 leading-relaxed",
                  children:
                    "Are you sure you want to remove this specific session from your historical records?",
                }),
                r.jsxs("div", {
                  className: "flex justify-end gap-2 pt-2",
                  children: [
                    r.jsx("button", {
                      onClick: () => y(null),
                      className:
                        "px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-all border border-slate-700",
                      children: "Cancel",
                    }),
                    r.jsx("button", {
                      onClick: () => {
                        (t(v), y(null));
                      },
                      className:
                        "px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white shadow-lg transition-all",
                      children: "Delete Record",
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  },
  zf = ({
    progress: e,
    sessions: t,
    customConfig: n,
    calibration: s,
    activeTab: l,
    onTabChange: a,
    onStartSession: i,
    onUpdateProgress: o,
    onUpdateCustomConfig: c,
    onLaunchCustomSession: h,
    onDeleteSession: g,
    onClearSessions: v,
  }) => {
    const [y, N] = T.useState("standard"),
      b = l ?? y,
      k = a ?? N,
      [z, d] = T.useState(e.activeProgram || "motion"),
      u =
        z === "motion"
          ? e.currentMotionLevel
          : z === "audio-flow"
            ? e.currentAudioLevel || 1
            : AV_LEVEL_KEY[z]
              ? e[AV_LEVEL_KEY[z]] || 1
              : e.currentTwoStepLevel,
      f = Xe.find((w) => w.level === u) || Xe[0],
      x = (w) => {
        o(
          AV_LEVEL_KEY[z]
            ? { [AV_LEVEL_KEY[z]]: w, activeProgram: z }
            : z === "motion"
            ? { currentMotionLevel: w, activeProgram: "motion" }
            : z === "audio-flow"
              ? { currentAudioLevel: w, activeProgram: "audio-flow" }
              : { currentTwoStepLevel: w, activeProgram: "two-step-direction" },
        );
      };
    return r.jsx("div", {
      className:
        "df-page min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans",
      children: r.jsxs("div", {
        className: "max-w-6xl mx-auto space-y-8",
        children: [
          r.jsxs("div", {
            className:
              "df-header flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6",
            children: [
              r.jsxs("div", {
                className: "flex items-center gap-3.5",
                children: [
                  r.jsx("div", {
                    className:
                      "flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-xl text-white",
                    children: r.jsx(zr, { className: "h-6 w-6" }),
                  }),
                  r.jsxs("div", {
                    children: [
                      r.jsxs("div", {
                        className: "flex items-center gap-2",
                        children: [
                          r.jsx("h1", {
                            className:
                              "text-2xl font-black tracking-tight text-white",
                            children: "DorsalFlow",
                          }),
                          r.jsx("span", {
                            className:
                              "rounded-md bg-emerald-950 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-400 border border-emerald-800/60",
                            children: "OPEN NEUROSCIENCE",
                          }),
                        ],
                      }),
                      r.jsx("p", {
                        className: "text-xs text-slate-400",
                        children:
                          "Visual Timing & Motion Contrast Psychophysics • Public Domain",
                      }),
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className:
                  "df-nav flex flex-wrap items-center gap-1.5 rounded-2xl bg-slate-900/90 p-1.5 border border-slate-800 shadow-lg",
                children: [
                  r.jsxs("button", {
                    onClick: () => k("standard"),
                    className: `flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${b === "standard" ? "bg-blue-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
                    children: [
                      r.jsx(Mf, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Standard Protocol" }),
                    ],
                  }),
                  r.jsxs("button", {
                    onClick: () => k("custom"),
                    className: `flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${b === "custom" ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
                    children: [
                      r.jsx(Is, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Custom Lab & Progression" }),
                    ],
                  }),
                  r.jsxs("button", {
                    onClick: () => k("stats"),
                    className: `flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${b === "stats" ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
                    children: [
                      r.jsx(Iu, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Stats & History" }),
                    ],
                  }),
                  r.jsxs("button", {
                    onClick: () => k("guide"),
                    className: `flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all ${b === "guide" ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-800/60"}`,
                    children: [
                      r.jsx(_a, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Protocol & Science Guide" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          b === "standard" &&
            r.jsxs("div", {
              className: "space-y-8 animate-fade-in",
              children: [
                r.jsx("div", {
                  className:
                    "df-hero relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-800/80 p-6 sm:p-8 shadow-2xl backdrop-blur-md",
                  children: r.jsxs("div", {
                    className: "relative z-10 max-w-2xl space-y-4",
                    children: [
                      r.jsxs("div", {
                        className:
                          "inline-flex items-center gap-2 rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400 border border-blue-500/20",
                        children: [
                          r.jsx(rl, { className: "h-3.5 w-3.5" }),
                          r.jsx("span", {
                            children: "Public-Domain Visual Psychophysics",
                          }),
                        ],
                      }),
                      r.jsx("h2", {
                        className:
                          "text-2xl sm:text-3xl font-black text-white leading-tight",
                        children: "Visual Motion & Timing Psychophysics",
                      }),
                      r.jsx("p", {
                        className:
                          "text-xs sm:text-sm text-slate-300 leading-relaxed",
                        children:
                          "Standardized Gabor contrast sensitivity and temporal motion discrimination immersed in broadband visual noise. Evaluates visual signal-to-noise extraction using open scientific protocols (Campbell & Robson 1968; Pelli 1985; Lu & Dosher 1999).",
                      }),
                    ],
                  }),
                }),
                r.jsxs("div", {
                  children: [
                    r.jsx("h3", {
                      className:
                        "text-sm font-bold uppercase tracking-wider text-slate-400 mb-4",
                      children: "Training Programs",
                    }),
                    r.jsxs("div", {
                      className: "grid grid-cols-1 md:grid-cols-2 af-grid3 gap-4",
                      children: [
                        r.jsxs("div", {
                          className:
                            "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between",
                          children: [
                            r.jsxs("div", {
                              children: [
                                r.jsxs("div", {
                                  className:
                                    "flex items-center justify-between",
                                  children: [
                                    r.jsx("div", {
                                      className:
                                        "flex h-10 w-10 items-center justify-center rounded-xl bg-blue-950 text-blue-400 border border-blue-800/50",
                                      children: r.jsx(In, {
                                        className: "h-5 w-5",
                                      }),
                                    }),
                                    r.jsx("span", {
                                      className:
                                        "text-[10px] font-mono text-slate-500",
                                      children: "PHASE 1",
                                    }),
                                  ],
                                }),
                                r.jsx("h4", {
                                  className:
                                    "mt-3 text-base font-bold text-white",
                                  children: "Motion Discrimination",
                                }),
                                r.jsx("p", {
                                  className:
                                    "mt-1 text-xs text-slate-400 leading-relaxed",
                                  children:
                                    "Single moving Gabor pattern figure-ground direction discrimination in broadband visual noise. 20 threshold evaluations across 4 spatial frequency channels.",
                                }),
                              ],
                            }),
                            r.jsxs("button", {
                              onClick: () => i("motion"),
                              className:
                                "flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-xs sm:text-sm font-bold text-white hover:bg-blue-500 active:scale-95 transition-all shadow-lg",
                              children: [
                                r.jsx(cn, { className: "h-4 w-4 fill-white" }),
                                r.jsxs("span", {
                                  children: [
                                    "Launch Motion Discrimination (Level ",
                                    e.currentMotionLevel,
                                    ")",
                                  ],
                                }),
                                r.jsx(an, { className: "h-3.5 w-3.5" }),
                              ],
                            }),
                          ],
                        }),
                        r.jsxs("div", {
                          className:
                            "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between",
                          children: [
                            r.jsxs("div", {
                              children: [
                                r.jsxs("div", {
                                  className:
                                    "flex items-center justify-between",
                                  children: [
                                    r.jsx("div", {
                                      className:
                                        "flex h-10 w-10 items-center justify-center rounded-xl bg-purple-950 text-purple-400 border border-purple-800/50",
                                      children: r.jsx(On, {
                                        className: "h-5 w-5",
                                      }),
                                    }),
                                    r.jsx("span", {
                                      className:
                                        "text-[10px] font-mono text-slate-500",
                                      children: "PHASE 2",
                                    }),
                                  ],
                                }),
                                r.jsx("h4", {
                                  className:
                                    "mt-3 text-base font-bold text-white",
                                  children: "2-Step Direction Memory",
                                }),
                                r.jsx("p", {
                                  className:
                                    "mt-1 text-xs text-slate-400 leading-relaxed",
                                  children:
                                    "Two sequential moving Gabor patterns. Sequential direction response testing temporal ordering and visual motion discrimination.",
                                }),
                              ],
                            }),
                            r.jsxs("button", {
                              onClick: () => i("two-step-direction"),
                              className:
                                "flex items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 text-xs sm:text-sm font-bold text-white hover:bg-purple-500 active:scale-95 transition-all shadow-lg",
                              children: [
                                r.jsx(cn, { className: "h-4 w-4 fill-white" }),
                                r.jsxs("span", {
                                  children: [
                                    "Launch 2-Step Memory (Level ",
                                    e.currentTwoStepLevel,
                                    ")",
                                  ],
                                }),
                                r.jsx(an, { className: "h-3.5 w-3.5" }),
                              ],
                            }),
                          ],
                        }),
                        r.jsxs("div", {
                          className:
                            "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between",
                          children: [
                            r.jsxs("div", {
                              children: [
                                r.jsxs("div", {
                                  className:
                                    "flex items-center justify-between",
                                  children: [
                                    r.jsx("div", {
                                      className:
                                        "flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-950 text-emerald-400 border border-emerald-800/60",
                                      children: r.jsx(AfHeadphones, {
                                        className: "h-5 w-5",
                                      }),
                                    }),
                                    r.jsx("span", {
                                      className:
                                        "text-[10px] font-mono text-slate-500",
                                      children: "AUDIO",
                                    }),
                                  ],
                                }),
                                r.jsx("h4", {
                                  className:
                                    "mt-3 text-base font-bold text-white",
                                  children: "AudioFlow",
                                }),
                                r.jsx("p", {
                                  className:
                                    "mt-1 text-xs text-slate-400 leading-relaxed",
                                  children:
                                    "The same task by ear: a sound sweeps left or right through stereo static, and each run of right answers makes it quieter. 20 threshold evaluations across 4 frequency bands and 5 kinds of static. Headphones needed.",
                                }),
                              ],
                            }),
                            r.jsxs("button", {
                              onClick: () => i("audio-flow"),
                              className:
                                "af-launch flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3 text-xs sm:text-sm font-bold text-white active:scale-95 transition-all shadow-lg",
                              children: [
                                r.jsx(cn, { className: "h-4 w-4 fill-white" }),
                                r.jsxs("span", {
                                  children: [
                                    "Launch AudioFlow (Level ",
                                    e.currentAudioLevel || 1,
                                    ")",
                                  ],
                                }),
                                r.jsx(an, { className: "h-3.5 w-3.5" }),
                              ],
                            }),
                          ],
                        }),
                        avCard("av-flow", "Mixed Discrimination", "Sight and sound at once: a Gabor drifts and a sound sweeps through pink static in the same half second. Did they move the same way or opposite ways? Headphones needed.", e.currentMixedLevel || 1, i),
                        avCard("av-two-step", "Mixed Memory", "Several sight-and-sound pairs in a row, each same way or opposite: hold the run, then answer it in order. Every pair counts on its own. Headphones needed.", e.currentMixedMemLevel || 1, i),
                        rotationCard(i),
                        programsCard(),
                      ],
                    }),
                  ],
                }),
                r.jsxs("div", {
                  className:
                    "rounded-3xl border border-slate-800 bg-slate-900/60 p-6 space-y-4",
                  children: [
                    r.jsxs("div", {
                      className:
                        "flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4",
                      children: [
                        r.jsxs("div", {
                          children: [
                            r.jsx("h3", {
                              className: "text-base font-bold text-white",
                              children: "Complexity Level Matrix (1 – 20)",
                            }),
                            r.jsx("p", {
                              className: "text-xs text-slate-400",
                              children:
                                "Advancement criterion: Mean CS for 2.0 cpd channel ≥ 100 (contrast threshold ≤ 1.0%).",
                            }),
                          ],
                        }),
                        r.jsxs("div", {
                          className: "flex flex-wrap items-center gap-3",
                          children: [
                            r.jsxs("div", {
                              className:
                                "df-tabs flex items-center p-1 rounded-2xl bg-slate-950/80 border border-slate-800",
                              children: [
                                r.jsxs("button", {
                                  onClick: () => d("motion"),
                                  className: `flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${z === "motion" ? "bg-blue-600 text-white shadow-md" : "text-slate-400 hover:text-white"}`,
                                  children: [
                                    r.jsx(In, { className: "h-3.5 w-3.5" }),
                                    r.jsx("span", { children: "Motion" }),
                                    r.jsxs("span", {
                                      className:
                                        "font-mono px-1.5 py-0.2 rounded bg-blue-950 text-[10px] border border-blue-500/40",
                                      children: ["L", e.currentMotionLevel],
                                    }),
                                  ],
                                }),
                                r.jsxs("button", {
                                  onClick: () => d("two-step-direction"),
                                  className: `flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${z === "two-step-direction" ? "bg-purple-600 text-white shadow-md" : "text-slate-400 hover:text-white"}`,
                                  children: [
                                    r.jsx(On, { className: "h-3.5 w-3.5" }),
                                    r.jsx("span", {
                                      children: "2-Step Memory",
                                    }),
                                    r.jsxs("span", {
                                      className:
                                        "font-mono px-1.5 py-0.2 rounded bg-purple-950 text-[10px] border border-purple-500/40",
                                      children: ["L", e.currentTwoStepLevel],
                                    }),
                                  ],
                                }),
                                r.jsxs("button", {
                                  onClick: () => d("audio-flow"),
                                  className: `flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${z === "audio-flow" ? "bg-emerald-600 text-white shadow-md" : "text-slate-400 hover:text-white"}`,
                                  children: [
                                    r.jsx(AfHeadphones, {
                                      className: "h-3.5 w-3.5",
                                    }),
                                    r.jsx("span", { children: "AudioFlow" }),
                                    r.jsxs("span", {
                                      className:
                                        "font-mono px-1.5 py-0.2 rounded bg-emerald-950 text-[10px] border border-emerald-800/60",
                                      children: ["L", e.currentAudioLevel || 1],
                                    }),
                                  ],
                                }),
                                avTab("av-flow", "Mixed", e.currentMixedLevel || 1, z, d),
                                avTab("av-two-step", "Mixed Memory", e.currentMixedMemLevel || 1, z, d),
                              ],
                            }),
                            r.jsxs("div", {
                              className: "text-xs text-slate-400",
                              children: [
                                "Active: ",
                                r.jsxs("strong", {
                                  className:
                                    z === "motion"
                                      ? "text-blue-400 font-mono"
                                      : z === "audio-flow"
                                        ? "text-emerald-400 font-mono"
                                        : AV_LEVEL_KEY[z]
                                          ? "av-text font-mono"
                                          : "text-purple-400 font-mono",
                                  children: ["Level ", u],
                                }),
                                " • ",
                                z === "audio-flow"
                                  ? afLevel(u).sweepName
                                  : AV_LEVEL_KEY[z]
                                    ? f.speedName + " • " + afLevel(u).sweepName
                                    : f.speedName,
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsx("div", {
                      className:
                        "grid grid-cols-4 sm:grid-cols-5 md:grid-cols-10 gap-2",
                      children: Xe.map((w) => {
                        const S = w.level === u;
                        return r.jsxs(
                          "button",
                          {
                            onClick: () => x(w.level),
                            className: `flex flex-col items-center justify-center rounded-xl p-2.5 text-xs font-bold transition-all border ${S ? (z === "motion" ? "border-blue-500 bg-blue-600 text-white shadow-lg scale-105" : AV_LEVEL_KEY[z] ? "av-cell--on text-white shadow-lg scale-105" : z === "audio-flow" ? "border-emerald-500 bg-emerald-600 text-white shadow-lg scale-105" : "border-purple-500 bg-purple-600 text-white shadow-lg scale-105") : "border-slate-800 bg-slate-900/90 text-slate-400 hover:border-slate-700 hover:text-white"}`,
                            children: [
                              r.jsx("span", {
                                className: "font-mono text-sm",
                                children: w.level,
                              }),
                              r.jsxs("span", {
                                className: "text-[9px] opacity-75 font-normal",
                                children: [
                                  (w.backgroundContrast * 100).toFixed(0),
                                  "%",
                                ],
                              }),
                            ],
                          },
                          w.level,
                        );
                      }),
                    }),
                  ],
                }),
              ],
            }),
          b === "custom" &&
            r.jsx(Ef, {
              config: n,
              calibration: s,
              onChangeConfig: c,
              onLaunch: h,
            }),
          b === "stats" &&
            r.jsx(_f, {
              sessions: t,
              onDeleteSession: g,
              onClearSessions: v,
              onStartSession: i,
              onNavigateTab: k,
            }),
          b === "guide" && r.jsx(Pf, {}),
        ],
      }),
    });
  },
  Lf = 1.35,
  Fl = 1.22,
  sc = 0.001,
  lc = 0.5,
  /*
   * The visual programs (Motion Discrimination, 2-Step Direction Memory), set
   * by the player's own thresholds. Mindbuild edit, not upstream: conscious
   * recognition of the flow sits at 0.39-0.41% contrast, and discrimination
   * stays above chance down to about 0.15-0.2%, below awareness. A block
   * starts at 0.5% and never goes above it (0.45% until the moving fine
   * static made every level harder), and the staircase is weighted to settle at 65% correct (Kaernbach
   * 1991): an error steps up WU, a correct answer steps down WD, with
   * log WU / log WD = 0.65 / 0.35. A 3-down/1-up rule can only aim at 79%,
   * which is the edge of awareness rather than below it. The weighted rule
   * reverses often, so a block runs to 12 reversals or its 22 trials.
   */
  WD = 1.12,
  WU = Math.pow(1.12, 0.65 / 0.35),
  VISUAL_STAIRCASE = { initialContrast: 0.005, ceiling: 0.005, weighted: !0, minReversals: 12 };
/*
 * THE ROTATION (RotationSession, below the sessions): the five modes in turns
 * of a few trials each, every mode picking up exactly where it stopped. Mindbuild
 * edit, not upstream.
 *
 * The point is time at the right difficulty. A mode's own session restarts
 * every block's staircase at the easy end (0.5% for sight, 5% for sound) and
 * spends its first trials walking down to the player's level; in the rotation
 * no trial is spent that way:
 *   - between turns a mode keeps its staircase as it stood, mid-block, so a
 *     turn resumes at the contrast the last one ended on;
 *   - a new block starts at the player's last threshold for that condition
 *     (this rotation's, else the most recent session's, by condition, then by
 *     band), past the fast first descent, and the staircase moves on from
 *     there by its usual rule, so each mode still aims at its own target
 *     (65% for sight, below awareness; 79% for sound and the mixed modes);
 *   - and between rotations each mode keeps its place in its list of
 *     conditions, so every band and grain is reached in turn rather than the
 *     first few again each time.
 */
const ROT_KEY = "mindbuild.dorsalflow.rotation",
  ROT_MODES = [
    { id: "motion", name: "Motion Discrimination" },
    { id: "two-step-direction", name: "2-Step Direction Memory" },
    { id: "audio-flow", name: "AudioFlow" },
    { id: "av-flow", name: "Mixed Discrimination" },
    { id: "av-two-step", name: "Mixed Memory" },
    /* The more dorsal programs (programs/), run in an embedded copy of their page. */
    { id: "p-coherence", name: "Global motion", prog: "coherence" },
    { id: "p-ufov", name: "Useful field of view", prog: "ufov" },
    { id: "p-flow", name: "Heading from optic flow", prog: "flow" },
    { id: "p-speed", name: "Speed discrimination", prog: "speed" },
    { id: "p-mot", name: "Multiple object tracking", prog: "mot" },
    { id: "p-walker", name: "Biological motion", prog: "walker" },
    { id: "p-contact", name: "Time to contact", prog: "contact" },
  ],
  /* A block cut off by the end of a rotation counts if it ran this long. */
  ROT_MIN_BLOCK = 6;
function rotLoad() {
  let x = null;
  try {
    x = JSON.parse(localStorage.getItem(ROT_KEY));
  } catch {}
  x = x && typeof x === "object" ? x : {};
  /* A mode added since the choice was saved starts chosen: the choice was
     made among the modes there were. */
  const known = Array.isArray(x.known) ? x.known : ["motion", "two-step-direction", "audio-flow", "av-flow", "av-two-step"],
    modes = Array.isArray(x.modes)
      ? ROT_MODES.map((d) => d.id).filter((m) => x.modes.includes(m) || !known.includes(m))
      : [];
  return {
    modes: modes.length ? modes : ROT_MODES.map((m) => m.id),
    budget: Math.round(Math.min(40, Math.max(4, Number(x.budget) || 10))),
    at: x.at && typeof x.at === "object" ? x.at : {},
  };
}
function rotSave(x) {
  try {
    localStorage.setItem(ROT_KEY, JSON.stringify({ ...x, known: ROT_MODES.map((m) => m.id) }));
  } catch {}
}
function rotConditions(mode) {
  return mode === "audio-flow" ? afConditions() : AV_LEVEL_KEY[mode] ? avConditions() : Mi();
}
/** Where a block's staircase starts: the player's own last threshold on that condition. */
function rotSeed(mode, sessions) {
  return (cond, results) => {
    const pools = [results.slice().reverse()].concat(
      sessions.filter((x) => x.mode === mode).reverse().map((x) => (x.results || []).slice().reverse()),
    );
    for (const pool of pools)
      for (const same of [(r) => r.conditionId === cond.id, (r) => r.testSpatialFreqCpd === cond.testSpatialFreqCpd]) {
        const hit = pool.find(same);
        if (hit && hit.contrastThreshold > 0) return hit.contrastThreshold;
      }
    return 0;
  };
}
function rotStart(rot, cond, base, results) {
  const st = Hn(cond, base),
    seed = rot.seed(cond, results);
  return seed > 0
    ? { ...st, currentContrast: Math.min(st.ceiling, Math.max(sc, seed)), hasHadFirstError: !0 }
    : st;
}
/** A session's opening state: from the rotation's last turn of this mode, or a fresh first block. */
function rotInit(rot, o, base) {
  if (!rot) return { c: 0, g: Hn(o[0], base), results: [] };
  const r0 = rot.resume || {},
    c = Math.min(r0.c || 0, o.length - 1),
    results = (r0.results || []).slice();
  return { c, g: r0.g || rotStart(rot, o[c], base, results), results };
}
/** Count `n` staircase trials into this turn; true once the turn is spent. */
function rotSpent(rot, turn, n) {
  if (!rot) return !1;
  turn.current += n;
  rot.count(n);
  return turn.current >= rot.budget;
}
/** A session's record, as each mode's own summary builds it. */
function dfRecord(mode, level, results) {
  const two = results.filter((H) => H.testSpatialFreqCpd === 2),
    passed = (two.length > 0 ? two.reduce((H, B) => H + B.contrastThreshold, 0) / two.length : 0.05) <= Ti,
    cs = {};
  [0.25, 0.5, 1, 2].forEach((H) => {
    const B = results.filter((Y) => Y.testSpatialFreqCpd === H);
    cs[H] = B.length ? B.reduce((Y, G) => Y + G.contrastSensitivity, 0) / B.length : 0;
  });
  return {
    id: `session-${mode}-${Date.now()}`,
    date: new Date().toISOString(),
    mode,
    complexityLevel: level,
    results,
    meanCSByFreq: cs,
    passedLevel: passed,
    rotation: !0,
  };
}
function Hn(e, t) {
  return {
    condition: e,
    currentContrast: (t == null ? void 0 : t.initialContrast) ?? wu,
    consecutiveCorrect: 0,
    hasHadFirstError: !1,
    reversals: 0,
    lastDirection: null,
    history: [],
    totalTrials: 0,
    maxTrials: (t == null ? void 0 : t.maxTrials) ?? 22,
    minReversals: (t == null ? void 0 : t.minReversals) ?? 5,
    completionRule:
      (t == null ? void 0 : t.completionRule) ?? "adaptive-reversals",
    weighted: !!(t == null ? void 0 : t.weighted),
    ceiling: (t == null ? void 0 : t.ceiling) ?? lc,
    isComplete: !1,
    finalThreshold: null,
    contrastSensitivity: null,
    durationMs: 0,
  };
}
function Pi(e, t, n) {
  const s = t === n;
  let l = e.currentContrast,
    a = e.consecutiveCorrect,
    i = e.hasHadFirstError,
    o = e.reversals,
    c = e.lastDirection,
    h = !1;
  if (e.weighted) {
    /* Fast descent to the first error, then the weighted rule (see VISUAL_STAIRCASE). */
    const top = e.ceiling ?? lc;
    !i
      ? s
        ? ((l = Math.max(sc, e.currentContrast / Lf)), (c = "down"))
        : ((i = !0), (l = Math.min(top, e.currentContrast * WU)), (c = "up"), (o += 1), (h = !0))
      : s
        ? ((l = Math.max(sc, e.currentContrast / WD)), c === "up" && ((o += 1), (h = !0)), (c = "down"))
        : ((l = Math.min(top, e.currentContrast * WU)), c === "down" && ((o += 1), (h = !0)), (c = "up"));
    a = 0;
  } else
  i
    ? s
      ? ((a += 1),
        a >= 3 &&
          ((l = Math.max(sc, e.currentContrast / Fl)),
          c === "up" && ((o += 1), (h = !0)),
          (c = "down"),
          (a = 0)))
      : ((a = 0),
        (l = Math.min(lc, e.currentContrast * Fl)),
        c === "down" && ((o += 1), (h = !0)),
        (c = "up"))
    : s
      ? ((l = Math.max(sc, e.currentContrast / Lf)), (c = "down"))
      : ((i = !0),
        (l = Math.min(lc, e.currentContrast * Fl)),
        (c = "up"),
        (o += 1),
        (h = !0),
        (a = 0));
  const g = {
      trial: e.totalTrials + 1,
      contrast: e.currentContrast,
      direction: t,
      userResponse: n,
      correct: s,
      reversal: h,
    },
    v = [...e.history, g],
    y = e.totalTrials + 1,
    N = e.completionRule || "adaptive-reversals";
  let b = !1;
  N === "fixed-trials"
    ? (b = y >= e.maxTrials)
    : (b = o >= e.minReversals || y >= e.maxTrials);
  let k = null,
    z = null;
  return (
    b && ((k = Df(v, l)), k > 0 && (z = 1 / k)),
    {
      updatedState: {
        ...e,
        currentContrast: l,
        consecutiveCorrect: a,
        hasHadFirstError: i,
        reversals: o,
        lastDirection: c,
        history: v,
        totalTrials: y,
        isComplete: b,
        finalThreshold: k,
        contrastSensitivity: z,
      },
      isCorrect: s,
    }
  );
}
function Df(e, t) {
  const n = e.filter((l) => l.reversal).map((l) => l.contrast);
  if (n.length >= 2) {
    const l = n.length >= 4 ? n.slice(1) : n,
      a = l.reduce((i, o) => i + Math.log(o), 0);
    return Math.exp(a / l.length);
  }
  const s = e.slice(-4).map((l) => l.contrast);
  if (s.length > 0) {
    const l = s.reduce((a, i) => a + Math.log(i), 0);
    return Math.exp(l / s.length);
  }
  return t;
}
function _i(e) {
  const t = e.finalThreshold || e.currentContrast || 0.05,
    n = e.contrastSensitivity || (t > 0 ? 1 / t : 20);
  return {
    conditionId: e.condition.id,
    testSpatialFreqCpd: e.condition.testSpatialFreqCpd,
    noiseGrainScale: e.condition.noiseGrainScale,
    noiseGrainName: e.condition.noiseGrainName,
    backgroundSpatialFreqCpd: e.condition.backgroundSpatialFreqCpd ?? 0,
    octaveOffset: e.condition.octaveOffset ?? 0,
    contrastThreshold: t,
    contrastSensitivity: n,
    trialsCount: e.totalTrials,
    timestamp: new Date().toISOString(),
  };
}
class Ff {
  constructor() {
    it(this, "ctx", null);
  }
  initCtx() {
    if (!this.ctx) {
      const t = window.AudioContext || window.webkitAudioContext;
      this.ctx = new t();
    }
    this.ctx.state === "suspended" && this.ctx.resume();
  }
  playErrorTone() {
    try {
      if ((this.initCtx(), !this.ctx)) return;
      const t = this.ctx.createOscillator(),
        n = this.ctx.createGain();
      ((t.type = "sawtooth"),
        t.frequency.setValueAtTime(260, this.ctx.currentTime),
        t.frequency.exponentialRampToValueAtTime(
          180,
          this.ctx.currentTime + 0.12,
        ),
        n.gain.setValueAtTime(0.25, this.ctx.currentTime),
        n.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.12),
        t.connect(n),
        n.connect(this.ctx.destination),
        t.start(),
        t.stop(this.ctx.currentTime + 0.13));
    } catch {}
  }
  playSuccessChime() {
    try {
      if ((this.initCtx(), !this.ctx)) return;
      const t = this.ctx.createOscillator(),
        n = this.ctx.createGain();
      ((t.type = "sine"),
        t.frequency.setValueAtTime(523.25, this.ctx.currentTime),
        t.frequency.exponentialRampToValueAtTime(
          659.25,
          this.ctx.currentTime + 0.15,
        ),
        n.gain.setValueAtTime(0.2, this.ctx.currentTime),
        n.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25),
        t.connect(n),
        n.connect(this.ctx.destination),
        t.start(),
        t.stop(this.ctx.currentTime + 0.26));
    } catch {}
  }
  playCelebrationSound() {
    try {
      if ((this.initCtx(), !this.ctx)) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((n, s) => {
        if (!this.ctx) return;
        const l = this.ctx.createOscillator(),
          a = this.ctx.createGain(),
          i = this.ctx.currentTime + s * 0.08;
        ((l.type = "triangle"),
          l.frequency.setValueAtTime(n, i),
          a.gain.setValueAtTime(0.18, i),
          a.gain.exponentialRampToValueAtTime(0.001, i + 0.2),
          l.connect(a),
          a.connect(this.ctx.destination),
          l.start(i),
          l.stop(i + 0.21));
      });
    } catch {}
  }
}
const Bn = new Ff(),
  zi = ({
    levelConfig: e,
    conditionIndex: t,
    totalConditions: n,
    testFreqCpd: s,
    noiseGrainName: l,
    currentContrast: a,
    consecutiveCorrect: i = 0,
    hasHadFirstError: o = !1,
    onExit: c,
  }) => {
    const h = (a * 100).toFixed(2);
    return r.jsxs("div", {
      className:
        "df-hud absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 pointer-events-none select-none",
      children: [
        r.jsxs("div", {
          className: "flex items-center gap-3 pointer-events-auto",
          children: [
            r.jsxs("div", {
              className:
                "df-hud__level flex items-center gap-2 rounded-xl bg-slate-900/80 px-3.5 py-2 text-white shadow-lg backdrop-blur-md border border-slate-700/60",
              children: [
                r.jsxs("span", {
                  className:
                    "flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-xs font-black",
                  children: ["L", e.level],
                }),
                r.jsxs("div", {
                  children: [
                    r.jsxs("div", {
                      className: "text-xs font-semibold leading-tight",
                      children: [r.jsx("span", { className: "df-wide", children: "Trial " }), "Block ", t, " of ", n],
                    }),
                    r.jsxs("div", {
                      className:
                        "df-hud__sub text-[10px] text-slate-400 flex items-center gap-1.5",
                      children: [
                        r.jsx("span", { children: e.speedName }),
                        r.jsx("span", { children: "•" }),
                        r.jsxs("span", {
                          children: [
                            "Noise: ",
                            (e.backgroundContrast * 100).toFixed(0),
                            "%",
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            r.jsxs("div", {
              className:
                "hidden sm:flex items-center gap-2 rounded-xl bg-slate-900/70 px-3 py-2 text-white shadow-md backdrop-blur-md border border-slate-700/50 text-xs",
              children: [
                r.jsxs("div", {
                  children: [
                    r.jsx("span", {
                      className: "text-slate-400 text-[10px] block",
                      children: "Test Target",
                    }),
                    r.jsxs("span", {
                      className: "font-mono font-bold text-blue-400",
                      children: [s, " cpd"],
                    }),
                  ],
                }),
                r.jsx("span", { className: "text-slate-600", children: "/" }),
                r.jsxs("div", {
                  children: [
                    r.jsx("span", {
                      className: "text-slate-400 text-[10px] block",
                      children: "Noise Mask",
                    }),
                    r.jsx("span", {
                      className: "font-mono font-medium text-cyan-300",
                      children: l || "Broadband Noise",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        r.jsxs("div", {
          className:
            "df-hud__contrast flex items-center gap-3 rounded-xl bg-slate-900/80 px-4 py-2 text-white shadow-lg backdrop-blur-md border border-slate-700/60",
          children: [
            r.jsx(Ei, { className: "h-4 w-4 text-yellow-400" }),
            r.jsxs("div", {
              className: "text-center",
              children: [
                r.jsx("span", {
                  className:
                    "text-[10px] uppercase tracking-wider text-slate-400 block font-semibold",
                  children: "Contrast",
                }),
                r.jsxs("span", {
                  className:
                    "font-mono text-sm font-black tracking-tight text-white",
                  children: [h, "%"],
                }),
              ],
            }),
            o &&
              r.jsxs("div", {
                className: "border-l border-slate-700 pl-3 text-center",
                children: [
                  r.jsx("span", {
                    className:
                      "text-[9px] uppercase tracking-wider text-slate-400 block font-semibold",
                    children: "Streak",
                  }),
                  r.jsx("div", {
                    className: "flex items-center gap-1 mt-0.5",
                    children: [0, 1, 2].map((g) =>
                      r.jsx(
                        "div",
                        {
                          className: `h-2 w-2 rounded-full transition-all ${g < i ? "bg-emerald-400 ring-2 ring-emerald-500/50 shadow-sm" : "bg-slate-700 border border-slate-600"}`,
                        },
                        g,
                      ),
                    ),
                  }),
                ],
              }),
          ],
        }),
        r.jsx("div", {
          className: "flex items-center gap-3 pointer-events-auto",
          children: r.jsx("button", {
            onClick: c,
            className:
              "df-exit flex h-9 w-9 items-center justify-center rounded-xl bg-red-600/80 text-white shadow-lg hover:bg-red-500 active:scale-95 transition-all backdrop-blur-md border border-red-500/40",
            title: "Exit Session",
            children: r.jsx(Tf, { className: "h-5 w-5" }),
          }),
        }),
      ],
    });
  };
var Li = {};
(function e(t, n, s, l) {
  var a = !!(
      t.Worker &&
      t.Blob &&
      t.Promise &&
      t.OffscreenCanvas &&
      t.OffscreenCanvasRenderingContext2D &&
      t.HTMLCanvasElement &&
      t.HTMLCanvasElement.prototype.transferControlToOffscreen &&
      t.URL &&
      t.URL.createObjectURL
    ),
    i = typeof Path2D == "function" && typeof DOMMatrix == "function",
    o = (function () {
      if (!t.OffscreenCanvas) return !1;
      try {
        var m = new OffscreenCanvas(1, 1),
          p = m.getContext("2d");
        p.fillRect(0, 0, 1, 1);
        var M = m.transferToImageBitmap();
        p.createPattern(M, "no-repeat");
      } catch {
        return !1;
      }
      return !0;
    })();
  function c() {}
  function h(m) {
    var p = n.exports.Promise,
      M = p !== void 0 ? p : t.Promise;
    return typeof M == "function" ? new M(m) : (m(c, c), null);
  }
  var g = (function (m, p) {
      return {
        transform: function (M) {
          if (m) return M;
          if (p.has(M)) return p.get(M);
          var F = new OffscreenCanvas(M.width, M.height),
            _ = F.getContext("2d");
          return (_.drawImage(M, 0, 0), p.set(M, F), F);
        },
        clear: function () {
          p.clear();
        },
      };
    })(o, new Map()),
    v = (function () {
      var m = Math.floor(16.666666666666668),
        p,
        M,
        F = {},
        _ = 0;
      return (
        typeof requestAnimationFrame == "function" &&
        typeof cancelAnimationFrame == "function"
          ? ((p = function (R) {
              var I = Math.random();
              return (
                (F[I] = requestAnimationFrame(function A(H) {
                  _ === H || _ + m - 1 < H
                    ? ((_ = H), delete F[I], R())
                    : (F[I] = requestAnimationFrame(A));
                })),
                I
              );
            }),
            (M = function (R) {
              F[R] && cancelAnimationFrame(F[R]);
            }))
          : ((p = function (R) {
              return setTimeout(R, m);
            }),
            (M = function (R) {
              return clearTimeout(R);
            })),
        { frame: p, cancel: M }
      );
    })(),
    y = (function () {
      var m,
        p,
        M = {};
      function F(_) {
        function R(I, A) {
          _.postMessage({ options: I || {}, callback: A });
        }
        ((_.init = function (A) {
          var H = A.transferControlToOffscreen();
          _.postMessage({ canvas: H }, [H]);
        }),
          (_.fire = function (A, H, B) {
            if (p) return (R(A, null), p);
            var Y = Math.random().toString(36).slice(2);
            return (
              (p = h(function (G) {
                function U(O) {
                  O.data.callback === Y &&
                    (delete M[Y],
                    _.removeEventListener("message", U),
                    (p = null),
                    g.clear(),
                    B(),
                    G());
                }
                (_.addEventListener("message", U),
                  R(A, Y),
                  (M[Y] = U.bind(null, { data: { callback: Y } })));
              })),
              p
            );
          }),
          (_.reset = function () {
            _.postMessage({ reset: !0 });
            for (var A in M) (M[A](), delete M[A]);
          }));
      }
      return function () {
        if (m) return m;
        if (!s && a) {
          var _ = [
            "var CONFETTI, SIZE = {}, module = {};",
            "(" + e.toString() + ")(this, module, true, SIZE);",
            "onmessage = function(msg) {",
            "  if (msg.data.options) {",
            "    CONFETTI(msg.data.options).then(function () {",
            "      if (msg.data.callback) {",
            "        postMessage({ callback: msg.data.callback });",
            "      }",
            "    });",
            "  } else if (msg.data.reset) {",
            "    CONFETTI && CONFETTI.reset();",
            "  } else if (msg.data.resize) {",
            "    SIZE.width = msg.data.resize.width;",
            "    SIZE.height = msg.data.resize.height;",
            "  } else if (msg.data.canvas) {",
            "    SIZE.width = msg.data.canvas.width;",
            "    SIZE.height = msg.data.canvas.height;",
            "    CONFETTI = module.exports.create(msg.data.canvas);",
            "  }",
            "}",
          ].join(`
`);
          try {
            m = new Worker(URL.createObjectURL(new Blob([_])));
          } catch (R) {
            return (
              typeof console < "u" &&
                typeof console.warn == "function" &&
                console.warn("🎊 Could not load worker", R),
              null
            );
          }
          F(m);
        }
        return m;
      };
    })(),
    N = {
      particleCount: 50,
      angle: 90,
      spread: 45,
      startVelocity: 45,
      decay: 0.9,
      gravity: 1,
      drift: 0,
      ticks: 200,
      x: 0.5,
      y: 0.5,
      shapes: ["square", "circle"],
      zIndex: 100,
      colors: [
        "#26ccff",
        "#a25afd",
        "#ff5e7e",
        "#88ff5a",
        "#fcff42",
        "#ffa62d",
        "#ff36ff",
      ],
      disableForReducedMotion: !1,
      scalar: 1,
    };
  function b(m, p) {
    return p ? p(m) : m;
  }
  function k(m) {
    return m != null;
  }
  function z(m, p, M) {
    return b(m && k(m[p]) ? m[p] : N[p], M);
  }
  function d(m) {
    return m < 0 ? 0 : Math.floor(m);
  }
  function u(m, p) {
    return Math.floor(Math.random() * (p - m)) + m;
  }
  function f(m) {
    return parseInt(m, 16);
  }
  function x(m) {
    return m.map(w);
  }
  function w(m) {
    var p = String(m).replace(/[^0-9a-f]/gi, "");
    return (
      p.length < 6 && (p = p[0] + p[0] + p[1] + p[1] + p[2] + p[2]),
      {
        r: f(p.substring(0, 2)),
        g: f(p.substring(2, 4)),
        b: f(p.substring(4, 6)),
      }
    );
  }
  function S(m) {
    var p = z(m, "origin", Object);
    return ((p.x = z(p, "x", Number)), (p.y = z(p, "y", Number)), p);
  }
  function j(m) {
    ((m.width = document.documentElement.clientWidth),
      (m.height = document.documentElement.clientHeight));
  }
  function C(m) {
    var p = m.getBoundingClientRect();
    ((m.width = p.width), (m.height = p.height));
  }
  function X(m) {
    var p = document.createElement("canvas");
    return (
      (p.style.position = "fixed"),
      (p.style.top = "0px"),
      (p.style.left = "0px"),
      (p.style.pointerEvents = "none"),
      (p.style.zIndex = m),
      p
    );
  }
  function D(m, p, M, F, _, R, I, A, H) {
    (m.save(),
      m.translate(p, M),
      m.rotate(R),
      m.scale(F, _),
      m.arc(0, 0, 1, I, A, H),
      m.restore());
  }
  function Z(m) {
    var p = m.angle * (Math.PI / 180),
      M = m.spread * (Math.PI / 180);
    return {
      x: m.x,
      y: m.y,
      wobble: Math.random() * 10,
      wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
      velocity: m.startVelocity * 0.5 + Math.random() * m.startVelocity,
      angle2D: -p + (0.5 * M - Math.random() * M),
      tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
      color: m.color,
      shape: m.shape,
      tick: 0,
      totalTicks: m.ticks,
      decay: m.decay,
      drift: m.drift,
      random: Math.random() + 2,
      tiltSin: 0,
      tiltCos: 0,
      wobbleX: 0,
      wobbleY: 0,
      gravity: m.gravity * 3,
      ovalScalar: 0.6,
      scalar: m.scalar,
      flat: m.flat,
    };
  }
  function W(m, p) {
    ((p.x += Math.cos(p.angle2D) * p.velocity + p.drift),
      (p.y += Math.sin(p.angle2D) * p.velocity + p.gravity),
      (p.velocity *= p.decay),
      p.flat
        ? ((p.wobble = 0),
          (p.wobbleX = p.x + 10 * p.scalar),
          (p.wobbleY = p.y + 10 * p.scalar),
          (p.tiltSin = 0),
          (p.tiltCos = 0),
          (p.random = 1))
        : ((p.wobble += p.wobbleSpeed),
          (p.wobbleX = p.x + 10 * p.scalar * Math.cos(p.wobble)),
          (p.wobbleY = p.y + 10 * p.scalar * Math.sin(p.wobble)),
          (p.tiltAngle += 0.1),
          (p.tiltSin = Math.sin(p.tiltAngle)),
          (p.tiltCos = Math.cos(p.tiltAngle)),
          (p.random = Math.random() + 2)));
    var M = p.tick++ / p.totalTicks,
      F = p.x + p.random * p.tiltCos,
      _ = p.y + p.random * p.tiltSin,
      R = p.wobbleX + p.random * p.tiltCos,
      I = p.wobbleY + p.random * p.tiltSin;
    if (
      ((m.fillStyle =
        "rgba(" +
        p.color.r +
        ", " +
        p.color.g +
        ", " +
        p.color.b +
        ", " +
        (1 - M) +
        ")"),
      m.beginPath(),
      i &&
        p.shape.type === "path" &&
        typeof p.shape.path == "string" &&
        Array.isArray(p.shape.matrix))
    )
      m.fill(
        se(
          p.shape.path,
          p.shape.matrix,
          p.x,
          p.y,
          Math.abs(R - F) * 0.1,
          Math.abs(I - _) * 0.1,
          (Math.PI / 10) * p.wobble,
        ),
      );
    else if (p.shape.type === "bitmap") {
      var A = (Math.PI / 10) * p.wobble,
        H = Math.abs(R - F) * 0.1,
        B = Math.abs(I - _) * 0.1,
        Y = p.shape.bitmap.width * p.scalar,
        G = p.shape.bitmap.height * p.scalar,
        U = new DOMMatrix([
          Math.cos(A) * H,
          Math.sin(A) * H,
          -Math.sin(A) * B,
          Math.cos(A) * B,
          p.x,
          p.y,
        ]);
      U.multiplySelf(new DOMMatrix(p.shape.matrix));
      var O = m.createPattern(g.transform(p.shape.bitmap), "no-repeat");
      (O.setTransform(U),
        (m.globalAlpha = 1 - M),
        (m.fillStyle = O),
        m.fillRect(p.x - Y / 2, p.y - G / 2, Y, G),
        (m.globalAlpha = 1));
    } else if (p.shape === "circle")
      m.ellipse
        ? m.ellipse(
            p.x,
            p.y,
            Math.abs(R - F) * p.ovalScalar,
            Math.abs(I - _) * p.ovalScalar,
            (Math.PI / 10) * p.wobble,
            0,
            2 * Math.PI,
          )
        : D(
            m,
            p.x,
            p.y,
            Math.abs(R - F) * p.ovalScalar,
            Math.abs(I - _) * p.ovalScalar,
            (Math.PI / 10) * p.wobble,
            0,
            2 * Math.PI,
          );
    else if (p.shape === "star")
      for (
        var V = (Math.PI / 2) * 3,
          ce = 4 * p.scalar,
          ve = 8 * p.scalar,
          de = p.x,
          le = p.y,
          me = 5,
          be = Math.PI / me;
        me--;
      )
        ((de = p.x + Math.cos(V) * ve),
          (le = p.y + Math.sin(V) * ve),
          m.lineTo(de, le),
          (V += be),
          (de = p.x + Math.cos(V) * ce),
          (le = p.y + Math.sin(V) * ce),
          m.lineTo(de, le),
          (V += be));
    else
      (m.moveTo(Math.floor(p.x), Math.floor(p.y)),
        m.lineTo(Math.floor(p.wobbleX), Math.floor(_)),
        m.lineTo(Math.floor(R), Math.floor(I)),
        m.lineTo(Math.floor(F), Math.floor(p.wobbleY)));
    return (m.closePath(), m.fill(), p.tick < p.totalTicks);
  }
  function K(m, p, M, F, _) {
    var R = p.slice(),
      I = m.getContext("2d"),
      A,
      H,
      B = h(function (Y) {
        function G() {
          ((A = H = null),
            I.clearRect(0, 0, F.width, F.height),
            g.clear(),
            _(),
            Y());
        }
        function U() {
          (s &&
            !(F.width === l.width && F.height === l.height) &&
            ((F.width = m.width = l.width), (F.height = m.height = l.height)),
            !F.width &&
              !F.height &&
              (M(m), (F.width = m.width), (F.height = m.height)),
            I.clearRect(0, 0, F.width, F.height),
            (R = R.filter(function (O) {
              return W(I, O);
            })),
            R.length ? (A = v.frame(U)) : G());
        }
        ((A = v.frame(U)), (H = G));
      });
    return {
      addFettis: function (Y) {
        return ((R = R.concat(Y)), B);
      },
      canvas: m,
      promise: B,
      reset: function () {
        (A && v.cancel(A), H && H());
      },
    };
  }
  function q(m, p) {
    var M = !m,
      F = !!z(p || {}, "resize"),
      _ = !1,
      R = z(p, "disableForReducedMotion", Boolean),
      I = a && !!z(p || {}, "useWorker"),
      A = I ? y() : null,
      H = M ? j : C,
      B = m && A ? !!m.__confetti_initialized : !1,
      Y =
        typeof matchMedia == "function" &&
        matchMedia("(prefers-reduced-motion)").matches,
      G;
    function U(V, ce, ve) {
      for (
        var de = z(V, "particleCount", d),
          le = z(V, "angle", Number),
          me = z(V, "spread", Number),
          be = z(V, "startVelocity", Number),
          Vt = z(V, "decay", Number),
          sl = z(V, "gravity", Number),
          ll = z(V, "drift", Number),
          Fi = z(V, "colors", x),
          u0 = z(V, "ticks", Number),
          Ri = z(V, "shapes"),
          p0 = z(V, "scalar"),
          h0 = !!z(V, "flat"),
          Ai = S(V),
          Ii = de,
          al = [],
          f0 = m.width * Ai.x,
          m0 = m.height * Ai.y;
        Ii--;
      )
        al.push(
          Z({
            x: f0,
            y: m0,
            angle: le,
            spread: me,
            startVelocity: be,
            color: Fi[Ii % Fi.length],
            shape: Ri[u(0, Ri.length)],
            ticks: u0,
            decay: Vt,
            gravity: sl,
            drift: ll,
            scalar: p0,
            flat: h0,
          }),
        );
      return G ? G.addFettis(al) : ((G = K(m, al, H, ce, ve)), G.promise);
    }
    function O(V) {
      var ce = R || z(V, "disableForReducedMotion", Boolean),
        ve = z(V, "zIndex", Number);
      if (ce && Y)
        return h(function (be) {
          be();
        });
      (M && G
        ? (m = G.canvas)
        : M && !m && ((m = X(ve)), document.body.appendChild(m)),
        F && !B && H(m));
      var de = { width: m.width, height: m.height };
      (A && !B && A.init(m), (B = !0), A && (m.__confetti_initialized = !0));
      function le() {
        if (A) {
          var be = {
            getBoundingClientRect: function () {
              if (!M) return m.getBoundingClientRect();
            },
          };
          (H(be),
            A.postMessage({ resize: { width: be.width, height: be.height } }));
          return;
        }
        de.width = de.height = null;
      }
      function me() {
        ((G = null),
          F && ((_ = !1), t.removeEventListener("resize", le)),
          M &&
            m &&
            (document.body.contains(m) && document.body.removeChild(m),
            (m = null),
            (B = !1)));
      }
      return (
        F && !_ && ((_ = !0), t.addEventListener("resize", le, !1)),
        A ? A.fire(V, de, me) : U(V, de, me)
      );
    }
    return (
      (O.reset = function () {
        (A && A.reset(), G && G.reset());
      }),
      O
    );
  }
  var Q;
  function J() {
    return (Q || (Q = q(null, { useWorker: !0, resize: !0 })), Q);
  }
  function se(m, p, M, F, _, R, I) {
    var A = new Path2D(m),
      H = new Path2D();
    H.addPath(A, new DOMMatrix(p));
    var B = new Path2D();
    return (
      B.addPath(
        H,
        new DOMMatrix([
          Math.cos(I) * _,
          Math.sin(I) * _,
          -Math.sin(I) * R,
          Math.cos(I) * R,
          M,
          F,
        ]),
      ),
      B
    );
  }
  function E(m) {
    if (!i) throw new Error("path confetti are not supported in this browser");
    var p, M;
    typeof m == "string" ? (p = m) : ((p = m.path), (M = m.matrix));
    var F = new Path2D(p),
      _ = document.createElement("canvas"),
      R = _.getContext("2d");
    if (!M) {
      for (var I = 1e3, A = I, H = I, B = 0, Y = 0, G, U, O = 0; O < I; O += 2)
        for (var V = 0; V < I; V += 2)
          R.isPointInPath(F, O, V, "nonzero") &&
            ((A = Math.min(A, O)),
            (H = Math.min(H, V)),
            (B = Math.max(B, O)),
            (Y = Math.max(Y, V)));
      ((G = B - A), (U = Y - H));
      var ce = 10,
        ve = Math.min(ce / G, ce / U);
      M = [
        ve,
        0,
        0,
        ve,
        -Math.round(G / 2 + A) * ve,
        -Math.round(U / 2 + H) * ve,
      ];
    }
    return { type: "path", path: p, matrix: M };
  }
  function P(m) {
    var p,
      M = 1,
      F = "#000000",
      _ =
        '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
    typeof m == "string"
      ? (p = m)
      : ((p = m.text),
        (M = "scalar" in m ? m.scalar : M),
        (_ = "fontFamily" in m ? m.fontFamily : _),
        (F = "color" in m ? m.color : F));
    var R = 10 * M,
      I = "" + R + "px " + _,
      A = new OffscreenCanvas(R, R),
      H = A.getContext("2d");
    H.font = I;
    var B = H.measureText(p),
      Y = Math.ceil(B.actualBoundingBoxRight + B.actualBoundingBoxLeft),
      G = Math.ceil(B.actualBoundingBoxAscent + B.actualBoundingBoxDescent),
      U = 2,
      O = B.actualBoundingBoxLeft + U,
      V = B.actualBoundingBoxAscent + U;
    ((Y += U + U),
      (G += U + U),
      (A = new OffscreenCanvas(Y, G)),
      (H = A.getContext("2d")),
      (H.font = I),
      (H.fillStyle = F),
      H.fillText(p, O, V));
    var ce = 1 / M;
    return {
      type: "bitmap",
      bitmap: A.transferToImageBitmap(),
      matrix: [ce, 0, 0, ce, (-Y * ce) / 2, (-G * ce) / 2],
    };
  }
  ((n.exports = function () {
    return J().apply(this, arguments);
  }),
    (n.exports.reset = function () {
      J().reset();
    }),
    (n.exports.create = q),
    (n.exports.shapeFromPath = E),
    (n.exports.shapeFromText = P));
})(
  (function () {
    return typeof window < "u" ? window : typeof self < "u" ? self : this || {};
  })(),
  Li,
  !1,
);
const Di = Li.exports;
Li.exports.create;
/* ================================================================
   AudioFlow — DorsalFlow's motion-in-noise task, heard instead of seen.
   ================================================================

   Written into this build by hand: there is no source for DorsalFlow here,
   only its bundle, so the mode lives beside the visual ones in the same file
   and runs on the same machinery — the staircase (Hn / Pi / _i), the level
   table (Xe), the session record, the history and the level matrix.

   A trial: a band of noise sweeps left or right across the head while static
   plays in both ears, and the answer is which way it went. The staircase
   variable is the sweep's level, in the same unit the visual modes call
   contrast, so the same pass rule applies: a threshold of 1.0% or below on
   the 2.0 key, which here is the high band.

   What the level table means for the ear:
     • backgroundContrast (4–25%) is the static's level. Louder static at the
       same sweep level is a lower signal-to-noise ratio, just as more visual
       noise at the same Gabor contrast is.
     • patternSpeedHz picks how far the sound travels: the faster the visual
       drift, the shorter the sweep, so the movement is smaller and harder to
       hear. From Level 5 up the sweep's centre is also jittered, so where it
       starts or stops no longer gives the direction away.

   Headphones are needed: the movement is carried by the difference between
   the ears (interaural time and level), which speakers mix away. */
const AF_SWEEPS = {
    6: { span: 1.6, name: "Wide sweep (±80%)" },
    8.5: { span: 1.2, name: "Broad sweep (±60%)" },
    11: { span: 0.9, name: "Medium sweep (±45%)" },
    13.5: { span: 0.64, name: "Narrow sweep (±32%)" },
    16: { span: 0.44, name: "Fine sweep (±22%)" },
  },
  /* Keyed by the visual channels' cpd values, so meanCSByFreq, the history
     and the pass rule read an audio session without being taught a new
     shape. The key is only a slot; the band is what is played. */
  AF_BANDS = [
    { key: 0.25, lo: 200, hi: 8000, name: "Broadband 0.2–8 kHz" },
    { key: 0.5, lo: 300, hi: 900, name: "Low band 0.3–0.9 kHz" },
    { key: 1, lo: 800, hi: 2500, name: "Mid band 0.8–2.5 kHz" },
    { key: 2, lo: 3000, hi: 8000, name: "High band 3–8 kHz" },
  ],
  /* The visual noise has five grains; the static has five textures. */
  AF_TEXTURES = [
    { scale: 1, name: "White Static" },
    { scale: 2, name: "Pink Static" },
    { scale: 3, name: "Brown Rumble" },
    { scale: 4, name: "Crackle Static" },
    { scale: 5, name: "Flutter Static" },
  ],
  AF_PRE_S = 0.35,
  AF_POST_S = 0.15,
  AF_FADE_S = 0.04,
  /* Largest interaural delay, at the far left or right: about a head's. */
  AF_ITD_S = 66e-5,
  AF_BAND_KEY = Object.fromEntries(AF_BANDS.map((b) => [b.key, b.name]));
function afLevel(e) {
  const t = Xe.find((s) => s.level === e) || Xe[0],
    n = AF_SWEEPS[t.patternSpeedHz] || AF_SWEEPS[6];
  return {
    ...t,
    sweepSpan: n.span,
    sweepName: n.name,
    jitter: t.level >= 5 ? 0.6 : 0,
  };
}
function afConditions() {
  const e = [];
  let t = 1;
  for (const n of AF_BANDS)
    for (const s of AF_TEXTURES)
      e.push({
        id: `af-cond-${n.key}-noise-s${s.scale}`,
        testSpatialFreqCpd: n.key,
        bandName: n.name,
        bandLoHz: n.lo,
        bandHiHz: n.hi,
        noiseGrainScale: s.scale,
        noiseGrainName: s.name,
        backgroundSpatialFreqCpd: 0,
        octaveOffset: 0,
        conditionIndex: t++,
      });
  return e;
}
/* Signal level and static level, both RMS per ear before the master gain.
   The sweep level is capped so the staircase's ceiling cannot clip. */
function afSignalRms(e) {
  return Math.min(0.2, e * 2);
}
function afNoiseRms(e) {
  return 0.02 * Math.sqrt(e.backgroundContrast / 0.04);
}
function afFillTexture(e, t, n) {
  const s = e.length,
    l = () => Math.random() * 2 - 1;
  if (t === 2) {
    let a = 0, i = 0, o = 0, c = 0, h = 0, g = 0, v = 0;
    for (let y = 0; y < s; y++) {
      const N = l();
      ((a = 0.99886 * a + N * 0.0555179),
        (i = 0.99332 * i + N * 0.0750759),
        (o = 0.969 * o + N * 0.153852),
        (c = 0.8665 * c + N * 0.3104856),
        (h = 0.55 * h + N * 0.5329522),
        (g = -0.7616 * g - N * 0.016898),
        (e[y] = a + i + o + c + h + g + v + N * 0.5362),
        (v = N * 0.115926));
    }
  } else if (t === 3) {
    let a = 0;
    for (let i = 0; i < s; i++) ((a = (a + 0.02 * l()) / 1.02), (e[i] = a));
  } else if (t === 4) {
    let a = 0;
    for (; a < s; ) {
      const i = Math.floor(n * (0.008 + Math.random() * 0.032)),
        o = Math.random() < 0.4;
      for (let c = 0; c < i && a < s; c++, a++) e[a] = o ? l() : l() * 0.08;
    }
  } else if (t === 5) {
    let a = 0,
      i = 8;
    for (let o = 0; o < s; o++)
      ((i = Math.min(12, Math.max(4, i + (Math.random() - 0.5) * 0.02))),
        (a += (2 * Math.PI * i) / n),
        (e[o] = l() * (0.15 + 0.85 * (0.5 + 0.5 * Math.sin(a)))));
  } else for (let a = 0; a < s; a++) e[a] = l();
  let a = 0;
  for (let o = 0; o < s; o++) a += e[o] * e[o];
  const i = Math.sqrt(a / s) || 1;
  for (let o = 0; o < s; o++) e[o] /= i;
}
/* RBJ biquad, run in place. Two highpass and two lowpass passes cut the band
   steeply enough that the low band carries no high-frequency level cue. */
function afBiquad(e, t, n, s) {
  const l = (2 * Math.PI * Math.min(n, s / 2 - 100)) / s,
    a = Math.sin(l) / (2 * Math.SQRT1_2),
    i = Math.cos(l),
    o = 1 + a,
    c = t === "highpass" ? (1 + i) / 2 : (1 - i) / 2,
    h = t === "highpass" ? -(1 + i) : 1 - i,
    g = (-2 * i) / o,
    v = (1 - a) / o;
  let y = 0, N = 0, b = 0, k = 0;
  for (let z = 0; z < e.length; z++) {
    const d = e[z],
      u = (c / o) * d + (h / o) * y + (c / o) * N - g * b - v * k;
    ((N = y), (y = d), (k = b), (b = u), (e[z] = u));
  }
}
class AfEngine {
  constructor() {
    ((this.ctx = null), (this.beds = {}), (this.white = null), (this.live = []));
  }
  init() {
    if (!this.ctx) {
      const e = window.AudioContext || window.webkitAudioContext;
      ((this.ctx = new e()),
        (this.master = this.ctx.createGain()),
        (this.master.gain.value = 0.9),
        this.master.connect(this.ctx.destination));
    }
    return (this.ctx.state === "suspended" && this.ctx.resume(), this.ctx);
  }
  /* Four seconds of static per texture, made once. The two ears get
     independent noise, so the static sits everywhere and points nowhere. */
  bed(e) {
    if (this.beds[e]) return this.beds[e];
    const t = this.ctx.sampleRate,
      n = this.ctx.createBuffer(2, Math.floor(t * 4), t);
    for (let s = 0; s < 2; s++) afFillTexture(n.getChannelData(s), e, t);
    return (this.beds[e] = n);
  }
  /* Two seconds of the band's noise, filtered here and scaled to unit RMS
     afterwards, so a sweep level is the same loudness in every band. The
     first 50 ms are cut: the filters are still settling there. */
  bandBuffer(e) {
    const t = `${e.bandLoHz}-${e.bandHiHz}`;
    if ((this.white || (this.white = {}), this.white[t])) return this.white[t];
    const n = this.ctx.sampleRate,
      s = Math.floor(n * 0.05),
      l = new Float32Array(Math.floor(n * 2) + s);
    afFillTexture(l, 1, n);
    for (const [c, h] of [
      ["highpass", e.bandLoHz],
      ["highpass", e.bandLoHz],
      ["lowpass", e.bandHiHz],
      ["lowpass", e.bandHiHz],
    ])
      afBiquad(l, c, h, n);
    const a = this.ctx.createBuffer(1, l.length - s, n),
      i = a.getChannelData(0);
    i.set(l.subarray(s));
    let o = 0;
    for (let c = 0; c < i.length; c++) o += i[c] * i[c];
    const c = Math.sqrt(o / i.length) || 1;
    for (let h = 0; h < i.length; h++) i[h] /= c;
    return (this.white[t] = a);
  }
  /* Static that runs for a whole session rather than one trial: the mixed
     modes play pink static under everything, so the ear never gets a silent
     gap to hear a sweep start against. Kept apart from `live`, which every
     trial stops. */
  startBed(scale, rms) {
    const l = this.init();
    this.stopBed();
    const v = l.createBufferSource();
    ((v.buffer = this.bed(scale)), (v.loop = !0));
    const y = l.createGain();
    (y.gain.setValueAtTime(0, l.currentTime),
      y.gain.linearRampToValueAtTime(rms, l.currentTime + 0.4),
      v.connect(y),
      y.connect(this.master),
      v.start(),
      (this.bedSrc = v));
  }
  stopBed() {
    if (this.bedSrc) {
      try { this.bedSrc.stop(); } catch {}
      this.bedSrc = null;
    }
  }
  stop() {
    for (const e of this.live)
      try {
        e.stop();
      } catch {}
    this.live = [];
  }
  close() {
    (this.stop(), this.stopBed(), this.ctx && this.ctx.close().catch(() => {}), (this.ctx = null));
  }
  /* Schedules one trial and says, in ms from now, when the sweep ends. */
  play({ condition: e, level: t, contrast: n, direction: s, noBed: nb }) {
    const l = this.init();
    this.stop();
    const a = l.currentTime + 0.05,
      i = a + AF_PRE_S,
      o = Ea / 1e3,
      c = i + o,
      h = c + AF_POST_S,
      g = nb ? 0 : afNoiseRms(t),
      v = l.createBufferSource();
    v.buffer = this.bed(nb ? 2 : e.noiseGrainScale);
    const y = l.createGain();
    (y.gain.setValueAtTime(0, a),
      y.gain.linearRampToValueAtTime(g, a + AF_FADE_S),
      y.gain.setValueAtTime(g, h - AF_FADE_S),
      y.gain.linearRampToValueAtTime(0, h),
      v.connect(y),
      y.connect(this.master),
      v.start(a, Math.random() * (v.buffer.duration - (h - a) - 0.1)),
      v.stop(h + 0.05));
    const N = l.createBufferSource();
    N.buffer = this.bandBuffer(e);
    const b = N,
      z = afSignalRms(n),
      d = 129,
      u = new Float32Array(d),
      f = Math.min(0.025, o / 4);
    for (let P = 0; P < d; P++) {
      const m = (P / (d - 1)) * o,
        p = m < f ? m / f : m > o - f ? (o - m) / f : 1;
      u[P] = z * (0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, Math.min(1, p))));
    }
    const x = l.createGain();
    (x.gain.setValueAtTime(0, a), x.gain.setValueCurveAtTime(u, i, o), b.connect(x));
    const w = s === "right" ? 1 : -1,
      S = t.sweepSpan,
      j = (Math.random() * 2 - 1) * Math.max(0, 1 - S / 2) * t.jitter,
      C = j - (w * S) / 2,
      X = j + (w * S) / 2,
      D = 64,
      Z = new Float32Array(D),
      W = new Float32Array(D),
      K = new Float32Array(D),
      q = new Float32Array(D);
    for (let P = 0; P < D; P++) {
      const m = C + ((X - C) * P) / (D - 1),
        p = ((m + 1) * Math.PI) / 4;
      ((Z[P] = Math.cos(p)),
        (W[P] = Math.sin(p)),
        (K[P] = Math.max(0, m) * AF_ITD_S),
        (q[P] = Math.max(0, -m) * AF_ITD_S));
    }
    const Q = l.createChannelMerger(2);
    [
      [Z, K, 0],
      [W, q, 1],
    ].forEach(([P, m, p]) => {
      const M = l.createDelay(0.01),
        F = l.createGain();
      (M.delayTime.setValueAtTime(m[0], a),
        M.delayTime.setValueCurveAtTime(m, i, o),
        F.gain.setValueAtTime(P[0], a),
        F.gain.setValueCurveAtTime(P, i, o),
        x.connect(M),
        M.connect(F),
        F.connect(Q, 0, p));
    });
    return (
      Q.connect(this.master),
      N.start(a, Math.random()),
      N.stop(c + 0.02),
      (this.live = [v, N]),
      { offsetMs: (c - l.currentTime) * 1e3 }
    );
  }
}
const AfHeadphones = ({ className: e }) =>
    r.jsxs("svg", {
      className: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        r.jsx("path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" }),
      ],
    }),
  AfSession = ({ complexityLevel: e, onFinishSession: n, onExit: s, rotation: rot }) => {
    const l = T.useRef(null),
      i = T.useMemo(() => afLevel(e), [e]),
      o = T.useRef(afConditions()).current,
      rot0 = T.useMemo(() => rotInit(rot, o), []),
      turn = T.useRef(0),
      [gone, setGone] = T.useState(!1),
      [c, h] = T.useState(rot0.c),
      [g, v] = T.useState(rot0.g),
      y = T.useRef(rot0.results),
      [N, b] = T.useState(!1),
      [k, z] = T.useState(null),
      [d, u] = T.useState(null),
      [w, S] = T.useState("idle"),
      [j, C] = T.useState("left"),
      [X, D] = T.useState(null),
      [Z, W] = T.useState(null),
      Q = T.useRef(null),
      R = T.useRef(null);
    l.current || (l.current = new AfEngine());
    const clear = () => {
      (Q.current && (clearTimeout(Q.current), (Q.current = null)),
        R.current && (clearTimeout(R.current), (R.current = null)));
    };
    T.useEffect(() => () => (clear(), l.current.close()), []);
    const intro = !rot && w === "idle" && c === 0 && g.totalTrials === 0,
      J = T.useCallback(() => {
      clear();
      const p = Math.random() < 0.5 ? "left" : "right";
      (C(p), D(null), W(null), S("presenting"));
      const { offsetMs: M } = l.current.play({
        condition: g.condition,
        level: i,
        contrast: g.currentContrast,
        direction: p,
      });
      R.current = window.setTimeout(() => {
        ((R.current = null),
          S((F) => (F === "presenting" ? "waiting_response" : F)));
      }, M + 20);
    }, [g, i]);
    /* The hub hides a trainer it has covered by firing visibilitychange, as a
       backgrounded tab does. A trial cut off by it is dropped, not scored,
       and a fresh one starts on return. */
    T.useEffect(() => {
      const p = () => {
        document.hidden
          ? !N && !intro && w !== "paused" &&
            (clear(), l.current.stop(), u(null), S("paused"))
          : w === "paused" && J();
      };
      return (
        document.addEventListener("visibilitychange", p),
        () => document.removeEventListener("visibilitychange", p)
      );
    }, [w, J, N, intro]);
    const se = T.useCallback(
        (p) => {
          const M = p.filter((H) => H.testSpatialFreqCpd === 2),
            F =
              (M.length > 0
                ? M.reduce((H, B) => H + B.contrastThreshold, 0) / M.length
                : 0.05) <= Ti,
            I = {};
          [0.25, 0.5, 1, 2].forEach((H) => {
            const B = p.filter((Y) => Y.testSpatialFreqCpd === H);
            I[H] = B.length
              ? B.reduce((Y, G) => Y + G.contrastSensitivity, 0) / B.length
              : 0;
          });
          const A = {
            id: `session-audio-${Date.now()}`,
            date: new Date().toISOString(),
            mode: "audio-flow",
            complexityLevel: e,
            results: p,
            meanCSByFreq: I,
            passedLevel: F,
          };
          if ((z(A), b(!0), n(A), F)) {
            Bn.playCelebrationSound();
            try {
              Di({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            } catch {}
          }
        },
        [e, n],
      ),
      E = T.useCallback(() => {
        (clear(), l.current.stop(),
          rot
            ? rot.onEnd({ c, g, results: y.current })
            : (y.current.length > 0 && !N && se(y.current), s()));
      }, [se, N, s, rot, c, g]),
      P = T.useCallback(
        (p) => {
          if (w !== "presenting" && w !== "waiting_response") return;
          (clear(), l.current.stop(), S("idle"), W(p));
          const { updatedState: M, isCorrect: F } = Pi(g, j, p),
            out = rotSpent(rot, turn, 1);
          if (
            (D(F ? "correct" : "incorrect"),
            F || Bn.playErrorTone(),
            M.isComplete)
          ) {
            const _ = { ..._i(M), bandName: M.condition.bandName };
            y.current.push(_);
            const I = c + 1;
            if (I < o.length) {
              const A = o[I],
                G = rot ? rotStart(rot, A, void 0, y.current) : Hn(A);
              (h(I),
                v(G),
                u({ blockNumber: I + 1, band: A.bandName, noise: A.noiseGrainName }),
                (Q.current = window.setTimeout(() => u(null), 1100)),
                out &&
                  (setGone(!0),
                  (R.current = window.setTimeout(() => rot.onYield({ c: I, g: G, results: y.current }), 1100))));
            } else se(y.current);
          } else
            (v(M),
              out &&
                (setGone(!0),
                (R.current = window.setTimeout(() => rot.onYield({ c, g: M, results: y.current }), 450))));
        },
        [w, j, g, c, o, se, rot],
      );
    /* The next trial waits for the staircase's new state to land, so it is
       played at the level the answer just set. */
    T.useEffect(() => {
      if (N || d || w !== "idle" || intro || gone || document.hidden) return;
      const p = window.setTimeout(J, 450);
      return () => clearTimeout(p);
    }, [g, d, w, N, J, intro, gone]);
    T.useEffect(() => {
      const p = (M) => {
        N ||
          (M.key === "ArrowLeft" || M.key === "a" || M.key === "A"
            ? (M.preventDefault(), P("left"))
            : M.key === "ArrowRight" || M.key === "d" || M.key === "D"
              ? (M.preventDefault(), P("right"))
              : M.key === " " &&
                w === "idle" &&
                c === 0 &&
                g.totalTrials === 0 &&
                (M.preventDefault(), J()));
      };
      return (
        window.addEventListener("keydown", p),
        () => window.removeEventListener("keydown", p)
      );
    }, [P, w, g, J, N, c]);
    const m = (w === "presenting" || w === "waiting_response") && !d;
    return r.jsxs("div", {
      className: "af-stage select-none",
      children: [
        !N &&
          r.jsxs("div", {
            className: "af-hud",
            children: [
              r.jsxs("div", {
                children: [
                  r.jsxs("div", {
                    className: "af-hud__title",
                    children: ["AudioFlow • Level ", i.level],
                  }),
                  r.jsxs("div", {
                    className: "af-hud__sub",
                    children: [
                      i.sweepName,
                      " • Static ",
                      (i.backgroundContrast * 100).toFixed(0),
                      "%",
                    ],
                  }),
                  r.jsxs("div", {
                    className: "af-hud__sub",
                    children: [
                      "Block ",
                      c + 1,
                      " of ",
                      o.length,
                      " • ",
                      g.condition.bandName,
                      " • ",
                      g.condition.noiseGrainName,
                    ],
                  }),
                ],
              }),
              r.jsxs("div", {
                className: "af-hud__right",
                children: [
                  r.jsxs("div", {
                    className: "af-hud__sub",
                    children: [
                      "Sweep level ",
                      r.jsxs("strong", {
                        children: [(g.currentContrast * 100).toFixed(2), "%"],
                      }),
                    ],
                  }),
                  r.jsx("button", {
                    onClick: E,
                    className: "af-btn af-btn--ghost",
                    children: "Exit",
                  }),
                ],
              }),
            ],
          }),
        r.jsxs("div", {
          className: "af-centre",
          children: [
            r.jsx("div", {
              className: `af-ring${w === "presenting" ? " af-ring--on" : ""}`,
              children: r.jsx(AfHeadphones, { className: "af-ring__icon" }),
            }),
            r.jsx("div", {
              className: "af-prompt",
              children:
                w === "presenting"
                  ? "Listening…"
                  : w === "waiting_response"
                    ? "Which way did it move?"
                    : w === "paused"
                      ? "Paused"
                      : " ",
            }),
          ],
        }),
        d &&
          r.jsx("div", {
            className: "af-overlay af-overlay--soft",
            children: r.jsxs("div", {
              className: "af-card af-card--small",
              children: [
                r.jsx("span", { className: "af-kicker", children: "Block Complete" }),
                r.jsxs("h3", {
                  className: "af-h3",
                  children: ["Block ", d.blockNumber, " of ", o.length],
                }),
                r.jsxs("p", {
                  className: "af-mono",
                  children: [d.band, " • ", d.noise],
                }),
                r.jsx("span", {
                  className: "af-chip",
                  children: rot ? "Next block starts at your last threshold" : "Independent Staircase • Resetting to 5.0%",
                }),
              ],
            }),
          }),
        intro &&
          r.jsx("div", {
            className: "af-overlay",
            children: r.jsxs("div", {
              className: "af-card",
              children: [
                r.jsx("div", {
                  className: "af-badge",
                  children: r.jsx(AfHeadphones, { className: "h-7 w-7" }),
                }),
                r.jsxs("h2", {
                  className: "af-h2",
                  children: ["AudioFlow: Level ", i.level],
                }),
                r.jsxs("p", {
                  className: "af-dim",
                  children: [
                    i.sweepName,
                    " • Static ",
                    (i.backgroundContrast * 100).toFixed(0),
                    "% • ",
                    o.length,
                    " blocks",
                  ],
                }),
                r.jsxs("div", {
                  className: "af-box",
                  children: [
                    r.jsxs("p", {
                      children: [
                        r.jsx("strong", { children: "Put on headphones." }),
                        " The movement is carried by the difference between your ears, and speakers mix it away.",
                      ],
                    }),
                    r.jsx("p", {
                      children:
                        "Static plays in both ears, and inside it a sound sweeps across your head. Press ← or → (or A / D) for the way it moved. Three right answers in a row make the sweep quieter against the static; a mistake makes it louder.",
                    }),
                    r.jsx("p", {
                      children:
                        "Set the volume once, on the first trials, to where the static is clear but comfortable, and leave it there.",
                    }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => J(),
                  className: "af-btn af-btn--go",
                  children: [
                    r.jsx("span", { children: "Begin AudioFlow Session" }),
                    r.jsx(an, { className: "h-4 w-4" }),
                  ],
                }),
              ],
            }),
          }),
        !N &&
          r.jsxs("div", {
            className: "af-answers",
            children: [
              r.jsxs("div", {
                className: "af-feedback",
                children: [
                  X === "correct" &&
                    r.jsx("span", { className: "af-ok", children: "✓ Correct" }),
                  X === "incorrect" &&
                    r.jsx("span", { className: "af-bad", children: "✗ Error" }),
                ],
              }),
              r.jsxs("div", {
                className: "af-answers__row",
                children: [
                  r.jsxs("button", {
                    onClick: () => P("left"),
                    disabled: !m,
                    className: `af-btn af-answer${Z === "left" ? " af-answer--hit" : ""}`,
                    children: [r.jsx(Pt, { className: "h-5 w-5" }), r.jsx("span", { children: "Left" })],
                  }),
                  r.jsxs("button", {
                    onClick: () => P("right"),
                    disabled: !m,
                    className: `af-btn af-answer${Z === "right" ? " af-answer--hit" : ""}`,
                    children: [r.jsx("span", { children: "Right" }), r.jsx(_t, { className: "h-5 w-5" })],
                  }),
                ],
              }),
            ],
          }),
        N &&
          k &&
          r.jsx("div", {
            className: "af-overlay",
            children: r.jsxs("div", {
              className: "af-card",
              children: [
                r.jsx("div", {
                  className: "af-badge",
                  children: r.jsx(on, { className: "h-8 w-8" }),
                }),
                r.jsx("h2", { className: "af-h2", children: "AudioFlow Cycle Completed!" }),
                r.jsxs("p", {
                  className: "af-dim",
                  children: ["Complexity Level ", i.level, " • Auditory motion in static"],
                }),
                r.jsx("div", {
                  className: k.passedLevel ? "af-verdict af-verdict--pass" : "af-verdict",
                  children: k.passedLevel
                    ? "Level Passed! Criterion Met"
                    : "Criterion Not Met — Try Again",
                }),
                r.jsx("div", {
                  className: "af-table",
                  children: AF_BANDS.map((p) =>
                    r.jsxs(
                      "div",
                      {
                        className: "af-table__row",
                        children: [
                          r.jsx("span", { children: p.name }),
                          r.jsxs("strong", {
                            children: [(k.meanCSByFreq[p.key] || 0).toFixed(1), " CS"],
                          }),
                        ],
                      },
                      p.key,
                    ),
                  ),
                }),
                r.jsx("p", {
                  className: "af-dim",
                  children: "Target: high band ≥ 100 CS (sweep threshold ≤ 1.0%).",
                }),
                r.jsxs("button", {
                  onClick: s,
                  className: "af-btn af-btn--go",
                  children: [r.jsx(on, { className: "h-4 w-4" }), r.jsx("span", { children: "Return to Dashboard" })],
                }),
              ],
            }),
          }),
      ],
    });
  };
/* ================================================================
   Mixed — sight and sound at once, answered Same or Opposite.
   ================================================================

   Two programs on one component, written into this build by hand like
   AudioFlow above and running on the same machinery: the visual renderer
   (nl), AudioFlow's engine, the staircase (Hn / Pi / _i), the level table
   (Xe) and the session record.

     • Mixed Discrimination ("av-flow"): a Gabor drifts left or right while a
       sound sweeps left or right across the head, both in the same half
       second. Did they go the same way, or opposite ways?
     • Mixed Memory ("av-two-step"): several such pairs in a row — sight and
       sound together each time, a short gap between — and then the whole run
       of same-or-opposite answered from memory, in order. How many pairs is
       the player's (2-8, on the start screen). Each pair is a trial of its own
       to the staircase and the session: scored as one, a run of four with one
       slip counted as nothing right.

   The two directions are drawn independently, so Same and Opposite are each
   right half the time, and neither movement alone says which. One staircase
   value sets both the Gabor's contrast and the sweep's level, so it settles
   where the harder of the two still carries the answer.

   Pink static runs under the whole session (startBed), at the level table's
   noise figure, so the ear never hears a sweep begin out of silence. */
const AV_PINK = 2,
  AV_GAP_MS = 600,
  /* Between the pairs of a Mixed Memory run. */
  AV_PAIR_GAP_MS = 500,
  AV_MEM_KEY = "mindbuild.dorsalflow.avMemPairs";
/** Pairs per Mixed Memory trial: the player's, 2 to 8, three until set. */
function avMemPairs() {
  try {
    const n = Number(localStorage.getItem(AV_MEM_KEY));
    return n >= 2 && n <= 8 ? Math.round(n) : 3;
  } catch { return 3; }
}
function avConditions() {
  return Mi().map((c) => {
    const b = AF_BANDS.find((x) => x.key === c.testSpatialFreqCpd) || AF_BANDS[0];
    return { ...c, id: `av-${c.id}`, bandName: b.name, bandLoHz: b.lo, bandHiHz: b.hi };
  });
}
const AvSession = ({
    complexityLevel: e,
    calibration: t,
    memory: mem,
    onFinishSession: n,
    onExit: s,
    rotation: rot,
  }) => {
    const cv = T.useRef(null),
      vis = T.useRef(new nl()),
      eng = T.useRef(null),
      lvl = T.useMemo(() => afLevel(e), [e]),
      o = T.useRef(avConditions()).current,
      rot0 = T.useMemo(() => rotInit(rot, o), []),
      turn = T.useRef(0),
      [gone, setGone] = T.useState(!1),
      [c, h] = T.useState(rot0.c),
      [g, v] = T.useState(rot0.g),
      y = T.useRef(rot0.results),
      [N, b] = T.useState(!1),
      [k, z] = T.useState(null),
      [d, u] = T.useState(null),
      [ph, setPh] = T.useState("idle"),
      [ans, setAns] = T.useState("same"),
      [fb, setFb] = T.useState(null),
      [hit, setHit] = T.useState(null),
      [pairs, setPairs] = T.useState(avMemPairs),
      seq = T.useRef([]),
      [given, setGiven] = T.useState([]),
      [marks, setMarks] = T.useState(null),
      [at, setAt] = T.useState(0),
      visDir = T.useRef("left"),
      t0 = T.useRef(0),
      raf = T.useRef(0),
      timers = T.useRef([]),
      name = mem ? "Mixed Memory" : "Mixed Discrimination",
      mode = mem ? "av-two-step" : "av-flow";
    eng.current || (eng.current = new AfEngine());
    const clear = () => {
        (timers.current.forEach((x) => clearTimeout(x)), (timers.current = []));
      },
      later = (fn, ms) => {
        timers.current.push(window.setTimeout(fn, ms));
      };
    T.useEffect(() => () => (clear(), eng.current.close()), []);
    T.useEffect(() => {
      const F = () => {
        const _ = cv.current;
        if (_) {
          const R = window.devicePixelRatio || 1;
          ((_.width = Math.round(window.innerWidth * R)),
            (_.height = Math.round(window.innerHeight * R)));
        }
      };
      return (
        F(),
        window.addEventListener("resize", F),
        () => window.removeEventListener("resize", F)
      );
    }, []);
    const intro = !rot && ph === "idle" && c === 0 && g.totalTrials === 0;
    /* One trial. The visual half is drawn by the render loop below whenever
       the phase is "visual"; the audio half is scheduled on the engine, and
       the phase timers follow the engine's own clock. */
    const J = T.useCallback(() => {
      clear();
      eng.current.bedSrc || eng.current.startBed(AV_PINK, afNoiseRms(lvl));
      const draw = () => Math.random() < 0.5 ? "left" : "right",
        V = draw(),
        A = draw();
      (setAns(V === A ? "same" : "opposite"), setFb(null), setHit(null), setMarks(null), setGiven([]));
      const sound = (dir) =>
          eng.current.play({ condition: g.condition, level: lvl, contrast: g.currentContrast, direction: dir, noBed: !0 }).offsetMs,
        sight = (dir) => {
          ((visDir.current = dir), (t0.current = performance.now()), setPh("visual"));
        },
        /* One pair: the sweep scheduled, the Gabor started so both end together. */
        pair = (v, a, then) => {
          setPh("pre");
          const end = sound(a);
          (later(() => sight(v), Math.max(0, end - Ea)), later(then, end + 20));
        };
      if (!mem) {
        pair(V, A, () => setPh((F) => (F === "visual" ? "waiting_response" : F)));
        return;
      }
      /* A run: each pair drawn on its own, so Same and Opposite stay even at every place in it. */
      const run = Array.from({ length: pairs }, () => [draw(), draw()]);
      seq.current = run.map(([v, a]) => (v === a ? "same" : "opposite"));
      const play = (k) => {
        if (k >= run.length) return setPh("waiting_response");
        (setAt(k), pair(run[k][0], run[k][1], () => (setPh("gap"), later(() => play(k + 1), AV_PAIR_GAP_MS))));
      };
      play(0);
    }, [g, lvl, mem, pairs]);
    T.useEffect(() => {
      let dead = !1;
      const F = (R) => {
        if (dead) return;
        const I = cv.current;
        if (I && !N) {
          const B = R - t0.current,
            U = window.devicePixelRatio || 1;
          vis.current.render({
            canvas: I,
            testSpatialFreqCpd: g.condition.testSpatialFreqCpd,
            testContrast: g.currentContrast,
            levelConfig: lvl,
            pixelsPerDegree: t.pixelsPerDegree * U,
            direction: visDir.current,
            elapsedMs: B,
            showCenterMoving: ph === "visual" && B < Ea,
            apertureShape: "elliptical-gabor",
            noiseGrainScale: g.condition.noiseGrainScale,
          });
        }
        raf.current = requestAnimationFrame(F);
      };
      return (
        (raf.current = requestAnimationFrame(F)),
        () => {
          ((dead = !0), cancelAnimationFrame(raf.current));
        }
      );
    }, [g, ph, lvl, t, N]);
    /* Hidden by the hub or the browser: the trial on screen is dropped, the
       static stops, and a fresh trial starts on return. */
    T.useEffect(() => {
      const p = () => {
        document.hidden
          ? !N && !intro && ph !== "paused" &&
            (clear(), eng.current.stop(), eng.current.stopBed(), u(null), setPh("paused"))
          : ph === "paused" && J();
      };
      return (
        document.addEventListener("visibilitychange", p),
        () => document.removeEventListener("visibilitychange", p)
      );
    }, [ph, J, N, intro]);
    const fin = T.useCallback(
        (p) => {
          const M = p.filter((H) => H.testSpatialFreqCpd === 2),
            F =
              (M.length > 0
                ? M.reduce((H, B) => H + B.contrastThreshold, 0) / M.length
                : 0.05) <= Ti,
            I = {};
          [0.25, 0.5, 1, 2].forEach((H) => {
            const B = p.filter((Y) => Y.testSpatialFreqCpd === H);
            I[H] = B.length
              ? B.reduce((Y, G) => Y + G.contrastSensitivity, 0) / B.length
              : 0;
          });
          const A = {
            id: `session-${mode}-${Date.now()}`,
            date: new Date().toISOString(),
            mode,
            complexityLevel: e,
            results: p,
            meanCSByFreq: I,
            passedLevel: F,
          };
          if ((eng.current.stopBed(), z(A), b(!0), n(A), F)) {
            Bn.playCelebrationSound();
            try {
              Di({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            } catch {}
          }
        },
        [e, n, mode],
      ),
      quit = T.useCallback(() => {
        (clear(), eng.current.stop(), eng.current.stopBed(),
          rot
            ? rot.onEnd({ c, g, results: y.current })
            : (y.current.length > 0 && !N && fin(y.current), s()));
      }, [fin, N, s, rot, c, g]),
      P = T.useCallback(
        (p) => {
          if (ph !== "waiting_response") return;
          let M, F;
          if (mem) {
            /* The run is answered in order, one pair at a time. */
            const next = [...given, p];
            if ((setGiven(next), setHit(p), next.length < seq.current.length)) return;
            (clear(), setPh("idle"));
            /*
             * Each pair a trial of its own. All of a run was shown at one
             * contrast, so each is recorded at it, though the staircase moves
             * between them as it would between trials; a block that completes
             * part way leaves the rest of the run scored but not stepped.
             */
            const shown = g.currentContrast, right = seq.current.map((a, k) => next[k] === a);
            M = g;
            for (let k = 0; k < seq.current.length && !M.isComplete; k++) {
              M = Pi(M, seq.current[k], next[k]).updatedState;
              M.history[M.history.length - 1] = { ...M.history[M.history.length - 1], contrast: shown };
            }
            if (M.isComplete) {
              const thr = Df(M.history, M.currentContrast);
              M = { ...M, finalThreshold: thr, contrastSensitivity: thr > 0 ? 1 / thr : null };
            }
            F = right.every(Boolean);
            setMarks(right);
          } else {
            (clear(), setPh("idle"), setHit(p));
            ({ updatedState: M, isCorrect: F } = Pi(g, ans, p));
          }
          /* A run of Mixed Memory is as many trials as it has pairs. */
          const out = rotSpent(rot, turn, mem ? seq.current.length : 1),
            rest = mem ? 1400 : 450;
          if ((setFb(F ? "correct" : "incorrect"), F || Bn.playErrorTone(), M.isComplete)) {
            y.current.push({ ..._i(M), bandName: M.condition.bandName });
            const I = c + 1;
            if (I < o.length) {
              const A = o[I],
                G = rot ? rotStart(rot, A, void 0, y.current) : Hn(A);
              (h(I),
                v(G),
                u({ blockNumber: I + 1, band: A.bandName, noise: A.noiseGrainName, freq: A.testSpatialFreqCpd }),
                later(() => u(null), 1100),
                out && (setGone(!0), later(() => rot.onYield({ c: I, g: G, results: y.current }), Math.max(1100, rest))));
            } else fin(y.current);
          } else
            (v(M), out && (setGone(!0), later(() => rot.onYield({ c, g: M, results: y.current }), rest)));
        },
        [ph, ans, g, c, o, fin, mem, given, rot],
      );
    T.useEffect(() => {
      if (N || d || ph !== "idle" || intro || gone || document.hidden) return;
      /* Longer after a run, so its marks can be read. */
      const p = window.setTimeout(J, mem ? 1400 : 450);
      return () => clearTimeout(p);
    }, [g, d, ph, N, J, intro, mem, gone]);
    T.useEffect(() => {
      const p = (M) => {
        if (N) return;
        const K = M.key;
        K === "s" || K === "S" || K === "1" || K === "ArrowLeft"
          ? (M.preventDefault(), P("same"))
          : K === "o" || K === "O" || K === "2" || K === "ArrowRight"
            ? (M.preventDefault(), P("opposite"))
            : K === " " && intro && (M.preventDefault(), J());
      };
      return (
        window.addEventListener("keydown", p),
        () => window.removeEventListener("keydown", p)
      );
    }, [P, J, N, intro]);
    const live = ph === "waiting_response" && !d,
      prompt =
        ph === "pre" || ph === "visual" || ph === "audio" || ph === "gap"
          ? mem
            ? `Pair ${at + 1} of ${pairs}: watch and listen…`
            : "Watch and listen…"
          : ph === "waiting_response"
            ? mem
              ? `Pair ${given.length + 1} of ${pairs}: same way, or opposite?`
              : "Same way, or opposite?"
            : ph === "paused"
              ? "Paused"
              : " ";
    return r.jsxs("div", {
      className: "af-stage select-none",
      children: [
        r.jsx("canvas", {
          ref: cv,
          className: "absolute inset-0 block h-full w-full",
          style: { width: "100vw", height: "100vh" },
        }),
        !N &&
          r.jsxs("div", {
            className: "af-hud av-hud",
            children: [
              r.jsxs("div", {
                children: [
                  r.jsxs("div", { className: "af-hud__title av-title", children: [name, " • Level ", lvl.level] }),
                  r.jsxs("div", {
                    className: "af-hud__sub",
                    children: [lvl.speedName, " • ", lvl.sweepName, " • Pink static ", (lvl.backgroundContrast * 100).toFixed(0), "%"],
                  }),
                  r.jsxs("div", {
                    className: "af-hud__sub",
                    children: ["Block ", c + 1, " of ", o.length, " • ", g.condition.testSpatialFreqCpd, " cpd + ", g.condition.bandName, " • ", g.condition.noiseGrainName],
                  }),
                  mem &&
                    r.jsxs("div", {
                      className: "af-hud__sub",
                      children: [pairs, " pairs a trial, each scored on its own"],
                    }),
                ],
              }),
              r.jsxs("div", {
                className: "af-hud__right",
                children: [
                  r.jsxs("div", {
                    className: "af-hud__sub",
                    children: ["Contrast / level ", r.jsxs("strong", { children: [(g.currentContrast * 100).toFixed(2), "%"] })],
                  }),
                  r.jsx("button", { onClick: quit, className: "af-btn af-btn--ghost", children: "Exit" }),
                ],
              }),
            ],
          }),
        !N && !intro && r.jsx("div", { className: "av-prompt", children: prompt }),
        d &&
          r.jsx("div", {
            className: "af-overlay af-overlay--soft",
            children: r.jsxs("div", {
              className: "af-card af-card--small",
              children: [
                r.jsx("span", { className: "af-kicker av-kicker", children: "Block Complete" }),
                r.jsxs("h3", { className: "af-h3", children: ["Block ", d.blockNumber, " of ", o.length] }),
                r.jsxs("p", { className: "af-mono", children: [d.freq, " cpd + ", d.band, " • ", d.noise] }),
                r.jsx("span", { className: "af-chip", children: rot ? "Next block starts at your last threshold" : "Independent Staircase • Resetting to 5.0%" }),
              ],
            }),
          }),
        intro &&
          r.jsx("div", {
            className: "af-overlay",
            children: r.jsxs("div", {
              className: "af-card",
              children: [
                r.jsx("div", { className: "af-badge av-badge", children: r.jsx(AfHeadphones, { className: "h-7 w-7" }) }),
                r.jsxs("h2", { className: "af-h2", children: [name, ": Level ", lvl.level] }),
                r.jsxs("p", {
                  className: "af-dim",
                  children: [lvl.speedName, " • ", lvl.sweepName, " • ", o.length, " blocks"],
                }),
                r.jsxs("div", {
                  className: "af-box",
                  children: [
                    r.jsxs("p", {
                      children: [
                        r.jsx("strong", { children: "Put on headphones." }),
                        " Pink static plays throughout; the sound's movement is carried by the difference between your ears.",
                      ],
                    }),
                    r.jsx("p", {
                      children: mem
                        ? "A Gabor drifts left or right while, at the same moment, a sound sweeps left or right — several times in a row, with a short gap between. Hold each pair's same-or-opposite until the run ends, then answer them in order."
                        : "A Gabor drifts left or right while, at the same moment, a sound sweeps left or right across your head.",
                    }),
                    mem &&
                      r.jsxs("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                          r.jsx("strong", { children: "Pairs per trial" }),
                          r.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              r.jsx("button", {
                                onClick: () => setPairs((x) => { const v = Math.max(2, x - 1); try { localStorage.setItem(AV_MEM_KEY, String(v)); } catch {} return v; }),
                                className: "af-btn af-btn--ghost",
                                children: "−",
                              }),
                              r.jsx("strong", { className: "font-mono", children: pairs }),
                              r.jsx("button", {
                                onClick: () => setPairs((x) => { const v = Math.min(8, x + 1); try { localStorage.setItem(AV_MEM_KEY, String(v)); } catch {} return v; }),
                                className: "af-btn af-btn--ghost",
                                children: "+",
                              }),
                            ],
                          }),
                        ],
                      }),
                    r.jsxs("p", {
                      children: [
                        "Answer whether they moved the ",
                        r.jsx("strong", { children: "same" }),
                        " way (S, 1 or ←) or ",
                        r.jsx("strong", { children: "opposite" }),
                        " ways (O, 2 or →). Each is right half the time. Three right in a row make both fainter; a mistake makes both stronger.",
                      ],
                    }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => J(),
                  className: "af-btn af-btn--go av-go",
                  children: [r.jsxs("span", { children: ["Begin ", name, " Session"] }), r.jsx(an, { className: "h-4 w-4" })],
                }),
              ],
            }),
          }),
        !N &&
          r.jsxs("div", {
            className: "af-answers",
            children: [
              r.jsxs("div", {
                className: "af-feedback",
                children: mem && marks
                  ? [r.jsxs("span", {
                      className: marks.every(Boolean) ? "af-ok" : "af-bad",
                      children: [marks.map((m) => (m ? "✓" : "✗")).join(" "), " — ", marks.filter(Boolean).length, " of ", marks.length],
                    })]
                  : mem && ph === "waiting_response" && given.length
                    ? [r.jsx("span", { className: "af-dim", children: given.map((x) => (x === "same" ? "Same" : "Opposite")).join(", ") })]
                    : [
                        fb === "correct" && r.jsx("span", { className: "af-ok", children: "✓ Correct" }),
                        fb === "incorrect" && r.jsx("span", { className: "af-bad", children: "✗ Error" }),
                      ],
              }),
              r.jsxs("div", {
                className: "af-answers__row",
                children: [
                  r.jsxs("button", {
                    onClick: () => P("same"),
                    disabled: !live,
                    className: `af-btn af-answer${hit === "same" ? " af-answer--hit" : ""}`,
                    children: [r.jsx("span", { children: "⇉" }), r.jsx("span", { children: "Same" })],
                  }),
                  r.jsxs("button", {
                    onClick: () => P("opposite"),
                    disabled: !live,
                    className: `af-btn af-answer${hit === "opposite" ? " af-answer--hit" : ""}`,
                    children: [r.jsx("span", { children: "Opposite" }), r.jsx("span", { children: "⇄" })],
                  }),
                ],
              }),
            ],
          }),
        N &&
          k &&
          r.jsx("div", {
            className: "af-overlay",
            children: r.jsxs("div", {
              className: "af-card",
              children: [
                r.jsx("div", { className: "af-badge av-badge", children: r.jsx(on, { className: "h-8 w-8" }) }),
                r.jsxs("h2", { className: "af-h2", children: [name, " Cycle Completed!"] }),
                r.jsxs("p", {
                  className: "af-dim",
                  children: ["Complexity Level ", lvl.level, " • Same or opposite, sight against sound"],
                }),
                r.jsx("div", {
                  className: k.passedLevel ? "af-verdict af-verdict--pass" : "af-verdict",
                  children: k.passedLevel ? "Level Passed! Criterion Met" : "Criterion Not Met — Try Again",
                }),
                r.jsx("div", {
                  className: "af-table",
                  children: AF_BANDS.map((p) =>
                    r.jsxs(
                      "div",
                      {
                        className: "af-table__row",
                        children: [
                          r.jsxs("span", { children: [p.key, " cpd + ", p.name] }),
                          r.jsxs("strong", { children: [(k.meanCSByFreq[p.key] || 0).toFixed(1), " CS"] }),
                        ],
                      },
                      p.key,
                    ),
                  ),
                }),
                r.jsx("p", { className: "af-dim", children: "Target: 2.0 cpd + high band ≥ 100 CS (threshold ≤ 1.0%)." }),
                r.jsxs("button", {
                  onClick: s,
                  className: "af-btn af-btn--go av-go",
                  children: [r.jsx(on, { className: "h-4 w-4" }), r.jsx("span", { children: "Return to Dashboard" })],
                }),
              ],
            }),
          }),
      ],
    });
  };
/* One card on the dashboard per mixed program, and one tab in the level
   matrix: written once here rather than twice in the dashboard's markup. */
/** The player's progress after one session's record: a passed level steps that mode up. */
function nextProgress(t, f) {
  let x = t.currentMotionLevel,
    w = t.currentTwoStepLevel,
    A = t.currentAudioLevel || 1,
    AV = {},
    S = t.replicationsAtCurrentLevel;
  f.passedLevel
    ? (f.mode === "two-step-direction"
        ? (w = Math.min(20, t.currentTwoStepLevel + 1))
        : f.mode === "audio-flow"
          ? (A = Math.min(20, A + 1))
          : AV_LEVEL_KEY[f.mode]
            ? (AV[AV_LEVEL_KEY[f.mode]] = Math.min(20, (t[AV_LEVEL_KEY[f.mode]] || 1) + 1))
            : (x = Math.min(20, t.currentMotionLevel + 1)),
      (S = 0))
    : (S += 1);
  return {
    ...t,
    currentMotionLevel: x,
    currentTwoStepLevel: w,
    currentAudioLevel: A,
    ...AV,
    replicationsAtCurrentLevel: S,
  };
}
/*
 * The rotation's screens: choose the modes and the turn's length, then each
 * mode in turn, with a moment between turns to see what comes next. Ending it
 * keeps every mode's finished blocks as a session of that mode, the block in
 * progress too if it ran ROT_MIN_BLOCK trials, and remembers where in its
 * conditions each mode stopped. See ROT_KEY for why it is built this way.
 */
function RotationSession({ progress: P0, sessions: S0, calibration: cal, onFinish: fin1, onFinishMany: finAll, onExit: leave }) {
  const saved = T.useMemo(rotLoad, []),
    [modes, setModes] = T.useState(saved.modes),
    [budget, setBudget] = T.useState(saved.budget),
    [phase, setPhase] = T.useState("setup"),
    [k, setK] = T.useState(0),
    [sum, setSum] = T.useState(null),
    snaps = T.useRef({}),
    counts = T.useRef({}),
    t0 = T.useRef(0),
    /* The programs' page, embedded once for the whole rotation: shown during a program's turn. */
    frame = T.useRef(null),
    [ready, setReady] = T.useState(!1),
    running = T.useRef(-1),
    progs = () => (frame.current && frame.current.contentWindow && frame.current.contentWindow.DorsalPrograms) || null,
    order = ROT_MODES.filter((m) => modes.includes(m.id)),
    cur = order.length ? order[k % order.length] : null,
    level = (id) =>
      id.startsWith("p-")
        ? null
        : id === "motion"
        ? P0.currentMotionLevel
        : id === "two-step-direction"
          ? P0.currentTwoStepLevel
          : id === "audio-flow"
            ? P0.currentAudioLevel || 1
            : P0[AV_LEVEL_KEY[id]] || 1,
    next = () => (setK((x) => x + 1), setPhase("between")),
    start = () => {
      const at = rotLoad().at;
      (rotSave({ modes, budget, at }), (snaps.current = {}), (counts.current = {}));
      (order.forEach((m) => {
        ((snaps.current[m.id] = m.prog ? null : { c: (at[m.id] && at[m.id].c) || 0, g: null, results: [] }), (counts.current[m.id] = 0));
      }),
        setReady(!1),
        (running.current = -1),
        (t0.current = Date.now()),
        setK(0),
        setPhase("between"));
    },
    end = () => {
      const at = { ...rotLoad().at },
        recs = [],
        rows = [];
      (order.forEach((m) => {
        const sn = snaps.current[m.id];
        if (!sn || m.prog) return;
        const res = sn.results.slice(),
          n = rotConditions(m.id).length;
        let c = sn.c;
        if (sn.g && sn.g.totalTrials >= ROT_MIN_BLOCK) {
          const thr = Df(sn.g.history, sn.g.currentContrast);
          (res.push({
            ..._i({ ...sn.g, finalThreshold: thr, contrastSensitivity: thr > 0 ? 1 / thr : null }),
            ...(sn.g.condition.bandName ? { bandName: sn.g.condition.bandName } : {}),
          }),
            (c += 1));
        }
        ((at[m.id] = { c: c >= n ? 0 : c }), res.length && recs.push(dfRecord(m.id, level(m.id), res)));
        const thr = res.length ? Math.exp(res.reduce((a, x) => a + Math.log(x.contrastThreshold), 0) / res.length) : null;
        rows.push({ name: m.name, trials: counts.current[m.id] || 0, blocks: res.length, thr: thr ? (thr * 100).toFixed(2) + "%" : "—" });
      }),
        /* The programs keep their own sessions, through their page. */
        (() => {
          const states = {};
          order.forEach((m) => m.prog && snaps.current[m.id] && (states[m.prog] = snaps.current[m.id]));
          const api = progs();
          Object.keys(states).length && api &&
            api.finish(states).forEach((x) => {
              const m = order.find((d) => d.prog === x.id);
              rows.push({ name: x.name, trials: counts.current[m.id] || 0, blocks: "—", thr: x.threshold });
            });
        })(),
        rotSave({ modes, budget, at }),
        recs.length && finAll(recs),
        setSum({ rows, minutes: (Date.now() - t0.current) / 60000 }),
        setPhase("done"));
    };
  /* A program's turn runs on the embedded page; its state comes back with it. */
  T.useEffect(() => {
    if (phase !== "run" || !cur || !cur.prog || !ready || running.current === k) return;
    const api = progs();
    if (!api) return;
    running.current = k;
    const m = cur;
    (frame.current.contentWindow.focus(),
      api.turn(m.prog, budget, snaps.current[m.id]).then((res) => {
        ((snaps.current[m.id] = res.state),
          (counts.current[m.id] = (counts.current[m.id] || 0) + res.steps),
          window.focus(),
          res.ended ? end() : next());
      }));
  }, [phase, k, ready]);
  /* Between turns: what comes next, for a moment, then it starts. */
  T.useEffect(() => {
    if (phase !== "between") return;
    const p = window.setTimeout(() => setPhase("run"), 1600),
      key = (e) => {
        e.key === " " ? (e.preventDefault(), setPhase("run")) : e.key === "Escape" && (e.preventDefault(), end());
      };
    return (
      window.addEventListener("keydown", key),
      () => (clearTimeout(p), window.removeEventListener("keydown", key))
    );
  }, [phase, k]);
  if (phase === "setup")
    return r.jsx("div", {
      className: "af-overlay rot-page",
      children: r.jsxs("div", {
        className: "af-card rot-card",
        children: [
          r.jsx("span", { className: "af-kicker", children: "Rotation" }),
          r.jsx("h2", { className: "af-h2", children: "Every mode, in turns" }),
          r.jsx("p", {
            className: "af-dim",
            children:
              "Each mode for a few trials, then the next: DorsalFlow's five and the seven more dorsal programs. Every mode picks up exactly where it stopped, at your level, and each starts at your last threshold, so no trial is spent walking down from easy.",
          }),
          r.jsx("div", {
            className: "rot-modes",
            children: ROT_MODES.map((m) =>
              r.jsxs(
                "label",
                {
                  className: "rot-mode",
                  children: [
                    r.jsx("input", {
                      type: "checkbox",
                      checked: modes.includes(m.id),
                      onChange: (ev) =>
                        setModes((x) =>
                          ev.target.checked ? ROT_MODES.map((d) => d.id).filter((id) => id === m.id || x.includes(id)) : x.filter((id) => id !== m.id),
                        ),
                    }),
                    r.jsx("span", { children: m.name }),
                    r.jsx("span", { className: "rot-level", children: m.prog ? "program" : "Level " + level(m.id) }),
                  ],
                },
                m.id,
              ),
            ),
          }),
          r.jsxs("label", {
            className: "rot-budget",
            children: [
              r.jsx("span", { children: "Trials per turn" }),
              r.jsx("input", {
                type: "number",
                min: 4,
                max: 40,
                value: budget,
                onChange: (ev) => setBudget(Math.round(Math.min(40, Math.max(4, Number(ev.target.value) || 10)))),
              }),
            ],
          }),
          r.jsx("p", { className: "af-dim rot-note", children: "AudioFlow and the mixed modes need headphones. A run of Mixed Memory counts as many trials as it has pairs, and a tracking trial as four, one for each pick (answered by clicking)." }),
          r.jsx("button", { className: "af-btn af-btn--go", disabled: !order.length, onClick: start, children: "Start the rotation" }),
          r.jsx("button", { className: "af-btn af-btn--ghost rot-back", onClick: leave, children: "Back" }),
        ],
      }),
    });
  if (phase === "done")
    return r.jsx("div", {
      className: "af-overlay rot-page",
      children: r.jsxs("div", {
        className: "af-card rot-card",
        children: [
          r.jsx("span", { className: "af-kicker", children: "Rotation" }),
          r.jsx("h2", { className: "af-h2", children: "Rotation complete" }),
          r.jsx("table", {
            className: "rot-table",
            children: r.jsxs("tbody", {
              children: [
                r.jsxs("tr", { children: [r.jsx("th", { children: "Mode" }), r.jsx("th", { children: "Trials" }), r.jsx("th", { children: "Blocks" }), r.jsx("th", { children: "Threshold" })] }),
                ...sum.rows.map((x) =>
                  r.jsxs(
                    "tr",
                    {
                      children: [
                        r.jsx("td", { children: x.name }),
                        r.jsx("td", { children: x.trials }),
                        r.jsx("td", { children: x.blocks }),
                        r.jsx("td", { children: x.thr }),
                      ],
                    },
                    x.name,
                  ),
                ),
              ],
            }),
          }),
          r.jsx("p", { className: "af-dim rot-note", children: Math.round(sum.minutes * 10) / 10 + " min. Each mode's finished blocks are saved as a session of that mode." }),
          r.jsx("button", { className: "af-btn af-btn--go", onClick: () => setPhase("setup"), children: "Another rotation" }),
          r.jsx("button", { className: "af-btn af-btn--ghost rot-back", onClick: leave, children: "Dashboard" }),
        ],
      }),
    });
  const page = order.some((m) => m.prog)
    ? r.jsx("iframe", {
        ref: frame,
        src: "programs/?embed=1",
        title: "More dorsal programs",
        className: "rot-frame" + (phase === "run" && cur.prog ? " rot-frame--on" : ""),
        onLoad: () => setReady(!0),
      })
    : null;
  if (phase === "between")
    return r.jsxs("div", {
      children: [
        r.jsx("div", {
          className: "af-overlay rot-page",
          children: r.jsxs("div", {
            className: "af-card af-card--small rot-card",
            children: [
              r.jsxs("span", { className: "af-kicker", children: ["Rotation · turn ", k + 1] }),
              r.jsx("h3", { className: "af-h3", children: cur.name }),
              r.jsx("p", { className: "af-dim", children: budget + " trials" + (cur.prog ? "" : " · Level " + level(cur.id)) }),
              r.jsx("p", { className: "af-dim rot-note", children: "Starting… (Space now, Escape to end)" }),
              r.jsx("button", { className: "af-btn af-btn--ghost rot-back", onClick: end, children: "End rotation" }),
            ],
          }),
        }),
        page,
      ],
    });
  const rot = {
      budget,
      resume: snaps.current[cur.id],
      seed: rotSeed(cur.id, S0),
      count: (n) => (counts.current[cur.id] = (counts.current[cur.id] || 0) + n),
      onYield: (sn) => ((snaps.current[cur.id] = sn), next()),
      onEnd: (sn) => ((snaps.current[cur.id] = sn), end()),
    },
    /* A mode that finishes its whole list of conditions mid-rotation is saved
       as it would be on its own, and starts its list again next turn. */
    done = (f) => (fin1(f), (snaps.current[cur.id] = { c: 0, g: null, results: [] }), next()),
    common = { key: "turn-" + k, complexityLevel: level(cur.id), onFinishSession: done, onExit: end, rotation: rot },
    body = cur.prog
      ? null
      : cur.id === "motion"
        ? r.jsx(Rf, { ...common, calibration: cal, replicationsCount: P0.replicationsAtCurrentLevel })
        : cur.id === "two-step-direction"
          ? r.jsx(Af, { ...common, calibration: cal })
          : cur.id === "audio-flow"
            ? r.jsx(AfSession, common)
            : r.jsx(AvSession, { ...common, calibration: cal, memory: cur.id === "av-two-step" });
  return r.jsxs("div", {
    children: [body, page, r.jsxs("div", { className: "rot-banner", children: ["Rotation · turn ", k + 1, " · ", cur.name] }, "turn-" + k)],
  });
}
/* A dashboard card for the rotation. */
function rotationCard(launch) {
  return r.jsxs("div", {
    className:
      "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between",
    children: [
      r.jsxs("div", {
        children: [
          r.jsx("span", { className: "text-[10px] font-mono text-slate-500", children: "ALL MODES" }),
          r.jsx("h4", { className: "mt-3 text-base font-bold text-white", children: "Rotation" }),
          r.jsx("p", {
            className: "mt-1 text-xs text-slate-400 leading-relaxed",
            children:
              "Every mode in turns of a few trials, the seven more dorsal programs included. Each one resumes exactly where it stopped, and starts at your last threshold, so the session is spent at your level rather than walking down to it.",
          }),
        ],
      }),
      r.jsxs("button", {
        onClick: () => launch("rotation"),
        className:
          "av-launch flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold text-white active:scale-95 transition-all shadow-lg",
        children: [r.jsx(cn, { className: "h-4 w-4 fill-white" }), r.jsx("span", { children: "Start a rotation" }), r.jsx(an, { className: "h-3.5 w-3.5" })],
      }),
    ],
  });
}
/* The rest of the dorsal pathway lives on its own page, programs/: global motion, the useful field of
   view, heading, speed, tracking, biological motion and time to contact. */
function programsCard() {
  return r.jsxs("div", {
    className:
      "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between",
    children: [
      r.jsxs("div", {
        children: [
          r.jsx("span", { className: "text-[10px] font-mono text-slate-500", children: "7 PROGRAMS" }),
          r.jsx("h4", { className: "mt-3 text-base font-bold text-white", children: "More dorsal programs" }),
          r.jsx("p", { className: "mt-1 text-xs text-slate-400 leading-relaxed", children: "Global motion, useful field of view, heading from optic flow, speed, multiple object tracking, biological motion and time to contact: what the dorsal stream builds on seeing motion." }),
        ],
      }),
      r.jsxs("a", {
        href: "programs/",
        className:
          "av-launch flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold text-white active:scale-95 transition-all shadow-lg",
        children: [r.jsx("span", { children: "Open the programs" }), r.jsx(an, { className: "h-3.5 w-3.5" })],
      }),
    ],
  });
}
function avCard(id, title, text, level, launch) {
  return r.jsxs("div", {
    className:
      "rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between",
    children: [
      r.jsxs("div", {
        children: [
          r.jsxs("div", {
            className: "flex items-center justify-between",
            children: [
              r.jsx("div", {
                className: "flex h-10 w-10 items-center justify-center rounded-xl av-icon",
                children: r.jsx(AfHeadphones, { className: "h-5 w-5" }),
              }),
              r.jsx("span", { className: "text-[10px] font-mono text-slate-500", children: "SIGHT + SOUND" }),
            ],
          }),
          r.jsx("h4", { className: "mt-3 text-base font-bold text-white", children: title }),
          r.jsx("p", { className: "mt-1 text-xs text-slate-400 leading-relaxed", children: text }),
        ],
      }),
      r.jsxs("button", {
        onClick: () => launch(id),
        className:
          "av-launch flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold text-white active:scale-95 transition-all shadow-lg",
        children: [
          r.jsx(cn, { className: "h-4 w-4 fill-white" }),
          r.jsxs("span", { children: ["Launch ", title, " (Level ", level, ")"] }),
          r.jsx(an, { className: "h-3.5 w-3.5" }),
        ],
      }),
    ],
  });
}
function avTab(id, label, level, active, pick) {
  return r.jsxs("button", {
    onClick: () => pick(id),
    className: `flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${active === id ? "av-tab--on text-white shadow-md" : "text-slate-400 hover:text-white"}`,
    children: [
      r.jsx(AfHeadphones, { className: "h-3.5 w-3.5" }),
      r.jsx("span", { children: label }),
      r.jsxs("span", { className: "font-mono px-1.5 py-0.2 rounded text-[10px] av-lvl", children: ["L", level] }),
    ],
  });
}
const AV_LEVEL_KEY = { "av-flow": "currentMixedLevel", "av-two-step": "currentMixedMemLevel" };
const Rf = ({
    complexityLevel: e,
    calibration: t,
    onFinishSession: n,
    onExit: s,
    rotation: rot,
  }) => {
    const l = T.useRef(null),
      a = T.useRef(new nl()),
      i = Xe.find((p) => p.level === e) || Xe[0],
      o = T.useRef(Mi()).current,
      rot0 = T.useMemo(() => rotInit(rot, o, VISUAL_STAIRCASE), []),
      turn = T.useRef(0),
      [c, h] = T.useState(rot0.c),
      [g, v] = T.useState(rot0.g),
      y = T.useRef(rot0.results),
      [N, b] = T.useState(!1),
      [k, z] = T.useState(null),
      [d, u] = T.useState(null),
      [f, x] = T.useState("elliptical-gabor"),
      [w, S] = T.useState("idle"),
      [j, C] = T.useState("left"),
      [X, D] = T.useState(null),
      [Z, W] = T.useState(null),
      K = T.useRef(0),
      q = T.useRef(0),
      Q = T.useRef(null);
    T.useEffect(() => {
      const p = () => {
        const M = l.current;
        if (M) {
          const F = window.devicePixelRatio || 1;
          ((M.width = Math.round(window.innerWidth * F)),
            (M.height = Math.round(window.innerHeight * F)));
        }
      };
      return (
        p(),
        window.addEventListener("resize", p),
        () => window.removeEventListener("resize", p)
      );
    }, []);
    const J = T.useCallback(() => {
      Q.current && (clearTimeout(Q.current), (Q.current = null));
      const p = Math.random() < 0.5 ? "left" : "right";
      (C(p),
        D(null),
        W(null),
        S("presenting"),
        (K.current = performance.now()));
    }, []);
    T.useEffect(() => {
      let p = !1;
      const M = (F) => {
        if (p) return;
        const _ = l.current;
        if (_ && !N) {
          const R = g.currentContrast,
            I = g.condition;
          let A = 0,
            H = !1;
          w === "presenting" &&
            ((A = F - K.current),
            A < Ea ? (H = !0) : (S("waiting_response"), (H = !1)));
          const B = window.devicePixelRatio || 1;
          a.current.render({
            canvas: _,
            testSpatialFreqCpd: I.testSpatialFreqCpd,
            testContrast: R,
            levelConfig: i,
            pixelsPerDegree: t.pixelsPerDegree * B,
            direction: j,
            elapsedMs: A,
            showCenterMoving: H,
            apertureShape: f,
            noiseGrainScale: I.noiseGrainScale,
          });
        }
        q.current = requestAnimationFrame(M);
      };
      return (
        (q.current = requestAnimationFrame(M)),
        () => {
          ((p = !0), cancelAnimationFrame(q.current));
        }
      );
    }, [g, w, j, i, t, N, f]);
    const se = T.useCallback(
        (p) => {
          const M = p.filter((H) => H.testSpatialFreqCpd === 2),
            R =
              (M.length > 0
                ? M.reduce((H, B) => H + B.contrastThreshold, 0) / M.length
                : 0.05) <= Ti,
            I = {};
          [0.25, 0.5, 1, 2].forEach((H) => {
            const B = p.filter((Y) => Y.testSpatialFreqCpd === H);
            I[H] = B.length
              ? B.reduce((Y, G) => Y + G.contrastSensitivity, 0) / B.length
              : 0;
          });
          const A = {
            id: `session-${Date.now()}`,
            date: new Date().toISOString(),
            mode: "motion",
            complexityLevel: e,
            results: p,
            meanCSByFreq: I,
            passedLevel: R,
          };
          if ((z(A), b(!0), n(A), R)) {
            Bn.playCelebrationSound();
            try {
              Di({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            } catch {}
          }
        },
        [e, n],
      ),
      E = T.useCallback(() => {
        rot
          ? (Q.current && clearTimeout(Q.current), rot.onEnd({ c, g, results: y.current }))
          : (y.current.length > 0 && !N && se(y.current), s());
      }, [se, N, s, rot, c, g]),
      P = T.useCallback(
        (p) => {
          if (w !== "presenting" && w !== "waiting_response") return;
          (S("idle"), W(p));
          const { updatedState: M, isCorrect: F } = Pi(g, j, p),
            out = rotSpent(rot, turn, 1);
          if (
            (D(F ? "correct" : "incorrect"),
            F || Bn.playErrorTone(),
            M.isComplete)
          ) {
            const _ = _i(M);
            y.current.push(_);
            const R = c + 1;
            if (R < o.length) {
              const I = o[R];
              h(R);
              const A = rot ? rotStart(rot, I, VISUAL_STAIRCASE, y.current) : Hn(I, VISUAL_STAIRCASE);
              (v(A),
                u({
                  blockNumber: R + 1,
                  freq: I.testSpatialFreqCpd,
                  noise: I.noiseGrainName,
                }),
                (Q.current = window.setTimeout(() => {
                  (u(null), out ? rot.onYield({ c: R, g: A, results: y.current }) : J());
                }, 1100)));
            } else se(y.current);
          } else
            (v(M),
              (Q.current = window.setTimeout(() => {
                out ? rot.onYield({ c, g: M, results: y.current }) : J();
              }, 350)));
        },
        [w, j, g, c, o, J, se, rot],
      );
    T.useEffect(() => {
      const p = (M) => {
        N ||
          (M.key === "ArrowLeft" || M.key === "a" || M.key === "A"
            ? (M.preventDefault(), P("left"))
            : M.key === "ArrowRight" || M.key === "d" || M.key === "D"
              ? (M.preventDefault(), P("right"))
              : M.key === " " &&
                w === "idle" &&
                g.totalTrials === 0 &&
                (M.preventDefault(), J()));
      };
      return (
        window.addEventListener("keydown", p),
        () => window.removeEventListener("keydown", p)
      );
    }, [P, w, g, J, N]);
    /* In the rotation a turn starts by itself: the rotation's own screen was the pause. */
    T.useEffect(() => {
      if (!rot) return;
      const p = window.setTimeout(J, 700);
      return () => clearTimeout(p);
    }, []);
    const m = (w === "presenting" || w === "waiting_response") && !d;
    return r.jsxs("div", {
      className:
        "relative h-screen w-screen overflow-hidden bg-slate-900 select-none",
      children: [
        r.jsx("canvas", {
          ref: l,
          className: "absolute inset-0 block h-full w-full",
          style: { width: "100vw", height: "100vh" },
        }),
        d &&
          r.jsx("div", {
            className:
              "absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none",
            children: r.jsxs("div", {
              className:
                "rounded-2xl bg-slate-900/90 border border-blue-500/60 p-6 text-center shadow-2xl max-w-sm mx-4",
              children: [
                r.jsx("span", {
                  className:
                    "text-xs font-black text-blue-400 uppercase tracking-widest block",
                  children: "Block Complete",
                }),
                r.jsxs("h3", {
                  className: "text-lg font-black text-white mt-1",
                  children: ["Pattern ", d.blockNumber, " of ", o.length],
                }),
                r.jsxs("p", {
                  className: "text-xs text-slate-300 mt-1 font-mono",
                  children: ["Target: ", d.freq, " cpd • Noise: ", d.noise],
                }),
                r.jsx("div", {
                  className:
                    "mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-950/80 px-3 py-1 text-[10px] font-bold text-blue-300 border border-blue-800/60 shadow-sm",
                  children: r.jsx("span", {
                    children: rot ? "Next block starts at your last threshold" : "Independent Staircase • Resetting to 0.50%",
                  }),
                }),
              ],
            }),
          }),
        !N &&
          r.jsx(zi, {
            levelConfig: i,
            conditionIndex: c + 1,
            totalConditions: o.length,
            testFreqCpd: g.condition.testSpatialFreqCpd,
            noiseGrainName: g.condition.noiseGrainName,
            currentContrast: g.currentContrast,
            consecutiveCorrect: g.consecutiveCorrect,
            hasHadFirstError: g.hasHadFirstError,
            onExit: E,
          }),
        r.jsxs("div", {
          className:
            "df-shape absolute top-20 right-4 z-20 flex items-center gap-1 rounded-xl bg-slate-900/80 p-1 backdrop-blur-md border border-slate-700/60 text-xs",
          children: [
            r.jsx("button", {
              onClick: () => x("elliptical-gabor"),
              className: `rounded-lg px-2.5 py-1 font-semibold transition-all ${f === "elliptical-gabor" || f === "gabor" ? "bg-blue-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
              children: "Elliptical Gabor",
            }),
            r.jsx("button", {
              onClick: () => x("circular-gabor"),
              className: `rounded-lg px-2.5 py-1 font-semibold transition-all ${f === "circular-gabor" || f === "circle" ? "bg-blue-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
              children: "Circular Gabor",
            }),
          ],
        }),
        !rot &&
          w === "idle" &&
          c === 0 &&
          g.totalTrials === 0 &&
          r.jsx("div", {
            className:
              "absolute inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
            children: r.jsxs("div", {
              className:
                "max-w-md w-full rounded-2xl bg-white p-6 text-center shadow-2xl dark:bg-slate-900 text-slate-900 dark:text-white",
              children: [
                r.jsx("div", {
                  className:
                    "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
                  children: r.jsx(cn, {
                    className: "h-7 w-7 fill-blue-600 dark:fill-blue-400",
                  }),
                }),
                r.jsxs("h2", {
                  className: "mt-4 text-xl font-bold",
                  children: ["Complexity Level ", i.level],
                }),
                r.jsxs("p", {
                  className: "mt-1 text-xs text-slate-500",
                  children: [
                    i.speedName,
                    " • Background: ",
                    (i.backgroundContrast * 100).toFixed(0),
                    "%",
                  ],
                }),
                r.jsxs("p", {
                  className:
                    "mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300",
                  children: [
                    "Focus on the center. As stripes move, press ",
                    r.jsx("strong", { children: "LEFT" }),
                    " or ",
                    r.jsx("strong", { children: "RIGHT" }),
                    " (or keys ",
                    r.jsx("strong", { children: "A / D" }),
                    "). Buttons are always active!",
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => J(),
                  className:
                    "mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-500 active:scale-95 transition-all",
                  children: [
                    r.jsx("span", { children: "Begin Training Session" }),
                    r.jsx(an, { className: "h-4 w-4" }),
                  ],
                }),
              ],
            }),
          }),
        r.jsxs("div", {
          className:
            "absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-2 px-4 pointer-events-auto",
          children: [
            r.jsxs("div", {
              className: "h-6 flex items-center justify-center",
              children: [
                X === "correct" &&
                  r.jsx("span", {
                    className:
                      "text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-0.5 rounded-full border border-emerald-700/50",
                    children: "✓ Correct",
                  }),
                X === "incorrect" &&
                  r.jsx("span", {
                    className:
                      "text-xs font-bold text-rose-400 bg-rose-950/80 px-3 py-0.5 rounded-full border border-rose-700/50",
                    children: "✗ Error",
                  }),
              ],
            }),
            r.jsxs("div", {
              className:
                "flex justify-center items-center gap-6 max-w-lg w-full",
              children: [
                r.jsxs("button", {
                  onClick: () => P("left"),
                  disabled: !m,
                  className: `flex-1 flex items-center justify-center gap-3 rounded-2xl py-4 px-6 text-base font-black shadow-2xl backdrop-blur-md transition-all border ${Z === "left" ? "scale-95 bg-blue-500 text-white border-blue-400" : m ? "bg-slate-900/90 text-white border-slate-700 hover:bg-blue-600 hover:border-blue-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                  children: [
                    r.jsx(Pt, { className: "h-6 w-6" }),
                    r.jsxs("div", {
                      className: "text-left",
                      children: [
                        r.jsx("span", {
                          className: "block leading-none",
                          children: "LEFT",
                        }),
                        r.jsx("span", {
                          className:
                            "df-keys text-[10px] font-normal opacity-70 font-mono",
                          children: "← or A",
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => P("right"),
                  disabled: !m,
                  className: `flex-1 flex items-center justify-center gap-3 rounded-2xl py-4 px-6 text-base font-black shadow-2xl backdrop-blur-md transition-all border ${Z === "right" ? "scale-95 bg-blue-500 text-white border-blue-400" : m ? "bg-slate-900/90 text-white border-slate-700 hover:bg-blue-600 hover:border-blue-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                  children: [
                    r.jsxs("div", {
                      className: "text-right",
                      children: [
                        r.jsx("span", {
                          className: "block leading-none",
                          children: "RIGHT",
                        }),
                        r.jsx("span", {
                          className:
                            "df-keys text-[10px] font-normal opacity-70 font-mono",
                          children: "→ or D",
                        }),
                      ],
                    }),
                    r.jsx(_t, { className: "h-6 w-6" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        N &&
          k &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto",
            children: r.jsxs("div", {
              className:
                "w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 text-slate-900 dark:text-white my-8",
              children: [
                r.jsxs("div", {
                  className: "text-center",
                  children: [
                    r.jsx("div", {
                      className:
                        "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400 shadow-md",
                      children: r.jsx(on, { className: "h-9 w-9" }),
                    }),
                    r.jsx("h2", {
                      className: "mt-3 text-2xl font-black",
                      children: "Training Cycle Completed!",
                    }),
                    r.jsxs("p", {
                      className: "text-xs text-slate-500",
                      children: [
                        "Level ",
                        i.level,
                        " • 20 Thresholds Evaluated",
                      ],
                    }),
                    k.passedLevel
                      ? r.jsxs("div", {
                          className: "mt-4 flex flex-col items-center gap-2",
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",
                              children: [
                                r.jsx(rl, { className: "h-4 w-4" }),
                                r.jsx("span", {
                                  className: "font-bold",
                                  children: "Level Passed! Criterion Met",
                                }),
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-xs text-slate-400",
                              children: [
                                "2.0 cpd acuity: ",
                                r.jsxs("strong", {
                                  className: "text-emerald-400 font-mono",
                                  children: [
                                    (k.meanCSByFreq[2] || 0).toFixed(1),
                                    " CS",
                                  ],
                                }),
                                " (Target: ≥ 100 CS / ≤ 1.0% threshold)",
                              ],
                            }),
                          ],
                        })
                      : r.jsxs("div", {
                          className: "mt-4 flex flex-col items-center gap-2",
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 rounded-xl bg-amber-50 px-4 py-2 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
                              children: [
                                r.jsx($n, { className: "h-4 w-4" }),
                                r.jsx("span", {
                                  className: "font-bold",
                                  children: "Criterion Not Met — Try Again",
                                }),
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-xs text-slate-400",
                              children: [
                                "2.0 cpd acuity: ",
                                r.jsxs("strong", {
                                  className: "text-amber-400 font-mono",
                                  children: [
                                    (k.meanCSByFreq[2] || 0).toFixed(1),
                                    " CS",
                                  ],
                                }),
                                " (Target: ≥ 100 CS / ≤ 1.0% threshold)",
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-[11px] text-slate-500",
                              children: [
                                "Train again at Level ",
                                i.level,
                                " to sharpen your high-frequency motion discrimination.",
                              ],
                            }),
                          ],
                        }),
                  ],
                }),
                r.jsx("div", {
                  className: "mt-6 flex justify-center",
                  children: r.jsxs("button", {
                    onClick: s,
                    className:
                      "w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-600 text-sm font-bold text-white shadow-lg hover:bg-blue-500 active:scale-95 transition-all flex items-center justify-center gap-2",
                    children: [
                      r.jsx(on, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Return to Dashboard" }),
                    ],
                  }),
                }),
              ],
            }),
          }),
      ],
    });
  },
  Af = ({
    complexityLevel: e,
    calibration: t,
    onFinishSession: n,
    onExit: s,
    rotation: rot,
  }) => {
    const l = T.useRef(null),
      a = T.useRef(new nl()),
      i = Xe.find((F) => F.level === e) || Xe[0],
      o = T.useRef(Mi()).current,
      rot0 = T.useMemo(() => rotInit(rot, o, VISUAL_STAIRCASE), []),
      turn = T.useRef(0),
      [c, h] = T.useState(rot0.c),
      [g, v] = T.useState(rot0.g),
      y = T.useRef(rot0.results),
      [N, b] = T.useState(!1),
      [k, z] = T.useState(null),
      [d, u] = T.useState(null),
      [f, x] = T.useState("elliptical-gabor"),
      [w, S] = T.useState(["left", "right"]),
      [j, C] = T.useState("idle"),
      [X, D] = T.useState(null),
      [Z, W] = T.useState(null),
      [K, q] = T.useState(null),
      Q = T.useRef(0),
      J = T.useRef(0),
      se = T.useRef(null);
    T.useEffect(() => {
      const F = () => {
        const _ = l.current;
        if (_) {
          const R = window.devicePixelRatio || 1;
          ((_.width = Math.round(window.innerWidth * R)),
            (_.height = Math.round(window.innerHeight * R)));
        }
      };
      return (
        F(),
        window.addEventListener("resize", F),
        () => window.removeEventListener("resize", F)
      );
    }, []);
    const E = T.useCallback(() => {
      se.current && (clearTimeout(se.current), (se.current = null));
      const F = Math.random() < 0.5 ? "left" : "right",
        _ = Math.random() < 0.5 ? "left" : "right";
      (S([F, _]),
        D(null),
        W(null),
        q(null),
        C("stimulus1"),
        (Q.current = performance.now()));
    }, []);
    T.useEffect(() => {
      let F = !1;
      const _ = (R) => {
        if (F) return;
        const I = l.current;
        if (I && !N) {
          const A = g.currentContrast,
            H = g.condition,
            B = R - Q.current;
          let Y = !1,
            G = w[0];
          j === "stimulus1"
            ? ((G = w[0]),
              B < Ea ? (Y = !0) : (C("isi"), (Q.current = R), (Y = !1)))
            : j === "isi"
              ? ((Y = !1), B >= tf && (C("stimulus2"), (Q.current = R)))
              : j === "stimulus2" &&
                ((G = w[1]),
                B < Ea ? (Y = !0) : (C("waiting_response"), (Y = !1)));
          const U = window.devicePixelRatio || 1;
          a.current.render({
            canvas: I,
            testSpatialFreqCpd: H.testSpatialFreqCpd,
            testContrast: A,
            levelConfig: i,
            pixelsPerDegree: t.pixelsPerDegree * U,
            direction: G,
            elapsedMs: B,
            showCenterMoving: Y,
            apertureShape: f,
            noiseGrainScale: H.noiseGrainScale,
          });
        }
        J.current = requestAnimationFrame(_);
      };
      return (
        (J.current = requestAnimationFrame(_)),
        () => {
          ((F = !0), cancelAnimationFrame(J.current));
        }
      );
    }, [g, j, w, i, t, N, f]);
    const P = T.useCallback(
        (F) => {
          const _ = F.filter((B) => B.testSpatialFreqCpd === 2),
            I =
              (_.length > 0
                ? _.reduce((B, Y) => B + Y.contrastThreshold, 0) / _.length
                : 0.05) <= Ti,
            A = {};
          [0.25, 0.5, 1, 2].forEach((B) => {
            const Y = F.filter((G) => G.testSpatialFreqCpd === B);
            A[B] = Y.length
              ? Y.reduce((G, U) => G + U.contrastSensitivity, 0) / Y.length
              : 0;
          });
          const H = {
            id: `session-twostep-${Date.now()}`,
            date: new Date().toISOString(),
            mode: "two-step-direction",
            complexityLevel: e,
            results: F,
            meanCSByFreq: A,
            passedLevel: I,
          };
          if ((z(H), b(!0), n(H), I)) {
            Bn.playCelebrationSound();
            try {
              Di({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
            } catch {}
          }
        },
        [e, n],
      ),
      m = T.useCallback(() => {
        rot
          ? (se.current && clearTimeout(se.current), rot.onEnd({ c, g, results: y.current }))
          : (y.current.length > 0 && !N && P(y.current), s());
      }, [P, N, s, rot, c, g]),
      p = T.useCallback(
        (F) => {
          if (j !== "waiting_response") return;
          (C("idle"), q(null), W(F));
          const _ = `${w[0]}-${w[1]}`,
            R = F === _;
          D(R ? "correct" : "incorrect");
          const I = "left",
            A = R ? "left" : "right",
            { updatedState: H } = Pi(g, I, A),
            out = rotSpent(rot, turn, 1);
          if ((R || Bn.playErrorTone(), H.isComplete)) {
            const B = _i(H);
            y.current.push(B);
            const Y = c + 1;
            if (Y < o.length) {
              const G = o[Y];
              h(Y);
              const U = rot ? rotStart(rot, G, VISUAL_STAIRCASE, y.current) : Hn(G, VISUAL_STAIRCASE);
              (v(U),
                u({
                  blockNumber: Y + 1,
                  freq: G.testSpatialFreqCpd,
                  noise: G.noiseGrainName,
                }),
                (se.current = window.setTimeout(() => {
                  (u(null), out ? rot.onYield({ c: Y, g: U, results: y.current }) : E());
                }, 1100)));
            } else P(y.current);
          } else
            (v(H),
              (se.current = window.setTimeout(
                () => (out ? rot.onYield({ c, g: H, results: y.current }) : E()),
                400,
              )));
        },
        [j, w, g, c, o, E, P, rot],
      );
    T.useEffect(() => {
      const F = (_) => {
        if (!N)
          if (j === "waiting_response") {
            if (_.key === "1") {
              (_.preventDefault(), p("left-left"));
              return;
            }
            if (_.key === "2") {
              (_.preventDefault(), p("left-right"));
              return;
            }
            if (_.key === "3") {
              (_.preventDefault(), p("right-left"));
              return;
            }
            if (_.key === "4") {
              (_.preventDefault(), p("right-right"));
              return;
            }
            if (_.key === "Escape" || _.key === "Backspace") {
              (_.preventDefault(), q(null));
              return;
            }
            if (_.key === "ArrowLeft" || _.key === "a" || _.key === "A") {
              (_.preventDefault(),
                K ? p(K === "left" ? "left-left" : "right-left") : q("left"));
              return;
            }
            if (_.key === "ArrowRight" || _.key === "d" || _.key === "D") {
              (_.preventDefault(),
                K
                  ? p(K === "left" ? "left-right" : "right-right")
                  : q("right"));
              return;
            }
          } else
            _.key === " " &&
              j === "idle" &&
              g.totalTrials === 0 &&
              (_.preventDefault(), E());
      };
      return (
        window.addEventListener("keydown", F),
        () => window.removeEventListener("keydown", F)
      );
    }, [p, j, K, g, E, N]);
    /* In the rotation a turn starts by itself. */
    T.useEffect(() => {
      if (!rot) return;
      const F = window.setTimeout(E, 700);
      return () => clearTimeout(F);
    }, []);
    const M = j === "waiting_response" && !d;
    return r.jsxs("div", {
      className:
        "relative h-screen w-screen overflow-hidden bg-slate-900 select-none",
      children: [
        r.jsx("canvas", {
          ref: l,
          className: "absolute inset-0 block h-full w-full",
          style: { width: "100vw", height: "100vh" },
        }),
        d &&
          r.jsx("div", {
            className:
              "absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none",
            children: r.jsxs("div", {
              className:
                "rounded-2xl bg-slate-900/90 border border-purple-500/60 p-6 text-center shadow-2xl max-w-sm mx-4",
              children: [
                r.jsx("span", {
                  className:
                    "text-xs font-black text-purple-400 uppercase tracking-widest block",
                  children: "Block Complete",
                }),
                r.jsxs("h3", {
                  className: "text-lg font-black text-white mt-1",
                  children: ["Pattern ", d.blockNumber, " of ", o.length],
                }),
                r.jsxs("p", {
                  className: "text-xs text-slate-300 mt-1 font-mono",
                  children: ["Target: ", d.freq, " cpd • Noise: ", d.noise],
                }),
                r.jsx("div", {
                  className:
                    "mt-3 inline-flex items-center gap-1.5 rounded-full bg-purple-950/80 px-3 py-1 text-[10px] font-bold text-purple-300 border border-purple-800/60 shadow-sm",
                  children: r.jsx("span", {
                    children: rot ? "Next block starts at your last threshold" : "Independent Staircase • Resetting to 0.50%",
                  }),
                }),
              ],
            }),
          }),
        !N &&
          r.jsx(zi, {
            levelConfig: i,
            conditionIndex: c + 1,
            totalConditions: o.length,
            testFreqCpd: g.condition.testSpatialFreqCpd,
            noiseGrainName: g.condition.noiseGrainName,
            currentContrast: g.currentContrast,
            consecutiveCorrect: g.consecutiveCorrect,
            hasHadFirstError: g.hasHadFirstError,
            onExit: m,
          }),
        r.jsxs("div", {
          className:
            "df-shape absolute top-20 right-4 z-20 flex items-center gap-1 rounded-xl bg-slate-900/80 p-1 backdrop-blur-md border border-slate-700/60 text-xs",
          children: [
            r.jsx("button", {
              onClick: () => x("elliptical-gabor"),
              className: `rounded-lg px-2.5 py-1 font-semibold transition-all ${f === "elliptical-gabor" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
              children: "Elliptical Gabor",
            }),
            r.jsx("button", {
              onClick: () => x("circular-gabor"),
              className: `rounded-lg px-2.5 py-1 font-semibold transition-all ${f === "circular-gabor" ? "bg-purple-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
              children: "Circular Gabor",
            }),
          ],
        }),
        !rot &&
          j === "idle" &&
          c === 0 &&
          g.totalTrials === 0 &&
          r.jsx("div", {
            className:
              "absolute inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
            children: r.jsxs("div", {
              className:
                "max-w-md w-full rounded-2xl bg-white p-6 text-center shadow-2xl dark:bg-slate-900 text-slate-900 dark:text-white",
              children: [
                r.jsx("div", {
                  className:
                    "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
                  children: r.jsx(cn, {
                    className: "h-7 w-7 fill-purple-600 dark:fill-purple-400",
                  }),
                }),
                r.jsxs("h2", {
                  className: "mt-4 text-xl font-bold",
                  children: ["2-Step Direction Memory: Level ", i.level],
                }),
                r.jsx("p", {
                  className: "mt-1 text-xs text-slate-500",
                  children:
                    "Two Sequential Movements • Direction Discrimination Sequence",
                }),
                r.jsxs("div", {
                  className:
                    "mt-4 rounded-xl bg-slate-100 p-4 text-left text-xs space-y-3 dark:bg-slate-800",
                  children: [
                    r.jsx("div", {
                      className: "font-bold text-slate-800 dark:text-slate-200",
                      children: "How to Respond (Choose what feels easiest):",
                    }),
                    r.jsxs("div", {
                      className:
                        "rounded-lg bg-slate-200/70 p-2.5 dark:bg-slate-900/60 border border-slate-300/60 dark:border-slate-700/60",
                      children: [
                        r.jsx("span", {
                          className:
                            "font-bold text-purple-600 dark:text-purple-400 block",
                          children: "1. Sequential Arrow Keys:",
                        }),
                        r.jsxs("p", {
                          className:
                            "text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed",
                          children: [
                            "Simply tap the two directions in order: Press ",
                            r.jsx("strong", {
                              className: "text-slate-900 dark:text-white",
                              children: "←",
                            }),
                            " or ",
                            r.jsx("strong", {
                              className: "text-slate-900 dark:text-white",
                              children: "→",
                            }),
                            " for the 1st movement, then ",
                            r.jsx("strong", {
                              className: "text-slate-900 dark:text-white",
                              children: "←",
                            }),
                            " or ",
                            r.jsx("strong", {
                              className: "text-slate-900 dark:text-white",
                              children: "→",
                            }),
                            " for the 2nd movement.",
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className:
                        "rounded-lg bg-slate-200/70 p-2.5 dark:bg-slate-900/60 border border-slate-300/60 dark:border-slate-700/60",
                      children: [
                        r.jsx("span", {
                          className:
                            "font-bold text-purple-600 dark:text-purple-400 block",
                          children: "2. Click / Tap Buttons Directly:",
                        }),
                        r.jsxs("div", {
                          className:
                            "grid grid-cols-2 gap-2 text-[11px] mt-1 text-slate-700 dark:text-slate-300",
                          children: [
                            r.jsxs("div", {
                              className: "flex items-center gap-1.5",
                              children: [
                                r.jsx("span", {
                                  className:
                                    "font-mono font-bold text-blue-500",
                                  children: "← ←",
                                }),
                                r.jsx("span", { children: "Left then Left" }),
                              ],
                            }),
                            r.jsxs("div", {
                              className: "flex items-center gap-1.5",
                              children: [
                                r.jsx("span", {
                                  className:
                                    "font-mono font-bold text-emerald-500",
                                  children: "→ →",
                                }),
                                r.jsx("span", { children: "Right then Right" }),
                              ],
                            }),
                            r.jsxs("div", {
                              className: "flex items-center gap-1.5",
                              children: [
                                r.jsx("span", {
                                  className:
                                    "font-mono font-bold text-amber-500",
                                  children: "← →",
                                }),
                                r.jsx("span", { children: "Left then Right" }),
                              ],
                            }),
                            r.jsxs("div", {
                              className: "flex items-center gap-1.5",
                              children: [
                                r.jsx("span", {
                                  className:
                                    "font-mono font-bold text-indigo-500",
                                  children: "→ ←",
                                }),
                                r.jsx("span", { children: "Right then Left" }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => E(),
                  className:
                    "mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3 text-sm font-semibold text-white shadow-lg hover:bg-purple-500 active:scale-95 transition-all",
                  children: [
                    r.jsx("span", {
                      children: "Begin 2-Step Direction Memory Session",
                    }),
                    r.jsx(an, { className: "h-4 w-4" }),
                  ],
                }),
              ],
            }),
          }),
        r.jsxs("div", {
          className:
            "absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-2 px-4 pointer-events-auto",
          children: [
            r.jsxs("div", {
              className: "h-7 flex items-center justify-center",
              children: [
                X === "correct" &&
                  r.jsx("span", {
                    className:
                      "text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-700/50",
                    children: "✓ Correct Sequence",
                  }),
                X === "incorrect" &&
                  r.jsx("span", {
                    className:
                      "text-xs font-bold text-rose-400 bg-rose-950/80 px-3 py-1 rounded-full border border-rose-700/50",
                    children: "✗ Sequence Error",
                  }),
                j === "waiting_response" &&
                  !X &&
                  (K
                    ? r.jsxs("div", {
                        className:
                          "flex items-center gap-2 text-xs font-bold text-purple-200 bg-purple-950/90 px-3.5 py-1 rounded-full border border-purple-500/60 shadow-lg animate-pulse",
                        children: [
                          r.jsxs("span", {
                            children: [
                              "1st Step: ",
                              K === "left" ? "← Left" : "→ Right",
                            ],
                          }),
                          r.jsx("span", { children: "➔" }),
                          r.jsx("span", {
                            className: "text-white",
                            children: "Now press 2nd (← or →)",
                          }),
                        ],
                      })
                    : r.jsxs("span", {
                        className:
                          "text-[11px] text-slate-400 font-medium bg-slate-900/80 px-3 py-0.5 rounded-full border border-slate-800",
                        children: [
                          r.jsxs("span", { className: "df-keys", children: [
                            "Press ",
                            r.jsx("strong", { children: "←" }),
                            " / ",
                            r.jsx("strong", { children: "→" }),
                            " twice in order, or click a pair:",
                          ] }),
                          r.jsx("span", { className: "df-touch", children: "Tap the pair you saw:" }),
                        ],
                      })),
              ],
            }),
            r.jsxs("div", {
              className: "grid grid-cols-2 gap-3 max-w-md w-full",
              children: [
                r.jsxs("button", {
                  onClick: () => p("left-left"),
                  disabled: !M,
                  className: `flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold text-white shadow-xl backdrop-blur-md border transition-all ${Z === "left-left" ? "scale-95 bg-purple-500 border-purple-400" : K === "left" ? "bg-purple-950/70 border-purple-500 ring-2 ring-purple-500 hover:bg-purple-600" : M ? "bg-slate-900/90 border-slate-700 hover:bg-purple-600 cursor-pointer active:scale-95" : "bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed opacity-60"}`,
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-0.5 text-blue-400",
                      children: [
                        r.jsx(Pt, { className: "h-4 w-4" }),
                        r.jsx(Pt, { className: "h-4 w-4" }),
                      ],
                    }),
                    r.jsx("span", { children: "Left → Left" }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => p("right-right"),
                  disabled: !M,
                  className: `flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold text-white shadow-xl backdrop-blur-md border transition-all ${Z === "right-right" ? "scale-95 bg-purple-500 border-purple-400" : K === "right" ? "bg-purple-950/70 border-purple-500 ring-2 ring-purple-500 hover:bg-purple-600" : M ? "bg-slate-900/90 border-slate-700 hover:bg-purple-600 cursor-pointer active:scale-95" : "bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed opacity-60"}`,
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-0.5 text-emerald-400",
                      children: [
                        r.jsx(_t, { className: "h-4 w-4" }),
                        r.jsx(_t, { className: "h-4 w-4" }),
                      ],
                    }),
                    r.jsx("span", { children: "Right → Right" }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => p("left-right"),
                  disabled: !M,
                  className: `flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold text-white shadow-xl backdrop-blur-md border transition-all ${Z === "left-right" ? "scale-95 bg-purple-500 border-purple-400" : K === "left" ? "bg-purple-950/70 border-purple-500 ring-2 ring-purple-500 hover:bg-purple-600" : M ? "bg-slate-900/90 border-slate-700 hover:bg-purple-600 cursor-pointer active:scale-95" : "bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed opacity-60"}`,
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-0.5 text-amber-400",
                      children: [
                        r.jsx(Pt, { className: "h-4 w-4" }),
                        r.jsx(_t, { className: "h-4 w-4" }),
                      ],
                    }),
                    r.jsx("span", { children: "Left → Right" }),
                  ],
                }),
                r.jsxs("button", {
                  onClick: () => p("right-left"),
                  disabled: !M,
                  className: `flex items-center justify-center gap-2 rounded-xl py-3 px-4 text-xs font-bold text-white shadow-xl backdrop-blur-md border transition-all ${Z === "right-left" ? "scale-95 bg-purple-500 border-purple-400" : K === "right" ? "bg-purple-950/70 border-purple-500 ring-2 ring-purple-500 hover:bg-purple-600" : M ? "bg-slate-900/90 border-slate-700 hover:bg-purple-600 cursor-pointer active:scale-95" : "bg-slate-900/50 border-slate-800 text-slate-500 cursor-not-allowed opacity-60"}`,
                  children: [
                    r.jsxs("div", {
                      className: "flex items-center gap-0.5 text-indigo-400",
                      children: [
                        r.jsx(_t, { className: "h-4 w-4" }),
                        r.jsx(Pt, { className: "h-4 w-4" }),
                      ],
                    }),
                    r.jsx("span", { children: "Right → Left" }),
                  ],
                }),
              ],
            }),
          ],
        }),
        N &&
          k &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto",
            children: r.jsxs("div", {
              className:
                "w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 text-slate-900 dark:text-white my-8",
              children: [
                r.jsxs("div", {
                  className: "text-center",
                  children: [
                    r.jsx("div", {
                      className:
                        "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400 shadow-md",
                      children: r.jsx(on, { className: "h-9 w-9" }),
                    }),
                    r.jsx("h2", {
                      className: "mt-3 text-2xl font-black",
                      children: "2-Step Direction Memory Cycle Completed!",
                    }),
                    r.jsxs("p", {
                      className: "text-xs text-slate-500",
                      children: [
                        "Complexity Level ",
                        i.level,
                        " • 2-Step Direction Memory Discrimination",
                      ],
                    }),
                    k.passedLevel
                      ? r.jsxs("div", {
                          className: "mt-4 flex flex-col items-center gap-2",
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",
                              children: [
                                r.jsx(rl, { className: "h-4 w-4" }),
                                r.jsx("span", {
                                  className: "font-bold",
                                  children: "Level Passed! Criterion Met",
                                }),
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-xs text-slate-400",
                              children: [
                                "2.0 cpd acuity: ",
                                r.jsxs("strong", {
                                  className: "text-emerald-400 font-mono",
                                  children: [
                                    (k.meanCSByFreq[2] || 0).toFixed(1),
                                    " CS",
                                  ],
                                }),
                                " (Target: ≥ 100 CS / ≤ 1.0% threshold)",
                              ],
                            }),
                          ],
                        })
                      : r.jsxs("div", {
                          className: "mt-4 flex flex-col items-center gap-2",
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 rounded-xl bg-amber-50 px-4 py-2 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
                              children: [
                                r.jsx($n, { className: "h-4 w-4" }),
                                r.jsx("span", {
                                  className: "font-bold",
                                  children: "Criterion Not Met — Try Again",
                                }),
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-xs text-slate-400",
                              children: [
                                "2.0 cpd acuity: ",
                                r.jsxs("strong", {
                                  className: "text-amber-400 font-mono",
                                  children: [
                                    (k.meanCSByFreq[2] || 0).toFixed(1),
                                    " CS",
                                  ],
                                }),
                                " (Target: ≥ 100 CS / ≤ 1.0% threshold)",
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-[11px] text-slate-500",
                              children: [
                                "Train again at Level ",
                                i.level,
                                " to sharpen your high-frequency sequential motion memory.",
                              ],
                            }),
                          ],
                        }),
                  ],
                }),
                r.jsx("div", {
                  className: "mt-6 flex justify-center",
                  children: r.jsxs("button", {
                    onClick: s,
                    className:
                      "w-full sm:w-auto px-8 py-3.5 rounded-xl bg-purple-600 text-sm font-bold text-white shadow-lg hover:bg-purple-500 active:scale-95 transition-all flex items-center justify-center gap-2",
                    children: [
                      r.jsx(on, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Return to Dashboard" }),
                    ],
                  }),
                }),
              ],
            }),
          }),
      ],
    });
  },
  If = ({ customConfig: e, calibration: t, onFinishSession: n, onExit: s }) => {
    const l = T.useRef(null),
      a = T.useRef(new nl()),
      i = Math.max(1, Math.min(20, e.sequenceLength || 1)),
      o = Math.max(150, e.stimulusDurationMs || 500),
      c = Math.max(80, e.stimulusIsiMs || 250),
      h = Xe.find((U) => U.level === e.level) || Xe[0],
      g = T.useRef(Mi()).current,
      [v, y] = T.useState(0),
      [N, b] = T.useState(() =>
        Hn(g[0], {
          initialContrast: e.initialContrast,
          maxTrials: e.maxTrialsPerCondition,
          minReversals: e.minReversals,
          completionRule: e.completionRule,
        }),
      ),
      k = T.useRef([]),
      [z, d] = T.useState(!1),
      [u, f] = T.useState(null),
      [x, w] = T.useState(null),
      S = T.useRef(Math.random() < 0.5 ? 0 : 1),
      j = e.directionMode === "4-direction",
      [C, X] = T.useState(
        j || e.apertureShape === "circle"
          ? "circular-gabor"
          : e.apertureShape || "elliptical-gabor",
      ),
      [D, Z] = T.useState([]),
      [W, K] = T.useState(0),
      [q, Q] = T.useState("idle"),
      [J, se] = T.useState([]),
      [E, P] = T.useState(null),
      [m, p] = T.useState(null),
      M = T.useRef(0),
      F = T.useRef(0),
      _ = T.useRef(null);
    T.useEffect(() => {
      const U = () => {
        const O = l.current;
        if (O) {
          const V = window.devicePixelRatio || 1;
          ((O.width = Math.round(window.innerWidth * V)),
            (O.height = Math.round(window.innerHeight * V)));
        }
      };
      return (
        U(),
        window.addEventListener("resize", U),
        () => window.removeEventListener("resize", U)
      );
    }, []);
    const R = T.useCallback(() => {
      _.current && (clearTimeout(_.current), (_.current = null));
      const U = [],
        O = j ? ["left", "right", "up", "down"] : ["left", "right"];
      for (let V = 0; V < i; V++)
        U.push(O[Math.floor(Math.random() * O.length)]);
      (Z(U),
        K(0),
        se([]),
        P(null),
        p(null),
        Q("stimulus"),
        (M.current = performance.now()));
    }, [i, j]);
    T.useEffect(() => {
      let U = !1;
      const O = (V) => {
        if (U) return;
        const ce = l.current;
        if (ce && !z) {
          const ve = N.currentContrast,
            de = N.condition,
            le = V - M.current;
          let me = !1,
            be = D[W] || "left";
          q === "stimulus"
            ? ((be = D[W] || "left"),
              le < o
                ? (me = !0)
                : ((me = !1),
                  W < i - 1
                    ? (Q("isi"), (M.current = V))
                    : Q("waiting_response")))
            : q === "isi" &&
              ((me = !1),
              le >= c && (K((ll) => ll + 1), Q("stimulus"), (M.current = V)));
          const Vt = window.devicePixelRatio || 1,
            sl = Zo(e, v, g.length, S.current);
          a.current.render({
            canvas: ce,
            testSpatialFreqCpd: de.testSpatialFreqCpd,
            testContrast: ve,
            levelConfig: h,
            pixelsPerDegree: t.pixelsPerDegree * Vt,
            direction: be,
            elapsedMs: le,
            showCenterMoving: me,
            apertureShape: C,
            noiseGrainScale: de.noiseGrainScale,
            customSpeedHz: e.customSpeedHz,
            customBackgroundContrast: e.customNoiseContrast,
            backgroundType: e.backgroundType,
            backgroundOrientationDeg: sl,
          });
        }
        F.current = requestAnimationFrame(O);
      };
      return (
        (F.current = requestAnimationFrame(O)),
        () => {
          ((U = !0), cancelAnimationFrame(F.current));
        }
      );
    }, [N, q, W, D, o, c, i, h, t, z, C, e, v, g]);
    const I = T.useCallback(
        (U) => {
          const O = U.filter((le) => le.testSpatialFreqCpd === 2),
            ce =
              (O.length > 0
                ? O.reduce((le, me) => le + me.contrastThreshold, 0) / O.length
                : 0.05) <= Ti,
            ve = {};
          [0.25, 0.5, 1, 2].forEach((le) => {
            const me = U.filter((be) => be.testSpatialFreqCpd === le);
            ve[le] = me.length
              ? me.reduce((be, Vt) => be + Vt.contrastSensitivity, 0) /
                me.length
              : 0;
          });
          const de = {
            id: `session-custom-${Date.now()}`,
            date: new Date().toISOString(),
            mode: "custom-n-step",
            complexityLevel: e.level,
            results: U,
            meanCSByFreq: ve,
            passedLevel: ce,
            customConfig: e,
          };
          if ((f(de), d(!0), n(de), ce)) {
            Bn.playCelebrationSound();
            try {
              Di({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
            } catch {}
          }
        },
        [e, n],
      ),
      A = T.useCallback(() => {
        (k.current.length > 0 && !z && I(k.current), s());
      }, [I, z, s]),
      H = T.useCallback(
        (U) => {
          Q("idle");
          let O = !0;
          for (let de = 0; de < i; de++)
            if (U[de] !== D[de]) {
              O = !1;
              break;
            }
          P(O ? "correct" : "incorrect");
          const V = "left",
            ce = O ? "left" : "right",
            { updatedState: ve } = Pi(N, V, ce);
          if ((O || Bn.playErrorTone(), ve.isComplete)) {
            const de = _i(ve);
            k.current.push(de);
            const le = v + 1;
            if (le < g.length) {
              const me = g[le];
              y(le);
              const be = Hn(me, {
                initialContrast: e.initialContrast || wu,
                maxTrials: e.maxTrialsPerCondition,
                minReversals: e.minReversals,
                completionRule: e.completionRule,
              });
              b(be);
              const Vt = Zo(e, le, g.length, S.current);
              (w({
                blockNumber: le + 1,
                freq: me.testSpatialFreqCpd,
                noise: me.noiseGrainName,
                angle: Vt,
              }),
                (_.current = window.setTimeout(() => {
                  (w(null), R());
                }, 1100)));
            } else I(k.current);
          } else (b(ve), (_.current = window.setTimeout(() => R(), 400)));
        },
        [i, D, N, v, g, e, R, I],
      ),
      B = T.useCallback(
        (U) => {
          if (q !== "waiting_response" && q !== "stimulus") return;
          if (i === 1) {
            (p(U), H([U]));
            return;
          }
          if (q !== "waiting_response") return;
          const O = [...J, U];
          (se(O), p(U), O.length >= i && H(O));
        },
        [q, i, J, H],
      ),
      Y = T.useCallback(() => {
        J.length > 0 && q === "waiting_response" && se((U) => U.slice(0, -1));
      }, [J, q]);
    T.useEffect(() => {
      const U = (O) => {
        z ||
          (O.key === "ArrowLeft" || O.key === "a" || O.key === "A"
            ? (O.preventDefault(), B("left"))
            : O.key === "ArrowRight" || O.key === "d" || O.key === "D"
              ? (O.preventDefault(), B("right"))
              : j && (O.key === "ArrowUp" || O.key === "w" || O.key === "W")
                ? (O.preventDefault(), B("up"))
                : j && (O.key === "ArrowDown" || O.key === "s" || O.key === "S")
                  ? (O.preventDefault(), B("down"))
                  : O.key === "Backspace" || O.key === "Delete"
                    ? (O.preventDefault(), Y())
                    : O.key === " " &&
                      q === "idle" &&
                      N.totalTrials === 0 &&
                      (O.preventDefault(), R()));
      };
      return (
        window.addEventListener("keydown", U),
        () => window.removeEventListener("keydown", U)
      );
    }, [B, Y, q, N, R, z, j]);
    const G = (q === "waiting_response" || (i === 1 && q === "stimulus")) && !x;
    return r.jsxs("div", {
      className:
        "relative h-screen w-screen overflow-hidden bg-slate-900 select-none",
      children: [
        r.jsx("canvas", {
          ref: l,
          className: "absolute inset-0 block h-full w-full",
          style: { width: "100vw", height: "100vh" },
        }),
        x &&
          r.jsx("div", {
            className:
              "absolute inset-0 z-40 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-none",
            children: r.jsxs("div", {
              className:
                "rounded-2xl bg-slate-900/90 border border-cyan-500/60 p-6 text-center shadow-2xl max-w-sm mx-4",
              children: [
                r.jsx("span", {
                  className:
                    "text-xs font-black text-cyan-400 uppercase tracking-widest block",
                  children: "Block Complete",
                }),
                r.jsxs("h3", {
                  className: "text-lg font-black text-white mt-1",
                  children: ["Pattern ", x.blockNumber, " of ", g.length],
                }),
                r.jsxs("p", {
                  className: "text-xs text-slate-300 mt-1 font-mono",
                  children: ["Target: ", x.freq, " cpd • Noise: ", x.noise],
                }),
                e.backgroundType === "cross-oriented-grating" &&
                  x.angle !== void 0 &&
                  r.jsxs("p", {
                    className: "text-[11px] text-purple-300 mt-1 font-mono",
                    children: [
                      "AORE Tilt: ",
                      x.angle,
                      "° (",
                      ku(x.angle).name,
                      ")",
                    ],
                  }),
                r.jsx("div", {
                  className:
                    "mt-3 inline-flex items-center gap-1.5 rounded-full bg-cyan-950/80 px-3 py-1 text-[10px] font-bold text-cyan-300 border border-cyan-800/60 shadow-sm",
                  children: r.jsxs("span", {
                    children: [
                      "Independent Staircase • Resetting to ",
                      ((e.initialContrast || 0.05) * 100).toFixed(1),
                      "%",
                    ],
                  }),
                }),
              ],
            }),
          }),
        !z &&
          r.jsx(zi, {
            levelConfig: h,
            conditionIndex: v + 1,
            totalConditions: g.length,
            testFreqCpd: N.condition.testSpatialFreqCpd,
            noiseGrainName: N.condition.noiseGrainName,
            currentContrast: N.currentContrast,
            consecutiveCorrect: N.consecutiveCorrect,
            hasHadFirstError: N.hasHadFirstError,
            onExit: A,
          }),
        r.jsxs("div", {
          className: "absolute top-20 right-4 z-20 flex items-center gap-2",
          children: [
            r.jsxs("div", {
              className:
                "rounded-xl bg-slate-900/80 px-3 py-1 text-[11px] font-semibold text-cyan-400 backdrop-blur-md border border-slate-700/60 flex items-center gap-1.5 shadow-md",
              children: [
                r.jsx(Ei, { className: "h-3.5 w-3.5 text-yellow-400" }),
                r.jsxs("span", { children: [o, " ms Flash"] }),
                r.jsx("span", { children: "•" }),
                r.jsx("span", {
                  children: e.customSpeedHz
                    ? `${e.customSpeedHz.toFixed(1)} Hz`
                    : h.speedName,
                }),
                i > 1 &&
                  r.jsxs("span", {
                    className: "text-slate-400",
                    children: ["• ", i, "-Step"],
                  }),
              ],
            }),
            r.jsxs("div", {
              className:
                "flex items-center gap-1 rounded-xl bg-slate-900/80 p-1 backdrop-blur-md border border-slate-700/60 text-xs",
              children: [
                r.jsx("button", {
                  onClick: () => X("elliptical-gabor"),
                  className: `rounded-lg px-2.5 py-1 font-semibold transition-all ${C === "elliptical-gabor" || C === "gabor" ? "bg-cyan-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
                  children: "Elliptical",
                }),
                r.jsx("button", {
                  onClick: () => X("circular-gabor"),
                  className: `rounded-lg px-2.5 py-1 font-semibold transition-all ${C === "circular-gabor" || C === "circle" ? "bg-cyan-600 text-white shadow-sm" : "text-slate-400 hover:text-white"}`,
                  children: "Circular",
                }),
              ],
            }),
          ],
        }),
        q === "idle" &&
          v === 0 &&
          N.totalTrials === 0 &&
          r.jsx("div", {
            className:
              "absolute inset-0 z-30 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4",
            children: r.jsxs("div", {
              className:
                "max-w-md w-full rounded-2xl bg-white p-6 text-center shadow-2xl dark:bg-slate-900 text-slate-900 dark:text-white",
              children: [
                r.jsx("div", {
                  className:
                    "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-400",
                  children: r.jsx(cn, {
                    className: "h-7 w-7 fill-cyan-600 dark:fill-cyan-400",
                  }),
                }),
                r.jsxs("h2", {
                  className: "mt-4 text-xl font-bold",
                  children: ["Custom Session: Level ", h.level],
                }),
                r.jsxs("div", {
                  className:
                    "mt-1 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 font-mono",
                  children: [
                    r.jsxs("span", { children: [i, "-Step Sequence"] }),
                    r.jsx("span", { children: "•" }),
                    r.jsxs("span", { children: [o, " ms"] }),
                    r.jsx("span", { children: "•" }),
                    r.jsx("span", {
                      children: e.customSpeedHz
                        ? `${e.customSpeedHz.toFixed(1)} Hz`
                        : h.speedName,
                    }),
                    r.jsx("span", { children: "•" }),
                    r.jsx("span", {
                      className: "capitalize",
                      children: e.backgroundType.replace(/-/g, " "),
                    }),
                  ],
                }),
                r.jsx("p", {
                  className:
                    "mt-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed",
                  children:
                    i === 1
                      ? j
                        ? r.jsxs(r.Fragment, {
                            children: [
                              "Watch the center grating drift and respond ",
                              r.jsx("strong", { children: "LEFT" }),
                              " (←/A), ",
                              r.jsx("strong", { children: "RIGHT" }),
                              " (→/D), ",
                              r.jsx("strong", { children: "UP" }),
                              " (↑/W), or ",
                              r.jsx("strong", { children: "DOWN" }),
                              " (↓/S).",
                            ],
                          })
                        : r.jsxs(r.Fragment, {
                            children: [
                              "Watch the center grating drift and respond ",
                              r.jsx("strong", { children: "LEFT" }),
                              " (←) or ",
                              r.jsx("strong", { children: "RIGHT" }),
                              " (→).",
                            ],
                          })
                      : j
                        ? r.jsxs(r.Fragment, {
                            children: [
                              "Watch the ",
                              r.jsxs("strong", {
                                children: [i, " sequential movements"],
                              }),
                              " in the center. Then enter the directions in order using ",
                              r.jsx("strong", { children: "←, →, ↑, ↓" }),
                              " (or A, D, W, S).",
                            ],
                          })
                        : r.jsxs(r.Fragment, {
                            children: [
                              "Watch the ",
                              r.jsxs("strong", {
                                children: [i, " sequential movements"],
                              }),
                              " in the center. Then enter the directions in order using ",
                              r.jsx("strong", { children: "←" }),
                              " and ",
                              r.jsx("strong", { children: "→" }),
                              ".",
                            ],
                          }),
                }),
                r.jsxs("button", {
                  onClick: () => R(),
                  className:
                    "mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-600 py-3 text-sm font-semibold text-white shadow-lg hover:bg-cyan-500 active:scale-95 transition-all",
                  children: [
                    r.jsx("span", { children: "Begin Custom Session" }),
                    r.jsx(an, { className: "h-4 w-4" }),
                  ],
                }),
              ],
            }),
          }),
        r.jsxs("div", {
          className:
            "absolute bottom-6 left-0 right-0 z-20 flex flex-col items-center gap-2 px-4 pointer-events-auto",
          children: [
            r.jsxs("div", {
              className: "h-7 flex items-center justify-center",
              children: [
                E === "correct" &&
                  r.jsxs("span", {
                    className:
                      "text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-700/50",
                    children: ["✓ Correct ", i > 1 ? "Sequence" : "Direction"],
                  }),
                E === "incorrect" &&
                  r.jsx("span", {
                    className:
                      "text-xs font-bold text-rose-400 bg-rose-950/80 px-3 py-1 rounded-full border border-rose-700/50",
                    children: "✗ Error",
                  }),
              ],
            }),
            i > 1 &&
              r.jsxs("div", {
                className:
                  "flex flex-wrap items-center justify-center gap-1.5 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-700 shadow-xl mb-1 max-w-2xl max-h-32 overflow-y-auto",
                children: [
                  r.jsxs("span", {
                    className: "text-[11px] font-bold text-slate-400 mr-1",
                    children: ["Step ", J.length, "/", i, ":"],
                  }),
                  Array.from({ length: i }).map((U, O) => {
                    const V = J[O],
                      ce = O === J.length && q === "waiting_response";
                    return r.jsxs(
                      "div",
                      {
                        className: `${i > 8 ? "h-7 px-2 text-[10px]" : "h-8 px-2.5 text-xs"} rounded-xl flex items-center justify-center gap-1 font-bold transition-all border ${V === "left" ? "bg-blue-600 text-white border-blue-400 shadow-sm" : V === "right" ? "bg-emerald-600 text-white border-emerald-400 shadow-sm" : V === "up" ? "bg-purple-600 text-white border-purple-400 shadow-sm" : V === "down" ? "bg-amber-600 text-white border-amber-400 shadow-sm" : ce ? "bg-slate-800 text-cyan-300 border-cyan-400 ring-2 ring-cyan-500/40 animate-pulse" : "bg-slate-950 text-slate-600 border-slate-800"}`,
                        children: [
                          V === "left" && r.jsx(Pt, { className: "h-3 w-3" }),
                          V === "right" && r.jsx(_t, { className: "h-3 w-3" }),
                          V === "up" && r.jsx(ec, { className: "h-3 w-3" }),
                          V === "down" && r.jsx(Jo, { className: "h-3 w-3" }),
                          !V && r.jsx("span", { children: O + 1 }),
                        ],
                      },
                      O,
                    );
                  }),
                  J.length > 0 &&
                    q === "waiting_response" &&
                    r.jsxs("button", {
                      onClick: Y,
                      className:
                        "ml-2 flex items-center gap-1 text-[11px] font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg transition-all",
                      title: "Undo last step (Backspace)",
                      children: [
                        r.jsx(Cf, { className: "h-3.5 w-3.5" }),
                        r.jsx("span", { children: "Undo" }),
                      ],
                    }),
                ],
              }),
            j
              ? r.jsxs("div", {
                  className: "flex flex-col items-center gap-2 max-w-sm w-full",
                  children: [
                    r.jsxs("button", {
                      onClick: () => B("up"),
                      disabled: !G,
                      className: `w-36 flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-sm font-black shadow-2xl backdrop-blur-md transition-all border ${m === "up" ? "scale-95 bg-purple-500 text-white border-purple-400" : G ? "bg-slate-900/90 text-white border-slate-700 hover:bg-purple-600 hover:border-purple-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                      children: [
                        r.jsx(ec, { className: "h-5 w-5" }),
                        r.jsxs("div", {
                          children: [
                            r.jsx("span", {
                              className: "block leading-none",
                              children: "UP",
                            }),
                            r.jsx("span", {
                              className:
                                "df-keys text-[9px] font-normal opacity-70 font-mono",
                              children: "↑ or W",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("div", {
                      className: "flex w-full justify-center gap-3",
                      children: [
                        r.jsxs("button", {
                          onClick: () => B("left"),
                          disabled: !G,
                          className: `flex-1 flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-sm font-black shadow-2xl backdrop-blur-md transition-all border ${m === "left" ? "scale-95 bg-cyan-500 text-white border-cyan-400" : G ? "bg-slate-900/90 text-white border-slate-700 hover:bg-cyan-600 hover:border-cyan-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                          children: [
                            r.jsx(Pt, { className: "h-5 w-5" }),
                            r.jsxs("div", {
                              className: "text-left",
                              children: [
                                r.jsx("span", {
                                  className: "block leading-none",
                                  children: "LEFT",
                                }),
                                r.jsx("span", {
                                  className:
                                    "df-keys text-[9px] font-normal opacity-70 font-mono",
                                  children: "← or A",
                                }),
                              ],
                            }),
                          ],
                        }),
                        r.jsxs("button", {
                          onClick: () => B("right"),
                          disabled: !G,
                          className: `flex-1 flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-sm font-black shadow-2xl backdrop-blur-md transition-all border ${m === "right" ? "scale-95 bg-cyan-500 text-white border-cyan-400" : G ? "bg-slate-900/90 text-white border-slate-700 hover:bg-cyan-600 hover:border-cyan-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                          children: [
                            r.jsxs("div", {
                              className: "text-right",
                              children: [
                                r.jsx("span", {
                                  className: "block leading-none",
                                  children: "RIGHT",
                                }),
                                r.jsx("span", {
                                  className:
                                    "df-keys text-[9px] font-normal opacity-70 font-mono",
                                  children: "→ or D",
                                }),
                              ],
                            }),
                            r.jsx(_t, { className: "h-5 w-5" }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("button", {
                      onClick: () => B("down"),
                      disabled: !G,
                      className: `w-36 flex items-center justify-center gap-2 rounded-2xl py-3 px-4 text-sm font-black shadow-2xl backdrop-blur-md transition-all border ${m === "down" ? "scale-95 bg-amber-500 text-white border-amber-400" : G ? "bg-slate-900/90 text-white border-slate-700 hover:bg-amber-600 hover:border-amber-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                      children: [
                        r.jsx(Jo, { className: "h-5 w-5" }),
                        r.jsxs("div", {
                          children: [
                            r.jsx("span", {
                              className: "block leading-none",
                              children: "DOWN",
                            }),
                            r.jsx("span", {
                              className:
                                "df-keys text-[9px] font-normal opacity-70 font-mono",
                              children: "↓ or S",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                })
              : r.jsxs("div", {
                  className:
                    "flex justify-center items-center gap-4 max-w-md w-full",
                  children: [
                    r.jsxs("button", {
                      onClick: () => B("left"),
                      disabled: !G,
                      className: `flex-1 flex items-center justify-center gap-3 rounded-2xl py-4 px-6 text-base font-black shadow-2xl backdrop-blur-md transition-all border ${m === "left" ? "scale-95 bg-cyan-500 text-white border-cyan-400" : G ? "bg-slate-900/90 text-white border-slate-700 hover:bg-cyan-600 hover:border-cyan-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                      children: [
                        r.jsx(Pt, { className: "h-6 w-6" }),
                        r.jsxs("div", {
                          className: "text-left",
                          children: [
                            r.jsx("span", {
                              className: "block leading-none",
                              children: "LEFT",
                            }),
                            r.jsx("span", {
                              className:
                                "df-keys text-[10px] font-normal opacity-70 font-mono",
                              children: "← or A",
                            }),
                          ],
                        }),
                      ],
                    }),
                    r.jsxs("button", {
                      onClick: () => B("right"),
                      disabled: !G,
                      className: `flex-1 flex items-center justify-center gap-3 rounded-2xl py-4 px-6 text-base font-black shadow-2xl backdrop-blur-md transition-all border ${m === "right" ? "scale-95 bg-cyan-500 text-white border-cyan-400" : G ? "bg-slate-900/90 text-white border-slate-700 hover:bg-cyan-600 hover:border-cyan-500 active:scale-95 cursor-pointer" : "bg-slate-900/50 text-slate-500 border-slate-800 cursor-not-allowed opacity-60"}`,
                      children: [
                        r.jsxs("div", {
                          className: "text-right",
                          children: [
                            r.jsx("span", {
                              className: "block leading-none",
                              children: "RIGHT",
                            }),
                            r.jsx("span", {
                              className:
                                "df-keys text-[10px] font-normal opacity-70 font-mono",
                              children: "→ or D",
                            }),
                          ],
                        }),
                        r.jsx(_t, { className: "h-6 w-6" }),
                      ],
                    }),
                  ],
                }),
          ],
        }),
        z &&
          u &&
          r.jsx("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md overflow-y-auto",
            children: r.jsxs("div", {
              className:
                "w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900 text-slate-900 dark:text-white my-8",
              children: [
                r.jsxs("div", {
                  className: "text-center",
                  children: [
                    r.jsx("div", {
                      className:
                        "mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-400 shadow-md",
                      children: r.jsx(on, { className: "h-9 w-9" }),
                    }),
                    r.jsx("h2", {
                      className: "mt-3 text-2xl font-black",
                      children: "Custom Session Completed!",
                    }),
                    r.jsxs("p", {
                      className: "text-xs text-slate-500",
                      children: [
                        "Level ",
                        h.level,
                        " • ",
                        i,
                        "-Step Sequence • ",
                        o,
                        " ms Stimulus • ",
                        k.current.length,
                        " Blocks",
                      ],
                    }),
                    u.passedLevel
                      ? r.jsxs("div", {
                          className: "mt-4 flex flex-col items-center gap-2",
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800",
                              children: [
                                r.jsx(rl, { className: "h-4 w-4" }),
                                r.jsx("span", {
                                  className: "font-bold",
                                  children: "Level Passed! Criterion Met",
                                }),
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-xs text-slate-400",
                              children: [
                                "2.0 cpd acuity: ",
                                r.jsxs("strong", {
                                  className: "text-emerald-400 font-mono",
                                  children: [
                                    (u.meanCSByFreq[2] || 0).toFixed(1),
                                    " CS",
                                  ],
                                }),
                                " (Target: ≥ 100 CS / ≤ 1.0% threshold)",
                              ],
                            }),
                          ],
                        })
                      : r.jsxs("div", {
                          className: "mt-4 flex flex-col items-center gap-2",
                          children: [
                            r.jsxs("div", {
                              className:
                                "flex items-center gap-1.5 rounded-xl bg-amber-50 px-4 py-2 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-800",
                              children: [
                                r.jsx($n, { className: "h-4 w-4" }),
                                r.jsx("span", {
                                  className: "font-bold",
                                  children: "Criterion Not Met — Try Again",
                                }),
                              ],
                            }),
                            r.jsxs("p", {
                              className: "text-xs text-slate-400",
                              children: [
                                "2.0 cpd acuity: ",
                                r.jsxs("strong", {
                                  className: "text-amber-400 font-mono",
                                  children: [
                                    (u.meanCSByFreq[2] || 0).toFixed(1),
                                    " CS",
                                  ],
                                }),
                                " (Target: ≥ 100 CS / ≤ 1.0% threshold)",
                              ],
                            }),
                            r.jsx("p", {
                              className: "text-[11px] text-slate-500",
                              children:
                                "Train again with this protocol to strengthen your high-frequency temporal discrimination.",
                            }),
                          ],
                        }),
                  ],
                }),
                r.jsx("div", {
                  className: "mt-6 flex justify-center",
                  children: r.jsxs("button", {
                    onClick: s,
                    className:
                      "w-full sm:w-auto px-8 py-3.5 rounded-xl bg-cyan-600 text-sm font-bold text-white shadow-lg hover:bg-cyan-500 active:scale-95 transition-all flex items-center justify-center gap-2",
                    children: [
                      r.jsx(on, { className: "h-4 w-4" }),
                      r.jsx("span", { children: "Return to Dashboard" }),
                    ],
                  }),
                }),
              ],
            }),
          }),
      ],
    });
  },
  Of = () => {
    const [e] = T.useState(Gh()),
      [t, n] = T.useState(Qh()),
      [s, l] = T.useState(As()),
      [a, i] = T.useState(Xh()),
      [o, c] = T.useState("dashboard"),
      [h, g] = T.useState("standard"),
      v = (f) => {
        const x = { ...t, ...f };
        (n(x), Yo(x));
      },
      y = (f) => {
        const x = { ...a, ...f };
        (i(x), Zh(x));
      },
      N = (f) => {
        (g("standard"),
          f === "motion"
            ? c("motion")
            : f === "two-step-direction"
              ? c("two-step-direction")
              : f === "audio-flow"
                ? c("audio-flow")
                : f === "rotation"
                  ? c("rotation")
                  : AV_LEVEL_KEY[f] && c(f));
      },
      b = (f) => {
        (g("custom"), y(f), c("custom-session"));
      },
      k = (f) => {
        (Xo(f), l((C) => [...C, f]));
        const j = nextProgress(t, f);
        (n(j), Yo(j));
      },
      /* The rotation ends with a record for each mode at once: each record's
         level step is taken on the one before it, or all but the last would
         be lost. */
      kMany = (list) => {
        let j = t;
        (list.forEach((f) => {
          (Xo(f), (j = nextProgress(j, f)));
        }),
          l((C) => [...C, ...list]),
          n(j),
          Yo(j));
      },
      z = (f) => {
        (Xo(f), l((x) => [...x, f]));
      },
      d = (f) => {
        const x = Kh(f);
        l(x);
      },
      u = () => {
        (Yh(), l([]));
      };
    return r.jsxs("div", {
      className: "min-h-screen bg-slate-950 font-sans",
      children: [
        o === "dashboard" &&
          r.jsx(zf, {
            progress: t,
            sessions: s,
            customConfig: a,
            calibration: e,
            activeTab: h,
            onTabChange: g,
            onStartSession: N,
            onUpdateProgress: v,
            onUpdateCustomConfig: y,
            onLaunchCustomSession: b,
            onDeleteSession: d,
            onClearSessions: u,
          }),
        o === "rotation" &&
          r.jsx(RotationSession, {
            progress: t,
            sessions: s,
            calibration: e,
            onFinish: k,
            onFinishMany: kMany,
            onExit: () => c("dashboard"),
          }),
        o === "motion" &&
          r.jsx(Rf, {
            complexityLevel: t.currentMotionLevel,
            calibration: e,
            replicationsCount: t.replicationsAtCurrentLevel,
            onFinishSession: k,
            onExit: () => c("dashboard"),
          }),
        o === "two-step-direction" &&
          r.jsx(Af, {
            complexityLevel: t.currentTwoStepLevel,
            calibration: e,
            onFinishSession: k,
            onExit: () => c("dashboard"),
          }),
        o === "audio-flow" &&
          r.jsx(AfSession, {
            complexityLevel: t.currentAudioLevel || 1,
            onFinishSession: k,
            onExit: () => c("dashboard"),
          }),
        AV_LEVEL_KEY[o] &&
          r.jsx(AvSession, {
            complexityLevel: t[AV_LEVEL_KEY[o]] || 1,
            calibration: e,
            memory: o === "av-two-step",
            onFinishSession: k,
            onExit: () => c("dashboard"),
          }),
        o === "custom-session" &&
          r.jsx(If, {
            customConfig: a,
            calibration: e,
            onFinishSession: z,
            onExit: () => c("dashboard"),
          }),
      ],
    });
  };
vu(document.getElementById("root")).render(
  r.jsx(T.StrictMode, { children: r.jsx(Of, {}) }),
);
