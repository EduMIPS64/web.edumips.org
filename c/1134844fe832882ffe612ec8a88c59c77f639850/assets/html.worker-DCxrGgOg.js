(function() {
	var oc = class {
		constructor() {
			this.listeners = [], this.unexpectedErrorHandler = function(e) {
				setTimeout(() => {
					throw e.stack ? ti.isErrorNoTelemetry(e) ? new ti(e.message + `

` + e.stack) : /* @__PURE__ */ new Error(e.message + `

` + e.stack) : e;
				}, 0);
			};
		}
		emit(e) {
			this.listeners.forEach((t) => {
				t(e);
			});
		}
		onUnexpectedError(e) {
			this.unexpectedErrorHandler(e), this.emit(e);
		}
		onUnexpectedExternalError(e) {
			this.unexpectedErrorHandler(e);
		}
	};
	const lc = new oc();
	function ot(e) {
		hc(e) || lc.onUnexpectedError(e);
	}
	function ei(e) {
		if (e instanceof Error) {
			const { name: t, message: n, cause: i } = e;
			return {
				$isError: !0,
				name: t,
				message: n,
				stack: e.stacktrace || e.stack,
				noTelemetry: ti.isErrorNoTelemetry(e),
				cause: i ? ei(i) : void 0,
				code: e.code
			};
		}
		return e;
	}
	const cc = "Canceled";
	function hc(e) {
		return e instanceof Ut ? !0 : e instanceof Error && e.name === "Canceled" && e.message === "Canceled";
	}
	var Ut = class extends Error {
		constructor() {
			super(cc), this.name = this.message;
		}
	}, ti = class gr extends Error {
		constructor(t) {
			super(t), this.name = "CodeExpectedError";
		}
		static fromError(t) {
			if (t instanceof gr) return t;
			const n = new gr();
			return n.message = t.message, n.stack = t.stack, n;
		}
		static isErrorNoTelemetry(t) {
			return t.name === "CodeExpectedError";
		}
	}, le = class Vl extends Error {
		constructor(t) {
			super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, Vl.prototype);
		}
	};
	function uc(e, t = "Unreachable") {
		throw new Error(t);
	}
	function dc(e, t = "unexpected state") {
		if (!e) throw typeof t == "string" ? new le(`Assertion Failed: ${t}`) : t;
	}
	function Pt(e) {
		e() || (e(), ot(new le("Assertion Failed")));
	}
	function ni(e, t) {
		let n = 0;
		for (; n < e.length - 1;) {
			if (!t(e[n], e[n + 1])) return !1;
			n++;
		}
		return !0;
	}
	function mc(e) {
		return typeof e == "string";
	}
	function fc(e) {
		return !!e && typeof e[Symbol.iterator] == "function";
	}
	var un;
	(function(e) {
		function t(g) {
			return !!g && typeof g == "object" && typeof g[Symbol.iterator] == "function";
		}
		e.is = t;
		const n = Object.freeze([]);
		function i() {
			return n;
		}
		e.empty = i;
		function* r(g) {
			yield g;
		}
		e.single = r;
		function s(g) {
			return t(g) ? g : r(g);
		}
		e.wrap = s;
		function a(g) {
			return g ?? n;
		}
		e.from = a;
		function* o(g) {
			for (let v = g.length - 1; v >= 0; v--) yield g[v];
		}
		e.reverse = o;
		function l(g) {
			return !g || g[Symbol.iterator]().next().done === !0;
		}
		e.isEmpty = l;
		function c(g) {
			return g[Symbol.iterator]().next().value;
		}
		e.first = c;
		function u(g, v) {
			let E = 0;
			for (const C of g) if (v(C, E++)) return !0;
			return !1;
		}
		e.some = u;
		function d(g, v) {
			let E = 0;
			for (const C of g) if (!v(C, E++)) return !1;
			return !0;
		}
		e.every = d;
		function m(g, v) {
			for (const E of g) if (v(E)) return E;
		}
		e.find = m;
		function* f(g, v) {
			for (const E of g) v(E) && (yield E);
		}
		e.filter = f;
		function* p(g, v) {
			let E = 0;
			for (const C of g) yield v(C, E++);
		}
		e.map = p;
		function* b(g, v) {
			let E = 0;
			for (const C of g) yield* v(C, E++);
		}
		e.flatMap = b;
		function* y(...g) {
			for (const v of g) fc(v) ? yield* v : yield v;
		}
		e.concat = y;
		function _(g, v, E) {
			let C = E;
			for (const k of g) C = v(C, k);
			return C;
		}
		e.reduce = _;
		function T(g) {
			let v = 0;
			for (const E of g) v++;
			return v;
		}
		e.length = T;
		function* L(g, v, E = g.length) {
			for (v < -g.length && (v = 0), v < 0 && (v += g.length), E < 0 ? E += g.length : E > g.length && (E = g.length); v < E; v++) yield g[v];
		}
		e.slice = L;
		function z(g, v = Number.POSITIVE_INFINITY) {
			const E = [];
			if (v === 0) return [E, g];
			const C = g[Symbol.iterator]();
			for (let k = 0; k < v; k++) {
				const N = C.next();
				if (N.done) return [E, e.empty()];
				E.push(N.value);
			}
			return [E, { [Symbol.iterator]() {
				return C;
			} }];
		}
		e.consume = z;
		async function H(g) {
			const v = [];
			for await (const E of g) v.push(E);
			return v;
		}
		e.asyncToArray = H;
		async function w(g) {
			let v = [];
			for await (const E of g) v = v.concat(E);
			return v;
		}
		e.asyncToArrayFlat = w;
	})(un || (un = {}));
	function Rr(e) {
		if (un.is(e)) {
			const t = [];
			for (const n of e) if (n) try {
				n.dispose();
			} catch (i) {
				t.push(i);
			}
			if (t.length === 1) throw t[0];
			if (t.length > 1) throw new AggregateError(t, "Encountered errors while disposing of store");
			return Array.isArray(e) ? [] : e;
		} else if (e) return e.dispose(), e;
	}
	function pc(...e) {
		return lt(() => Rr(e));
	}
	var gc = class {
		constructor(e) {
			this._isDisposed = !1, this._fn = e;
		}
		dispose() {
			if (!this._isDisposed) {
				if (!this._fn) throw new Error("Unbound disposable context: Need to use an arrow function to preserve the value of this");
				this._isDisposed = !0, this._fn();
			}
		}
	};
	function lt(e) {
		return new gc(e);
	}
	var dn = class $l {
		static {
			this.DISABLE_DISPOSED_WARNING = !1;
		}
		constructor() {
			this._toDispose = /* @__PURE__ */ new Set(), this._isDisposed = !1;
		}
		dispose() {
			this._isDisposed || (this._isDisposed = !0, this.clear());
		}
		get isDisposed() {
			return this._isDisposed;
		}
		clear() {
			if (this._toDispose.size !== 0) try {
				Rr(this._toDispose);
			} finally {
				this._toDispose.clear();
			}
		}
		add(t) {
			if (!t || t === ct.None) return t;
			if (t === this) throw new Error("Cannot register a disposable on itself!");
			return this._isDisposed ? $l.DISABLE_DISPOSED_WARNING || console.warn((/* @__PURE__ */ new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!")).stack) : this._toDispose.add(t), t;
		}
		delete(t) {
			if (t) {
				if (t === this) throw new Error("Cannot dispose a disposable on itself!");
				this._toDispose.delete(t), t.dispose();
			}
		}
	}, ct = class {
		static {
			this.None = Object.freeze({ dispose() {} });
		}
		constructor() {
			this._store = new dn(), this._store;
		}
		dispose() {
			this._store.dispose();
		}
		_register(e) {
			if (e === this) throw new Error("Cannot register a disposable on itself!");
			return this._store.add(e);
		}
	}, te = class Bn {
		static {
			this.Undefined = new Bn(void 0);
		}
		constructor(t) {
			this.element = t, this.next = Bn.Undefined, this.prev = Bn.Undefined;
		}
	}, bc = class {
		constructor() {
			this._first = te.Undefined, this._last = te.Undefined, this._size = 0;
		}
		get size() {
			return this._size;
		}
		isEmpty() {
			return this._first === te.Undefined;
		}
		clear() {
			let e = this._first;
			for (; e !== te.Undefined;) {
				const t = e.next;
				e.prev = te.Undefined, e.next = te.Undefined, e = t;
			}
			this._first = te.Undefined, this._last = te.Undefined, this._size = 0;
		}
		unshift(e) {
			return this._insert(e, !1);
		}
		push(e) {
			return this._insert(e, !0);
		}
		_insert(e, t) {
			const n = new te(e);
			if (this._first === te.Undefined) this._first = n, this._last = n;
			else if (t) {
				const r = this._last;
				this._last = n, n.prev = r, r.next = n;
			} else {
				const r = this._first;
				this._first = n, n.next = r, r.prev = n;
			}
			this._size += 1;
			let i = !1;
			return () => {
				i || (i = !0, this._remove(n));
			};
		}
		shift() {
			if (this._first !== te.Undefined) {
				const e = this._first.element;
				return this._remove(this._first), e;
			}
		}
		pop() {
			if (this._last !== te.Undefined) {
				const e = this._last.element;
				return this._remove(this._last), e;
			}
		}
		_remove(e) {
			if (e.prev !== te.Undefined && e.next !== te.Undefined) {
				const t = e.prev;
				t.next = e.next, e.next.prev = t;
			} else e.prev === te.Undefined && e.next === te.Undefined ? (this._first = te.Undefined, this._last = te.Undefined) : e.next === te.Undefined ? (this._last = this._last.prev, this._last.next = te.Undefined) : e.prev === te.Undefined && (this._first = this._first.next, this._first.prev = te.Undefined);
			this._size -= 1;
		}
		*[Symbol.iterator]() {
			let e = this._first;
			for (; e !== te.Undefined;) yield e.element, e = e.next;
		}
	};
	function wc() {
		return globalThis._VSCODE_NLS_MESSAGES;
	}
	function Ar() {
		return globalThis._VSCODE_NLS_LANGUAGE;
	}
	const vc = Ar() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
	function Er(e, t) {
		let n;
		return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (i, r) => {
			const s = t[parseInt(r, 10)];
			let a = i;
			return typeof s == "string" ? a = s : (typeof s == "number" || typeof s == "boolean" || s === void 0 || s === null) && (a = String(s)), a;
		}), vc && (n = "［" + n.replace(/[aouei]/g, "$&$&") + "］"), n;
	}
	function F(e, t, ...n) {
		return Er(typeof e == "number" ? _c(e, t) : t, n);
	}
	function _c(e, t) {
		const n = wc()?.[e];
		if (typeof n != "string") {
			if (typeof t == "string") return t;
			throw new Error(`!!! NLS MISSING: ${e} !!!`);
		}
		return n;
	}
	let mn = !1, fn = !1, pn = !1, Nr = !1, Me;
	const ze = globalThis;
	let fe;
	typeof ze.vscode < "u" && typeof ze.vscode.process < "u" ? fe = ze.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (fe = process);
	const Lc = typeof fe?.versions?.electron == "string" && fe?.type === "renderer";
	if (typeof fe == "object") {
		mn = fe.platform === "win32", fn = fe.platform === "darwin", pn = fe.platform === "linux", pn && fe.env.SNAP && fe.env.SNAP_REVISION, fe.env.CI || fe.env.BUILD_ARTIFACTSTAGINGDIRECTORY || fe.env.GITHUB_WORKSPACE;
		const e = fe.env.VSCODE_NLS_CONFIG;
		if (e) try {
			const t = JSON.parse(e);
			t.userLocale, t.osLocale, t.regionalLocale ?? t.osLocale, t.resolvedLanguage, t.languagePack?.translationsConfigFile;
		} catch {}
	} else typeof navigator == "object" && !Lc ? (Me = navigator.userAgent, mn = Me.indexOf("Windows") >= 0, fn = Me.indexOf("Macintosh") >= 0, (Me.indexOf("Macintosh") >= 0 || Me.indexOf("iPad") >= 0 || Me.indexOf("iPhone") >= 0) && navigator.maxTouchPoints && navigator.maxTouchPoints, pn = Me.indexOf("Linux") >= 0, Me.indexOf("CrOS"), Me?.indexOf("Mobi"), Nr = !0, Ar(), navigator.language.toLowerCase()) : console.error("Unable to resolve platform.");
	const Wt = mn, xc = fn;
	Nr && typeof ze.importScripts == "function" && ze.origin;
	const Se = Me, Rc = typeof ze.postMessage == "function" && !ze.importScripts;
	(() => {
		if (Rc) {
			const e = [];
			ze.addEventListener("message", (n) => {
				if (n.data && n.data.vscodeScheduleAsyncWork) for (let i = 0, r = e.length; i < r; i++) {
					const s = e[i];
					if (s.id === n.data.vscodeScheduleAsyncWork) {
						e.splice(i, 1), s.callback();
						return;
					}
				}
			});
			let t = 0;
			return (n) => {
				const i = ++t;
				e.push({
					id: i,
					callback: n
				}), ze.postMessage({ vscodeScheduleAsyncWork: i }, "*");
			};
		}
		return (e) => setTimeout(e);
	})();
	const Ec = !!(Se && Se.indexOf("Chrome") >= 0);
	Se && Se.indexOf("Firefox");
	!Ec && Se && Se.indexOf("Safari");
	Se && Se.indexOf("Edg/");
	Se && Se.indexOf("Android");
	Se && Se.indexOf("Electron");
	let ht;
	const si = globalThis.vscode;
	if (typeof si < "u" && typeof si.process < "u") {
		const e = si.process;
		ht = {
			get platform() {
				return e.platform;
			},
			get arch() {
				return e.arch;
			},
			get env() {
				return e.env;
			},
			cwd() {
				return e.cwd();
			}
		};
	} else typeof process < "u" && typeof process?.versions?.node == "string" ? ht = {
		get platform() {
			return process.platform;
		},
		get arch() {
			return process.arch;
		},
		get env() {
			return {};
		},
		cwd() {
			return {}.VSCODE_CWD || process.cwd();
		}
	} : ht = {
		get platform() {
			return Wt ? "win32" : xc ? "darwin" : "linux";
		},
		get arch() {},
		get env() {
			return {};
		},
		cwd() {
			return "/";
		}
	};
	const gn = ht.cwd, Mr = ht.env, Nc = ht.platform, Mc = globalThis.performance.now.bind(globalThis.performance);
	var Cr = class jl {
		static create(t) {
			return new jl(t);
		}
		constructor(t) {
			this._now = t === !1 ? Date.now : Mc, this._startTime = this._now(), this._stopTime = -1;
		}
		stop() {
			this._stopTime = this._now();
		}
		reset() {
			this._startTime = this._now(), this._stopTime = -1;
		}
		elapsed() {
			return this._stopTime !== -1 ? this._stopTime - this._startTime : this._now() - this._startTime;
		}
	};
	const Cc = 100, Ir = 6e4;
	function zr() {
		return !!Mr.VSCODE_DEV;
	}
	var qt;
	(function(e) {
		e.None = () => ct.None;
		function t(R, S, M) {
			return m(R, () => {}, 0, void 0, S ?? !0, void 0, M);
		}
		e.defer = t;
		function n(R) {
			return (S, M = null, I) => {
				let D = !1, P;
				return P = R((W) => {
					if (!D) return P ? P.dispose() : D = !0, S.call(M, W);
				}, null, I), D && P.dispose(), P;
			};
		}
		e.once = n;
		function i(R, S) {
			return e.once(e.filter(R, S));
		}
		e.onceIf = i;
		function r(R, S, M) {
			return u((I, D = null, P) => R((W) => I.call(D, S(W)), null, P), M);
		}
		e.map = r;
		function s(R, S, M) {
			return u((I, D = null, P) => R((W) => {
				S(W), I.call(D, W);
			}, null, P), M);
		}
		e.forEach = s;
		function a(R, S, M) {
			return u((I, D = null, P) => R((W) => S(W) && I.call(D, W), null, P), M);
		}
		e.filter = a;
		function o(R) {
			return R;
		}
		e.signal = o;
		function l(...R) {
			return (S, M = null, I) => d(pc(...R.map((D) => D((P) => S.call(M, P)))), I);
		}
		e.any = l;
		function c(R, S, M, I) {
			let D = M;
			return r(R, (P) => (D = S(D, P), D), I);
		}
		e.reduce = c;
		function u(R, S) {
			let M;
			const I = new xe({
				onWillAddFirstListener() {
					M = R(I.fire, I);
				},
				onDidRemoveLastListener() {
					M?.dispose();
				}
			});
			return S?.add(I), I.event;
		}
		function d(R, S) {
			return S instanceof Array ? S.push(R) : S && S.add(R), R;
		}
		function m(R, S, M = 100, I = !1, D = !1, P, W) {
			let q = ct.None, B, Z, ee = 0, ne;
			const Ct = new xe({
				leakWarningThreshold: P,
				onWillAddFirstListener() {
					q = R((f1) => {
						ee++, B = S(B, f1), I && !Z && (Ct.fire(B), B = void 0), ne = () => {
							const p1 = B;
							B = void 0, Z = void 0, (!I || ee > 1) && Ct.fire(p1), ee = 0;
						}, typeof M == "number" ? (Z && clearTimeout(Z), Z = setTimeout(ne, M)) : Z === void 0 && (Z = null, queueMicrotask(ne));
					});
				},
				onWillRemoveListener() {
					D && ee > 0 && ne?.();
				},
				onDidRemoveLastListener() {
					ne = void 0, q.dispose();
				}
			});
			return W?.add(Ct), Ct.event;
		}
		e.debounce = m;
		function f(R, S = 0, M, I) {
			return e.debounce(R, (D, P) => D ? (D.push(P), D) : [P], S, void 0, M ?? !0, void 0, I);
		}
		e.accumulate = f;
		function p(R, S, M = 100, I = !0, D = !0, P, W) {
			let q, B, Z, ee = 0;
			const ne = new xe({
				leakWarningThreshold: P,
				onWillAddFirstListener() {
					q = R((Ct) => {
						ee++, B = S(B, Ct), Z === void 0 && (I && (ne.fire(B), B = void 0, ee = 0), typeof M == "number" ? Z = setTimeout(() => {
							D && ee > 0 && ne.fire(B), B = void 0, Z = void 0, ee = 0;
						}, M) : (Z = 0, queueMicrotask(() => {
							D && ee > 0 && ne.fire(B), B = void 0, Z = void 0, ee = 0;
						})));
					});
				},
				onDidRemoveLastListener() {
					q.dispose();
				}
			});
			return W?.add(ne), ne.event;
		}
		e.throttle = p;
		function b(R, S = (I, D) => I === D, M) {
			let I = !0, D;
			return a(R, (P) => {
				const W = I || !S(P, D);
				return I = !1, D = P, W;
			}, M);
		}
		e.latch = b;
		function y(R, S, M) {
			return [e.filter(R, S, M), e.filter(R, (I) => !S(I), M)];
		}
		e.split = y;
		function _(R, S, M = !1, I = [], D) {
			let P = I.slice(), W;
			zr() && (W = {
				stack: Dr.create(),
				timerId: setTimeout(() => {
					P && P.length > 0 && W && !W.warned && (W.warned = !0, console.warn(`[Event.buffer][${S}] potential LEAK detected: ${P.length} events buffered for ${Ir / 1e3}s without being consumed. Buffered here:`), W.stack.print());
				}, Ir),
				warned: !1
			}, D && D.add(lt(() => clearTimeout(W.timerId))));
			const q = () => {
				W && clearTimeout(W.timerId);
			};
			let B = R((ne) => {
				P ? (P.push(ne), zr() && W && !W.warned && P.length >= Cc && (W.warned = !0, console.warn(`[Event.buffer][${S}] potential LEAK detected: ${P.length} events buffered without being consumed. Buffered here:`), W.stack.print())) : ee.fire(ne);
			});
			D && D.add(B);
			const Z = () => {
				P?.forEach((ne) => ee.fire(ne)), P = null, q();
			}, ee = new xe({
				onWillAddFirstListener() {
					B || (B = R((ne) => ee.fire(ne)), D && D.add(B));
				},
				onDidAddFirstListener() {
					P && (M ? setTimeout(Z) : Z());
				},
				onDidRemoveLastListener() {
					B && B.dispose(), B = null, q();
				}
			});
			return D && D.add(ee), ee.event;
		}
		e.buffer = _;
		function T(R, S) {
			return (I, D, P) => {
				const W = S(new z());
				return R(function(q) {
					const B = W.evaluate(q);
					B !== L && I.call(D, B);
				}, void 0, P);
			};
		}
		e.chain = T;
		const L = Symbol("HaltChainable");
		class z {
			constructor() {
				this.steps = [];
			}
			map(S) {
				return this.steps.push(S), this;
			}
			forEach(S) {
				return this.steps.push((M) => (S(M), M)), this;
			}
			filter(S) {
				return this.steps.push((M) => S(M) ? M : L), this;
			}
			reduce(S, M) {
				let I = M;
				return this.steps.push((D) => (I = S(I, D), I)), this;
			}
			latch(S = (M, I) => M === I) {
				let M = !0, I;
				return this.steps.push((D) => {
					const P = M || !S(D, I);
					return M = !1, I = D, P ? D : L;
				}), this;
			}
			evaluate(S) {
				for (const M of this.steps) if (S = M(S), S === L) break;
				return S;
			}
		}
		function H(R, S, M = (I) => I) {
			const I = (...q) => W.fire(M(...q)), D = () => R.on(S, I), P = () => R.removeListener(S, I), W = new xe({
				onWillAddFirstListener: D,
				onDidRemoveLastListener: P
			});
			return W.event;
		}
		e.fromNodeEventEmitter = H;
		function w(R, S, M = (I) => I) {
			const I = (...q) => W.fire(M(...q)), D = () => R.addEventListener(S, I), P = () => R.removeEventListener(S, I), W = new xe({
				onWillAddFirstListener: D,
				onDidRemoveLastListener: P
			});
			return W.event;
		}
		e.fromDOMEventEmitter = w;
		function g(R, S) {
			let M, I;
			const D = new Promise((P) => {
				I = n(R)(P), oi(I, S), M = () => {
					Ur(I, S);
				};
			});
			return D.cancel = M, S && D.finally(() => Ur(I, S)), D;
		}
		e.toPromise = g;
		function v(R, S) {
			return R((M) => S.fire(M));
		}
		e.forward = v;
		function E(R, S, M) {
			return S(M), R((I) => S(I));
		}
		e.runAndSubscribe = E;
		class C {
			constructor(S, M) {
				this._observable = S, this._counter = 0, this._hasChanged = !1;
				const I = {
					onWillAddFirstListener: () => {
						S.addObserver(this), this._observable.reportChanges();
					},
					onDidRemoveLastListener: () => {
						S.removeObserver(this);
					}
				};
				this.emitter = new xe(I), M && M.add(this.emitter);
			}
			beginUpdate(S) {
				this._counter++;
			}
			handlePossibleChange(S) {}
			handleChange(S, M) {
				this._hasChanged = !0;
			}
			endUpdate(S) {
				this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
			}
		}
		function k(R, S) {
			return new C(R, S).emitter.event;
		}
		e.fromObservable = k;
		function N(R) {
			return (S, M, I) => {
				let D = 0, P = !1;
				const W = {
					beginUpdate() {
						D++;
					},
					endUpdate() {
						D--, D === 0 && (R.reportChanges(), P && (P = !1, S.call(M)));
					},
					handlePossibleChange() {},
					handleChange() {
						P = !0;
					}
				};
				R.addObserver(W), R.reportChanges();
				const q = { dispose() {
					R.removeObserver(W);
				} };
				return oi(q, I), q;
			};
		}
		e.fromObservableLight = N;
	})(qt || (qt = {}));
	var Ic = class br {
		static {
			this.all = /* @__PURE__ */ new Set();
		}
		static {
			this._idPool = 0;
		}
		constructor(t) {
			this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${br._idPool++}`, br.all.add(this);
		}
		start(t) {
			this._stopWatch = new Cr(), this.listenerCount = t;
		}
		stop() {
			if (this._stopWatch) {
				const t = this._stopWatch.elapsed();
				this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
			}
		}
	};
	let zc = -1, Dc = 1;
	function Hc() {
		return (Dc++).toString(16).padStart(3, "0");
	}
	var Uc = class {
		constructor(e, t, n = Hc()) {
			this._errorHandler = e, this.threshold = t, this.name = n, this._warnCountdown = 0;
		}
		dispose() {
			this._stacks?.clear();
		}
		check(e, t) {
			const n = this.threshold;
			if (n <= 0 || t < n) return;
			this._stacks || (this._stacks = /* @__PURE__ */ new Map());
			const i = e.value, r = this._stacks.get(i) || 0;
			if (this._stacks.set(i, r + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
				this._warnCountdown = n * .5;
				const [s, a] = this.getMostFrequentStack(), o = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name, l = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${a}):`;
				console.warn(l), console.warn(s);
				const u = new Hr(a / t > .3 ? "dominated" : "popular", l, s, t, o);
				this._errorHandler(u);
			}
			return () => {
				const s = this._stacks.get(i) || 0;
				s <= 1 ? this._stacks.delete(i) : this._stacks.set(i, s - 1);
			};
		}
		getMostFrequentStack() {
			if (!this._stacks) return;
			let e, t = 0;
			for (const [n, i] of this._stacks) (!e || t < i) && (e = [n, i], t = i);
			return e;
		}
	}, Dr = class Gl {
		static create() {
			return new Gl((/* @__PURE__ */ new Error()).stack ?? "");
		}
		constructor(t) {
			this.value = t;
		}
		print() {
			console.warn(this.value.split(`
`).slice(2).join(`
`));
		}
	}, Hr = class Xl extends Error {
		constructor(t, n, i, r, s) {
			super(s ? `[${s}] potential listener LEAK detected, ${t}` : `potential listener LEAK detected, ${t}`), this.name = "ListenerLeakError", this.kind = t, this.listenerCount = r, this.details = n, this.stack = i;
		}
		static is(t) {
			return t instanceof Xl || t instanceof Error && typeof t.kind == "string" && typeof t.listenerCount == "number";
		}
	}, Pc = class extends Hr {
		constructor(e, t, n, i, r) {
			super(e, t, n, i, r), this.name = "ListenerRefusalError";
		}
	}, ai = class {
		constructor(e) {
			this.value = e;
		}
	};
	const Wc = 2;
	var xe = class {
		constructor(e) {
			this._size = 0, this._options = e, this._options?.leakWarningThreshold && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? zc, this._leakWarningName = this._options?.leakWarningName, this._leakWarningErrorHandler = this._options?.onListenerError ?? ot), this._perfMon = this._options?._profName ? new Ic(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
		}
		_getLeakageMonitor() {
			if (!(this._leakWarningThreshold === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new Uc(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
		}
		dispose() {
			this._disposed || (this._disposed = !0, this._deliveryQueue?.current === this && this._deliveryQueue.reset(), this._listeners && (this._listeners = void 0, this._size = 0), this._options?.onDidRemoveLastListener?.(), this._leakageMon?.dispose());
		}
		get event() {
			return this._event ??= (e, t, n) => {
				if (this._leakWarningThreshold !== void 0 && this._size > this._leakWarningThreshold ** 2) {
					const a = this._getLeakageMonitor();
					if (a) {
						const o = `[${a.name}] REFUSES to accept new listeners because it exceeded its threshold by far (${this._size} vs ${a.threshold})`;
						console.warn(o);
						const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1], u = new Pc(l[1] / this._size > .3 ? "dominated" : "popular", `${o}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
						return (this._options?.onListenerError || ot)(u), ct.None;
					}
				}
				if (this._disposed) return ct.None;
				t && (e = e.bind(t));
				const i = new ai(e);
				let r;
				if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
					const a = this._getLeakageMonitor();
					a && this._size + 1 >= a.threshold && (i.stack = Dr.create(), r = a.check(i.stack, this._size + 1));
				}
				this._listeners ? this._listeners instanceof ai ? (this._deliveryQueue ??= new qc(), this._listeners = [this._listeners, i]) : this._listeners.push(i) : (this._options?.onWillAddFirstListener?.(this), this._listeners = i, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
				const s = lt(() => {
					r?.(), this._removeListener(i);
				});
				return oi(s, n), s;
			}, this._event;
		}
		_removeListener(e) {
			if (this._options?.onWillRemoveListener?.(this), !this._listeners) return;
			if (this._size === 1) {
				this._listeners = void 0, this._options?.onDidRemoveLastListener?.(this), this._size = 0;
				return;
			}
			const t = this._listeners, n = t.indexOf(e);
			if (n === -1) throw console.log("disposed?", this._disposed), console.log("size?", this._size), console.log("arr?", JSON.stringify(this._listeners)), /* @__PURE__ */ new Error("Attempted to dispose unknown listener");
			this._size--, t[n] = void 0;
			const i = this._deliveryQueue.current === this;
			if (this._size * Wc <= t.length) {
				let r = 0;
				for (let s = 0; s < t.length; s++) t[s] ? t[r++] = t[s] : i && r < this._deliveryQueue.end && (this._deliveryQueue.end--, r < this._deliveryQueue.i && this._deliveryQueue.i--);
				t.length = r;
			}
		}
		_deliver(e, t) {
			if (!e) return;
			const n = this._options?.onListenerError || ot;
			if (!n) {
				e.value(t);
				return;
			}
			try {
				e.value(t);
			} catch (i) {
				n(i);
			}
		}
		_deliverQueue(e) {
			const t = e.current._listeners;
			for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
			e.reset();
		}
		fire(e) {
			if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof ai) this._deliver(this._listeners, e);
			else {
				const t = this._deliveryQueue;
				t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
			}
			this._perfMon?.stop();
		}
		hasListeners() {
			return this._size > 0;
		}
	}, qc = class {
		constructor() {
			this.i = -1, this.end = 0;
		}
		enqueue(e, t, n) {
			this.i = 0, this.end = n, this.current = e, this.value = t;
		}
		reset() {
			this.i = this.end, this.current = void 0, this.value = void 0;
		}
	};
	function oi(e, t) {
		t instanceof dn ? t.add(e) : Array.isArray(t) && t.push(e);
	}
	function Ur(e, t) {
		if (t instanceof dn) t.delete(e);
		else if (Array.isArray(t)) {
			const n = t.indexOf(e);
			n !== -1 && t.splice(n, 1);
		}
		e.dispose();
	}
	function Oc(e) {
		return e;
	}
	var Fc = class {
		constructor(e, t) {
			this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = Oc) : (this._fn = t, this._computeKey = e.getCacheKey);
		}
		get(e) {
			const t = this._computeKey(e);
			return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
		}
	}, Ye;
	(function(e) {
		e[e.Uninitialized = 0] = "Uninitialized", e[e.Running = 1] = "Running", e[e.Completed = 2] = "Completed";
	})(Ye || (Ye = {}));
	var li = class {
		constructor(e) {
			this.executor = e, this._state = Ye.Uninitialized;
		}
		get value() {
			if (this._state === Ye.Uninitialized) {
				this._state = Ye.Running;
				try {
					this._value = this.executor();
				} catch (e) {
					this._error = e;
				} finally {
					this._state = Ye.Completed;
				}
			} else if (this._state === Ye.Running) throw new Error("Cannot read the value of a lazy that is being initialized");
			if (this._error) throw this._error;
			return this._value;
		}
		get rawValue() {
			return this._value;
		}
	};
	function Bc(e) {
		return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
	}
	function Vc(e) {
		return e.source === "^" || e.source === "^$" || e.source === "$" || e.source === "^\\s*$" ? !1 : !!(e.exec("") && e.lastIndex === 0);
	}
	function $c(e) {
		return e.split(/\r\n|\r|\n/);
	}
	function jc(e) {
		for (let t = 0, n = e.length; t < n; t++) {
			const i = e.charCodeAt(t);
			if (i !== 32 && i !== 9) return t;
		}
		return -1;
	}
	function Gc(e, t = e.length - 1) {
		for (let n = t; n >= 0; n--) {
			const i = e.charCodeAt(n);
			if (i !== 32 && i !== 9) return n;
		}
		return -1;
	}
	function Pr(e) {
		return e >= 65 && e <= 90;
	}
	function ci(e, t) {
		const n = Math.min(e.length, t.length);
		let i = 0;
		for (; i < n; i++) if (e.charCodeAt(i) !== t.charCodeAt(i)) return i;
		return n;
	}
	function hi(e, t) {
		const n = Math.min(e.length, t.length);
		let i;
		const r = e.length - 1, s = t.length - 1;
		for (i = 0; i < n; i++) if (e.charCodeAt(r - i) !== t.charCodeAt(s - i)) return i;
		return n;
	}
	function De(e) {
		return 55296 <= e && e <= 56319;
	}
	function ut(e) {
		return 56320 <= e && e <= 57343;
	}
	function ui(e, t) {
		return (e - 55296 << 10) + (t - 56320) + 65536;
	}
	function Xc(e, t, n) {
		const i = e.charCodeAt(n);
		if (De(i) && n + 1 < t) {
			const r = e.charCodeAt(n + 1);
			if (ut(r)) return ui(i, r);
		}
		return i;
	}
	const Jc = /^[\t\n\r\x20-\x7E]*$/;
	function Yc(e) {
		return Jc.test(e);
	}
	(class sn {
		static {
			this._INSTANCE = null;
		}
		static getInstance() {
			return sn._INSTANCE || (sn._INSTANCE = new sn()), sn._INSTANCE;
		}
		constructor() {
			this._data = Qc();
		}
		getGraphemeBreakType(t) {
			if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
			if (t < 127) return 0;
			const n = this._data, i = n.length / 3;
			let r = 1;
			for (; r <= i;) if (t < n[3 * r]) r = 2 * r;
			else if (t > n[3 * r + 1]) r = 2 * r + 1;
			else return n[3 * r + 2];
			return 0;
		}
	});
	function Qc() {
		return JSON.parse("[0,0,0,51229,51255,12,44061,44087,12,127462,127487,6,7083,7085,5,47645,47671,12,54813,54839,12,128678,128678,14,3270,3270,5,9919,9923,14,45853,45879,12,49437,49463,12,53021,53047,12,71216,71218,7,128398,128399,14,129360,129374,14,2519,2519,5,4448,4519,9,9742,9742,14,12336,12336,14,44957,44983,12,46749,46775,12,48541,48567,12,50333,50359,12,52125,52151,12,53917,53943,12,69888,69890,5,73018,73018,5,127990,127990,14,128558,128559,14,128759,128760,14,129653,129655,14,2027,2035,5,2891,2892,7,3761,3761,5,6683,6683,5,8293,8293,4,9825,9826,14,9999,9999,14,43452,43453,5,44509,44535,12,45405,45431,12,46301,46327,12,47197,47223,12,48093,48119,12,48989,49015,12,49885,49911,12,50781,50807,12,51677,51703,12,52573,52599,12,53469,53495,12,54365,54391,12,65279,65279,4,70471,70472,7,72145,72147,7,119173,119179,5,127799,127818,14,128240,128244,14,128512,128512,14,128652,128652,14,128721,128722,14,129292,129292,14,129445,129450,14,129734,129743,14,1476,1477,5,2366,2368,7,2750,2752,7,3076,3076,5,3415,3415,5,4141,4144,5,6109,6109,5,6964,6964,5,7394,7400,5,9197,9198,14,9770,9770,14,9877,9877,14,9968,9969,14,10084,10084,14,43052,43052,5,43713,43713,5,44285,44311,12,44733,44759,12,45181,45207,12,45629,45655,12,46077,46103,12,46525,46551,12,46973,46999,12,47421,47447,12,47869,47895,12,48317,48343,12,48765,48791,12,49213,49239,12,49661,49687,12,50109,50135,12,50557,50583,12,51005,51031,12,51453,51479,12,51901,51927,12,52349,52375,12,52797,52823,12,53245,53271,12,53693,53719,12,54141,54167,12,54589,54615,12,55037,55063,12,69506,69509,5,70191,70193,5,70841,70841,7,71463,71467,5,72330,72342,5,94031,94031,5,123628,123631,5,127763,127765,14,127941,127941,14,128043,128062,14,128302,128317,14,128465,128467,14,128539,128539,14,128640,128640,14,128662,128662,14,128703,128703,14,128745,128745,14,129004,129007,14,129329,129330,14,129402,129402,14,129483,129483,14,129686,129704,14,130048,131069,14,173,173,4,1757,1757,1,2200,2207,5,2434,2435,7,2631,2632,5,2817,2817,5,3008,3008,5,3201,3201,5,3387,3388,5,3542,3542,5,3902,3903,7,4190,4192,5,6002,6003,5,6439,6440,5,6765,6770,7,7019,7027,5,7154,7155,7,8205,8205,13,8505,8505,14,9654,9654,14,9757,9757,14,9792,9792,14,9852,9853,14,9890,9894,14,9937,9937,14,9981,9981,14,10035,10036,14,11035,11036,14,42654,42655,5,43346,43347,7,43587,43587,5,44006,44007,7,44173,44199,12,44397,44423,12,44621,44647,12,44845,44871,12,45069,45095,12,45293,45319,12,45517,45543,12,45741,45767,12,45965,45991,12,46189,46215,12,46413,46439,12,46637,46663,12,46861,46887,12,47085,47111,12,47309,47335,12,47533,47559,12,47757,47783,12,47981,48007,12,48205,48231,12,48429,48455,12,48653,48679,12,48877,48903,12,49101,49127,12,49325,49351,12,49549,49575,12,49773,49799,12,49997,50023,12,50221,50247,12,50445,50471,12,50669,50695,12,50893,50919,12,51117,51143,12,51341,51367,12,51565,51591,12,51789,51815,12,52013,52039,12,52237,52263,12,52461,52487,12,52685,52711,12,52909,52935,12,53133,53159,12,53357,53383,12,53581,53607,12,53805,53831,12,54029,54055,12,54253,54279,12,54477,54503,12,54701,54727,12,54925,54951,12,55149,55175,12,68101,68102,5,69762,69762,7,70067,70069,7,70371,70378,5,70720,70721,7,71087,71087,5,71341,71341,5,71995,71996,5,72249,72249,7,72850,72871,5,73109,73109,5,118576,118598,5,121505,121519,5,127245,127247,14,127568,127569,14,127777,127777,14,127872,127891,14,127956,127967,14,128015,128016,14,128110,128172,14,128259,128259,14,128367,128368,14,128424,128424,14,128488,128488,14,128530,128532,14,128550,128551,14,128566,128566,14,128647,128647,14,128656,128656,14,128667,128673,14,128691,128693,14,128715,128715,14,128728,128732,14,128752,128752,14,128765,128767,14,129096,129103,14,129311,129311,14,129344,129349,14,129394,129394,14,129413,129425,14,129466,129471,14,129511,129535,14,129664,129666,14,129719,129722,14,129760,129767,14,917536,917631,5,13,13,2,1160,1161,5,1564,1564,4,1807,1807,1,2085,2087,5,2307,2307,7,2382,2383,7,2497,2500,5,2563,2563,7,2677,2677,5,2763,2764,7,2879,2879,5,2914,2915,5,3021,3021,5,3142,3144,5,3263,3263,5,3285,3286,5,3398,3400,7,3530,3530,5,3633,3633,5,3864,3865,5,3974,3975,5,4155,4156,7,4229,4230,5,5909,5909,7,6078,6085,7,6277,6278,5,6451,6456,7,6744,6750,5,6846,6846,5,6972,6972,5,7074,7077,5,7146,7148,7,7222,7223,5,7416,7417,5,8234,8238,4,8417,8417,5,9000,9000,14,9203,9203,14,9730,9731,14,9748,9749,14,9762,9763,14,9776,9783,14,9800,9811,14,9831,9831,14,9872,9873,14,9882,9882,14,9900,9903,14,9929,9933,14,9941,9960,14,9974,9974,14,9989,9989,14,10006,10006,14,10062,10062,14,10160,10160,14,11647,11647,5,12953,12953,14,43019,43019,5,43232,43249,5,43443,43443,5,43567,43568,7,43696,43696,5,43765,43765,7,44013,44013,5,44117,44143,12,44229,44255,12,44341,44367,12,44453,44479,12,44565,44591,12,44677,44703,12,44789,44815,12,44901,44927,12,45013,45039,12,45125,45151,12,45237,45263,12,45349,45375,12,45461,45487,12,45573,45599,12,45685,45711,12,45797,45823,12,45909,45935,12,46021,46047,12,46133,46159,12,46245,46271,12,46357,46383,12,46469,46495,12,46581,46607,12,46693,46719,12,46805,46831,12,46917,46943,12,47029,47055,12,47141,47167,12,47253,47279,12,47365,47391,12,47477,47503,12,47589,47615,12,47701,47727,12,47813,47839,12,47925,47951,12,48037,48063,12,48149,48175,12,48261,48287,12,48373,48399,12,48485,48511,12,48597,48623,12,48709,48735,12,48821,48847,12,48933,48959,12,49045,49071,12,49157,49183,12,49269,49295,12,49381,49407,12,49493,49519,12,49605,49631,12,49717,49743,12,49829,49855,12,49941,49967,12,50053,50079,12,50165,50191,12,50277,50303,12,50389,50415,12,50501,50527,12,50613,50639,12,50725,50751,12,50837,50863,12,50949,50975,12,51061,51087,12,51173,51199,12,51285,51311,12,51397,51423,12,51509,51535,12,51621,51647,12,51733,51759,12,51845,51871,12,51957,51983,12,52069,52095,12,52181,52207,12,52293,52319,12,52405,52431,12,52517,52543,12,52629,52655,12,52741,52767,12,52853,52879,12,52965,52991,12,53077,53103,12,53189,53215,12,53301,53327,12,53413,53439,12,53525,53551,12,53637,53663,12,53749,53775,12,53861,53887,12,53973,53999,12,54085,54111,12,54197,54223,12,54309,54335,12,54421,54447,12,54533,54559,12,54645,54671,12,54757,54783,12,54869,54895,12,54981,55007,12,55093,55119,12,55243,55291,10,66045,66045,5,68325,68326,5,69688,69702,5,69817,69818,5,69957,69958,7,70089,70092,5,70198,70199,5,70462,70462,5,70502,70508,5,70750,70750,5,70846,70846,7,71100,71101,5,71230,71230,7,71351,71351,5,71737,71738,5,72000,72000,7,72160,72160,5,72273,72278,5,72752,72758,5,72882,72883,5,73031,73031,5,73461,73462,7,94192,94193,7,119149,119149,7,121403,121452,5,122915,122916,5,126980,126980,14,127358,127359,14,127535,127535,14,127759,127759,14,127771,127771,14,127792,127793,14,127825,127867,14,127897,127899,14,127945,127945,14,127985,127986,14,128000,128007,14,128021,128021,14,128066,128100,14,128184,128235,14,128249,128252,14,128266,128276,14,128335,128335,14,128379,128390,14,128407,128419,14,128444,128444,14,128481,128481,14,128499,128499,14,128526,128526,14,128536,128536,14,128543,128543,14,128556,128556,14,128564,128564,14,128577,128580,14,128643,128645,14,128649,128649,14,128654,128654,14,128660,128660,14,128664,128664,14,128675,128675,14,128686,128689,14,128695,128696,14,128705,128709,14,128717,128719,14,128725,128725,14,128736,128741,14,128747,128748,14,128755,128755,14,128762,128762,14,128981,128991,14,129009,129023,14,129160,129167,14,129296,129304,14,129320,129327,14,129340,129342,14,129356,129356,14,129388,129392,14,129399,129400,14,129404,129407,14,129432,129442,14,129454,129455,14,129473,129474,14,129485,129487,14,129648,129651,14,129659,129660,14,129671,129679,14,129709,129711,14,129728,129730,14,129751,129753,14,129776,129782,14,917505,917505,4,917760,917999,5,10,10,3,127,159,4,768,879,5,1471,1471,5,1536,1541,1,1648,1648,5,1767,1768,5,1840,1866,5,2070,2073,5,2137,2139,5,2274,2274,1,2363,2363,7,2377,2380,7,2402,2403,5,2494,2494,5,2507,2508,7,2558,2558,5,2622,2624,7,2641,2641,5,2691,2691,7,2759,2760,5,2786,2787,5,2876,2876,5,2881,2884,5,2901,2902,5,3006,3006,5,3014,3016,7,3072,3072,5,3134,3136,5,3157,3158,5,3260,3260,5,3266,3266,5,3274,3275,7,3328,3329,5,3391,3392,7,3405,3405,5,3457,3457,5,3536,3537,7,3551,3551,5,3636,3642,5,3764,3772,5,3895,3895,5,3967,3967,7,3993,4028,5,4146,4151,5,4182,4183,7,4226,4226,5,4253,4253,5,4957,4959,5,5940,5940,7,6070,6070,7,6087,6088,7,6158,6158,4,6432,6434,5,6448,6449,7,6679,6680,5,6742,6742,5,6754,6754,5,6783,6783,5,6912,6915,5,6966,6970,5,6978,6978,5,7042,7042,7,7080,7081,5,7143,7143,7,7150,7150,7,7212,7219,5,7380,7392,5,7412,7412,5,8203,8203,4,8232,8232,4,8265,8265,14,8400,8412,5,8421,8432,5,8617,8618,14,9167,9167,14,9200,9200,14,9410,9410,14,9723,9726,14,9733,9733,14,9745,9745,14,9752,9752,14,9760,9760,14,9766,9766,14,9774,9774,14,9786,9786,14,9794,9794,14,9823,9823,14,9828,9828,14,9833,9850,14,9855,9855,14,9875,9875,14,9880,9880,14,9885,9887,14,9896,9897,14,9906,9916,14,9926,9927,14,9935,9935,14,9939,9939,14,9962,9962,14,9972,9972,14,9978,9978,14,9986,9986,14,9997,9997,14,10002,10002,14,10017,10017,14,10055,10055,14,10071,10071,14,10133,10135,14,10548,10549,14,11093,11093,14,12330,12333,5,12441,12442,5,42608,42610,5,43010,43010,5,43045,43046,5,43188,43203,7,43302,43309,5,43392,43394,5,43446,43449,5,43493,43493,5,43571,43572,7,43597,43597,7,43703,43704,5,43756,43757,5,44003,44004,7,44009,44010,7,44033,44059,12,44089,44115,12,44145,44171,12,44201,44227,12,44257,44283,12,44313,44339,12,44369,44395,12,44425,44451,12,44481,44507,12,44537,44563,12,44593,44619,12,44649,44675,12,44705,44731,12,44761,44787,12,44817,44843,12,44873,44899,12,44929,44955,12,44985,45011,12,45041,45067,12,45097,45123,12,45153,45179,12,45209,45235,12,45265,45291,12,45321,45347,12,45377,45403,12,45433,45459,12,45489,45515,12,45545,45571,12,45601,45627,12,45657,45683,12,45713,45739,12,45769,45795,12,45825,45851,12,45881,45907,12,45937,45963,12,45993,46019,12,46049,46075,12,46105,46131,12,46161,46187,12,46217,46243,12,46273,46299,12,46329,46355,12,46385,46411,12,46441,46467,12,46497,46523,12,46553,46579,12,46609,46635,12,46665,46691,12,46721,46747,12,46777,46803,12,46833,46859,12,46889,46915,12,46945,46971,12,47001,47027,12,47057,47083,12,47113,47139,12,47169,47195,12,47225,47251,12,47281,47307,12,47337,47363,12,47393,47419,12,47449,47475,12,47505,47531,12,47561,47587,12,47617,47643,12,47673,47699,12,47729,47755,12,47785,47811,12,47841,47867,12,47897,47923,12,47953,47979,12,48009,48035,12,48065,48091,12,48121,48147,12,48177,48203,12,48233,48259,12,48289,48315,12,48345,48371,12,48401,48427,12,48457,48483,12,48513,48539,12,48569,48595,12,48625,48651,12,48681,48707,12,48737,48763,12,48793,48819,12,48849,48875,12,48905,48931,12,48961,48987,12,49017,49043,12,49073,49099,12,49129,49155,12,49185,49211,12,49241,49267,12,49297,49323,12,49353,49379,12,49409,49435,12,49465,49491,12,49521,49547,12,49577,49603,12,49633,49659,12,49689,49715,12,49745,49771,12,49801,49827,12,49857,49883,12,49913,49939,12,49969,49995,12,50025,50051,12,50081,50107,12,50137,50163,12,50193,50219,12,50249,50275,12,50305,50331,12,50361,50387,12,50417,50443,12,50473,50499,12,50529,50555,12,50585,50611,12,50641,50667,12,50697,50723,12,50753,50779,12,50809,50835,12,50865,50891,12,50921,50947,12,50977,51003,12,51033,51059,12,51089,51115,12,51145,51171,12,51201,51227,12,51257,51283,12,51313,51339,12,51369,51395,12,51425,51451,12,51481,51507,12,51537,51563,12,51593,51619,12,51649,51675,12,51705,51731,12,51761,51787,12,51817,51843,12,51873,51899,12,51929,51955,12,51985,52011,12,52041,52067,12,52097,52123,12,52153,52179,12,52209,52235,12,52265,52291,12,52321,52347,12,52377,52403,12,52433,52459,12,52489,52515,12,52545,52571,12,52601,52627,12,52657,52683,12,52713,52739,12,52769,52795,12,52825,52851,12,52881,52907,12,52937,52963,12,52993,53019,12,53049,53075,12,53105,53131,12,53161,53187,12,53217,53243,12,53273,53299,12,53329,53355,12,53385,53411,12,53441,53467,12,53497,53523,12,53553,53579,12,53609,53635,12,53665,53691,12,53721,53747,12,53777,53803,12,53833,53859,12,53889,53915,12,53945,53971,12,54001,54027,12,54057,54083,12,54113,54139,12,54169,54195,12,54225,54251,12,54281,54307,12,54337,54363,12,54393,54419,12,54449,54475,12,54505,54531,12,54561,54587,12,54617,54643,12,54673,54699,12,54729,54755,12,54785,54811,12,54841,54867,12,54897,54923,12,54953,54979,12,55009,55035,12,55065,55091,12,55121,55147,12,55177,55203,12,65024,65039,5,65520,65528,4,66422,66426,5,68152,68154,5,69291,69292,5,69633,69633,5,69747,69748,5,69811,69814,5,69826,69826,5,69932,69932,7,70016,70017,5,70079,70080,7,70095,70095,5,70196,70196,5,70367,70367,5,70402,70403,7,70464,70464,5,70487,70487,5,70709,70711,7,70725,70725,7,70833,70834,7,70843,70844,7,70849,70849,7,71090,71093,5,71103,71104,5,71227,71228,7,71339,71339,5,71344,71349,5,71458,71461,5,71727,71735,5,71985,71989,7,71998,71998,5,72002,72002,7,72154,72155,5,72193,72202,5,72251,72254,5,72281,72283,5,72344,72345,5,72766,72766,7,72874,72880,5,72885,72886,5,73023,73029,5,73104,73105,5,73111,73111,5,92912,92916,5,94095,94098,5,113824,113827,4,119142,119142,7,119155,119162,4,119362,119364,5,121476,121476,5,122888,122904,5,123184,123190,5,125252,125258,5,127183,127183,14,127340,127343,14,127377,127386,14,127491,127503,14,127548,127551,14,127744,127756,14,127761,127761,14,127769,127769,14,127773,127774,14,127780,127788,14,127796,127797,14,127820,127823,14,127869,127869,14,127894,127895,14,127902,127903,14,127943,127943,14,127947,127950,14,127972,127972,14,127988,127988,14,127992,127994,14,128009,128011,14,128019,128019,14,128023,128041,14,128064,128064,14,128102,128107,14,128174,128181,14,128238,128238,14,128246,128247,14,128254,128254,14,128264,128264,14,128278,128299,14,128329,128330,14,128348,128359,14,128371,128377,14,128392,128393,14,128401,128404,14,128421,128421,14,128433,128434,14,128450,128452,14,128476,128478,14,128483,128483,14,128495,128495,14,128506,128506,14,128519,128520,14,128528,128528,14,128534,128534,14,128538,128538,14,128540,128542,14,128544,128549,14,128552,128555,14,128557,128557,14,128560,128563,14,128565,128565,14,128567,128576,14,128581,128591,14,128641,128642,14,128646,128646,14,128648,128648,14,128650,128651,14,128653,128653,14,128655,128655,14,128657,128659,14,128661,128661,14,128663,128663,14,128665,128666,14,128674,128674,14,128676,128677,14,128679,128685,14,128690,128690,14,128694,128694,14,128697,128702,14,128704,128704,14,128710,128714,14,128716,128716,14,128720,128720,14,128723,128724,14,128726,128727,14,128733,128735,14,128742,128744,14,128746,128746,14,128749,128751,14,128753,128754,14,128756,128758,14,128761,128761,14,128763,128764,14,128884,128895,14,128992,129003,14,129008,129008,14,129036,129039,14,129114,129119,14,129198,129279,14,129293,129295,14,129305,129310,14,129312,129319,14,129328,129328,14,129331,129338,14,129343,129343,14,129351,129355,14,129357,129359,14,129375,129387,14,129393,129393,14,129395,129398,14,129401,129401,14,129403,129403,14,129408,129412,14,129426,129431,14,129443,129444,14,129451,129453,14,129456,129465,14,129472,129472,14,129475,129482,14,129484,129484,14,129488,129510,14,129536,129647,14,129652,129652,14,129656,129658,14,129661,129663,14,129667,129670,14,129680,129685,14,129705,129708,14,129712,129718,14,129723,129727,14,129731,129733,14,129744,129750,14,129754,129759,14,129768,129775,14,129783,129791,14,917504,917504,4,917506,917535,4,917632,917759,4,918000,921599,4,0,9,4,11,12,4,14,31,4,169,169,14,174,174,14,1155,1159,5,1425,1469,5,1473,1474,5,1479,1479,5,1552,1562,5,1611,1631,5,1750,1756,5,1759,1764,5,1770,1773,5,1809,1809,5,1958,1968,5,2045,2045,5,2075,2083,5,2089,2093,5,2192,2193,1,2250,2273,5,2275,2306,5,2362,2362,5,2364,2364,5,2369,2376,5,2381,2381,5,2385,2391,5,2433,2433,5,2492,2492,5,2495,2496,7,2503,2504,7,2509,2509,5,2530,2531,5,2561,2562,5,2620,2620,5,2625,2626,5,2635,2637,5,2672,2673,5,2689,2690,5,2748,2748,5,2753,2757,5,2761,2761,7,2765,2765,5,2810,2815,5,2818,2819,7,2878,2878,5,2880,2880,7,2887,2888,7,2893,2893,5,2903,2903,5,2946,2946,5,3007,3007,7,3009,3010,7,3018,3020,7,3031,3031,5,3073,3075,7,3132,3132,5,3137,3140,7,3146,3149,5,3170,3171,5,3202,3203,7,3262,3262,7,3264,3265,7,3267,3268,7,3271,3272,7,3276,3277,5,3298,3299,5,3330,3331,7,3390,3390,5,3393,3396,5,3402,3404,7,3406,3406,1,3426,3427,5,3458,3459,7,3535,3535,5,3538,3540,5,3544,3550,7,3570,3571,7,3635,3635,7,3655,3662,5,3763,3763,7,3784,3789,5,3893,3893,5,3897,3897,5,3953,3966,5,3968,3972,5,3981,3991,5,4038,4038,5,4145,4145,7,4153,4154,5,4157,4158,5,4184,4185,5,4209,4212,5,4228,4228,7,4237,4237,5,4352,4447,8,4520,4607,10,5906,5908,5,5938,5939,5,5970,5971,5,6068,6069,5,6071,6077,5,6086,6086,5,6089,6099,5,6155,6157,5,6159,6159,5,6313,6313,5,6435,6438,7,6441,6443,7,6450,6450,5,6457,6459,5,6681,6682,7,6741,6741,7,6743,6743,7,6752,6752,5,6757,6764,5,6771,6780,5,6832,6845,5,6847,6862,5,6916,6916,7,6965,6965,5,6971,6971,7,6973,6977,7,6979,6980,7,7040,7041,5,7073,7073,7,7078,7079,7,7082,7082,7,7142,7142,5,7144,7145,5,7149,7149,5,7151,7153,5,7204,7211,7,7220,7221,7,7376,7378,5,7393,7393,7,7405,7405,5,7415,7415,7,7616,7679,5,8204,8204,5,8206,8207,4,8233,8233,4,8252,8252,14,8288,8292,4,8294,8303,4,8413,8416,5,8418,8420,5,8482,8482,14,8596,8601,14,8986,8987,14,9096,9096,14,9193,9196,14,9199,9199,14,9201,9202,14,9208,9210,14,9642,9643,14,9664,9664,14,9728,9729,14,9732,9732,14,9735,9741,14,9743,9744,14,9746,9746,14,9750,9751,14,9753,9756,14,9758,9759,14,9761,9761,14,9764,9765,14,9767,9769,14,9771,9773,14,9775,9775,14,9784,9785,14,9787,9791,14,9793,9793,14,9795,9799,14,9812,9822,14,9824,9824,14,9827,9827,14,9829,9830,14,9832,9832,14,9851,9851,14,9854,9854,14,9856,9861,14,9874,9874,14,9876,9876,14,9878,9879,14,9881,9881,14,9883,9884,14,9888,9889,14,9895,9895,14,9898,9899,14,9904,9905,14,9917,9918,14,9924,9925,14,9928,9928,14,9934,9934,14,9936,9936,14,9938,9938,14,9940,9940,14,9961,9961,14,9963,9967,14,9970,9971,14,9973,9973,14,9975,9977,14,9979,9980,14,9982,9985,14,9987,9988,14,9992,9996,14,9998,9998,14,10000,10001,14,10004,10004,14,10013,10013,14,10024,10024,14,10052,10052,14,10060,10060,14,10067,10069,14,10083,10083,14,10085,10087,14,10145,10145,14,10175,10175,14,11013,11015,14,11088,11088,14,11503,11505,5,11744,11775,5,12334,12335,5,12349,12349,14,12951,12951,14,42607,42607,5,42612,42621,5,42736,42737,5,43014,43014,5,43043,43044,7,43047,43047,7,43136,43137,7,43204,43205,5,43263,43263,5,43335,43345,5,43360,43388,8,43395,43395,7,43444,43445,7,43450,43451,7,43454,43456,7,43561,43566,5,43569,43570,5,43573,43574,5,43596,43596,5,43644,43644,5,43698,43700,5,43710,43711,5,43755,43755,7,43758,43759,7,43766,43766,5,44005,44005,5,44008,44008,5,44012,44012,7,44032,44032,11,44060,44060,11,44088,44088,11,44116,44116,11,44144,44144,11,44172,44172,11,44200,44200,11,44228,44228,11,44256,44256,11,44284,44284,11,44312,44312,11,44340,44340,11,44368,44368,11,44396,44396,11,44424,44424,11,44452,44452,11,44480,44480,11,44508,44508,11,44536,44536,11,44564,44564,11,44592,44592,11,44620,44620,11,44648,44648,11,44676,44676,11,44704,44704,11,44732,44732,11,44760,44760,11,44788,44788,11,44816,44816,11,44844,44844,11,44872,44872,11,44900,44900,11,44928,44928,11,44956,44956,11,44984,44984,11,45012,45012,11,45040,45040,11,45068,45068,11,45096,45096,11,45124,45124,11,45152,45152,11,45180,45180,11,45208,45208,11,45236,45236,11,45264,45264,11,45292,45292,11,45320,45320,11,45348,45348,11,45376,45376,11,45404,45404,11,45432,45432,11,45460,45460,11,45488,45488,11,45516,45516,11,45544,45544,11,45572,45572,11,45600,45600,11,45628,45628,11,45656,45656,11,45684,45684,11,45712,45712,11,45740,45740,11,45768,45768,11,45796,45796,11,45824,45824,11,45852,45852,11,45880,45880,11,45908,45908,11,45936,45936,11,45964,45964,11,45992,45992,11,46020,46020,11,46048,46048,11,46076,46076,11,46104,46104,11,46132,46132,11,46160,46160,11,46188,46188,11,46216,46216,11,46244,46244,11,46272,46272,11,46300,46300,11,46328,46328,11,46356,46356,11,46384,46384,11,46412,46412,11,46440,46440,11,46468,46468,11,46496,46496,11,46524,46524,11,46552,46552,11,46580,46580,11,46608,46608,11,46636,46636,11,46664,46664,11,46692,46692,11,46720,46720,11,46748,46748,11,46776,46776,11,46804,46804,11,46832,46832,11,46860,46860,11,46888,46888,11,46916,46916,11,46944,46944,11,46972,46972,11,47000,47000,11,47028,47028,11,47056,47056,11,47084,47084,11,47112,47112,11,47140,47140,11,47168,47168,11,47196,47196,11,47224,47224,11,47252,47252,11,47280,47280,11,47308,47308,11,47336,47336,11,47364,47364,11,47392,47392,11,47420,47420,11,47448,47448,11,47476,47476,11,47504,47504,11,47532,47532,11,47560,47560,11,47588,47588,11,47616,47616,11,47644,47644,11,47672,47672,11,47700,47700,11,47728,47728,11,47756,47756,11,47784,47784,11,47812,47812,11,47840,47840,11,47868,47868,11,47896,47896,11,47924,47924,11,47952,47952,11,47980,47980,11,48008,48008,11,48036,48036,11,48064,48064,11,48092,48092,11,48120,48120,11,48148,48148,11,48176,48176,11,48204,48204,11,48232,48232,11,48260,48260,11,48288,48288,11,48316,48316,11,48344,48344,11,48372,48372,11,48400,48400,11,48428,48428,11,48456,48456,11,48484,48484,11,48512,48512,11,48540,48540,11,48568,48568,11,48596,48596,11,48624,48624,11,48652,48652,11,48680,48680,11,48708,48708,11,48736,48736,11,48764,48764,11,48792,48792,11,48820,48820,11,48848,48848,11,48876,48876,11,48904,48904,11,48932,48932,11,48960,48960,11,48988,48988,11,49016,49016,11,49044,49044,11,49072,49072,11,49100,49100,11,49128,49128,11,49156,49156,11,49184,49184,11,49212,49212,11,49240,49240,11,49268,49268,11,49296,49296,11,49324,49324,11,49352,49352,11,49380,49380,11,49408,49408,11,49436,49436,11,49464,49464,11,49492,49492,11,49520,49520,11,49548,49548,11,49576,49576,11,49604,49604,11,49632,49632,11,49660,49660,11,49688,49688,11,49716,49716,11,49744,49744,11,49772,49772,11,49800,49800,11,49828,49828,11,49856,49856,11,49884,49884,11,49912,49912,11,49940,49940,11,49968,49968,11,49996,49996,11,50024,50024,11,50052,50052,11,50080,50080,11,50108,50108,11,50136,50136,11,50164,50164,11,50192,50192,11,50220,50220,11,50248,50248,11,50276,50276,11,50304,50304,11,50332,50332,11,50360,50360,11,50388,50388,11,50416,50416,11,50444,50444,11,50472,50472,11,50500,50500,11,50528,50528,11,50556,50556,11,50584,50584,11,50612,50612,11,50640,50640,11,50668,50668,11,50696,50696,11,50724,50724,11,50752,50752,11,50780,50780,11,50808,50808,11,50836,50836,11,50864,50864,11,50892,50892,11,50920,50920,11,50948,50948,11,50976,50976,11,51004,51004,11,51032,51032,11,51060,51060,11,51088,51088,11,51116,51116,11,51144,51144,11,51172,51172,11,51200,51200,11,51228,51228,11,51256,51256,11,51284,51284,11,51312,51312,11,51340,51340,11,51368,51368,11,51396,51396,11,51424,51424,11,51452,51452,11,51480,51480,11,51508,51508,11,51536,51536,11,51564,51564,11,51592,51592,11,51620,51620,11,51648,51648,11,51676,51676,11,51704,51704,11,51732,51732,11,51760,51760,11,51788,51788,11,51816,51816,11,51844,51844,11,51872,51872,11,51900,51900,11,51928,51928,11,51956,51956,11,51984,51984,11,52012,52012,11,52040,52040,11,52068,52068,11,52096,52096,11,52124,52124,11,52152,52152,11,52180,52180,11,52208,52208,11,52236,52236,11,52264,52264,11,52292,52292,11,52320,52320,11,52348,52348,11,52376,52376,11,52404,52404,11,52432,52432,11,52460,52460,11,52488,52488,11,52516,52516,11,52544,52544,11,52572,52572,11,52600,52600,11,52628,52628,11,52656,52656,11,52684,52684,11,52712,52712,11,52740,52740,11,52768,52768,11,52796,52796,11,52824,52824,11,52852,52852,11,52880,52880,11,52908,52908,11,52936,52936,11,52964,52964,11,52992,52992,11,53020,53020,11,53048,53048,11,53076,53076,11,53104,53104,11,53132,53132,11,53160,53160,11,53188,53188,11,53216,53216,11,53244,53244,11,53272,53272,11,53300,53300,11,53328,53328,11,53356,53356,11,53384,53384,11,53412,53412,11,53440,53440,11,53468,53468,11,53496,53496,11,53524,53524,11,53552,53552,11,53580,53580,11,53608,53608,11,53636,53636,11,53664,53664,11,53692,53692,11,53720,53720,11,53748,53748,11,53776,53776,11,53804,53804,11,53832,53832,11,53860,53860,11,53888,53888,11,53916,53916,11,53944,53944,11,53972,53972,11,54000,54000,11,54028,54028,11,54056,54056,11,54084,54084,11,54112,54112,11,54140,54140,11,54168,54168,11,54196,54196,11,54224,54224,11,54252,54252,11,54280,54280,11,54308,54308,11,54336,54336,11,54364,54364,11,54392,54392,11,54420,54420,11,54448,54448,11,54476,54476,11,54504,54504,11,54532,54532,11,54560,54560,11,54588,54588,11,54616,54616,11,54644,54644,11,54672,54672,11,54700,54700,11,54728,54728,11,54756,54756,11,54784,54784,11,54812,54812,11,54840,54840,11,54868,54868,11,54896,54896,11,54924,54924,11,54952,54952,11,54980,54980,11,55008,55008,11,55036,55036,11,55064,55064,11,55092,55092,11,55120,55120,11,55148,55148,11,55176,55176,11,55216,55238,9,64286,64286,5,65056,65071,5,65438,65439,5,65529,65531,4,66272,66272,5,68097,68099,5,68108,68111,5,68159,68159,5,68900,68903,5,69446,69456,5,69632,69632,7,69634,69634,7,69744,69744,5,69759,69761,5,69808,69810,7,69815,69816,7,69821,69821,1,69837,69837,1,69927,69931,5,69933,69940,5,70003,70003,5,70018,70018,7,70070,70078,5,70082,70083,1,70094,70094,7,70188,70190,7,70194,70195,7,70197,70197,7,70206,70206,5,70368,70370,7,70400,70401,5,70459,70460,5,70463,70463,7,70465,70468,7,70475,70477,7,70498,70499,7,70512,70516,5,70712,70719,5,70722,70724,5,70726,70726,5,70832,70832,5,70835,70840,5,70842,70842,5,70845,70845,5,70847,70848,5,70850,70851,5,71088,71089,7,71096,71099,7,71102,71102,7,71132,71133,5,71219,71226,5,71229,71229,5,71231,71232,5,71340,71340,7,71342,71343,7,71350,71350,7,71453,71455,5,71462,71462,7,71724,71726,7,71736,71736,7,71984,71984,5,71991,71992,7,71997,71997,7,71999,71999,1,72001,72001,1,72003,72003,5,72148,72151,5,72156,72159,7,72164,72164,7,72243,72248,5,72250,72250,1,72263,72263,5,72279,72280,7,72324,72329,1,72343,72343,7,72751,72751,7,72760,72765,5,72767,72767,5,72873,72873,7,72881,72881,7,72884,72884,7,73009,73014,5,73020,73021,5,73030,73030,1,73098,73102,7,73107,73108,7,73110,73110,7,73459,73460,5,78896,78904,4,92976,92982,5,94033,94087,7,94180,94180,5,113821,113822,5,118528,118573,5,119141,119141,5,119143,119145,5,119150,119154,5,119163,119170,5,119210,119213,5,121344,121398,5,121461,121461,5,121499,121503,5,122880,122886,5,122907,122913,5,122918,122922,5,123566,123566,5,125136,125142,5,126976,126979,14,126981,127182,14,127184,127231,14,127279,127279,14,127344,127345,14,127374,127374,14,127405,127461,14,127489,127490,14,127514,127514,14,127538,127546,14,127561,127567,14,127570,127743,14,127757,127758,14,127760,127760,14,127762,127762,14,127766,127768,14,127770,127770,14,127772,127772,14,127775,127776,14,127778,127779,14,127789,127791,14,127794,127795,14,127798,127798,14,127819,127819,14,127824,127824,14,127868,127868,14,127870,127871,14,127892,127893,14,127896,127896,14,127900,127901,14,127904,127940,14,127942,127942,14,127944,127944,14,127946,127946,14,127951,127955,14,127968,127971,14,127973,127984,14,127987,127987,14,127989,127989,14,127991,127991,14,127995,127999,5,128008,128008,14,128012,128014,14,128017,128018,14,128020,128020,14,128022,128022,14,128042,128042,14,128063,128063,14,128065,128065,14,128101,128101,14,128108,128109,14,128173,128173,14,128182,128183,14,128236,128237,14,128239,128239,14,128245,128245,14,128248,128248,14,128253,128253,14,128255,128258,14,128260,128263,14,128265,128265,14,128277,128277,14,128300,128301,14,128326,128328,14,128331,128334,14,128336,128347,14,128360,128366,14,128369,128370,14,128378,128378,14,128391,128391,14,128394,128397,14,128400,128400,14,128405,128406,14,128420,128420,14,128422,128423,14,128425,128432,14,128435,128443,14,128445,128449,14,128453,128464,14,128468,128475,14,128479,128480,14,128482,128482,14,128484,128487,14,128489,128494,14,128496,128498,14,128500,128505,14,128507,128511,14,128513,128518,14,128521,128525,14,128527,128527,14,128529,128529,14,128533,128533,14,128535,128535,14,128537,128537,14]");
	}
	var di = class an {
		static {
			this.ambiguousCharacterData = new li(() => JSON.parse("{\"_common\":[8232,32,8233,32,5760,32,8192,32,8193,32,8194,32,8195,32,8196,32,8197,32,8198,32,8200,32,8201,32,8202,32,8287,32,8199,32,8239,32,2042,95,65101,95,65102,95,65103,95,8208,45,8209,45,8210,45,65112,45,1748,45,8259,45,727,45,8722,45,10134,45,11450,45,1549,44,1643,44,184,44,42233,44,894,59,2307,58,2691,58,1417,58,1795,58,1796,58,5868,58,65072,58,6147,58,6153,58,8282,58,1475,58,760,58,42889,58,8758,58,720,58,42237,58,451,33,11601,33,660,63,577,63,2429,63,5038,63,42731,63,119149,46,8228,46,1793,46,1794,46,42510,46,68176,46,1632,46,1776,46,42232,46,1373,96,65287,96,8219,96,1523,96,8242,96,1370,96,8175,96,65344,96,900,96,8189,96,8125,96,8127,96,8190,96,697,96,884,96,712,96,714,96,715,96,756,96,699,96,701,96,700,96,702,96,42892,96,1497,96,2036,96,2037,96,5194,96,5836,96,94033,96,94034,96,65339,91,10088,40,10098,40,12308,40,64830,40,65341,93,10089,41,10099,41,12309,41,64831,41,10100,123,119060,123,10101,125,65342,94,8270,42,1645,42,8727,42,66335,42,5941,47,8257,47,8725,47,8260,47,9585,47,10187,47,10744,47,119354,47,12755,47,12339,47,11462,47,20031,47,12035,47,65340,92,65128,92,8726,92,10189,92,10741,92,10745,92,119311,92,119355,92,12756,92,20022,92,12034,92,42872,38,708,94,710,94,5869,43,10133,43,66203,43,8249,60,10094,60,706,60,119350,60,5176,60,5810,60,5120,61,11840,61,12448,61,42239,61,8250,62,10095,62,707,62,119351,62,5171,62,94015,62,8275,126,732,126,8128,126,8764,126,65372,124,65293,45,118002,50,120784,50,120794,50,120804,50,120814,50,120824,50,130034,50,42842,50,423,50,1000,50,42564,50,5311,50,42735,50,119302,51,118003,51,120785,51,120795,51,120805,51,120815,51,120825,51,130035,51,42923,51,540,51,439,51,42858,51,11468,51,1248,51,94011,51,71882,51,118004,52,120786,52,120796,52,120806,52,120816,52,120826,52,130036,52,5070,52,71855,52,118005,53,120787,53,120797,53,120807,53,120817,53,120827,53,130037,53,444,53,71867,53,118006,54,120788,54,120798,54,120808,54,120818,54,120828,54,130038,54,11474,54,5102,54,71893,54,119314,55,118007,55,120789,55,120799,55,120809,55,120819,55,120829,55,130039,55,66770,55,71878,55,2819,56,2538,56,2666,56,125131,56,118008,56,120790,56,120800,56,120810,56,120820,56,120830,56,130040,56,547,56,546,56,66330,56,2663,57,2920,57,2541,57,3437,57,118009,57,120791,57,120801,57,120811,57,120821,57,120831,57,130041,57,42862,57,11466,57,71884,57,71852,57,71894,57,9082,97,65345,97,119834,97,119886,97,119938,97,119990,97,120042,97,120094,97,120146,97,120198,97,120250,97,120302,97,120354,97,120406,97,120458,97,593,97,945,97,120514,97,120572,97,120630,97,120688,97,120746,97,65313,65,117974,65,119808,65,119860,65,119912,65,119964,65,120016,65,120068,65,120120,65,120172,65,120224,65,120276,65,120328,65,120380,65,120432,65,913,65,120488,65,120546,65,120604,65,120662,65,120720,65,5034,65,5573,65,42222,65,94016,65,66208,65,119835,98,119887,98,119939,98,119991,98,120043,98,120095,98,120147,98,120199,98,120251,98,120303,98,120355,98,120407,98,120459,98,388,98,5071,98,5234,98,5551,98,65314,66,8492,66,117975,66,119809,66,119861,66,119913,66,120017,66,120069,66,120121,66,120173,66,120225,66,120277,66,120329,66,120381,66,120433,66,42932,66,914,66,120489,66,120547,66,120605,66,120663,66,120721,66,5108,66,5623,66,42192,66,66178,66,66209,66,66305,66,65347,99,8573,99,119836,99,119888,99,119940,99,119992,99,120044,99,120096,99,120148,99,120200,99,120252,99,120304,99,120356,99,120408,99,120460,99,7428,99,1010,99,11429,99,43951,99,66621,99,128844,67,71913,67,71922,67,65315,67,8557,67,8450,67,8493,67,117976,67,119810,67,119862,67,119914,67,119966,67,120018,67,120174,67,120226,67,120278,67,120330,67,120382,67,120434,67,1017,67,11428,67,5087,67,42202,67,66210,67,66306,67,66581,67,66844,67,8574,100,8518,100,119837,100,119889,100,119941,100,119993,100,120045,100,120097,100,120149,100,120201,100,120253,100,120305,100,120357,100,120409,100,120461,100,1281,100,5095,100,5231,100,42194,100,8558,68,8517,68,117977,68,119811,68,119863,68,119915,68,119967,68,120019,68,120071,68,120123,68,120175,68,120227,68,120279,68,120331,68,120383,68,120435,68,5024,68,5598,68,5610,68,42195,68,8494,101,65349,101,8495,101,8519,101,119838,101,119890,101,119942,101,120046,101,120098,101,120150,101,120202,101,120254,101,120306,101,120358,101,120410,101,120462,101,43826,101,1213,101,8959,69,65317,69,8496,69,117978,69,119812,69,119864,69,119916,69,120020,69,120072,69,120124,69,120176,69,120228,69,120280,69,120332,69,120384,69,120436,69,917,69,120492,69,120550,69,120608,69,120666,69,120724,69,11577,69,5036,69,42224,69,71846,69,71854,69,66182,69,119839,102,119891,102,119943,102,119995,102,120047,102,120099,102,120151,102,120203,102,120255,102,120307,102,120359,102,120411,102,120463,102,43829,102,42905,102,383,102,7837,102,1412,102,119315,70,8497,70,117979,70,119813,70,119865,70,119917,70,120021,70,120073,70,120125,70,120177,70,120229,70,120281,70,120333,70,120385,70,120437,70,42904,70,988,70,120778,70,5556,70,42205,70,71874,70,71842,70,66183,70,66213,70,66853,70,65351,103,8458,103,119840,103,119892,103,119944,103,120048,103,120100,103,120152,103,120204,103,120256,103,120308,103,120360,103,120412,103,120464,103,609,103,7555,103,397,103,1409,103,117980,71,119814,71,119866,71,119918,71,119970,71,120022,71,120074,71,120126,71,120178,71,120230,71,120282,71,120334,71,120386,71,120438,71,1292,71,5056,71,5107,71,42198,71,65352,104,8462,104,119841,104,119945,104,119997,104,120049,104,120101,104,120153,104,120205,104,120257,104,120309,104,120361,104,120413,104,120465,104,1211,104,1392,104,5058,104,65320,72,8459,72,8460,72,8461,72,117981,72,119815,72,119867,72,119919,72,120023,72,120179,72,120231,72,120283,72,120335,72,120387,72,120439,72,919,72,120494,72,120552,72,120610,72,120668,72,120726,72,11406,72,5051,72,5500,72,42215,72,66255,72,731,105,9075,105,65353,105,8560,105,8505,105,8520,105,119842,105,119894,105,119946,105,119998,105,120050,105,120102,105,120154,105,120206,105,120258,105,120310,105,120362,105,120414,105,120466,105,120484,105,618,105,617,105,953,105,8126,105,890,105,120522,105,120580,105,120638,105,120696,105,120754,105,1110,105,42567,105,1231,105,43893,105,5029,105,71875,105,65354,106,8521,106,119843,106,119895,106,119947,106,119999,106,120051,106,120103,106,120155,106,120207,106,120259,106,120311,106,120363,106,120415,106,120467,106,1011,106,1112,106,65322,74,117983,74,119817,74,119869,74,119921,74,119973,74,120025,74,120077,74,120129,74,120181,74,120233,74,120285,74,120337,74,120389,74,120441,74,42930,74,895,74,1032,74,5035,74,5261,74,42201,74,119844,107,119896,107,119948,107,120000,107,120052,107,120104,107,120156,107,120208,107,120260,107,120312,107,120364,107,120416,107,120468,107,8490,75,65323,75,117984,75,119818,75,119870,75,119922,75,119974,75,120026,75,120078,75,120130,75,120182,75,120234,75,120286,75,120338,75,120390,75,120442,75,922,75,120497,75,120555,75,120613,75,120671,75,120729,75,11412,75,5094,75,5845,75,42199,75,66840,75,1472,108,8739,73,9213,73,65512,73,1633,108,1777,73,66336,108,125127,108,118001,108,120783,73,120793,73,120803,73,120813,73,120823,73,130033,73,65321,73,8544,73,8464,73,8465,73,117982,108,119816,73,119868,73,119920,73,120024,73,120128,73,120180,73,120232,73,120284,73,120336,73,120388,73,120440,73,65356,108,8572,73,8467,108,119845,108,119897,108,119949,108,120001,108,120053,108,120105,73,120157,73,120209,73,120261,73,120313,73,120365,73,120417,73,120469,73,448,73,120496,73,120554,73,120612,73,120670,73,120728,73,11410,73,1030,73,1216,73,1493,108,1503,108,1575,108,126464,108,126592,108,65166,108,65165,108,1994,108,11599,73,5825,73,42226,73,93992,73,66186,124,66313,124,119338,76,8556,76,8466,76,117985,76,119819,76,119871,76,119923,76,120027,76,120079,76,120131,76,120183,76,120235,76,120287,76,120339,76,120391,76,120443,76,11472,76,5086,76,5290,76,42209,76,93974,76,71843,76,71858,76,66587,76,66854,76,65325,77,8559,77,8499,77,117986,77,119820,77,119872,77,119924,77,120028,77,120080,77,120132,77,120184,77,120236,77,120288,77,120340,77,120392,77,120444,77,924,77,120499,77,120557,77,120615,77,120673,77,120731,77,1018,77,11416,77,5047,77,5616,77,5846,77,42207,77,66224,77,66321,77,119847,110,119899,110,119951,110,120003,110,120055,110,120107,110,120159,110,120211,110,120263,110,120315,110,120367,110,120419,110,120471,110,1400,110,1404,110,65326,78,8469,78,117987,78,119821,78,119873,78,119925,78,119977,78,120029,78,120081,78,120185,78,120237,78,120289,78,120341,78,120393,78,120445,78,925,78,120500,78,120558,78,120616,78,120674,78,120732,78,11418,78,42208,78,66835,78,3074,111,3202,111,3330,111,3458,111,2406,111,2662,111,2790,111,3046,111,3174,111,3302,111,3430,111,3664,111,3792,111,4160,111,1637,111,1781,111,65359,111,8500,111,119848,111,119900,111,119952,111,120056,111,120108,111,120160,111,120212,111,120264,111,120316,111,120368,111,120420,111,120472,111,7439,111,7441,111,43837,111,959,111,120528,111,120586,111,120644,111,120702,111,120760,111,963,111,120532,111,120590,111,120648,111,120706,111,120764,111,11423,111,4351,111,1413,111,1505,111,1607,111,126500,111,126564,111,126596,111,65259,111,65260,111,65258,111,65257,111,1726,111,64428,111,64429,111,64427,111,64426,111,1729,111,64424,111,64425,111,64423,111,64422,111,1749,111,3360,111,4125,111,66794,111,71880,111,71895,111,66604,111,1984,79,2534,79,2918,79,12295,79,70864,79,71904,79,118000,79,120782,79,120792,79,120802,79,120812,79,120822,79,130032,79,65327,79,117988,79,119822,79,119874,79,119926,79,119978,79,120030,79,120082,79,120134,79,120186,79,120238,79,120290,79,120342,79,120394,79,120446,79,927,79,120502,79,120560,79,120618,79,120676,79,120734,79,11422,79,1365,79,11604,79,4816,79,2848,79,66754,79,42227,79,71861,79,66194,79,66219,79,66564,79,66838,79,9076,112,65360,112,119849,112,119901,112,119953,112,120005,112,120057,112,120109,112,120161,112,120213,112,120265,112,120317,112,120369,112,120421,112,120473,112,961,112,120530,112,120544,112,120588,112,120602,112,120646,112,120660,112,120704,112,120718,112,120762,112,120776,112,11427,112,65328,80,8473,80,117989,80,119823,80,119875,80,119927,80,119979,80,120031,80,120083,80,120187,80,120239,80,120291,80,120343,80,120395,80,120447,80,929,80,120504,80,120562,80,120620,80,120678,80,120736,80,11426,80,5090,80,5229,80,42193,80,66197,80,119850,113,119902,113,119954,113,120006,113,120058,113,120110,113,120162,113,120214,113,120266,113,120318,113,120370,113,120422,113,120474,113,1307,113,1379,113,1382,113,8474,81,117990,81,119824,81,119876,81,119928,81,119980,81,120032,81,120084,81,120188,81,120240,81,120292,81,120344,81,120396,81,120448,81,11605,81,119851,114,119903,114,119955,114,120007,114,120059,114,120111,114,120163,114,120215,114,120267,114,120319,114,120371,114,120423,114,120475,114,43847,114,43848,114,7462,114,11397,114,43905,114,119318,82,8475,82,8476,82,8477,82,117991,82,119825,82,119877,82,119929,82,120033,82,120189,82,120241,82,120293,82,120345,82,120397,82,120449,82,422,82,5025,82,5074,82,66740,82,5511,82,42211,82,94005,82,65363,115,119852,115,119904,115,119956,115,120008,115,120060,115,120112,115,120164,115,120216,115,120268,115,120320,115,120372,115,120424,115,120476,115,42801,115,445,115,1109,115,43946,115,71873,115,66632,115,65331,83,117992,83,119826,83,119878,83,119930,83,119982,83,120034,83,120086,83,120138,83,120190,83,120242,83,120294,83,120346,83,120398,83,120450,83,1029,83,1359,83,5077,83,5082,83,42210,83,94010,83,66198,83,66592,83,119853,116,119905,116,119957,116,120009,116,120061,116,120113,116,120165,116,120217,116,120269,116,120321,116,120373,116,120425,116,120477,116,8868,84,10201,84,128872,84,65332,84,117993,84,119827,84,119879,84,119931,84,119983,84,120035,84,120087,84,120139,84,120191,84,120243,84,120295,84,120347,84,120399,84,120451,84,932,84,120507,84,120565,84,120623,84,120681,84,120739,84,11430,84,5026,84,42196,84,93962,84,71868,84,66199,84,66225,84,66325,84,119854,117,119906,117,119958,117,120010,117,120062,117,120114,117,120166,117,120218,117,120270,117,120322,117,120374,117,120426,117,120478,117,42911,117,7452,117,43854,117,43858,117,651,117,965,117,120534,117,120592,117,120650,117,120708,117,120766,117,1405,117,66806,117,71896,117,8746,85,8899,85,117994,85,119828,85,119880,85,119932,85,119984,85,120036,85,120088,85,120140,85,120192,85,120244,85,120296,85,120348,85,120400,85,120452,85,1357,85,4608,85,66766,85,5196,85,42228,85,94018,85,71864,85,8744,118,8897,118,65366,118,8564,118,119855,118,119907,118,119959,118,120011,118,120063,118,120115,118,120167,118,120219,118,120271,118,120323,118,120375,118,120427,118,120479,118,7456,118,957,118,120526,118,120584,118,120642,118,120700,118,120758,118,1141,118,1496,118,71430,118,43945,118,71872,118,119309,86,1639,86,1783,86,8548,86,117995,86,119829,86,119881,86,119933,86,119985,86,120037,86,120089,86,120141,86,120193,86,120245,86,120297,86,120349,86,120401,86,120453,86,1140,86,11576,86,5081,86,5167,86,42719,86,42214,86,93960,86,71840,86,66845,86,623,119,119856,119,119908,119,119960,119,120012,119,120064,119,120116,119,120168,119,120220,119,120272,119,120324,119,120376,119,120428,119,120480,119,7457,119,1121,119,1309,119,1377,119,71434,119,71438,119,71439,119,43907,119,71910,87,71919,87,117996,87,119830,87,119882,87,119934,87,119986,87,120038,87,120090,87,120142,87,120194,87,120246,87,120298,87,120350,87,120402,87,120454,87,1308,87,5043,87,5076,87,42218,87,5742,120,10539,120,10540,120,10799,120,65368,120,8569,120,119857,120,119909,120,119961,120,120013,120,120065,120,120117,120,120169,120,120221,120,120273,120,120325,120,120377,120,120429,120,120481,120,5441,120,5501,120,5741,88,9587,88,66338,88,71916,88,65336,88,8553,88,117997,88,119831,88,119883,88,119935,88,119987,88,120039,88,120091,88,120143,88,120195,88,120247,88,120299,88,120351,88,120403,88,120455,88,42931,88,935,88,120510,88,120568,88,120626,88,120684,88,120742,88,11436,88,11613,88,5815,88,42219,88,66192,88,66228,88,66327,88,66855,88,611,121,7564,121,65369,121,119858,121,119910,121,119962,121,120014,121,120066,121,120118,121,120170,121,120222,121,120274,121,120326,121,120378,121,120430,121,120482,121,655,121,7935,121,43866,121,947,121,8509,121,120516,121,120574,121,120632,121,120690,121,120748,121,1199,121,4327,121,71900,121,65337,89,117998,89,119832,89,119884,89,119936,89,119988,89,120040,89,120092,89,120144,89,120196,89,120248,89,120300,89,120352,89,120404,89,120456,89,933,89,978,89,120508,89,120566,89,120624,89,120682,89,120740,89,11432,89,1198,89,5033,89,5053,89,42220,89,94019,89,71844,89,66226,89,119859,122,119911,122,119963,122,120015,122,120067,122,120119,122,120171,122,120223,122,120275,122,120327,122,120379,122,120431,122,120483,122,7458,122,43923,122,71876,122,71909,90,66293,90,65338,90,8484,90,8488,90,117999,90,119833,90,119885,90,119937,90,119989,90,120041,90,120197,90,120249,90,120301,90,120353,90,120405,90,120457,90,918,90,120493,90,120551,90,120609,90,120667,90,120725,90,5059,90,42204,90,71849,90,65282,34,65283,35,65284,36,65285,37,65286,38,65290,42,65291,43,65294,46,65295,47,65296,48,65298,50,65299,51,65300,52,65301,53,65302,54,65303,55,65304,56,65305,57,65308,60,65309,61,65310,62,65312,64,65316,68,65318,70,65319,71,65324,76,65329,81,65330,82,65333,85,65334,86,65335,87,65343,95,65346,98,65348,100,65350,102,65355,107,65357,109,65358,110,65361,113,65362,114,65364,116,65365,117,65367,119,65370,122,65371,123,65373,125,119846,109],\"_default\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8216,96,8217,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"cs\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"de\":[65374,126,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"es\":[8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"fr\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"it\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"ja\":[8211,45,8218,44,65281,33,8216,96,8245,96,180,96,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65292,44,65297,49,65307,59],\"ko\":[8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"pl\":[65374,126,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"pt-BR\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"qps-ploc\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"ru\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,305,105,921,73,1009,112,215,120,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"tr\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"zh-hans\":[160,32,65374,126,8218,44,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65297,49],\"zh-hant\":[8211,45,65374,126,8218,44,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89]}"));
		}
		static {
			this.cache = new Fc((t) => {
				const n = t.split(",");
				function i(u) {
					const d = /* @__PURE__ */ new Map();
					for (let m = 0; m < u.length; m += 2) d.set(u[m], u[m + 1]);
					return d;
				}
				function r(u, d) {
					const m = new Map(u);
					for (const [f, p] of d) m.set(f, p);
					return m;
				}
				function s(u, d) {
					if (!u) return d;
					const m = /* @__PURE__ */ new Map();
					for (const [f, p] of u) d.has(f) && m.set(f, p);
					return m;
				}
				const a = this.ambiguousCharacterData.value;
				let o = n.filter((u) => !u.startsWith("_") && Object.hasOwn(a, u));
				o.length === 0 && (o = ["_default"]);
				let l;
				for (const u of o) {
					const d = i(a[u]);
					l = s(l, d);
				}
				const c = r(i(a._common), l);
				return new an(c);
			});
		}
		static getInstance(t) {
			return an.cache.get(Array.from(t).join(","));
		}
		static {
			this._locales = new li(() => Object.keys(an.ambiguousCharacterData.value).filter((t) => !t.startsWith("_")));
		}
		static getLocales() {
			return an._locales.value;
		}
		constructor(t) {
			this.confusableDictionary = t;
		}
		isAmbiguous(t) {
			return this.confusableDictionary.has(t);
		}
		getPrimaryConfusable(t) {
			return this.confusableDictionary.get(t);
		}
		getConfusableCodePoints() {
			return new Set(this.confusableDictionary.keys());
		}
	}, mi = class Vn {
		static getRawData() {
			return JSON.parse("{\"_common\":[11,12,13,127,847,1564,4447,4448,6068,6069,6155,6156,6157,6158,7355,7356,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8204,8205,8206,8207,8234,8235,8236,8237,8238,8239,8287,8288,8289,8290,8291,8292,8293,8294,8295,8296,8297,8298,8299,8300,8301,8302,8303,10240,12644,65024,65025,65026,65027,65028,65029,65030,65031,65032,65033,65034,65035,65036,65037,65038,65039,65279,65440,65520,65521,65522,65523,65524,65525,65526,65527,65528,65532,78844,119155,119156,119157,119158,119159,119160,119161,119162,917504,917505,917506,917507,917508,917509,917510,917511,917512,917513,917514,917515,917516,917517,917518,917519,917520,917521,917522,917523,917524,917525,917526,917527,917528,917529,917530,917531,917532,917533,917534,917535,917536,917537,917538,917539,917540,917541,917542,917543,917544,917545,917546,917547,917548,917549,917550,917551,917552,917553,917554,917555,917556,917557,917558,917559,917560,917561,917562,917563,917564,917565,917566,917567,917568,917569,917570,917571,917572,917573,917574,917575,917576,917577,917578,917579,917580,917581,917582,917583,917584,917585,917586,917587,917588,917589,917590,917591,917592,917593,917594,917595,917596,917597,917598,917599,917600,917601,917602,917603,917604,917605,917606,917607,917608,917609,917610,917611,917612,917613,917614,917615,917616,917617,917618,917619,917620,917621,917622,917623,917624,917625,917626,917627,917628,917629,917630,917631,917760,917761,917762,917763,917764,917765,917766,917767,917768,917769,917770,917771,917772,917773,917774,917775,917776,917777,917778,917779,917780,917781,917782,917783,917784,917785,917786,917787,917788,917789,917790,917791,917792,917793,917794,917795,917796,917797,917798,917799,917800,917801,917802,917803,917804,917805,917806,917807,917808,917809,917810,917811,917812,917813,917814,917815,917816,917817,917818,917819,917820,917821,917822,917823,917824,917825,917826,917827,917828,917829,917830,917831,917832,917833,917834,917835,917836,917837,917838,917839,917840,917841,917842,917843,917844,917845,917846,917847,917848,917849,917850,917851,917852,917853,917854,917855,917856,917857,917858,917859,917860,917861,917862,917863,917864,917865,917866,917867,917868,917869,917870,917871,917872,917873,917874,917875,917876,917877,917878,917879,917880,917881,917882,917883,917884,917885,917886,917887,917888,917889,917890,917891,917892,917893,917894,917895,917896,917897,917898,917899,917900,917901,917902,917903,917904,917905,917906,917907,917908,917909,917910,917911,917912,917913,917914,917915,917916,917917,917918,917919,917920,917921,917922,917923,917924,917925,917926,917927,917928,917929,917930,917931,917932,917933,917934,917935,917936,917937,917938,917939,917940,917941,917942,917943,917944,917945,917946,917947,917948,917949,917950,917951,917952,917953,917954,917955,917956,917957,917958,917959,917960,917961,917962,917963,917964,917965,917966,917967,917968,917969,917970,917971,917972,917973,917974,917975,917976,917977,917978,917979,917980,917981,917982,917983,917984,917985,917986,917987,917988,917989,917990,917991,917992,917993,917994,917995,917996,917997,917998,917999],\"cs\":[173,8203,12288],\"de\":[173,8203,12288],\"es\":[8203,12288],\"fr\":[173,8203,12288],\"it\":[160,173,12288],\"ja\":[173],\"ko\":[173,12288],\"pl\":[173,8203,12288],\"pt-BR\":[173,8203,12288],\"qps-ploc\":[160,173,8203,12288],\"ru\":[173,12288],\"tr\":[160,173,8203,12288],\"zh-hans\":[160,173,8203,12288],\"zh-hant\":[173,12288]}");
		}
		static {
			this._data = void 0;
		}
		static getData() {
			return this._data || (this._data = new Set([...Object.values(Vn.getRawData())].flat())), this._data;
		}
		static isInvisibleCharacter(t) {
			return Vn.getData().has(t);
		}
		static get codePoints() {
			return Vn.getData();
		}
	};
	const fi = "default", Zc = "$initialize";
	var Kc = class {
		constructor(e, t, n, i, r) {
			this.vsWorker = e, this.req = t, this.channel = n, this.method = i, this.args = r, this.type = 0;
		}
	}, Wr = class {
		constructor(e, t, n, i) {
			this.vsWorker = e, this.seq = t, this.res = n, this.err = i, this.type = 1;
		}
	}, eh = class {
		constructor(e, t, n, i, r) {
			this.vsWorker = e, this.req = t, this.channel = n, this.eventName = i, this.arg = r, this.type = 2;
		}
	}, th = class {
		constructor(e, t, n) {
			this.vsWorker = e, this.req = t, this.event = n, this.type = 3;
		}
	}, nh = class {
		constructor(e, t) {
			this.vsWorker = e, this.req = t, this.type = 4;
		}
	}, ih = class {
		constructor(e) {
			this._workerId = -1, this._handler = e, this._lastSentReq = 0, this._pendingReplies = Object.create(null), this._pendingEmitters = /* @__PURE__ */ new Map(), this._pendingEvents = /* @__PURE__ */ new Map();
		}
		setWorkerId(e) {
			this._workerId = e;
		}
		async sendMessage(e, t, n) {
			const i = String(++this._lastSentReq);
			return new Promise((r, s) => {
				this._pendingReplies[i] = {
					resolve: r,
					reject: s
				}, this._send(new Kc(this._workerId, i, e, t, n));
			});
		}
		listen(e, t, n) {
			let i = null;
			const r = new xe({
				onWillAddFirstListener: () => {
					i = String(++this._lastSentReq), this._pendingEmitters.set(i, r), this._send(new eh(this._workerId, i, e, t, n));
				},
				onDidRemoveLastListener: () => {
					this._pendingEmitters.delete(i), this._send(new nh(this._workerId, i)), i = null;
				}
			});
			return r.event;
		}
		handleMessage(e) {
			!e || !e.vsWorker || this._workerId !== -1 && e.vsWorker !== this._workerId || this._handleMessage(e);
		}
		createProxyToRemoteChannel(e, t) {
			return new Proxy(Object.create(null), { get: (n, i) => (typeof i == "string" && !n[i] && (Or(i) ? n[i] = (r) => this.listen(e, i, r) : qr(i) ? n[i] = this.listen(e, i, void 0) : i.charCodeAt(0) === 36 && (n[i] = async (...r) => (await t?.(), this.sendMessage(e, i, r)))), n[i]) });
		}
		_handleMessage(e) {
			switch (e.type) {
				case 1: return this._handleReplyMessage(e);
				case 0: return this._handleRequestMessage(e);
				case 2: return this._handleSubscribeEventMessage(e);
				case 3: return this._handleEventMessage(e);
				case 4: return this._handleUnsubscribeEventMessage(e);
			}
		}
		_handleReplyMessage(e) {
			if (!this._pendingReplies[e.seq]) {
				console.warn("Got reply to unknown seq");
				return;
			}
			const t = this._pendingReplies[e.seq];
			if (delete this._pendingReplies[e.seq], e.err) {
				let n = e.err;
				if (e.err.$isError) {
					const i = /* @__PURE__ */ new Error();
					i.name = e.err.name, i.message = e.err.message, i.stack = e.err.stack, n = i;
				}
				t.reject(n);
				return;
			}
			t.resolve(e.res);
		}
		_handleRequestMessage(e) {
			const t = e.req;
			this._handler.handleMessage(e.channel, e.method, e.args).then((n) => {
				this._send(new Wr(this._workerId, t, n, void 0));
			}, (n) => {
				n.detail instanceof Error && (n.detail = ei(n.detail)), this._send(new Wr(this._workerId, t, void 0, ei(n)));
			});
		}
		_handleSubscribeEventMessage(e) {
			const t = e.req, n = this._handler.handleEvent(e.channel, e.eventName, e.arg)((i) => {
				this._send(new th(this._workerId, t, i));
			});
			this._pendingEvents.set(t, n);
		}
		_handleEventMessage(e) {
			const t = this._pendingEmitters.get(e.req);
			if (t === void 0) {
				console.warn("Got event for unknown req");
				return;
			}
			t.fire(e.event);
		}
		_handleUnsubscribeEventMessage(e) {
			const t = this._pendingEvents.get(e.req);
			if (t === void 0) {
				console.warn("Got unsubscribe for unknown req");
				return;
			}
			t.dispose(), this._pendingEvents.delete(e.req);
		}
		_send(e) {
			const t = [];
			if (e.type === 0) for (let n = 0; n < e.args.length; n++) {
				const i = e.args[n];
				i instanceof ArrayBuffer && t.push(i);
			}
			else e.type === 1 && e.res instanceof ArrayBuffer && t.push(e.res);
			this._handler.sendMessage(e, t);
		}
	};
	function qr(e) {
		return e[0] === "o" && e[1] === "n" && Pr(e.charCodeAt(2));
	}
	function Or(e) {
		return /^onDynamic/.test(e) && Pr(e.charCodeAt(9));
	}
	var rh = class {
		constructor(e, t) {
			this._localChannels = /* @__PURE__ */ new Map(), this._remoteChannels = /* @__PURE__ */ new Map(), this._protocol = new ih({
				sendMessage: (n, i) => {
					e(n, i);
				},
				handleMessage: (n, i, r) => this._handleMessage(n, i, r),
				handleEvent: (n, i, r) => this._handleEvent(n, i, r)
			}), this.requestHandler = t(this);
		}
		onmessage(e) {
			this._protocol.handleMessage(e);
		}
		_handleMessage(e, t, n) {
			if (e === fi && t === Zc) return this.initialize(n[0]);
			const i = e === fi ? this.requestHandler : this._localChannels.get(e);
			if (!i) return Promise.reject(/* @__PURE__ */ new Error(`Missing channel ${e} on worker thread`));
			const r = i[t];
			if (typeof r != "function") return Promise.reject(/* @__PURE__ */ new Error(`Missing method ${t} on worker thread channel ${e}`));
			try {
				return Promise.resolve(r.apply(i, n));
			} catch (s) {
				return Promise.reject(s);
			}
		}
		_handleEvent(e, t, n) {
			const i = e === fi ? this.requestHandler : this._localChannels.get(e);
			if (!i) throw new Error(`Missing channel ${e} on worker thread`);
			if (Or(t)) {
				const r = i[t];
				if (typeof r != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
				const s = r.call(i, n);
				if (typeof s != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
				return s;
			}
			if (qr(t)) {
				const r = i[t];
				if (typeof r != "function") throw new Error(`Missing event ${t} on request handler.`);
				return r;
			}
			throw new Error(`Malformed event name ${t}`);
		}
		getChannel(e) {
			let t = this._remoteChannels.get(e);
			return t === void 0 && (t = this._protocol.createProxyToRemoteChannel(e), this._remoteChannels.set(e, t)), t;
		}
		async initialize(e) {
			this._protocol.setWorkerId(e);
		}
	};
	let Fr = !1;
	function sh(e) {
		if (Fr) throw new Error("WebWorker already initialized!");
		Fr = !0;
		const t = new rh((n) => globalThis.postMessage(n), (n) => e(n));
		return globalThis.onmessage = (n) => {
			t.onmessage(n.data);
		}, t;
	}
	var Ve = class {
		constructor(e, t, n, i) {
			this.originalStart = e, this.originalLength = t, this.modifiedStart = n, this.modifiedLength = i;
		}
		getOriginalEnd() {
			return this.originalStart + this.originalLength;
		}
		getModifiedEnd() {
			return this.modifiedStart + this.modifiedLength;
		}
	};
	const Br = typeof Buffer < "u";
	new li(() => /* @__PURE__ */ new Uint8Array(256));
	let pi;
	var ah = class Jl {
		static wrap(t) {
			return Br && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength)), new Jl(t);
		}
		constructor(t) {
			this.buffer = t, this.byteLength = this.buffer.byteLength;
		}
		toString() {
			return Br ? this.buffer.toString() : (pi || (pi = new TextDecoder(void 0, { ignoreBOM: !0 })), pi.decode(this.buffer));
		}
	};
	const Vr = "0123456789abcdef";
	function oh({ buffer: e }) {
		const t = e.toHex;
		if (typeof t == "function") return t.call(e);
		let n = "";
		for (let i = 0; i < e.length; i++) {
			const r = e[i];
			n += Vr[r >>> 4], n += Vr[r & 15];
		}
		return n;
	}
	function $r(e, t) {
		return (t << 5) - t + e | 0;
	}
	function lh(e, t) {
		t = $r(149417, t);
		for (let n = 0, i = e.length; n < i; n++) t = $r(e.charCodeAt(n), t);
		return t;
	}
	function gi(e, t, n = 32) {
		const i = n - t, r = ~((1 << i) - 1);
		return (e << t | (r & e) >>> i) >>> 0;
	}
	function Ot(e, t = 32) {
		return e instanceof ArrayBuffer ? oh(ah.wrap(new Uint8Array(e))) : (e >>> 0).toString(16).padStart(t / 4, "0");
	}
	(class Yl {
		static {
			this._bigBlock32 = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(320));
		}
		constructor() {
			this._h0 = 0x67452301, this._h1 = 0xefcdab89, this._h2 = 0x98badcfe, this._h3 = 271733878, this._h4 = 0xc3d2e1f0, this._buff = /* @__PURE__ */ new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
		}
		update(t) {
			const n = t.length;
			if (n === 0) return;
			const i = this._buff;
			let r = this._buffLen, s = this._leftoverHighSurrogate, a, o;
			for (s !== 0 ? (a = s, o = -1, s = 0) : (a = t.charCodeAt(0), o = 0);;) {
				let l = a;
				if (De(a)) if (o + 1 < n) {
					const c = t.charCodeAt(o + 1);
					ut(c) ? (o++, l = ui(a, c)) : l = 65533;
				} else {
					s = a;
					break;
				}
				else ut(a) && (l = 65533);
				if (r = this._push(i, r, l), o++, o < n) a = t.charCodeAt(o);
				else break;
			}
			this._buffLen = r, this._leftoverHighSurrogate = s;
		}
		_push(t, n, i) {
			return i < 128 ? t[n++] = i : i < 2048 ? (t[n++] = 192 | (i & 1984) >>> 6, t[n++] = 128 | (i & 63) >>> 0) : i < 65536 ? (t[n++] = 224 | (i & 61440) >>> 12, t[n++] = 128 | (i & 4032) >>> 6, t[n++] = 128 | (i & 63) >>> 0) : (t[n++] = 240 | (i & 1835008) >>> 18, t[n++] = 128 | (i & 258048) >>> 12, t[n++] = 128 | (i & 4032) >>> 6, t[n++] = 128 | (i & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), n;
		}
		digest() {
			return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), Ot(this._h0) + Ot(this._h1) + Ot(this._h2) + Ot(this._h3) + Ot(this._h4);
		}
		_wrapUp() {
			this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
			const t = 8 * this._totalLen;
			this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
		}
		_step() {
			const t = Yl._bigBlock32, n = this._buffDV;
			for (let d = 0; d < 64; d += 4) t.setUint32(d, n.getUint32(d, !1), !1);
			for (let d = 64; d < 320; d += 4) t.setUint32(d, gi(t.getUint32(d - 12, !1) ^ t.getUint32(d - 32, !1) ^ t.getUint32(d - 56, !1) ^ t.getUint32(d - 64, !1), 1), !1);
			let i = this._h0, r = this._h1, s = this._h2, a = this._h3, o = this._h4, l, c, u;
			for (let d = 0; d < 80; d++) d < 20 ? (l = r & s | ~r & a, c = 0x5a827999) : d < 40 ? (l = r ^ s ^ a, c = 0x6ed9eba1) : d < 60 ? (l = r & s | r & a | s & a, c = 0x8f1bbcdc) : (l = r ^ s ^ a, c = 0xca62c1d6), u = gi(i, 5) + l + o + c + t.getUint32(d * 4, !1) & 0xffffffff, o = a, a = s, s = gi(r, 30), r = i, i = u;
			this._h0 = this._h0 + i & 0xffffffff, this._h1 = this._h1 + r & 0xffffffff, this._h2 = this._h2 + s & 0xffffffff, this._h3 = this._h3 + a & 0xffffffff, this._h4 = this._h4 + o & 0xffffffff;
		}
	});
	var jr = class {
		constructor(e) {
			this.source = e;
		}
		getElements() {
			const e = this.source, t = new Int32Array(e.length);
			for (let n = 0, i = e.length; n < i; n++) t[n] = e.charCodeAt(n);
			return t;
		}
	}, Gr = class {
		constructor(e) {
			let t = 0;
			for (let i = 0; i < e.length;) {
				const r = e.charCodeAt(i);
				i += De(r) && i + 1 < e.length && ut(e.charCodeAt(i + 1)) ? 2 : 1, t++;
			}
			this.elements = new Int32Array(t), this.offsets = new Int32Array(t + 1);
			let n = 0;
			for (let i = 0; i < e.length; n++) {
				this.offsets[n] = i;
				const r = e.charCodeAt(i);
				if (De(r) && i + 1 < e.length) {
					const s = e.charCodeAt(i + 1);
					if (ut(s)) {
						this.elements[n] = ui(r, s), i += 2;
						continue;
					}
				}
				this.elements[n] = r, i++;
			}
			this.offsets[t] = e.length;
		}
		getElements() {
			return this.elements;
		}
		getOffset(e) {
			return this.offsets[e];
		}
	};
	function ch(e, t, n) {
		if (!Xr(e) && !Xr(t)) return new bi(new jr(e), new jr(t)).ComputeDiff(n).changes;
		const i = new Gr(e), r = new Gr(t);
		return new bi(i, r).ComputeDiff(n).changes.map((s) => {
			const a = i.getOffset(s.originalStart), o = i.getOffset(s.originalStart + s.originalLength), l = r.getOffset(s.modifiedStart), c = r.getOffset(s.modifiedStart + s.modifiedLength);
			return {
				originalStart: a,
				originalLength: o - a,
				modifiedStart: l,
				modifiedLength: c - l
			};
		});
	}
	function Xr(e) {
		for (let t = 0; t + 1 < e.length; t++) if (De(e.charCodeAt(t)) && ut(e.charCodeAt(t + 1))) return !0;
		return !1;
	}
	var dt = class {
		static Assert(e, t) {
			if (!e) throw new Error(t);
		}
	}, mt = class {
		static Copy(e, t, n, i, r) {
			for (let s = 0; s < r; s++) n[i + s] = e[t + s];
		}
		static Copy2(e, t, n, i, r) {
			for (let s = 0; s < r; s++) n[i + s] = e[t + s];
		}
	}, Jr = class {
		constructor() {
			this.m_changes = [], this.m_originalStart = 0x40000000, this.m_modifiedStart = 0x40000000, this.m_originalCount = 0, this.m_modifiedCount = 0;
		}
		MarkNextChange() {
			(this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new Ve(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 0x40000000, this.m_modifiedStart = 0x40000000;
		}
		AddOriginalElement(e, t) {
			this.m_originalStart = Math.min(this.m_originalStart, e), this.m_modifiedStart = Math.min(this.m_modifiedStart, t), this.m_originalCount++;
		}
		AddModifiedElement(e, t) {
			this.m_originalStart = Math.min(this.m_originalStart, e), this.m_modifiedStart = Math.min(this.m_modifiedStart, t), this.m_modifiedCount++;
		}
		getChanges() {
			return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes;
		}
		getReverseChanges() {
			return (this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.MarkNextChange(), this.m_changes.reverse(), this.m_changes;
		}
	}, bi = class It {
		constructor(t, n, i = null) {
			this.ContinueProcessingPredicate = i, this._originalSequence = t, this._modifiedSequence = n;
			const [r, s, a] = It._getElements(t), [o, l, c] = It._getElements(n);
			this._hasStrings = a && c, this._originalStringElements = r, this._originalElementsOrHash = s, this._modifiedStringElements = o, this._modifiedElementsOrHash = l, this.m_forwardHistory = [], this.m_reverseHistory = [];
		}
		static _isStringArray(t) {
			return t.length > 0 && typeof t[0] == "string";
		}
		static _getElements(t) {
			const n = t.getElements();
			if (It._isStringArray(n)) {
				const i = new Int32Array(n.length);
				for (let r = 0, s = n.length; r < s; r++) i[r] = lh(n[r], 0);
				return [
					n,
					i,
					!0
				];
			}
			return n instanceof Int32Array ? [
				[],
				n,
				!1
			] : [
				[],
				new Int32Array(n),
				!1
			];
		}
		ElementsAreEqual(t, n) {
			return this._originalElementsOrHash[t] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._modifiedStringElements[n] : !0;
		}
		ElementsAreStrictEqual(t, n) {
			return this.ElementsAreEqual(t, n) ? It._getStrictElement(this._originalSequence, t) === It._getStrictElement(this._modifiedSequence, n) : !1;
		}
		static _getStrictElement(t, n) {
			return typeof t.getStrictElement == "function" ? t.getStrictElement(n) : null;
		}
		OriginalElementsAreEqual(t, n) {
			return this._originalElementsOrHash[t] !== this._originalElementsOrHash[n] ? !1 : this._hasStrings ? this._originalStringElements[t] === this._originalStringElements[n] : !0;
		}
		ModifiedElementsAreEqual(t, n) {
			return this._modifiedElementsOrHash[t] !== this._modifiedElementsOrHash[n] ? !1 : this._hasStrings ? this._modifiedStringElements[t] === this._modifiedStringElements[n] : !0;
		}
		ComputeDiff(t) {
			return this._ComputeDiff(0, this._originalElementsOrHash.length - 1, 0, this._modifiedElementsOrHash.length - 1, t);
		}
		_ComputeDiff(t, n, i, r, s) {
			const a = [!1];
			let o = this.ComputeDiffRecursive(t, n, i, r, a);
			return s && (o = this.PrettifyChanges(o)), {
				quitEarly: a[0],
				changes: o
			};
		}
		ComputeDiffRecursive(t, n, i, r, s) {
			for (s[0] = !1; t <= n && i <= r && this.ElementsAreEqual(t, i);) t++, i++;
			for (; n >= t && r >= i && this.ElementsAreEqual(n, r);) n--, r--;
			if (t > n || i > r) {
				let d;
				return i <= r ? (dt.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), d = [new Ve(t, 0, i, r - i + 1)]) : t <= n ? (dt.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), d = [new Ve(t, n - t + 1, i, 0)]) : (dt.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), dt.Assert(i === r + 1, "modifiedStart should only be one more than modifiedEnd"), d = []), d;
			}
			const a = [0], o = [0], l = this.ComputeRecursionPoint(t, n, i, r, a, o, s), c = a[0], u = o[0];
			if (l !== null) return l;
			if (!s[0]) {
				const d = this.ComputeDiffRecursive(t, c, i, u, s);
				let m = [];
				return s[0] ? m = [new Ve(c + 1, n - (c + 1) + 1, u + 1, r - (u + 1) + 1)] : m = this.ComputeDiffRecursive(c + 1, n, u + 1, r, s), this.ConcatenateChanges(d, m);
			}
			return [new Ve(t, n - t + 1, i, r - i + 1)];
		}
		WALKTRACE(t, n, i, r, s, a, o, l, c, u, d, m, f, p, b, y, _, T) {
			let L = null, z = null, H = new Jr(), w = n, g = i, v = f[0] - y[0] - r, E = -0x40000000, C = this.m_forwardHistory.length - 1;
			do {
				const k = v + t;
				k === w || k < g && c[k - 1] < c[k + 1] ? (d = c[k + 1], p = d - v - r, d < E && H.MarkNextChange(), E = d, H.AddModifiedElement(d + 1, p), v = k + 1 - t) : (d = c[k - 1] + 1, p = d - v - r, d < E && H.MarkNextChange(), E = d - 1, H.AddOriginalElement(d, p + 1), v = k - 1 - t), C >= 0 && (c = this.m_forwardHistory[C], t = c[0], w = 1, g = c.length - 1);
			} while (--C >= -1);
			if (L = H.getReverseChanges(), T[0]) {
				let k = f[0] + 1, N = y[0] + 1;
				if (L !== null && L.length > 0) {
					const R = L[L.length - 1];
					k = Math.max(k, R.getOriginalEnd()), N = Math.max(N, R.getModifiedEnd());
				}
				z = [new Ve(k, m - k + 1, N, b - N + 1)];
			} else {
				H = new Jr(), w = a, g = o, v = f[0] - y[0] - l, E = 0x40000000, C = _ ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
				do {
					const k = v + s;
					k === w || k < g && u[k - 1] >= u[k + 1] ? (d = u[k + 1] - 1, p = d - v - l, d > E && H.MarkNextChange(), E = d + 1, H.AddOriginalElement(d + 1, p + 1), v = k + 1 - s) : (d = u[k - 1], p = d - v - l, d > E && H.MarkNextChange(), E = d, H.AddModifiedElement(d + 1, p + 1), v = k - 1 - s), C >= 0 && (u = this.m_reverseHistory[C], s = u[0], w = 1, g = u.length - 1);
				} while (--C >= -1);
				z = H.getChanges();
			}
			return this.ConcatenateChanges(L, z);
		}
		ComputeRecursionPoint(t, n, i, r, s, a, o) {
			let l = 0, c = 0, u = 0, d = 0, m = 0, f = 0;
			t--, i--, s[0] = 0, a[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
			const p = n - t + (r - i), b = p + 1, y = new Int32Array(b), _ = new Int32Array(b), T = r - i, L = n - t, z = t - i, H = n - r, w = (L - T) % 2 === 0;
			y[T] = t, _[L] = n, o[0] = !1;
			for (let g = 1; g <= p / 2 + 1; g++) {
				let v = 0, E = 0;
				u = this.ClipDiagonalBound(T - g, g, T, b), d = this.ClipDiagonalBound(T + g, g, T, b);
				for (let k = u; k <= d; k += 2) {
					k === u || k < d && y[k - 1] < y[k + 1] ? l = y[k + 1] : l = y[k - 1] + 1, c = l - (k - T) - z;
					const N = l;
					for (; l < n && c < r && this.ElementsAreEqual(l + 1, c + 1);) l++, c++;
					if (y[k] = l, l + c > v + E && (v = l, E = c), !w && Math.abs(k - L) <= g - 1 && l >= _[k]) return s[0] = l, a[0] = c, N <= _[k] && g <= 1448 ? this.WALKTRACE(T, u, d, z, L, m, f, H, y, _, l, n, s, c, r, a, w, o) : null;
				}
				const C = (v - t + (E - i) - g) / 2;
				if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(v, C)) return o[0] = !0, s[0] = v, a[0] = E, C > 0 && g <= 1448 ? this.WALKTRACE(T, u, d, z, L, m, f, H, y, _, l, n, s, c, r, a, w, o) : (t++, i++, [new Ve(t, n - t + 1, i, r - i + 1)]);
				m = this.ClipDiagonalBound(L - g, g, L, b), f = this.ClipDiagonalBound(L + g, g, L, b);
				for (let k = m; k <= f; k += 2) {
					k === m || k < f && _[k - 1] >= _[k + 1] ? l = _[k + 1] - 1 : l = _[k - 1], c = l - (k - L) - H;
					const N = l;
					for (; l > t && c > i && this.ElementsAreEqual(l, c);) l--, c--;
					if (_[k] = l, w && Math.abs(k - T) <= g && l <= y[k]) return s[0] = l, a[0] = c, N >= y[k] && g <= 1448 ? this.WALKTRACE(T, u, d, z, L, m, f, H, y, _, l, n, s, c, r, a, w, o) : null;
				}
				if (g <= 1447) {
					let k = new Int32Array(d - u + 2);
					k[0] = T - u + 1, mt.Copy2(y, u, k, 1, d - u + 1), this.m_forwardHistory.push(k), k = new Int32Array(f - m + 2), k[0] = L - m + 1, mt.Copy2(_, m, k, 1, f - m + 1), this.m_reverseHistory.push(k);
				}
			}
			return this.WALKTRACE(T, u, d, z, L, m, f, H, y, _, l, n, s, c, r, a, w, o);
		}
		PrettifyChanges(t) {
			for (let n = 0; n < t.length; n++) {
				const i = t[n], r = n < t.length - 1 ? t[n + 1].originalStart : this._originalElementsOrHash.length, s = n < t.length - 1 ? t[n + 1].modifiedStart : this._modifiedElementsOrHash.length, a = i.originalLength > 0, o = i.modifiedLength > 0;
				for (; i.originalStart + i.originalLength < r && i.modifiedStart + i.modifiedLength < s && (!a || this.OriginalElementsAreEqual(i.originalStart, i.originalStart + i.originalLength)) && (!o || this.ModifiedElementsAreEqual(i.modifiedStart, i.modifiedStart + i.modifiedLength));) {
					const c = this.ElementsAreStrictEqual(i.originalStart, i.modifiedStart);
					if (this.ElementsAreStrictEqual(i.originalStart + i.originalLength, i.modifiedStart + i.modifiedLength) && !c) break;
					i.originalStart++, i.modifiedStart++;
				}
				const l = [null];
				if (n < t.length - 1 && this.ChangesOverlap(t[n], t[n + 1], l)) {
					t[n] = l[0], t.splice(n + 1, 1), n--;
					continue;
				}
			}
			for (let n = t.length - 1; n >= 0; n--) {
				const i = t[n];
				let r = 0, s = 0;
				if (n > 0) {
					const d = t[n - 1];
					r = d.originalStart + d.originalLength, s = d.modifiedStart + d.modifiedLength;
				}
				const a = i.originalLength > 0, o = i.modifiedLength > 0;
				let l = 0, c = this._boundaryScore(i.originalStart, i.originalLength, i.modifiedStart, i.modifiedLength);
				for (let d = 1;; d++) {
					const m = i.originalStart - d, f = i.modifiedStart - d;
					if (m < r || f < s || a && !this.OriginalElementsAreEqual(m, m + i.originalLength) || o && !this.ModifiedElementsAreEqual(f, f + i.modifiedLength)) break;
					const p = (m === r && f === s ? 5 : 0) + this._boundaryScore(m, i.originalLength, f, i.modifiedLength);
					p > c && (c = p, l = d);
				}
				i.originalStart -= l, i.modifiedStart -= l;
				const u = [null];
				if (n > 0 && this.ChangesOverlap(t[n - 1], t[n], u)) {
					t[n - 1] = u[0], t.splice(n, 1), n++;
					continue;
				}
			}
			if (this._hasStrings) for (let n = 1, i = t.length; n < i; n++) {
				const r = t[n - 1], s = t[n], a = s.originalStart - r.originalStart - r.originalLength, o = r.originalStart, l = s.originalStart + s.originalLength, c = l - o, u = r.modifiedStart, d = s.modifiedStart + s.modifiedLength, m = d - u;
				if (a < 5 && c < 20 && m < 20) {
					const f = this._findBetterContiguousSequence(o, c, u, m, a);
					if (f) {
						const [p, b] = f;
						(p !== r.originalStart + r.originalLength || b !== r.modifiedStart + r.modifiedLength) && (r.originalLength = p - r.originalStart, r.modifiedLength = b - r.modifiedStart, s.originalStart = p + a, s.modifiedStart = b + a, s.originalLength = l - s.originalStart, s.modifiedLength = d - s.modifiedStart);
					}
				}
			}
			return t;
		}
		_findBetterContiguousSequence(t, n, i, r, s) {
			if (n < s || r < s) return null;
			const a = t + n - s + 1, o = i + r - s + 1;
			let l = 0, c = 0, u = 0;
			for (let d = t; d < a; d++) for (let m = i; m < o; m++) {
				const f = this._contiguousSequenceScore(d, m, s);
				f > 0 && f > l && (l = f, c = d, u = m);
			}
			return l > 0 ? [c, u] : null;
		}
		_contiguousSequenceScore(t, n, i) {
			let r = 0;
			for (let s = 0; s < i; s++) {
				if (!this.ElementsAreEqual(t + s, n + s)) return 0;
				r += this._originalStringElements[t + s].length;
			}
			return r;
		}
		_OriginalIsBoundary(t) {
			return t <= 0 || t >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[t]);
		}
		_OriginalRegionIsBoundary(t, n) {
			if (this._OriginalIsBoundary(t) || this._OriginalIsBoundary(t - 1)) return !0;
			if (n > 0) {
				const i = t + n;
				if (this._OriginalIsBoundary(i - 1) || this._OriginalIsBoundary(i)) return !0;
			}
			return !1;
		}
		_ModifiedIsBoundary(t) {
			return t <= 0 || t >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[t]);
		}
		_ModifiedRegionIsBoundary(t, n) {
			if (this._ModifiedIsBoundary(t) || this._ModifiedIsBoundary(t - 1)) return !0;
			if (n > 0) {
				const i = t + n;
				if (this._ModifiedIsBoundary(i - 1) || this._ModifiedIsBoundary(i)) return !0;
			}
			return !1;
		}
		_boundaryScore(t, n, i, r) {
			return (this._OriginalRegionIsBoundary(t, n) ? 1 : 0) + (this._ModifiedRegionIsBoundary(i, r) ? 1 : 0);
		}
		ConcatenateChanges(t, n) {
			const i = [];
			if (t.length === 0 || n.length === 0) return n.length > 0 ? n : t;
			if (this.ChangesOverlap(t[t.length - 1], n[0], i)) {
				const r = new Array(t.length + n.length - 1);
				return mt.Copy(t, 0, r, 0, t.length - 1), r[t.length - 1] = i[0], mt.Copy(n, 1, r, t.length, n.length - 1), r;
			} else {
				const r = new Array(t.length + n.length);
				return mt.Copy(t, 0, r, 0, t.length), mt.Copy(n, 0, r, t.length, n.length), r;
			}
		}
		ChangesOverlap(t, n, i) {
			if (dt.Assert(t.originalStart <= n.originalStart, "Left change is not less than or equal to right change"), dt.Assert(t.modifiedStart <= n.modifiedStart, "Left change is not less than or equal to right change"), t.originalStart + t.originalLength >= n.originalStart || t.modifiedStart + t.modifiedLength >= n.modifiedStart) {
				const r = t.originalStart;
				let s = t.originalLength;
				const a = t.modifiedStart;
				let o = t.modifiedLength;
				return t.originalStart + t.originalLength >= n.originalStart && (s = n.originalStart + n.originalLength - t.originalStart), t.modifiedStart + t.modifiedLength >= n.modifiedStart && (o = n.modifiedStart + n.modifiedLength - t.modifiedStart), i[0] = new Ve(r, s, a, o), !0;
			} else return i[0] = null, !1;
		}
		ClipDiagonalBound(t, n, i, r) {
			if (t >= 0 && t < r) return t;
			const s = i, a = r - i - 1, o = n % 2 === 0;
			return t < 0 ? o === (s % 2 === 0) ? 0 : 1 : o === (a % 2 === 0) ? r - 1 : r - 2;
		}
	}, J = class rt {
		constructor(t, n) {
			this.lineNumber = t, this.column = n;
		}
		with(t = this.lineNumber, n = this.column) {
			return t === this.lineNumber && n === this.column ? this : new rt(t, n);
		}
		delta(t = 0, n = 0) {
			return this.with(Math.max(1, this.lineNumber + t), Math.max(1, this.column + n));
		}
		equals(t) {
			return rt.equals(this, t);
		}
		static equals(t, n) {
			return !t && !n ? !0 : !!t && !!n && t.lineNumber === n.lineNumber && t.column === n.column;
		}
		isBefore(t) {
			return rt.isBefore(this, t);
		}
		static isBefore(t, n) {
			return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column < n.column;
		}
		isBeforeOrEqual(t) {
			return rt.isBeforeOrEqual(this, t);
		}
		static isBeforeOrEqual(t, n) {
			return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column <= n.column;
		}
		static compare(t, n) {
			const i = t.lineNumber | 0, r = n.lineNumber | 0;
			return i === r ? (t.column | 0) - (n.column | 0) : i - r;
		}
		clone() {
			return new rt(this.lineNumber, this.column);
		}
		toString() {
			return "(" + this.lineNumber + "," + this.column + ")";
		}
		static lift(t) {
			return new rt(t.lineNumber, t.column);
		}
		static isIPosition(t) {
			return !!t && typeof t.lineNumber == "number" && typeof t.column == "number";
		}
		toJSON() {
			return {
				lineNumber: this.lineNumber,
				column: this.column
			};
		}
	}, V = class re {
		constructor(t, n, i, r) {
			t > i || t === i && n > r ? (this.startLineNumber = i, this.startColumn = r, this.endLineNumber = t, this.endColumn = n) : (this.startLineNumber = t, this.startColumn = n, this.endLineNumber = i, this.endColumn = r);
		}
		isEmpty() {
			return re.isEmpty(this);
		}
		static isEmpty(t) {
			return t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn;
		}
		containsPosition(t) {
			return re.containsPosition(this, t);
		}
		static containsPosition(t, n) {
			return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column < t.startColumn || n.lineNumber === t.endLineNumber && n.column > t.endColumn);
		}
		static strictContainsPosition(t, n) {
			return !(n.lineNumber < t.startLineNumber || n.lineNumber > t.endLineNumber || n.lineNumber === t.startLineNumber && n.column <= t.startColumn || n.lineNumber === t.endLineNumber && n.column >= t.endColumn);
		}
		containsRange(t) {
			return re.containsRange(this, t);
		}
		static containsRange(t, n) {
			return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn < t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn > t.endColumn);
		}
		strictContainsRange(t) {
			return re.strictContainsRange(this, t);
		}
		static strictContainsRange(t, n) {
			return !(n.startLineNumber < t.startLineNumber || n.endLineNumber < t.startLineNumber || n.startLineNumber > t.endLineNumber || n.endLineNumber > t.endLineNumber || n.startLineNumber === t.startLineNumber && n.startColumn <= t.startColumn || n.endLineNumber === t.endLineNumber && n.endColumn >= t.endColumn);
		}
		plusRange(t) {
			return re.plusRange(this, t);
		}
		static plusRange(t, n) {
			let i, r, s, a;
			return n.startLineNumber < t.startLineNumber ? (i = n.startLineNumber, r = n.startColumn) : n.startLineNumber === t.startLineNumber ? (i = n.startLineNumber, r = Math.min(n.startColumn, t.startColumn)) : (i = t.startLineNumber, r = t.startColumn), n.endLineNumber > t.endLineNumber ? (s = n.endLineNumber, a = n.endColumn) : n.endLineNumber === t.endLineNumber ? (s = n.endLineNumber, a = Math.max(n.endColumn, t.endColumn)) : (s = t.endLineNumber, a = t.endColumn), new re(i, r, s, a);
		}
		intersectRanges(t) {
			return re.intersectRanges(this, t);
		}
		static intersectRanges(t, n) {
			let i = t.startLineNumber, r = t.startColumn, s = t.endLineNumber, a = t.endColumn;
			const o = n.startLineNumber, l = n.startColumn, c = n.endLineNumber, u = n.endColumn;
			return i < o ? (i = o, r = l) : i === o && (r = Math.max(r, l)), s > c ? (s = c, a = u) : s === c && (a = Math.min(a, u)), i > s || i === s && r > a ? null : new re(i, r, s, a);
		}
		equalsRange(t) {
			return re.equalsRange(this, t);
		}
		static equalsRange(t, n) {
			return !t && !n ? !0 : !!t && !!n && t.startLineNumber === n.startLineNumber && t.startColumn === n.startColumn && t.endLineNumber === n.endLineNumber && t.endColumn === n.endColumn;
		}
		getEndPosition() {
			return re.getEndPosition(this);
		}
		static getEndPosition(t) {
			return new J(t.endLineNumber, t.endColumn);
		}
		getStartPosition() {
			return re.getStartPosition(this);
		}
		static getStartPosition(t) {
			return new J(t.startLineNumber, t.startColumn);
		}
		toString() {
			return "[" + this.startLineNumber + "," + this.startColumn + " -> " + this.endLineNumber + "," + this.endColumn + "]";
		}
		setEndPosition(t, n) {
			return new re(this.startLineNumber, this.startColumn, t, n);
		}
		setStartPosition(t, n) {
			return new re(t, n, this.endLineNumber, this.endColumn);
		}
		collapseToStart() {
			return re.collapseToStart(this);
		}
		static collapseToStart(t) {
			return new re(t.startLineNumber, t.startColumn, t.startLineNumber, t.startColumn);
		}
		collapseToEnd() {
			return re.collapseToEnd(this);
		}
		static collapseToEnd(t) {
			return new re(t.endLineNumber, t.endColumn, t.endLineNumber, t.endColumn);
		}
		delta(t) {
			return new re(this.startLineNumber + t, this.startColumn, this.endLineNumber + t, this.endColumn);
		}
		isSingleLine() {
			return this.startLineNumber === this.endLineNumber;
		}
		static fromPositions(t, n = t) {
			return new re(t.lineNumber, t.column, n.lineNumber, n.column);
		}
		static lift(t) {
			return t ? new re(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : null;
		}
		static isIRange(t) {
			return !!t && typeof t.startLineNumber == "number" && typeof t.startColumn == "number" && typeof t.endLineNumber == "number" && typeof t.endColumn == "number";
		}
		static areIntersectingOrTouching(t, n) {
			return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn);
		}
		static areIntersecting(t, n) {
			return !(t.endLineNumber < n.startLineNumber || t.endLineNumber === n.startLineNumber && t.endColumn <= n.startColumn || n.endLineNumber < t.startLineNumber || n.endLineNumber === t.startLineNumber && n.endColumn <= t.startColumn);
		}
		static areOnlyIntersecting(t, n) {
			return !(t.endLineNumber < n.startLineNumber - 1 || t.endLineNumber === n.startLineNumber && t.endColumn < n.startColumn - 1 || n.endLineNumber < t.startLineNumber - 1 || n.endLineNumber === t.startLineNumber && n.endColumn < t.startColumn - 1);
		}
		static compareRangesUsingStarts(t, n) {
			if (t && n) {
				const i = t.startLineNumber | 0, r = n.startLineNumber | 0;
				if (i === r) {
					const s = t.startColumn | 0, a = n.startColumn | 0;
					if (s === a) {
						const o = t.endLineNumber | 0, l = n.endLineNumber | 0;
						return o === l ? (t.endColumn | 0) - (n.endColumn | 0) : o - l;
					}
					return s - a;
				}
				return i - r;
			}
			return (t ? 1 : 0) - (n ? 1 : 0);
		}
		static compareRangesUsingEnds(t, n) {
			return t.endLineNumber === n.endLineNumber ? t.endColumn === n.endColumn ? t.startLineNumber === n.startLineNumber ? t.startColumn - n.startColumn : t.startLineNumber - n.startLineNumber : t.endColumn - n.endColumn : t.endLineNumber - n.endLineNumber;
		}
		static spansMultipleLines(t) {
			return t.endLineNumber > t.startLineNumber;
		}
		toJSON() {
			return this;
		}
	};
	function Yr(e) {
		return e < 0 ? 0 : e > 255 ? 255 : e | 0;
	}
	function ft(e) {
		return e < 0 ? 0 : e > 0xffffffff ? 0xffffffff : e | 0;
	}
	var hh = class Ql {
		constructor(t) {
			const n = Yr(t);
			this._defaultValue = n, this._asciiMap = Ql._createAsciiMap(n), this._map = /* @__PURE__ */ new Map();
		}
		static _createAsciiMap(t) {
			const n = /* @__PURE__ */ new Uint8Array(256);
			return n.fill(t), n;
		}
		set(t, n) {
			const i = Yr(n);
			t >= 0 && t < 256 ? this._asciiMap[t] = i : this._map.set(t, i);
		}
		get(t) {
			return t >= 0 && t < 256 ? this._asciiMap[t] : this._map.get(t) || this._defaultValue;
		}
		clear() {
			this._asciiMap.fill(this._defaultValue), this._map.clear();
		}
	}, uh = class {
		constructor(e, t, n) {
			const i = new Uint8Array(e * t);
			for (let r = 0, s = e * t; r < s; r++) i[r] = n;
			this._data = i, this.rows = e, this.cols = t;
		}
		get(e, t) {
			return this._data[e * this.cols + t];
		}
		set(e, t, n) {
			this._data[e * this.cols + t] = n;
		}
	}, dh = class {
		constructor(e) {
			let t = 0, n = 0;
			for (let r = 0, s = e.length; r < s; r++) {
				const [a, o, l] = e[r];
				o > t && (t = o), a > n && (n = a), l > n && (n = l);
			}
			t++, n++;
			const i = new uh(n, t, 0);
			for (let r = 0, s = e.length; r < s; r++) {
				const [a, o, l] = e[r];
				i.set(a, o, l);
			}
			this._states = i, this._maxCharCode = t;
		}
		nextState(e, t) {
			return t < 0 || t >= this._maxCharCode ? 0 : this._states.get(e, t);
		}
	};
	let wi = null;
	function mh() {
		return wi === null && (wi = new dh([
			[
				1,
				104,
				2
			],
			[
				1,
				72,
				2
			],
			[
				1,
				102,
				6
			],
			[
				1,
				70,
				6
			],
			[
				2,
				116,
				3
			],
			[
				2,
				84,
				3
			],
			[
				3,
				116,
				4
			],
			[
				3,
				84,
				4
			],
			[
				4,
				112,
				5
			],
			[
				4,
				80,
				5
			],
			[
				5,
				115,
				9
			],
			[
				5,
				83,
				9
			],
			[
				5,
				58,
				10
			],
			[
				6,
				105,
				7
			],
			[
				6,
				73,
				7
			],
			[
				7,
				108,
				8
			],
			[
				7,
				76,
				8
			],
			[
				8,
				101,
				9
			],
			[
				8,
				69,
				9
			],
			[
				9,
				58,
				10
			],
			[
				10,
				47,
				11
			],
			[
				11,
				47,
				12
			]
		])), wi;
	}
	let Ft = null;
	function fh() {
		if (Ft === null) {
			Ft = new hh(0);
			const e = ` 	<>'"、。｡､，．：；‘〈「『〔（［｛｢｣｝］）〕』」〉’｀～…|`;
			for (let n = 0; n < 36; n++) Ft.set(e.charCodeAt(n), 1);
			const t = ".,;:";
			for (let n = 0; n < 4; n++) Ft.set(t.charCodeAt(n), 2);
		}
		return Ft;
	}
	var ph = class wr {
		static _createLink(t, n, i, r, s) {
			let a = s - 1;
			do {
				const o = n.charCodeAt(a);
				if (t.get(o) !== 2) break;
				a--;
			} while (a > r);
			if (r > 0) {
				const o = n.charCodeAt(r - 1), l = n.charCodeAt(a);
				(o === 40 && l === 41 || o === 91 && l === 93 || o === 123 && l === 125) && a--;
			}
			return {
				range: {
					startLineNumber: i,
					startColumn: r + 1,
					endLineNumber: i,
					endColumn: a + 2
				},
				url: n.substring(r, a + 1)
			};
		}
		static computeLinks(t, n = mh()) {
			const i = fh(), r = [];
			for (let s = 1, a = t.getLineCount(); s <= a; s++) {
				const o = t.getLineContent(s), l = o.length;
				let c = 0, u = 0, d = 0, m = 1, f = !1, p = !1, b = !1, y = !1;
				for (; c < l;) {
					let _ = !1;
					const T = o.charCodeAt(c);
					if (m === 13) {
						let L;
						switch (T) {
							case 40:
								f = !0, L = 0;
								break;
							case 41:
								L = f ? 0 : 1;
								break;
							case 91:
								b = !0, p = !0, L = 0;
								break;
							case 93:
								b = !1, L = p ? 0 : 1;
								break;
							case 123:
								y = !0, L = 0;
								break;
							case 125:
								L = y ? 0 : 1;
								break;
							case 39:
							case 34:
							case 96:
								d === T ? L = 1 : d === 39 || d === 34 || d === 96 ? L = 0 : L = 1;
								break;
							case 42:
								L = d === 42 ? 1 : 0;
								break;
							case 32:
								L = b ? 0 : 1;
								break;
							default: L = i.get(T);
						}
						L === 1 && (r.push(wr._createLink(i, o, s, u, c)), _ = !0);
					} else if (m === 12) {
						let L;
						T === 91 ? (p = !0, L = 0) : L = i.get(T), L === 1 ? _ = !0 : m = 13;
					} else m = n.nextState(m, T), m === 0 && (_ = !0);
					_ && (m = 1, f = !1, p = !1, y = !1, u = c + 1, d = T), c++;
				}
				m === 13 && r.push(wr._createLink(i, o, s, u, l));
			}
			return r;
		}
	};
	function gh(e) {
		return !e || typeof e.getLineCount != "function" || typeof e.getLineContent != "function" ? [] : ph.computeLinks(e);
	}
	var bh = class Zl {
		constructor() {
			this._defaultValueSet = [
				["true", "false"],
				["True", "False"],
				[
					"Private",
					"Public",
					"Friend",
					"ReadOnly",
					"Partial",
					"Protected",
					"WriteOnly"
				],
				[
					"public",
					"protected",
					"private"
				]
			];
		}
		static {
			this.INSTANCE = new Zl();
		}
		navigateValueSet(t, n, i, r, s) {
			if (t && n) {
				const a = this.doNavigateValueSet(n, s);
				if (a) return {
					range: t,
					value: a
				};
			}
			if (i && r) {
				const a = this.doNavigateValueSet(r, s);
				if (a) return {
					range: i,
					value: a
				};
			}
			return null;
		}
		doNavigateValueSet(t, n) {
			const i = this.numberReplace(t, n);
			return i !== null ? i : this.textReplace(t, n);
		}
		numberReplace(t, n) {
			const i = Math.pow(10, t.length - (t.lastIndexOf(".") + 1));
			let r = Number(t);
			const s = parseFloat(t);
			return !isNaN(r) && !isNaN(s) && r === s ? r === 0 && !n ? null : (r = Math.floor(r * i), r += n ? i : -i, String(r / i)) : null;
		}
		textReplace(t, n) {
			return this.valueSetsReplace(this._defaultValueSet, t, n);
		}
		valueSetsReplace(t, n, i) {
			let r = null;
			for (let s = 0, a = t.length; r === null && s < a; s++) r = this.valueSetReplace(t[s], n, i);
			return r;
		}
		valueSetReplace(t, n, i) {
			let r = t.indexOf(n);
			return r >= 0 ? (r += i ? 1 : -1, r < 0 ? r = t.length - 1 : r %= t.length, t[r]) : null;
		}
	};
	const Qr = Object.freeze(function(e, t) {
		const n = setTimeout(e.bind(t), 0);
		return { dispose() {
			clearTimeout(n);
		} };
	});
	var bn;
	(function(e) {
		function t(s) {
			return s === e.None || s === e.Cancelled || s instanceof Bt ? !0 : !s || typeof s != "object" ? !1 : typeof s.isCancellationRequested == "boolean" && typeof s.onCancellationRequested == "function";
		}
		e.isCancellationToken = t, e.None = Object.freeze({
			isCancellationRequested: !1,
			onCancellationRequested: qt.None
		}), e.Cancelled = Object.freeze({
			isCancellationRequested: !0,
			onCancellationRequested: Qr
		});
		function n(s) {
			if (s.isCancellationRequested) throw new Ut();
		}
		e.throwIfCanceled = n;
		function i(s, a) {
			if (s.some((u) => u.isCancellationRequested)) return e.Cancelled;
			const o = [...new Set(s.filter((u) => u !== e.None))];
			if (o.length < 2) return o[0] ?? e.None;
			const l = new Zr();
			a.add(lt(() => {
				l.token.isCancellationRequested || l.dispose();
			}));
			const c = a.add(new dn());
			for (const u of o) c.add(u.onCancellationRequested(() => {
				c.dispose(), l.cancel();
			}));
			return l.token;
		}
		e.any = i;
		function r(s, a) {
			if (s.aborted) return e.Cancelled;
			const o = a.add(new Bt());
			return a.add(qt.once(qt.fromDOMEventEmitter(s, "abort"))(() => o.cancel())), o;
		}
		e.fromAbortSignal = r, e.toAbortSignal = (s, a) => {
			if (s === e.None) return new AbortController().signal;
			if (s.isCancellationRequested) return AbortSignal.abort(new Ut());
			const o = new AbortController();
			return a.add(s.onCancellationRequested(() => o.abort(new Ut()))), o.signal;
		};
	})(bn || (bn = {}));
	var Bt = class {
		constructor() {
			this._isCancelled = !1, this._emitter = null;
		}
		cancel() {
			this._isCancelled || (this._isCancelled = !0, this._emitter && (this._emitter.fire(void 0), this.dispose()));
		}
		get isCancellationRequested() {
			return this._isCancelled;
		}
		get onCancellationRequested() {
			return this._isCancelled ? Qr : (this._emitter || (this._emitter = new xe()), this._emitter.event);
		}
		dispose() {
			this._emitter && (this._emitter.dispose(), this._emitter = null);
		}
	}, Zr = class {
		constructor(e) {
			this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
		}
		get token() {
			return this._token || (this._token = new Bt()), this._token;
		}
		cancel() {
			this._token ? this._token instanceof Bt && this._token.cancel() : this._token = bn.Cancelled;
		}
		dispose(e = !1) {
			e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof Bt && this._token.dispose() : this._token = bn.None;
		}
	}, vi = class {
		constructor() {
			this._keyCodeToStr = [], this._strToKeyCode = Object.create(null);
		}
		define(e, t) {
			this._keyCodeToStr[e] = t, this._strToKeyCode[t.toLowerCase()] = e;
		}
		keyCodeToStr(e) {
			return this._keyCodeToStr[e];
		}
		strToKeyCode(e) {
			return this._strToKeyCode[e.toLowerCase()] || 0;
		}
	};
	const wn = new vi(), _i = new vi(), yi = new vi(), wh = new Array(230), vh = Object.create(null), _h = Object.create(null), Kr = [];
	for (let e = 0; e <= 193; e++) Kr[e] = -1;
	(function() {
		const t = [
			[
				1,
				0,
				"None",
				0,
				"unknown",
				0,
				"VK_UNKNOWN",
				"",
				""
			],
			[
				1,
				1,
				"Hyper",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				2,
				"Super",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				3,
				"Fn",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				4,
				"FnLock",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				5,
				"Suspend",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				6,
				"Resume",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				7,
				"Turbo",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				8,
				"Sleep",
				0,
				"",
				0,
				"VK_SLEEP",
				"",
				""
			],
			[
				1,
				9,
				"WakeUp",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				0,
				10,
				"KeyA",
				31,
				"A",
				65,
				"VK_A",
				"",
				""
			],
			[
				0,
				11,
				"KeyB",
				32,
				"B",
				66,
				"VK_B",
				"",
				""
			],
			[
				0,
				12,
				"KeyC",
				33,
				"C",
				67,
				"VK_C",
				"",
				""
			],
			[
				0,
				13,
				"KeyD",
				34,
				"D",
				68,
				"VK_D",
				"",
				""
			],
			[
				0,
				14,
				"KeyE",
				35,
				"E",
				69,
				"VK_E",
				"",
				""
			],
			[
				0,
				15,
				"KeyF",
				36,
				"F",
				70,
				"VK_F",
				"",
				""
			],
			[
				0,
				16,
				"KeyG",
				37,
				"G",
				71,
				"VK_G",
				"",
				""
			],
			[
				0,
				17,
				"KeyH",
				38,
				"H",
				72,
				"VK_H",
				"",
				""
			],
			[
				0,
				18,
				"KeyI",
				39,
				"I",
				73,
				"VK_I",
				"",
				""
			],
			[
				0,
				19,
				"KeyJ",
				40,
				"J",
				74,
				"VK_J",
				"",
				""
			],
			[
				0,
				20,
				"KeyK",
				41,
				"K",
				75,
				"VK_K",
				"",
				""
			],
			[
				0,
				21,
				"KeyL",
				42,
				"L",
				76,
				"VK_L",
				"",
				""
			],
			[
				0,
				22,
				"KeyM",
				43,
				"M",
				77,
				"VK_M",
				"",
				""
			],
			[
				0,
				23,
				"KeyN",
				44,
				"N",
				78,
				"VK_N",
				"",
				""
			],
			[
				0,
				24,
				"KeyO",
				45,
				"O",
				79,
				"VK_O",
				"",
				""
			],
			[
				0,
				25,
				"KeyP",
				46,
				"P",
				80,
				"VK_P",
				"",
				""
			],
			[
				0,
				26,
				"KeyQ",
				47,
				"Q",
				81,
				"VK_Q",
				"",
				""
			],
			[
				0,
				27,
				"KeyR",
				48,
				"R",
				82,
				"VK_R",
				"",
				""
			],
			[
				0,
				28,
				"KeyS",
				49,
				"S",
				83,
				"VK_S",
				"",
				""
			],
			[
				0,
				29,
				"KeyT",
				50,
				"T",
				84,
				"VK_T",
				"",
				""
			],
			[
				0,
				30,
				"KeyU",
				51,
				"U",
				85,
				"VK_U",
				"",
				""
			],
			[
				0,
				31,
				"KeyV",
				52,
				"V",
				86,
				"VK_V",
				"",
				""
			],
			[
				0,
				32,
				"KeyW",
				53,
				"W",
				87,
				"VK_W",
				"",
				""
			],
			[
				0,
				33,
				"KeyX",
				54,
				"X",
				88,
				"VK_X",
				"",
				""
			],
			[
				0,
				34,
				"KeyY",
				55,
				"Y",
				89,
				"VK_Y",
				"",
				""
			],
			[
				0,
				35,
				"KeyZ",
				56,
				"Z",
				90,
				"VK_Z",
				"",
				""
			],
			[
				0,
				36,
				"Digit1",
				22,
				"1",
				49,
				"VK_1",
				"",
				""
			],
			[
				0,
				37,
				"Digit2",
				23,
				"2",
				50,
				"VK_2",
				"",
				""
			],
			[
				0,
				38,
				"Digit3",
				24,
				"3",
				51,
				"VK_3",
				"",
				""
			],
			[
				0,
				39,
				"Digit4",
				25,
				"4",
				52,
				"VK_4",
				"",
				""
			],
			[
				0,
				40,
				"Digit5",
				26,
				"5",
				53,
				"VK_5",
				"",
				""
			],
			[
				0,
				41,
				"Digit6",
				27,
				"6",
				54,
				"VK_6",
				"",
				""
			],
			[
				0,
				42,
				"Digit7",
				28,
				"7",
				55,
				"VK_7",
				"",
				""
			],
			[
				0,
				43,
				"Digit8",
				29,
				"8",
				56,
				"VK_8",
				"",
				""
			],
			[
				0,
				44,
				"Digit9",
				30,
				"9",
				57,
				"VK_9",
				"",
				""
			],
			[
				0,
				45,
				"Digit0",
				21,
				"0",
				48,
				"VK_0",
				"",
				""
			],
			[
				1,
				46,
				"Enter",
				3,
				"Enter",
				13,
				"VK_RETURN",
				"",
				""
			],
			[
				1,
				47,
				"Escape",
				9,
				"Escape",
				27,
				"VK_ESCAPE",
				"",
				""
			],
			[
				1,
				48,
				"Backspace",
				1,
				"Backspace",
				8,
				"VK_BACK",
				"",
				""
			],
			[
				1,
				49,
				"Tab",
				2,
				"Tab",
				9,
				"VK_TAB",
				"",
				""
			],
			[
				1,
				50,
				"Space",
				10,
				"Space",
				32,
				"VK_SPACE",
				"",
				""
			],
			[
				0,
				51,
				"Minus",
				88,
				"-",
				189,
				"VK_OEM_MINUS",
				"-",
				"OEM_MINUS"
			],
			[
				0,
				52,
				"Equal",
				86,
				"=",
				187,
				"VK_OEM_PLUS",
				"=",
				"OEM_PLUS"
			],
			[
				0,
				53,
				"BracketLeft",
				92,
				"[",
				219,
				"VK_OEM_4",
				"[",
				"OEM_4"
			],
			[
				0,
				54,
				"BracketRight",
				94,
				"]",
				221,
				"VK_OEM_6",
				"]",
				"OEM_6"
			],
			[
				0,
				55,
				"Backslash",
				93,
				"\\",
				220,
				"VK_OEM_5",
				"\\",
				"OEM_5"
			],
			[
				0,
				56,
				"IntlHash",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				0,
				57,
				"Semicolon",
				85,
				";",
				186,
				"VK_OEM_1",
				";",
				"OEM_1"
			],
			[
				0,
				58,
				"Quote",
				95,
				"'",
				222,
				"VK_OEM_7",
				"'",
				"OEM_7"
			],
			[
				0,
				59,
				"Backquote",
				91,
				"`",
				192,
				"VK_OEM_3",
				"`",
				"OEM_3"
			],
			[
				0,
				60,
				"Comma",
				87,
				",",
				188,
				"VK_OEM_COMMA",
				",",
				"OEM_COMMA"
			],
			[
				0,
				61,
				"Period",
				89,
				".",
				190,
				"VK_OEM_PERIOD",
				".",
				"OEM_PERIOD"
			],
			[
				0,
				62,
				"Slash",
				90,
				"/",
				191,
				"VK_OEM_2",
				"/",
				"OEM_2"
			],
			[
				1,
				63,
				"CapsLock",
				8,
				"CapsLock",
				20,
				"VK_CAPITAL",
				"",
				""
			],
			[
				1,
				64,
				"F1",
				59,
				"F1",
				112,
				"VK_F1",
				"",
				""
			],
			[
				1,
				65,
				"F2",
				60,
				"F2",
				113,
				"VK_F2",
				"",
				""
			],
			[
				1,
				66,
				"F3",
				61,
				"F3",
				114,
				"VK_F3",
				"",
				""
			],
			[
				1,
				67,
				"F4",
				62,
				"F4",
				115,
				"VK_F4",
				"",
				""
			],
			[
				1,
				68,
				"F5",
				63,
				"F5",
				116,
				"VK_F5",
				"",
				""
			],
			[
				1,
				69,
				"F6",
				64,
				"F6",
				117,
				"VK_F6",
				"",
				""
			],
			[
				1,
				70,
				"F7",
				65,
				"F7",
				118,
				"VK_F7",
				"",
				""
			],
			[
				1,
				71,
				"F8",
				66,
				"F8",
				119,
				"VK_F8",
				"",
				""
			],
			[
				1,
				72,
				"F9",
				67,
				"F9",
				120,
				"VK_F9",
				"",
				""
			],
			[
				1,
				73,
				"F10",
				68,
				"F10",
				121,
				"VK_F10",
				"",
				""
			],
			[
				1,
				74,
				"F11",
				69,
				"F11",
				122,
				"VK_F11",
				"",
				""
			],
			[
				1,
				75,
				"F12",
				70,
				"F12",
				123,
				"VK_F12",
				"",
				""
			],
			[
				1,
				76,
				"PrintScreen",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				77,
				"ScrollLock",
				84,
				"ScrollLock",
				145,
				"VK_SCROLL",
				"",
				""
			],
			[
				1,
				78,
				"Pause",
				7,
				"PauseBreak",
				19,
				"VK_PAUSE",
				"",
				""
			],
			[
				1,
				79,
				"Insert",
				19,
				"Insert",
				45,
				"VK_INSERT",
				"",
				""
			],
			[
				1,
				80,
				"Home",
				14,
				"Home",
				36,
				"VK_HOME",
				"",
				""
			],
			[
				1,
				81,
				"PageUp",
				11,
				"PageUp",
				33,
				"VK_PRIOR",
				"",
				""
			],
			[
				1,
				82,
				"Delete",
				20,
				"Del",
				46,
				"VK_DELETE",
				"Delete",
				""
			],
			[
				1,
				83,
				"End",
				13,
				"End",
				35,
				"VK_END",
				"",
				""
			],
			[
				1,
				84,
				"PageDown",
				12,
				"PageDown",
				34,
				"VK_NEXT",
				"",
				""
			],
			[
				1,
				85,
				"ArrowRight",
				17,
				"RightArrow",
				39,
				"VK_RIGHT",
				"Right",
				""
			],
			[
				1,
				86,
				"ArrowLeft",
				15,
				"LeftArrow",
				37,
				"VK_LEFT",
				"Left",
				""
			],
			[
				1,
				87,
				"ArrowDown",
				18,
				"DownArrow",
				40,
				"VK_DOWN",
				"Down",
				""
			],
			[
				1,
				88,
				"ArrowUp",
				16,
				"UpArrow",
				38,
				"VK_UP",
				"Up",
				""
			],
			[
				1,
				89,
				"NumLock",
				83,
				"NumLock",
				144,
				"VK_NUMLOCK",
				"",
				""
			],
			[
				1,
				90,
				"NumpadDivide",
				113,
				"NumPad_Divide",
				111,
				"VK_DIVIDE",
				"",
				""
			],
			[
				1,
				91,
				"NumpadMultiply",
				108,
				"NumPad_Multiply",
				106,
				"VK_MULTIPLY",
				"",
				""
			],
			[
				1,
				92,
				"NumpadSubtract",
				111,
				"NumPad_Subtract",
				109,
				"VK_SUBTRACT",
				"",
				""
			],
			[
				1,
				93,
				"NumpadAdd",
				109,
				"NumPad_Add",
				107,
				"VK_ADD",
				"",
				""
			],
			[
				1,
				94,
				"NumpadEnter",
				3,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				95,
				"Numpad1",
				99,
				"NumPad1",
				97,
				"VK_NUMPAD1",
				"",
				""
			],
			[
				1,
				96,
				"Numpad2",
				100,
				"NumPad2",
				98,
				"VK_NUMPAD2",
				"",
				""
			],
			[
				1,
				97,
				"Numpad3",
				101,
				"NumPad3",
				99,
				"VK_NUMPAD3",
				"",
				""
			],
			[
				1,
				98,
				"Numpad4",
				102,
				"NumPad4",
				100,
				"VK_NUMPAD4",
				"",
				""
			],
			[
				1,
				99,
				"Numpad5",
				103,
				"NumPad5",
				101,
				"VK_NUMPAD5",
				"",
				""
			],
			[
				1,
				100,
				"Numpad6",
				104,
				"NumPad6",
				102,
				"VK_NUMPAD6",
				"",
				""
			],
			[
				1,
				101,
				"Numpad7",
				105,
				"NumPad7",
				103,
				"VK_NUMPAD7",
				"",
				""
			],
			[
				1,
				102,
				"Numpad8",
				106,
				"NumPad8",
				104,
				"VK_NUMPAD8",
				"",
				""
			],
			[
				1,
				103,
				"Numpad9",
				107,
				"NumPad9",
				105,
				"VK_NUMPAD9",
				"",
				""
			],
			[
				1,
				104,
				"Numpad0",
				98,
				"NumPad0",
				96,
				"VK_NUMPAD0",
				"",
				""
			],
			[
				1,
				105,
				"NumpadDecimal",
				112,
				"NumPad_Decimal",
				110,
				"VK_DECIMAL",
				"",
				""
			],
			[
				0,
				106,
				"IntlBackslash",
				97,
				"OEM_102",
				226,
				"VK_OEM_102",
				"",
				""
			],
			[
				1,
				107,
				"ContextMenu",
				58,
				"ContextMenu",
				93,
				"",
				"",
				""
			],
			[
				1,
				108,
				"Power",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				109,
				"NumpadEqual",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				110,
				"F13",
				71,
				"F13",
				124,
				"VK_F13",
				"",
				""
			],
			[
				1,
				111,
				"F14",
				72,
				"F14",
				125,
				"VK_F14",
				"",
				""
			],
			[
				1,
				112,
				"F15",
				73,
				"F15",
				126,
				"VK_F15",
				"",
				""
			],
			[
				1,
				113,
				"F16",
				74,
				"F16",
				127,
				"VK_F16",
				"",
				""
			],
			[
				1,
				114,
				"F17",
				75,
				"F17",
				128,
				"VK_F17",
				"",
				""
			],
			[
				1,
				115,
				"F18",
				76,
				"F18",
				129,
				"VK_F18",
				"",
				""
			],
			[
				1,
				116,
				"F19",
				77,
				"F19",
				130,
				"VK_F19",
				"",
				""
			],
			[
				1,
				117,
				"F20",
				78,
				"F20",
				131,
				"VK_F20",
				"",
				""
			],
			[
				1,
				118,
				"F21",
				79,
				"F21",
				132,
				"VK_F21",
				"",
				""
			],
			[
				1,
				119,
				"F22",
				80,
				"F22",
				133,
				"VK_F22",
				"",
				""
			],
			[
				1,
				120,
				"F23",
				81,
				"F23",
				134,
				"VK_F23",
				"",
				""
			],
			[
				1,
				121,
				"F24",
				82,
				"F24",
				135,
				"VK_F24",
				"",
				""
			],
			[
				1,
				122,
				"Open",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				123,
				"Help",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				124,
				"Select",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				125,
				"Again",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				126,
				"Undo",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				127,
				"Cut",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				128,
				"Copy",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				129,
				"Paste",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				130,
				"Find",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				131,
				"AudioVolumeMute",
				117,
				"AudioVolumeMute",
				173,
				"VK_VOLUME_MUTE",
				"",
				""
			],
			[
				1,
				132,
				"AudioVolumeUp",
				118,
				"AudioVolumeUp",
				175,
				"VK_VOLUME_UP",
				"",
				""
			],
			[
				1,
				133,
				"AudioVolumeDown",
				119,
				"AudioVolumeDown",
				174,
				"VK_VOLUME_DOWN",
				"",
				""
			],
			[
				1,
				134,
				"NumpadComma",
				110,
				"NumPad_Separator",
				108,
				"VK_SEPARATOR",
				"",
				""
			],
			[
				0,
				135,
				"IntlRo",
				115,
				"ABNT_C1",
				193,
				"VK_ABNT_C1",
				"",
				""
			],
			[
				1,
				136,
				"KanaMode",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				0,
				137,
				"IntlYen",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				138,
				"Convert",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				139,
				"NonConvert",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				140,
				"Lang1",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				141,
				"Lang2",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				142,
				"Lang3",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				143,
				"Lang4",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				144,
				"Lang5",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				145,
				"Abort",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				146,
				"Props",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				147,
				"NumpadParenLeft",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				148,
				"NumpadParenRight",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				149,
				"NumpadBackspace",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				150,
				"NumpadMemoryStore",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				151,
				"NumpadMemoryRecall",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				152,
				"NumpadMemoryClear",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				153,
				"NumpadMemoryAdd",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				154,
				"NumpadMemorySubtract",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				155,
				"NumpadClear",
				131,
				"Clear",
				12,
				"VK_CLEAR",
				"",
				""
			],
			[
				1,
				156,
				"NumpadClearEntry",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				0,
				"",
				5,
				"Ctrl",
				17,
				"VK_CONTROL",
				"",
				""
			],
			[
				1,
				0,
				"",
				4,
				"Shift",
				16,
				"VK_SHIFT",
				"",
				""
			],
			[
				1,
				0,
				"",
				6,
				"Alt",
				18,
				"VK_MENU",
				"",
				""
			],
			[
				1,
				0,
				"",
				57,
				"Meta",
				91,
				"VK_COMMAND",
				"",
				""
			],
			[
				1,
				157,
				"ControlLeft",
				5,
				"",
				0,
				"VK_LCONTROL",
				"",
				""
			],
			[
				1,
				158,
				"ShiftLeft",
				4,
				"",
				0,
				"VK_LSHIFT",
				"",
				""
			],
			[
				1,
				159,
				"AltLeft",
				6,
				"",
				0,
				"VK_LMENU",
				"",
				""
			],
			[
				1,
				160,
				"MetaLeft",
				57,
				"",
				0,
				"VK_LWIN",
				"",
				""
			],
			[
				1,
				161,
				"ControlRight",
				5,
				"",
				0,
				"VK_RCONTROL",
				"",
				""
			],
			[
				1,
				162,
				"ShiftRight",
				4,
				"",
				0,
				"VK_RSHIFT",
				"",
				""
			],
			[
				1,
				163,
				"AltRight",
				6,
				"",
				0,
				"VK_RMENU",
				"",
				""
			],
			[
				1,
				164,
				"MetaRight",
				57,
				"",
				0,
				"VK_RWIN",
				"",
				""
			],
			[
				1,
				165,
				"BrightnessUp",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				166,
				"BrightnessDown",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				167,
				"MediaPlay",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				168,
				"MediaRecord",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				169,
				"MediaFastForward",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				170,
				"MediaRewind",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				171,
				"MediaTrackNext",
				124,
				"MediaTrackNext",
				176,
				"VK_MEDIA_NEXT_TRACK",
				"",
				""
			],
			[
				1,
				172,
				"MediaTrackPrevious",
				125,
				"MediaTrackPrevious",
				177,
				"VK_MEDIA_PREV_TRACK",
				"",
				""
			],
			[
				1,
				173,
				"MediaStop",
				126,
				"MediaStop",
				178,
				"VK_MEDIA_STOP",
				"",
				""
			],
			[
				1,
				174,
				"Eject",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				175,
				"MediaPlayPause",
				127,
				"MediaPlayPause",
				179,
				"VK_MEDIA_PLAY_PAUSE",
				"",
				""
			],
			[
				1,
				176,
				"MediaSelect",
				128,
				"LaunchMediaPlayer",
				181,
				"VK_MEDIA_LAUNCH_MEDIA_SELECT",
				"",
				""
			],
			[
				1,
				177,
				"LaunchMail",
				129,
				"LaunchMail",
				180,
				"VK_MEDIA_LAUNCH_MAIL",
				"",
				""
			],
			[
				1,
				178,
				"LaunchApp2",
				130,
				"LaunchApp2",
				183,
				"VK_MEDIA_LAUNCH_APP2",
				"",
				""
			],
			[
				1,
				179,
				"LaunchApp1",
				0,
				"",
				0,
				"VK_MEDIA_LAUNCH_APP1",
				"",
				""
			],
			[
				1,
				180,
				"SelectTask",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				181,
				"LaunchScreenSaver",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				182,
				"BrowserSearch",
				120,
				"BrowserSearch",
				170,
				"VK_BROWSER_SEARCH",
				"",
				""
			],
			[
				1,
				183,
				"BrowserHome",
				121,
				"BrowserHome",
				172,
				"VK_BROWSER_HOME",
				"",
				""
			],
			[
				1,
				184,
				"BrowserBack",
				122,
				"BrowserBack",
				166,
				"VK_BROWSER_BACK",
				"",
				""
			],
			[
				1,
				185,
				"BrowserForward",
				123,
				"BrowserForward",
				167,
				"VK_BROWSER_FORWARD",
				"",
				""
			],
			[
				1,
				186,
				"BrowserStop",
				0,
				"",
				0,
				"VK_BROWSER_STOP",
				"",
				""
			],
			[
				1,
				187,
				"BrowserRefresh",
				0,
				"",
				0,
				"VK_BROWSER_REFRESH",
				"",
				""
			],
			[
				1,
				188,
				"BrowserFavorites",
				0,
				"",
				0,
				"VK_BROWSER_FAVORITES",
				"",
				""
			],
			[
				1,
				189,
				"ZoomToggle",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				190,
				"MailReply",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				191,
				"MailForward",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				192,
				"MailSend",
				0,
				"",
				0,
				"",
				"",
				""
			],
			[
				1,
				0,
				"",
				114,
				"KeyInComposition",
				229,
				"",
				"",
				""
			],
			[
				1,
				0,
				"",
				116,
				"ABNT_C2",
				194,
				"VK_ABNT_C2",
				"",
				""
			],
			[
				1,
				0,
				"",
				96,
				"OEM_8",
				223,
				"VK_OEM_8",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_KANA",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_HANGUL",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_JUNJA",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_FINAL",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_HANJA",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_KANJI",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_CONVERT",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_NONCONVERT",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_ACCEPT",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_MODECHANGE",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_SELECT",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_PRINT",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_EXECUTE",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_SNAPSHOT",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_HELP",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_APPS",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_PROCESSKEY",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_PACKET",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_DBE_SBCSCHAR",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_DBE_DBCSCHAR",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_ATTN",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_CRSEL",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_EXSEL",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_EREOF",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_PLAY",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_ZOOM",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_NONAME",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_PA1",
				"",
				""
			],
			[
				1,
				0,
				"",
				0,
				"",
				0,
				"VK_OEM_CLEAR",
				"",
				""
			]
		], n = [], i = [];
		for (const r of t) {
			const [s, a, o, l, c, u, d, m, f] = r;
			if (i[a] || (i[a] = !0, vh[o] = a, _h[o.toLowerCase()] = a, s && (Kr[a] = l)), !n[l]) {
				if (n[l] = !0, !c) throw new Error(`String representation missing for key code ${l} around scan code ${o}`);
				wn.define(l, c), _i.define(l, m || c), yi.define(l, f || m || c);
			}
			u && (wh[u] = l);
		}
	})();
	var es;
	(function(e) {
		function t(o) {
			return wn.keyCodeToStr(o);
		}
		e.toString = t;
		function n(o) {
			return wn.strToKeyCode(o);
		}
		e.fromString = n;
		function i(o) {
			return _i.keyCodeToStr(o);
		}
		e.toUserSettingsUS = i;
		function r(o) {
			return yi.keyCodeToStr(o);
		}
		e.toUserSettingsGeneral = r;
		function s(o) {
			return _i.strToKeyCode(o) || yi.strToKeyCode(o);
		}
		e.fromUserSettings = s;
		function a(o) {
			if (o >= 98 && o <= 113) return null;
			switch (o) {
				case 16: return "Up";
				case 18: return "Down";
				case 15: return "Left";
				case 17: return "Right";
				case 20: return "Delete";
			}
			return wn.keyCodeToStr(o);
		}
		e.toElectronAccelerator = a;
	})(es || (es = {}));
	function yh(e, t) {
		return (e | (t & 65535) << 16 >>> 0) >>> 0;
	}
	const Th = 65, Sh = 97, kh = 90, Lh = 122, Qe = 46, he = 47, pe = 92, He = 58, xh = 63;
	var ts = class extends Error {
		constructor(e, t, n) {
			let i;
			typeof t == "string" && t.indexOf("not ") === 0 ? (i = "must not be", t = t.replace(/^not /, "")) : i = "must be";
			let r = `The "${e}" ${e.indexOf(".") !== -1 ? "property" : "argument"} ${i} of type ${t}`;
			r += `. Received type ${typeof n}`, super(r), this.code = "ERR_INVALID_ARG_TYPE";
		}
	};
	function Rh(e, t) {
		if (e === null || typeof e != "object") throw new ts(t, "Object", e);
	}
	function ie(e, t) {
		if (typeof e != "string") throw new ts(t, "string", e);
	}
	const Ue = Nc === "win32";
	function G(e) {
		return e === he || e === pe;
	}
	function Ti(e) {
		return e === he;
	}
	function Pe(e) {
		return e >= Th && e <= kh || e >= Sh && e <= Lh;
	}
	function vn(e, t, n, i) {
		let r = "", s = 0, a = -1, o = 0, l = 0;
		for (let c = 0; c <= e.length; ++c) {
			if (c < e.length) l = e.charCodeAt(c);
			else {
				if (i(l)) break;
				l = he;
			}
			if (i(l)) {
				if (!(a === c - 1 || o === 1)) if (o === 2) {
					if (r.length < 2 || s !== 2 || r.charCodeAt(r.length - 1) !== Qe || r.charCodeAt(r.length - 2) !== Qe) {
						if (r.length > 2) {
							const u = r.lastIndexOf(n);
							u === -1 ? (r = "", s = 0) : (r = r.slice(0, u), s = r.length - 1 - r.lastIndexOf(n)), a = c, o = 0;
							continue;
						} else if (r.length !== 0) {
							r = "", s = 0, a = c, o = 0;
							continue;
						}
					}
					t && (r += r.length > 0 ? `${n}..` : "..", s = 2);
				} else r.length > 0 ? r += `${n}${e.slice(a + 1, c)}` : r = e.slice(a + 1, c), s = c - a - 1;
				a = c, o = 0;
			} else l === Qe && o !== -1 ? ++o : o = -1;
		}
		return r;
	}
	function Ah(e) {
		return e ? `${e[0] === "." ? "" : "."}${e}` : "";
	}
	function ns(e, t) {
		Rh(t, "pathObject");
		const n = t.dir || t.root, i = t.base || `${t.name || ""}${Ah(t.ext)}`;
		return n ? n === t.root ? `${n}${i}` : `${n}${e}${i}` : i;
	}
	const de = {
		resolve(...e) {
			let t = "", n = "", i = !1;
			for (let r = e.length - 1; r >= -1; r--) {
				let s;
				if (r >= 0) {
					if (s = e[r], ie(s, `paths[${r}]`), s.length === 0) continue;
				} else t.length === 0 ? s = gn() : (s = Mr[`=${t}`] || gn(), (s === void 0 || s.slice(0, 2).toLowerCase() !== t.toLowerCase() && s.charCodeAt(2) === pe) && (s = `${t}\\`));
				const a = s.length;
				let o = 0, l = "", c = !1;
				const u = s.charCodeAt(0);
				if (a === 1) G(u) && (o = 1, c = !0);
				else if (G(u)) if (c = !0, G(s.charCodeAt(1))) {
					let d = 2, m = d;
					for (; d < a && !G(s.charCodeAt(d));) d++;
					if (d < a && d !== m) {
						const f = s.slice(m, d);
						for (m = d; d < a && G(s.charCodeAt(d));) d++;
						if (d < a && d !== m) {
							for (m = d; d < a && !G(s.charCodeAt(d));) d++;
							(d === a || d !== m) && (l = `\\\\${f}\\${s.slice(m, d)}`, o = d);
						}
					}
				} else o = 1;
				else Pe(u) && s.charCodeAt(1) === He && (l = s.slice(0, 2), o = 2, a > 2 && G(s.charCodeAt(2)) && (c = !0, o = 3));
				if (l.length > 0) if (t.length > 0) {
					if (l.toLowerCase() !== t.toLowerCase()) continue;
				} else t = l;
				if (i) {
					if (t.length > 0) break;
				} else if (n = `${s.slice(o)}\\${n}`, i = c, c && t.length > 0) break;
			}
			return n = vn(n, !i, "\\", G), i ? `${t}\\${n}` : `${t}${n}` || ".";
		},
		normalize(e) {
			ie(e, "path");
			const t = e.length;
			if (t === 0) return ".";
			let n = 0, i, r = !1;
			const s = e.charCodeAt(0);
			if (t === 1) return Ti(s) ? "\\" : e;
			if (G(s)) if (r = !0, G(e.charCodeAt(1))) {
				let o = 2, l = o;
				for (; o < t && !G(e.charCodeAt(o));) o++;
				if (o < t && o !== l) {
					const c = e.slice(l, o);
					for (l = o; o < t && G(e.charCodeAt(o));) o++;
					if (o < t && o !== l) {
						for (l = o; o < t && !G(e.charCodeAt(o));) o++;
						if (o === t) return `\\\\${c}\\${e.slice(l)}\\`;
						o !== l && (i = `\\\\${c}\\${e.slice(l, o)}`, n = o);
					}
				}
			} else n = 1;
			else Pe(s) && e.charCodeAt(1) === He && (i = e.slice(0, 2), n = 2, t > 2 && G(e.charCodeAt(2)) && (r = !0, n = 3));
			let a = n < t ? vn(e.slice(n), !r, "\\", G) : "";
			if (a.length === 0 && !r && (a = "."), a.length > 0 && G(e.charCodeAt(t - 1)) && (a += "\\"), !r && i === void 0 && e.includes(":")) {
				if (a.length >= 2 && Pe(a.charCodeAt(0)) && a.charCodeAt(1) === He) return `.\\${a}`;
				let o = e.indexOf(":");
				do
					if (o === t - 1 || G(e.charCodeAt(o + 1))) return `.\\${a}`;
				while ((o = e.indexOf(":", o + 1)) !== -1);
			}
			return i === void 0 ? r ? `\\${a}` : a : r ? `${i}\\${a}` : `${i}${a}`;
		},
		isAbsolute(e) {
			ie(e, "path");
			const t = e.length;
			if (t === 0) return !1;
			const n = e.charCodeAt(0);
			return G(n) || t > 2 && Pe(n) && e.charCodeAt(1) === He && G(e.charCodeAt(2));
		},
		join(...e) {
			if (e.length === 0) return ".";
			let t, n;
			for (let s = 0; s < e.length; ++s) {
				const a = e[s];
				ie(a, "path"), a.length > 0 && (t === void 0 ? t = n = a : t += `\\${a}`);
			}
			if (t === void 0) return ".";
			let i = !0, r = 0;
			if (typeof n == "string" && G(n.charCodeAt(0))) {
				++r;
				const s = n.length;
				s > 1 && G(n.charCodeAt(1)) && (++r, s > 2 && (G(n.charCodeAt(2)) ? ++r : i = !1));
			}
			if (i) {
				for (; r < t.length && G(t.charCodeAt(r));) r++;
				r >= 2 && (t = `\\${t.slice(r)}`);
			}
			return de.normalize(t);
		},
		relative(e, t) {
			if (ie(e, "from"), ie(t, "to"), e === t) return "";
			const n = de.resolve(e), i = de.resolve(t);
			if (n === i || (e = n.toLowerCase(), t = i.toLowerCase(), e === t)) return "";
			if (n.length !== e.length || i.length !== t.length) {
				const p = n.split("\\"), b = i.split("\\");
				p[p.length - 1] === "" && p.pop(), b[b.length - 1] === "" && b.pop();
				const y = p.length, _ = b.length, T = y < _ ? y : _;
				let L = 0;
				for (; L < T && p[L].toLowerCase() === b[L].toLowerCase(); L++);
				return L === 0 ? i : L === T ? _ > T ? b.slice(L).join("\\") : y > T ? "..\\".repeat(y - 1 - L) + ".." : "" : "..\\".repeat(y - L) + b.slice(L).join("\\");
			}
			let r = 0;
			for (; r < e.length && e.charCodeAt(r) === pe;) r++;
			let s = e.length;
			for (; s - 1 > r && e.charCodeAt(s - 1) === pe;) s--;
			const a = s - r;
			let o = 0;
			for (; o < t.length && t.charCodeAt(o) === pe;) o++;
			let l = t.length;
			for (; l - 1 > o && t.charCodeAt(l - 1) === pe;) l--;
			const c = l - o, u = a < c ? a : c;
			let d = -1, m = 0;
			for (; m < u; m++) {
				const p = e.charCodeAt(r + m);
				if (p !== t.charCodeAt(o + m)) break;
				p === pe && (d = m);
			}
			if (m !== u) {
				if (d === -1) return i;
			} else {
				if (c > u) {
					if (t.charCodeAt(o + m) === pe) return i.slice(o + m + 1);
					if (m === 2) return i.slice(o + m);
				}
				a > u && (e.charCodeAt(r + m) === pe ? d = m : m === 2 && (d = 3)), d === -1 && (d = 0);
			}
			let f = "";
			for (m = r + d + 1; m <= s; ++m) (m === s || e.charCodeAt(m) === pe) && (f += f.length === 0 ? ".." : "\\..");
			return o += d, f.length > 0 ? `${f}${i.slice(o, l)}` : (i.charCodeAt(o) === pe && ++o, i.slice(o, l));
		},
		toNamespacedPath(e) {
			if (typeof e != "string" || e.length === 0) return e;
			const t = de.resolve(e);
			if (t.length <= 2) return e;
			if (t.charCodeAt(0) === pe) {
				if (t.charCodeAt(1) === pe) {
					const n = t.charCodeAt(2);
					if (n !== xh && n !== Qe) return `\\\\?\\UNC\\${t.slice(2)}`;
				}
			} else if (Pe(t.charCodeAt(0)) && t.charCodeAt(1) === He && t.charCodeAt(2) === pe) return `\\\\?\\${t}`;
			return t;
		},
		dirname(e) {
			ie(e, "path");
			const t = e.length;
			if (t === 0) return ".";
			let n = -1, i = 0;
			const r = e.charCodeAt(0);
			if (t === 1) return G(r) ? e : ".";
			if (G(r)) {
				if (n = i = 1, G(e.charCodeAt(1))) {
					let o = 2, l = o;
					for (; o < t && !G(e.charCodeAt(o));) o++;
					if (o < t && o !== l) {
						for (l = o; o < t && G(e.charCodeAt(o));) o++;
						if (o < t && o !== l) {
							for (l = o; o < t && !G(e.charCodeAt(o));) o++;
							if (o === t) return e;
							o !== l && (n = i = o + 1);
						}
					}
				}
			} else Pe(r) && e.charCodeAt(1) === He && (n = t > 2 && G(e.charCodeAt(2)) ? 3 : 2, i = n);
			let s = -1, a = !0;
			for (let o = t - 1; o >= i; --o) if (G(e.charCodeAt(o))) {
				if (!a) {
					s = o;
					break;
				}
			} else a = !1;
			if (s === -1) {
				if (n === -1) return ".";
				s = n;
			}
			return e.slice(0, s);
		},
		basename(e, t) {
			t !== void 0 && ie(t, "suffix"), ie(e, "path");
			let n = 0, i = -1, r = !0, s;
			if (e.length >= 2 && Pe(e.charCodeAt(0)) && e.charCodeAt(1) === He && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
				if (t === e) return "";
				let a = t.length - 1, o = -1;
				for (s = e.length - 1; s >= n; --s) {
					const l = e.charCodeAt(s);
					if (G(l)) {
						if (!r) {
							n = s + 1;
							break;
						}
					} else o === -1 && (r = !1, o = s + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (i = s) : (a = -1, i = o));
				}
				return n === i ? i = o : i === -1 && (i = e.length), e.slice(n, i);
			}
			for (s = e.length - 1; s >= n; --s) if (G(e.charCodeAt(s))) {
				if (!r) {
					n = s + 1;
					break;
				}
			} else i === -1 && (r = !1, i = s + 1);
			return i === -1 ? "" : e.slice(n, i);
		},
		extname(e) {
			ie(e, "path");
			let t = 0, n = -1, i = 0, r = -1, s = !0, a = 0;
			e.length >= 2 && e.charCodeAt(1) === He && Pe(e.charCodeAt(0)) && (t = i = 2);
			for (let o = e.length - 1; o >= t; --o) {
				const l = e.charCodeAt(o);
				if (G(l)) {
					if (!s) {
						i = o + 1;
						break;
					}
					continue;
				}
				r === -1 && (s = !1, r = o + 1), l === Qe ? n === -1 ? n = o : a !== 1 && (a = 1) : n !== -1 && (a = -1);
			}
			return n === -1 || r === -1 || a === 0 || a === 1 && n === r - 1 && n === i + 1 ? "" : e.slice(n, r);
		},
		format: ns.bind(null, "\\"),
		parse(e) {
			ie(e, "path");
			const t = {
				root: "",
				dir: "",
				base: "",
				ext: "",
				name: ""
			};
			if (e.length === 0) return t;
			const n = e.length;
			let i = 0, r = e.charCodeAt(0);
			if (n === 1) return G(r) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
			if (G(r)) {
				if (i = 1, G(e.charCodeAt(1))) {
					let d = 2, m = d;
					for (; d < n && !G(e.charCodeAt(d));) d++;
					if (d < n && d !== m) {
						for (m = d; d < n && G(e.charCodeAt(d));) d++;
						if (d < n && d !== m) {
							for (m = d; d < n && !G(e.charCodeAt(d));) d++;
							d === n ? i = d : d !== m && (i = d + 1);
						}
					}
				}
			} else if (Pe(r) && e.charCodeAt(1) === He) {
				if (n <= 2) return t.root = t.dir = e, t;
				if (i = 2, G(e.charCodeAt(2))) {
					if (n === 3) return t.root = t.dir = e, t;
					i = 3;
				}
			}
			i > 0 && (t.root = e.slice(0, i));
			let s = -1, a = i, o = -1, l = !0, c = e.length - 1, u = 0;
			for (; c >= i; --c) {
				if (r = e.charCodeAt(c), G(r)) {
					if (!l) {
						a = c + 1;
						break;
					}
					continue;
				}
				o === -1 && (l = !1, o = c + 1), r === Qe ? s === -1 ? s = c : u !== 1 && (u = 1) : s !== -1 && (u = -1);
			}
			return o !== -1 && (s === -1 || u === 0 || u === 1 && s === o - 1 && s === a + 1 ? t.base = t.name = e.slice(a, o) : (t.name = e.slice(a, s), t.base = e.slice(a, o), t.ext = e.slice(s, o))), a > 0 && a !== i ? t.dir = e.slice(0, a - 1) : t.dir = t.root, t;
		},
		sep: "\\",
		delimiter: ";",
		win32: null,
		posix: null
	}, Eh = (() => {
		if (Ue) {
			const e = /\\/g;
			return () => {
				const t = gn().replace(e, "/");
				return t.slice(t.indexOf("/"));
			};
		}
		return () => gn();
	})(), me = {
		resolve(...e) {
			let t = "", n = !1;
			for (let i = e.length - 1; i >= 0 && !n; i--) {
				const r = e[i];
				ie(r, `paths[${i}]`), r.length !== 0 && (t = `${r}/${t}`, n = r.charCodeAt(0) === he);
			}
			if (!n) {
				const i = Eh();
				t = `${i}/${t}`, n = i.charCodeAt(0) === he;
			}
			return t = vn(t, !n, "/", Ti), n ? `/${t}` : t.length > 0 ? t : ".";
		},
		normalize(e) {
			if (ie(e, "path"), e.length === 0) return ".";
			const t = e.charCodeAt(0) === he, n = e.charCodeAt(e.length - 1) === he;
			return e = vn(e, !t, "/", Ti), e.length === 0 ? t ? "/" : n ? "./" : "." : (n && (e += "/"), t ? `/${e}` : e);
		},
		isAbsolute(e) {
			return ie(e, "path"), e.length > 0 && e.charCodeAt(0) === he;
		},
		join(...e) {
			if (e.length === 0) return ".";
			const t = [];
			for (let n = 0; n < e.length; ++n) {
				const i = e[n];
				ie(i, "path"), i.length > 0 && t.push(i);
			}
			return t.length === 0 ? "." : me.normalize(t.join("/"));
		},
		relative(e, t) {
			if (ie(e, "from"), ie(t, "to"), e === t || (e = me.resolve(e), t = me.resolve(t), e === t)) return "";
			const n = 1, i = e.length, r = i - n, s = 1, a = t.length - s, o = r < a ? r : a;
			let l = -1, c = 0;
			for (; c < o; c++) {
				const d = e.charCodeAt(n + c);
				if (d !== t.charCodeAt(s + c)) break;
				d === he && (l = c);
			}
			if (c === o) if (a > o) {
				if (t.charCodeAt(s + c) === he) return t.slice(s + c + 1);
				if (c === 0) return t.slice(s + c);
			} else r > o && (e.charCodeAt(n + c) === he ? l = c : c === 0 && (l = 0));
			let u = "";
			for (c = n + l + 1; c <= i; ++c) (c === i || e.charCodeAt(c) === he) && (u += u.length === 0 ? ".." : "/..");
			return `${u}${t.slice(s + l)}`;
		},
		toNamespacedPath(e) {
			return e;
		},
		dirname(e) {
			if (ie(e, "path"), e.length === 0) return ".";
			const t = e.charCodeAt(0) === he;
			let n = -1, i = !0;
			for (let r = e.length - 1; r >= 1; --r) if (e.charCodeAt(r) === he) {
				if (!i) {
					n = r;
					break;
				}
			} else i = !1;
			return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
		},
		basename(e, t) {
			t !== void 0 && ie(t, "suffix"), ie(e, "path");
			let n = 0, i = -1, r = !0, s;
			if (t !== void 0 && t.length > 0 && t.length <= e.length) {
				if (t === e) return "";
				let a = t.length - 1, o = -1;
				for (s = e.length - 1; s >= 0; --s) {
					const l = e.charCodeAt(s);
					if (l === he) {
						if (!r) {
							n = s + 1;
							break;
						}
					} else o === -1 && (r = !1, o = s + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (i = s) : (a = -1, i = o));
				}
				return n === i ? i = o : i === -1 && (i = e.length), e.slice(n, i);
			}
			for (s = e.length - 1; s >= 0; --s) if (e.charCodeAt(s) === he) {
				if (!r) {
					n = s + 1;
					break;
				}
			} else i === -1 && (r = !1, i = s + 1);
			return i === -1 ? "" : e.slice(n, i);
		},
		extname(e) {
			ie(e, "path");
			let t = -1, n = 0, i = -1, r = !0, s = 0;
			for (let a = e.length - 1; a >= 0; --a) {
				const o = e[a];
				if (o === "/") {
					if (!r) {
						n = a + 1;
						break;
					}
					continue;
				}
				i === -1 && (r = !1, i = a + 1), o === "." ? t === -1 ? t = a : s !== 1 && (s = 1) : t !== -1 && (s = -1);
			}
			return t === -1 || i === -1 || s === 0 || s === 1 && t === i - 1 && t === n + 1 ? "" : e.slice(t, i);
		},
		format: ns.bind(null, "/"),
		parse(e) {
			ie(e, "path");
			const t = {
				root: "",
				dir: "",
				base: "",
				ext: "",
				name: ""
			};
			if (e.length === 0) return t;
			const n = e.charCodeAt(0) === he;
			let i;
			n ? (t.root = "/", i = 1) : i = 0;
			let r = -1, s = 0, a = -1, o = !0, l = e.length - 1, c = 0;
			for (; l >= i; --l) {
				const u = e.charCodeAt(l);
				if (u === he) {
					if (!o) {
						s = l + 1;
						break;
					}
					continue;
				}
				a === -1 && (o = !1, a = l + 1), u === Qe ? r === -1 ? r = l : c !== 1 && (c = 1) : r !== -1 && (c = -1);
			}
			if (a !== -1) {
				const u = s === 0 && n ? 1 : s;
				r === -1 || c === 0 || c === 1 && r === a - 1 && r === s + 1 ? t.base = t.name = e.slice(u, a) : (t.name = e.slice(u, r), t.base = e.slice(u, a), t.ext = e.slice(r, a));
			}
			return s > 0 ? t.dir = e.slice(0, s - 1) : n && (t.dir = "/"), t;
		},
		sep: "/",
		delimiter: ":",
		win32: null,
		posix: null
	};
	me.win32 = de.win32 = de, me.posix = de.posix = me;
	Ue ? de.normalize : me.normalize;
	Ue ? de.join : me.join;
	Ue ? de.resolve : me.resolve;
	Ue ? de.relative : me.relative;
	Ue ? de.dirname : me.dirname;
	Ue ? de.basename : me.basename;
	Ue ? de.extname : me.extname;
	Ue ? de.sep : me.sep;
	const Nh = /^\w[\w\d+.-]*$/, Mh = /^\//, Ch = /^\/\//;
	function Ih(e, t) {
		if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
		if (e.scheme && !Nh.test(e.scheme)) {
			const n = [...e.scheme.matchAll(/[^\w\d+.-]/gu)], i = n.length > 0 ? ` Found '${n[0][0]}' at index ${n[0].index} (${n.length} total)` : "";
			throw new Error(`[UriError]: Scheme contains illegal characters.${i} (len:${e.scheme.length})`);
		}
		if (e.path) {
			if (e.authority) {
				if (!Mh.test(e.path)) throw new Error("[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash (\"/\") character");
			} else if (Ch.test(e.path)) throw new Error("[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters (\"//\")");
		}
	}
	function zh(e, t) {
		return !e && !t ? "file" : e;
	}
	function Dh(e, t) {
		switch (e) {
			case "https":
			case "http":
			case "file": t ? t[0] !== Re && (t = Re + t) : t = Re;
		}
		return t;
	}
	const K = "", Re = "/", Hh = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
	var Si = class $n {
		static isUri(t) {
			return t instanceof $n ? !0 : !t || typeof t != "object" ? !1 : typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function";
		}
		constructor(t, n, i, r, s, a = !1) {
			typeof t == "object" ? (this.scheme = t.scheme || K, this.authority = t.authority || K, this.path = t.path || K, this.query = t.query || K, this.fragment = t.fragment || K) : (this.scheme = zh(t, a), this.authority = n || K, this.path = Dh(this.scheme, i || K), this.query = r || K, this.fragment = s || K, Ih(this, a));
		}
		get fsPath() {
			return ki(this, !1);
		}
		with(t) {
			if (!t) return this;
			let { scheme: n, authority: i, path: r, query: s, fragment: a } = t;
			return n === void 0 ? n = this.scheme : n === null && (n = K), i === void 0 ? i = this.authority : i === null && (i = K), r === void 0 ? r = this.path : r === null && (r = K), s === void 0 ? s = this.query : s === null && (s = K), a === void 0 ? a = this.fragment : a === null && (a = K), n === this.scheme && i === this.authority && r === this.path && s === this.query && a === this.fragment ? this : new pt(n, i, r, s, a);
		}
		static parse(t, n = !1) {
			const i = Hh.exec(t);
			return i ? new pt(i[2] || K, _n(i[4] || K), _n(i[5] || K), _n(i[7] || K), _n(i[9] || K), n) : new pt(K, K, K, K, K);
		}
		static file(t) {
			let n = K;
			if (Wt && (t = t.replace(/\\/g, Re)), t[0] === Re && t[1] === Re) {
				const i = t.indexOf(Re, 2);
				i === -1 ? (n = t.substring(2), t = Re) : (n = t.substring(2, i), t = t.substring(i) || Re);
			}
			return new pt("file", n, t, K, K);
		}
		static from(t, n) {
			return new pt(t.scheme, t.authority, t.path, t.query, t.fragment, n);
		}
		static joinPath(t, ...n) {
			if (!t.path) throw new Error(`[UriError]: cannot call joinPath on URI without path: ${t.toString()}`);
			let i;
			return Wt && t.scheme === "file" ? i = $n.file(de.join(ki(t, !0), ...n)).path : i = me.join(t.path, ...n), t.with({ path: i });
		}
		toString(t = !1) {
			return Li(this, t);
		}
		toJSON() {
			return this;
		}
		static revive(t) {
			if (t) {
				if (t instanceof $n) return t;
				{
					const n = new pt(t);
					return n._formatted = t.external ?? null, n._fsPath = t._sep === is ? t.fsPath ?? null : null, n;
				}
			} else return t;
		}
	};
	const is = Wt ? 1 : void 0;
	var pt = class extends Si {
		constructor() {
			super(...arguments), this._formatted = null, this._fsPath = null;
		}
		get fsPath() {
			return this._fsPath || (this._fsPath = ki(this, !1)), this._fsPath;
		}
		toString(e = !1) {
			return e ? Li(this, !0) : (this._formatted || (this._formatted = Li(this, !1)), this._formatted);
		}
		toJSON() {
			const e = { $mid: 1 };
			return this._fsPath && (e.fsPath = this._fsPath, e._sep = is), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
		}
	};
	const rs = {
		58: "%3A",
		47: "%2F",
		63: "%3F",
		35: "%23",
		91: "%5B",
		93: "%5D",
		64: "%40",
		33: "%21",
		36: "%24",
		38: "%26",
		39: "%27",
		40: "%28",
		41: "%29",
		42: "%2A",
		43: "%2B",
		44: "%2C",
		59: "%3B",
		61: "%3D",
		32: "%20"
	};
	function ss(e, t, n) {
		let i, r = -1;
		for (let s = 0; s < e.length; s++) {
			const a = e.charCodeAt(s);
			if (a >= 97 && a <= 122 || a >= 65 && a <= 90 || a >= 48 && a <= 57 || a === 45 || a === 46 || a === 95 || a === 126 || t && a === 47 || n && a === 91 || n && a === 93 || n && a === 58) r !== -1 && (i += encodeURIComponent(e.substring(r, s)), r = -1), i !== void 0 && (i += e.charAt(s));
			else {
				i === void 0 && (i = e.substr(0, s));
				const o = rs[a];
				o !== void 0 ? (r !== -1 && (i += encodeURIComponent(e.substring(r, s)), r = -1), i += o) : r === -1 && (r = s);
			}
		}
		return r !== -1 && (i += encodeURIComponent(e.substring(r))), i !== void 0 ? i : e;
	}
	function Uh(e) {
		let t = e.indexOf("?");
		const n = e.indexOf("#");
		if ((t === -1 || n !== -1 && n < t) && (t = n), t === -1) return e;
		let i = e.substring(0, t), r = t;
		for (; t < e.length; t++) {
			const s = e.charCodeAt(t);
			(s === 35 || s === 63) && (r < t && (i += e.substring(r, t)), i += rs[s], r = t + 1);
		}
		return r < e.length && (i += e.substring(r)), i;
	}
	function ki(e, t) {
		let n;
		return e.authority && e.path.length > 1 && e.scheme === "file" ? n = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? n = e.path.substr(1) : n = e.path[1].toLowerCase() + e.path.substr(2) : n = e.path, Wt && (n = n.replace(/\//g, "\\")), n;
	}
	function Li(e, t) {
		const n = t ? Uh : ss;
		let i = "", { scheme: r, authority: s, path: a, query: o, fragment: l } = e;
		if (r && (i += r, i += ":"), (s || r === "file") && (i += Re, i += Re), s) {
			let c = s.indexOf("@");
			if (c !== -1) {
				const u = s.substr(0, c);
				s = s.substr(c + 1), c = u.indexOf(":"), c === -1 ? i += n(u, !1, !1) : (i += n(u.substr(0, c), !1, !1), i += ":", i += n(u.substr(c + 1), !1, !1)), i += "@";
			}
			s = s.toLowerCase(), c = s.lastIndexOf(":"), c === -1 ? i += n(s, !1, !0) : (i += n(s.substr(0, c), !1, !0), i += s.substr(c));
		}
		if (a) {
			const c = r.toLowerCase();
			if (a.length >= 3 && a.charCodeAt(0) === 47 && a.charCodeAt(2) === 58) {
				const u = a.charCodeAt(1);
				u >= 65 && u <= 90 && c !== "http" && c !== "https" && (a = `/${String.fromCharCode(u + 32)}:${a.substr(3)}`);
			} else if (a.length >= 2 && a.charCodeAt(1) === 58) {
				const u = a.charCodeAt(0);
				u >= 65 && u <= 90 && c !== "http" && c !== "https" && (a = `${String.fromCharCode(u + 32)}:${a.substr(2)}`);
			}
			i += n(a, !0, !1);
		}
		return o && (i += "?", i += n(o, !1, !1)), l && (i += "#", i += t ? l : ss(l, !1, !1)), i;
	}
	function as(e) {
		try {
			return decodeURIComponent(e);
		} catch {
			return e.length > 3 ? e.substr(0, 3) + as(e.substr(3)) : e;
		}
	}
	const os = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
	function _n(e) {
		return e.match(os) ? e.replace(os, (t) => as(t)) : e;
	}
	var Ph = class Le extends V {
		constructor(t, n, i, r) {
			super(t, n, i, r), this.selectionStartLineNumber = t, this.selectionStartColumn = n, this.positionLineNumber = i, this.positionColumn = r;
		}
		toString() {
			return "[" + this.selectionStartLineNumber + "," + this.selectionStartColumn + " -> " + this.positionLineNumber + "," + this.positionColumn + "]";
		}
		equalsSelection(t) {
			return Le.selectionsEqual(this, t);
		}
		static selectionsEqual(t, n) {
			return t.selectionStartLineNumber === n.selectionStartLineNumber && t.selectionStartColumn === n.selectionStartColumn && t.positionLineNumber === n.positionLineNumber && t.positionColumn === n.positionColumn;
		}
		getDirection() {
			return this.selectionStartLineNumber === this.startLineNumber && this.selectionStartColumn === this.startColumn ? 0 : 1;
		}
		setEndPosition(t, n) {
			return this.getDirection() === 0 ? new Le(this.startLineNumber, this.startColumn, t, n) : new Le(t, n, this.startLineNumber, this.startColumn);
		}
		getPosition() {
			return new J(this.positionLineNumber, this.positionColumn);
		}
		getSelectionStart() {
			return new J(this.selectionStartLineNumber, this.selectionStartColumn);
		}
		setStartPosition(t, n) {
			return this.getDirection() === 0 ? new Le(t, n, this.endLineNumber, this.endColumn) : new Le(this.endLineNumber, this.endColumn, t, n);
		}
		static fromPositions(t, n = t) {
			return new Le(t.lineNumber, t.column, n.lineNumber, n.column);
		}
		static fromRange(t, n) {
			return n === 0 ? new Le(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : new Le(t.endLineNumber, t.endColumn, t.startLineNumber, t.startColumn);
		}
		static liftSelection(t) {
			return new Le(t.selectionStartLineNumber, t.selectionStartColumn, t.positionLineNumber, t.positionColumn);
		}
		static selectionsArrEqual(t, n) {
			if (t && !n || !t && n) return !1;
			if (!t && !n) return !0;
			if (t.length !== n.length) return !1;
			for (let i = 0, r = t.length; i < r; i++) if (!this.selectionsEqual(t[i], n[i])) return !1;
			return !0;
		}
		static isISelection(t) {
			return !!t && typeof t.selectionStartLineNumber == "number" && typeof t.selectionStartColumn == "number" && typeof t.positionLineNumber == "number" && typeof t.positionColumn == "number";
		}
		static createWithDirection(t, n, i, r, s) {
			return s === 0 ? new Le(t, n, i, r) : new Le(i, r, t, n);
		}
	};
	const ls = Object.create(null);
	function h(e, t) {
		if (mc(t)) {
			const n = ls[t];
			if (n === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
			t = n;
		}
		return ls[e] = t, { id: e };
	}
	const Wh = {
		add: h("add", 6e4),
		plus: h("plus", 6e4),
		gistNew: h("gist-new", 6e4),
		repoCreate: h("repo-create", 6e4),
		lightbulb: h("lightbulb", 60001),
		lightBulb: h("light-bulb", 60001),
		repo: h("repo", 60002),
		repoDelete: h("repo-delete", 60002),
		gistFork: h("gist-fork", 60003),
		repoForked: h("repo-forked", 60003),
		gitPullRequest: h("git-pull-request", 60004),
		gitPullRequestAbandoned: h("git-pull-request-abandoned", 60004),
		recordKeys: h("record-keys", 60005),
		keyboard: h("keyboard", 60005),
		tag: h("tag", 60006),
		gitPullRequestLabel: h("git-pull-request-label", 60006),
		tagAdd: h("tag-add", 60006),
		tagRemove: h("tag-remove", 60006),
		person: h("person", 60007),
		personFollow: h("person-follow", 60007),
		personOutline: h("person-outline", 60007),
		personFilled: h("person-filled", 60007),
		sourceControl: h("source-control", 60008),
		mirror: h("mirror", 60009),
		mirrorPublic: h("mirror-public", 60009),
		star: h("star", 60010),
		starAdd: h("star-add", 60010),
		starDelete: h("star-delete", 60010),
		starEmpty: h("star-empty", 60010),
		comment: h("comment", 60011),
		commentAdd: h("comment-add", 60011),
		alert: h("alert", 60012),
		warning: h("warning", 60012),
		search: h("search", 60013),
		searchSave: h("search-save", 60013),
		logOut: h("log-out", 60014),
		signOut: h("sign-out", 60014),
		logIn: h("log-in", 60015),
		signIn: h("sign-in", 60015),
		eye: h("eye", 60016),
		eyeUnwatch: h("eye-unwatch", 60016),
		eyeWatch: h("eye-watch", 60016),
		circleFilled: h("circle-filled", 60017),
		primitiveDot: h("primitive-dot", 60017),
		closeDirty: h("close-dirty", 60017),
		debugBreakpoint: h("debug-breakpoint", 60017),
		debugBreakpointDisabled: h("debug-breakpoint-disabled", 60017),
		debugHint: h("debug-hint", 60017),
		terminalDecorationSuccess: h("terminal-decoration-success", 60017),
		primitiveSquare: h("primitive-square", 60018),
		edit: h("edit", 60019),
		pencil: h("pencil", 60019),
		info: h("info", 60020),
		issueOpened: h("issue-opened", 60020),
		gistPrivate: h("gist-private", 60021),
		gitForkPrivate: h("git-fork-private", 60021),
		lock: h("lock", 60021),
		mirrorPrivate: h("mirror-private", 60021),
		close: h("close", 60022),
		removeClose: h("remove-close", 60022),
		x: h("x", 60022),
		repoSync: h("repo-sync", 60023),
		sync: h("sync", 60023),
		clone: h("clone", 60024),
		desktopDownload: h("desktop-download", 60024),
		beaker: h("beaker", 60025),
		microscope: h("microscope", 60025),
		vm: h("vm", 60026),
		deviceDesktop: h("device-desktop", 60026),
		file: h("file", 60027),
		more: h("more", 60028),
		ellipsis: h("ellipsis", 60028),
		kebabHorizontal: h("kebab-horizontal", 60028),
		mailReply: h("mail-reply", 60029),
		reply: h("reply", 60029),
		organization: h("organization", 60030),
		organizationFilled: h("organization-filled", 60030),
		organizationOutline: h("organization-outline", 60030),
		newFile: h("new-file", 60031),
		fileAdd: h("file-add", 60031),
		newFolder: h("new-folder", 60032),
		fileDirectoryCreate: h("file-directory-create", 60032),
		trash: h("trash", 60033),
		trashcan: h("trashcan", 60033),
		history: h("history", 60034),
		clock: h("clock", 60034),
		folder: h("folder", 60035),
		fileDirectory: h("file-directory", 60035),
		symbolFolder: h("symbol-folder", 60035),
		logoGithub: h("logo-github", 60036),
		markGithub: h("mark-github", 60036),
		github: h("github", 60036),
		terminal: h("terminal", 60037),
		console: h("console", 60037),
		repl: h("repl", 60037),
		zap: h("zap", 60038),
		symbolEvent: h("symbol-event", 60038),
		error: h("error", 60039),
		stop: h("stop", 60039),
		variable: h("variable", 60040),
		symbolVariable: h("symbol-variable", 60040),
		array: h("array", 60042),
		symbolArray: h("symbol-array", 60042),
		symbolModule: h("symbol-module", 60043),
		symbolPackage: h("symbol-package", 60043),
		symbolNamespace: h("symbol-namespace", 60043),
		symbolObject: h("symbol-object", 60043),
		symbolMethod: h("symbol-method", 60044),
		symbolFunction: h("symbol-function", 60044),
		symbolConstructor: h("symbol-constructor", 60044),
		symbolBoolean: h("symbol-boolean", 60047),
		symbolNull: h("symbol-null", 60047),
		symbolNumeric: h("symbol-numeric", 60048),
		symbolNumber: h("symbol-number", 60048),
		symbolStructure: h("symbol-structure", 60049),
		symbolStruct: h("symbol-struct", 60049),
		symbolParameter: h("symbol-parameter", 60050),
		symbolTypeParameter: h("symbol-type-parameter", 60050),
		symbolKey: h("symbol-key", 60051),
		symbolText: h("symbol-text", 60051),
		symbolReference: h("symbol-reference", 60052),
		goToFile: h("go-to-file", 60052),
		symbolEnum: h("symbol-enum", 60053),
		symbolValue: h("symbol-value", 60053),
		symbolRuler: h("symbol-ruler", 60054),
		symbolUnit: h("symbol-unit", 60054),
		activateBreakpoints: h("activate-breakpoints", 60055),
		archive: h("archive", 60056),
		arrowBoth: h("arrow-both", 60057),
		arrowDown: h("arrow-down", 60058),
		arrowLeft: h("arrow-left", 60059),
		arrowRight: h("arrow-right", 60060),
		arrowSmallDown: h("arrow-small-down", 60061),
		arrowSmallLeft: h("arrow-small-left", 60062),
		arrowSmallRight: h("arrow-small-right", 60063),
		arrowSmallUp: h("arrow-small-up", 60064),
		arrowUp: h("arrow-up", 60065),
		bell: h("bell", 60066),
		bold: h("bold", 60067),
		book: h("book", 60068),
		bookmark: h("bookmark", 60069),
		debugBreakpointConditionalUnverified: h("debug-breakpoint-conditional-unverified", 60070),
		debugBreakpointConditional: h("debug-breakpoint-conditional", 60071),
		debugBreakpointConditionalDisabled: h("debug-breakpoint-conditional-disabled", 60071),
		debugBreakpointDataUnverified: h("debug-breakpoint-data-unverified", 60072),
		debugBreakpointData: h("debug-breakpoint-data", 60073),
		debugBreakpointDataDisabled: h("debug-breakpoint-data-disabled", 60073),
		debugBreakpointLogUnverified: h("debug-breakpoint-log-unverified", 60074),
		debugBreakpointLog: h("debug-breakpoint-log", 60075),
		debugBreakpointLogDisabled: h("debug-breakpoint-log-disabled", 60075),
		briefcase: h("briefcase", 60076),
		broadcast: h("broadcast", 60077),
		browser: h("browser", 60078),
		bug: h("bug", 60079),
		calendar: h("calendar", 60080),
		caseSensitive: h("case-sensitive", 60081),
		check: h("check", 60082),
		checklist: h("checklist", 60083),
		chevronDown: h("chevron-down", 60084),
		chevronLeft: h("chevron-left", 60085),
		chevronRight: h("chevron-right", 60086),
		chevronUp: h("chevron-up", 60087),
		chromeClose: h("chrome-close", 60088),
		chromeMaximize: h("chrome-maximize", 60089),
		chromeMinimize: h("chrome-minimize", 60090),
		chromeRestore: h("chrome-restore", 60091),
		circleOutline: h("circle-outline", 60092),
		circle: h("circle", 60092),
		debugBreakpointUnverified: h("debug-breakpoint-unverified", 60092),
		terminalDecorationIncomplete: h("terminal-decoration-incomplete", 60092),
		circleSlash: h("circle-slash", 60093),
		circuitBoard: h("circuit-board", 60094),
		clearAll: h("clear-all", 60095),
		clippy: h("clippy", 60096),
		closeAll: h("close-all", 60097),
		cloudDownload: h("cloud-download", 60098),
		cloudUpload: h("cloud-upload", 60099),
		code: h("code", 60100),
		collapseAll: h("collapse-all", 60101),
		colorMode: h("color-mode", 60102),
		commentDiscussion: h("comment-discussion", 60103),
		creditCard: h("credit-card", 60105),
		dash: h("dash", 60108),
		dashboard: h("dashboard", 60109),
		database: h("database", 60110),
		debugContinue: h("debug-continue", 60111),
		debugDisconnect: h("debug-disconnect", 60112),
		debugPause: h("debug-pause", 60113),
		debugRestart: h("debug-restart", 60114),
		debugStart: h("debug-start", 60115),
		debugStepInto: h("debug-step-into", 60116),
		debugStepOut: h("debug-step-out", 60117),
		debugStepOver: h("debug-step-over", 60118),
		debugStop: h("debug-stop", 60119),
		debug: h("debug", 60120),
		deviceCameraVideo: h("device-camera-video", 60121),
		deviceCamera: h("device-camera", 60122),
		deviceMobile: h("device-mobile", 60123),
		diffAdded: h("diff-added", 60124),
		diffIgnored: h("diff-ignored", 60125),
		diffModified: h("diff-modified", 60126),
		diffRemoved: h("diff-removed", 60127),
		diffRenamed: h("diff-renamed", 60128),
		diff: h("diff", 60129),
		diffSidebyside: h("diff-sidebyside", 60129),
		discard: h("discard", 60130),
		editorLayout: h("editor-layout", 60131),
		emptyWindow: h("empty-window", 60132),
		exclude: h("exclude", 60133),
		extensions: h("extensions", 60134),
		eyeClosed: h("eye-closed", 60135),
		fileBinary: h("file-binary", 60136),
		fileCode: h("file-code", 60137),
		fileMedia: h("file-media", 60138),
		filePdf: h("file-pdf", 60139),
		fileSubmodule: h("file-submodule", 60140),
		fileSymlinkDirectory: h("file-symlink-directory", 60141),
		fileSymlinkFile: h("file-symlink-file", 60142),
		fileZip: h("file-zip", 60143),
		files: h("files", 60144),
		filter: h("filter", 60145),
		flame: h("flame", 60146),
		foldDown: h("fold-down", 60147),
		foldUp: h("fold-up", 60148),
		fold: h("fold", 60149),
		folderActive: h("folder-active", 60150),
		folderOpened: h("folder-opened", 60151),
		gear: h("gear", 60152),
		gift: h("gift", 60153),
		gistSecret: h("gist-secret", 60154),
		gist: h("gist", 60155),
		gitCommit: h("git-commit", 60156),
		gitCompare: h("git-compare", 60157),
		compareChanges: h("compare-changes", 60157),
		gitMerge: h("git-merge", 60158),
		githubAction: h("github-action", 60159),
		githubAlt: h("github-alt", 60160),
		globe: h("globe", 60161),
		grabber: h("grabber", 60162),
		graph: h("graph", 60163),
		gripper: h("gripper", 60164),
		heart: h("heart", 60165),
		home: h("home", 60166),
		horizontalRule: h("horizontal-rule", 60167),
		hubot: h("hubot", 60168),
		inbox: h("inbox", 60169),
		issueReopened: h("issue-reopened", 60171),
		issues: h("issues", 60172),
		italic: h("italic", 60173),
		jersey: h("jersey", 60174),
		json: h("json", 60175),
		bracket: h("bracket", 60175),
		kebabVertical: h("kebab-vertical", 60176),
		key: h("key", 60177),
		law: h("law", 60178),
		lightbulbAutofix: h("lightbulb-autofix", 60179),
		linkExternal: h("link-external", 60180),
		link: h("link", 60181),
		listOrdered: h("list-ordered", 60182),
		listUnordered: h("list-unordered", 60183),
		liveShare: h("live-share", 60184),
		loading: h("loading", 60185),
		location: h("location", 60186),
		mailRead: h("mail-read", 60187),
		mail: h("mail", 60188),
		markdown: h("markdown", 60189),
		megaphone: h("megaphone", 60190),
		mention: h("mention", 60191),
		milestone: h("milestone", 60192),
		gitPullRequestMilestone: h("git-pull-request-milestone", 60192),
		mortarBoard: h("mortar-board", 60193),
		move: h("move", 60194),
		multipleWindows: h("multiple-windows", 60195),
		mute: h("mute", 60196),
		noNewline: h("no-newline", 60197),
		note: h("note", 60198),
		octoface: h("octoface", 60199),
		openPreview: h("open-preview", 60200),
		package: h("package", 60201),
		paintcan: h("paintcan", 60202),
		pin: h("pin", 60203),
		play: h("play", 60204),
		run: h("run", 60204),
		plug: h("plug", 60205),
		preserveCase: h("preserve-case", 60206),
		preview: h("preview", 60207),
		project: h("project", 60208),
		pulse: h("pulse", 60209),
		question: h("question", 60210),
		quote: h("quote", 60211),
		radioTower: h("radio-tower", 60212),
		reactions: h("reactions", 60213),
		references: h("references", 60214),
		refresh: h("refresh", 60215),
		regex: h("regex", 60216),
		remoteExplorer: h("remote-explorer", 60217),
		remote: h("remote", 60218),
		remove: h("remove", 60219),
		replaceAll: h("replace-all", 60220),
		replace: h("replace", 60221),
		repoClone: h("repo-clone", 60222),
		repoForcePush: h("repo-force-push", 60223),
		repoPull: h("repo-pull", 60224),
		repoPush: h("repo-push", 60225),
		report: h("report", 60226),
		requestChanges: h("request-changes", 60227),
		rocket: h("rocket", 60228),
		rootFolderOpened: h("root-folder-opened", 60229),
		rootFolder: h("root-folder", 60230),
		rss: h("rss", 60231),
		ruby: h("ruby", 60232),
		saveAll: h("save-all", 60233),
		saveAs: h("save-as", 60234),
		save: h("save", 60235),
		screenFull: h("screen-full", 60236),
		screenNormal: h("screen-normal", 60237),
		searchStop: h("search-stop", 60238),
		server: h("server", 60240),
		settingsGear: h("settings-gear", 60241),
		settings: h("settings", 60242),
		shield: h("shield", 60243),
		smiley: h("smiley", 60244),
		sortPrecedence: h("sort-precedence", 60245),
		splitHorizontal: h("split-horizontal", 60246),
		splitVertical: h("split-vertical", 60247),
		squirrel: h("squirrel", 60248),
		starFull: h("star-full", 60249),
		starHalf: h("star-half", 60250),
		symbolClass: h("symbol-class", 60251),
		symbolColor: h("symbol-color", 60252),
		symbolConstant: h("symbol-constant", 60253),
		symbolEnumMember: h("symbol-enum-member", 60254),
		symbolField: h("symbol-field", 60255),
		symbolFile: h("symbol-file", 60256),
		symbolInterface: h("symbol-interface", 60257),
		symbolKeyword: h("symbol-keyword", 60258),
		symbolMisc: h("symbol-misc", 60259),
		symbolOperator: h("symbol-operator", 60260),
		symbolProperty: h("symbol-property", 60261),
		wrench: h("wrench", 60261),
		wrenchSubaction: h("wrench-subaction", 60261),
		symbolSnippet: h("symbol-snippet", 60262),
		tasklist: h("tasklist", 60263),
		telescope: h("telescope", 60264),
		textSize: h("text-size", 60265),
		threeBars: h("three-bars", 60266),
		thumbsdown: h("thumbsdown", 60267),
		thumbsup: h("thumbsup", 60268),
		tools: h("tools", 60269),
		triangleDown: h("triangle-down", 60270),
		triangleLeft: h("triangle-left", 60271),
		triangleRight: h("triangle-right", 60272),
		triangleUp: h("triangle-up", 60273),
		twitter: h("twitter", 60274),
		unfold: h("unfold", 60275),
		unlock: h("unlock", 60276),
		unmute: h("unmute", 60277),
		unverified: h("unverified", 60278),
		verified: h("verified", 60279),
		versions: h("versions", 60280),
		vmActive: h("vm-active", 60281),
		vmOutline: h("vm-outline", 60282),
		vmRunning: h("vm-running", 60283),
		watch: h("watch", 60284),
		whitespace: h("whitespace", 60285),
		wholeWord: h("whole-word", 60286),
		window: h("window", 60287),
		wordWrap: h("word-wrap", 60288),
		zoomIn: h("zoom-in", 60289),
		zoomOut: h("zoom-out", 60290),
		listFilter: h("list-filter", 60291),
		listFlat: h("list-flat", 60292),
		listSelection: h("list-selection", 60293),
		selection: h("selection", 60293),
		listTree: h("list-tree", 60294),
		debugBreakpointFunctionUnverified: h("debug-breakpoint-function-unverified", 60295),
		debugBreakpointFunction: h("debug-breakpoint-function", 60296),
		debugBreakpointFunctionDisabled: h("debug-breakpoint-function-disabled", 60296),
		debugStackframeActive: h("debug-stackframe-active", 60297),
		circleSmallFilled: h("circle-small-filled", 60298),
		debugStackframeDot: h("debug-stackframe-dot", 60298),
		terminalDecorationMark: h("terminal-decoration-mark", 60298),
		debugStackframe: h("debug-stackframe", 60299),
		debugStackframeFocused: h("debug-stackframe-focused", 60299),
		debugBreakpointUnsupported: h("debug-breakpoint-unsupported", 60300),
		symbolString: h("symbol-string", 60301),
		debugReverseContinue: h("debug-reverse-continue", 60302),
		debugStepBack: h("debug-step-back", 60303),
		debugRestartFrame: h("debug-restart-frame", 60304),
		debugAlt: h("debug-alt", 60305),
		callIncoming: h("call-incoming", 60306),
		callOutgoing: h("call-outgoing", 60307),
		menu: h("menu", 60308),
		expandAll: h("expand-all", 60309),
		feedback: h("feedback", 60310),
		gitPullRequestReviewer: h("git-pull-request-reviewer", 60310),
		groupByRefType: h("group-by-ref-type", 60311),
		ungroupByRefType: h("ungroup-by-ref-type", 60312),
		account: h("account", 60313),
		gitPullRequestAssignee: h("git-pull-request-assignee", 60313),
		bellDot: h("bell-dot", 60314),
		debugConsole: h("debug-console", 60315),
		library: h("library", 60316),
		output: h("output", 60317),
		runAll: h("run-all", 60318),
		syncIgnored: h("sync-ignored", 60319),
		pinned: h("pinned", 60320),
		githubInverted: h("github-inverted", 60321),
		serverProcess: h("server-process", 60322),
		serverEnvironment: h("server-environment", 60323),
		pass: h("pass", 60324),
		issueClosed: h("issue-closed", 60324),
		stopCircle: h("stop-circle", 60325),
		playCircle: h("play-circle", 60326),
		record: h("record", 60327),
		debugAltSmall: h("debug-alt-small", 60328),
		vmConnect: h("vm-connect", 60329),
		cloud: h("cloud", 60330),
		merge: h("merge", 60331),
		export: h("export", 60332),
		graphLeft: h("graph-left", 60333),
		magnet: h("magnet", 60334),
		notebook: h("notebook", 60335),
		redo: h("redo", 60336),
		checkAll: h("check-all", 60337),
		pinnedDirty: h("pinned-dirty", 60338),
		passFilled: h("pass-filled", 60339),
		circleLargeFilled: h("circle-large-filled", 60340),
		circleLarge: h("circle-large", 60341),
		circleLargeOutline: h("circle-large-outline", 60341),
		combine: h("combine", 60342),
		gather: h("gather", 60342),
		table: h("table", 60343),
		variableGroup: h("variable-group", 60344),
		typeHierarchy: h("type-hierarchy", 60345),
		typeHierarchySub: h("type-hierarchy-sub", 60346),
		typeHierarchySuper: h("type-hierarchy-super", 60347),
		gitPullRequestCreate: h("git-pull-request-create", 60348),
		runAbove: h("run-above", 60349),
		runBelow: h("run-below", 60350),
		notebookTemplate: h("notebook-template", 60351),
		debugRerun: h("debug-rerun", 60352),
		workspaceTrusted: h("workspace-trusted", 60353),
		workspaceUntrusted: h("workspace-untrusted", 60354),
		workspaceUnknown: h("workspace-unknown", 60355),
		terminalCmd: h("terminal-cmd", 60356),
		terminalDebian: h("terminal-debian", 60357),
		terminalLinux: h("terminal-linux", 60358),
		terminalPowershell: h("terminal-powershell", 60359),
		terminalTmux: h("terminal-tmux", 60360),
		terminalUbuntu: h("terminal-ubuntu", 60361),
		terminalBash: h("terminal-bash", 60362),
		arrowSwap: h("arrow-swap", 60363),
		copy: h("copy", 60364),
		personAdd: h("person-add", 60365),
		filterFilled: h("filter-filled", 60366),
		wand: h("wand", 60367),
		debugLineByLine: h("debug-line-by-line", 60368),
		inspect: h("inspect", 60369),
		layers: h("layers", 60370),
		layersDot: h("layers-dot", 60371),
		layersActive: h("layers-active", 60372),
		compass: h("compass", 60373),
		compassDot: h("compass-dot", 60374),
		compassActive: h("compass-active", 60375),
		azure: h("azure", 60376),
		issueDraft: h("issue-draft", 60377),
		gitPullRequestClosed: h("git-pull-request-closed", 60378),
		gitPullRequestDraft: h("git-pull-request-draft", 60379),
		debugAll: h("debug-all", 60380),
		debugCoverage: h("debug-coverage", 60381),
		runErrors: h("run-errors", 60382),
		folderLibrary: h("folder-library", 60383),
		debugContinueSmall: h("debug-continue-small", 60384),
		beakerStop: h("beaker-stop", 60385),
		graphLine: h("graph-line", 60386),
		graphScatter: h("graph-scatter", 60387),
		pieChart: h("pie-chart", 60388),
		bracketDot: h("bracket-dot", 60389),
		bracketError: h("bracket-error", 60390),
		lockSmall: h("lock-small", 60391),
		azureDevops: h("azure-devops", 60392),
		verifiedFilled: h("verified-filled", 60393),
		newline: h("newline", 60394),
		layout: h("layout", 60395),
		layoutActivitybarLeft: h("layout-activitybar-left", 60396),
		layoutActivitybarRight: h("layout-activitybar-right", 60397),
		layoutPanelLeft: h("layout-panel-left", 60398),
		layoutPanelCenter: h("layout-panel-center", 60399),
		layoutPanelJustify: h("layout-panel-justify", 60400),
		layoutPanelRight: h("layout-panel-right", 60401),
		layoutPanel: h("layout-panel", 60402),
		layoutSidebarLeft: h("layout-sidebar-left", 60403),
		layoutSidebarRight: h("layout-sidebar-right", 60404),
		layoutStatusbar: h("layout-statusbar", 60405),
		layoutMenubar: h("layout-menubar", 60406),
		layoutCentered: h("layout-centered", 60407),
		target: h("target", 60408),
		indent: h("indent", 60409),
		recordSmall: h("record-small", 60410),
		errorSmall: h("error-small", 60411),
		terminalDecorationError: h("terminal-decoration-error", 60411),
		arrowCircleDown: h("arrow-circle-down", 60412),
		arrowCircleLeft: h("arrow-circle-left", 60413),
		arrowCircleRight: h("arrow-circle-right", 60414),
		arrowCircleUp: h("arrow-circle-up", 60415),
		layoutSidebarRightOff: h("layout-sidebar-right-off", 60416),
		layoutPanelOff: h("layout-panel-off", 60417),
		layoutSidebarLeftOff: h("layout-sidebar-left-off", 60418),
		blank: h("blank", 60419),
		heartFilled: h("heart-filled", 60420),
		map: h("map", 60421),
		mapHorizontal: h("map-horizontal", 60421),
		foldHorizontal: h("fold-horizontal", 60421),
		mapFilled: h("map-filled", 60422),
		mapHorizontalFilled: h("map-horizontal-filled", 60422),
		foldHorizontalFilled: h("fold-horizontal-filled", 60422),
		circleSmall: h("circle-small", 60423),
		bellSlash: h("bell-slash", 60424),
		bellSlashDot: h("bell-slash-dot", 60425),
		commentUnresolved: h("comment-unresolved", 60426),
		gitPullRequestGoToChanges: h("git-pull-request-go-to-changes", 60427),
		gitPullRequestNewChanges: h("git-pull-request-new-changes", 60428),
		searchFuzzy: h("search-fuzzy", 60429),
		commentDraft: h("comment-draft", 60430),
		send: h("send", 60431),
		sparkle: h("sparkle", 60432),
		insert: h("insert", 60433),
		mic: h("mic", 60434),
		thumbsdownFilled: h("thumbsdown-filled", 60435),
		thumbsupFilled: h("thumbsup-filled", 60436),
		coffee: h("coffee", 60437),
		snake: h("snake", 60438),
		game: h("game", 60439),
		vr: h("vr", 60440),
		chip: h("chip", 60441),
		piano: h("piano", 60442),
		music: h("music", 60443),
		micFilled: h("mic-filled", 60444),
		repoFetch: h("repo-fetch", 60445),
		copilot: h("copilot", 60446),
		lightbulbSparkle: h("lightbulb-sparkle", 60447),
		robot: h("robot", 60448),
		sparkleFilled: h("sparkle-filled", 60449),
		diffSingle: h("diff-single", 60450),
		diffMultiple: h("diff-multiple", 60451),
		surroundWith: h("surround-with", 60452),
		share: h("share", 60453),
		gitStash: h("git-stash", 60454),
		gitStashApply: h("git-stash-apply", 60455),
		gitStashPop: h("git-stash-pop", 60456),
		vscode: h("vscode", 60457),
		vscodeInsiders: h("vscode-insiders", 60458),
		codeOss: h("code-oss", 60459),
		runCoverage: h("run-coverage", 60460),
		runAllCoverage: h("run-all-coverage", 60461),
		coverage: h("coverage", 60462),
		githubProject: h("github-project", 60463),
		mapVertical: h("map-vertical", 60464),
		foldVertical: h("fold-vertical", 60464),
		mapVerticalFilled: h("map-vertical-filled", 60465),
		foldVerticalFilled: h("fold-vertical-filled", 60465),
		goToSearch: h("go-to-search", 60466),
		percentage: h("percentage", 60467),
		sortPercentage: h("sort-percentage", 60467),
		attach: h("attach", 60468),
		goToEditingSession: h("go-to-editing-session", 60469),
		editSession: h("edit-session", 60470),
		codeReview: h("code-review", 60471),
		copilotWarning: h("copilot-warning", 60472),
		python: h("python", 60473),
		copilotLarge: h("copilot-large", 60474),
		copilotWarningLarge: h("copilot-warning-large", 60475),
		keyboardTab: h("keyboard-tab", 60476),
		copilotBlocked: h("copilot-blocked", 60477),
		copilotNotConnected: h("copilot-not-connected", 60478),
		flag: h("flag", 60479),
		lightbulbEmpty: h("lightbulb-empty", 60480),
		symbolMethodArrow: h("symbol-method-arrow", 60481),
		copilotUnavailable: h("copilot-unavailable", 60482),
		repoPinned: h("repo-pinned", 60483),
		keyboardTabAbove: h("keyboard-tab-above", 60484),
		keyboardTabBelow: h("keyboard-tab-below", 60485),
		gitPullRequestDone: h("git-pull-request-done", 60486),
		mcp: h("mcp", 60487),
		extensionsLarge: h("extensions-large", 60488),
		layoutPanelDock: h("layout-panel-dock", 60489),
		layoutSidebarLeftDock: h("layout-sidebar-left-dock", 60490),
		layoutSidebarRightDock: h("layout-sidebar-right-dock", 60491),
		copilotInProgress: h("copilot-in-progress", 60492),
		copilotError: h("copilot-error", 60493),
		copilotSuccess: h("copilot-success", 60494),
		chatSparkle: h("chat-sparkle", 60495),
		searchSparkle: h("search-sparkle", 60496),
		editSparkle: h("edit-sparkle", 60497),
		copilotSnooze: h("copilot-snooze", 60498),
		sendToRemoteAgent: h("send-to-remote-agent", 60499),
		commentDiscussionSparkle: h("comment-discussion-sparkle", 60500),
		chatSparkleWarning: h("chat-sparkle-warning", 60501),
		chatSparkleError: h("chat-sparkle-error", 60502),
		collection: h("collection", 60503),
		newCollection: h("new-collection", 60504),
		thinking: h("thinking", 60505),
		build: h("build", 60506),
		commentDiscussionQuote: h("comment-discussion-quote", 60507),
		cursor: h("cursor", 60508),
		eraser: h("eraser", 60509),
		fileText: h("file-text", 60510),
		quotes: h("quotes", 60512),
		rename: h("rename", 60513),
		runWithDeps: h("run-with-deps", 60514),
		debugConnected: h("debug-connected", 60515),
		strikethrough: h("strikethrough", 60516),
		openInProduct: h("open-in-product", 60517),
		indexZero: h("index-zero", 60518),
		agent: h("agent", 60519),
		editCode: h("edit-code", 60520),
		repoSelected: h("repo-selected", 60521),
		skip: h("skip", 60522),
		mergeInto: h("merge-into", 60523),
		gitBranchChanges: h("git-branch-changes", 60524),
		gitBranchStagedChanges: h("git-branch-staged-changes", 60525),
		gitBranchConflicts: h("git-branch-conflicts", 60526),
		gitBranch: h("git-branch", 60527),
		gitBranchCreate: h("git-branch-create", 60527),
		gitBranchDelete: h("git-branch-delete", 60527),
		searchLarge: h("search-large", 60528),
		terminalGitBash: h("terminal-git-bash", 60529),
		windowActive: h("window-active", 60530),
		forward: h("forward", 60531),
		download: h("download", 60532),
		clockface: h("clockface", 60533),
		unarchive: h("unarchive", 60534),
		sessionInProgress: h("session-in-progress", 60535),
		collectionSmall: h("collection-small", 60536),
		vmSmall: h("vm-small", 60537),
		cloudSmall: h("cloud-small", 60538),
		addSmall: h("add-small", 60539),
		removeSmall: h("remove-small", 60540),
		worktreeSmall: h("worktree-small", 60541),
		worktree: h("worktree", 60542),
		screenCut: h("screen-cut", 60543),
		ask: h("ask", 60544),
		openai: h("openai", 60545),
		claude: h("claude", 60546),
		openInWindow: h("open-in-window", 60547),
		newSession: h("new-session", 60548),
		terminalSecure: h("terminal-secure", 60549),
		chatImport: h("chat-import", 60550),
		chatExport: h("chat-export", 60551),
		shareWindow: h("share-window", 60552),
		circleSlashCompact: h("circle-slash-compact", 60553),
		copilotCompact: h("copilot-compact", 60554),
		folderOpenedCompact: h("folder-opened-compact", 60555),
		folderCompact: h("folder-compact", 60556),
		gearCompact: h("gear-compact", 60557),
		gitBranchCompact: h("git-branch-compact", 60558),
		libraryCompact: h("library-compact", 60559),
		recordKeysCompact: h("record-keys-compact", 60560),
		remoteCompact: h("remote-compact", 60561),
		repoForkedCompact: h("repo-forked-compact", 60562),
		repoCompact: h("repo-compact", 60563),
		shieldCompact: h("shield-compact", 60564),
		sparkleCompact: h("sparkle-compact", 60565),
		symbolColorCompact: h("symbol-color-compact", 60566),
		windowCompact: h("window-compact", 60567),
		errorCompact: h("error-compact", 60568),
		warningCompact: h("warning-compact", 60569),
		passCompact: h("pass-compact", 60570),
		important: h("important", 60571),
		importantCompact: h("important-compact", 60572),
		rocketCompact: h("rocket-compact", 60573),
		unpin: h("unpin", 60574),
		addCompact: h("add-compact", 60575),
		attachCompact: h("attach-compact", 60576),
		beakerCompact: h("beaker-compact", 60577),
		checkCompact: h("check-compact", 60578),
		checklistCompact: h("checklist-compact", 60579),
		chevronDownCompact: h("chevron-down-compact", 60580),
		chevronLeftCompact: h("chevron-left-compact", 60581),
		chevronRightCompact: h("chevron-right-compact", 60582),
		chevronUpCompact: h("chevron-up-compact", 60583),
		circleFilledCompact: h("circle-filled-compact", 60584),
		circleSmallFilledCompact: h("circle-small-filled-compact", 60585),
		closeCompact: h("close-compact", 60586),
		collapseAllCompact: h("collapse-all-compact", 60587),
		commentCompact: h("comment-compact", 60588),
		commentUnresolvedCompact: h("comment-unresolved-compact", 60589),
		debugConnectedCompact: h("debug-connected-compact", 60590),
		debugDisconnectCompact: h("debug-disconnect-compact", 60591),
		editCompact: h("edit-compact", 60592),
		fileMediaCompact: h("file-media-compact", 60593),
		gitFetch: h("git-fetch", 60594),
		lightbulbCompact: h("lightbulb-compact", 60595),
		loadingCompact: h("loading-compact", 60596),
		passFilledCompact: h("pass-filled-compact", 60597),
		projectCompact: h("project-compact", 60598),
		refreshCompact: h("refresh-compact", 60599),
		searchCompact: h("search-compact", 60600),
		sessionInProgressCompact: h("session-in-progress-compact", 60601),
		syncCompact: h("sync-compact", 60602),
		terminalCompact: h("terminal-compact", 60603),
		vmPending: h("vm-pending", 60604),
		worktreeCompact: h("worktree-compact", 60605),
		developerTools: h("developer-tools", 60606),
		cloudCompact: h("cloud-compact", 60607),
		agentCompact: h("agent-compact", 60608),
		askCompact: h("ask-compact", 60609),
		settingsCompact: h("settings-compact", 60610),
		vmCompact: h("vm-compact", 60611),
		runCompact: h("run-compact", 60612),
		gitPullRequestComment: h("git-pull-request-comment", 60613),
		gitPullRequestError: h("git-pull-request-error", 60614),
		rightPanelHide: h("right-panel-hide", 60615),
		rightPanelShow: h("right-panel-show", 60616),
		vscodeInsidersOutline: h("vscode-insiders-outline", 60617),
		vscodeOutline: h("vscode-outline", 60618),
		voiceMode: h("voice-mode", 60619),
		voiceModeCompact: h("voice-mode-compact", 60620),
		micDownload: h("mic-download", 60621),
		micDownloadCompact: h("mic-download-compact", 60622),
		voiceModeDownload: h("voice-mode-download", 60623),
		voiceModeDownloadCompact: h("voice-mode-download-compact", 60624),
		googleGemini: h("google-gemini", 60625),
		kimi: h("kimi", 60626),
		microsoft: h("microsoft", 60627),
		fish1Happy: h("fish1-happy", 60628),
		fish1Neutral: h("fish1-neutral", 60629),
		fish1Sad: h("fish1-sad", 60630),
		fish1VerySad: h("fish1-very-sad", 60631),
		fish2Happy: h("fish2-happy", 60632),
		fish2Neutral: h("fish2-neutral", 60633),
		fish2Sad: h("fish2-sad", 60634),
		fish2VerySad: h("fish2-very-sad", 60635),
		fish3Happy: h("fish3-happy", 60636),
		fish3Neutral: h("fish3-neutral", 60637),
		fish3Sad: h("fish3-sad", 60638),
		fish3VerySad: h("fish3-very-sad", 60639),
		fish4Happy: h("fish4-happy", 60640),
		fish4Neutral: h("fish4-neutral", 60641),
		fish4Sad: h("fish4-sad", 60642),
		fish4VerySad: h("fish4-very-sad", 60643),
		personVoice: h("person-voice", 60644),
		personVoiceCompact: h("person-voice-compact", 60645),
		personVoiceFilled: h("person-voice-filled", 60646),
		personVoiceFilledCompact: h("person-voice-filled-compact", 60647),
		cloudDownloadCompact: h("cloud-download-compact", 60648),
		cloudUploadCompact: h("cloud-upload-compact", 60649),
		micCompact: h("mic-compact", 60650),
		arrowUpCompact: h("arrow-up-compact", 60651),
		xai: h("xai", 60652),
		arrowCircleUpSparkle: h("arrow-circle-up-sparkle", 60653),
		closeSmall: h("close-small", 60654),
		bookCompact: h("book-compact", 60655),
		micOff: h("mic-off", 60656),
		micOffCompact: h("mic-off-compact", 60657),
		copilotDot: h("copilot-dot", 60658),
		copilotDotCompact: h("copilot-dot-compact", 60659),
		layoutDensityCompact: h("layout-density-compact", 60660),
		layoutDensityDefault: h("layout-density-default", 60661),
		gripperCorner: h("gripper-corner", 60662),
		meteredConnection: h("metered-connection", 60663),
		reportQuestion: h("report-question", 60664),
		trophy: h("trophy", 60665)
	}, qh = {
		dialogError: h("dialog-error", "error"),
		dialogWarning: h("dialog-warning", "warning"),
		dialogInfo: h("dialog-info", "info"),
		dialogClose: h("dialog-close", "close"),
		treeItemExpanded: h("tree-item-expanded", "chevron-down"),
		treeFilterOnTypeOn: h("tree-filter-on-type-on", "list-filter"),
		treeFilterOnTypeOff: h("tree-filter-on-type-off", "list-selection"),
		treeFilterClear: h("tree-filter-clear", "close"),
		treeItemLoading: h("tree-item-loading", "loading"),
		menuSelection: h("menu-selection", "check"),
		menuSubmenu: h("menu-submenu", "chevron-right"),
		menuBarMore: h("menubar-more", "more"),
		scrollbarButtonLeft: h("scrollbar-button-left", "triangle-left"),
		scrollbarButtonRight: h("scrollbar-button-right", "triangle-right"),
		scrollbarButtonUp: h("scrollbar-button-up", "triangle-up"),
		scrollbarButtonDown: h("scrollbar-button-down", "triangle-down"),
		toolBarMore: h("toolbar-more", "more"),
		quickInputBack: h("quick-input-back", "arrow-left"),
		dropDownButton: h("drop-down-button", 60084),
		symbolCustomColor: h("symbol-customcolor", 60252),
		exportIcon: h("export", 60332),
		workspaceUnspecified: h("workspace-unspecified", 60355),
		newLine: h("newline", 60394),
		thumbsDownFilled: h("thumbsdown-filled", 60435),
		thumbsUpFilled: h("thumbsup-filled", 60436),
		gitFetch: h("git-fetch", 60445),
		lightbulbSparkleAutofix: h("lightbulb-sparkle-autofix", 60447),
		debugBreakpointPending: h("debug-breakpoint-pending", 60377),
		chatImport: h("chat-import", 60550),
		chatExport: h("chat-export", 60551),
		compare: h("compare", 60666),
		gitBranchCheckout: h("git-branch-checkout", 60667)
	}, O = {
		...Wh,
		...qh
	};
	var Oh = class {
		constructor() {
			this._tokenizationSupports = /* @__PURE__ */ new Map(), this._factories = /* @__PURE__ */ new Map(), this._onDidChange = new xe(), this.onDidChange = this._onDidChange.event, this._colorMap = null;
		}
		handleChange(e) {
			this._onDidChange.fire({
				changedLanguages: e,
				changedColorMap: !1
			});
		}
		register(e, t) {
			return this._tokenizationSupports.set(e, t), this.handleChange([e]), lt(() => {
				this._tokenizationSupports.get(e) === t && (this._tokenizationSupports.delete(e), this.handleChange([e]));
			});
		}
		get(e) {
			return this._tokenizationSupports.get(e) || null;
		}
		registerFactory(e, t) {
			this._factories.get(e)?.dispose();
			const n = new Fh(this, e, t);
			return this._factories.set(e, n), lt(() => {
				const i = this._factories.get(e);
				!i || i !== n || (this._factories.delete(e), i.dispose());
			});
		}
		async getOrCreate(e) {
			const t = this.get(e);
			if (t) return t;
			const n = this._factories.get(e);
			return !n || n.isResolved ? null : (await n.resolve(), this.get(e));
		}
		isResolved(e) {
			if (this.get(e)) return !0;
			const t = this._factories.get(e);
			return !!(!t || t.isResolved);
		}
		setColorMap(e) {
			this._colorMap = e, this._onDidChange.fire({
				changedLanguages: Array.from(this._tokenizationSupports.keys()),
				changedColorMap: !0
			});
		}
		getColorMap() {
			return this._colorMap;
		}
		getDefaultBackground() {
			return this._colorMap && this._colorMap.length > 2 ? this._colorMap[2] : null;
		}
	}, Fh = class extends ct {
		get isResolved() {
			return this._isResolved;
		}
		constructor(e, t, n) {
			super(), this._registry = e, this._languageId = t, this._factory = n, this._isDisposed = !1, this._resolvePromise = null, this._isResolved = !1;
		}
		dispose() {
			this._isDisposed = !0, super.dispose();
		}
		async resolve() {
			return this._resolvePromise || (this._resolvePromise = this._create()), this._resolvePromise;
		}
		async _create() {
			const e = await this._factory.tokenizationSupport;
			this._isResolved = !0, e && !this._isDisposed && this._register(this._registry.register(this._languageId, e));
		}
	}, Bh = class {
		constructor(e, t, n) {
			this.offset = e, this.type = t, this.language = n, this._tokenBrand = void 0;
		}
		toString() {
			return "(" + this.offset + ", " + this.type + ")";
		}
	}, cs;
	(function(e) {
		e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease";
	})(cs || (cs = {}));
	var hs;
	(function(e) {
		const t = /* @__PURE__ */ new Map();
		t.set(0, O.symbolMethod), t.set(1, O.symbolFunction), t.set(2, O.symbolConstructor), t.set(3, O.symbolField), t.set(4, O.symbolVariable), t.set(5, O.symbolClass), t.set(6, O.symbolStruct), t.set(7, O.symbolInterface), t.set(8, O.symbolModule), t.set(9, O.symbolProperty), t.set(10, O.symbolEvent), t.set(11, O.symbolOperator), t.set(12, O.symbolUnit), t.set(13, O.symbolValue), t.set(15, O.symbolEnum), t.set(14, O.symbolConstant), t.set(16, O.symbolEnumMember), t.set(17, O.symbolKeyword), t.set(28, O.symbolSnippet), t.set(18, O.symbolText), t.set(19, O.symbolColor), t.set(20, O.symbolFile), t.set(21, O.symbolReference), t.set(22, O.symbolCustomColor), t.set(23, O.symbolFolder), t.set(24, O.symbolTypeParameter), t.set(25, O.account), t.set(26, O.issues), t.set(27, O.tools);
		function n(a) {
			let o = t.get(a);
			return o || (console.info("No codicon found for CompletionItemKind " + a), o = O.symbolProperty), o;
		}
		e.toIcon = n;
		function i(a) {
			switch (a) {
				case 0: return F(785, "Method");
				case 1: return F(786, "Function");
				case 2: return F(787, "Constructor");
				case 3: return F(788, "Field");
				case 4: return F(789, "Variable");
				case 5: return F(790, "Class");
				case 6: return F(791, "Struct");
				case 7: return F(792, "Interface");
				case 8: return F(793, "Module");
				case 9: return F(794, "Property");
				case 10: return F(795, "Event");
				case 11: return F(796, "Operator");
				case 12: return F(797, "Unit");
				case 13: return F(798, "Value");
				case 14: return F(799, "Constant");
				case 15: return F(800, "Enum");
				case 16: return F(801, "Enum Member");
				case 17: return F(802, "Keyword");
				case 18: return F(803, "Text");
				case 19: return F(804, "Color");
				case 20: return F(805, "File");
				case 21: return F(806, "Reference");
				case 22: return F(807, "Custom Color");
				case 23: return F(808, "Folder");
				case 24: return F(809, "Type Parameter");
				case 25: return F(810, "User");
				case 26: return F(811, "Issue");
				case 27: return F(812, "Tool");
				case 28: return F(813, "Snippet");
				default: return "";
			}
		}
		e.toLabel = i;
		const r = /* @__PURE__ */ new Map();
		r.set("method", 0), r.set("function", 1), r.set("constructor", 2), r.set("field", 3), r.set("variable", 4), r.set("class", 5), r.set("struct", 6), r.set("interface", 7), r.set("module", 8), r.set("property", 9), r.set("event", 10), r.set("operator", 11), r.set("unit", 12), r.set("value", 13), r.set("constant", 14), r.set("enum", 15), r.set("enum-member", 16), r.set("enumMember", 16), r.set("keyword", 17), r.set("snippet", 28), r.set("text", 18), r.set("color", 19), r.set("file", 20), r.set("reference", 21), r.set("customcolor", 22), r.set("folder", 23), r.set("type-parameter", 24), r.set("typeParameter", 24), r.set("account", 25), r.set("issue", 26), r.set("tool", 27);
		function s(a, o) {
			let l = r.get(a);
			return typeof l > "u" && !o && (l = 9), l;
		}
		e.fromString = s;
	})(hs || (hs = {}));
	var us;
	(function(e) {
		e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit";
	})(us || (us = {}));
	var ds;
	(function(e) {
		e[e.Code = 1] = "Code", e[e.Label = 2] = "Label";
	})(ds || (ds = {}));
	var ms;
	(function(e) {
		e[e.Accepted = 0] = "Accepted", e[e.Rejected = 1] = "Rejected", e[e.Ignored = 2] = "Ignored";
	})(ms || (ms = {}));
	var fs;
	(function(e) {
		e[e.Automatic = 0] = "Automatic", e[e.PasteAs = 1] = "PasteAs";
	})(fs || (fs = {}));
	var ps;
	(function(e) {
		e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange";
	})(ps || (ps = {}));
	var gs;
	(function(e) {
		e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write";
	})(gs || (gs = {}));
	F(814, "array"), F(815, "boolean"), F(816, "class"), F(817, "constant"), F(818, "constructor"), F(819, "enumeration"), F(820, "enumeration member"), F(821, "event"), F(822, "field"), F(823, "file"), F(824, "function"), F(825, "interface"), F(826, "key"), F(827, "method"), F(828, "module"), F(829, "namespace"), F(830, "null"), F(831, "number"), F(832, "object"), F(833, "operator"), F(834, "package"), F(835, "property"), F(836, "string"), F(837, "struct"), F(838, "type parameter"), F(839, "variable");
	var bs;
	(function(e) {
		const t = /* @__PURE__ */ new Map();
		t.set(0, O.symbolFile), t.set(1, O.symbolModule), t.set(2, O.symbolNamespace), t.set(3, O.symbolPackage), t.set(4, O.symbolClass), t.set(5, O.symbolMethod), t.set(6, O.symbolProperty), t.set(7, O.symbolField), t.set(8, O.symbolConstructor), t.set(9, O.symbolEnum), t.set(10, O.symbolInterface), t.set(11, O.symbolFunction), t.set(12, O.symbolVariable), t.set(13, O.symbolConstant), t.set(14, O.symbolString), t.set(15, O.symbolNumber), t.set(16, O.symbolBoolean), t.set(17, O.symbolArray), t.set(18, O.symbolObject), t.set(19, O.symbolKey), t.set(20, O.symbolNull), t.set(21, O.symbolEnumMember), t.set(22, O.symbolStruct), t.set(23, O.symbolEvent), t.set(24, O.symbolOperator), t.set(25, O.symbolTypeParameter);
		function n(s) {
			let a = t.get(s);
			return a || (console.info("No codicon found for SymbolKind " + s), a = O.symbolProperty), a;
		}
		e.toIcon = n;
		const i = /* @__PURE__ */ new Map();
		i.set(0, 20), i.set(1, 8), i.set(2, 8), i.set(3, 8), i.set(4, 5), i.set(5, 0), i.set(6, 9), i.set(7, 3), i.set(8, 2), i.set(9, 15), i.set(10, 7), i.set(11, 1), i.set(12, 4), i.set(13, 14), i.set(14, 18), i.set(15, 13), i.set(16, 13), i.set(17, 13), i.set(18, 13), i.set(19, 17), i.set(20, 13), i.set(21, 16), i.set(22, 6), i.set(23, 10), i.set(24, 11), i.set(25, 24);
		function r(s) {
			let a = i.get(s);
			return a === void 0 && (console.info("No completion kind found for SymbolKind " + s), a = 20), a;
		}
		e.toCompletionKind = r;
	})(bs || (bs = {}));
	var ws;
	(function(e) {
		e[e.Declaration = 1] = "Declaration", e[e.Header = 2] = "Header", e[e.Implementation = 3] = "Implementation", e[e.Dependency = 4] = "Dependency", e[e.Other = 5] = "Other";
	})(ws || (ws = {}));
	var vs;
	(function(e) {
		e[e.Test = 1] = "Test";
	})(vs || (vs = {}));
	(class Xe {
		static {
			this.Comment = new Xe("comment");
		}
		static {
			this.Imports = new Xe("imports");
		}
		static {
			this.Region = new Xe("region");
		}
		static fromValue(t) {
			switch (t) {
				case "comment": return Xe.Comment;
				case "imports": return Xe.Imports;
				case "region": return Xe.Region;
			}
			return new Xe(t);
		}
		constructor(t) {
			this.value = t;
		}
	});
	var _s;
	(function(e) {
		e[e.AIGenerated = 1] = "AIGenerated";
	})(_s || (_s = {}));
	var ys;
	(function(e) {
		e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic";
	})(ys || (ys = {}));
	var Ts;
	(function(e) {
		function t(n) {
			return !n || typeof n != "object" ? !1 : typeof n.id == "string" && typeof n.title == "string";
		}
		e.is = t;
	})(Ts || (Ts = {}));
	var Ss;
	(function(e) {
		e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter";
	})(Ss || (Ss = {}));
	new Oh();
	var ks;
	(function(e) {
		e[e.Unknown = 0] = "Unknown", e[e.Disabled = 1] = "Disabled", e[e.Enabled = 2] = "Enabled";
	})(ks || (ks = {}));
	var Ls;
	(function(e) {
		e[e.Invoke = 1] = "Invoke", e[e.Auto = 2] = "Auto";
	})(Ls || (Ls = {}));
	var xs;
	(function(e) {
		e[e.None = 0] = "None", e[e.KeepWhitespace = 1] = "KeepWhitespace", e[e.InsertAsSnippet = 4] = "InsertAsSnippet";
	})(xs || (xs = {}));
	var Rs;
	(function(e) {
		e[e.Method = 0] = "Method", e[e.Function = 1] = "Function", e[e.Constructor = 2] = "Constructor", e[e.Field = 3] = "Field", e[e.Variable = 4] = "Variable", e[e.Class = 5] = "Class", e[e.Struct = 6] = "Struct", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Event = 10] = "Event", e[e.Operator = 11] = "Operator", e[e.Unit = 12] = "Unit", e[e.Value = 13] = "Value", e[e.Constant = 14] = "Constant", e[e.Enum = 15] = "Enum", e[e.EnumMember = 16] = "EnumMember", e[e.Keyword = 17] = "Keyword", e[e.Text = 18] = "Text", e[e.Color = 19] = "Color", e[e.File = 20] = "File", e[e.Reference = 21] = "Reference", e[e.Customcolor = 22] = "Customcolor", e[e.Folder = 23] = "Folder", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e[e.Tool = 27] = "Tool", e[e.Snippet = 28] = "Snippet";
	})(Rs || (Rs = {}));
	var As;
	(function(e) {
		e[e.Deprecated = 1] = "Deprecated";
	})(As || (As = {}));
	var Es;
	(function(e) {
		e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions";
	})(Es || (Es = {}));
	var Ns;
	(function(e) {
		e[e.EXACT = 0] = "EXACT", e[e.ABOVE = 1] = "ABOVE", e[e.BELOW = 2] = "BELOW";
	})(Ns || (Ns = {}));
	var Ms;
	(function(e) {
		e[e.NotSet = 0] = "NotSet", e[e.ContentFlush = 1] = "ContentFlush", e[e.RecoverFromMarkers = 2] = "RecoverFromMarkers", e[e.Explicit = 3] = "Explicit", e[e.Paste = 4] = "Paste", e[e.Undo = 5] = "Undo", e[e.Redo = 6] = "Redo";
	})(Ms || (Ms = {}));
	var Cs;
	(function(e) {
		e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF";
	})(Cs || (Cs = {}));
	var Is;
	(function(e) {
		e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write";
	})(Is || (Is = {}));
	var zs;
	(function(e) {
		e[e.None = 0] = "None", e[e.Keep = 1] = "Keep", e[e.Brackets = 2] = "Brackets", e[e.Advanced = 3] = "Advanced", e[e.Full = 4] = "Full";
	})(zs || (zs = {}));
	var Ds;
	(function(e) {
		e[e.acceptSuggestionOnCommitCharacter = 0] = "acceptSuggestionOnCommitCharacter", e[e.acceptSuggestionOnEnter = 1] = "acceptSuggestionOnEnter", e[e.accessibilitySupport = 2] = "accessibilitySupport", e[e.accessibilityPageSize = 3] = "accessibilityPageSize", e[e.allowOverflow = 4] = "allowOverflow", e[e.allowVariableLineHeights = 5] = "allowVariableLineHeights", e[e.allowVariableFonts = 6] = "allowVariableFonts", e[e.allowVariableFontsInAccessibilityMode = 7] = "allowVariableFontsInAccessibilityMode", e[e.ariaLabel = 8] = "ariaLabel", e[e.ariaRequired = 9] = "ariaRequired", e[e.autoClosingBrackets = 10] = "autoClosingBrackets", e[e.autoClosingComments = 11] = "autoClosingComments", e[e.screenReaderAnnounceInlineSuggestion = 12] = "screenReaderAnnounceInlineSuggestion", e[e.autoClosingDelete = 13] = "autoClosingDelete", e[e.autoClosingOvertype = 14] = "autoClosingOvertype", e[e.autoClosingQuotes = 15] = "autoClosingQuotes", e[e.autoIndent = 16] = "autoIndent", e[e.autoIndentOnPaste = 17] = "autoIndentOnPaste", e[e.autoIndentOnPasteWithinString = 18] = "autoIndentOnPasteWithinString", e[e.automaticLayout = 19] = "automaticLayout", e[e.autoSurround = 20] = "autoSurround", e[e.bracketPairColorization = 21] = "bracketPairColorization", e[e.guides = 22] = "guides", e[e.codeLens = 23] = "codeLens", e[e.codeLensFontFamily = 24] = "codeLensFontFamily", e[e.codeLensFontSize = 25] = "codeLensFontSize", e[e.colorDecorators = 26] = "colorDecorators", e[e.colorDecoratorsLimit = 27] = "colorDecoratorsLimit", e[e.columnSelection = 28] = "columnSelection", e[e.comments = 29] = "comments", e[e.contextmenu = 30] = "contextmenu", e[e.copyWithSyntaxHighlighting = 31] = "copyWithSyntaxHighlighting", e[e.cursorBlinking = 32] = "cursorBlinking", e[e.cursorSmoothCaretAnimation = 33] = "cursorSmoothCaretAnimation", e[e.cursorStyle = 34] = "cursorStyle", e[e.cursorSurroundingLines = 35] = "cursorSurroundingLines", e[e.cursorSurroundingLinesStyle = 36] = "cursorSurroundingLinesStyle", e[e.cursorWidth = 37] = "cursorWidth", e[e.cursorHeight = 38] = "cursorHeight", e[e.disableLayerHinting = 39] = "disableLayerHinting", e[e.disableMonospaceOptimizations = 40] = "disableMonospaceOptimizations", e[e.domReadOnly = 41] = "domReadOnly", e[e.dragAndDrop = 42] = "dragAndDrop", e[e.dropIntoEditor = 43] = "dropIntoEditor", e[e.editContext = 44] = "editContext", e[e.emptySelectionClipboard = 45] = "emptySelectionClipboard", e[e.experimentalGpuAcceleration = 46] = "experimentalGpuAcceleration", e[e.experimentalWhitespaceRendering = 47] = "experimentalWhitespaceRendering", e[e.extraEditorClassName = 48] = "extraEditorClassName", e[e.fastScrollSensitivity = 49] = "fastScrollSensitivity", e[e.find = 50] = "find", e[e.fixedOverflowWidgets = 51] = "fixedOverflowWidgets", e[e.folding = 52] = "folding", e[e.foldingStrategy = 53] = "foldingStrategy", e[e.foldingHighlight = 54] = "foldingHighlight", e[e.foldingImportsByDefault = 55] = "foldingImportsByDefault", e[e.foldingMaximumRegions = 56] = "foldingMaximumRegions", e[e.unfoldOnClickAfterEndOfLine = 57] = "unfoldOnClickAfterEndOfLine", e[e.fontFamily = 58] = "fontFamily", e[e.fontInfo = 59] = "fontInfo", e[e.fontLigatures = 60] = "fontLigatures", e[e.fontSize = 61] = "fontSize", e[e.fontWeight = 62] = "fontWeight", e[e.fontVariations = 63] = "fontVariations", e[e.formatOnPaste = 64] = "formatOnPaste", e[e.formatOnType = 65] = "formatOnType", e[e.glyphMargin = 66] = "glyphMargin", e[e.gotoLocation = 67] = "gotoLocation", e[e.hideCursorInOverviewRuler = 68] = "hideCursorInOverviewRuler", e[e.hover = 69] = "hover", e[e.inDiffEditor = 70] = "inDiffEditor", e[e.inlineSuggest = 71] = "inlineSuggest", e[e.letterSpacing = 72] = "letterSpacing", e[e.lightbulb = 73] = "lightbulb", e[e.lineDecorationsWidth = 74] = "lineDecorationsWidth", e[e.lineHeight = 75] = "lineHeight", e[e.lineNumbers = 76] = "lineNumbers", e[e.lineNumbersMinChars = 77] = "lineNumbersMinChars", e[e.linkedEditing = 78] = "linkedEditing", e[e.links = 79] = "links", e[e.markdownImages = 80] = "markdownImages", e[e.matchBrackets = 81] = "matchBrackets", e[e.minimap = 82] = "minimap", e[e.mouseStyle = 83] = "mouseStyle", e[e.mouseWheelScrollSensitivity = 84] = "mouseWheelScrollSensitivity", e[e.mouseWheelZoom = 85] = "mouseWheelZoom", e[e.multiCursorMergeOverlapping = 86] = "multiCursorMergeOverlapping", e[e.multiCursorModifier = 87] = "multiCursorModifier", e[e.mouseMiddleClickAction = 88] = "mouseMiddleClickAction", e[e.multiCursorPaste = 89] = "multiCursorPaste", e[e.multiCursorLimit = 90] = "multiCursorLimit", e[e.occurrencesHighlight = 91] = "occurrencesHighlight", e[e.occurrencesHighlightDelay = 92] = "occurrencesHighlightDelay", e[e.occurrencesHighlightFromAllProviders = 93] = "occurrencesHighlightFromAllProviders", e[e.overtypeCursorStyle = 94] = "overtypeCursorStyle", e[e.overtypeOnPaste = 95] = "overtypeOnPaste", e[e.overviewRulerBorder = 96] = "overviewRulerBorder", e[e.overviewRulerLanes = 97] = "overviewRulerLanes", e[e.padding = 98] = "padding", e[e.pasteAs = 99] = "pasteAs", e[e.parameterHints = 100] = "parameterHints", e[e.peekWidgetDefaultFocus = 101] = "peekWidgetDefaultFocus", e[e.placeholder = 102] = "placeholder", e[e.definitionLinkOpensInPeek = 103] = "definitionLinkOpensInPeek", e[e.quickSuggestions = 104] = "quickSuggestions", e[e.quickSuggestionsDelay = 105] = "quickSuggestionsDelay", e[e.readOnly = 106] = "readOnly", e[e.readOnlyMessage = 107] = "readOnlyMessage", e[e.renameOnType = 108] = "renameOnType", e[e.renderRichScreenReaderContent = 109] = "renderRichScreenReaderContent", e[e.renderControlCharacters = 110] = "renderControlCharacters", e[e.renderFinalNewline = 111] = "renderFinalNewline", e[e.renderLineHighlight = 112] = "renderLineHighlight", e[e.renderLineHighlightOnlyWhenFocus = 113] = "renderLineHighlightOnlyWhenFocus", e[e.renderValidationDecorations = 114] = "renderValidationDecorations", e[e.renderWhitespace = 115] = "renderWhitespace", e[e.revealHorizontalRightPadding = 116] = "revealHorizontalRightPadding", e[e.roundedSelection = 117] = "roundedSelection", e[e.rulers = 118] = "rulers", e[e.scrollbar = 119] = "scrollbar", e[e.scrollBeyondLastColumn = 120] = "scrollBeyondLastColumn", e[e.scrollBeyondLastLine = 121] = "scrollBeyondLastLine", e[e.scrollPredominantAxis = 122] = "scrollPredominantAxis", e[e.selectionClipboard = 123] = "selectionClipboard", e[e.selectionHighlight = 124] = "selectionHighlight", e[e.selectionHighlightMaxLength = 125] = "selectionHighlightMaxLength", e[e.selectionHighlightMultiline = 126] = "selectionHighlightMultiline", e[e.selectedTextMatchMode = 127] = "selectedTextMatchMode", e[e.selectOnLineNumbers = 128] = "selectOnLineNumbers", e[e.showFoldingControls = 129] = "showFoldingControls", e[e.showUnused = 130] = "showUnused", e[e.snippetSuggestions = 131] = "snippetSuggestions", e[e.smartSelect = 132] = "smartSelect", e[e.smoothScrolling = 133] = "smoothScrolling", e[e.stickyScroll = 134] = "stickyScroll", e[e.stickyTabStops = 135] = "stickyTabStops", e[e.stopRenderingLineAfter = 136] = "stopRenderingLineAfter", e[e.suggest = 137] = "suggest", e[e.suggestFontSize = 138] = "suggestFontSize", e[e.suggestLineHeight = 139] = "suggestLineHeight", e[e.suggestOnTriggerCharacters = 140] = "suggestOnTriggerCharacters", e[e.suggestSelection = 141] = "suggestSelection", e[e.tabCompletion = 142] = "tabCompletion", e[e.tabIndex = 143] = "tabIndex", e[e.trimWhitespaceOnDelete = 144] = "trimWhitespaceOnDelete", e[e.unicodeHighlighting = 145] = "unicodeHighlighting", e[e.unusualLineTerminators = 146] = "unusualLineTerminators", e[e.useShadowDOM = 147] = "useShadowDOM", e[e.useTabStops = 148] = "useTabStops", e[e.wordBreak = 149] = "wordBreak", e[e.wordSegmenterLocales = 150] = "wordSegmenterLocales", e[e.wordSeparators = 151] = "wordSeparators", e[e.wordWrap = 152] = "wordWrap", e[e.wordWrapBreakAfterCharacters = 153] = "wordWrapBreakAfterCharacters", e[e.wordWrapBreakBeforeCharacters = 154] = "wordWrapBreakBeforeCharacters", e[e.wordWrapColumn = 155] = "wordWrapColumn", e[e.wordWrapOverride1 = 156] = "wordWrapOverride1", e[e.wordWrapOverride2 = 157] = "wordWrapOverride2", e[e.wrappingIndent = 158] = "wrappingIndent", e[e.wrappingStrategy = 159] = "wrappingStrategy", e[e.showDeprecated = 160] = "showDeprecated", e[e.inertialScroll = 161] = "inertialScroll", e[e.inlayHints = 162] = "inlayHints", e[e.wrapOnEscapedLineFeeds = 163] = "wrapOnEscapedLineFeeds", e[e.wordWrapIndicator = 164] = "wordWrapIndicator", e[e.effectiveCursorStyle = 165] = "effectiveCursorStyle", e[e.editorClassName = 166] = "editorClassName", e[e.pixelRatio = 167] = "pixelRatio", e[e.tabFocusMode = 168] = "tabFocusMode", e[e.layoutInfo = 169] = "layoutInfo", e[e.wrappingInfo = 170] = "wrappingInfo", e[e.defaultColorDecorators = 171] = "defaultColorDecorators", e[e.colorDecoratorsActivatedOn = 172] = "colorDecoratorsActivatedOn", e[e.inlineCompletionsAccessibilityVerbose = 173] = "inlineCompletionsAccessibilityVerbose", e[e.effectiveEditContext = 174] = "effectiveEditContext", e[e.scrollOnMiddleClick = 175] = "scrollOnMiddleClick", e[e.effectiveAllowVariableFonts = 176] = "effectiveAllowVariableFonts", e[e.doubleClickSelectsBlock = 177] = "doubleClickSelectsBlock", e[e.fullwidthCharacterWidth = 178] = "fullwidthCharacterWidth", e[e.effectiveFullwidthCharacterWidth = 179] = "effectiveFullwidthCharacterWidth";
	})(Ds || (Ds = {}));
	var Hs;
	(function(e) {
		e[e.TextDefined = 0] = "TextDefined", e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF";
	})(Hs || (Hs = {}));
	var Us;
	(function(e) {
		e[e.LF = 0] = "LF", e[e.CRLF = 1] = "CRLF";
	})(Us || (Us = {}));
	var Ps;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 3] = "Right";
	})(Ps || (Ps = {}));
	var Ws;
	(function(e) {
		e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease";
	})(Ws || (Ws = {}));
	var qs;
	(function(e) {
		e[e.None = 0] = "None", e[e.Indent = 1] = "Indent", e[e.IndentOutdent = 2] = "IndentOutdent", e[e.Outdent = 3] = "Outdent";
	})(qs || (qs = {}));
	var Os;
	(function(e) {
		e[e.Both = 0] = "Both", e[e.Right = 1] = "Right", e[e.Left = 2] = "Left", e[e.None = 3] = "None";
	})(Os || (Os = {}));
	var Fs;
	(function(e) {
		e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter";
	})(Fs || (Fs = {}));
	var Bs;
	(function(e) {
		e[e.Accepted = 0] = "Accepted", e[e.Rejected = 1] = "Rejected", e[e.Ignored = 2] = "Ignored";
	})(Bs || (Bs = {}));
	var Vs;
	(function(e) {
		e[e.Code = 1] = "Code", e[e.Label = 2] = "Label";
	})(Vs || (Vs = {}));
	var $s;
	(function(e) {
		e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit";
	})($s || ($s = {}));
	var xi;
	(function(e) {
		e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.Unknown = 0] = "Unknown", e[e.Backspace = 1] = "Backspace", e[e.Tab = 2] = "Tab", e[e.Enter = 3] = "Enter", e[e.Shift = 4] = "Shift", e[e.Ctrl = 5] = "Ctrl", e[e.Alt = 6] = "Alt", e[e.PauseBreak = 7] = "PauseBreak", e[e.CapsLock = 8] = "CapsLock", e[e.Escape = 9] = "Escape", e[e.Space = 10] = "Space", e[e.PageUp = 11] = "PageUp", e[e.PageDown = 12] = "PageDown", e[e.End = 13] = "End", e[e.Home = 14] = "Home", e[e.LeftArrow = 15] = "LeftArrow", e[e.UpArrow = 16] = "UpArrow", e[e.RightArrow = 17] = "RightArrow", e[e.DownArrow = 18] = "DownArrow", e[e.Insert = 19] = "Insert", e[e.Delete = 20] = "Delete", e[e.Digit0 = 21] = "Digit0", e[e.Digit1 = 22] = "Digit1", e[e.Digit2 = 23] = "Digit2", e[e.Digit3 = 24] = "Digit3", e[e.Digit4 = 25] = "Digit4", e[e.Digit5 = 26] = "Digit5", e[e.Digit6 = 27] = "Digit6", e[e.Digit7 = 28] = "Digit7", e[e.Digit8 = 29] = "Digit8", e[e.Digit9 = 30] = "Digit9", e[e.KeyA = 31] = "KeyA", e[e.KeyB = 32] = "KeyB", e[e.KeyC = 33] = "KeyC", e[e.KeyD = 34] = "KeyD", e[e.KeyE = 35] = "KeyE", e[e.KeyF = 36] = "KeyF", e[e.KeyG = 37] = "KeyG", e[e.KeyH = 38] = "KeyH", e[e.KeyI = 39] = "KeyI", e[e.KeyJ = 40] = "KeyJ", e[e.KeyK = 41] = "KeyK", e[e.KeyL = 42] = "KeyL", e[e.KeyM = 43] = "KeyM", e[e.KeyN = 44] = "KeyN", e[e.KeyO = 45] = "KeyO", e[e.KeyP = 46] = "KeyP", e[e.KeyQ = 47] = "KeyQ", e[e.KeyR = 48] = "KeyR", e[e.KeyS = 49] = "KeyS", e[e.KeyT = 50] = "KeyT", e[e.KeyU = 51] = "KeyU", e[e.KeyV = 52] = "KeyV", e[e.KeyW = 53] = "KeyW", e[e.KeyX = 54] = "KeyX", e[e.KeyY = 55] = "KeyY", e[e.KeyZ = 56] = "KeyZ", e[e.Meta = 57] = "Meta", e[e.ContextMenu = 58] = "ContextMenu", e[e.F1 = 59] = "F1", e[e.F2 = 60] = "F2", e[e.F3 = 61] = "F3", e[e.F4 = 62] = "F4", e[e.F5 = 63] = "F5", e[e.F6 = 64] = "F6", e[e.F7 = 65] = "F7", e[e.F8 = 66] = "F8", e[e.F9 = 67] = "F9", e[e.F10 = 68] = "F10", e[e.F11 = 69] = "F11", e[e.F12 = 70] = "F12", e[e.F13 = 71] = "F13", e[e.F14 = 72] = "F14", e[e.F15 = 73] = "F15", e[e.F16 = 74] = "F16", e[e.F17 = 75] = "F17", e[e.F18 = 76] = "F18", e[e.F19 = 77] = "F19", e[e.F20 = 78] = "F20", e[e.F21 = 79] = "F21", e[e.F22 = 80] = "F22", e[e.F23 = 81] = "F23", e[e.F24 = 82] = "F24", e[e.NumLock = 83] = "NumLock", e[e.ScrollLock = 84] = "ScrollLock", e[e.Semicolon = 85] = "Semicolon", e[e.Equal = 86] = "Equal", e[e.Comma = 87] = "Comma", e[e.Minus = 88] = "Minus", e[e.Period = 89] = "Period", e[e.Slash = 90] = "Slash", e[e.Backquote = 91] = "Backquote", e[e.BracketLeft = 92] = "BracketLeft", e[e.Backslash = 93] = "Backslash", e[e.BracketRight = 94] = "BracketRight", e[e.Quote = 95] = "Quote", e[e.OEM_8 = 96] = "OEM_8", e[e.IntlBackslash = 97] = "IntlBackslash", e[e.Numpad0 = 98] = "Numpad0", e[e.Numpad1 = 99] = "Numpad1", e[e.Numpad2 = 100] = "Numpad2", e[e.Numpad3 = 101] = "Numpad3", e[e.Numpad4 = 102] = "Numpad4", e[e.Numpad5 = 103] = "Numpad5", e[e.Numpad6 = 104] = "Numpad6", e[e.Numpad7 = 105] = "Numpad7", e[e.Numpad8 = 106] = "Numpad8", e[e.Numpad9 = 107] = "Numpad9", e[e.NumpadMultiply = 108] = "NumpadMultiply", e[e.NumpadAdd = 109] = "NumpadAdd", e[e.NUMPAD_SEPARATOR = 110] = "NUMPAD_SEPARATOR", e[e.NumpadSubtract = 111] = "NumpadSubtract", e[e.NumpadDecimal = 112] = "NumpadDecimal", e[e.NumpadDivide = 113] = "NumpadDivide", e[e.KEY_IN_COMPOSITION = 114] = "KEY_IN_COMPOSITION", e[e.ABNT_C1 = 115] = "ABNT_C1", e[e.ABNT_C2 = 116] = "ABNT_C2", e[e.AudioVolumeMute = 117] = "AudioVolumeMute", e[e.AudioVolumeUp = 118] = "AudioVolumeUp", e[e.AudioVolumeDown = 119] = "AudioVolumeDown", e[e.BrowserSearch = 120] = "BrowserSearch", e[e.BrowserHome = 121] = "BrowserHome", e[e.BrowserBack = 122] = "BrowserBack", e[e.BrowserForward = 123] = "BrowserForward", e[e.MediaTrackNext = 124] = "MediaTrackNext", e[e.MediaTrackPrevious = 125] = "MediaTrackPrevious", e[e.MediaStop = 126] = "MediaStop", e[e.MediaPlayPause = 127] = "MediaPlayPause", e[e.LaunchMediaPlayer = 128] = "LaunchMediaPlayer", e[e.LaunchMail = 129] = "LaunchMail", e[e.LaunchApp2 = 130] = "LaunchApp2", e[e.Clear = 131] = "Clear", e[e.MAX_VALUE = 132] = "MAX_VALUE";
	})(xi || (xi = {}));
	var Ri;
	(function(e) {
		e[e.Hint = 1] = "Hint", e[e.Info = 2] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 8] = "Error";
	})(Ri || (Ri = {}));
	var Ai;
	(function(e) {
		e[e.Unnecessary = 1] = "Unnecessary", e[e.Deprecated = 2] = "Deprecated";
	})(Ai || (Ai = {}));
	var js;
	(function(e) {
		e[e.Inline = 1] = "Inline", e[e.Gutter = 2] = "Gutter";
	})(js || (js = {}));
	var Gs;
	(function(e) {
		e[e.Normal = 1] = "Normal", e[e.Underlined = 2] = "Underlined";
	})(Gs || (Gs = {}));
	var Xs;
	(function(e) {
		e[e.UNKNOWN = 0] = "UNKNOWN", e[e.TEXTAREA = 1] = "TEXTAREA", e[e.GUTTER_GLYPH_MARGIN = 2] = "GUTTER_GLYPH_MARGIN", e[e.GUTTER_LINE_NUMBERS = 3] = "GUTTER_LINE_NUMBERS", e[e.GUTTER_LINE_DECORATIONS = 4] = "GUTTER_LINE_DECORATIONS", e[e.GUTTER_VIEW_ZONE = 5] = "GUTTER_VIEW_ZONE", e[e.CONTENT_TEXT = 6] = "CONTENT_TEXT", e[e.CONTENT_EMPTY = 7] = "CONTENT_EMPTY", e[e.CONTENT_VIEW_ZONE = 8] = "CONTENT_VIEW_ZONE", e[e.CONTENT_WIDGET = 9] = "CONTENT_WIDGET", e[e.OVERVIEW_RULER = 10] = "OVERVIEW_RULER", e[e.SCROLLBAR = 11] = "SCROLLBAR", e[e.OVERLAY_WIDGET = 12] = "OVERLAY_WIDGET", e[e.OUTSIDE_EDITOR = 13] = "OUTSIDE_EDITOR";
	})(Xs || (Xs = {}));
	var Js;
	(function(e) {
		e[e.AIGenerated = 1] = "AIGenerated";
	})(Js || (Js = {}));
	var Ys;
	(function(e) {
		e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic";
	})(Ys || (Ys = {}));
	var Qs;
	(function(e) {
		e[e.TOP_RIGHT_CORNER = 0] = "TOP_RIGHT_CORNER", e[e.BOTTOM_RIGHT_CORNER = 1] = "BOTTOM_RIGHT_CORNER", e[e.TOP_CENTER = 2] = "TOP_CENTER";
	})(Qs || (Qs = {}));
	var Zs;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full";
	})(Zs || (Zs = {}));
	var Ks;
	(function(e) {
		e[e.Word = 0] = "Word", e[e.Line = 1] = "Line", e[e.Suggest = 2] = "Suggest";
	})(Ks || (Ks = {}));
	var ea;
	(function(e) {
		e[e.Left = 0] = "Left", e[e.Right = 1] = "Right", e[e.None = 2] = "None", e[e.LeftOfInjectedText = 3] = "LeftOfInjectedText", e[e.RightOfInjectedText = 4] = "RightOfInjectedText";
	})(ea || (ea = {}));
	var ta;
	(function(e) {
		e[e.Off = 0] = "Off", e[e.On = 1] = "On", e[e.Relative = 2] = "Relative", e[e.Interval = 3] = "Interval", e[e.Custom = 4] = "Custom";
	})(ta || (ta = {}));
	var na;
	(function(e) {
		e[e.None = 0] = "None", e[e.Text = 1] = "Text", e[e.Blocks = 2] = "Blocks";
	})(na || (na = {}));
	var ia;
	(function(e) {
		e[e.Smooth = 0] = "Smooth", e[e.Immediate = 1] = "Immediate";
	})(ia || (ia = {}));
	var ra;
	(function(e) {
		e[e.Auto = 1] = "Auto", e[e.Hidden = 2] = "Hidden", e[e.Visible = 3] = "Visible";
	})(ra || (ra = {}));
	var Ei;
	(function(e) {
		e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL";
	})(Ei || (Ei = {}));
	var sa;
	(function(e) {
		e.Off = "off", e.OnCode = "onCode", e.On = "on";
	})(sa || (sa = {}));
	var aa;
	(function(e) {
		e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange";
	})(aa || (aa = {}));
	var oa;
	(function(e) {
		e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter";
	})(oa || (oa = {}));
	var la;
	(function(e) {
		e[e.Deprecated = 1] = "Deprecated";
	})(la || (la = {}));
	var ca;
	(function(e) {
		e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL";
	})(ca || (ca = {}));
	var ha;
	(function(e) {
		e[e.Hidden = 0] = "Hidden", e[e.Blink = 1] = "Blink", e[e.Smooth = 2] = "Smooth", e[e.Phase = 3] = "Phase", e[e.Expand = 4] = "Expand", e[e.Solid = 5] = "Solid";
	})(ha || (ha = {}));
	var ua;
	(function(e) {
		e[e.Line = 1] = "Line", e[e.Block = 2] = "Block", e[e.Underline = 3] = "Underline", e[e.LineThin = 4] = "LineThin", e[e.BlockOutline = 5] = "BlockOutline", e[e.UnderlineThin = 6] = "UnderlineThin";
	})(ua || (ua = {}));
	var da;
	(function(e) {
		e[e.AlwaysGrowsWhenTypingAtEdges = 0] = "AlwaysGrowsWhenTypingAtEdges", e[e.NeverGrowsWhenTypingAtEdges = 1] = "NeverGrowsWhenTypingAtEdges", e[e.GrowsOnlyWhenTypingBefore = 2] = "GrowsOnlyWhenTypingBefore", e[e.GrowsOnlyWhenTypingAfter = 3] = "GrowsOnlyWhenTypingAfter";
	})(da || (da = {}));
	var ma;
	(function(e) {
		e[e.None = 0] = "None", e[e.Same = 1] = "Same", e[e.Indent = 2] = "Indent", e[e.DeepIndent = 3] = "DeepIndent";
	})(ma || (ma = {}));
	var Vh = class {
		static {
			this.CtrlCmd = 2048;
		}
		static {
			this.Shift = 1024;
		}
		static {
			this.Alt = 512;
		}
		static {
			this.WinCtrl = 256;
		}
		static chord(e, t) {
			return yh(e, t);
		}
	};
	function $h() {
		return {
			editor: void 0,
			languages: void 0,
			CancellationTokenSource: Zr,
			Emitter: xe,
			KeyCode: xi,
			KeyMod: Vh,
			Position: J,
			Range: V,
			Selection: Ph,
			SelectionDirection: Ei,
			MarkerSeverity: Ri,
			MarkerTag: Ai,
			Uri: Si,
			Token: Bh
		};
	}
	var fa, ga, jh = class {
		constructor(e, t) {
			this.uri = e, this.value = t;
		}
	};
	function Gh(e) {
		return Array.isArray(e);
	}
	(class jn {
		static {
			this.defaultToKey = (t) => t.toString();
		}
		constructor(t, n) {
			if (this[fa] = "ResourceMap", t instanceof jn) if (this.toKey = n ?? t.toKey, this.toKey === t.toKey) this.map = new Map(t.map);
			else {
				this.map = /* @__PURE__ */ new Map();
				for (const i of t.map.values()) this.set(i.uri, i.value);
			}
			else if (Gh(t)) {
				this.map = /* @__PURE__ */ new Map(), this.toKey = n ?? jn.defaultToKey;
				for (const [i, r] of t) this.set(i, r);
			} else this.map = /* @__PURE__ */ new Map(), this.toKey = t ?? jn.defaultToKey;
		}
		set(t, n) {
			return this.map.set(this.toKey(t), new jh(t, n)), this;
		}
		get(t) {
			return this.map.get(this.toKey(t))?.value;
		}
		has(t) {
			return this.map.has(this.toKey(t));
		}
		get size() {
			return this.map.size;
		}
		clear() {
			this.map.clear();
		}
		delete(t) {
			return this.map.delete(this.toKey(t));
		}
		forEach(t, n) {
			typeof n < "u" && (t = t.bind(n));
			for (const [i, r] of this.map) t(r.value, r.uri, this);
		}
		*values() {
			for (const t of this.map.values()) yield t.value;
		}
		*keys() {
			for (const t of this.map.values()) yield t.uri;
		}
		*entries() {
			for (const t of this.map.values()) yield [t.uri, t.value];
		}
		*[(fa = Symbol.toStringTag, Symbol.iterator)]() {
			for (const [, t] of this.map) yield [t.uri, t.value];
		}
	});
	var Xh = class {
		constructor() {
			this[ga] = "LinkedMap", this._map = /* @__PURE__ */ new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
		}
		clear() {
			this._map.clear(), this._head = void 0, this._tail = void 0, this._size = 0, this._state++;
		}
		isEmpty() {
			return !this._head && !this._tail;
		}
		get size() {
			return this._size;
		}
		get first() {
			return this._head?.value;
		}
		get last() {
			return this._tail?.value;
		}
		has(e) {
			return this._map.has(e);
		}
		get(e, t = 0) {
			const n = this._map.get(e);
			if (n) return t !== 0 && this.touch(n, t), n.value;
		}
		set(e, t, n = 0) {
			let i = this._map.get(e);
			if (i) i.value = t, n !== 0 && this.touch(i, n);
			else {
				switch (i = {
					key: e,
					value: t,
					next: void 0,
					previous: void 0
				}, n) {
					case 0:
						this.addItemLast(i);
						break;
					case 1:
						this.addItemFirst(i);
						break;
					case 2:
						this.addItemLast(i);
						break;
					default: this.addItemLast(i);
				}
				this._map.set(e, i), this._size++;
			}
			return this;
		}
		delete(e) {
			return !!this.remove(e);
		}
		remove(e) {
			const t = this._map.get(e);
			if (t) return this._map.delete(e), this.removeItem(t), this._size--, t.value;
		}
		shift() {
			if (!this._head && !this._tail) return;
			if (!this._head || !this._tail) throw new Error("Invalid list");
			const e = this._head;
			return this._map.delete(e.key), this.removeItem(e), this._size--, e.value;
		}
		forEach(e, t) {
			const n = this._state;
			let i = this._head;
			for (; i;) {
				if (t ? e.bind(t)(i.value, i.key, this) : e(i.value, i.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
				i = i.next;
			}
		}
		keys() {
			const e = this, t = this._state;
			let n = this._head;
			const i = {
				[Symbol.iterator]() {
					return i;
				},
				[Symbol.dispose]() {},
				next() {
					if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
					if (n) {
						const r = {
							value: n.key,
							done: !1
						};
						return n = n.next, r;
					} else return {
						value: void 0,
						done: !0
					};
				}
			};
			return i;
		}
		values() {
			const e = this, t = this._state;
			let n = this._head;
			const i = {
				[Symbol.iterator]() {
					return i;
				},
				[Symbol.dispose]() {},
				next() {
					if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
					if (n) {
						const r = {
							value: n.value,
							done: !1
						};
						return n = n.next, r;
					} else return {
						value: void 0,
						done: !0
					};
				}
			};
			return i;
		}
		entries() {
			const e = this, t = this._state;
			let n = this._head;
			const i = {
				[Symbol.iterator]() {
					return i;
				},
				[Symbol.dispose]() {},
				next() {
					if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
					if (n) {
						const r = {
							value: [n.key, n.value],
							done: !1
						};
						return n = n.next, r;
					} else return {
						value: void 0,
						done: !0
					};
				}
			};
			return i;
		}
		[(ga = Symbol.toStringTag, Symbol.iterator)]() {
			return this.entries();
		}
		trimOld(e) {
			if (e >= this.size) return;
			if (e === 0) {
				this.clear();
				return;
			}
			let t = this._head, n = this.size;
			for (; t && n > e;) this._map.delete(t.key), t = t.next, n--;
			this._head = t, this._size = n, t && (t.previous = void 0), this._state++;
		}
		trimNew(e) {
			if (e >= this.size) return;
			if (e === 0) {
				this.clear();
				return;
			}
			let t = this._tail, n = this.size;
			for (; t && n > e;) this._map.delete(t.key), t = t.previous, n--;
			this._tail = t, this._size = n, t && (t.next = void 0), this._state++;
		}
		addItemFirst(e) {
			if (!this._head && !this._tail) this._tail = e;
			else if (this._head) e.next = this._head, this._head.previous = e;
			else throw new Error("Invalid list");
			this._head = e, this._state++;
		}
		addItemLast(e) {
			if (!this._head && !this._tail) this._head = e;
			else if (this._tail) e.previous = this._tail, this._tail.next = e;
			else throw new Error("Invalid list");
			this._tail = e, this._state++;
		}
		removeItem(e) {
			if (e === this._head && e === this._tail) this._head = void 0, this._tail = void 0;
			else if (e === this._head) {
				if (!e.next) throw new Error("Invalid list");
				e.next.previous = void 0, this._head = e.next;
			} else if (e === this._tail) {
				if (!e.previous) throw new Error("Invalid list");
				e.previous.next = void 0, this._tail = e.previous;
			} else {
				const t = e.next, n = e.previous;
				if (!t || !n) throw new Error("Invalid list");
				t.previous = n, n.next = t;
			}
			e.next = void 0, e.previous = void 0, this._state++;
		}
		touch(e, t) {
			if (!this._head || !this._tail) throw new Error("Invalid list");
			if (!(t !== 1 && t !== 2)) {
				if (t === 1) {
					if (e === this._head) return;
					const n = e.next, i = e.previous;
					e === this._tail ? (i.next = void 0, this._tail = i) : (n.previous = i, i.next = n), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
				} else if (t === 2) {
					if (e === this._tail) return;
					const n = e.next, i = e.previous;
					e === this._head ? (n.previous = void 0, this._head = n) : (n.previous = i, i.next = n), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
				}
			}
		}
		toJSON() {
			const e = [];
			return this.forEach((t, n) => {
				e.push([n, t]);
			}), e;
		}
		fromJSON(e) {
			this.clear();
			for (const [t, n] of e) this.set(t, n);
		}
	}, Jh = class extends Xh {
		constructor(e, t = 1) {
			super(), this._limit = e, this._ratio = Math.min(Math.max(0, t), 1);
		}
		get limit() {
			return this._limit;
		}
		set limit(e) {
			this._limit = e, this.checkTrim();
		}
		get(e, t = 2) {
			return super.get(e, t);
		}
		peek(e) {
			return super.get(e, 0);
		}
		set(e, t) {
			return super.set(e, t, 2), this;
		}
		checkTrim() {
			this.size > this._limit && this.trim(Math.round(this._limit * this._ratio));
		}
	}, Yh = class extends Jh {
		constructor(e, t = 1) {
			super(e, t);
		}
		trim(e) {
			this.trimOld(e);
		}
		set(e, t) {
			return super.set(e, t), this.checkTrim(), this;
		}
	}, Qh = class {
		constructor() {
			this.map = /* @__PURE__ */ new Map();
		}
		add(e, t) {
			let n = this.map.get(e);
			n || (n = /* @__PURE__ */ new Set(), this.map.set(e, n)), n.add(t);
		}
		delete(e, t) {
			const n = this.map.get(e);
			n && (n.delete(t), n.size === 0 && this.map.delete(e));
		}
		forEach(e, t) {
			const n = this.map.get(e);
			n && n.forEach(t);
		}
	};
	new Yh(10);
	var wa;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full";
	})(wa || (wa = {}));
	var va;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 3] = "Right";
	})(va || (va = {}));
	var _a;
	(function(e) {
		e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL";
	})(_a || (_a = {}));
	var ya;
	(function(e) {
		e[e.Both = 0] = "Both", e[e.Right = 1] = "Right", e[e.Left = 2] = "Left", e[e.None = 3] = "None";
	})(ya || (ya = {}));
	function Zh(e) {
		if (!e || e.length === 0) return !1;
		for (let t = 0, n = e.length; t < n; t++) {
			const i = e.charCodeAt(t);
			if (i === 10) return !0;
			if (i === 92) {
				if (t++, t >= n) break;
				const r = e.charCodeAt(t);
				if (r === 110 || r === 114 || r === 87) return !0;
			}
		}
		return !1;
	}
	function Kh(e, t, n, i, r) {
		if (i === 0) return !0;
		const s = t.charCodeAt(i - 1);
		if (e.get(s) !== 0 || s === 13 || s === 10) return !0;
		if (r > 0) {
			const a = t.charCodeAt(i);
			if (e.get(a) !== 0) return !0;
		}
		return !1;
	}
	function eu(e, t, n, i, r) {
		if (i + r === n) return !0;
		const s = t.charCodeAt(i + r);
		if (e.get(s) !== 0 || s === 13 || s === 10) return !0;
		if (r > 0) {
			const a = t.charCodeAt(i + r - 1);
			if (e.get(a) !== 0) return !0;
		}
		return !1;
	}
	function tu(e, t, n, i, r) {
		return Kh(e, t, n, i, r) && eu(e, t, n, i, r);
	}
	var nu = class {
		constructor(e, t) {
			this._wordSeparators = e, this._searchRegex = t, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
		}
		reset(e) {
			this._searchRegex.lastIndex = e, this._prevMatchStartIndex = -1, this._prevMatchLength = 0;
		}
		next(e) {
			const t = e.length;
			let n;
			do {
				if (this._prevMatchStartIndex + this._prevMatchLength === t || (n = this._searchRegex.exec(e), !n)) return null;
				const i = n.index, r = n[0].length;
				if (i === this._prevMatchStartIndex && r === this._prevMatchLength) {
					if (r === 0) {
						Xc(e, t, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
						continue;
					}
					return null;
				}
				if (this._prevMatchStartIndex = i, this._prevMatchLength = r, !this._wordSeparators || tu(this._wordSeparators, e, t, i, r)) return n;
			} while (n);
			return null;
		}
	};
	const iu = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
	function ru(e = "") {
		let t = "(-?\\d*\\.\\d\\w*)|([^";
		for (const n of iu) e.indexOf(n) >= 0 || (t += "\\" + n);
		return t += "\\s]+)", new RegExp(t, "g");
	}
	const Ta = ru();
	function Sa(e) {
		let t = Ta;
		if (e && e instanceof RegExp) if (e.global) t = e;
		else {
			let n = "g";
			e.ignoreCase && (n += "i"), e.multiline && (n += "m"), e.unicode && (n += "u"), t = new RegExp(e.source, n);
		}
		return t.lastIndex = 0, t;
	}
	const ka = new bc();
	ka.unshift({
		maxLen: 1e3,
		windowSize: 15,
		timeBudget: 150
	});
	function Ni(e, t, n, i, r) {
		if (t = Sa(t), r || (r = un.first(ka)), n.length > r.maxLen) {
			let c = e - r.maxLen / 2;
			return c < 0 ? c = 0 : i += c, n = n.substring(c, e + r.maxLen / 2), Ni(e, t, n, i, r);
		}
		const s = Date.now(), a = e - 1 - i;
		let o = -1, l = null;
		for (let c = 1; !(Date.now() - s >= r.timeBudget); c++) {
			const u = a - r.windowSize * c;
			t.lastIndex = Math.max(0, u);
			const d = su(t, n, a, o);
			if (!d && l || (l = d, u <= 0)) break;
			o = u;
		}
		if (l) {
			const c = {
				word: l[0],
				startColumn: i + 1 + l.index,
				endColumn: i + 1 + l.index + l[0].length
			};
			return t.lastIndex = 0, c;
		}
		return null;
	}
	function su(e, t, n, i) {
		let r;
		for (; r = e.exec(t);) {
			const s = r.index || 0;
			if (s <= n && e.lastIndex >= n) return r;
			if (i > 0 && s > i) return null;
		}
		return null;
	}
	var au = class {
		static computeUnicodeHighlights(e, t, n) {
			const i = n ? n.startLineNumber : 1, r = n ? n.endLineNumber : e.getLineCount(), s = new La(t), a = s.getCandidateCodePoints();
			let o;
			a === "allNonBasicAscii" ? o = /* @__PURE__ */ new RegExp("[^\\t\\n\\r\\x20-\\x7E]", "g") : o = new RegExp(`${ou(Array.from(a))}`, "g");
			const l = new nu(null, o), c = [];
			let u = !1, d, m = 0, f = 0, p = 0;
			e: for (let b = i, y = r; b <= y; b++) {
				const _ = e.getLineContent(b), T = _.length;
				l.reset(0);
				do
					if (d = l.next(_), d) {
						let L = d.index, z = d.index + d[0].length;
						if (L > 0) De(_.charCodeAt(L - 1)) && L--;
						if (z + 1 < T) De(_.charCodeAt(z - 1)) && z++;
						const H = _.substring(L, z);
						let w = Ni(L + 1, Ta, _, 0);
						w && w.endColumn <= L + 1 && (w = null);
						const g = s.shouldHighlightNonBasicASCII(H, w ? w.word : null);
						if (g !== 0) {
							if (g === 3 ? m++ : g === 2 ? f++ : g === 1 ? p++ : uc(), c.length >= 1e3) {
								u = !0;
								break e;
							}
							c.push(new V(b, L + 1, b, z + 1));
						}
					}
				while (d);
			}
			return {
				ranges: c,
				hasMore: u,
				ambiguousCharacterCount: m,
				invisibleCharacterCount: f,
				nonBasicAsciiCharacterCount: p
			};
		}
		static computeUnicodeHighlightReason(e, t) {
			const n = new La(t);
			switch (n.shouldHighlightNonBasicASCII(e, null)) {
				case 0: return null;
				case 2: return { kind: 1 };
				case 3: {
					const i = e.codePointAt(0), r = n.ambiguousCharacters.getPrimaryConfusable(i), s = di.getLocales().filter((a) => !di.getInstance(/* @__PURE__ */ new Set([...t.allowedLocales, a])).isAmbiguous(i));
					return {
						kind: 0,
						confusableWith: String.fromCodePoint(r),
						notAmbiguousInLocales: s
					};
				}
				case 1: return { kind: 2 };
			}
		}
	};
	function ou(e, t) {
		return `[${Bc(e.map((n) => String.fromCodePoint(n)).join(""))}]`;
	}
	var La = class {
		constructor(e) {
			this.options = e, this.allowedCodePoints = new Set(e.allowedCodePoints), this.ambiguousCharacters = di.getInstance(new Set(e.allowedLocales));
		}
		getCandidateCodePoints() {
			if (this.options.nonBasicASCII) return "allNonBasicAscii";
			const e = /* @__PURE__ */ new Set();
			if (this.options.invisibleCharacters) for (const t of mi.codePoints) xa(String.fromCodePoint(t)) || e.add(t);
			if (this.options.ambiguousCharacters) for (const t of this.ambiguousCharacters.getConfusableCodePoints()) e.add(t);
			for (const t of this.allowedCodePoints) e.delete(t);
			return e;
		}
		shouldHighlightNonBasicASCII(e, t) {
			const n = e.codePointAt(0);
			if (this.allowedCodePoints.has(n)) return 0;
			if (this.options.nonBasicASCII) return 1;
			let i = !1, r = !1;
			if (t) for (const s of t) {
				const a = s.codePointAt(0), o = Yc(s);
				i = i || o, !o && !this.ambiguousCharacters.isAmbiguous(a) && !mi.isInvisibleCharacter(a) && (r = !0);
			}
			return !i && r ? 0 : this.options.invisibleCharacters && !xa(e) && mi.isInvisibleCharacter(n) ? 2 : this.options.ambiguousCharacters && this.ambiguousCharacters.isAmbiguous(n) ? 3 : 0;
		}
	};
	function xa(e) {
		return e === " " || e === `
` || e === "	";
	}
	var Vt = class {
		constructor(e, t, n) {
			this.changes = e, this.moves = t, this.hitTimeout = n;
		}
	}, Ra = class {
		constructor(e, t) {
			this.lineRangeMapping = e, this.changes = t;
		}
	};
	function lu(e, t, n = (i, r) => i === r) {
		if (e === t) return !0;
		if (!e || !t || e.length !== t.length) return !1;
		for (let i = 0, r = e.length; i < r; i++) if (!n(e[i], t[i])) return !1;
		return !0;
	}
	function* cu(e, t) {
		let n, i;
		for (const r of e) i !== void 0 && t(i, r) ? n.push(r) : (n && (yield n), n = [r]), i = r;
		n && (yield n);
	}
	function hu(e, t) {
		for (let n = 0; n <= e.length; n++) t(n === 0 ? void 0 : e[n - 1], n === e.length ? void 0 : e[n]);
	}
	function uu(e, t) {
		for (let n = 0; n < e.length; n++) t(n === 0 ? void 0 : e[n - 1], e[n], n + 1 === e.length ? void 0 : e[n + 1]);
	}
	function du(e, t) {
		for (const n of t) e.push(n);
	}
	var Mi;
	(function(e) {
		function t(s) {
			return s < 0;
		}
		e.isLessThan = t;
		function n(s) {
			return s <= 0;
		}
		e.isLessThanOrEqual = n;
		function i(s) {
			return s > 0;
		}
		e.isGreaterThan = i;
		function r(s) {
			return s === 0;
		}
		e.isNeitherLessOrGreaterThan = r, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
	})(Mi || (Mi = {}));
	function gt(e, t) {
		return (n, i) => t(e(n), e(i));
	}
	const $t = (e, t) => e - t;
	function mu(e) {
		return (t, n) => -e(t, n);
	}
	(class Gn {
		static {
			this.empty = new Gn((t) => {});
		}
		constructor(t) {
			this.iterate = t;
		}
		toArray() {
			const t = [];
			return this.iterate((n) => (t.push(n), !0)), t;
		}
		filter(t) {
			return new Gn((n) => this.iterate((i) => t(i) ? n(i) : !0));
		}
		map(t) {
			return new Gn((n) => this.iterate((i) => n(t(i))));
		}
		findLast(t) {
			let n;
			return this.iterate((i) => (t(i) && (n = i), !0)), n;
		}
		findLastMaxBy(t) {
			let n, i = !0;
			return this.iterate((r) => ((i || Mi.isGreaterThan(t(r, n))) && (i = !1, n = r), !0)), n;
		}
	});
	var j = class ve {
		static fromTo(t, n) {
			return new ve(t, n);
		}
		static addRange(t, n) {
			let i = 0;
			for (; i < n.length && n[i].endExclusive < t.start;) i++;
			let r = i;
			for (; r < n.length && n[r].start <= t.endExclusive;) r++;
			if (i === r) n.splice(i, 0, t);
			else {
				const s = Math.min(t.start, n[i].start), a = Math.max(t.endExclusive, n[r - 1].endExclusive);
				n.splice(i, r - i, new ve(s, a));
			}
		}
		static tryCreate(t, n) {
			if (!(t > n)) return new ve(t, n);
		}
		static ofLength(t) {
			return new ve(0, t);
		}
		static ofStartAndLength(t, n) {
			return new ve(t, t + n);
		}
		static emptyAt(t) {
			return new ve(t, t);
		}
		constructor(t, n) {
			if (this.start = t, this.endExclusive = n, t > n) throw new le(`Invalid range: ${this.toString()}`);
		}
		get isEmpty() {
			return this.start === this.endExclusive;
		}
		delta(t) {
			return new ve(this.start + t, this.endExclusive + t);
		}
		deltaStart(t) {
			return new ve(this.start + t, this.endExclusive);
		}
		deltaEnd(t) {
			return new ve(this.start, this.endExclusive + t);
		}
		get length() {
			return this.endExclusive - this.start;
		}
		toString() {
			return `[${this.start}, ${this.endExclusive})`;
		}
		equals(t) {
			return this.start === t.start && this.endExclusive === t.endExclusive;
		}
		containsRange(t) {
			return this.start <= t.start && t.endExclusive <= this.endExclusive;
		}
		contains(t) {
			return this.start <= t && t < this.endExclusive;
		}
		join(t) {
			return new ve(Math.min(this.start, t.start), Math.max(this.endExclusive, t.endExclusive));
		}
		intersect(t) {
			const n = Math.max(this.start, t.start), i = Math.min(this.endExclusive, t.endExclusive);
			if (n <= i) return new ve(n, i);
		}
		intersectionLength(t) {
			const n = Math.max(this.start, t.start), i = Math.min(this.endExclusive, t.endExclusive);
			return Math.max(0, i - n);
		}
		intersects(t) {
			return Math.max(this.start, t.start) < Math.min(this.endExclusive, t.endExclusive);
		}
		intersectsOrTouches(t) {
			return Math.max(this.start, t.start) <= Math.min(this.endExclusive, t.endExclusive);
		}
		isBefore(t) {
			return this.endExclusive <= t.start;
		}
		isAfter(t) {
			return this.start >= t.endExclusive;
		}
		slice(t) {
			return t.slice(this.start, this.endExclusive);
		}
		substring(t) {
			return t.substring(this.start, this.endExclusive);
		}
		clip(t) {
			if (this.isEmpty) throw new le(`Invalid clipping range: ${this.toString()}`);
			return Math.max(this.start, Math.min(this.endExclusive - 1, t));
		}
		clipCyclic(t) {
			if (this.isEmpty) throw new le(`Invalid clipping range: ${this.toString()}`);
			return t < this.start ? this.endExclusive - (this.start - t) % this.length : t >= this.endExclusive ? this.start + (t - this.start) % this.length : t;
		}
		forEach(t) {
			for (let n = this.start; n < this.endExclusive; n++) t(n);
		}
		joinRightTouching(t) {
			if (this.endExclusive !== t.start) throw new le(`Invalid join: ${this.toString()} and ${t.toString()}`);
			return new ve(this.start, t.endExclusive);
		}
		withMargin(t, n) {
			return n === void 0 && (n = t), new ve(this.start - t, this.endExclusive + n);
		}
	};
	function bt(e, t) {
		const n = wt(e, t);
		return n === -1 ? void 0 : e[n];
	}
	function wt(e, t, n = 0, i = e.length) {
		let r = n, s = i;
		for (; r < s;) {
			const a = Math.floor((r + s) / 2);
			t(e[a]) ? r = a + 1 : s = a;
		}
		return r - 1;
	}
	function fu(e, t) {
		const n = Ci(e, t);
		return n === e.length ? void 0 : e[n];
	}
	function Ci(e, t, n = 0, i = e.length) {
		let r = n, s = i;
		for (; r < s;) {
			const a = Math.floor((r + s) / 2);
			t(e[a]) ? s = a : r = a + 1;
		}
		return r;
	}
	var Aa = class Kl {
		static {
			this.assertInvariants = !1;
		}
		constructor(t) {
			this._array = t, this._findLastMonotonousLastIdx = 0;
		}
		findLastMonotonous(t) {
			if (Kl.assertInvariants) {
				if (this._prevFindLastPredicate) {
					for (const i of this._array) if (this._prevFindLastPredicate(i) && !t(i)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
				}
				this._prevFindLastPredicate = t;
			}
			const n = wt(this._array, t, this._findLastMonotonousLastIdx);
			return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
		}
	}, Q = class Ne {
		static ofLength(t, n) {
			return new Ne(t, t + n);
		}
		static fromRange(t) {
			return new Ne(t.startLineNumber, t.endLineNumber);
		}
		static fromRangeInclusive(t) {
			return new Ne(t.startLineNumber, t.endLineNumber + 1);
		}
		static {
			this.compareByStart = gt((t) => t.startLineNumber, $t);
		}
		static joinMany(t) {
			if (t.length === 0) return [];
			let n = new yn(t[0].slice());
			for (let i = 1; i < t.length; i++) n = n.getUnion(new yn(t[i].slice()));
			return n.ranges;
		}
		static join(t) {
			if (t.length === 0) throw new le("lineRanges cannot be empty");
			let n = t[0].startLineNumber, i = t[0].endLineNumberExclusive;
			for (let r = 1; r < t.length; r++) n = Math.min(n, t[r].startLineNumber), i = Math.max(i, t[r].endLineNumberExclusive);
			return new Ne(n, i);
		}
		static deserialize(t) {
			return new Ne(t[0], t[1]);
		}
		constructor(t, n) {
			if (t > n) throw new le(`startLineNumber ${t} cannot be after endLineNumberExclusive ${n}`);
			this.startLineNumber = t, this.endLineNumberExclusive = n;
		}
		contains(t) {
			return this.startLineNumber <= t && t < this.endLineNumberExclusive;
		}
		get isEmpty() {
			return this.startLineNumber === this.endLineNumberExclusive;
		}
		delta(t) {
			return new Ne(this.startLineNumber + t, this.endLineNumberExclusive + t);
		}
		deltaLength(t) {
			return new Ne(this.startLineNumber, this.endLineNumberExclusive + t);
		}
		get length() {
			return this.endLineNumberExclusive - this.startLineNumber;
		}
		join(t) {
			return new Ne(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive));
		}
		toString() {
			return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
		}
		intersect(t) {
			const n = Math.max(this.startLineNumber, t.startLineNumber), i = Math.min(this.endLineNumberExclusive, t.endLineNumberExclusive);
			if (n <= i) return new Ne(n, i);
		}
		intersectsStrict(t) {
			return this.startLineNumber < t.endLineNumberExclusive && t.startLineNumber < this.endLineNumberExclusive;
		}
		intersectsOrTouches(t) {
			return this.startLineNumber <= t.endLineNumberExclusive && t.startLineNumber <= this.endLineNumberExclusive;
		}
		equals(t) {
			return this.startLineNumber === t.startLineNumber && this.endLineNumberExclusive === t.endLineNumberExclusive;
		}
		toInclusiveRange() {
			return this.isEmpty ? null : new V(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
		}
		toExclusiveRange() {
			return new V(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
		}
		mapToLineArray(t) {
			const n = [];
			for (let i = this.startLineNumber; i < this.endLineNumberExclusive; i++) n.push(t(i));
			return n;
		}
		forEach(t) {
			for (let n = this.startLineNumber; n < this.endLineNumberExclusive; n++) t(n);
		}
		serialize() {
			return [this.startLineNumber, this.endLineNumberExclusive];
		}
		toOffsetRange() {
			return new j(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
		}
		addMargin(t, n) {
			return new Ne(this.startLineNumber - t, this.endLineNumberExclusive + n);
		}
	}, yn = class zt {
		constructor(t = []) {
			this._normalizedRanges = t;
		}
		get ranges() {
			return this._normalizedRanges;
		}
		addRange(t) {
			if (t.length === 0) return;
			const n = Ci(this._normalizedRanges, (r) => r.endLineNumberExclusive >= t.startLineNumber), i = wt(this._normalizedRanges, (r) => r.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === i) this._normalizedRanges.splice(n, 0, t);
			else if (n === i - 1) {
				const r = this._normalizedRanges[n];
				this._normalizedRanges[n] = r.join(t);
			} else {
				const r = this._normalizedRanges[n].join(this._normalizedRanges[i - 1]).join(t);
				this._normalizedRanges.splice(n, i - n, r);
			}
		}
		contains(t) {
			const n = bt(this._normalizedRanges, (i) => i.startLineNumber <= t);
			return !!n && n.endLineNumberExclusive > t;
		}
		intersects(t) {
			const n = bt(this._normalizedRanges, (i) => i.startLineNumber < t.endLineNumberExclusive);
			return !!n && n.endLineNumberExclusive > t.startLineNumber;
		}
		getUnion(t) {
			if (this._normalizedRanges.length === 0) return t;
			if (t._normalizedRanges.length === 0) return this;
			const n = [];
			let i = 0, r = 0, s = null;
			for (; i < this._normalizedRanges.length || r < t._normalizedRanges.length;) {
				let a = null;
				if (i < this._normalizedRanges.length && r < t._normalizedRanges.length) {
					const o = this._normalizedRanges[i], l = t._normalizedRanges[r];
					o.startLineNumber < l.startLineNumber ? (a = o, i++) : (a = l, r++);
				} else i < this._normalizedRanges.length ? (a = this._normalizedRanges[i], i++) : (a = t._normalizedRanges[r], r++);
				s === null ? s = a : s.endLineNumberExclusive >= a.startLineNumber ? s = new Q(s.startLineNumber, Math.max(s.endLineNumberExclusive, a.endLineNumberExclusive)) : (n.push(s), s = a);
			}
			return s !== null && n.push(s), new zt(n);
		}
		subtractFrom(t) {
			const n = Ci(this._normalizedRanges, (a) => a.endLineNumberExclusive >= t.startLineNumber), i = wt(this._normalizedRanges, (a) => a.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === i) return new zt([t]);
			const r = [];
			let s = t.startLineNumber;
			for (let a = n; a < i; a++) {
				const o = this._normalizedRanges[a];
				o.startLineNumber > s && r.push(new Q(s, o.startLineNumber)), s = o.endLineNumberExclusive;
			}
			return s < t.endLineNumberExclusive && r.push(new Q(s, t.endLineNumberExclusive)), new zt(r);
		}
		toString() {
			return this._normalizedRanges.map((t) => t.toString()).join(", ");
		}
		getIntersection(t) {
			const n = [];
			let i = 0, r = 0;
			for (; i < this._normalizedRanges.length && r < t._normalizedRanges.length;) {
				const s = this._normalizedRanges[i], a = t._normalizedRanges[r], o = s.intersect(a);
				o && !o.isEmpty && n.push(o), s.endLineNumberExclusive < a.endLineNumberExclusive ? i++ : r++;
			}
			return new zt(n);
		}
		getWithDelta(t) {
			return new zt(this._normalizedRanges.map((n) => n.delta(t)));
		}
	}, vt = class Oe {
		static {
			this.zero = new Oe(0, 0);
		}
		static betweenPositions(t, n) {
			return t.lineNumber === n.lineNumber ? new Oe(0, n.column - t.column) : new Oe(n.lineNumber - t.lineNumber, n.column - 1);
		}
		static fromPosition(t) {
			return new Oe(t.lineNumber - 1, t.column - 1);
		}
		static ofRange(t) {
			return Oe.betweenPositions(t.getStartPosition(), t.getEndPosition());
		}
		static ofText(t) {
			let n = 0, i = 0;
			for (const r of t) r === `
` ? (n++, i = 0) : i += r.length;
			return new Oe(n, i);
		}
		constructor(t, n) {
			this.lineCount = t, this.columnCount = n;
		}
		isGreaterThanOrEqualTo(t) {
			return this.lineCount !== t.lineCount ? this.lineCount > t.lineCount : this.columnCount >= t.columnCount;
		}
		add(t) {
			return t.lineCount === 0 ? new Oe(this.lineCount, this.columnCount + t.columnCount) : new Oe(this.lineCount + t.lineCount, t.columnCount);
		}
		createRange(t) {
			return this.lineCount === 0 ? new V(t.lineNumber, t.column, t.lineNumber, t.column + this.columnCount) : new V(t.lineNumber, t.column, t.lineNumber + this.lineCount, this.columnCount + 1);
		}
		toRange() {
			return new V(1, 1, this.lineCount + 1, this.columnCount + 1);
		}
		toLineRange() {
			return Q.ofLength(1, this.lineCount + 1);
		}
		addToPosition(t) {
			return this.lineCount === 0 ? new J(t.lineNumber, t.column + this.columnCount) : new J(t.lineNumber + this.lineCount, this.columnCount + 1);
		}
		toString() {
			return `${this.lineCount},${this.columnCount}`;
		}
	}, pu = class {
		getOffsetRange(e) {
			return new j(this.getOffset(e.getStartPosition()), this.getOffset(e.getEndPosition()));
		}
		getRange(e) {
			return V.fromPositions(this.getPosition(e.start), this.getPosition(e.endExclusive));
		}
		getStringReplacement(e) {
			return new jt.deps.StringReplacement(this.getOffsetRange(e.range), e.text);
		}
		getTextReplacement(e) {
			return new jt.deps.TextReplacement(this.getRange(e.replaceRange), e.newText);
		}
		getTextEdit(e) {
			const t = e.replacements.map((n) => this.getTextReplacement(n));
			return new jt.deps.TextEdit(t);
		}
	}, jt = class {
		static {
			this._deps = void 0;
		}
		static get deps() {
			if (!this._deps) throw new Error("Dependencies not set. Call _setDependencies first.");
			return this._deps;
		}
	};
	function gu(e) {
		jt._deps = e;
	}
	var Ea = class extends pu {
		constructor(e) {
			super(), this.text = e;
		}
		get lineStartOffsetByLineIdx() {
			return this._lineStartOffsetByLineIdx || this._computeLineOffsets(), this._lineStartOffsetByLineIdx;
		}
		get lineEndOffsetByLineIdx() {
			return this._lineEndOffsetByLineIdx || this._computeLineOffsets(), this._lineEndOffsetByLineIdx;
		}
		_computeLineOffsets() {
			this._lineStartOffsetByLineIdx = [], this._lineEndOffsetByLineIdx = [], this._lineStartOffsetByLineIdx.push(0);
			for (let e = 0; e < this.text.length; e++) this.text.charAt(e) === `
` && (this._lineStartOffsetByLineIdx.push(e + 1), e > 0 && this.text.charAt(e - 1) === "\r" ? this._lineEndOffsetByLineIdx.push(e - 1) : this._lineEndOffsetByLineIdx.push(e));
			this._lineEndOffsetByLineIdx.push(this.text.length);
		}
		getOffset(e) {
			const t = this._validatePosition(e);
			return this.lineStartOffsetByLineIdx[t.lineNumber - 1] + t.column - 1;
		}
		_validatePosition(e) {
			if (e.lineNumber < 1) return new J(1, 1);
			const t = this.textLength.lineCount + 1;
			if (e.lineNumber > t) return new J(t, this.getLineLength(t) + 1);
			if (e.column < 1) return new J(e.lineNumber, 1);
			const n = this.getLineLength(e.lineNumber);
			return e.column - 1 > n ? new J(e.lineNumber, n + 1) : e;
		}
		getPosition(e) {
			const t = wt(this.lineStartOffsetByLineIdx, (r) => r <= e);
			return new J(t + 1, e - this.lineStartOffsetByLineIdx[t] + 1);
		}
		get textLength() {
			const e = this.lineStartOffsetByLineIdx.length - 1;
			return new jt.deps.TextLength(e, this.text.length - this.lineStartOffsetByLineIdx[e]);
		}
		getLineLength(e) {
			return this.lineEndOffsetByLineIdx[e - 1] - this.lineStartOffsetByLineIdx[e - 1];
		}
	}, Na = class {
		constructor() {
			this._transformer = void 0;
		}
		get endPositionExclusive() {
			return this.length.addToPosition(new J(1, 1));
		}
		get lineRange() {
			return this.length.toLineRange();
		}
		getValue() {
			return this.getValueOfRange(this.length.toRange());
		}
		getValueOfOffsetRange(e) {
			return this.getValueOfRange(this.getTransformer().getRange(e));
		}
		getLineLength(e) {
			return this.getValueOfRange(new V(e, 1, e, Number.MAX_SAFE_INTEGER)).length;
		}
		getTransformer() {
			return this._transformer || (this._transformer = new Ea(this.getValue())), this._transformer;
		}
		getLineAt(e) {
			return this.getValueOfRange(new V(e, 1, e, Number.MAX_SAFE_INTEGER));
		}
	}, bu = class extends Na {
		constructor(e, t) {
			dc(t >= 1), super(), this._getLineContent = e, this._lineCount = t;
		}
		getValueOfRange(e) {
			if (e.startLineNumber === e.endLineNumber) return this._getLineContent(e.startLineNumber).substring(e.startColumn - 1, e.endColumn - 1);
			let t = this._getLineContent(e.startLineNumber).substring(e.startColumn - 1);
			for (let n = e.startLineNumber + 1; n < e.endLineNumber; n++) t += `
` + this._getLineContent(n);
			return t += `
` + this._getLineContent(e.endLineNumber).substring(0, e.endColumn - 1), t;
		}
		getLineLength(e) {
			return this._getLineContent(e).length;
		}
		get length() {
			const e = this._getLineContent(this._lineCount);
			return new vt(this._lineCount - 1, e.length);
		}
	}, _t = class extends bu {
		constructor(e) {
			super((t) => e[t - 1], e.length);
		}
	}, Tn = class extends Na {
		constructor(e) {
			super(), this.value = e, this._t = new Ea(this.value);
		}
		getValueOfRange(e) {
			return this._t.getOffsetRange(e).substring(this.value);
		}
		get length() {
			return this._t.textLength;
		}
		getTransformer() {
			return this._t;
		}
	}, Ma = class Xn {
		static fromStringEdit(t, n) {
			const i = t.replacements.map((r) => Gt.fromStringReplacement(r, n));
			return new Xn(i);
		}
		static fromParallelReplacementsUnsorted(t) {
			const n = t.slice().sort(gt((i) => i.range, V.compareRangesUsingStarts));
			return new Xn(n);
		}
		constructor(t) {
			this.replacements = t, Pt(() => ni(t, (n, i) => n.range.getEndPosition().isBeforeOrEqual(i.range.getStartPosition())));
		}
		normalize() {
			const t = [];
			for (const n of this.replacements) if (t.length > 0 && t[t.length - 1].range.getEndPosition().equals(n.range.getStartPosition())) {
				const i = t[t.length - 1];
				t[t.length - 1] = new Gt(i.range.plusRange(n.range), i.text + n.text);
			} else n.isEmpty || t.push(n);
			return new Xn(t);
		}
		mapPosition(t) {
			let n = 0, i = 0, r = 0;
			for (const s of this.replacements) {
				const a = s.range.getStartPosition();
				if (t.isBeforeOrEqual(a)) break;
				const o = s.range.getEndPosition(), l = vt.ofText(s.text);
				if (t.isBefore(o)) {
					const c = new J(a.lineNumber + n, a.column + (a.lineNumber + n === i ? r : 0));
					return Sn(c, l.addToPosition(c));
				}
				a.lineNumber + n !== i && (r = 0), n += l.lineCount - (s.range.endLineNumber - s.range.startLineNumber), l.lineCount === 0 ? o.lineNumber !== a.lineNumber ? r += l.columnCount - (o.column - 1) : r += l.columnCount - (o.column - a.column) : r = l.columnCount, i = o.lineNumber + n;
			}
			return new J(t.lineNumber + n, t.column + (t.lineNumber + n === i ? r : 0));
		}
		mapRange(t) {
			function n(r) {
				return r instanceof J ? r : r.getStartPosition();
			}
			function i(r) {
				return r instanceof J ? r : r.getEndPosition();
			}
			return Sn(n(this.mapPosition(t.getStartPosition())), i(this.mapPosition(t.getEndPosition())));
		}
		apply(t) {
			let n = "", i = new J(1, 1);
			for (const s of this.replacements) {
				const a = s.range, o = a.getStartPosition(), l = a.getEndPosition(), c = Sn(i, o);
				c.isEmpty() || (n += t.getValueOfRange(c)), n += s.text, i = l;
			}
			const r = Sn(i, t.endPositionExclusive);
			return r.isEmpty() || (n += t.getValueOfRange(r)), n;
		}
		applyToString(t) {
			const n = new Tn(t);
			return this.apply(n);
		}
		getNewRanges() {
			const t = [];
			let n = 0, i = 0, r = 0;
			for (const s of this.replacements) {
				const a = vt.ofText(s.text), o = J.lift({
					lineNumber: s.range.startLineNumber + i,
					column: s.range.startColumn + (s.range.startLineNumber === n ? r : 0)
				}), l = a.createRange(o);
				t.push(l), i = l.endLineNumber - s.range.endLineNumber, r = l.endColumn - s.range.endColumn, n = s.range.endLineNumber;
			}
			return t;
		}
		toReplacement(t) {
			if (this.replacements.length === 0) throw new le();
			if (this.replacements.length === 1) return this.replacements[0];
			const n = this.replacements[0].range.getStartPosition(), i = this.replacements[this.replacements.length - 1].range.getEndPosition();
			let r = "";
			for (let s = 0; s < this.replacements.length; s++) {
				const a = this.replacements[s];
				if (r += a.text, s < this.replacements.length - 1) {
					const o = this.replacements[s + 1], l = V.fromPositions(a.range.getEndPosition(), o.range.getStartPosition()), c = t.getValueOfRange(l);
					r += c;
				}
			}
			return new Gt(V.fromPositions(n, i), r);
		}
		toString(t) {
			return t === void 0 ? this.replacements.map((n) => n.toString()).join(`
`) : typeof t == "string" ? this.toString(new Tn(t)) : this.replacements.length === 0 ? "" : this.replacements.map((n) => {
				const r = t.getValueOfRange(n.range), s = V.fromPositions(new J(Math.max(1, n.range.startLineNumber - 1), 1), n.range.getStartPosition());
				let a = t.getValueOfRange(s);
				a.length > 10 && (a = "..." + a.substring(a.length - 10));
				const o = V.fromPositions(n.range.getEndPosition(), new J(n.range.endLineNumber + 1, 1));
				let l = t.getValueOfRange(o);
				l.length > 10 && (l = l.substring(0, 10) + "...");
				let c = r;
				if (c.length > 10) {
					const d = Math.floor(5);
					c = c.substring(0, d) + "..." + c.substring(c.length - d);
				}
				let u = n.text;
				if (u.length > 10) {
					const d = Math.floor(5);
					u = u.substring(0, d) + "..." + u.substring(u.length - d);
				}
				return c.length === 0 ? `${a}❰${u}❱${l}` : `${a}❰${c}↦${u}❱${l}`;
			}).join(`
`);
		}
	}, Gt = class st {
		static joinReplacements(t, n) {
			if (t.length === 0) throw new le();
			if (t.length === 1) return t[0];
			const i = t[0].range.getStartPosition(), r = t[t.length - 1].range.getEndPosition();
			let s = "";
			for (let a = 0; a < t.length; a++) {
				const o = t[a];
				if (s += o.text, a < t.length - 1) {
					const l = t[a + 1], c = V.fromPositions(o.range.getEndPosition(), l.range.getStartPosition()), u = n.getValueOfRange(c);
					s += u;
				}
			}
			return new st(V.fromPositions(i, r), s);
		}
		static fromStringReplacement(t, n) {
			return new st(n.getTransformer().getRange(t.replaceRange), t.newText);
		}
		static delete(t) {
			return new st(t, "");
		}
		constructor(t, n) {
			this.range = t, this.text = n;
		}
		get isEmpty() {
			return this.range.isEmpty() && this.text.length === 0;
		}
		static equals(t, n) {
			return t.range.equalsRange(n.range) && t.text === n.text;
		}
		equals(t) {
			return st.equals(this, t);
		}
		removeCommonPrefixAndSuffix(t) {
			return this.removeCommonPrefix(t).removeCommonSuffix(t);
		}
		removeCommonPrefix(t) {
			const n = t.getValueOfRange(this.range).replaceAll(`\r
`, `
`), i = this.text.replaceAll(`\r
`, `
`), r = ci(n, i), s = vt.ofText(n.substring(0, r)).addToPosition(this.range.getStartPosition()), a = i.substring(r), o = V.fromPositions(s, this.range.getEndPosition());
			return new st(o, a);
		}
		removeCommonSuffix(t) {
			const n = t.getValueOfRange(this.range).replaceAll(`\r
`, `
`), i = this.text.replaceAll(`\r
`, `
`), r = hi(n, i), s = vt.ofText(n.substring(0, n.length - r)).addToPosition(this.range.getStartPosition()), a = i.substring(0, i.length - r), o = V.fromPositions(this.range.getStartPosition(), s);
			return new st(o, a);
		}
		toString() {
			const t = this.range.getStartPosition(), n = this.range.getEndPosition();
			return `(${t.lineNumber},${t.column} -> ${n.lineNumber},${n.column}): "${this.text}"`;
		}
	};
	function Sn(e, t) {
		if (e.lineNumber === t.lineNumber && e.column === Number.MAX_SAFE_INTEGER) return V.fromPositions(t, t);
		if (!e.isBeforeOrEqual(t)) throw new le("start must be before end");
		return new V(e.lineNumber, e.column, t.lineNumber, t.column);
	}
	var Ze = class Dt {
		static inverse(t, n, i) {
			const r = [];
			let s = 1, a = 1;
			for (const l of t) {
				const c = new Dt(new Q(s, l.original.startLineNumber), new Q(a, l.modified.startLineNumber));
				c.modified.isEmpty || r.push(c), s = l.original.endLineNumberExclusive, a = l.modified.endLineNumberExclusive;
			}
			const o = new Dt(new Q(s, n + 1), new Q(a, i + 1));
			return o.modified.isEmpty || r.push(o), r;
		}
		static clip(t, n, i) {
			const r = [];
			for (const s of t) {
				const a = s.original.intersect(n), o = s.modified.intersect(i);
				a && !a.isEmpty && o && !o.isEmpty && r.push(new Dt(a, o));
			}
			return r;
		}
		constructor(t, n) {
			this.original = t, this.modified = n;
		}
		toString() {
			return `{${this.original.toString()}->${this.modified.toString()}}`;
		}
		flip() {
			return new Dt(this.modified, this.original);
		}
		join(t) {
			return new Dt(this.original.join(t.original), this.modified.join(t.modified));
		}
		toRangeMapping() {
			const t = this.original.toInclusiveRange(), n = this.modified.toInclusiveRange();
			if (t && n) return new ke(t, n);
			if (this.original.startLineNumber === 1 || this.modified.startLineNumber === 1) {
				if (!(this.modified.startLineNumber === 1 && this.original.startLineNumber === 1)) throw new le("not a valid diff");
				return new ke(new V(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new V(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
			} else return new ke(new V(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), new V(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER));
		}
		toRangeMapping2(t, n) {
			if (Ca(this.original.endLineNumberExclusive, t) && Ca(this.modified.endLineNumberExclusive, n)) return new ke(new V(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new V(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
			if (!this.original.isEmpty && !this.modified.isEmpty) return new ke(V.fromPositions(new J(this.original.startLineNumber, 1), yt(new J(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), t)), V.fromPositions(new J(this.modified.startLineNumber, 1), yt(new J(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
			if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new ke(V.fromPositions(yt(new J(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER), t), yt(new J(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), t)), V.fromPositions(yt(new J(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER), n), yt(new J(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
			throw new le();
		}
	};
	function yt(e, t) {
		if (e.lineNumber < 1) return new J(1, 1);
		if (e.lineNumber > t.length) return new J(t.length, t[t.length - 1].length + 1);
		const n = t[e.lineNumber - 1];
		return e.column > n.length + 1 ? new J(e.lineNumber, n.length + 1) : e;
	}
	function Ca(e, t) {
		return e >= 1 && e <= t.length;
	}
	var Tt = class Jn extends Ze {
		static toTextEdit(t, n) {
			const i = [];
			for (const r of t) for (const s of r.innerChanges ?? []) {
				const a = s.toTextEdit(n);
				i.push(a);
			}
			return new Ma(i);
		}
		static fromRangeMappings(t) {
			const n = Q.join(t.map((r) => Q.fromRangeInclusive(r.originalRange))), i = Q.join(t.map((r) => Q.fromRangeInclusive(r.modifiedRange)));
			return new Jn(n, i, t);
		}
		constructor(t, n, i) {
			super(t, n), this.innerChanges = i;
		}
		flip() {
			return new Jn(this.modified, this.original, this.innerChanges?.map((t) => t.flip()));
		}
		withInnerChangesFromLineRanges() {
			return new Jn(this.original, this.modified, [this.toRangeMapping()]);
		}
	}, ke = class vr {
		static fromEdit(t) {
			const n = t.getNewRanges();
			return t.replacements.map((i, r) => new vr(i.range, n[r]));
		}
		static assertSorted(t) {
			for (let n = 1; n < t.length; n++) {
				const i = t[n - 1], r = t[n];
				if (!(i.originalRange.getEndPosition().isBeforeOrEqual(r.originalRange.getStartPosition()) && i.modifiedRange.getEndPosition().isBeforeOrEqual(r.modifiedRange.getStartPosition()))) throw new le("Range mappings must be sorted");
			}
		}
		constructor(t, n) {
			this.originalRange = t, this.modifiedRange = n;
		}
		toString() {
			return `{${this.originalRange.toString()}->${this.modifiedRange.toString()}}`;
		}
		flip() {
			return new vr(this.modifiedRange, this.originalRange);
		}
		toTextEdit(t) {
			const n = t.getValueOfRange(this.modifiedRange);
			return new Gt(this.originalRange, n);
		}
	};
	function kn(e, t, n, i = !1) {
		const r = [];
		for (const s of cu(e.map((a) => wu(a, t, n)), (a, o) => a.original.intersectsOrTouches(o.original) || a.modified.intersectsOrTouches(o.modified))) {
			const a = s[0], o = s[s.length - 1];
			r.push(new Tt(a.original.join(o.original), a.modified.join(o.modified), s.map((l) => l.innerChanges[0])));
		}
		return Pt(() => !i && r.length > 0 && (r[0].modified.startLineNumber !== r[0].original.startLineNumber || n.length.lineCount - r[r.length - 1].modified.endLineNumberExclusive !== t.length.lineCount - r[r.length - 1].original.endLineNumberExclusive) ? !1 : ni(r, (s, a) => a.original.startLineNumber - s.original.endLineNumberExclusive === a.modified.startLineNumber - s.modified.endLineNumberExclusive && s.original.endLineNumberExclusive < a.original.startLineNumber && s.modified.endLineNumberExclusive < a.modified.startLineNumber)), r;
	}
	function wu(e, t, n) {
		let i = 0, r = 0;
		e.modifiedRange.endColumn === 1 && e.originalRange.endColumn === 1 && e.originalRange.startLineNumber + i <= e.originalRange.endLineNumber && e.modifiedRange.startLineNumber + i <= e.modifiedRange.endLineNumber && (r = -1), e.modifiedRange.startColumn - 1 >= n.getLineLength(e.modifiedRange.startLineNumber) && e.originalRange.startColumn - 1 >= t.getLineLength(e.originalRange.startLineNumber) && e.originalRange.startLineNumber <= e.originalRange.endLineNumber + r && e.modifiedRange.startLineNumber <= e.modifiedRange.endLineNumber + r && (i = 1);
		return new Tt(new Q(e.originalRange.startLineNumber + i, e.originalRange.endLineNumber + 1 + r), new Q(e.modifiedRange.startLineNumber + i, e.modifiedRange.endLineNumber + 1 + r), [e]);
	}
	const vu = 3;
	var _u = class {
		computeDiff(e, t, n) {
			const i = new Su(e, t, {
				maxComputationTime: n.maxComputationTimeMs,
				shouldIgnoreTrimWhitespace: n.ignoreTrimWhitespace,
				shouldComputeCharChanges: !0,
				shouldMakePrettyDiff: !0,
				shouldPostProcessCharChanges: !0
			}).computeDiff(), r = [];
			let s = null;
			for (const a of i.changes) {
				let o;
				a.originalEndLineNumber === 0 ? o = new Q(a.originalStartLineNumber + 1, a.originalStartLineNumber + 1) : o = new Q(a.originalStartLineNumber, a.originalEndLineNumber + 1);
				let l;
				a.modifiedEndLineNumber === 0 ? l = new Q(a.modifiedStartLineNumber + 1, a.modifiedStartLineNumber + 1) : l = new Q(a.modifiedStartLineNumber, a.modifiedEndLineNumber + 1);
				let c = new Tt(o, l, a.charChanges?.map((u) => new ke(new V(u.originalStartLineNumber, u.originalStartColumn, u.originalEndLineNumber, u.originalEndColumn), new V(u.modifiedStartLineNumber, u.modifiedStartColumn, u.modifiedEndLineNumber, u.modifiedEndColumn))));
				s && (s.modified.endLineNumberExclusive === c.modified.startLineNumber || s.original.endLineNumberExclusive === c.original.startLineNumber) && (c = new Tt(s.original.join(c.original), s.modified.join(c.modified), s.innerChanges && c.innerChanges ? s.innerChanges.concat(c.innerChanges) : void 0), r.pop()), r.push(c), s = c;
			}
			return Pt(() => ni(r, (a, o) => o.original.startLineNumber - a.original.endLineNumberExclusive === o.modified.startLineNumber - a.modified.endLineNumberExclusive && a.original.endLineNumberExclusive < o.original.startLineNumber && a.modified.endLineNumberExclusive < o.modified.startLineNumber)), new Vt(r, [], i.quitEarly);
		}
	};
	function Ia(e, t, n, i) {
		return new bi(e, t, n).ComputeDiff(i);
	}
	var za = class {
		constructor(e) {
			const t = [], n = [];
			for (let i = 0, r = e.length; i < r; i++) t[i] = zi(e[i], 1), n[i] = Di(e[i], 1);
			this.lines = e, this._startColumns = t, this._endColumns = n;
		}
		getElements() {
			const e = [];
			for (let t = 0, n = this.lines.length; t < n; t++) e[t] = this.lines[t].substring(this._startColumns[t] - 1, this._endColumns[t] - 1);
			return e;
		}
		getStrictElement(e) {
			return this.lines[e];
		}
		getStartLineNumber(e) {
			return e + 1;
		}
		getEndLineNumber(e) {
			return e + 1;
		}
		createCharSequence(e, t, n) {
			const i = [], r = [], s = [];
			let a = 0;
			for (let o = t; o <= n; o++) {
				const l = this.lines[o], c = e ? this._startColumns[o] : 1, u = e ? this._endColumns[o] : l.length + 1;
				for (let d = c; d < u; d++) i[a] = l.charCodeAt(d - 1), r[a] = o + 1, s[a] = d, a++;
				!e && o < n && (i[a] = 10, r[a] = o + 1, s[a] = l.length + 1, a++);
			}
			return new yu(i, r, s);
		}
	}, yu = class {
		constructor(e, t, n) {
			this._charCodes = e, this._lineNumbers = t, this._columns = n;
		}
		toString() {
			return "[" + this._charCodes.map((e, t) => (e === 10 ? "\\n" : String.fromCharCode(e)) + `-(${this._lineNumbers[t]},${this._columns[t]})`).join(", ") + "]";
		}
		_assertIndex(e, t) {
			if (e < 0 || e >= t.length) throw new Error("Illegal index");
		}
		getElements() {
			return this._charCodes;
		}
		getStartLineNumber(e) {
			return e > 0 && e === this._lineNumbers.length ? this.getEndLineNumber(e - 1) : (this._assertIndex(e, this._lineNumbers), this._lineNumbers[e]);
		}
		getEndLineNumber(e) {
			return e === -1 ? this.getStartLineNumber(e + 1) : (this._assertIndex(e, this._lineNumbers), this._charCodes[e] === 10 ? this._lineNumbers[e] + 1 : this._lineNumbers[e]);
		}
		getStartColumn(e) {
			return e > 0 && e === this._columns.length ? this.getEndColumn(e - 1) : (this._assertIndex(e, this._columns), this._columns[e]);
		}
		getEndColumn(e) {
			return e === -1 ? this.getStartColumn(e + 1) : (this._assertIndex(e, this._columns), this._charCodes[e] === 10 ? 1 : this._columns[e] + 1);
		}
	}, Ln = class ec {
		constructor(t, n, i, r, s, a, o, l) {
			this.originalStartLineNumber = t, this.originalStartColumn = n, this.originalEndLineNumber = i, this.originalEndColumn = r, this.modifiedStartLineNumber = s, this.modifiedStartColumn = a, this.modifiedEndLineNumber = o, this.modifiedEndColumn = l;
		}
		static createFromDiffChange(t, n, i) {
			const r = n.getStartLineNumber(t.originalStart), s = n.getStartColumn(t.originalStart), a = n.getEndLineNumber(t.originalStart + t.originalLength - 1), o = n.getEndColumn(t.originalStart + t.originalLength - 1), l = i.getStartLineNumber(t.modifiedStart), c = i.getStartColumn(t.modifiedStart), u = i.getEndLineNumber(t.modifiedStart + t.modifiedLength - 1), d = i.getEndColumn(t.modifiedStart + t.modifiedLength - 1);
			return new ec(r, s, a, o, l, c, u, d);
		}
	};
	function Tu(e) {
		if (e.length <= 1) return e;
		const t = [e[0]];
		let n = t[0];
		for (let i = 1, r = e.length; i < r; i++) {
			const s = e[i], a = s.originalStart - (n.originalStart + n.originalLength), o = s.modifiedStart - (n.modifiedStart + n.modifiedLength);
			Math.min(a, o) < vu ? (n.originalLength = s.originalStart + s.originalLength - n.originalStart, n.modifiedLength = s.modifiedStart + s.modifiedLength - n.modifiedStart) : (t.push(s), n = s);
		}
		return t;
	}
	var Ii = class tc {
		constructor(t, n, i, r, s) {
			this.originalStartLineNumber = t, this.originalEndLineNumber = n, this.modifiedStartLineNumber = i, this.modifiedEndLineNumber = r, this.charChanges = s;
		}
		static createFromDiffResult(t, n, i, r, s, a, o) {
			let l, c, u, d, m;
			if (n.originalLength === 0 ? (l = i.getStartLineNumber(n.originalStart) - 1, c = 0) : (l = i.getStartLineNumber(n.originalStart), c = i.getEndLineNumber(n.originalStart + n.originalLength - 1)), n.modifiedLength === 0 ? (u = r.getStartLineNumber(n.modifiedStart) - 1, d = 0) : (u = r.getStartLineNumber(n.modifiedStart), d = r.getEndLineNumber(n.modifiedStart + n.modifiedLength - 1)), a && n.originalLength > 0 && n.originalLength < 20 && n.modifiedLength > 0 && n.modifiedLength < 20 && s()) {
				const f = i.createCharSequence(t, n.originalStart, n.originalStart + n.originalLength - 1), p = r.createCharSequence(t, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1);
				if (f.getElements().length > 0 && p.getElements().length > 0) {
					let b = Ia(f, p, s, !0).changes;
					o && (b = Tu(b)), m = [];
					for (let y = 0, _ = b.length; y < _; y++) m.push(Ln.createFromDiffChange(b[y], f, p));
				}
			}
			return new tc(l, c, u, d, m);
		}
	}, Su = class {
		constructor(e, t, n) {
			this.shouldComputeCharChanges = n.shouldComputeCharChanges, this.shouldPostProcessCharChanges = n.shouldPostProcessCharChanges, this.shouldIgnoreTrimWhitespace = n.shouldIgnoreTrimWhitespace, this.shouldMakePrettyDiff = n.shouldMakePrettyDiff, this.originalLines = e, this.modifiedLines = t, this.original = new za(e), this.modified = new za(t), this.continueLineDiff = Da(n.maxComputationTime), this.continueCharDiff = Da(n.maxComputationTime === 0 ? 0 : Math.min(n.maxComputationTime, 5e3));
		}
		computeDiff() {
			if (this.original.lines.length === 1 && this.original.lines[0].length === 0) return this.modified.lines.length === 1 && this.modified.lines[0].length === 0 ? {
				quitEarly: !1,
				changes: []
			} : {
				quitEarly: !1,
				changes: [{
					originalStartLineNumber: 1,
					originalEndLineNumber: 1,
					modifiedStartLineNumber: 1,
					modifiedEndLineNumber: this.modified.lines.length,
					charChanges: void 0
				}]
			};
			if (this.modified.lines.length === 1 && this.modified.lines[0].length === 0) return {
				quitEarly: !1,
				changes: [{
					originalStartLineNumber: 1,
					originalEndLineNumber: this.original.lines.length,
					modifiedStartLineNumber: 1,
					modifiedEndLineNumber: 1,
					charChanges: void 0
				}]
			};
			const e = Ia(this.original, this.modified, this.continueLineDiff, this.shouldMakePrettyDiff), t = e.changes, n = e.quitEarly;
			if (this.shouldIgnoreTrimWhitespace) {
				const a = [];
				for (let o = 0, l = t.length; o < l; o++) a.push(Ii.createFromDiffResult(this.shouldIgnoreTrimWhitespace, t[o], this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges));
				return {
					quitEarly: n,
					changes: a
				};
			}
			const i = [];
			let r = 0, s = 0;
			for (let a = -1, o = t.length; a < o; a++) {
				const l = a + 1 < o ? t[a + 1] : null, c = l ? l.originalStart : this.originalLines.length, u = l ? l.modifiedStart : this.modifiedLines.length;
				for (; r < c && s < u;) {
					const d = this.originalLines[r], m = this.modifiedLines[s];
					if (d !== m) {
						{
							let f = zi(d, 1), p = zi(m, 1);
							for (; f > 1 && p > 1 && d.charCodeAt(f - 2) === m.charCodeAt(p - 2);) f--, p--;
							(f > 1 || p > 1) && this._pushTrimWhitespaceCharChange(i, r + 1, 1, f, s + 1, 1, p);
						}
						{
							let f = Di(d, 1), p = Di(m, 1);
							const b = d.length + 1, y = m.length + 1;
							for (; f < b && p < y && d.charCodeAt(f - 1) === d.charCodeAt(p - 1);) f++, p++;
							(f < b || p < y) && this._pushTrimWhitespaceCharChange(i, r + 1, f, b, s + 1, p, y);
						}
					}
					r++, s++;
				}
				l && (i.push(Ii.createFromDiffResult(this.shouldIgnoreTrimWhitespace, l, this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges)), r += l.originalLength, s += l.modifiedLength);
			}
			return {
				quitEarly: n,
				changes: i
			};
		}
		_pushTrimWhitespaceCharChange(e, t, n, i, r, s, a) {
			if (this._mergeTrimWhitespaceCharChange(e, t, n, i, r, s, a)) return;
			let o;
			this.shouldComputeCharChanges && (o = [new Ln(t, n, t, i, r, s, r, a)]), e.push(new Ii(t, t, r, r, o));
		}
		_mergeTrimWhitespaceCharChange(e, t, n, i, r, s, a) {
			const o = e.length;
			if (o === 0) return !1;
			const l = e[o - 1];
			return l.originalEndLineNumber === 0 || l.modifiedEndLineNumber === 0 ? !1 : l.originalEndLineNumber === t && l.modifiedEndLineNumber === r ? (this.shouldComputeCharChanges && l.charChanges && l.charChanges.push(new Ln(t, n, t, i, r, s, r, a)), !0) : l.originalEndLineNumber + 1 === t && l.modifiedEndLineNumber + 1 === r ? (l.originalEndLineNumber = t, l.modifiedEndLineNumber = r, this.shouldComputeCharChanges && l.charChanges && l.charChanges.push(new Ln(t, n, t, i, r, s, r, a)), !0) : !1;
		}
	};
	function zi(e, t) {
		const n = jc(e);
		return n === -1 ? t : n + 1;
	}
	function Di(e, t) {
		const n = Gc(e);
		return n === -1 ? t : n + 2;
	}
	function Da(e) {
		if (e === 0) return () => !0;
		const t = Date.now();
		return () => Date.now() - t < e;
	}
	var St = class _r {
		static trivial(t, n) {
			return new _r([new ge(j.ofLength(t.length), j.ofLength(n.length))], !1);
		}
		static trivialTimedOut(t, n) {
			return new _r([new ge(j.ofLength(t.length), j.ofLength(n.length))], !0);
		}
		constructor(t, n) {
			this.diffs = t, this.hitTimeout = n;
		}
	}, ge = class Fe {
		static invert(t, n) {
			const i = [];
			return hu(t, (r, s) => {
				i.push(Fe.fromOffsetPairs(r ? r.getEndExclusives() : Ke.zero, s ? s.getStarts() : new Ke(n, (r ? r.seq2Range.endExclusive - r.seq1Range.endExclusive : 0) + n)));
			}), i;
		}
		static fromOffsetPairs(t, n) {
			return new Fe(new j(t.offset1, n.offset1), new j(t.offset2, n.offset2));
		}
		static assertSorted(t) {
			let n;
			for (const i of t) {
				if (n && !(n.seq1Range.endExclusive <= i.seq1Range.start && n.seq2Range.endExclusive <= i.seq2Range.start)) throw new le("Sequence diffs must be sorted");
				n = i;
			}
		}
		constructor(t, n) {
			this.seq1Range = t, this.seq2Range = n;
		}
		swap() {
			return new Fe(this.seq2Range, this.seq1Range);
		}
		toString() {
			return `${this.seq1Range} <-> ${this.seq2Range}`;
		}
		join(t) {
			return new Fe(this.seq1Range.join(t.seq1Range), this.seq2Range.join(t.seq2Range));
		}
		delta(t) {
			return t === 0 ? this : new Fe(this.seq1Range.delta(t), this.seq2Range.delta(t));
		}
		deltaStart(t) {
			return t === 0 ? this : new Fe(this.seq1Range.deltaStart(t), this.seq2Range.deltaStart(t));
		}
		deltaEnd(t) {
			return t === 0 ? this : new Fe(this.seq1Range.deltaEnd(t), this.seq2Range.deltaEnd(t));
		}
		intersect(t) {
			const n = this.seq1Range.intersect(t.seq1Range), i = this.seq2Range.intersect(t.seq2Range);
			if (!(!n || !i)) return new Fe(n, i);
		}
		getStarts() {
			return new Ke(this.seq1Range.start, this.seq2Range.start);
		}
		getEndExclusives() {
			return new Ke(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
		}
	}, Ke = class Yn {
		static {
			this.zero = new Yn(0, 0);
		}
		static {
			this.max = new Yn(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
		}
		constructor(t, n) {
			this.offset1 = t, this.offset2 = n;
		}
		toString() {
			return `${this.offset1} <-> ${this.offset2}`;
		}
		delta(t) {
			return t === 0 ? this : new Yn(this.offset1 + t, this.offset2 + t);
		}
		equals(t) {
			return this.offset1 === t.offset1 && this.offset2 === t.offset2;
		}
	}, Hi = class nc {
		static {
			this.instance = new nc();
		}
		isValid() {
			return !0;
		}
	}, ku = class {
		constructor(e) {
			if (this.timeout = e, this.startTime = Date.now(), this.valid = !0, e <= 0) throw new le("timeout must be positive");
		}
		isValid() {
			return !(Date.now() - this.startTime < this.timeout) && this.valid && (this.valid = !1), this.valid;
		}
	}, Ui = class {
		constructor(e, t) {
			this.width = e, this.height = t, this.array = [], this.array = new Array(e * t);
		}
		get(e, t) {
			return this.array[e + t * this.width];
		}
		set(e, t, n) {
			this.array[e + t * this.width] = n;
		}
	};
	function Pi(e) {
		return e === 32 || e === 9;
	}
	var Ha = class yr {
		static {
			this.chrKeys = /* @__PURE__ */ new Map();
		}
		static getKey(t) {
			let n = this.chrKeys.get(t);
			return n === void 0 && (n = this.chrKeys.size, this.chrKeys.set(t, n)), n;
		}
		constructor(t, n, i) {
			this.range = t, this.lines = n, this.source = i, this.histogram = [];
			let r = 0;
			for (let s = t.startLineNumber - 1; s < t.endLineNumberExclusive - 1; s++) {
				const a = n[s];
				for (let l = 0; l < a.length; l++) {
					r++;
					const c = a[l], u = yr.getKey(c);
					this.histogram[u] = (this.histogram[u] || 0) + 1;
				}
				r++;
				const o = yr.getKey(`
`);
				this.histogram[o] = (this.histogram[o] || 0) + 1;
			}
			this.totalCount = r;
		}
		computeSimilarity(t) {
			let n = 0;
			const i = Math.max(this.histogram.length, t.histogram.length);
			for (let r = 0; r < i; r++) n += Math.abs((this.histogram[r] ?? 0) - (t.histogram[r] ?? 0));
			return 1 - n / (this.totalCount + t.totalCount);
		}
	}, Lu = class {
		compute(e, t, n = Hi.instance, i) {
			if (e.length === 0 || t.length === 0) return St.trivial(e, t);
			const r = new Ui(e.length, t.length), s = new Ui(e.length, t.length), a = new Ui(e.length, t.length);
			for (let f = 0; f < e.length; f++) for (let p = 0; p < t.length; p++) {
				if (!n.isValid()) return St.trivialTimedOut(e, t);
				const b = f === 0 ? 0 : r.get(f - 1, p), y = p === 0 ? 0 : r.get(f, p - 1);
				let _;
				e.getElement(f) === t.getElement(p) ? (f === 0 || p === 0 ? _ = 0 : _ = r.get(f - 1, p - 1), f > 0 && p > 0 && s.get(f - 1, p - 1) === 3 && (_ += a.get(f - 1, p - 1)), _ += i ? i(f, p) : 1) : _ = -1;
				const T = Math.max(b, y, _);
				if (T === _) {
					const L = f > 0 && p > 0 ? a.get(f - 1, p - 1) : 0;
					a.set(f, p, L + 1), s.set(f, p, 3);
				} else T === b ? (a.set(f, p, 0), s.set(f, p, 1)) : T === y && (a.set(f, p, 0), s.set(f, p, 2));
				r.set(f, p, T);
			}
			const o = [];
			let l = e.length, c = t.length;
			function u(f, p) {
				(f + 1 !== l || p + 1 !== c) && o.push(new ge(new j(f + 1, l), new j(p + 1, c))), l = f, c = p;
			}
			let d = e.length - 1, m = t.length - 1;
			for (; d >= 0 && m >= 0;) s.get(d, m) === 3 ? (u(d, m), d--, m--) : s.get(d, m) === 1 ? d-- : m--;
			return u(-1, -1), o.reverse(), new St(o, !1);
		}
	}, Ua = class {
		compute(e, t, n = Hi.instance) {
			if (e.length === 0 || t.length === 0) return St.trivial(e, t);
			const i = e, r = t;
			function s(p, b) {
				for (; p < i.length && b < r.length && i.getElement(p) === r.getElement(b);) p++, b++;
				return p;
			}
			let a = 0;
			const o = new xu();
			o.set(0, s(0, 0));
			const l = new Ru();
			l.set(0, o.get(0) === 0 ? null : new Pa(null, 0, 0, o.get(0)));
			let c = 0;
			e: for (;;) {
				if (a++, !n.isValid()) return St.trivialTimedOut(i, r);
				const p = -Math.min(a, r.length + a % 2), b = Math.min(a, i.length + a % 2);
				for (c = p; c <= b; c += 2) {
					const y = c === b ? -1 : o.get(c + 1), _ = c === p ? -1 : o.get(c - 1) + 1, T = Math.min(Math.max(y, _), i.length), L = T - c;
					if (T > i.length || L > r.length) continue;
					const z = s(T, L);
					o.set(c, z);
					const H = T === y ? l.get(c + 1) : l.get(c - 1);
					if (l.set(c, z !== T ? new Pa(H, T, L, z - T) : H), o.get(c) === i.length && o.get(c) - c === r.length) break e;
				}
			}
			let u = l.get(c);
			const d = [];
			let m = i.length, f = r.length;
			for (;;) {
				const p = u ? u.x + u.length : 0, b = u ? u.y + u.length : 0;
				if ((p !== m || b !== f) && d.push(new ge(new j(p, m), new j(b, f))), !u) break;
				m = u.x, f = u.y, u = u.prev;
			}
			return d.reverse(), new St(d, !1);
		}
	}, Pa = class {
		constructor(e, t, n, i) {
			this.prev = e, this.x = t, this.y = n, this.length = i;
		}
	}, xu = class {
		constructor() {
			this.positiveArr = /* @__PURE__ */ new Int32Array(10), this.negativeArr = /* @__PURE__ */ new Int32Array(10);
		}
		get(e) {
			return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
		}
		set(e, t) {
			if (e < 0) {
				if (e = -e - 1, e >= this.negativeArr.length) {
					const n = this.negativeArr;
					this.negativeArr = new Int32Array(n.length * 2), this.negativeArr.set(n);
				}
				this.negativeArr[e] = t;
			} else {
				if (e >= this.positiveArr.length) {
					const n = this.positiveArr;
					this.positiveArr = new Int32Array(n.length * 2), this.positiveArr.set(n);
				}
				this.positiveArr[e] = t;
			}
		}
	}, Ru = class {
		constructor() {
			this.positiveArr = [], this.negativeArr = [];
		}
		get(e) {
			return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
		}
		set(e, t) {
			e < 0 ? (e = -e - 1, this.negativeArr[e] = t) : this.positiveArr[e] = t;
		}
	}, xn = class {
		constructor(e, t, n) {
			this.lines = e, this.range = t, this.considerWhitespaceChanges = n, this.elements = [], this.firstElementOffsetByLineIdx = [], this.lineStartOffsets = [], this.trimmedWsLengthsByLineIdx = [], this.firstElementOffsetByLineIdx.push(0);
			for (let i = this.range.startLineNumber; i <= this.range.endLineNumber; i++) {
				let r = e[i - 1], s = 0;
				i === this.range.startLineNumber && this.range.startColumn > 1 && (s = this.range.startColumn - 1, r = r.substring(s)), this.lineStartOffsets.push(s);
				let a = 0;
				if (!n) {
					const l = r.trimStart();
					a = r.length - l.length, r = l.trimEnd();
				}
				this.trimmedWsLengthsByLineIdx.push(a);
				const o = i === this.range.endLineNumber ? Math.min(this.range.endColumn - 1 - s - a, r.length) : r.length;
				for (let l = 0; l < o; l++) this.elements.push(r.charCodeAt(l));
				i < this.range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
			}
		}
		toString() {
			return `Slice: "${this.text}"`;
		}
		get text() {
			return this.getText(new j(0, this.length));
		}
		getText(e) {
			return this.elements.slice(e.start, e.endExclusive).map((t) => String.fromCharCode(t)).join("");
		}
		getElement(e) {
			return this.elements[e];
		}
		get length() {
			return this.elements.length;
		}
		getBoundaryScore(e) {
			const t = Oa(e > 0 ? this.elements[e - 1] : -1), n = Oa(e < this.elements.length ? this.elements[e] : -1);
			if (t === 7 && n === 8) return 0;
			if (t === 8) return 150;
			let i = 0;
			return t !== n && (i += 10, t === 0 && n === 1 && (i += 1)), i += qa(t), i += qa(n), i;
		}
		translateOffset(e, t = "right") {
			const n = wt(this.firstElementOffsetByLineIdx, (r) => r <= e), i = e - this.firstElementOffsetByLineIdx[n];
			return new J(this.range.startLineNumber + n, 1 + this.lineStartOffsets[n] + i + (i === 0 && t === "left" ? 0 : this.trimmedWsLengthsByLineIdx[n]));
		}
		translateRange(e) {
			const t = this.translateOffset(e.start, "right"), n = this.translateOffset(e.endExclusive, "left");
			return n.isBefore(t) ? V.fromPositions(n, n) : V.fromPositions(t, n);
		}
		findWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !kt(this.elements[e])) return;
			let t = e;
			for (; t > 0 && kt(this.elements[t - 1]);) t--;
			let n = e;
			for (; n < this.elements.length && kt(this.elements[n]);) n++;
			return new j(t, n);
		}
		findSubWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !kt(this.elements[e])) return;
			let t = e;
			for (; t > 0 && kt(this.elements[t - 1]) && !Wa(this.elements[t]);) t--;
			let n = e;
			for (; n < this.elements.length && kt(this.elements[n]) && !Wa(this.elements[n]);) n++;
			return new j(t, n);
		}
		countLinesIn(e) {
			return this.translateOffset(e.endExclusive).lineNumber - this.translateOffset(e.start).lineNumber;
		}
		isStronglyEqual(e, t) {
			return this.elements[e] === this.elements[t];
		}
		extendToFullLines(e) {
			return new j(bt(this.firstElementOffsetByLineIdx, (i) => i <= e.start) ?? 0, fu(this.firstElementOffsetByLineIdx, (i) => e.endExclusive <= i) ?? this.elements.length);
		}
	};
	function kt(e) {
		return e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57;
	}
	function Wa(e) {
		return e >= 65 && e <= 90;
	}
	const Au = {
		0: 0,
		1: 0,
		2: 0,
		3: 10,
		4: 2,
		5: 30,
		6: 3,
		7: 10,
		8: 10
	};
	function qa(e) {
		return Au[e];
	}
	function Oa(e) {
		return e === 10 ? 8 : e === 13 ? 7 : Pi(e) ? 6 : e >= 97 && e <= 122 ? 0 : e >= 65 && e <= 90 ? 1 : e >= 48 && e <= 57 ? 2 : e === -1 ? 3 : e === 44 || e === 59 ? 5 : 4;
	}
	function Eu(e, t, n, i, r, s) {
		let { moves: a, excludedChanges: o } = Mu(e, t, n, s);
		if (!s.isValid()) return [];
		const l = Cu(e.filter((c) => !o.has(c)), i, r, t, n, s);
		return du(a, l), a = Iu(a), a = a.filter((c) => {
			const u = c.original.toOffsetRange().slice(t).map((d) => d.trim());
			return u.join(`
`).length >= 15 && Nu(u, (d) => d.length >= 2) >= 2;
		}), a = zu(e, a), a;
	}
	function Nu(e, t) {
		let n = 0;
		for (const i of e) t(i) && n++;
		return n;
	}
	function Mu(e, t, n, i) {
		const r = [], s = e.filter((l) => l.modified.isEmpty && l.original.length >= 3).map((l) => new Ha(l.original, t, l)), a = new Set(e.filter((l) => l.original.isEmpty && l.modified.length >= 3).map((l) => new Ha(l.modified, n, l))), o = /* @__PURE__ */ new Set();
		for (const l of s) {
			let c = -1, u;
			for (const d of a) {
				const m = l.computeSimilarity(d);
				m > c && (c = m, u = d);
			}
			if (c > .9 && u && (a.delete(u), r.push(new Ze(l.range, u.range)), o.add(l.source), o.add(u.source)), !i.isValid()) return {
				moves: r,
				excludedChanges: o
			};
		}
		return {
			moves: r,
			excludedChanges: o
		};
	}
	function Cu(e, t, n, i, r, s) {
		const a = [], o = new Qh();
		for (const m of e) for (let f = m.original.startLineNumber; f < m.original.endLineNumberExclusive - 2; f++) {
			const p = `${t[f - 1]}:${t[f + 1 - 1]}:${t[f + 2 - 1]}`;
			o.add(p, { range: new Q(f, f + 3) });
		}
		const l = [];
		e.sort(gt((m) => m.modified.startLineNumber, $t));
		for (const m of e) {
			let f = [];
			for (let p = m.modified.startLineNumber; p < m.modified.endLineNumberExclusive - 2; p++) {
				const b = `${n[p - 1]}:${n[p + 1 - 1]}:${n[p + 2 - 1]}`, y = new Q(p, p + 3), _ = [];
				o.forEach(b, ({ range: T }) => {
					for (const z of f) if (z.originalLineRange.endLineNumberExclusive + 1 === T.endLineNumberExclusive && z.modifiedLineRange.endLineNumberExclusive + 1 === y.endLineNumberExclusive) {
						z.originalLineRange = new Q(z.originalLineRange.startLineNumber, T.endLineNumberExclusive), z.modifiedLineRange = new Q(z.modifiedLineRange.startLineNumber, y.endLineNumberExclusive), _.push(z);
						return;
					}
					const L = {
						modifiedLineRange: y,
						originalLineRange: T
					};
					l.push(L), _.push(L);
				}), f = _;
			}
			if (!s.isValid()) return [];
		}
		l.sort(mu(gt((m) => m.modifiedLineRange.length, $t)));
		const c = new yn(), u = new yn();
		for (const m of l) {
			const f = m.modifiedLineRange.startLineNumber - m.originalLineRange.startLineNumber, p = c.subtractFrom(m.modifiedLineRange), b = u.subtractFrom(m.originalLineRange).getWithDelta(f), y = p.getIntersection(b);
			for (const _ of y.ranges) {
				if (_.length < 3) continue;
				const T = _, L = _.delta(-f);
				a.push(new Ze(L, T)), c.addRange(T), u.addRange(L);
			}
		}
		a.sort(gt((m) => m.original.startLineNumber, $t));
		const d = new Aa(e);
		for (let m = 0; m < a.length; m++) {
			const f = a[m], p = d.findLastMonotonous((w) => w.original.startLineNumber <= f.original.startLineNumber), b = bt(e, (w) => w.modified.startLineNumber <= f.modified.startLineNumber), y = Math.max(f.original.startLineNumber - p.original.startLineNumber, f.modified.startLineNumber - b.modified.startLineNumber), _ = d.findLastMonotonous((w) => w.original.startLineNumber < f.original.endLineNumberExclusive), T = bt(e, (w) => w.modified.startLineNumber < f.modified.endLineNumberExclusive), L = Math.max(_.original.endLineNumberExclusive - f.original.endLineNumberExclusive, T.modified.endLineNumberExclusive - f.modified.endLineNumberExclusive);
			let z = 0;
			for (; z < y; z++) {
				const w = f.original.startLineNumber - z - 1, g = f.modified.startLineNumber - z - 1;
				if (w < 1 || g < 1 || c.contains(g) || u.contains(w) || !Fa(i[w - 1], r[g - 1], s)) break;
			}
			z > 0 && (u.addRange(new Q(f.original.startLineNumber - z, f.original.startLineNumber)), c.addRange(new Q(f.modified.startLineNumber - z, f.modified.startLineNumber)));
			let H = 0;
			for (; H < L; H++) {
				const w = f.original.endLineNumberExclusive + H, g = f.modified.endLineNumberExclusive + H;
				if (w > i.length || g > r.length || c.contains(g) || u.contains(w) || !Fa(i[w - 1], r[g - 1], s)) break;
			}
			H > 0 && (u.addRange(new Q(f.original.endLineNumberExclusive, f.original.endLineNumberExclusive + H)), c.addRange(new Q(f.modified.endLineNumberExclusive, f.modified.endLineNumberExclusive + H))), (z > 0 || H > 0) && (a[m] = new Ze(new Q(f.original.startLineNumber - z, f.original.endLineNumberExclusive + H), new Q(f.modified.startLineNumber - z, f.modified.endLineNumberExclusive + H)));
		}
		return a;
	}
	function Fa(e, t, n) {
		if (e.trim() === t.trim()) return !0;
		if (e.length > 300 && t.length > 300) return !1;
		const i = new Ua().compute(new xn([e], new V(1, 1, 1, e.length), !1), new xn([t], new V(1, 1, 1, t.length), !1), n);
		let r = 0;
		const s = ge.invert(i.diffs, e.length);
		for (const l of s) l.seq1Range.forEach((c) => {
			Pi(e.charCodeAt(c)) || r++;
		});
		function a(l) {
			let c = 0;
			for (let u = 0; u < e.length; u++) Pi(l.charCodeAt(u)) || c++;
			return c;
		}
		const o = a(e.length > t.length ? e : t);
		return r / o > .6 && o > 10;
	}
	function Iu(e) {
		if (e.length === 0) return e;
		e.sort(gt((n) => n.original.startLineNumber, $t));
		const t = [e[0]];
		for (let n = 1; n < e.length; n++) {
			const i = t[t.length - 1], r = e[n], s = r.original.startLineNumber - i.original.endLineNumberExclusive, a = r.modified.startLineNumber - i.modified.endLineNumberExclusive;
			if (s >= 0 && a >= 0 && s + a <= 2) {
				t[t.length - 1] = i.join(r);
				continue;
			}
			t.push(r);
		}
		return t;
	}
	function zu(e, t) {
		const n = new Aa(e);
		return t = t.filter((i) => (n.findLastMonotonous((r) => r.original.startLineNumber < i.original.endLineNumberExclusive) || new Ze(new Q(1, 1), new Q(1, 1))) !== bt(e, (r) => r.modified.startLineNumber < i.modified.endLineNumberExclusive)), t;
	}
	function Ba(e, t, n) {
		let i = n;
		return i = Va(e, t, i), i = Va(e, t, i), i = Du(e, t, i), i;
	}
	function Va(e, t, n) {
		if (n.length === 0) return n;
		const i = [];
		i.push(n[0]);
		for (let s = 1; s < n.length; s++) {
			const a = i[i.length - 1];
			let o = n[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = o.seq1Range.start - a.seq1Range.endExclusive;
				let c = 1;
				for (; c <= l && !(e.getElement(o.seq1Range.start - c) !== e.getElement(o.seq1Range.endExclusive - c) || t.getElement(o.seq2Range.start - c) !== t.getElement(o.seq2Range.endExclusive - c)); c++);
				if (c--, c === l) {
					i[i.length - 1] = new ge(new j(a.seq1Range.start, o.seq1Range.endExclusive - l), new j(a.seq2Range.start, o.seq2Range.endExclusive - l));
					continue;
				}
				o = o.delta(-c);
			}
			i.push(o);
		}
		const r = [];
		for (let s = 0; s < i.length - 1; s++) {
			const a = i[s + 1];
			let o = i[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = a.seq1Range.start - o.seq1Range.endExclusive;
				let c = 0;
				for (; c < l && !(!e.isStronglyEqual(o.seq1Range.start + c, o.seq1Range.endExclusive + c) || !t.isStronglyEqual(o.seq2Range.start + c, o.seq2Range.endExclusive + c)); c++);
				if (c === l) {
					i[s + 1] = new ge(new j(o.seq1Range.start + l, a.seq1Range.endExclusive), new j(o.seq2Range.start + l, a.seq2Range.endExclusive));
					continue;
				}
				c > 0 && (o = o.delta(c));
			}
			r.push(o);
		}
		return i.length > 0 && r.push(i[i.length - 1]), r;
	}
	function Du(e, t, n) {
		if (!e.getBoundaryScore || !t.getBoundaryScore) return n;
		for (let i = 0; i < n.length; i++) {
			const r = i > 0 ? n[i - 1] : void 0, s = n[i], a = i + 1 < n.length ? n[i + 1] : void 0, o = new j(r ? r.seq1Range.endExclusive + 1 : 0, a ? a.seq1Range.start - 1 : e.length), l = new j(r ? r.seq2Range.endExclusive + 1 : 0, a ? a.seq2Range.start - 1 : t.length);
			s.seq1Range.isEmpty ? n[i] = $a(s, e, t, o, l) : s.seq2Range.isEmpty && (n[i] = $a(s.swap(), t, e, l, o).swap());
		}
		return n;
	}
	function $a(e, t, n, i, r) {
		let a = 1;
		for (; e.seq1Range.start - a >= i.start && e.seq2Range.start - a >= r.start && n.isStronglyEqual(e.seq2Range.start - a, e.seq2Range.endExclusive - a) && a < 100;) a++;
		a--;
		let o = 0;
		for (; e.seq1Range.start + o < i.endExclusive && e.seq2Range.endExclusive + o < r.endExclusive && n.isStronglyEqual(e.seq2Range.start + o, e.seq2Range.endExclusive + o) && o < 100;) o++;
		if (a === 0 && o === 0) return e;
		let l = 0, c = -1;
		for (let u = -a; u <= o; u++) {
			const d = e.seq2Range.start + u, m = e.seq2Range.endExclusive + u, f = e.seq1Range.start + u, p = t.getBoundaryScore(f) + n.getBoundaryScore(d) + n.getBoundaryScore(m);
			p > c && (c = p, l = u);
		}
		return e.delta(l);
	}
	function Hu(e, t, n) {
		const i = [];
		for (const r of n) {
			const s = i[i.length - 1];
			if (!s) {
				i.push(r);
				continue;
			}
			r.seq1Range.start - s.seq1Range.endExclusive <= 2 || r.seq2Range.start - s.seq2Range.endExclusive <= 2 ? i[i.length - 1] = new ge(s.seq1Range.join(r.seq1Range), s.seq2Range.join(r.seq2Range)) : i.push(r);
		}
		return i;
	}
	function ja(e, t, n, i, r = !1) {
		const s = ge.invert(n, e.length), a = [];
		let o = new Ke(0, 0);
		function l(c, u) {
			if (c.offset1 < o.offset1 || c.offset2 < o.offset2) return;
			const d = i(e, c.offset1), m = i(t, c.offset2);
			if (!d || !m) return;
			let f = new ge(d, m);
			const p = f.intersect(u);
			let b = p.seq1Range.length, y = p.seq2Range.length;
			for (; s.length > 0;) {
				const _ = s[0];
				if (!(_.seq1Range.intersects(f.seq1Range) || _.seq2Range.intersects(f.seq2Range))) break;
				const z = new ge(i(e, _.seq1Range.start), i(t, _.seq2Range.start)), H = z.intersect(_);
				if (b += H.seq1Range.length, y += H.seq2Range.length, f = f.join(z), f.seq1Range.endExclusive >= _.seq1Range.endExclusive) s.shift();
				else break;
			}
			(r && b + y < f.seq1Range.length + f.seq2Range.length || b + y < (f.seq1Range.length + f.seq2Range.length) * 2 / 3) && a.push(f), o = f.getEndExclusives();
		}
		for (; s.length > 0;) {
			const c = s.shift();
			c.seq1Range.isEmpty || (l(c.getStarts(), c), l(c.getEndExclusives().delta(-1), c));
		}
		return Uu(n, a);
	}
	function Uu(e, t) {
		const n = [];
		for (; e.length > 0 || t.length > 0;) {
			const i = e[0], r = t[0];
			let s;
			i && (!r || i.seq1Range.start < r.seq1Range.start) ? s = e.shift() : s = t.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
		}
		return n;
	}
	function Pu(e, t, n) {
		let i = n;
		if (i.length === 0) return i;
		let r = 0, s;
		do {
			s = !1;
			const o = [i[0]];
			for (let l = 1; l < i.length; l++) {
				let d = function(m, f) {
					const p = new j(u.seq1Range.endExclusive, c.seq1Range.start);
					return e.getText(p).replace(/\s/g, "").length <= 4 && (m.seq1Range.length + m.seq2Range.length > 5 || f.seq1Range.length + f.seq2Range.length > 5);
				};
				const c = i[l], u = o[o.length - 1];
				d(u, c) ? (s = !0, o[o.length - 1] = o[o.length - 1].join(c)) : o.push(c);
			}
			i = o;
		} while (r++ < 10 && s);
		return i;
	}
	function Wu(e, t, n) {
		let i = n;
		if (i.length === 0) return i;
		let r = 0, s;
		do {
			s = !1;
			const l = [i[0]];
			for (let c = 1; c < i.length; c++) {
				let m = function(f, p) {
					const b = new j(d.seq1Range.endExclusive, u.seq1Range.start);
					if (e.countLinesIn(b) > 5 || b.length > 500) return !1;
					const y = e.getText(b).trim();
					if (y.length > 20 || y.split(/\r\n|\r|\n/).length > 1) return !1;
					const _ = e.countLinesIn(f.seq1Range), T = f.seq1Range.length, L = t.countLinesIn(f.seq2Range), z = f.seq2Range.length, H = e.countLinesIn(p.seq1Range), w = p.seq1Range.length, g = t.countLinesIn(p.seq2Range), v = p.seq2Range.length, E = 130;
					function C(k) {
						return Math.min(k, E);
					}
					return Math.pow(Math.pow(C(_ * 40 + T), 1.5) + Math.pow(C(L * 40 + z), 1.5), 1.5) + Math.pow(Math.pow(C(H * 40 + w), 1.5) + Math.pow(C(g * 40 + v), 1.5), 1.5) > (E ** 1.5) ** 1.5 * 1.3;
				};
				const u = i[c], d = l[l.length - 1];
				m(d, u) ? (s = !0, l[l.length - 1] = l[l.length - 1].join(u)) : l.push(u);
			}
			i = l;
		} while (r++ < 10 && s);
		const a = [];
		return uu(i, (l, c, u) => {
			let d = c;
			function m(T) {
				return T.length > 0 && T.trim().length <= 3 && c.seq1Range.length + c.seq2Range.length > 100;
			}
			const f = e.extendToFullLines(c.seq1Range), p = e.getText(new j(f.start, c.seq1Range.start));
			m(p) && (d = d.deltaStart(-p.length));
			const b = e.getText(new j(c.seq1Range.endExclusive, f.endExclusive));
			m(b) && (d = d.deltaEnd(b.length));
			const y = ge.fromOffsetPairs(l ? l.getEndExclusives() : Ke.zero, u ? u.getStarts() : Ke.max), _ = d.intersect(y);
			a.length > 0 && _.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(_) : a.push(_);
		}), a;
	}
	var Ga = class {
		constructor(e, t) {
			this.trimmedHash = e, this.lines = t;
		}
		getElement(e) {
			return this.trimmedHash[e];
		}
		get length() {
			return this.trimmedHash.length;
		}
		getBoundaryScore(e) {
			return 1e3 - ((e === 0 ? 0 : Xa(this.lines[e - 1])) + (e === this.lines.length ? 0 : Xa(this.lines[e])));
		}
		getText(e) {
			return this.lines.slice(e.start, e.endExclusive).join(`
`);
		}
		isStronglyEqual(e, t) {
			return this.lines[e] === this.lines[t];
		}
	};
	function Xa(e) {
		let t = 0;
		for (; t < e.length && (e.charCodeAt(t) === 32 || e.charCodeAt(t) === 9);) t++;
		return t;
	}
	var qu = class {
		constructor() {
			this.dynamicProgrammingDiffing = new Lu(), this.myersDiffingAlgorithm = new Ua();
		}
		computeDiff(e, t, n) {
			return this._computeDiff(e, t, n);
		}
		_computeDiff(e, t, n, i) {
			if (e.length <= 1 && lu(e, t, (g, v) => g === v)) return new Vt([], [], !1);
			if (e.length === 1 && e[0].length === 0 || t.length === 1 && t[0].length === 0) {
				const g = new ke(new V(1, 1, e.length, e[e.length - 1].length + 1), new V(1, 1, t.length, t[t.length - 1].length + 1));
				return i?.push(g), new Vt([new Tt(new Q(1, e.length + 1), new Q(1, t.length + 1), [g])], [], !1);
			}
			const r = n.maxComputationTimeMs === 0 ? Hi.instance : new ku(n.maxComputationTimeMs), s = !n.ignoreTrimWhitespace, a = /* @__PURE__ */ new Map();
			function o(g) {
				let v = a.get(g);
				return v === void 0 && (v = a.size, a.set(g, v)), v;
			}
			const l = e.map((g) => o(g.trim())), c = t.map((g) => o(g.trim())), u = new Ga(l, e), d = new Ga(c, t), m = u.length + d.length < 1700 ? this.dynamicProgrammingDiffing.compute(u, d, r, (g, v) => e[g] === t[v] ? t[v].length === 0 ? .1 : 1 + Math.log(1 + t[v].length) : .99) : this.myersDiffingAlgorithm.compute(u, d, r);
			let f = m.diffs, p = m.hitTimeout;
			f = Ba(u, d, f), f = Pu(u, d, f);
			const b = [], y = (g) => {
				if (s) for (let v = 0; v < g; v++) {
					const E = _ + v, C = T + v;
					if (e[E] !== t[C]) {
						const k = this.refineDiff(e, t, new ge(new j(E, E + 1), new j(C, C + 1)), r, s, n, i);
						for (const N of k.mappings) b.push(N);
						k.hitTimeout && (p = !0);
					}
				}
			};
			let _ = 0, T = 0;
			for (const g of f) {
				Pt(() => g.seq1Range.start - _ === g.seq2Range.start - T), y(g.seq1Range.start - _), _ = g.seq1Range.endExclusive, T = g.seq2Range.endExclusive;
				const v = this.refineDiff(e, t, g, r, s, n, i);
				v.hitTimeout && (p = !0);
				for (const E of v.mappings) b.push(E);
			}
			y(e.length - _);
			const H = kn(b, new _t(e), new _t(t));
			let w = [];
			return n.computeMoves && (w = this.computeMoves(H, e, t, l, c, r, s, n)), Pt(() => {
				function g(E, C) {
					if (E.lineNumber < 1 || E.lineNumber > C.length) return !1;
					const k = C[E.lineNumber - 1];
					return !(E.column < 1 || E.column > k.length + 1);
				}
				function v(E, C) {
					return !(E.startLineNumber < 1 || E.startLineNumber > C.length + 1 || E.endLineNumberExclusive < 1 || E.endLineNumberExclusive > C.length + 1);
				}
				for (const E of H) {
					if (!E.innerChanges) return !1;
					for (const C of E.innerChanges) if (!(g(C.modifiedRange.getStartPosition(), t) && g(C.modifiedRange.getEndPosition(), t) && g(C.originalRange.getStartPosition(), e) && g(C.originalRange.getEndPosition(), e))) return !1;
					if (!v(E.modified, t) || !v(E.original, e)) return !1;
				}
				return !0;
			}), new Vt(H, w, p);
		}
		computeMoves(e, t, n, i, r, s, a, o) {
			return Eu(e, t, n, i, r, s).map((l) => {
				return new Ra(l, kn(this.refineDiff(t, n, new ge(l.original.toOffsetRange(), l.modified.toOffsetRange()), s, a, o).mappings, new _t(t), new _t(n), !0));
			});
		}
		refineDiff(e, t, n, i, r, s, a) {
			const o = Ou(n).toRangeMapping2(e, t), l = new xn(e, o.originalRange, r), c = new xn(t, o.modifiedRange, r), u = l.length + c.length < 500, d = u ? this.dynamicProgrammingDiffing.compute(l, c, i) : this.myersDiffingAlgorithm.compute(l, c, i);
			let m = d.hitTimeout;
			if (a) {
				const p = u && !m ? this.myersDiffingAlgorithm.compute(l, c, i) : d;
				m ||= p.hitTimeout;
				for (const b of p.diffs) a.push(new ke(l.translateRange(b.seq1Range), c.translateRange(b.seq2Range)));
			}
			let f = d.diffs;
			return f = Ba(l, c, f), f = ja(l, c, f, (p, b) => p.findWordContaining(b)), s.extendToSubwords && (f = ja(l, c, f, (p, b) => p.findSubWordContaining(b), !0)), f = Hu(l, c, f), f = Wu(l, c, f), {
				mappings: f.map((p) => new ke(l.translateRange(p.seq1Range), c.translateRange(p.seq2Range))),
				hitTimeout: m
			};
		}
	};
	function Ou(e) {
		return new Ze(new Q(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new Q(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1));
	}
	var Fu = class {
		constructor(e) {
			this.replacements = e;
			let t = -1;
			for (const n of e) {
				if (!(n.replaceRange.start >= t)) throw new le(`Edits must be disjoint and sorted. Found ${n} after ${t}`);
				t = n.replaceRange.endExclusive;
			}
		}
		toString() {
			return `[${this.replacements.map((e) => e.toString()).join(", ")}]`;
		}
		normalize() {
			const e = [];
			let t;
			for (const n of this.replacements) if (!(n.getNewLength() === 0 && n.replaceRange.length === 0)) {
				if (t && t.replaceRange.endExclusive === n.replaceRange.start) {
					const i = t.tryJoinTouching(n);
					if (i) {
						t = i;
						continue;
					}
				}
				t && e.push(t), t = n;
			}
			return t && e.push(t), this._createNew(e);
		}
		compose(e) {
			const t = this.normalize(), n = e.normalize();
			if (t.isEmpty()) return n;
			if (n.isEmpty()) return t;
			const i = [...t.replacements], r = [];
			let s = 0;
			for (const a of n.replacements) {
				for (;;) {
					const u = i[0];
					if (!u || u.replaceRange.start + s + u.getNewLength() >= a.replaceRange.start) break;
					i.shift(), r.push(u), s += u.getNewLength() - u.replaceRange.length;
				}
				const o = s;
				let l, c;
				for (;;) {
					const u = i[0];
					if (!u || u.replaceRange.start + s > a.replaceRange.endExclusive) break;
					l || (l = u), c = u, i.shift(), s += u.getNewLength() - u.replaceRange.length;
				}
				if (!l) r.push(a.delta(-s));
				else {
					const u = Math.min(l.replaceRange.start, a.replaceRange.start - o), d = a.replaceRange.start - (l.replaceRange.start + o);
					if (d > 0) {
						const b = l.slice(j.emptyAt(u), new j(0, d));
						r.push(b);
					}
					if (!c) throw new le("Invariant violation: lastIntersecting is undefined");
					const m = c.replaceRange.endExclusive + s - a.replaceRange.endExclusive;
					if (m > 0) {
						const b = c.slice(j.ofStartAndLength(c.replaceRange.endExclusive, 0), new j(c.getNewLength() - m, c.getNewLength()));
						i.unshift(b), s -= b.getNewLength() - b.replaceRange.length;
					}
					const f = new j(u, a.replaceRange.endExclusive - s), p = a.slice(f, new j(0, a.getNewLength()));
					r.push(p);
				}
			}
			for (;;) {
				const a = i.shift();
				if (!a) break;
				r.push(a);
			}
			return this._createNew(r).normalize();
		}
		getNewRanges() {
			const e = [];
			let t = 0;
			for (const n of this.replacements) e.push(j.ofStartAndLength(n.replaceRange.start + t, n.getNewLength())), t += n.getLengthDelta();
			return e;
		}
		isEmpty() {
			return this.replacements.length === 0;
		}
		applyToOffsetOrUndefined(e) {
			let t = 0;
			for (const n of this.replacements) if (n.replaceRange.start <= e) {
				if (e < n.replaceRange.endExclusive) return;
				t += n.getNewLength() - n.replaceRange.length;
			} else break;
			return e + t;
		}
	}, Bu = class {
		constructor(e) {
			this.replaceRange = e;
		}
		delta(e) {
			return this.slice(this.replaceRange.delta(e), new j(0, this.getNewLength()));
		}
		getLengthDelta() {
			return this.getNewLength() - this.replaceRange.length;
		}
		toString() {
			return `{ ${this.replaceRange.toString()} -> ${this.getNewLength()} }`;
		}
		get isEmpty() {
			return this.getNewLength() === 0 && this.replaceRange.length === 0;
		}
		getRangeAfterReplace() {
			return new j(this.replaceRange.start, this.replaceRange.start + this.getNewLength());
		}
	}, Vu = class extends Fu {
		apply(e) {
			const t = [];
			let n = 0;
			for (const i of this.replacements) t.push(e.substring(n, i.replaceRange.start)), t.push(i.newText), n = i.replaceRange.endExclusive;
			return t.push(e.substring(n)), t.join("");
		}
		removeCommonSuffixPrefix(e) {
			const t = [];
			for (const n of this.replacements) {
				const i = n.removeCommonSuffixPrefix(e);
				i.isEmpty || t.push(i);
			}
			return new Ja(t);
		}
	}, $u = class extends Bu {
		constructor(e, t) {
			super(e), this.newText = t;
		}
		getNewLength() {
			return this.newText.length;
		}
		toString() {
			return `${this.replaceRange} -> ${JSON.stringify(this.newText)}`;
		}
		replace(e) {
			return e.substring(0, this.replaceRange.start) + this.newText + e.substring(this.replaceRange.endExclusive);
		}
		removeCommonSuffixPrefix(e) {
			const t = e.substring(this.replaceRange.start, this.replaceRange.endExclusive), n = ci(t, this.newText), i = Math.min(t.length - n, this.newText.length - n, hi(t, this.newText));
			return new Wi(new j(this.replaceRange.start + n, this.replaceRange.endExclusive - i), this.newText.substring(n, this.newText.length - i));
		}
		removeCommonSuffixAndPrefix(e) {
			return this.removeCommonSuffix(e).removeCommonPrefix(e);
		}
		removeCommonPrefix(e) {
			const n = ci(this.replaceRange.substring(e), this.newText);
			return n === 0 ? this : this.slice(this.replaceRange.deltaStart(n), new j(n, this.newText.length));
		}
		removeCommonSuffix(e) {
			const n = hi(this.replaceRange.substring(e), this.newText);
			return n === 0 ? this : this.slice(this.replaceRange.deltaEnd(-n), new j(0, this.newText.length - n));
		}
		toJson() {
			return {
				txt: this.newText,
				pos: this.replaceRange.start,
				len: this.replaceRange.length
			};
		}
	}, Ja = class on extends Vu {
		static {
			this.empty = new on([]);
		}
		static replace(t, n) {
			return new on([new Wi(t, n)]);
		}
		static compose(t) {
			if (t.length === 0) return on.empty;
			let n = t[0];
			for (let i = 1; i < t.length; i++) n = n.compose(t[i]);
			return n;
		}
		constructor(t) {
			super(t);
		}
		_createNew(t) {
			return new on(t);
		}
	}, Wi = class ln extends $u {
		static insert(t, n) {
			return new ln(j.emptyAt(t), n);
		}
		static replace(t, n) {
			return new ln(t, n);
		}
		equals(t) {
			return this.replaceRange.equals(t.replaceRange) && this.newText === t.newText;
		}
		tryJoinTouching(t) {
			return new ln(this.replaceRange.joinRightTouching(t.replaceRange), this.newText + t.newText);
		}
		slice(t, n) {
			return new ln(t, n ? n.substring(this.newText) : this.newText);
		}
	};
	gu({
		StringEdit: Ja,
		StringReplacement: Wi,
		TextReplacement: Gt,
		TextEdit: Ma,
		TextLength: vt
	});
	var X = class Je {
		start;
		endExclusive;
		static ofLength(t) {
			return new Je(0, t);
		}
		static ofStartAndLength(t, n) {
			return new Je(t, t + n);
		}
		constructor(t, n) {
			if (this.start = t, this.endExclusive = n, t > n) throw new Error(`Invalid range: [${t}, ${n})`);
		}
		get isEmpty() {
			return this.start === this.endExclusive;
		}
		get length() {
			return this.endExclusive - this.start;
		}
		delta(t) {
			return new Je(this.start + t, this.endExclusive + t);
		}
		deltaStart(t) {
			return new Je(this.start + t, this.endExclusive);
		}
		deltaEnd(t) {
			return new Je(this.start, this.endExclusive + t);
		}
		equals(t) {
			return this.start === t.start && this.endExclusive === t.endExclusive;
		}
		containsRange(t) {
			return this.start <= t.start && t.endExclusive <= this.endExclusive;
		}
		contains(t) {
			return this.start <= t && t < this.endExclusive;
		}
		join(t) {
			return new Je(Math.min(this.start, t.start), Math.max(this.endExclusive, t.endExclusive));
		}
		intersect(t) {
			const n = Math.max(this.start, t.start), i = Math.min(this.endExclusive, t.endExclusive);
			if (n <= i) return new Je(n, i);
		}
		intersects(t) {
			return Math.max(this.start, t.start) < Math.min(this.endExclusive, t.endExclusive);
		}
		intersectsOrTouches(t) {
			return Math.max(this.start, t.start) <= Math.min(this.endExclusive, t.endExclusive);
		}
		slice(t) {
			return t.slice(this.start, this.endExclusive);
		}
		toString() {
			return `[${this.start}, ${this.endExclusive})`;
		}
	}, qi = class ic {
		static instance = new ic();
		isValid() {
			return !0;
		}
	}, ju = class {
		timeout;
		startTime = Date.now();
		valid = !0;
		constructor(e) {
			if (this.timeout = e, e <= 0) throw new Error("timeout must be positive");
		}
		isValid() {
			return !(Date.now() - this.startTime < this.timeout) && this.valid && (this.valid = !1), this.valid;
		}
	}, et = class Qn {
		offset1;
		offset2;
		static zero = new Qn(0, 0);
		static max = new Qn(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
		constructor(t, n) {
			this.offset1 = t, this.offset2 = n;
		}
		toString() {
			return `${this.offset1} <-> ${this.offset2}`;
		}
		delta(t) {
			return t === 0 ? this : new Qn(this.offset1 + t, this.offset2 + t);
		}
		equals(t) {
			return this.offset1 === t.offset1 && this.offset2 === t.offset2;
		}
	}, be = class Be {
		seq1Range;
		seq2Range;
		static invert(t, n) {
			const i = [];
			return Gu(t, (r, s) => {
				i.push(Be.fromOffsetPairs(r ? r.getEndExclusives() : et.zero, s ? s.getStarts() : new et(n, (r ? r.seq2Range.endExclusive - r.seq1Range.endExclusive : 0) + n)));
			}), i;
		}
		static fromOffsetPairs(t, n) {
			return new Be(new X(t.offset1, n.offset1), new X(t.offset2, n.offset2));
		}
		static assertSorted(t) {
			let n;
			for (const i of t) {
				if (n && !(n.seq1Range.endExclusive <= i.seq1Range.start && n.seq2Range.endExclusive <= i.seq2Range.start)) throw new Error("Sequence diffs must be sorted");
				n = i;
			}
		}
		constructor(t, n) {
			this.seq1Range = t, this.seq2Range = n;
		}
		swap() {
			return new Be(this.seq2Range, this.seq1Range);
		}
		toString() {
			return `${this.seq1Range} <-> ${this.seq2Range}`;
		}
		join(t) {
			return new Be(this.seq1Range.join(t.seq1Range), this.seq2Range.join(t.seq2Range));
		}
		delta(t) {
			return t === 0 ? this : new Be(this.seq1Range.delta(t), this.seq2Range.delta(t));
		}
		deltaStart(t) {
			return t === 0 ? this : new Be(this.seq1Range.deltaStart(t), this.seq2Range.deltaStart(t));
		}
		deltaEnd(t) {
			return t === 0 ? this : new Be(this.seq1Range.deltaEnd(t), this.seq2Range.deltaEnd(t));
		}
		intersectsOrTouches(t) {
			return this.seq1Range.intersectsOrTouches(t.seq1Range) || this.seq2Range.intersectsOrTouches(t.seq2Range);
		}
		intersect(t) {
			const n = this.seq1Range.intersect(t.seq1Range), i = this.seq2Range.intersect(t.seq2Range);
			if (!(!n || !i)) return new Be(n, i);
		}
		getStarts() {
			return new et(this.seq1Range.start, this.seq2Range.start);
		}
		getEndExclusives() {
			return new et(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
		}
	}, Lt = class Tr {
		diffs;
		hitTimeout;
		static trivial(t, n) {
			return new Tr([new be(X.ofLength(t.length), X.ofLength(n.length))], !1);
		}
		static trivialTimedOut(t, n) {
			return new Tr([new be(X.ofLength(t.length), X.ofLength(n.length))], !0);
		}
		constructor(t, n) {
			this.diffs = t, this.hitTimeout = n;
		}
	};
	function Gu(e, t) {
		let n;
		for (const i of e) t(n, i), n = i;
		t(n, void 0);
	}
	var Oi = class {
		width;
		height;
		array = [];
		constructor(e, t) {
			this.width = e, this.height = t, this.array = new Array(e * t);
		}
		get(e, t) {
			return this.array[e + t * this.width];
		}
		set(e, t, n) {
			this.array[e + t * this.width] = n;
		}
	}, Xu = class {
		compute(e, t, n = qi.instance, i) {
			if (e.length === 0 || t.length === 0) return Lt.trivial(e, t);
			const r = new Oi(e.length, t.length), s = new Oi(e.length, t.length), a = new Oi(e.length, t.length);
			for (let f = 0; f < e.length; f++) for (let p = 0; p < t.length; p++) {
				if (!n.isValid()) return Lt.trivialTimedOut(e, t);
				const b = f === 0 ? 0 : r.get(f - 1, p), y = p === 0 ? 0 : r.get(f, p - 1);
				let _;
				e.getElement(f) === t.getElement(p) ? (f === 0 || p === 0 ? _ = 0 : _ = r.get(f - 1, p - 1), f > 0 && p > 0 && s.get(f - 1, p - 1) === 3 && (_ += a.get(f - 1, p - 1)), _ += i ? i(f, p) : 1) : _ = -1;
				const T = Math.max(b, y, _);
				if (T === _) {
					const L = f > 0 && p > 0 ? a.get(f - 1, p - 1) : 0;
					a.set(f, p, L + 1), s.set(f, p, 3);
				} else T === b ? (a.set(f, p, 0), s.set(f, p, 1)) : T === y && (a.set(f, p, 0), s.set(f, p, 2));
				r.set(f, p, T);
			}
			const o = [];
			let l = e.length, c = t.length;
			function u(f, p) {
				(f + 1 !== l || p + 1 !== c) && o.push(new be(new X(f + 1, l), new X(p + 1, c))), l = f, c = p;
			}
			let d = e.length - 1, m = t.length - 1;
			for (; d >= 0 && m >= 0;) s.get(d, m) === 3 ? (u(d, m), d--, m--) : s.get(d, m) === 1 ? d-- : m--;
			return u(-1, -1), o.reverse(), new Lt(o, !1);
		}
	}, Ya = class {
		compute(e, t, n = qi.instance) {
			if (e.length === 0 || t.length === 0) return Lt.trivial(e, t);
			const i = e, r = t;
			function s(p, b) {
				for (; p < i.length && b < r.length && i.getElement(p) === r.getElement(b);) p++, b++;
				return p;
			}
			let a = 0;
			const o = new Ju();
			o.set(0, s(0, 0));
			const l = new Yu();
			l.set(0, o.get(0) === 0 ? null : new Qa(null, 0, 0, o.get(0)));
			let c = 0;
			e: for (;;) {
				if (a++, !n.isValid()) return Lt.trivialTimedOut(i, r);
				const p = -Math.min(a, r.length + a % 2), b = Math.min(a, i.length + a % 2);
				for (c = p; c <= b; c += 2) {
					const y = c === b ? -1 : o.get(c + 1), _ = c === p ? -1 : o.get(c - 1) + 1, T = Math.min(Math.max(y, _), i.length), L = T - c;
					if (T > i.length || L > r.length) continue;
					const z = s(T, L);
					o.set(c, z);
					const H = T === y ? l.get(c + 1) : l.get(c - 1);
					if (l.set(c, z !== T ? new Qa(H, T, L, z - T) : H), o.get(c) === i.length && o.get(c) - c === r.length) break e;
				}
			}
			let u = l.get(c);
			const d = [];
			let m = i.length, f = r.length;
			for (;;) {
				const p = u ? u.x + u.length : 0, b = u ? u.y + u.length : 0;
				if ((p !== m || b !== f) && d.push(new be(new X(p, m), new X(b, f))), !u) break;
				m = u.x, f = u.y, u = u.prev;
			}
			return d.reverse(), new Lt(d, !1);
		}
	}, Qa = class {
		prev;
		x;
		y;
		length;
		constructor(e, t, n, i) {
			this.prev = e, this.x = t, this.y = n, this.length = i;
		}
	}, Ju = class {
		positiveArr = /* @__PURE__ */ new Int32Array(10);
		negativeArr = /* @__PURE__ */ new Int32Array(10);
		get(e) {
			return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
		}
		set(e, t) {
			if (e < 0) {
				if (e = -e - 1, e >= this.negativeArr.length) {
					const n = this.negativeArr;
					this.negativeArr = new Int32Array(n.length * 2), this.negativeArr.set(n);
				}
				this.negativeArr[e] = t;
			} else {
				if (e >= this.positiveArr.length) {
					const n = this.positiveArr;
					this.positiveArr = new Int32Array(n.length * 2), this.positiveArr.set(n);
				}
				this.positiveArr[e] = t;
			}
		}
	}, Yu = class {
		positiveArr = [];
		negativeArr = [];
		get(e) {
			return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
		}
		set(e, t) {
			e < 0 ? (e = -e - 1, this.negativeArr[e] = t) : this.positiveArr[e] = t;
		}
	};
	function Za(e, t, n) {
		let i = n;
		return i = Ka(e, t, i), i = Ka(e, t, i), i = Qu(e, t, i), i;
	}
	function Ka(e, t, n) {
		if (n.length === 0) return n;
		const i = [];
		i.push(n[0]);
		for (let s = 1; s < n.length; s++) {
			const a = i[i.length - 1];
			let o = n[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = o.seq1Range.start - a.seq1Range.endExclusive;
				let c = 1;
				for (; c <= l && !(e.getElement(o.seq1Range.start - c) !== e.getElement(o.seq1Range.endExclusive - c) || t.getElement(o.seq2Range.start - c) !== t.getElement(o.seq2Range.endExclusive - c)); c++);
				if (c--, c === l) {
					i[i.length - 1] = new be(new X(a.seq1Range.start, o.seq1Range.endExclusive - l), new X(a.seq2Range.start, o.seq2Range.endExclusive - l));
					continue;
				}
				o = o.delta(-c);
			}
			i.push(o);
		}
		const r = [];
		for (let s = 0; s < i.length - 1; s++) {
			const a = i[s + 1];
			let o = i[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = a.seq1Range.start - o.seq1Range.endExclusive;
				let c = 0;
				for (; c < l && !(!e.isStronglyEqual(o.seq1Range.start + c, o.seq1Range.endExclusive + c) || !t.isStronglyEqual(o.seq2Range.start + c, o.seq2Range.endExclusive + c)); c++);
				if (c === l) {
					i[s + 1] = new be(new X(o.seq1Range.start + l, a.seq1Range.endExclusive), new X(o.seq2Range.start + l, a.seq2Range.endExclusive));
					continue;
				}
				c > 0 && (o = o.delta(c));
			}
			r.push(o);
		}
		return i.length > 0 && r.push(i[i.length - 1]), r;
	}
	function Qu(e, t, n) {
		if (!e.getBoundaryScore || !t.getBoundaryScore) return n;
		for (let i = 0; i < n.length; i++) {
			const r = i > 0 ? n[i - 1] : void 0, s = n[i], a = i + 1 < n.length ? n[i + 1] : void 0, o = new X(r ? r.seq1Range.endExclusive + 1 : 0, a ? a.seq1Range.start - 1 : e.length), l = new X(r ? r.seq2Range.endExclusive + 1 : 0, a ? a.seq2Range.start - 1 : t.length);
			s.seq1Range.isEmpty ? n[i] = eo(s, e, t, o, l) : s.seq2Range.isEmpty && (n[i] = eo(s.swap(), t, e, l, o).swap());
		}
		return n;
	}
	function eo(e, t, n, i, r) {
		let a = 1;
		for (; e.seq1Range.start - a >= i.start && e.seq2Range.start - a >= r.start && n.isStronglyEqual(e.seq2Range.start - a, e.seq2Range.endExclusive - a) && a < 100;) a++;
		a--;
		let o = 0;
		for (; e.seq1Range.start + o < i.endExclusive && e.seq2Range.endExclusive + o < r.endExclusive && n.isStronglyEqual(e.seq2Range.start + o, e.seq2Range.endExclusive + o) && o < 100;) o++;
		if (a === 0 && o === 0) return e;
		let l = 0, c = -1;
		for (let u = -a; u <= o; u++) {
			const d = e.seq2Range.start + u, m = e.seq2Range.endExclusive + u, f = e.seq1Range.start + u, p = t.getBoundaryScore(f) + n.getBoundaryScore(d) + n.getBoundaryScore(m);
			p > c && (c = p, l = u);
		}
		return e.delta(l);
	}
	function Zu(e, t, n) {
		const i = [];
		for (const r of n) {
			const s = i[i.length - 1];
			if (!s) {
				i.push(r);
				continue;
			}
			r.seq1Range.start - s.seq1Range.endExclusive <= 2 || r.seq2Range.start - s.seq2Range.endExclusive <= 2 ? i[i.length - 1] = new be(s.seq1Range.join(r.seq1Range), s.seq2Range.join(r.seq2Range)) : i.push(r);
		}
		return i;
	}
	function to(e, t, n, i, r = !1) {
		const s = be.invert(n, e.length), a = [];
		let o = new et(0, 0);
		function l(c, u) {
			if (c.offset1 < o.offset1 || c.offset2 < o.offset2) return;
			const d = i(e, c.offset1), m = i(t, c.offset2);
			if (!d || !m) return;
			let f = new be(d, m);
			const p = f.intersect(u);
			let b = p.seq1Range.length, y = p.seq2Range.length;
			for (; s.length > 0;) {
				const _ = s[0];
				if (!(_.seq1Range.intersects(f.seq1Range) || _.seq2Range.intersects(f.seq2Range))) break;
				const z = new be(i(e, _.seq1Range.start), i(t, _.seq2Range.start)), H = z.intersect(_);
				if (b += H.seq1Range.length, y += H.seq2Range.length, f = f.join(z), f.seq1Range.endExclusive >= _.seq1Range.endExclusive) s.shift();
				else break;
			}
			(r && b + y < f.seq1Range.length + f.seq2Range.length || b + y < (f.seq1Range.length + f.seq2Range.length) * 2 / 3) && a.push(f), o = f.getEndExclusives();
		}
		for (; s.length > 0;) {
			const c = s.shift();
			c.seq1Range.isEmpty || (l(c.getStarts(), c), l(c.getEndExclusives().delta(-1), c));
		}
		return Ku(n, a);
	}
	function Ku(e, t) {
		const n = [];
		for (; e.length > 0 || t.length > 0;) {
			const i = e[0], r = t[0];
			let s;
			i && (!r || i.seq1Range.start < r.seq1Range.start) ? s = e.shift() : s = t.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
		}
		return n;
	}
	function ed(e, t, n) {
		let i = n;
		if (i.length === 0) return i;
		let r = 0, s;
		do {
			s = !1;
			const o = [i[0]];
			for (let l = 1; l < i.length; l++) {
				let d = function(m, f) {
					const p = new X(u.seq1Range.endExclusive, c.seq1Range.start);
					return e.getText(p).replace(/\s/g, "").length <= 4 && (m.seq1Range.length + m.seq2Range.length > 5 || f.seq1Range.length + f.seq2Range.length > 5);
				};
				const c = i[l], u = o[o.length - 1];
				d(u, c) ? (s = !0, o[o.length - 1] = o[o.length - 1].join(c)) : o.push(c);
			}
			i = o;
		} while (r++ < 10 && s);
		return i;
	}
	function td(e, t, n) {
		let i = n;
		if (i.length === 0) return i;
		let r = 0, s;
		do {
			s = !1;
			const l = [i[0]];
			for (let c = 1; c < i.length; c++) {
				let m = function(f, p) {
					const b = new X(d.seq1Range.endExclusive, u.seq1Range.start);
					if (e.countLinesIn(b) > 5 || b.length > 500) return !1;
					const y = e.getText(b).trim();
					if (y.length > 20 || y.split(/\r\n|\r|\n/).length > 1) return !1;
					const _ = e.countLinesIn(f.seq1Range), T = f.seq1Range.length, L = t.countLinesIn(f.seq2Range), z = f.seq2Range.length, H = e.countLinesIn(p.seq1Range), w = p.seq1Range.length, g = t.countLinesIn(p.seq2Range), v = p.seq2Range.length, E = 130;
					function C(k) {
						return Math.min(k, E);
					}
					return Math.pow(Math.pow(C(_ * 40 + T), 1.5) + Math.pow(C(L * 40 + z), 1.5), 1.5) + Math.pow(Math.pow(C(H * 40 + w), 1.5) + Math.pow(C(g * 40 + v), 1.5), 1.5) > (E ** 1.5) ** 1.5 * 1.3;
				};
				const u = i[c], d = l[l.length - 1];
				m(d, u) ? (s = !0, l[l.length - 1] = l[l.length - 1].join(u)) : l.push(u);
			}
			i = l;
		} while (r++ < 10 && s);
		const a = [];
		return nd(i, (l, c, u) => {
			let d = c;
			function m(T) {
				return T.length > 0 && T.trim().length <= 3 && c.seq1Range.length + c.seq2Range.length > 100;
			}
			const f = e.extendToFullLines(c.seq1Range), p = e.getText(new X(f.start, c.seq1Range.start));
			m(p) && (d = d.deltaStart(-p.length));
			const b = e.getText(new X(c.seq1Range.endExclusive, f.endExclusive));
			m(b) && (d = d.deltaEnd(b.length));
			const y = be.fromOffsetPairs(l ? l.getEndExclusives() : et.zero, u ? u.getStarts() : et.max), _ = d.intersect(y);
			a.length > 0 && _.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(_) : a.push(_);
		}), a;
	}
	function nd(e, t) {
		for (let n = 0; n < e.length; n++) t(e[n - 1], e[n], e[n + 1]);
	}
	const no = {
		Space: 32,
		Tab: 9
	};
	var io = class {
		trimmedHash;
		lines;
		constructor(e, t) {
			this.trimmedHash = e, this.lines = t;
		}
		getElement(e) {
			return this.trimmedHash[e];
		}
		get length() {
			return this.trimmedHash.length;
		}
		getBoundaryScore(e) {
			return 1e3 - ((e === 0 ? 0 : ro(this.lines[e - 1])) + (e === this.lines.length ? 0 : ro(this.lines[e])));
		}
		getText(e) {
			return this.lines.slice(e.start, e.endExclusive).join(`
`);
		}
		isStronglyEqual(e, t) {
			return this.lines[e] === this.lines[t];
		}
	};
	function ro(e) {
		let t = 0;
		for (; t < e.length && (e.charCodeAt(t) === no.Space || e.charCodeAt(t) === no.Tab);) t++;
		return t;
	}
	function Rn(e, t) {
		let n = 0, i = e.length - 1;
		for (; n <= i;) {
			const r = Math.floor((n + i) / 2);
			t(e[r]) ? n = r + 1 : i = r - 1;
		}
		return i;
	}
	function $e(e, t) {
		const n = Rn(e, t);
		return n >= 0 ? e[n] : void 0;
	}
	function Fi(e, t) {
		let n = 0, i = e.length - 1;
		for (; n <= i;) {
			const r = Math.floor((n + i) / 2);
			t(e[r]) ? i = r - 1 : n = r + 1;
		}
		return n;
	}
	function id(e, t) {
		const n = Fi(e, t);
		return n < e.length ? e[n] : void 0;
	}
	const ae = {
		LineFeed: 10,
		CarriageReturn: 13,
		Space: 32,
		Tab: 9,
		a: 97,
		z: 122,
		A: 65,
		Z: 90,
		Digit0: 48,
		Digit9: 57,
		Comma: 44,
		Semicolon: 59
	};
	function rd(e) {
		return e === ae.Space || e === ae.Tab;
	}
	var We = class rc {
		startLineNumber;
		startColumn;
		endLineNumber;
		endColumn;
		constructor(t, n, i, r) {
			this.startLineNumber = t, this.startColumn = n, this.endLineNumber = i, this.endColumn = r;
		}
		static fromPositions(t, n) {
			return new rc(t.lineNumber, t.column, n.lineNumber, n.column);
		}
	}, tt = class {
		lineNumber;
		column;
		constructor(e, t) {
			this.lineNumber = e, this.column = t;
		}
		isBefore(e) {
			return this.lineNumber < e.lineNumber ? !0 : e.lineNumber < this.lineNumber ? !1 : this.column < e.column;
		}
	}, so = class {
		lines;
		elements = [];
		firstElementOffsetByLineIdx = [];
		lineStartOffsets = [];
		_range;
		constructor(e, t) {
			this.lines = e, this._range = t, this.firstElementOffsetByLineIdx.push(0);
			for (let n = this._range.startLineNumber; n <= this._range.endLineNumber; n++) {
				let i = e[n - 1], r = 0;
				n === this._range.startLineNumber && this._range.startColumn > 1 && (r = this._range.startColumn - 1, i = i.substring(r)), this.lineStartOffsets.push(r);
				const s = n === this._range.endLineNumber ? Math.min(this._range.endColumn - 1 - r, i.length) : i.length;
				for (let a = 0; a < s; a++) this.elements.push(i.charCodeAt(a));
				n < this._range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
			}
		}
		toString() {
			return `Slice: "${this.text}"`;
		}
		get text() {
			return this.getText(new X(0, this.length));
		}
		getText(e) {
			return this.elements.slice(e.start, e.endExclusive).map((t) => String.fromCharCode(t)).join("");
		}
		getElement(e) {
			return this.elements[e];
		}
		get length() {
			return this.elements.length;
		}
		getBoundaryScore(e) {
			const t = lo(e > 0 ? this.elements[e - 1] : -1), n = lo(e < this.elements.length ? this.elements[e] : -1);
			if (t === 7 && n === 8) return 0;
			if (t === 8) return 150;
			let i = 0;
			return t !== n && (i += 10, t === 0 && n === 1 && (i += 1)), i += oo(t), i += oo(n), i;
		}
		translateOffset(e) {
			const t = Rn(this.firstElementOffsetByLineIdx, (i) => i <= e), n = e - this.firstElementOffsetByLineIdx[t];
			return new tt(this._range.startLineNumber + t, 1 + this.lineStartOffsets[t] + n);
		}
		translateRange(e) {
			return We.fromPositions(this.translateOffset(e.start), this.translateOffset(e.endExclusive));
		}
		findWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !xt(this.elements[e])) return;
			let t = e;
			for (; t > 0 && xt(this.elements[t - 1]);) t--;
			let n = e;
			for (; n < this.elements.length && xt(this.elements[n]);) n++;
			return new X(t, n);
		}
		findSubWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !xt(this.elements[e])) return;
			let t = e;
			for (; t > 0 && xt(this.elements[t - 1]) && !ao(this.elements[t]);) t--;
			let n = e;
			for (; n < this.elements.length && xt(this.elements[n]) && !ao(this.elements[n]);) n++;
			return new X(t, n);
		}
		countLinesIn(e) {
			return this.translateOffset(e.endExclusive).lineNumber - this.translateOffset(e.start).lineNumber;
		}
		isStronglyEqual(e, t) {
			return this.elements[e] === this.elements[t];
		}
		extendToFullLines(e) {
			return new X($e(this.firstElementOffsetByLineIdx, (i) => i <= e.start) ?? 0, id(this.firstElementOffsetByLineIdx, (i) => e.endExclusive <= i) ?? this.elements.length);
		}
	};
	function xt(e) {
		return e >= ae.a && e <= ae.z || e >= ae.A && e <= ae.Z || e >= ae.Digit0 && e <= ae.Digit9;
	}
	function ao(e) {
		return e >= ae.A && e <= ae.Z;
	}
	const sd = {
		0: 0,
		1: 0,
		2: 0,
		3: 10,
		4: 2,
		5: 30,
		6: 3,
		7: 10,
		8: 10
	};
	function oo(e) {
		return sd[e];
	}
	function lo(e) {
		return e === ae.LineFeed ? 8 : e === ae.CarriageReturn ? 7 : rd(e) ? 6 : e >= ae.a && e <= ae.z ? 0 : e >= ae.A && e <= ae.Z ? 1 : e >= ae.Digit0 && e <= ae.Digit9 ? 2 : e === -1 ? 3 : e === ae.Comma || e === ae.Semicolon ? 5 : 4;
	}
	var oe = class Zn {
		startLineNumber;
		endLineNumberExclusive;
		constructor(t, n) {
			if (this.startLineNumber = t, this.endLineNumberExclusive = n, t > n) throw new Error(`Invalid range: ${t} > ${n}`);
		}
		get isEmpty() {
			return this.startLineNumber === this.endLineNumberExclusive;
		}
		get length() {
			return this.endLineNumberExclusive - this.startLineNumber;
		}
		join(t) {
			return new Zn(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive));
		}
		contains(t) {
			return this.startLineNumber <= t && t < this.endLineNumberExclusive;
		}
		delta(t) {
			return new Zn(this.startLineNumber + t, this.endLineNumberExclusive + t);
		}
		intersect(t) {
			const n = Math.max(this.startLineNumber, t.startLineNumber), i = Math.min(this.endLineNumberExclusive, t.endLineNumberExclusive);
			if (n <= i) return new Zn(n, i);
		}
		intersectsOrTouches(t) {
			return this.startLineNumber <= t.endLineNumberExclusive && t.startLineNumber <= this.endLineNumberExclusive;
		}
		toOffsetRange() {
			return new X(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
		}
		toString() {
			return `[${this.startLineNumber}, ${this.endLineNumberExclusive})`;
		}
	}, Xt = class {
		originalRange;
		modifiedRange;
		constructor(e, t) {
			this.originalRange = e, this.modifiedRange = t;
		}
		toString() {
			return `${co(this.originalRange)} <-> ${co(this.modifiedRange)}`;
		}
		static assertSorted(e) {
			for (let t = 1; t < e.length; t++) {
				const n = e[t - 1], i = e[t];
				if (!(n.originalRange.endLineNumber <= i.originalRange.startLineNumber || n.originalRange.endLineNumber === i.originalRange.startLineNumber && n.originalRange.endColumn <= i.originalRange.startColumn)) throw new Error("RangeMappings must be sorted");
			}
		}
	};
	function co(e) {
		return `(${e.startLineNumber}:${e.startColumn})-(${e.endLineNumber}:${e.endColumn})`;
	}
	var Rt = class sc {
		original;
		modified;
		constructor(t, n) {
			this.original = t, this.modified = n;
		}
		toString() {
			return `${this.original} <-> ${this.modified}`;
		}
		join(t) {
			return new sc(this.original.join(t.original), this.modified.join(t.modified));
		}
		toRangeMapping2(t, n) {
			const i = (s, a) => s >= 1 && s <= a.length, r = (s, a, o) => {
				if (s < 1) return new tt(1, 1);
				if (s > o.length) return new tt(o.length, o[o.length - 1].length + 1);
				const l = o[s - 1];
				return a > l.length + 1 ? new tt(s, l.length + 1) : new tt(s, a);
			};
			if (i(this.original.endLineNumberExclusive, t) && i(this.modified.endLineNumberExclusive, n)) return new Xt(new We(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new We(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
			if (!this.original.isEmpty && !this.modified.isEmpty) return new Xt(We.fromPositions(new tt(this.original.startLineNumber, 1), r(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, t)), We.fromPositions(new tt(this.modified.startLineNumber, 1), r(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, n)));
			if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new Xt(We.fromPositions(r(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, t), r(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, t)), We.fromPositions(r(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, n), r(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, n)));
			throw new Error("Invalid diff: cannot convert to range mapping");
		}
	}, Bi = class extends Rt {
		innerChanges;
		constructor(e, t, n) {
			super(e, t), this.innerChanges = n;
		}
	}, Vi = class {
		changes;
		moves;
		hitTimeout;
		constructor(e, t, n) {
			this.changes = e, this.moves = t, this.hitTimeout = n;
		}
	}, ad = class {
		lineRangeMapping;
		changes;
		constructor(e, t) {
			this.lineRangeMapping = e, this.changes = t;
		}
	};
	function ho(e, t, n, i = !1) {
		const r = [];
		for (const s of ld(e.map((a) => od(a, t, n)), (a, o) => a.original.intersectsOrTouches(o.original) || a.modified.intersectsOrTouches(o.modified))) {
			const a = s[0], o = s[s.length - 1];
			r.push(new Bi(a.original.join(o.original), a.modified.join(o.modified), s.map((l) => l.innerChanges[0])));
		}
		if (!i) for (let s = 1; s < r.length; s++) {
			const a = r[s - 1], o = r[s];
			if (a.original.endLineNumberExclusive > o.original.startLineNumber || a.modified.endLineNumberExclusive > o.modified.startLineNumber) break;
		}
		return r;
	}
	function od(e, t, n) {
		let i = 0, r = 0;
		e.modifiedRange.endColumn === 1 && e.originalRange.endColumn === 1 && e.originalRange.startLineNumber + i <= e.originalRange.endLineNumber && e.modifiedRange.startLineNumber + i <= e.modifiedRange.endLineNumber && (r = -1), e.modifiedRange.startColumn - 1 >= (n[e.modifiedRange.startLineNumber - 1]?.length ?? 0) && e.originalRange.startColumn - 1 >= (t[e.originalRange.startLineNumber - 1]?.length ?? 0) && e.originalRange.startLineNumber <= e.originalRange.endLineNumber + r && e.modifiedRange.startLineNumber <= e.modifiedRange.endLineNumber + r && (i = 1);
		return new Bi(new oe(e.originalRange.startLineNumber + i, e.originalRange.endLineNumber + 1 + r), new oe(e.modifiedRange.startLineNumber + i, e.modifiedRange.endLineNumber + 1 + r), [e]);
	}
	function* ld(e, t) {
		let n, i;
		for (const r of e) i !== void 0 && t(i, r) ? n.push(r) : (n && (yield n), n = [r]), i = r;
		n && (yield n);
	}
	var uo = class {
		lines;
		constructor(e) {
			this.lines = e;
		}
		get lineCount() {
			return this.lines.length;
		}
		getLineContent(e) {
			return this.lines[e - 1];
		}
	}, mo = class cn {
		_normalizedRanges;
		constructor(t = []) {
			this._normalizedRanges = t;
		}
		get ranges() {
			return this._normalizedRanges;
		}
		addRange(t) {
			if (t.length === 0) return;
			const n = Fi(this._normalizedRanges, (r) => r.endLineNumberExclusive >= t.startLineNumber), i = Rn(this._normalizedRanges, (r) => r.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === i) this._normalizedRanges.splice(n, 0, t);
			else if (n === i - 1) this._normalizedRanges[n] = this._normalizedRanges[n].join(t);
			else {
				const r = this._normalizedRanges[n].join(this._normalizedRanges[i - 1]).join(t);
				this._normalizedRanges.splice(n, i - n, r);
			}
		}
		contains(t) {
			const n = $e(this._normalizedRanges, (i) => i.startLineNumber <= t);
			return !!n && n.endLineNumberExclusive > t;
		}
		subtractFrom(t) {
			const n = Fi(this._normalizedRanges, (a) => a.endLineNumberExclusive >= t.startLineNumber), i = Rn(this._normalizedRanges, (a) => a.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === i) return new cn([t]);
			const r = [];
			let s = t.startLineNumber;
			for (let a = n; a < i; a++) {
				const o = this._normalizedRanges[a];
				o.startLineNumber > s && r.push(new oe(s, o.startLineNumber)), s = o.endLineNumberExclusive;
			}
			return s < t.endLineNumberExclusive && r.push(new oe(s, t.endLineNumberExclusive)), new cn(r);
		}
		getIntersection(t) {
			const n = [];
			let i = 0, r = 0;
			for (; i < this._normalizedRanges.length && r < t._normalizedRanges.length;) {
				const s = this._normalizedRanges[i], a = t._normalizedRanges[r], o = s.intersect(a);
				o && !o.isEmpty && n.push(o), s.endLineNumberExclusive < a.endLineNumberExclusive ? i++ : r++;
			}
			return new cn(n);
		}
		getWithDelta(t) {
			return new cn(this._normalizedRanges.map((n) => n.delta(t)));
		}
		toString() {
			return this._normalizedRanges.map((t) => t.toString()).join(", ");
		}
	};
	function cd(e, t, n, i, r, s) {
		let { moves: a, excludedChanges: o } = hd(e, t, n, s);
		if (!s.isValid()) return [];
		const l = ud(e.filter((c) => !o.has(c)), i, r, t, n, s);
		return a.push(...l), a = dd(a), a = a.filter((c) => {
			const u = t.slice(c.original.startLineNumber - 1, c.original.endLineNumberExclusive - 1).map((d) => d.trim());
			return u.join(`
`).length >= 15 && u.filter((d) => d.length >= 2).length >= 2;
		}), a = md(e, a), a;
	}
	function hd(e, t, n, i) {
		const r = [], s = e.filter((l) => l.modified.isEmpty && l.original.length >= 3).map((l) => new bo(l.original, t, l)), a = new Set(e.filter((l) => l.original.isEmpty && l.modified.length >= 3).map((l) => new bo(l.modified, n, l))), o = /* @__PURE__ */ new Set();
		for (const l of s) {
			let c = -1, u;
			for (const d of a) {
				const m = l.computeSimilarity(d);
				m > c && (c = m, u = d);
			}
			if (c > .9 && u && (a.delete(u), r.push(new Rt(l.range, u.range)), o.add(l.source), o.add(u.source)), !i.isValid()) return {
				moves: r,
				excludedChanges: o
			};
		}
		return {
			moves: r,
			excludedChanges: o
		};
	}
	function ud(e, t, n, i, r, s) {
		const a = [], o = /* @__PURE__ */ new Map();
		for (const d of e) for (let m = d.original.startLineNumber; m < d.original.endLineNumberExclusive - 2; m++) {
			const f = `${t[m - 1]}:${t[m + 1 - 1]}:${t[m + 2 - 1]}`;
			let p = o.get(f);
			p || (p = [], o.set(f, p)), p.push(new oe(m, m + 3));
		}
		const l = [];
		e.sort((d, m) => d.modified.startLineNumber - m.modified.startLineNumber);
		for (const d of e) {
			let m = [];
			for (let f = d.modified.startLineNumber; f < d.modified.endLineNumberExclusive - 2; f++) {
				const p = `${n[f - 1]}:${n[f + 1 - 1]}:${n[f + 2 - 1]}`, b = new oe(f, f + 3), y = [];
				for (const _ of o.get(p) ?? []) {
					const T = m.find((z) => z.originalLineRange.endLineNumberExclusive + 1 === _.endLineNumberExclusive && z.modifiedLineRange.endLineNumberExclusive + 1 === b.endLineNumberExclusive);
					if (T) {
						T.originalLineRange = new oe(T.originalLineRange.startLineNumber, _.endLineNumberExclusive), T.modifiedLineRange = new oe(T.modifiedLineRange.startLineNumber, b.endLineNumberExclusive), y.push(T);
						continue;
					}
					const L = {
						modifiedLineRange: b,
						originalLineRange: _
					};
					l.push(L), y.push(L);
				}
				m = y;
			}
			if (!s.isValid()) return [];
		}
		l.sort((d, m) => m.modifiedLineRange.length - d.modifiedLineRange.length);
		const c = new mo(), u = new mo();
		for (const d of l) {
			const m = d.modifiedLineRange.startLineNumber - d.originalLineRange.startLineNumber, f = c.subtractFrom(d.modifiedLineRange), p = u.subtractFrom(d.originalLineRange).getWithDelta(m), b = f.getIntersection(p);
			for (const y of b.ranges) {
				if (y.length < 3) continue;
				const _ = y, T = y.delta(-m);
				a.push(new Rt(T, _)), c.addRange(_), u.addRange(T);
			}
		}
		a.sort((d, m) => d.original.startLineNumber - m.original.startLineNumber);
		for (let d = 0; d < a.length; d++) {
			const m = a[d], f = $e(e, (H) => H.original.startLineNumber <= m.original.startLineNumber), p = $e(e, (H) => H.modified.startLineNumber <= m.modified.startLineNumber), b = Math.max(m.original.startLineNumber - f.original.startLineNumber, m.modified.startLineNumber - p.modified.startLineNumber), y = $e(e, (H) => H.original.startLineNumber < m.original.endLineNumberExclusive), _ = $e(e, (H) => H.modified.startLineNumber < m.modified.endLineNumberExclusive), T = Math.max(y.original.endLineNumberExclusive - m.original.endLineNumberExclusive, _.modified.endLineNumberExclusive - m.modified.endLineNumberExclusive);
			let L = 0;
			for (; L < b; L++) {
				const H = m.original.startLineNumber - L - 1, w = m.modified.startLineNumber - L - 1;
				if (H < 1 || w < 1 || c.contains(w) || u.contains(H) || !fo(i[H - 1], r[w - 1], s)) break;
			}
			L > 0 && (u.addRange(new oe(m.original.startLineNumber - L, m.original.startLineNumber)), c.addRange(new oe(m.modified.startLineNumber - L, m.modified.startLineNumber)));
			let z = 0;
			for (; z < T; z++) {
				const H = m.original.endLineNumberExclusive + z, w = m.modified.endLineNumberExclusive + z;
				if (H > i.length || w > r.length || c.contains(w) || u.contains(H) || !fo(i[H - 1], r[w - 1], s)) break;
			}
			z > 0 && (u.addRange(new oe(m.original.endLineNumberExclusive, m.original.endLineNumberExclusive + z)), c.addRange(new oe(m.modified.endLineNumberExclusive, m.modified.endLineNumberExclusive + z))), (L > 0 || z > 0) && (a[d] = new Rt(new oe(m.original.startLineNumber - L, m.original.endLineNumberExclusive + z), new oe(m.modified.startLineNumber - L, m.modified.endLineNumberExclusive + z)));
		}
		return a;
	}
	function fo(e, t, n) {
		if (e.trim() === t.trim()) return !0;
		if (e.length > 300 && t.length > 300) return !1;
		const i = new Ya().compute(new po(e), new po(t), n);
		let r = 0;
		const s = be.invert(i.diffs, e.length);
		for (const l of s) for (let c = l.seq1Range.start; c < l.seq1Range.endExclusive; c++) go(e.charCodeAt(c)) || r++;
		function a(l) {
			let c = 0;
			for (let u = 0; u < e.length; u++) go(l.charCodeAt(u)) || c++;
			return c;
		}
		const o = a(e.length > t.length ? e : t);
		return r / o > .6 && o > 10;
	}
	var po = class {
		_text;
		constructor(e) {
			const t = e.trimStart(), n = e.length - t.length, i = t.trimEnd();
			this._text = i.substring(0, Math.max(0, Math.min(e.length - 1 - n, i.length)));
		}
		get length() {
			return this._text.length;
		}
		getElement(e) {
			return this._text.charCodeAt(e);
		}
		isStronglyEqual(e, t) {
			return this.getElement(e) === this.getElement(t);
		}
	};
	function dd(e) {
		if (e.length === 0) return e;
		e.sort((n, i) => n.original.startLineNumber - i.original.startLineNumber);
		const t = [e[0]];
		for (let n = 1; n < e.length; n++) {
			const i = t[t.length - 1], r = e[n], s = r.original.startLineNumber - i.original.endLineNumberExclusive, a = r.modified.startLineNumber - i.modified.endLineNumberExclusive;
			if (s >= 0 && a >= 0 && s + a <= 2) {
				t[t.length - 1] = i.join(r);
				continue;
			}
			t.push(r);
		}
		return t;
	}
	function md(e, t) {
		return t.filter((n) => ($e(e, (i) => i.original.startLineNumber < n.original.endLineNumberExclusive) || new Rt(new oe(1, 1), new oe(1, 1))) !== $e(e, (i) => i.modified.startLineNumber < n.modified.endLineNumberExclusive));
	}
	function go(e) {
		return e === 32 || e === 9;
	}
	var bo = class Sr {
		range;
		source;
		static _chrKeys = /* @__PURE__ */ new Map();
		static _getKey(t) {
			let n = this._chrKeys.get(t);
			return n === void 0 && (n = this._chrKeys.size, this._chrKeys.set(t, n)), n;
		}
		_totalCount;
		_histogram = [];
		constructor(t, n, i) {
			this.range = t, this.source = i;
			let r = 0;
			for (let s = t.startLineNumber - 1; s < t.endLineNumberExclusive - 1; s++) {
				const a = n[s];
				for (let l = 0; l < a.length; l++) {
					r++;
					const c = Sr._getKey(a[l]);
					this._histogram[c] = (this._histogram[c] || 0) + 1;
				}
				r++;
				const o = Sr._getKey(`
`);
				this._histogram[o] = (this._histogram[o] || 0) + 1;
			}
			this._totalCount = r;
		}
		computeSimilarity(t) {
			let n = 0;
			const i = Math.max(this._histogram.length, t._histogram.length);
			for (let r = 0; r < i; r++) n += Math.abs((this._histogram[r] ?? 0) - (t._histogram[r] ?? 0));
			return 1 - n / (this._totalCount + t._totalCount);
		}
	}, fd = class {
		_dynamicProgrammingDiffing = new Xu();
		_myersDiffingAlgorithm = new Ya();
		computeDiff(e, t, n) {
			if (e.length <= 1 && gd(e, t)) return new Vi([], [], !1);
			if (e.length === 1 && e[0].length === 0 || t.length === 1 && t[0].length === 0) return new Vi([new Bi(new oe(1, e.length + 1), new oe(1, t.length + 1), [new Xt(new We(1, 1, e.length, e[e.length - 1].length + 1), new We(1, 1, t.length, t[t.length - 1].length + 1))])], [], !1);
			const i = n.maxComputationTimeMs === 0 ? qi.instance : new ju(n.maxComputationTimeMs), r = /* @__PURE__ */ new Map();
			function s(H) {
				let w = r.get(H);
				return w === void 0 && (w = r.size, r.set(H, w)), w;
			}
			const a = e.map((H) => s(H.trim())), o = t.map((H) => s(H.trim())), l = new io(a, e), c = new io(o, t), u = l.length + c.length < 1700 ? this._dynamicProgrammingDiffing.compute(l, c, i, (H, w) => e[H] === t[w] ? t[w].length === 0 ? .1 : 1 + Math.log(1 + t[w].length) : .99) : this._myersDiffingAlgorithm.compute(l, c, i);
			let d = u.diffs, m = u.hitTimeout;
			d = Za(l, c, d), d = ed(l, c, d);
			const f = [], p = (H) => {
				for (let w = 0; w < H; w++) {
					const g = b + w, v = y + w;
					if (e[g] !== t[v]) {
						const E = this._refineDiff(e, t, new be(new X(g, g + 1), new X(v, v + 1)), i, n);
						for (const C of E.mappings) f.push(C);
						E.hitTimeout && (m = !0);
					}
				}
			};
			let b = 0, y = 0;
			for (const H of d) {
				p(H.seq1Range.start - b), b = H.seq1Range.endExclusive, y = H.seq2Range.endExclusive;
				const w = this._refineDiff(e, t, H, i, n);
				w.hitTimeout && (m = !0);
				for (const g of w.mappings) f.push(g);
			}
			p(e.length - b);
			const _ = new uo(e), T = new uo(t), L = ho(f, _.lines, T.lines);
			return new Vi(L, n.computeMoves ? this._computeMoves(L, e, t, a, o, i, n) : [], m);
		}
		_computeMoves(e, t, n, i, r, s, a) {
			return cd(e, t, n, i, r, s).map((o) => {
				return new ad(o, ho(this._refineDiff(t, n, new be(o.original.toOffsetRange(), o.modified.toOffsetRange()), s, a).mappings, t, n, !0));
			});
		}
		_refineDiff(e, t, n, i, r) {
			const s = pd(n).toRangeMapping2(e, t), a = new so(e, s.originalRange), o = new so(t, s.modifiedRange), l = a.length + o.length < 500 ? this._dynamicProgrammingDiffing.compute(a, o, i) : this._myersDiffingAlgorithm.compute(a, o, i);
			let c = l.diffs;
			return c = Za(a, o, c), c = to(a, o, c, (u, d) => u.findWordContaining(d)), r.extendToSubwords && (c = to(a, o, c, (u, d) => u.findSubWordContaining(d), !0)), c = Zu(a, o, c), c = td(a, o, c), {
				mappings: c.map((u) => new Xt(a.translateRange(u.seq1Range), o.translateRange(u.seq2Range))),
				hitTimeout: l.hitTimeout
			};
		}
	};
	function pd(e) {
		return new Rt(new oe(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new oe(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1));
	}
	function gd(e, t) {
		if (e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
		return !0;
	}
	var bd = class {
		original;
		modified;
		constructor(e, t) {
			this.original = e, this.modified = t;
		}
		toString() {
			return `${this.original} <-> ${this.modified}`;
		}
	}, Ce = class {
		range;
		newText;
		constructor(e, t) {
			this.range = e, this.newText = t;
		}
		get isEmpty() {
			return this.range.isEmpty && this.newText.length === 0;
		}
		toString() {
			return `${this.range}->${JSON.stringify(this.newText)}`;
		}
	}, Jt = class Ht {
		replacements;
		static empty = new Ht([]);
		static single(t) {
			return new Ht([t]);
		}
		static of(t) {
			for (let n = 1; n < t.length; n++) {
				const i = t[n - 1], r = t[n];
				if (i.range.endExclusive > r.range.start) throw new Error(`StringEdit.of: replacements must be sorted and non-overlapping (${i.range} vs ${r.range})`);
			}
			return new Ht(t);
		}
		constructor(t) {
			this.replacements = t;
		}
		get isEmpty() {
			return this.replacements.length === 0;
		}
		apply(t) {
			if (this.replacements.length === 0) return t;
			const n = [];
			let i = 0;
			for (const r of this.replacements) n.push(t.substring(i, r.range.start)), n.push(r.newText), i = r.range.endExclusive;
			return n.push(t.substring(i)), n.join("");
		}
		inverse(t) {
			const n = [];
			let i = 0;
			for (const r of this.replacements) {
				const s = r.range.start + i, a = s + r.newText.length, o = t.substring(r.range.start, r.range.endExclusive);
				n.push(new Ce(new X(s, a), o)), i += r.newText.length - r.range.length;
			}
			return new Ht(n);
		}
		normalize() {
			const t = [];
			for (const n of this.replacements) {
				if (n.isEmpty) continue;
				const i = t[t.length - 1];
				i && i.range.endExclusive === n.range.start ? t[t.length - 1] = new Ce(new X(i.range.start, n.range.endExclusive), i.newText + n.newText) : t.push(n);
			}
			return new Ht(t);
		}
		toString() {
			return `StringEdit[${this.replacements.map((t) => t.toString()).join(", ")}]`;
		}
	}, Yt = class {
		range;
		newText;
		data;
		constructor(e, t, n) {
			this.range = e, this.newText = t, this.data = n;
		}
		get isEmpty() {
			return this.range.isEmpty && this.newText.length === 0;
		}
		toString() {
			return `${this.range}->${JSON.stringify(this.newText)}#${this.data}`;
		}
	}, wd = class at {
		replacements;
		static empty() {
			return new at([]);
		}
		static single(t) {
			return new at([t]);
		}
		static of(t) {
			for (let n = 1; n < t.length; n++) {
				const i = t[n - 1], r = t[n];
				if (i.range.endExclusive > r.range.start) throw new Error(`AnnotatedStringEdit.of: replacements must be sorted and non-overlapping (${i.range} vs ${r.range})`);
			}
			return new at(t);
		}
		constructor(t) {
			this.replacements = t;
		}
		get isEmpty() {
			return this.replacements.length === 0;
		}
		apply(t) {
			if (this.replacements.length === 0) return t;
			const n = [];
			let i = 0;
			for (const r of this.replacements) n.push(t.substring(i, r.range.start)), n.push(r.newText), i = r.range.endExclusive;
			return n.push(t.substring(i)), n.join("");
		}
		inverse(t, n) {
			const i = [];
			let r = 0;
			for (const s of this.replacements) {
				const a = s.range.start + r, o = a + s.newText.length, l = t.substring(s.range.start, s.range.endExclusive);
				i.push(new Yt(new X(a, o), l, n(s.data))), r += s.newText.length - s.range.length;
			}
			return new at(i);
		}
		normalize() {
			const t = [];
			for (const n of this.replacements) {
				if (n.isEmpty) continue;
				const i = t[t.length - 1];
				if (i && i.range.endExclusive === n.range.start) {
					const r = i.data.join(n.data);
					if (r !== void 0) {
						t[t.length - 1] = new Yt(new X(i.range.start, n.range.endExclusive), i.newText + n.newText, r);
						continue;
					}
				}
				t.push(n);
			}
			return new at(t);
		}
		mapData(t) {
			return new at(this.replacements.map((n) => new Yt(n.range, n.newText, t(n.data))));
		}
		stripData() {
			return Jt.of(this.replacements.map((t) => new Ce(t.range, t.newText)));
		}
		toString() {
			return `AnnotatedStringEdit[${this.replacements.map((t) => t.toString()).join(", ")}]`;
		}
	}, wo = class kr {
		isTrimWhitespaceChange;
		static change = new kr(!1);
		static trimWhitespace = new kr(!0);
		constructor(t) {
			this.isTrimWhitespaceChange = t;
		}
		join(t) {
			if (this.isTrimWhitespaceChange === t.isTrimWhitespaceChange) return this;
		}
		toString() {
			return this.isTrimWhitespaceChange ? "trimWhitespace" : "change";
		}
	}, vd = class {
		range;
		innerEdit;
		constructor(e, t) {
			this.range = e, this.innerEdit = t;
		}
		toString() {
			return `Move ${this.range}` + (this.innerEdit.isEmpty ? "" : ` (${this.innerEdit})`);
		}
	}, _d = class {
		edits;
		moves;
		hitTimeout;
		constructor(e, t, n) {
			this.edits = e, this.moves = t, this.hitTimeout = n;
		}
	};
	function yd(e, t, n, i, r) {
		const s = yo(i), a = yo(r), o = [];
		for (const u of e.changes) Td(u, t, n, i, r, s, a, o);
		return new _d(wd.of(o), e.moves.map((u) => Sd(u, t, n, i, r, s, a)), e.hitTimeout);
	}
	function Td(e, t, n, i, r, s, a, o) {
		if (e.innerChanges && e.innerChanges.length > 0) {
			for (const d of e.innerChanges) {
				const m = An(d.originalRange, t, i, s), f = An(d.modifiedRange, n, r, a), p = n.substring(f.start, f.endExclusive);
				o.push(new Yt(m, p, vo(t, m, n, f)));
			}
			return;
		}
		const l = At(e.original.startLineNumber, e.original.endLineNumberExclusive, t, s), c = At(e.modified.startLineNumber, e.modified.endLineNumberExclusive, n, a), u = n.substring(c.start, c.endExclusive);
		o.push(new Yt(l, u, vo(t, l, n, c)));
	}
	function vo(e, t, n, i) {
		return _o(e, t) && _o(n, i) ? wo.trimWhitespace : wo.change;
	}
	const $i = /^[^\S\n]*$/;
	function _o(e, t) {
		if (!$i.test(e.substring(t.start, t.endExclusive))) return !1;
		const n = e.lastIndexOf(`
`, t.start - 1) + 1, i = e.indexOf(`
`, t.endExclusive), r = i === -1 ? e.length : i;
		return $i.test(e.substring(n, t.start)) || $i.test(e.substring(t.endExclusive, r));
	}
	function Sd(e, t, n, i, r, s, a) {
		const o = At(e.lineRangeMapping.original.startLineNumber, e.lineRangeMapping.original.endLineNumberExclusive, t, s), l = At(e.lineRangeMapping.modified.startLineNumber, e.lineRangeMapping.modified.endLineNumberExclusive, n, a), c = [];
		for (const d of e.changes) if (d.innerChanges && d.innerChanges.length > 0) for (const m of d.innerChanges) {
			const f = An(m.originalRange, t, i, s), p = An(m.modifiedRange, n, r, a);
			c.push(new Ce(new X(f.start - o.start, f.endExclusive - o.start), n.substring(p.start, p.endExclusive)));
		}
		else {
			const m = At(d.original.startLineNumber, d.original.endLineNumberExclusive, t, s), f = At(d.modified.startLineNumber, d.modified.endLineNumberExclusive, n, a);
			c.push(new Ce(new X(m.start - o.start, m.endExclusive - o.start), n.substring(f.start, f.endExclusive)));
		}
		const u = kd(Jt.of(c), t.substring(o.start, o.endExclusive), n.substring(l.start, l.endExclusive));
		return new vd(new bd(o, l), u);
	}
	function kd(e, t, n) {
		const i = e.apply(t);
		if (i === n) return e;
		const r = [...e.replacements], s = r[r.length - 1], a = s !== void 0 && s.range.endExclusive === t.length;
		i + `
` === n ? a ? r[r.length - 1] = new Ce(s.range, s.newText + `
`) : r.push(new Ce(X.ofStartAndLength(t.length, 0), `
`)) : i === n + `
` && (a && s.newText.endsWith(`
`) ? r[r.length - 1] = new Ce(s.range, s.newText.slice(0, -1)) : a || r.push(new Ce(new X(t.length - 1, t.length), "")));
		const o = Jt.of(Jt.of(r).normalize().replacements.filter((l) => t.substring(l.range.start, l.range.endExclusive) !== l.newText));
		return o.apply(t) === n ? o : Jt.single(new Ce(X.ofLength(t.length), n));
	}
	function yo(e) {
		const t = new Array(e.length + 1);
		t[0] = 0;
		for (let n = 0; n < e.length; n++) t[n + 1] = t[n] + e[n].length + 1;
		return t;
	}
	function At(e, t, n, i) {
		return new X(En(e, 1, n, i), En(t, 1, n, i));
	}
	function An(e, t, n, i) {
		return new X(En(e.startLineNumber, e.startColumn, t, i), En(e.endLineNumber, e.endColumn, t, i));
	}
	function En(e, t, n, i) {
		if (e <= 0) return 0;
		if (e > i.length) return n.length;
		const r = i[e - 1] + (t - 1);
		return Math.min(Math.max(r, 0), n.length);
	}
	function Ld(e = {}) {
		return new xd(e.algorithm);
	}
	var xd = class {
		_algorithm;
		_impl = new fd();
		constructor(e) {
			this._algorithm = e;
		}
		computeDiff(e, t, n) {
			const i = e.split(`
`), r = t.split(`
`), s = {
				maxComputationTimeMs: n?.maxComputationTimeMs ?? 0,
				computeMoves: n?.computeMoves ?? !1,
				extendToSubwords: n?.extendToSubwords ?? !1
			}, a = this._impl.computeDiff(i, r, s);
			return this._algorithm, yd(a, e, t, i, r);
		}
	};
	let ji;
	function Rd() {
		return ji || (ji = Promise.resolve({ createDiffComputer: async () => Ld() })), ji;
	}
	const To = /* @__PURE__ */ new Map();
	function So(e) {
		let t = To.get(e);
		return t || (t = Rd().then((n) => Ad(n, e)), To.set(e, t)), t;
	}
	async function Ad(e, t) {
		return new Ed(await e.createDiffComputer({ useWasm: t }));
	}
	var Ed = class {
		constructor(e) {
			this._computer = e;
		}
		computeDiff(e, t, n) {
			const i = new Tn(e.join(`
`)), r = new Tn(t.join(`
`)), s = this._computer.computeDiff(i.value, r.value, {
				maxComputationTimeMs: n.maxComputationTimeMs,
				computeMoves: n.computeMoves,
				extendToSubwords: n.extendToSubwords
			}), a = i.getTransformer(), o = r.getTransformer(), l = [];
			let c = 0;
			for (const m of s.edits.replacements) {
				const f = new j(m.range.start, m.range.endExclusive), p = new j(m.range.start + c, m.range.start + c + m.newText.length);
				c += m.newText.length - f.length, !(n.ignoreTrimWhitespace && m.data.isTrimWhitespaceChange) && l.push(new ke(a.getRange(f), o.getRange(p)));
			}
			const u = kn(l, i, r), d = [];
			if (n.computeMoves) for (const m of s.moves) {
				const f = m.range.original, p = m.range.modified, b = [];
				let y = 0;
				for (const _ of m.innerEdit.replacements) {
					const T = new j(f.start + _.range.start, f.start + _.range.endExclusive), L = new j(p.start + _.range.start + y, p.start + _.range.start + y + _.newText.length);
					y += _.newText.length - T.length, b.push(new ke(a.getRange(T), o.getRange(L)));
				}
				d.push(new Ra(new Ze(ko(a, f), ko(o, p)), kn(b, i, r, !0)));
			}
			return new Vt(u, d, s.hitTimeout);
		}
	};
	function ko(e, t) {
		const n = e.getPosition(t.start), i = e.getPosition(t.endExclusive);
		return new Q(n.lineNumber, i.column === 1 ? i.lineNumber : i.lineNumber + 1);
	}
	const Qt = {
		getLegacy: () => new _u(),
		getDefault: () => new qu(),
		getAdvancedExternal: () => So(!1),
		getAdvancedWasm: () => So(!0)
	};
	function Nd(e, t, n, i) {
		if (e.changes.some((r) => !r.innerChanges)) return "unverified";
		try {
			const r = Tt.toTextEdit(e.changes, new _t(n)).normalize().apply(new _t(t));
			if (!i) return r === n.join(`
`) ? "valid" : "invalid";
			const s = r.split(`
`);
			return s.length === n.length && s.every((a, o) => a.trim() === n[o].trim()) ? "valid" : "invalid";
		} catch {
			return "invalid";
		}
	}
	async function Md(e, t) {
		const n = e === "advanced-external" || e === "advanced-wasm";
		let i;
		try {
			i = await t(e);
		} catch (r) {
			if (!n) throw r;
			ot(r);
		}
		return (r, s, a, o) => {
			const l = (m) => o ? Nd(m, r, s, a.ignoreTrimWhitespace) : void 0, c = (m) => {
				const f = Qt.getDefault().computeDiff(r, s, a);
				return {
					result: f,
					validity: l(f),
					fallback: m
				};
			};
			if (!i) return c("error");
			let u;
			try {
				u = i.computeDiff(r, s, a);
			} catch (m) {
				if (!n) throw m;
				return ot(m), c("error");
			}
			const d = l(u);
			return n && d === "invalid" ? c("invalid") : {
				result: u,
				validity: d,
				fallback: void 0
			};
		};
	}
	function je(e, t) {
		const n = Math.pow(10, t);
		return Math.round(e * n) / n;
	}
	var x = class {
		constructor(e, t, n, i = 1) {
			this._rgbaBrand = void 0, this.r = Math.min(255, Math.max(0, e)) | 0, this.g = Math.min(255, Math.max(0, t)) | 0, this.b = Math.min(255, Math.max(0, n)) | 0, this.a = je(Math.max(Math.min(1, i), 0), 3);
		}
		static equals(e, t) {
			return e.r === t.r && e.g === t.g && e.b === t.b && e.a === t.a;
		}
	}, nt = class hn {
		constructor(t, n, i, r) {
			this._hslaBrand = void 0, this.h = Math.max(Math.min(360, t), 0) | 0, this.s = je(Math.max(Math.min(1, n), 0), 3), this.l = je(Math.max(Math.min(1, i), 0), 3), this.a = je(Math.max(Math.min(1, r), 0), 3);
		}
		static equals(t, n) {
			return t.h === n.h && t.s === n.s && t.l === n.l && t.a === n.a;
		}
		static fromRGBA(t) {
			const n = t.r / 255, i = t.g / 255, r = t.b / 255, s = t.a, a = Math.max(n, i, r), o = Math.min(n, i, r);
			let l = 0, c = 0;
			const u = (o + a) / 2, d = a - o;
			if (d > 0) {
				switch (c = Math.min(u <= .5 ? d / (2 * u) : d / (2 - 2 * u), 1), a) {
					case n:
						l = (i - r) / d + (i < r ? 6 : 0);
						break;
					case i:
						l = (r - n) / d + 2;
						break;
					case r: l = (n - i) / d + 4;
				}
				l *= 60, l = Math.round(l);
			}
			return new hn(l, c, u, s);
		}
		static _hue2rgb(t, n, i) {
			return i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6 ? t + (n - t) * 6 * i : i < .5 ? n : i < 2 / 3 ? t + (n - t) * (2 / 3 - i) * 6 : t;
		}
		static toRGBA(t) {
			const n = t.h / 360, { s: i, l: r, a: s } = t;
			let a, o, l;
			if (i === 0) a = o = l = r;
			else {
				const c = r < .5 ? r * (1 + i) : r + i - r * i, u = 2 * r - c;
				a = hn._hue2rgb(u, c, n + 1 / 3), o = hn._hue2rgb(u, c, n), l = hn._hue2rgb(u, c, n - 1 / 3);
			}
			return new x(Math.round(a * 255), Math.round(o * 255), Math.round(l * 255), s);
		}
	}, Nn = class ac {
		constructor(t, n, i, r) {
			this._hsvaBrand = void 0, this.h = Math.max(Math.min(360, t), 0) | 0, this.s = je(Math.max(Math.min(1, n), 0), 3), this.v = je(Math.max(Math.min(1, i), 0), 3), this.a = je(Math.max(Math.min(1, r), 0), 3);
		}
		static equals(t, n) {
			return t.h === n.h && t.s === n.s && t.v === n.v && t.a === n.a;
		}
		static fromRGBA(t) {
			const n = t.r / 255, i = t.g / 255, r = t.b / 255, s = Math.max(n, i, r), a = s - Math.min(n, i, r), o = s === 0 ? 0 : a / s;
			let l;
			return a === 0 ? l = 0 : s === n ? l = ((i - r) / a % 6 + 6) % 6 : s === i ? l = (r - n) / a + 2 : l = (n - i) / a + 4, new ac(Math.round(l * 60), o, s, t.a);
		}
		static toRGBA(t) {
			const { h: n, s: i, v: r, a: s } = t, a = r * i, o = a * (1 - Math.abs(n / 60 % 2 - 1)), l = r - a;
			let [c, u, d] = [
				0,
				0,
				0
			];
			return n < 60 ? (c = a, u = o) : n < 120 ? (c = o, u = a) : n < 180 ? (u = a, d = o) : n < 240 ? (u = o, d = a) : n < 300 ? (c = o, d = a) : n <= 360 && (c = a, d = o), c = Math.round((c + l) * 255), u = Math.round((u + l) * 255), d = Math.round((d + l) * 255), new x(c, u, d, s);
		}
	}, Mn = class se {
		static fromHex(t) {
			return se.Format.CSS.parseHex(t) || se.red;
		}
		static equals(t, n) {
			return !t && !n ? !0 : !t || !n ? !1 : t.equals(n);
		}
		get hsla() {
			return this._hsla ? this._hsla : nt.fromRGBA(this.rgba);
		}
		get hsva() {
			return this._hsva ? this._hsva : Nn.fromRGBA(this.rgba);
		}
		constructor(t) {
			if (t) if (t instanceof x) this.rgba = t;
			else if (t instanceof nt) this._hsla = t, this.rgba = nt.toRGBA(t);
			else if (t instanceof Nn) this._hsva = t, this.rgba = Nn.toRGBA(t);
			else throw new Error("Invalid color ctor argument");
			else throw new Error("Color needs a value");
		}
		equals(t) {
			return !!t && x.equals(this.rgba, t.rgba) && nt.equals(this.hsla, t.hsla) && Nn.equals(this.hsva, t.hsva);
		}
		getRelativeLuminance() {
			const t = se._relativeLuminanceForComponent(this.rgba.r), n = se._relativeLuminanceForComponent(this.rgba.g), i = se._relativeLuminanceForComponent(this.rgba.b);
			return je(.2126 * t + .7152 * n + .0722 * i, 4);
		}
		static _relativeLuminanceForComponent(t) {
			const n = t / 255;
			return n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4);
		}
		isLighter() {
			return (this.rgba.r * 299 + this.rgba.g * 587 + this.rgba.b * 114) / 1e3 >= 128;
		}
		isLighterThan(t) {
			return this.getRelativeLuminance() > t.getRelativeLuminance();
		}
		isDarkerThan(t) {
			return this.getRelativeLuminance() < t.getRelativeLuminance();
		}
		lighten(t) {
			return new se(new nt(this.hsla.h, this.hsla.s, this.hsla.l + this.hsla.l * t, this.hsla.a));
		}
		darken(t) {
			return new se(new nt(this.hsla.h, this.hsla.s, this.hsla.l - this.hsla.l * t, this.hsla.a));
		}
		transparent(t) {
			const { r: n, g: i, b: r, a: s } = this.rgba;
			return new se(new x(n, i, r, s * t));
		}
		isTransparent() {
			return this.rgba.a === 0;
		}
		isOpaque() {
			return this.rgba.a === 1;
		}
		opposite() {
			return new se(new x(255 - this.rgba.r, 255 - this.rgba.g, 255 - this.rgba.b, this.rgba.a));
		}
		mix(t, n = .5) {
			const i = Math.min(Math.max(n, 0), 1), r = this.rgba, s = t.rgba, a = r.r + (s.r - r.r) * i, o = r.g + (s.g - r.g) * i, l = r.b + (s.b - r.b) * i, c = r.a + (s.a - r.a) * i;
			return new se(new x(a, o, l, c));
		}
		makeOpaque(t) {
			if (this.isOpaque() || t.rgba.a !== 1) return this;
			const { r: n, g: i, b: r, a: s } = this.rgba;
			return new se(new x(t.rgba.r - s * (t.rgba.r - n), t.rgba.g - s * (t.rgba.g - i), t.rgba.b - s * (t.rgba.b - r), 1));
		}
		toString() {
			return this._toString || (this._toString = se.Format.CSS.format(this)), this._toString;
		}
		toNumber32Bit() {
			return this._toNumber32Bit || (this._toNumber32Bit = (this.rgba.r << 24 | this.rgba.g << 16 | this.rgba.b << 8 | this.rgba.a * 255 << 0) >>> 0), this._toNumber32Bit;
		}
		static getLighterColor(t, n, i) {
			if (t.isLighterThan(n)) return t;
			i = i || .5;
			const r = t.getRelativeLuminance(), s = n.getRelativeLuminance();
			return i = i * (s - r) / s, t.lighten(i);
		}
		static getDarkerColor(t, n, i) {
			if (t.isDarkerThan(n)) return t;
			i = i || .5;
			const r = t.getRelativeLuminance(), s = n.getRelativeLuminance();
			return i = i * (r - s) / r, t.darken(i);
		}
		static {
			this.white = new se(new x(255, 255, 255, 1));
		}
		static {
			this.black = new se(new x(0, 0, 0, 1));
		}
		static {
			this.red = new se(new x(255, 0, 0, 1));
		}
		static {
			this.blue = new se(new x(0, 0, 255, 1));
		}
		static {
			this.green = new se(new x(0, 255, 0, 1));
		}
		static {
			this.cyan = new se(new x(0, 255, 255, 1));
		}
		static {
			this.lightgrey = new se(new x(211, 211, 211, 1));
		}
		static {
			this.transparent = new se(new x(0, 0, 0, 0));
		}
	};
	(function(e) {
		(function(t) {
			(function(n) {
				function i(b) {
					return b.rgba.a === 1 ? `rgb(${b.rgba.r}, ${b.rgba.g}, ${b.rgba.b})` : e.Format.CSS.formatRGBA(b);
				}
				n.formatRGB = i;
				function r(b) {
					return `rgba(${b.rgba.r}, ${b.rgba.g}, ${b.rgba.b}, ${+b.rgba.a.toFixed(2)})`;
				}
				n.formatRGBA = r;
				function s(b) {
					return b.hsla.a === 1 ? `hsl(${b.hsla.h}, ${Math.round(b.hsla.s * 100)}%, ${Math.round(b.hsla.l * 100)}%)` : e.Format.CSS.formatHSLA(b);
				}
				n.formatHSL = s;
				function a(b) {
					return `hsla(${b.hsla.h}, ${Math.round(b.hsla.s * 100)}%, ${Math.round(b.hsla.l * 100)}%, ${b.hsla.a.toFixed(2)})`;
				}
				n.formatHSLA = a;
				function o(b) {
					const y = b.toString(16);
					return y.length !== 2 ? "0" + y : y;
				}
				function l(b) {
					return `#${o(b.rgba.r)}${o(b.rgba.g)}${o(b.rgba.b)}`;
				}
				n.formatHex = l;
				function c(b, y = !1) {
					return y && b.rgba.a === 1 ? e.Format.CSS.formatHex(b) : `#${o(b.rgba.r)}${o(b.rgba.g)}${o(b.rgba.b)}${o(Math.round(b.rgba.a * 255))}`;
				}
				n.formatHexA = c;
				function u(b) {
					return b.isOpaque() ? e.Format.CSS.formatHex(b) : e.Format.CSS.formatRGBA(b);
				}
				n.format = u;
				function d(b) {
					if (b === "transparent") return e.transparent;
					if (b.startsWith("#")) return f(b);
					if (b.startsWith("rgba(")) {
						const y = b.match(/rgba\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+), *(?<a>(?:\+|-)?\d+(\.\d+)?)\)/);
						if (!y) throw new Error("Invalid color format " + b);
						return new e(new x(parseInt(y.groups?.r ?? "0"), parseInt(y.groups?.g ?? "0"), parseInt(y.groups?.b ?? "0"), parseFloat(y.groups?.a ?? "0")));
					}
					if (b.startsWith("rgb(")) {
						const y = b.match(/rgb\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+)\)/);
						if (!y) throw new Error("Invalid color format " + b);
						return new e(new x(parseInt(y.groups?.r ?? "0"), parseInt(y.groups?.g ?? "0"), parseInt(y.groups?.b ?? "0")));
					}
					return m(b);
				}
				n.parse = d;
				function m(b) {
					switch (b) {
						case "aliceblue": return new e(new x(240, 248, 255, 1));
						case "antiquewhite": return new e(new x(250, 235, 215, 1));
						case "aqua": return new e(new x(0, 255, 255, 1));
						case "aquamarine": return new e(new x(127, 255, 212, 1));
						case "azure": return new e(new x(240, 255, 255, 1));
						case "beige": return new e(new x(245, 245, 220, 1));
						case "bisque": return new e(new x(255, 228, 196, 1));
						case "black": return new e(new x(0, 0, 0, 1));
						case "blanchedalmond": return new e(new x(255, 235, 205, 1));
						case "blue": return new e(new x(0, 0, 255, 1));
						case "blueviolet": return new e(new x(138, 43, 226, 1));
						case "brown": return new e(new x(165, 42, 42, 1));
						case "burlywood": return new e(new x(222, 184, 135, 1));
						case "cadetblue": return new e(new x(95, 158, 160, 1));
						case "chartreuse": return new e(new x(127, 255, 0, 1));
						case "chocolate": return new e(new x(210, 105, 30, 1));
						case "coral": return new e(new x(255, 127, 80, 1));
						case "cornflowerblue": return new e(new x(100, 149, 237, 1));
						case "cornsilk": return new e(new x(255, 248, 220, 1));
						case "crimson": return new e(new x(220, 20, 60, 1));
						case "cyan": return new e(new x(0, 255, 255, 1));
						case "darkblue": return new e(new x(0, 0, 139, 1));
						case "darkcyan": return new e(new x(0, 139, 139, 1));
						case "darkgoldenrod": return new e(new x(184, 134, 11, 1));
						case "darkgray": return new e(new x(169, 169, 169, 1));
						case "darkgreen": return new e(new x(0, 100, 0, 1));
						case "darkgrey": return new e(new x(169, 169, 169, 1));
						case "darkkhaki": return new e(new x(189, 183, 107, 1));
						case "darkmagenta": return new e(new x(139, 0, 139, 1));
						case "darkolivegreen": return new e(new x(85, 107, 47, 1));
						case "darkorange": return new e(new x(255, 140, 0, 1));
						case "darkorchid": return new e(new x(153, 50, 204, 1));
						case "darkred": return new e(new x(139, 0, 0, 1));
						case "darksalmon": return new e(new x(233, 150, 122, 1));
						case "darkseagreen": return new e(new x(143, 188, 143, 1));
						case "darkslateblue": return new e(new x(72, 61, 139, 1));
						case "darkslategray": return new e(new x(47, 79, 79, 1));
						case "darkslategrey": return new e(new x(47, 79, 79, 1));
						case "darkturquoise": return new e(new x(0, 206, 209, 1));
						case "darkviolet": return new e(new x(148, 0, 211, 1));
						case "deeppink": return new e(new x(255, 20, 147, 1));
						case "deepskyblue": return new e(new x(0, 191, 255, 1));
						case "dimgray": return new e(new x(105, 105, 105, 1));
						case "dimgrey": return new e(new x(105, 105, 105, 1));
						case "dodgerblue": return new e(new x(30, 144, 255, 1));
						case "firebrick": return new e(new x(178, 34, 34, 1));
						case "floralwhite": return new e(new x(255, 250, 240, 1));
						case "forestgreen": return new e(new x(34, 139, 34, 1));
						case "fuchsia": return new e(new x(255, 0, 255, 1));
						case "gainsboro": return new e(new x(220, 220, 220, 1));
						case "ghostwhite": return new e(new x(248, 248, 255, 1));
						case "gold": return new e(new x(255, 215, 0, 1));
						case "goldenrod": return new e(new x(218, 165, 32, 1));
						case "gray": return new e(new x(128, 128, 128, 1));
						case "green": return new e(new x(0, 128, 0, 1));
						case "greenyellow": return new e(new x(173, 255, 47, 1));
						case "grey": return new e(new x(128, 128, 128, 1));
						case "honeydew": return new e(new x(240, 255, 240, 1));
						case "hotpink": return new e(new x(255, 105, 180, 1));
						case "indianred": return new e(new x(205, 92, 92, 1));
						case "indigo": return new e(new x(75, 0, 130, 1));
						case "ivory": return new e(new x(255, 255, 240, 1));
						case "khaki": return new e(new x(240, 230, 140, 1));
						case "lavender": return new e(new x(230, 230, 250, 1));
						case "lavenderblush": return new e(new x(255, 240, 245, 1));
						case "lawngreen": return new e(new x(124, 252, 0, 1));
						case "lemonchiffon": return new e(new x(255, 250, 205, 1));
						case "lightblue": return new e(new x(173, 216, 230, 1));
						case "lightcoral": return new e(new x(240, 128, 128, 1));
						case "lightcyan": return new e(new x(224, 255, 255, 1));
						case "lightgoldenrodyellow": return new e(new x(250, 250, 210, 1));
						case "lightgray": return new e(new x(211, 211, 211, 1));
						case "lightgreen": return new e(new x(144, 238, 144, 1));
						case "lightgrey": return new e(new x(211, 211, 211, 1));
						case "lightpink": return new e(new x(255, 182, 193, 1));
						case "lightsalmon": return new e(new x(255, 160, 122, 1));
						case "lightseagreen": return new e(new x(32, 178, 170, 1));
						case "lightskyblue": return new e(new x(135, 206, 250, 1));
						case "lightslategray": return new e(new x(119, 136, 153, 1));
						case "lightslategrey": return new e(new x(119, 136, 153, 1));
						case "lightsteelblue": return new e(new x(176, 196, 222, 1));
						case "lightyellow": return new e(new x(255, 255, 224, 1));
						case "lime": return new e(new x(0, 255, 0, 1));
						case "limegreen": return new e(new x(50, 205, 50, 1));
						case "linen": return new e(new x(250, 240, 230, 1));
						case "magenta": return new e(new x(255, 0, 255, 1));
						case "maroon": return new e(new x(128, 0, 0, 1));
						case "mediumaquamarine": return new e(new x(102, 205, 170, 1));
						case "mediumblue": return new e(new x(0, 0, 205, 1));
						case "mediumorchid": return new e(new x(186, 85, 211, 1));
						case "mediumpurple": return new e(new x(147, 112, 219, 1));
						case "mediumseagreen": return new e(new x(60, 179, 113, 1));
						case "mediumslateblue": return new e(new x(123, 104, 238, 1));
						case "mediumspringgreen": return new e(new x(0, 250, 154, 1));
						case "mediumturquoise": return new e(new x(72, 209, 204, 1));
						case "mediumvioletred": return new e(new x(199, 21, 133, 1));
						case "midnightblue": return new e(new x(25, 25, 112, 1));
						case "mintcream": return new e(new x(245, 255, 250, 1));
						case "mistyrose": return new e(new x(255, 228, 225, 1));
						case "moccasin": return new e(new x(255, 228, 181, 1));
						case "navajowhite": return new e(new x(255, 222, 173, 1));
						case "navy": return new e(new x(0, 0, 128, 1));
						case "oldlace": return new e(new x(253, 245, 230, 1));
						case "olive": return new e(new x(128, 128, 0, 1));
						case "olivedrab": return new e(new x(107, 142, 35, 1));
						case "orange": return new e(new x(255, 165, 0, 1));
						case "orangered": return new e(new x(255, 69, 0, 1));
						case "orchid": return new e(new x(218, 112, 214, 1));
						case "palegoldenrod": return new e(new x(238, 232, 170, 1));
						case "palegreen": return new e(new x(152, 251, 152, 1));
						case "paleturquoise": return new e(new x(175, 238, 238, 1));
						case "palevioletred": return new e(new x(219, 112, 147, 1));
						case "papayawhip": return new e(new x(255, 239, 213, 1));
						case "peachpuff": return new e(new x(255, 218, 185, 1));
						case "peru": return new e(new x(205, 133, 63, 1));
						case "pink": return new e(new x(255, 192, 203, 1));
						case "plum": return new e(new x(221, 160, 221, 1));
						case "powderblue": return new e(new x(176, 224, 230, 1));
						case "purple": return new e(new x(128, 0, 128, 1));
						case "rebeccapurple": return new e(new x(102, 51, 153, 1));
						case "red": return new e(new x(255, 0, 0, 1));
						case "rosybrown": return new e(new x(188, 143, 143, 1));
						case "royalblue": return new e(new x(65, 105, 225, 1));
						case "saddlebrown": return new e(new x(139, 69, 19, 1));
						case "salmon": return new e(new x(250, 128, 114, 1));
						case "sandybrown": return new e(new x(244, 164, 96, 1));
						case "seagreen": return new e(new x(46, 139, 87, 1));
						case "seashell": return new e(new x(255, 245, 238, 1));
						case "sienna": return new e(new x(160, 82, 45, 1));
						case "silver": return new e(new x(192, 192, 192, 1));
						case "skyblue": return new e(new x(135, 206, 235, 1));
						case "slateblue": return new e(new x(106, 90, 205, 1));
						case "slategray": return new e(new x(112, 128, 144, 1));
						case "slategrey": return new e(new x(112, 128, 144, 1));
						case "snow": return new e(new x(255, 250, 250, 1));
						case "springgreen": return new e(new x(0, 255, 127, 1));
						case "steelblue": return new e(new x(70, 130, 180, 1));
						case "tan": return new e(new x(210, 180, 140, 1));
						case "teal": return new e(new x(0, 128, 128, 1));
						case "thistle": return new e(new x(216, 191, 216, 1));
						case "tomato": return new e(new x(255, 99, 71, 1));
						case "turquoise": return new e(new x(64, 224, 208, 1));
						case "violet": return new e(new x(238, 130, 238, 1));
						case "wheat": return new e(new x(245, 222, 179, 1));
						case "white": return new e(new x(255, 255, 255, 1));
						case "whitesmoke": return new e(new x(245, 245, 245, 1));
						case "yellow": return new e(new x(255, 255, 0, 1));
						case "yellowgreen": return new e(new x(154, 205, 50, 1));
						default: return null;
					}
				}
				function f(b) {
					const y = b.length;
					if (y === 0 || b.charCodeAt(0) !== 35) return null;
					if (y === 7) return new e(new x(16 * p(b.charCodeAt(1)) + p(b.charCodeAt(2)), 16 * p(b.charCodeAt(3)) + p(b.charCodeAt(4)), 16 * p(b.charCodeAt(5)) + p(b.charCodeAt(6)), 1));
					if (y === 9) return new e(new x(16 * p(b.charCodeAt(1)) + p(b.charCodeAt(2)), 16 * p(b.charCodeAt(3)) + p(b.charCodeAt(4)), 16 * p(b.charCodeAt(5)) + p(b.charCodeAt(6)), (16 * p(b.charCodeAt(7)) + p(b.charCodeAt(8))) / 255));
					if (y === 4) {
						const _ = p(b.charCodeAt(1)), T = p(b.charCodeAt(2)), L = p(b.charCodeAt(3));
						return new e(new x(16 * _ + _, 16 * T + T, 16 * L + L));
					}
					if (y === 5) {
						const _ = p(b.charCodeAt(1)), T = p(b.charCodeAt(2)), L = p(b.charCodeAt(3)), z = p(b.charCodeAt(4));
						return new e(new x(16 * _ + _, 16 * T + T, 16 * L + L, (16 * z + z) / 255));
					}
					return null;
				}
				n.parseHex = f;
				function p(b) {
					switch (b) {
						case 48: return 0;
						case 49: return 1;
						case 50: return 2;
						case 51: return 3;
						case 52: return 4;
						case 53: return 5;
						case 54: return 6;
						case 55: return 7;
						case 56: return 8;
						case 57: return 9;
						case 97: return 10;
						case 65: return 10;
						case 98: return 11;
						case 66: return 11;
						case 99: return 12;
						case 67: return 12;
						case 100: return 13;
						case 68: return 13;
						case 101: return 14;
						case 69: return 14;
						case 102: return 15;
						case 70: return 15;
					}
					return 0;
				}
			})(t.CSS || (t.CSS = {}));
		})(e.Format || (e.Format = {}));
	})(Mn || (Mn = {}));
	function Lo(e) {
		const t = [];
		for (const n of e) {
			const i = Number(n);
			(i || i === 0 && n.replace(/\s/g, "") !== "") && t.push(i);
		}
		return t;
	}
	function Gi(e, t, n, i) {
		return {
			red: e / 255,
			blue: n / 255,
			green: t / 255,
			alpha: i
		};
	}
	function Zt(e, t) {
		const n = t.index, i = t[0].length;
		if (n === void 0) return;
		const r = e.positionAt(n);
		return {
			startLineNumber: r.lineNumber,
			startColumn: r.column,
			endLineNumber: r.lineNumber,
			endColumn: r.column + i
		};
	}
	function Cd(e, t) {
		if (!e) return;
		const n = Mn.Format.CSS.parseHex(t);
		if (n) return {
			range: e,
			color: Gi(n.rgba.r, n.rgba.g, n.rgba.b, n.rgba.a)
		};
	}
	function xo(e, t, n) {
		if (!e || t.length !== 1) return;
		const i = Lo(t[0].values());
		return {
			range: e,
			color: Gi(i[0], i[1], i[2], n ? i[3] : 1)
		};
	}
	function Ro(e, t, n) {
		if (!e || t.length !== 1) return;
		const i = Lo(t[0].values()), r = new Mn(new nt(i[0], i[1] / 100, i[2] / 100, n ? i[3] : 1));
		return {
			range: e,
			color: Gi(r.rgba.r, r.rgba.g, r.rgba.b, r.rgba.a)
		};
	}
	function Kt(e, t) {
		return typeof e == "string" ? [...e.matchAll(t)] : e.findMatches(t);
	}
	function Id(e) {
		const t = [], n = Kt(e, /\b(rgb|rgba|hsl|hsla)(\([0-9\s,.\%\/]*\))|^(#)([A-Fa-f0-9]{3})(?=[\s'";,)]|$)|^(#)([A-Fa-f0-9]{4})(?=[\s'";,)]|$)|^(#)([A-Fa-f0-9]{6})(?=[\s'";,)]|$)|^(#)([A-Fa-f0-9]{8})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{3})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{4})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{6})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{8})(?=[\s'";,)]|$)/gm);
		if (n.length > 0) for (const i of n) {
			const r = i.filter((l) => l !== void 0), s = r[1], a = r[2];
			if (!a) continue;
			let o;
			s === "rgb" ? o = xo(Zt(e, i), Kt(a, /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*\)$/gm), !1) : s === "rgba" ? o = xo(Zt(e, i), Kt(a, /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*(?:[\s,]|[\s]*\/)\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm), !0) : s === "hsl" ? o = Ro(Zt(e, i), Kt(a, /^\(\s*((?:360(?:\.0+)?|(?:36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])(?:\.\d+)?))\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*\)$/gm), !1) : s === "hsla" ? o = Ro(Zt(e, i), Kt(a, /^\(\s*((?:360(?:\.0+)?|(?:36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])(?:\.\d+)?))\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*(?:[\s,]|[\s]*\/)\s*(0[.][0-9]+|[.][0-9]+|[01][.]0*|[01])\s*\)$/gm), !0) : s === "#" && (o = Cd(Zt(e, i), s + a)), o && t.push(o);
		}
		return t;
	}
	function zd(e) {
		return !e || typeof e.getValue != "function" || typeof e.positionAt != "function" ? [] : Id(e);
	}
	const Dd = /^-+|-+$/g, Hd = 100;
	function Ud(e, t) {
		let n = [];
		if (t.findRegionSectionHeaders && t.foldingRules?.markers) {
			const i = Pd(e, t);
			n = n.concat(i);
		}
		if (t.findMarkSectionHeaders) {
			const i = Wd(e, t);
			n = n.concat(i);
		}
		return n;
	}
	function Pd(e, t) {
		const n = [], i = e.getLineCount(), r = t.foldingRules.markers.start, s = new RegExp(r.source, r.flags.replace(/[dgy]/g, "") + "d");
		for (let a = 1; a <= i; a++) {
			const o = e.getLineContent(a), l = s.exec(o);
			if (l) {
				const [c, u] = l.indices?.groups?.label ?? [l.index + l[0].length, o.length], d = {
					startLineNumber: a,
					startColumn: c + 1,
					endLineNumber: a,
					endColumn: u + 1
				};
				if (d.endColumn > d.startColumn) {
					const m = {
						range: d,
						...Fd(o.substring(c, u)),
						shouldBeInComments: !1
					};
					(m.text || m.hasSeparatorLine) && n.push(m);
				}
			}
		}
		return n;
	}
	function Wd(e, t) {
		const n = [], i = e.getLineCount();
		if (!t.markSectionHeaderRegex || t.markSectionHeaderRegex.trim() === "") return n;
		const r = Zh(t.markSectionHeaderRegex), s = new RegExp(t.markSectionHeaderRegex, `gdm${r ? "s" : ""}`);
		if (Vc(s)) return n;
		for (let a = 1; a <= i; a += 95) {
			const o = Math.min(a + Hd - 1, i), l = [];
			for (let d = a; d <= o; d++) l.push(e.getLineContent(d));
			const c = l.join(`
`);
			s.lastIndex = 0;
			let u;
			for (; (u = s.exec(c)) !== null;) {
				const d = c.substring(0, u.index), m = (d.match(/\n/g) || []).length, f = a + m, p = u[0].split(`
`), b = p.length, y = f + b - 1, _ = d.lastIndexOf(`
`) + 1, T = u.index - _ + 1, L = p[p.length - 1], z = {
					startLineNumber: f,
					startColumn: T,
					endLineNumber: y,
					endColumn: b === 1 ? T + u[0].length : L.length + 1
				};
				let H = (u.groups ?? {}).label ?? "", w = (u.groups ?? {}).separator ?? "";
				const { blockCommentStartToken: g, blockCommentEndToken: v } = t;
				if (g && v) {
					const C = u.indices?.groups?.separator, k = u.indices?.groups?.label, N = Math.min(C?.[0] ?? Number.MAX_SAFE_INTEGER, k?.[0] ?? Number.MAX_SAFE_INTEGER, u.index + u[0].length), R = N === 0 ? 0 : c.lastIndexOf(`
`, N - 1) + 1;
					if (qd(c.substring(R, N), g, v)) {
						const S = !!C && !!k && C[1] === k[0];
						({label: H, separator: w} = Od(H, w, v, S));
					}
				}
				const E = {
					range: z,
					text: H,
					hasSeparatorLine: w !== "",
					shouldBeInComments: !0
				};
				(E.text || E.hasSeparatorLine) && (n.length === 0 || n[n.length - 1].range.endLineNumber < E.range.startLineNumber) && n.push(E), s.lastIndex = u.index + u[0].length;
			}
		}
		return n;
	}
	function qd(e, t, n) {
		let i = !1;
		for (let r = 0; r < e.length;) {
			const s = i ? n : t, a = e.indexOf(s, r);
			if (a === -1) break;
			i = !i, r = a + s.length;
		}
		return i;
	}
	function Od(e, t, n, i) {
		const r = e.trimEnd();
		if (r.endsWith(n)) return {
			label: r.substring(0, r.length - n.length).trimEnd(),
			separator: t
		};
		const s = t + r;
		if (i && r.length < n.length && s.endsWith(n)) {
			const a = s.substring(0, s.length - n.length);
			return {
				label: "",
				separator: a.trim() ? a : ""
			};
		}
		return {
			label: e,
			separator: t
		};
	}
	function Fd(e) {
		e = e.trim();
		const t = e.startsWith("-");
		return e = e.replace(Dd, ""), {
			text: e,
			hasSeparatorLine: t
		};
	}
	(function() {
		const e = globalThis;
		typeof e.requestIdleCallback != "function" || e.cancelIdleCallback;
	})();
	var Ao = class {
		get isRejected() {
			return this.outcome?.outcome === 1;
		}
		get isSettled() {
			return !!this.outcome;
		}
		constructor() {
			this.p = new Promise((e, t) => {
				this.completeCallback = e, this.errorCallback = t;
			});
		}
		complete(e) {
			return this.isSettled ? Promise.resolve() : new Promise((t) => {
				this.completeCallback(e), this.outcome = {
					outcome: 0,
					value: e
				}, t();
			});
		}
		error(e) {
			return this.isSettled ? Promise.resolve() : new Promise((t) => {
				this.errorCallback(e), this.outcome = {
					outcome: 1,
					value: e
				}, t();
			});
		}
		cancel() {
			return this.error(new Ut());
		}
	}, Eo;
	(function(e) {
		async function t(i) {
			let r;
			const s = await Promise.all(i.map((a) => a.then((o) => o, (o) => {
				r || (r = o);
			})));
			if (typeof r < "u") throw r;
			return s;
		}
		e.settled = t;
		function n(i) {
			return new Promise(async (r, s) => {
				try {
					await i(r, s);
				} catch (a) {
					s(a);
				}
			});
		}
		e.withAsyncBody = n;
	})(Eo || (Eo = {}));
	var Vd = class {
		constructor() {
			this._unsatisfiedConsumers = [], this._unconsumedValues = [];
		}
		get hasFinalValue() {
			return !!this._finalValue;
		}
		produce(e) {
			if (this._ensureNoFinalValue(), this._unsatisfiedConsumers.length > 0) {
				const t = this._unsatisfiedConsumers.shift();
				this._resolveOrRejectDeferred(t, e);
			} else this._unconsumedValues.push(e);
		}
		produceFinal(e) {
			this._ensureNoFinalValue(), this._finalValue = e;
			for (const t of this._unsatisfiedConsumers) this._resolveOrRejectDeferred(t, e);
			this._unsatisfiedConsumers.length = 0;
		}
		_ensureNoFinalValue() {
			if (this._finalValue) throw new le("ProducerConsumer: cannot produce after final value has been set");
		}
		_resolveOrRejectDeferred(e, t) {
			t.ok ? e.complete(t.value) : e.error(t.error);
		}
		consume() {
			if (this._unconsumedValues.length > 0 || this._finalValue) {
				const e = this._unconsumedValues.length > 0 ? this._unconsumedValues.shift() : this._finalValue;
				return e.ok ? Promise.resolve(e.value) : Promise.reject(e.error);
			} else {
				const e = new Ao();
				return this._unsatisfiedConsumers.push(e), e.p;
			}
		}
	};
	(class _e {
		constructor(t, n) {
			this._onReturn = n, this._producerConsumer = new Vd(), this._iterator = {
				next: () => this._producerConsumer.consume(),
				return: () => (this._onReturn?.(), Promise.resolve({
					done: !0,
					value: void 0
				})),
				throw: async (i) => (this._finishError(i), {
					done: !0,
					value: void 0
				})
			}, queueMicrotask(async () => {
				const i = t({
					emitOne: (r) => this._producerConsumer.produce({
						ok: !0,
						value: {
							done: !1,
							value: r
						}
					}),
					emitMany: (r) => {
						for (const s of r) this._producerConsumer.produce({
							ok: !0,
							value: {
								done: !1,
								value: s
							}
						});
					},
					reject: (r) => this._finishError(r)
				});
				if (!this._producerConsumer.hasFinalValue) try {
					await i, this._finishOk();
				} catch (r) {
					this._finishError(r);
				}
			});
		}
		static fromArray(t) {
			return new _e((n) => {
				n.emitMany(t);
			});
		}
		static fromPromise(t) {
			return new _e(async (n) => {
				n.emitMany(await t);
			});
		}
		static fromPromisesResolveOrder(t) {
			return new _e(async (n) => {
				await Promise.all(t.map(async (i) => n.emitOne(await i)));
			});
		}
		static merge(t) {
			return new _e(async (n) => {
				await Promise.all(t.map(async (i) => {
					for await (const r of i) n.emitOne(r);
				}));
			});
		}
		static {
			this.EMPTY = _e.fromArray([]);
		}
		static map(t, n) {
			return new _e(async (i) => {
				for await (const r of t) i.emitOne(n(r));
			});
		}
		static tee(t) {
			let n, i;
			const r = new Ao(), s = async () => {
				if (!(!n || !i)) try {
					for await (const a of t) n.emitOne(a), i.emitOne(a);
				} catch (a) {
					n.reject(a), i.reject(a);
				} finally {
					r.complete();
				}
			};
			return [new _e(async (a) => (n = a, s(), r.p)), new _e(async (a) => (i = a, s(), r.p))];
		}
		map(t) {
			return _e.map(this, t);
		}
		static coalesce(t) {
			return _e.filter(t, (n) => !!n);
		}
		coalesce() {
			return _e.coalesce(this);
		}
		static filter(t, n) {
			return new _e(async (i) => {
				for await (const r of t) n(r) && i.emitOne(r);
			});
		}
		filter(t) {
			return _e.filter(this, t);
		}
		_finishOk() {
			this._producerConsumer.hasFinalValue || this._producerConsumer.produceFinal({
				ok: !0,
				value: {
					done: !0,
					value: void 0
				}
			});
		}
		_finishError(t) {
			this._producerConsumer.hasFinalValue || this._producerConsumer.produceFinal({
				ok: !1,
				error: t
			});
		}
		[Symbol.asyncIterator]() {
			return this._iterator;
		}
	});
	var $d = class {
		constructor(e) {
			this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = /* @__PURE__ */ new Int32Array(1), this.prefixSumValidIndex[0] = -1;
		}
		insertValues(e, t) {
			e = ft(e);
			const n = this.values, i = this.prefixSum, r = t.length;
			return r === 0 ? !1 : (this.values = new Uint32Array(n.length + r), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e), e + r), this.values.set(t, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
		}
		setValue(e, t) {
			return e = ft(e), t = ft(t), this.values[e] === t ? !1 : (this.values[e] = t, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
		}
		removeValues(e, t) {
			e = ft(e), t = ft(t);
			const n = this.values, i = this.prefixSum;
			if (e >= n.length) return !1;
			const r = n.length - e;
			return t >= r && (t = r), t === 0 ? !1 : (this.values = new Uint32Array(n.length - t), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e + t), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(i.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
		}
		getTotalSum() {
			return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
		}
		getPrefixSum(e) {
			return e < 0 ? 0 : (e = ft(e), this._getPrefixSum(e));
		}
		_getPrefixSum(e) {
			if (e <= this.prefixSumValidIndex[0]) return this.prefixSum[e];
			let t = this.prefixSumValidIndex[0] + 1;
			t === 0 && (this.prefixSum[0] = this.values[0], t++), e >= this.values.length && (e = this.values.length - 1);
			for (let n = t; n <= e; n++) this.prefixSum[n] = this.prefixSum[n - 1] + this.values[n];
			return this.prefixSumValidIndex[0] = Math.max(this.prefixSumValidIndex[0], e), this.prefixSum[e];
		}
		getIndexOf(e) {
			e = Math.floor(e), this.getTotalSum();
			let t = 0, n = this.values.length - 1, i = 0, r = 0, s = 0;
			for (; t <= n;) if (i = t + (n - t) / 2 | 0, r = this.prefixSum[i], s = r - this.values[i], e < s) n = i - 1;
			else if (e >= r) t = i + 1;
			else break;
			return new jd(i, e - s);
		}
	}, jd = class {
		constructor(e, t) {
			this.index = e, this.remainder = t, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = t;
		}
	}, Gd = class {
		constructor(e, t, n, i) {
			this._uri = e, this._lines = t, this._eol = n, this._versionId = i, this._lineStarts = null, this._cachedTextValue = null;
		}
		dispose() {
			this._lines.length = 0;
		}
		get version() {
			return this._versionId;
		}
		getText() {
			return this._cachedTextValue === null && (this._cachedTextValue = this._lines.join(this._eol)), this._cachedTextValue;
		}
		onEvents(e) {
			e.eol && e.eol !== this._eol && (this._eol = e.eol, this._lineStarts = null);
			const t = e.changes;
			for (const n of t) this._acceptDeleteRange(n.range), this._acceptInsertText(new J(n.range.startLineNumber, n.range.startColumn), n.text);
			this._versionId = e.versionId, this._cachedTextValue = null;
		}
		_ensureLineStarts() {
			if (!this._lineStarts) {
				const e = this._eol.length, t = this._lines.length, n = new Uint32Array(t);
				for (let i = 0; i < t; i++) n[i] = this._lines[i].length + e;
				this._lineStarts = new $d(n);
			}
		}
		_setLineText(e, t) {
			this._lines[e] = t, this._lineStarts && this._lineStarts.setValue(e, this._lines[e].length + this._eol.length);
		}
		_acceptDeleteRange(e) {
			if (e.startLineNumber === e.endLineNumber) {
				if (e.startColumn === e.endColumn) return;
				this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.startLineNumber - 1].substring(e.endColumn - 1));
				return;
			}
			this._setLineText(e.startLineNumber - 1, this._lines[e.startLineNumber - 1].substring(0, e.startColumn - 1) + this._lines[e.endLineNumber - 1].substring(e.endColumn - 1)), this._lines.splice(e.startLineNumber, e.endLineNumber - e.startLineNumber), this._lineStarts && this._lineStarts.removeValues(e.startLineNumber, e.endLineNumber - e.startLineNumber);
		}
		_acceptInsertText(e, t) {
			if (t.length === 0) return;
			const n = $c(t);
			if (n.length === 1) {
				this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
				return;
			}
			n[n.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0]);
			const i = new Uint32Array(n.length - 1);
			for (let r = 1; r < n.length; r++) this._lines.splice(e.lineNumber + r - 1, 0, n[r]), i[r - 1] = n[r].length + this._eol.length;
			this._lineStarts && this._lineStarts.insertValues(e.lineNumber, i);
		}
	}, Xd = class {
		constructor() {
			this._models = Object.create(null);
		}
		getModel(e) {
			return this._models[e];
		}
		getModels() {
			const e = [];
			return Object.keys(this._models).forEach((t) => e.push(this._models[t])), e;
		}
		$acceptNewModel(e) {
			this._models[e.url] = new Jd(Si.parse(e.url), e.lines, e.EOL, e.versionId);
		}
		$acceptModelChanged(e, t) {
			this._models[e] && this._models[e].onEvents(t);
		}
		$acceptRemovedModel(e) {
			this._models[e] && delete this._models[e];
		}
	}, Jd = class extends Gd {
		get uri() {
			return this._uri;
		}
		get eol() {
			return this._eol;
		}
		getValue() {
			return this.getText();
		}
		findMatches(e) {
			const t = [];
			for (let n = 0; n < this._lines.length; n++) {
				const i = this._lines[n], r = this.offsetAt(new J(n + 1, 1)), s = i.matchAll(e);
				for (const a of s) (a.index || a.index === 0) && (a.index = a.index + r), t.push(a);
			}
			return t;
		}
		getLinesContent() {
			return this._lines.slice(0);
		}
		getLineCount() {
			return this._lines.length;
		}
		getLineContent(e) {
			return this._lines[e - 1];
		}
		getWordAtPosition(e, t) {
			const n = Ni(e.column, Sa(t), this._lines[e.lineNumber - 1], 0);
			return n ? new V(e.lineNumber, n.startColumn, e.lineNumber, n.endColumn) : null;
		}
		words(e) {
			const t = this._lines, n = this._wordenize.bind(this);
			let i = 0, r = "", s = 0, a = [];
			return { *[Symbol.iterator]() {
				for (;;) if (s < a.length) {
					const o = r.substring(a[s].start, a[s].end);
					s += 1, yield o;
				} else if (i < t.length) r = t[i], a = n(r, e), s = 0, i += 1;
				else break;
			} };
		}
		getLineWords(e, t) {
			const n = this._lines[e - 1], i = this._wordenize(n, t), r = [];
			for (const s of i) r.push({
				word: n.substring(s.start, s.end),
				startColumn: s.start + 1,
				endColumn: s.end + 1
			});
			return r;
		}
		_wordenize(e, t) {
			const n = [];
			let i;
			for (t.lastIndex = 0; (i = t.exec(e)) && i[0].length !== 0;) n.push({
				start: i.index,
				end: i.index + i[0].length
			});
			return n;
		}
		getValueInRange(e) {
			if (e = this._validateRange(e), e.startLineNumber === e.endLineNumber) return this._lines[e.startLineNumber - 1].substring(e.startColumn - 1, e.endColumn - 1);
			const t = this._eol, n = e.startLineNumber - 1, i = e.endLineNumber - 1, r = [];
			r.push(this._lines[n].substring(e.startColumn - 1));
			for (let s = n + 1; s < i; s++) r.push(this._lines[s]);
			return r.push(this._lines[i].substring(0, e.endColumn - 1)), r.join(t);
		}
		offsetAt(e) {
			return e = this._validatePosition(e), this._ensureLineStarts(), this._lineStarts.getPrefixSum(e.lineNumber - 2) + (e.column - 1);
		}
		positionAt(e) {
			e = Math.floor(e), e = Math.max(0, e), this._ensureLineStarts();
			const t = this._lineStarts.getIndexOf(e), n = this._lines[t.index].length;
			return {
				lineNumber: 1 + t.index,
				column: 1 + Math.min(t.remainder, n)
			};
		}
		_validateRange(e) {
			const t = this._validatePosition({
				lineNumber: e.startLineNumber,
				column: e.startColumn
			}), n = this._validatePosition({
				lineNumber: e.endLineNumber,
				column: e.endColumn
			});
			return t.lineNumber !== e.startLineNumber || t.column !== e.startColumn || n.lineNumber !== e.endLineNumber || n.column !== e.endColumn ? {
				startLineNumber: t.lineNumber,
				startColumn: t.column,
				endLineNumber: n.lineNumber,
				endColumn: n.column
			} : e;
		}
		_validatePosition(e) {
			if (!J.isIPosition(e)) throw new Error("bad position");
			let { lineNumber: t, column: n } = e, i = !1;
			if (t < 1) t = 1, n = 1, i = !0;
			else if (t > this._lines.length) t = this._lines.length, n = this._lines[t - 1].length + 1, i = !0;
			else {
				const r = this._lines[t - 1].length + 1;
				n < 1 ? (n = 1, i = !0) : n > r && (n = r, i = !0);
			}
			return i ? {
				lineNumber: t,
				column: n
			} : e;
		}
	}, Yd = class Kn {
		constructor(t = null) {
			this._foreignModule = t, this._requestHandlerBrand = void 0, this._workerTextModelSyncServer = new Xd();
		}
		dispose() {}
		async $ping() {
			return "pong";
		}
		_getModel(t) {
			return this._workerTextModelSyncServer.getModel(t);
		}
		getModels() {
			return this._workerTextModelSyncServer.getModels();
		}
		$acceptNewModel(t) {
			this._workerTextModelSyncServer.$acceptNewModel(t);
		}
		$acceptModelChanged(t, n) {
			this._workerTextModelSyncServer.$acceptModelChanged(t, n);
		}
		$acceptRemovedModel(t) {
			this._workerTextModelSyncServer.$acceptRemovedModel(t);
		}
		async $computeUnicodeHighlights(t, n, i) {
			const r = this._getModel(t);
			return r ? au.computeUnicodeHighlights(r, n, i) : {
				ranges: [],
				hasMore: !1,
				ambiguousCharacterCount: 0,
				invisibleCharacterCount: 0,
				nonBasicAsciiCharacterCount: 0
			};
		}
		async $findSectionHeaders(t, n) {
			const i = this._getModel(t);
			return i ? Ud(i, n) : [];
		}
		async $computeDiff(t, n, i, r, s = !1) {
			const a = this._getModel(t), o = this._getModel(n);
			if (!a || !o) return null;
			const l = (await Md(r, (c) => this._resolveLinesDiffComputer(c)))(a.getLinesContent(), o.getLinesContent(), i, s);
			return Kn.toDiffComputationResult(a, o, l);
		}
		_resolveLinesDiffComputer(t) {
			return Qd(t);
		}
		static toDiffComputationResult(t, n, i) {
			const { result: r, validity: s, fallback: a } = i;
			function o(l) {
				return l.map((c) => [
					c.original.startLineNumber,
					c.original.endLineNumberExclusive,
					c.modified.startLineNumber,
					c.modified.endLineNumberExclusive,
					c.innerChanges?.map((u) => [
						u.originalRange.startLineNumber,
						u.originalRange.startColumn,
						u.originalRange.endLineNumber,
						u.originalRange.endColumn,
						u.modifiedRange.startLineNumber,
						u.modifiedRange.startColumn,
						u.modifiedRange.endLineNumber,
						u.modifiedRange.endColumn
					])
				]);
			}
			return {
				identical: r.changes.length > 0 ? !1 : this._modelsAreIdentical(t, n),
				quitEarly: r.hitTimeout,
				validity: s,
				fallback: a,
				changes: o(r.changes),
				moves: r.moves.map((l) => [
					l.lineRangeMapping.original.startLineNumber,
					l.lineRangeMapping.original.endLineNumberExclusive,
					l.lineRangeMapping.modified.startLineNumber,
					l.lineRangeMapping.modified.endLineNumberExclusive,
					o(l.changes)
				])
			};
		}
		static _modelsAreIdentical(t, n) {
			const i = t.getLineCount();
			if (i !== n.getLineCount()) return !1;
			for (let r = 1; r <= i; r++) if (t.getLineContent(r) !== n.getLineContent(r)) return !1;
			return !0;
		}
		static {
			this._diffLimit = 1e5;
		}
		async $computeMoreMinimalEdits(t, n, i) {
			const r = this._getModel(t);
			if (!r) return n;
			const s = [];
			let a;
			n = n.slice(0).sort((l, c) => l.range && c.range ? V.compareRangesUsingStarts(l.range, c.range) : (l.range ? 0 : 1) - (c.range ? 0 : 1));
			let o = 0;
			for (let l = 1; l < n.length; l++) V.getEndPosition(n[o].range).equals(V.getStartPosition(n[l].range)) ? (n[o].range = V.fromPositions(V.getStartPosition(n[o].range), V.getEndPosition(n[l].range)), n[o].text += n[l].text) : (o++, n[o] = n[l]);
			n.length = o + 1;
			for (let { range: l, text: c, eol: u } of n) {
				if (typeof u == "number" && (a = u), V.isEmpty(l) && !c) continue;
				const d = r.getValueInRange(l);
				if (c = c.replace(/\r\n|\n|\r/g, r.eol), d === c) continue;
				if (Math.max(c.length, d.length) > Kn._diffLimit) {
					s.push({
						range: l,
						text: c
					});
					continue;
				}
				const m = ch(d, c, i), f = r.offsetAt(V.lift(l).getStartPosition()), p = [];
				let b = !1;
				for (const y of m) {
					const _ = y.originalStart + y.originalLength, T = r.positionAt(f + y.originalStart), L = r.positionAt(f + _), z = r.getLineContent(T.lineNumber), H = r.getLineContent(L.lineNumber), w = T.column > 1 && De(z.charCodeAt(T.column - 2)), g = L.column > 1 && L.column <= H.length && De(H.charCodeAt(L.column - 2));
					if (w || g) {
						b = !0;
						break;
					}
					const v = {
						text: c.slice(y.modifiedStart, y.modifiedStart + y.modifiedLength),
						range: {
							startLineNumber: T.lineNumber,
							startColumn: T.column,
							endLineNumber: L.lineNumber,
							endColumn: L.column
						}
					};
					r.getValueInRange(v.range) !== v.text && p.push(v);
				}
				b ? s.push({
					range: l,
					text: c
				}) : s.push(...p);
			}
			return typeof a == "number" && s.push({
				eol: a,
				text: "",
				range: {
					startLineNumber: 0,
					startColumn: 0,
					endLineNumber: 0,
					endColumn: 0
				}
			}), s;
		}
		async $computeLinks(t) {
			const n = this._getModel(t);
			return n ? gh(n) : null;
		}
		async $computeDefaultDocumentColors(t) {
			const n = this._getModel(t);
			return n ? zd(n) : null;
		}
		static {
			this._suggestionsLimit = 1e4;
		}
		async $textualSuggest(t, n, i, r) {
			const s = new Cr(), a = new RegExp(i, r), o = /* @__PURE__ */ new Set();
			e: for (const l of t) {
				const c = this._getModel(l);
				if (c) {
					for (const u of c.words(a)) if (!(u === n || !isNaN(Number(u))) && (o.add(u), o.size > Kn._suggestionsLimit)) break e;
				}
			}
			return {
				words: Array.from(o),
				duration: s.elapsed()
			};
		}
		async $computeWordRanges(t, n, i, r) {
			const s = this._getModel(t);
			if (!s) return Object.create(null);
			const a = new RegExp(i, r), o = Object.create(null);
			for (let l = n.startLineNumber; l < n.endLineNumber; l++) {
				const c = s.getLineWords(l, a);
				for (const u of c) {
					if (!isNaN(Number(u.word))) continue;
					let d = o[u.word];
					d || (d = [], o[u.word] = d), d.push({
						startLineNumber: l,
						startColumn: u.startColumn,
						endLineNumber: l,
						endColumn: u.endColumn
					});
				}
			}
			return o;
		}
		async $navigateValueSet(t, n, i, r, s) {
			const a = this._getModel(t);
			if (!a) return null;
			const o = new RegExp(r, s);
			n.startColumn === n.endColumn && (n = {
				startLineNumber: n.startLineNumber,
				startColumn: n.startColumn,
				endLineNumber: n.endLineNumber,
				endColumn: n.endColumn + 1
			});
			const l = a.getValueInRange(n), c = a.getWordAtPosition({
				lineNumber: n.startLineNumber,
				column: n.startColumn
			}, o);
			if (!c) return null;
			const u = a.getValueInRange(c);
			return bh.INSTANCE.navigateValueSet(n, l, c, u, i);
		}
		$fmr(t, n) {
			if (!this._foreignModule || typeof this._foreignModule[t] != "function") return Promise.reject(/* @__PURE__ */ new Error("Missing requestHandler or method: " + t));
			try {
				return Promise.resolve(this._foreignModule[t].apply(this._foreignModule, n));
			} catch (i) {
				return Promise.reject(i);
			}
		}
	};
	typeof importScripts == "function" && (globalThis.monaco = $h());
	function Qd(e) {
		switch (e) {
			case "legacy": return Qt.getLegacy();
			case "advanced": return Qt.getDefault();
			case "advanced-external": return Qt.getAdvancedExternal();
			case "advanced-wasm": return Qt.getAdvancedWasm();
		}
	}
	var Zd = class Lr {
		static {
			this.CHANNEL_NAME = "editorWorkerHost";
		}
		static getChannel(t) {
			return t.getChannel(Lr.CHANNEL_NAME);
		}
		static setChannel(t, n) {
			t.setChannel(Lr.CHANNEL_NAME, n);
		}
	};
	function Kd(e) {
		let t;
		const n = sh((i) => {
			const r = Zd.getChannel(i);
			return t = e({
				host: new Proxy({}, { get(s, a, o) {
					if (a !== "then") {
						if (typeof a != "string") throw new Error("Not supported");
						return (...l) => r.$fhr(a, l);
					}
				} }),
				getMirrorModels: () => n.requestHandler.getModels()
			}), new Yd(t);
		});
		return t;
	}
	function tm(e) {
		self.onmessage = (t) => {
			Kd((n) => e(n, t.data));
		};
	}
	function Ae(...e) {
		const t = e[0];
		let n, i, r;
		if (typeof t == "string") n = t, i = t, e.splice(0, 1), r = !e || typeof e[0] != "object" ? e : e[0];
		else if (t instanceof Array) {
			const s = e.slice(1);
			if (t.length !== s.length + 1) throw new Error("expected a string as the first argument to l10n.t");
			let a = t[0];
			for (let o = 1; o < t.length; o++) a += `{${o - 1}}` + t[o];
			return Ae(a, ...s);
		} else i = t.message, n = i, t.comment && t.comment.length > 0 && (n += `/${Array.isArray(t.comment) ? t.comment.join("") : t.comment}`), r = t.args ?? {};
		return im(i, r);
	}
	var nm = /{([^}]+)}/g;
	function im(e, t) {
		return Object.keys(t).length === 0 ? e : e.replace(nm, (n, i) => t[i] ?? n);
	}
	var No;
	(function(e) {
		function t(n) {
			return typeof n == "string";
		}
		e.is = t;
	})(No || (No = {}));
	var Ji;
	(function(e) {
		function t(n) {
			return typeof n == "string";
		}
		e.is = t;
	})(Ji || (Ji = {}));
	var Mo;
	(function(e) {
		e.MIN_VALUE = -0x80000000, e.MAX_VALUE = 0x7fffffff;
		function t(n) {
			return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
		}
		e.is = t;
	})(Mo || (Mo = {}));
	var Cn;
	(function(e) {
		e.MIN_VALUE = 0, e.MAX_VALUE = 0x7fffffff;
		function t(n) {
			return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
		}
		e.is = t;
	})(Cn || (Cn = {}));
	var ce;
	(function(e) {
		function t(i, r) {
			return i === Number.MAX_VALUE && (i = Cn.MAX_VALUE), r === Number.MAX_VALUE && (r = Cn.MAX_VALUE), {
				line: i,
				character: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.objectLiteral(r) && A.uinteger(r.line) && A.uinteger(r.character);
		}
		e.is = n;
	})(ce || (ce = {}));
	var Y;
	(function(e) {
		function t(i, r, s, a) {
			if (A.uinteger(i) && A.uinteger(r) && A.uinteger(s) && A.uinteger(a)) return {
				start: ce.create(i, r),
				end: ce.create(s, a)
			};
			if (ce.is(i) && ce.is(r)) return {
				start: i,
				end: r
			};
			throw new Error(`Range#create called with invalid arguments[${i}, ${r}, ${s}, ${a}]`);
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.objectLiteral(r) && ce.is(r.start) && ce.is(r.end);
		}
		e.is = n;
	})(Y || (Y = {}));
	var In;
	(function(e) {
		function t(i, r) {
			return {
				uri: i,
				range: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.objectLiteral(r) && Y.is(r.range) && (A.string(r.uri) || A.undefined(r.uri));
		}
		e.is = n;
	})(In || (In = {}));
	var Co;
	(function(e) {
		function t(i, r, s, a) {
			return {
				targetUri: i,
				targetRange: r,
				targetSelectionRange: s,
				originSelectionRange: a
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.objectLiteral(r) && Y.is(r.targetRange) && A.string(r.targetUri) && Y.is(r.targetSelectionRange) && (Y.is(r.originSelectionRange) || A.undefined(r.originSelectionRange));
		}
		e.is = n;
	})(Co || (Co = {}));
	var Yi;
	(function(e) {
		function t(i, r, s, a) {
			return {
				red: i,
				green: r,
				blue: s,
				alpha: a
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && A.numberRange(r.red, 0, 1) && A.numberRange(r.green, 0, 1) && A.numberRange(r.blue, 0, 1) && A.numberRange(r.alpha, 0, 1);
		}
		e.is = n;
	})(Yi || (Yi = {}));
	var Io;
	(function(e) {
		function t(i, r) {
			return {
				range: i,
				color: r
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && Y.is(r.range) && Yi.is(r.color);
		}
		e.is = n;
	})(Io || (Io = {}));
	var zo;
	(function(e) {
		function t(i, r, s) {
			return {
				label: i,
				textEdit: r,
				additionalTextEdits: s
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && A.string(r.label) && (A.undefined(r.textEdit) || ue.is(r)) && (A.undefined(r.additionalTextEdits) || A.typedArray(r.additionalTextEdits, ue.is));
		}
		e.is = n;
	})(zo || (zo = {}));
	var zn;
	(function(e) {
		e.Comment = "comment", e.Imports = "imports", e.Region = "region";
	})(zn || (zn = {}));
	var Do;
	(function(e) {
		function t(i, r, s, a, o, l) {
			const c = {
				startLine: i,
				endLine: r
			};
			return A.defined(s) && (c.startCharacter = s), A.defined(a) && (c.endCharacter = a), A.defined(o) && (c.kind = o), A.defined(l) && (c.collapsedText = l), c;
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && A.uinteger(r.startLine) && A.uinteger(r.startLine) && (A.undefined(r.startCharacter) || A.uinteger(r.startCharacter)) && (A.undefined(r.endCharacter) || A.uinteger(r.endCharacter)) && (A.undefined(r.kind) || A.string(r.kind));
		}
		e.is = n;
	})(Do || (Do = {}));
	var Qi;
	(function(e) {
		function t(i, r) {
			return {
				location: i,
				message: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && In.is(r.location) && A.string(r.message);
		}
		e.is = n;
	})(Qi || (Qi = {}));
	var Ho;
	(function(e) {
		e.Error = 1, e.Warning = 2, e.Information = 3, e.Hint = 4;
	})(Ho || (Ho = {}));
	var Uo;
	(function(e) {
		e.Unnecessary = 1, e.Deprecated = 2;
	})(Uo || (Uo = {}));
	var Po;
	(function(e) {
		function t(n) {
			const i = n;
			return A.objectLiteral(i) && A.string(i.href);
		}
		e.is = t;
	})(Po || (Po = {}));
	var Dn;
	(function(e) {
		function t(i, r, s, a, o, l) {
			let c = {
				range: i,
				message: r
			};
			return A.defined(s) && (c.severity = s), A.defined(a) && (c.code = a), A.defined(o) && (c.source = o), A.defined(l) && (c.relatedInformation = l), c;
		}
		e.create = t;
		function n(i) {
			var r;
			let s = i;
			return A.defined(s) && Y.is(s.range) && A.string(s.message) && (A.number(s.severity) || A.undefined(s.severity)) && (A.integer(s.code) || A.string(s.code) || A.undefined(s.code)) && (A.undefined(s.codeDescription) || A.string((r = s.codeDescription) === null || r === void 0 ? void 0 : r.href)) && (A.string(s.source) || A.undefined(s.source)) && (A.undefined(s.relatedInformation) || A.typedArray(s.relatedInformation, Qi.is));
		}
		e.is = n;
	})(Dn || (Dn = {}));
	var Et;
	(function(e) {
		function t(i, r, ...s) {
			let a = {
				title: i,
				command: r
			};
			return A.defined(s) && s.length > 0 && (a.arguments = s), a;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.string(r.title) && A.string(r.command);
		}
		e.is = n;
	})(Et || (Et = {}));
	var ue;
	(function(e) {
		function t(s, a) {
			return {
				range: s,
				newText: a
			};
		}
		e.replace = t;
		function n(s, a) {
			return {
				range: {
					start: s,
					end: s
				},
				newText: a
			};
		}
		e.insert = n;
		function i(s) {
			return {
				range: s,
				newText: ""
			};
		}
		e.del = i;
		function r(s) {
			const a = s;
			return A.objectLiteral(a) && A.string(a.newText) && Y.is(a.range);
		}
		e.is = r;
	})(ue || (ue = {}));
	var Zi;
	(function(e) {
		function t(i, r, s) {
			const a = { label: i };
			return r !== void 0 && (a.needsConfirmation = r), s !== void 0 && (a.description = s), a;
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && A.string(r.label) && (A.boolean(r.needsConfirmation) || r.needsConfirmation === void 0) && (A.string(r.description) || r.description === void 0);
		}
		e.is = n;
	})(Zi || (Zi = {}));
	var Nt;
	(function(e) {
		function t(n) {
			const i = n;
			return A.string(i);
		}
		e.is = t;
	})(Nt || (Nt = {}));
	var Wo;
	(function(e) {
		function t(s, a, o) {
			return {
				range: s,
				newText: a,
				annotationId: o
			};
		}
		e.replace = t;
		function n(s, a, o) {
			return {
				range: {
					start: s,
					end: s
				},
				newText: a,
				annotationId: o
			};
		}
		e.insert = n;
		function i(s, a) {
			return {
				range: s,
				newText: "",
				annotationId: a
			};
		}
		e.del = i;
		function r(s) {
			const a = s;
			return ue.is(a) && (Zi.is(a.annotationId) || Nt.is(a.annotationId));
		}
		e.is = r;
	})(Wo || (Wo = {}));
	var Ki;
	(function(e) {
		function t(i, r) {
			return {
				textDocument: i,
				edits: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && rr.is(r.textDocument) && Array.isArray(r.edits);
		}
		e.is = n;
	})(Ki || (Ki = {}));
	var er;
	(function(e) {
		function t(i, r, s) {
			let a = {
				kind: "create",
				uri: i
			};
			return r !== void 0 && (r.overwrite !== void 0 || r.ignoreIfExists !== void 0) && (a.options = r), s !== void 0 && (a.annotationId = s), a;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return r && r.kind === "create" && A.string(r.uri) && (r.options === void 0 || (r.options.overwrite === void 0 || A.boolean(r.options.overwrite)) && (r.options.ignoreIfExists === void 0 || A.boolean(r.options.ignoreIfExists))) && (r.annotationId === void 0 || Nt.is(r.annotationId));
		}
		e.is = n;
	})(er || (er = {}));
	var tr;
	(function(e) {
		function t(i, r, s, a) {
			let o = {
				kind: "rename",
				oldUri: i,
				newUri: r
			};
			return s !== void 0 && (s.overwrite !== void 0 || s.ignoreIfExists !== void 0) && (o.options = s), a !== void 0 && (o.annotationId = a), o;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return r && r.kind === "rename" && A.string(r.oldUri) && A.string(r.newUri) && (r.options === void 0 || (r.options.overwrite === void 0 || A.boolean(r.options.overwrite)) && (r.options.ignoreIfExists === void 0 || A.boolean(r.options.ignoreIfExists))) && (r.annotationId === void 0 || Nt.is(r.annotationId));
		}
		e.is = n;
	})(tr || (tr = {}));
	var nr;
	(function(e) {
		function t(i, r, s) {
			let a = {
				kind: "delete",
				uri: i
			};
			return r !== void 0 && (r.recursive !== void 0 || r.ignoreIfNotExists !== void 0) && (a.options = r), s !== void 0 && (a.annotationId = s), a;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return r && r.kind === "delete" && A.string(r.uri) && (r.options === void 0 || (r.options.recursive === void 0 || A.boolean(r.options.recursive)) && (r.options.ignoreIfNotExists === void 0 || A.boolean(r.options.ignoreIfNotExists))) && (r.annotationId === void 0 || Nt.is(r.annotationId));
		}
		e.is = n;
	})(nr || (nr = {}));
	var ir;
	(function(e) {
		function t(n) {
			let i = n;
			return i && (i.changes !== void 0 || i.documentChanges !== void 0) && (i.documentChanges === void 0 || i.documentChanges.every((r) => A.string(r.kind) ? er.is(r) || tr.is(r) || nr.is(r) : Ki.is(r)));
		}
		e.is = t;
	})(ir || (ir = {}));
	var qo;
	(function(e) {
		function t(i) {
			return { uri: i };
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.string(r.uri);
		}
		e.is = n;
	})(qo || (qo = {}));
	var Oo;
	(function(e) {
		function t(i, r) {
			return {
				uri: i,
				version: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.string(r.uri) && A.integer(r.version);
		}
		e.is = n;
	})(Oo || (Oo = {}));
	var rr;
	(function(e) {
		function t(i, r) {
			return {
				uri: i,
				version: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.string(r.uri) && (r.version === null || A.integer(r.version));
		}
		e.is = n;
	})(rr || (rr = {}));
	var Fo;
	(function(e) {
		function t(i, r, s, a) {
			return {
				uri: i,
				languageId: r,
				version: s,
				text: a
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.string(r.uri) && A.string(r.languageId) && A.integer(r.version) && A.string(r.text);
		}
		e.is = n;
	})(Fo || (Fo = {}));
	var qe;
	(function(e) {
		e.PlainText = "plaintext", e.Markdown = "markdown";
		function t(n) {
			const i = n;
			return i === e.PlainText || i === e.Markdown;
		}
		e.is = t;
	})(qe || (qe = {}));
	var en;
	(function(e) {
		function t(n) {
			const i = n;
			return A.objectLiteral(n) && qe.is(i.kind) && A.string(i.value);
		}
		e.is = t;
	})(en || (en = {}));
	var we;
	(function(e) {
		e.Text = 1, e.Method = 2, e.Function = 3, e.Constructor = 4, e.Field = 5, e.Variable = 6, e.Class = 7, e.Interface = 8, e.Module = 9, e.Property = 10, e.Unit = 11, e.Value = 12, e.Enum = 13, e.Keyword = 14, e.Snippet = 15, e.Color = 16, e.File = 17, e.Reference = 18, e.Folder = 19, e.EnumMember = 20, e.Constant = 21, e.Struct = 22, e.Event = 23, e.Operator = 24, e.TypeParameter = 25;
	})(we || (we = {}));
	var Ee;
	(function(e) {
		e.PlainText = 1, e.Snippet = 2;
	})(Ee || (Ee = {}));
	var Bo;
	(function(e) {
		e.Deprecated = 1;
	})(Bo || (Bo = {}));
	var Vo;
	(function(e) {
		function t(i, r, s) {
			return {
				newText: i,
				insert: r,
				replace: s
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return r && A.string(r.newText) && Y.is(r.insert) && Y.is(r.replace);
		}
		e.is = n;
	})(Vo || (Vo = {}));
	var $o;
	(function(e) {
		e.asIs = 1, e.adjustIndentation = 2;
	})($o || ($o = {}));
	var jo;
	(function(e) {
		function t(n) {
			const i = n;
			return i && (A.string(i.detail) || i.detail === void 0) && (A.string(i.description) || i.description === void 0);
		}
		e.is = t;
	})(jo || (jo = {}));
	var Go;
	(function(e) {
		function t(n) {
			return { label: n };
		}
		e.create = t;
	})(Go || (Go = {}));
	var Xo;
	(function(e) {
		function t(n, i) {
			return {
				items: n || [],
				isIncomplete: !!i
			};
		}
		e.create = t;
	})(Xo || (Xo = {}));
	var Hn;
	(function(e) {
		function t(i) {
			return i.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
		}
		e.fromPlainText = t;
		function n(i) {
			const r = i;
			return A.string(r) || A.objectLiteral(r) && A.string(r.language) && A.string(r.value);
		}
		e.is = n;
	})(Hn || (Hn = {}));
	var Jo;
	(function(e) {
		function t(n) {
			let i = n;
			return !!i && A.objectLiteral(i) && (en.is(i.contents) || Hn.is(i.contents) || A.typedArray(i.contents, Hn.is)) && (n.range === void 0 || Y.is(n.range));
		}
		e.is = t;
	})(Jo || (Jo = {}));
	var Yo;
	(function(e) {
		function t(n, i) {
			return i ? {
				label: n,
				documentation: i
			} : { label: n };
		}
		e.create = t;
	})(Yo || (Yo = {}));
	var Qo;
	(function(e) {
		function t(n, i, ...r) {
			let s = { label: n };
			return A.defined(i) && (s.documentation = i), A.defined(r) ? s.parameters = r : s.parameters = [], s;
		}
		e.create = t;
	})(Qo || (Qo = {}));
	var Un;
	(function(e) {
		e.Text = 1, e.Read = 2, e.Write = 3;
	})(Un || (Un = {}));
	var Zo;
	(function(e) {
		function t(n, i) {
			let r = { range: n };
			return A.number(i) && (r.kind = i), r;
		}
		e.create = t;
	})(Zo || (Zo = {}));
	var sr;
	(function(e) {
		e.File = 1, e.Module = 2, e.Namespace = 3, e.Package = 4, e.Class = 5, e.Method = 6, e.Property = 7, e.Field = 8, e.Constructor = 9, e.Enum = 10, e.Interface = 11, e.Function = 12, e.Variable = 13, e.Constant = 14, e.String = 15, e.Number = 16, e.Boolean = 17, e.Array = 18, e.Object = 19, e.Key = 20, e.Null = 21, e.EnumMember = 22, e.Struct = 23, e.Event = 24, e.Operator = 25, e.TypeParameter = 26;
	})(sr || (sr = {}));
	var Ko;
	(function(e) {
		e.Deprecated = 1;
	})(Ko || (Ko = {}));
	var ar;
	(function(e) {
		function t(n, i, r, s, a) {
			let o = {
				name: n,
				kind: i,
				location: {
					uri: s,
					range: r
				}
			};
			return a && (o.containerName = a), o;
		}
		e.create = t;
	})(ar || (ar = {}));
	var el;
	(function(e) {
		function t(n, i, r, s) {
			return s !== void 0 ? {
				name: n,
				kind: i,
				location: {
					uri: r,
					range: s
				}
			} : {
				name: n,
				kind: i,
				location: { uri: r }
			};
		}
		e.create = t;
	})(el || (el = {}));
	var or;
	(function(e) {
		function t(i, r, s, a, o, l) {
			let c = {
				name: i,
				detail: r,
				kind: s,
				range: a,
				selectionRange: o
			};
			return l !== void 0 && (c.children = l), c;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return r && A.string(r.name) && A.number(r.kind) && Y.is(r.range) && Y.is(r.selectionRange) && (r.detail === void 0 || A.string(r.detail)) && (r.deprecated === void 0 || A.boolean(r.deprecated)) && (r.children === void 0 || Array.isArray(r.children)) && (r.tags === void 0 || Array.isArray(r.tags));
		}
		e.is = n;
	})(or || (or = {}));
	var tl;
	(function(e) {
		e.Empty = "", e.QuickFix = "quickfix", e.Refactor = "refactor", e.RefactorExtract = "refactor.extract", e.RefactorInline = "refactor.inline", e.RefactorRewrite = "refactor.rewrite", e.Source = "source", e.SourceOrganizeImports = "source.organizeImports", e.SourceFixAll = "source.fixAll";
	})(tl || (tl = {}));
	var Pn;
	(function(e) {
		e.Invoked = 1, e.Automatic = 2;
	})(Pn || (Pn = {}));
	var nl;
	(function(e) {
		function t(i, r, s) {
			let a = { diagnostics: i };
			return r != null && (a.only = r), s != null && (a.triggerKind = s), a;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.typedArray(r.diagnostics, Dn.is) && (r.only === void 0 || A.typedArray(r.only, A.string)) && (r.triggerKind === void 0 || r.triggerKind === Pn.Invoked || r.triggerKind === Pn.Automatic);
		}
		e.is = n;
	})(nl || (nl = {}));
	var il;
	(function(e) {
		function t(i, r, s) {
			let a = { title: i }, o = !0;
			return typeof r == "string" ? (o = !1, a.kind = r) : Et.is(r) ? a.command = r : a.edit = r, o && s !== void 0 && (a.kind = s), a;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return r && A.string(r.title) && (r.diagnostics === void 0 || A.typedArray(r.diagnostics, Dn.is)) && (r.kind === void 0 || A.string(r.kind)) && (r.edit !== void 0 || r.command !== void 0) && (r.command === void 0 || Et.is(r.command)) && (r.isPreferred === void 0 || A.boolean(r.isPreferred)) && (r.edit === void 0 || ir.is(r.edit));
		}
		e.is = n;
	})(il || (il = {}));
	var rl;
	(function(e) {
		function t(i, r) {
			let s = { range: i };
			return A.defined(r) && (s.data = r), s;
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && Y.is(r.range) && (A.undefined(r.command) || Et.is(r.command));
		}
		e.is = n;
	})(rl || (rl = {}));
	var sl;
	(function(e) {
		function t(i, r) {
			return {
				tabSize: i,
				insertSpaces: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && A.uinteger(r.tabSize) && A.boolean(r.insertSpaces);
		}
		e.is = n;
	})(sl || (sl = {}));
	var al;
	(function(e) {
		function t(i, r, s) {
			return {
				range: i,
				target: r,
				data: s
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.defined(r) && Y.is(r.range) && (A.undefined(r.target) || A.string(r.target));
		}
		e.is = n;
	})(al || (al = {}));
	var Wn;
	(function(e) {
		function t(i, r) {
			return {
				range: i,
				parent: r
			};
		}
		e.create = t;
		function n(i) {
			let r = i;
			return A.objectLiteral(r) && Y.is(r.range) && (r.parent === void 0 || e.is(r.parent));
		}
		e.is = n;
	})(Wn || (Wn = {}));
	var ol;
	(function(e) {
		e.namespace = "namespace", e.type = "type", e.class = "class", e.enum = "enum", e.interface = "interface", e.struct = "struct", e.typeParameter = "typeParameter", e.parameter = "parameter", e.variable = "variable", e.property = "property", e.enumMember = "enumMember", e.event = "event", e.function = "function", e.method = "method", e.macro = "macro", e.keyword = "keyword", e.modifier = "modifier", e.comment = "comment", e.string = "string", e.number = "number", e.regexp = "regexp", e.operator = "operator", e.decorator = "decorator";
	})(ol || (ol = {}));
	var ll;
	(function(e) {
		e.declaration = "declaration", e.definition = "definition", e.readonly = "readonly", e.static = "static", e.deprecated = "deprecated", e.abstract = "abstract", e.async = "async", e.modification = "modification", e.documentation = "documentation", e.defaultLibrary = "defaultLibrary";
	})(ll || (ll = {}));
	var cl;
	(function(e) {
		function t(n) {
			const i = n;
			return A.objectLiteral(i) && (i.resultId === void 0 || typeof i.resultId == "string") && Array.isArray(i.data) && (i.data.length === 0 || typeof i.data[0] == "number");
		}
		e.is = t;
	})(cl || (cl = {}));
	var hl;
	(function(e) {
		function t(i, r) {
			return {
				range: i,
				text: r
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return r != null && Y.is(r.range) && A.string(r.text);
		}
		e.is = n;
	})(hl || (hl = {}));
	var ul;
	(function(e) {
		function t(i, r, s) {
			return {
				range: i,
				variableName: r,
				caseSensitiveLookup: s
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return r != null && Y.is(r.range) && A.boolean(r.caseSensitiveLookup) && (A.string(r.variableName) || r.variableName === void 0);
		}
		e.is = n;
	})(ul || (ul = {}));
	var dl;
	(function(e) {
		function t(i, r) {
			return {
				range: i,
				expression: r
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return r != null && Y.is(r.range) && (A.string(r.expression) || r.expression === void 0);
		}
		e.is = n;
	})(dl || (dl = {}));
	var ml;
	(function(e) {
		function t(i, r) {
			return {
				frameId: i,
				stoppedLocation: r
			};
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.defined(r) && Y.is(i.stoppedLocation);
		}
		e.is = n;
	})(ml || (ml = {}));
	var lr;
	(function(e) {
		e.Type = 1, e.Parameter = 2;
		function t(n) {
			return n === 1 || n === 2;
		}
		e.is = t;
	})(lr || (lr = {}));
	var cr;
	(function(e) {
		function t(i) {
			return { value: i };
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && (r.tooltip === void 0 || A.string(r.tooltip) || en.is(r.tooltip)) && (r.location === void 0 || In.is(r.location)) && (r.command === void 0 || Et.is(r.command));
		}
		e.is = n;
	})(cr || (cr = {}));
	var fl;
	(function(e) {
		function t(i, r, s) {
			const a = {
				position: i,
				label: r
			};
			return s !== void 0 && (a.kind = s), a;
		}
		e.create = t;
		function n(i) {
			const r = i;
			return A.objectLiteral(r) && ce.is(r.position) && (A.string(r.label) || A.typedArray(r.label, cr.is)) && (r.kind === void 0 || lr.is(r.kind)) && r.textEdits === void 0 || A.typedArray(r.textEdits, ue.is) && (r.tooltip === void 0 || A.string(r.tooltip) || en.is(r.tooltip)) && (r.paddingLeft === void 0 || A.boolean(r.paddingLeft)) && (r.paddingRight === void 0 || A.boolean(r.paddingRight));
		}
		e.is = n;
	})(fl || (fl = {}));
	var pl;
	(function(e) {
		function t(n) {
			return {
				kind: "snippet",
				value: n
			};
		}
		e.createSnippet = t;
	})(pl || (pl = {}));
	var gl;
	(function(e) {
		function t(n, i, r, s) {
			return {
				insertText: n,
				filterText: i,
				range: r,
				command: s
			};
		}
		e.create = t;
	})(gl || (gl = {}));
	var bl;
	(function(e) {
		function t(n) {
			return { items: n };
		}
		e.create = t;
	})(bl || (bl = {}));
	var wl;
	(function(e) {
		e.Invoked = 0, e.Automatic = 1;
	})(wl || (wl = {}));
	var vl;
	(function(e) {
		function t(n, i) {
			return {
				range: n,
				text: i
			};
		}
		e.create = t;
	})(vl || (vl = {}));
	var _l;
	(function(e) {
		function t(n, i) {
			return {
				triggerKind: n,
				selectedCompletionInfo: i
			};
		}
		e.create = t;
	})(_l || (_l = {}));
	var yl;
	(function(e) {
		function t(n) {
			const i = n;
			return A.objectLiteral(i) && Ji.is(i.uri) && A.string(i.name);
		}
		e.is = t;
	})(yl || (yl = {}));
	var Tl;
	(function(e) {
		function t(s, a, o, l) {
			return new rm(s, a, o, l);
		}
		e.create = t;
		function n(s) {
			let a = s;
			return !!(A.defined(a) && A.string(a.uri) && (A.undefined(a.languageId) || A.string(a.languageId)) && A.uinteger(a.lineCount) && A.func(a.getText) && A.func(a.positionAt) && A.func(a.offsetAt));
		}
		e.is = n;
		function i(s, a) {
			let o = s.getText(), l = r(a, (u, d) => {
				let m = u.range.start.line - d.range.start.line;
				return m === 0 ? u.range.start.character - d.range.start.character : m;
			}), c = o.length;
			for (let u = l.length - 1; u >= 0; u--) {
				let d = l[u], m = s.offsetAt(d.range.start), f = s.offsetAt(d.range.end);
				if (f <= c) o = o.substring(0, m) + d.newText + o.substring(f, o.length);
				else throw new Error("Overlapping edit");
				c = m;
			}
			return o;
		}
		e.applyEdits = i;
		function r(s, a) {
			if (s.length <= 1) return s;
			const o = s.length / 2 | 0, l = s.slice(0, o), c = s.slice(o);
			r(l, a), r(c, a);
			let u = 0, d = 0, m = 0;
			for (; u < l.length && d < c.length;) a(l[u], c[d]) <= 0 ? s[m++] = l[u++] : s[m++] = c[d++];
			for (; u < l.length;) s[m++] = l[u++];
			for (; d < c.length;) s[m++] = c[d++];
			return s;
		}
	})(Tl || (Tl = {}));
	var rm = class {
		constructor(e, t, n, i) {
			this._uri = e, this._languageId = t, this._version = n, this._content = i, this._lineOffsets = void 0;
		}
		get uri() {
			return this._uri;
		}
		get languageId() {
			return this._languageId;
		}
		get version() {
			return this._version;
		}
		getText(e) {
			if (e) {
				let t = this.offsetAt(e.start), n = this.offsetAt(e.end);
				return this._content.substring(t, n);
			}
			return this._content;
		}
		update(e, t) {
			this._content = e.text, this._version = t, this._lineOffsets = void 0;
		}
		getLineOffsets() {
			if (this._lineOffsets === void 0) {
				let e = [], t = this._content, n = !0;
				for (let i = 0; i < t.length; i++) {
					n && (e.push(i), n = !1);
					let r = t.charAt(i);
					n = r === "\r" || r === `
`, r === "\r" && i + 1 < t.length && t.charAt(i + 1) === `
` && i++;
				}
				n && t.length > 0 && e.push(t.length), this._lineOffsets = e;
			}
			return this._lineOffsets;
		}
		positionAt(e) {
			e = Math.max(Math.min(e, this._content.length), 0);
			let t = this.getLineOffsets(), n = 0, i = t.length;
			if (i === 0) return ce.create(0, e);
			for (; n < i;) {
				let s = Math.floor((n + i) / 2);
				t[s] > e ? i = s : n = s + 1;
			}
			let r = n - 1;
			return ce.create(r, e - t[r]);
		}
		offsetAt(e) {
			let t = this.getLineOffsets();
			if (e.line >= t.length) return this._content.length;
			if (e.line < 0) return 0;
			let n = t[e.line], i = e.line + 1 < t.length ? t[e.line + 1] : this._content.length;
			return Math.max(Math.min(n + e.character, i), n);
		}
		get lineCount() {
			return this.getLineOffsets().length;
		}
	}, A;
	(function(e) {
		const t = Object.prototype.toString;
		function n(f) {
			return typeof f < "u";
		}
		e.defined = n;
		function i(f) {
			return typeof f > "u";
		}
		e.undefined = i;
		function r(f) {
			return f === !0 || f === !1;
		}
		e.boolean = r;
		function s(f) {
			return t.call(f) === "[object String]";
		}
		e.string = s;
		function a(f) {
			return t.call(f) === "[object Number]";
		}
		e.number = a;
		function o(f, p, b) {
			return t.call(f) === "[object Number]" && p <= f && f <= b;
		}
		e.numberRange = o;
		function l(f) {
			return t.call(f) === "[object Number]" && -0x80000000 <= f && f <= 0x7fffffff;
		}
		e.integer = l;
		function c(f) {
			return t.call(f) === "[object Number]" && 0 <= f && f <= 0x7fffffff;
		}
		e.uinteger = c;
		function u(f) {
			return t.call(f) === "[object Function]";
		}
		e.func = u;
		function d(f) {
			return f !== null && typeof f == "object";
		}
		e.objectLiteral = d;
		function m(f, p) {
			return Array.isArray(f) && f.every(p);
		}
		e.typedArray = m;
	})(A || (A = {}));
	var Sl = class xr {
		constructor(t, n, i, r) {
			this._uri = t, this._languageId = n, this._version = i, this._content = r, this._lineOffsets = void 0;
		}
		get uri() {
			return this._uri;
		}
		get languageId() {
			return this._languageId;
		}
		get version() {
			return this._version;
		}
		getText(t) {
			if (t) {
				const n = this.offsetAt(t.start), i = this.offsetAt(t.end);
				return this._content.substring(n, i);
			}
			return this._content;
		}
		update(t, n) {
			for (let i of t) if (xr.isIncremental(i)) {
				const r = Ll(i.range), s = this.offsetAt(r.start), a = this.offsetAt(r.end);
				this._content = this._content.substring(0, s) + i.text + this._content.substring(a, this._content.length);
				const o = Math.max(r.start.line, 0), l = Math.max(r.end.line, 0);
				let c = this._lineOffsets;
				const u = kl(i.text, !1, s);
				if (l - o === u.length) for (let m = 0, f = u.length; m < f; m++) c[m + o + 1] = u[m];
				else u.length < 1e4 ? c.splice(o + 1, l - o, ...u) : this._lineOffsets = c = c.slice(0, o + 1).concat(u, c.slice(l + 1));
				const d = i.text.length - (a - s);
				if (d !== 0) for (let m = o + 1 + u.length, f = c.length; m < f; m++) c[m] = c[m] + d;
			} else if (xr.isFull(i)) this._content = i.text, this._lineOffsets = void 0;
			else throw new Error("Unknown change event received");
			this._version = n;
		}
		getLineOffsets() {
			return this._lineOffsets === void 0 && (this._lineOffsets = kl(this._content, !0)), this._lineOffsets;
		}
		positionAt(t) {
			t = Math.max(Math.min(t, this._content.length), 0);
			let n = this.getLineOffsets(), i = 0, r = n.length;
			if (r === 0) return {
				line: 0,
				character: t
			};
			for (; i < r;) {
				let a = Math.floor((i + r) / 2);
				n[a] > t ? r = a : i = a + 1;
			}
			let s = i - 1;
			return {
				line: s,
				character: t - n[s]
			};
		}
		offsetAt(t) {
			let n = this.getLineOffsets();
			if (t.line >= n.length) return this._content.length;
			if (t.line < 0) return 0;
			let i = n[t.line], r = t.line + 1 < n.length ? n[t.line + 1] : this._content.length;
			return Math.max(Math.min(i + t.character, r), i);
		}
		get lineCount() {
			return this.getLineOffsets().length;
		}
		static isIncremental(t) {
			let n = t;
			return n != null && typeof n.text == "string" && n.range !== void 0 && (n.rangeLength === void 0 || typeof n.rangeLength == "number");
		}
		static isFull(t) {
			let n = t;
			return n != null && typeof n.text == "string" && n.range === void 0 && n.rangeLength === void 0;
		}
	}, hr;
	(function(e) {
		function t(r, s, a, o) {
			return new Sl(r, s, a, o);
		}
		e.create = t;
		function n(r, s, a) {
			if (r instanceof Sl) return r.update(s, a), r;
			throw new Error("TextDocument.update: document must be created by TextDocument.create");
		}
		e.update = n;
		function i(r, s) {
			let a = r.getText(), o = ur(s.map(sm), (u, d) => {
				let m = u.range.start.line - d.range.start.line;
				return m === 0 ? u.range.start.character - d.range.start.character : m;
			}), l = 0;
			const c = [];
			for (const u of o) {
				let d = r.offsetAt(u.range.start);
				if (d < l) throw new Error("Overlapping edit");
				d > l && c.push(a.substring(l, d)), u.newText.length && c.push(u.newText), l = r.offsetAt(u.range.end);
			}
			return c.push(a.substr(l)), c.join("");
		}
		e.applyEdits = i;
	})(hr || (hr = {}));
	function ur(e, t) {
		if (e.length <= 1) return e;
		const n = e.length / 2 | 0, i = e.slice(0, n), r = e.slice(n);
		ur(i, t), ur(r, t);
		let s = 0, a = 0, o = 0;
		for (; s < i.length && a < r.length;) t(i[s], r[a]) <= 0 ? e[o++] = i[s++] : e[o++] = r[a++];
		for (; s < i.length;) e[o++] = i[s++];
		for (; a < r.length;) e[o++] = r[a++];
		return e;
	}
	function kl(e, t, n = 0) {
		const i = t ? [n] : [];
		for (let r = 0; r < e.length; r++) {
			let s = e.charCodeAt(r);
			(s === 13 || s === 10) && (s === 13 && r + 1 < e.length && e.charCodeAt(r + 1) === 10 && r++, i.push(n + r + 1));
		}
		return i;
	}
	function Ll(e) {
		const t = e.start, n = e.end;
		return t.line > n.line || t.line === n.line && t.character > n.character ? {
			start: n,
			end: t
		} : e;
	}
	function sm(e) {
		const t = Ll(e.range);
		return t !== e.range ? {
			newText: e.newText,
			range: t
		} : e;
	}
	var U;
	(function(e) {
		e[e.StartCommentTag = 0] = "StartCommentTag", e[e.Comment = 1] = "Comment", e[e.EndCommentTag = 2] = "EndCommentTag", e[e.StartTagOpen = 3] = "StartTagOpen", e[e.StartTagClose = 4] = "StartTagClose", e[e.StartTagSelfClose = 5] = "StartTagSelfClose", e[e.StartTag = 6] = "StartTag", e[e.EndTagOpen = 7] = "EndTagOpen", e[e.EndTagClose = 8] = "EndTagClose", e[e.EndTag = 9] = "EndTag", e[e.DelimiterAssign = 10] = "DelimiterAssign", e[e.AttributeName = 11] = "AttributeName", e[e.AttributeValue = 12] = "AttributeValue", e[e.StartDoctypeTag = 13] = "StartDoctypeTag", e[e.Doctype = 14] = "Doctype", e[e.EndDoctypeTag = 15] = "EndDoctypeTag", e[e.Content = 16] = "Content", e[e.Whitespace = 17] = "Whitespace", e[e.Unknown = 18] = "Unknown", e[e.Script = 19] = "Script", e[e.Styles = 20] = "Styles", e[e.EOS = 21] = "EOS";
	})(U || (U = {}));
	var $;
	(function(e) {
		e[e.WithinContent = 0] = "WithinContent", e[e.AfterOpeningStartTag = 1] = "AfterOpeningStartTag", e[e.AfterOpeningEndTag = 2] = "AfterOpeningEndTag", e[e.WithinDoctype = 3] = "WithinDoctype", e[e.WithinTag = 4] = "WithinTag", e[e.WithinEndTag = 5] = "WithinEndTag", e[e.WithinComment = 6] = "WithinComment", e[e.WithinScriptContent = 7] = "WithinScriptContent", e[e.WithinStyleContent = 8] = "WithinStyleContent", e[e.AfterAttributeName = 9] = "AfterAttributeName", e[e.BeforeAttributeValue = 10] = "BeforeAttributeValue";
	})($ || ($ = {}));
	var xl;
	(function(e) {
		e.LATEST = { textDocument: {
			completion: { completionItem: { documentationFormat: [qe.Markdown, qe.PlainText] } },
			hover: { contentFormat: [qe.Markdown, qe.PlainText] }
		} };
	})(xl || (xl = {}));
	var dr;
	(function(e) {
		e[e.Unknown = 0] = "Unknown", e[e.File = 1] = "File", e[e.Directory = 2] = "Directory", e[e.SymbolicLink = 64] = "SymbolicLink";
	})(dr || (dr = {}));
	var am = class {
		constructor(e, t) {
			this.source = e, this.len = e.length, this.position = t;
		}
		eos() {
			return this.len <= this.position;
		}
		getSource() {
			return this.source;
		}
		pos() {
			return this.position;
		}
		goBackTo(e) {
			this.position = e;
		}
		goBack(e) {
			this.position -= e;
		}
		advance(e) {
			this.position += e;
		}
		goToEnd() {
			this.position = this.source.length;
		}
		nextChar() {
			return this.source.charCodeAt(this.position++) || 0;
		}
		peekChar(e = 0) {
			return this.source.charCodeAt(this.position + e) || 0;
		}
		advanceIfChar(e) {
			return e === this.source.charCodeAt(this.position) ? (this.position++, !0) : !1;
		}
		advanceIfChars(e) {
			let t;
			if (this.position + e.length > this.source.length) return !1;
			for (t = 0; t < e.length; t++) if (this.source.charCodeAt(this.position + t) !== e[t]) return !1;
			return this.advance(t), !0;
		}
		advanceIfRegExp(e) {
			const t = this.source.substr(this.position).match(e);
			return t ? (this.position = this.position + t.index + t[0].length, t[0]) : "";
		}
		advanceUntilRegExp(e) {
			const t = this.source.substr(this.position).match(e);
			return t ? (this.position = this.position + t.index, t[0]) : (this.goToEnd(), "");
		}
		advanceUntilChar(e) {
			for (; this.position < this.source.length;) {
				if (this.source.charCodeAt(this.position) === e) return !0;
				this.advance(1);
			}
			return !1;
		}
		advanceUntilChars(e) {
			for (; this.position + e.length <= this.source.length;) {
				let t = 0;
				for (; t < e.length && this.source.charCodeAt(this.position + t) === e[t]; t++);
				if (t === e.length) return !0;
				this.advance(1);
			}
			return this.goToEnd(), !1;
		}
		skipWhitespace() {
			return this.advanceWhileChar((e) => e === mm || e === fm || e === hm || e === dm || e === um) > 0;
		}
		advanceWhileChar(e) {
			const t = this.position;
			for (; this.position < this.len && e(this.source.charCodeAt(this.position));) this.position++;
			return this.position - t;
		}
	};
	const Rl = 33, Mt = 45, qn = 60, Ie = 62, mr = 47, om = 61, lm = 34, cm = 39, hm = 10, um = 13, dm = 12, mm = 32, fm = 9, pm = {
		"text/x-handlebars-template": !0,
		"text/html": !0
	};
	function ye(e, t = 0, n = $.WithinContent, i = !1) {
		const r = new am(e, t);
		let s = n, a = 0, o = U.Unknown, l, c, u, d, m;
		function f() {
			return r.advanceIfRegExp(/^[_:\w][_:\w-.\d]*/).toLowerCase();
		}
		function p() {
			return r.advanceIfRegExp(/^[^\s"'></=\x00-\x0F\x7F\x80-\x9F]*/).toLowerCase();
		}
		function b(T, L, z) {
			return o = L, a = T, l = z, L;
		}
		function y() {
			const T = r.pos(), L = s, z = _();
			return z !== U.EOS && T === r.pos() && !(i && (z === U.StartTagClose || z === U.EndTagClose)) ? (console.warn("Scanner.scan has not advanced at offset " + T + ", state before: " + L + " after: " + s), r.advance(1), b(T, U.Unknown)) : z;
		}
		function _() {
			const T = r.pos();
			if (r.eos()) return b(T, U.EOS);
			let L;
			switch (s) {
				case $.WithinComment: return r.advanceIfChars([
					Mt,
					Mt,
					Ie
				]) ? (s = $.WithinContent, b(T, U.EndCommentTag)) : (r.advanceUntilChars([
					Mt,
					Mt,
					Ie
				]), b(T, U.Comment));
				case $.WithinDoctype: return r.advanceIfChar(Ie) ? (s = $.WithinContent, b(T, U.EndDoctypeTag)) : (r.advanceUntilChar(Ie), b(T, U.Doctype));
				case $.WithinContent:
					if (r.advanceIfChar(qn)) {
						if (!r.eos() && r.peekChar() === Rl) {
							if (r.advanceIfChars([
								Rl,
								Mt,
								Mt
							])) return s = $.WithinComment, b(T, U.StartCommentTag);
							if (r.advanceIfRegExp(/^!doctype/i)) return s = $.WithinDoctype, b(T, U.StartDoctypeTag);
						}
						return r.advanceIfChar(mr) ? (s = $.AfterOpeningEndTag, b(T, U.EndTagOpen)) : (s = $.AfterOpeningStartTag, b(T, U.StartTagOpen));
					}
					return r.advanceUntilChar(qn), b(T, U.Content);
				case $.AfterOpeningEndTag: return f().length > 0 ? (s = $.WithinEndTag, b(T, U.EndTag)) : r.skipWhitespace() ? b(T, U.Whitespace, Ae("Tag name must directly follow the open bracket.")) : (s = $.WithinEndTag, r.advanceUntilChar(Ie), T < r.pos() ? b(T, U.Unknown, Ae("End tag name expected.")) : _());
				case $.WithinEndTag:
					if (r.skipWhitespace()) return b(T, U.Whitespace);
					if (r.advanceIfChar(Ie)) return s = $.WithinContent, b(T, U.EndTagClose);
					if (i && r.peekChar() === qn) return s = $.WithinContent, b(T, U.EndTagClose, Ae("Closing bracket missing."));
					L = Ae("Closing bracket expected.");
					break;
				case $.AfterOpeningStartTag: return u = f(), m = void 0, d = void 0, u.length > 0 ? (c = !1, s = $.WithinTag, b(T, U.StartTag)) : r.skipWhitespace() ? b(T, U.Whitespace, Ae("Tag name must directly follow the open bracket.")) : (s = $.WithinTag, r.advanceUntilChar(Ie), T < r.pos() ? b(T, U.Unknown, Ae("Start tag name expected.")) : _());
				case $.WithinTag: return r.skipWhitespace() ? (c = !0, b(T, U.Whitespace)) : c && (d = p(), d.length > 0) ? (s = $.AfterAttributeName, c = !1, b(T, U.AttributeName)) : r.advanceIfChars([mr, Ie]) ? (s = $.WithinContent, b(T, U.StartTagSelfClose)) : r.advanceIfChar(Ie) ? (u === "script" ? m && pm[m] ? s = $.WithinContent : s = $.WithinScriptContent : u === "style" ? s = $.WithinStyleContent : s = $.WithinContent, b(T, U.StartTagClose)) : i && r.peekChar() === qn ? (s = $.WithinContent, b(T, U.StartTagClose, Ae("Closing bracket missing."))) : (r.advance(1), b(T, U.Unknown, Ae("Unexpected character in tag.")));
				case $.AfterAttributeName: return r.skipWhitespace() ? (c = !0, b(T, U.Whitespace)) : r.advanceIfChar(om) ? (s = $.BeforeAttributeValue, b(T, U.DelimiterAssign)) : (s = $.WithinTag, _());
				case $.BeforeAttributeValue:
					if (r.skipWhitespace()) return b(T, U.Whitespace);
					let z = r.advanceIfRegExp(/^[^\s"'`=<>]+/);
					if (z.length > 0 && (r.peekChar() === Ie && r.peekChar(-1) === mr && (r.goBack(1), z = z.substring(0, z.length - 1)), d === "type" && (m = z), z.length > 0)) return s = $.WithinTag, c = !1, b(T, U.AttributeValue);
					const H = r.peekChar();
					return H === cm || H === lm ? (r.advance(1), r.advanceUntilChar(H) && r.advance(1), d === "type" && (m = r.getSource().substring(T + 1, r.pos() - 1)), s = $.WithinTag, c = !1, b(T, U.AttributeValue)) : (s = $.WithinTag, c = !1, _());
				case $.WithinScriptContent:
					let w = 1;
					for (; !r.eos();) {
						const g = r.advanceIfRegExp(/<!--|-->|<\/?script\s*\/?>?/i);
						if (g.length === 0) return r.goToEnd(), b(T, U.Script);
						if (g === "<!--") w === 1 && (w = 2);
						else if (g === "-->") w = 1;
						else if (g[1] !== "/") w === 2 && (w = 3);
						else if (w === 3) w = 2;
						else {
							r.goBack(g.length);
							break;
						}
					}
					return s = $.WithinContent, T < r.pos() ? b(T, U.Script) : _();
				case $.WithinStyleContent: return r.advanceUntilRegExp(/<\/style/i), s = $.WithinContent, T < r.pos() ? b(T, U.Styles) : _();
			}
			return r.advance(1), s = $.WithinContent, b(T, U.Unknown, L);
		}
		return {
			scan: y,
			getTokenType: () => o,
			getTokenOffset: () => a,
			getTokenLength: () => r.pos() - a,
			getTokenEnd: () => r.pos(),
			getTokenText: () => r.getSource().substring(a, r.pos()),
			getScannerState: () => s,
			getTokenError: () => l
		};
	}
	function Al(e, t) {
		let n = 0, i = e.length;
		if (i === 0) return 0;
		for (; n < i;) {
			let r = Math.floor((n + i) / 2);
			t(e[r]) ? i = r : n = r + 1;
		}
		return n;
	}
	function gm(e, t, n) {
		let i = 0, r = e.length - 1;
		for (; i <= r;) {
			const s = (i + r) / 2 | 0, a = n(e[s], t);
			if (a < 0) i = s + 1;
			else if (a > 0) r = s - 1;
			else return s;
		}
		return -(i + 1);
	}
	var El = class {
		get attributeNames() {
			return this.attributes ? Object.keys(this.attributes) : [];
		}
		constructor(e, t, n, i) {
			this.start = e, this.end = t, this.children = n, this.parent = i, this.closed = !1;
		}
		isSameTag(e) {
			return this.tag === void 0 ? e === void 0 : e !== void 0 && this.tag.length === e.length && this.tag.toLowerCase() === e;
		}
		get firstChild() {
			return this.children[0];
		}
		get lastChild() {
			return this.children.length ? this.children[this.children.length - 1] : void 0;
		}
		findNodeBefore(e) {
			const t = Al(this.children, (n) => e <= n.start) - 1;
			if (t >= 0) {
				const n = this.children[t];
				if (e > n.start) {
					if (e < n.end) return n.findNodeBefore(e);
					const i = n.lastChild;
					return i && i.end === n.end ? n.findNodeBefore(e) : n;
				}
			}
			return this;
		}
		findNodeAt(e) {
			const t = Al(this.children, (n) => e <= n.start) - 1;
			if (t >= 0) {
				const n = this.children[t];
				if (e > n.start && e <= n.end) return n.findNodeAt(e);
			}
			return this;
		}
	}, bm = class {
		constructor(e) {
			this.dataManager = e;
		}
		parseDocument(e) {
			return this.parse(e.getText(), this.dataManager.getVoidElements(e.languageId));
		}
		parse(e, t) {
			const n = ye(e, void 0, void 0, !0), i = new El(0, e.length, [], void 0);
			let r = i, s = -1, a, o = null, l = n.scan();
			for (; l !== U.EOS;) {
				switch (l) {
					case U.StartTagOpen:
						const c = new El(n.getTokenOffset(), e.length, [], r);
						r.children.push(c), r = c;
						break;
					case U.StartTag:
						r.tag = n.getTokenText();
						break;
					case U.StartTagClose:
						r.parent && (r.end = n.getTokenEnd(), n.getTokenLength() ? (r.startTagEnd = n.getTokenEnd(), r.tag && this.dataManager.isVoidElement(r.tag, t) && (r.closed = !0, r = r.parent)) : r = r.parent);
						break;
					case U.StartTagSelfClose:
						r.parent && (r.closed = !0, r.end = n.getTokenEnd(), r.startTagEnd = n.getTokenEnd(), r = r.parent);
						break;
					case U.EndTagOpen:
						s = n.getTokenOffset(), a = void 0;
						break;
					case U.EndTag:
						a = n.getTokenText().toLowerCase();
						break;
					case U.EndTagClose:
						let u = r;
						for (; !u.isSameTag(a) && u.parent;) u = u.parent;
						if (u.parent) {
							for (; r !== u;) r.end = s, r.closed = !1, r = r.parent;
							r.closed = !0, r.endTagStart = s, r.end = n.getTokenEnd(), r = r.parent;
						}
						break;
					case U.AttributeName: {
						o = n.getTokenText();
						let d = r.attributes;
						d || (r.attributes = d = {}), d[o] = null;
						break;
					}
					case U.AttributeValue: {
						const d = n.getTokenText(), m = r.attributes;
						m && o && (m[o] = d, o = null);
						break;
					}
				}
				l = n.scan();
			}
			for (; r.parent;) r.end = e.length, r.closed = !1, r = r.parent;
			return {
				roots: i.children,
				findNodeBefore: i.findNodeBefore.bind(i),
				findNodeAt: i.findNodeAt.bind(i)
			};
		}
	};
	const tn = {
		"Aacute;": "Á",
		Aacute: "Á",
		"aacute;": "á",
		aacute: "á",
		"Abreve;": "Ă",
		"abreve;": "ă",
		"ac;": "∾",
		"acd;": "∿",
		"acE;": "∾̳",
		"Acirc;": "Â",
		Acirc: "Â",
		"acirc;": "â",
		acirc: "â",
		"acute;": "´",
		acute: "´",
		"Acy;": "А",
		"acy;": "а",
		"AElig;": "Æ",
		AElig: "Æ",
		"aelig;": "æ",
		aelig: "æ",
		"af;": "⁡",
		"Afr;": "𝔄",
		"afr;": "𝔞",
		"Agrave;": "À",
		Agrave: "À",
		"agrave;": "à",
		agrave: "à",
		"alefsym;": "ℵ",
		"aleph;": "ℵ",
		"Alpha;": "Α",
		"alpha;": "α",
		"Amacr;": "Ā",
		"amacr;": "ā",
		"amalg;": "⨿",
		"AMP;": "&",
		AMP: "&",
		"amp;": "&",
		amp: "&",
		"And;": "⩓",
		"and;": "∧",
		"andand;": "⩕",
		"andd;": "⩜",
		"andslope;": "⩘",
		"andv;": "⩚",
		"ang;": "∠",
		"ange;": "⦤",
		"angle;": "∠",
		"angmsd;": "∡",
		"angmsdaa;": "⦨",
		"angmsdab;": "⦩",
		"angmsdac;": "⦪",
		"angmsdad;": "⦫",
		"angmsdae;": "⦬",
		"angmsdaf;": "⦭",
		"angmsdag;": "⦮",
		"angmsdah;": "⦯",
		"angrt;": "∟",
		"angrtvb;": "⊾",
		"angrtvbd;": "⦝",
		"angsph;": "∢",
		"angst;": "Å",
		"angzarr;": "⍼",
		"Aogon;": "Ą",
		"aogon;": "ą",
		"Aopf;": "𝔸",
		"aopf;": "𝕒",
		"ap;": "≈",
		"apacir;": "⩯",
		"apE;": "⩰",
		"ape;": "≊",
		"apid;": "≋",
		"apos;": "'",
		"ApplyFunction;": "⁡",
		"approx;": "≈",
		"approxeq;": "≊",
		"Aring;": "Å",
		Aring: "Å",
		"aring;": "å",
		aring: "å",
		"Ascr;": "𝒜",
		"ascr;": "𝒶",
		"Assign;": "≔",
		"ast;": "*",
		"asymp;": "≈",
		"asympeq;": "≍",
		"Atilde;": "Ã",
		Atilde: "Ã",
		"atilde;": "ã",
		atilde: "ã",
		"Auml;": "Ä",
		Auml: "Ä",
		"auml;": "ä",
		auml: "ä",
		"awconint;": "∳",
		"awint;": "⨑",
		"backcong;": "≌",
		"backepsilon;": "϶",
		"backprime;": "‵",
		"backsim;": "∽",
		"backsimeq;": "⋍",
		"Backslash;": "∖",
		"Barv;": "⫧",
		"barvee;": "⊽",
		"Barwed;": "⌆",
		"barwed;": "⌅",
		"barwedge;": "⌅",
		"bbrk;": "⎵",
		"bbrktbrk;": "⎶",
		"bcong;": "≌",
		"Bcy;": "Б",
		"bcy;": "б",
		"bdquo;": "„",
		"becaus;": "∵",
		"Because;": "∵",
		"because;": "∵",
		"bemptyv;": "⦰",
		"bepsi;": "϶",
		"bernou;": "ℬ",
		"Bernoullis;": "ℬ",
		"Beta;": "Β",
		"beta;": "β",
		"beth;": "ℶ",
		"between;": "≬",
		"Bfr;": "𝔅",
		"bfr;": "𝔟",
		"bigcap;": "⋂",
		"bigcirc;": "◯",
		"bigcup;": "⋃",
		"bigodot;": "⨀",
		"bigoplus;": "⨁",
		"bigotimes;": "⨂",
		"bigsqcup;": "⨆",
		"bigstar;": "★",
		"bigtriangledown;": "▽",
		"bigtriangleup;": "△",
		"biguplus;": "⨄",
		"bigvee;": "⋁",
		"bigwedge;": "⋀",
		"bkarow;": "⤍",
		"blacklozenge;": "⧫",
		"blacksquare;": "▪",
		"blacktriangle;": "▴",
		"blacktriangledown;": "▾",
		"blacktriangleleft;": "◂",
		"blacktriangleright;": "▸",
		"blank;": "␣",
		"blk12;": "▒",
		"blk14;": "░",
		"blk34;": "▓",
		"block;": "█",
		"bne;": "=⃥",
		"bnequiv;": "≡⃥",
		"bNot;": "⫭",
		"bnot;": "⌐",
		"Bopf;": "𝔹",
		"bopf;": "𝕓",
		"bot;": "⊥",
		"bottom;": "⊥",
		"bowtie;": "⋈",
		"boxbox;": "⧉",
		"boxDL;": "╗",
		"boxDl;": "╖",
		"boxdL;": "╕",
		"boxdl;": "┐",
		"boxDR;": "╔",
		"boxDr;": "╓",
		"boxdR;": "╒",
		"boxdr;": "┌",
		"boxH;": "═",
		"boxh;": "─",
		"boxHD;": "╦",
		"boxHd;": "╤",
		"boxhD;": "╥",
		"boxhd;": "┬",
		"boxHU;": "╩",
		"boxHu;": "╧",
		"boxhU;": "╨",
		"boxhu;": "┴",
		"boxminus;": "⊟",
		"boxplus;": "⊞",
		"boxtimes;": "⊠",
		"boxUL;": "╝",
		"boxUl;": "╜",
		"boxuL;": "╛",
		"boxul;": "┘",
		"boxUR;": "╚",
		"boxUr;": "╙",
		"boxuR;": "╘",
		"boxur;": "└",
		"boxV;": "║",
		"boxv;": "│",
		"boxVH;": "╬",
		"boxVh;": "╫",
		"boxvH;": "╪",
		"boxvh;": "┼",
		"boxVL;": "╣",
		"boxVl;": "╢",
		"boxvL;": "╡",
		"boxvl;": "┤",
		"boxVR;": "╠",
		"boxVr;": "╟",
		"boxvR;": "╞",
		"boxvr;": "├",
		"bprime;": "‵",
		"Breve;": "˘",
		"breve;": "˘",
		"brvbar;": "¦",
		brvbar: "¦",
		"Bscr;": "ℬ",
		"bscr;": "𝒷",
		"bsemi;": "⁏",
		"bsim;": "∽",
		"bsime;": "⋍",
		"bsol;": "\\",
		"bsolb;": "⧅",
		"bsolhsub;": "⟈",
		"bull;": "•",
		"bullet;": "•",
		"bump;": "≎",
		"bumpE;": "⪮",
		"bumpe;": "≏",
		"Bumpeq;": "≎",
		"bumpeq;": "≏",
		"Cacute;": "Ć",
		"cacute;": "ć",
		"Cap;": "⋒",
		"cap;": "∩",
		"capand;": "⩄",
		"capbrcup;": "⩉",
		"capcap;": "⩋",
		"capcup;": "⩇",
		"capdot;": "⩀",
		"CapitalDifferentialD;": "ⅅ",
		"caps;": "∩︀",
		"caret;": "⁁",
		"caron;": "ˇ",
		"Cayleys;": "ℭ",
		"ccaps;": "⩍",
		"Ccaron;": "Č",
		"ccaron;": "č",
		"Ccedil;": "Ç",
		Ccedil: "Ç",
		"ccedil;": "ç",
		ccedil: "ç",
		"Ccirc;": "Ĉ",
		"ccirc;": "ĉ",
		"Cconint;": "∰",
		"ccups;": "⩌",
		"ccupssm;": "⩐",
		"Cdot;": "Ċ",
		"cdot;": "ċ",
		"cedil;": "¸",
		cedil: "¸",
		"Cedilla;": "¸",
		"cemptyv;": "⦲",
		"cent;": "¢",
		cent: "¢",
		"CenterDot;": "·",
		"centerdot;": "·",
		"Cfr;": "ℭ",
		"cfr;": "𝔠",
		"CHcy;": "Ч",
		"chcy;": "ч",
		"check;": "✓",
		"checkmark;": "✓",
		"Chi;": "Χ",
		"chi;": "χ",
		"cir;": "○",
		"circ;": "ˆ",
		"circeq;": "≗",
		"circlearrowleft;": "↺",
		"circlearrowright;": "↻",
		"circledast;": "⊛",
		"circledcirc;": "⊚",
		"circleddash;": "⊝",
		"CircleDot;": "⊙",
		"circledR;": "®",
		"circledS;": "Ⓢ",
		"CircleMinus;": "⊖",
		"CirclePlus;": "⊕",
		"CircleTimes;": "⊗",
		"cirE;": "⧃",
		"cire;": "≗",
		"cirfnint;": "⨐",
		"cirmid;": "⫯",
		"cirscir;": "⧂",
		"ClockwiseContourIntegral;": "∲",
		"CloseCurlyDoubleQuote;": "”",
		"CloseCurlyQuote;": "’",
		"clubs;": "♣",
		"clubsuit;": "♣",
		"Colon;": "∷",
		"colon;": ":",
		"Colone;": "⩴",
		"colone;": "≔",
		"coloneq;": "≔",
		"comma;": ",",
		"commat;": "@",
		"comp;": "∁",
		"compfn;": "∘",
		"complement;": "∁",
		"complexes;": "ℂ",
		"cong;": "≅",
		"congdot;": "⩭",
		"Congruent;": "≡",
		"Conint;": "∯",
		"conint;": "∮",
		"ContourIntegral;": "∮",
		"Copf;": "ℂ",
		"copf;": "𝕔",
		"coprod;": "∐",
		"Coproduct;": "∐",
		"COPY;": "©",
		COPY: "©",
		"copy;": "©",
		copy: "©",
		"copysr;": "℗",
		"CounterClockwiseContourIntegral;": "∳",
		"crarr;": "↵",
		"Cross;": "⨯",
		"cross;": "✗",
		"Cscr;": "𝒞",
		"cscr;": "𝒸",
		"csub;": "⫏",
		"csube;": "⫑",
		"csup;": "⫐",
		"csupe;": "⫒",
		"ctdot;": "⋯",
		"cudarrl;": "⤸",
		"cudarrr;": "⤵",
		"cuepr;": "⋞",
		"cuesc;": "⋟",
		"cularr;": "↶",
		"cularrp;": "⤽",
		"Cup;": "⋓",
		"cup;": "∪",
		"cupbrcap;": "⩈",
		"CupCap;": "≍",
		"cupcap;": "⩆",
		"cupcup;": "⩊",
		"cupdot;": "⊍",
		"cupor;": "⩅",
		"cups;": "∪︀",
		"curarr;": "↷",
		"curarrm;": "⤼",
		"curlyeqprec;": "⋞",
		"curlyeqsucc;": "⋟",
		"curlyvee;": "⋎",
		"curlywedge;": "⋏",
		"curren;": "¤",
		curren: "¤",
		"curvearrowleft;": "↶",
		"curvearrowright;": "↷",
		"cuvee;": "⋎",
		"cuwed;": "⋏",
		"cwconint;": "∲",
		"cwint;": "∱",
		"cylcty;": "⌭",
		"Dagger;": "‡",
		"dagger;": "†",
		"daleth;": "ℸ",
		"Darr;": "↡",
		"dArr;": "⇓",
		"darr;": "↓",
		"dash;": "‐",
		"Dashv;": "⫤",
		"dashv;": "⊣",
		"dbkarow;": "⤏",
		"dblac;": "˝",
		"Dcaron;": "Ď",
		"dcaron;": "ď",
		"Dcy;": "Д",
		"dcy;": "д",
		"DD;": "ⅅ",
		"dd;": "ⅆ",
		"ddagger;": "‡",
		"ddarr;": "⇊",
		"DDotrahd;": "⤑",
		"ddotseq;": "⩷",
		"deg;": "°",
		deg: "°",
		"Del;": "∇",
		"Delta;": "Δ",
		"delta;": "δ",
		"demptyv;": "⦱",
		"dfisht;": "⥿",
		"Dfr;": "𝔇",
		"dfr;": "𝔡",
		"dHar;": "⥥",
		"dharl;": "⇃",
		"dharr;": "⇂",
		"DiacriticalAcute;": "´",
		"DiacriticalDot;": "˙",
		"DiacriticalDoubleAcute;": "˝",
		"DiacriticalGrave;": "`",
		"DiacriticalTilde;": "˜",
		"diam;": "⋄",
		"Diamond;": "⋄",
		"diamond;": "⋄",
		"diamondsuit;": "♦",
		"diams;": "♦",
		"die;": "¨",
		"DifferentialD;": "ⅆ",
		"digamma;": "ϝ",
		"disin;": "⋲",
		"div;": "÷",
		"divide;": "÷",
		divide: "÷",
		"divideontimes;": "⋇",
		"divonx;": "⋇",
		"DJcy;": "Ђ",
		"djcy;": "ђ",
		"dlcorn;": "⌞",
		"dlcrop;": "⌍",
		"dollar;": "$",
		"Dopf;": "𝔻",
		"dopf;": "𝕕",
		"Dot;": "¨",
		"dot;": "˙",
		"DotDot;": "⃜",
		"doteq;": "≐",
		"doteqdot;": "≑",
		"DotEqual;": "≐",
		"dotminus;": "∸",
		"dotplus;": "∔",
		"dotsquare;": "⊡",
		"doublebarwedge;": "⌆",
		"DoubleContourIntegral;": "∯",
		"DoubleDot;": "¨",
		"DoubleDownArrow;": "⇓",
		"DoubleLeftArrow;": "⇐",
		"DoubleLeftRightArrow;": "⇔",
		"DoubleLeftTee;": "⫤",
		"DoubleLongLeftArrow;": "⟸",
		"DoubleLongLeftRightArrow;": "⟺",
		"DoubleLongRightArrow;": "⟹",
		"DoubleRightArrow;": "⇒",
		"DoubleRightTee;": "⊨",
		"DoubleUpArrow;": "⇑",
		"DoubleUpDownArrow;": "⇕",
		"DoubleVerticalBar;": "∥",
		"DownArrow;": "↓",
		"Downarrow;": "⇓",
		"downarrow;": "↓",
		"DownArrowBar;": "⤓",
		"DownArrowUpArrow;": "⇵",
		"DownBreve;": "̑",
		"downdownarrows;": "⇊",
		"downharpoonleft;": "⇃",
		"downharpoonright;": "⇂",
		"DownLeftRightVector;": "⥐",
		"DownLeftTeeVector;": "⥞",
		"DownLeftVector;": "↽",
		"DownLeftVectorBar;": "⥖",
		"DownRightTeeVector;": "⥟",
		"DownRightVector;": "⇁",
		"DownRightVectorBar;": "⥗",
		"DownTee;": "⊤",
		"DownTeeArrow;": "↧",
		"drbkarow;": "⤐",
		"drcorn;": "⌟",
		"drcrop;": "⌌",
		"Dscr;": "𝒟",
		"dscr;": "𝒹",
		"DScy;": "Ѕ",
		"dscy;": "ѕ",
		"dsol;": "⧶",
		"Dstrok;": "Đ",
		"dstrok;": "đ",
		"dtdot;": "⋱",
		"dtri;": "▿",
		"dtrif;": "▾",
		"duarr;": "⇵",
		"duhar;": "⥯",
		"dwangle;": "⦦",
		"DZcy;": "Џ",
		"dzcy;": "џ",
		"dzigrarr;": "⟿",
		"Eacute;": "É",
		Eacute: "É",
		"eacute;": "é",
		eacute: "é",
		"easter;": "⩮",
		"Ecaron;": "Ě",
		"ecaron;": "ě",
		"ecir;": "≖",
		"Ecirc;": "Ê",
		Ecirc: "Ê",
		"ecirc;": "ê",
		ecirc: "ê",
		"ecolon;": "≕",
		"Ecy;": "Э",
		"ecy;": "э",
		"eDDot;": "⩷",
		"Edot;": "Ė",
		"eDot;": "≑",
		"edot;": "ė",
		"ee;": "ⅇ",
		"efDot;": "≒",
		"Efr;": "𝔈",
		"efr;": "𝔢",
		"eg;": "⪚",
		"Egrave;": "È",
		Egrave: "È",
		"egrave;": "è",
		egrave: "è",
		"egs;": "⪖",
		"egsdot;": "⪘",
		"el;": "⪙",
		"Element;": "∈",
		"elinters;": "⏧",
		"ell;": "ℓ",
		"els;": "⪕",
		"elsdot;": "⪗",
		"Emacr;": "Ē",
		"emacr;": "ē",
		"empty;": "∅",
		"emptyset;": "∅",
		"EmptySmallSquare;": "◻",
		"emptyv;": "∅",
		"EmptyVerySmallSquare;": "▫",
		"emsp;": " ",
		"emsp13;": " ",
		"emsp14;": " ",
		"ENG;": "Ŋ",
		"eng;": "ŋ",
		"ensp;": " ",
		"Eogon;": "Ę",
		"eogon;": "ę",
		"Eopf;": "𝔼",
		"eopf;": "𝕖",
		"epar;": "⋕",
		"eparsl;": "⧣",
		"eplus;": "⩱",
		"epsi;": "ε",
		"Epsilon;": "Ε",
		"epsilon;": "ε",
		"epsiv;": "ϵ",
		"eqcirc;": "≖",
		"eqcolon;": "≕",
		"eqsim;": "≂",
		"eqslantgtr;": "⪖",
		"eqslantless;": "⪕",
		"Equal;": "⩵",
		"equals;": "=",
		"EqualTilde;": "≂",
		"equest;": "≟",
		"Equilibrium;": "⇌",
		"equiv;": "≡",
		"equivDD;": "⩸",
		"eqvparsl;": "⧥",
		"erarr;": "⥱",
		"erDot;": "≓",
		"Escr;": "ℰ",
		"escr;": "ℯ",
		"esdot;": "≐",
		"Esim;": "⩳",
		"esim;": "≂",
		"Eta;": "Η",
		"eta;": "η",
		"ETH;": "Ð",
		ETH: "Ð",
		"eth;": "ð",
		eth: "ð",
		"Euml;": "Ë",
		Euml: "Ë",
		"euml;": "ë",
		euml: "ë",
		"euro;": "€",
		"excl;": "!",
		"exist;": "∃",
		"Exists;": "∃",
		"expectation;": "ℰ",
		"ExponentialE;": "ⅇ",
		"exponentiale;": "ⅇ",
		"fallingdotseq;": "≒",
		"Fcy;": "Ф",
		"fcy;": "ф",
		"female;": "♀",
		"ffilig;": "ﬃ",
		"fflig;": "ﬀ",
		"ffllig;": "ﬄ",
		"Ffr;": "𝔉",
		"ffr;": "𝔣",
		"filig;": "ﬁ",
		"FilledSmallSquare;": "◼",
		"FilledVerySmallSquare;": "▪",
		"fjlig;": "fj",
		"flat;": "♭",
		"fllig;": "ﬂ",
		"fltns;": "▱",
		"fnof;": "ƒ",
		"Fopf;": "𝔽",
		"fopf;": "𝕗",
		"ForAll;": "∀",
		"forall;": "∀",
		"fork;": "⋔",
		"forkv;": "⫙",
		"Fouriertrf;": "ℱ",
		"fpartint;": "⨍",
		"frac12;": "½",
		frac12: "½",
		"frac13;": "⅓",
		"frac14;": "¼",
		frac14: "¼",
		"frac15;": "⅕",
		"frac16;": "⅙",
		"frac18;": "⅛",
		"frac23;": "⅔",
		"frac25;": "⅖",
		"frac34;": "¾",
		frac34: "¾",
		"frac35;": "⅗",
		"frac38;": "⅜",
		"frac45;": "⅘",
		"frac56;": "⅚",
		"frac58;": "⅝",
		"frac78;": "⅞",
		"frasl;": "⁄",
		"frown;": "⌢",
		"Fscr;": "ℱ",
		"fscr;": "𝒻",
		"gacute;": "ǵ",
		"Gamma;": "Γ",
		"gamma;": "γ",
		"Gammad;": "Ϝ",
		"gammad;": "ϝ",
		"gap;": "⪆",
		"Gbreve;": "Ğ",
		"gbreve;": "ğ",
		"Gcedil;": "Ģ",
		"Gcirc;": "Ĝ",
		"gcirc;": "ĝ",
		"Gcy;": "Г",
		"gcy;": "г",
		"Gdot;": "Ġ",
		"gdot;": "ġ",
		"gE;": "≧",
		"ge;": "≥",
		"gEl;": "⪌",
		"gel;": "⋛",
		"geq;": "≥",
		"geqq;": "≧",
		"geqslant;": "⩾",
		"ges;": "⩾",
		"gescc;": "⪩",
		"gesdot;": "⪀",
		"gesdoto;": "⪂",
		"gesdotol;": "⪄",
		"gesl;": "⋛︀",
		"gesles;": "⪔",
		"Gfr;": "𝔊",
		"gfr;": "𝔤",
		"Gg;": "⋙",
		"gg;": "≫",
		"ggg;": "⋙",
		"gimel;": "ℷ",
		"GJcy;": "Ѓ",
		"gjcy;": "ѓ",
		"gl;": "≷",
		"gla;": "⪥",
		"glE;": "⪒",
		"glj;": "⪤",
		"gnap;": "⪊",
		"gnapprox;": "⪊",
		"gnE;": "≩",
		"gne;": "⪈",
		"gneq;": "⪈",
		"gneqq;": "≩",
		"gnsim;": "⋧",
		"Gopf;": "𝔾",
		"gopf;": "𝕘",
		"grave;": "`",
		"GreaterEqual;": "≥",
		"GreaterEqualLess;": "⋛",
		"GreaterFullEqual;": "≧",
		"GreaterGreater;": "⪢",
		"GreaterLess;": "≷",
		"GreaterSlantEqual;": "⩾",
		"GreaterTilde;": "≳",
		"Gscr;": "𝒢",
		"gscr;": "ℊ",
		"gsim;": "≳",
		"gsime;": "⪎",
		"gsiml;": "⪐",
		"GT;": ">",
		GT: ">",
		"Gt;": "≫",
		"gt;": ">",
		gt: ">",
		"gtcc;": "⪧",
		"gtcir;": "⩺",
		"gtdot;": "⋗",
		"gtlPar;": "⦕",
		"gtquest;": "⩼",
		"gtrapprox;": "⪆",
		"gtrarr;": "⥸",
		"gtrdot;": "⋗",
		"gtreqless;": "⋛",
		"gtreqqless;": "⪌",
		"gtrless;": "≷",
		"gtrsim;": "≳",
		"gvertneqq;": "≩︀",
		"gvnE;": "≩︀",
		"Hacek;": "ˇ",
		"hairsp;": " ",
		"half;": "½",
		"hamilt;": "ℋ",
		"HARDcy;": "Ъ",
		"hardcy;": "ъ",
		"hArr;": "⇔",
		"harr;": "↔",
		"harrcir;": "⥈",
		"harrw;": "↭",
		"Hat;": "^",
		"hbar;": "ℏ",
		"Hcirc;": "Ĥ",
		"hcirc;": "ĥ",
		"hearts;": "♥",
		"heartsuit;": "♥",
		"hellip;": "…",
		"hercon;": "⊹",
		"Hfr;": "ℌ",
		"hfr;": "𝔥",
		"HilbertSpace;": "ℋ",
		"hksearow;": "⤥",
		"hkswarow;": "⤦",
		"hoarr;": "⇿",
		"homtht;": "∻",
		"hookleftarrow;": "↩",
		"hookrightarrow;": "↪",
		"Hopf;": "ℍ",
		"hopf;": "𝕙",
		"horbar;": "―",
		"HorizontalLine;": "─",
		"Hscr;": "ℋ",
		"hscr;": "𝒽",
		"hslash;": "ℏ",
		"Hstrok;": "Ħ",
		"hstrok;": "ħ",
		"HumpDownHump;": "≎",
		"HumpEqual;": "≏",
		"hybull;": "⁃",
		"hyphen;": "‐",
		"Iacute;": "Í",
		Iacute: "Í",
		"iacute;": "í",
		iacute: "í",
		"ic;": "⁣",
		"Icirc;": "Î",
		Icirc: "Î",
		"icirc;": "î",
		icirc: "î",
		"Icy;": "И",
		"icy;": "и",
		"Idot;": "İ",
		"IEcy;": "Е",
		"iecy;": "е",
		"iexcl;": "¡",
		iexcl: "¡",
		"iff;": "⇔",
		"Ifr;": "ℑ",
		"ifr;": "𝔦",
		"Igrave;": "Ì",
		Igrave: "Ì",
		"igrave;": "ì",
		igrave: "ì",
		"ii;": "ⅈ",
		"iiiint;": "⨌",
		"iiint;": "∭",
		"iinfin;": "⧜",
		"iiota;": "℩",
		"IJlig;": "Ĳ",
		"ijlig;": "ĳ",
		"Im;": "ℑ",
		"Imacr;": "Ī",
		"imacr;": "ī",
		"image;": "ℑ",
		"ImaginaryI;": "ⅈ",
		"imagline;": "ℐ",
		"imagpart;": "ℑ",
		"imath;": "ı",
		"imof;": "⊷",
		"imped;": "Ƶ",
		"Implies;": "⇒",
		"in;": "∈",
		"incare;": "℅",
		"infin;": "∞",
		"infintie;": "⧝",
		"inodot;": "ı",
		"Int;": "∬",
		"int;": "∫",
		"intcal;": "⊺",
		"integers;": "ℤ",
		"Integral;": "∫",
		"intercal;": "⊺",
		"Intersection;": "⋂",
		"intlarhk;": "⨗",
		"intprod;": "⨼",
		"InvisibleComma;": "⁣",
		"InvisibleTimes;": "⁢",
		"IOcy;": "Ё",
		"iocy;": "ё",
		"Iogon;": "Į",
		"iogon;": "į",
		"Iopf;": "𝕀",
		"iopf;": "𝕚",
		"Iota;": "Ι",
		"iota;": "ι",
		"iprod;": "⨼",
		"iquest;": "¿",
		iquest: "¿",
		"Iscr;": "ℐ",
		"iscr;": "𝒾",
		"isin;": "∈",
		"isindot;": "⋵",
		"isinE;": "⋹",
		"isins;": "⋴",
		"isinsv;": "⋳",
		"isinv;": "∈",
		"it;": "⁢",
		"Itilde;": "Ĩ",
		"itilde;": "ĩ",
		"Iukcy;": "І",
		"iukcy;": "і",
		"Iuml;": "Ï",
		Iuml: "Ï",
		"iuml;": "ï",
		iuml: "ï",
		"Jcirc;": "Ĵ",
		"jcirc;": "ĵ",
		"Jcy;": "Й",
		"jcy;": "й",
		"Jfr;": "𝔍",
		"jfr;": "𝔧",
		"jmath;": "ȷ",
		"Jopf;": "𝕁",
		"jopf;": "𝕛",
		"Jscr;": "𝒥",
		"jscr;": "𝒿",
		"Jsercy;": "Ј",
		"jsercy;": "ј",
		"Jukcy;": "Є",
		"jukcy;": "є",
		"Kappa;": "Κ",
		"kappa;": "κ",
		"kappav;": "ϰ",
		"Kcedil;": "Ķ",
		"kcedil;": "ķ",
		"Kcy;": "К",
		"kcy;": "к",
		"Kfr;": "𝔎",
		"kfr;": "𝔨",
		"kgreen;": "ĸ",
		"KHcy;": "Х",
		"khcy;": "х",
		"KJcy;": "Ќ",
		"kjcy;": "ќ",
		"Kopf;": "𝕂",
		"kopf;": "𝕜",
		"Kscr;": "𝒦",
		"kscr;": "𝓀",
		"lAarr;": "⇚",
		"Lacute;": "Ĺ",
		"lacute;": "ĺ",
		"laemptyv;": "⦴",
		"lagran;": "ℒ",
		"Lambda;": "Λ",
		"lambda;": "λ",
		"Lang;": "⟪",
		"lang;": "⟨",
		"langd;": "⦑",
		"langle;": "⟨",
		"lap;": "⪅",
		"Laplacetrf;": "ℒ",
		"laquo;": "«",
		laquo: "«",
		"Larr;": "↞",
		"lArr;": "⇐",
		"larr;": "←",
		"larrb;": "⇤",
		"larrbfs;": "⤟",
		"larrfs;": "⤝",
		"larrhk;": "↩",
		"larrlp;": "↫",
		"larrpl;": "⤹",
		"larrsim;": "⥳",
		"larrtl;": "↢",
		"lat;": "⪫",
		"lAtail;": "⤛",
		"latail;": "⤙",
		"late;": "⪭",
		"lates;": "⪭︀",
		"lBarr;": "⤎",
		"lbarr;": "⤌",
		"lbbrk;": "❲",
		"lbrace;": "{",
		"lbrack;": "[",
		"lbrke;": "⦋",
		"lbrksld;": "⦏",
		"lbrkslu;": "⦍",
		"Lcaron;": "Ľ",
		"lcaron;": "ľ",
		"Lcedil;": "Ļ",
		"lcedil;": "ļ",
		"lceil;": "⌈",
		"lcub;": "{",
		"Lcy;": "Л",
		"lcy;": "л",
		"ldca;": "⤶",
		"ldquo;": "“",
		"ldquor;": "„",
		"ldrdhar;": "⥧",
		"ldrushar;": "⥋",
		"ldsh;": "↲",
		"lE;": "≦",
		"le;": "≤",
		"LeftAngleBracket;": "⟨",
		"LeftArrow;": "←",
		"Leftarrow;": "⇐",
		"leftarrow;": "←",
		"LeftArrowBar;": "⇤",
		"LeftArrowRightArrow;": "⇆",
		"leftarrowtail;": "↢",
		"LeftCeiling;": "⌈",
		"LeftDoubleBracket;": "⟦",
		"LeftDownTeeVector;": "⥡",
		"LeftDownVector;": "⇃",
		"LeftDownVectorBar;": "⥙",
		"LeftFloor;": "⌊",
		"leftharpoondown;": "↽",
		"leftharpoonup;": "↼",
		"leftleftarrows;": "⇇",
		"LeftRightArrow;": "↔",
		"Leftrightarrow;": "⇔",
		"leftrightarrow;": "↔",
		"leftrightarrows;": "⇆",
		"leftrightharpoons;": "⇋",
		"leftrightsquigarrow;": "↭",
		"LeftRightVector;": "⥎",
		"LeftTee;": "⊣",
		"LeftTeeArrow;": "↤",
		"LeftTeeVector;": "⥚",
		"leftthreetimes;": "⋋",
		"LeftTriangle;": "⊲",
		"LeftTriangleBar;": "⧏",
		"LeftTriangleEqual;": "⊴",
		"LeftUpDownVector;": "⥑",
		"LeftUpTeeVector;": "⥠",
		"LeftUpVector;": "↿",
		"LeftUpVectorBar;": "⥘",
		"LeftVector;": "↼",
		"LeftVectorBar;": "⥒",
		"lEg;": "⪋",
		"leg;": "⋚",
		"leq;": "≤",
		"leqq;": "≦",
		"leqslant;": "⩽",
		"les;": "⩽",
		"lescc;": "⪨",
		"lesdot;": "⩿",
		"lesdoto;": "⪁",
		"lesdotor;": "⪃",
		"lesg;": "⋚︀",
		"lesges;": "⪓",
		"lessapprox;": "⪅",
		"lessdot;": "⋖",
		"lesseqgtr;": "⋚",
		"lesseqqgtr;": "⪋",
		"LessEqualGreater;": "⋚",
		"LessFullEqual;": "≦",
		"LessGreater;": "≶",
		"lessgtr;": "≶",
		"LessLess;": "⪡",
		"lesssim;": "≲",
		"LessSlantEqual;": "⩽",
		"LessTilde;": "≲",
		"lfisht;": "⥼",
		"lfloor;": "⌊",
		"Lfr;": "𝔏",
		"lfr;": "𝔩",
		"lg;": "≶",
		"lgE;": "⪑",
		"lHar;": "⥢",
		"lhard;": "↽",
		"lharu;": "↼",
		"lharul;": "⥪",
		"lhblk;": "▄",
		"LJcy;": "Љ",
		"ljcy;": "љ",
		"Ll;": "⋘",
		"ll;": "≪",
		"llarr;": "⇇",
		"llcorner;": "⌞",
		"Lleftarrow;": "⇚",
		"llhard;": "⥫",
		"lltri;": "◺",
		"Lmidot;": "Ŀ",
		"lmidot;": "ŀ",
		"lmoust;": "⎰",
		"lmoustache;": "⎰",
		"lnap;": "⪉",
		"lnapprox;": "⪉",
		"lnE;": "≨",
		"lne;": "⪇",
		"lneq;": "⪇",
		"lneqq;": "≨",
		"lnsim;": "⋦",
		"loang;": "⟬",
		"loarr;": "⇽",
		"lobrk;": "⟦",
		"LongLeftArrow;": "⟵",
		"Longleftarrow;": "⟸",
		"longleftarrow;": "⟵",
		"LongLeftRightArrow;": "⟷",
		"Longleftrightarrow;": "⟺",
		"longleftrightarrow;": "⟷",
		"longmapsto;": "⟼",
		"LongRightArrow;": "⟶",
		"Longrightarrow;": "⟹",
		"longrightarrow;": "⟶",
		"looparrowleft;": "↫",
		"looparrowright;": "↬",
		"lopar;": "⦅",
		"Lopf;": "𝕃",
		"lopf;": "𝕝",
		"loplus;": "⨭",
		"lotimes;": "⨴",
		"lowast;": "∗",
		"lowbar;": "_",
		"LowerLeftArrow;": "↙",
		"LowerRightArrow;": "↘",
		"loz;": "◊",
		"lozenge;": "◊",
		"lozf;": "⧫",
		"lpar;": "(",
		"lparlt;": "⦓",
		"lrarr;": "⇆",
		"lrcorner;": "⌟",
		"lrhar;": "⇋",
		"lrhard;": "⥭",
		"lrm;": "‎",
		"lrtri;": "⊿",
		"lsaquo;": "‹",
		"Lscr;": "ℒ",
		"lscr;": "𝓁",
		"Lsh;": "↰",
		"lsh;": "↰",
		"lsim;": "≲",
		"lsime;": "⪍",
		"lsimg;": "⪏",
		"lsqb;": "[",
		"lsquo;": "‘",
		"lsquor;": "‚",
		"Lstrok;": "Ł",
		"lstrok;": "ł",
		"LT;": "<",
		LT: "<",
		"Lt;": "≪",
		"lt;": "<",
		lt: "<",
		"ltcc;": "⪦",
		"ltcir;": "⩹",
		"ltdot;": "⋖",
		"lthree;": "⋋",
		"ltimes;": "⋉",
		"ltlarr;": "⥶",
		"ltquest;": "⩻",
		"ltri;": "◃",
		"ltrie;": "⊴",
		"ltrif;": "◂",
		"ltrPar;": "⦖",
		"lurdshar;": "⥊",
		"luruhar;": "⥦",
		"lvertneqq;": "≨︀",
		"lvnE;": "≨︀",
		"macr;": "¯",
		macr: "¯",
		"male;": "♂",
		"malt;": "✠",
		"maltese;": "✠",
		"Map;": "⤅",
		"map;": "↦",
		"mapsto;": "↦",
		"mapstodown;": "↧",
		"mapstoleft;": "↤",
		"mapstoup;": "↥",
		"marker;": "▮",
		"mcomma;": "⨩",
		"Mcy;": "М",
		"mcy;": "м",
		"mdash;": "—",
		"mDDot;": "∺",
		"measuredangle;": "∡",
		"MediumSpace;": " ",
		"Mellintrf;": "ℳ",
		"Mfr;": "𝔐",
		"mfr;": "𝔪",
		"mho;": "℧",
		"micro;": "µ",
		micro: "µ",
		"mid;": "∣",
		"midast;": "*",
		"midcir;": "⫰",
		"middot;": "·",
		middot: "·",
		"minus;": "−",
		"minusb;": "⊟",
		"minusd;": "∸",
		"minusdu;": "⨪",
		"MinusPlus;": "∓",
		"mlcp;": "⫛",
		"mldr;": "…",
		"mnplus;": "∓",
		"models;": "⊧",
		"Mopf;": "𝕄",
		"mopf;": "𝕞",
		"mp;": "∓",
		"Mscr;": "ℳ",
		"mscr;": "𝓂",
		"mstpos;": "∾",
		"Mu;": "Μ",
		"mu;": "μ",
		"multimap;": "⊸",
		"mumap;": "⊸",
		"nabla;": "∇",
		"Nacute;": "Ń",
		"nacute;": "ń",
		"nang;": "∠⃒",
		"nap;": "≉",
		"napE;": "⩰̸",
		"napid;": "≋̸",
		"napos;": "ŉ",
		"napprox;": "≉",
		"natur;": "♮",
		"natural;": "♮",
		"naturals;": "ℕ",
		"nbsp;": "\xA0",
		nbsp: "\xA0",
		"nbump;": "≎̸",
		"nbumpe;": "≏̸",
		"ncap;": "⩃",
		"Ncaron;": "Ň",
		"ncaron;": "ň",
		"Ncedil;": "Ņ",
		"ncedil;": "ņ",
		"ncong;": "≇",
		"ncongdot;": "⩭̸",
		"ncup;": "⩂",
		"Ncy;": "Н",
		"ncy;": "н",
		"ndash;": "–",
		"ne;": "≠",
		"nearhk;": "⤤",
		"neArr;": "⇗",
		"nearr;": "↗",
		"nearrow;": "↗",
		"nedot;": "≐̸",
		"NegativeMediumSpace;": "​",
		"NegativeThickSpace;": "​",
		"NegativeThinSpace;": "​",
		"NegativeVeryThinSpace;": "​",
		"nequiv;": "≢",
		"nesear;": "⤨",
		"nesim;": "≂̸",
		"NestedGreaterGreater;": "≫",
		"NestedLessLess;": "≪",
		"NewLine;": `
`,
		"nexist;": "∄",
		"nexists;": "∄",
		"Nfr;": "𝔑",
		"nfr;": "𝔫",
		"ngE;": "≧̸",
		"nge;": "≱",
		"ngeq;": "≱",
		"ngeqq;": "≧̸",
		"ngeqslant;": "⩾̸",
		"nges;": "⩾̸",
		"nGg;": "⋙̸",
		"ngsim;": "≵",
		"nGt;": "≫⃒",
		"ngt;": "≯",
		"ngtr;": "≯",
		"nGtv;": "≫̸",
		"nhArr;": "⇎",
		"nharr;": "↮",
		"nhpar;": "⫲",
		"ni;": "∋",
		"nis;": "⋼",
		"nisd;": "⋺",
		"niv;": "∋",
		"NJcy;": "Њ",
		"njcy;": "њ",
		"nlArr;": "⇍",
		"nlarr;": "↚",
		"nldr;": "‥",
		"nlE;": "≦̸",
		"nle;": "≰",
		"nLeftarrow;": "⇍",
		"nleftarrow;": "↚",
		"nLeftrightarrow;": "⇎",
		"nleftrightarrow;": "↮",
		"nleq;": "≰",
		"nleqq;": "≦̸",
		"nleqslant;": "⩽̸",
		"nles;": "⩽̸",
		"nless;": "≮",
		"nLl;": "⋘̸",
		"nlsim;": "≴",
		"nLt;": "≪⃒",
		"nlt;": "≮",
		"nltri;": "⋪",
		"nltrie;": "⋬",
		"nLtv;": "≪̸",
		"nmid;": "∤",
		"NoBreak;": "⁠",
		"NonBreakingSpace;": "\xA0",
		"Nopf;": "ℕ",
		"nopf;": "𝕟",
		"Not;": "⫬",
		"not;": "¬",
		not: "¬",
		"NotCongruent;": "≢",
		"NotCupCap;": "≭",
		"NotDoubleVerticalBar;": "∦",
		"NotElement;": "∉",
		"NotEqual;": "≠",
		"NotEqualTilde;": "≂̸",
		"NotExists;": "∄",
		"NotGreater;": "≯",
		"NotGreaterEqual;": "≱",
		"NotGreaterFullEqual;": "≧̸",
		"NotGreaterGreater;": "≫̸",
		"NotGreaterLess;": "≹",
		"NotGreaterSlantEqual;": "⩾̸",
		"NotGreaterTilde;": "≵",
		"NotHumpDownHump;": "≎̸",
		"NotHumpEqual;": "≏̸",
		"notin;": "∉",
		"notindot;": "⋵̸",
		"notinE;": "⋹̸",
		"notinva;": "∉",
		"notinvb;": "⋷",
		"notinvc;": "⋶",
		"NotLeftTriangle;": "⋪",
		"NotLeftTriangleBar;": "⧏̸",
		"NotLeftTriangleEqual;": "⋬",
		"NotLess;": "≮",
		"NotLessEqual;": "≰",
		"NotLessGreater;": "≸",
		"NotLessLess;": "≪̸",
		"NotLessSlantEqual;": "⩽̸",
		"NotLessTilde;": "≴",
		"NotNestedGreaterGreater;": "⪢̸",
		"NotNestedLessLess;": "⪡̸",
		"notni;": "∌",
		"notniva;": "∌",
		"notnivb;": "⋾",
		"notnivc;": "⋽",
		"NotPrecedes;": "⊀",
		"NotPrecedesEqual;": "⪯̸",
		"NotPrecedesSlantEqual;": "⋠",
		"NotReverseElement;": "∌",
		"NotRightTriangle;": "⋫",
		"NotRightTriangleBar;": "⧐̸",
		"NotRightTriangleEqual;": "⋭",
		"NotSquareSubset;": "⊏̸",
		"NotSquareSubsetEqual;": "⋢",
		"NotSquareSuperset;": "⊐̸",
		"NotSquareSupersetEqual;": "⋣",
		"NotSubset;": "⊂⃒",
		"NotSubsetEqual;": "⊈",
		"NotSucceeds;": "⊁",
		"NotSucceedsEqual;": "⪰̸",
		"NotSucceedsSlantEqual;": "⋡",
		"NotSucceedsTilde;": "≿̸",
		"NotSuperset;": "⊃⃒",
		"NotSupersetEqual;": "⊉",
		"NotTilde;": "≁",
		"NotTildeEqual;": "≄",
		"NotTildeFullEqual;": "≇",
		"NotTildeTilde;": "≉",
		"NotVerticalBar;": "∤",
		"npar;": "∦",
		"nparallel;": "∦",
		"nparsl;": "⫽⃥",
		"npart;": "∂̸",
		"npolint;": "⨔",
		"npr;": "⊀",
		"nprcue;": "⋠",
		"npre;": "⪯̸",
		"nprec;": "⊀",
		"npreceq;": "⪯̸",
		"nrArr;": "⇏",
		"nrarr;": "↛",
		"nrarrc;": "⤳̸",
		"nrarrw;": "↝̸",
		"nRightarrow;": "⇏",
		"nrightarrow;": "↛",
		"nrtri;": "⋫",
		"nrtrie;": "⋭",
		"nsc;": "⊁",
		"nsccue;": "⋡",
		"nsce;": "⪰̸",
		"Nscr;": "𝒩",
		"nscr;": "𝓃",
		"nshortmid;": "∤",
		"nshortparallel;": "∦",
		"nsim;": "≁",
		"nsime;": "≄",
		"nsimeq;": "≄",
		"nsmid;": "∤",
		"nspar;": "∦",
		"nsqsube;": "⋢",
		"nsqsupe;": "⋣",
		"nsub;": "⊄",
		"nsubE;": "⫅̸",
		"nsube;": "⊈",
		"nsubset;": "⊂⃒",
		"nsubseteq;": "⊈",
		"nsubseteqq;": "⫅̸",
		"nsucc;": "⊁",
		"nsucceq;": "⪰̸",
		"nsup;": "⊅",
		"nsupE;": "⫆̸",
		"nsupe;": "⊉",
		"nsupset;": "⊃⃒",
		"nsupseteq;": "⊉",
		"nsupseteqq;": "⫆̸",
		"ntgl;": "≹",
		"Ntilde;": "Ñ",
		Ntilde: "Ñ",
		"ntilde;": "ñ",
		ntilde: "ñ",
		"ntlg;": "≸",
		"ntriangleleft;": "⋪",
		"ntrianglelefteq;": "⋬",
		"ntriangleright;": "⋫",
		"ntrianglerighteq;": "⋭",
		"Nu;": "Ν",
		"nu;": "ν",
		"num;": "#",
		"numero;": "№",
		"numsp;": " ",
		"nvap;": "≍⃒",
		"nVDash;": "⊯",
		"nVdash;": "⊮",
		"nvDash;": "⊭",
		"nvdash;": "⊬",
		"nvge;": "≥⃒",
		"nvgt;": ">⃒",
		"nvHarr;": "⤄",
		"nvinfin;": "⧞",
		"nvlArr;": "⤂",
		"nvle;": "≤⃒",
		"nvlt;": "<⃒",
		"nvltrie;": "⊴⃒",
		"nvrArr;": "⤃",
		"nvrtrie;": "⊵⃒",
		"nvsim;": "∼⃒",
		"nwarhk;": "⤣",
		"nwArr;": "⇖",
		"nwarr;": "↖",
		"nwarrow;": "↖",
		"nwnear;": "⤧",
		"Oacute;": "Ó",
		Oacute: "Ó",
		"oacute;": "ó",
		oacute: "ó",
		"oast;": "⊛",
		"ocir;": "⊚",
		"Ocirc;": "Ô",
		Ocirc: "Ô",
		"ocirc;": "ô",
		ocirc: "ô",
		"Ocy;": "О",
		"ocy;": "о",
		"odash;": "⊝",
		"Odblac;": "Ő",
		"odblac;": "ő",
		"odiv;": "⨸",
		"odot;": "⊙",
		"odsold;": "⦼",
		"OElig;": "Œ",
		"oelig;": "œ",
		"ofcir;": "⦿",
		"Ofr;": "𝔒",
		"ofr;": "𝔬",
		"ogon;": "˛",
		"Ograve;": "Ò",
		Ograve: "Ò",
		"ograve;": "ò",
		ograve: "ò",
		"ogt;": "⧁",
		"ohbar;": "⦵",
		"ohm;": "Ω",
		"oint;": "∮",
		"olarr;": "↺",
		"olcir;": "⦾",
		"olcross;": "⦻",
		"oline;": "‾",
		"olt;": "⧀",
		"Omacr;": "Ō",
		"omacr;": "ō",
		"Omega;": "Ω",
		"omega;": "ω",
		"Omicron;": "Ο",
		"omicron;": "ο",
		"omid;": "⦶",
		"ominus;": "⊖",
		"Oopf;": "𝕆",
		"oopf;": "𝕠",
		"opar;": "⦷",
		"OpenCurlyDoubleQuote;": "“",
		"OpenCurlyQuote;": "‘",
		"operp;": "⦹",
		"oplus;": "⊕",
		"Or;": "⩔",
		"or;": "∨",
		"orarr;": "↻",
		"ord;": "⩝",
		"order;": "ℴ",
		"orderof;": "ℴ",
		"ordf;": "ª",
		ordf: "ª",
		"ordm;": "º",
		ordm: "º",
		"origof;": "⊶",
		"oror;": "⩖",
		"orslope;": "⩗",
		"orv;": "⩛",
		"oS;": "Ⓢ",
		"Oscr;": "𝒪",
		"oscr;": "ℴ",
		"Oslash;": "Ø",
		Oslash: "Ø",
		"oslash;": "ø",
		oslash: "ø",
		"osol;": "⊘",
		"Otilde;": "Õ",
		Otilde: "Õ",
		"otilde;": "õ",
		otilde: "õ",
		"Otimes;": "⨷",
		"otimes;": "⊗",
		"otimesas;": "⨶",
		"Ouml;": "Ö",
		Ouml: "Ö",
		"ouml;": "ö",
		ouml: "ö",
		"ovbar;": "⌽",
		"OverBar;": "‾",
		"OverBrace;": "⏞",
		"OverBracket;": "⎴",
		"OverParenthesis;": "⏜",
		"par;": "∥",
		"para;": "¶",
		para: "¶",
		"parallel;": "∥",
		"parsim;": "⫳",
		"parsl;": "⫽",
		"part;": "∂",
		"PartialD;": "∂",
		"Pcy;": "П",
		"pcy;": "п",
		"percnt;": "%",
		"period;": ".",
		"permil;": "‰",
		"perp;": "⊥",
		"pertenk;": "‱",
		"Pfr;": "𝔓",
		"pfr;": "𝔭",
		"Phi;": "Φ",
		"phi;": "φ",
		"phiv;": "ϕ",
		"phmmat;": "ℳ",
		"phone;": "☎",
		"Pi;": "Π",
		"pi;": "π",
		"pitchfork;": "⋔",
		"piv;": "ϖ",
		"planck;": "ℏ",
		"planckh;": "ℎ",
		"plankv;": "ℏ",
		"plus;": "+",
		"plusacir;": "⨣",
		"plusb;": "⊞",
		"pluscir;": "⨢",
		"plusdo;": "∔",
		"plusdu;": "⨥",
		"pluse;": "⩲",
		"PlusMinus;": "±",
		"plusmn;": "±",
		plusmn: "±",
		"plussim;": "⨦",
		"plustwo;": "⨧",
		"pm;": "±",
		"Poincareplane;": "ℌ",
		"pointint;": "⨕",
		"Popf;": "ℙ",
		"popf;": "𝕡",
		"pound;": "£",
		pound: "£",
		"Pr;": "⪻",
		"pr;": "≺",
		"prap;": "⪷",
		"prcue;": "≼",
		"prE;": "⪳",
		"pre;": "⪯",
		"prec;": "≺",
		"precapprox;": "⪷",
		"preccurlyeq;": "≼",
		"Precedes;": "≺",
		"PrecedesEqual;": "⪯",
		"PrecedesSlantEqual;": "≼",
		"PrecedesTilde;": "≾",
		"preceq;": "⪯",
		"precnapprox;": "⪹",
		"precneqq;": "⪵",
		"precnsim;": "⋨",
		"precsim;": "≾",
		"Prime;": "″",
		"prime;": "′",
		"primes;": "ℙ",
		"prnap;": "⪹",
		"prnE;": "⪵",
		"prnsim;": "⋨",
		"prod;": "∏",
		"Product;": "∏",
		"profalar;": "⌮",
		"profline;": "⌒",
		"profsurf;": "⌓",
		"prop;": "∝",
		"Proportion;": "∷",
		"Proportional;": "∝",
		"propto;": "∝",
		"prsim;": "≾",
		"prurel;": "⊰",
		"Pscr;": "𝒫",
		"pscr;": "𝓅",
		"Psi;": "Ψ",
		"psi;": "ψ",
		"puncsp;": " ",
		"Qfr;": "𝔔",
		"qfr;": "𝔮",
		"qint;": "⨌",
		"Qopf;": "ℚ",
		"qopf;": "𝕢",
		"qprime;": "⁗",
		"Qscr;": "𝒬",
		"qscr;": "𝓆",
		"quaternions;": "ℍ",
		"quatint;": "⨖",
		"quest;": "?",
		"questeq;": "≟",
		"QUOT;": "\"",
		QUOT: "\"",
		"quot;": "\"",
		quot: "\"",
		"rAarr;": "⇛",
		"race;": "∽̱",
		"Racute;": "Ŕ",
		"racute;": "ŕ",
		"radic;": "√",
		"raemptyv;": "⦳",
		"Rang;": "⟫",
		"rang;": "⟩",
		"rangd;": "⦒",
		"range;": "⦥",
		"rangle;": "⟩",
		"raquo;": "»",
		raquo: "»",
		"Rarr;": "↠",
		"rArr;": "⇒",
		"rarr;": "→",
		"rarrap;": "⥵",
		"rarrb;": "⇥",
		"rarrbfs;": "⤠",
		"rarrc;": "⤳",
		"rarrfs;": "⤞",
		"rarrhk;": "↪",
		"rarrlp;": "↬",
		"rarrpl;": "⥅",
		"rarrsim;": "⥴",
		"Rarrtl;": "⤖",
		"rarrtl;": "↣",
		"rarrw;": "↝",
		"rAtail;": "⤜",
		"ratail;": "⤚",
		"ratio;": "∶",
		"rationals;": "ℚ",
		"RBarr;": "⤐",
		"rBarr;": "⤏",
		"rbarr;": "⤍",
		"rbbrk;": "❳",
		"rbrace;": "}",
		"rbrack;": "]",
		"rbrke;": "⦌",
		"rbrksld;": "⦎",
		"rbrkslu;": "⦐",
		"Rcaron;": "Ř",
		"rcaron;": "ř",
		"Rcedil;": "Ŗ",
		"rcedil;": "ŗ",
		"rceil;": "⌉",
		"rcub;": "}",
		"Rcy;": "Р",
		"rcy;": "р",
		"rdca;": "⤷",
		"rdldhar;": "⥩",
		"rdquo;": "”",
		"rdquor;": "”",
		"rdsh;": "↳",
		"Re;": "ℜ",
		"real;": "ℜ",
		"realine;": "ℛ",
		"realpart;": "ℜ",
		"reals;": "ℝ",
		"rect;": "▭",
		"REG;": "®",
		REG: "®",
		"reg;": "®",
		reg: "®",
		"ReverseElement;": "∋",
		"ReverseEquilibrium;": "⇋",
		"ReverseUpEquilibrium;": "⥯",
		"rfisht;": "⥽",
		"rfloor;": "⌋",
		"Rfr;": "ℜ",
		"rfr;": "𝔯",
		"rHar;": "⥤",
		"rhard;": "⇁",
		"rharu;": "⇀",
		"rharul;": "⥬",
		"Rho;": "Ρ",
		"rho;": "ρ",
		"rhov;": "ϱ",
		"RightAngleBracket;": "⟩",
		"RightArrow;": "→",
		"Rightarrow;": "⇒",
		"rightarrow;": "→",
		"RightArrowBar;": "⇥",
		"RightArrowLeftArrow;": "⇄",
		"rightarrowtail;": "↣",
		"RightCeiling;": "⌉",
		"RightDoubleBracket;": "⟧",
		"RightDownTeeVector;": "⥝",
		"RightDownVector;": "⇂",
		"RightDownVectorBar;": "⥕",
		"RightFloor;": "⌋",
		"rightharpoondown;": "⇁",
		"rightharpoonup;": "⇀",
		"rightleftarrows;": "⇄",
		"rightleftharpoons;": "⇌",
		"rightrightarrows;": "⇉",
		"rightsquigarrow;": "↝",
		"RightTee;": "⊢",
		"RightTeeArrow;": "↦",
		"RightTeeVector;": "⥛",
		"rightthreetimes;": "⋌",
		"RightTriangle;": "⊳",
		"RightTriangleBar;": "⧐",
		"RightTriangleEqual;": "⊵",
		"RightUpDownVector;": "⥏",
		"RightUpTeeVector;": "⥜",
		"RightUpVector;": "↾",
		"RightUpVectorBar;": "⥔",
		"RightVector;": "⇀",
		"RightVectorBar;": "⥓",
		"ring;": "˚",
		"risingdotseq;": "≓",
		"rlarr;": "⇄",
		"rlhar;": "⇌",
		"rlm;": "‏",
		"rmoust;": "⎱",
		"rmoustache;": "⎱",
		"rnmid;": "⫮",
		"roang;": "⟭",
		"roarr;": "⇾",
		"robrk;": "⟧",
		"ropar;": "⦆",
		"Ropf;": "ℝ",
		"ropf;": "𝕣",
		"roplus;": "⨮",
		"rotimes;": "⨵",
		"RoundImplies;": "⥰",
		"rpar;": ")",
		"rpargt;": "⦔",
		"rppolint;": "⨒",
		"rrarr;": "⇉",
		"Rrightarrow;": "⇛",
		"rsaquo;": "›",
		"Rscr;": "ℛ",
		"rscr;": "𝓇",
		"Rsh;": "↱",
		"rsh;": "↱",
		"rsqb;": "]",
		"rsquo;": "’",
		"rsquor;": "’",
		"rthree;": "⋌",
		"rtimes;": "⋊",
		"rtri;": "▹",
		"rtrie;": "⊵",
		"rtrif;": "▸",
		"rtriltri;": "⧎",
		"RuleDelayed;": "⧴",
		"ruluhar;": "⥨",
		"rx;": "℞",
		"Sacute;": "Ś",
		"sacute;": "ś",
		"sbquo;": "‚",
		"Sc;": "⪼",
		"sc;": "≻",
		"scap;": "⪸",
		"Scaron;": "Š",
		"scaron;": "š",
		"sccue;": "≽",
		"scE;": "⪴",
		"sce;": "⪰",
		"Scedil;": "Ş",
		"scedil;": "ş",
		"Scirc;": "Ŝ",
		"scirc;": "ŝ",
		"scnap;": "⪺",
		"scnE;": "⪶",
		"scnsim;": "⋩",
		"scpolint;": "⨓",
		"scsim;": "≿",
		"Scy;": "С",
		"scy;": "с",
		"sdot;": "⋅",
		"sdotb;": "⊡",
		"sdote;": "⩦",
		"searhk;": "⤥",
		"seArr;": "⇘",
		"searr;": "↘",
		"searrow;": "↘",
		"sect;": "§",
		sect: "§",
		"semi;": ";",
		"seswar;": "⤩",
		"setminus;": "∖",
		"setmn;": "∖",
		"sext;": "✶",
		"Sfr;": "𝔖",
		"sfr;": "𝔰",
		"sfrown;": "⌢",
		"sharp;": "♯",
		"SHCHcy;": "Щ",
		"shchcy;": "щ",
		"SHcy;": "Ш",
		"shcy;": "ш",
		"ShortDownArrow;": "↓",
		"ShortLeftArrow;": "←",
		"shortmid;": "∣",
		"shortparallel;": "∥",
		"ShortRightArrow;": "→",
		"ShortUpArrow;": "↑",
		"shy;": "­",
		shy: "­",
		"Sigma;": "Σ",
		"sigma;": "σ",
		"sigmaf;": "ς",
		"sigmav;": "ς",
		"sim;": "∼",
		"simdot;": "⩪",
		"sime;": "≃",
		"simeq;": "≃",
		"simg;": "⪞",
		"simgE;": "⪠",
		"siml;": "⪝",
		"simlE;": "⪟",
		"simne;": "≆",
		"simplus;": "⨤",
		"simrarr;": "⥲",
		"slarr;": "←",
		"SmallCircle;": "∘",
		"smallsetminus;": "∖",
		"smashp;": "⨳",
		"smeparsl;": "⧤",
		"smid;": "∣",
		"smile;": "⌣",
		"smt;": "⪪",
		"smte;": "⪬",
		"smtes;": "⪬︀",
		"SOFTcy;": "Ь",
		"softcy;": "ь",
		"sol;": "/",
		"solb;": "⧄",
		"solbar;": "⌿",
		"Sopf;": "𝕊",
		"sopf;": "𝕤",
		"spades;": "♠",
		"spadesuit;": "♠",
		"spar;": "∥",
		"sqcap;": "⊓",
		"sqcaps;": "⊓︀",
		"sqcup;": "⊔",
		"sqcups;": "⊔︀",
		"Sqrt;": "√",
		"sqsub;": "⊏",
		"sqsube;": "⊑",
		"sqsubset;": "⊏",
		"sqsubseteq;": "⊑",
		"sqsup;": "⊐",
		"sqsupe;": "⊒",
		"sqsupset;": "⊐",
		"sqsupseteq;": "⊒",
		"squ;": "□",
		"Square;": "□",
		"square;": "□",
		"SquareIntersection;": "⊓",
		"SquareSubset;": "⊏",
		"SquareSubsetEqual;": "⊑",
		"SquareSuperset;": "⊐",
		"SquareSupersetEqual;": "⊒",
		"SquareUnion;": "⊔",
		"squarf;": "▪",
		"squf;": "▪",
		"srarr;": "→",
		"Sscr;": "𝒮",
		"sscr;": "𝓈",
		"ssetmn;": "∖",
		"ssmile;": "⌣",
		"sstarf;": "⋆",
		"Star;": "⋆",
		"star;": "☆",
		"starf;": "★",
		"straightepsilon;": "ϵ",
		"straightphi;": "ϕ",
		"strns;": "¯",
		"Sub;": "⋐",
		"sub;": "⊂",
		"subdot;": "⪽",
		"subE;": "⫅",
		"sube;": "⊆",
		"subedot;": "⫃",
		"submult;": "⫁",
		"subnE;": "⫋",
		"subne;": "⊊",
		"subplus;": "⪿",
		"subrarr;": "⥹",
		"Subset;": "⋐",
		"subset;": "⊂",
		"subseteq;": "⊆",
		"subseteqq;": "⫅",
		"SubsetEqual;": "⊆",
		"subsetneq;": "⊊",
		"subsetneqq;": "⫋",
		"subsim;": "⫇",
		"subsub;": "⫕",
		"subsup;": "⫓",
		"succ;": "≻",
		"succapprox;": "⪸",
		"succcurlyeq;": "≽",
		"Succeeds;": "≻",
		"SucceedsEqual;": "⪰",
		"SucceedsSlantEqual;": "≽",
		"SucceedsTilde;": "≿",
		"succeq;": "⪰",
		"succnapprox;": "⪺",
		"succneqq;": "⪶",
		"succnsim;": "⋩",
		"succsim;": "≿",
		"SuchThat;": "∋",
		"Sum;": "∑",
		"sum;": "∑",
		"sung;": "♪",
		"Sup;": "⋑",
		"sup;": "⊃",
		"sup1;": "¹",
		sup1: "¹",
		"sup2;": "²",
		sup2: "²",
		"sup3;": "³",
		sup3: "³",
		"supdot;": "⪾",
		"supdsub;": "⫘",
		"supE;": "⫆",
		"supe;": "⊇",
		"supedot;": "⫄",
		"Superset;": "⊃",
		"SupersetEqual;": "⊇",
		"suphsol;": "⟉",
		"suphsub;": "⫗",
		"suplarr;": "⥻",
		"supmult;": "⫂",
		"supnE;": "⫌",
		"supne;": "⊋",
		"supplus;": "⫀",
		"Supset;": "⋑",
		"supset;": "⊃",
		"supseteq;": "⊇",
		"supseteqq;": "⫆",
		"supsetneq;": "⊋",
		"supsetneqq;": "⫌",
		"supsim;": "⫈",
		"supsub;": "⫔",
		"supsup;": "⫖",
		"swarhk;": "⤦",
		"swArr;": "⇙",
		"swarr;": "↙",
		"swarrow;": "↙",
		"swnwar;": "⤪",
		"szlig;": "ß",
		szlig: "ß",
		"Tab;": "	",
		"target;": "⌖",
		"Tau;": "Τ",
		"tau;": "τ",
		"tbrk;": "⎴",
		"Tcaron;": "Ť",
		"tcaron;": "ť",
		"Tcedil;": "Ţ",
		"tcedil;": "ţ",
		"Tcy;": "Т",
		"tcy;": "т",
		"tdot;": "⃛",
		"telrec;": "⌕",
		"Tfr;": "𝔗",
		"tfr;": "𝔱",
		"there4;": "∴",
		"Therefore;": "∴",
		"therefore;": "∴",
		"Theta;": "Θ",
		"theta;": "θ",
		"thetasym;": "ϑ",
		"thetav;": "ϑ",
		"thickapprox;": "≈",
		"thicksim;": "∼",
		"ThickSpace;": "  ",
		"thinsp;": " ",
		"ThinSpace;": " ",
		"thkap;": "≈",
		"thksim;": "∼",
		"THORN;": "Þ",
		THORN: "Þ",
		"thorn;": "þ",
		thorn: "þ",
		"Tilde;": "∼",
		"tilde;": "˜",
		"TildeEqual;": "≃",
		"TildeFullEqual;": "≅",
		"TildeTilde;": "≈",
		"times;": "×",
		times: "×",
		"timesb;": "⊠",
		"timesbar;": "⨱",
		"timesd;": "⨰",
		"tint;": "∭",
		"toea;": "⤨",
		"top;": "⊤",
		"topbot;": "⌶",
		"topcir;": "⫱",
		"Topf;": "𝕋",
		"topf;": "𝕥",
		"topfork;": "⫚",
		"tosa;": "⤩",
		"tprime;": "‴",
		"TRADE;": "™",
		"trade;": "™",
		"triangle;": "▵",
		"triangledown;": "▿",
		"triangleleft;": "◃",
		"trianglelefteq;": "⊴",
		"triangleq;": "≜",
		"triangleright;": "▹",
		"trianglerighteq;": "⊵",
		"tridot;": "◬",
		"trie;": "≜",
		"triminus;": "⨺",
		"TripleDot;": "⃛",
		"triplus;": "⨹",
		"trisb;": "⧍",
		"tritime;": "⨻",
		"trpezium;": "⏢",
		"Tscr;": "𝒯",
		"tscr;": "𝓉",
		"TScy;": "Ц",
		"tscy;": "ц",
		"TSHcy;": "Ћ",
		"tshcy;": "ћ",
		"Tstrok;": "Ŧ",
		"tstrok;": "ŧ",
		"twixt;": "≬",
		"twoheadleftarrow;": "↞",
		"twoheadrightarrow;": "↠",
		"Uacute;": "Ú",
		Uacute: "Ú",
		"uacute;": "ú",
		uacute: "ú",
		"Uarr;": "↟",
		"uArr;": "⇑",
		"uarr;": "↑",
		"Uarrocir;": "⥉",
		"Ubrcy;": "Ў",
		"ubrcy;": "ў",
		"Ubreve;": "Ŭ",
		"ubreve;": "ŭ",
		"Ucirc;": "Û",
		Ucirc: "Û",
		"ucirc;": "û",
		ucirc: "û",
		"Ucy;": "У",
		"ucy;": "у",
		"udarr;": "⇅",
		"Udblac;": "Ű",
		"udblac;": "ű",
		"udhar;": "⥮",
		"ufisht;": "⥾",
		"Ufr;": "𝔘",
		"ufr;": "𝔲",
		"Ugrave;": "Ù",
		Ugrave: "Ù",
		"ugrave;": "ù",
		ugrave: "ù",
		"uHar;": "⥣",
		"uharl;": "↿",
		"uharr;": "↾",
		"uhblk;": "▀",
		"ulcorn;": "⌜",
		"ulcorner;": "⌜",
		"ulcrop;": "⌏",
		"ultri;": "◸",
		"Umacr;": "Ū",
		"umacr;": "ū",
		"uml;": "¨",
		uml: "¨",
		"UnderBar;": "_",
		"UnderBrace;": "⏟",
		"UnderBracket;": "⎵",
		"UnderParenthesis;": "⏝",
		"Union;": "⋃",
		"UnionPlus;": "⊎",
		"Uogon;": "Ų",
		"uogon;": "ų",
		"Uopf;": "𝕌",
		"uopf;": "𝕦",
		"UpArrow;": "↑",
		"Uparrow;": "⇑",
		"uparrow;": "↑",
		"UpArrowBar;": "⤒",
		"UpArrowDownArrow;": "⇅",
		"UpDownArrow;": "↕",
		"Updownarrow;": "⇕",
		"updownarrow;": "↕",
		"UpEquilibrium;": "⥮",
		"upharpoonleft;": "↿",
		"upharpoonright;": "↾",
		"uplus;": "⊎",
		"UpperLeftArrow;": "↖",
		"UpperRightArrow;": "↗",
		"Upsi;": "ϒ",
		"upsi;": "υ",
		"upsih;": "ϒ",
		"Upsilon;": "Υ",
		"upsilon;": "υ",
		"UpTee;": "⊥",
		"UpTeeArrow;": "↥",
		"upuparrows;": "⇈",
		"urcorn;": "⌝",
		"urcorner;": "⌝",
		"urcrop;": "⌎",
		"Uring;": "Ů",
		"uring;": "ů",
		"urtri;": "◹",
		"Uscr;": "𝒰",
		"uscr;": "𝓊",
		"utdot;": "⋰",
		"Utilde;": "Ũ",
		"utilde;": "ũ",
		"utri;": "▵",
		"utrif;": "▴",
		"uuarr;": "⇈",
		"Uuml;": "Ü",
		Uuml: "Ü",
		"uuml;": "ü",
		uuml: "ü",
		"uwangle;": "⦧",
		"vangrt;": "⦜",
		"varepsilon;": "ϵ",
		"varkappa;": "ϰ",
		"varnothing;": "∅",
		"varphi;": "ϕ",
		"varpi;": "ϖ",
		"varpropto;": "∝",
		"vArr;": "⇕",
		"varr;": "↕",
		"varrho;": "ϱ",
		"varsigma;": "ς",
		"varsubsetneq;": "⊊︀",
		"varsubsetneqq;": "⫋︀",
		"varsupsetneq;": "⊋︀",
		"varsupsetneqq;": "⫌︀",
		"vartheta;": "ϑ",
		"vartriangleleft;": "⊲",
		"vartriangleright;": "⊳",
		"Vbar;": "⫫",
		"vBar;": "⫨",
		"vBarv;": "⫩",
		"Vcy;": "В",
		"vcy;": "в",
		"VDash;": "⊫",
		"Vdash;": "⊩",
		"vDash;": "⊨",
		"vdash;": "⊢",
		"Vdashl;": "⫦",
		"Vee;": "⋁",
		"vee;": "∨",
		"veebar;": "⊻",
		"veeeq;": "≚",
		"vellip;": "⋮",
		"Verbar;": "‖",
		"verbar;": "|",
		"Vert;": "‖",
		"vert;": "|",
		"VerticalBar;": "∣",
		"VerticalLine;": "|",
		"VerticalSeparator;": "❘",
		"VerticalTilde;": "≀",
		"VeryThinSpace;": " ",
		"Vfr;": "𝔙",
		"vfr;": "𝔳",
		"vltri;": "⊲",
		"vnsub;": "⊂⃒",
		"vnsup;": "⊃⃒",
		"Vopf;": "𝕍",
		"vopf;": "𝕧",
		"vprop;": "∝",
		"vrtri;": "⊳",
		"Vscr;": "𝒱",
		"vscr;": "𝓋",
		"vsubnE;": "⫋︀",
		"vsubne;": "⊊︀",
		"vsupnE;": "⫌︀",
		"vsupne;": "⊋︀",
		"Vvdash;": "⊪",
		"vzigzag;": "⦚",
		"Wcirc;": "Ŵ",
		"wcirc;": "ŵ",
		"wedbar;": "⩟",
		"Wedge;": "⋀",
		"wedge;": "∧",
		"wedgeq;": "≙",
		"weierp;": "℘",
		"Wfr;": "𝔚",
		"wfr;": "𝔴",
		"Wopf;": "𝕎",
		"wopf;": "𝕨",
		"wp;": "℘",
		"wr;": "≀",
		"wreath;": "≀",
		"Wscr;": "𝒲",
		"wscr;": "𝓌",
		"xcap;": "⋂",
		"xcirc;": "◯",
		"xcup;": "⋃",
		"xdtri;": "▽",
		"Xfr;": "𝔛",
		"xfr;": "𝔵",
		"xhArr;": "⟺",
		"xharr;": "⟷",
		"Xi;": "Ξ",
		"xi;": "ξ",
		"xlArr;": "⟸",
		"xlarr;": "⟵",
		"xmap;": "⟼",
		"xnis;": "⋻",
		"xodot;": "⨀",
		"Xopf;": "𝕏",
		"xopf;": "𝕩",
		"xoplus;": "⨁",
		"xotime;": "⨂",
		"xrArr;": "⟹",
		"xrarr;": "⟶",
		"Xscr;": "𝒳",
		"xscr;": "𝓍",
		"xsqcup;": "⨆",
		"xuplus;": "⨄",
		"xutri;": "△",
		"xvee;": "⋁",
		"xwedge;": "⋀",
		"Yacute;": "Ý",
		Yacute: "Ý",
		"yacute;": "ý",
		yacute: "ý",
		"YAcy;": "Я",
		"yacy;": "я",
		"Ycirc;": "Ŷ",
		"ycirc;": "ŷ",
		"Ycy;": "Ы",
		"ycy;": "ы",
		"yen;": "¥",
		yen: "¥",
		"Yfr;": "𝔜",
		"yfr;": "𝔶",
		"YIcy;": "Ї",
		"yicy;": "ї",
		"Yopf;": "𝕐",
		"yopf;": "𝕪",
		"Yscr;": "𝒴",
		"yscr;": "𝓎",
		"YUcy;": "Ю",
		"yucy;": "ю",
		"Yuml;": "Ÿ",
		"yuml;": "ÿ",
		yuml: "ÿ",
		"Zacute;": "Ź",
		"zacute;": "ź",
		"Zcaron;": "Ž",
		"zcaron;": "ž",
		"Zcy;": "З",
		"zcy;": "з",
		"Zdot;": "Ż",
		"zdot;": "ż",
		"zeetrf;": "ℨ",
		"ZeroWidthSpace;": "​",
		"Zeta;": "Ζ",
		"zeta;": "ζ",
		"Zfr;": "ℨ",
		"zfr;": "𝔷",
		"ZHcy;": "Ж",
		"zhcy;": "ж",
		"zigrarr;": "⇝",
		"Zopf;": "ℤ",
		"zopf;": "𝕫",
		"Zscr;": "𝒵",
		"zscr;": "𝓏",
		"zwj;": "‍",
		"zwnj;": "‌"
	};
	function Ge(e, t) {
		if (e.length < t.length) return !1;
		for (let n = 0; n < t.length; n++) if (e[n] !== t[n]) return !1;
		return !0;
	}
	function wm(e, t) {
		const n = e.length - t.length;
		return n > 0 ? e.lastIndexOf(t) === n : n === 0 ? e === t : !1;
	}
	function Nl(e, t) {
		let n = "";
		for (; t > 0;) (t & 1) === 1 && (n += e), e += e, t = t >>> 1;
		return n;
	}
	const vm = 97, _m = 122, ym = 65, Tm = 90, Sm = 48, km = 57;
	function nn(e, t) {
		const n = e.charCodeAt(t);
		return vm <= n && n <= _m || ym <= n && n <= Tm || Sm <= n && n <= km;
	}
	function On(e) {
		return typeof e < "u";
	}
	function Lm(e) {
		if (e) return typeof e == "string" ? {
			kind: "markdown",
			value: e
		} : {
			kind: "markdown",
			value: e.value
		};
	}
	var Ml = class {
		isApplicable() {
			return !0;
		}
		constructor(e, t) {
			this.id = e, this._tags = [], this._tagMap = {}, this._valueSetMap = {}, this._tags = t.tags || [], this._globalAttributes = t.globalAttributes || [], this._tags.forEach((n) => {
				this._tagMap[n.name.toLowerCase()] = n;
			}), t.valueSets && t.valueSets.forEach((n) => {
				this._valueSetMap[n.name] = n.values;
			});
		}
		getId() {
			return this.id;
		}
		provideTags() {
			return this._tags;
		}
		provideAttributes(e) {
			const t = [], n = (r) => {
				t.push(r);
			}, i = this._tagMap[e.toLowerCase()];
			return i && i.attributes.forEach(n), this._globalAttributes.forEach(n), t;
		}
		provideValues(e, t) {
			const n = [];
			t = t.toLowerCase();
			const i = (s) => {
				s.forEach((a) => {
					a.name.toLowerCase() === t && (a.values && a.values.forEach((o) => {
						n.push(o);
					}), a.valueSet && this._valueSetMap[a.valueSet] && this._valueSetMap[a.valueSet].forEach((o) => {
						n.push(o);
					}));
				});
			}, r = this._tagMap[e.toLowerCase()];
			return r && i(r.attributes), i(this._globalAttributes), n;
		}
	};
	function it(e, t = {}, n) {
		const i = {
			kind: n ? "markdown" : "plaintext",
			value: ""
		};
		if (e.description && t.documentation !== !1) {
			const r = Lm(e.description);
			r && (i.value += r.value);
		}
		if (e.references && e.references.length > 0 && t.references !== !1 && (i.value.length && (i.value += `

`), n ? i.value += e.references.map((r) => `[${r.name}](${r.url})`).join(" | ") : i.value += e.references.map((r) => `${r.name}: ${r.url}`).join(`
`)), i.value !== "") return i;
	}
	var xm = class {
		constructor(e, t) {
			this.dataManager = e, this.readDirectory = t, this.atributeCompletions = [];
		}
		onHtmlAttributeValue(e) {
			this.dataManager.isPathAttribute(e.tag, e.attribute) && this.atributeCompletions.push(e);
		}
		async computeCompletions(e, t) {
			const n = {
				items: [],
				isIncomplete: !1
			};
			for (const i of this.atributeCompletions) {
				const r = Am(e.getText(i.range));
				if (Em(r)) if (r === "." || r === "..") n.isIncomplete = !0;
				else {
					const s = Nm(i.value, r, i.range), a = await this.providePathSuggestions(i.value, s, e, t);
					for (const o of a) n.items.push(o);
				}
			}
			return n;
		}
		async providePathSuggestions(e, t, n, i) {
			const r = e.substring(0, e.lastIndexOf("/") + 1);
			let s = i.resolveReference(r || ".", n.uri);
			if (s) try {
				const a = [], o = await this.readDirectory(s);
				for (const [l, c] of o) l.charCodeAt(0) !== Rm && a.push(Mm(l, c === dr.Directory, t));
				return a;
			} catch {}
			return [];
		}
	};
	const Rm = 46;
	function Am(e) {
		return Ge(e, "'") || Ge(e, "\"") ? e.slice(1, -1) : e;
	}
	function Em(e) {
		return !(Ge(e, "http") || Ge(e, "https") || Ge(e, "//"));
	}
	function Nm(e, t, n) {
		let i;
		const r = e.lastIndexOf("/");
		if (r === -1) i = Cm(n, 1, -1);
		else {
			const s = t.slice(r + 1), a = rn(n.end, -1 - s.length), o = s.indexOf(" ");
			let l;
			o !== -1 ? l = rn(a, o) : l = rn(n.end, -1), i = Y.create(a, l);
		}
		return i;
	}
	function Mm(e, t, n) {
		return t ? (e = e + "/", {
			label: e,
			kind: we.Folder,
			textEdit: ue.replace(n, e),
			command: {
				title: "Suggest",
				command: "editor.action.triggerSuggest"
			}
		}) : {
			label: e,
			kind: we.File,
			textEdit: ue.replace(n, e)
		};
	}
	function rn(e, t) {
		return ce.create(e.line, e.character + t);
	}
	function Cm(e, t, n) {
		const i = rn(e.start, t), r = rn(e.end, n);
		return Y.create(i, r);
	}
	var Im = class {
		constructor(e, t) {
			this.lsOptions = e, this.dataManager = t, this.completionParticipants = [];
		}
		setCompletionParticipants(e) {
			this.completionParticipants = e || [];
		}
		async doComplete2(e, t, n, i, r) {
			if (!this.lsOptions.fileSystemProvider || !this.lsOptions.fileSystemProvider.readDirectory) return this.doComplete(e, t, n, r);
			const s = new xm(this.dataManager, this.lsOptions.fileSystemProvider.readDirectory), a = this.completionParticipants;
			this.completionParticipants = [s].concat(a);
			const o = this.doComplete(e, t, n, r);
			try {
				const l = await s.computeCompletions(e, i);
				return {
					isIncomplete: o.isIncomplete || l.isIncomplete,
					items: l.items.concat(o.items)
				};
			} finally {
				this.completionParticipants = a;
			}
		}
		doComplete(e, t, n, i) {
			const r = this._doComplete(e, t, n, i);
			return this.convertCompletionList(r);
		}
		_doComplete(e, t, n, i) {
			const r = {
				isIncomplete: !1,
				items: []
			}, s = this.completionParticipants, a = this.dataManager.getDataProviders().filter((S) => S.isApplicable(e.languageId) && (!i || i[S.getId()] !== !1)), o = this.dataManager.getVoidElements(a), l = this.doesSupportMarkdown(), c = e.getText(), u = e.offsetAt(t), d = n.findNodeBefore(u);
			if (!d) return r;
			const m = ye(c, d.start);
			let f = "", p;
			function b(S, M = u) {
				return S > u && (S = u), {
					start: e.positionAt(S),
					end: e.positionAt(M)
				};
			}
			function y(S, M) {
				const I = b(S, M);
				return a.forEach((D) => {
					D.provideTags().forEach((P) => {
						r.items.push({
							label: P.name,
							kind: we.Property,
							documentation: it(P, void 0, l),
							textEdit: ue.replace(I, P.name),
							insertTextFormat: Ee.PlainText
						});
					});
				}), r;
			}
			function _(S) {
				let M = S;
				for (; M > 0;) {
					const I = c.charAt(M - 1);
					if (`
\r`.indexOf(I) >= 0) return c.substring(M, S);
					if (!Fn(I)) return null;
					M--;
				}
				return c.substring(0, S);
			}
			function T(S, M, I = u) {
				const D = b(S, I), P = Cl(c, I, $.WithinEndTag, U.EndTagClose) ? "" : ">";
				let W = d;
				for (M && (W = W.parent); W;) {
					const q = W.tag;
					if (q && (!W.closed || W.endTagStart && W.endTagStart > u)) {
						const B = {
							label: "/" + q,
							kind: we.Property,
							filterText: "/" + q,
							textEdit: ue.replace(D, "/" + q + P),
							insertTextFormat: Ee.PlainText
						}, Z = _(W.start), ee = _(S - 1);
						if (Z !== null && ee !== null && Z !== ee) {
							const ne = Z + "</" + q + P;
							B.textEdit = ue.replace(b(S - 1 - ee.length), ne), B.filterText = ee + "</" + q;
						}
						return r.items.push(B), r;
					}
					W = W.parent;
				}
				return M || a.forEach((q) => {
					q.provideTags().forEach((B) => {
						r.items.push({
							label: "/" + B.name,
							kind: we.Property,
							documentation: it(B, void 0, l),
							filterText: "/" + B.name + P,
							textEdit: ue.replace(D, "/" + B.name + P),
							insertTextFormat: Ee.PlainText
						});
					});
				}), r;
			}
			const L = (S, M) => {
				if (i && i.hideAutoCompleteProposals) return r;
				if (!this.dataManager.isVoidElement(M, o)) {
					const I = e.positionAt(S);
					r.items.push({
						label: "</" + M + ">",
						kind: we.Property,
						filterText: "</" + M + ">",
						textEdit: ue.insert(I, "$0</" + M + ">"),
						insertTextFormat: Ee.Snippet
					});
				}
				return r;
			};
			function z(S, M) {
				return y(S, M), T(S, !0, M), r;
			}
			function H() {
				const S = Object.create(null);
				return d.attributeNames.forEach((M) => {
					S[M] = !0;
				}), S;
			}
			function w(S, M = u) {
				let I = u;
				for (; I < M && c[I] !== "<";) I++;
				const D = c.substring(S, M), P = b(S, I);
				let W = "";
				if (!Cl(c, M, $.AfterAttributeName, U.DelimiterAssign)) {
					const B = i?.attributeDefaultValue ?? "doublequotes";
					B === "empty" ? W = "=$1" : B === "singlequotes" ? W = "='$1'" : W = "=\"$1\"";
				}
				const q = H();
				return q[D] = !1, a.forEach((B) => {
					B.provideAttributes(f).forEach((Z) => {
						if (q[Z.name]) return;
						q[Z.name] = !0;
						let ee = Z.name, ne;
						Z.valueSet !== "v" && W.length && (ee = ee + W, (Z.valueSet || Z.name === "style") && (ne = {
							title: "Suggest",
							command: "editor.action.triggerSuggest"
						})), r.items.push({
							label: Z.name,
							kind: Z.valueSet === "handler" ? we.Function : we.Value,
							documentation: it(Z, void 0, l),
							textEdit: ue.replace(P, ee),
							insertTextFormat: Ee.Snippet,
							command: ne
						});
					});
				}), g(P, q), r;
			}
			function g(S, M) {
				const I = "data-", D = {};
				D[I] = `${I}$1="$2"`;
				function P(W) {
					W.attributeNames.forEach((q) => {
						Ge(q, I) && !D[q] && !M[q] && (D[q] = q + "=\"$1\"");
					}), W.children.forEach((q) => P(q));
				}
				n && n.roots.forEach((W) => P(W)), Object.keys(D).forEach((W) => r.items.push({
					label: W,
					kind: we.Value,
					textEdit: ue.replace(S, D[W]),
					insertTextFormat: Ee.Snippet
				}));
			}
			function v(S, M = u) {
				let I, D, P;
				if (u > S && u <= M && zm(c[S])) {
					const W = S + 1;
					let q = M;
					M > S && c[M - 1] === c[S] && q--, I = b(Dm(c, u, W), Hm(c, u, q)), P = u >= W && u <= q ? c.substring(W, u) : "", D = !1;
				} else I = b(S, M), P = c.substring(S, u), D = !0;
				if (s.length > 0) {
					const W = f.toLowerCase(), q = p.toLowerCase(), B = b(S, M);
					for (const Z of s) Z.onHtmlAttributeValue && Z.onHtmlAttributeValue({
						document: e,
						position: t,
						tag: W,
						attribute: q,
						value: P,
						range: B
					});
				}
				return a.forEach((W) => {
					W.provideValues(f, p).forEach((q) => {
						const B = D ? "\"" + q.name + "\"" : q.name;
						r.items.push({
							label: q.name,
							filterText: B,
							kind: we.Unit,
							documentation: it(q, void 0, l),
							textEdit: ue.replace(I, B),
							insertTextFormat: Ee.PlainText
						});
					});
				}), k(), r;
			}
			function E(S) {
				return u === m.getTokenEnd() && (R = m.scan(), R === S && m.getTokenOffset() === u) ? m.getTokenEnd() : u;
			}
			function C() {
				for (const S of s) S.onHtmlContent && S.onHtmlContent({
					document: e,
					position: t
				});
				return k();
			}
			function k() {
				let S = u - 1, M = t.character;
				for (; S >= 0 && nn(c, S);) S--, M--;
				if (S >= 0 && c[S] === "&") {
					const I = Y.create(ce.create(t.line, M - 1), t);
					for (const D in tn) if (wm(D, ";")) {
						const P = "&" + D;
						r.items.push({
							label: P,
							kind: we.Keyword,
							documentation: Ae("Character entity representing '{0}'", tn[D]),
							textEdit: ue.replace(I, P),
							insertTextFormat: Ee.PlainText
						});
					}
				}
				return r;
			}
			function N(S, M) {
				const I = b(S, M);
				r.items.push({
					label: "!DOCTYPE",
					kind: we.Property,
					documentation: "A preamble for an HTML document.",
					textEdit: ue.replace(I, "!DOCTYPE html>"),
					insertTextFormat: Ee.PlainText
				});
			}
			let R = m.scan();
			for (; R !== U.EOS && m.getTokenOffset() <= u;) {
				switch (R) {
					case U.StartTagOpen:
						if (m.getTokenEnd() === u) {
							const S = E(U.StartTag);
							return t.line === 0 && N(u, S), z(u, S);
						}
						break;
					case U.StartTag:
						if (m.getTokenOffset() <= u && u <= m.getTokenEnd()) return y(m.getTokenOffset(), m.getTokenEnd());
						f = m.getTokenText();
						break;
					case U.AttributeName:
						if (m.getTokenOffset() <= u && u <= m.getTokenEnd()) return w(m.getTokenOffset(), m.getTokenEnd());
						p = m.getTokenText();
						break;
					case U.DelimiterAssign:
						if (m.getTokenEnd() === u) return v(u, E(U.AttributeValue));
						break;
					case U.AttributeValue:
						if (m.getTokenOffset() <= u && u <= m.getTokenEnd()) return v(m.getTokenOffset(), m.getTokenEnd());
						break;
					case U.Whitespace:
						if (u <= m.getTokenEnd()) switch (m.getScannerState()) {
							case $.AfterOpeningStartTag: return z(m.getTokenOffset(), E(U.StartTag));
							case $.WithinTag:
							case $.AfterAttributeName: return w(m.getTokenEnd());
							case $.BeforeAttributeValue: return v(m.getTokenEnd());
							case $.AfterOpeningEndTag: return T(m.getTokenOffset() - 1, !1);
							case $.WithinContent: return C();
						}
						break;
					case U.EndTagOpen:
						if (u <= m.getTokenEnd()) return T(m.getTokenOffset() + 1, !1, E(U.EndTag));
						break;
					case U.EndTag:
						if (u <= m.getTokenEnd()) {
							let S = m.getTokenOffset() - 1;
							for (; S >= 0;) {
								const M = c.charAt(S);
								if (M === "/") return T(S, !1, m.getTokenEnd());
								if (!Fn(M)) break;
								S--;
							}
						}
						break;
					case U.StartTagClose:
						if (u <= m.getTokenEnd() && f) return L(m.getTokenEnd(), f);
						break;
					case U.Content:
						if (u <= m.getTokenEnd()) return C();
						break;
					default: if (u <= m.getTokenEnd()) return r;
				}
				R = m.scan();
			}
			return r;
		}
		doQuoteComplete(e, t, n, i) {
			const r = e.offsetAt(t);
			if (r <= 0) return null;
			const s = i?.attributeDefaultValue ?? "doublequotes";
			if (s === "empty" || e.getText().charAt(r - 1) !== "=") return null;
			const a = s === "doublequotes" ? "\"$1\"" : "'$1'", o = n.findNodeBefore(r);
			if (o && o.attributes && o.start < r && (!o.endTagStart || o.endTagStart > r)) {
				const l = ye(e.getText(), o.start);
				let c = l.scan();
				for (; c !== U.EOS && l.getTokenEnd() <= r;) {
					if (c === U.AttributeName && l.getTokenEnd() === r - 1) return c = l.scan(), c !== U.DelimiterAssign || (c = l.scan(), c === U.Unknown || c === U.AttributeValue) ? null : a;
					c = l.scan();
				}
			}
			return null;
		}
		doTagComplete(e, t, n) {
			const i = e.offsetAt(t);
			if (i <= 0) return null;
			const r = e.getText().charAt(i - 1);
			if (r === ">") {
				const s = this.dataManager.getVoidElements(e.languageId), a = n.findNodeBefore(i);
				if (a && a.tag && !this.dataManager.isVoidElement(a.tag, s) && a.start < i && (!a.endTagStart || a.endTagStart > i)) {
					const o = ye(e.getText(), a.start);
					let l = o.scan();
					for (; l !== U.EOS && o.getTokenEnd() <= i;) {
						if (l === U.StartTagClose && o.getTokenEnd() === i) return `$0</${a.tag}>`;
						l = o.scan();
					}
				}
			} else if (r === "/") {
				let s = n.findNodeBefore(i);
				for (; s && s.closed && !(s.endTagStart && s.endTagStart > i);) s = s.parent;
				if (s && s.tag) {
					const a = ye(e.getText(), s.start);
					let o = a.scan();
					for (; o !== U.EOS && a.getTokenEnd() <= i;) {
						if (o === U.EndTagOpen && a.getTokenEnd() === i) return e.getText().charAt(i) !== ">" ? `${s.tag}>` : s.tag;
						o = a.scan();
					}
				}
			}
			return null;
		}
		convertCompletionList(e) {
			return this.doesSupportMarkdown() || e.items.forEach((t) => {
				t.documentation && typeof t.documentation != "string" && (t.documentation = {
					kind: "plaintext",
					value: t.documentation.value
				});
			}), e;
		}
		doesSupportMarkdown() {
			if (!On(this.supportsMarkdown)) {
				if (!On(this.lsOptions.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
				const e = this.lsOptions.clientCapabilities.textDocument?.completion?.completionItem?.documentationFormat;
				this.supportsMarkdown = Array.isArray(e) && e.indexOf(qe.Markdown) !== -1;
			}
			return this.supportsMarkdown;
		}
	};
	function zm(e) {
		return /^["']*$/.test(e);
	}
	function Fn(e) {
		return /^\s*$/.test(e);
	}
	function Cl(e, t, n, i) {
		const r = ye(e, t, n);
		let s = r.scan();
		for (; s === U.Whitespace;) s = r.scan();
		return s === i;
	}
	function Dm(e, t, n) {
		for (; t > n && !Fn(e[t - 1]);) t--;
		return t;
	}
	function Hm(e, t, n) {
		for (; t < n && !Fn(e[t]);) t++;
		return t;
	}
	var Um = class {
		constructor(e, t) {
			this.lsOptions = e, this.dataManager = t;
		}
		doHover(e, t, n, i) {
			const r = this.convertContents.bind(this), s = this.doesSupportMarkdown(), a = e.offsetAt(t), o = n.findNodeAt(a), l = e.getText();
			if (!o || !o.tag) return null;
			const c = this.dataManager.getDataProviders().filter((w) => w.isApplicable(e.languageId));
			function u(w, g, v) {
				for (const E of c) {
					let C = null;
					if (E.provideTags().forEach((k) => {
						if (k.name.toLowerCase() === w.toLowerCase()) {
							let N = it(k, i, s);
							N || (N = {
								kind: s ? "markdown" : "plaintext",
								value: ""
							}), C = {
								contents: N,
								range: g
							};
						}
					}), C) return C.contents = r(C.contents), C;
				}
				return null;
			}
			function d(w, g, v) {
				for (const E of c) {
					let C = null;
					if (E.provideAttributes(w).forEach((k) => {
						if (g === k.name && k.description) {
							const N = it(k, i, s);
							N ? C = {
								contents: N,
								range: v
							} : C = null;
						}
					}), C) return C.contents = r(C.contents), C;
				}
				return null;
			}
			function m(w, g, v, E) {
				for (const C of c) {
					let k = null;
					if (C.provideValues(w, g).forEach((N) => {
						if (v === N.name && N.description) {
							const R = it(N, i, s);
							R ? k = {
								contents: R,
								range: E
							} : k = null;
						}
					}), k) return k.contents = r(k.contents), k;
				}
				return null;
			}
			function f(w, g) {
				let v = y(w);
				for (const E in tn) {
					let C = null;
					if (v === "&" + E) {
						let k = tn[E].charCodeAt(0).toString(16).toUpperCase(), N = "U+";
						if (k.length < 4) {
							const S = 4 - k.length;
							let M = 0;
							for (; M < S;) N += "0", M += 1;
						}
						N += k;
						const R = Ae("Character entity representing '{0}', unicode equivalent '{1}'", tn[E], N);
						R ? C = {
							contents: R,
							range: g
						} : C = null;
					}
					if (C) return C.contents = r(C.contents), C;
				}
				return null;
			}
			function p(w, g) {
				const v = ye(e.getText(), g);
				let E = v.scan();
				for (; E !== U.EOS && (v.getTokenEnd() < a || v.getTokenEnd() === a && E !== w);) E = v.scan();
				return E === w && a <= v.getTokenEnd() ? {
					start: e.positionAt(v.getTokenOffset()),
					end: e.positionAt(v.getTokenEnd())
				} : null;
			}
			function b() {
				let w = a - 1, g = t.character;
				for (; w >= 0 && nn(l, w);) w--, g--;
				let v = w + 1, E = g;
				for (; nn(l, v);) v++, E++;
				if (w >= 0 && l[w] === "&") {
					let C = null;
					return l[v] === ";" ? C = Y.create(ce.create(t.line, g), ce.create(t.line, E + 1)) : C = Y.create(ce.create(t.line, g), ce.create(t.line, E)), C;
				}
				return null;
			}
			function y(w) {
				let g = a - 1, v = "&";
				for (; g >= 0 && nn(w, g);) g--;
				for (g = g + 1; nn(w, g);) v += w[g], g += 1;
				return v += ";", v;
			}
			if (o.endTagStart && a >= o.endTagStart) {
				const w = p(U.EndTag, o.endTagStart);
				return w ? u(o.tag, w) : null;
			}
			const _ = p(U.StartTag, o.start);
			if (_) return u(o.tag, _);
			const T = p(U.AttributeName, o.start);
			if (T) return d(o.tag, e.getText(T), T);
			const L = b();
			if (L) return f(l, L);
			function z(w, g) {
				const v = ye(e.getText(), w);
				let E = v.scan(), C;
				for (; E !== U.EOS && v.getTokenEnd() <= g;) E = v.scan(), E === U.AttributeName && (C = v.getTokenText());
				return C;
			}
			const H = p(U.AttributeValue, o.start);
			if (H) {
				const w = o.tag, g = Pm(e.getText(H)), v = z(o.start, e.offsetAt(H.start));
				if (v) return m(w, v, g, H);
			}
			return null;
		}
		convertContents(e) {
			if (!this.doesSupportMarkdown()) {
				if (typeof e == "string") return e;
				if ("kind" in e) return {
					kind: "plaintext",
					value: e.value
				};
				if (Array.isArray(e)) e.map((t) => typeof t == "string" ? t : t.value);
				else return e.value;
			}
			return e;
		}
		doesSupportMarkdown() {
			if (!On(this.supportsMarkdown)) {
				if (!On(this.lsOptions.clientCapabilities)) return this.supportsMarkdown = !0, this.supportsMarkdown;
				const e = this.lsOptions.clientCapabilities?.textDocument?.hover?.contentFormat;
				this.supportsMarkdown = Array.isArray(e) && e.indexOf(qe.Markdown) !== -1;
			}
			return this.supportsMarkdown;
		}
	};
	function Pm(e) {
		return e.length <= 1 ? e.replace(/['"]/, "") : ((e[0] === "'" || e[0] === "\"") && (e = e.slice(1)), (e[e.length - 1] === "'" || e[e.length - 1] === "\"") && (e = e.slice(0, -1)), e);
	}
	function Wm(e, t) {
		return e;
	}
	var Il;
	(function() {
		var e = [
			,
			,
			(function(i) {
				function r(o) {
					this.__parent = o, this.__character_count = 0, this.__indent_count = -1, this.__alignment_count = 0, this.__wrap_point_index = 0, this.__wrap_point_character_count = 0, this.__wrap_point_indent_count = -1, this.__wrap_point_alignment_count = 0, this.__items = [];
				}
				r.prototype.clone_empty = function() {
					var o = new r(this.__parent);
					return o.set_indent(this.__indent_count, this.__alignment_count), o;
				}, r.prototype.item = function(o) {
					return o < 0 ? this.__items[this.__items.length + o] : this.__items[o];
				}, r.prototype.has_match = function(o) {
					for (var l = this.__items.length - 1; l >= 0; l--) if (this.__items[l].match(o)) return !0;
					return !1;
				}, r.prototype.set_indent = function(o, l) {
					this.is_empty() && (this.__indent_count = o || 0, this.__alignment_count = l || 0, this.__character_count = this.__parent.get_indent_size(this.__indent_count, this.__alignment_count));
				}, r.prototype._set_wrap_point = function() {
					this.__parent.wrap_line_length && (this.__wrap_point_index = this.__items.length, this.__wrap_point_character_count = this.__character_count, this.__wrap_point_indent_count = this.__parent.next_line.__indent_count, this.__wrap_point_alignment_count = this.__parent.next_line.__alignment_count);
				}, r.prototype._should_wrap = function() {
					return this.__wrap_point_index && this.__character_count > this.__parent.wrap_line_length && this.__wrap_point_character_count > this.__parent.next_line.__character_count;
				}, r.prototype._allow_wrap = function() {
					if (this._should_wrap()) {
						this.__parent.add_new_line();
						var o = this.__parent.current_line;
						return o.set_indent(this.__wrap_point_indent_count, this.__wrap_point_alignment_count), o.__items = this.__items.slice(this.__wrap_point_index), this.__items = this.__items.slice(0, this.__wrap_point_index), o.__character_count += this.__character_count - this.__wrap_point_character_count, this.__character_count = this.__wrap_point_character_count, o.__items[0] === " " && (o.__items.splice(0, 1), o.__character_count -= 1), !0;
					}
					return !1;
				}, r.prototype.is_empty = function() {
					return this.__items.length === 0;
				}, r.prototype.last = function() {
					return this.is_empty() ? null : this.__items[this.__items.length - 1];
				}, r.prototype.push = function(o) {
					this.__items.push(o);
					var l = o.lastIndexOf(`
`);
					l !== -1 ? this.__character_count = o.length - l : this.__character_count += o.length;
				}, r.prototype.pop = function() {
					var o = null;
					return this.is_empty() || (o = this.__items.pop(), this.__character_count -= o.length), o;
				}, r.prototype._remove_indent = function() {
					this.__indent_count > 0 && (this.__indent_count -= 1, this.__character_count -= this.__parent.indent_size);
				}, r.prototype._remove_wrap_indent = function() {
					this.__wrap_point_indent_count > 0 && (this.__wrap_point_indent_count -= 1);
				}, r.prototype.trim = function() {
					for (; this.last() === " ";) this.__items.pop(), this.__character_count -= 1;
				}, r.prototype.toString = function() {
					var o = "";
					return this.is_empty() ? this.__parent.indent_empty_lines && (o = this.__parent.get_indent_string(this.__indent_count)) : (o = this.__parent.get_indent_string(this.__indent_count, this.__alignment_count), o += this.__items.join("")), o;
				};
				function s(o, l) {
					this.__cache = [""], this.__indent_size = o.indent_size, this.__indent_string = o.indent_char, o.indent_with_tabs || (this.__indent_string = new Array(o.indent_size + 1).join(o.indent_char)), l = l || "", o.indent_level > 0 && (l = new Array(o.indent_level + 1).join(this.__indent_string)), this.__base_string = l, this.__base_string_length = l.length;
				}
				s.prototype.get_indent_size = function(o, l) {
					var c = this.__base_string_length;
					return l = l || 0, o < 0 && (c = 0), c += o * this.__indent_size, c += l, c;
				}, s.prototype.get_indent_string = function(o, l) {
					var c = this.__base_string;
					return l = l || 0, o < 0 && (o = 0, c = ""), l += o * this.__indent_size, this.__ensure_cache(l), c += this.__cache[l], c;
				}, s.prototype.__ensure_cache = function(o) {
					for (; o >= this.__cache.length;) this.__add_column();
				}, s.prototype.__add_column = function() {
					var o = this.__cache.length, l = 0, c = "";
					this.__indent_size && o >= this.__indent_size && (l = Math.floor(o / this.__indent_size), o -= l * this.__indent_size, c = new Array(l + 1).join(this.__indent_string)), o && (c += new Array(o + 1).join(" ")), this.__cache.push(c);
				};
				function a(o, l) {
					this.__indent_cache = new s(o, l), this.raw = !1, this._end_with_newline = o.end_with_newline, this.indent_size = o.indent_size, this.wrap_line_length = o.wrap_line_length, this.indent_empty_lines = o.indent_empty_lines, this.__lines = [], this.previous_line = null, this.current_line = null, this.next_line = new r(this), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1, this.__add_outputline();
				}
				a.prototype.__add_outputline = function() {
					this.previous_line = this.current_line, this.current_line = this.next_line.clone_empty(), this.__lines.push(this.current_line);
				}, a.prototype.get_line_number = function() {
					return this.__lines.length;
				}, a.prototype.get_indent_string = function(o, l) {
					return this.__indent_cache.get_indent_string(o, l);
				}, a.prototype.get_indent_size = function(o, l) {
					return this.__indent_cache.get_indent_size(o, l);
				}, a.prototype.is_empty = function() {
					return !this.previous_line && this.current_line.is_empty();
				}, a.prototype.add_new_line = function(o) {
					return this.is_empty() || !o && this.just_added_newline() ? !1 : (this.raw || this.__add_outputline(), !0);
				}, a.prototype.get_code = function(o) {
					this.trim(!0);
					var l = this.current_line.pop();
					l && (l[l.length - 1] === `
` && (l = l.replace(/\n+$/g, "")), this.current_line.push(l)), this._end_with_newline && this.__add_outputline();
					var c = this.__lines.join(`
`);
					return o !== `
` && (c = c.replace(/[\n]/g, o)), c;
				}, a.prototype.set_wrap_point = function() {
					this.current_line._set_wrap_point();
				}, a.prototype.set_indent = function(o, l) {
					return o = o || 0, l = l || 0, this.next_line.set_indent(o, l), this.__lines.length > 1 ? (this.current_line.set_indent(o, l), !0) : (this.current_line.set_indent(), !1);
				}, a.prototype.add_raw_token = function(o) {
					for (var l = 0; l < o.newlines; l++) this.__add_outputline();
					this.current_line.set_indent(-1), this.current_line.push(o.whitespace_before), this.current_line.push(o.text), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1;
				}, a.prototype.add_token = function(o) {
					this.__add_space_before_token(), this.current_line.push(o), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = this.current_line._allow_wrap();
				}, a.prototype.__add_space_before_token = function() {
					this.space_before_token && !this.just_added_newline() && (this.non_breaking_space || this.set_wrap_point(), this.current_line.push(" "));
				}, a.prototype.remove_indent = function(o) {
					for (var l = this.__lines.length; o < l;) this.__lines[o]._remove_indent(), o++;
					this.current_line._remove_wrap_indent();
				}, a.prototype.trim = function(o) {
					for (o = o === void 0 ? !1 : o, this.current_line.trim(); o && this.__lines.length > 1 && this.current_line.is_empty();) this.__lines.pop(), this.current_line = this.__lines[this.__lines.length - 1], this.current_line.trim();
					this.previous_line = this.__lines.length > 1 ? this.__lines[this.__lines.length - 2] : null;
				}, a.prototype.just_added_newline = function() {
					return this.current_line.is_empty();
				}, a.prototype.just_added_blankline = function() {
					return this.is_empty() || this.current_line.is_empty() && this.previous_line.is_empty();
				}, a.prototype.ensure_empty_line_above = function(o, l) {
					for (var c = this.__lines.length - 2; c >= 0;) {
						var u = this.__lines[c];
						if (u.is_empty()) break;
						if (u.item(0).indexOf(o) !== 0 && u.item(-1) !== l) {
							this.__lines.splice(c + 1, 0, new r(this)), this.previous_line = this.__lines[this.__lines.length - 2];
							break;
						}
						c--;
					}
				}, i.exports.Output = a;
			}),
			,
			,
			,
			(function(i) {
				function r(o, l) {
					this.raw_options = s(o, l), this.disabled = this._get_boolean("disabled"), this.eol = this._get_characters("eol", "auto"), this.end_with_newline = this._get_boolean("end_with_newline"), this.indent_size = this._get_number("indent_size", 4), this.indent_char = this._get_characters("indent_char", " "), this.indent_level = this._get_number("indent_level"), this.preserve_newlines = this._get_boolean("preserve_newlines", !0), this.max_preserve_newlines = this._get_number("max_preserve_newlines", 32786), this.preserve_newlines || (this.max_preserve_newlines = 0), this.indent_with_tabs = this._get_boolean("indent_with_tabs", this.indent_char === "	"), this.indent_with_tabs && (this.indent_char = "	", this.indent_size === 1 && (this.indent_size = 4)), this.wrap_line_length = this._get_number("wrap_line_length", this._get_number("max_char")), this.indent_empty_lines = this._get_boolean("indent_empty_lines"), this.templating = this._get_selection_list("templating", [
						"auto",
						"none",
						"angular",
						"django",
						"erb",
						"handlebars",
						"php",
						"smarty"
					], ["auto"]);
				}
				r.prototype._get_array = function(o, l) {
					var c = this.raw_options[o], u = l || [];
					return typeof c == "object" ? c !== null && typeof c.concat == "function" && (u = c.concat()) : typeof c == "string" && (u = c.split(/[^a-zA-Z0-9_\/\-]+/)), u;
				}, r.prototype._get_boolean = function(o, l) {
					var c = this.raw_options[o];
					return c === void 0 ? !!l : !!c;
				}, r.prototype._get_characters = function(o, l) {
					var c = this.raw_options[o], u = l || "";
					return typeof c == "string" && (u = c.replace(/\\r/, "\r").replace(/\\n/, `
`).replace(/\\t/, "	")), u;
				}, r.prototype._get_number = function(o, l) {
					var c = this.raw_options[o];
					l = parseInt(l, 10), isNaN(l) && (l = 0);
					var u = parseInt(c, 10);
					return isNaN(u) && (u = l), u;
				}, r.prototype._get_selection = function(o, l, c) {
					var u = this._get_selection_list(o, l, c);
					if (u.length !== 1) throw new Error("Invalid Option Value: The option '" + o + `' can only be one of the following values:
` + l + `
You passed in: '` + this.raw_options[o] + "'");
					return u[0];
				}, r.prototype._get_selection_list = function(o, l, c) {
					if (!l || l.length === 0) throw new Error("Selection list cannot be empty.");
					if (c = c || [l[0]], !this._is_valid_selection(c, l)) throw new Error("Invalid Default Value!");
					var u = this._get_array(o, c);
					if (!this._is_valid_selection(u, l)) throw new Error("Invalid Option Value: The option '" + o + `' can contain only the following values:
` + l + `
You passed in: '` + this.raw_options[o] + "'");
					return u;
				}, r.prototype._is_valid_selection = function(o, l) {
					return o.length && l.length && !o.some(function(c) {
						return l.indexOf(c) === -1;
					});
				};
				function s(o, l) {
					var c = {};
					o = a(o);
					var u;
					for (u in o) u !== l && (c[u] = o[u]);
					if (l && o[l]) for (u in o[l]) c[u] = o[l][u];
					return c;
				}
				function a(o) {
					var l = {}, c;
					for (c in o) {
						var u = c.replace(/-/g, "_");
						l[u] = o[c];
					}
					return l;
				}
				i.exports.Options = r, i.exports.normalizeOpts = a, i.exports.mergeOpts = s;
			}),
			,
			(function(i) {
				var r = RegExp.prototype.hasOwnProperty("sticky");
				function s(a) {
					this.__input = a || "", this.__input_length = this.__input.length, this.__position = 0;
				}
				s.prototype.restart = function() {
					this.__position = 0;
				}, s.prototype.back = function() {
					this.__position > 0 && (this.__position -= 1);
				}, s.prototype.hasNext = function() {
					return this.__position < this.__input_length;
				}, s.prototype.next = function() {
					var a = null;
					return this.hasNext() && (a = this.__input.charAt(this.__position), this.__position += 1), a;
				}, s.prototype.peek = function(a) {
					var o = null;
					return a = a || 0, a += this.__position, a >= 0 && a < this.__input_length && (o = this.__input.charAt(a)), o;
				}, s.prototype.__match = function(a, o) {
					a.lastIndex = o;
					var l = a.exec(this.__input);
					return l && !(r && a.sticky) && l.index !== o && (l = null), l;
				}, s.prototype.test = function(a, o) {
					return o = o || 0, o += this.__position, o >= 0 && o < this.__input_length ? !!this.__match(a, o) : !1;
				}, s.prototype.testChar = function(a, o) {
					var l = this.peek(o);
					return a.lastIndex = 0, l !== null && a.test(l);
				}, s.prototype.match = function(a) {
					var o = this.__match(a, this.__position);
					return o ? this.__position += o[0].length : o = null, o;
				}, s.prototype.read = function(a, o, l) {
					var c = "", u;
					return a && (u = this.match(a), u && (c += u[0])), o && (u || !a) && (c += this.readUntil(o, l)), c;
				}, s.prototype.readUntil = function(a, o) {
					var l = "", c = this.__position;
					a.lastIndex = this.__position;
					var u = a.exec(this.__input);
					return u ? (c = u.index, o && (c += u[0].length)) : c = this.__input_length, l = this.__input.substring(this.__position, c), this.__position = c, l;
				}, s.prototype.readUntilAfter = function(a) {
					return this.readUntil(a, !0);
				}, s.prototype.get_regexp = function(a, o) {
					var l = null, c = "g";
					return o && r && (c = "y"), typeof a == "string" && a !== "" ? l = new RegExp(a, c) : a && (l = new RegExp(a.source, c)), l;
				}, s.prototype.get_literal_regexp = function(a) {
					return RegExp(a.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"));
				}, s.prototype.peekUntilAfter = function(a) {
					var o = this.__position, l = this.readUntilAfter(a);
					return this.__position = o, l;
				}, s.prototype.lookBack = function(a) {
					var o = this.__position - 1;
					return o >= a.length && this.__input.substring(o - a.length, o).toLowerCase() === a;
				}, i.exports.InputScanner = s;
			}),
			,
			,
			,
			,
			(function(i) {
				function r(s, a) {
					s = typeof s == "string" ? s : s.source, a = typeof a == "string" ? a : a.source, this.__directives_block_pattern = new RegExp(s + / beautify( \w+[:]\w+)+ /.source + a, "g"), this.__directive_pattern = / (\w+)[:](\w+)/g, this.__directives_end_ignore_pattern = new RegExp(s + /\sbeautify\signore:end\s/.source + a, "g");
				}
				r.prototype.get_directives = function(s) {
					if (!s.match(this.__directives_block_pattern)) return null;
					var a = {};
					this.__directive_pattern.lastIndex = 0;
					for (var o = this.__directive_pattern.exec(s); o;) a[o[1]] = o[2], o = this.__directive_pattern.exec(s);
					return a;
				}, r.prototype.readIgnored = function(s) {
					return s.readUntilAfter(this.__directives_end_ignore_pattern);
				}, i.exports.Directives = r;
			}),
			,
			(function(i, r, s) {
				var a = s(16).Beautifier, o = s(17).Options;
				function l(c, u) {
					return new a(c, u).beautify();
				}
				i.exports = l, i.exports.defaultOptions = function() {
					return new o();
				};
			}),
			(function(i, r, s) {
				var a = s(17).Options, o = s(2).Output, l = s(8).InputScanner, c = new (s(13)).Directives(/\/\*/, /\*\//), u = /\r\n|[\r\n]/, d = /\r\n|[\r\n]/g, m = /\s/, f = /(?:\s|\n)+/g, p = /\/\*(?:[\s\S]*?)((?:\*\/)|$)/g, b = /\/\/(?:[^\n\r\u2028\u2029]*)/g;
				function y(_, T) {
					this._source_text = _ || "", this._options = new a(T), this._ch = null, this._input = null, this.NESTED_AT_RULE = {
						page: !0,
						"font-face": !0,
						keyframes: !0,
						media: !0,
						supports: !0,
						document: !0
					}, this.CONDITIONAL_GROUP_RULE = {
						media: !0,
						supports: !0,
						document: !0
					}, this.NON_SEMICOLON_NEWLINE_PROPERTY = ["grid-template-areas", "grid-template"];
				}
				y.prototype.eatString = function(_) {
					var T = "";
					for (this._ch = this._input.next(); this._ch;) {
						if (T += this._ch, this._ch === "\\") T += this._input.next();
						else if (_.indexOf(this._ch) !== -1 || this._ch === `
`) break;
						this._ch = this._input.next();
					}
					return T;
				}, y.prototype.eatWhitespace = function(_) {
					for (var T = m.test(this._input.peek()), L = 0; m.test(this._input.peek());) this._ch = this._input.next(), _ && this._ch === `
` && (L === 0 || L < this._options.max_preserve_newlines) && (L++, this._output.add_new_line(!0));
					return T;
				}, y.prototype.foundNestedPseudoClass = function() {
					for (var _ = 0, T = 1, L = this._input.peek(T); L;) {
						if (L === "{") return !0;
						if (L === "(") _ += 1;
						else if (L === ")") {
							if (_ === 0) return !1;
							_ -= 1;
						} else if (L === ";" || L === "}") return !1;
						T++, L = this._input.peek(T);
					}
					return !1;
				}, y.prototype.print_string = function(_) {
					this._output.set_indent(this._indentLevel), this._output.non_breaking_space = !0, this._output.add_token(_);
				}, y.prototype.preserveSingleSpace = function(_) {
					_ && (this._output.space_before_token = !0);
				}, y.prototype.indent = function() {
					this._indentLevel++;
				}, y.prototype.outdent = function() {
					this._indentLevel > 0 && this._indentLevel--;
				}, y.prototype.beautify = function() {
					if (this._options.disabled) return this._source_text;
					var _ = this._source_text, T = this._options.eol;
					T === "auto" && (T = `
`, _ && u.test(_ || "") && (T = _.match(u)[0])), _ = _.replace(d, `
`);
					var L = _.match(/^[\t ]*/)[0];
					this._output = new o(this._options, L), this._input = new l(_), this._indentLevel = 0, this._nestedLevel = 0, this._ch = null;
					for (var z = 0, H = !1, w = !1, g = !1, v = !1, E = !1, C = this._ch, k = !1, N, R, S; N = this._input.read(f), R = N !== "", S = C, this._ch = this._input.next(), this._ch === "\\" && this._input.hasNext() && (this._ch += this._input.next()), C = this._ch, this._ch;) if (this._ch === "/" && this._input.peek() === "*") {
						this._output.add_new_line(), this._input.back();
						var M = this._input.read(p), I = c.get_directives(M);
						I && I.ignore === "start" && (M += c.readIgnored(this._input)), this.print_string(M), this.eatWhitespace(!0), this._output.add_new_line();
					} else if (this._ch === "/" && this._input.peek() === "/") this._output.space_before_token = !0, this._input.back(), this.print_string(this._input.read(b)), this.eatWhitespace(!0);
					else if (this._ch === "$") {
						this.preserveSingleSpace(R), this.print_string(this._ch);
						var D = this._input.peekUntilAfter(/[: ,;{}()[\]\/='"]/g);
						D.match(/[ :]$/) && (D = this.eatString(": ").replace(/\s+$/, ""), this.print_string(D), this._output.space_before_token = !0), z === 0 && D.indexOf(":") !== -1 && (w = !0, this.indent());
					} else if (this._ch === "@") if (this.preserveSingleSpace(R), this._input.peek() === "{") this.print_string(this._ch + this.eatString("}"));
					else {
						this.print_string(this._ch);
						var P = this._input.peekUntilAfter(/[: ,;{}()[\]\/='"]/g);
						P.match(/[ :]$/) && (P = this.eatString(": ").replace(/\s+$/, ""), this.print_string(P), this._output.space_before_token = !0), z === 0 && P.indexOf(":") !== -1 ? (w = !0, this.indent()) : P in this.NESTED_AT_RULE ? (this._nestedLevel += 1, P in this.CONDITIONAL_GROUP_RULE && (g = !0)) : z === 0 && !w && (v = !0);
					}
					else if (this._ch === "#" && this._input.peek() === "{") this.preserveSingleSpace(R), this.print_string(this._ch + this.eatString("}"));
					else if (this._ch === "{") w && (w = !1, this.outdent()), v = !1, g ? (g = !1, H = this._indentLevel >= this._nestedLevel) : H = this._indentLevel >= this._nestedLevel - 1, this._options.newline_between_rules && H && this._output.previous_line && this._output.previous_line.item(-1) !== "{" && this._output.ensure_empty_line_above("/", ","), this._output.space_before_token = !0, this._options.brace_style === "expand" ? (this._output.add_new_line(), this.print_string(this._ch), this.indent(), this._output.set_indent(this._indentLevel)) : (S === "(" ? this._output.space_before_token = !1 : S !== "," && this.indent(), this.print_string(this._ch)), this.eatWhitespace(!0), this._output.add_new_line();
					else if (this._ch === "}") this.outdent(), this._output.add_new_line(), S === "{" && this._output.trim(!0), w && (this.outdent(), w = !1), this.print_string(this._ch), H = !1, this._nestedLevel && this._nestedLevel--, this.eatWhitespace(!0), this._output.add_new_line(), this._options.newline_between_rules && !this._output.just_added_blankline() && this._input.peek() !== "}" && this._output.add_new_line(!0), this._input.peek() === ")" && (this._output.trim(!0), this._options.brace_style === "expand" && this._output.add_new_line(!0));
					else if (this._ch === ":") {
						for (var W = 0; W < this.NON_SEMICOLON_NEWLINE_PROPERTY.length; W++) if (this._input.lookBack(this.NON_SEMICOLON_NEWLINE_PROPERTY[W])) {
							k = !0;
							break;
						}
						(H || g) && !(this._input.lookBack("&") || this.foundNestedPseudoClass()) && !this._input.lookBack("(") && !v && z === 0 ? (this.print_string(":"), w || (w = !0, this._output.space_before_token = !0, this.eatWhitespace(!0), this.indent())) : (this._input.lookBack(" ") && (this._output.space_before_token = !0), this._input.peek() === ":" ? (this._ch = this._input.next(), this.print_string("::")) : this.print_string(":"));
					} else if (this._ch === "\"" || this._ch === "'") {
						var q = S === "\"" || S === "'";
						this.preserveSingleSpace(q || R), this.print_string(this._ch + this.eatString(this._ch)), this.eatWhitespace(!0);
					} else if (this._ch === ";") k = !1, z === 0 ? (w && (this.outdent(), w = !1), v = !1, this.print_string(this._ch), this.eatWhitespace(!0), this._input.peek() !== "/" && this._output.add_new_line()) : (this.print_string(this._ch), this.eatWhitespace(!0), this._output.space_before_token = !0);
					else if (this._ch === "(") if (this._input.lookBack("url")) this.print_string(this._ch), this.eatWhitespace(), z++, this.indent(), this._ch = this._input.next(), this._ch === ")" || this._ch === "\"" || this._ch === "'" ? this._input.back() : this._ch && (this.print_string(this._ch + this.eatString(")")), z && (z--, this.outdent()));
					else {
						var B = !1;
						this._input.lookBack("with") && (B = !0), this.preserveSingleSpace(R || B), this.print_string(this._ch), w && S === "$" && this._options.selector_separator_newline ? (this._output.add_new_line(), E = !0) : (this.eatWhitespace(), z++, this.indent());
					}
					else if (this._ch === ")") z && (z--, this.outdent()), E && this._input.peek() === ";" && this._options.selector_separator_newline && (E = !1, this.outdent(), this._output.add_new_line()), this.print_string(this._ch);
					else if (this._ch === ",") this.print_string(this._ch), this.eatWhitespace(!0), this._options.selector_separator_newline && (!w || E) && z === 0 && !v ? this._output.add_new_line() : this._output.space_before_token = !0;
					else if ((this._ch === ">" || this._ch === "+" || this._ch === "~") && !w && z === 0) this._options.space_around_combinator ? (this._output.space_before_token = !0, this.print_string(this._ch), this._output.space_before_token = !0) : (this.print_string(this._ch), this.eatWhitespace(), this._ch && m.test(this._ch) && (this._ch = ""));
					else if (this._ch === "]") this.print_string(this._ch);
					else if (this._ch === "[") this.preserveSingleSpace(R), this.print_string(this._ch);
					else if (this._ch === "=") this.eatWhitespace(), this.print_string("="), m.test(this._ch) && (this._ch = "");
					else if (this._ch === "!" && !this._input.lookBack("\\")) this._output.space_before_token = !0, this.print_string(this._ch);
					else {
						var Z = S === "\"" || S === "'";
						this.preserveSingleSpace(Z || R), this.print_string(this._ch), !this._output.just_added_newline() && this._input.peek() === `
` && k && this._output.add_new_line();
					}
					return this._output.get_code(T);
				}, i.exports.Beautifier = y;
			}),
			(function(i, r, s) {
				var a = s(6).Options;
				function o(l) {
					a.call(this, l, "css"), this.selector_separator_newline = this._get_boolean("selector_separator_newline", !0), this.newline_between_rules = this._get_boolean("newline_between_rules", !0);
					var c = this._get_boolean("space_around_selector_separator");
					this.space_around_combinator = this._get_boolean("space_around_combinator") || c;
					var u = this._get_selection_list("brace_style", [
						"collapse",
						"expand",
						"end-expand",
						"none",
						"preserve-inline"
					]);
					this.brace_style = "collapse";
					for (var d = 0; d < u.length; d++) u[d] !== "expand" ? this.brace_style = "collapse" : this.brace_style = u[d];
				}
				o.prototype = new a(), i.exports.Options = o;
			})
		], t = {};
		function n(i) {
			var r = t[i];
			if (r !== void 0) return r.exports;
			var s = t[i] = { exports: {} };
			return e[i](s, s.exports, n), s.exports;
		}
		Il = n(15);
	})();
	var qm = Il, zl;
	(function() {
		var e = [
			,
			,
			(function(i) {
				function r(o) {
					this.__parent = o, this.__character_count = 0, this.__indent_count = -1, this.__alignment_count = 0, this.__wrap_point_index = 0, this.__wrap_point_character_count = 0, this.__wrap_point_indent_count = -1, this.__wrap_point_alignment_count = 0, this.__items = [];
				}
				r.prototype.clone_empty = function() {
					var o = new r(this.__parent);
					return o.set_indent(this.__indent_count, this.__alignment_count), o;
				}, r.prototype.item = function(o) {
					return o < 0 ? this.__items[this.__items.length + o] : this.__items[o];
				}, r.prototype.has_match = function(o) {
					for (var l = this.__items.length - 1; l >= 0; l--) if (this.__items[l].match(o)) return !0;
					return !1;
				}, r.prototype.set_indent = function(o, l) {
					this.is_empty() && (this.__indent_count = o || 0, this.__alignment_count = l || 0, this.__character_count = this.__parent.get_indent_size(this.__indent_count, this.__alignment_count));
				}, r.prototype._set_wrap_point = function() {
					this.__parent.wrap_line_length && (this.__wrap_point_index = this.__items.length, this.__wrap_point_character_count = this.__character_count, this.__wrap_point_indent_count = this.__parent.next_line.__indent_count, this.__wrap_point_alignment_count = this.__parent.next_line.__alignment_count);
				}, r.prototype._should_wrap = function() {
					return this.__wrap_point_index && this.__character_count > this.__parent.wrap_line_length && this.__wrap_point_character_count > this.__parent.next_line.__character_count;
				}, r.prototype._allow_wrap = function() {
					if (this._should_wrap()) {
						this.__parent.add_new_line();
						var o = this.__parent.current_line;
						return o.set_indent(this.__wrap_point_indent_count, this.__wrap_point_alignment_count), o.__items = this.__items.slice(this.__wrap_point_index), this.__items = this.__items.slice(0, this.__wrap_point_index), o.__character_count += this.__character_count - this.__wrap_point_character_count, this.__character_count = this.__wrap_point_character_count, o.__items[0] === " " && (o.__items.splice(0, 1), o.__character_count -= 1), !0;
					}
					return !1;
				}, r.prototype.is_empty = function() {
					return this.__items.length === 0;
				}, r.prototype.last = function() {
					return this.is_empty() ? null : this.__items[this.__items.length - 1];
				}, r.prototype.push = function(o) {
					this.__items.push(o);
					var l = o.lastIndexOf(`
`);
					l !== -1 ? this.__character_count = o.length - l : this.__character_count += o.length;
				}, r.prototype.pop = function() {
					var o = null;
					return this.is_empty() || (o = this.__items.pop(), this.__character_count -= o.length), o;
				}, r.prototype._remove_indent = function() {
					this.__indent_count > 0 && (this.__indent_count -= 1, this.__character_count -= this.__parent.indent_size);
				}, r.prototype._remove_wrap_indent = function() {
					this.__wrap_point_indent_count > 0 && (this.__wrap_point_indent_count -= 1);
				}, r.prototype.trim = function() {
					for (; this.last() === " ";) this.__items.pop(), this.__character_count -= 1;
				}, r.prototype.toString = function() {
					var o = "";
					return this.is_empty() ? this.__parent.indent_empty_lines && (o = this.__parent.get_indent_string(this.__indent_count)) : (o = this.__parent.get_indent_string(this.__indent_count, this.__alignment_count), o += this.__items.join("")), o;
				};
				function s(o, l) {
					this.__cache = [""], this.__indent_size = o.indent_size, this.__indent_string = o.indent_char, o.indent_with_tabs || (this.__indent_string = new Array(o.indent_size + 1).join(o.indent_char)), l = l || "", o.indent_level > 0 && (l = new Array(o.indent_level + 1).join(this.__indent_string)), this.__base_string = l, this.__base_string_length = l.length;
				}
				s.prototype.get_indent_size = function(o, l) {
					var c = this.__base_string_length;
					return l = l || 0, o < 0 && (c = 0), c += o * this.__indent_size, c += l, c;
				}, s.prototype.get_indent_string = function(o, l) {
					var c = this.__base_string;
					return l = l || 0, o < 0 && (o = 0, c = ""), l += o * this.__indent_size, this.__ensure_cache(l), c += this.__cache[l], c;
				}, s.prototype.__ensure_cache = function(o) {
					for (; o >= this.__cache.length;) this.__add_column();
				}, s.prototype.__add_column = function() {
					var o = this.__cache.length, l = 0, c = "";
					this.__indent_size && o >= this.__indent_size && (l = Math.floor(o / this.__indent_size), o -= l * this.__indent_size, c = new Array(l + 1).join(this.__indent_string)), o && (c += new Array(o + 1).join(" ")), this.__cache.push(c);
				};
				function a(o, l) {
					this.__indent_cache = new s(o, l), this.raw = !1, this._end_with_newline = o.end_with_newline, this.indent_size = o.indent_size, this.wrap_line_length = o.wrap_line_length, this.indent_empty_lines = o.indent_empty_lines, this.__lines = [], this.previous_line = null, this.current_line = null, this.next_line = new r(this), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1, this.__add_outputline();
				}
				a.prototype.__add_outputline = function() {
					this.previous_line = this.current_line, this.current_line = this.next_line.clone_empty(), this.__lines.push(this.current_line);
				}, a.prototype.get_line_number = function() {
					return this.__lines.length;
				}, a.prototype.get_indent_string = function(o, l) {
					return this.__indent_cache.get_indent_string(o, l);
				}, a.prototype.get_indent_size = function(o, l) {
					return this.__indent_cache.get_indent_size(o, l);
				}, a.prototype.is_empty = function() {
					return !this.previous_line && this.current_line.is_empty();
				}, a.prototype.add_new_line = function(o) {
					return this.is_empty() || !o && this.just_added_newline() ? !1 : (this.raw || this.__add_outputline(), !0);
				}, a.prototype.get_code = function(o) {
					this.trim(!0);
					var l = this.current_line.pop();
					l && (l[l.length - 1] === `
` && (l = l.replace(/\n+$/g, "")), this.current_line.push(l)), this._end_with_newline && this.__add_outputline();
					var c = this.__lines.join(`
`);
					return o !== `
` && (c = c.replace(/[\n]/g, o)), c;
				}, a.prototype.set_wrap_point = function() {
					this.current_line._set_wrap_point();
				}, a.prototype.set_indent = function(o, l) {
					return o = o || 0, l = l || 0, this.next_line.set_indent(o, l), this.__lines.length > 1 ? (this.current_line.set_indent(o, l), !0) : (this.current_line.set_indent(), !1);
				}, a.prototype.add_raw_token = function(o) {
					for (var l = 0; l < o.newlines; l++) this.__add_outputline();
					this.current_line.set_indent(-1), this.current_line.push(o.whitespace_before), this.current_line.push(o.text), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = !1;
				}, a.prototype.add_token = function(o) {
					this.__add_space_before_token(), this.current_line.push(o), this.space_before_token = !1, this.non_breaking_space = !1, this.previous_token_wrapped = this.current_line._allow_wrap();
				}, a.prototype.__add_space_before_token = function() {
					this.space_before_token && !this.just_added_newline() && (this.non_breaking_space || this.set_wrap_point(), this.current_line.push(" "));
				}, a.prototype.remove_indent = function(o) {
					for (var l = this.__lines.length; o < l;) this.__lines[o]._remove_indent(), o++;
					this.current_line._remove_wrap_indent();
				}, a.prototype.trim = function(o) {
					for (o = o === void 0 ? !1 : o, this.current_line.trim(); o && this.__lines.length > 1 && this.current_line.is_empty();) this.__lines.pop(), this.current_line = this.__lines[this.__lines.length - 1], this.current_line.trim();
					this.previous_line = this.__lines.length > 1 ? this.__lines[this.__lines.length - 2] : null;
				}, a.prototype.just_added_newline = function() {
					return this.current_line.is_empty();
				}, a.prototype.just_added_blankline = function() {
					return this.is_empty() || this.current_line.is_empty() && this.previous_line.is_empty();
				}, a.prototype.ensure_empty_line_above = function(o, l) {
					for (var c = this.__lines.length - 2; c >= 0;) {
						var u = this.__lines[c];
						if (u.is_empty()) break;
						if (u.item(0).indexOf(o) !== 0 && u.item(-1) !== l) {
							this.__lines.splice(c + 1, 0, new r(this)), this.previous_line = this.__lines[this.__lines.length - 2];
							break;
						}
						c--;
					}
				}, i.exports.Output = a;
			}),
			(function(i) {
				function r(s, a, o, l) {
					this.type = s, this.text = a, this.comments_before = null, this.newlines = o || 0, this.whitespace_before = l || "", this.parent = null, this.next = null, this.previous = null, this.opened = null, this.closed = null, this.directives = null;
				}
				i.exports.Token = r;
			}),
			,
			,
			(function(i) {
				function r(o, l) {
					this.raw_options = s(o, l), this.disabled = this._get_boolean("disabled"), this.eol = this._get_characters("eol", "auto"), this.end_with_newline = this._get_boolean("end_with_newline"), this.indent_size = this._get_number("indent_size", 4), this.indent_char = this._get_characters("indent_char", " "), this.indent_level = this._get_number("indent_level"), this.preserve_newlines = this._get_boolean("preserve_newlines", !0), this.max_preserve_newlines = this._get_number("max_preserve_newlines", 32786), this.preserve_newlines || (this.max_preserve_newlines = 0), this.indent_with_tabs = this._get_boolean("indent_with_tabs", this.indent_char === "	"), this.indent_with_tabs && (this.indent_char = "	", this.indent_size === 1 && (this.indent_size = 4)), this.wrap_line_length = this._get_number("wrap_line_length", this._get_number("max_char")), this.indent_empty_lines = this._get_boolean("indent_empty_lines"), this.templating = this._get_selection_list("templating", [
						"auto",
						"none",
						"angular",
						"django",
						"erb",
						"handlebars",
						"php",
						"smarty"
					], ["auto"]);
				}
				r.prototype._get_array = function(o, l) {
					var c = this.raw_options[o], u = l || [];
					return typeof c == "object" ? c !== null && typeof c.concat == "function" && (u = c.concat()) : typeof c == "string" && (u = c.split(/[^a-zA-Z0-9_\/\-]+/)), u;
				}, r.prototype._get_boolean = function(o, l) {
					var c = this.raw_options[o];
					return c === void 0 ? !!l : !!c;
				}, r.prototype._get_characters = function(o, l) {
					var c = this.raw_options[o], u = l || "";
					return typeof c == "string" && (u = c.replace(/\\r/, "\r").replace(/\\n/, `
`).replace(/\\t/, "	")), u;
				}, r.prototype._get_number = function(o, l) {
					var c = this.raw_options[o];
					l = parseInt(l, 10), isNaN(l) && (l = 0);
					var u = parseInt(c, 10);
					return isNaN(u) && (u = l), u;
				}, r.prototype._get_selection = function(o, l, c) {
					var u = this._get_selection_list(o, l, c);
					if (u.length !== 1) throw new Error("Invalid Option Value: The option '" + o + `' can only be one of the following values:
` + l + `
You passed in: '` + this.raw_options[o] + "'");
					return u[0];
				}, r.prototype._get_selection_list = function(o, l, c) {
					if (!l || l.length === 0) throw new Error("Selection list cannot be empty.");
					if (c = c || [l[0]], !this._is_valid_selection(c, l)) throw new Error("Invalid Default Value!");
					var u = this._get_array(o, c);
					if (!this._is_valid_selection(u, l)) throw new Error("Invalid Option Value: The option '" + o + `' can contain only the following values:
` + l + `
You passed in: '` + this.raw_options[o] + "'");
					return u;
				}, r.prototype._is_valid_selection = function(o, l) {
					return o.length && l.length && !o.some(function(c) {
						return l.indexOf(c) === -1;
					});
				};
				function s(o, l) {
					var c = {};
					o = a(o);
					var u;
					for (u in o) u !== l && (c[u] = o[u]);
					if (l && o[l]) for (u in o[l]) c[u] = o[l][u];
					return c;
				}
				function a(o) {
					var l = {}, c;
					for (c in o) {
						var u = c.replace(/-/g, "_");
						l[u] = o[c];
					}
					return l;
				}
				i.exports.Options = r, i.exports.normalizeOpts = a, i.exports.mergeOpts = s;
			}),
			,
			(function(i) {
				var r = RegExp.prototype.hasOwnProperty("sticky");
				function s(a) {
					this.__input = a || "", this.__input_length = this.__input.length, this.__position = 0;
				}
				s.prototype.restart = function() {
					this.__position = 0;
				}, s.prototype.back = function() {
					this.__position > 0 && (this.__position -= 1);
				}, s.prototype.hasNext = function() {
					return this.__position < this.__input_length;
				}, s.prototype.next = function() {
					var a = null;
					return this.hasNext() && (a = this.__input.charAt(this.__position), this.__position += 1), a;
				}, s.prototype.peek = function(a) {
					var o = null;
					return a = a || 0, a += this.__position, a >= 0 && a < this.__input_length && (o = this.__input.charAt(a)), o;
				}, s.prototype.__match = function(a, o) {
					a.lastIndex = o;
					var l = a.exec(this.__input);
					return l && !(r && a.sticky) && l.index !== o && (l = null), l;
				}, s.prototype.test = function(a, o) {
					return o = o || 0, o += this.__position, o >= 0 && o < this.__input_length ? !!this.__match(a, o) : !1;
				}, s.prototype.testChar = function(a, o) {
					var l = this.peek(o);
					return a.lastIndex = 0, l !== null && a.test(l);
				}, s.prototype.match = function(a) {
					var o = this.__match(a, this.__position);
					return o ? this.__position += o[0].length : o = null, o;
				}, s.prototype.read = function(a, o, l) {
					var c = "", u;
					return a && (u = this.match(a), u && (c += u[0])), o && (u || !a) && (c += this.readUntil(o, l)), c;
				}, s.prototype.readUntil = function(a, o) {
					var l = "", c = this.__position;
					a.lastIndex = this.__position;
					var u = a.exec(this.__input);
					return u ? (c = u.index, o && (c += u[0].length)) : c = this.__input_length, l = this.__input.substring(this.__position, c), this.__position = c, l;
				}, s.prototype.readUntilAfter = function(a) {
					return this.readUntil(a, !0);
				}, s.prototype.get_regexp = function(a, o) {
					var l = null, c = "g";
					return o && r && (c = "y"), typeof a == "string" && a !== "" ? l = new RegExp(a, c) : a && (l = new RegExp(a.source, c)), l;
				}, s.prototype.get_literal_regexp = function(a) {
					return RegExp(a.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"));
				}, s.prototype.peekUntilAfter = function(a) {
					var o = this.__position, l = this.readUntilAfter(a);
					return this.__position = o, l;
				}, s.prototype.lookBack = function(a) {
					var o = this.__position - 1;
					return o >= a.length && this.__input.substring(o - a.length, o).toLowerCase() === a;
				}, i.exports.InputScanner = s;
			}),
			(function(i, r, s) {
				var a = s(8).InputScanner, o = s(3).Token, l = s(10).TokenStream, c = s(11).WhitespacePattern, u = {
					START: "TK_START",
					RAW: "TK_RAW",
					EOF: "TK_EOF"
				}, d = function(m, f) {
					this._input = new a(m), this._options = f || {}, this.__tokens = null, this._patterns = {}, this._patterns.whitespace = new c(this._input);
				};
				d.prototype.tokenize = function() {
					this._input.restart(), this.__tokens = new l(), this._reset();
					for (var m, f = new o(u.START, ""), p = null, b = [], y = new l(); f.type !== u.EOF;) {
						for (m = this._get_next_token(f, p); this._is_comment(m);) y.add(m), m = this._get_next_token(f, p);
						y.isEmpty() || (m.comments_before = y, y = new l()), m.parent = p, this._is_opening(m) ? (b.push(p), p = m) : p && this._is_closing(m, p) && (m.opened = p, p.closed = m, p = b.pop(), m.parent = p), m.previous = f, f.next = m, this.__tokens.add(m), f = m;
					}
					return this.__tokens;
				}, d.prototype._is_first_token = function() {
					return this.__tokens.isEmpty();
				}, d.prototype._reset = function() {}, d.prototype._get_next_token = function(m, f) {
					this._readWhitespace();
					var p = this._input.read(/.+/g);
					return p ? this._create_token(u.RAW, p) : this._create_token(u.EOF, "");
				}, d.prototype._is_comment = function(m) {
					return !1;
				}, d.prototype._is_opening = function(m) {
					return !1;
				}, d.prototype._is_closing = function(m, f) {
					return !1;
				}, d.prototype._create_token = function(m, f) {
					return new o(m, f, this._patterns.whitespace.newline_count, this._patterns.whitespace.whitespace_before_token);
				}, d.prototype._readWhitespace = function() {
					return this._patterns.whitespace.read();
				}, i.exports.Tokenizer = d, i.exports.TOKEN = u;
			}),
			(function(i) {
				function r(s) {
					this.__tokens = [], this.__tokens_length = this.__tokens.length, this.__position = 0, this.__parent_token = s;
				}
				r.prototype.restart = function() {
					this.__position = 0;
				}, r.prototype.isEmpty = function() {
					return this.__tokens_length === 0;
				}, r.prototype.hasNext = function() {
					return this.__position < this.__tokens_length;
				}, r.prototype.next = function() {
					var s = null;
					return this.hasNext() && (s = this.__tokens[this.__position], this.__position += 1), s;
				}, r.prototype.peek = function(s) {
					var a = null;
					return s = s || 0, s += this.__position, s >= 0 && s < this.__tokens_length && (a = this.__tokens[s]), a;
				}, r.prototype.add = function(s) {
					this.__parent_token && (s.parent = this.__parent_token), this.__tokens.push(s), this.__tokens_length += 1;
				}, i.exports.TokenStream = r;
			}),
			(function(i, r, s) {
				var a = s(12).Pattern;
				function o(l, c) {
					a.call(this, l, c), c ? this._line_regexp = this._input.get_regexp(c._line_regexp) : this.__set_whitespace_patterns("", ""), this.newline_count = 0, this.whitespace_before_token = "";
				}
				o.prototype = new a(), o.prototype.__set_whitespace_patterns = function(l, c) {
					l += "\\t ", c += "\\n\\r", this._match_pattern = this._input.get_regexp("[" + l + c + "]+", !0), this._newline_regexp = this._input.get_regexp("\\r\\n|[" + c + "]");
				}, o.prototype.read = function() {
					this.newline_count = 0, this.whitespace_before_token = "";
					var l = this._input.read(this._match_pattern);
					if (l === " ") this.whitespace_before_token = " ";
					else if (l) {
						var c = this.__split(this._newline_regexp, l);
						this.newline_count = c.length - 1, this.whitespace_before_token = c[this.newline_count];
					}
					return l;
				}, o.prototype.matching = function(l, c) {
					var u = this._create();
					return u.__set_whitespace_patterns(l, c), u._update(), u;
				}, o.prototype._create = function() {
					return new o(this._input, this);
				}, o.prototype.__split = function(l, c) {
					l.lastIndex = 0;
					for (var u = 0, d = [], m = l.exec(c); m;) d.push(c.substring(u, m.index)), u = m.index + m[0].length, m = l.exec(c);
					return u < c.length ? d.push(c.substring(u, c.length)) : d.push(""), d;
				}, i.exports.WhitespacePattern = o;
			}),
			(function(i) {
				function r(s, a) {
					this._input = s, this._starting_pattern = null, this._match_pattern = null, this._until_pattern = null, this._until_after = !1, a && (this._starting_pattern = this._input.get_regexp(a._starting_pattern, !0), this._match_pattern = this._input.get_regexp(a._match_pattern, !0), this._until_pattern = this._input.get_regexp(a._until_pattern), this._until_after = a._until_after);
				}
				r.prototype.read = function() {
					var s = this._input.read(this._starting_pattern);
					return (!this._starting_pattern || s) && (s += this._input.read(this._match_pattern, this._until_pattern, this._until_after)), s;
				}, r.prototype.read_match = function() {
					return this._input.match(this._match_pattern);
				}, r.prototype.until_after = function(s) {
					var a = this._create();
					return a._until_after = !0, a._until_pattern = this._input.get_regexp(s), a._update(), a;
				}, r.prototype.until = function(s) {
					var a = this._create();
					return a._until_after = !1, a._until_pattern = this._input.get_regexp(s), a._update(), a;
				}, r.prototype.starting_with = function(s) {
					var a = this._create();
					return a._starting_pattern = this._input.get_regexp(s, !0), a._update(), a;
				}, r.prototype.matching = function(s) {
					var a = this._create();
					return a._match_pattern = this._input.get_regexp(s, !0), a._update(), a;
				}, r.prototype._create = function() {
					return new r(this._input, this);
				}, r.prototype._update = function() {}, i.exports.Pattern = r;
			}),
			(function(i) {
				function r(s, a) {
					s = typeof s == "string" ? s : s.source, a = typeof a == "string" ? a : a.source, this.__directives_block_pattern = new RegExp(s + / beautify( \w+[:]\w+)+ /.source + a, "g"), this.__directive_pattern = / (\w+)[:](\w+)/g, this.__directives_end_ignore_pattern = new RegExp(s + /\sbeautify\signore:end\s/.source + a, "g");
				}
				r.prototype.get_directives = function(s) {
					if (!s.match(this.__directives_block_pattern)) return null;
					var a = {};
					this.__directive_pattern.lastIndex = 0;
					for (var o = this.__directive_pattern.exec(s); o;) a[o[1]] = o[2], o = this.__directive_pattern.exec(s);
					return a;
				}, r.prototype.readIgnored = function(s) {
					return s.readUntilAfter(this.__directives_end_ignore_pattern);
				}, i.exports.Directives = r;
			}),
			(function(i, r, s) {
				var a = s(12).Pattern, o = {
					django: !1,
					erb: !1,
					handlebars: !1,
					php: !1,
					smarty: !1,
					angular: !1
				};
				function l(c, u) {
					a.call(this, c, u), this.__template_pattern = null, this._disabled = Object.assign({}, o), this._excluded = Object.assign({}, o), u && (this.__template_pattern = this._input.get_regexp(u.__template_pattern), this._excluded = Object.assign(this._excluded, u._excluded), this._disabled = Object.assign(this._disabled, u._disabled));
					var d = new a(c);
					this.__patterns = {
						handlebars_comment: d.starting_with(/{{!--/).until_after(/--}}/),
						handlebars_unescaped: d.starting_with(/{{{/).until_after(/}}}/),
						handlebars: d.starting_with(/{{/).until_after(/}}/),
						php: d.starting_with(/<\?(?:[= ]|php)/).until_after(/\?>/),
						erb: d.starting_with(/<%[^%]/).until_after(/[^%]%>/),
						django: d.starting_with(/{%/).until_after(/%}/),
						django_value: d.starting_with(/{{/).until_after(/}}/),
						django_comment: d.starting_with(/{#/).until_after(/#}/),
						smarty: d.starting_with(/{(?=[^}{\s\n])/).until_after(/[^\s\n]}/),
						smarty_comment: d.starting_with(/{\*/).until_after(/\*}/),
						smarty_literal: d.starting_with(/{literal}/).until_after(/{\/literal}/)
					};
				}
				l.prototype = new a(), l.prototype._create = function() {
					return new l(this._input, this);
				}, l.prototype._update = function() {
					this.__set_templated_pattern();
				}, l.prototype.disable = function(c) {
					var u = this._create();
					return u._disabled[c] = !0, u._update(), u;
				}, l.prototype.read_options = function(c) {
					var u = this._create();
					for (var d in o) u._disabled[d] = c.templating.indexOf(d) === -1;
					return u._update(), u;
				}, l.prototype.exclude = function(c) {
					var u = this._create();
					return u._excluded[c] = !0, u._update(), u;
				}, l.prototype.read = function() {
					var c = "";
					this._match_pattern ? c = this._input.read(this._starting_pattern) : c = this._input.read(this._starting_pattern, this.__template_pattern);
					for (var u = this._read_template(); u;) this._match_pattern ? u += this._input.read(this._match_pattern) : u += this._input.readUntil(this.__template_pattern), c += u, u = this._read_template();
					return this._until_after && (c += this._input.readUntilAfter(this._until_pattern)), c;
				}, l.prototype.__set_templated_pattern = function() {
					var c = [];
					this._disabled.php || c.push(this.__patterns.php._starting_pattern.source), this._disabled.handlebars || c.push(this.__patterns.handlebars._starting_pattern.source), this._disabled.erb || c.push(this.__patterns.erb._starting_pattern.source), this._disabled.django || (c.push(this.__patterns.django._starting_pattern.source), c.push(this.__patterns.django_value._starting_pattern.source), c.push(this.__patterns.django_comment._starting_pattern.source)), this._disabled.smarty || c.push(this.__patterns.smarty._starting_pattern.source), this._until_pattern && c.push(this._until_pattern.source), this.__template_pattern = this._input.get_regexp("(?:" + c.join("|") + ")");
				}, l.prototype._read_template = function() {
					var c = "", u = this._input.peek();
					if (u === "<") {
						var d = this._input.peek(1);
						!this._disabled.php && !this._excluded.php && d === "?" && (c = c || this.__patterns.php.read()), !this._disabled.erb && !this._excluded.erb && d === "%" && (c = c || this.__patterns.erb.read());
					} else u === "{" && (!this._disabled.handlebars && !this._excluded.handlebars && (c = c || this.__patterns.handlebars_comment.read(), c = c || this.__patterns.handlebars_unescaped.read(), c = c || this.__patterns.handlebars.read()), this._disabled.django || (!this._excluded.django && !this._excluded.handlebars && (c = c || this.__patterns.django_value.read()), this._excluded.django || (c = c || this.__patterns.django_comment.read(), c = c || this.__patterns.django.read())), this._disabled.smarty || this._disabled.django && this._disabled.handlebars && (c = c || this.__patterns.smarty_comment.read(), c = c || this.__patterns.smarty_literal.read(), c = c || this.__patterns.smarty.read()));
					return c;
				}, i.exports.TemplatablePattern = l;
			}),
			,
			,
			,
			(function(i, r, s) {
				var a = s(19).Beautifier, o = s(20).Options;
				function l(c, u, d, m) {
					return new a(c, u, d, m).beautify();
				}
				i.exports = l, i.exports.defaultOptions = function() {
					return new o();
				};
			}),
			(function(i, r, s) {
				var a = s(20).Options, o = s(2).Output, l = s(21).Tokenizer, c = s(21).TOKEN, u = /\r\n|[\r\n]/, d = /\r\n|[\r\n]/g, m = function(w, g) {
					this.indent_level = 0, this.alignment_size = 0, this.max_preserve_newlines = w.max_preserve_newlines, this.preserve_newlines = w.preserve_newlines, this._output = new o(w, g);
				};
				m.prototype.current_line_has_match = function(w) {
					return this._output.current_line.has_match(w);
				}, m.prototype.set_space_before_token = function(w, g) {
					this._output.space_before_token = w, this._output.non_breaking_space = g;
				}, m.prototype.set_wrap_point = function() {
					this._output.set_indent(this.indent_level, this.alignment_size), this._output.set_wrap_point();
				}, m.prototype.add_raw_token = function(w) {
					this._output.add_raw_token(w);
				}, m.prototype.print_preserved_newlines = function(w) {
					var g = 0;
					w.type !== c.TEXT && w.previous.type !== c.TEXT && (g = w.newlines ? 1 : 0), this.preserve_newlines && (g = w.newlines < this.max_preserve_newlines + 1 ? w.newlines : this.max_preserve_newlines + 1);
					for (var v = 0; v < g; v++) this.print_newline(v > 0);
					return g !== 0;
				}, m.prototype.traverse_whitespace = function(w) {
					return w.whitespace_before || w.newlines ? (this.print_preserved_newlines(w) || (this._output.space_before_token = !0), !0) : !1;
				}, m.prototype.previous_token_wrapped = function() {
					return this._output.previous_token_wrapped;
				}, m.prototype.print_newline = function(w) {
					this._output.add_new_line(w);
				}, m.prototype.print_token = function(w) {
					w.text && (this._output.set_indent(this.indent_level, this.alignment_size), this._output.add_token(w.text));
				}, m.prototype.indent = function() {
					this.indent_level++;
				}, m.prototype.deindent = function() {
					this.indent_level > 0 && (this.indent_level--, this._output.set_indent(this.indent_level, this.alignment_size));
				}, m.prototype.get_full_indent = function(w) {
					return w = this.indent_level + (w || 0), w < 1 ? "" : this._output.get_indent_string(w);
				};
				var f = function(w) {
					for (var g = null, v = w.next; v.type !== c.EOF && w.closed !== v;) {
						if (v.type === c.ATTRIBUTE && v.text === "type") {
							v.next && v.next.type === c.EQUALS && v.next.next && v.next.next.type === c.VALUE && (g = v.next.next.text);
							break;
						}
						v = v.next;
					}
					return g;
				}, p = function(w, g) {
					var v = null, E = null;
					return g.closed ? (w === "script" ? v = "text/javascript" : w === "style" && (v = "text/css"), v = f(g) || v, v.search("text/css") > -1 ? E = "css" : v.search(/module|((text|application|dojo)\/(x-)?(javascript|ecmascript|jscript|livescript|(ld\+)?json|method|aspect))/) > -1 ? E = "javascript" : v.search(/(text|application|dojo)\/(x-)?(html)/) > -1 ? E = "html" : v.search(/test\/null/) > -1 && (E = "null"), E) : null;
				};
				function b(w, g) {
					return g.indexOf(w) !== -1;
				}
				function y(w, g, v) {
					this.parent = w || null, this.tag = g ? g.tag_name : "", this.indent_level = v || 0, this.parser_token = g || null;
				}
				function _(w) {
					this._printer = w, this._current_frame = null;
				}
				_.prototype.get_parser_token = function() {
					return this._current_frame ? this._current_frame.parser_token : null;
				}, _.prototype.record_tag = function(w) {
					var g = new y(this._current_frame, w, this._printer.indent_level);
					this._current_frame = g;
				}, _.prototype._try_pop_frame = function(w) {
					var g = null;
					return w && (g = w.parser_token, this._printer.indent_level = w.indent_level, this._current_frame = w.parent), g;
				}, _.prototype._get_frame = function(w, g) {
					for (var v = this._current_frame; v && w.indexOf(v.tag) === -1;) {
						if (g && g.indexOf(v.tag) !== -1) {
							v = null;
							break;
						}
						v = v.parent;
					}
					return v;
				}, _.prototype.try_pop = function(w, g) {
					var v = this._get_frame([w], g);
					return this._try_pop_frame(v);
				}, _.prototype.indent_to_tag = function(w) {
					var g = this._get_frame(w);
					g && (this._printer.indent_level = g.indent_level);
				};
				function T(w, g, v, E) {
					this._source_text = w || "", g = g || {}, this._js_beautify = v, this._css_beautify = E, this._tag_stack = null;
					var C = new a(g, "html");
					this._options = C, this._is_wrap_attributes_force = this._options.wrap_attributes.substr(0, 5) === "force", this._is_wrap_attributes_force_expand_multiline = this._options.wrap_attributes === "force-expand-multiline", this._is_wrap_attributes_force_aligned = this._options.wrap_attributes === "force-aligned", this._is_wrap_attributes_aligned_multiple = this._options.wrap_attributes === "aligned-multiple", this._is_wrap_attributes_preserve = this._options.wrap_attributes.substr(0, 8) === "preserve", this._is_wrap_attributes_preserve_aligned = this._options.wrap_attributes === "preserve-aligned";
				}
				T.prototype.beautify = function() {
					if (this._options.disabled) return this._source_text;
					var w = this._source_text, g = this._options.eol;
					this._options.eol === "auto" && (g = `
`, w && u.test(w) && (g = w.match(u)[0])), w = w.replace(d, `
`);
					var v = w.match(/^[\t ]*/)[0], E = {
						text: "",
						type: ""
					}, C = new L(), k = new m(this._options, v), N = new l(w, this._options).tokenize();
					this._tag_stack = new _(k);
					for (var R = null, S = N.next(); S.type !== c.EOF;) S.type === c.TAG_OPEN || S.type === c.COMMENT ? (R = this._handle_tag_open(k, S, C, E, N), C = R) : S.type === c.ATTRIBUTE || S.type === c.EQUALS || S.type === c.VALUE || S.type === c.TEXT && !C.tag_complete ? R = this._handle_inside_tag(k, S, C, E) : S.type === c.TAG_CLOSE ? R = this._handle_tag_close(k, S, C) : S.type === c.TEXT ? R = this._handle_text(k, S, C) : S.type === c.CONTROL_FLOW_OPEN ? R = this._handle_control_flow_open(k, S) : S.type === c.CONTROL_FLOW_CLOSE ? R = this._handle_control_flow_close(k, S) : k.add_raw_token(S), E = R, S = N.next();
					return k._output.get_code(g);
				}, T.prototype._handle_control_flow_open = function(w, g) {
					var v = {
						text: g.text,
						type: g.type
					};
					return w.set_space_before_token(g.newlines || g.whitespace_before !== "", !0), g.newlines ? w.print_preserved_newlines(g) : w.set_space_before_token(g.newlines || g.whitespace_before !== "", !0), w.print_token(g), w.indent(), v;
				}, T.prototype._handle_control_flow_close = function(w, g) {
					var v = {
						text: g.text,
						type: g.type
					};
					return w.deindent(), g.newlines ? w.print_preserved_newlines(g) : w.set_space_before_token(g.newlines || g.whitespace_before !== "", !0), w.print_token(g), v;
				}, T.prototype._handle_tag_close = function(w, g, v) {
					var E = {
						text: g.text,
						type: g.type
					};
					return w.alignment_size = 0, v.tag_complete = !0, w.set_space_before_token(g.newlines || g.whitespace_before !== "", !0), v.is_unformatted ? w.add_raw_token(g) : (v.tag_start_char === "<" && (w.set_space_before_token(g.text[0] === "/", !0), this._is_wrap_attributes_force_expand_multiline && v.has_wrapped_attrs && w.print_newline(!1)), w.print_token(g)), v.indent_content && !(v.is_unformatted || v.is_content_unformatted) && (w.indent(), v.indent_content = !1), !v.is_inline_element && !(v.is_unformatted || v.is_content_unformatted) && w.set_wrap_point(), E;
				}, T.prototype._handle_inside_tag = function(w, g, v, E) {
					var C = v.has_wrapped_attrs, k = {
						text: g.text,
						type: g.type
					};
					return w.set_space_before_token(g.newlines || g.whitespace_before !== "", !0), v.is_unformatted ? w.add_raw_token(g) : v.tag_start_char === "{" && g.type === c.TEXT ? w.print_preserved_newlines(g) ? (g.newlines = 0, w.add_raw_token(g)) : w.print_token(g) : (g.type === c.ATTRIBUTE ? w.set_space_before_token(!0) : (g.type === c.EQUALS || g.type === c.VALUE && g.previous.type === c.EQUALS) && w.set_space_before_token(!1), g.type === c.ATTRIBUTE && v.tag_start_char === "<" && ((this._is_wrap_attributes_preserve || this._is_wrap_attributes_preserve_aligned) && (w.traverse_whitespace(g), C = C || g.newlines !== 0), this._is_wrap_attributes_force && v.attr_count >= this._options.wrap_attributes_min_attrs && (E.type !== c.TAG_OPEN || this._is_wrap_attributes_force_expand_multiline) && (w.print_newline(!1), C = !0)), w.print_token(g), C = C || w.previous_token_wrapped(), v.has_wrapped_attrs = C), k;
				}, T.prototype._handle_text = function(w, g, v) {
					var E = {
						text: g.text,
						type: "TK_CONTENT"
					};
					return v.custom_beautifier_name ? this._print_custom_beatifier_text(w, g, v) : v.is_unformatted || v.is_content_unformatted ? w.add_raw_token(g) : (w.traverse_whitespace(g), w.print_token(g)), E;
				}, T.prototype._print_custom_beatifier_text = function(w, g, v) {
					var E = this;
					if (g.text !== "") {
						var C = g.text, k, N = 1, R = "", S = "";
						v.custom_beautifier_name === "javascript" && typeof this._js_beautify == "function" ? k = this._js_beautify : v.custom_beautifier_name === "css" && typeof this._css_beautify == "function" ? k = this._css_beautify : v.custom_beautifier_name === "html" && (k = function(q, B) {
							return new T(q, B, E._js_beautify, E._css_beautify).beautify();
						}), this._options.indent_scripts === "keep" ? N = 0 : this._options.indent_scripts === "separate" && (N = -w.indent_level);
						var M = w.get_full_indent(N);
						if (C = C.replace(/\n[ \t]*$/, ""), v.custom_beautifier_name !== "html" && C[0] === "<" && C.match(/^(<!--|<!\[CDATA\[)/)) {
							var I = /^(<!--[^\n]*|<!\[CDATA\[)(\n?)([ \t\n]*)([\s\S]*)(-->|]]>)$/.exec(C);
							if (!I) {
								w.add_raw_token(g);
								return;
							}
							R = M + I[1] + `
`, C = I[4], I[5] && (S = M + I[5]), C = C.replace(/\n[ \t]*$/, ""), (I[2] || I[3].indexOf(`
`) !== -1) && (I = I[3].match(/[ \t]+$/), I && (g.whitespace_before = I[0]));
						}
						if (C) if (k) {
							var D = function() {
								this.eol = `
`;
							};
							D.prototype = this._options.raw_options;
							var P = new D();
							C = k(M + C, P);
						} else {
							var W = g.whitespace_before;
							W && (C = C.replace(new RegExp(`
(` + W + ")?", "g"), `
`)), C = M + C.replace(/\n/g, `
` + M);
						}
						R && (C ? C = R + C + `
` + S : C = R + S), w.print_newline(!1), C && (g.text = C, g.whitespace_before = "", g.newlines = 0, w.add_raw_token(g), w.print_newline(!0));
					}
				}, T.prototype._handle_tag_open = function(w, g, v, E, C) {
					var k = this._get_tag_open_token(g);
					if ((v.is_unformatted || v.is_content_unformatted) && !v.is_empty_element && g.type === c.TAG_OPEN && !k.is_start_tag ? (w.add_raw_token(g), k.start_tag_token = this._tag_stack.try_pop(k.tag_name)) : (w.traverse_whitespace(g), this._set_tag_position(w, g, k, v, E), k.is_inline_element || w.set_wrap_point(), w.print_token(g)), k.is_start_tag && this._is_wrap_attributes_force) {
						var N = 0, R;
						do
							R = C.peek(N), R.type === c.ATTRIBUTE && (k.attr_count += 1), N += 1;
						while (R.type !== c.EOF && R.type !== c.TAG_CLOSE);
					}
					return (this._is_wrap_attributes_force_aligned || this._is_wrap_attributes_aligned_multiple || this._is_wrap_attributes_preserve_aligned) && (k.alignment_size = g.text.length + 1), !k.tag_complete && !k.is_unformatted && (w.alignment_size = k.alignment_size), k;
				};
				var L = function(w, g) {
					if (this.parent = w || null, this.text = "", this.type = "TK_TAG_OPEN", this.tag_name = "", this.is_inline_element = !1, this.is_unformatted = !1, this.is_content_unformatted = !1, this.is_empty_element = !1, this.is_start_tag = !1, this.is_end_tag = !1, this.indent_content = !1, this.multiline_content = !1, this.custom_beautifier_name = null, this.start_tag_token = null, this.attr_count = 0, this.has_wrapped_attrs = !1, this.alignment_size = 0, this.tag_complete = !1, this.tag_start_char = "", this.tag_check = "", !g) this.tag_complete = !0;
					else {
						var v;
						this.tag_start_char = g.text[0], this.text = g.text, this.tag_start_char === "<" ? (v = g.text.match(/^<([^\s>]*)/), this.tag_check = v ? v[1] : "") : (v = g.text.match(/^{{~?(?:[\^]|#\*?)?([^\s}]+)/), this.tag_check = v ? v[1] : "", (g.text.startsWith("{{#>") || g.text.startsWith("{{~#>")) && this.tag_check[0] === ">" && (this.tag_check === ">" && g.next !== null ? this.tag_check = g.next.text.split(" ")[0] : this.tag_check = g.text.split(">")[1])), this.tag_check = this.tag_check.toLowerCase(), g.type === c.COMMENT && (this.tag_complete = !0), this.is_start_tag = this.tag_check.charAt(0) !== "/", this.tag_name = this.is_start_tag ? this.tag_check : this.tag_check.substr(1), this.is_end_tag = !this.is_start_tag || g.closed && g.closed.text === "/>";
						var E = 2;
						this.tag_start_char === "{" && this.text.length >= 3 && this.text.charAt(2) === "~" && (E = 3), this.is_end_tag = this.is_end_tag || this.tag_start_char === "{" && (this.text.length < 3 || /[^#\^]/.test(this.text.charAt(E)));
					}
				};
				T.prototype._get_tag_open_token = function(w) {
					var g = new L(this._tag_stack.get_parser_token(), w);
					return g.alignment_size = this._options.wrap_attributes_indent_size, g.is_end_tag = g.is_end_tag || b(g.tag_check, this._options.void_elements), g.is_empty_element = g.tag_complete || g.is_start_tag && g.is_end_tag, g.is_unformatted = !g.tag_complete && b(g.tag_check, this._options.unformatted), g.is_content_unformatted = !g.is_empty_element && b(g.tag_check, this._options.content_unformatted), g.is_inline_element = b(g.tag_name, this._options.inline) || this._options.inline_custom_elements && g.tag_name.includes("-") || g.tag_start_char === "{", g;
				}, T.prototype._set_tag_position = function(w, g, v, E, C) {
					if (v.is_empty_element || (v.is_end_tag ? v.start_tag_token = this._tag_stack.try_pop(v.tag_name) : (this._do_optional_end_element(v) && (v.is_inline_element || w.print_newline(!1)), this._tag_stack.record_tag(v), (v.tag_name === "script" || v.tag_name === "style") && !(v.is_unformatted || v.is_content_unformatted) && (v.custom_beautifier_name = p(v.tag_check, g)))), b(v.tag_check, this._options.extra_liners) && (w.print_newline(!1), w._output.just_added_blankline() || w.print_newline(!0)), v.is_empty_element) v.tag_start_char === "{" && v.tag_check === "else" && (this._tag_stack.indent_to_tag([
						"if",
						"unless",
						"each"
					]), v.indent_content = !0, w.current_line_has_match(/{{#if/) || w.print_newline(!1)), v.tag_name === "!--" && C.type === c.TAG_CLOSE && E.is_end_tag && v.text.indexOf(`
`) === -1 || (v.is_inline_element || v.is_unformatted || w.print_newline(!1), this._calcluate_parent_multiline(w, v));
					else if (v.is_end_tag) {
						var k = !1;
						k = v.start_tag_token && v.start_tag_token.multiline_content, k = k || !v.is_inline_element && !(E.is_inline_element || E.is_unformatted) && !(C.type === c.TAG_CLOSE && v.start_tag_token === E) && C.type !== "TK_CONTENT", (v.is_content_unformatted || v.is_unformatted) && (k = !1), k && w.print_newline(!1);
					} else v.indent_content = !v.custom_beautifier_name, v.tag_start_char === "<" && (v.tag_name === "html" ? v.indent_content = this._options.indent_inner_html : v.tag_name === "head" ? v.indent_content = this._options.indent_head_inner_html : v.tag_name === "body" && (v.indent_content = this._options.indent_body_inner_html)), !(v.is_inline_element || v.is_unformatted) && (C.type !== "TK_CONTENT" || v.is_content_unformatted) && w.print_newline(!1), this._calcluate_parent_multiline(w, v);
				}, T.prototype._calcluate_parent_multiline = function(w, g) {
					g.parent && w._output.just_added_newline() && !((g.is_inline_element || g.is_unformatted) && g.parent.is_inline_element) && (g.parent.multiline_content = !0);
				};
				var z = [
					"address",
					"article",
					"aside",
					"blockquote",
					"details",
					"div",
					"dl",
					"fieldset",
					"figcaption",
					"figure",
					"footer",
					"form",
					"h1",
					"h2",
					"h3",
					"h4",
					"h5",
					"h6",
					"header",
					"hr",
					"main",
					"menu",
					"nav",
					"ol",
					"p",
					"pre",
					"section",
					"table",
					"ul"
				], H = [
					"a",
					"audio",
					"del",
					"ins",
					"map",
					"noscript",
					"video"
				];
				T.prototype._do_optional_end_element = function(w) {
					var g = null;
					if (!(w.is_empty_element || !w.is_start_tag || !w.parent)) {
						if (w.tag_name === "body") g = g || this._tag_stack.try_pop("head");
						else if (w.tag_name === "li") g = g || this._tag_stack.try_pop("li", [
							"ol",
							"ul",
							"menu"
						]);
						else if (w.tag_name === "dd" || w.tag_name === "dt") g = g || this._tag_stack.try_pop("dt", ["dl"]), g = g || this._tag_stack.try_pop("dd", ["dl"]);
						else if (w.parent.tag_name === "p" && z.indexOf(w.tag_name) !== -1) {
							var v = w.parent.parent;
							(!v || H.indexOf(v.tag_name) === -1) && (g = g || this._tag_stack.try_pop("p"));
						} else w.tag_name === "rp" || w.tag_name === "rt" ? (g = g || this._tag_stack.try_pop("rt", ["ruby", "rtc"]), g = g || this._tag_stack.try_pop("rp", ["ruby", "rtc"])) : w.tag_name === "optgroup" ? g = g || this._tag_stack.try_pop("optgroup", ["select"]) : w.tag_name === "option" ? g = g || this._tag_stack.try_pop("option", [
							"select",
							"datalist",
							"optgroup"
						]) : w.tag_name === "colgroup" ? g = g || this._tag_stack.try_pop("caption", ["table"]) : w.tag_name === "thead" ? (g = g || this._tag_stack.try_pop("caption", ["table"]), g = g || this._tag_stack.try_pop("colgroup", ["table"])) : w.tag_name === "tbody" || w.tag_name === "tfoot" ? (g = g || this._tag_stack.try_pop("caption", ["table"]), g = g || this._tag_stack.try_pop("colgroup", ["table"]), g = g || this._tag_stack.try_pop("thead", ["table"]), g = g || this._tag_stack.try_pop("tbody", ["table"])) : w.tag_name === "tr" ? (g = g || this._tag_stack.try_pop("caption", ["table"]), g = g || this._tag_stack.try_pop("colgroup", ["table"]), g = g || this._tag_stack.try_pop("tr", [
							"table",
							"thead",
							"tbody",
							"tfoot"
						])) : (w.tag_name === "th" || w.tag_name === "td") && (g = g || this._tag_stack.try_pop("td", [
							"table",
							"thead",
							"tbody",
							"tfoot",
							"tr"
						]), g = g || this._tag_stack.try_pop("th", [
							"table",
							"thead",
							"tbody",
							"tfoot",
							"tr"
						]));
						return w.parent = this._tag_stack.get_parser_token(), g;
					}
				}, i.exports.Beautifier = T;
			}),
			(function(i, r, s) {
				var a = s(6).Options;
				function o(l) {
					a.call(this, l, "html"), this.templating.length === 1 && this.templating[0] === "auto" && (this.templating = [
						"django",
						"erb",
						"handlebars",
						"php"
					]), this.indent_inner_html = this._get_boolean("indent_inner_html"), this.indent_body_inner_html = this._get_boolean("indent_body_inner_html", !0), this.indent_head_inner_html = this._get_boolean("indent_head_inner_html", !0), this.indent_handlebars = this._get_boolean("indent_handlebars", !0), this.wrap_attributes = this._get_selection("wrap_attributes", [
						"auto",
						"force",
						"force-aligned",
						"force-expand-multiline",
						"aligned-multiple",
						"preserve",
						"preserve-aligned"
					]), this.wrap_attributes_min_attrs = this._get_number("wrap_attributes_min_attrs", 2), this.wrap_attributes_indent_size = this._get_number("wrap_attributes_indent_size", this.indent_size), this.extra_liners = this._get_array("extra_liners", [
						"head",
						"body",
						"/html"
					]), this.inline = this._get_array("inline", [
						"a",
						"abbr",
						"area",
						"audio",
						"b",
						"bdi",
						"bdo",
						"br",
						"button",
						"canvas",
						"cite",
						"code",
						"data",
						"datalist",
						"del",
						"dfn",
						"em",
						"embed",
						"i",
						"iframe",
						"img",
						"input",
						"ins",
						"kbd",
						"keygen",
						"label",
						"map",
						"mark",
						"math",
						"meter",
						"noscript",
						"object",
						"output",
						"progress",
						"q",
						"ruby",
						"s",
						"samp",
						"select",
						"small",
						"span",
						"strong",
						"sub",
						"sup",
						"svg",
						"template",
						"textarea",
						"time",
						"u",
						"var",
						"video",
						"wbr",
						"text",
						"acronym",
						"big",
						"strike",
						"tt"
					]), this.inline_custom_elements = this._get_boolean("inline_custom_elements", !0), this.void_elements = this._get_array("void_elements", [
						"area",
						"base",
						"br",
						"col",
						"embed",
						"hr",
						"img",
						"input",
						"keygen",
						"link",
						"menuitem",
						"meta",
						"param",
						"source",
						"track",
						"wbr",
						"!doctype",
						"?xml",
						"basefont",
						"isindex"
					]), this.unformatted = this._get_array("unformatted", []), this.content_unformatted = this._get_array("content_unformatted", ["pre", "textarea"]), this.unformatted_content_delimiter = this._get_characters("unformatted_content_delimiter"), this.indent_scripts = this._get_selection("indent_scripts", [
						"normal",
						"keep",
						"separate"
					]);
				}
				o.prototype = new a(), i.exports.Options = o;
			}),
			(function(i, r, s) {
				var a = s(9).Tokenizer, o = s(9).TOKEN, l = s(13).Directives, c = s(14).TemplatablePattern, u = s(12).Pattern, d = {
					TAG_OPEN: "TK_TAG_OPEN",
					TAG_CLOSE: "TK_TAG_CLOSE",
					CONTROL_FLOW_OPEN: "TK_CONTROL_FLOW_OPEN",
					CONTROL_FLOW_CLOSE: "TK_CONTROL_FLOW_CLOSE",
					ATTRIBUTE: "TK_ATTRIBUTE",
					EQUALS: "TK_EQUALS",
					VALUE: "TK_VALUE",
					COMMENT: "TK_COMMENT",
					TEXT: "TK_TEXT",
					UNKNOWN: "TK_UNKNOWN",
					START: o.START,
					RAW: o.RAW,
					EOF: o.EOF
				}, m = new l(/<\!--/, /-->/), f = function(p, b) {
					a.call(this, p, b), this._current_tag_name = "";
					var y = new c(this._input).read_options(this._options), _ = new u(this._input);
					if (this.__patterns = {
						word: y.until(/[\n\r\t <]/),
						word_control_flow_close_excluded: y.until(/[\n\r\t <}]/),
						single_quote: y.until_after(/'/),
						double_quote: y.until_after(/"/),
						attribute: y.until(/[\n\r\t =>]|\/>/),
						element_name: y.until(/[\n\r\t >\/]/),
						angular_control_flow_start: _.matching(/\@[a-zA-Z]+[^({]*[({]/),
						handlebars_comment: _.starting_with(/{{!--/).until_after(/--}}/),
						handlebars: _.starting_with(/{{/).until_after(/}}/),
						handlebars_open: _.until(/[\n\r\t }]/),
						handlebars_raw_close: _.until(/}}/),
						comment: _.starting_with(/<!--/).until_after(/-->/),
						cdata: _.starting_with(/<!\[CDATA\[/).until_after(/]]>/),
						conditional_comment: _.starting_with(/<!\[/).until_after(/]>/),
						processing: _.starting_with(/<\?/).until_after(/\?>/)
					}, this._options.indent_handlebars && (this.__patterns.word = this.__patterns.word.exclude("handlebars"), this.__patterns.word_control_flow_close_excluded = this.__patterns.word_control_flow_close_excluded.exclude("handlebars")), this._unformatted_content_delimiter = null, this._options.unformatted_content_delimiter) {
						var T = this._input.get_literal_regexp(this._options.unformatted_content_delimiter);
						this.__patterns.unformatted_content_delimiter = _.matching(T).until_after(T);
					}
				};
				f.prototype = new a(), f.prototype._is_comment = function(p) {
					return !1;
				}, f.prototype._is_opening = function(p) {
					return p.type === d.TAG_OPEN || p.type === d.CONTROL_FLOW_OPEN;
				}, f.prototype._is_closing = function(p, b) {
					return p.type === d.TAG_CLOSE && b && ((p.text === ">" || p.text === "/>") && b.text[0] === "<" || p.text === "}}" && b.text[0] === "{" && b.text[1] === "{") || p.type === d.CONTROL_FLOW_CLOSE && p.text === "}" && b.text.endsWith("{");
				}, f.prototype._reset = function() {
					this._current_tag_name = "";
				}, f.prototype._get_next_token = function(p, b) {
					var y = null;
					this._readWhitespace();
					var _ = this._input.peek();
					return _ === null ? this._create_token(d.EOF, "") : (y = y || this._read_open_handlebars(_, b), y = y || this._read_attribute(_, p, b), y = y || this._read_close(_, b), y = y || this._read_control_flows(_, b), y = y || this._read_raw_content(_, p, b), y = y || this._read_content_word(_, b), y = y || this._read_comment_or_cdata(_), y = y || this._read_processing(_), y = y || this._read_open(_, b), y = y || this._create_token(d.UNKNOWN, this._input.next()), y);
				}, f.prototype._read_comment_or_cdata = function(p) {
					var b = null, y = null, _ = null;
					return p === "<" && (this._input.peek(1) === "!" && (y = this.__patterns.comment.read(), y ? (_ = m.get_directives(y), _ && _.ignore === "start" && (y += m.readIgnored(this._input))) : y = this.__patterns.cdata.read()), y && (b = this._create_token(d.COMMENT, y), b.directives = _)), b;
				}, f.prototype._read_processing = function(p) {
					var b = null, y = null, _ = null;
					if (p === "<") {
						var T = this._input.peek(1);
						(T === "!" || T === "?") && (y = this.__patterns.conditional_comment.read(), y = y || this.__patterns.processing.read()), y && (b = this._create_token(d.COMMENT, y), b.directives = _);
					}
					return b;
				}, f.prototype._read_open = function(p, b) {
					var y = null, _ = null;
					return (!b || b.type === d.CONTROL_FLOW_OPEN) && p === "<" && (y = this._input.next(), this._input.peek() === "/" && (y += this._input.next()), y += this.__patterns.element_name.read(), _ = this._create_token(d.TAG_OPEN, y)), _;
				}, f.prototype._read_open_handlebars = function(p, b) {
					var y = null, _ = null;
					return (!b || b.type === d.CONTROL_FLOW_OPEN) && this._options.indent_handlebars && p === "{" && this._input.peek(1) === "{" && (this._input.peek(2) === "!" ? (y = this.__patterns.handlebars_comment.read(), y = y || this.__patterns.handlebars.read(), _ = this._create_token(d.COMMENT, y)) : (y = this.__patterns.handlebars_open.read(), _ = this._create_token(d.TAG_OPEN, y))), _;
				}, f.prototype._read_control_flows = function(p, b) {
					var y = "", _ = null;
					if (!this._options.templating.includes("angular") || !this._options.indent_handlebars) return _;
					if (p === "@") {
						if (y = this.__patterns.angular_control_flow_start.read(), y === "") return _;
						for (var T = y.endsWith("(") ? 1 : 0, L = 0; !(y.endsWith("{") && T === L);) {
							var z = this._input.next();
							if (z === null) break;
							z === "(" ? T++ : z === ")" && L++, y += z;
						}
						_ = this._create_token(d.CONTROL_FLOW_OPEN, y);
					} else p === "}" && b && b.type === d.CONTROL_FLOW_OPEN && (y = this._input.next(), _ = this._create_token(d.CONTROL_FLOW_CLOSE, y));
					return _;
				}, f.prototype._read_close = function(p, b) {
					var y = null, _ = null;
					return b && b.type === d.TAG_OPEN && (b.text[0] === "<" && (p === ">" || p === "/" && this._input.peek(1) === ">") ? (y = this._input.next(), p === "/" && (y += this._input.next()), _ = this._create_token(d.TAG_CLOSE, y)) : b.text[0] === "{" && p === "}" && this._input.peek(1) === "}" && (this._input.next(), this._input.next(), _ = this._create_token(d.TAG_CLOSE, "}}"))), _;
				}, f.prototype._read_attribute = function(p, b, y) {
					var _ = null, T = "";
					if (y && y.text[0] === "<") if (p === "=") _ = this._create_token(d.EQUALS, this._input.next());
					else if (p === "\"" || p === "'") {
						var L = this._input.next();
						p === "\"" ? L += this.__patterns.double_quote.read() : L += this.__patterns.single_quote.read(), _ = this._create_token(d.VALUE, L);
					} else T = this.__patterns.attribute.read(), T && (b.type === d.EQUALS ? _ = this._create_token(d.VALUE, T) : _ = this._create_token(d.ATTRIBUTE, T));
					return _;
				}, f.prototype._is_content_unformatted = function(p) {
					return this._options.void_elements.indexOf(p) === -1 && (this._options.content_unformatted.indexOf(p) !== -1 || this._options.unformatted.indexOf(p) !== -1);
				}, f.prototype._read_raw_content = function(p, b, y) {
					var _ = "";
					if (y && y.text[0] === "{") _ = this.__patterns.handlebars_raw_close.read();
					else if (b.type === d.TAG_CLOSE && b.opened.text[0] === "<" && b.text[0] !== "/") {
						var T = b.opened.text.substr(1).toLowerCase();
						if (T === "script" || T === "style") {
							var L = this._read_comment_or_cdata(p);
							if (L) return L.type = d.TEXT, L;
							_ = this._input.readUntil(new RegExp("</" + T + "[\\n\\r\\t ]*?>", "ig"));
						} else this._is_content_unformatted(T) && (_ = this._input.readUntil(new RegExp("</" + T + "[\\n\\r\\t ]*?>", "ig")));
					}
					return _ ? this._create_token(d.TEXT, _) : null;
				}, f.prototype._read_content_word = function(p, b) {
					var y = "";
					if (this._options.unformatted_content_delimiter && p === this._options.unformatted_content_delimiter[0] && (y = this.__patterns.unformatted_content_delimiter.read()), y || (y = b && b.type === d.CONTROL_FLOW_OPEN ? this.__patterns.word_control_flow_close_excluded.read() : this.__patterns.word.read()), y) return this._create_token(d.TEXT, y);
				}, i.exports.Tokenizer = f, i.exports.TOKEN = d;
			})
		], t = {};
		function n(i) {
			var r = t[i];
			if (r !== void 0) return r.exports;
			var s = t[i] = { exports: {} };
			return e[i](s, s.exports, n), s.exports;
		}
		zl = n(18);
	})();
	function Om(e, t) {
		return zl(e, t, Wm, qm);
	}
	function Fm(e, t, n) {
		let i = e.getText(), r = !0, s = 0;
		const a = n.tabSize || 4;
		if (t) {
			let c = e.offsetAt(t.start), u = c;
			for (; u > 0 && Hl(i, u - 1);) u--;
			u === 0 || Dl(i, u - 1) ? c = u : u < c && (c = u + 1);
			let d = e.offsetAt(t.end), m = d;
			for (; m < i.length && Hl(i, m);) m++;
			(m === i.length || Dl(i, m)) && (d = m), t = Y.create(e.positionAt(c), e.positionAt(d));
			const f = i.substring(0, c);
			if ((/* @__PURE__ */ new RegExp(/.*[<][^>]*$/)).test(f)) return i = i.substring(c, d), [{
				range: t,
				newText: i
			}];
			if (r = d === i.length, i = i.substring(c, d), c !== 0) {
				const p = e.offsetAt(ce.create(t.start.line, 0));
				s = $m(e.getText(), p, n);
			}
		} else t = Y.create(ce.create(0, 0), e.positionAt(i.length));
		const o = {
			indent_size: a,
			indent_char: n.insertSpaces ? " " : "	",
			indent_empty_lines: Te(n, "indentEmptyLines", !1),
			wrap_line_length: Te(n, "wrapLineLength", 120),
			unformatted: fr(n, "unformatted", void 0),
			content_unformatted: fr(n, "contentUnformatted", void 0),
			indent_inner_html: Te(n, "indentInnerHtml", !1),
			preserve_newlines: Te(n, "preserveNewLines", !0),
			max_preserve_newlines: Te(n, "maxPreserveNewLines", 32786),
			indent_handlebars: Te(n, "indentHandlebars", !1),
			end_with_newline: r && Te(n, "endWithNewline", !1),
			extra_liners: fr(n, "extraLiners", void 0),
			wrap_attributes: Te(n, "wrapAttributes", "auto"),
			wrap_attributes_indent_size: Te(n, "wrapAttributesIndentSize", void 0),
			eol: `
`,
			indent_scripts: Te(n, "indentScripts", "normal"),
			templating: Vm(n, "all"),
			unformatted_content_delimiter: Te(n, "unformattedContentDelimiter", "")
		};
		let l = Om(Bm(i), o);
		if (s > 0) {
			const c = n.insertSpaces ? Nl(" ", a * s) : Nl("	", s);
			l = l.split(`
`).join(`
` + c), t.start.character === 0 && (l = c + l);
		}
		return [{
			range: t,
			newText: l
		}];
	}
	function Bm(e) {
		return e.replace(/^\s+/, "");
	}
	function Te(e, t, n) {
		if (e && e.hasOwnProperty(t)) {
			const i = e[t];
			if (i !== null) return i;
		}
		return n;
	}
	function fr(e, t, n) {
		const i = Te(e, t, null);
		return typeof i == "string" ? i.length > 0 ? i.split(",").map((r) => r.trim().toLowerCase()) : [] : n;
	}
	function Vm(e, t) {
		const n = Te(e, "templating", t);
		return n === !0 ? ["auto"] : n === !1 || n === t || Array.isArray(n) === !1 ? ["none"] : n;
	}
	function $m(e, t, n) {
		let i = t, r = 0;
		const s = n.tabSize || 4;
		for (; i < e.length;) {
			const a = e.charAt(i);
			if (a === " ") r++;
			else if (a === "	") r += s;
			else break;
			i++;
		}
		return Math.floor(r / s);
	}
	function Dl(e, t) {
		return `\r
`.indexOf(e.charAt(t)) !== -1;
	}
	function Hl(e, t) {
		return " 	".indexOf(e.charAt(t)) !== -1;
	}
	var Ul;
	(() => {
		var e = { 470: (r) => {
			function s(l) {
				if (typeof l != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(l));
			}
			function a(l, c) {
				for (var u, d = "", m = 0, f = -1, p = 0, b = 0; b <= l.length; ++b) {
					if (b < l.length) u = l.charCodeAt(b);
					else {
						if (u === 47) break;
						u = 47;
					}
					if (u === 47) {
						if (!(f === b - 1 || p === 1)) if (f !== b - 1 && p === 2) {
							if (d.length < 2 || m !== 2 || d.charCodeAt(d.length - 1) !== 46 || d.charCodeAt(d.length - 2) !== 46) {
								if (d.length > 2) {
									var y = d.lastIndexOf("/");
									if (y !== d.length - 1) {
										y === -1 ? (d = "", m = 0) : m = (d = d.slice(0, y)).length - 1 - d.lastIndexOf("/"), f = b, p = 0;
										continue;
									}
								} else if (d.length === 2 || d.length === 1) {
									d = "", m = 0, f = b, p = 0;
									continue;
								}
							}
							c && (d.length > 0 ? d += "/.." : d = "..", m = 2);
						} else d.length > 0 ? d += "/" + l.slice(f + 1, b) : d = l.slice(f + 1, b), m = b - f - 1;
						f = b, p = 0;
					} else u === 46 && p !== -1 ? ++p : p = -1;
				}
				return d;
			}
			var o = {
				resolve: function() {
					for (var l, c = "", u = !1, d = arguments.length - 1; d >= -1 && !u; d--) {
						var m;
						d >= 0 ? m = arguments[d] : (l === void 0 && (l = process.cwd()), m = l), s(m), m.length !== 0 && (c = m + "/" + c, u = m.charCodeAt(0) === 47);
					}
					return c = a(c, !u), u ? c.length > 0 ? "/" + c : "/" : c.length > 0 ? c : ".";
				},
				normalize: function(l) {
					if (s(l), l.length === 0) return ".";
					var c = l.charCodeAt(0) === 47, u = l.charCodeAt(l.length - 1) === 47;
					return (l = a(l, !c)).length !== 0 || c || (l = "."), l.length > 0 && u && (l += "/"), c ? "/" + l : l;
				},
				isAbsolute: function(l) {
					return s(l), l.length > 0 && l.charCodeAt(0) === 47;
				},
				join: function() {
					if (arguments.length === 0) return ".";
					for (var l, c = 0; c < arguments.length; ++c) {
						var u = arguments[c];
						s(u), u.length > 0 && (l === void 0 ? l = u : l += "/" + u);
					}
					return l === void 0 ? "." : o.normalize(l);
				},
				relative: function(l, c) {
					if (s(l), s(c), l === c || (l = o.resolve(l)) === (c = o.resolve(c))) return "";
					for (var u = 1; u < l.length && l.charCodeAt(u) === 47; ++u);
					for (var d = l.length, m = d - u, f = 1; f < c.length && c.charCodeAt(f) === 47; ++f);
					for (var p = c.length - f, b = m < p ? m : p, y = -1, _ = 0; _ <= b; ++_) {
						if (_ === b) {
							if (p > b) {
								if (c.charCodeAt(f + _) === 47) return c.slice(f + _ + 1);
								if (_ === 0) return c.slice(f + _);
							} else m > b && (l.charCodeAt(u + _) === 47 ? y = _ : _ === 0 && (y = 0));
							break;
						}
						var T = l.charCodeAt(u + _);
						if (T !== c.charCodeAt(f + _)) break;
						T === 47 && (y = _);
					}
					var L = "";
					for (_ = u + y + 1; _ <= d; ++_) _ !== d && l.charCodeAt(_) !== 47 || (L.length === 0 ? L += ".." : L += "/..");
					return L.length > 0 ? L + c.slice(f + y) : (f += y, c.charCodeAt(f) === 47 && ++f, c.slice(f));
				},
				_makeLong: function(l) {
					return l;
				},
				dirname: function(l) {
					if (s(l), l.length === 0) return ".";
					for (var c = l.charCodeAt(0), u = c === 47, d = -1, m = !0, f = l.length - 1; f >= 1; --f) if ((c = l.charCodeAt(f)) === 47) {
						if (!m) {
							d = f;
							break;
						}
					} else m = !1;
					return d === -1 ? u ? "/" : "." : u && d === 1 ? "//" : l.slice(0, d);
				},
				basename: function(l, c) {
					if (c !== void 0 && typeof c != "string") throw new TypeError("\"ext\" argument must be a string");
					s(l);
					var u, d = 0, m = -1, f = !0;
					if (c !== void 0 && c.length > 0 && c.length <= l.length) {
						if (c.length === l.length && c === l) return "";
						var p = c.length - 1, b = -1;
						for (u = l.length - 1; u >= 0; --u) {
							var y = l.charCodeAt(u);
							if (y === 47) {
								if (!f) {
									d = u + 1;
									break;
								}
							} else b === -1 && (f = !1, b = u + 1), p >= 0 && (y === c.charCodeAt(p) ? --p == -1 && (m = u) : (p = -1, m = b));
						}
						return d === m ? m = b : m === -1 && (m = l.length), l.slice(d, m);
					}
					for (u = l.length - 1; u >= 0; --u) if (l.charCodeAt(u) === 47) {
						if (!f) {
							d = u + 1;
							break;
						}
					} else m === -1 && (f = !1, m = u + 1);
					return m === -1 ? "" : l.slice(d, m);
				},
				extname: function(l) {
					s(l);
					for (var c = -1, u = 0, d = -1, m = !0, f = 0, p = l.length - 1; p >= 0; --p) {
						var b = l.charCodeAt(p);
						if (b !== 47) d === -1 && (m = !1, d = p + 1), b === 46 ? c === -1 ? c = p : f !== 1 && (f = 1) : c !== -1 && (f = -1);
						else if (!m) {
							u = p + 1;
							break;
						}
					}
					return c === -1 || d === -1 || f === 0 || f === 1 && c === d - 1 && c === u + 1 ? "" : l.slice(c, d);
				},
				format: function(l) {
					if (l === null || typeof l != "object") throw new TypeError("The \"pathObject\" argument must be of type Object. Received type " + typeof l);
					return (function(c, u) {
						var d = u.dir || u.root, m = u.base || (u.name || "") + (u.ext || "");
						return d ? d === u.root ? d + m : d + "/" + m : m;
					})(0, l);
				},
				parse: function(l) {
					s(l);
					var c = {
						root: "",
						dir: "",
						base: "",
						ext: "",
						name: ""
					};
					if (l.length === 0) return c;
					var u, d = l.charCodeAt(0), m = d === 47;
					m ? (c.root = "/", u = 1) : u = 0;
					for (var f = -1, p = 0, b = -1, y = !0, _ = l.length - 1, T = 0; _ >= u; --_) if ((d = l.charCodeAt(_)) !== 47) b === -1 && (y = !1, b = _ + 1), d === 46 ? f === -1 ? f = _ : T !== 1 && (T = 1) : f !== -1 && (T = -1);
					else if (!y) {
						p = _ + 1;
						break;
					}
					return f === -1 || b === -1 || T === 0 || T === 1 && f === b - 1 && f === p + 1 ? b !== -1 && (c.base = c.name = p === 0 && m ? l.slice(1, b) : l.slice(p, b)) : (p === 0 && m ? (c.name = l.slice(1, f), c.base = l.slice(1, b)) : (c.name = l.slice(p, f), c.base = l.slice(p, b)), c.ext = l.slice(f, b)), p > 0 ? c.dir = l.slice(0, p - 1) : m && (c.dir = "/"), c;
				},
				sep: "/",
				delimiter: ":",
				win32: null,
				posix: null
			};
			o.posix = o, r.exports = o;
		} }, t = {};
		function n(r) {
			var s = t[r];
			if (s !== void 0) return s.exports;
			var a = t[r] = { exports: {} };
			return e[r](a, a.exports, n), a.exports;
		}
		n.d = (r, s) => {
			for (var a in s) n.o(s, a) && !n.o(r, a) && Object.defineProperty(r, a, {
				enumerable: !0,
				get: s[a]
			});
		}, n.o = (r, s) => Object.prototype.hasOwnProperty.call(r, s), n.r = (r) => {
			typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(r, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(r, "__esModule", { value: !0 });
		};
		var i = {};
		(() => {
			let r;
			n.r(i), n.d(i, {
				URI: () => m,
				Utils: () => C
			}), typeof process == "object" ? r = process.platform === "win32" : typeof navigator == "object" && (r = navigator.userAgent.indexOf("Windows") >= 0);
			const s = /^\w[\w\d+.-]*$/, a = /^\//, o = /^\/\//;
			function l(k, N) {
				if (!k.scheme && N) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${k.authority}", path: "${k.path}", query: "${k.query}", fragment: "${k.fragment}"}`);
				if (k.scheme && !s.test(k.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
				if (k.path) {
					if (k.authority) {
						if (!a.test(k.path)) throw new Error("[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash (\"/\") character");
					} else if (o.test(k.path)) throw new Error("[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters (\"//\")");
				}
			}
			const c = "", u = "/", d = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
			class m {
				static isUri(N) {
					return N instanceof m || !!N && typeof N.authority == "string" && typeof N.fragment == "string" && typeof N.path == "string" && typeof N.query == "string" && typeof N.scheme == "string" && typeof N.fsPath == "string" && typeof N.with == "function" && typeof N.toString == "function";
				}
				scheme;
				authority;
				path;
				query;
				fragment;
				constructor(N, R, S, M, I, D = !1) {
					typeof N == "object" ? (this.scheme = N.scheme || c, this.authority = N.authority || c, this.path = N.path || c, this.query = N.query || c, this.fragment = N.fragment || c) : (this.scheme = (function(P, W) {
						return P || W ? P : "file";
					})(N, D), this.authority = R || c, this.path = (function(P, W) {
						switch (P) {
							case "https":
							case "http":
							case "file": W ? W[0] !== u && (W = u + W) : W = u;
						}
						return W;
					})(this.scheme, S || c), this.query = M || c, this.fragment = I || c, l(this, D));
				}
				get fsPath() {
					return T(this);
				}
				with(N) {
					if (!N) return this;
					let { scheme: R, authority: S, path: M, query: I, fragment: D } = N;
					return R === void 0 ? R = this.scheme : R === null && (R = c), S === void 0 ? S = this.authority : S === null && (S = c), M === void 0 ? M = this.path : M === null && (M = c), I === void 0 ? I = this.query : I === null && (I = c), D === void 0 ? D = this.fragment : D === null && (D = c), R === this.scheme && S === this.authority && M === this.path && I === this.query && D === this.fragment ? this : new p(R, S, M, I, D);
				}
				static parse(N, R = !1) {
					const S = d.exec(N);
					return S ? new p(S[2] || c, w(S[4] || c), w(S[5] || c), w(S[7] || c), w(S[9] || c), R) : new p(c, c, c, c, c);
				}
				static file(N) {
					let R = c;
					if (r && (N = N.replace(/\\/g, u)), N[0] === u && N[1] === u) {
						const S = N.indexOf(u, 2);
						S === -1 ? (R = N.substring(2), N = u) : (R = N.substring(2, S), N = N.substring(S) || u);
					}
					return new p("file", R, N, c, c);
				}
				static from(N) {
					const R = new p(N.scheme, N.authority, N.path, N.query, N.fragment);
					return l(R, !0), R;
				}
				toString(N = !1) {
					return L(this, N);
				}
				toJSON() {
					return this;
				}
				static revive(N) {
					if (N) {
						if (N instanceof m) return N;
						{
							const R = new p(N);
							return R._formatted = N.external, R._fsPath = N._sep === f ? N.fsPath : null, R;
						}
					}
					return N;
				}
			}
			const f = r ? 1 : void 0;
			class p extends m {
				_formatted = null;
				_fsPath = null;
				get fsPath() {
					return this._fsPath || (this._fsPath = T(this)), this._fsPath;
				}
				toString(N = !1) {
					return N ? L(this, !0) : (this._formatted || (this._formatted = L(this, !1)), this._formatted);
				}
				toJSON() {
					const N = { $mid: 1 };
					return this._fsPath && (N.fsPath = this._fsPath, N._sep = f), this._formatted && (N.external = this._formatted), this.path && (N.path = this.path), this.scheme && (N.scheme = this.scheme), this.authority && (N.authority = this.authority), this.query && (N.query = this.query), this.fragment && (N.fragment = this.fragment), N;
				}
			}
			const b = {
				58: "%3A",
				47: "%2F",
				63: "%3F",
				35: "%23",
				91: "%5B",
				93: "%5D",
				64: "%40",
				33: "%21",
				36: "%24",
				38: "%26",
				39: "%27",
				40: "%28",
				41: "%29",
				42: "%2A",
				43: "%2B",
				44: "%2C",
				59: "%3B",
				61: "%3D",
				32: "%20"
			};
			function y(k, N, R) {
				let S, M = -1;
				for (let I = 0; I < k.length; I++) {
					const D = k.charCodeAt(I);
					if (D >= 97 && D <= 122 || D >= 65 && D <= 90 || D >= 48 && D <= 57 || D === 45 || D === 46 || D === 95 || D === 126 || N && D === 47 || R && D === 91 || R && D === 93 || R && D === 58) M !== -1 && (S += encodeURIComponent(k.substring(M, I)), M = -1), S !== void 0 && (S += k.charAt(I));
					else {
						S === void 0 && (S = k.substr(0, I));
						const P = b[D];
						P !== void 0 ? (M !== -1 && (S += encodeURIComponent(k.substring(M, I)), M = -1), S += P) : M === -1 && (M = I);
					}
				}
				return M !== -1 && (S += encodeURIComponent(k.substring(M))), S !== void 0 ? S : k;
			}
			function _(k) {
				let N;
				for (let R = 0; R < k.length; R++) {
					const S = k.charCodeAt(R);
					S === 35 || S === 63 ? (N === void 0 && (N = k.substr(0, R)), N += b[S]) : N !== void 0 && (N += k[R]);
				}
				return N !== void 0 ? N : k;
			}
			function T(k, N) {
				let R;
				return R = k.authority && k.path.length > 1 && k.scheme === "file" ? `//${k.authority}${k.path}` : k.path.charCodeAt(0) === 47 && (k.path.charCodeAt(1) >= 65 && k.path.charCodeAt(1) <= 90 || k.path.charCodeAt(1) >= 97 && k.path.charCodeAt(1) <= 122) && k.path.charCodeAt(2) === 58 ? k.path[1].toLowerCase() + k.path.substr(2) : k.path, r && (R = R.replace(/\//g, "\\")), R;
			}
			function L(k, N) {
				const R = N ? _ : y;
				let S = "", { scheme: M, authority: I, path: D, query: P, fragment: W } = k;
				if (M && (S += M, S += ":"), (I || M === "file") && (S += u, S += u), I) {
					let q = I.indexOf("@");
					if (q !== -1) {
						const B = I.substr(0, q);
						I = I.substr(q + 1), q = B.lastIndexOf(":"), q === -1 ? S += R(B, !1, !1) : (S += R(B.substr(0, q), !1, !1), S += ":", S += R(B.substr(q + 1), !1, !0)), S += "@";
					}
					I = I.toLowerCase(), q = I.lastIndexOf(":"), q === -1 ? S += R(I, !1, !0) : (S += R(I.substr(0, q), !1, !0), S += I.substr(q));
				}
				if (D) {
					if (D.length >= 3 && D.charCodeAt(0) === 47 && D.charCodeAt(2) === 58) {
						const q = D.charCodeAt(1);
						q >= 65 && q <= 90 && (D = `/${String.fromCharCode(q + 32)}:${D.substr(3)}`);
					} else if (D.length >= 2 && D.charCodeAt(1) === 58) {
						const q = D.charCodeAt(0);
						q >= 65 && q <= 90 && (D = `${String.fromCharCode(q + 32)}:${D.substr(2)}`);
					}
					S += R(D, !0, !1);
				}
				return P && (S += "?", S += R(P, !1, !1)), W && (S += "#", S += N ? W : y(W, !1, !1)), S;
			}
			function z(k) {
				try {
					return decodeURIComponent(k);
				} catch {
					return k.length > 3 ? k.substr(0, 3) + z(k.substr(3)) : k;
				}
			}
			const H = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
			function w(k) {
				return k.match(H) ? k.replace(H, ((N) => z(N))) : k;
			}
			var g = n(470);
			const v = g.posix || g, E = "/";
			var C;
			(function(k) {
				k.joinPath = function(N, ...R) {
					return N.with({ path: v.join(N.path, ...R) });
				}, k.resolvePath = function(N, ...R) {
					let S = N.path, M = !1;
					S[0] !== E && (S = E + S, M = !0);
					let I = v.resolve(S, ...R);
					return M && I[0] === E && !N.authority && (I = I.substring(1)), N.with({ path: I });
				}, k.dirname = function(N) {
					if (N.path.length === 0 || N.path === E) return N;
					let R = v.dirname(N.path);
					return R.length === 1 && R.charCodeAt(0) === 46 && (R = ""), N.with({ path: R });
				}, k.basename = function(N) {
					return v.basename(N.path);
				}, k.extname = function(N) {
					return v.extname(N.path);
				};
			})(C || (C = {}));
		})(), Ul = i;
	})();
	const { URI: jm, Utils: q1 } = Ul;
	function pr(e) {
		const t = e[0];
		return t === e[e.length - 1] && (t === "'" || t === "\"") && (e = e.substring(1, e.length - 1)), e;
	}
	function Gm(e, t) {
		return !e.length || t === "handlebars" && /{{|}}/.test(e) ? !1 : /\b(w[\w\d+.-]*:\/\/)?[^\s()<>]+(?:\([\w\d]+\)|([^[:punct:]\s]|\/?))/.test(e);
	}
	function Xm(e, t, n, i) {
		if (/^\s*javascript\:/i.test(t) || /[\n\r]/.test(t)) return;
		t = t.replace(/^\s*/g, "");
		const r = t.match(/^(\w[\w\d+.-]*):/);
		if (r) {
			const s = r[1].toLowerCase();
			return s === "http" || s === "https" || s === "file" ? t : void 0;
		}
		return /^\#/i.test(t) ? e + t : /^\/\//i.test(t) ? (Ge(e, "https://") ? "https" : "http") + ":" + t.replace(/^\s*/g, "") : n ? n.resolveReference(t, i || e) : t;
	}
	function Jm(e, t, n, i, r, s) {
		const a = pr(n);
		if (!Gm(a, e.languageId)) return;
		a.length < n.length && (i++, r--);
		const o = Xm(e.uri, a, t, s);
		if (!o) return;
		const l = Qm(o, e);
		return {
			range: Y.create(e.positionAt(i), e.positionAt(r)),
			target: l
		};
	}
	const Ym = 35;
	function Qm(e, t) {
		try {
			let n = jm.parse(e);
			return n.scheme === "file" && n.query && (n = n.with({ query: null }), e = n.toString(!0)), n.scheme === "file" && n.fragment && !(e.startsWith(t.uri) && e.charCodeAt(t.uri.length) === Ym) ? n.with({ fragment: null }).toString(!0) : e;
		} catch {
			return;
		}
	}
	var Zm = class {
		constructor(e) {
			this.dataManager = e;
		}
		findDocumentLinks(e, t) {
			const n = [], i = ye(e.getText(), 0);
			let r = i.scan(), s, a, o = !1, l;
			const c = {};
			for (; r !== U.EOS;) {
				switch (r) {
					case U.StartTag:
						a = i.getTokenText().toLowerCase(), l || (o = a === "base");
						break;
					case U.AttributeName:
						s = i.getTokenText().toLowerCase();
						break;
					case U.AttributeValue: if (a && s && this.dataManager.isPathAttribute(a, s)) {
						const u = i.getTokenText();
						if (!o) {
							const d = Jm(e, t, u, i.getTokenOffset(), i.getTokenEnd(), l);
							d && n.push(d);
						}
						o && typeof l > "u" && (l = pr(u), l && t && (l = t.resolveReference(l, e.uri))), o = !1, s = void 0;
					} else if (s === "id") {
						const u = pr(i.getTokenText());
						c[u] = i.getTokenOffset();
					}
				}
				r = i.scan();
			}
			for (const u of n) {
				const d = e.uri + "#";
				if (u.target && Ge(u.target, d)) {
					const m = c[u.target.substring(d.length)];
					if (m !== void 0) {
						const f = e.positionAt(m);
						u.target = `${d}${f.line + 1},${f.character + 1}`;
					} else u.target = e.uri;
				}
			}
			return n;
		}
	};
	function Km(e, t, n) {
		const i = e.offsetAt(t), r = n.findNodeAt(i);
		if (!r.tag) return [];
		const s = [], a = ql(U.StartTag, e, r.start), o = typeof r.endTagStart == "number" && ql(U.EndTag, e, r.endTagStart);
		return (a && Wl(a, t) || o && Wl(o, t)) && (a && s.push({
			kind: Un.Read,
			range: a
		}), o && s.push({
			kind: Un.Read,
			range: o
		})), s;
	}
	function Pl(e, t) {
		return e.line < t.line || e.line === t.line && e.character <= t.character;
	}
	function Wl(e, t) {
		return Pl(e.start, t) && Pl(t, e.end);
	}
	function ql(e, t, n) {
		const i = ye(t.getText(), n);
		let r = i.scan();
		for (; r !== U.EOS && r !== e;) r = i.scan();
		return r !== U.EOS ? {
			start: t.positionAt(i.getTokenOffset()),
			end: t.positionAt(i.getTokenEnd())
		} : null;
	}
	function e1(e, t) {
		const n = [], i = Ol(e, t);
		for (const s of i) r(s, void 0);
		return n;
		function r(s, a) {
			const o = ar.create(s.name, s.kind, s.range, e.uri, a?.name);
			if (o.containerName ?? (o.containerName = ""), n.push(o), s.children) for (const l of s.children) r(l, s);
		}
	}
	function Ol(e, t) {
		const n = [];
		return t.roots.forEach((i) => {
			Fl(e, i, n);
		}), n;
	}
	function Fl(e, t, n) {
		const i = t1(t), r = Y.create(e.positionAt(t.start), e.positionAt(t.end)), s = or.create(i, void 0, sr.Field, r, r);
		n.push(s), t.children.forEach((a) => {
			s.children ?? (s.children = []), Fl(e, a, s.children);
		});
	}
	function t1(e) {
		let t = e.tag;
		if (e.attributes) {
			const n = e.attributes.id, i = e.attributes.class;
			n && (t += `#${n.replace(/[\"\']/g, "")}`), i && (t += i.replace(/[\"\']/g, "").split(/\s+/).map((r) => `.${r}`).join(""));
		}
		return t || "?";
	}
	function n1(e, t, n, i) {
		const r = e.offsetAt(t), s = i.findNodeAt(r);
		if (!s.tag || !i1(s, r, s.tag)) return null;
		const a = [], o = {
			start: e.positionAt(s.start + 1),
			end: e.positionAt(s.start + 1 + s.tag.length)
		};
		if (a.push({
			range: o,
			newText: n
		}), s.endTagStart) {
			const l = {
				start: e.positionAt(s.endTagStart + 2),
				end: e.positionAt(s.endTagStart + 2 + s.tag.length)
			};
			a.push({
				range: l,
				newText: n
			});
		}
		return { changes: { [e.uri.toString()]: a } };
	}
	function i1(e, t, n) {
		return e.endTagStart && e.endTagStart + 2 <= t && t <= e.endTagStart + 2 + n.length ? !0 : e.start + 1 <= t && t <= e.start + 1 + n.length;
	}
	function r1(e, t, n) {
		const i = e.offsetAt(t), r = n.findNodeAt(i);
		if (!r.tag || !r.endTagStart) return null;
		if (r.start + 1 <= i && i <= r.start + 1 + r.tag.length) {
			const s = i - 1 - r.start + r.endTagStart + 2;
			return e.positionAt(s);
		}
		if (r.endTagStart + 2 <= i && i <= r.endTagStart + 2 + r.tag.length) {
			const s = i - 2 - r.endTagStart + r.start + 1;
			return e.positionAt(s);
		}
		return null;
	}
	function Bl(e, t, n) {
		const i = e.offsetAt(t), r = n.findNodeAt(i), s = r.tag ? r.tag.length : 0;
		return r.endTagStart && (r.start + 1 <= i && i <= r.start + 1 + s || r.endTagStart + 2 <= i && i <= r.endTagStart + 2 + s) ? [Y.create(e.positionAt(r.start + 1), e.positionAt(r.start + 1 + s)), Y.create(e.positionAt(r.endTagStart + 2), e.positionAt(r.endTagStart + 2 + s))] : null;
	}
	var s1 = class {
		constructor(e) {
			this.dataManager = e;
		}
		limitRanges(e, t) {
			e = e.sort((u, d) => {
				let m = u.startLine - d.startLine;
				return m === 0 && (m = u.endLine - d.endLine), m;
			});
			let n;
			const i = [], r = [], s = [], a = (u, d) => {
				r[u] = d, d < 30 && (s[d] = (s[d] || 0) + 1);
			};
			for (let u = 0; u < e.length; u++) {
				const d = e[u];
				if (!n) n = d, a(u, 0);
				else if (d.startLine > n.startLine) {
					if (d.endLine <= n.endLine) i.push(n), n = d, a(u, i.length);
					else if (d.startLine > n.endLine) {
						do
							n = i.pop();
						while (n && d.startLine > n.endLine);
						n && i.push(n), n = d, a(u, i.length);
					}
				}
			}
			let o = 0, l = 0;
			for (let u = 0; u < s.length; u++) {
				const d = s[u];
				if (d) {
					if (d + o > t) {
						l = u;
						break;
					}
					o += d;
				}
			}
			const c = [];
			for (let u = 0; u < e.length; u++) {
				const d = r[u];
				typeof d == "number" && (d < l || d === l && o++ < t) && c.push(e[u]);
			}
			return c;
		}
		getFoldingRanges(e, t) {
			const n = this.dataManager.getVoidElements(e.languageId), i = ye(e.getText());
			let r = i.scan();
			const s = [], a = [];
			let o = null, l = -1;
			function c(d) {
				s.push(d), l = d.startLine;
			}
			for (; r !== U.EOS;) {
				switch (r) {
					case U.StartTag: {
						const d = i.getTokenText(), m = e.positionAt(i.getTokenOffset()).line;
						a.push({
							startLine: m,
							tagName: d
						}), o = d;
						break;
					}
					case U.EndTag:
						o = i.getTokenText();
						break;
					case U.StartTagClose: if (!o || !this.dataManager.isVoidElement(o, n)) break;
					case U.EndTagClose:
					case U.StartTagSelfClose: {
						let d = a.length - 1;
						for (; d >= 0 && a[d].tagName !== o;) d--;
						if (d >= 0) {
							const m = a[d];
							a.length = d;
							const f = e.positionAt(i.getTokenOffset()).line, p = m.startLine, b = f - 1;
							b > p && l !== p && c({
								startLine: p,
								endLine: b
							});
						}
						break;
					}
					case U.Comment: {
						let d = e.positionAt(i.getTokenOffset()).line;
						const m = i.getTokenText().match(/^\s*#(region\b)|(endregion\b)/);
						if (m) if (m[1]) a.push({
							startLine: d,
							tagName: ""
						});
						else {
							let f = a.length - 1;
							for (; f >= 0 && a[f].tagName.length;) f--;
							if (f >= 0) {
								const p = a[f];
								a.length = f;
								const b = d;
								d = p.startLine, b > d && l !== d && c({
									startLine: d,
									endLine: b,
									kind: zn.Region
								});
							}
						}
						else {
							const f = e.positionAt(i.getTokenOffset() + i.getTokenLength()).line;
							d < f && c({
								startLine: d,
								endLine: f,
								kind: zn.Comment
							});
						}
						break;
					}
				}
				r = i.scan();
			}
			const u = t && t.rangeLimit || Number.MAX_VALUE;
			return s.length > u ? this.limitRanges(s, u) : s;
		}
	}, a1 = class {
		constructor(e) {
			this.htmlParser = e;
		}
		getSelectionRanges(e, t) {
			const n = this.htmlParser.parseDocument(e);
			return t.map((i) => this.getSelectionRange(i, e, n));
		}
		getSelectionRange(e, t, n) {
			const i = this.getApplicableRanges(t, e, n);
			let r, s;
			for (let a = i.length - 1; a >= 0; a--) {
				const o = i[a];
				(!r || o[0] !== r[0] || o[1] !== r[1]) && (s = Wn.create(Y.create(t.positionAt(i[a][0]), t.positionAt(i[a][1])), s)), r = o;
			}
			return s || (s = Wn.create(Y.create(e, e))), s;
		}
		getApplicableRanges(e, t, n) {
			const i = e.offsetAt(t), r = n.findNodeAt(i);
			let s = this.getAllParentTagRanges(r);
			if (r.startTagEnd && !r.endTagStart) {
				if (r.startTagEnd !== r.end) return [[r.start, r.end]];
				const a = Y.create(e.positionAt(r.startTagEnd - 2), e.positionAt(r.startTagEnd));
				return e.getText(a) === "/>" ? s.unshift([r.start + 1, r.startTagEnd - 2]) : s.unshift([r.start + 1, r.startTagEnd - 1]), s = this.getAttributeLevelRanges(e, r, i).concat(s), s;
			}
			return !r.startTagEnd || !r.endTagStart ? s : (s.unshift([r.start, r.end]), r.start < i && i < r.startTagEnd ? (s.unshift([r.start + 1, r.startTagEnd - 1]), s = this.getAttributeLevelRanges(e, r, i).concat(s), s) : r.startTagEnd <= i && i <= r.endTagStart ? (s.unshift([r.startTagEnd, r.endTagStart]), s) : (i >= r.endTagStart + 2 && s.unshift([r.endTagStart + 2, r.end - 1]), s));
		}
		getAllParentTagRanges(e) {
			let t = e;
			const n = [];
			for (; t.parent;) t = t.parent, this.getNodeRanges(t).forEach((i) => n.push(i));
			return n;
		}
		getNodeRanges(e) {
			return e.startTagEnd && e.endTagStart && e.startTagEnd < e.endTagStart ? [[e.startTagEnd, e.endTagStart], [e.start, e.end]] : [[e.start, e.end]];
		}
		getAttributeLevelRanges(e, t, n) {
			const i = Y.create(e.positionAt(t.start), e.positionAt(t.end)), r = e.getText(i), s = n - t.start, a = ye(r);
			let o = a.scan();
			const l = t.start, c = [];
			let u = !1, d = -1;
			for (; o !== U.EOS;) {
				switch (o) {
					case U.AttributeName:
						if (s < a.getTokenOffset()) {
							u = !1;
							break;
						}
						s <= a.getTokenEnd() && c.unshift([a.getTokenOffset(), a.getTokenEnd()]), u = !0, d = a.getTokenOffset();
						break;
					case U.AttributeValue: {
						if (!u) break;
						const m = a.getTokenText();
						if (s < a.getTokenOffset()) {
							c.push([d, a.getTokenEnd()]);
							break;
						}
						s >= a.getTokenOffset() && s <= a.getTokenEnd() && (c.unshift([a.getTokenOffset(), a.getTokenEnd()]), (m[0] === "\"" && m[m.length - 1] === "\"" || m[0] === "'" && m[m.length - 1] === "'") && s >= a.getTokenOffset() + 1 && s <= a.getTokenEnd() - 1 && c.unshift([a.getTokenOffset() + 1, a.getTokenEnd() - 1]), c.push([d, a.getTokenEnd()]));
						break;
					}
				}
				o = a.scan();
			}
			return c.map((m) => [m[0] + l, m[1] + l]);
		}
	};
	const o1 = {
		version: 1.1,
		tags: [
			{
				name: "html",
				description: {
					kind: "markdown",
					value: "The html element represents the root of an HTML document."
				},
				attributes: [
					{
						name: "manifest",
						description: {
							kind: "markdown",
							value: "Specifies the URI of a resource manifest indicating resources that should be cached locally. See [Using the application cache](https://developer.mozilla.org/en-US/docs/Web/HTML/Using_the_application_cache) for details."
						}
					},
					{
						name: "version",
						description: "Specifies the version of the HTML [Document Type Definition](https://developer.mozilla.org/en-US/docs/Glossary/DTD \"Document Type Definition: In HTML, the doctype is the required \"<!DOCTYPE html>\" preamble found at the top of all documents. Its sole purpose is to prevent a browser from switching into so-called “quirks mode” when rendering a document; that is, the \"<!DOCTYPE html>\" doctype ensures that the browser makes a best-effort attempt at following the relevant specifications, rather than using a different rendering mode that is incompatible with some specifications.\") that governs the current document. This attribute is not needed, because it is redundant with the version information in the document type declaration."
					},
					{
						name: "xmlns",
						description: "Specifies the XML Namespace of the document. Default value is `\"http://www.w3.org/1999/xhtml\"`. This is required in documents parsed with XML parsers, and optional in text/html documents."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/html"
				}]
			},
			{
				name: "head",
				description: {
					kind: "markdown",
					value: "The head element represents a collection of metadata for the Document."
				},
				attributes: [{
					name: "profile",
					description: "The URIs of one or more metadata profiles, separated by white space."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/head"
				}]
			},
			{
				name: "title",
				description: {
					kind: "markdown",
					value: "The title element represents the document's title or name. Authors should use titles that identify their documents even when they are used out of context, for example in a user's history or bookmarks, or in search results. The document's title is often different from its first heading, since the first heading does not have to stand alone when taken out of context."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/title"
				}]
			},
			{
				name: "base",
				description: {
					kind: "markdown",
					value: "The base element allows authors to specify the document base URL for the purposes of resolving relative URLs, and the name of the default browsing context for the purposes of following hyperlinks. The element does not represent any content beyond this information."
				},
				void: !0,
				attributes: [{
					name: "href",
					description: {
						kind: "markdown",
						value: "The base URL to be used throughout the document for relative URL addresses. If this attribute is specified, this element must come before any other elements with attributes whose values are URLs. Absolute and relative URLs are allowed."
					}
				}, {
					name: "target",
					valueSet: "target",
					description: {
						kind: "markdown",
						value: "A name or keyword indicating the default location to display the result when hyperlinks or forms cause navigation, for elements that do not have an explicit target reference. It is a name of, or keyword for, a _browsing context_ (for example: tab, window, or inline frame). The following keywords have special meanings:\n\n*   `_self`: Load the result into the same browsing context as the current one. This value is the default if the attribute is not specified.\n*   `_blank`: Load the result into a new unnamed browsing context.\n*   `_parent`: Load the result into the parent browsing context of the current one. If there is no parent, this option behaves the same way as `_self`.\n*   `_top`: Load the result into the top-level browsing context (that is, the browsing context that is an ancestor of the current one, and has no parent). If there is no parent, this option behaves the same way as `_self`.\n\nIf this attribute is specified, this element must come before any other elements with attributes whose values are URLs."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/base"
				}]
			},
			{
				name: "link",
				description: {
					kind: "markdown",
					value: "The link element allows authors to link their document to other resources."
				},
				void: !0,
				attributes: [
					{
						name: "href",
						description: {
							kind: "markdown",
							value: "This attribute specifies the [URL](https://developer.mozilla.org/en-US/docs/Glossary/URL \"URL: Uniform Resource Locator (URL) is a text string specifying where a resource can be found on the Internet.\") of the linked resource. A URL can be absolute or relative."
						}
					},
					{
						name: "crossorigin",
						valueSet: "xo",
						description: {
							kind: "markdown",
							value: "This enumerated attribute indicates whether [CORS](https://developer.mozilla.org/en-US/docs/Glossary/CORS \"CORS: CORS (Cross-Origin Resource Sharing) is a system, consisting of transmitting HTTP headers, that determines whether browsers block frontend JavaScript code from accessing responses for cross-origin requests.\") must be used when fetching the resource. [CORS-enabled images](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_Enabled_Image) can be reused in the [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas \"Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.\") element without being _tainted_. The allowed values are:\n\n`anonymous`\n\nA cross-origin request (i.e. with an [`Origin`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin \"The Origin request header indicates where a fetch originates from. It doesn't include any path information, but only the server name. It is sent with CORS requests, as well as with POST requests. It is similar to the Referer header, but, unlike this header, it doesn't disclose the whole path.\") HTTP header) is performed, but no credential is sent (i.e. no cookie, X.509 certificate, or HTTP Basic authentication). If the server does not give credentials to the origin site (by not setting the [`Access-Control-Allow-Origin`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin \"The Access-Control-Allow-Origin response header indicates whether the response can be shared with requesting code from the given origin.\") HTTP header) the image will be tainted and its usage restricted.\n\n`use-credentials`\n\nA cross-origin request (i.e. with an `Origin` HTTP header) is performed along with a credential sent (i.e. a cookie, certificate, and/or HTTP Basic authentication is performed). If the server does not give credentials to the origin site (through [`Access-Control-Allow-Credentials`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials \"The Access-Control-Allow-Credentials response header tells browsers whether to expose the response to frontend JavaScript code when the request's credentials mode (Request.credentials) is \"include\".\") HTTP header), the resource will be _tainted_ and its usage restricted.\n\nIf the attribute is not present, the resource is fetched without a [CORS](https://developer.mozilla.org/en-US/docs/Glossary/CORS \"CORS: CORS (Cross-Origin Resource Sharing) is a system, consisting of transmitting HTTP headers, that determines whether browsers block frontend JavaScript code from accessing responses for cross-origin requests.\") request (i.e. without sending the `Origin` HTTP header), preventing its non-tainted usage. If invalid, it is handled as if the enumerated keyword **anonymous** was used. See [CORS settings attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for additional information."
						}
					},
					{
						name: "rel",
						description: {
							kind: "markdown",
							value: "This attribute names a relationship of the linked document to the current document. The attribute must be a space-separated list of the [link types values](https://developer.mozilla.org/en-US/docs/Web/HTML/Link_types)."
						}
					},
					{
						name: "media",
						description: {
							kind: "markdown",
							value: "This attribute specifies the media that the linked resource applies to. Its value must be a media type / [media query](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_queries). This attribute is mainly useful when linking to external stylesheets — it allows the user agent to pick the best adapted one for the device it runs on.\n\n**Notes:**\n\n*   In HTML 4, this can only be a simple white-space-separated list of media description literals, i.e., [media types and groups](https://developer.mozilla.org/en-US/docs/Web/CSS/@media), where defined and allowed as values for this attribute, such as `print`, `screen`, `aural`, `braille`. HTML5 extended this to any kind of [media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_queries), which are a superset of the allowed values of HTML 4.\n*   Browsers not supporting [CSS3 Media Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Media_queries) won't necessarily recognize the adequate link; do not forget to set fallback links, the restricted set of media queries defined in HTML 4."
						}
					},
					{
						name: "hreflang",
						description: {
							kind: "markdown",
							value: "This attribute indicates the language of the linked resource. It is purely advisory. Allowed values are determined by [BCP47](https://www.ietf.org/rfc/bcp/bcp47.txt). Use this attribute only if the [`href`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#attr-href) attribute is present."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "This attribute is used to define the type of the content linked to. The value of the attribute should be a MIME type such as **text/html**, **text/css**, and so on. The common use of this attribute is to define the type of stylesheet being referenced (such as **text/css**), but given that CSS is the only stylesheet language used on the web, not only is it possible to omit the `type` attribute, but is actually now recommended practice. It is also used on `rel=\"preload\"` link types, to make sure the browser only downloads file types that it supports."
						}
					},
					{
						name: "sizes",
						description: {
							kind: "markdown",
							value: "This attribute defines the sizes of the icons for visual media contained in the resource. It must be present only if the [`rel`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/link#attr-rel) contains a value of `icon` or a non-standard type such as Apple's `apple-touch-icon`. It may have the following values:\n\n*   `any`, meaning that the icon can be scaled to any size as it is in a vector format, like `image/svg+xml`.\n*   a white-space separated list of sizes, each in the format `_<width in pixels>_x_<height in pixels>_` or `_<width in pixels>_X_<height in pixels>_`. Each of these sizes must be contained in the resource.\n\n**Note:** Most icon formats are only able to store one single icon; therefore most of the time the [`sizes`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes#attr-sizes) contains only one entry. MS's ICO format does, as well as Apple's ICNS. ICO is more ubiquitous; you should definitely use it."
						}
					},
					{
						name: "as",
						description: "This attribute is only used when `rel=\"preload\"` or `rel=\"prefetch\"` has been set on the `<link>` element. It specifies the type of content being loaded by the `<link>`, which is necessary for content prioritization, request matching, application of correct [content security policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP), and setting of correct [`Accept`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept \"The Accept request HTTP header advertises which content types, expressed as MIME types, the client is able to understand. Using content negotiation, the server then selects one of the proposals, uses it and informs the client of its choice with the Content-Type response header. Browsers set adequate values for this header depending on\xA0the context where the request is done: when fetching a CSS stylesheet a different value is set for the request than when fetching an image,\xA0video or a script.\") request header."
					},
					{
						name: "importance",
						description: "Indicates the relative importance of the resource. Priority hints are delegated using the values:"
					},
					{
						name: "importance",
						description: "**`auto`**: Indicates\xA0**no\xA0preference**. The browser may use its own heuristics to decide the priority of the resource.\n\n**`high`**: Indicates to the\xA0browser\xA0that the resource is of\xA0**high** priority.\n\n**`low`**:\xA0Indicates to the\xA0browser\xA0that the resource is of\xA0**low** priority.\n\n**Note:** The `importance` attribute may only be used for the `<link>` element if `rel=\"preload\"` or `rel=\"prefetch\"` is present."
					},
					{
						name: "integrity",
						description: "Contains inline metadata — a base64-encoded cryptographic hash of the resource (file) you’re telling the browser to fetch. The browser can use this to verify that the fetched resource has been delivered free of unexpected manipulation. See [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)."
					},
					{
						name: "referrerpolicy",
						description: "A string indicating which referrer to use when fetching the resource:\n\n*   `no-referrer` means that the [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will not be sent.\n*   `no-referrer-when-downgrade` means that no [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will be sent when navigating to an origin without TLS (HTTPS). This is a user agent’s default behavior, if no policy is otherwise specified.\n*   `origin` means that the referrer will be the origin of the page, which is roughly the scheme, the host, and the port.\n*   `origin-when-cross-origin` means that navigating to other origins will be limited to the scheme, the host, and the port, while navigating on the same origin will include the referrer's path.\n*   `unsafe-url` means that the referrer will include the origin and the path (but not the fragment, password, or username). This case is unsafe because it can leak origins and paths from TLS-protected resources to insecure origins."
					},
					{
						name: "title",
						description: "The `title` attribute has special semantics on the `<link>` element. When used on a `<link rel=\"stylesheet\">` it defines a [preferred or an alternate stylesheet](https://developer.mozilla.org/en-US/docs/Web/CSS/Alternative_style_sheets). Incorrectly using it may [cause the stylesheet to be ignored](https://developer.mozilla.org/en-US/docs/Correctly_Using_Titles_With_External_Stylesheets)."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/link"
				}]
			},
			{
				name: "meta",
				description: {
					kind: "markdown",
					value: "The meta element represents various kinds of metadata that cannot be expressed using the title, base, link, style, and script elements."
				},
				void: !0,
				attributes: [
					{
						name: "name",
						description: {
							kind: "markdown",
							value: `This attribute defines the name of a piece of document-level metadata. It should not be set if one of the attributes [\`itemprop\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes#attr-itemprop), [\`http-equiv\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-http-equiv) or [\`charset\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-charset) is also set.

This metadata name is associated with the value contained by the [\`content\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-content) attribute. The possible values for the name attribute are:

*   \`application-name\` which defines the name of the application running in the web page.
    
    **Note:**
    
    *   Browsers may use this to identify the application. It is different from the [\`<title>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/title "The HTML Title element (<title>) defines the document's title that is shown in a browser's title bar or a page's tab.") element, which usually contain the application name, but may also contain information like the document name or a status.
    *   Simple web pages shouldn't define an application-name.
    
*   \`author\` which defines the name of the document's author.
*   \`description\` which contains a short and accurate summary of the content of the page. Several browsers, like Firefox and Opera, use this as the default description of bookmarked pages.
*   \`generator\` which contains the identifier of the software that generated the page.
*   \`keywords\` which contains words relevant to the page's content separated by commas.
*   \`referrer\` which controls the [\`Referer\` HTTP header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) attached to requests sent from the document:
    
    Values for the \`content\` attribute of \`<meta name="referrer">\`
    
    \`no-referrer\`
    
    Do not send a HTTP \`Referrer\` header.
    
    \`origin\`
    
    Send the [origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin) of the document.
    
    \`no-referrer-when-downgrade\`
    
    Send the [origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin) as a referrer to URLs as secure as the current page, (https→https), but does not send a referrer to less secure URLs (https→http). This is the default behaviour.
    
    \`origin-when-cross-origin\`
    
    Send the full URL (stripped of parameters) for same-origin requests, but only send the [origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin) for other cases.
    
    \`same-origin\`
    
    A referrer will be sent for [same-site origins](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy), but cross-origin requests will contain no referrer information.
    
    \`strict-origin\`
    
    Only send the origin of the document as the referrer to a-priori as-much-secure destination (HTTPS->HTTPS), but don't send it to a less secure destination (HTTPS->HTTP).
    
    \`strict-origin-when-cross-origin\`
    
    Send a full URL when performing a same-origin request, only send the origin of the document to a-priori as-much-secure destination (HTTPS->HTTPS), and send no header to a less secure destination (HTTPS->HTTP).
    
    \`unsafe-URL\`
    
    Send the full URL (stripped of parameters) for same-origin or cross-origin requests.
    
    **Notes:**
    
    *   Some browsers support the deprecated values of \`always\`, \`default\`, and \`never\` for referrer.
    *   Dynamically inserting \`<meta name="referrer">\` (with [\`document.write\`](https://developer.mozilla.org/en-US/docs/Web/API/Document/write) or [\`appendChild\`](https://developer.mozilla.org/en-US/docs/Web/API/Node/appendChild)) makes the referrer behaviour unpredictable.
    *   When several conflicting policies are defined, the no-referrer policy is applied.
    

This attribute may also have a value taken from the extended list defined on [WHATWG Wiki MetaExtensions page](https://wiki.whatwg.org/wiki/MetaExtensions). Although none have been formally accepted yet, a few commonly used names are:

*   \`creator\` which defines the name of the creator of the document, such as an organization or institution. If there are more than one, several [\`<meta>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta "The HTML <meta> element represents metadata that cannot be represented by other HTML meta-related elements, like <base>, <link>, <script>, <style> or <title>.") elements should be used.
*   \`googlebot\`, a synonym of \`robots\`, is only followed by Googlebot (the indexing crawler for Google).
*   \`publisher\` which defines the name of the document's publisher.
*   \`robots\` which defines the behaviour that cooperative crawlers, or "robots", should use with the page. It is a comma-separated list of the values below:
    
    Values for the content of \`<meta name="robots">\`
    
    Value
    
    Description
    
    Used by
    
    \`index\`
    
    Allows the robot to index the page (default).
    
    All
    
    \`noindex\`
    
    Requests the robot to not index the page.
    
    All
    
    \`follow\`
    
    Allows the robot to follow the links on the page (default).
    
    All
    
    \`nofollow\`
    
    Requests the robot to not follow the links on the page.
    
    All
    
    \`none\`
    
    Equivalent to \`noindex, nofollow\`
    
    [Google](https://support.google.com/webmasters/answer/79812)
    
    \`noodp\`
    
    Prevents using the [Open Directory Project](https://www.dmoz.org/) description, if any, as the page description in search engine results.
    
    [Google](https://support.google.com/webmasters/answer/35624#nodmoz), [Yahoo](https://help.yahoo.com/kb/search-for-desktop/meta-tags-robotstxt-yahoo-search-sln2213.html#cont5), [Bing](https://www.bing.com/webmaster/help/which-robots-metatags-does-bing-support-5198d240)
    
    \`noarchive\`
    
    Requests the search engine not to cache the page content.
    
    [Google](https://developers.google.com/webmasters/control-crawl-index/docs/robots_meta_tag#valid-indexing--serving-directives), [Yahoo](https://help.yahoo.com/kb/search-for-desktop/SLN2213.html), [Bing](https://www.bing.com/webmaster/help/which-robots-metatags-does-bing-support-5198d240)
    
    \`nosnippet\`
    
    Prevents displaying any description of the page in search engine results.
    
    [Google](https://developers.google.com/webmasters/control-crawl-index/docs/robots_meta_tag#valid-indexing--serving-directives), [Bing](https://www.bing.com/webmaster/help/which-robots-metatags-does-bing-support-5198d240)
    
    \`noimageindex\`
    
    Requests this page not to appear as the referring page of an indexed image.
    
    [Google](https://developers.google.com/webmasters/control-crawl-index/docs/robots_meta_tag#valid-indexing--serving-directives)
    
    \`nocache\`
    
    Synonym of \`noarchive\`.
    
    [Bing](https://www.bing.com/webmaster/help/which-robots-metatags-does-bing-support-5198d240)
    
    **Notes:**
    
    *   Only cooperative robots follow these rules. Do not expect to prevent e-mail harvesters with them.
    *   The robot still needs to access the page in order to read these rules. To prevent bandwidth consumption, use a _[robots.txt](https://developer.mozilla.org/en-US/docs/Glossary/robots.txt "robots.txt: Robots.txt is a file which is usually placed in the root of any website. It decides whether crawlers are permitted or forbidden access to the web site.")_ file.
    *   If you want to remove a page, \`noindex\` will work, but only after the robot visits the page again. Ensure that the \`robots.txt\` file is not preventing revisits.
    *   Some values are mutually exclusive, like \`index\` and \`noindex\`, or \`follow\` and \`nofollow\`. In these cases the robot's behaviour is undefined and may vary between them.
    *   Some crawler robots, like Google, Yahoo and Bing, support the same values for the HTTP header \`X-Robots-Tag\`; this allows non-HTML documents like images to use these rules.
    
*   \`slurp\`, is a synonym of \`robots\`, but only for Slurp - the crawler for Yahoo Search.
*   \`viewport\`, which gives hints about the size of the initial size of the [viewport](https://developer.mozilla.org/en-US/docs/Glossary/viewport "viewport: A viewport represents a polygonal (normally rectangular) area in computer graphics that is currently being viewed. In web browser terms, it refers to the part of the document you're viewing which is currently visible in its window (or the screen, if the document is being viewed in full screen mode). Content outside the viewport is not visible onscreen until scrolled into view."). Used by mobile devices only.
    
    Values for the content of \`<meta name="viewport">\`
    
    Value
    
    Possible subvalues
    
    Description
    
    \`width\`
    
    A positive integer number, or the text \`device-width\`
    
    Defines the pixel width of the viewport that you want the web site to be rendered at.
    
    \`height\`
    
    A positive integer, or the text \`device-height\`
    
    Defines the height of the viewport. Not used by any browser.
    
    \`initial-scale\`
    
    A positive number between \`0.0\` and \`10.0\`
    
    Defines the ratio between the device width (\`device-width\` in portrait mode or \`device-height\` in landscape mode) and the viewport size.
    
    \`maximum-scale\`
    
    A positive number between \`0.0\` and \`10.0\`
    
    Defines the maximum amount to zoom in. It must be greater or equal to the \`minimum-scale\` or the behaviour is undefined. Browser settings can ignore this rule and iOS10+ ignores it by default.
    
    \`minimum-scale\`
    
    A positive number between \`0.0\` and \`10.0\`
    
    Defines the minimum zoom level. It must be smaller or equal to the \`maximum-scale\` or the behaviour is undefined. Browser settings can ignore this rule and iOS10+ ignores it by default.
    
    \`user-scalable\`
    
    \`yes\` or \`no\`
    
    If set to \`no\`, the user is not able to zoom in the webpage. The default is \`yes\`. Browser settings can ignore this rule, and iOS10+ ignores it by default.
    
    Specification
    
    Status
    
    Comment
    
    [CSS Device Adaptation  
    The definition of '<meta name="viewport">' in that specification.](https://drafts.csswg.org/css-device-adapt/#viewport-meta)
    
    Working Draft
    
    Non-normatively describes the Viewport META element
    
    See also: [\`@viewport\`](https://developer.mozilla.org/en-US/docs/Web/CSS/@viewport "The @viewport CSS at-rule lets you configure the viewport through which the document is viewed. It's primarily used for mobile devices, but is also used by desktop browsers that support features like "snap to edge" (such as Microsoft Edge).")
    
    **Notes:**
    
    *   Though unstandardized, this declaration is respected by most mobile browsers due to de-facto dominance.
    *   The default values may vary between devices and browsers.
    *   To learn about this declaration in Firefox for Mobile, see [this article](https://developer.mozilla.org/en-US/docs/Mobile/Viewport_meta_tag "Mobile/Viewport meta tag").`
						}
					},
					{
						name: "http-equiv",
						description: {
							kind: "markdown",
							value: "Defines a pragma directive. The attribute is named `**http-equiv**(alent)` because all the allowed values are names of particular HTTP headers:\n\n*   `\"content-language\"`  \n    Defines the default language of the page. It can be overridden by the [lang](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang) attribute on any element.\n    \n    **Warning:** Do not use this value, as it is obsolete. Prefer the `lang` attribute on the [`<html>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/html \"The HTML <html> element represents the root (top-level element) of an HTML document, so it is also referred to as the root element. All other elements must be descendants of this element.\") element.\n    \n*   `\"content-security-policy\"`  \n    Allows page authors to define a [content policy](https://developer.mozilla.org/en-US/docs/Web/Security/CSP/CSP_policy_directives) for the current page. Content policies mostly specify allowed server origins and script endpoints which help guard against cross-site scripting attacks.\n*   `\"content-type\"`  \n    Defines the [MIME type](https://developer.mozilla.org/en-US/docs/Glossary/MIME_type) of the document, followed by its character encoding. It follows the same syntax as the HTTP `content-type` entity-header field, but as it is inside a HTML page, most values other than `text/html` are impossible. Therefore the valid syntax for its `content` is the string '`text/html`' followed by a character set with the following syntax: '`; charset=_IANAcharset_`', where `IANAcharset` is the _preferred MIME name_ for a character set as [defined by the IANA.](https://www.iana.org/assignments/character-sets)\n    \n    **Warning:** Do not use this value, as it is obsolete. Use the [`charset`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-charset) attribute on the [`<meta>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta \"The HTML <meta> element represents metadata that cannot be represented by other HTML meta-related elements, like <base>, <link>, <script>, <style> or <title>.\") element.\n    \n    **Note:** As [`<meta>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta \"The HTML <meta> element represents metadata that cannot be represented by other HTML meta-related elements, like <base>, <link>, <script>, <style> or <title>.\") can't change documents' types in XHTML or HTML5's XHTML serialization, never set the MIME type to an XHTML MIME type with `<meta>`.\n    \n*   `\"refresh\"`  \n    This instruction specifies:\n    *   The number of seconds until the page should be reloaded - only if the [`content`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-content) attribute contains a positive integer.\n    *   The number of seconds until the page should redirect to another - only if the [`content`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-content) attribute contains a positive integer followed by the string '`;url=`', and a valid URL.\n*   `\"set-cookie\"`  \n    Defines a [cookie](https://developer.mozilla.org/en-US/docs/cookie) for the page. Its content must follow the syntax defined in the [IETF HTTP Cookie Specification](https://tools.ietf.org/html/draft-ietf-httpstate-cookie-14).\n    \n    **Warning:** Do not use this instruction, as it is obsolete. Use the HTTP header [`Set-Cookie`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie) instead."
						}
					},
					{
						name: "content",
						description: {
							kind: "markdown",
							value: "This attribute contains the value for the [`http-equiv`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-http-equiv) or [`name`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-name) attribute, depending on which is used."
						}
					},
					{
						name: "charset",
						description: {
							kind: "markdown",
							value: "This attribute declares the page's character encoding. It must contain a [standard IANA MIME name for character encodings](https://www.iana.org/assignments/character-sets). Although the standard doesn't request a specific encoding, it suggests:\n\n*   Authors are encouraged to use [`UTF-8`](https://developer.mozilla.org/en-US/docs/Glossary/UTF-8).\n*   Authors should not use ASCII-incompatible encodings to avoid security risk: browsers not supporting them may interpret harmful content as HTML. This happens with the `JIS_C6226-1983`, `JIS_X0212-1990`, `HZ-GB-2312`, `JOHAB`, the ISO-2022 family and the EBCDIC family.\n\n**Note:** ASCII-incompatible encodings are those that don't map the 8-bit code points `0x20` to `0x7E` to the `0x0020` to `0x007E` Unicode code points)\n\n*   Authors **must not** use `CESU-8`, `UTF-7`, `BOCU-1` and/or `SCSU` as [cross-site scripting](https://developer.mozilla.org/en-US/docs/Glossary/Cross-site_scripting) attacks with these encodings have been demonstrated.\n*   Authors should not use `UTF-32` because not all HTML5 encoding algorithms can distinguish it from `UTF-16`.\n\n**Notes:**\n\n*   The declared character encoding must match the one the page was saved with to avoid garbled characters and security holes.\n*   The [`<meta>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta \"The HTML <meta> element represents metadata that cannot be represented by other HTML meta-related elements, like <base>, <link>, <script>, <style> or <title>.\") element declaring the encoding must be inside the [`<head>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/head \"The HTML <head> element provides general information (metadata) about the document, including its title and links to its\xA0scripts and style sheets.\") element and **within the first 1024 bytes** of the HTML as some browsers only look at those bytes before choosing an encoding.\n*   This [`<meta>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta \"The HTML <meta> element represents metadata that cannot be represented by other HTML meta-related elements, like <base>, <link>, <script>, <style> or <title>.\") element is only one part of the [algorithm to determine a page's character set](https://www.whatwg.org/specs/web-apps/current-work/multipage/parsing.html#encoding-sniffing-algorithm \"Algorithm charset page\"). The [`Content-Type` header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Type) and any [Byte-Order Marks](https://developer.mozilla.org/en-US/docs/Glossary/Byte-Order_Mark \"The definition of that term (Byte-Order Marks) has not been written yet; please consider contributing it!\") override this element.\n*   It is strongly recommended to define the character encoding. If a page's encoding is undefined, cross-scripting techniques are possible, such as the [`UTF-7` fallback cross-scripting technique](https://code.google.com/p/doctype-mirror/wiki/ArticleUtf7).\n*   The [`<meta>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta \"The HTML <meta> element represents metadata that cannot be represented by other HTML meta-related elements, like <base>, <link>, <script>, <style> or <title>.\") element with a `charset` attribute is a synonym for the pre-HTML5 `<meta http-equiv=\"Content-Type\" content=\"text/html; charset=_IANAcharset_\">`, where _`IANAcharset`_ contains the value of the equivalent [`charset`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-charset) attribute. This syntax is still allowed, although no longer recommended."
						}
					},
					{
						name: "scheme",
						description: "This attribute defines the scheme in which metadata is described. A scheme is a context leading to the correct interpretations of the [`content`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/meta#attr-content) value, like a format.\n\n**Warning:** Do not use this value, as it is obsolete. There is no replacement as there was no real usage for it."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/meta"
				}]
			},
			{
				name: "style",
				description: {
					kind: "markdown",
					value: "The style element allows authors to embed style information in their documents. The style element is one of several inputs to the styling processing model. The element does not represent content for the user."
				},
				attributes: [
					{
						name: "media",
						description: {
							kind: "markdown",
							value: "This attribute defines which media the style should be applied to. Its value is a [media query](https://developer.mozilla.org/en-US/docs/Web/Guide/CSS/Media_queries), which defaults to `all` if the attribute is missing."
						}
					},
					{
						name: "nonce",
						description: {
							kind: "markdown",
							value: "A cryptographic nonce (number used once) used to whitelist inline styles in a [style-src Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/style-src). The server must generate a unique nonce value each time it transmits a policy. It is critical to provide a nonce that cannot be guessed as bypassing a resource’s policy is otherwise trivial."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "This attribute defines the styling language as a MIME type (charset should not be specified). This attribute is optional and defaults to `text/css` if it is not specified — there is very little reason to include this in modern web documents."
						}
					},
					{
						name: "scoped",
						valueSet: "v"
					},
					{
						name: "title",
						description: "This attribute specifies [alternative style sheet](https://developer.mozilla.org/en-US/docs/Web/CSS/Alternative_style_sheets) sets."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/style"
				}]
			},
			{
				name: "body",
				description: {
					kind: "markdown",
					value: "The body element represents the content of the document."
				},
				attributes: [
					{
						name: "onafterprint",
						description: {
							kind: "markdown",
							value: "Function to call after the user has printed the document."
						}
					},
					{
						name: "onbeforeprint",
						description: {
							kind: "markdown",
							value: "Function to call when the user requests printing of the document."
						}
					},
					{
						name: "onbeforeunload",
						description: {
							kind: "markdown",
							value: "Function to call when the document is about to be unloaded."
						}
					},
					{
						name: "onhashchange",
						description: {
							kind: "markdown",
							value: "Function to call when the fragment identifier part (starting with the hash (`'#'`) character) of the document's current address has changed."
						}
					},
					{
						name: "onlanguagechange",
						description: {
							kind: "markdown",
							value: "Function to call when the preferred languages changed."
						}
					},
					{
						name: "onmessage",
						description: {
							kind: "markdown",
							value: "Function to call when the document has received a message."
						}
					},
					{
						name: "onoffline",
						description: {
							kind: "markdown",
							value: "Function to call when network communication has failed."
						}
					},
					{
						name: "ononline",
						description: {
							kind: "markdown",
							value: "Function to call when network communication has been restored."
						}
					},
					{ name: "onpagehide" },
					{ name: "onpageshow" },
					{
						name: "onpopstate",
						description: {
							kind: "markdown",
							value: "Function to call when the user has navigated session history."
						}
					},
					{
						name: "onstorage",
						description: {
							kind: "markdown",
							value: "Function to call when the storage area has changed."
						}
					},
					{
						name: "onunload",
						description: {
							kind: "markdown",
							value: "Function to call when the document is going away."
						}
					},
					{
						name: "alink",
						description: "Color of text for hyperlinks when selected. _This method is non-conforming, use CSS [`color`](https://developer.mozilla.org/en-US/docs/Web/CSS/color \"The color CSS property sets the foreground color value of an element's text and text decorations, and sets the currentcolor value.\") property in conjunction with the [`:active`](https://developer.mozilla.org/en-US/docs/Web/CSS/:active \"The :active CSS pseudo-class represents an element (such as a button) that is being activated by the user.\") pseudo-class instead._"
					},
					{
						name: "background",
						description: "URI of a image to use as a background. _This method is non-conforming, use CSS [`background`](https://developer.mozilla.org/en-US/docs/Web/CSS/background \"The background shorthand CSS property sets all background style properties at once, such as color, image, origin and size, or repeat method.\") property on the element instead._"
					},
					{
						name: "bgcolor",
						description: "Background color for the document. _This method is non-conforming, use CSS [`background-color`](https://developer.mozilla.org/en-US/docs/Web/CSS/background-color \"The background-color CSS property sets the background color of an element.\") property on the element instead._"
					},
					{
						name: "bottommargin",
						description: "The margin of the bottom of the body. _This method is non-conforming, use CSS [`margin-bottom`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin-bottom \"The margin-bottom CSS property sets the margin area on the bottom of an element. A positive value places it farther from its neighbors, while a negative value places it closer.\") property on the element instead._"
					},
					{
						name: "leftmargin",
						description: "The margin of the left of the body. _This method is non-conforming, use CSS [`margin-left`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin-left \"The margin-left CSS property sets the margin area on the left side of an element. A positive value places it farther from its neighbors, while a negative value places it closer.\") property on the element instead._"
					},
					{
						name: "link",
						description: "Color of text for unvisited hypertext links. _This method is non-conforming, use CSS [`color`](https://developer.mozilla.org/en-US/docs/Web/CSS/color \"The color CSS property sets the foreground color value of an element's text and text decorations, and sets the currentcolor value.\") property in conjunction with the [`:link`](https://developer.mozilla.org/en-US/docs/Web/CSS/:link \"The :link CSS pseudo-class represents an element that has not yet been visited. It matches every unvisited <a>, <area>, or <link> element that has an href attribute.\") pseudo-class instead._"
					},
					{
						name: "onblur",
						description: "Function to call when the document loses focus."
					},
					{
						name: "onerror",
						description: "Function to call when the document fails to load properly."
					},
					{
						name: "onfocus",
						description: "Function to call when the document receives focus."
					},
					{
						name: "onload",
						description: "Function to call when the document has finished loading."
					},
					{
						name: "onredo",
						description: "Function to call when the user has moved forward in undo transaction history."
					},
					{
						name: "onresize",
						description: "Function to call when the document has been resized."
					},
					{
						name: "onundo",
						description: "Function to call when the user has moved backward in undo transaction history."
					},
					{
						name: "rightmargin",
						description: "The margin of the right of the body. _This method is non-conforming, use CSS [`margin-right`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin-right \"The margin-right CSS property sets the margin area on the right side of an element. A positive value places it farther from its neighbors, while a negative value places it closer.\") property on the element instead._"
					},
					{
						name: "text",
						description: "Foreground color of text. _This method is non-conforming, use CSS [`color`](https://developer.mozilla.org/en-US/docs/Web/CSS/color \"The color CSS property sets the foreground color value of an element's text and text decorations, and sets the currentcolor value.\") property on the element instead._"
					},
					{
						name: "topmargin",
						description: "The margin of the top of the body. _This method is non-conforming, use CSS [`margin-top`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin-top \"The margin-top CSS property sets the margin area on the top of an element. A positive value places it farther from its neighbors, while a negative value places it closer.\") property on the element instead._"
					},
					{
						name: "vlink",
						description: "Color of text for visited hypertext links. _This method is non-conforming, use CSS [`color`](https://developer.mozilla.org/en-US/docs/Web/CSS/color \"The color CSS property sets the foreground color value of an element's text and text decorations, and sets the currentcolor value.\") property in conjunction with the [`:visited`](https://developer.mozilla.org/en-US/docs/Web/CSS/:visited \"The :visited CSS pseudo-class represents links that the user has already visited. For privacy reasons, the styles that can be modified using this selector are very limited.\") pseudo-class instead._"
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/body"
				}]
			},
			{
				name: "article",
				description: {
					kind: "markdown",
					value: "The article element represents a complete, or self-contained, composition in a document, page, application, or site and that is, in principle, independently distributable or reusable, e.g. in syndication. This could be a forum post, a magazine or newspaper article, a blog entry, a user-submitted comment, an interactive widget or gadget, or any other independent item of content. Each article should be identified, typically by including a heading (h1–h6 element) as a child of the article element."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/article"
				}]
			},
			{
				name: "section",
				description: {
					kind: "markdown",
					value: "The section element represents a generic section of a document or application. A section, in this context, is a thematic grouping of content. Each section should be identified, typically by including a heading ( h1- h6 element) as a child of the section element."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/section"
				}]
			},
			{
				name: "nav",
				description: {
					kind: "markdown",
					value: "The nav element represents a section of a page that links to other pages or to parts within the page: a section with navigation links."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/nav"
				}]
			},
			{
				name: "aside",
				description: {
					kind: "markdown",
					value: "The aside element represents a section of a page that consists of content that is tangentially related to the content around the aside element, and which could be considered separate from that content. Such sections are often represented as sidebars in printed typography."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/aside"
				}]
			},
			{
				name: "h1",
				description: {
					kind: "markdown",
					value: "The h1 element represents a section heading."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/Heading_Elements"
				}]
			},
			{
				name: "h2",
				description: {
					kind: "markdown",
					value: "The h2 element represents a section heading."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/Heading_Elements"
				}]
			},
			{
				name: "h3",
				description: {
					kind: "markdown",
					value: "The h3 element represents a section heading."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/Heading_Elements"
				}]
			},
			{
				name: "h4",
				description: {
					kind: "markdown",
					value: "The h4 element represents a section heading."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/Heading_Elements"
				}]
			},
			{
				name: "h5",
				description: {
					kind: "markdown",
					value: "The h5 element represents a section heading."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/Heading_Elements"
				}]
			},
			{
				name: "h6",
				description: {
					kind: "markdown",
					value: "The h6 element represents a section heading."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/Heading_Elements"
				}]
			},
			{
				name: "header",
				description: {
					kind: "markdown",
					value: "The header element represents introductory content for its nearest ancestor sectioning content or sectioning root element. A header typically contains a group of introductory or navigational aids. When the nearest ancestor sectioning content or sectioning root element is the body element, then it applies to the whole page."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/header"
				}]
			},
			{
				name: "footer",
				description: {
					kind: "markdown",
					value: "The footer element represents a footer for its nearest ancestor sectioning content or sectioning root element. A footer typically contains information about its section such as who wrote it, links to related documents, copyright data, and the like."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/footer"
				}]
			},
			{
				name: "address",
				description: {
					kind: "markdown",
					value: "The address element represents the contact information for its nearest article or body element ancestor. If that is the body element, then the contact information applies to the document as a whole."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/address"
				}]
			},
			{
				name: "p",
				description: {
					kind: "markdown",
					value: "The p element represents a paragraph."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/p"
				}]
			},
			{
				name: "hr",
				description: {
					kind: "markdown",
					value: "The hr element represents a paragraph-level thematic break, e.g. a scene change in a story, or a transition to another topic within a section of a reference book."
				},
				void: !0,
				attributes: [
					{
						name: "align",
						description: "Sets the alignment of the rule on the page. If no value is specified, the default value is `left`."
					},
					{
						name: "color",
						description: "Sets the color of the rule through color name or hexadecimal value."
					},
					{
						name: "noshade",
						description: "Sets the rule to have no shading."
					},
					{
						name: "size",
						description: "Sets the height, in pixels, of the rule."
					},
					{
						name: "width",
						description: "Sets the length of the rule on the page through a pixel or percentage value."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/hr"
				}]
			},
			{
				name: "pre",
				description: {
					kind: "markdown",
					value: "The pre element represents a block of preformatted text, in which structure is represented by typographic conventions rather than by elements."
				},
				attributes: [
					{
						name: "cols",
						description: "Contains the _preferred_ count of characters that a line should have. It was a non-standard synonym of [`width`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/pre#attr-width). To achieve such an effect, use CSS [`width`](https://developer.mozilla.org/en-US/docs/Web/CSS/width \"The width CSS property sets an element's width. By default it sets the width of the content area, but if box-sizing is set to border-box, it sets the width of the border area.\") instead."
					},
					{
						name: "width",
						description: "Contains the _preferred_ count of characters that a line should have. Though technically still implemented, this attribute has no visual effect; to achieve such an effect, use CSS [`width`](https://developer.mozilla.org/en-US/docs/Web/CSS/width \"The width CSS property sets an element's width. By default it sets the width of the content area, but if box-sizing is set to border-box, it sets the width of the border area.\") instead."
					},
					{
						name: "wrap",
						description: "Is a _hint_ indicating how the overflow must happen. In modern browser this hint is ignored and no visual effect results in its present; to achieve such an effect, use CSS [`white-space`](https://developer.mozilla.org/en-US/docs/Web/CSS/white-space \"The white-space CSS property sets how white space inside an element is handled.\") instead."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/pre"
				}]
			},
			{
				name: "blockquote",
				description: {
					kind: "markdown",
					value: "The blockquote element represents content that is quoted from another source, optionally with a citation which must be within a footer or cite element, and optionally with in-line changes such as annotations and abbreviations."
				},
				attributes: [{
					name: "cite",
					description: {
						kind: "markdown",
						value: "A URL that designates a source document or message for the information quoted. This attribute is intended to point to information explaining the context or the reference for the quote."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/blockquote"
				}]
			},
			{
				name: "ol",
				description: {
					kind: "markdown",
					value: "The ol element represents a list of items, where the items have been intentionally ordered, such that changing the order would change the meaning of the document."
				},
				attributes: [
					{
						name: "reversed",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute specifies that the items of the list are specified in reversed order."
						}
					},
					{
						name: "start",
						description: {
							kind: "markdown",
							value: "This integer attribute specifies the start value for numbering the individual list items. Although the ordering type of list elements might be Roman numerals, such as XXXI, or letters, the value of start is always represented as a number. To start numbering elements from the letter \"C\", use `<ol start=\"3\">`.\n\n**Note**: This attribute was deprecated in HTML4, but reintroduced in HTML5."
						}
					},
					{
						name: "type",
						valueSet: "lt",
						description: {
							kind: "markdown",
							value: "Indicates the numbering type:\n\n*   `'a'` indicates lowercase letters,\n*   `'A'` indicates uppercase letters,\n*   `'i'` indicates lowercase Roman numerals,\n*   `'I'` indicates uppercase Roman numerals,\n*   and `'1'` indicates numbers (default).\n\nThe type set is used for the entire list unless a different [`type`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/li#attr-type) attribute is used within an enclosed [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/li \"The HTML <li> element is used to represent an item in a list. It must be contained in a parent element: an ordered list (<ol>), an unordered list (<ul>), or a menu (<menu>). In menus and unordered lists, list items are usually displayed using bullet points. In ordered lists, they are usually displayed with an ascending counter on the left, such as a number or letter.\") element.\n\n**Note:** This attribute was deprecated in HTML4, but reintroduced in HTML5.\n\nUnless the value of the list number matters (e.g. in legal or technical documents where items are to be referenced by their number/letter), the CSS [`list-style-type`](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-type \"The list-style-type CSS property sets the marker (such as a disc, character, or custom counter style) of a list item element.\") property should be used instead."
						}
					},
					{
						name: "compact",
						description: "This Boolean attribute hints that the list should be rendered in a compact style. The interpretation of this attribute depends on the user agent and it doesn't work in all browsers.\n\n**Warning:** Do not use this attribute, as it has been deprecated: the [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ol \"The HTML <ol> element represents an ordered list of items, typically rendered as a numbered list.\") element should be styled using [CSS](https://developer.mozilla.org/en-US/docs/CSS). To give an effect similar to the `compact` attribute, the [CSS](https://developer.mozilla.org/en-US/docs/CSS) property [`line-height`](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height \"The line-height CSS property sets the amount of space used for lines, such as in text. On block-level elements, it specifies the minimum height of line boxes within the element. On non-replaced inline elements, it specifies the height that is used to calculate line box height.\") can be used with a value of `80%`."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/ol"
				}]
			},
			{
				name: "ul",
				description: {
					kind: "markdown",
					value: "The ul element represents a list of items, where the order of the items is not important — that is, where changing the order would not materially change the meaning of the document."
				},
				attributes: [{
					name: "compact",
					description: "This Boolean attribute hints that the list should be rendered in a compact style. The interpretation of this attribute depends on the user agent and it doesn't work in all browsers.\n\n**Usage note:\xA0**Do not use this attribute, as it has been deprecated: the [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul \"The HTML <ul> element represents an unordered list of items, typically rendered as a bulleted list.\") element should be styled using [CSS](https://developer.mozilla.org/en-US/docs/CSS). To give a similar effect as the `compact` attribute, the [CSS](https://developer.mozilla.org/en-US/docs/CSS) property [line-height](https://developer.mozilla.org/en-US/docs/CSS/line-height) can be used with a value of `80%`."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/ul"
				}]
			},
			{
				name: "li",
				description: {
					kind: "markdown",
					value: "The li element represents a list item. If its parent element is an ol, ul, or menu element, then the element is an item of the parent element's list, as defined for those elements. Otherwise, the list item has no defined list-related relationship to any other li element."
				},
				attributes: [{
					name: "value",
					description: {
						kind: "markdown",
						value: "This integer attribute indicates the current ordinal value of the list item as defined by the [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ol \"The HTML <ol> element represents an ordered list of items, typically rendered as a numbered list.\") element. The only allowed value for this attribute is a number, even if the list is displayed with Roman numerals or letters. List items that follow this one continue numbering from the value set. The **value** attribute has no meaning for unordered lists ([`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul \"The HTML <ul> element represents an unordered list of items, typically rendered as a bulleted list.\")) or for menus ([`<menu>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/menu \"The HTML <menu> element represents a group of commands that a user can perform or activate. This includes both list menus, which might appear across the top of a screen, as well as context menus, such as those that might appear underneath a button after it has been clicked.\")).\n\n**Note**: This attribute was deprecated in HTML4, but reintroduced in HTML5.\n\n**Note:** Prior to Gecko\xA09.0, negative values were incorrectly converted to 0. Starting in Gecko\xA09.0 all integer values are correctly parsed."
					}
				}, {
					name: "type",
					description: "This character attribute indicates the numbering type:\n\n*   `a`: lowercase letters\n*   `A`: uppercase letters\n*   `i`: lowercase Roman numerals\n*   `I`: uppercase Roman numerals\n*   `1`: numbers\n\nThis type overrides the one used by its parent [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ol \"The HTML <ol> element represents an ordered list of items, typically rendered as a numbered list.\") element, if any.\n\n**Usage note:** This attribute has been deprecated: use the CSS [`list-style-type`](https://developer.mozilla.org/en-US/docs/Web/CSS/list-style-type \"The list-style-type CSS property sets the marker (such as a disc, character, or custom counter style) of a list item element.\") property instead."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/li"
				}]
			},
			{
				name: "dl",
				description: {
					kind: "markdown",
					value: "The dl element represents an association list consisting of zero or more name-value groups (a description list). A name-value group consists of one or more names (dt elements) followed by one or more values (dd elements), ignoring any nodes other than dt and dd elements. Within a single dl element, there should not be more than one dt element for each name."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/dl"
				}]
			},
			{
				name: "dt",
				description: {
					kind: "markdown",
					value: "The dt element represents the term, or name, part of a term-description group in a description list (dl element)."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/dt"
				}]
			},
			{
				name: "dd",
				description: {
					kind: "markdown",
					value: "The dd element represents the description, definition, or value, part of a term-description group in a description list (dl element)."
				},
				attributes: [{
					name: "nowrap",
					description: "If the value of this attribute is set to `yes`, the definition text will not wrap. The default value is `no`."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/dd"
				}]
			},
			{
				name: "figure",
				description: {
					kind: "markdown",
					value: "The figure element represents some flow content, optionally with a caption, that is self-contained (like a complete sentence) and is typically referenced as a single unit from the main flow of the document."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/figure"
				}]
			},
			{
				name: "figcaption",
				description: {
					kind: "markdown",
					value: "The figcaption element represents a caption or legend for the rest of the contents of the figcaption element's parent figure element, if any."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/figcaption"
				}]
			},
			{
				name: "main",
				description: {
					kind: "markdown",
					value: "The main element represents the main content of the body of a document or application. The main content area consists of content that is directly related to or expands upon the central topic of a document or central functionality of an application."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/main"
				}]
			},
			{
				name: "div",
				description: {
					kind: "markdown",
					value: "The div element has no special meaning at all. It represents its children. It can be used with the class, lang, and title attributes to mark up semantics common to a group of consecutive elements."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/div"
				}]
			},
			{
				name: "a",
				description: {
					kind: "markdown",
					value: "If the a element has an href attribute, then it represents a hyperlink (a hypertext anchor) labeled by its contents."
				},
				attributes: [
					{
						name: "href",
						description: {
							kind: "markdown",
							value: "Contains a URL or a URL fragment that the hyperlink points to.\nA URL fragment is a name preceded by a hash mark (`#`), which specifies an internal target location (an [`id`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes#attr-id) of an HTML element) within the current document. URLs are not restricted to Web (HTTP)-based documents, but can use any protocol supported by the browser. For example, [`file:`](https://en.wikipedia.org/wiki/File_URI_scheme), `ftp:`, and `mailto:` work in most browsers.\n\n**Note:** You can use `href=\"#top\"` or the empty fragment `href=\"#\"` to link to the top of the current page. [This behavior is specified by HTML5](https://www.w3.org/TR/html5/single-page.html#scroll-to-fragid)."
						}
					},
					{
						name: "target",
						valueSet: "target",
						description: {
							kind: "markdown",
							value: "Specifies where to display the linked URL. It is a name of, or keyword for, a _browsing context_: a tab, window, or `<iframe>`. The following keywords have special meanings:\n\n*   `_self`: Load the URL into the same browsing context as the current one. This is the default behavior.\n*   `_blank`: Load the URL into a new browsing context. This is usually a tab, but users can configure browsers to use new windows instead.\n*   `_parent`: Load the URL into the parent browsing context of the current one. If there is no parent, this behaves the same way as `_self`.\n*   `_top`: Load the URL into the top-level browsing context (that is, the \"highest\" browsing context that is an ancestor of the current one, and has no parent). If there is no parent, this behaves the same way as `_self`.\n\n**Note:** When using `target`, consider adding `rel=\"noreferrer\"` to avoid exploitation of the `window.opener` API.\n\n**Note:** Linking to another page using `target=\"_blank\"` will run the new page on the same process as your page. If the new page is executing expensive JS, your page's performance may suffer. To avoid this use `rel=\"noopener\"`."
						}
					},
					{
						name: "download",
						description: {
							kind: "markdown",
							value: "This attribute instructs browsers to download a URL instead of navigating to it, so the user will be prompted to save it as a local file. If the attribute has a value, it is used as the pre-filled file name in the Save prompt (the user can still change the file name if they want). There are no restrictions on allowed values, though `/` and `\\` are converted to underscores. Most file systems limit some punctuation in file names, and browsers will adjust the suggested name accordingly.\n\n**Notes:**\n\n*   This attribute only works for [same-origin URLs](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy).\n*   Although HTTP(s) URLs need to be in the same-origin, [`blob:` URLs](https://developer.mozilla.org/en-US/docs/Web/API/URL.createObjectURL) and [`data:` URLs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Data_URIs) are allowed so that content generated by JavaScript, such as pictures created in an image-editor Web app, can be downloaded.\n*   If the HTTP header [`Content-Disposition:`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Disposition) gives a different filename than this attribute, the HTTP header takes priority over this attribute.\n*   If `Content-Disposition:` is set to `inline`, Firefox prioritizes `Content-Disposition`, like the filename case, while Chrome prioritizes the `download` attribute."
						}
					},
					{
						name: "ping",
						description: {
							kind: "markdown",
							value: "Contains a space-separated list of URLs to which, when the hyperlink is followed, [`POST`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods/POST \"The HTTP POST method sends data to the server. The type of the body of the request is indicated by the Content-Type header.\") requests with the body `PING` will be sent by the browser (in the background). Typically used for tracking."
						}
					},
					{
						name: "rel",
						description: {
							kind: "markdown",
							value: "Specifies the relationship of the target object to the link object. The value is a space-separated list of [link types](https://developer.mozilla.org/en-US/docs/Web/HTML/Link_types)."
						}
					},
					{
						name: "hreflang",
						description: {
							kind: "markdown",
							value: "This attribute indicates the human language of the linked resource. It is purely advisory, with no built-in functionality. Allowed values are determined by [BCP47](https://www.ietf.org/rfc/bcp/bcp47.txt \"Tags for Identifying Languages\")."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "Specifies the media type in the form of a [MIME type](https://developer.mozilla.org/en-US/docs/Glossary/MIME_type \"MIME type: A\xA0MIME type\xA0(now properly called \"media type\", but\xA0also sometimes \"content type\") is a string sent along\xA0with a file indicating the type of the file (describing the content format, for example, a sound file might be labeled\xA0audio/ogg, or an image file\xA0image/png).\") for the linked URL. It is purely advisory, with no built-in functionality."
						}
					},
					{
						name: "referrerpolicy",
						description: "Indicates which [referrer](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer) to send when fetching the URL:\n\n*   `'no-referrer'` means the `Referer:` header will not be sent.\n*   `'no-referrer-when-downgrade'` means no `Referer:` header will be sent when navigating to an origin without HTTPS. This is the default behavior.\n*   `'origin'` means the referrer will be the [origin](https://developer.mozilla.org/en-US/docs/Glossary/Origin) of the page, not including information after the domain.\n*   `'origin-when-cross-origin'` meaning that navigations to other origins will be limited to the scheme, the host and the port, while navigations on the same origin will include the referrer's path.\n*   `'strict-origin-when-cross-origin'`\n*   `'unsafe-url'` means the referrer will include the origin and path, but not the fragment, password, or username. This is unsafe because it can leak data from secure URLs to insecure ones."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/a"
				}]
			},
			{
				name: "em",
				description: {
					kind: "markdown",
					value: "The em element represents stress emphasis of its contents."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/em"
				}]
			},
			{
				name: "strong",
				description: {
					kind: "markdown",
					value: "The strong element represents strong importance, seriousness, or urgency for its contents."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/strong"
				}]
			},
			{
				name: "small",
				description: {
					kind: "markdown",
					value: "The small element represents side comments such as small print."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/small"
				}]
			},
			{
				name: "s",
				description: {
					kind: "markdown",
					value: "The s element represents contents that are no longer accurate or no longer relevant."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/s"
				}]
			},
			{
				name: "cite",
				description: {
					kind: "markdown",
					value: "The cite element represents a reference to a creative work. It must include the title of the work or the name of the author(person, people or organization) or an URL reference, or a reference in abbreviated form as per the conventions used for the addition of citation metadata."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/cite"
				}]
			},
			{
				name: "q",
				description: {
					kind: "markdown",
					value: "The q element represents some phrasing content quoted from another source."
				},
				attributes: [{
					name: "cite",
					description: {
						kind: "markdown",
						value: "The value of this attribute is a URL that designates a source document or message for the information quoted. This attribute is intended to point to information explaining the context or the reference for the quote."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/q"
				}]
			},
			{
				name: "dfn",
				description: {
					kind: "markdown",
					value: "The dfn element represents the defining instance of a term. The paragraph, description list group, or section that is the nearest ancestor of the dfn element must also contain the definition(s) for the term given by the dfn element."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/dfn"
				}]
			},
			{
				name: "abbr",
				description: {
					kind: "markdown",
					value: "The abbr element represents an abbreviation or acronym, optionally with its expansion. The title attribute may be used to provide an expansion of the abbreviation. The attribute, if specified, must contain an expansion of the abbreviation, and nothing else."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/abbr"
				}]
			},
			{
				name: "ruby",
				description: {
					kind: "markdown",
					value: "The ruby element allows one or more spans of phrasing content to be marked with ruby annotations. Ruby annotations are short runs of text presented alongside base text, primarily used in East Asian typography as a guide for pronunciation or to include other annotations. In Japanese, this form of typography is also known as furigana. Ruby text can appear on either side, and sometimes both sides, of the base text, and it is possible to control its position using CSS. A more complete introduction to ruby can be found in the Use Cases & Exploratory Approaches for Ruby Markup document as well as in CSS Ruby Module Level 1. [RUBY-UC] [CSSRUBY]"
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/ruby"
				}]
			},
			{
				name: "rb",
				description: {
					kind: "markdown",
					value: "The rb element marks the base text component of a ruby annotation. When it is the child of a ruby element, it doesn't represent anything itself, but its parent ruby element uses it as part of determining what it represents."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/rb"
				}]
			},
			{
				name: "rt",
				description: {
					kind: "markdown",
					value: "The rt element marks the ruby text component of a ruby annotation. When it is the child of a ruby element or of an rtc element that is itself the child of a ruby element, it doesn't represent anything itself, but its ancestor ruby element uses it as part of determining what it represents."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/rt"
				}]
			},
			{
				name: "rp",
				description: {
					kind: "markdown",
					value: "The rp element is used to provide fallback text to be shown by user agents that don't support ruby annotations. One widespread convention is to provide parentheses around the ruby text component of a ruby annotation."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/rp"
				}]
			},
			{
				name: "time",
				description: {
					kind: "markdown",
					value: "The time element represents its contents, along with a machine-readable form of those contents in the datetime attribute. The kind of content is limited to various kinds of dates, times, time-zone offsets, and durations, as described below."
				},
				attributes: [{
					name: "datetime",
					description: {
						kind: "markdown",
						value: "This attribute indicates the time and/or date of the element and must be in one of the formats described below."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/time"
				}]
			},
			{
				name: "code",
				description: {
					kind: "markdown",
					value: "The code element represents a fragment of computer code. This could be an XML element name, a file name, a computer program, or any other string that a computer would recognize."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/code"
				}]
			},
			{
				name: "var",
				description: {
					kind: "markdown",
					value: "The var element represents a variable. This could be an actual variable in a mathematical expression or programming context, an identifier representing a constant, a symbol identifying a physical quantity, a function parameter, or just be a term used as a placeholder in prose."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/var"
				}]
			},
			{
				name: "samp",
				description: {
					kind: "markdown",
					value: "The samp element represents sample or quoted output from another program or computing system."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/samp"
				}]
			},
			{
				name: "kbd",
				description: {
					kind: "markdown",
					value: "The kbd element represents user input (typically keyboard input, although it may also be used to represent other input, such as voice commands)."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/kbd"
				}]
			},
			{
				name: "sub",
				description: {
					kind: "markdown",
					value: "The sub element represents a subscript."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/sub"
				}]
			},
			{
				name: "sup",
				description: {
					kind: "markdown",
					value: "The sup element represents a superscript."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/sup"
				}]
			},
			{
				name: "i",
				description: {
					kind: "markdown",
					value: "The i element represents a span of text in an alternate voice or mood, or otherwise offset from the normal prose in a manner indicating a different quality of text, such as a taxonomic designation, a technical term, an idiomatic phrase from another language, transliteration, a thought, or a ship name in Western texts."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/i"
				}]
			},
			{
				name: "b",
				description: {
					kind: "markdown",
					value: "The b element represents a span of text to which attention is being drawn for utilitarian purposes without conveying any extra importance and with no implication of an alternate voice or mood, such as key words in a document abstract, product names in a review, actionable words in interactive text-driven software, or an article lede."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/b"
				}]
			},
			{
				name: "u",
				description: {
					kind: "markdown",
					value: "The u element represents a span of text with an unarticulated, though explicitly rendered, non-textual annotation, such as labeling the text as being a proper name in Chinese text (a Chinese proper name mark), or labeling the text as being misspelt."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/u"
				}]
			},
			{
				name: "mark",
				description: {
					kind: "markdown",
					value: "The mark element represents a run of text in one document marked or highlighted for reference purposes, due to its relevance in another context. When used in a quotation or other block of text referred to from the prose, it indicates a highlight that was not originally present but which has been added to bring the reader's attention to a part of the text that might not have been considered important by the original author when the block was originally written, but which is now under previously unexpected scrutiny. When used in the main prose of a document, it indicates a part of the document that has been highlighted due to its likely relevance to the user's current activity."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/mark"
				}]
			},
			{
				name: "bdi",
				description: {
					kind: "markdown",
					value: "The bdi element represents a span of text that is to be isolated from its surroundings for the purposes of bidirectional text formatting. [BIDI]"
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/bdi"
				}]
			},
			{
				name: "bdo",
				description: {
					kind: "markdown",
					value: "The bdo element represents explicit text directionality formatting control for its children. It allows authors to override the Unicode bidirectional algorithm by explicitly specifying a direction override. [BIDI]"
				},
				attributes: [{
					name: "dir",
					description: "The direction in which text should be rendered in this element's contents. Possible values are:\n\n*   `ltr`: Indicates that the text should go in a left-to-right direction.\n*   `rtl`: Indicates that the text should go in a right-to-left direction."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/bdo"
				}]
			},
			{
				name: "span",
				description: {
					kind: "markdown",
					value: "The span element doesn't mean anything on its own, but can be useful when used together with the global attributes, e.g. class, lang, or dir. It represents its children."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/span"
				}]
			},
			{
				name: "br",
				description: {
					kind: "markdown",
					value: "The br element represents a line break."
				},
				void: !0,
				attributes: [{
					name: "clear",
					description: "Indicates where to begin the next line after the break."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/br"
				}]
			},
			{
				name: "wbr",
				description: {
					kind: "markdown",
					value: "The wbr element represents a line break opportunity."
				},
				void: !0,
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/wbr"
				}]
			},
			{
				name: "ins",
				description: {
					kind: "markdown",
					value: "The ins element represents an addition to the document."
				},
				attributes: [{
					name: "cite",
					description: "This attribute defines the URI of a resource that explains the change, such as a link to meeting minutes or a ticket in a troubleshooting system."
				}, {
					name: "datetime",
					description: "This attribute indicates the time and date of the change and must be a valid date with an optional time string. If the value cannot be parsed as a date with an optional time string, the element does not have an associated time stamp. For the format of the string without a time, see [Format of a valid date string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_date_string \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\"). The format of the string if it includes both date and time is covered in [Format of a valid local date and time string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_local_date_and_time_string \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\")."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/ins"
				}]
			},
			{
				name: "del",
				description: {
					kind: "markdown",
					value: "The del element represents a removal from the document."
				},
				attributes: [{
					name: "cite",
					description: {
						kind: "markdown",
						value: "A URI for a resource that explains the change (for example, meeting minutes)."
					}
				}, {
					name: "datetime",
					description: {
						kind: "markdown",
						value: "This attribute indicates the time and date of the change and must be a valid date string with an optional time. If the value cannot be parsed as a date with an optional time string, the element does not have an associated time stamp. For the format of the string without a time, see [Format of a valid date string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_date_string \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\"). The format of the string if it includes both date and time is covered in [Format of a valid local date and time string](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats#Format_of_a_valid_local_date_and_time_string \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\") in [Date and time formats used in HTML](https://developer.mozilla.org/en-US/docs/Web/HTML/Date_and_time_formats \"Certain HTML elements use date and/or time values. The formats of the strings that specify these are described in this article.\")."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/del"
				}]
			},
			{
				name: "picture",
				description: {
					kind: "markdown",
					value: "The picture element is a container which provides multiple sources to its contained img element to allow authors to declaratively control or give hints to the user agent about which image resource to use, based on the screen pixel density, viewport size, image format, and other factors. It represents its children."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/picture"
				}]
			},
			{
				name: "img",
				description: {
					kind: "markdown",
					value: "An img element represents an image."
				},
				void: !0,
				attributes: [
					{
						name: "alt",
						description: {
							kind: "markdown",
							value: "This attribute defines an alternative text description of the image.\n\n**Note:** Browsers do not always display the image referenced by the element. This is the case for non-graphical browsers (including those used by people with visual impairments), if the user chooses not to display images, or if the browser cannot display the image because it is invalid or an [unsupported type](#Supported_image_formats). In these cases, the browser may replace the image with the text defined in this element's `alt` attribute. You should, for these reasons and others, provide a useful value for `alt` whenever possible.\n\n**Note:** Omitting this attribute altogether indicates that the image is a key part of the content, and no textual equivalent is available. Setting this attribute to an empty string (`alt=\"\"`) indicates that this image is _not_ a key part of the content (decorative), and that non-visual browsers may omit it from rendering."
						}
					},
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "The image URL. This attribute is mandatory for the `<img>` element. On browsers supporting `srcset`, `src` is treated like a candidate image with a pixel density descriptor `1x` unless an image with this pixel density descriptor is already defined in `srcset,` or unless `srcset` contains '`w`' descriptors."
						}
					},
					{
						name: "srcset",
						description: {
							kind: "markdown",
							value: "A list of one or more strings separated by commas indicating a set of possible image sources for the user agent to use. Each string is composed of:\n\n1.  a URL to an image,\n2.  optionally, whitespace followed by one of:\n    *   A width descriptor, or a positive integer directly followed by '`w`'. The width descriptor is divided by the source size given in the `sizes` attribute to calculate the effective pixel density.\n    *   A pixel density descriptor, which is a positive floating point number directly followed by '`x`'.\n\nIf no descriptor is specified, the source is assigned the default descriptor: `1x`.\n\nIt is incorrect to mix width descriptors and pixel density descriptors in the same `srcset` attribute. Duplicate descriptors (for instance, two sources in the same `srcset` which are both described with '`2x`') are also invalid.\n\nThe user agent selects any one of the available sources at its discretion. This provides them with significant leeway to tailor their selection based on things like user preferences or bandwidth conditions. See our [Responsive images](https://developer.mozilla.org/en-US/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images) tutorial for an example."
						}
					},
					{
						name: "crossorigin",
						valueSet: "xo",
						description: {
							kind: "markdown",
							value: "This enumerated attribute indicates if the fetching of the related image must be done using CORS or not. [CORS-enabled images](https://developer.mozilla.org/en-US/docs/CORS_Enabled_Image) can be reused in the [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas \"Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.\") element without being \"[tainted](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_enabled_image#What_is_a_tainted_canvas).\" The allowed values are:\n`anonymous`\n\nA cross-origin request (i.e., with `Origin:` HTTP header) is performed, but no credential is sent (i.e., no cookie, X.509 certificate, or HTTP Basic authentication). If the server does not give credentials to the origin site (by not setting the [`Access-Control-Allow-Origin`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin \"The Access-Control-Allow-Origin response header indicates whether the response can be shared with requesting code from the given origin.\") HTTP header), the image will be tainted and its usage restricted.\n\n`use-credentials`\n\nA cross-origin request (i.e., with the [`Origin`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Origin \"The Origin request header indicates where a fetch originates from. It doesn't include any path information, but only the server name. It is sent with CORS requests, as well as with POST requests. It is similar to the Referer header, but, unlike this header, it doesn't disclose the whole path.\") HTTP header) performed along with credentials sent (i.e., a cookie, certificate, or HTTP Basic authentication). If the server does not give credentials to the origin site (through the `Access-Control-Allow-Credentials` HTTP header), the image will be tainted and its usage restricted.\n\nIf the attribute is not present, the resource is fetched without a CORS request (i.e., without sending the `Origin` HTTP header), preventing its non-tainted usage in [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas \"Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.\") elements. If invalid, it is handled as if the `anonymous` value was used. See [CORS settings attributes](https://developer.mozilla.org/en-US/docs/HTML/CORS_settings_attributes) for additional information."
						}
					},
					{
						name: "usemap",
						description: {
							kind: "markdown",
							value: "The partial URL (starting with '#') of an [image map](https://developer.mozilla.org/en-US/docs/HTML/Element/map) associated with the element.\n\n**Note:** You cannot use this attribute if the `<img>` element is a descendant of an [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a \"The HTML <a> element (or anchor element) creates a hyperlink to other web pages, files, locations within the same page, email addresses, or any other URL.\") or [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") element."
						}
					},
					{
						name: "ismap",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that the image is part of a server-side map. If so, the precise coordinates of a click are sent to the server.\n\n**Note:** This attribute is allowed only if the `<img>` element is a descendant of an [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a \"The HTML <a> element (or anchor element) creates a hyperlink to other web pages, files, locations within the same page, email addresses, or any other URL.\") element with a valid [`href`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#attr-href) attribute."
						}
					},
					{
						name: "width",
						description: {
							kind: "markdown",
							value: "The intrinsic width of the image in pixels."
						}
					},
					{
						name: "height",
						description: {
							kind: "markdown",
							value: "The intrinsic height of the image in pixels."
						}
					},
					{
						name: "decoding",
						valueSet: "decoding",
						description: {
							kind: "markdown",
							value: `Provides an image decoding hint to the browser. The allowed values are:
\`sync\`

Decode the image synchronously for atomic presentation with other content.

\`async\`

Decode the image asynchronously to reduce delay in presenting other content.

\`auto\`

Default mode, which indicates no preference for the decoding mode. The browser decides what is best for the user.`
						}
					},
					{
						name: "loading",
						valueSet: "loading",
						description: {
							kind: "markdown",
							value: "Indicates how the browser should load the image."
						}
					},
					{
						name: "referrerpolicy",
						valueSet: "referrerpolicy",
						description: {
							kind: "markdown",
							value: "A string indicating which referrer to use when fetching the resource:\n\n*   `no-referrer:` The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will not be sent.\n*   `no-referrer-when-downgrade:` No `Referer` header will be sent when navigating to an origin without TLS (HTTPS). This is a user agent’s default behavior if no policy is otherwise specified.\n*   `origin:` The `Referer` header will include the page of origin's scheme, the host, and the port.\n*   `origin-when-cross-origin:` Navigating to other origins will limit the included referral data to the scheme, the host and the port, while navigating from the same origin will include the referrer's full path.\n*   `unsafe-url:` The `Referer` header will include the origin and the path, but not the fragment, password, or username. This case is unsafe because it can leak origins and paths from TLS-protected resources to insecure origins."
						}
					},
					{
						name: "sizes",
						description: {
							kind: "markdown",
							value: "A list of one or more strings separated by commas indicating a set of source sizes. Each source size consists of:\n\n1.  a media condition. This must be omitted for the last item.\n2.  a source size value.\n\nSource size values specify the intended display size of the image. User agents use the current source size to select one of the sources supplied by the `srcset` attribute, when those sources are described using width ('`w`') descriptors. The selected source size affects the intrinsic size of the image (the image’s display size if no CSS styling is applied). If the `srcset` attribute is absent, or contains no values with a width (`w`) descriptor, then the `sizes` attribute has no effect."
						}
					},
					{
						name: "importance",
						description: "Indicates the relative importance of the resource. Priority hints are delegated using the values:"
					},
					{
						name: "importance",
						description: "`auto`: Indicates\xA0**no\xA0preference**. The browser may use its own heuristics to decide the priority of the image.\n\n`high`: Indicates to the\xA0browser\xA0that the image is of\xA0**high** priority.\n\n`low`:\xA0Indicates to the\xA0browser\xA0that the image is of\xA0**low** priority."
					},
					{
						name: "intrinsicsize",
						description: "This attribute tells the browser to ignore the actual intrinsic size of the image and pretend it’s the size specified in the attribute. Specifically, the image would raster at these dimensions and `naturalWidth`/`naturalHeight` on images would return the values specified in this attribute. [Explainer](https://github.com/ojanvafai/intrinsicsize-attribute), [examples](https://googlechrome.github.io/samples/intrinsic-size/index.html)"
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/img"
				}]
			},
			{
				name: "iframe",
				description: {
					kind: "markdown",
					value: "The iframe element represents a nested browsing context."
				},
				attributes: [
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "The URL of the page to embed. Use a value of `about:blank` to embed an empty page that conforms to the [same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy#Inherited_origins). Also note that programatically removing an `<iframe>`'s src attribute (e.g. via [`Element.removeAttribute()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/removeAttribute \"The Element method removeAttribute() removes the attribute with the specified name from the element.\")) causes `about:blank` to be loaded in the frame in Firefox (from version 65), Chromium-based browsers, and Safari/iOS."
						}
					},
					{
						name: "srcdoc",
						description: {
							kind: "markdown",
							value: "Inline HTML to embed, overriding the `src` attribute. If a browser does not support the `srcdoc` attribute, it will fall back to the URL in the `src` attribute."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "A targetable name for the embedded browsing context. This can be used in the `target` attribute of the [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a \"The HTML <a> element (or anchor element) creates a hyperlink to other web pages, files, locations within the same page, email addresses, or any other URL.\"), [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\"), or [`<base>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/base \"The HTML <base> element specifies the base URL to use for all relative URLs contained within a document. There can be only one <base> element in a document.\") elements; the `formtarget` attribute of the [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") or [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") elements; or the `windowName` parameter in the [`window.open()`](https://developer.mozilla.org/en-US/docs/Web/API/Window/open \"The\xA0Window interface's open() method loads the specified resource into the browsing context (window, <iframe> or tab) with the specified name. If the name doesn't exist, then a new window is opened and the specified resource is loaded into its browsing context.\") method."
						}
					},
					{
						name: "sandbox",
						valueSet: "sb",
						description: {
							kind: "markdown",
							value: "Applies extra restrictions to the content in the frame. The value of the attribute can either be empty to apply all restrictions, or space-separated tokens to lift particular restrictions:\n\n*   `allow-forms`: Allows the resource to submit forms. If this keyword is not used, form submission is blocked.\n*   `allow-modals`: Lets the resource [open modal windows](https://html.spec.whatwg.org/multipage/origin.html#sandboxed-modals-flag).\n*   `allow-orientation-lock`: Lets the resource [lock the screen orientation](https://developer.mozilla.org/en-US/docs/Web/API/Screen/lockOrientation).\n*   `allow-pointer-lock`: Lets the resource use the [Pointer Lock API](https://developer.mozilla.org/en-US/docs/WebAPI/Pointer_Lock).\n*   `allow-popups`: Allows popups (such as `window.open()`, `target=\"_blank\"`, or `showModalDialog()`). If this keyword is not used, the popup will silently fail to open.\n*   `allow-popups-to-escape-sandbox`: Lets the sandboxed document open new windows without those windows inheriting the sandboxing. For example, this can safely sandbox an advertisement without forcing the same restrictions upon the page the ad links to.\n*   `allow-presentation`: Lets the resource start a [presentation session](https://developer.mozilla.org/en-US/docs/Web/API/PresentationRequest).\n*   `allow-same-origin`: If this token is not used, the resource is treated as being from a special origin that always fails the [same-origin policy](https://developer.mozilla.org/en-US/docs/Glossary/same-origin_policy \"same-origin policy: The same-origin policy is a critical security mechanism that restricts how a document or script loaded from one origin can interact with a resource from another origin.\").\n*   `allow-scripts`: Lets the resource run scripts (but not create popup windows).\n*   `allow-storage-access-by-user-activation` : Lets the resource request access to the parent's storage capabilities with the [Storage Access API](https://developer.mozilla.org/en-US/docs/Web/API/Storage_Access_API).\n*   `allow-top-navigation`: Lets the resource navigate the top-level browsing context (the one named `_top`).\n*   `allow-top-navigation-by-user-activation`: Lets the resource navigate the top-level browsing context, but only if initiated by a user gesture.\n\n**Notes about sandboxing:**\n\n*   When the embedded document has the same origin as the embedding page, it is **strongly discouraged** to use both `allow-scripts` and `allow-same-origin`, as that lets the embedded document remove the `sandbox` attribute — making it no more secure than not using the `sandbox` attribute at all.\n*   Sandboxing is useless if the attacker can display content outside a sandboxed `iframe` — such as if the viewer opens the frame in a new tab. Such content should be also served from a _separate origin_ to limit potential damage.\n*   The `sandbox` attribute is unsupported in Internet Explorer 9 and earlier."
						}
					},
					{
						name: "seamless",
						valueSet: "v"
					},
					{
						name: "allowfullscreen",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "Set to `true` if the `<iframe>` can activate fullscreen mode by calling the [`requestFullscreen()`](https://developer.mozilla.org/en-US/docs/Web/API/Element/requestFullscreen \"The Element.requestFullscreen() method issues an asynchronous request to make the element be displayed in full-screen mode.\") method.\nThis attribute is considered a legacy attribute and redefined as `allow=\"fullscreen\"`."
						}
					},
					{
						name: "width",
						description: {
							kind: "markdown",
							value: "The width of the frame in CSS pixels. Default is `300`."
						}
					},
					{
						name: "height",
						description: {
							kind: "markdown",
							value: "The height of the frame in CSS pixels. Default is `150`."
						}
					},
					{
						name: "allow",
						description: "Specifies a [feature policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Feature_Policy) for the `<iframe>`."
					},
					{
						name: "allowpaymentrequest",
						description: "Set to `true` if a cross-origin `<iframe>` should be allowed to invoke the [Payment Request API](https://developer.mozilla.org/en-US/docs/Web/API/Payment_Request_API)."
					},
					{
						name: "allowpaymentrequest",
						description: "This attribute is considered a legacy attribute and redefined as `allow=\"payment\"`."
					},
					{
						name: "csp",
						description: "A [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) enforced for the embedded resource. See [`HTMLIFrameElement.csp`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/csp \"The csp property of the HTMLIFrameElement interface specifies the Content Security Policy that an embedded document must agree to enforce upon itself.\") for details."
					},
					{
						name: "importance",
						description: `The download priority of the resource in the \`<iframe>\`'s \`src\` attribute. Allowed values:

\`auto\` (default)

No preference. The browser uses its own heuristics to decide the priority of the resource.

\`high\`

The resource should be downloaded before other lower-priority page resources.

\`low\`

The resource should be downloaded after other higher-priority page resources.`
					},
					{
						name: "referrerpolicy",
						description: "Indicates which [referrer](https://developer.mozilla.org/en-US/docs/Web/API/Document/referrer) to send when fetching the frame's resource:\n\n*   `no-referrer`: The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will not be sent.\n*   `no-referrer-when-downgrade` (default): The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will not be sent to [origin](https://developer.mozilla.org/en-US/docs/Glossary/origin \"origin: Web content's origin is defined by the scheme (protocol), host (domain), and port of the URL used to access it. Two objects have the same origin only when the scheme, host, and port all match.\")s without [TLS](https://developer.mozilla.org/en-US/docs/Glossary/TLS \"TLS: Transport Layer Security (TLS), previously known as Secure Sockets Layer (SSL), is a protocol used by applications to communicate securely across a network, preventing tampering with and eavesdropping on email, web browsing, messaging, and other protocols.\") ([HTTPS](https://developer.mozilla.org/en-US/docs/Glossary/HTTPS \"HTTPS: HTTPS (HTTP Secure) is an encrypted version of the HTTP protocol. It usually uses SSL or TLS to encrypt all communication between a client and a server. This secure connection allows clients to safely exchange sensitive data with a server, for example for banking activities or online shopping.\")).\n*   `origin`: The sent referrer will be limited to the origin of the referring page: its [scheme](https://developer.mozilla.org/en-US/docs/Archive/Mozilla/URIScheme), [host](https://developer.mozilla.org/en-US/docs/Glossary/host \"host: A host is a device connected to the Internet (or a local network). Some hosts called servers offer additional services like serving webpages or storing files and emails.\"), and [port](https://developer.mozilla.org/en-US/docs/Glossary/port \"port: For a computer connected to a network with an IP address, a port is a communication endpoint. Ports are designated by numbers, and below 1024 each port is associated by default with a specific protocol.\").\n*   `origin-when-cross-origin`: The referrer sent to other origins will be limited to the scheme, the host, and the port. Navigations on the same origin will still include the path.\n*   `same-origin`: A referrer will be sent for [same origin](https://developer.mozilla.org/en-US/docs/Glossary/Same-origin_policy \"same origin: The same-origin policy is a critical security mechanism that restricts how a document or script loaded from one origin can interact with a resource from another origin.\"), but cross-origin requests will contain no referrer information.\n*   `strict-origin`: Only send the origin of the document as the referrer when the protocol security level stays the same (HTTPS→HTTPS), but don't send it to a less secure destination (HTTPS→HTTP).\n*   `strict-origin-when-cross-origin`: Send a full URL when performing a same-origin request, only send the origin when the protocol security level stays the same (HTTPS→HTTPS), and send no header to a less secure destination (HTTPS→HTTP).\n*   `unsafe-url`: The referrer will include the origin _and_ the path (but not the [fragment](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/hash), [password](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/password), or [username](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/username)). **This value is unsafe**, because it leaks origins and paths from TLS-protected resources to insecure origins."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/iframe"
				}]
			},
			{
				name: "embed",
				description: {
					kind: "markdown",
					value: "The embed element provides an integration point for an external (typically non-HTML) application or interactive content."
				},
				void: !0,
				attributes: [
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "The URL\xA0of the resource being embedded."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "The MIME\xA0type to use to select the plug-in to instantiate."
						}
					},
					{
						name: "width",
						description: {
							kind: "markdown",
							value: "The displayed width of the resource, in [CSS pixels](https://drafts.csswg.org/css-values/#px). This must be an absolute value; percentages are _not_ allowed."
						}
					},
					{
						name: "height",
						description: {
							kind: "markdown",
							value: "The displayed height of the resource, in [CSS pixels](https://drafts.csswg.org/css-values/#px). This must be an absolute value; percentages are _not_ allowed."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/embed"
				}]
			},
			{
				name: "object",
				description: {
					kind: "markdown",
					value: "The object element can represent an external resource, which, depending on the type of the resource, will either be treated as an image, as a nested browsing context, or as an external resource to be processed by a plugin."
				},
				attributes: [
					{
						name: "data",
						description: {
							kind: "markdown",
							value: "The address of the resource as a valid URL. At least one of **data** and **type** must be defined."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "The [content type](https://developer.mozilla.org/en-US/docs/Glossary/Content_type) of the resource specified by **data**. At least one of **data** and **type** must be defined."
						}
					},
					{
						name: "typemustmatch",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates if the **type** attribute and the actual [content type](https://developer.mozilla.org/en-US/docs/Glossary/Content_type) of the resource must match to be used."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "The name of valid browsing context (HTML5), or the name of the control (HTML 4)."
						}
					},
					{
						name: "usemap",
						description: {
							kind: "markdown",
							value: "A hash-name reference to a [`<map>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/map \"The HTML <map> element is used with <area> elements to define an image map (a clickable link area).\") element; that is a '#' followed by the value of a [`name`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/map#attr-name) of a map element."
						}
					},
					{
						name: "form",
						description: {
							kind: "markdown",
							value: "The form element, if any, that the object element is associated with (its _form owner_). The value of the attribute must be an ID of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element in the same document."
						}
					},
					{
						name: "width",
						description: {
							kind: "markdown",
							value: "The width of the display resource, in [CSS pixels](https://drafts.csswg.org/css-values/#px). -- (Absolute values only. [NO percentages](https://html.spec.whatwg.org/multipage/embedded-content.html#dimension-attributes))"
						}
					},
					{
						name: "height",
						description: {
							kind: "markdown",
							value: "The height of the displayed resource, in [CSS pixels](https://drafts.csswg.org/css-values/#px). -- (Absolute values only. [NO percentages](https://html.spec.whatwg.org/multipage/embedded-content.html#dimension-attributes))"
						}
					},
					{
						name: "archive",
						description: "A space-separated list of URIs for archives of resources for the object."
					},
					{
						name: "border",
						description: "The width of a border around the control, in pixels."
					},
					{
						name: "classid",
						description: "The URI of the object's implementation. It can be used together with, or in place of, the **data** attribute."
					},
					{
						name: "codebase",
						description: "The base path used to resolve relative URIs specified by **classid**, **data**, or **archive**. If not specified, the default is the base URI of the current document."
					},
					{
						name: "codetype",
						description: "The content type of the data specified by **classid**."
					},
					{
						name: "declare",
						description: "The presence of this Boolean attribute makes this element a declaration only. The object must be instantiated by a subsequent `<object>` element. In HTML5, repeat the <object> element completely each that that the resource is reused."
					},
					{
						name: "standby",
						description: "A message that the browser can show while loading the object's implementation and data."
					},
					{
						name: "tabindex",
						description: "The position of the element in the tabbing navigation order for the current document."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/object"
				}]
			},
			{
				name: "param",
				description: {
					kind: "markdown",
					value: "The param element defines parameters for plugins invoked by object elements. It does not represent anything on its own."
				},
				void: !0,
				attributes: [
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "Name of the parameter."
						}
					},
					{
						name: "value",
						description: {
							kind: "markdown",
							value: "Specifies the value of the parameter."
						}
					},
					{
						name: "type",
						description: "Only used if the `valuetype` is set to \"ref\". Specifies the MIME type of values found at the URI specified by value."
					},
					{
						name: "valuetype",
						description: `Specifies the type of the \`value\` attribute. Possible values are:

*   data: Default value. The value is passed to the object's implementation as a string.
*   ref: The value is a URI to a resource where run-time values are stored.
*   object: An ID of another [\`<object>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/object "The HTML <object> element represents an external resource, which can be treated as an image, a nested browsing context, or a resource to be handled by a plugin.") in the same document.`
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/param"
				}]
			},
			{
				name: "video",
				description: {
					kind: "markdown",
					value: "A video element is used for playing videos or movies, and audio files with captions."
				},
				attributes: [
					{ name: "src" },
					{
						name: "crossorigin",
						valueSet: "xo"
					},
					{ name: "poster" },
					{
						name: "preload",
						valueSet: "pl"
					},
					{
						name: "autoplay",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "A Boolean attribute; if specified, the video automatically begins to play back as soon as it can do so without stopping to finish loading the data.\n**Note**: Sites that automatically play audio (or video with an audio track) can be an unpleasant experience for users, so it should be avoided when possible. If you must offer autoplay functionality, you should make it opt-in (requiring a user to specifically enable it). However, this can be useful when creating media elements whose source will be set at a later time, under user control.\n\nTo disable video autoplay, `autoplay=\"false\"` will not work; the video will autoplay if the attribute is there in the `<video>` tag at all. To remove autoplay the attribute needs to be removed altogether.\n\nIn some browsers (e.g. Chrome 70.0) autoplay is not working if no `muted` attribute is present."
						}
					},
					{ name: "mediagroup" },
					{
						name: "loop",
						valueSet: "v"
					},
					{
						name: "muted",
						valueSet: "v"
					},
					{
						name: "controls",
						valueSet: "v"
					},
					{ name: "width" },
					{ name: "height" }
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/video"
				}]
			},
			{
				name: "audio",
				description: {
					kind: "markdown",
					value: "An audio element represents a sound or audio stream."
				},
				attributes: [
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "The URL of the audio to embed. This is subject to [HTTP access controls](https://developer.mozilla.org/en-US/docs/HTTP_access_control). This is optional; you may instead use the [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source \"The HTML <source> element specifies multiple media resources for the <picture>, the <audio> element, or the <video> element.\") element within the audio block to specify the audio to embed."
						}
					},
					{
						name: "crossorigin",
						valueSet: "xo",
						description: {
							kind: "markdown",
							value: "This enumerated attribute indicates whether to use CORS to fetch the related image. [CORS-enabled resources](https://developer.mozilla.org/en-US/docs/CORS_Enabled_Image) can be reused in the [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas \"Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.\") element without being _tainted_. The allowed values are:\n\nanonymous\n\nSends a cross-origin request without a credential. In other words, it sends the `Origin:` HTTP header without a cookie, X.509 certificate, or performing HTTP Basic authentication. If the server does not give credentials to the origin site (by not setting the `Access-Control-Allow-Origin:` HTTP header), the image will be _tainted_, and its usage restricted.\n\nuse-credentials\n\nSends a cross-origin request with a credential. In other words, it sends the `Origin:` HTTP header with a cookie, a certificate, or performing HTTP Basic authentication. If the server does not give credentials to the origin site (through `Access-Control-Allow-Credentials:` HTTP header), the image will be _tainted_ and its usage restricted.\n\nWhen not present, the resource is fetched without a CORS request (i.e. without sending the `Origin:` HTTP header), preventing its non-tainted used in [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/canvas \"Use the HTML <canvas> element with either the canvas scripting API or the WebGL API to draw graphics and animations.\") elements. If invalid, it is handled as if the enumerated keyword **anonymous** was used. See [CORS settings attributes](https://developer.mozilla.org/en-US/docs/HTML/CORS_settings_attributes) for additional information."
						}
					},
					{
						name: "preload",
						valueSet: "pl",
						description: {
							kind: "markdown",
							value: "This enumerated attribute is intended to provide a hint to the browser about what the author thinks will lead to the best user experience. It may have one of the following values:\n\n*   `none`: Indicates that the audio should not be preloaded.\n*   `metadata`: Indicates that only audio metadata (e.g. length) is fetched.\n*   `auto`: Indicates that the whole audio file can be downloaded, even if the user is not expected to use it.\n*   _empty string_: A synonym of the `auto` value.\n\nIf not set, `preload`'s default value is browser-defined (i.e. each browser may have its own default value). The spec advises it to be set to `metadata`.\n\n**Usage notes:**\n\n*   The `autoplay` attribute has precedence over\xA0`preload`. If `autoplay` is specified, the browser would obviously need to start downloading the audio for playback.\n*   The browser is not forced by the specification to follow the value of this attribute; it is a mere hint."
						}
					},
					{
						name: "autoplay",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: `A Boolean attribute: if specified, the audio will automatically begin playback as soon as it can do so, without waiting for the entire audio file to finish downloading.

**Note**: Sites that automatically play audio (or videos with an audio track) can be an unpleasant experience for users, so should be avoided when possible. If you must offer autoplay functionality, you should make it opt-in (requiring a user to specifically enable it). However, this can be useful when creating media elements whose source will be set at a later time, under user control.`
						}
					},
					{ name: "mediagroup" },
					{
						name: "loop",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "A Boolean attribute:\xA0if specified, the audio player will\xA0automatically seek back to the start\xA0upon reaching the end of the audio."
						}
					},
					{
						name: "muted",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "A Boolean attribute that indicates whether the audio will be initially silenced. Its default value is `false`."
						}
					},
					{
						name: "controls",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "If this attribute is present, the browser will offer controls to allow the user to control audio playback, including volume, seeking, and pause/resume playback."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/audio"
				}]
			},
			{
				name: "source",
				description: {
					kind: "markdown",
					value: "The source element allows authors to specify multiple alternative media resources for media elements. It does not represent anything on its own."
				},
				void: !0,
				attributes: [
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "Required for [`<audio>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio \"The HTML <audio> element is used to embed sound content in documents. It may contain one or more audio sources, represented using the src attribute or the <source> element:\xA0the browser will choose the most suitable one. It can also be the destination for streamed media, using a MediaStream.\") and [`<video>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video \"The HTML Video element (<video>) embeds a media player which supports video playback into the document.\"), address of the media resource. The value of this attribute is ignored when the `<source>` element is placed inside a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture \"The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.\") element."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "The MIME-type of the resource, optionally with a `codecs` parameter. See [RFC 4281](https://tools.ietf.org/html/rfc4281) for information about how to specify codecs."
						}
					},
					{
						name: "sizes",
						description: "Is a list of source sizes that describes the final rendered width of the image represented by the source. Each source size consists of a comma-separated list of media condition-length pairs. This information is used by the browser to determine, before laying the page out, which image defined in [`srcset`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source#attr-srcset) to use.  \nThe `sizes` attribute has an effect only when the [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source \"The HTML <source> element specifies multiple media resources for the <picture>, the <audio> element, or the <video> element.\") element is the direct child of a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture \"The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.\") element."
					},
					{
						name: "srcset",
						description: "A list of one or more strings separated by commas indicating a set of possible images represented by the source for the browser to use. Each string is composed of:\n\n1.  one URL to an image,\n2.  a width descriptor, that is a positive integer directly followed by `'w'`. The default value, if missing, is the infinity.\n3.  a pixel density descriptor, that is a positive floating number directly followed by `'x'`. The default value, if missing, is `1x`.\n\nEach string in the list must have at least a width descriptor or a pixel density descriptor to be valid. Among the list, there must be only one string containing the same tuple of width descriptor and pixel density descriptor.  \nThe browser chooses the most adequate image to display at a given point of time.  \nThe `srcset` attribute has an effect only when the [`<source>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/source \"The HTML <source> element specifies multiple media resources for the <picture>, the <audio> element, or the <video> element.\") element is the direct child of a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture \"The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.\") element."
					},
					{
						name: "media",
						description: "[Media query](https://developer.mozilla.org/en-US/docs/CSS/Media_queries) of the resource's intended media; this should be used only in a [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture \"The HTML <picture> element contains zero or more <source> elements and one <img> element to provide versions of an image for different display/device scenarios.\") element."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/source"
				}]
			},
			{
				name: "track",
				description: {
					kind: "markdown",
					value: "The track element allows authors to specify explicit external timed text tracks for media elements. It does not represent anything on its own."
				},
				void: !0,
				attributes: [
					{
						name: "default",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This attribute indicates that the track should be enabled unless the user's preferences indicate that another track is more appropriate. This may only be used on one `track` element per media element."
						}
					},
					{
						name: "kind",
						valueSet: "tk",
						description: {
							kind: "markdown",
							value: "How the text track is meant to be used. If omitted the default kind is `subtitles`. If the attribute is not present, it will use the `subtitles`. If the attribute contains an invalid value, it will use `metadata`. (Versions of Chrome earlier than 52 treated an invalid value as `subtitles`.)\xA0The following keywords are allowed:\n\n*   `subtitles`\n    *   Subtitles provide translation of content that cannot be understood by the viewer. For example dialogue or text that is not English in an English language film.\n    *   Subtitles may contain additional content, usually extra background information. For example the text at the beginning of the Star Wars films, or the date, time, and location of a scene.\n*   `captions`\n    *   Closed captions provide a transcription and possibly a translation of audio.\n    *   It may include important non-verbal information such as music cues or sound effects. It may indicate the cue's source (e.g. music, text, character).\n    *   Suitable for users who are deaf or when the sound is muted.\n*   `descriptions`\n    *   Textual description of the video content.\n    *   Suitable for users who are blind or where the video cannot be seen.\n*   `chapters`\n    *   Chapter titles are intended to be used when the user is navigating the media resource.\n*   `metadata`\n    *   Tracks used by scripts. Not visible to the user."
						}
					},
					{
						name: "label",
						description: {
							kind: "markdown",
							value: "A user-readable title of the text track which is used by the browser when listing available text tracks."
						}
					},
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "Address of the track (`.vtt` file). Must be a valid URL. This attribute must be specified and its URL value must have the same origin as the document — unless the [`<audio>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio \"The HTML <audio> element is used to embed sound content in documents. It may contain one or more audio sources, represented using the src attribute or the <source> element:\xA0the browser will choose the most suitable one. It can also be the destination for streamed media, using a MediaStream.\") or [`<video>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video \"The HTML Video element (<video>) embeds a media player which supports video playback into the document.\") parent element of the `track` element has a [`crossorigin`](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) attribute."
						}
					},
					{
						name: "srclang",
						description: {
							kind: "markdown",
							value: "Language of the track text data. It must be a valid [BCP 47](https://r12a.github.io/app-subtags/) language tag. If the `kind` attribute is set to\xA0`subtitles,` then `srclang` must be defined."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/track"
				}]
			},
			{
				name: "map",
				description: {
					kind: "markdown",
					value: "The map element, in conjunction with an img element and any area element descendants, defines an image map. The element represents its children."
				},
				attributes: [{
					name: "name",
					description: {
						kind: "markdown",
						value: "The name attribute gives the map a name so that it can be referenced. The attribute must be present and must have a non-empty value with no space characters. The value of the name attribute must not be a compatibility-caseless match for the value of the name attribute of another map element in the same document. If the id attribute is also specified, both attributes must have the same value."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/map"
				}]
			},
			{
				name: "area",
				description: {
					kind: "markdown",
					value: "The area element represents either a hyperlink with some text and a corresponding area on an image map, or a dead area on an image map."
				},
				void: !0,
				attributes: [
					{ name: "alt" },
					{ name: "coords" },
					{
						name: "shape",
						valueSet: "sh"
					},
					{ name: "href" },
					{
						name: "target",
						valueSet: "target"
					},
					{ name: "download" },
					{ name: "ping" },
					{ name: "rel" },
					{ name: "hreflang" },
					{ name: "type" },
					{
						name: "accesskey",
						description: "Specifies a keyboard navigation accelerator for the element. Pressing ALT or a similar key in association with the specified character selects the form control correlated with that key sequence. Page designers are forewarned to avoid key sequences already bound to browsers. This attribute is global since HTML5."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/area"
				}]
			},
			{
				name: "table",
				description: {
					kind: "markdown",
					value: "The table element represents data with more than one dimension, in the form of a table."
				},
				attributes: [{ name: "border" }, {
					name: "align",
					description: "This enumerated attribute indicates how the table must be aligned inside the containing document. It may have the following values:\n\n*   left: the table is displayed on the left side of the document;\n*   center: the table is displayed in the center of the document;\n*   right: the table is displayed on the right side of the document.\n\n**Usage Note**\n\n*   **Do not use this attribute**, as it has been deprecated. The [`<table>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table \"The HTML <table> element represents tabular data — that is, information presented in a two-dimensional table comprised of rows and columns of cells containing data.\") element should be styled using [CSS](https://developer.mozilla.org/en-US/docs/CSS). Set [`margin-left`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin-left \"The margin-left CSS property sets the margin area on the left side of an element. A positive value places it farther from its neighbors, while a negative value places it closer.\") and [`margin-right`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin-right \"The margin-right CSS property sets the margin area on the right side of an element. A positive value places it farther from its neighbors, while a negative value places it closer.\") to `auto` or [`margin`](https://developer.mozilla.org/en-US/docs/Web/CSS/margin \"The margin CSS property sets the margin area on all four sides of an element. It is a shorthand for margin-top, margin-right, margin-bottom, and margin-left.\") to `0 auto` to achieve an effect that is similar to the align attribute.\n*   Prior to Firefox 4, Firefox also supported the `middle`, `absmiddle`, and `abscenter` values as synonyms of `center`, in quirks mode only."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/table"
				}]
			},
			{
				name: "caption",
				description: {
					kind: "markdown",
					value: "The caption element represents the title of the table that is its parent, if it has a parent and that is a table element."
				},
				attributes: [{
					name: "align",
					description: `This enumerated attribute indicates how the caption must be aligned with respect to the table. It may have one of the following values:

\`left\`

The caption is displayed to the left of the table.

\`top\`

The caption is displayed above the table.

\`right\`

The caption is displayed to the right of the table.

\`bottom\`

The caption is displayed below the table.

**Usage note:** Do not use this attribute, as it has been deprecated. The [\`<caption>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/caption "The HTML Table Caption element (<caption>) specifies the caption (or title) of a table, and if used is always the first child of a <table>.") element should be styled using the [CSS](https://developer.mozilla.org/en-US/docs/CSS) properties [\`caption-side\`](https://developer.mozilla.org/en-US/docs/Web/CSS/caption-side "The caption-side CSS property puts the content of a table's <caption> on the specified side. The values are relative to the writing-mode of the table.") and [\`text-align\`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align "The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.").`
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/caption"
				}]
			},
			{
				name: "colgroup",
				description: {
					kind: "markdown",
					value: "The colgroup element represents a group of one or more columns in the table that is its parent, if it has a parent and that is a table element."
				},
				attributes: [{ name: "span" }, {
					name: "align",
					description: "This enumerated attribute specifies how horizontal alignment of each column cell content will be handled. Possible values are:\n\n*   `left`, aligning the content to the left of the cell\n*   `center`, centering the content in the cell\n*   `right`, aligning the content to the right of the cell\n*   `justify`, inserting spaces into the textual content so that the content is justified in the cell\n*   `char`, aligning the textual content on a special character with a minimal offset, defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col#attr-charoff) attributes Unimplemented (see [bug\xA02212](https://bugzilla.mozilla.org/show_bug.cgi?id=2212 \"character alignment not implemented (align=char, charoff=, text-align:<string>)\")).\n\nIf this attribute is not set, the `left` value is assumed. The descendant [`<col>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col \"The HTML <col> element defines a column within a table and is used for defining common semantics on all common cells. It is generally found within a <colgroup> element.\") elements may override this value using their own [`align`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col#attr-align) attribute.\n\n**Note:** Do not use this attribute as it is obsolete (not supported) in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values:\n    *   Do not try to set the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property on a selector giving a [`<colgroup>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/colgroup \"The HTML <colgroup> element defines a group of columns within a table.\") element. Because [`<td>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td \"The HTML <td> element defines a cell of a table that contains data. It participates in the table model.\") elements are not descendant of the [`<colgroup>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/colgroup \"The HTML <colgroup> element defines a group of columns within a table.\") element, they won't inherit it.\n    *   If the table doesn't use a [`colspan`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-colspan) attribute, use one `td:nth-child(an+b)` CSS selector per column, where a is the total number of the columns in the table and b is the ordinal position of this column in the table. Only after this selector the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property can be used.\n    *   If the table does use a [`colspan`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-colspan) attribute, the effect can be achieved by combining adequate CSS attribute selectors like `[colspan=n]`, though this is not trivial.\n*   To achieve the same effect as the `char` value, in CSS3, you can use the value of the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/colgroup#attr-char) as the value of the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property Unimplemented."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/colgroup"
				}]
			},
			{
				name: "col",
				description: {
					kind: "markdown",
					value: "If a col element has a parent and that is a colgroup element that itself has a parent that is a table element, then the col element represents one or more columns in the column group represented by that colgroup."
				},
				void: !0,
				attributes: [{ name: "span" }, {
					name: "align",
					description: "This enumerated attribute specifies how horizontal alignment of each column cell content will be handled. Possible values are:\n\n*   `left`, aligning the content to the left of the cell\n*   `center`, centering the content in the cell\n*   `right`, aligning the content to the right of the cell\n*   `justify`, inserting spaces into the textual content so that the content is justified in the cell\n*   `char`, aligning the textual content on a special character with a minimal offset, defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col#attr-charoff) attributes Unimplemented (see [bug\xA02212](https://bugzilla.mozilla.org/show_bug.cgi?id=2212 \"character alignment not implemented (align=char, charoff=, text-align:<string>)\")).\n\nIf this attribute is not set, its value is inherited from the [`align`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/colgroup#attr-align) of the [`<colgroup>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/colgroup \"The HTML <colgroup> element defines a group of columns within a table.\") element this `<col>` element belongs too. If there are none, the `left` value is assumed.\n\n**Note:** Do not use this attribute as it is obsolete (not supported) in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values:\n    *   Do not try to set the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property on a selector giving a [`<col>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col \"The HTML <col> element defines a column within a table and is used for defining common semantics on all common cells. It is generally found within a <colgroup> element.\") element. Because [`<td>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td \"The HTML <td> element defines a cell of a table that contains data. It participates in the table model.\") elements are not descendant of the [`<col>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col \"The HTML <col> element defines a column within a table and is used for defining common semantics on all common cells. It is generally found within a <colgroup> element.\") element, they won't inherit it.\n    *   If the table doesn't use a [`colspan`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-colspan) attribute, use the `td:nth-child(an+b)` CSS selector. Set `a` to zero and `b` to the position of the column in the table, e.g. `td:nth-child(2) { text-align: right; }` to right-align the second column.\n    *   If the table does use a [`colspan`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-colspan) attribute, the effect can be achieved by combining adequate CSS attribute selectors like `[colspan=n]`, though this is not trivial.\n*   To achieve the same effect as the `char` value, in CSS3, you can use the value of the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/col#attr-char) as the value of the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property Unimplemented."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/col"
				}]
			},
			{
				name: "tbody",
				description: {
					kind: "markdown",
					value: "The tbody element represents a block of rows that consist of a body of data for the parent table element, if the tbody element has a parent and it is a table."
				},
				attributes: [{
					name: "align",
					description: "This enumerated attribute specifies how horizontal alignment of each cell content will be handled. Possible values are:\n\n*   `left`, aligning the content to the left of the cell\n*   `center`, centering the content in the cell\n*   `right`, aligning the content to the right of the cell\n*   `justify`, inserting spaces into the textual content so that the content is justified in the cell\n*   `char`, aligning the textual content on a special character with a minimal offset, defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody#attr-charoff) attributes.\n\nIf this attribute is not set, the `left` value is assumed.\n\n**Note:** Do not use this attribute as it is obsolete (not supported) in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values, use the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property on it.\n*   To achieve the same effect as the `char` value, in CSS3, you can use the value of the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody#attr-char) as the value of the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property Unimplemented."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/tbody"
				}]
			},
			{
				name: "thead",
				description: {
					kind: "markdown",
					value: "The thead element represents the block of rows that consist of the column labels (headers) for the parent table element, if the thead element has a parent and it is a table."
				},
				attributes: [{
					name: "align",
					description: "This enumerated attribute specifies how horizontal alignment of each cell content will be handled. Possible values are:\n\n*   `left`, aligning the content to the left of the cell\n*   `center`, centering the content in the cell\n*   `right`, aligning the content to the right of the cell\n*   `justify`, inserting spaces into the textual content so that the content is justified in the cell\n*   `char`, aligning the textual content on a special character with a minimal offset, defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/thead#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/thead#attr-charoff) attributes Unimplemented (see [bug\xA02212](https://bugzilla.mozilla.org/show_bug.cgi?id=2212 \"character alignment not implemented (align=char, charoff=, text-align:<string>)\")).\n\nIf this attribute is not set, the `left` value is assumed.\n\n**Note:** Do not use this attribute as it is obsolete (not supported) in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values, use the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property on it.\n*   To achieve the same effect as the `char` value, in CSS3, you can use the value of the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/thead#attr-char) as the value of the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property Unimplemented."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/thead"
				}]
			},
			{
				name: "tfoot",
				description: {
					kind: "markdown",
					value: "The tfoot element represents the block of rows that consist of the column summaries (footers) for the parent table element, if the tfoot element has a parent and it is a table."
				},
				attributes: [{
					name: "align",
					description: "This enumerated attribute specifies how horizontal alignment of each cell content will be handled. Possible values are:\n\n*   `left`, aligning the content to the left of the cell\n*   `center`, centering the content in the cell\n*   `right`, aligning the content to the right of the cell\n*   `justify`, inserting spaces into the textual content so that the content is justified in the cell\n*   `char`, aligning the textual content on a special character with a minimal offset, defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tbody#attr-charoff) attributes Unimplemented (see [bug\xA02212](https://bugzilla.mozilla.org/show_bug.cgi?id=2212 \"character alignment not implemented (align=char, charoff=, text-align:<string>)\")).\n\nIf this attribute is not set, the `left` value is assumed.\n\n**Note:** Do not use this attribute as it is obsolete (not supported) in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values, use the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property on it.\n*   To achieve the same effect as the `char` value, in CSS3, you can use the value of the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tfoot#attr-char) as the value of the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property Unimplemented."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/tfoot"
				}]
			},
			{
				name: "tr",
				description: {
					kind: "markdown",
					value: "The tr element represents a row of cells in a table."
				},
				attributes: [{
					name: "align",
					description: "A [`DOMString`](https://developer.mozilla.org/en-US/docs/Web/API/DOMString \"DOMString is a UTF-16 String. As JavaScript already uses such strings, DOMString is mapped directly to a String.\") which specifies how the cell's context should be aligned horizontally within the cells in the row; this is shorthand for using `align` on every cell in the row individually. Possible values are:\n\n`left`\n\nAlign the content of each cell at its left edge.\n\n`center`\n\nCenter the contents of each cell between their left and right edges.\n\n`right`\n\nAlign the content of each cell at its right edge.\n\n`justify`\n\nWiden whitespaces within the text of each cell so that the text fills the full width of each cell (full justification).\n\n`char`\n\nAlign each cell in the row on a specific character (such that each row in the column that is configured this way will horizontally align its cells on that character). This uses the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tr#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/tr#attr-charoff) to establish the alignment character (typically \".\" or \",\" when aligning numerical data) and the number of characters that should follow the alignment character. This alignment type was never widely supported.\n\nIf no value is expressly set for `align`, the parent node's value is inherited.\n\nInstead of using the obsolete `align` attribute, you should instead use the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property to establish `left`, `center`, `right`, or `justify` alignment for the row's cells. To apply character-based alignment, set the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property to the alignment character (such as `\".\"` or `\",\"`)."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/tr"
				}]
			},
			{
				name: "td",
				description: {
					kind: "markdown",
					value: "The td element represents a data cell in a table."
				},
				attributes: [
					{ name: "colspan" },
					{ name: "rowspan" },
					{ name: "headers" },
					{
						name: "abbr",
						description: `This attribute contains a short abbreviated description of the cell's content. Some user-agents, such as speech readers, may present this description before the content itself.

**Note:** Do not use this attribute as it is obsolete in the latest standard. Alternatively, you can put the abbreviated description inside the cell and place the long content in the **title** attribute.`
					},
					{
						name: "align",
						description: "This enumerated attribute specifies how the cell content's horizontal alignment will be handled. Possible values are:\n\n*   `left`: The content is aligned to the left of the cell.\n*   `center`: The content is centered in the cell.\n*   `right`: The content is aligned to the right of the cell.\n*   `justify` (with text only): The content is stretched out inside the cell so that it covers its entire width.\n*   `char` (with text only): The content is aligned to a character inside the `<th>` element with minimal offset. This character is defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-charoff) attributes Unimplemented (see [bug\xA02212](https://bugzilla.mozilla.org/show_bug.cgi?id=2212 \"character alignment not implemented (align=char, charoff=, text-align:<string>)\")).\n\nThe default value when this attribute is not specified is `left`.\n\n**Note:** Do not use this attribute as it is obsolete in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values, apply the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property to the element.\n*   To achieve the same effect as the `char` value, give the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property the same value you would use for the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td#attr-char). Unimplemented in CSS3."
					},
					{
						name: "axis",
						description: "This attribute contains a list of space-separated strings. Each string is the `id` of a group of cells that this header applies to.\n\n**Note:** Do not use this attribute as it is obsolete in the latest standard."
					},
					{
						name: "bgcolor",
						description: `This attribute defines the background color of each cell in a column. It consists of a 6-digit hexadecimal code as defined in [sRGB](https://www.w3.org/Graphics/Color/sRGB) and is prefixed by '#'. This attribute may be used with one of sixteen predefined color strings:

 

\`black\` = "#000000"

 

\`green\` = "#008000"

 

\`silver\` = "#C0C0C0"

 

\`lime\` = "#00FF00"

 

\`gray\` = "#808080"

 

\`olive\` = "#808000"

 

\`white\` = "#FFFFFF"

 

\`yellow\` = "#FFFF00"

 

\`maroon\` = "#800000"

 

\`navy\` = "#000080"

 

\`red\` = "#FF0000"

 

\`blue\` = "#0000FF"

 

\`purple\` = "#800080"

 

\`teal\` = "#008080"

 

\`fuchsia\` = "#FF00FF"

 

\`aqua\` = "#00FFFF"

**Note:** Do not use this attribute, as it is non-standard and only implemented in some versions of Microsoft Internet Explorer: The [\`<td>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/td "The HTML <td> element defines a cell of a table that contains data. It participates in the table model.") element should be styled using [CSS](https://developer.mozilla.org/en-US/docs/CSS). To create a similar effect use the [\`background-color\`](https://developer.mozilla.org/en-US/docs/Web/CSS/background-color "The background-color CSS property sets the background color of an element.") property in [CSS](https://developer.mozilla.org/en-US/docs/CSS) instead.`
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/td"
				}]
			},
			{
				name: "th",
				description: {
					kind: "markdown",
					value: "The th element represents a header cell in a table."
				},
				attributes: [
					{ name: "colspan" },
					{ name: "rowspan" },
					{ name: "headers" },
					{
						name: "scope",
						valueSet: "s"
					},
					{ name: "sorted" },
					{
						name: "abbr",
						description: {
							kind: "markdown",
							value: "This attribute contains a short abbreviated description of the cell's content. Some user-agents, such as speech readers, may present this description before the content itself."
						}
					},
					{
						name: "align",
						description: "This enumerated attribute specifies how the cell content's horizontal alignment will be handled. Possible values are:\n\n*   `left`: The content is aligned to the left of the cell.\n*   `center`: The content is centered in the cell.\n*   `right`: The content is aligned to the right of the cell.\n*   `justify` (with text only): The content is stretched out inside the cell so that it covers its entire width.\n*   `char` (with text only): The content is aligned to a character inside the `<th>` element with minimal offset. This character is defined by the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-char) and [`charoff`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-charoff) attributes.\n\nThe default value when this attribute is not specified is `left`.\n\n**Note:** Do not use this attribute as it is obsolete in the latest standard.\n\n*   To achieve the same effect as the `left`, `center`, `right` or `justify` values, apply the CSS [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property to the element.\n*   To achieve the same effect as the `char` value, give the [`text-align`](https://developer.mozilla.org/en-US/docs/Web/CSS/text-align \"The text-align CSS property sets the horizontal alignment of an inline or table-cell box. This means it works like vertical-align but in the horizontal direction.\") property the same value you would use for the [`char`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-char). Unimplemented in CSS3."
					},
					{
						name: "axis",
						description: "This attribute contains a list of space-separated strings. Each string is the `id` of a group of cells that this header applies to.\n\n**Note:** Do not use this attribute as it is obsolete in the latest standard: use the [`scope`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th#attr-scope) attribute instead."
					},
					{
						name: "bgcolor",
						description: `This attribute defines the background color of each cell in a column. It consists of a 6-digit hexadecimal code as defined in [sRGB](https://www.w3.org/Graphics/Color/sRGB) and is prefixed by '#'. This attribute may be used with one of sixteen predefined color strings:

 

\`black\` = "#000000"

 

\`green\` = "#008000"

 

\`silver\` = "#C0C0C0"

 

\`lime\` = "#00FF00"

 

\`gray\` = "#808080"

 

\`olive\` = "#808000"

 

\`white\` = "#FFFFFF"

 

\`yellow\` = "#FFFF00"

 

\`maroon\` = "#800000"

 

\`navy\` = "#000080"

 

\`red\` = "#FF0000"

 

\`blue\` = "#0000FF"

 

\`purple\` = "#800080"

 

\`teal\` = "#008080"

 

\`fuchsia\` = "#FF00FF"

 

\`aqua\` = "#00FFFF"

**Note:** Do not use this attribute, as it is non-standard and only implemented in some versions of Microsoft Internet Explorer: The [\`<th>\`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th "The HTML <th> element defines a cell as header of a group of table cells. The exact nature of this group is defined by the scope and headers attributes.") element should be styled using [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS). To create a similar effect use the [\`background-color\`](https://developer.mozilla.org/en-US/docs/Web/CSS/background-color "The background-color CSS property sets the background color of an element.") property in [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) instead.`
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/th"
				}]
			},
			{
				name: "form",
				description: {
					kind: "markdown",
					value: "The form element represents a collection of form-associated elements, some of which can represent editable values that can be submitted to a server for processing."
				},
				attributes: [
					{
						name: "accept-charset",
						description: {
							kind: "markdown",
							value: "A space- or comma-delimited list of character encodings that the server accepts. The browser uses them in the order in which they are listed. The default value, the reserved string `\"UNKNOWN\"`, indicates the same encoding as that of the document containing the form element.  \nIn previous versions of HTML, the different character encodings could be delimited by spaces or commas. In HTML5, only spaces are allowed as delimiters."
						}
					},
					{
						name: "action",
						description: {
							kind: "markdown",
							value: "The URI of a program that processes the form information. This value can be overridden by a [`formaction`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formaction) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element."
						}
					},
					{
						name: "autocomplete",
						valueSet: "o",
						description: {
							kind: "markdown",
							value: "Indicates whether input elements can by default have their values automatically completed by the browser. This setting can be overridden by an `autocomplete` attribute on an element belonging to the form. Possible values are:\n\n*   `off`: The user must explicitly enter a value into each field for every use, or the document provides its own auto-completion method; the browser does not automatically complete entries.\n*   `on`: The browser can automatically complete values based on values that the user has previously entered in the form.\n\nFor most modern browsers (including Firefox 38+, Google Chrome 34+, IE 11+) setting the autocomplete attribute will not prevent a browser's password manager from asking the user if they want to store login fields (username and password), if the user permits the storage the browser will autofill the login the next time the user visits the page. See [The autocomplete attribute and login fields](https://developer.mozilla.org/en-US/docs/Web/Security/Securing_your_site/Turning_off_form_autocompletion#The_autocomplete_attribute_and_login_fields).\n**Note:** If you set `autocomplete` to `off` in a form because the document provides its own auto-completion, then you should also set `autocomplete` to `off` for each of the form's `input` elements that the document can auto-complete. For details, see the note regarding Google Chrome in the [Browser Compatibility chart](#compatChart)."
						}
					},
					{
						name: "enctype",
						valueSet: "et",
						description: {
							kind: "markdown",
							value: "When the value of the `method` attribute is `post`, enctype is the [MIME type](https://en.wikipedia.org/wiki/Mime_type) of content that is used to submit the form to the server. Possible values are:\n\n*   `application/x-www-form-urlencoded`: The default value if the attribute is not specified.\n*   `multipart/form-data`: The value used for an [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element with the `type` attribute set to \"file\".\n*   `text/plain`: (HTML5)\n\nThis value can be overridden by a [`formenctype`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formenctype) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element."
						}
					},
					{
						name: "method",
						valueSet: "m",
						description: {
							kind: "markdown",
							value: "The [HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) method that the browser uses to submit the form. Possible values are:\n\n*   `post`: Corresponds to the HTTP [POST method](https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html#sec9.5) ; form data are included in the body of the form and sent to the server.\n*   `get`: Corresponds to the HTTP [GET method](https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html#sec9.3); form data are appended to the `action` attribute URI with a '?' as separator, and the resulting URI is sent to the server. Use this method when the form has no side-effects and contains only ASCII characters.\n*   `dialog`: Use when the form is inside a\xA0[`<dialog>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog \"The HTML <dialog> element represents a dialog box or other interactive component, such as an inspector or window.\") element to close the dialog when submitted.\n\nThis value can be overridden by a [`formmethod`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formmethod) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "The name of the form. In HTML 4, its use is deprecated (`id` should be used instead). It must be unique among the forms in a document and not just an empty string in HTML 5."
						}
					},
					{
						name: "novalidate",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that the form is not to be validated when submitted. If this attribute is not specified (and therefore the form is validated), this default setting can be overridden by a [`formnovalidate`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formnovalidate) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element belonging to the form."
						}
					},
					{
						name: "target",
						valueSet: "target",
						description: {
							kind: "markdown",
							value: "A name or keyword indicating where to display the response that is received after submitting the form. In HTML 4, this is the name/keyword for a frame. In HTML5, it is a name/keyword for a _browsing context_ (for example, tab, window, or inline frame). The following keywords have special meanings:\n\n*   `_self`: Load the response into the same HTML 4 frame (or HTML5 browsing context) as the current one. This value is the default if the attribute is not specified.\n*   `_blank`: Load the response into a new unnamed HTML 4 window or HTML5 browsing context.\n*   `_parent`: Load the response into the HTML 4 frameset parent of the current frame, or HTML5 parent browsing context of the current one. If there is no parent, this option behaves the same way as `_self`.\n*   `_top`: HTML 4: Load the response into the full original window, and cancel all other frames. HTML5: Load the response into the top-level browsing context (i.e., the browsing context that is an ancestor of the current one, and has no parent). If there is no parent, this option behaves the same way as `_self`.\n*   _iframename_: The response is displayed in a named [`<iframe>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe \"The HTML Inline Frame element (<iframe>) represents a nested browsing context, embedding another HTML page into the current one.\").\n\nHTML5: This value can be overridden by a [`formtarget`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-formtarget) attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") or [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element."
						}
					},
					{
						name: "accept",
						description: "A comma-separated list of content types that the server accepts.\n\n**Usage note:** This attribute has been removed in HTML5 and should no longer be used. Instead, use the [`accept`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-accept) attribute of the specific [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element."
					},
					{
						name: "autocapitalize",
						description: "This is a nonstandard attribute used by iOS Safari Mobile which controls whether and how the text value for textual form control descendants should be automatically capitalized as it is entered/edited by the user. If the `autocapitalize` attribute is specified on an individual form control descendant, it trumps the form-wide `autocapitalize` setting. The non-deprecated values are available in iOS 5 and later. The default value is `sentences`. Possible values are:\n\n*   `none`: Completely disables automatic capitalization\n*   `sentences`: Automatically capitalize the first letter of sentences.\n*   `words`: Automatically capitalize the first letter of words.\n*   `characters`: Automatically capitalize all characters.\n*   `on`: Deprecated since iOS 5.\n*   `off`: Deprecated since iOS 5."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/form"
				}]
			},
			{
				name: "label",
				description: {
					kind: "markdown",
					value: "The label element represents a caption in a user interface. The caption can be associated with a specific form control, known as the label element's labeled control, either using the for attribute, or by putting the form control inside the label element itself."
				},
				attributes: [{
					name: "form",
					description: {
						kind: "markdown",
						value: "The [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element with which the label is associated (its _form owner_). If specified, the value of the attribute is the `id` of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element in the same document. This lets you place label elements anywhere within a document, not just as descendants of their form elements."
					}
				}, {
					name: "for",
					description: {
						kind: "markdown",
						value: "The [`id`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes#attr-id) of a [labelable](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/Content_categories#Form_labelable) form-related element in the same document as the `<label>` element. The first element in the document with an `id` matching the value of the `for` attribute is the _labeled control_ for this label element, if it is a labelable element. If it is\xA0not labelable then the `for` attribute has no effect. If there are other elements which also match the `id` value, later in the document, they are not considered.\n\n**Note**: A `<label>` element can have both a `for` attribute and a contained control element, as long as the `for` attribute points to the contained control element."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/label"
				}]
			},
			{
				name: "input",
				description: {
					kind: "markdown",
					value: "The input element represents a typed data field, usually with a form control to allow the user to edit the data."
				},
				void: !0,
				attributes: [
					{ name: "accept" },
					{ name: "alt" },
					{
						name: "autocomplete",
						valueSet: "inputautocomplete"
					},
					{
						name: "autofocus",
						valueSet: "v"
					},
					{
						name: "checked",
						valueSet: "v"
					},
					{ name: "dirname" },
					{
						name: "disabled",
						valueSet: "v"
					},
					{ name: "form" },
					{ name: "formaction" },
					{
						name: "formenctype",
						valueSet: "et"
					},
					{
						name: "formmethod",
						valueSet: "fm"
					},
					{
						name: "formnovalidate",
						valueSet: "v"
					},
					{ name: "formtarget" },
					{ name: "height" },
					{
						name: "inputmode",
						valueSet: "im"
					},
					{ name: "list" },
					{ name: "max" },
					{ name: "maxlength" },
					{ name: "min" },
					{ name: "minlength" },
					{
						name: "multiple",
						valueSet: "v"
					},
					{ name: "name" },
					{ name: "pattern" },
					{ name: "placeholder" },
					{
						name: "readonly",
						valueSet: "v"
					},
					{
						name: "required",
						valueSet: "v"
					},
					{ name: "size" },
					{ name: "src" },
					{ name: "step" },
					{
						name: "type",
						valueSet: "t"
					},
					{ name: "value" },
					{ name: "width" }
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/input"
				}]
			},
			{
				name: "button",
				description: {
					kind: "markdown",
					value: "The button element represents a button labeled by its contents."
				},
				attributes: [
					{
						name: "autofocus",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute lets you specify that the button should have input focus when the page loads, unless the user overrides it, for example by typing in a different control. Only one form-associated element in a document can have this attribute specified."
						}
					},
					{
						name: "disabled",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that the user cannot interact with the button. If this attribute is not specified, the button inherits its setting from the containing element, for example [`<fieldset>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset \"The HTML <fieldset> element is used to group several controls as well as labels (<label>) within a web form.\"); if there is no containing element with the **disabled** attribute set, then the button is enabled.\n\nFirefox will, unlike other browsers, by default, [persist the dynamic disabled state](https://stackoverflow.com/questions/5985839/bug-with-firefox-disabled-attribute-of-input-not-resetting-when-refreshing) of a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") across page loads. Use the [`autocomplete`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button#attr-autocomplete) attribute to control this feature."
						}
					},
					{
						name: "form",
						description: {
							kind: "markdown",
							value: "The form element that the button is associated with (its _form owner_). The value of the attribute must be the **id** attribute of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element in the same document. If this attribute is not specified, the `<button>` element will be associated to an ancestor [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element, if one exists. This attribute enables you to associate `<button>` elements to [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") elements anywhere within a document, not just as descendants of [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") elements."
						}
					},
					{
						name: "formaction",
						description: {
							kind: "markdown",
							value: "The URI of a program that processes the information submitted by the button. If specified, it overrides the [`action`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attr-action) attribute of the button's form owner."
						}
					},
					{
						name: "formenctype",
						valueSet: "et",
						description: {
							kind: "markdown",
							value: "If the button is a submit button, this attribute specifies the type of content that is used to submit the form to the server. Possible values are:\n\n*   `application/x-www-form-urlencoded`: The default value if the attribute is not specified.\n*   `multipart/form-data`: Use this value if you are using an [`<input>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") element with the [`type`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#attr-type) attribute set to `file`.\n*   `text/plain`\n\nIf this attribute is specified, it overrides the [`enctype`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attr-enctype) attribute of the button's form owner."
						}
					},
					{
						name: "formmethod",
						valueSet: "fm",
						description: {
							kind: "markdown",
							value: "If the button is a submit button, this attribute specifies the HTTP method that the browser uses to submit the form. Possible values are:\n\n*   `post`: The data from the form are included in the body of the form and sent to the server.\n*   `get`: The data from the form are appended to the **form** attribute URI, with a '?' as a separator, and the resulting URI is sent to the server. Use this method when the form has no side-effects and contains only ASCII characters.\n\nIf specified, this attribute overrides the [`method`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attr-method) attribute of the button's form owner."
						}
					},
					{
						name: "formnovalidate",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "If the button is a submit button, this Boolean attribute specifies that the form is not to be validated when it is submitted. If this attribute is specified, it overrides the [`novalidate`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attr-novalidate) attribute of the button's form owner."
						}
					},
					{
						name: "formtarget",
						description: {
							kind: "markdown",
							value: "If the button is a submit button, this attribute is a name or keyword indicating where to display the response that is received after submitting the form. This is a name of, or keyword for, a _browsing context_ (for example, tab, window, or inline frame). If this attribute is specified, it overrides the [`target`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attr-target) attribute of the button's form owner. The following keywords have special meanings:\n\n*   `_self`: Load the response into the same browsing context as the current one. This value is the default if the attribute is not specified.\n*   `_blank`: Load the response into a new unnamed browsing context.\n*   `_parent`: Load the response into the parent browsing context of the current one. If there is no parent, this option behaves the same way as `_self`.\n*   `_top`: Load the response into the top-level browsing context (that is, the browsing context that is an ancestor of the current one, and has no parent). If there is no parent, this option behaves the same way as `_self`."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "The name of the button, which is submitted with the form data."
						}
					},
					{
						name: "type",
						valueSet: "bt",
						description: {
							kind: "markdown",
							value: "The type of the button. Possible values are:\n\n*   `submit`: The button submits the form data to the server. This is the default if the attribute is not specified, or if the attribute is dynamically changed to an empty or invalid value.\n*   `reset`: The button resets all the controls to their initial values.\n*   `button`: The button has no default behavior. It can have client-side scripts associated with the element's events, which are triggered when the events occur."
						}
					},
					{
						name: "value",
						description: {
							kind: "markdown",
							value: "The initial value of the button. It defines the value associated with the button which is submitted with the form data. This value is passed to the server in params when the form is submitted."
						}
					},
					{
						name: "autocomplete",
						description: "The use of this attribute on a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") is nonstandard and Firefox-specific. By default, unlike other browsers, [Firefox persists the dynamic disabled state](https://stackoverflow.com/questions/5985839/bug-with-firefox-disabled-attribute-of-input-not-resetting-when-refreshing) of a [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button \"The HTML <button> element represents a clickable button, which can be used in forms or anywhere in a document that needs simple, standard button functionality.\") across page loads. Setting the value of this attribute to `off` (i.e. `autocomplete=\"off\"`) disables this feature. See [bug\xA0654072](https://bugzilla.mozilla.org/show_bug.cgi?id=654072 \"if disabled state is changed with javascript, the normal state doesn't return after refreshing the page\")."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/button"
				}]
			},
			{
				name: "select",
				description: {
					kind: "markdown",
					value: "The select element represents a control for selecting amongst a set of options."
				},
				attributes: [
					{
						name: "autocomplete",
						valueSet: "inputautocomplete",
						description: {
							kind: "markdown",
							value: "A [`DOMString`](https://developer.mozilla.org/en-US/docs/Web/API/DOMString \"DOMString is a UTF-16 String. As JavaScript already uses such strings, DOMString is mapped directly to a String.\") providing a hint for a [user agent's](https://developer.mozilla.org/en-US/docs/Glossary/user_agent \"user agent's: A user agent is a computer program representing a person, for example, a browser in a Web context.\") autocomplete feature. See [The HTML autocomplete attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for a complete list of values and details on how to use autocomplete."
						}
					},
					{
						name: "autofocus",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute lets you specify that a form control should have input focus when the page loads. Only one form element in a document can have the `autofocus` attribute."
						}
					},
					{
						name: "disabled",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that the user cannot interact with the control. If this attribute is not specified, the control inherits its setting from the containing element, for example `fieldset`; if there is no containing element with the `disabled` attribute set, then the control is enabled."
						}
					},
					{
						name: "form",
						description: {
							kind: "markdown",
							value: "This attribute lets you specify the form element to\xA0which\xA0the select element is associated\xA0(that is, its \"form owner\"). If this attribute is specified, its value must be the same as the `id` of a form element in the same document. This enables you to place select elements anywhere within a document, not just as descendants of their form elements."
						}
					},
					{
						name: "multiple",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that multiple options can be selected in the list. If it is not specified, then only one option can be selected at a time. When `multiple` is specified, most browsers will show a scrolling list box instead of a single line dropdown."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "This attribute is used to specify the name of the control."
						}
					},
					{
						name: "required",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "A Boolean attribute indicating that an option with a non-empty string value must be selected."
						}
					},
					{
						name: "size",
						description: {
							kind: "markdown",
							value: "If the control is presented as a scrolling list box (e.g. when `multiple` is specified), this attribute represents the number of rows in the list that should be visible at one time. Browsers are not required to present a select element as a scrolled list box. The default value is 0.\n\n**Note:** According to the HTML5 specification, the default value for size should be 1; however, in practice, this has been found to break some web sites, and no other browser currently does that, so Mozilla has opted to continue to return 0 for the time being with Firefox."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/select"
				}]
			},
			{
				name: "datalist",
				description: {
					kind: "markdown",
					value: "The datalist element represents a set of option elements that represent predefined options for other controls. In the rendering, the datalist element represents nothing and it, along with its children, should be hidden."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/datalist"
				}]
			},
			{
				name: "optgroup",
				description: {
					kind: "markdown",
					value: "The optgroup element represents a group of option elements with a common label."
				},
				attributes: [{
					name: "disabled",
					valueSet: "v",
					description: {
						kind: "markdown",
						value: "If this Boolean attribute is set, none of the items in this option group is selectable. Often browsers grey out such control and it won't receive any browsing events, like mouse clicks or focus-related ones."
					}
				}, {
					name: "label",
					description: {
						kind: "markdown",
						value: "The name of the group of options, which the browser can use when labeling the options in the user interface. This attribute is mandatory if this element is used."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/optgroup"
				}]
			},
			{
				name: "option",
				description: {
					kind: "markdown",
					value: "The option element represents an option in a select element or as part of a list of suggestions in a datalist element."
				},
				attributes: [
					{
						name: "disabled",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "If this Boolean attribute is set, this option is not checkable. Often browsers grey out such control and it won't receive any browsing event, like mouse clicks or focus-related ones. If this attribute is not set, the element can still be disabled if one of its ancestors is a disabled [`<optgroup>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/optgroup \"The HTML <optgroup> element creates a grouping of options within a <select> element.\") element."
						}
					},
					{
						name: "label",
						description: {
							kind: "markdown",
							value: "This attribute is text for the label indicating the meaning of the option. If the `label` attribute isn't defined, its value is that of the element text content."
						}
					},
					{
						name: "selected",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "If present, this Boolean attribute indicates that the option is initially selected. If the `<option>` element is the descendant of a [`<select>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select \"The HTML <select> element represents a control that provides a menu of options\") element whose [`multiple`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select#attr-multiple) attribute is not set, only one single `<option>` of this [`<select>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/select \"The HTML <select> element represents a control that provides a menu of options\") element may have the `selected` attribute."
						}
					},
					{
						name: "value",
						description: {
							kind: "markdown",
							value: "The content of this attribute represents the value to be submitted with the form, should this option be selected.\xA0If this attribute is omitted, the value is taken from the text content of the option element."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/option"
				}]
			},
			{
				name: "textarea",
				description: {
					kind: "markdown",
					value: "The textarea element represents a multiline plain text edit control for the element's raw value. The contents of the control represent the control's default value."
				},
				attributes: [
					{
						name: "autocomplete",
						valueSet: "inputautocomplete",
						description: {
							kind: "markdown",
							value: "This attribute indicates whether the value of the control can be automatically completed by the browser. Possible values are:\n\n*   `off`: The user must explicitly enter a value into this field for every use, or the document provides its own auto-completion method; the browser does not automatically complete the entry.\n*   `on`: The browser can automatically complete the value based on values that the user has entered during previous uses.\n\nIf the `autocomplete` attribute is not specified on a `<textarea>` element, then the browser uses the `autocomplete` attribute value of the `<textarea>` element's form owner. The form owner is either the [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element that this `<textarea>` element is a descendant of or the form element whose `id` is specified by the `form` attribute of the input element. For more information, see the [`autocomplete`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form#attr-autocomplete) attribute in [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\")."
						}
					},
					{
						name: "autofocus",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute lets you specify that a form control should have input focus when the page loads. Only one form-associated element in a document can have this attribute specified."
						}
					},
					{
						name: "cols",
						description: {
							kind: "markdown",
							value: "The visible width of the text control, in average character widths. If it is specified, it must be a positive integer. If it is not specified, the default value is `20`."
						}
					},
					{ name: "dirname" },
					{
						name: "disabled",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that the user cannot interact with the control. If this attribute is not specified, the control inherits its setting from the containing element, for example [`<fieldset>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/fieldset \"The HTML <fieldset> element is used to group several controls as well as labels (<label>) within a web form.\"); if there is no containing element when the `disabled` attribute is set, the control is enabled."
						}
					},
					{
						name: "form",
						description: {
							kind: "markdown",
							value: "The form element that the `<textarea>` element is associated with (its \"form owner\"). The value of the attribute must be the `id` of a form element in the same document. If this attribute is not specified, the `<textarea>` element must be a descendant of a form element. This attribute enables you to place `<textarea>` elements anywhere within a document, not just as descendants of form elements."
						}
					},
					{
						name: "inputmode",
						valueSet: "im"
					},
					{
						name: "maxlength",
						description: {
							kind: "markdown",
							value: "The maximum number of characters (unicode code points) that the user can enter. If this value isn't specified, the user can enter an unlimited number of characters."
						}
					},
					{
						name: "minlength",
						description: {
							kind: "markdown",
							value: "The minimum number of characters (unicode code points) required that the user should enter."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "The name of the control."
						}
					},
					{
						name: "placeholder",
						description: {
							kind: "markdown",
							value: "A hint to the user of what can be entered in the control. Carriage returns or line-feeds within the placeholder text must be treated as line breaks when rendering the hint.\n\n**Note:** Placeholders should only be used to show an example of the type of data that should be entered into a form; they are _not_ a substitute for a proper [`<label>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label \"The HTML <label> element represents a caption for an item in a user interface.\") element tied to the input. See [Labels and placeholders](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#Labels_and_placeholders \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") in [<input>: The Input (Form Input) element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") for a full explanation."
						}
					},
					{
						name: "readonly",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute indicates that the user cannot modify the value of the control. Unlike the `disabled` attribute, the `readonly` attribute does not prevent the user from clicking or selecting in the control. The value of a read-only control is still submitted with the form."
						}
					},
					{
						name: "required",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This attribute specifies that the user must fill in a value before submitting a form."
						}
					},
					{
						name: "rows",
						description: {
							kind: "markdown",
							value: "The number of visible text lines for the control."
						}
					},
					{
						name: "wrap",
						valueSet: "w",
						description: {
							kind: "markdown",
							value: "Indicates how the control wraps text. Possible values are:\n\n*   `hard`: The browser automatically inserts line breaks (CR+LF) so that each line has no more than the width of the control; the `cols` attribute must also be specified for this to take effect.\n*   `soft`: The browser ensures that all line breaks in the value consist of a CR+LF pair, but does not insert any additional line breaks.\n*   `off` : Like `soft` but changes appearance to `white-space: pre` so line segments exceeding `cols` are not wrapped and the `<textarea>` becomes horizontally scrollable.\n\nIf this attribute is not specified, `soft` is its default value."
						}
					},
					{
						name: "autocapitalize",
						description: "This is a non-standard attribute supported by WebKit on iOS (therefore nearly all browsers running on iOS, including Safari, Firefox, and Chrome), which controls whether and how the text value should be automatically capitalized as it is entered/edited by the user. The non-deprecated values are available in iOS 5 and later. Possible values are:\n\n*   `none`: Completely disables automatic capitalization.\n*   `sentences`: Automatically capitalize the first letter of sentences.\n*   `words`: Automatically capitalize the first letter of words.\n*   `characters`: Automatically capitalize all characters.\n*   `on`: Deprecated since iOS 5.\n*   `off`: Deprecated since iOS 5."
					},
					{
						name: "spellcheck",
						description: "Specifies whether the `<textarea>` is subject to spell checking by the underlying browser/OS. the value can be:\n\n*   `true`: Indicates that the element needs to have its spelling and grammar checked.\n*   `default` : Indicates that the element is to act according to a default behavior, possibly based on the parent element's own `spellcheck` value.\n*   `false` : Indicates that the element should not be spell checked."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/textarea"
				}]
			},
			{
				name: "output",
				description: {
					kind: "markdown",
					value: "The output element represents the result of a calculation performed by the application, or the result of a user action."
				},
				attributes: [
					{
						name: "for",
						description: {
							kind: "markdown",
							value: "A space-separated list of other elements’ [`id`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id)s, indicating that those elements contributed input values to (or otherwise affected) the calculation."
						}
					},
					{
						name: "form",
						description: {
							kind: "markdown",
							value: "The [form element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form) that this element is associated with (its \"form owner\"). The value of the attribute must be an `id` of a form element in the same document. If this attribute is not specified, the output element must be a descendant of a form element. This attribute enables you to place output elements anywhere within a document, not just as descendants of their form elements."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "The name of the element, exposed in the [`HTMLFormElement`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement \"The HTMLFormElement interface represents a <form> element in the DOM; it allows access to and in some cases modification of aspects of the form, as well as access to its component elements.\") API."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/output"
				}]
			},
			{
				name: "progress",
				description: {
					kind: "markdown",
					value: "The progress element represents the completion progress of a task. The progress is either indeterminate, indicating that progress is being made but that it is not clear how much more work remains to be done before the task is complete (e.g. because the task is waiting for a remote host to respond), or the progress is a number in the range zero to a maximum, giving the fraction of work that has so far been completed."
				},
				attributes: [{
					name: "value",
					description: {
						kind: "markdown",
						value: "This attribute specifies how much of the task that has been completed. It must be a valid floating point number between 0 and `max`, or between 0 and 1 if `max` is omitted. If there is no `value` attribute, the progress bar is indeterminate; this indicates that an activity is ongoing with no indication of how long it is expected to take."
					}
				}, {
					name: "max",
					description: {
						kind: "markdown",
						value: "This attribute describes how much work the task indicated by the `progress` element requires. The `max` attribute, if present, must have a value greater than zero and be a valid floating point number. The default value is 1."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/progress"
				}]
			},
			{
				name: "meter",
				description: {
					kind: "markdown",
					value: "The meter element represents a scalar measurement within a known range, or a fractional value; for example disk usage, the relevance of a query result, or the fraction of a voting population to have selected a particular candidate."
				},
				attributes: [
					{
						name: "value",
						description: {
							kind: "markdown",
							value: "The current numeric value. This must be between the minimum and maximum values (`min` attribute and `max` attribute) if they are specified. If unspecified or malformed, the value is 0. If specified, but not within the range given by the `min` attribute and `max` attribute, the value is equal to the nearest end of the range.\n\n**Usage note:** Unless the `value` attribute is between `0` and `1` (inclusive), the `min` and `max` attributes should define the range so that the `value` attribute's value is within it."
						}
					},
					{
						name: "min",
						description: {
							kind: "markdown",
							value: "The lower numeric bound of the measured range. This must be less than the maximum value (`max` attribute), if specified. If unspecified, the minimum value is 0."
						}
					},
					{
						name: "max",
						description: {
							kind: "markdown",
							value: "The upper numeric bound of the measured range. This must be greater than the minimum value (`min` attribute), if specified. If unspecified, the maximum value is 1."
						}
					},
					{
						name: "low",
						description: {
							kind: "markdown",
							value: "The upper numeric bound of the low end of the measured range. This must be greater than the minimum value (`min` attribute), and it also must be less than the high value and maximum value (`high` attribute and `max` attribute, respectively), if any are specified. If unspecified, or if less than the minimum value, the `low` value is equal to the minimum value."
						}
					},
					{
						name: "high",
						description: {
							kind: "markdown",
							value: "The lower numeric bound of the high end of the measured range. This must be less than the maximum value (`max` attribute), and it also must be greater than the low value and minimum value (`low` attribute and **min** attribute, respectively), if any are specified. If unspecified, or if greater than the maximum value, the `high` value is equal to the maximum value."
						}
					},
					{
						name: "optimum",
						description: {
							kind: "markdown",
							value: "This attribute indicates the optimal numeric value. It must be within the range (as defined by the `min` attribute and `max` attribute). When used with the `low` attribute and `high` attribute, it gives an indication where along the range is considered preferable. For example, if it is between the `min` attribute and the `low` attribute, then the lower range is considered preferred."
						}
					},
					{
						name: "form",
						description: "This attribute associates the element with a `form` element that has ownership of the `meter` element. For example, a `meter` might be displaying a range corresponding to an `input` element of `type` _number_. This attribute is only used if the `meter` element is being used as a form-associated element; even then, it may be omitted if the element appears as a descendant of a `form` element."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/meter"
				}]
			},
			{
				name: "fieldset",
				description: {
					kind: "markdown",
					value: "The fieldset element represents a set of form controls optionally grouped under a common name."
				},
				attributes: [
					{
						name: "disabled",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "If this Boolean attribute is set, all form controls that are descendants of the `<fieldset>`, are disabled, meaning they are not editable and won't be submitted along with the `<form>`. They won't receive any browsing events, like mouse clicks or focus-related events. By default browsers display such controls grayed out. Note that form elements inside the [`<legend>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/legend \"The HTML <legend> element represents a caption for the content of its parent <fieldset>.\") element won't be disabled."
						}
					},
					{
						name: "form",
						description: {
							kind: "markdown",
							value: "This attribute takes the value of the `id` attribute of a [`<form>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form \"The HTML <form> element represents a document section that contains interactive controls for submitting information to a web server.\") element you want the `<fieldset>` to be part of, even if it is not inside the form."
						}
					},
					{
						name: "name",
						description: {
							kind: "markdown",
							value: "The name associated with the group.\n\n**Note**: The caption for the fieldset is given by the first [`<legend>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/legend \"The HTML <legend> element represents a caption for the content of its parent <fieldset>.\") element nested inside it."
						}
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/fieldset"
				}]
			},
			{
				name: "legend",
				description: {
					kind: "markdown",
					value: "The legend element represents a caption for the rest of the contents of the legend element's parent fieldset element, if any."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/legend"
				}]
			},
			{
				name: "details",
				description: {
					kind: "markdown",
					value: "The details element represents a disclosure widget from which the user can obtain additional information or controls."
				},
				attributes: [{
					name: "open",
					valueSet: "v",
					description: {
						kind: "markdown",
						value: "This Boolean attribute indicates whether or not the details — that is, the contents of the `<details>` element — are currently visible. The default, `false`, means the details are not visible."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/details"
				}]
			},
			{
				name: "summary",
				description: {
					kind: "markdown",
					value: "The summary element represents a summary, caption, or legend for the rest of the contents of the summary element's parent details element, if any."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/summary"
				}]
			},
			{
				name: "dialog",
				description: {
					kind: "markdown",
					value: "The dialog element represents a part of an application that a user interacts with to perform a task, for example a dialog box, inspector, or window."
				},
				attributes: [{
					name: "open",
					description: "Indicates that the dialog is active and available for interaction. When the `open` attribute is not set, the dialog shouldn't be shown to the user."
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/dialog"
				}]
			},
			{
				name: "script",
				description: {
					kind: "markdown",
					value: "The script element allows authors to include dynamic script and data blocks in their documents. The element does not represent content for the user."
				},
				attributes: [
					{
						name: "src",
						description: {
							kind: "markdown",
							value: "This attribute specifies the URI of an external script; this can be used as an alternative to embedding a script directly within a document.\n\nIf a `script` element has a `src` attribute specified, it should not have a script embedded inside its tags."
						}
					},
					{
						name: "type",
						description: {
							kind: "markdown",
							value: "This attribute indicates the type of script represented. The value of this attribute will be in one of the following categories:\n\n*   **Omitted or a JavaScript MIME type:** For HTML5-compliant browsers this indicates the script is JavaScript. HTML5 specification urges authors to omit the attribute rather than provide a redundant MIME type. In earlier browsers, this identified the scripting language of the embedded or imported (via the `src` attribute) code. JavaScript MIME types are [listed in the specification](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types#JavaScript_types).\n*   **`module`:** For HTML5-compliant browsers the code is treated as a JavaScript module. The processing of the script contents is not affected by the `charset` and `defer` attributes. For information on using `module`, see [ES6 in Depth: Modules](https://hacks.mozilla.org/2015/08/es6-in-depth-modules/). Code may behave differently when the `module` keyword is used.\n*   **Any other value:** The embedded content is treated as a data block which won't be processed by the browser. Developers must use a valid MIME type that is not a JavaScript MIME type to denote data blocks. The `src` attribute will be ignored.\n\n**Note:** in Firefox you could specify the version of JavaScript contained in a `<script>` element by including a non-standard `version` parameter inside the `type` attribute — for example `type=\"text/javascript;version=1.8\"`. This has been removed in Firefox 59 (see [bug\xA01428745](https://bugzilla.mozilla.org/show_bug.cgi?id=1428745 \"FIXED: Remove support for version parameter from script loader\"))."
						}
					},
					{ name: "charset" },
					{
						name: "async",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: `This is a Boolean attribute indicating that the browser should, if possible, load the script asynchronously.

This attribute must not be used if the \`src\` attribute is absent (i.e. for inline scripts). If it is included in this case it will have no effect.

Browsers usually assume the worst case scenario and load scripts synchronously, (i.e. \`async="false"\`) during HTML parsing.

Dynamically inserted scripts (using [\`document.createElement()\`](https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement "In an HTML document, the document.createElement() method creates the HTML element specified by tagName, or an HTMLUnknownElement if tagName isn't recognized.")) load asynchronously by default, so to turn on synchronous loading (i.e. scripts load in the order they were inserted) set \`async="false"\`.

See [Browser compatibility](#Browser_compatibility) for notes on browser support. See also [Async scripts for asm.js](https://developer.mozilla.org/en-US/docs/Games/Techniques/Async_scripts).`
						}
					},
					{
						name: "defer",
						valueSet: "v",
						description: {
							kind: "markdown",
							value: "This Boolean attribute is set to indicate to a browser that the script is meant to be executed after the document has been parsed, but before firing [`DOMContentLoaded`](https://developer.mozilla.org/en-US/docs/Web/Events/DOMContentLoaded \"/en-US/docs/Web/Events/DOMContentLoaded\").\n\nScripts with the `defer` attribute will prevent the `DOMContentLoaded` event from firing until the script has loaded and finished evaluating.\n\nThis attribute must not be used if the `src` attribute is absent (i.e. for inline scripts), in this case it would have no effect.\n\nTo achieve a similar effect for dynamically inserted scripts use `async=\"false\"` instead. Scripts with the `defer` attribute will execute in the order in which they appear in the document."
						}
					},
					{
						name: "crossorigin",
						valueSet: "xo",
						description: {
							kind: "markdown",
							value: "Normal `script` elements pass minimal information to the [`window.onerror`](https://developer.mozilla.org/en-US/docs/Web/API/GlobalEventHandlers/onerror \"The onerror property of the GlobalEventHandlers mixin is an EventHandler that processes error events.\") for scripts which do not pass the standard [CORS](https://developer.mozilla.org/en-US/docs/Glossary/CORS \"CORS: CORS (Cross-Origin Resource Sharing) is a system, consisting of transmitting HTTP headers, that determines whether browsers block frontend JavaScript code from accessing responses for cross-origin requests.\") checks. To allow error logging for sites which use a separate domain for static media, use this attribute. See [CORS settings attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/CORS_settings_attributes) for a more descriptive explanation of its valid arguments."
						}
					},
					{
						name: "nonce",
						description: {
							kind: "markdown",
							value: "A cryptographic nonce (number used once) to list the allowed inline scripts in a [script-src Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy/script-src). The server must generate a unique nonce value each time it transmits a policy. It is critical to provide a nonce that cannot be guessed as bypassing a resource's policy is otherwise trivial."
						}
					},
					{
						name: "integrity",
						description: "This attribute contains inline metadata that a user agent can use to verify that a fetched resource has been delivered free of unexpected manipulation. See [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)."
					},
					{
						name: "nomodule",
						description: "This Boolean attribute is set to indicate that the script should not be executed in browsers that support [ES2015 modules](https://hacks.mozilla.org/2015/08/es6-in-depth-modules/) — in effect, this can be used to serve fallback scripts to older browsers that do not support modular JavaScript code."
					},
					{
						name: "referrerpolicy",
						description: "Indicates which [referrer](https://developer.mozilla.org/en-US/docs/Web/API/Document/referrer) to send when fetching the script, or resources fetched by the script:\n\n*   `no-referrer`: The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will not be sent.\n*   `no-referrer-when-downgrade` (default): The [`Referer`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referer \"The Referer request header contains the address of the previous web page from which a link to the currently requested page was followed. The Referer header allows servers to identify where people are visiting them from and may use that data for analytics, logging, or optimized caching, for example.\") header will not be sent to [origin](https://developer.mozilla.org/en-US/docs/Glossary/origin \"origin: Web content's origin is defined by the scheme (protocol), host (domain), and port of the URL used to access it. Two objects have the same origin only when the scheme, host, and port all match.\")s without [TLS](https://developer.mozilla.org/en-US/docs/Glossary/TLS \"TLS: Transport Layer Security (TLS), previously known as Secure Sockets Layer (SSL), is a protocol used by applications to communicate securely across a network, preventing tampering with and eavesdropping on email, web browsing, messaging, and other protocols.\") ([HTTPS](https://developer.mozilla.org/en-US/docs/Glossary/HTTPS \"HTTPS: HTTPS (HTTP Secure) is an encrypted version of the HTTP protocol. It usually uses SSL or TLS to encrypt all communication between a client and a server. This secure connection allows clients to safely exchange sensitive data with a server, for example for banking activities or online shopping.\")).\n*   `origin`: The sent referrer will be limited to the origin of the referring page: its [scheme](https://developer.mozilla.org/en-US/docs/Archive/Mozilla/URIScheme), [host](https://developer.mozilla.org/en-US/docs/Glossary/host \"host: A host is a device connected to the Internet (or a local network). Some hosts called servers offer additional services like serving webpages or storing files and emails.\"), and [port](https://developer.mozilla.org/en-US/docs/Glossary/port \"port: For a computer connected to a network with an IP address, a port is a communication endpoint. Ports are designated by numbers, and below 1024 each port is associated by default with a specific protocol.\").\n*   `origin-when-cross-origin`: The referrer sent to other origins will be limited to the scheme, the host, and the port. Navigations on the same origin will still include the path.\n*   `same-origin`: A referrer will be sent for [same origin](https://developer.mozilla.org/en-US/docs/Glossary/Same-origin_policy \"same origin: The same-origin policy is a critical security mechanism that restricts how a document or script loaded from one origin can interact with a resource from another origin.\"), but cross-origin requests will contain no referrer information.\n*   `strict-origin`: Only send the origin of the document as the referrer when the protocol security level stays the same (e.g. HTTPS→HTTPS), but don't send it to a less secure destination (e.g. HTTPS→HTTP).\n*   `strict-origin-when-cross-origin`: Send a full URL when performing a same-origin request, but only send the origin when the protocol security level stays the same (e.g.HTTPS→HTTPS), and send no header to a less secure destination (e.g. HTTPS→HTTP).\n*   `unsafe-url`: The referrer will include the origin _and_ the path (but not the [fragment](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/hash), [password](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/password), or [username](https://developer.mozilla.org/en-US/docs/Web/API/HTMLHyperlinkElementUtils/username)). **This value is unsafe**, because it leaks origins and paths from TLS-protected resources to insecure origins.\n\n**Note**: An empty string value (`\"\"`) is both the default value, and a fallback value if `referrerpolicy` is not supported. If `referrerpolicy` is not explicitly specified on the `<script>` element, it will adopt a higher-level referrer policy, i.e. one set on the whole document or domain. If a higher-level policy is not available,\xA0the empty string is treated as being equivalent to `no-referrer-when-downgrade`."
					},
					{
						name: "text",
						description: "Like the `textContent` attribute, this attribute sets the text content of the element. Unlike the `textContent` attribute, however, this attribute is evaluated as executable code after the node is inserted into the DOM."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/script"
				}]
			},
			{
				name: "noscript",
				description: {
					kind: "markdown",
					value: "The noscript element represents nothing if scripting is enabled, and represents its children if scripting is disabled. It is used to present different markup to user agents that support scripting and those that don't support scripting, by affecting how the document is parsed."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/noscript"
				}]
			},
			{
				name: "template",
				description: {
					kind: "markdown",
					value: "The template element is used to declare fragments of HTML that can be cloned and inserted in the document by script."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/template"
				}]
			},
			{
				name: "canvas",
				description: {
					kind: "markdown",
					value: "The canvas element provides scripts with a resolution-dependent bitmap canvas, which can be used for rendering graphs, game graphics, art, or other visual images on the fly."
				},
				attributes: [
					{
						name: "width",
						description: {
							kind: "markdown",
							value: "The width of the coordinate space in CSS pixels. Defaults to 300."
						}
					},
					{
						name: "height",
						description: {
							kind: "markdown",
							value: "The height of the coordinate space in CSS pixels. Defaults to 150."
						}
					},
					{
						name: "moz-opaque",
						description: "Lets the canvas know whether or not translucency will be a factor. If the canvas knows there's no translucency, painting performance can be optimized. This is only supported by Mozilla-based browsers; use the standardized [`canvas.getContext('2d', { alpha: false })`](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext \"The HTMLCanvasElement.getContext() method returns a drawing context on the canvas, or null if the context identifier is not supported.\") instead."
					}
				],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/canvas"
				}]
			},
			{
				name: "slot",
				description: {
					kind: "markdown",
					value: "The slot element is a placeholder inside a web component that you can fill with your own markup, which lets you create separate DOM trees and present them together."
				},
				attributes: [{
					name: "name",
					description: {
						kind: "markdown",
						value: "The slot's name.\nA **named slot** is a `<slot>` element with a `name` attribute."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/slot"
				}]
			},
			{
				name: "data",
				description: {
					kind: "markdown",
					value: "The data element links a given piece of content with a machine-readable translation."
				},
				attributes: [{
					name: "value",
					description: {
						kind: "markdown",
						value: "This attribute specifies the machine-readable translation of the content of the element."
					}
				}],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/data"
				}]
			},
			{
				name: "hgroup",
				description: {
					kind: "markdown",
					value: "The hgroup element represents a heading and related content. It groups a single h1–h6 element with one or more p."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/hgroup"
				}]
			},
			{
				name: "menu",
				description: {
					kind: "markdown",
					value: "The menu element represents an unordered list of interactive items."
				},
				attributes: [],
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Element/menu"
				}]
			}
		],
		globalAttributes: [
			{
				name: "accesskey",
				description: {
					kind: "markdown",
					value: "Provides a hint for generating a keyboard shortcut for the current element. This attribute consists of a space-separated list of characters. The browser should use the first one that exists on the computer keyboard layout."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/accesskey"
				}]
			},
			{
				name: "autocapitalize",
				description: {
					kind: "markdown",
					value: "Controls whether and how text input is automatically capitalized as it is entered/edited by the user. It can have the following values:\n\n*   `off` or `none`, no autocapitalization is applied (all letters default to lowercase)\n*   `on` or `sentences`, the first letter of each sentence defaults to a capital letter; all other letters default to lowercase\n*   `words`, the first letter of each word defaults to a capital letter; all other letters default to lowercase\n*   `characters`, all letters should default to uppercase"
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/autocapitalize"
				}]
			},
			{
				name: "class",
				description: {
					kind: "markdown",
					value: "A space-separated list of the classes of the element. Classes allows CSS and JavaScript to select and access specific elements via the [class selectors](https://developer.mozilla.org/docs/Web/CSS/Class_selectors) or functions like the method [`Document.getElementsByClassName()`](https://developer.mozilla.org/docs/Web/API/Document/getElementsByClassName \"returns an array-like object of all child elements which have all of the given class names.\")."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/class"
				}]
			},
			{
				name: "contenteditable",
				description: {
					kind: "markdown",
					value: "An enumerated attribute indicating if the element should be editable by the user. If so, the browser modifies its widget to allow editing. The attribute must take one of the following values:\n\n*   `true` or the _empty string_, which indicates that the element must be editable;\n*   `false`, which indicates that the element must not be editable."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/contenteditable"
				}]
			},
			{
				name: "contextmenu",
				description: {
					kind: "markdown",
					value: "The `[**id**](#attr-id)` of a [`<menu>`](https://developer.mozilla.org/docs/Web/HTML/Element/menu \"The HTML <menu> element represents a group of commands that a user can perform or activate. This includes both list menus, which might appear across the top of a screen, as well as context menus, such as those that might appear underneath a button after it has been clicked.\") to use as the contextual menu for this element."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/contextmenu"
				}]
			},
			{
				name: "dir",
				description: {
					kind: "markdown",
					value: "An enumerated attribute indicating the directionality of the element's text. It can have the following values:\n\n*   `ltr`, which means _left to right_ and is to be used for languages that are written from the left to the right (like English);\n*   `rtl`, which means _right to left_ and is to be used for languages that are written from the right to the left (like Arabic);\n*   `auto`, which lets the user agent decide. It uses a basic algorithm as it parses the characters inside the element until it finds a character with a strong directionality, then it applies that directionality to the whole element."
				},
				valueSet: "d",
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/dir"
				}]
			},
			{
				name: "draggable",
				description: {
					kind: "markdown",
					value: "An enumerated attribute indicating whether the element can be dragged, using the [Drag and Drop API](https://developer.mozilla.org/docs/DragDrop/Drag_and_Drop). It can have the following values:\n\n*   `true`, which indicates that the element may be dragged\n*   `false`, which indicates that the element may not be dragged."
				},
				valueSet: "b",
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/draggable"
				}]
			},
			{
				name: "dropzone",
				description: {
					kind: "markdown",
					value: "An enumerated attribute indicating what types of content can be dropped on an element, using the [Drag and Drop API](https://developer.mozilla.org/docs/DragDrop/Drag_and_Drop). It can have the following values:\n\n*   `copy`, which indicates that dropping will create a copy of the element that was dragged\n*   `move`, which indicates that the element that was dragged will be moved to this new location.\n*   `link`, will create a link to the dragged data."
				}
			},
			{
				name: "exportparts",
				description: {
					kind: "markdown",
					value: "Used to transitively export shadow parts from a nested shadow tree into a containing light tree."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/exportparts"
				}]
			},
			{
				name: "hidden",
				description: {
					kind: "markdown",
					value: "A Boolean attribute indicates that the element is not yet, or is no longer, _relevant_. For example, it can be used to hide elements of the page that can't be used until the login process has been completed. The browser won't render such elements. This attribute must not be used to hide content that could legitimately be shown."
				},
				valueSet: "v",
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/hidden"
				}]
			},
			{
				name: "id",
				description: {
					kind: "markdown",
					value: "Defines a unique identifier (ID) which must be unique in the whole document. Its purpose is to identify the element when linking (using a fragment identifier), scripting, or styling (with CSS)."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/id"
				}]
			},
			{
				name: "inputmode",
				description: {
					kind: "markdown",
					value: "Provides a hint to browsers as to the type of virtual keyboard configuration to use when editing this element or its contents. Used primarily on [`<input>`](https://developer.mozilla.org/docs/Web/HTML/Element/input \"The HTML <input> element is used to create interactive controls for web-based forms in order to accept data from the user; a wide variety of types of input data and control widgets are available, depending on the device and user agent.\") elements, but is usable on any element while in `[contenteditable](https://developer.mozilla.org/docs/Web/HTML/Global_attributes#attr-contenteditable)` mode."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/inputmode"
				}]
			},
			{
				name: "is",
				description: {
					kind: "markdown",
					value: "Allows you to specify that a standard HTML element should behave like a registered custom built-in element (see [Using custom elements](https://developer.mozilla.org/docs/Web/Web_Components/Using_custom_elements) for more details)."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/is"
				}]
			},
			{
				name: "itemid",
				description: {
					kind: "markdown",
					value: "The unique, global identifier of an item."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/itemid"
				}]
			},
			{
				name: "itemprop",
				description: {
					kind: "markdown",
					value: "Used to add properties to an item. Every HTML element may have an `itemprop` attribute specified, where an `itemprop` consists of a name and value pair."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/itemprop"
				}]
			},
			{
				name: "itemref",
				description: {
					kind: "markdown",
					value: "Properties that are not descendants of an element with the `itemscope` attribute can be associated with the item using an `itemref`. It provides a list of element ids (not `itemid`s) with additional properties elsewhere in the document."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/itemref"
				}]
			},
			{
				name: "itemscope",
				description: {
					kind: "markdown",
					value: "`itemscope` (usually) works along with `[itemtype](https://developer.mozilla.org/docs/Web/HTML/Global_attributes#attr-itemtype)` to specify that the HTML contained in a block is about a particular item. `itemscope` creates the Item and defines the scope of the `itemtype` associated with it. `itemtype` is a valid URL of a vocabulary (such as [schema.org](https://schema.org/)) that describes the item and its properties context."
				},
				valueSet: "v",
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/itemscope"
				}]
			},
			{
				name: "itemtype",
				description: {
					kind: "markdown",
					value: "Specifies the URL of the vocabulary that will be used to define `itemprop`s (item properties) in the data structure. `[itemscope](https://developer.mozilla.org/docs/Web/HTML/Global_attributes#attr-itemscope)` is used to set the scope of where in the data structure the vocabulary set by `itemtype` will be active."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/itemtype"
				}]
			},
			{
				name: "lang",
				description: {
					kind: "markdown",
					value: "Helps define the language of an element: the language that non-editable elements are in, or the language that editable elements should be written in by the user. The attribute contains one “language tag” (made of hyphen-separated “language subtags”) in the format defined in [_Tags for Identifying Languages (BCP47)_](https://www.ietf.org/rfc/bcp/bcp47.txt). [**xml:lang**](#attr-xml:lang) has priority over it."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/lang"
				}]
			},
			{
				name: "part",
				description: {
					kind: "markdown",
					value: "A space-separated list of the part names of the element. Part names allows CSS to select and style specific elements in a shadow tree via the [`::part`](https://developer.mozilla.org/docs/Web/CSS/::part \"The ::part CSS pseudo-element represents any element within a shadow tree that has a matching part attribute.\") pseudo-element."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/part"
				}]
			},
			{
				name: "role",
				valueSet: "roles"
			},
			{
				name: "slot",
				description: {
					kind: "markdown",
					value: "Assigns a slot in a [shadow DOM](https://developer.mozilla.org/docs/Web/Web_Components/Shadow_DOM) shadow tree to an element: An element with a `slot` attribute is assigned to the slot created by the [`<slot>`](https://developer.mozilla.org/docs/Web/HTML/Element/slot \"The HTML <slot> element—part of the Web Components technology suite—is a placeholder inside a web component that you can fill with your own markup, which lets you create separate DOM trees and present them together.\") element whose `[name](https://developer.mozilla.org/docs/Web/HTML/Element/slot#attr-name)` attribute's value matches that `slot` attribute's value."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/slot"
				}]
			},
			{
				name: "spellcheck",
				description: {
					kind: "markdown",
					value: "An enumerated attribute defines whether the element may be checked for spelling errors. It may have the following values:\n\n*   `true`, which indicates that the element should be, if possible, checked for spelling errors;\n*   `false`, which indicates that the element should not be checked for spelling errors."
				},
				valueSet: "b",
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/spellcheck"
				}]
			},
			{
				name: "style",
				description: {
					kind: "markdown",
					value: "Contains [CSS](https://developer.mozilla.org/docs/Web/CSS) styling declarations to be applied to the element. Note that it is recommended for styles to be defined in a separate file or files. This attribute and the [`<style>`](https://developer.mozilla.org/docs/Web/HTML/Element/style \"The HTML <style> element contains style information for a document, or part of a document.\") element have mainly the purpose of allowing for quick styling, for example for testing purposes."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/style"
				}]
			},
			{
				name: "tabindex",
				description: {
					kind: "markdown",
					value: `An integer attribute indicating if the element can take input focus (is _focusable_), if it should participate to sequential keyboard navigation, and if so, at what position. It can take several values:

*   a _negative value_ means that the element should be focusable, but should not be reachable via sequential keyboard navigation;
*   \`0\` means that the element should be focusable and reachable via sequential keyboard navigation, but its relative order is defined by the platform convention;
*   a _positive value_ means that the element should be focusable and reachable via sequential keyboard navigation; the order in which the elements are focused is the increasing value of the [**tabindex**](#attr-tabindex). If several elements share the same tabindex, their relative order follows their relative positions in the document.`
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/tabindex"
				}]
			},
			{
				name: "title",
				description: {
					kind: "markdown",
					value: "Contains a text representing advisory information related to the element it belongs to. Such information can typically, but not necessarily, be presented to the user as a tooltip."
				},
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/title"
				}]
			},
			{
				name: "translate",
				description: {
					kind: "markdown",
					value: "An enumerated attribute that is used to specify whether an element's attribute values and the values of its [`Text`](https://developer.mozilla.org/docs/Web/API/Text \"The Text interface represents the textual content of Element or Attr. If an element has no markup within its content, it has a single child implementing Text that contains the element's text. However, if the element contains markup, it is parsed into information items and Text nodes that form its children.\") node children are to be translated when the page is localized, or whether to leave them unchanged. It can have the following values:\n\n*   empty string and `yes`, which indicates that the element will be translated.\n*   `no`, which indicates that the element will not be translated."
				},
				valueSet: "y",
				references: [{
					name: "MDN Reference",
					url: "https://developer.mozilla.org/docs/Web/HTML/Global_attributes/translate"
				}]
			},
			{
				name: "onabort",
				description: {
					kind: "markdown",
					value: "The loading of a resource has been aborted."
				}
			},
			{
				name: "onblur",
				description: {
					kind: "markdown",
					value: "An element has lost focus (does not bubble)."
				}
			},
			{
				name: "oncanplay",
				description: {
					kind: "markdown",
					value: "The user agent can play the media, but estimates that not enough data has been loaded to play the media up to its end without having to stop for further buffering of content."
				}
			},
			{
				name: "oncanplaythrough",
				description: {
					kind: "markdown",
					value: "The user agent can play the media up to its end without having to stop for further buffering of content."
				}
			},
			{
				name: "onchange",
				description: {
					kind: "markdown",
					value: "The change event is fired for <input>, <select>, and <textarea> elements when a change to the element's value is committed by the user."
				}
			},
			{
				name: "onclick",
				description: {
					kind: "markdown",
					value: "A pointing device button has been pressed and released on an element."
				}
			},
			{
				name: "oncontextmenu",
				description: {
					kind: "markdown",
					value: "The right button of the mouse is clicked (before the context menu is displayed)."
				}
			},
			{
				name: "ondblclick",
				description: {
					kind: "markdown",
					value: "A pointing device button is clicked twice on an element."
				}
			},
			{
				name: "ondrag",
				description: {
					kind: "markdown",
					value: "An element or text selection is being dragged (every 350ms)."
				}
			},
			{
				name: "ondragend",
				description: {
					kind: "markdown",
					value: "A drag operation is being ended (by releasing a mouse button or hitting the escape key)."
				}
			},
			{
				name: "ondragenter",
				description: {
					kind: "markdown",
					value: "A dragged element or text selection enters a valid drop target."
				}
			},
			{
				name: "ondragleave",
				description: {
					kind: "markdown",
					value: "A dragged element or text selection leaves a valid drop target."
				}
			},
			{
				name: "ondragover",
				description: {
					kind: "markdown",
					value: "An element or text selection is being dragged over a valid drop target (every 350ms)."
				}
			},
			{
				name: "ondragstart",
				description: {
					kind: "markdown",
					value: "The user starts dragging an element or text selection."
				}
			},
			{
				name: "ondrop",
				description: {
					kind: "markdown",
					value: "An element is dropped on a valid drop target."
				}
			},
			{
				name: "ondurationchange",
				description: {
					kind: "markdown",
					value: "The duration attribute has been updated."
				}
			},
			{
				name: "onemptied",
				description: {
					kind: "markdown",
					value: "The media has become empty; for example, this event is sent if the media has already been loaded (or partially loaded), and the load() method is called to reload it."
				}
			},
			{
				name: "onended",
				description: {
					kind: "markdown",
					value: "Playback has stopped because the end of the media was reached."
				}
			},
			{
				name: "onerror",
				description: {
					kind: "markdown",
					value: "A resource failed to load."
				}
			},
			{
				name: "onfocus",
				description: {
					kind: "markdown",
					value: "An element has received focus (does not bubble)."
				}
			},
			{ name: "onformchange" },
			{ name: "onforminput" },
			{
				name: "oninput",
				description: {
					kind: "markdown",
					value: "The value of an element changes or the content of an element with the attribute contenteditable is modified."
				}
			},
			{
				name: "oninvalid",
				description: {
					kind: "markdown",
					value: "A submittable element has been checked and doesn't satisfy its constraints."
				}
			},
			{
				name: "onkeydown",
				description: {
					kind: "markdown",
					value: "A key is pressed down."
				}
			},
			{
				name: "onkeypress",
				description: {
					kind: "markdown",
					value: "A key is pressed down and that key normally produces a character value (use input instead)."
				}
			},
			{
				name: "onkeyup",
				description: {
					kind: "markdown",
					value: "A key is released."
				}
			},
			{
				name: "onload",
				description: {
					kind: "markdown",
					value: "A resource and its dependent resources have finished loading."
				}
			},
			{
				name: "onloadeddata",
				description: {
					kind: "markdown",
					value: "The first frame of the media has finished loading."
				}
			},
			{
				name: "onloadedmetadata",
				description: {
					kind: "markdown",
					value: "The metadata has been loaded."
				}
			},
			{
				name: "onloadstart",
				description: {
					kind: "markdown",
					value: "Progress has begun."
				}
			},
			{
				name: "onmousedown",
				description: {
					kind: "markdown",
					value: "A pointing device button (usually a mouse) is pressed on an element."
				}
			},
			{
				name: "onmousemove",
				description: {
					kind: "markdown",
					value: "A pointing device is moved over an element."
				}
			},
			{
				name: "onmouseout",
				description: {
					kind: "markdown",
					value: "A pointing device is moved off the element that has the listener attached or off one of its children."
				}
			},
			{
				name: "onmouseover",
				description: {
					kind: "markdown",
					value: "A pointing device is moved onto the element that has the listener attached or onto one of its children."
				}
			},
			{
				name: "onmouseup",
				description: {
					kind: "markdown",
					value: "A pointing device button is released over an element."
				}
			},
			{ name: "onmousewheel" },
			{
				name: "onmouseenter",
				description: {
					kind: "markdown",
					value: "A pointing device is moved onto the element that has the listener attached."
				}
			},
			{
				name: "onmouseleave",
				description: {
					kind: "markdown",
					value: "A pointing device is moved off the element that has the listener attached."
				}
			},
			{
				name: "onpause",
				description: {
					kind: "markdown",
					value: "Playback has been paused."
				}
			},
			{
				name: "onplay",
				description: {
					kind: "markdown",
					value: "Playback has begun."
				}
			},
			{
				name: "onplaying",
				description: {
					kind: "markdown",
					value: "Playback is ready to start after having been paused or delayed due to lack of data."
				}
			},
			{
				name: "onprogress",
				description: {
					kind: "markdown",
					value: "In progress."
				}
			},
			{
				name: "onratechange",
				description: {
					kind: "markdown",
					value: "The playback rate has changed."
				}
			},
			{
				name: "onreset",
				description: {
					kind: "markdown",
					value: "A form is reset."
				}
			},
			{
				name: "onresize",
				description: {
					kind: "markdown",
					value: "The document view has been resized."
				}
			},
			{
				name: "onreadystatechange",
				description: {
					kind: "markdown",
					value: "The readyState attribute of a document has changed."
				}
			},
			{
				name: "onscroll",
				description: {
					kind: "markdown",
					value: "The document view or an element has been scrolled."
				}
			},
			{
				name: "onseeked",
				description: {
					kind: "markdown",
					value: "A seek operation completed."
				}
			},
			{
				name: "onseeking",
				description: {
					kind: "markdown",
					value: "A seek operation began."
				}
			},
			{
				name: "onselect",
				description: {
					kind: "markdown",
					value: "Some text is being selected."
				}
			},
			{
				name: "onshow",
				description: {
					kind: "markdown",
					value: "A contextmenu event was fired on/bubbled to an element that has a contextmenu attribute"
				}
			},
			{
				name: "onstalled",
				description: {
					kind: "markdown",
					value: "The user agent is trying to fetch media data, but data is unexpectedly not forthcoming."
				}
			},
			{
				name: "onsubmit",
				description: {
					kind: "markdown",
					value: "A form is submitted."
				}
			},
			{
				name: "onsuspend",
				description: {
					kind: "markdown",
					value: "Media data loading has been suspended."
				}
			},
			{
				name: "ontimeupdate",
				description: {
					kind: "markdown",
					value: "The time indicated by the currentTime attribute has been updated."
				}
			},
			{
				name: "onvolumechange",
				description: {
					kind: "markdown",
					value: "The volume has changed."
				}
			},
			{
				name: "onwaiting",
				description: {
					kind: "markdown",
					value: "Playback has stopped because of a temporary lack of data."
				}
			},
			{
				name: "onpointercancel",
				description: {
					kind: "markdown",
					value: "The pointer is unlikely to produce any more events."
				}
			},
			{
				name: "onpointerdown",
				description: {
					kind: "markdown",
					value: "The pointer enters the active buttons state."
				}
			},
			{
				name: "onpointerenter",
				description: {
					kind: "markdown",
					value: "Pointing device is moved inside the hit-testing boundary."
				}
			},
			{
				name: "onpointerleave",
				description: {
					kind: "markdown",
					value: "Pointing device is moved out of the hit-testing boundary."
				}
			},
			{
				name: "onpointerlockchange",
				description: {
					kind: "markdown",
					value: "The pointer was locked or released."
				}
			},
			{
				name: "onpointerlockerror",
				description: {
					kind: "markdown",
					value: "It was impossible to lock the pointer for technical reasons or because the permission was denied."
				}
			},
			{
				name: "onpointermove",
				description: {
					kind: "markdown",
					value: "The pointer changed coordinates."
				}
			},
			{
				name: "onpointerout",
				description: {
					kind: "markdown",
					value: "The pointing device moved out of hit-testing boundary or leaves detectable hover range."
				}
			},
			{
				name: "onpointerover",
				description: {
					kind: "markdown",
					value: "The pointing device is moved into the hit-testing boundary."
				}
			},
			{
				name: "onpointerup",
				description: {
					kind: "markdown",
					value: "The pointer leaves the active buttons state."
				}
			},
			{
				name: "aria-activedescendant",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-activedescendant"
				}],
				description: {
					kind: "markdown",
					value: "Identifies the currently active element when DOM focus is on a [`composite`](https://www.w3.org/TR/wai-aria-1.1/#composite) widget, [`textbox`](https://www.w3.org/TR/wai-aria-1.1/#textbox), [`group`](https://www.w3.org/TR/wai-aria-1.1/#group), or [`application`](https://www.w3.org/TR/wai-aria-1.1/#application)."
				}
			},
			{
				name: "aria-atomic",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-atomic"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether [assistive technologies](https://www.w3.org/TR/wai-aria-1.1/#dfn-assistive-technology) will present all, or only parts of, the changed region based on the change notifications defined by the [`aria-relevant`](https://www.w3.org/TR/wai-aria-1.1/#aria-relevant) attribute."
				}
			},
			{
				name: "aria-autocomplete",
				valueSet: "autocomplete",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-autocomplete"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be presented if they are made."
				}
			},
			{
				name: "aria-busy",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-busy"
				}],
				description: {
					kind: "markdown",
					value: "Indicates an element is being modified and that assistive technologies _MAY_ want to wait until the modifications are complete before exposing them to the user."
				}
			},
			{
				name: "aria-checked",
				valueSet: "tristate",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-checked"
				}],
				description: {
					kind: "markdown",
					value: "Indicates the current \"checked\" [state](https://www.w3.org/TR/wai-aria-1.1/#dfn-state) of checkboxes, radio buttons, and other [widgets](https://www.w3.org/TR/wai-aria-1.1/#dfn-widget). See related [`aria-pressed`](https://www.w3.org/TR/wai-aria-1.1/#aria-pressed) and [`aria-selected`](https://www.w3.org/TR/wai-aria-1.1/#aria-selected)."
				}
			},
			{
				name: "aria-colcount",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-colcount"
				}],
				description: {
					kind: "markdown",
					value: "Defines the total number of columns in a [`table`](https://www.w3.org/TR/wai-aria-1.1/#table), [`grid`](https://www.w3.org/TR/wai-aria-1.1/#grid), or [`treegrid`](https://www.w3.org/TR/wai-aria-1.1/#treegrid). See related [`aria-colindex`](https://www.w3.org/TR/wai-aria-1.1/#aria-colindex)."
				}
			},
			{
				name: "aria-colindex",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-colindex"
				}],
				description: {
					kind: "markdown",
					value: "Defines an [element's](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) column index or position with respect to the total number of columns within a [`table`](https://www.w3.org/TR/wai-aria-1.1/#table), [`grid`](https://www.w3.org/TR/wai-aria-1.1/#grid), or [`treegrid`](https://www.w3.org/TR/wai-aria-1.1/#treegrid). See related [`aria-colcount`](https://www.w3.org/TR/wai-aria-1.1/#aria-colcount) and [`aria-colspan`](https://www.w3.org/TR/wai-aria-1.1/#aria-colspan)."
				}
			},
			{
				name: "aria-colspan",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-colspan"
				}],
				description: {
					kind: "markdown",
					value: "Defines the number of columns spanned by a cell or gridcell within a [`table`](https://www.w3.org/TR/wai-aria-1.1/#table), [`grid`](https://www.w3.org/TR/wai-aria-1.1/#grid), or [`treegrid`](https://www.w3.org/TR/wai-aria-1.1/#treegrid). See related [`aria-colindex`](https://www.w3.org/TR/wai-aria-1.1/#aria-colindex) and [`aria-rowspan`](https://www.w3.org/TR/wai-aria-1.1/#aria-rowspan)."
				}
			},
			{
				name: "aria-controls",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-controls"
				}],
				description: {
					kind: "markdown",
					value: "Identifies the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) (or elements) whose contents or presence are controlled by the current element. See related [`aria-owns`](https://www.w3.org/TR/wai-aria-1.1/#aria-owns)."
				}
			},
			{
				name: "aria-current",
				valueSet: "current",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-current"
				}],
				description: {
					kind: "markdown",
					value: "Indicates the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) that represents the current item within a container or set of related elements."
				}
			},
			{
				name: "aria-describedby",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-describedby"
				}],
				description: {
					kind: "markdown",
					value: "Identifies the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) (or elements) that describes the [object](https://www.w3.org/TR/wai-aria-1.1/#dfn-object). See related [`aria-labelledby`](https://www.w3.org/TR/wai-aria-1.1/#aria-labelledby)."
				}
			},
			{
				name: "aria-disabled",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-disabled"
				}],
				description: {
					kind: "markdown",
					value: "Indicates that the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) is [perceivable](https://www.w3.org/TR/wai-aria-1.1/#dfn-perceivable) but disabled, so it is not editable or otherwise [operable](https://www.w3.org/TR/wai-aria-1.1/#dfn-operable). See related [`aria-hidden`](https://www.w3.org/TR/wai-aria-1.1/#aria-hidden) and [`aria-readonly`](https://www.w3.org/TR/wai-aria-1.1/#aria-readonly)."
				}
			},
			{
				name: "aria-dropeffect",
				valueSet: "dropeffect",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-dropeffect"
				}],
				description: {
					kind: "markdown",
					value: "\\[Deprecated in ARIA 1.1\\] Indicates what functions can be performed when a dragged object is released on the drop target."
				}
			},
			{
				name: "aria-errormessage",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-errormessage"
				}],
				description: {
					kind: "markdown",
					value: "Identifies the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) that provides an error message for the [object](https://www.w3.org/TR/wai-aria-1.1/#dfn-object). See related [`aria-invalid`](https://www.w3.org/TR/wai-aria-1.1/#aria-invalid) and [`aria-describedby`](https://www.w3.org/TR/wai-aria-1.1/#aria-describedby)."
				}
			},
			{
				name: "aria-expanded",
				valueSet: "u",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-expanded"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed."
				}
			},
			{
				name: "aria-flowto",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-flowto"
				}],
				description: {
					kind: "markdown",
					value: "Identifies the next [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) (or elements) in an alternate reading order of content which, at the user's discretion, allows assistive technology to override the general default of reading in document source order."
				}
			},
			{
				name: "aria-grabbed",
				valueSet: "u",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-grabbed"
				}],
				description: {
					kind: "markdown",
					value: `\\[Deprecated in ARIA 1.1\\] Indicates an element's "grabbed" [state](https://www.w3.org/TR/wai-aria-1.1/#dfn-state) in a drag-and-drop operation.`
				}
			},
			{
				name: "aria-haspopup",
				valueSet: "haspopup",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-haspopup"
				}],
				description: {
					kind: "markdown",
					value: "Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element)."
				}
			},
			{
				name: "aria-hidden",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-hidden"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) is exposed to an accessibility API. See related [`aria-disabled`](https://www.w3.org/TR/wai-aria-1.1/#aria-disabled)."
				}
			},
			{
				name: "aria-invalid",
				valueSet: "invalid",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-invalid"
				}],
				description: {
					kind: "markdown",
					value: "Indicates the entered value does not conform to the format expected by the application. See related [`aria-errormessage`](https://www.w3.org/TR/wai-aria-1.1/#aria-errormessage)."
				}
			},
			{
				name: "aria-label",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-label"
				}],
				description: {
					kind: "markdown",
					value: "Defines a string value that labels the current element. See related [`aria-labelledby`](https://www.w3.org/TR/wai-aria-1.1/#aria-labelledby)."
				}
			},
			{
				name: "aria-labelledby",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-labelledby"
				}],
				description: {
					kind: "markdown",
					value: "Identifies the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) (or elements) that labels the current element. See related [`aria-describedby`](https://www.w3.org/TR/wai-aria-1.1/#aria-describedby)."
				}
			},
			{
				name: "aria-level",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-level"
				}],
				description: {
					kind: "markdown",
					value: "Defines the hierarchical level of an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) within a structure."
				}
			},
			{
				name: "aria-live",
				valueSet: "live",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-live"
				}],
				description: {
					kind: "markdown",
					value: "Indicates that an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) will be updated, and describes the types of updates the [user agents](https://www.w3.org/TR/wai-aria-1.1/#dfn-user-agent), [assistive technologies](https://www.w3.org/TR/wai-aria-1.1/#dfn-assistive-technology), and user can expect from the [live region](https://www.w3.org/TR/wai-aria-1.1/#dfn-live-region)."
				}
			},
			{
				name: "aria-modal",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-modal"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) is modal when displayed."
				}
			},
			{
				name: "aria-multiline",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-multiline"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether a text box accepts multiple lines of input or only a single line."
				}
			},
			{
				name: "aria-multiselectable",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-multiselectable"
				}],
				description: {
					kind: "markdown",
					value: "Indicates that the user may select more than one item from the current selectable descendants."
				}
			},
			{
				name: "aria-orientation",
				valueSet: "orientation",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-orientation"
				}],
				description: {
					kind: "markdown",
					value: "Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous."
				}
			},
			{
				name: "aria-owns",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-owns"
				}],
				description: {
					kind: "markdown",
					value: "Identifies an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) (or elements) in order to define a visual, functional, or contextual parent/child [relationship](https://www.w3.org/TR/wai-aria-1.1/#dfn-relationship) between DOM elements where the DOM hierarchy cannot be used to represent the relationship. See related [`aria-controls`](https://www.w3.org/TR/wai-aria-1.1/#aria-controls)."
				}
			},
			{
				name: "aria-placeholder",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-placeholder"
				}],
				description: {
					kind: "markdown",
					value: "Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value. A hint could be a sample value or a brief description of the expected format."
				}
			},
			{
				name: "aria-posinset",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-posinset"
				}],
				description: {
					kind: "markdown",
					value: "Defines an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element)'s number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. See related [`aria-setsize`](https://www.w3.org/TR/wai-aria-1.1/#aria-setsize)."
				}
			},
			{
				name: "aria-pressed",
				valueSet: "tristate",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-pressed"
				}],
				description: {
					kind: "markdown",
					value: "Indicates the current \"pressed\" [state](https://www.w3.org/TR/wai-aria-1.1/#dfn-state) of toggle buttons. See related [`aria-checked`](https://www.w3.org/TR/wai-aria-1.1/#aria-checked) and [`aria-selected`](https://www.w3.org/TR/wai-aria-1.1/#aria-selected)."
				}
			},
			{
				name: "aria-readonly",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-readonly"
				}],
				description: {
					kind: "markdown",
					value: "Indicates that the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) is not editable, but is otherwise [operable](https://www.w3.org/TR/wai-aria-1.1/#dfn-operable). See related [`aria-disabled`](https://www.w3.org/TR/wai-aria-1.1/#aria-disabled)."
				}
			},
			{
				name: "aria-relevant",
				valueSet: "relevant",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-relevant"
				}],
				description: {
					kind: "markdown",
					value: "Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified. See related [`aria-atomic`](https://www.w3.org/TR/wai-aria-1.1/#aria-atomic)."
				}
			},
			{
				name: "aria-required",
				valueSet: "b",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-required"
				}],
				description: {
					kind: "markdown",
					value: "Indicates that user input is required on the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) before a form may be submitted."
				}
			},
			{
				name: "aria-roledescription",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-roledescription"
				}],
				description: {
					kind: "markdown",
					value: "Defines a human-readable, author-localized description for the [role](https://www.w3.org/TR/wai-aria-1.1/#dfn-role) of an [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element)."
				}
			},
			{
				name: "aria-rowcount",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-rowcount"
				}],
				description: {
					kind: "markdown",
					value: "Defines the total number of rows in a [`table`](https://www.w3.org/TR/wai-aria-1.1/#table), [`grid`](https://www.w3.org/TR/wai-aria-1.1/#grid), or [`treegrid`](https://www.w3.org/TR/wai-aria-1.1/#treegrid). See related [`aria-rowindex`](https://www.w3.org/TR/wai-aria-1.1/#aria-rowindex)."
				}
			},
			{
				name: "aria-rowindex",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-rowindex"
				}],
				description: {
					kind: "markdown",
					value: "Defines an [element's](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) row index or position with respect to the total number of rows within a [`table`](https://www.w3.org/TR/wai-aria-1.1/#table), [`grid`](https://www.w3.org/TR/wai-aria-1.1/#grid), or [`treegrid`](https://www.w3.org/TR/wai-aria-1.1/#treegrid). See related [`aria-rowcount`](https://www.w3.org/TR/wai-aria-1.1/#aria-rowcount) and [`aria-rowspan`](https://www.w3.org/TR/wai-aria-1.1/#aria-rowspan)."
				}
			},
			{
				name: "aria-rowspan",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-rowspan"
				}],
				description: {
					kind: "markdown",
					value: "Defines the number of rows spanned by a cell or gridcell within a [`table`](https://www.w3.org/TR/wai-aria-1.1/#table), [`grid`](https://www.w3.org/TR/wai-aria-1.1/#grid), or [`treegrid`](https://www.w3.org/TR/wai-aria-1.1/#treegrid). See related [`aria-rowindex`](https://www.w3.org/TR/wai-aria-1.1/#aria-rowindex) and [`aria-colspan`](https://www.w3.org/TR/wai-aria-1.1/#aria-colspan)."
				}
			},
			{
				name: "aria-selected",
				valueSet: "u",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-selected"
				}],
				description: {
					kind: "markdown",
					value: "Indicates the current \"selected\" [state](https://www.w3.org/TR/wai-aria-1.1/#dfn-state) of various [widgets](https://www.w3.org/TR/wai-aria-1.1/#dfn-widget). See related [`aria-checked`](https://www.w3.org/TR/wai-aria-1.1/#aria-checked) and [`aria-pressed`](https://www.w3.org/TR/wai-aria-1.1/#aria-pressed)."
				}
			},
			{
				name: "aria-setsize",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-setsize"
				}],
				description: {
					kind: "markdown",
					value: "Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM. See related [`aria-posinset`](https://www.w3.org/TR/wai-aria-1.1/#aria-posinset)."
				}
			},
			{
				name: "aria-sort",
				valueSet: "sort",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-sort"
				}],
				description: {
					kind: "markdown",
					value: "Indicates if items in a table or grid are sorted in ascending or descending order."
				}
			},
			{
				name: "aria-valuemax",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-valuemax"
				}],
				description: {
					kind: "markdown",
					value: "Defines the maximum allowed value for a range [widget](https://www.w3.org/TR/wai-aria-1.1/#dfn-widget)."
				}
			},
			{
				name: "aria-valuemin",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-valuemin"
				}],
				description: {
					kind: "markdown",
					value: "Defines the minimum allowed value for a range [widget](https://www.w3.org/TR/wai-aria-1.1/#dfn-widget)."
				}
			},
			{
				name: "aria-valuenow",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-valuenow"
				}],
				description: {
					kind: "markdown",
					value: "Defines the current value for a range [widget](https://www.w3.org/TR/wai-aria-1.1/#dfn-widget). See related [`aria-valuetext`](https://www.w3.org/TR/wai-aria-1.1/#aria-valuetext)."
				}
			},
			{
				name: "aria-valuetext",
				references: [{
					name: "WAI-ARIA Reference",
					url: "https://www.w3.org/TR/wai-aria-1.1/#aria-valuetext"
				}],
				description: {
					kind: "markdown",
					value: "Defines the human readable text alternative of [`aria-valuenow`](https://www.w3.org/TR/wai-aria-1.1/#aria-valuenow) for a range [widget](https://www.w3.org/TR/wai-aria-1.1/#dfn-widget)."
				}
			},
			{
				name: "aria-details",
				description: {
					kind: "markdown",
					value: "Identifies the [element](https://www.w3.org/TR/wai-aria-1.1/#dfn-element) that provides a detailed, extended description for the [object](https://www.w3.org/TR/wai-aria-1.1/#dfn-object). See related [`aria-describedby`](https://www.w3.org/TR/wai-aria-1.1/#aria-describedby)."
				}
			},
			{
				name: "aria-keyshortcuts",
				description: {
					kind: "markdown",
					value: "Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element."
				}
			}
		],
		valueSets: [
			{
				name: "b",
				values: [{ name: "true" }, { name: "false" }]
			},
			{
				name: "u",
				values: [
					{ name: "true" },
					{ name: "false" },
					{ name: "undefined" }
				]
			},
			{
				name: "o",
				values: [{ name: "on" }, { name: "off" }]
			},
			{
				name: "y",
				values: [{ name: "yes" }, { name: "no" }]
			},
			{
				name: "w",
				values: [{ name: "soft" }, { name: "hard" }]
			},
			{
				name: "d",
				values: [
					{ name: "ltr" },
					{ name: "rtl" },
					{ name: "auto" }
				]
			},
			{
				name: "m",
				values: [
					{
						name: "get",
						description: {
							kind: "markdown",
							value: "Corresponds to the HTTP [GET method](https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html#sec9.3); form data are appended to the `action` attribute URI with a '?' as separator, and the resulting URI is sent to the server. Use this method when the form has no side-effects and contains only ASCII characters."
						}
					},
					{
						name: "post",
						description: {
							kind: "markdown",
							value: "Corresponds to the HTTP [POST method](https://www.w3.org/Protocols/rfc2616/rfc2616-sec9.html#sec9.5); form data are included in the body of the form and sent to the server."
						}
					},
					{
						name: "dialog",
						description: {
							kind: "markdown",
							value: "Use when the form is inside a [`<dialog>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog) element to close the dialog when submitted."
						}
					}
				]
			},
			{
				name: "fm",
				values: [{ name: "get" }, { name: "post" }]
			},
			{
				name: "s",
				values: [
					{ name: "row" },
					{ name: "col" },
					{ name: "rowgroup" },
					{ name: "colgroup" }
				]
			},
			{
				name: "t",
				values: [
					{ name: "hidden" },
					{ name: "text" },
					{ name: "search" },
					{ name: "tel" },
					{ name: "url" },
					{ name: "email" },
					{ name: "password" },
					{ name: "datetime" },
					{ name: "date" },
					{ name: "month" },
					{ name: "week" },
					{ name: "time" },
					{ name: "datetime-local" },
					{ name: "number" },
					{ name: "range" },
					{ name: "color" },
					{ name: "checkbox" },
					{ name: "radio" },
					{ name: "file" },
					{ name: "submit" },
					{ name: "image" },
					{ name: "reset" },
					{ name: "button" }
				]
			},
			{
				name: "im",
				values: [
					{ name: "verbatim" },
					{ name: "latin" },
					{ name: "latin-name" },
					{ name: "latin-prose" },
					{ name: "full-width-latin" },
					{ name: "kana" },
					{ name: "kana-name" },
					{ name: "katakana" },
					{ name: "numeric" },
					{ name: "tel" },
					{ name: "email" },
					{ name: "url" }
				]
			},
			{
				name: "bt",
				values: [
					{ name: "button" },
					{ name: "submit" },
					{ name: "reset" },
					{ name: "menu" }
				]
			},
			{
				name: "lt",
				values: [
					{ name: "1" },
					{ name: "a" },
					{ name: "A" },
					{ name: "i" },
					{ name: "I" }
				]
			},
			{
				name: "mt",
				values: [{ name: "context" }, { name: "toolbar" }]
			},
			{
				name: "mit",
				values: [
					{ name: "command" },
					{ name: "checkbox" },
					{ name: "radio" }
				]
			},
			{
				name: "et",
				values: [
					{ name: "application/x-www-form-urlencoded" },
					{ name: "multipart/form-data" },
					{ name: "text/plain" }
				]
			},
			{
				name: "tk",
				values: [
					{ name: "subtitles" },
					{ name: "captions" },
					{ name: "descriptions" },
					{ name: "chapters" },
					{ name: "metadata" }
				]
			},
			{
				name: "pl",
				values: [
					{ name: "none" },
					{ name: "metadata" },
					{ name: "auto" }
				]
			},
			{
				name: "sh",
				values: [
					{ name: "circle" },
					{ name: "default" },
					{ name: "poly" },
					{ name: "rect" }
				]
			},
			{
				name: "xo",
				values: [{ name: "anonymous" }, { name: "use-credentials" }]
			},
			{
				name: "target",
				values: [
					{ name: "_self" },
					{ name: "_blank" },
					{ name: "_parent" },
					{ name: "_top" }
				]
			},
			{
				name: "sb",
				values: [
					{ name: "allow-forms" },
					{ name: "allow-modals" },
					{ name: "allow-pointer-lock" },
					{ name: "allow-popups" },
					{ name: "allow-popups-to-escape-sandbox" },
					{ name: "allow-same-origin" },
					{ name: "allow-scripts" },
					{ name: "allow-top-navigation" }
				]
			},
			{
				name: "tristate",
				values: [
					{ name: "true" },
					{ name: "false" },
					{ name: "mixed" },
					{ name: "undefined" }
				]
			},
			{
				name: "inputautocomplete",
				values: [
					{ name: "additional-name" },
					{ name: "address-level1" },
					{ name: "address-level2" },
					{ name: "address-level3" },
					{ name: "address-level4" },
					{ name: "address-line1" },
					{ name: "address-line2" },
					{ name: "address-line3" },
					{ name: "bday" },
					{ name: "bday-year" },
					{ name: "bday-day" },
					{ name: "bday-month" },
					{ name: "billing" },
					{ name: "cc-additional-name" },
					{ name: "cc-csc" },
					{ name: "cc-exp" },
					{ name: "cc-exp-month" },
					{ name: "cc-exp-year" },
					{ name: "cc-family-name" },
					{ name: "cc-given-name" },
					{ name: "cc-name" },
					{ name: "cc-number" },
					{ name: "cc-type" },
					{ name: "country" },
					{ name: "country-name" },
					{ name: "current-password" },
					{ name: "email" },
					{ name: "family-name" },
					{ name: "fax" },
					{ name: "given-name" },
					{ name: "home" },
					{ name: "honorific-prefix" },
					{ name: "honorific-suffix" },
					{ name: "impp" },
					{ name: "language" },
					{ name: "mobile" },
					{ name: "name" },
					{ name: "new-password" },
					{ name: "nickname" },
					{ name: "off" },
					{ name: "on" },
					{ name: "organization" },
					{ name: "organization-title" },
					{ name: "pager" },
					{ name: "photo" },
					{ name: "postal-code" },
					{ name: "sex" },
					{ name: "shipping" },
					{ name: "street-address" },
					{ name: "tel-area-code" },
					{ name: "tel" },
					{ name: "tel-country-code" },
					{ name: "tel-extension" },
					{ name: "tel-local" },
					{ name: "tel-local-prefix" },
					{ name: "tel-local-suffix" },
					{ name: "tel-national" },
					{ name: "transaction-amount" },
					{ name: "transaction-currency" },
					{ name: "url" },
					{ name: "username" },
					{ name: "work" }
				]
			},
			{
				name: "autocomplete",
				values: [
					{ name: "inline" },
					{ name: "list" },
					{ name: "both" },
					{ name: "none" }
				]
			},
			{
				name: "current",
				values: [
					{ name: "page" },
					{ name: "step" },
					{ name: "location" },
					{ name: "date" },
					{ name: "time" },
					{ name: "true" },
					{ name: "false" }
				]
			},
			{
				name: "dropeffect",
				values: [
					{ name: "copy" },
					{ name: "move" },
					{ name: "link" },
					{ name: "execute" },
					{ name: "popup" },
					{ name: "none" }
				]
			},
			{
				name: "invalid",
				values: [
					{ name: "grammar" },
					{ name: "false" },
					{ name: "spelling" },
					{ name: "true" }
				]
			},
			{
				name: "live",
				values: [
					{ name: "off" },
					{ name: "polite" },
					{ name: "assertive" }
				]
			},
			{
				name: "orientation",
				values: [
					{ name: "vertical" },
					{ name: "horizontal" },
					{ name: "undefined" }
				]
			},
			{
				name: "relevant",
				values: [
					{ name: "additions" },
					{ name: "removals" },
					{ name: "text" },
					{ name: "all" },
					{ name: "additions text" }
				]
			},
			{
				name: "sort",
				values: [
					{ name: "ascending" },
					{ name: "descending" },
					{ name: "none" },
					{ name: "other" }
				]
			},
			{
				name: "roles",
				values: [
					{ name: "alert" },
					{ name: "alertdialog" },
					{ name: "button" },
					{ name: "checkbox" },
					{ name: "dialog" },
					{ name: "gridcell" },
					{ name: "link" },
					{ name: "log" },
					{ name: "marquee" },
					{ name: "menuitem" },
					{ name: "menuitemcheckbox" },
					{ name: "menuitemradio" },
					{ name: "option" },
					{ name: "progressbar" },
					{ name: "radio" },
					{ name: "scrollbar" },
					{ name: "searchbox" },
					{ name: "slider" },
					{ name: "spinbutton" },
					{ name: "status" },
					{ name: "switch" },
					{ name: "tab" },
					{ name: "tabpanel" },
					{ name: "textbox" },
					{ name: "timer" },
					{ name: "tooltip" },
					{ name: "treeitem" },
					{ name: "combobox" },
					{ name: "grid" },
					{ name: "listbox" },
					{ name: "menu" },
					{ name: "menubar" },
					{ name: "radiogroup" },
					{ name: "tablist" },
					{ name: "tree" },
					{ name: "treegrid" },
					{ name: "application" },
					{ name: "article" },
					{ name: "cell" },
					{ name: "columnheader" },
					{ name: "definition" },
					{ name: "directory" },
					{ name: "document" },
					{ name: "feed" },
					{ name: "figure" },
					{ name: "group" },
					{ name: "heading" },
					{ name: "img" },
					{ name: "list" },
					{ name: "listitem" },
					{ name: "math" },
					{ name: "none" },
					{ name: "note" },
					{ name: "presentation" },
					{ name: "region" },
					{ name: "row" },
					{ name: "rowgroup" },
					{ name: "rowheader" },
					{ name: "separator" },
					{ name: "table" },
					{ name: "term" },
					{ name: "text" },
					{ name: "toolbar" },
					{ name: "banner" },
					{ name: "complementary" },
					{ name: "contentinfo" },
					{ name: "form" },
					{ name: "main" },
					{ name: "navigation" },
					{ name: "region" },
					{ name: "search" },
					{ name: "doc-abstract" },
					{ name: "doc-acknowledgments" },
					{ name: "doc-afterword" },
					{ name: "doc-appendix" },
					{ name: "doc-backlink" },
					{ name: "doc-biblioentry" },
					{ name: "doc-bibliography" },
					{ name: "doc-biblioref" },
					{ name: "doc-chapter" },
					{ name: "doc-colophon" },
					{ name: "doc-conclusion" },
					{ name: "doc-cover" },
					{ name: "doc-credit" },
					{ name: "doc-credits" },
					{ name: "doc-dedication" },
					{ name: "doc-endnote" },
					{ name: "doc-endnotes" },
					{ name: "doc-epigraph" },
					{ name: "doc-epilogue" },
					{ name: "doc-errata" },
					{ name: "doc-example" },
					{ name: "doc-footnote" },
					{ name: "doc-foreword" },
					{ name: "doc-glossary" },
					{ name: "doc-glossref" },
					{ name: "doc-index" },
					{ name: "doc-introduction" },
					{ name: "doc-noteref" },
					{ name: "doc-notice" },
					{ name: "doc-pagebreak" },
					{ name: "doc-pagelist" },
					{ name: "doc-part" },
					{ name: "doc-preface" },
					{ name: "doc-prologue" },
					{ name: "doc-pullquote" },
					{ name: "doc-qna" },
					{ name: "doc-subtitle" },
					{ name: "doc-tip" },
					{ name: "doc-toc" }
				]
			},
			{
				name: "metanames",
				values: [
					{ name: "application-name" },
					{ name: "author" },
					{ name: "description" },
					{ name: "format-detection" },
					{ name: "generator" },
					{ name: "keywords" },
					{ name: "publisher" },
					{ name: "referrer" },
					{ name: "robots" },
					{ name: "theme-color" },
					{ name: "viewport" }
				]
			},
			{
				name: "haspopup",
				values: [
					{
						name: "false",
						description: {
							kind: "markdown",
							value: "(default) Indicates the element does not have a popup."
						}
					},
					{
						name: "true",
						description: {
							kind: "markdown",
							value: "Indicates the popup is a menu."
						}
					},
					{
						name: "menu",
						description: {
							kind: "markdown",
							value: "Indicates the popup is a menu."
						}
					},
					{
						name: "listbox",
						description: {
							kind: "markdown",
							value: "Indicates the popup is a listbox."
						}
					},
					{
						name: "tree",
						description: {
							kind: "markdown",
							value: "Indicates the popup is a tree."
						}
					},
					{
						name: "grid",
						description: {
							kind: "markdown",
							value: "Indicates the popup is a grid."
						}
					},
					{
						name: "dialog",
						description: {
							kind: "markdown",
							value: "Indicates the popup is a dialog."
						}
					}
				]
			},
			{
				name: "decoding",
				values: [
					{ name: "sync" },
					{ name: "async" },
					{ name: "auto" }
				]
			},
			{
				name: "loading",
				values: [{
					name: "eager",
					description: {
						kind: "markdown",
						value: "Loads the image immediately, regardless of whether or not the image is currently within the visible viewport (this is the default value)."
					}
				}, {
					name: "lazy",
					description: {
						kind: "markdown",
						value: "Defers loading the image until it reaches a calculated distance from the viewport, as defined by the browser. The intent is to avoid the network and storage bandwidth needed to handle the image until it's reasonably certain that it will be needed. This generally improves the performance of the content in most typical use cases."
					}
				}]
			},
			{
				name: "referrerpolicy",
				values: [
					{ name: "no-referrer" },
					{ name: "no-referrer-when-downgrade" },
					{ name: "origin" },
					{ name: "origin-when-cross-origin" },
					{ name: "same-origin" },
					{ name: "strict-origin" },
					{ name: "strict-origin-when-cross-origin" },
					{ name: "unsafe-url" }
				]
			}
		]
	};
	var l1 = class {
		constructor(e) {
			this.dataProviders = [], this.setDataProviders(e.useDefaultDataProvider !== !1, e.customDataProviders || []);
		}
		setDataProviders(e, t) {
			this.dataProviders = [], e && this.dataProviders.push(new Ml("html5", o1)), this.dataProviders.push(...t);
		}
		getDataProviders() {
			return this.dataProviders;
		}
		isVoidElement(e, t) {
			return !!e && gm(t, e.toLowerCase(), (n, i) => n.localeCompare(i)) >= 0;
		}
		getVoidElements(e) {
			const t = Array.isArray(e) ? e : this.getDataProviders().filter((i) => i.isApplicable(e)), n = [];
			return t.forEach((i) => {
				i.provideTags().filter((r) => r.void).forEach((r) => n.push(r.name));
			}), n.sort();
		}
		isPathAttribute(e, t) {
			if (t === "src" || t === "href") return !0;
			const n = c1[e];
			return n ? typeof n == "string" ? n === t : n.indexOf(t) !== -1 : !1;
		}
	};
	const c1 = {
		a: "href",
		area: "href",
		body: "background",
		blockquote: "cite",
		del: "cite",
		form: "action",
		frame: ["src", "longdesc"],
		img: ["src", "longdesc"],
		ins: "cite",
		link: "href",
		object: "data",
		q: "cite",
		script: "src",
		audio: "src",
		button: "formaction",
		command: "icon",
		embed: "src",
		html: "manifest",
		input: ["src", "formaction"],
		source: "src",
		track: "src",
		video: ["src", "poster"]
	}, h1 = {};
	function u1(e = h1) {
		const t = new l1(e), n = new Um(e, t), i = new Im(e, t), r = new bm(t), s = new a1(r), a = new s1(t), o = new Zm(t);
		return {
			setDataProviders: t.setDataProviders.bind(t),
			createScanner: ye,
			parseHTMLDocument: r.parseDocument.bind(r),
			doComplete: i.doComplete.bind(i),
			doComplete2: i.doComplete2.bind(i),
			setCompletionParticipants: i.setCompletionParticipants.bind(i),
			doHover: n.doHover.bind(n),
			format: Fm,
			findDocumentHighlights: Km,
			findDocumentLinks: o.findDocumentLinks.bind(o),
			findDocumentSymbols: e1,
			findDocumentSymbols2: Ol,
			getFoldingRanges: a.getFoldingRanges.bind(a),
			getSelectionRanges: s.getSelectionRanges.bind(s),
			doQuoteComplete: i.doQuoteComplete.bind(i),
			doTagComplete: i.doTagComplete.bind(i),
			doRename: n1,
			findMatchingTagPosition: r1,
			findOnTypeRenameRanges: Bl,
			findLinkedEditingRanges: Bl
		};
	}
	function d1(e, t) {
		return new Ml(e, t);
	}
	var m1 = class {
		constructor(e, t) {
			this._ctx = e, this._languageSettings = t.languageSettings, this._languageId = t.languageId;
			const n = this._languageSettings.data, i = n?.useDefaultDataProvider, r = [];
			if (n?.dataProviders) for (const s in n.dataProviders) r.push(d1(s, n.dataProviders[s]));
			this._languageService = u1({
				useDefaultDataProvider: i,
				customDataProviders: r
			});
		}
		async doComplete(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return null;
			let i = this._languageService.parseHTMLDocument(n);
			return Promise.resolve(this._languageService.doComplete(n, t, i, this._languageSettings && this._languageSettings.suggest));
		}
		async format(e, t, n) {
			let i = this._getTextDocument(e);
			if (!i) return [];
			let r = {
				...this._languageSettings.format,
				...n
			}, s = this._languageService.format(i, t, r);
			return Promise.resolve(s);
		}
		async doHover(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return null;
			let i = this._languageService.parseHTMLDocument(n), r = this._languageService.doHover(n, t, i);
			return Promise.resolve(r);
		}
		async findDocumentHighlights(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return [];
			let i = this._languageService.parseHTMLDocument(n), r = this._languageService.findDocumentHighlights(n, t, i);
			return Promise.resolve(r);
		}
		async findDocumentLinks(e) {
			let t = this._getTextDocument(e);
			if (!t) return [];
			let n = this._languageService.findDocumentLinks(t, null);
			return Promise.resolve(n);
		}
		async findDocumentSymbols(e) {
			let t = this._getTextDocument(e);
			if (!t) return [];
			let n = this._languageService.parseHTMLDocument(t), i = this._languageService.findDocumentSymbols(t, n);
			return Promise.resolve(i);
		}
		async getFoldingRanges(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return [];
			let i = this._languageService.getFoldingRanges(n, t);
			return Promise.resolve(i);
		}
		async getSelectionRanges(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return [];
			let i = this._languageService.getSelectionRanges(n, t);
			return Promise.resolve(i);
		}
		async doRename(e, t, n) {
			let i = this._getTextDocument(e);
			if (!i) return null;
			let r = this._languageService.parseHTMLDocument(i), s = this._languageService.doRename(i, t, n, r);
			return Promise.resolve(s);
		}
		_getTextDocument(e) {
			let t = this._ctx.getMirrorModels();
			for (let n of t) if (n.uri.toString() === e) return hr.create(e, this._languageId, n.version, n.getValue());
			return null;
		}
	};
	self.onmessage = () => {
		tm((e, t) => new m1(e, t));
	};
})();

//# sourceMappingURL=html.worker-DCxrGgOg.js.map