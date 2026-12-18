(function() {
	var Wl = class {
		constructor() {
			this.listeners = [], this.unexpectedErrorHandler = function(e) {
				setTimeout(() => {
					throw e.stack ? wr.isErrorNoTelemetry(e) ? new wr(e.message + `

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
	const zl = new Wl();
	function Lt(e) {
		Gl(e) || zl.onUnexpectedError(e);
	}
	function yr(e) {
		if (e instanceof Error) {
			const { name: t, message: n, cause: r } = e;
			return {
				$isError: !0,
				name: t,
				message: n,
				stack: e.stacktrace || e.stack,
				noTelemetry: wr.isErrorNoTelemetry(e),
				cause: r ? yr(r) : void 0,
				code: e.code
			};
		}
		return e;
	}
	const Hl = "Canceled";
	function Gl(e) {
		return e instanceof nn ? !0 : e instanceof Error && e.name === "Canceled" && e.message === "Canceled";
	}
	var nn = class extends Error {
		constructor() {
			super(Hl), this.name = this.message;
		}
	}, wr = class Bi extends Error {
		constructor(t) {
			super(t), this.name = "CodeExpectedError";
		}
		static fromError(t) {
			if (t instanceof Bi) return t;
			const n = new Bi();
			return n.message = t.message, n.stack = t.stack, n;
		}
		static isErrorNoTelemetry(t) {
			return t.name === "CodeExpectedError";
		}
	}, ue = class Al extends Error {
		constructor(t) {
			super(t || "An unexpected bug occurred."), Object.setPrototypeOf(this, Al.prototype);
		}
	};
	function Jl(e, t = "Unreachable") {
		throw new Error(t);
	}
	function Xl(e, t = "unexpected state") {
		if (!e) throw typeof t == "string" ? new ue(`Assertion Failed: ${t}`) : t;
	}
	function rn(e) {
		e() || (e(), Lt(new ue("Assertion Failed")));
	}
	function Lr(e, t) {
		let n = 0;
		for (; n < e.length - 1;) {
			if (!t(e[n], e[n + 1])) return !1;
			n++;
		}
		return !0;
	}
	function Ql(e) {
		return typeof e == "string";
	}
	function Zl(e) {
		return !!e && typeof e[Symbol.iterator] == "function";
	}
	var Pn;
	(function(e) {
		function t(N) {
			return !!N && typeof N == "object" && typeof N[Symbol.iterator] == "function";
		}
		e.is = t;
		const n = Object.freeze([]);
		function r() {
			return n;
		}
		e.empty = r;
		function* i(N) {
			yield N;
		}
		e.single = i;
		function s(N) {
			return t(N) ? N : i(N);
		}
		e.wrap = s;
		function a(N) {
			return N ?? n;
		}
		e.from = a;
		function* o(N) {
			for (let A = N.length - 1; A >= 0; A--) yield N[A];
		}
		e.reverse = o;
		function l(N) {
			return !N || N[Symbol.iterator]().next().done === !0;
		}
		e.isEmpty = l;
		function u(N) {
			return N[Symbol.iterator]().next().value;
		}
		e.first = u;
		function f(N, A) {
			let P = 0;
			for (const V of N) if (A(V, P++)) return !0;
			return !1;
		}
		e.some = f;
		function h(N, A) {
			let P = 0;
			for (const V of N) if (!A(V, P++)) return !1;
			return !0;
		}
		e.every = h;
		function g(N, A) {
			for (const P of N) if (A(P)) return P;
		}
		e.find = g;
		function* m(N, A) {
			for (const P of N) A(P) && (yield P);
		}
		e.filter = m;
		function* d(N, A) {
			let P = 0;
			for (const V of N) yield A(V, P++);
		}
		e.map = d;
		function* p(N, A) {
			let P = 0;
			for (const V of N) yield* A(V, P++);
		}
		e.flatMap = p;
		function* v(...N) {
			for (const A of N) Zl(A) ? yield* A : yield A;
		}
		e.concat = v;
		function w(N, A, P) {
			let V = P;
			for (const k of N) V = A(V, k);
			return V;
		}
		e.reduce = w;
		function L(N) {
			let A = 0;
			for (const P of N) A++;
			return A;
		}
		e.length = L;
		function* b(N, A, P = N.length) {
			for (A < -N.length && (A = 0), A < 0 && (A += N.length), P < 0 ? P += N.length : P > N.length && (P = N.length); A < P; A++) yield N[A];
		}
		e.slice = b;
		function S(N, A = Number.POSITIVE_INFINITY) {
			const P = [];
			if (A === 0) return [P, N];
			const V = N[Symbol.iterator]();
			for (let k = 0; k < A; k++) {
				const E = V.next();
				if (E.done) return [P, e.empty()];
				P.push(E.value);
			}
			return [P, { [Symbol.iterator]() {
				return V;
			} }];
		}
		e.consume = S;
		async function y(N) {
			const A = [];
			for await (const P of N) A.push(P);
			return A;
		}
		e.asyncToArray = y;
		async function _(N) {
			let A = [];
			for await (const P of N) A = A.concat(P);
			return A;
		}
		e.asyncToArrayFlat = _;
	})(Pn || (Pn = {}));
	function Yi(e) {
		if (Pn.is(e)) {
			const t = [];
			for (const n of e) if (n) try {
				n.dispose();
			} catch (r) {
				t.push(r);
			}
			if (t.length === 1) throw t[0];
			if (t.length > 1) throw new AggregateError(t, "Encountered errors while disposing of store");
			return Array.isArray(e) ? [] : e;
		} else if (e) return e.dispose(), e;
	}
	function Yl(...e) {
		return Nt(() => Yi(e));
	}
	var Kl = class {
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
	function Nt(e) {
		return new Kl(e);
	}
	var In = class Rl {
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
				Yi(this._toDispose);
			} finally {
				this._toDispose.clear();
			}
		}
		add(t) {
			if (!t || t === St.None) return t;
			if (t === this) throw new Error("Cannot register a disposable on itself!");
			return this._isDisposed ? Rl.DISABLE_DISPOSED_WARNING || console.warn((/* @__PURE__ */ new Error("Trying to add a disposable to a DisposableStore that has already been disposed of. The added object will be leaked!")).stack) : this._toDispose.add(t), t;
		}
		delete(t) {
			if (t) {
				if (t === this) throw new Error("Cannot dispose a disposable on itself!");
				this._toDispose.delete(t), t.dispose();
			}
		}
	}, St = class {
		static {
			this.None = Object.freeze({ dispose() {} });
		}
		constructor() {
			this._store = new In(), this._store;
		}
		dispose() {
			this._store.dispose();
		}
		_register(e) {
			if (e === this) throw new Error("Cannot register a disposable on itself!");
			return this._store.add(e);
		}
	}, K = class lr {
		static {
			this.Undefined = new lr(void 0);
		}
		constructor(t) {
			this.element = t, this.next = lr.Undefined, this.prev = lr.Undefined;
		}
	}, eu = class {
		constructor() {
			this._first = K.Undefined, this._last = K.Undefined, this._size = 0;
		}
		get size() {
			return this._size;
		}
		isEmpty() {
			return this._first === K.Undefined;
		}
		clear() {
			let e = this._first;
			for (; e !== K.Undefined;) {
				const t = e.next;
				e.prev = K.Undefined, e.next = K.Undefined, e = t;
			}
			this._first = K.Undefined, this._last = K.Undefined, this._size = 0;
		}
		unshift(e) {
			return this._insert(e, !1);
		}
		push(e) {
			return this._insert(e, !0);
		}
		_insert(e, t) {
			const n = new K(e);
			if (this._first === K.Undefined) this._first = n, this._last = n;
			else if (t) {
				const i = this._last;
				this._last = n, n.prev = i, i.next = n;
			} else {
				const i = this._first;
				this._first = n, n.next = i, i.prev = n;
			}
			this._size += 1;
			let r = !1;
			return () => {
				r || (r = !0, this._remove(n));
			};
		}
		shift() {
			if (this._first !== K.Undefined) {
				const e = this._first.element;
				return this._remove(this._first), e;
			}
		}
		pop() {
			if (this._last !== K.Undefined) {
				const e = this._last.element;
				return this._remove(this._last), e;
			}
		}
		_remove(e) {
			if (e.prev !== K.Undefined && e.next !== K.Undefined) {
				const t = e.prev;
				t.next = e.next, e.next.prev = t;
			} else e.prev === K.Undefined && e.next === K.Undefined ? (this._first = K.Undefined, this._last = K.Undefined) : e.next === K.Undefined ? (this._last = this._last.prev, this._last.next = K.Undefined) : e.prev === K.Undefined && (this._first = this._first.next, this._first.prev = K.Undefined);
			this._size -= 1;
		}
		*[Symbol.iterator]() {
			let e = this._first;
			for (; e !== K.Undefined;) yield e.element, e = e.next;
		}
	};
	function tu() {
		return globalThis._VSCODE_NLS_MESSAGES;
	}
	function Ki() {
		return globalThis._VSCODE_NLS_LANGUAGE;
	}
	const nu = Ki() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
	function es(e, t) {
		let n;
		return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (r, i) => {
			const s = t[parseInt(i, 10)];
			let a = r;
			return typeof s == "string" ? a = s : (typeof s == "number" || typeof s == "boolean" || s === void 0 || s === null) && (a = String(s)), a;
		}), nu && (n = "［" + n.replace(/[aouei]/g, "$&$&") + "］"), n;
	}
	function q(e, t, ...n) {
		return es(typeof e == "number" ? ru(e, t) : t, n);
	}
	function ru(e, t) {
		const n = tu()?.[e];
		if (typeof n != "string") {
			if (typeof t == "string") return t;
			throw new Error(`!!! NLS MISSING: ${e} !!!`);
		}
		return n;
	}
	let Dn = !1, Fn = !1, Vn = !1, ts = !1, $e;
	const je = globalThis;
	let ye;
	typeof je.vscode < "u" && typeof je.vscode.process < "u" ? ye = je.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (ye = process);
	const lu = typeof ye?.versions?.electron == "string" && ye?.type === "renderer";
	if (typeof ye == "object") {
		Dn = ye.platform === "win32", Fn = ye.platform === "darwin", Vn = ye.platform === "linux", Vn && ye.env.SNAP && ye.env.SNAP_REVISION, ye.env.CI || ye.env.BUILD_ARTIFACTSTAGINGDIRECTORY || ye.env.GITHUB_WORKSPACE;
		const e = ye.env.VSCODE_NLS_CONFIG;
		if (e) try {
			const t = JSON.parse(e);
			t.userLocale, t.osLocale, t.regionalLocale ?? t.osLocale, t.resolvedLanguage, t.languagePack?.translationsConfigFile;
		} catch {}
	} else typeof navigator == "object" && !lu ? ($e = navigator.userAgent, Dn = $e.indexOf("Windows") >= 0, Fn = $e.indexOf("Macintosh") >= 0, ($e.indexOf("Macintosh") >= 0 || $e.indexOf("iPad") >= 0 || $e.indexOf("iPhone") >= 0) && navigator.maxTouchPoints && navigator.maxTouchPoints, Vn = $e.indexOf("Linux") >= 0, $e.indexOf("CrOS"), $e?.indexOf("Mobi"), ts = !0, Ki(), navigator.language.toLowerCase()) : console.error("Unable to resolve platform.");
	const sn = Dn, uu = Fn;
	ts && typeof je.importScripts == "function" && je.origin;
	const Ee = $e, cu = typeof je.postMessage == "function" && !je.importScripts;
	(() => {
		if (cu) {
			const e = [];
			je.addEventListener("message", (n) => {
				if (n.data && n.data.vscodeScheduleAsyncWork) for (let r = 0, i = e.length; r < i; r++) {
					const s = e[r];
					if (s.id === n.data.vscodeScheduleAsyncWork) {
						e.splice(r, 1), s.callback();
						return;
					}
				}
			});
			let t = 0;
			return (n) => {
				const r = ++t;
				e.push({
					id: r,
					callback: n
				}), je.postMessage({ vscodeScheduleAsyncWork: r }, "*");
			};
		}
		return (e) => setTimeout(e);
	})();
	const fu = !!(Ee && Ee.indexOf("Chrome") >= 0);
	Ee && Ee.indexOf("Firefox");
	!fu && Ee && Ee.indexOf("Safari");
	Ee && Ee.indexOf("Edg/");
	Ee && Ee.indexOf("Android");
	Ee && Ee.indexOf("Electron");
	let _t;
	const _r = globalThis.vscode;
	if (typeof _r < "u" && typeof _r.process < "u") {
		const e = _r.process;
		_t = {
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
	} else typeof process < "u" && typeof process?.versions?.node == "string" ? _t = {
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
	} : _t = {
		get platform() {
			return sn ? "win32" : uu ? "darwin" : "linux";
		},
		get arch() {},
		get env() {
			return {};
		},
		cwd() {
			return "/";
		}
	};
	const $n = _t.cwd, ns = _t.env, mu = _t.platform, gu = globalThis.performance.now.bind(globalThis.performance);
	var rs = class El {
		static create(t) {
			return new El(t);
		}
		constructor(t) {
			this._now = t === !1 ? Date.now : gu, this._startTime = this._now(), this._stopTime = -1;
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
	const du = 100, is = 6e4;
	function ss() {
		return !!ns.VSCODE_DEV;
	}
	var an;
	(function(e) {
		e.None = () => St.None;
		function t(M, T, F) {
			return g(M, () => {}, 0, void 0, T ?? !0, void 0, F);
		}
		e.defer = t;
		function n(M) {
			return (T, F = null, I) => {
				let D = !1, $;
				return $ = M((B) => {
					if (!D) return $ ? $.dispose() : D = !0, T.call(F, B);
				}, null, I), D && $.dispose(), $;
			};
		}
		e.once = n;
		function r(M, T) {
			return e.once(e.filter(M, T));
		}
		e.onceIf = r;
		function i(M, T, F) {
			return f((I, D = null, $) => M((B) => I.call(D, T(B)), null, $), F);
		}
		e.map = i;
		function s(M, T, F) {
			return f((I, D = null, $) => M((B) => {
				T(B), I.call(D, B);
			}, null, $), F);
		}
		e.forEach = s;
		function a(M, T, F) {
			return f((I, D = null, $) => M((B) => T(B) && I.call(D, B), null, $), F);
		}
		e.filter = a;
		function o(M) {
			return M;
		}
		e.signal = o;
		function l(...M) {
			return (T, F = null, I) => h(Yl(...M.map((D) => D(($) => T.call(F, $)))), I);
		}
		e.any = l;
		function u(M, T, F, I) {
			let D = F;
			return i(M, ($) => (D = T(D, $), D), I);
		}
		e.reduce = u;
		function f(M, T) {
			let F;
			const I = new Ce({
				onWillAddFirstListener() {
					F = M(I.fire, I);
				},
				onDidRemoveLastListener() {
					F?.dispose();
				}
			});
			return T?.add(I), I.event;
		}
		function h(M, T) {
			return T instanceof Array ? T.push(M) : T && T.add(M), M;
		}
		function g(M, T, F = 100, I = !1, D = !1, $, B) {
			let G = St.None, Z, be, me = 0, fe;
			const Zt = new Ce({
				leakWarningThreshold: $,
				onWillAddFirstListener() {
					G = M((Jf) => {
						me++, Z = T(Z, Jf), I && !be && (Zt.fire(Z), Z = void 0), fe = () => {
							const Xf = Z;
							Z = void 0, be = void 0, (!I || me > 1) && Zt.fire(Xf), me = 0;
						}, typeof F == "number" ? (be && clearTimeout(be), be = setTimeout(fe, F)) : be === void 0 && (be = null, queueMicrotask(fe));
					});
				},
				onWillRemoveListener() {
					D && me > 0 && fe?.();
				},
				onDidRemoveLastListener() {
					fe = void 0, G.dispose();
				}
			});
			return B?.add(Zt), Zt.event;
		}
		e.debounce = g;
		function m(M, T = 0, F, I) {
			return e.debounce(M, (D, $) => D ? (D.push($), D) : [$], T, void 0, F ?? !0, void 0, I);
		}
		e.accumulate = m;
		function d(M, T, F = 100, I = !0, D = !0, $, B) {
			let G, Z, be, me = 0;
			const fe = new Ce({
				leakWarningThreshold: $,
				onWillAddFirstListener() {
					G = M((Zt) => {
						me++, Z = T(Z, Zt), be === void 0 && (I && (fe.fire(Z), Z = void 0, me = 0), typeof F == "number" ? be = setTimeout(() => {
							D && me > 0 && fe.fire(Z), Z = void 0, be = void 0, me = 0;
						}, F) : (be = 0, queueMicrotask(() => {
							D && me > 0 && fe.fire(Z), Z = void 0, be = void 0, me = 0;
						})));
					});
				},
				onDidRemoveLastListener() {
					G.dispose();
				}
			});
			return B?.add(fe), fe.event;
		}
		e.throttle = d;
		function p(M, T = (I, D) => I === D, F) {
			let I = !0, D;
			return a(M, ($) => {
				const B = I || !T($, D);
				return I = !1, D = $, B;
			}, F);
		}
		e.latch = p;
		function v(M, T, F) {
			return [e.filter(M, T, F), e.filter(M, (I) => !T(I), F)];
		}
		e.split = v;
		function w(M, T, F = !1, I = [], D) {
			let $ = I.slice(), B;
			ss() && (B = {
				stack: as.create(),
				timerId: setTimeout(() => {
					$ && $.length > 0 && B && !B.warned && (B.warned = !0, console.warn(`[Event.buffer][${T}] potential LEAK detected: ${$.length} events buffered for ${is / 1e3}s without being consumed. Buffered here:`), B.stack.print());
				}, is),
				warned: !1
			}, D && D.add(Nt(() => clearTimeout(B.timerId))));
			const G = () => {
				B && clearTimeout(B.timerId);
			};
			let Z = M((fe) => {
				$ ? ($.push(fe), ss() && B && !B.warned && $.length >= du && (B.warned = !0, console.warn(`[Event.buffer][${T}] potential LEAK detected: ${$.length} events buffered without being consumed. Buffered here:`), B.stack.print())) : me.fire(fe);
			});
			D && D.add(Z);
			const be = () => {
				$?.forEach((fe) => me.fire(fe)), $ = null, G();
			}, me = new Ce({
				onWillAddFirstListener() {
					Z || (Z = M((fe) => me.fire(fe)), D && D.add(Z));
				},
				onDidAddFirstListener() {
					$ && (F ? setTimeout(be) : be());
				},
				onDidRemoveLastListener() {
					Z && Z.dispose(), Z = null, G();
				}
			});
			return D && D.add(me), me.event;
		}
		e.buffer = w;
		function L(M, T) {
			return (I, D, $) => {
				const B = T(new S());
				return M(function(G) {
					const Z = B.evaluate(G);
					Z !== b && I.call(D, Z);
				}, void 0, $);
			};
		}
		e.chain = L;
		const b = Symbol("HaltChainable");
		class S {
			constructor() {
				this.steps = [];
			}
			map(T) {
				return this.steps.push(T), this;
			}
			forEach(T) {
				return this.steps.push((F) => (T(F), F)), this;
			}
			filter(T) {
				return this.steps.push((F) => T(F) ? F : b), this;
			}
			reduce(T, F) {
				let I = F;
				return this.steps.push((D) => (I = T(I, D), I)), this;
			}
			latch(T = (F, I) => F === I) {
				let F = !0, I;
				return this.steps.push((D) => {
					const $ = F || !T(D, I);
					return F = !1, I = D, $ ? D : b;
				}), this;
			}
			evaluate(T) {
				for (const F of this.steps) if (T = F(T), T === b) break;
				return T;
			}
		}
		function y(M, T, F = (I) => I) {
			const I = (...G) => B.fire(F(...G)), D = () => M.on(T, I), $ = () => M.removeListener(T, I), B = new Ce({
				onWillAddFirstListener: D,
				onDidRemoveLastListener: $
			});
			return B.event;
		}
		e.fromNodeEventEmitter = y;
		function _(M, T, F = (I) => I) {
			const I = (...G) => B.fire(F(...G)), D = () => M.addEventListener(T, I), $ = () => M.removeEventListener(T, I), B = new Ce({
				onWillAddFirstListener: D,
				onDidRemoveLastListener: $
			});
			return B.event;
		}
		e.fromDOMEventEmitter = _;
		function N(M, T) {
			let F, I;
			const D = new Promise(($) => {
				I = n(M)($), Ar(I, T), F = () => {
					ls(I, T);
				};
			});
			return D.cancel = F, T && D.finally(() => ls(I, T)), D;
		}
		e.toPromise = N;
		function A(M, T) {
			return M((F) => T.fire(F));
		}
		e.forward = A;
		function P(M, T, F) {
			return T(F), M((I) => T(I));
		}
		e.runAndSubscribe = P;
		class V {
			constructor(T, F) {
				this._observable = T, this._counter = 0, this._hasChanged = !1;
				const I = {
					onWillAddFirstListener: () => {
						T.addObserver(this), this._observable.reportChanges();
					},
					onDidRemoveLastListener: () => {
						T.removeObserver(this);
					}
				};
				this.emitter = new Ce(I), F && F.add(this.emitter);
			}
			beginUpdate(T) {
				this._counter++;
			}
			handlePossibleChange(T) {}
			handleChange(T, F) {
				this._hasChanged = !0;
			}
			endUpdate(T) {
				this._counter--, this._counter === 0 && (this._observable.reportChanges(), this._hasChanged && (this._hasChanged = !1, this.emitter.fire(this._observable.get())));
			}
		}
		function k(M, T) {
			return new V(M, T).emitter.event;
		}
		e.fromObservable = k;
		function E(M) {
			return (T, F, I) => {
				let D = 0, $ = !1;
				const B = {
					beginUpdate() {
						D++;
					},
					endUpdate() {
						D--, D === 0 && (M.reportChanges(), $ && ($ = !1, T.call(F)));
					},
					handlePossibleChange() {},
					handleChange() {
						$ = !0;
					}
				};
				M.addObserver(B), M.reportChanges();
				const G = { dispose() {
					M.removeObserver(B);
				} };
				return Ar(G, I), G;
			};
		}
		e.fromObservableLight = E;
	})(an || (an = {}));
	var pu = class Ui {
		static {
			this.all = /* @__PURE__ */ new Set();
		}
		static {
			this._idPool = 0;
		}
		constructor(t) {
			this.listenerCount = 0, this.invocationCount = 0, this.elapsedOverall = 0, this.durations = [], this.name = `${t}_${Ui._idPool++}`, Ui.all.add(this);
		}
		start(t) {
			this._stopWatch = new rs(), this.listenerCount = t;
		}
		stop() {
			if (this._stopWatch) {
				const t = this._stopWatch.elapsed();
				this.durations.push(t), this.elapsedOverall += t, this.invocationCount += 1, this._stopWatch = void 0;
			}
		}
	};
	let bu = -1, vu = 1;
	function yu() {
		return (vu++).toString(16).padStart(3, "0");
	}
	var wu = class {
		constructor(e, t, n = yu()) {
			this._errorHandler = e, this.threshold = t, this.name = n, this._warnCountdown = 0;
		}
		dispose() {
			this._stacks?.clear();
		}
		check(e, t) {
			const n = this.threshold;
			if (n <= 0 || t < n) return;
			this._stacks || (this._stacks = /* @__PURE__ */ new Map());
			const r = e.value, i = this._stacks.get(r) || 0;
			if (this._stacks.set(r, i + 1), this._warnCountdown -= 1, this._warnCountdown <= 0) {
				this._warnCountdown = n * .5;
				const [s, a] = this.getMostFrequentStack(), o = /^[0-9a-f]+$/i.test(this.name) ? void 0 : this.name, l = `[${this.name}] potential listener LEAK detected, having ${t} listeners already. MOST frequent listener (${a}):`;
				console.warn(l), console.warn(s);
				const f = new os(a / t > .3 ? "dominated" : "popular", l, s, t, o);
				this._errorHandler(f);
			}
			return () => {
				const s = this._stacks.get(r) || 0;
				s <= 1 ? this._stacks.delete(r) : this._stacks.set(r, s - 1);
			};
		}
		getMostFrequentStack() {
			if (!this._stacks) return;
			let e, t = 0;
			for (const [n, r] of this._stacks) (!e || t < r) && (e = [n, r], t = r);
			return e;
		}
	}, as = class kl {
		static create() {
			return new kl((/* @__PURE__ */ new Error()).stack ?? "");
		}
		constructor(t) {
			this.value = t;
		}
		print() {
			console.warn(this.value.split(`
`).slice(2).join(`
`));
		}
	}, os = class Tl extends Error {
		constructor(t, n, r, i, s) {
			super(s ? `[${s}] potential listener LEAK detected, ${t}` : `potential listener LEAK detected, ${t}`), this.name = "ListenerLeakError", this.kind = t, this.listenerCount = i, this.details = n, this.stack = r;
		}
		static is(t) {
			return t instanceof Tl || t instanceof Error && typeof t.kind == "string" && typeof t.listenerCount == "number";
		}
	}, Lu = class extends os {
		constructor(e, t, n, r, i) {
			super(e, t, n, r, i), this.name = "ListenerRefusalError";
		}
	}, xr = class {
		constructor(e) {
			this.value = e;
		}
	};
	const Nu = 2;
	var Ce = class {
		constructor(e) {
			this._size = 0, this._options = e, this._options?.leakWarningThreshold && (this._leakWarningThreshold = this._options?.leakWarningThreshold ?? bu, this._leakWarningName = this._options?.leakWarningName, this._leakWarningErrorHandler = this._options?.onListenerError ?? Lt), this._perfMon = this._options?._profName ? new pu(this._options._profName) : void 0, this._deliveryQueue = this._options?.deliveryQueue;
		}
		_getLeakageMonitor() {
			if (!(this._leakWarningThreshold === void 0 || this._leakWarningErrorHandler === void 0)) return this._leakageMon ??= new wu(this._leakWarningErrorHandler, this._leakWarningThreshold, this._leakWarningName);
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
						const l = a.getMostFrequentStack() ?? ["UNKNOWN stack", -1], f = new Lu(l[1] / this._size > .3 ? "dominated" : "popular", `${o}. HINT: Stack shows most frequent listener (${l[1]}-times)`, l[0], this._size, this._options?.leakWarningName);
						return (this._options?.onListenerError || Lt)(f), St.None;
					}
				}
				if (this._disposed) return St.None;
				t && (e = e.bind(t));
				const r = new xr(e);
				let i;
				if (this._leakWarningThreshold !== void 0 && this._size >= Math.ceil(this._leakWarningThreshold * .2)) {
					const a = this._getLeakageMonitor();
					a && this._size + 1 >= a.threshold && (r.stack = as.create(), i = a.check(r.stack, this._size + 1));
				}
				this._listeners ? this._listeners instanceof xr ? (this._deliveryQueue ??= new Su(), this._listeners = [this._listeners, r]) : this._listeners.push(r) : (this._options?.onWillAddFirstListener?.(this), this._listeners = r, this._options?.onDidAddFirstListener?.(this)), this._options?.onDidAddListener?.(this), this._size++;
				const s = Nt(() => {
					i?.(), this._removeListener(r);
				});
				return Ar(s, n), s;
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
			const r = this._deliveryQueue.current === this;
			if (this._size * Nu <= t.length) {
				let i = 0;
				for (let s = 0; s < t.length; s++) t[s] ? t[i++] = t[s] : r && i < this._deliveryQueue.end && (this._deliveryQueue.end--, i < this._deliveryQueue.i && this._deliveryQueue.i--);
				t.length = i;
			}
		}
		_deliver(e, t) {
			if (!e) return;
			const n = this._options?.onListenerError || Lt;
			if (!n) {
				e.value(t);
				return;
			}
			try {
				e.value(t);
			} catch (r) {
				n(r);
			}
		}
		_deliverQueue(e) {
			const t = e.current._listeners;
			for (; e.i < e.end;) this._deliver(t[e.i++], e.value);
			e.reset();
		}
		fire(e) {
			if (this._deliveryQueue?.current && (this._deliverQueue(this._deliveryQueue), this._perfMon?.stop()), this._perfMon?.start(this._size), this._listeners) if (this._listeners instanceof xr) this._deliver(this._listeners, e);
			else {
				const t = this._deliveryQueue;
				t.enqueue(this, e, this._listeners.length), this._deliverQueue(t);
			}
			this._perfMon?.stop();
		}
		hasListeners() {
			return this._size > 0;
		}
	}, Su = class {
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
	function Ar(e, t) {
		t instanceof In ? t.add(e) : Array.isArray(t) && t.push(e);
	}
	function ls(e, t) {
		if (t instanceof In) t.delete(e);
		else if (Array.isArray(t)) {
			const n = t.indexOf(e);
			n !== -1 && t.splice(n, 1);
		}
		e.dispose();
	}
	function _u(e) {
		return e;
	}
	var xu = class {
		constructor(e, t) {
			this.lastCache = void 0, this.lastArgKey = void 0, typeof e == "function" ? (this._fn = e, this._computeKey = _u) : (this._fn = t, this._computeKey = e.getCacheKey);
		}
		get(e) {
			const t = this._computeKey(e);
			return this.lastArgKey !== t && (this.lastArgKey = t, this.lastCache = this._fn(e)), this.lastCache;
		}
	}, ot;
	(function(e) {
		e[e.Uninitialized = 0] = "Uninitialized", e[e.Running = 1] = "Running", e[e.Completed = 2] = "Completed";
	})(ot || (ot = {}));
	var Rr = class {
		constructor(e) {
			this.executor = e, this._state = ot.Uninitialized;
		}
		get value() {
			if (this._state === ot.Uninitialized) {
				this._state = ot.Running;
				try {
					this._value = this.executor();
				} catch (e) {
					this._error = e;
				} finally {
					this._state = ot.Completed;
				}
			} else if (this._state === ot.Running) throw new Error("Cannot read the value of a lazy that is being initialized");
			if (this._error) throw this._error;
			return this._value;
		}
		get rawValue() {
			return this._value;
		}
	};
	function Au(e) {
		return e.replace(/[\\\{\}\*\+\?\|\^\$\.\[\]\(\)]/g, "\\$&");
	}
	function Ru(e) {
		return e.source === "^" || e.source === "^$" || e.source === "$" || e.source === "^\\s*$" ? !1 : !!(e.exec("") && e.lastIndex === 0);
	}
	function Eu(e) {
		return e.split(/\r\n|\r|\n/);
	}
	function ku(e) {
		for (let t = 0, n = e.length; t < n; t++) {
			const r = e.charCodeAt(t);
			if (r !== 32 && r !== 9) return t;
		}
		return -1;
	}
	function Tu(e, t = e.length - 1) {
		for (let n = t; n >= 0; n--) {
			const r = e.charCodeAt(n);
			if (r !== 32 && r !== 9) return n;
		}
		return -1;
	}
	function us(e) {
		return e >= 65 && e <= 90;
	}
	function Er(e, t) {
		const n = Math.min(e.length, t.length);
		let r = 0;
		for (; r < n; r++) if (e.charCodeAt(r) !== t.charCodeAt(r)) return r;
		return n;
	}
	function kr(e, t) {
		const n = Math.min(e.length, t.length);
		let r;
		const i = e.length - 1, s = t.length - 1;
		for (r = 0; r < n; r++) if (e.charCodeAt(i - r) !== t.charCodeAt(s - r)) return r;
		return n;
	}
	function We(e) {
		return 55296 <= e && e <= 56319;
	}
	function xt(e) {
		return 56320 <= e && e <= 57343;
	}
	function Tr(e, t) {
		return (e - 55296 << 10) + (t - 56320) + 65536;
	}
	function Mu(e, t, n) {
		const r = e.charCodeAt(n);
		if (We(r) && n + 1 < t) {
			const i = e.charCodeAt(n + 1);
			if (xt(i)) return Tr(r, i);
		}
		return r;
	}
	const Cu = /^[\t\n\r\x20-\x7E]*$/;
	function Pu(e) {
		return Cu.test(e);
	}
	(class Rn {
		static {
			this._INSTANCE = null;
		}
		static getInstance() {
			return Rn._INSTANCE || (Rn._INSTANCE = new Rn()), Rn._INSTANCE;
		}
		constructor() {
			this._data = Iu();
		}
		getGraphemeBreakType(t) {
			if (t < 32) return t === 10 ? 3 : t === 13 ? 2 : 4;
			if (t < 127) return 0;
			const n = this._data, r = n.length / 3;
			let i = 1;
			for (; i <= r;) if (t < n[3 * i]) i = 2 * i;
			else if (t > n[3 * i + 1]) i = 2 * i + 1;
			else return n[3 * i + 2];
			return 0;
		}
	});
	function Iu() {
		return JSON.parse("[0,0,0,51229,51255,12,44061,44087,12,127462,127487,6,7083,7085,5,47645,47671,12,54813,54839,12,128678,128678,14,3270,3270,5,9919,9923,14,45853,45879,12,49437,49463,12,53021,53047,12,71216,71218,7,128398,128399,14,129360,129374,14,2519,2519,5,4448,4519,9,9742,9742,14,12336,12336,14,44957,44983,12,46749,46775,12,48541,48567,12,50333,50359,12,52125,52151,12,53917,53943,12,69888,69890,5,73018,73018,5,127990,127990,14,128558,128559,14,128759,128760,14,129653,129655,14,2027,2035,5,2891,2892,7,3761,3761,5,6683,6683,5,8293,8293,4,9825,9826,14,9999,9999,14,43452,43453,5,44509,44535,12,45405,45431,12,46301,46327,12,47197,47223,12,48093,48119,12,48989,49015,12,49885,49911,12,50781,50807,12,51677,51703,12,52573,52599,12,53469,53495,12,54365,54391,12,65279,65279,4,70471,70472,7,72145,72147,7,119173,119179,5,127799,127818,14,128240,128244,14,128512,128512,14,128652,128652,14,128721,128722,14,129292,129292,14,129445,129450,14,129734,129743,14,1476,1477,5,2366,2368,7,2750,2752,7,3076,3076,5,3415,3415,5,4141,4144,5,6109,6109,5,6964,6964,5,7394,7400,5,9197,9198,14,9770,9770,14,9877,9877,14,9968,9969,14,10084,10084,14,43052,43052,5,43713,43713,5,44285,44311,12,44733,44759,12,45181,45207,12,45629,45655,12,46077,46103,12,46525,46551,12,46973,46999,12,47421,47447,12,47869,47895,12,48317,48343,12,48765,48791,12,49213,49239,12,49661,49687,12,50109,50135,12,50557,50583,12,51005,51031,12,51453,51479,12,51901,51927,12,52349,52375,12,52797,52823,12,53245,53271,12,53693,53719,12,54141,54167,12,54589,54615,12,55037,55063,12,69506,69509,5,70191,70193,5,70841,70841,7,71463,71467,5,72330,72342,5,94031,94031,5,123628,123631,5,127763,127765,14,127941,127941,14,128043,128062,14,128302,128317,14,128465,128467,14,128539,128539,14,128640,128640,14,128662,128662,14,128703,128703,14,128745,128745,14,129004,129007,14,129329,129330,14,129402,129402,14,129483,129483,14,129686,129704,14,130048,131069,14,173,173,4,1757,1757,1,2200,2207,5,2434,2435,7,2631,2632,5,2817,2817,5,3008,3008,5,3201,3201,5,3387,3388,5,3542,3542,5,3902,3903,7,4190,4192,5,6002,6003,5,6439,6440,5,6765,6770,7,7019,7027,5,7154,7155,7,8205,8205,13,8505,8505,14,9654,9654,14,9757,9757,14,9792,9792,14,9852,9853,14,9890,9894,14,9937,9937,14,9981,9981,14,10035,10036,14,11035,11036,14,42654,42655,5,43346,43347,7,43587,43587,5,44006,44007,7,44173,44199,12,44397,44423,12,44621,44647,12,44845,44871,12,45069,45095,12,45293,45319,12,45517,45543,12,45741,45767,12,45965,45991,12,46189,46215,12,46413,46439,12,46637,46663,12,46861,46887,12,47085,47111,12,47309,47335,12,47533,47559,12,47757,47783,12,47981,48007,12,48205,48231,12,48429,48455,12,48653,48679,12,48877,48903,12,49101,49127,12,49325,49351,12,49549,49575,12,49773,49799,12,49997,50023,12,50221,50247,12,50445,50471,12,50669,50695,12,50893,50919,12,51117,51143,12,51341,51367,12,51565,51591,12,51789,51815,12,52013,52039,12,52237,52263,12,52461,52487,12,52685,52711,12,52909,52935,12,53133,53159,12,53357,53383,12,53581,53607,12,53805,53831,12,54029,54055,12,54253,54279,12,54477,54503,12,54701,54727,12,54925,54951,12,55149,55175,12,68101,68102,5,69762,69762,7,70067,70069,7,70371,70378,5,70720,70721,7,71087,71087,5,71341,71341,5,71995,71996,5,72249,72249,7,72850,72871,5,73109,73109,5,118576,118598,5,121505,121519,5,127245,127247,14,127568,127569,14,127777,127777,14,127872,127891,14,127956,127967,14,128015,128016,14,128110,128172,14,128259,128259,14,128367,128368,14,128424,128424,14,128488,128488,14,128530,128532,14,128550,128551,14,128566,128566,14,128647,128647,14,128656,128656,14,128667,128673,14,128691,128693,14,128715,128715,14,128728,128732,14,128752,128752,14,128765,128767,14,129096,129103,14,129311,129311,14,129344,129349,14,129394,129394,14,129413,129425,14,129466,129471,14,129511,129535,14,129664,129666,14,129719,129722,14,129760,129767,14,917536,917631,5,13,13,2,1160,1161,5,1564,1564,4,1807,1807,1,2085,2087,5,2307,2307,7,2382,2383,7,2497,2500,5,2563,2563,7,2677,2677,5,2763,2764,7,2879,2879,5,2914,2915,5,3021,3021,5,3142,3144,5,3263,3263,5,3285,3286,5,3398,3400,7,3530,3530,5,3633,3633,5,3864,3865,5,3974,3975,5,4155,4156,7,4229,4230,5,5909,5909,7,6078,6085,7,6277,6278,5,6451,6456,7,6744,6750,5,6846,6846,5,6972,6972,5,7074,7077,5,7146,7148,7,7222,7223,5,7416,7417,5,8234,8238,4,8417,8417,5,9000,9000,14,9203,9203,14,9730,9731,14,9748,9749,14,9762,9763,14,9776,9783,14,9800,9811,14,9831,9831,14,9872,9873,14,9882,9882,14,9900,9903,14,9929,9933,14,9941,9960,14,9974,9974,14,9989,9989,14,10006,10006,14,10062,10062,14,10160,10160,14,11647,11647,5,12953,12953,14,43019,43019,5,43232,43249,5,43443,43443,5,43567,43568,7,43696,43696,5,43765,43765,7,44013,44013,5,44117,44143,12,44229,44255,12,44341,44367,12,44453,44479,12,44565,44591,12,44677,44703,12,44789,44815,12,44901,44927,12,45013,45039,12,45125,45151,12,45237,45263,12,45349,45375,12,45461,45487,12,45573,45599,12,45685,45711,12,45797,45823,12,45909,45935,12,46021,46047,12,46133,46159,12,46245,46271,12,46357,46383,12,46469,46495,12,46581,46607,12,46693,46719,12,46805,46831,12,46917,46943,12,47029,47055,12,47141,47167,12,47253,47279,12,47365,47391,12,47477,47503,12,47589,47615,12,47701,47727,12,47813,47839,12,47925,47951,12,48037,48063,12,48149,48175,12,48261,48287,12,48373,48399,12,48485,48511,12,48597,48623,12,48709,48735,12,48821,48847,12,48933,48959,12,49045,49071,12,49157,49183,12,49269,49295,12,49381,49407,12,49493,49519,12,49605,49631,12,49717,49743,12,49829,49855,12,49941,49967,12,50053,50079,12,50165,50191,12,50277,50303,12,50389,50415,12,50501,50527,12,50613,50639,12,50725,50751,12,50837,50863,12,50949,50975,12,51061,51087,12,51173,51199,12,51285,51311,12,51397,51423,12,51509,51535,12,51621,51647,12,51733,51759,12,51845,51871,12,51957,51983,12,52069,52095,12,52181,52207,12,52293,52319,12,52405,52431,12,52517,52543,12,52629,52655,12,52741,52767,12,52853,52879,12,52965,52991,12,53077,53103,12,53189,53215,12,53301,53327,12,53413,53439,12,53525,53551,12,53637,53663,12,53749,53775,12,53861,53887,12,53973,53999,12,54085,54111,12,54197,54223,12,54309,54335,12,54421,54447,12,54533,54559,12,54645,54671,12,54757,54783,12,54869,54895,12,54981,55007,12,55093,55119,12,55243,55291,10,66045,66045,5,68325,68326,5,69688,69702,5,69817,69818,5,69957,69958,7,70089,70092,5,70198,70199,5,70462,70462,5,70502,70508,5,70750,70750,5,70846,70846,7,71100,71101,5,71230,71230,7,71351,71351,5,71737,71738,5,72000,72000,7,72160,72160,5,72273,72278,5,72752,72758,5,72882,72883,5,73031,73031,5,73461,73462,7,94192,94193,7,119149,119149,7,121403,121452,5,122915,122916,5,126980,126980,14,127358,127359,14,127535,127535,14,127759,127759,14,127771,127771,14,127792,127793,14,127825,127867,14,127897,127899,14,127945,127945,14,127985,127986,14,128000,128007,14,128021,128021,14,128066,128100,14,128184,128235,14,128249,128252,14,128266,128276,14,128335,128335,14,128379,128390,14,128407,128419,14,128444,128444,14,128481,128481,14,128499,128499,14,128526,128526,14,128536,128536,14,128543,128543,14,128556,128556,14,128564,128564,14,128577,128580,14,128643,128645,14,128649,128649,14,128654,128654,14,128660,128660,14,128664,128664,14,128675,128675,14,128686,128689,14,128695,128696,14,128705,128709,14,128717,128719,14,128725,128725,14,128736,128741,14,128747,128748,14,128755,128755,14,128762,128762,14,128981,128991,14,129009,129023,14,129160,129167,14,129296,129304,14,129320,129327,14,129340,129342,14,129356,129356,14,129388,129392,14,129399,129400,14,129404,129407,14,129432,129442,14,129454,129455,14,129473,129474,14,129485,129487,14,129648,129651,14,129659,129660,14,129671,129679,14,129709,129711,14,129728,129730,14,129751,129753,14,129776,129782,14,917505,917505,4,917760,917999,5,10,10,3,127,159,4,768,879,5,1471,1471,5,1536,1541,1,1648,1648,5,1767,1768,5,1840,1866,5,2070,2073,5,2137,2139,5,2274,2274,1,2363,2363,7,2377,2380,7,2402,2403,5,2494,2494,5,2507,2508,7,2558,2558,5,2622,2624,7,2641,2641,5,2691,2691,7,2759,2760,5,2786,2787,5,2876,2876,5,2881,2884,5,2901,2902,5,3006,3006,5,3014,3016,7,3072,3072,5,3134,3136,5,3157,3158,5,3260,3260,5,3266,3266,5,3274,3275,7,3328,3329,5,3391,3392,7,3405,3405,5,3457,3457,5,3536,3537,7,3551,3551,5,3636,3642,5,3764,3772,5,3895,3895,5,3967,3967,7,3993,4028,5,4146,4151,5,4182,4183,7,4226,4226,5,4253,4253,5,4957,4959,5,5940,5940,7,6070,6070,7,6087,6088,7,6158,6158,4,6432,6434,5,6448,6449,7,6679,6680,5,6742,6742,5,6754,6754,5,6783,6783,5,6912,6915,5,6966,6970,5,6978,6978,5,7042,7042,7,7080,7081,5,7143,7143,7,7150,7150,7,7212,7219,5,7380,7392,5,7412,7412,5,8203,8203,4,8232,8232,4,8265,8265,14,8400,8412,5,8421,8432,5,8617,8618,14,9167,9167,14,9200,9200,14,9410,9410,14,9723,9726,14,9733,9733,14,9745,9745,14,9752,9752,14,9760,9760,14,9766,9766,14,9774,9774,14,9786,9786,14,9794,9794,14,9823,9823,14,9828,9828,14,9833,9850,14,9855,9855,14,9875,9875,14,9880,9880,14,9885,9887,14,9896,9897,14,9906,9916,14,9926,9927,14,9935,9935,14,9939,9939,14,9962,9962,14,9972,9972,14,9978,9978,14,9986,9986,14,9997,9997,14,10002,10002,14,10017,10017,14,10055,10055,14,10071,10071,14,10133,10135,14,10548,10549,14,11093,11093,14,12330,12333,5,12441,12442,5,42608,42610,5,43010,43010,5,43045,43046,5,43188,43203,7,43302,43309,5,43392,43394,5,43446,43449,5,43493,43493,5,43571,43572,7,43597,43597,7,43703,43704,5,43756,43757,5,44003,44004,7,44009,44010,7,44033,44059,12,44089,44115,12,44145,44171,12,44201,44227,12,44257,44283,12,44313,44339,12,44369,44395,12,44425,44451,12,44481,44507,12,44537,44563,12,44593,44619,12,44649,44675,12,44705,44731,12,44761,44787,12,44817,44843,12,44873,44899,12,44929,44955,12,44985,45011,12,45041,45067,12,45097,45123,12,45153,45179,12,45209,45235,12,45265,45291,12,45321,45347,12,45377,45403,12,45433,45459,12,45489,45515,12,45545,45571,12,45601,45627,12,45657,45683,12,45713,45739,12,45769,45795,12,45825,45851,12,45881,45907,12,45937,45963,12,45993,46019,12,46049,46075,12,46105,46131,12,46161,46187,12,46217,46243,12,46273,46299,12,46329,46355,12,46385,46411,12,46441,46467,12,46497,46523,12,46553,46579,12,46609,46635,12,46665,46691,12,46721,46747,12,46777,46803,12,46833,46859,12,46889,46915,12,46945,46971,12,47001,47027,12,47057,47083,12,47113,47139,12,47169,47195,12,47225,47251,12,47281,47307,12,47337,47363,12,47393,47419,12,47449,47475,12,47505,47531,12,47561,47587,12,47617,47643,12,47673,47699,12,47729,47755,12,47785,47811,12,47841,47867,12,47897,47923,12,47953,47979,12,48009,48035,12,48065,48091,12,48121,48147,12,48177,48203,12,48233,48259,12,48289,48315,12,48345,48371,12,48401,48427,12,48457,48483,12,48513,48539,12,48569,48595,12,48625,48651,12,48681,48707,12,48737,48763,12,48793,48819,12,48849,48875,12,48905,48931,12,48961,48987,12,49017,49043,12,49073,49099,12,49129,49155,12,49185,49211,12,49241,49267,12,49297,49323,12,49353,49379,12,49409,49435,12,49465,49491,12,49521,49547,12,49577,49603,12,49633,49659,12,49689,49715,12,49745,49771,12,49801,49827,12,49857,49883,12,49913,49939,12,49969,49995,12,50025,50051,12,50081,50107,12,50137,50163,12,50193,50219,12,50249,50275,12,50305,50331,12,50361,50387,12,50417,50443,12,50473,50499,12,50529,50555,12,50585,50611,12,50641,50667,12,50697,50723,12,50753,50779,12,50809,50835,12,50865,50891,12,50921,50947,12,50977,51003,12,51033,51059,12,51089,51115,12,51145,51171,12,51201,51227,12,51257,51283,12,51313,51339,12,51369,51395,12,51425,51451,12,51481,51507,12,51537,51563,12,51593,51619,12,51649,51675,12,51705,51731,12,51761,51787,12,51817,51843,12,51873,51899,12,51929,51955,12,51985,52011,12,52041,52067,12,52097,52123,12,52153,52179,12,52209,52235,12,52265,52291,12,52321,52347,12,52377,52403,12,52433,52459,12,52489,52515,12,52545,52571,12,52601,52627,12,52657,52683,12,52713,52739,12,52769,52795,12,52825,52851,12,52881,52907,12,52937,52963,12,52993,53019,12,53049,53075,12,53105,53131,12,53161,53187,12,53217,53243,12,53273,53299,12,53329,53355,12,53385,53411,12,53441,53467,12,53497,53523,12,53553,53579,12,53609,53635,12,53665,53691,12,53721,53747,12,53777,53803,12,53833,53859,12,53889,53915,12,53945,53971,12,54001,54027,12,54057,54083,12,54113,54139,12,54169,54195,12,54225,54251,12,54281,54307,12,54337,54363,12,54393,54419,12,54449,54475,12,54505,54531,12,54561,54587,12,54617,54643,12,54673,54699,12,54729,54755,12,54785,54811,12,54841,54867,12,54897,54923,12,54953,54979,12,55009,55035,12,55065,55091,12,55121,55147,12,55177,55203,12,65024,65039,5,65520,65528,4,66422,66426,5,68152,68154,5,69291,69292,5,69633,69633,5,69747,69748,5,69811,69814,5,69826,69826,5,69932,69932,7,70016,70017,5,70079,70080,7,70095,70095,5,70196,70196,5,70367,70367,5,70402,70403,7,70464,70464,5,70487,70487,5,70709,70711,7,70725,70725,7,70833,70834,7,70843,70844,7,70849,70849,7,71090,71093,5,71103,71104,5,71227,71228,7,71339,71339,5,71344,71349,5,71458,71461,5,71727,71735,5,71985,71989,7,71998,71998,5,72002,72002,7,72154,72155,5,72193,72202,5,72251,72254,5,72281,72283,5,72344,72345,5,72766,72766,7,72874,72880,5,72885,72886,5,73023,73029,5,73104,73105,5,73111,73111,5,92912,92916,5,94095,94098,5,113824,113827,4,119142,119142,7,119155,119162,4,119362,119364,5,121476,121476,5,122888,122904,5,123184,123190,5,125252,125258,5,127183,127183,14,127340,127343,14,127377,127386,14,127491,127503,14,127548,127551,14,127744,127756,14,127761,127761,14,127769,127769,14,127773,127774,14,127780,127788,14,127796,127797,14,127820,127823,14,127869,127869,14,127894,127895,14,127902,127903,14,127943,127943,14,127947,127950,14,127972,127972,14,127988,127988,14,127992,127994,14,128009,128011,14,128019,128019,14,128023,128041,14,128064,128064,14,128102,128107,14,128174,128181,14,128238,128238,14,128246,128247,14,128254,128254,14,128264,128264,14,128278,128299,14,128329,128330,14,128348,128359,14,128371,128377,14,128392,128393,14,128401,128404,14,128421,128421,14,128433,128434,14,128450,128452,14,128476,128478,14,128483,128483,14,128495,128495,14,128506,128506,14,128519,128520,14,128528,128528,14,128534,128534,14,128538,128538,14,128540,128542,14,128544,128549,14,128552,128555,14,128557,128557,14,128560,128563,14,128565,128565,14,128567,128576,14,128581,128591,14,128641,128642,14,128646,128646,14,128648,128648,14,128650,128651,14,128653,128653,14,128655,128655,14,128657,128659,14,128661,128661,14,128663,128663,14,128665,128666,14,128674,128674,14,128676,128677,14,128679,128685,14,128690,128690,14,128694,128694,14,128697,128702,14,128704,128704,14,128710,128714,14,128716,128716,14,128720,128720,14,128723,128724,14,128726,128727,14,128733,128735,14,128742,128744,14,128746,128746,14,128749,128751,14,128753,128754,14,128756,128758,14,128761,128761,14,128763,128764,14,128884,128895,14,128992,129003,14,129008,129008,14,129036,129039,14,129114,129119,14,129198,129279,14,129293,129295,14,129305,129310,14,129312,129319,14,129328,129328,14,129331,129338,14,129343,129343,14,129351,129355,14,129357,129359,14,129375,129387,14,129393,129393,14,129395,129398,14,129401,129401,14,129403,129403,14,129408,129412,14,129426,129431,14,129443,129444,14,129451,129453,14,129456,129465,14,129472,129472,14,129475,129482,14,129484,129484,14,129488,129510,14,129536,129647,14,129652,129652,14,129656,129658,14,129661,129663,14,129667,129670,14,129680,129685,14,129705,129708,14,129712,129718,14,129723,129727,14,129731,129733,14,129744,129750,14,129754,129759,14,129768,129775,14,129783,129791,14,917504,917504,4,917506,917535,4,917632,917759,4,918000,921599,4,0,9,4,11,12,4,14,31,4,169,169,14,174,174,14,1155,1159,5,1425,1469,5,1473,1474,5,1479,1479,5,1552,1562,5,1611,1631,5,1750,1756,5,1759,1764,5,1770,1773,5,1809,1809,5,1958,1968,5,2045,2045,5,2075,2083,5,2089,2093,5,2192,2193,1,2250,2273,5,2275,2306,5,2362,2362,5,2364,2364,5,2369,2376,5,2381,2381,5,2385,2391,5,2433,2433,5,2492,2492,5,2495,2496,7,2503,2504,7,2509,2509,5,2530,2531,5,2561,2562,5,2620,2620,5,2625,2626,5,2635,2637,5,2672,2673,5,2689,2690,5,2748,2748,5,2753,2757,5,2761,2761,7,2765,2765,5,2810,2815,5,2818,2819,7,2878,2878,5,2880,2880,7,2887,2888,7,2893,2893,5,2903,2903,5,2946,2946,5,3007,3007,7,3009,3010,7,3018,3020,7,3031,3031,5,3073,3075,7,3132,3132,5,3137,3140,7,3146,3149,5,3170,3171,5,3202,3203,7,3262,3262,7,3264,3265,7,3267,3268,7,3271,3272,7,3276,3277,5,3298,3299,5,3330,3331,7,3390,3390,5,3393,3396,5,3402,3404,7,3406,3406,1,3426,3427,5,3458,3459,7,3535,3535,5,3538,3540,5,3544,3550,7,3570,3571,7,3635,3635,7,3655,3662,5,3763,3763,7,3784,3789,5,3893,3893,5,3897,3897,5,3953,3966,5,3968,3972,5,3981,3991,5,4038,4038,5,4145,4145,7,4153,4154,5,4157,4158,5,4184,4185,5,4209,4212,5,4228,4228,7,4237,4237,5,4352,4447,8,4520,4607,10,5906,5908,5,5938,5939,5,5970,5971,5,6068,6069,5,6071,6077,5,6086,6086,5,6089,6099,5,6155,6157,5,6159,6159,5,6313,6313,5,6435,6438,7,6441,6443,7,6450,6450,5,6457,6459,5,6681,6682,7,6741,6741,7,6743,6743,7,6752,6752,5,6757,6764,5,6771,6780,5,6832,6845,5,6847,6862,5,6916,6916,7,6965,6965,5,6971,6971,7,6973,6977,7,6979,6980,7,7040,7041,5,7073,7073,7,7078,7079,7,7082,7082,7,7142,7142,5,7144,7145,5,7149,7149,5,7151,7153,5,7204,7211,7,7220,7221,7,7376,7378,5,7393,7393,7,7405,7405,5,7415,7415,7,7616,7679,5,8204,8204,5,8206,8207,4,8233,8233,4,8252,8252,14,8288,8292,4,8294,8303,4,8413,8416,5,8418,8420,5,8482,8482,14,8596,8601,14,8986,8987,14,9096,9096,14,9193,9196,14,9199,9199,14,9201,9202,14,9208,9210,14,9642,9643,14,9664,9664,14,9728,9729,14,9732,9732,14,9735,9741,14,9743,9744,14,9746,9746,14,9750,9751,14,9753,9756,14,9758,9759,14,9761,9761,14,9764,9765,14,9767,9769,14,9771,9773,14,9775,9775,14,9784,9785,14,9787,9791,14,9793,9793,14,9795,9799,14,9812,9822,14,9824,9824,14,9827,9827,14,9829,9830,14,9832,9832,14,9851,9851,14,9854,9854,14,9856,9861,14,9874,9874,14,9876,9876,14,9878,9879,14,9881,9881,14,9883,9884,14,9888,9889,14,9895,9895,14,9898,9899,14,9904,9905,14,9917,9918,14,9924,9925,14,9928,9928,14,9934,9934,14,9936,9936,14,9938,9938,14,9940,9940,14,9961,9961,14,9963,9967,14,9970,9971,14,9973,9973,14,9975,9977,14,9979,9980,14,9982,9985,14,9987,9988,14,9992,9996,14,9998,9998,14,10000,10001,14,10004,10004,14,10013,10013,14,10024,10024,14,10052,10052,14,10060,10060,14,10067,10069,14,10083,10083,14,10085,10087,14,10145,10145,14,10175,10175,14,11013,11015,14,11088,11088,14,11503,11505,5,11744,11775,5,12334,12335,5,12349,12349,14,12951,12951,14,42607,42607,5,42612,42621,5,42736,42737,5,43014,43014,5,43043,43044,7,43047,43047,7,43136,43137,7,43204,43205,5,43263,43263,5,43335,43345,5,43360,43388,8,43395,43395,7,43444,43445,7,43450,43451,7,43454,43456,7,43561,43566,5,43569,43570,5,43573,43574,5,43596,43596,5,43644,43644,5,43698,43700,5,43710,43711,5,43755,43755,7,43758,43759,7,43766,43766,5,44005,44005,5,44008,44008,5,44012,44012,7,44032,44032,11,44060,44060,11,44088,44088,11,44116,44116,11,44144,44144,11,44172,44172,11,44200,44200,11,44228,44228,11,44256,44256,11,44284,44284,11,44312,44312,11,44340,44340,11,44368,44368,11,44396,44396,11,44424,44424,11,44452,44452,11,44480,44480,11,44508,44508,11,44536,44536,11,44564,44564,11,44592,44592,11,44620,44620,11,44648,44648,11,44676,44676,11,44704,44704,11,44732,44732,11,44760,44760,11,44788,44788,11,44816,44816,11,44844,44844,11,44872,44872,11,44900,44900,11,44928,44928,11,44956,44956,11,44984,44984,11,45012,45012,11,45040,45040,11,45068,45068,11,45096,45096,11,45124,45124,11,45152,45152,11,45180,45180,11,45208,45208,11,45236,45236,11,45264,45264,11,45292,45292,11,45320,45320,11,45348,45348,11,45376,45376,11,45404,45404,11,45432,45432,11,45460,45460,11,45488,45488,11,45516,45516,11,45544,45544,11,45572,45572,11,45600,45600,11,45628,45628,11,45656,45656,11,45684,45684,11,45712,45712,11,45740,45740,11,45768,45768,11,45796,45796,11,45824,45824,11,45852,45852,11,45880,45880,11,45908,45908,11,45936,45936,11,45964,45964,11,45992,45992,11,46020,46020,11,46048,46048,11,46076,46076,11,46104,46104,11,46132,46132,11,46160,46160,11,46188,46188,11,46216,46216,11,46244,46244,11,46272,46272,11,46300,46300,11,46328,46328,11,46356,46356,11,46384,46384,11,46412,46412,11,46440,46440,11,46468,46468,11,46496,46496,11,46524,46524,11,46552,46552,11,46580,46580,11,46608,46608,11,46636,46636,11,46664,46664,11,46692,46692,11,46720,46720,11,46748,46748,11,46776,46776,11,46804,46804,11,46832,46832,11,46860,46860,11,46888,46888,11,46916,46916,11,46944,46944,11,46972,46972,11,47000,47000,11,47028,47028,11,47056,47056,11,47084,47084,11,47112,47112,11,47140,47140,11,47168,47168,11,47196,47196,11,47224,47224,11,47252,47252,11,47280,47280,11,47308,47308,11,47336,47336,11,47364,47364,11,47392,47392,11,47420,47420,11,47448,47448,11,47476,47476,11,47504,47504,11,47532,47532,11,47560,47560,11,47588,47588,11,47616,47616,11,47644,47644,11,47672,47672,11,47700,47700,11,47728,47728,11,47756,47756,11,47784,47784,11,47812,47812,11,47840,47840,11,47868,47868,11,47896,47896,11,47924,47924,11,47952,47952,11,47980,47980,11,48008,48008,11,48036,48036,11,48064,48064,11,48092,48092,11,48120,48120,11,48148,48148,11,48176,48176,11,48204,48204,11,48232,48232,11,48260,48260,11,48288,48288,11,48316,48316,11,48344,48344,11,48372,48372,11,48400,48400,11,48428,48428,11,48456,48456,11,48484,48484,11,48512,48512,11,48540,48540,11,48568,48568,11,48596,48596,11,48624,48624,11,48652,48652,11,48680,48680,11,48708,48708,11,48736,48736,11,48764,48764,11,48792,48792,11,48820,48820,11,48848,48848,11,48876,48876,11,48904,48904,11,48932,48932,11,48960,48960,11,48988,48988,11,49016,49016,11,49044,49044,11,49072,49072,11,49100,49100,11,49128,49128,11,49156,49156,11,49184,49184,11,49212,49212,11,49240,49240,11,49268,49268,11,49296,49296,11,49324,49324,11,49352,49352,11,49380,49380,11,49408,49408,11,49436,49436,11,49464,49464,11,49492,49492,11,49520,49520,11,49548,49548,11,49576,49576,11,49604,49604,11,49632,49632,11,49660,49660,11,49688,49688,11,49716,49716,11,49744,49744,11,49772,49772,11,49800,49800,11,49828,49828,11,49856,49856,11,49884,49884,11,49912,49912,11,49940,49940,11,49968,49968,11,49996,49996,11,50024,50024,11,50052,50052,11,50080,50080,11,50108,50108,11,50136,50136,11,50164,50164,11,50192,50192,11,50220,50220,11,50248,50248,11,50276,50276,11,50304,50304,11,50332,50332,11,50360,50360,11,50388,50388,11,50416,50416,11,50444,50444,11,50472,50472,11,50500,50500,11,50528,50528,11,50556,50556,11,50584,50584,11,50612,50612,11,50640,50640,11,50668,50668,11,50696,50696,11,50724,50724,11,50752,50752,11,50780,50780,11,50808,50808,11,50836,50836,11,50864,50864,11,50892,50892,11,50920,50920,11,50948,50948,11,50976,50976,11,51004,51004,11,51032,51032,11,51060,51060,11,51088,51088,11,51116,51116,11,51144,51144,11,51172,51172,11,51200,51200,11,51228,51228,11,51256,51256,11,51284,51284,11,51312,51312,11,51340,51340,11,51368,51368,11,51396,51396,11,51424,51424,11,51452,51452,11,51480,51480,11,51508,51508,11,51536,51536,11,51564,51564,11,51592,51592,11,51620,51620,11,51648,51648,11,51676,51676,11,51704,51704,11,51732,51732,11,51760,51760,11,51788,51788,11,51816,51816,11,51844,51844,11,51872,51872,11,51900,51900,11,51928,51928,11,51956,51956,11,51984,51984,11,52012,52012,11,52040,52040,11,52068,52068,11,52096,52096,11,52124,52124,11,52152,52152,11,52180,52180,11,52208,52208,11,52236,52236,11,52264,52264,11,52292,52292,11,52320,52320,11,52348,52348,11,52376,52376,11,52404,52404,11,52432,52432,11,52460,52460,11,52488,52488,11,52516,52516,11,52544,52544,11,52572,52572,11,52600,52600,11,52628,52628,11,52656,52656,11,52684,52684,11,52712,52712,11,52740,52740,11,52768,52768,11,52796,52796,11,52824,52824,11,52852,52852,11,52880,52880,11,52908,52908,11,52936,52936,11,52964,52964,11,52992,52992,11,53020,53020,11,53048,53048,11,53076,53076,11,53104,53104,11,53132,53132,11,53160,53160,11,53188,53188,11,53216,53216,11,53244,53244,11,53272,53272,11,53300,53300,11,53328,53328,11,53356,53356,11,53384,53384,11,53412,53412,11,53440,53440,11,53468,53468,11,53496,53496,11,53524,53524,11,53552,53552,11,53580,53580,11,53608,53608,11,53636,53636,11,53664,53664,11,53692,53692,11,53720,53720,11,53748,53748,11,53776,53776,11,53804,53804,11,53832,53832,11,53860,53860,11,53888,53888,11,53916,53916,11,53944,53944,11,53972,53972,11,54000,54000,11,54028,54028,11,54056,54056,11,54084,54084,11,54112,54112,11,54140,54140,11,54168,54168,11,54196,54196,11,54224,54224,11,54252,54252,11,54280,54280,11,54308,54308,11,54336,54336,11,54364,54364,11,54392,54392,11,54420,54420,11,54448,54448,11,54476,54476,11,54504,54504,11,54532,54532,11,54560,54560,11,54588,54588,11,54616,54616,11,54644,54644,11,54672,54672,11,54700,54700,11,54728,54728,11,54756,54756,11,54784,54784,11,54812,54812,11,54840,54840,11,54868,54868,11,54896,54896,11,54924,54924,11,54952,54952,11,54980,54980,11,55008,55008,11,55036,55036,11,55064,55064,11,55092,55092,11,55120,55120,11,55148,55148,11,55176,55176,11,55216,55238,9,64286,64286,5,65056,65071,5,65438,65439,5,65529,65531,4,66272,66272,5,68097,68099,5,68108,68111,5,68159,68159,5,68900,68903,5,69446,69456,5,69632,69632,7,69634,69634,7,69744,69744,5,69759,69761,5,69808,69810,7,69815,69816,7,69821,69821,1,69837,69837,1,69927,69931,5,69933,69940,5,70003,70003,5,70018,70018,7,70070,70078,5,70082,70083,1,70094,70094,7,70188,70190,7,70194,70195,7,70197,70197,7,70206,70206,5,70368,70370,7,70400,70401,5,70459,70460,5,70463,70463,7,70465,70468,7,70475,70477,7,70498,70499,7,70512,70516,5,70712,70719,5,70722,70724,5,70726,70726,5,70832,70832,5,70835,70840,5,70842,70842,5,70845,70845,5,70847,70848,5,70850,70851,5,71088,71089,7,71096,71099,7,71102,71102,7,71132,71133,5,71219,71226,5,71229,71229,5,71231,71232,5,71340,71340,7,71342,71343,7,71350,71350,7,71453,71455,5,71462,71462,7,71724,71726,7,71736,71736,7,71984,71984,5,71991,71992,7,71997,71997,7,71999,71999,1,72001,72001,1,72003,72003,5,72148,72151,5,72156,72159,7,72164,72164,7,72243,72248,5,72250,72250,1,72263,72263,5,72279,72280,7,72324,72329,1,72343,72343,7,72751,72751,7,72760,72765,5,72767,72767,5,72873,72873,7,72881,72881,7,72884,72884,7,73009,73014,5,73020,73021,5,73030,73030,1,73098,73102,7,73107,73108,7,73110,73110,7,73459,73460,5,78896,78904,4,92976,92982,5,94033,94087,7,94180,94180,5,113821,113822,5,118528,118573,5,119141,119141,5,119143,119145,5,119150,119154,5,119163,119170,5,119210,119213,5,121344,121398,5,121461,121461,5,121499,121503,5,122880,122886,5,122907,122913,5,122918,122922,5,123566,123566,5,125136,125142,5,126976,126979,14,126981,127182,14,127184,127231,14,127279,127279,14,127344,127345,14,127374,127374,14,127405,127461,14,127489,127490,14,127514,127514,14,127538,127546,14,127561,127567,14,127570,127743,14,127757,127758,14,127760,127760,14,127762,127762,14,127766,127768,14,127770,127770,14,127772,127772,14,127775,127776,14,127778,127779,14,127789,127791,14,127794,127795,14,127798,127798,14,127819,127819,14,127824,127824,14,127868,127868,14,127870,127871,14,127892,127893,14,127896,127896,14,127900,127901,14,127904,127940,14,127942,127942,14,127944,127944,14,127946,127946,14,127951,127955,14,127968,127971,14,127973,127984,14,127987,127987,14,127989,127989,14,127991,127991,14,127995,127999,5,128008,128008,14,128012,128014,14,128017,128018,14,128020,128020,14,128022,128022,14,128042,128042,14,128063,128063,14,128065,128065,14,128101,128101,14,128108,128109,14,128173,128173,14,128182,128183,14,128236,128237,14,128239,128239,14,128245,128245,14,128248,128248,14,128253,128253,14,128255,128258,14,128260,128263,14,128265,128265,14,128277,128277,14,128300,128301,14,128326,128328,14,128331,128334,14,128336,128347,14,128360,128366,14,128369,128370,14,128378,128378,14,128391,128391,14,128394,128397,14,128400,128400,14,128405,128406,14,128420,128420,14,128422,128423,14,128425,128432,14,128435,128443,14,128445,128449,14,128453,128464,14,128468,128475,14,128479,128480,14,128482,128482,14,128484,128487,14,128489,128494,14,128496,128498,14,128500,128505,14,128507,128511,14,128513,128518,14,128521,128525,14,128527,128527,14,128529,128529,14,128533,128533,14,128535,128535,14,128537,128537,14]");
	}
	var Mr = class En {
		static {
			this.ambiguousCharacterData = new Rr(() => JSON.parse("{\"_common\":[8232,32,8233,32,5760,32,8192,32,8193,32,8194,32,8195,32,8196,32,8197,32,8198,32,8200,32,8201,32,8202,32,8287,32,8199,32,8239,32,2042,95,65101,95,65102,95,65103,95,8208,45,8209,45,8210,45,65112,45,1748,45,8259,45,727,45,8722,45,10134,45,11450,45,1549,44,1643,44,184,44,42233,44,894,59,2307,58,2691,58,1417,58,1795,58,1796,58,5868,58,65072,58,6147,58,6153,58,8282,58,1475,58,760,58,42889,58,8758,58,720,58,42237,58,451,33,11601,33,660,63,577,63,2429,63,5038,63,42731,63,119149,46,8228,46,1793,46,1794,46,42510,46,68176,46,1632,46,1776,46,42232,46,1373,96,65287,96,8219,96,1523,96,8242,96,1370,96,8175,96,65344,96,900,96,8189,96,8125,96,8127,96,8190,96,697,96,884,96,712,96,714,96,715,96,756,96,699,96,701,96,700,96,702,96,42892,96,1497,96,2036,96,2037,96,5194,96,5836,96,94033,96,94034,96,65339,91,10088,40,10098,40,12308,40,64830,40,65341,93,10089,41,10099,41,12309,41,64831,41,10100,123,119060,123,10101,125,65342,94,8270,42,1645,42,8727,42,66335,42,5941,47,8257,47,8725,47,8260,47,9585,47,10187,47,10744,47,119354,47,12755,47,12339,47,11462,47,20031,47,12035,47,65340,92,65128,92,8726,92,10189,92,10741,92,10745,92,119311,92,119355,92,12756,92,20022,92,12034,92,42872,38,708,94,710,94,5869,43,10133,43,66203,43,8249,60,10094,60,706,60,119350,60,5176,60,5810,60,5120,61,11840,61,12448,61,42239,61,8250,62,10095,62,707,62,119351,62,5171,62,94015,62,8275,126,732,126,8128,126,8764,126,65372,124,65293,45,118002,50,120784,50,120794,50,120804,50,120814,50,120824,50,130034,50,42842,50,423,50,1000,50,42564,50,5311,50,42735,50,119302,51,118003,51,120785,51,120795,51,120805,51,120815,51,120825,51,130035,51,42923,51,540,51,439,51,42858,51,11468,51,1248,51,94011,51,71882,51,118004,52,120786,52,120796,52,120806,52,120816,52,120826,52,130036,52,5070,52,71855,52,118005,53,120787,53,120797,53,120807,53,120817,53,120827,53,130037,53,444,53,71867,53,118006,54,120788,54,120798,54,120808,54,120818,54,120828,54,130038,54,11474,54,5102,54,71893,54,119314,55,118007,55,120789,55,120799,55,120809,55,120819,55,120829,55,130039,55,66770,55,71878,55,2819,56,2538,56,2666,56,125131,56,118008,56,120790,56,120800,56,120810,56,120820,56,120830,56,130040,56,547,56,546,56,66330,56,2663,57,2920,57,2541,57,3437,57,118009,57,120791,57,120801,57,120811,57,120821,57,120831,57,130041,57,42862,57,11466,57,71884,57,71852,57,71894,57,9082,97,65345,97,119834,97,119886,97,119938,97,119990,97,120042,97,120094,97,120146,97,120198,97,120250,97,120302,97,120354,97,120406,97,120458,97,593,97,945,97,120514,97,120572,97,120630,97,120688,97,120746,97,65313,65,117974,65,119808,65,119860,65,119912,65,119964,65,120016,65,120068,65,120120,65,120172,65,120224,65,120276,65,120328,65,120380,65,120432,65,913,65,120488,65,120546,65,120604,65,120662,65,120720,65,5034,65,5573,65,42222,65,94016,65,66208,65,119835,98,119887,98,119939,98,119991,98,120043,98,120095,98,120147,98,120199,98,120251,98,120303,98,120355,98,120407,98,120459,98,388,98,5071,98,5234,98,5551,98,65314,66,8492,66,117975,66,119809,66,119861,66,119913,66,120017,66,120069,66,120121,66,120173,66,120225,66,120277,66,120329,66,120381,66,120433,66,42932,66,914,66,120489,66,120547,66,120605,66,120663,66,120721,66,5108,66,5623,66,42192,66,66178,66,66209,66,66305,66,65347,99,8573,99,119836,99,119888,99,119940,99,119992,99,120044,99,120096,99,120148,99,120200,99,120252,99,120304,99,120356,99,120408,99,120460,99,7428,99,1010,99,11429,99,43951,99,66621,99,128844,67,71913,67,71922,67,65315,67,8557,67,8450,67,8493,67,117976,67,119810,67,119862,67,119914,67,119966,67,120018,67,120174,67,120226,67,120278,67,120330,67,120382,67,120434,67,1017,67,11428,67,5087,67,42202,67,66210,67,66306,67,66581,67,66844,67,8574,100,8518,100,119837,100,119889,100,119941,100,119993,100,120045,100,120097,100,120149,100,120201,100,120253,100,120305,100,120357,100,120409,100,120461,100,1281,100,5095,100,5231,100,42194,100,8558,68,8517,68,117977,68,119811,68,119863,68,119915,68,119967,68,120019,68,120071,68,120123,68,120175,68,120227,68,120279,68,120331,68,120383,68,120435,68,5024,68,5598,68,5610,68,42195,68,8494,101,65349,101,8495,101,8519,101,119838,101,119890,101,119942,101,120046,101,120098,101,120150,101,120202,101,120254,101,120306,101,120358,101,120410,101,120462,101,43826,101,1213,101,8959,69,65317,69,8496,69,117978,69,119812,69,119864,69,119916,69,120020,69,120072,69,120124,69,120176,69,120228,69,120280,69,120332,69,120384,69,120436,69,917,69,120492,69,120550,69,120608,69,120666,69,120724,69,11577,69,5036,69,42224,69,71846,69,71854,69,66182,69,119839,102,119891,102,119943,102,119995,102,120047,102,120099,102,120151,102,120203,102,120255,102,120307,102,120359,102,120411,102,120463,102,43829,102,42905,102,383,102,7837,102,1412,102,119315,70,8497,70,117979,70,119813,70,119865,70,119917,70,120021,70,120073,70,120125,70,120177,70,120229,70,120281,70,120333,70,120385,70,120437,70,42904,70,988,70,120778,70,5556,70,42205,70,71874,70,71842,70,66183,70,66213,70,66853,70,65351,103,8458,103,119840,103,119892,103,119944,103,120048,103,120100,103,120152,103,120204,103,120256,103,120308,103,120360,103,120412,103,120464,103,609,103,7555,103,397,103,1409,103,117980,71,119814,71,119866,71,119918,71,119970,71,120022,71,120074,71,120126,71,120178,71,120230,71,120282,71,120334,71,120386,71,120438,71,1292,71,5056,71,5107,71,42198,71,65352,104,8462,104,119841,104,119945,104,119997,104,120049,104,120101,104,120153,104,120205,104,120257,104,120309,104,120361,104,120413,104,120465,104,1211,104,1392,104,5058,104,65320,72,8459,72,8460,72,8461,72,117981,72,119815,72,119867,72,119919,72,120023,72,120179,72,120231,72,120283,72,120335,72,120387,72,120439,72,919,72,120494,72,120552,72,120610,72,120668,72,120726,72,11406,72,5051,72,5500,72,42215,72,66255,72,731,105,9075,105,65353,105,8560,105,8505,105,8520,105,119842,105,119894,105,119946,105,119998,105,120050,105,120102,105,120154,105,120206,105,120258,105,120310,105,120362,105,120414,105,120466,105,120484,105,618,105,617,105,953,105,8126,105,890,105,120522,105,120580,105,120638,105,120696,105,120754,105,1110,105,42567,105,1231,105,43893,105,5029,105,71875,105,65354,106,8521,106,119843,106,119895,106,119947,106,119999,106,120051,106,120103,106,120155,106,120207,106,120259,106,120311,106,120363,106,120415,106,120467,106,1011,106,1112,106,65322,74,117983,74,119817,74,119869,74,119921,74,119973,74,120025,74,120077,74,120129,74,120181,74,120233,74,120285,74,120337,74,120389,74,120441,74,42930,74,895,74,1032,74,5035,74,5261,74,42201,74,119844,107,119896,107,119948,107,120000,107,120052,107,120104,107,120156,107,120208,107,120260,107,120312,107,120364,107,120416,107,120468,107,8490,75,65323,75,117984,75,119818,75,119870,75,119922,75,119974,75,120026,75,120078,75,120130,75,120182,75,120234,75,120286,75,120338,75,120390,75,120442,75,922,75,120497,75,120555,75,120613,75,120671,75,120729,75,11412,75,5094,75,5845,75,42199,75,66840,75,1472,108,8739,73,9213,73,65512,73,1633,108,1777,73,66336,108,125127,108,118001,108,120783,73,120793,73,120803,73,120813,73,120823,73,130033,73,65321,73,8544,73,8464,73,8465,73,117982,108,119816,73,119868,73,119920,73,120024,73,120128,73,120180,73,120232,73,120284,73,120336,73,120388,73,120440,73,65356,108,8572,73,8467,108,119845,108,119897,108,119949,108,120001,108,120053,108,120105,73,120157,73,120209,73,120261,73,120313,73,120365,73,120417,73,120469,73,448,73,120496,73,120554,73,120612,73,120670,73,120728,73,11410,73,1030,73,1216,73,1493,108,1503,108,1575,108,126464,108,126592,108,65166,108,65165,108,1994,108,11599,73,5825,73,42226,73,93992,73,66186,124,66313,124,119338,76,8556,76,8466,76,117985,76,119819,76,119871,76,119923,76,120027,76,120079,76,120131,76,120183,76,120235,76,120287,76,120339,76,120391,76,120443,76,11472,76,5086,76,5290,76,42209,76,93974,76,71843,76,71858,76,66587,76,66854,76,65325,77,8559,77,8499,77,117986,77,119820,77,119872,77,119924,77,120028,77,120080,77,120132,77,120184,77,120236,77,120288,77,120340,77,120392,77,120444,77,924,77,120499,77,120557,77,120615,77,120673,77,120731,77,1018,77,11416,77,5047,77,5616,77,5846,77,42207,77,66224,77,66321,77,119847,110,119899,110,119951,110,120003,110,120055,110,120107,110,120159,110,120211,110,120263,110,120315,110,120367,110,120419,110,120471,110,1400,110,1404,110,65326,78,8469,78,117987,78,119821,78,119873,78,119925,78,119977,78,120029,78,120081,78,120185,78,120237,78,120289,78,120341,78,120393,78,120445,78,925,78,120500,78,120558,78,120616,78,120674,78,120732,78,11418,78,42208,78,66835,78,3074,111,3202,111,3330,111,3458,111,2406,111,2662,111,2790,111,3046,111,3174,111,3302,111,3430,111,3664,111,3792,111,4160,111,1637,111,1781,111,65359,111,8500,111,119848,111,119900,111,119952,111,120056,111,120108,111,120160,111,120212,111,120264,111,120316,111,120368,111,120420,111,120472,111,7439,111,7441,111,43837,111,959,111,120528,111,120586,111,120644,111,120702,111,120760,111,963,111,120532,111,120590,111,120648,111,120706,111,120764,111,11423,111,4351,111,1413,111,1505,111,1607,111,126500,111,126564,111,126596,111,65259,111,65260,111,65258,111,65257,111,1726,111,64428,111,64429,111,64427,111,64426,111,1729,111,64424,111,64425,111,64423,111,64422,111,1749,111,3360,111,4125,111,66794,111,71880,111,71895,111,66604,111,1984,79,2534,79,2918,79,12295,79,70864,79,71904,79,118000,79,120782,79,120792,79,120802,79,120812,79,120822,79,130032,79,65327,79,117988,79,119822,79,119874,79,119926,79,119978,79,120030,79,120082,79,120134,79,120186,79,120238,79,120290,79,120342,79,120394,79,120446,79,927,79,120502,79,120560,79,120618,79,120676,79,120734,79,11422,79,1365,79,11604,79,4816,79,2848,79,66754,79,42227,79,71861,79,66194,79,66219,79,66564,79,66838,79,9076,112,65360,112,119849,112,119901,112,119953,112,120005,112,120057,112,120109,112,120161,112,120213,112,120265,112,120317,112,120369,112,120421,112,120473,112,961,112,120530,112,120544,112,120588,112,120602,112,120646,112,120660,112,120704,112,120718,112,120762,112,120776,112,11427,112,65328,80,8473,80,117989,80,119823,80,119875,80,119927,80,119979,80,120031,80,120083,80,120187,80,120239,80,120291,80,120343,80,120395,80,120447,80,929,80,120504,80,120562,80,120620,80,120678,80,120736,80,11426,80,5090,80,5229,80,42193,80,66197,80,119850,113,119902,113,119954,113,120006,113,120058,113,120110,113,120162,113,120214,113,120266,113,120318,113,120370,113,120422,113,120474,113,1307,113,1379,113,1382,113,8474,81,117990,81,119824,81,119876,81,119928,81,119980,81,120032,81,120084,81,120188,81,120240,81,120292,81,120344,81,120396,81,120448,81,11605,81,119851,114,119903,114,119955,114,120007,114,120059,114,120111,114,120163,114,120215,114,120267,114,120319,114,120371,114,120423,114,120475,114,43847,114,43848,114,7462,114,11397,114,43905,114,119318,82,8475,82,8476,82,8477,82,117991,82,119825,82,119877,82,119929,82,120033,82,120189,82,120241,82,120293,82,120345,82,120397,82,120449,82,422,82,5025,82,5074,82,66740,82,5511,82,42211,82,94005,82,65363,115,119852,115,119904,115,119956,115,120008,115,120060,115,120112,115,120164,115,120216,115,120268,115,120320,115,120372,115,120424,115,120476,115,42801,115,445,115,1109,115,43946,115,71873,115,66632,115,65331,83,117992,83,119826,83,119878,83,119930,83,119982,83,120034,83,120086,83,120138,83,120190,83,120242,83,120294,83,120346,83,120398,83,120450,83,1029,83,1359,83,5077,83,5082,83,42210,83,94010,83,66198,83,66592,83,119853,116,119905,116,119957,116,120009,116,120061,116,120113,116,120165,116,120217,116,120269,116,120321,116,120373,116,120425,116,120477,116,8868,84,10201,84,128872,84,65332,84,117993,84,119827,84,119879,84,119931,84,119983,84,120035,84,120087,84,120139,84,120191,84,120243,84,120295,84,120347,84,120399,84,120451,84,932,84,120507,84,120565,84,120623,84,120681,84,120739,84,11430,84,5026,84,42196,84,93962,84,71868,84,66199,84,66225,84,66325,84,119854,117,119906,117,119958,117,120010,117,120062,117,120114,117,120166,117,120218,117,120270,117,120322,117,120374,117,120426,117,120478,117,42911,117,7452,117,43854,117,43858,117,651,117,965,117,120534,117,120592,117,120650,117,120708,117,120766,117,1405,117,66806,117,71896,117,8746,85,8899,85,117994,85,119828,85,119880,85,119932,85,119984,85,120036,85,120088,85,120140,85,120192,85,120244,85,120296,85,120348,85,120400,85,120452,85,1357,85,4608,85,66766,85,5196,85,42228,85,94018,85,71864,85,8744,118,8897,118,65366,118,8564,118,119855,118,119907,118,119959,118,120011,118,120063,118,120115,118,120167,118,120219,118,120271,118,120323,118,120375,118,120427,118,120479,118,7456,118,957,118,120526,118,120584,118,120642,118,120700,118,120758,118,1141,118,1496,118,71430,118,43945,118,71872,118,119309,86,1639,86,1783,86,8548,86,117995,86,119829,86,119881,86,119933,86,119985,86,120037,86,120089,86,120141,86,120193,86,120245,86,120297,86,120349,86,120401,86,120453,86,1140,86,11576,86,5081,86,5167,86,42719,86,42214,86,93960,86,71840,86,66845,86,623,119,119856,119,119908,119,119960,119,120012,119,120064,119,120116,119,120168,119,120220,119,120272,119,120324,119,120376,119,120428,119,120480,119,7457,119,1121,119,1309,119,1377,119,71434,119,71438,119,71439,119,43907,119,71910,87,71919,87,117996,87,119830,87,119882,87,119934,87,119986,87,120038,87,120090,87,120142,87,120194,87,120246,87,120298,87,120350,87,120402,87,120454,87,1308,87,5043,87,5076,87,42218,87,5742,120,10539,120,10540,120,10799,120,65368,120,8569,120,119857,120,119909,120,119961,120,120013,120,120065,120,120117,120,120169,120,120221,120,120273,120,120325,120,120377,120,120429,120,120481,120,5441,120,5501,120,5741,88,9587,88,66338,88,71916,88,65336,88,8553,88,117997,88,119831,88,119883,88,119935,88,119987,88,120039,88,120091,88,120143,88,120195,88,120247,88,120299,88,120351,88,120403,88,120455,88,42931,88,935,88,120510,88,120568,88,120626,88,120684,88,120742,88,11436,88,11613,88,5815,88,42219,88,66192,88,66228,88,66327,88,66855,88,611,121,7564,121,65369,121,119858,121,119910,121,119962,121,120014,121,120066,121,120118,121,120170,121,120222,121,120274,121,120326,121,120378,121,120430,121,120482,121,655,121,7935,121,43866,121,947,121,8509,121,120516,121,120574,121,120632,121,120690,121,120748,121,1199,121,4327,121,71900,121,65337,89,117998,89,119832,89,119884,89,119936,89,119988,89,120040,89,120092,89,120144,89,120196,89,120248,89,120300,89,120352,89,120404,89,120456,89,933,89,978,89,120508,89,120566,89,120624,89,120682,89,120740,89,11432,89,1198,89,5033,89,5053,89,42220,89,94019,89,71844,89,66226,89,119859,122,119911,122,119963,122,120015,122,120067,122,120119,122,120171,122,120223,122,120275,122,120327,122,120379,122,120431,122,120483,122,7458,122,43923,122,71876,122,71909,90,66293,90,65338,90,8484,90,8488,90,117999,90,119833,90,119885,90,119937,90,119989,90,120041,90,120197,90,120249,90,120301,90,120353,90,120405,90,120457,90,918,90,120493,90,120551,90,120609,90,120667,90,120725,90,5059,90,42204,90,71849,90,65282,34,65283,35,65284,36,65285,37,65286,38,65290,42,65291,43,65294,46,65295,47,65296,48,65298,50,65299,51,65300,52,65301,53,65302,54,65303,55,65304,56,65305,57,65308,60,65309,61,65310,62,65312,64,65316,68,65318,70,65319,71,65324,76,65329,81,65330,82,65333,85,65334,86,65335,87,65343,95,65346,98,65348,100,65350,102,65355,107,65357,109,65358,110,65361,113,65362,114,65364,116,65365,117,65367,119,65370,122,65371,123,65373,125,119846,109],\"_default\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8216,96,8217,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"cs\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"de\":[65374,126,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"es\":[8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"fr\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"it\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"ja\":[8211,45,8218,44,65281,33,8216,96,8245,96,180,96,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65292,44,65297,49,65307,59],\"ko\":[8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"pl\":[65374,126,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"pt-BR\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"qps-ploc\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"ru\":[65374,126,8218,44,65306,58,65281,33,8216,96,8245,96,180,96,12494,47,305,105,921,73,1009,112,215,120,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"tr\":[160,32,8211,45,65374,126,8218,44,65306,58,65281,33,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65288,40,65289,41,65292,44,65297,49,65307,59,65311,63],\"zh-hans\":[160,32,65374,126,8218,44,8245,96,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89,65297,49],\"zh-hant\":[8211,45,65374,126,8218,44,180,96,12494,47,1047,51,1073,54,1072,97,1040,65,1068,98,1042,66,1089,99,1057,67,1077,101,1045,69,1053,72,305,105,1050,75,921,73,1052,77,1086,111,1054,79,1009,112,1088,112,1056,80,1075,114,1058,84,215,120,1093,120,1061,88,1091,121,1059,89]}"));
		}
		static {
			this.cache = new xu((t) => {
				const n = t.split(",");
				function r(f) {
					const h = /* @__PURE__ */ new Map();
					for (let g = 0; g < f.length; g += 2) h.set(f[g], f[g + 1]);
					return h;
				}
				function i(f, h) {
					const g = new Map(f);
					for (const [m, d] of h) g.set(m, d);
					return g;
				}
				function s(f, h) {
					if (!f) return h;
					const g = /* @__PURE__ */ new Map();
					for (const [m, d] of f) h.has(m) && g.set(m, d);
					return g;
				}
				const a = this.ambiguousCharacterData.value;
				let o = n.filter((f) => !f.startsWith("_") && Object.hasOwn(a, f));
				o.length === 0 && (o = ["_default"]);
				let l;
				for (const f of o) {
					const h = r(a[f]);
					l = s(l, h);
				}
				const u = i(r(a._common), l);
				return new En(u);
			});
		}
		static getInstance(t) {
			return En.cache.get(Array.from(t).join(","));
		}
		static {
			this._locales = new Rr(() => Object.keys(En.ambiguousCharacterData.value).filter((t) => !t.startsWith("_")));
		}
		static getLocales() {
			return En._locales.value;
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
	}, Cr = class ur {
		static getRawData() {
			return JSON.parse("{\"_common\":[11,12,13,127,847,1564,4447,4448,6068,6069,6155,6156,6157,6158,7355,7356,8192,8193,8194,8195,8196,8197,8198,8199,8200,8201,8202,8204,8205,8206,8207,8234,8235,8236,8237,8238,8239,8287,8288,8289,8290,8291,8292,8293,8294,8295,8296,8297,8298,8299,8300,8301,8302,8303,10240,12644,65024,65025,65026,65027,65028,65029,65030,65031,65032,65033,65034,65035,65036,65037,65038,65039,65279,65440,65520,65521,65522,65523,65524,65525,65526,65527,65528,65532,78844,119155,119156,119157,119158,119159,119160,119161,119162,917504,917505,917506,917507,917508,917509,917510,917511,917512,917513,917514,917515,917516,917517,917518,917519,917520,917521,917522,917523,917524,917525,917526,917527,917528,917529,917530,917531,917532,917533,917534,917535,917536,917537,917538,917539,917540,917541,917542,917543,917544,917545,917546,917547,917548,917549,917550,917551,917552,917553,917554,917555,917556,917557,917558,917559,917560,917561,917562,917563,917564,917565,917566,917567,917568,917569,917570,917571,917572,917573,917574,917575,917576,917577,917578,917579,917580,917581,917582,917583,917584,917585,917586,917587,917588,917589,917590,917591,917592,917593,917594,917595,917596,917597,917598,917599,917600,917601,917602,917603,917604,917605,917606,917607,917608,917609,917610,917611,917612,917613,917614,917615,917616,917617,917618,917619,917620,917621,917622,917623,917624,917625,917626,917627,917628,917629,917630,917631,917760,917761,917762,917763,917764,917765,917766,917767,917768,917769,917770,917771,917772,917773,917774,917775,917776,917777,917778,917779,917780,917781,917782,917783,917784,917785,917786,917787,917788,917789,917790,917791,917792,917793,917794,917795,917796,917797,917798,917799,917800,917801,917802,917803,917804,917805,917806,917807,917808,917809,917810,917811,917812,917813,917814,917815,917816,917817,917818,917819,917820,917821,917822,917823,917824,917825,917826,917827,917828,917829,917830,917831,917832,917833,917834,917835,917836,917837,917838,917839,917840,917841,917842,917843,917844,917845,917846,917847,917848,917849,917850,917851,917852,917853,917854,917855,917856,917857,917858,917859,917860,917861,917862,917863,917864,917865,917866,917867,917868,917869,917870,917871,917872,917873,917874,917875,917876,917877,917878,917879,917880,917881,917882,917883,917884,917885,917886,917887,917888,917889,917890,917891,917892,917893,917894,917895,917896,917897,917898,917899,917900,917901,917902,917903,917904,917905,917906,917907,917908,917909,917910,917911,917912,917913,917914,917915,917916,917917,917918,917919,917920,917921,917922,917923,917924,917925,917926,917927,917928,917929,917930,917931,917932,917933,917934,917935,917936,917937,917938,917939,917940,917941,917942,917943,917944,917945,917946,917947,917948,917949,917950,917951,917952,917953,917954,917955,917956,917957,917958,917959,917960,917961,917962,917963,917964,917965,917966,917967,917968,917969,917970,917971,917972,917973,917974,917975,917976,917977,917978,917979,917980,917981,917982,917983,917984,917985,917986,917987,917988,917989,917990,917991,917992,917993,917994,917995,917996,917997,917998,917999],\"cs\":[173,8203,12288],\"de\":[173,8203,12288],\"es\":[8203,12288],\"fr\":[173,8203,12288],\"it\":[160,173,12288],\"ja\":[173],\"ko\":[173,12288],\"pl\":[173,8203,12288],\"pt-BR\":[173,8203,12288],\"qps-ploc\":[160,173,8203,12288],\"ru\":[173,12288],\"tr\":[160,173,8203,12288],\"zh-hans\":[160,173,8203,12288],\"zh-hant\":[173,12288]}");
		}
		static {
			this._data = void 0;
		}
		static getData() {
			return this._data || (this._data = new Set([...Object.values(ur.getRawData())].flat())), this._data;
		}
		static isInvisibleCharacter(t) {
			return ur.getData().has(t);
		}
		static get codePoints() {
			return ur.getData();
		}
	};
	const Pr = "default", Du = "$initialize";
	var Fu = class {
		constructor(e, t, n, r, i) {
			this.vsWorker = e, this.req = t, this.channel = n, this.method = r, this.args = i, this.type = 0;
		}
	}, cs = class {
		constructor(e, t, n, r) {
			this.vsWorker = e, this.seq = t, this.res = n, this.err = r, this.type = 1;
		}
	}, Vu = class {
		constructor(e, t, n, r, i) {
			this.vsWorker = e, this.req = t, this.channel = n, this.eventName = r, this.arg = i, this.type = 2;
		}
	}, $u = class {
		constructor(e, t, n) {
			this.vsWorker = e, this.req = t, this.event = n, this.type = 3;
		}
	}, Ou = class {
		constructor(e, t) {
			this.vsWorker = e, this.req = t, this.type = 4;
		}
	}, qu = class {
		constructor(e) {
			this._workerId = -1, this._handler = e, this._lastSentReq = 0, this._pendingReplies = Object.create(null), this._pendingEmitters = /* @__PURE__ */ new Map(), this._pendingEvents = /* @__PURE__ */ new Map();
		}
		setWorkerId(e) {
			this._workerId = e;
		}
		async sendMessage(e, t, n) {
			const r = String(++this._lastSentReq);
			return new Promise((i, s) => {
				this._pendingReplies[r] = {
					resolve: i,
					reject: s
				}, this._send(new Fu(this._workerId, r, e, t, n));
			});
		}
		listen(e, t, n) {
			let r = null;
			const i = new Ce({
				onWillAddFirstListener: () => {
					r = String(++this._lastSentReq), this._pendingEmitters.set(r, i), this._send(new Vu(this._workerId, r, e, t, n));
				},
				onDidRemoveLastListener: () => {
					this._pendingEmitters.delete(r), this._send(new Ou(this._workerId, r)), r = null;
				}
			});
			return i.event;
		}
		handleMessage(e) {
			!e || !e.vsWorker || this._workerId !== -1 && e.vsWorker !== this._workerId || this._handleMessage(e);
		}
		createProxyToRemoteChannel(e, t) {
			return new Proxy(Object.create(null), { get: (n, r) => (typeof r == "string" && !n[r] && (fs(r) ? n[r] = (i) => this.listen(e, r, i) : hs(r) ? n[r] = this.listen(e, r, void 0) : r.charCodeAt(0) === 36 && (n[r] = async (...i) => (await t?.(), this.sendMessage(e, r, i)))), n[r]) });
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
					const r = /* @__PURE__ */ new Error();
					r.name = e.err.name, r.message = e.err.message, r.stack = e.err.stack, n = r;
				}
				t.reject(n);
				return;
			}
			t.resolve(e.res);
		}
		_handleRequestMessage(e) {
			const t = e.req;
			this._handler.handleMessage(e.channel, e.method, e.args).then((n) => {
				this._send(new cs(this._workerId, t, n, void 0));
			}, (n) => {
				n.detail instanceof Error && (n.detail = yr(n.detail)), this._send(new cs(this._workerId, t, void 0, yr(n)));
			});
		}
		_handleSubscribeEventMessage(e) {
			const t = e.req, n = this._handler.handleEvent(e.channel, e.eventName, e.arg)((r) => {
				this._send(new $u(this._workerId, t, r));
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
				const r = e.args[n];
				r instanceof ArrayBuffer && t.push(r);
			}
			else e.type === 1 && e.res instanceof ArrayBuffer && t.push(e.res);
			this._handler.sendMessage(e, t);
		}
	};
	function hs(e) {
		return e[0] === "o" && e[1] === "n" && us(e.charCodeAt(2));
	}
	function fs(e) {
		return /^onDynamic/.test(e) && us(e.charCodeAt(9));
	}
	var Bu = class {
		constructor(e, t) {
			this._localChannels = /* @__PURE__ */ new Map(), this._remoteChannels = /* @__PURE__ */ new Map(), this._protocol = new qu({
				sendMessage: (n, r) => {
					e(n, r);
				},
				handleMessage: (n, r, i) => this._handleMessage(n, r, i),
				handleEvent: (n, r, i) => this._handleEvent(n, r, i)
			}), this.requestHandler = t(this);
		}
		onmessage(e) {
			this._protocol.handleMessage(e);
		}
		_handleMessage(e, t, n) {
			if (e === Pr && t === Du) return this.initialize(n[0]);
			const r = e === Pr ? this.requestHandler : this._localChannels.get(e);
			if (!r) return Promise.reject(/* @__PURE__ */ new Error(`Missing channel ${e} on worker thread`));
			const i = r[t];
			if (typeof i != "function") return Promise.reject(/* @__PURE__ */ new Error(`Missing method ${t} on worker thread channel ${e}`));
			try {
				return Promise.resolve(i.apply(r, n));
			} catch (s) {
				return Promise.reject(s);
			}
		}
		_handleEvent(e, t, n) {
			const r = e === Pr ? this.requestHandler : this._localChannels.get(e);
			if (!r) throw new Error(`Missing channel ${e} on worker thread`);
			if (fs(t)) {
				const i = r[t];
				if (typeof i != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
				const s = i.call(r, n);
				if (typeof s != "function") throw new Error(`Missing dynamic event ${t} on request handler.`);
				return s;
			}
			if (hs(t)) {
				const i = r[t];
				if (typeof i != "function") throw new Error(`Missing event ${t} on request handler.`);
				return i;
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
	let ms = !1;
	function Uu(e) {
		if (ms) throw new Error("WebWorker already initialized!");
		ms = !0;
		const t = new Bu((n) => globalThis.postMessage(n), (n) => e(n));
		return globalThis.onmessage = (n) => {
			t.onmessage(n.data);
		}, t;
	}
	var Ke = class {
		constructor(e, t, n, r) {
			this.originalStart = e, this.originalLength = t, this.modifiedStart = n, this.modifiedLength = r;
		}
		getOriginalEnd() {
			return this.originalStart + this.originalLength;
		}
		getModifiedEnd() {
			return this.modifiedStart + this.modifiedLength;
		}
	};
	const gs = typeof Buffer < "u";
	new Rr(() => /* @__PURE__ */ new Uint8Array(256));
	let Ir;
	var ju = class Ml {
		static wrap(t) {
			return gs && !Buffer.isBuffer(t) && (t = Buffer.from(t.buffer, t.byteOffset, t.byteLength)), new Ml(t);
		}
		constructor(t) {
			this.buffer = t, this.byteLength = this.buffer.byteLength;
		}
		toString() {
			return gs ? this.buffer.toString() : (Ir || (Ir = new TextDecoder(void 0, { ignoreBOM: !0 })), Ir.decode(this.buffer));
		}
	};
	const ds = "0123456789abcdef";
	function Wu({ buffer: e }) {
		const t = e.toHex;
		if (typeof t == "function") return t.call(e);
		let n = "";
		for (let r = 0; r < e.length; r++) {
			const i = e[r];
			n += ds[i >>> 4], n += ds[i & 15];
		}
		return n;
	}
	function ps(e, t) {
		return (t << 5) - t + e | 0;
	}
	function zu(e, t) {
		t = ps(149417, t);
		for (let n = 0, r = e.length; n < r; n++) t = ps(e.charCodeAt(n), t);
		return t;
	}
	function Dr(e, t, n = 32) {
		const r = n - t, i = ~((1 << r) - 1);
		return (e << t | (i & e) >>> r) >>> 0;
	}
	function on(e, t = 32) {
		return e instanceof ArrayBuffer ? Wu(ju.wrap(new Uint8Array(e))) : (e >>> 0).toString(16).padStart(t / 4, "0");
	}
	(class Cl {
		static {
			this._bigBlock32 = /* @__PURE__ */ new DataView(/* @__PURE__ */ new ArrayBuffer(320));
		}
		constructor() {
			this._h0 = 0x67452301, this._h1 = 0xefcdab89, this._h2 = 0x98badcfe, this._h3 = 271733878, this._h4 = 0xc3d2e1f0, this._buff = /* @__PURE__ */ new Uint8Array(67), this._buffDV = new DataView(this._buff.buffer), this._buffLen = 0, this._totalLen = 0, this._leftoverHighSurrogate = 0, this._finished = !1;
		}
		update(t) {
			const n = t.length;
			if (n === 0) return;
			const r = this._buff;
			let i = this._buffLen, s = this._leftoverHighSurrogate, a, o;
			for (s !== 0 ? (a = s, o = -1, s = 0) : (a = t.charCodeAt(0), o = 0);;) {
				let l = a;
				if (We(a)) if (o + 1 < n) {
					const u = t.charCodeAt(o + 1);
					xt(u) ? (o++, l = Tr(a, u)) : l = 65533;
				} else {
					s = a;
					break;
				}
				else xt(a) && (l = 65533);
				if (i = this._push(r, i, l), o++, o < n) a = t.charCodeAt(o);
				else break;
			}
			this._buffLen = i, this._leftoverHighSurrogate = s;
		}
		_push(t, n, r) {
			return r < 128 ? t[n++] = r : r < 2048 ? (t[n++] = 192 | (r & 1984) >>> 6, t[n++] = 128 | (r & 63) >>> 0) : r < 65536 ? (t[n++] = 224 | (r & 61440) >>> 12, t[n++] = 128 | (r & 4032) >>> 6, t[n++] = 128 | (r & 63) >>> 0) : (t[n++] = 240 | (r & 1835008) >>> 18, t[n++] = 128 | (r & 258048) >>> 12, t[n++] = 128 | (r & 4032) >>> 6, t[n++] = 128 | (r & 63) >>> 0), n >= 64 && (this._step(), n -= 64, this._totalLen += 64, t[0] = t[64], t[1] = t[65], t[2] = t[66]), n;
		}
		digest() {
			return this._finished || (this._finished = !0, this._leftoverHighSurrogate && (this._leftoverHighSurrogate = 0, this._buffLen = this._push(this._buff, this._buffLen, 65533)), this._totalLen += this._buffLen, this._wrapUp()), on(this._h0) + on(this._h1) + on(this._h2) + on(this._h3) + on(this._h4);
		}
		_wrapUp() {
			this._buff[this._buffLen++] = 128, this._buff.subarray(this._buffLen).fill(0), this._buffLen > 56 && (this._step(), this._buff.fill(0));
			const t = 8 * this._totalLen;
			this._buffDV.setUint32(56, Math.floor(t / 4294967296), !1), this._buffDV.setUint32(60, t % 4294967296, !1), this._step();
		}
		_step() {
			const t = Cl._bigBlock32, n = this._buffDV;
			for (let h = 0; h < 64; h += 4) t.setUint32(h, n.getUint32(h, !1), !1);
			for (let h = 64; h < 320; h += 4) t.setUint32(h, Dr(t.getUint32(h - 12, !1) ^ t.getUint32(h - 32, !1) ^ t.getUint32(h - 56, !1) ^ t.getUint32(h - 64, !1), 1), !1);
			let r = this._h0, i = this._h1, s = this._h2, a = this._h3, o = this._h4, l, u, f;
			for (let h = 0; h < 80; h++) h < 20 ? (l = i & s | ~i & a, u = 0x5a827999) : h < 40 ? (l = i ^ s ^ a, u = 0x6ed9eba1) : h < 60 ? (l = i & s | i & a | s & a, u = 0x8f1bbcdc) : (l = i ^ s ^ a, u = 0xca62c1d6), f = Dr(r, 5) + l + o + u + t.getUint32(h * 4, !1) & 0xffffffff, o = a, a = s, s = Dr(i, 30), i = r, r = f;
			this._h0 = this._h0 + r & 0xffffffff, this._h1 = this._h1 + i & 0xffffffff, this._h2 = this._h2 + s & 0xffffffff, this._h3 = this._h3 + a & 0xffffffff, this._h4 = this._h4 + o & 0xffffffff;
		}
	});
	var bs = class {
		constructor(e) {
			this.source = e;
		}
		getElements() {
			const e = this.source, t = new Int32Array(e.length);
			for (let n = 0, r = e.length; n < r; n++) t[n] = e.charCodeAt(n);
			return t;
		}
	}, vs = class {
		constructor(e) {
			let t = 0;
			for (let r = 0; r < e.length;) {
				const i = e.charCodeAt(r);
				r += We(i) && r + 1 < e.length && xt(e.charCodeAt(r + 1)) ? 2 : 1, t++;
			}
			this.elements = new Int32Array(t), this.offsets = new Int32Array(t + 1);
			let n = 0;
			for (let r = 0; r < e.length; n++) {
				this.offsets[n] = r;
				const i = e.charCodeAt(r);
				if (We(i) && r + 1 < e.length) {
					const s = e.charCodeAt(r + 1);
					if (xt(s)) {
						this.elements[n] = Tr(i, s), r += 2;
						continue;
					}
				}
				this.elements[n] = i, r++;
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
	function Hu(e, t, n) {
		if (!ys(e) && !ys(t)) return new Fr(new bs(e), new bs(t)).ComputeDiff(n).changes;
		const r = new vs(e), i = new vs(t);
		return new Fr(r, i).ComputeDiff(n).changes.map((s) => {
			const a = r.getOffset(s.originalStart), o = r.getOffset(s.originalStart + s.originalLength), l = i.getOffset(s.modifiedStart), u = i.getOffset(s.modifiedStart + s.modifiedLength);
			return {
				originalStart: a,
				originalLength: o - a,
				modifiedStart: l,
				modifiedLength: u - l
			};
		});
	}
	function ys(e) {
		for (let t = 0; t + 1 < e.length; t++) if (We(e.charCodeAt(t)) && xt(e.charCodeAt(t + 1))) return !0;
		return !1;
	}
	var At = class {
		static Assert(e, t) {
			if (!e) throw new Error(t);
		}
	}, Rt = class {
		static Copy(e, t, n, r, i) {
			for (let s = 0; s < i; s++) n[r + s] = e[t + s];
		}
		static Copy2(e, t, n, r, i) {
			for (let s = 0; s < i; s++) n[r + s] = e[t + s];
		}
	}, ws = class {
		constructor() {
			this.m_changes = [], this.m_originalStart = 0x40000000, this.m_modifiedStart = 0x40000000, this.m_originalCount = 0, this.m_modifiedCount = 0;
		}
		MarkNextChange() {
			(this.m_originalCount > 0 || this.m_modifiedCount > 0) && this.m_changes.push(new Ke(this.m_originalStart, this.m_originalCount, this.m_modifiedStart, this.m_modifiedCount)), this.m_originalCount = 0, this.m_modifiedCount = 0, this.m_originalStart = 0x40000000, this.m_modifiedStart = 0x40000000;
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
	}, Fr = class Yt {
		constructor(t, n, r = null) {
			this.ContinueProcessingPredicate = r, this._originalSequence = t, this._modifiedSequence = n;
			const [i, s, a] = Yt._getElements(t), [o, l, u] = Yt._getElements(n);
			this._hasStrings = a && u, this._originalStringElements = i, this._originalElementsOrHash = s, this._modifiedStringElements = o, this._modifiedElementsOrHash = l, this.m_forwardHistory = [], this.m_reverseHistory = [];
		}
		static _isStringArray(t) {
			return t.length > 0 && typeof t[0] == "string";
		}
		static _getElements(t) {
			const n = t.getElements();
			if (Yt._isStringArray(n)) {
				const r = new Int32Array(n.length);
				for (let i = 0, s = n.length; i < s; i++) r[i] = zu(n[i], 0);
				return [
					n,
					r,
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
			return this.ElementsAreEqual(t, n) ? Yt._getStrictElement(this._originalSequence, t) === Yt._getStrictElement(this._modifiedSequence, n) : !1;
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
		_ComputeDiff(t, n, r, i, s) {
			const a = [!1];
			let o = this.ComputeDiffRecursive(t, n, r, i, a);
			return s && (o = this.PrettifyChanges(o)), {
				quitEarly: a[0],
				changes: o
			};
		}
		ComputeDiffRecursive(t, n, r, i, s) {
			for (s[0] = !1; t <= n && r <= i && this.ElementsAreEqual(t, r);) t++, r++;
			for (; n >= t && i >= r && this.ElementsAreEqual(n, i);) n--, i--;
			if (t > n || r > i) {
				let h;
				return r <= i ? (At.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), h = [new Ke(t, 0, r, i - r + 1)]) : t <= n ? (At.Assert(r === i + 1, "modifiedStart should only be one more than modifiedEnd"), h = [new Ke(t, n - t + 1, r, 0)]) : (At.Assert(t === n + 1, "originalStart should only be one more than originalEnd"), At.Assert(r === i + 1, "modifiedStart should only be one more than modifiedEnd"), h = []), h;
			}
			const a = [0], o = [0], l = this.ComputeRecursionPoint(t, n, r, i, a, o, s), u = a[0], f = o[0];
			if (l !== null) return l;
			if (!s[0]) {
				const h = this.ComputeDiffRecursive(t, u, r, f, s);
				let g = [];
				return s[0] ? g = [new Ke(u + 1, n - (u + 1) + 1, f + 1, i - (f + 1) + 1)] : g = this.ComputeDiffRecursive(u + 1, n, f + 1, i, s), this.ConcatenateChanges(h, g);
			}
			return [new Ke(t, n - t + 1, r, i - r + 1)];
		}
		WALKTRACE(t, n, r, i, s, a, o, l, u, f, h, g, m, d, p, v, w, L) {
			let b = null, S = null, y = new ws(), _ = n, N = r, A = m[0] - v[0] - i, P = -0x40000000, V = this.m_forwardHistory.length - 1;
			do {
				const k = A + t;
				k === _ || k < N && u[k - 1] < u[k + 1] ? (h = u[k + 1], d = h - A - i, h < P && y.MarkNextChange(), P = h, y.AddModifiedElement(h + 1, d), A = k + 1 - t) : (h = u[k - 1] + 1, d = h - A - i, h < P && y.MarkNextChange(), P = h - 1, y.AddOriginalElement(h, d + 1), A = k - 1 - t), V >= 0 && (u = this.m_forwardHistory[V], t = u[0], _ = 1, N = u.length - 1);
			} while (--V >= -1);
			if (b = y.getReverseChanges(), L[0]) {
				let k = m[0] + 1, E = v[0] + 1;
				if (b !== null && b.length > 0) {
					const M = b[b.length - 1];
					k = Math.max(k, M.getOriginalEnd()), E = Math.max(E, M.getModifiedEnd());
				}
				S = [new Ke(k, g - k + 1, E, p - E + 1)];
			} else {
				y = new ws(), _ = a, N = o, A = m[0] - v[0] - l, P = 0x40000000, V = w ? this.m_reverseHistory.length - 1 : this.m_reverseHistory.length - 2;
				do {
					const k = A + s;
					k === _ || k < N && f[k - 1] >= f[k + 1] ? (h = f[k + 1] - 1, d = h - A - l, h > P && y.MarkNextChange(), P = h + 1, y.AddOriginalElement(h + 1, d + 1), A = k + 1 - s) : (h = f[k - 1], d = h - A - l, h > P && y.MarkNextChange(), P = h, y.AddModifiedElement(h + 1, d + 1), A = k - 1 - s), V >= 0 && (f = this.m_reverseHistory[V], s = f[0], _ = 1, N = f.length - 1);
				} while (--V >= -1);
				S = y.getChanges();
			}
			return this.ConcatenateChanges(b, S);
		}
		ComputeRecursionPoint(t, n, r, i, s, a, o) {
			let l = 0, u = 0, f = 0, h = 0, g = 0, m = 0;
			t--, r--, s[0] = 0, a[0] = 0, this.m_forwardHistory = [], this.m_reverseHistory = [];
			const d = n - t + (i - r), p = d + 1, v = new Int32Array(p), w = new Int32Array(p), L = i - r, b = n - t, S = t - r, y = n - i, _ = (b - L) % 2 === 0;
			v[L] = t, w[b] = n, o[0] = !1;
			for (let N = 1; N <= d / 2 + 1; N++) {
				let A = 0, P = 0;
				f = this.ClipDiagonalBound(L - N, N, L, p), h = this.ClipDiagonalBound(L + N, N, L, p);
				for (let k = f; k <= h; k += 2) {
					k === f || k < h && v[k - 1] < v[k + 1] ? l = v[k + 1] : l = v[k - 1] + 1, u = l - (k - L) - S;
					const E = l;
					for (; l < n && u < i && this.ElementsAreEqual(l + 1, u + 1);) l++, u++;
					if (v[k] = l, l + u > A + P && (A = l, P = u), !_ && Math.abs(k - b) <= N - 1 && l >= w[k]) return s[0] = l, a[0] = u, E <= w[k] && N <= 1448 ? this.WALKTRACE(L, f, h, S, b, g, m, y, v, w, l, n, s, u, i, a, _, o) : null;
				}
				const V = (A - t + (P - r) - N) / 2;
				if (this.ContinueProcessingPredicate !== null && !this.ContinueProcessingPredicate(A, V)) return o[0] = !0, s[0] = A, a[0] = P, V > 0 && N <= 1448 ? this.WALKTRACE(L, f, h, S, b, g, m, y, v, w, l, n, s, u, i, a, _, o) : (t++, r++, [new Ke(t, n - t + 1, r, i - r + 1)]);
				g = this.ClipDiagonalBound(b - N, N, b, p), m = this.ClipDiagonalBound(b + N, N, b, p);
				for (let k = g; k <= m; k += 2) {
					k === g || k < m && w[k - 1] >= w[k + 1] ? l = w[k + 1] - 1 : l = w[k - 1], u = l - (k - b) - y;
					const E = l;
					for (; l > t && u > r && this.ElementsAreEqual(l, u);) l--, u--;
					if (w[k] = l, _ && Math.abs(k - L) <= N && l <= v[k]) return s[0] = l, a[0] = u, E >= v[k] && N <= 1448 ? this.WALKTRACE(L, f, h, S, b, g, m, y, v, w, l, n, s, u, i, a, _, o) : null;
				}
				if (N <= 1447) {
					let k = new Int32Array(h - f + 2);
					k[0] = L - f + 1, Rt.Copy2(v, f, k, 1, h - f + 1), this.m_forwardHistory.push(k), k = new Int32Array(m - g + 2), k[0] = b - g + 1, Rt.Copy2(w, g, k, 1, m - g + 1), this.m_reverseHistory.push(k);
				}
			}
			return this.WALKTRACE(L, f, h, S, b, g, m, y, v, w, l, n, s, u, i, a, _, o);
		}
		PrettifyChanges(t) {
			for (let n = 0; n < t.length; n++) {
				const r = t[n], i = n < t.length - 1 ? t[n + 1].originalStart : this._originalElementsOrHash.length, s = n < t.length - 1 ? t[n + 1].modifiedStart : this._modifiedElementsOrHash.length, a = r.originalLength > 0, o = r.modifiedLength > 0;
				for (; r.originalStart + r.originalLength < i && r.modifiedStart + r.modifiedLength < s && (!a || this.OriginalElementsAreEqual(r.originalStart, r.originalStart + r.originalLength)) && (!o || this.ModifiedElementsAreEqual(r.modifiedStart, r.modifiedStart + r.modifiedLength));) {
					const u = this.ElementsAreStrictEqual(r.originalStart, r.modifiedStart);
					if (this.ElementsAreStrictEqual(r.originalStart + r.originalLength, r.modifiedStart + r.modifiedLength) && !u) break;
					r.originalStart++, r.modifiedStart++;
				}
				const l = [null];
				if (n < t.length - 1 && this.ChangesOverlap(t[n], t[n + 1], l)) {
					t[n] = l[0], t.splice(n + 1, 1), n--;
					continue;
				}
			}
			for (let n = t.length - 1; n >= 0; n--) {
				const r = t[n];
				let i = 0, s = 0;
				if (n > 0) {
					const h = t[n - 1];
					i = h.originalStart + h.originalLength, s = h.modifiedStart + h.modifiedLength;
				}
				const a = r.originalLength > 0, o = r.modifiedLength > 0;
				let l = 0, u = this._boundaryScore(r.originalStart, r.originalLength, r.modifiedStart, r.modifiedLength);
				for (let h = 1;; h++) {
					const g = r.originalStart - h, m = r.modifiedStart - h;
					if (g < i || m < s || a && !this.OriginalElementsAreEqual(g, g + r.originalLength) || o && !this.ModifiedElementsAreEqual(m, m + r.modifiedLength)) break;
					const d = (g === i && m === s ? 5 : 0) + this._boundaryScore(g, r.originalLength, m, r.modifiedLength);
					d > u && (u = d, l = h);
				}
				r.originalStart -= l, r.modifiedStart -= l;
				const f = [null];
				if (n > 0 && this.ChangesOverlap(t[n - 1], t[n], f)) {
					t[n - 1] = f[0], t.splice(n, 1), n++;
					continue;
				}
			}
			if (this._hasStrings) for (let n = 1, r = t.length; n < r; n++) {
				const i = t[n - 1], s = t[n], a = s.originalStart - i.originalStart - i.originalLength, o = i.originalStart, l = s.originalStart + s.originalLength, u = l - o, f = i.modifiedStart, h = s.modifiedStart + s.modifiedLength, g = h - f;
				if (a < 5 && u < 20 && g < 20) {
					const m = this._findBetterContiguousSequence(o, u, f, g, a);
					if (m) {
						const [d, p] = m;
						(d !== i.originalStart + i.originalLength || p !== i.modifiedStart + i.modifiedLength) && (i.originalLength = d - i.originalStart, i.modifiedLength = p - i.modifiedStart, s.originalStart = d + a, s.modifiedStart = p + a, s.originalLength = l - s.originalStart, s.modifiedLength = h - s.modifiedStart);
					}
				}
			}
			return t;
		}
		_findBetterContiguousSequence(t, n, r, i, s) {
			if (n < s || i < s) return null;
			const a = t + n - s + 1, o = r + i - s + 1;
			let l = 0, u = 0, f = 0;
			for (let h = t; h < a; h++) for (let g = r; g < o; g++) {
				const m = this._contiguousSequenceScore(h, g, s);
				m > 0 && m > l && (l = m, u = h, f = g);
			}
			return l > 0 ? [u, f] : null;
		}
		_contiguousSequenceScore(t, n, r) {
			let i = 0;
			for (let s = 0; s < r; s++) {
				if (!this.ElementsAreEqual(t + s, n + s)) return 0;
				i += this._originalStringElements[t + s].length;
			}
			return i;
		}
		_OriginalIsBoundary(t) {
			return t <= 0 || t >= this._originalElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._originalStringElements[t]);
		}
		_OriginalRegionIsBoundary(t, n) {
			if (this._OriginalIsBoundary(t) || this._OriginalIsBoundary(t - 1)) return !0;
			if (n > 0) {
				const r = t + n;
				if (this._OriginalIsBoundary(r - 1) || this._OriginalIsBoundary(r)) return !0;
			}
			return !1;
		}
		_ModifiedIsBoundary(t) {
			return t <= 0 || t >= this._modifiedElementsOrHash.length - 1 ? !0 : this._hasStrings && /^\s*$/.test(this._modifiedStringElements[t]);
		}
		_ModifiedRegionIsBoundary(t, n) {
			if (this._ModifiedIsBoundary(t) || this._ModifiedIsBoundary(t - 1)) return !0;
			if (n > 0) {
				const r = t + n;
				if (this._ModifiedIsBoundary(r - 1) || this._ModifiedIsBoundary(r)) return !0;
			}
			return !1;
		}
		_boundaryScore(t, n, r, i) {
			return (this._OriginalRegionIsBoundary(t, n) ? 1 : 0) + (this._ModifiedRegionIsBoundary(r, i) ? 1 : 0);
		}
		ConcatenateChanges(t, n) {
			const r = [];
			if (t.length === 0 || n.length === 0) return n.length > 0 ? n : t;
			if (this.ChangesOverlap(t[t.length - 1], n[0], r)) {
				const i = new Array(t.length + n.length - 1);
				return Rt.Copy(t, 0, i, 0, t.length - 1), i[t.length - 1] = r[0], Rt.Copy(n, 1, i, t.length, n.length - 1), i;
			} else {
				const i = new Array(t.length + n.length);
				return Rt.Copy(t, 0, i, 0, t.length), Rt.Copy(n, 0, i, t.length, n.length), i;
			}
		}
		ChangesOverlap(t, n, r) {
			if (At.Assert(t.originalStart <= n.originalStart, "Left change is not less than or equal to right change"), At.Assert(t.modifiedStart <= n.modifiedStart, "Left change is not less than or equal to right change"), t.originalStart + t.originalLength >= n.originalStart || t.modifiedStart + t.modifiedLength >= n.modifiedStart) {
				const i = t.originalStart;
				let s = t.originalLength;
				const a = t.modifiedStart;
				let o = t.modifiedLength;
				return t.originalStart + t.originalLength >= n.originalStart && (s = n.originalStart + n.originalLength - t.originalStart), t.modifiedStart + t.modifiedLength >= n.modifiedStart && (o = n.modifiedStart + n.modifiedLength - t.modifiedStart), r[0] = new Ke(i, s, a, o), !0;
			} else return r[0] = null, !1;
		}
		ClipDiagonalBound(t, n, r, i) {
			if (t >= 0 && t < i) return t;
			const s = r, a = i - r - 1, o = n % 2 === 0;
			return t < 0 ? o === (s % 2 === 0) ? 0 : 1 : o === (a % 2 === 0) ? i - 1 : i - 2;
		}
	}, J = class vt {
		constructor(t, n) {
			this.lineNumber = t, this.column = n;
		}
		with(t = this.lineNumber, n = this.column) {
			return t === this.lineNumber && n === this.column ? this : new vt(t, n);
		}
		delta(t = 0, n = 0) {
			return this.with(Math.max(1, this.lineNumber + t), Math.max(1, this.column + n));
		}
		equals(t) {
			return vt.equals(this, t);
		}
		static equals(t, n) {
			return !t && !n ? !0 : !!t && !!n && t.lineNumber === n.lineNumber && t.column === n.column;
		}
		isBefore(t) {
			return vt.isBefore(this, t);
		}
		static isBefore(t, n) {
			return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column < n.column;
		}
		isBeforeOrEqual(t) {
			return vt.isBeforeOrEqual(this, t);
		}
		static isBeforeOrEqual(t, n) {
			return t.lineNumber < n.lineNumber ? !0 : n.lineNumber < t.lineNumber ? !1 : t.column <= n.column;
		}
		static compare(t, n) {
			const r = t.lineNumber | 0, i = n.lineNumber | 0;
			return r === i ? (t.column | 0) - (n.column | 0) : r - i;
		}
		clone() {
			return new vt(this.lineNumber, this.column);
		}
		toString() {
			return "(" + this.lineNumber + "," + this.column + ")";
		}
		static lift(t) {
			return new vt(t.lineNumber, t.column);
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
	}, U = class re {
		constructor(t, n, r, i) {
			t > r || t === r && n > i ? (this.startLineNumber = r, this.startColumn = i, this.endLineNumber = t, this.endColumn = n) : (this.startLineNumber = t, this.startColumn = n, this.endLineNumber = r, this.endColumn = i);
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
			let r, i, s, a;
			return n.startLineNumber < t.startLineNumber ? (r = n.startLineNumber, i = n.startColumn) : n.startLineNumber === t.startLineNumber ? (r = n.startLineNumber, i = Math.min(n.startColumn, t.startColumn)) : (r = t.startLineNumber, i = t.startColumn), n.endLineNumber > t.endLineNumber ? (s = n.endLineNumber, a = n.endColumn) : n.endLineNumber === t.endLineNumber ? (s = n.endLineNumber, a = Math.max(n.endColumn, t.endColumn)) : (s = t.endLineNumber, a = t.endColumn), new re(r, i, s, a);
		}
		intersectRanges(t) {
			return re.intersectRanges(this, t);
		}
		static intersectRanges(t, n) {
			let r = t.startLineNumber, i = t.startColumn, s = t.endLineNumber, a = t.endColumn;
			const o = n.startLineNumber, l = n.startColumn, u = n.endLineNumber, f = n.endColumn;
			return r < o ? (r = o, i = l) : r === o && (i = Math.max(i, l)), s > u ? (s = u, a = f) : s === u && (a = Math.min(a, f)), r > s || r === s && i > a ? null : new re(r, i, s, a);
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
				const r = t.startLineNumber | 0, i = n.startLineNumber | 0;
				if (r === i) {
					const s = t.startColumn | 0, a = n.startColumn | 0;
					if (s === a) {
						const o = t.endLineNumber | 0, l = n.endLineNumber | 0;
						return o === l ? (t.endColumn | 0) - (n.endColumn | 0) : o - l;
					}
					return s - a;
				}
				return r - i;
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
	function Ls(e) {
		return e < 0 ? 0 : e > 255 ? 255 : e | 0;
	}
	function Et(e) {
		return e < 0 ? 0 : e > 0xffffffff ? 0xffffffff : e | 0;
	}
	var Gu = class Pl {
		constructor(t) {
			const n = Ls(t);
			this._defaultValue = n, this._asciiMap = Pl._createAsciiMap(n), this._map = /* @__PURE__ */ new Map();
		}
		static _createAsciiMap(t) {
			const n = /* @__PURE__ */ new Uint8Array(256);
			return n.fill(t), n;
		}
		set(t, n) {
			const r = Ls(n);
			t >= 0 && t < 256 ? this._asciiMap[t] = r : this._map.set(t, r);
		}
		get(t) {
			return t >= 0 && t < 256 ? this._asciiMap[t] : this._map.get(t) || this._defaultValue;
		}
		clear() {
			this._asciiMap.fill(this._defaultValue), this._map.clear();
		}
	}, Ju = class {
		constructor(e, t, n) {
			const r = new Uint8Array(e * t);
			for (let i = 0, s = e * t; i < s; i++) r[i] = n;
			this._data = r, this.rows = e, this.cols = t;
		}
		get(e, t) {
			return this._data[e * this.cols + t];
		}
		set(e, t, n) {
			this._data[e * this.cols + t] = n;
		}
	}, Xu = class {
		constructor(e) {
			let t = 0, n = 0;
			for (let i = 0, s = e.length; i < s; i++) {
				const [a, o, l] = e[i];
				o > t && (t = o), a > n && (n = a), l > n && (n = l);
			}
			t++, n++;
			const r = new Ju(n, t, 0);
			for (let i = 0, s = e.length; i < s; i++) {
				const [a, o, l] = e[i];
				r.set(a, o, l);
			}
			this._states = r, this._maxCharCode = t;
		}
		nextState(e, t) {
			return t < 0 || t >= this._maxCharCode ? 0 : this._states.get(e, t);
		}
	};
	let Vr = null;
	function Qu() {
		return Vr === null && (Vr = new Xu([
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
		])), Vr;
	}
	let ln = null;
	function Zu() {
		if (ln === null) {
			ln = new Gu(0);
			const e = ` 	<>'"、。｡､，．：；‘〈「『〔（［｛｢｣｝］）〕』」〉’｀～…|`;
			for (let n = 0; n < 36; n++) ln.set(e.charCodeAt(n), 1);
			const t = ".,;:";
			for (let n = 0; n < 4; n++) ln.set(t.charCodeAt(n), 2);
		}
		return ln;
	}
	var Yu = class ji {
		static _createLink(t, n, r, i, s) {
			let a = s - 1;
			do {
				const o = n.charCodeAt(a);
				if (t.get(o) !== 2) break;
				a--;
			} while (a > i);
			if (i > 0) {
				const o = n.charCodeAt(i - 1), l = n.charCodeAt(a);
				(o === 40 && l === 41 || o === 91 && l === 93 || o === 123 && l === 125) && a--;
			}
			return {
				range: {
					startLineNumber: r,
					startColumn: i + 1,
					endLineNumber: r,
					endColumn: a + 2
				},
				url: n.substring(i, a + 1)
			};
		}
		static computeLinks(t, n = Qu()) {
			const r = Zu(), i = [];
			for (let s = 1, a = t.getLineCount(); s <= a; s++) {
				const o = t.getLineContent(s), l = o.length;
				let u = 0, f = 0, h = 0, g = 1, m = !1, d = !1, p = !1, v = !1;
				for (; u < l;) {
					let w = !1;
					const L = o.charCodeAt(u);
					if (g === 13) {
						let b;
						switch (L) {
							case 40:
								m = !0, b = 0;
								break;
							case 41:
								b = m ? 0 : 1;
								break;
							case 91:
								p = !0, d = !0, b = 0;
								break;
							case 93:
								p = !1, b = d ? 0 : 1;
								break;
							case 123:
								v = !0, b = 0;
								break;
							case 125:
								b = v ? 0 : 1;
								break;
							case 39:
							case 34:
							case 96:
								h === L ? b = 1 : h === 39 || h === 34 || h === 96 ? b = 0 : b = 1;
								break;
							case 42:
								b = h === 42 ? 1 : 0;
								break;
							case 32:
								b = p ? 0 : 1;
								break;
							default: b = r.get(L);
						}
						b === 1 && (i.push(ji._createLink(r, o, s, f, u)), w = !0);
					} else if (g === 12) {
						let b;
						L === 91 ? (d = !0, b = 0) : b = r.get(L), b === 1 ? w = !0 : g = 13;
					} else g = n.nextState(g, L), g === 0 && (w = !0);
					w && (g = 1, m = !1, d = !1, v = !1, f = u + 1, h = L), u++;
				}
				g === 13 && i.push(ji._createLink(r, o, s, f, l));
			}
			return i;
		}
	};
	function Ku(e) {
		return !e || typeof e.getLineCount != "function" || typeof e.getLineContent != "function" ? [] : Yu.computeLinks(e);
	}
	var ec = class Il {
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
			this.INSTANCE = new Il();
		}
		navigateValueSet(t, n, r, i, s) {
			if (t && n) {
				const a = this.doNavigateValueSet(n, s);
				if (a) return {
					range: t,
					value: a
				};
			}
			if (r && i) {
				const a = this.doNavigateValueSet(i, s);
				if (a) return {
					range: r,
					value: a
				};
			}
			return null;
		}
		doNavigateValueSet(t, n) {
			const r = this.numberReplace(t, n);
			return r !== null ? r : this.textReplace(t, n);
		}
		numberReplace(t, n) {
			const r = Math.pow(10, t.length - (t.lastIndexOf(".") + 1));
			let i = Number(t);
			const s = parseFloat(t);
			return !isNaN(i) && !isNaN(s) && i === s ? i === 0 && !n ? null : (i = Math.floor(i * r), i += n ? r : -r, String(i / r)) : null;
		}
		textReplace(t, n) {
			return this.valueSetsReplace(this._defaultValueSet, t, n);
		}
		valueSetsReplace(t, n, r) {
			let i = null;
			for (let s = 0, a = t.length; i === null && s < a; s++) i = this.valueSetReplace(t[s], n, r);
			return i;
		}
		valueSetReplace(t, n, r) {
			let i = t.indexOf(n);
			return i >= 0 ? (i += r ? 1 : -1, i < 0 ? i = t.length - 1 : i %= t.length, t[i]) : null;
		}
	};
	const Ns = Object.freeze(function(e, t) {
		const n = setTimeout(e.bind(t), 0);
		return { dispose() {
			clearTimeout(n);
		} };
	});
	var On;
	(function(e) {
		function t(s) {
			return s === e.None || s === e.Cancelled || s instanceof un ? !0 : !s || typeof s != "object" ? !1 : typeof s.isCancellationRequested == "boolean" && typeof s.onCancellationRequested == "function";
		}
		e.isCancellationToken = t, e.None = Object.freeze({
			isCancellationRequested: !1,
			onCancellationRequested: an.None
		}), e.Cancelled = Object.freeze({
			isCancellationRequested: !0,
			onCancellationRequested: Ns
		});
		function n(s) {
			if (s.isCancellationRequested) throw new nn();
		}
		e.throwIfCanceled = n;
		function r(s, a) {
			if (s.some((f) => f.isCancellationRequested)) return e.Cancelled;
			const o = [...new Set(s.filter((f) => f !== e.None))];
			if (o.length < 2) return o[0] ?? e.None;
			const l = new Ss();
			a.add(Nt(() => {
				l.token.isCancellationRequested || l.dispose();
			}));
			const u = a.add(new In());
			for (const f of o) u.add(f.onCancellationRequested(() => {
				u.dispose(), l.cancel();
			}));
			return l.token;
		}
		e.any = r;
		function i(s, a) {
			if (s.aborted) return e.Cancelled;
			const o = a.add(new un());
			return a.add(an.once(an.fromDOMEventEmitter(s, "abort"))(() => o.cancel())), o;
		}
		e.fromAbortSignal = i, e.toAbortSignal = (s, a) => {
			if (s === e.None) return new AbortController().signal;
			if (s.isCancellationRequested) return AbortSignal.abort(new nn());
			const o = new AbortController();
			return a.add(s.onCancellationRequested(() => o.abort(new nn()))), o.signal;
		};
	})(On || (On = {}));
	var un = class {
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
			return this._isCancelled ? Ns : (this._emitter || (this._emitter = new Ce()), this._emitter.event);
		}
		dispose() {
			this._emitter && (this._emitter.dispose(), this._emitter = null);
		}
	}, Ss = class {
		constructor(e) {
			this._token = void 0, this._parentListener = void 0, this._parentListener = e && e.onCancellationRequested(this.cancel, this);
		}
		get token() {
			return this._token || (this._token = new un()), this._token;
		}
		cancel() {
			this._token ? this._token instanceof un && this._token.cancel() : this._token = On.Cancelled;
		}
		dispose(e = !1) {
			e && this.cancel(), this._parentListener?.dispose(), this._token ? this._token instanceof un && this._token.dispose() : this._token = On.None;
		}
	}, $r = class {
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
	const qn = new $r(), Or = new $r(), qr = new $r(), tc = new Array(230), nc = Object.create(null), rc = Object.create(null), _s = [];
	for (let e = 0; e <= 193; e++) _s[e] = -1;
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
		], n = [], r = [];
		for (const i of t) {
			const [s, a, o, l, u, f, h, g, m] = i;
			if (r[a] || (r[a] = !0, nc[o] = a, rc[o.toLowerCase()] = a, s && (_s[a] = l)), !n[l]) {
				if (n[l] = !0, !u) throw new Error(`String representation missing for key code ${l} around scan code ${o}`);
				qn.define(l, u), Or.define(l, g || u), qr.define(l, m || g || u);
			}
			f && (tc[f] = l);
		}
	})();
	var xs;
	(function(e) {
		function t(o) {
			return qn.keyCodeToStr(o);
		}
		e.toString = t;
		function n(o) {
			return qn.strToKeyCode(o);
		}
		e.fromString = n;
		function r(o) {
			return Or.keyCodeToStr(o);
		}
		e.toUserSettingsUS = r;
		function i(o) {
			return qr.keyCodeToStr(o);
		}
		e.toUserSettingsGeneral = i;
		function s(o) {
			return Or.strToKeyCode(o) || qr.strToKeyCode(o);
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
			return qn.keyCodeToStr(o);
		}
		e.toElectronAccelerator = a;
	})(xs || (xs = {}));
	function ic(e, t) {
		return (e | (t & 65535) << 16 >>> 0) >>> 0;
	}
	const sc = 65, ac = 97, oc = 90, lc = 122, lt = 46, ce = 47, we = 92, ze = 58, uc = 63;
	var As = class extends Error {
		constructor(e, t, n) {
			let r;
			typeof t == "string" && t.indexOf("not ") === 0 ? (r = "must not be", t = t.replace(/^not /, "")) : r = "must be";
			let i = `The "${e}" ${e.indexOf(".") !== -1 ? "property" : "argument"} ${r} of type ${t}`;
			i += `. Received type ${typeof n}`, super(i), this.code = "ERR_INVALID_ARG_TYPE";
		}
	};
	function cc(e, t) {
		if (e === null || typeof e != "object") throw new As(t, "Object", e);
	}
	function te(e, t) {
		if (typeof e != "string") throw new As(t, "string", e);
	}
	const He = mu === "win32";
	function W(e) {
		return e === ce || e === we;
	}
	function Br(e) {
		return e === ce;
	}
	function Ge(e) {
		return e >= sc && e <= oc || e >= ac && e <= lc;
	}
	function Bn(e, t, n, r) {
		let i = "", s = 0, a = -1, o = 0, l = 0;
		for (let u = 0; u <= e.length; ++u) {
			if (u < e.length) l = e.charCodeAt(u);
			else {
				if (r(l)) break;
				l = ce;
			}
			if (r(l)) {
				if (!(a === u - 1 || o === 1)) if (o === 2) {
					if (i.length < 2 || s !== 2 || i.charCodeAt(i.length - 1) !== lt || i.charCodeAt(i.length - 2) !== lt) {
						if (i.length > 2) {
							const f = i.lastIndexOf(n);
							f === -1 ? (i = "", s = 0) : (i = i.slice(0, f), s = i.length - 1 - i.lastIndexOf(n)), a = u, o = 0;
							continue;
						} else if (i.length !== 0) {
							i = "", s = 0, a = u, o = 0;
							continue;
						}
					}
					t && (i += i.length > 0 ? `${n}..` : "..", s = 2);
				} else i.length > 0 ? i += `${n}${e.slice(a + 1, u)}` : i = e.slice(a + 1, u), s = u - a - 1;
				a = u, o = 0;
			} else l === lt && o !== -1 ? ++o : o = -1;
		}
		return i;
	}
	function hc(e) {
		return e ? `${e[0] === "." ? "" : "."}${e}` : "";
	}
	function Rs(e, t) {
		cc(t, "pathObject");
		const n = t.dir || t.root, r = t.base || `${t.name || ""}${hc(t.ext)}`;
		return n ? n === t.root ? `${n}${r}` : `${n}${e}${r}` : r;
	}
	const ge = {
		resolve(...e) {
			let t = "", n = "", r = !1;
			for (let i = e.length - 1; i >= -1; i--) {
				let s;
				if (i >= 0) {
					if (s = e[i], te(s, `paths[${i}]`), s.length === 0) continue;
				} else t.length === 0 ? s = $n() : (s = ns[`=${t}`] || $n(), (s === void 0 || s.slice(0, 2).toLowerCase() !== t.toLowerCase() && s.charCodeAt(2) === we) && (s = `${t}\\`));
				const a = s.length;
				let o = 0, l = "", u = !1;
				const f = s.charCodeAt(0);
				if (a === 1) W(f) && (o = 1, u = !0);
				else if (W(f)) if (u = !0, W(s.charCodeAt(1))) {
					let h = 2, g = h;
					for (; h < a && !W(s.charCodeAt(h));) h++;
					if (h < a && h !== g) {
						const m = s.slice(g, h);
						for (g = h; h < a && W(s.charCodeAt(h));) h++;
						if (h < a && h !== g) {
							for (g = h; h < a && !W(s.charCodeAt(h));) h++;
							(h === a || h !== g) && (l = `\\\\${m}\\${s.slice(g, h)}`, o = h);
						}
					}
				} else o = 1;
				else Ge(f) && s.charCodeAt(1) === ze && (l = s.slice(0, 2), o = 2, a > 2 && W(s.charCodeAt(2)) && (u = !0, o = 3));
				if (l.length > 0) if (t.length > 0) {
					if (l.toLowerCase() !== t.toLowerCase()) continue;
				} else t = l;
				if (r) {
					if (t.length > 0) break;
				} else if (n = `${s.slice(o)}\\${n}`, r = u, u && t.length > 0) break;
			}
			return n = Bn(n, !r, "\\", W), r ? `${t}\\${n}` : `${t}${n}` || ".";
		},
		normalize(e) {
			te(e, "path");
			const t = e.length;
			if (t === 0) return ".";
			let n = 0, r, i = !1;
			const s = e.charCodeAt(0);
			if (t === 1) return Br(s) ? "\\" : e;
			if (W(s)) if (i = !0, W(e.charCodeAt(1))) {
				let o = 2, l = o;
				for (; o < t && !W(e.charCodeAt(o));) o++;
				if (o < t && o !== l) {
					const u = e.slice(l, o);
					for (l = o; o < t && W(e.charCodeAt(o));) o++;
					if (o < t && o !== l) {
						for (l = o; o < t && !W(e.charCodeAt(o));) o++;
						if (o === t) return `\\\\${u}\\${e.slice(l)}\\`;
						o !== l && (r = `\\\\${u}\\${e.slice(l, o)}`, n = o);
					}
				}
			} else n = 1;
			else Ge(s) && e.charCodeAt(1) === ze && (r = e.slice(0, 2), n = 2, t > 2 && W(e.charCodeAt(2)) && (i = !0, n = 3));
			let a = n < t ? Bn(e.slice(n), !i, "\\", W) : "";
			if (a.length === 0 && !i && (a = "."), a.length > 0 && W(e.charCodeAt(t - 1)) && (a += "\\"), !i && r === void 0 && e.includes(":")) {
				if (a.length >= 2 && Ge(a.charCodeAt(0)) && a.charCodeAt(1) === ze) return `.\\${a}`;
				let o = e.indexOf(":");
				do
					if (o === t - 1 || W(e.charCodeAt(o + 1))) return `.\\${a}`;
				while ((o = e.indexOf(":", o + 1)) !== -1);
			}
			return r === void 0 ? i ? `\\${a}` : a : i ? `${r}\\${a}` : `${r}${a}`;
		},
		isAbsolute(e) {
			te(e, "path");
			const t = e.length;
			if (t === 0) return !1;
			const n = e.charCodeAt(0);
			return W(n) || t > 2 && Ge(n) && e.charCodeAt(1) === ze && W(e.charCodeAt(2));
		},
		join(...e) {
			if (e.length === 0) return ".";
			let t, n;
			for (let s = 0; s < e.length; ++s) {
				const a = e[s];
				te(a, "path"), a.length > 0 && (t === void 0 ? t = n = a : t += `\\${a}`);
			}
			if (t === void 0) return ".";
			let r = !0, i = 0;
			if (typeof n == "string" && W(n.charCodeAt(0))) {
				++i;
				const s = n.length;
				s > 1 && W(n.charCodeAt(1)) && (++i, s > 2 && (W(n.charCodeAt(2)) ? ++i : r = !1));
			}
			if (r) {
				for (; i < t.length && W(t.charCodeAt(i));) i++;
				i >= 2 && (t = `\\${t.slice(i)}`);
			}
			return ge.normalize(t);
		},
		relative(e, t) {
			if (te(e, "from"), te(t, "to"), e === t) return "";
			const n = ge.resolve(e), r = ge.resolve(t);
			if (n === r || (e = n.toLowerCase(), t = r.toLowerCase(), e === t)) return "";
			if (n.length !== e.length || r.length !== t.length) {
				const d = n.split("\\"), p = r.split("\\");
				d[d.length - 1] === "" && d.pop(), p[p.length - 1] === "" && p.pop();
				const v = d.length, w = p.length, L = v < w ? v : w;
				let b = 0;
				for (; b < L && d[b].toLowerCase() === p[b].toLowerCase(); b++);
				return b === 0 ? r : b === L ? w > L ? p.slice(b).join("\\") : v > L ? "..\\".repeat(v - 1 - b) + ".." : "" : "..\\".repeat(v - b) + p.slice(b).join("\\");
			}
			let i = 0;
			for (; i < e.length && e.charCodeAt(i) === we;) i++;
			let s = e.length;
			for (; s - 1 > i && e.charCodeAt(s - 1) === we;) s--;
			const a = s - i;
			let o = 0;
			for (; o < t.length && t.charCodeAt(o) === we;) o++;
			let l = t.length;
			for (; l - 1 > o && t.charCodeAt(l - 1) === we;) l--;
			const u = l - o, f = a < u ? a : u;
			let h = -1, g = 0;
			for (; g < f; g++) {
				const d = e.charCodeAt(i + g);
				if (d !== t.charCodeAt(o + g)) break;
				d === we && (h = g);
			}
			if (g !== f) {
				if (h === -1) return r;
			} else {
				if (u > f) {
					if (t.charCodeAt(o + g) === we) return r.slice(o + g + 1);
					if (g === 2) return r.slice(o + g);
				}
				a > f && (e.charCodeAt(i + g) === we ? h = g : g === 2 && (h = 3)), h === -1 && (h = 0);
			}
			let m = "";
			for (g = i + h + 1; g <= s; ++g) (g === s || e.charCodeAt(g) === we) && (m += m.length === 0 ? ".." : "\\..");
			return o += h, m.length > 0 ? `${m}${r.slice(o, l)}` : (r.charCodeAt(o) === we && ++o, r.slice(o, l));
		},
		toNamespacedPath(e) {
			if (typeof e != "string" || e.length === 0) return e;
			const t = ge.resolve(e);
			if (t.length <= 2) return e;
			if (t.charCodeAt(0) === we) {
				if (t.charCodeAt(1) === we) {
					const n = t.charCodeAt(2);
					if (n !== uc && n !== lt) return `\\\\?\\UNC\\${t.slice(2)}`;
				}
			} else if (Ge(t.charCodeAt(0)) && t.charCodeAt(1) === ze && t.charCodeAt(2) === we) return `\\\\?\\${t}`;
			return t;
		},
		dirname(e) {
			te(e, "path");
			const t = e.length;
			if (t === 0) return ".";
			let n = -1, r = 0;
			const i = e.charCodeAt(0);
			if (t === 1) return W(i) ? e : ".";
			if (W(i)) {
				if (n = r = 1, W(e.charCodeAt(1))) {
					let o = 2, l = o;
					for (; o < t && !W(e.charCodeAt(o));) o++;
					if (o < t && o !== l) {
						for (l = o; o < t && W(e.charCodeAt(o));) o++;
						if (o < t && o !== l) {
							for (l = o; o < t && !W(e.charCodeAt(o));) o++;
							if (o === t) return e;
							o !== l && (n = r = o + 1);
						}
					}
				}
			} else Ge(i) && e.charCodeAt(1) === ze && (n = t > 2 && W(e.charCodeAt(2)) ? 3 : 2, r = n);
			let s = -1, a = !0;
			for (let o = t - 1; o >= r; --o) if (W(e.charCodeAt(o))) {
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
			t !== void 0 && te(t, "suffix"), te(e, "path");
			let n = 0, r = -1, i = !0, s;
			if (e.length >= 2 && Ge(e.charCodeAt(0)) && e.charCodeAt(1) === ze && (n = 2), t !== void 0 && t.length > 0 && t.length <= e.length) {
				if (t === e) return "";
				let a = t.length - 1, o = -1;
				for (s = e.length - 1; s >= n; --s) {
					const l = e.charCodeAt(s);
					if (W(l)) {
						if (!i) {
							n = s + 1;
							break;
						}
					} else o === -1 && (i = !1, o = s + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (r = s) : (a = -1, r = o));
				}
				return n === r ? r = o : r === -1 && (r = e.length), e.slice(n, r);
			}
			for (s = e.length - 1; s >= n; --s) if (W(e.charCodeAt(s))) {
				if (!i) {
					n = s + 1;
					break;
				}
			} else r === -1 && (i = !1, r = s + 1);
			return r === -1 ? "" : e.slice(n, r);
		},
		extname(e) {
			te(e, "path");
			let t = 0, n = -1, r = 0, i = -1, s = !0, a = 0;
			e.length >= 2 && e.charCodeAt(1) === ze && Ge(e.charCodeAt(0)) && (t = r = 2);
			for (let o = e.length - 1; o >= t; --o) {
				const l = e.charCodeAt(o);
				if (W(l)) {
					if (!s) {
						r = o + 1;
						break;
					}
					continue;
				}
				i === -1 && (s = !1, i = o + 1), l === lt ? n === -1 ? n = o : a !== 1 && (a = 1) : n !== -1 && (a = -1);
			}
			return n === -1 || i === -1 || a === 0 || a === 1 && n === i - 1 && n === r + 1 ? "" : e.slice(n, i);
		},
		format: Rs.bind(null, "\\"),
		parse(e) {
			te(e, "path");
			const t = {
				root: "",
				dir: "",
				base: "",
				ext: "",
				name: ""
			};
			if (e.length === 0) return t;
			const n = e.length;
			let r = 0, i = e.charCodeAt(0);
			if (n === 1) return W(i) ? (t.root = t.dir = e, t) : (t.base = t.name = e, t);
			if (W(i)) {
				if (r = 1, W(e.charCodeAt(1))) {
					let h = 2, g = h;
					for (; h < n && !W(e.charCodeAt(h));) h++;
					if (h < n && h !== g) {
						for (g = h; h < n && W(e.charCodeAt(h));) h++;
						if (h < n && h !== g) {
							for (g = h; h < n && !W(e.charCodeAt(h));) h++;
							h === n ? r = h : h !== g && (r = h + 1);
						}
					}
				}
			} else if (Ge(i) && e.charCodeAt(1) === ze) {
				if (n <= 2) return t.root = t.dir = e, t;
				if (r = 2, W(e.charCodeAt(2))) {
					if (n === 3) return t.root = t.dir = e, t;
					r = 3;
				}
			}
			r > 0 && (t.root = e.slice(0, r));
			let s = -1, a = r, o = -1, l = !0, u = e.length - 1, f = 0;
			for (; u >= r; --u) {
				if (i = e.charCodeAt(u), W(i)) {
					if (!l) {
						a = u + 1;
						break;
					}
					continue;
				}
				o === -1 && (l = !1, o = u + 1), i === lt ? s === -1 ? s = u : f !== 1 && (f = 1) : s !== -1 && (f = -1);
			}
			return o !== -1 && (s === -1 || f === 0 || f === 1 && s === o - 1 && s === a + 1 ? t.base = t.name = e.slice(a, o) : (t.name = e.slice(a, s), t.base = e.slice(a, o), t.ext = e.slice(s, o))), a > 0 && a !== r ? t.dir = e.slice(0, a - 1) : t.dir = t.root, t;
		},
		sep: "\\",
		delimiter: ";",
		win32: null,
		posix: null
	}, fc = (() => {
		if (He) {
			const e = /\\/g;
			return () => {
				const t = $n().replace(e, "/");
				return t.slice(t.indexOf("/"));
			};
		}
		return () => $n();
	})(), ve = {
		resolve(...e) {
			let t = "", n = !1;
			for (let r = e.length - 1; r >= 0 && !n; r--) {
				const i = e[r];
				te(i, `paths[${r}]`), i.length !== 0 && (t = `${i}/${t}`, n = i.charCodeAt(0) === ce);
			}
			if (!n) {
				const r = fc();
				t = `${r}/${t}`, n = r.charCodeAt(0) === ce;
			}
			return t = Bn(t, !n, "/", Br), n ? `/${t}` : t.length > 0 ? t : ".";
		},
		normalize(e) {
			if (te(e, "path"), e.length === 0) return ".";
			const t = e.charCodeAt(0) === ce, n = e.charCodeAt(e.length - 1) === ce;
			return e = Bn(e, !t, "/", Br), e.length === 0 ? t ? "/" : n ? "./" : "." : (n && (e += "/"), t ? `/${e}` : e);
		},
		isAbsolute(e) {
			return te(e, "path"), e.length > 0 && e.charCodeAt(0) === ce;
		},
		join(...e) {
			if (e.length === 0) return ".";
			const t = [];
			for (let n = 0; n < e.length; ++n) {
				const r = e[n];
				te(r, "path"), r.length > 0 && t.push(r);
			}
			return t.length === 0 ? "." : ve.normalize(t.join("/"));
		},
		relative(e, t) {
			if (te(e, "from"), te(t, "to"), e === t || (e = ve.resolve(e), t = ve.resolve(t), e === t)) return "";
			const n = 1, r = e.length, i = r - n, s = 1, a = t.length - s, o = i < a ? i : a;
			let l = -1, u = 0;
			for (; u < o; u++) {
				const h = e.charCodeAt(n + u);
				if (h !== t.charCodeAt(s + u)) break;
				h === ce && (l = u);
			}
			if (u === o) if (a > o) {
				if (t.charCodeAt(s + u) === ce) return t.slice(s + u + 1);
				if (u === 0) return t.slice(s + u);
			} else i > o && (e.charCodeAt(n + u) === ce ? l = u : u === 0 && (l = 0));
			let f = "";
			for (u = n + l + 1; u <= r; ++u) (u === r || e.charCodeAt(u) === ce) && (f += f.length === 0 ? ".." : "/..");
			return `${f}${t.slice(s + l)}`;
		},
		toNamespacedPath(e) {
			return e;
		},
		dirname(e) {
			if (te(e, "path"), e.length === 0) return ".";
			const t = e.charCodeAt(0) === ce;
			let n = -1, r = !0;
			for (let i = e.length - 1; i >= 1; --i) if (e.charCodeAt(i) === ce) {
				if (!r) {
					n = i;
					break;
				}
			} else r = !1;
			return n === -1 ? t ? "/" : "." : t && n === 1 ? "//" : e.slice(0, n);
		},
		basename(e, t) {
			t !== void 0 && te(t, "suffix"), te(e, "path");
			let n = 0, r = -1, i = !0, s;
			if (t !== void 0 && t.length > 0 && t.length <= e.length) {
				if (t === e) return "";
				let a = t.length - 1, o = -1;
				for (s = e.length - 1; s >= 0; --s) {
					const l = e.charCodeAt(s);
					if (l === ce) {
						if (!i) {
							n = s + 1;
							break;
						}
					} else o === -1 && (i = !1, o = s + 1), a >= 0 && (l === t.charCodeAt(a) ? --a === -1 && (r = s) : (a = -1, r = o));
				}
				return n === r ? r = o : r === -1 && (r = e.length), e.slice(n, r);
			}
			for (s = e.length - 1; s >= 0; --s) if (e.charCodeAt(s) === ce) {
				if (!i) {
					n = s + 1;
					break;
				}
			} else r === -1 && (i = !1, r = s + 1);
			return r === -1 ? "" : e.slice(n, r);
		},
		extname(e) {
			te(e, "path");
			let t = -1, n = 0, r = -1, i = !0, s = 0;
			for (let a = e.length - 1; a >= 0; --a) {
				const o = e[a];
				if (o === "/") {
					if (!i) {
						n = a + 1;
						break;
					}
					continue;
				}
				r === -1 && (i = !1, r = a + 1), o === "." ? t === -1 ? t = a : s !== 1 && (s = 1) : t !== -1 && (s = -1);
			}
			return t === -1 || r === -1 || s === 0 || s === 1 && t === r - 1 && t === n + 1 ? "" : e.slice(t, r);
		},
		format: Rs.bind(null, "/"),
		parse(e) {
			te(e, "path");
			const t = {
				root: "",
				dir: "",
				base: "",
				ext: "",
				name: ""
			};
			if (e.length === 0) return t;
			const n = e.charCodeAt(0) === ce;
			let r;
			n ? (t.root = "/", r = 1) : r = 0;
			let i = -1, s = 0, a = -1, o = !0, l = e.length - 1, u = 0;
			for (; l >= r; --l) {
				const f = e.charCodeAt(l);
				if (f === ce) {
					if (!o) {
						s = l + 1;
						break;
					}
					continue;
				}
				a === -1 && (o = !1, a = l + 1), f === lt ? i === -1 ? i = l : u !== 1 && (u = 1) : i !== -1 && (u = -1);
			}
			if (a !== -1) {
				const f = s === 0 && n ? 1 : s;
				i === -1 || u === 0 || u === 1 && i === a - 1 && i === s + 1 ? t.base = t.name = e.slice(f, a) : (t.name = e.slice(f, i), t.base = e.slice(f, a), t.ext = e.slice(i, a));
			}
			return s > 0 ? t.dir = e.slice(0, s - 1) : n && (t.dir = "/"), t;
		},
		sep: "/",
		delimiter: ":",
		win32: null,
		posix: null
	};
	ve.win32 = ge.win32 = ge, ve.posix = ge.posix = ve;
	He ? ge.normalize : ve.normalize;
	He ? ge.join : ve.join;
	He ? ge.resolve : ve.resolve;
	He ? ge.relative : ve.relative;
	He ? ge.dirname : ve.dirname;
	He ? ge.basename : ve.basename;
	He ? ge.extname : ve.extname;
	He ? ge.sep : ve.sep;
	const mc = /^\w[\w\d+.-]*$/, gc = /^\//, dc = /^\/\//;
	function pc(e, t) {
		if (!e.scheme && t) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${e.authority}", path: "${e.path}", query: "${e.query}", fragment: "${e.fragment}"}`);
		if (e.scheme && !mc.test(e.scheme)) {
			const n = [...e.scheme.matchAll(/[^\w\d+.-]/gu)], r = n.length > 0 ? ` Found '${n[0][0]}' at index ${n[0].index} (${n.length} total)` : "";
			throw new Error(`[UriError]: Scheme contains illegal characters.${r} (len:${e.scheme.length})`);
		}
		if (e.path) {
			if (e.authority) {
				if (!gc.test(e.path)) throw new Error("[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash (\"/\") character");
			} else if (dc.test(e.path)) throw new Error("[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters (\"//\")");
		}
	}
	function bc(e, t) {
		return !e && !t ? "file" : e;
	}
	function vc(e, t) {
		switch (e) {
			case "https":
			case "http":
			case "file": t ? t[0] !== Pe && (t = Pe + t) : t = Pe;
		}
		return t;
	}
	const Y = "", Pe = "/", yc = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
	var Ur = class cr {
		static isUri(t) {
			return t instanceof cr ? !0 : !t || typeof t != "object" ? !1 : typeof t.authority == "string" && typeof t.fragment == "string" && typeof t.path == "string" && typeof t.query == "string" && typeof t.scheme == "string" && typeof t.fsPath == "string" && typeof t.with == "function" && typeof t.toString == "function";
		}
		constructor(t, n, r, i, s, a = !1) {
			typeof t == "object" ? (this.scheme = t.scheme || Y, this.authority = t.authority || Y, this.path = t.path || Y, this.query = t.query || Y, this.fragment = t.fragment || Y) : (this.scheme = bc(t, a), this.authority = n || Y, this.path = vc(this.scheme, r || Y), this.query = i || Y, this.fragment = s || Y, pc(this, a));
		}
		get fsPath() {
			return jr(this, !1);
		}
		with(t) {
			if (!t) return this;
			let { scheme: n, authority: r, path: i, query: s, fragment: a } = t;
			return n === void 0 ? n = this.scheme : n === null && (n = Y), r === void 0 ? r = this.authority : r === null && (r = Y), i === void 0 ? i = this.path : i === null && (i = Y), s === void 0 ? s = this.query : s === null && (s = Y), a === void 0 ? a = this.fragment : a === null && (a = Y), n === this.scheme && r === this.authority && i === this.path && s === this.query && a === this.fragment ? this : new kt(n, r, i, s, a);
		}
		static parse(t, n = !1) {
			const r = yc.exec(t);
			return r ? new kt(r[2] || Y, Un(r[4] || Y), Un(r[5] || Y), Un(r[7] || Y), Un(r[9] || Y), n) : new kt(Y, Y, Y, Y, Y);
		}
		static file(t) {
			let n = Y;
			if (sn && (t = t.replace(/\\/g, Pe)), t[0] === Pe && t[1] === Pe) {
				const r = t.indexOf(Pe, 2);
				r === -1 ? (n = t.substring(2), t = Pe) : (n = t.substring(2, r), t = t.substring(r) || Pe);
			}
			return new kt("file", n, t, Y, Y);
		}
		static from(t, n) {
			return new kt(t.scheme, t.authority, t.path, t.query, t.fragment, n);
		}
		static joinPath(t, ...n) {
			if (!t.path) throw new Error(`[UriError]: cannot call joinPath on URI without path: ${t.toString()}`);
			let r;
			return sn && t.scheme === "file" ? r = cr.file(ge.join(jr(t, !0), ...n)).path : r = ve.join(t.path, ...n), t.with({ path: r });
		}
		toString(t = !1) {
			return Wr(this, t);
		}
		toJSON() {
			return this;
		}
		static revive(t) {
			if (t) {
				if (t instanceof cr) return t;
				{
					const n = new kt(t);
					return n._formatted = t.external ?? null, n._fsPath = t._sep === Es ? t.fsPath ?? null : null, n;
				}
			} else return t;
		}
	};
	const Es = sn ? 1 : void 0;
	var kt = class extends Ur {
		constructor() {
			super(...arguments), this._formatted = null, this._fsPath = null;
		}
		get fsPath() {
			return this._fsPath || (this._fsPath = jr(this, !1)), this._fsPath;
		}
		toString(e = !1) {
			return e ? Wr(this, !0) : (this._formatted || (this._formatted = Wr(this, !1)), this._formatted);
		}
		toJSON() {
			const e = { $mid: 1 };
			return this._fsPath && (e.fsPath = this._fsPath, e._sep = Es), this._formatted && (e.external = this._formatted), this.path && (e.path = this.path), this.scheme && (e.scheme = this.scheme), this.authority && (e.authority = this.authority), this.query && (e.query = this.query), this.fragment && (e.fragment = this.fragment), e;
		}
	};
	const ks = {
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
	function Ts(e, t, n) {
		let r, i = -1;
		for (let s = 0; s < e.length; s++) {
			const a = e.charCodeAt(s);
			if (a >= 97 && a <= 122 || a >= 65 && a <= 90 || a >= 48 && a <= 57 || a === 45 || a === 46 || a === 95 || a === 126 || t && a === 47 || n && a === 91 || n && a === 93 || n && a === 58) i !== -1 && (r += encodeURIComponent(e.substring(i, s)), i = -1), r !== void 0 && (r += e.charAt(s));
			else {
				r === void 0 && (r = e.substr(0, s));
				const o = ks[a];
				o !== void 0 ? (i !== -1 && (r += encodeURIComponent(e.substring(i, s)), i = -1), r += o) : i === -1 && (i = s);
			}
		}
		return i !== -1 && (r += encodeURIComponent(e.substring(i))), r !== void 0 ? r : e;
	}
	function wc(e) {
		let t = e.indexOf("?");
		const n = e.indexOf("#");
		if ((t === -1 || n !== -1 && n < t) && (t = n), t === -1) return e;
		let r = e.substring(0, t), i = t;
		for (; t < e.length; t++) {
			const s = e.charCodeAt(t);
			(s === 35 || s === 63) && (i < t && (r += e.substring(i, t)), r += ks[s], i = t + 1);
		}
		return i < e.length && (r += e.substring(i)), r;
	}
	function jr(e, t) {
		let n;
		return e.authority && e.path.length > 1 && e.scheme === "file" ? n = `//${e.authority}${e.path}` : e.path.charCodeAt(0) === 47 && (e.path.charCodeAt(1) >= 65 && e.path.charCodeAt(1) <= 90 || e.path.charCodeAt(1) >= 97 && e.path.charCodeAt(1) <= 122) && e.path.charCodeAt(2) === 58 ? t ? n = e.path.substr(1) : n = e.path[1].toLowerCase() + e.path.substr(2) : n = e.path, sn && (n = n.replace(/\//g, "\\")), n;
	}
	function Wr(e, t) {
		const n = t ? wc : Ts;
		let r = "", { scheme: i, authority: s, path: a, query: o, fragment: l } = e;
		if (i && (r += i, r += ":"), (s || i === "file") && (r += Pe, r += Pe), s) {
			let u = s.indexOf("@");
			if (u !== -1) {
				const f = s.substr(0, u);
				s = s.substr(u + 1), u = f.indexOf(":"), u === -1 ? r += n(f, !1, !1) : (r += n(f.substr(0, u), !1, !1), r += ":", r += n(f.substr(u + 1), !1, !1)), r += "@";
			}
			s = s.toLowerCase(), u = s.lastIndexOf(":"), u === -1 ? r += n(s, !1, !0) : (r += n(s.substr(0, u), !1, !0), r += s.substr(u));
		}
		if (a) {
			const u = i.toLowerCase();
			if (a.length >= 3 && a.charCodeAt(0) === 47 && a.charCodeAt(2) === 58) {
				const f = a.charCodeAt(1);
				f >= 65 && f <= 90 && u !== "http" && u !== "https" && (a = `/${String.fromCharCode(f + 32)}:${a.substr(3)}`);
			} else if (a.length >= 2 && a.charCodeAt(1) === 58) {
				const f = a.charCodeAt(0);
				f >= 65 && f <= 90 && u !== "http" && u !== "https" && (a = `${String.fromCharCode(f + 32)}:${a.substr(2)}`);
			}
			r += n(a, !0, !1);
		}
		return o && (r += "?", r += n(o, !1, !1)), l && (r += "#", r += t ? l : Ts(l, !1, !1)), r;
	}
	function Ms(e) {
		try {
			return decodeURIComponent(e);
		} catch {
			return e.length > 3 ? e.substr(0, 3) + Ms(e.substr(3)) : e;
		}
	}
	const Cs = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
	function Un(e) {
		return e.match(Cs) ? e.replace(Cs, (t) => Ms(t)) : e;
	}
	var Lc = class Me extends U {
		constructor(t, n, r, i) {
			super(t, n, r, i), this.selectionStartLineNumber = t, this.selectionStartColumn = n, this.positionLineNumber = r, this.positionColumn = i;
		}
		toString() {
			return "[" + this.selectionStartLineNumber + "," + this.selectionStartColumn + " -> " + this.positionLineNumber + "," + this.positionColumn + "]";
		}
		equalsSelection(t) {
			return Me.selectionsEqual(this, t);
		}
		static selectionsEqual(t, n) {
			return t.selectionStartLineNumber === n.selectionStartLineNumber && t.selectionStartColumn === n.selectionStartColumn && t.positionLineNumber === n.positionLineNumber && t.positionColumn === n.positionColumn;
		}
		getDirection() {
			return this.selectionStartLineNumber === this.startLineNumber && this.selectionStartColumn === this.startColumn ? 0 : 1;
		}
		setEndPosition(t, n) {
			return this.getDirection() === 0 ? new Me(this.startLineNumber, this.startColumn, t, n) : new Me(t, n, this.startLineNumber, this.startColumn);
		}
		getPosition() {
			return new J(this.positionLineNumber, this.positionColumn);
		}
		getSelectionStart() {
			return new J(this.selectionStartLineNumber, this.selectionStartColumn);
		}
		setStartPosition(t, n) {
			return this.getDirection() === 0 ? new Me(t, n, this.endLineNumber, this.endColumn) : new Me(this.endLineNumber, this.endColumn, t, n);
		}
		static fromPositions(t, n = t) {
			return new Me(t.lineNumber, t.column, n.lineNumber, n.column);
		}
		static fromRange(t, n) {
			return n === 0 ? new Me(t.startLineNumber, t.startColumn, t.endLineNumber, t.endColumn) : new Me(t.endLineNumber, t.endColumn, t.startLineNumber, t.startColumn);
		}
		static liftSelection(t) {
			return new Me(t.selectionStartLineNumber, t.selectionStartColumn, t.positionLineNumber, t.positionColumn);
		}
		static selectionsArrEqual(t, n) {
			if (t && !n || !t && n) return !1;
			if (!t && !n) return !0;
			if (t.length !== n.length) return !1;
			for (let r = 0, i = t.length; r < i; r++) if (!this.selectionsEqual(t[r], n[r])) return !1;
			return !0;
		}
		static isISelection(t) {
			return !!t && typeof t.selectionStartLineNumber == "number" && typeof t.selectionStartColumn == "number" && typeof t.positionLineNumber == "number" && typeof t.positionColumn == "number";
		}
		static createWithDirection(t, n, r, i, s) {
			return s === 0 ? new Me(t, n, r, i) : new Me(r, i, t, n);
		}
	};
	const Ps = Object.create(null);
	function c(e, t) {
		if (Ql(t)) {
			const n = Ps[t];
			if (n === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
			t = n;
		}
		return Ps[e] = t, { id: e };
	}
	const Nc = {
		add: c("add", 6e4),
		plus: c("plus", 6e4),
		gistNew: c("gist-new", 6e4),
		repoCreate: c("repo-create", 6e4),
		lightbulb: c("lightbulb", 60001),
		lightBulb: c("light-bulb", 60001),
		repo: c("repo", 60002),
		repoDelete: c("repo-delete", 60002),
		gistFork: c("gist-fork", 60003),
		repoForked: c("repo-forked", 60003),
		gitPullRequest: c("git-pull-request", 60004),
		gitPullRequestAbandoned: c("git-pull-request-abandoned", 60004),
		recordKeys: c("record-keys", 60005),
		keyboard: c("keyboard", 60005),
		tag: c("tag", 60006),
		gitPullRequestLabel: c("git-pull-request-label", 60006),
		tagAdd: c("tag-add", 60006),
		tagRemove: c("tag-remove", 60006),
		person: c("person", 60007),
		personFollow: c("person-follow", 60007),
		personOutline: c("person-outline", 60007),
		personFilled: c("person-filled", 60007),
		sourceControl: c("source-control", 60008),
		mirror: c("mirror", 60009),
		mirrorPublic: c("mirror-public", 60009),
		star: c("star", 60010),
		starAdd: c("star-add", 60010),
		starDelete: c("star-delete", 60010),
		starEmpty: c("star-empty", 60010),
		comment: c("comment", 60011),
		commentAdd: c("comment-add", 60011),
		alert: c("alert", 60012),
		warning: c("warning", 60012),
		search: c("search", 60013),
		searchSave: c("search-save", 60013),
		logOut: c("log-out", 60014),
		signOut: c("sign-out", 60014),
		logIn: c("log-in", 60015),
		signIn: c("sign-in", 60015),
		eye: c("eye", 60016),
		eyeUnwatch: c("eye-unwatch", 60016),
		eyeWatch: c("eye-watch", 60016),
		circleFilled: c("circle-filled", 60017),
		primitiveDot: c("primitive-dot", 60017),
		closeDirty: c("close-dirty", 60017),
		debugBreakpoint: c("debug-breakpoint", 60017),
		debugBreakpointDisabled: c("debug-breakpoint-disabled", 60017),
		debugHint: c("debug-hint", 60017),
		terminalDecorationSuccess: c("terminal-decoration-success", 60017),
		primitiveSquare: c("primitive-square", 60018),
		edit: c("edit", 60019),
		pencil: c("pencil", 60019),
		info: c("info", 60020),
		issueOpened: c("issue-opened", 60020),
		gistPrivate: c("gist-private", 60021),
		gitForkPrivate: c("git-fork-private", 60021),
		lock: c("lock", 60021),
		mirrorPrivate: c("mirror-private", 60021),
		close: c("close", 60022),
		removeClose: c("remove-close", 60022),
		x: c("x", 60022),
		repoSync: c("repo-sync", 60023),
		sync: c("sync", 60023),
		clone: c("clone", 60024),
		desktopDownload: c("desktop-download", 60024),
		beaker: c("beaker", 60025),
		microscope: c("microscope", 60025),
		vm: c("vm", 60026),
		deviceDesktop: c("device-desktop", 60026),
		file: c("file", 60027),
		more: c("more", 60028),
		ellipsis: c("ellipsis", 60028),
		kebabHorizontal: c("kebab-horizontal", 60028),
		mailReply: c("mail-reply", 60029),
		reply: c("reply", 60029),
		organization: c("organization", 60030),
		organizationFilled: c("organization-filled", 60030),
		organizationOutline: c("organization-outline", 60030),
		newFile: c("new-file", 60031),
		fileAdd: c("file-add", 60031),
		newFolder: c("new-folder", 60032),
		fileDirectoryCreate: c("file-directory-create", 60032),
		trash: c("trash", 60033),
		trashcan: c("trashcan", 60033),
		history: c("history", 60034),
		clock: c("clock", 60034),
		folder: c("folder", 60035),
		fileDirectory: c("file-directory", 60035),
		symbolFolder: c("symbol-folder", 60035),
		logoGithub: c("logo-github", 60036),
		markGithub: c("mark-github", 60036),
		github: c("github", 60036),
		terminal: c("terminal", 60037),
		console: c("console", 60037),
		repl: c("repl", 60037),
		zap: c("zap", 60038),
		symbolEvent: c("symbol-event", 60038),
		error: c("error", 60039),
		stop: c("stop", 60039),
		variable: c("variable", 60040),
		symbolVariable: c("symbol-variable", 60040),
		array: c("array", 60042),
		symbolArray: c("symbol-array", 60042),
		symbolModule: c("symbol-module", 60043),
		symbolPackage: c("symbol-package", 60043),
		symbolNamespace: c("symbol-namespace", 60043),
		symbolObject: c("symbol-object", 60043),
		symbolMethod: c("symbol-method", 60044),
		symbolFunction: c("symbol-function", 60044),
		symbolConstructor: c("symbol-constructor", 60044),
		symbolBoolean: c("symbol-boolean", 60047),
		symbolNull: c("symbol-null", 60047),
		symbolNumeric: c("symbol-numeric", 60048),
		symbolNumber: c("symbol-number", 60048),
		symbolStructure: c("symbol-structure", 60049),
		symbolStruct: c("symbol-struct", 60049),
		symbolParameter: c("symbol-parameter", 60050),
		symbolTypeParameter: c("symbol-type-parameter", 60050),
		symbolKey: c("symbol-key", 60051),
		symbolText: c("symbol-text", 60051),
		symbolReference: c("symbol-reference", 60052),
		goToFile: c("go-to-file", 60052),
		symbolEnum: c("symbol-enum", 60053),
		symbolValue: c("symbol-value", 60053),
		symbolRuler: c("symbol-ruler", 60054),
		symbolUnit: c("symbol-unit", 60054),
		activateBreakpoints: c("activate-breakpoints", 60055),
		archive: c("archive", 60056),
		arrowBoth: c("arrow-both", 60057),
		arrowDown: c("arrow-down", 60058),
		arrowLeft: c("arrow-left", 60059),
		arrowRight: c("arrow-right", 60060),
		arrowSmallDown: c("arrow-small-down", 60061),
		arrowSmallLeft: c("arrow-small-left", 60062),
		arrowSmallRight: c("arrow-small-right", 60063),
		arrowSmallUp: c("arrow-small-up", 60064),
		arrowUp: c("arrow-up", 60065),
		bell: c("bell", 60066),
		bold: c("bold", 60067),
		book: c("book", 60068),
		bookmark: c("bookmark", 60069),
		debugBreakpointConditionalUnverified: c("debug-breakpoint-conditional-unverified", 60070),
		debugBreakpointConditional: c("debug-breakpoint-conditional", 60071),
		debugBreakpointConditionalDisabled: c("debug-breakpoint-conditional-disabled", 60071),
		debugBreakpointDataUnverified: c("debug-breakpoint-data-unverified", 60072),
		debugBreakpointData: c("debug-breakpoint-data", 60073),
		debugBreakpointDataDisabled: c("debug-breakpoint-data-disabled", 60073),
		debugBreakpointLogUnverified: c("debug-breakpoint-log-unverified", 60074),
		debugBreakpointLog: c("debug-breakpoint-log", 60075),
		debugBreakpointLogDisabled: c("debug-breakpoint-log-disabled", 60075),
		briefcase: c("briefcase", 60076),
		broadcast: c("broadcast", 60077),
		browser: c("browser", 60078),
		bug: c("bug", 60079),
		calendar: c("calendar", 60080),
		caseSensitive: c("case-sensitive", 60081),
		check: c("check", 60082),
		checklist: c("checklist", 60083),
		chevronDown: c("chevron-down", 60084),
		chevronLeft: c("chevron-left", 60085),
		chevronRight: c("chevron-right", 60086),
		chevronUp: c("chevron-up", 60087),
		chromeClose: c("chrome-close", 60088),
		chromeMaximize: c("chrome-maximize", 60089),
		chromeMinimize: c("chrome-minimize", 60090),
		chromeRestore: c("chrome-restore", 60091),
		circleOutline: c("circle-outline", 60092),
		circle: c("circle", 60092),
		debugBreakpointUnverified: c("debug-breakpoint-unverified", 60092),
		terminalDecorationIncomplete: c("terminal-decoration-incomplete", 60092),
		circleSlash: c("circle-slash", 60093),
		circuitBoard: c("circuit-board", 60094),
		clearAll: c("clear-all", 60095),
		clippy: c("clippy", 60096),
		closeAll: c("close-all", 60097),
		cloudDownload: c("cloud-download", 60098),
		cloudUpload: c("cloud-upload", 60099),
		code: c("code", 60100),
		collapseAll: c("collapse-all", 60101),
		colorMode: c("color-mode", 60102),
		commentDiscussion: c("comment-discussion", 60103),
		creditCard: c("credit-card", 60105),
		dash: c("dash", 60108),
		dashboard: c("dashboard", 60109),
		database: c("database", 60110),
		debugContinue: c("debug-continue", 60111),
		debugDisconnect: c("debug-disconnect", 60112),
		debugPause: c("debug-pause", 60113),
		debugRestart: c("debug-restart", 60114),
		debugStart: c("debug-start", 60115),
		debugStepInto: c("debug-step-into", 60116),
		debugStepOut: c("debug-step-out", 60117),
		debugStepOver: c("debug-step-over", 60118),
		debugStop: c("debug-stop", 60119),
		debug: c("debug", 60120),
		deviceCameraVideo: c("device-camera-video", 60121),
		deviceCamera: c("device-camera", 60122),
		deviceMobile: c("device-mobile", 60123),
		diffAdded: c("diff-added", 60124),
		diffIgnored: c("diff-ignored", 60125),
		diffModified: c("diff-modified", 60126),
		diffRemoved: c("diff-removed", 60127),
		diffRenamed: c("diff-renamed", 60128),
		diff: c("diff", 60129),
		diffSidebyside: c("diff-sidebyside", 60129),
		discard: c("discard", 60130),
		editorLayout: c("editor-layout", 60131),
		emptyWindow: c("empty-window", 60132),
		exclude: c("exclude", 60133),
		extensions: c("extensions", 60134),
		eyeClosed: c("eye-closed", 60135),
		fileBinary: c("file-binary", 60136),
		fileCode: c("file-code", 60137),
		fileMedia: c("file-media", 60138),
		filePdf: c("file-pdf", 60139),
		fileSubmodule: c("file-submodule", 60140),
		fileSymlinkDirectory: c("file-symlink-directory", 60141),
		fileSymlinkFile: c("file-symlink-file", 60142),
		fileZip: c("file-zip", 60143),
		files: c("files", 60144),
		filter: c("filter", 60145),
		flame: c("flame", 60146),
		foldDown: c("fold-down", 60147),
		foldUp: c("fold-up", 60148),
		fold: c("fold", 60149),
		folderActive: c("folder-active", 60150),
		folderOpened: c("folder-opened", 60151),
		gear: c("gear", 60152),
		gift: c("gift", 60153),
		gistSecret: c("gist-secret", 60154),
		gist: c("gist", 60155),
		gitCommit: c("git-commit", 60156),
		gitCompare: c("git-compare", 60157),
		compareChanges: c("compare-changes", 60157),
		gitMerge: c("git-merge", 60158),
		githubAction: c("github-action", 60159),
		githubAlt: c("github-alt", 60160),
		globe: c("globe", 60161),
		grabber: c("grabber", 60162),
		graph: c("graph", 60163),
		gripper: c("gripper", 60164),
		heart: c("heart", 60165),
		home: c("home", 60166),
		horizontalRule: c("horizontal-rule", 60167),
		hubot: c("hubot", 60168),
		inbox: c("inbox", 60169),
		issueReopened: c("issue-reopened", 60171),
		issues: c("issues", 60172),
		italic: c("italic", 60173),
		jersey: c("jersey", 60174),
		json: c("json", 60175),
		bracket: c("bracket", 60175),
		kebabVertical: c("kebab-vertical", 60176),
		key: c("key", 60177),
		law: c("law", 60178),
		lightbulbAutofix: c("lightbulb-autofix", 60179),
		linkExternal: c("link-external", 60180),
		link: c("link", 60181),
		listOrdered: c("list-ordered", 60182),
		listUnordered: c("list-unordered", 60183),
		liveShare: c("live-share", 60184),
		loading: c("loading", 60185),
		location: c("location", 60186),
		mailRead: c("mail-read", 60187),
		mail: c("mail", 60188),
		markdown: c("markdown", 60189),
		megaphone: c("megaphone", 60190),
		mention: c("mention", 60191),
		milestone: c("milestone", 60192),
		gitPullRequestMilestone: c("git-pull-request-milestone", 60192),
		mortarBoard: c("mortar-board", 60193),
		move: c("move", 60194),
		multipleWindows: c("multiple-windows", 60195),
		mute: c("mute", 60196),
		noNewline: c("no-newline", 60197),
		note: c("note", 60198),
		octoface: c("octoface", 60199),
		openPreview: c("open-preview", 60200),
		package: c("package", 60201),
		paintcan: c("paintcan", 60202),
		pin: c("pin", 60203),
		play: c("play", 60204),
		run: c("run", 60204),
		plug: c("plug", 60205),
		preserveCase: c("preserve-case", 60206),
		preview: c("preview", 60207),
		project: c("project", 60208),
		pulse: c("pulse", 60209),
		question: c("question", 60210),
		quote: c("quote", 60211),
		radioTower: c("radio-tower", 60212),
		reactions: c("reactions", 60213),
		references: c("references", 60214),
		refresh: c("refresh", 60215),
		regex: c("regex", 60216),
		remoteExplorer: c("remote-explorer", 60217),
		remote: c("remote", 60218),
		remove: c("remove", 60219),
		replaceAll: c("replace-all", 60220),
		replace: c("replace", 60221),
		repoClone: c("repo-clone", 60222),
		repoForcePush: c("repo-force-push", 60223),
		repoPull: c("repo-pull", 60224),
		repoPush: c("repo-push", 60225),
		report: c("report", 60226),
		requestChanges: c("request-changes", 60227),
		rocket: c("rocket", 60228),
		rootFolderOpened: c("root-folder-opened", 60229),
		rootFolder: c("root-folder", 60230),
		rss: c("rss", 60231),
		ruby: c("ruby", 60232),
		saveAll: c("save-all", 60233),
		saveAs: c("save-as", 60234),
		save: c("save", 60235),
		screenFull: c("screen-full", 60236),
		screenNormal: c("screen-normal", 60237),
		searchStop: c("search-stop", 60238),
		server: c("server", 60240),
		settingsGear: c("settings-gear", 60241),
		settings: c("settings", 60242),
		shield: c("shield", 60243),
		smiley: c("smiley", 60244),
		sortPrecedence: c("sort-precedence", 60245),
		splitHorizontal: c("split-horizontal", 60246),
		splitVertical: c("split-vertical", 60247),
		squirrel: c("squirrel", 60248),
		starFull: c("star-full", 60249),
		starHalf: c("star-half", 60250),
		symbolClass: c("symbol-class", 60251),
		symbolColor: c("symbol-color", 60252),
		symbolConstant: c("symbol-constant", 60253),
		symbolEnumMember: c("symbol-enum-member", 60254),
		symbolField: c("symbol-field", 60255),
		symbolFile: c("symbol-file", 60256),
		symbolInterface: c("symbol-interface", 60257),
		symbolKeyword: c("symbol-keyword", 60258),
		symbolMisc: c("symbol-misc", 60259),
		symbolOperator: c("symbol-operator", 60260),
		symbolProperty: c("symbol-property", 60261),
		wrench: c("wrench", 60261),
		wrenchSubaction: c("wrench-subaction", 60261),
		symbolSnippet: c("symbol-snippet", 60262),
		tasklist: c("tasklist", 60263),
		telescope: c("telescope", 60264),
		textSize: c("text-size", 60265),
		threeBars: c("three-bars", 60266),
		thumbsdown: c("thumbsdown", 60267),
		thumbsup: c("thumbsup", 60268),
		tools: c("tools", 60269),
		triangleDown: c("triangle-down", 60270),
		triangleLeft: c("triangle-left", 60271),
		triangleRight: c("triangle-right", 60272),
		triangleUp: c("triangle-up", 60273),
		twitter: c("twitter", 60274),
		unfold: c("unfold", 60275),
		unlock: c("unlock", 60276),
		unmute: c("unmute", 60277),
		unverified: c("unverified", 60278),
		verified: c("verified", 60279),
		versions: c("versions", 60280),
		vmActive: c("vm-active", 60281),
		vmOutline: c("vm-outline", 60282),
		vmRunning: c("vm-running", 60283),
		watch: c("watch", 60284),
		whitespace: c("whitespace", 60285),
		wholeWord: c("whole-word", 60286),
		window: c("window", 60287),
		wordWrap: c("word-wrap", 60288),
		zoomIn: c("zoom-in", 60289),
		zoomOut: c("zoom-out", 60290),
		listFilter: c("list-filter", 60291),
		listFlat: c("list-flat", 60292),
		listSelection: c("list-selection", 60293),
		selection: c("selection", 60293),
		listTree: c("list-tree", 60294),
		debugBreakpointFunctionUnverified: c("debug-breakpoint-function-unverified", 60295),
		debugBreakpointFunction: c("debug-breakpoint-function", 60296),
		debugBreakpointFunctionDisabled: c("debug-breakpoint-function-disabled", 60296),
		debugStackframeActive: c("debug-stackframe-active", 60297),
		circleSmallFilled: c("circle-small-filled", 60298),
		debugStackframeDot: c("debug-stackframe-dot", 60298),
		terminalDecorationMark: c("terminal-decoration-mark", 60298),
		debugStackframe: c("debug-stackframe", 60299),
		debugStackframeFocused: c("debug-stackframe-focused", 60299),
		debugBreakpointUnsupported: c("debug-breakpoint-unsupported", 60300),
		symbolString: c("symbol-string", 60301),
		debugReverseContinue: c("debug-reverse-continue", 60302),
		debugStepBack: c("debug-step-back", 60303),
		debugRestartFrame: c("debug-restart-frame", 60304),
		debugAlt: c("debug-alt", 60305),
		callIncoming: c("call-incoming", 60306),
		callOutgoing: c("call-outgoing", 60307),
		menu: c("menu", 60308),
		expandAll: c("expand-all", 60309),
		feedback: c("feedback", 60310),
		gitPullRequestReviewer: c("git-pull-request-reviewer", 60310),
		groupByRefType: c("group-by-ref-type", 60311),
		ungroupByRefType: c("ungroup-by-ref-type", 60312),
		account: c("account", 60313),
		gitPullRequestAssignee: c("git-pull-request-assignee", 60313),
		bellDot: c("bell-dot", 60314),
		debugConsole: c("debug-console", 60315),
		library: c("library", 60316),
		output: c("output", 60317),
		runAll: c("run-all", 60318),
		syncIgnored: c("sync-ignored", 60319),
		pinned: c("pinned", 60320),
		githubInverted: c("github-inverted", 60321),
		serverProcess: c("server-process", 60322),
		serverEnvironment: c("server-environment", 60323),
		pass: c("pass", 60324),
		issueClosed: c("issue-closed", 60324),
		stopCircle: c("stop-circle", 60325),
		playCircle: c("play-circle", 60326),
		record: c("record", 60327),
		debugAltSmall: c("debug-alt-small", 60328),
		vmConnect: c("vm-connect", 60329),
		cloud: c("cloud", 60330),
		merge: c("merge", 60331),
		export: c("export", 60332),
		graphLeft: c("graph-left", 60333),
		magnet: c("magnet", 60334),
		notebook: c("notebook", 60335),
		redo: c("redo", 60336),
		checkAll: c("check-all", 60337),
		pinnedDirty: c("pinned-dirty", 60338),
		passFilled: c("pass-filled", 60339),
		circleLargeFilled: c("circle-large-filled", 60340),
		circleLarge: c("circle-large", 60341),
		circleLargeOutline: c("circle-large-outline", 60341),
		combine: c("combine", 60342),
		gather: c("gather", 60342),
		table: c("table", 60343),
		variableGroup: c("variable-group", 60344),
		typeHierarchy: c("type-hierarchy", 60345),
		typeHierarchySub: c("type-hierarchy-sub", 60346),
		typeHierarchySuper: c("type-hierarchy-super", 60347),
		gitPullRequestCreate: c("git-pull-request-create", 60348),
		runAbove: c("run-above", 60349),
		runBelow: c("run-below", 60350),
		notebookTemplate: c("notebook-template", 60351),
		debugRerun: c("debug-rerun", 60352),
		workspaceTrusted: c("workspace-trusted", 60353),
		workspaceUntrusted: c("workspace-untrusted", 60354),
		workspaceUnknown: c("workspace-unknown", 60355),
		terminalCmd: c("terminal-cmd", 60356),
		terminalDebian: c("terminal-debian", 60357),
		terminalLinux: c("terminal-linux", 60358),
		terminalPowershell: c("terminal-powershell", 60359),
		terminalTmux: c("terminal-tmux", 60360),
		terminalUbuntu: c("terminal-ubuntu", 60361),
		terminalBash: c("terminal-bash", 60362),
		arrowSwap: c("arrow-swap", 60363),
		copy: c("copy", 60364),
		personAdd: c("person-add", 60365),
		filterFilled: c("filter-filled", 60366),
		wand: c("wand", 60367),
		debugLineByLine: c("debug-line-by-line", 60368),
		inspect: c("inspect", 60369),
		layers: c("layers", 60370),
		layersDot: c("layers-dot", 60371),
		layersActive: c("layers-active", 60372),
		compass: c("compass", 60373),
		compassDot: c("compass-dot", 60374),
		compassActive: c("compass-active", 60375),
		azure: c("azure", 60376),
		issueDraft: c("issue-draft", 60377),
		gitPullRequestClosed: c("git-pull-request-closed", 60378),
		gitPullRequestDraft: c("git-pull-request-draft", 60379),
		debugAll: c("debug-all", 60380),
		debugCoverage: c("debug-coverage", 60381),
		runErrors: c("run-errors", 60382),
		folderLibrary: c("folder-library", 60383),
		debugContinueSmall: c("debug-continue-small", 60384),
		beakerStop: c("beaker-stop", 60385),
		graphLine: c("graph-line", 60386),
		graphScatter: c("graph-scatter", 60387),
		pieChart: c("pie-chart", 60388),
		bracketDot: c("bracket-dot", 60389),
		bracketError: c("bracket-error", 60390),
		lockSmall: c("lock-small", 60391),
		azureDevops: c("azure-devops", 60392),
		verifiedFilled: c("verified-filled", 60393),
		newline: c("newline", 60394),
		layout: c("layout", 60395),
		layoutActivitybarLeft: c("layout-activitybar-left", 60396),
		layoutActivitybarRight: c("layout-activitybar-right", 60397),
		layoutPanelLeft: c("layout-panel-left", 60398),
		layoutPanelCenter: c("layout-panel-center", 60399),
		layoutPanelJustify: c("layout-panel-justify", 60400),
		layoutPanelRight: c("layout-panel-right", 60401),
		layoutPanel: c("layout-panel", 60402),
		layoutSidebarLeft: c("layout-sidebar-left", 60403),
		layoutSidebarRight: c("layout-sidebar-right", 60404),
		layoutStatusbar: c("layout-statusbar", 60405),
		layoutMenubar: c("layout-menubar", 60406),
		layoutCentered: c("layout-centered", 60407),
		target: c("target", 60408),
		indent: c("indent", 60409),
		recordSmall: c("record-small", 60410),
		errorSmall: c("error-small", 60411),
		terminalDecorationError: c("terminal-decoration-error", 60411),
		arrowCircleDown: c("arrow-circle-down", 60412),
		arrowCircleLeft: c("arrow-circle-left", 60413),
		arrowCircleRight: c("arrow-circle-right", 60414),
		arrowCircleUp: c("arrow-circle-up", 60415),
		layoutSidebarRightOff: c("layout-sidebar-right-off", 60416),
		layoutPanelOff: c("layout-panel-off", 60417),
		layoutSidebarLeftOff: c("layout-sidebar-left-off", 60418),
		blank: c("blank", 60419),
		heartFilled: c("heart-filled", 60420),
		map: c("map", 60421),
		mapHorizontal: c("map-horizontal", 60421),
		foldHorizontal: c("fold-horizontal", 60421),
		mapFilled: c("map-filled", 60422),
		mapHorizontalFilled: c("map-horizontal-filled", 60422),
		foldHorizontalFilled: c("fold-horizontal-filled", 60422),
		circleSmall: c("circle-small", 60423),
		bellSlash: c("bell-slash", 60424),
		bellSlashDot: c("bell-slash-dot", 60425),
		commentUnresolved: c("comment-unresolved", 60426),
		gitPullRequestGoToChanges: c("git-pull-request-go-to-changes", 60427),
		gitPullRequestNewChanges: c("git-pull-request-new-changes", 60428),
		searchFuzzy: c("search-fuzzy", 60429),
		commentDraft: c("comment-draft", 60430),
		send: c("send", 60431),
		sparkle: c("sparkle", 60432),
		insert: c("insert", 60433),
		mic: c("mic", 60434),
		thumbsdownFilled: c("thumbsdown-filled", 60435),
		thumbsupFilled: c("thumbsup-filled", 60436),
		coffee: c("coffee", 60437),
		snake: c("snake", 60438),
		game: c("game", 60439),
		vr: c("vr", 60440),
		chip: c("chip", 60441),
		piano: c("piano", 60442),
		music: c("music", 60443),
		micFilled: c("mic-filled", 60444),
		repoFetch: c("repo-fetch", 60445),
		copilot: c("copilot", 60446),
		lightbulbSparkle: c("lightbulb-sparkle", 60447),
		robot: c("robot", 60448),
		sparkleFilled: c("sparkle-filled", 60449),
		diffSingle: c("diff-single", 60450),
		diffMultiple: c("diff-multiple", 60451),
		surroundWith: c("surround-with", 60452),
		share: c("share", 60453),
		gitStash: c("git-stash", 60454),
		gitStashApply: c("git-stash-apply", 60455),
		gitStashPop: c("git-stash-pop", 60456),
		vscode: c("vscode", 60457),
		vscodeInsiders: c("vscode-insiders", 60458),
		codeOss: c("code-oss", 60459),
		runCoverage: c("run-coverage", 60460),
		runAllCoverage: c("run-all-coverage", 60461),
		coverage: c("coverage", 60462),
		githubProject: c("github-project", 60463),
		mapVertical: c("map-vertical", 60464),
		foldVertical: c("fold-vertical", 60464),
		mapVerticalFilled: c("map-vertical-filled", 60465),
		foldVerticalFilled: c("fold-vertical-filled", 60465),
		goToSearch: c("go-to-search", 60466),
		percentage: c("percentage", 60467),
		sortPercentage: c("sort-percentage", 60467),
		attach: c("attach", 60468),
		goToEditingSession: c("go-to-editing-session", 60469),
		editSession: c("edit-session", 60470),
		codeReview: c("code-review", 60471),
		copilotWarning: c("copilot-warning", 60472),
		python: c("python", 60473),
		copilotLarge: c("copilot-large", 60474),
		copilotWarningLarge: c("copilot-warning-large", 60475),
		keyboardTab: c("keyboard-tab", 60476),
		copilotBlocked: c("copilot-blocked", 60477),
		copilotNotConnected: c("copilot-not-connected", 60478),
		flag: c("flag", 60479),
		lightbulbEmpty: c("lightbulb-empty", 60480),
		symbolMethodArrow: c("symbol-method-arrow", 60481),
		copilotUnavailable: c("copilot-unavailable", 60482),
		repoPinned: c("repo-pinned", 60483),
		keyboardTabAbove: c("keyboard-tab-above", 60484),
		keyboardTabBelow: c("keyboard-tab-below", 60485),
		gitPullRequestDone: c("git-pull-request-done", 60486),
		mcp: c("mcp", 60487),
		extensionsLarge: c("extensions-large", 60488),
		layoutPanelDock: c("layout-panel-dock", 60489),
		layoutSidebarLeftDock: c("layout-sidebar-left-dock", 60490),
		layoutSidebarRightDock: c("layout-sidebar-right-dock", 60491),
		copilotInProgress: c("copilot-in-progress", 60492),
		copilotError: c("copilot-error", 60493),
		copilotSuccess: c("copilot-success", 60494),
		chatSparkle: c("chat-sparkle", 60495),
		searchSparkle: c("search-sparkle", 60496),
		editSparkle: c("edit-sparkle", 60497),
		copilotSnooze: c("copilot-snooze", 60498),
		sendToRemoteAgent: c("send-to-remote-agent", 60499),
		commentDiscussionSparkle: c("comment-discussion-sparkle", 60500),
		chatSparkleWarning: c("chat-sparkle-warning", 60501),
		chatSparkleError: c("chat-sparkle-error", 60502),
		collection: c("collection", 60503),
		newCollection: c("new-collection", 60504),
		thinking: c("thinking", 60505),
		build: c("build", 60506),
		commentDiscussionQuote: c("comment-discussion-quote", 60507),
		cursor: c("cursor", 60508),
		eraser: c("eraser", 60509),
		fileText: c("file-text", 60510),
		quotes: c("quotes", 60512),
		rename: c("rename", 60513),
		runWithDeps: c("run-with-deps", 60514),
		debugConnected: c("debug-connected", 60515),
		strikethrough: c("strikethrough", 60516),
		openInProduct: c("open-in-product", 60517),
		indexZero: c("index-zero", 60518),
		agent: c("agent", 60519),
		editCode: c("edit-code", 60520),
		repoSelected: c("repo-selected", 60521),
		skip: c("skip", 60522),
		mergeInto: c("merge-into", 60523),
		gitBranchChanges: c("git-branch-changes", 60524),
		gitBranchStagedChanges: c("git-branch-staged-changes", 60525),
		gitBranchConflicts: c("git-branch-conflicts", 60526),
		gitBranch: c("git-branch", 60527),
		gitBranchCreate: c("git-branch-create", 60527),
		gitBranchDelete: c("git-branch-delete", 60527),
		searchLarge: c("search-large", 60528),
		terminalGitBash: c("terminal-git-bash", 60529),
		windowActive: c("window-active", 60530),
		forward: c("forward", 60531),
		download: c("download", 60532),
		clockface: c("clockface", 60533),
		unarchive: c("unarchive", 60534),
		sessionInProgress: c("session-in-progress", 60535),
		collectionSmall: c("collection-small", 60536),
		vmSmall: c("vm-small", 60537),
		cloudSmall: c("cloud-small", 60538),
		addSmall: c("add-small", 60539),
		removeSmall: c("remove-small", 60540),
		worktreeSmall: c("worktree-small", 60541),
		worktree: c("worktree", 60542),
		screenCut: c("screen-cut", 60543),
		ask: c("ask", 60544),
		openai: c("openai", 60545),
		claude: c("claude", 60546),
		openInWindow: c("open-in-window", 60547),
		newSession: c("new-session", 60548),
		terminalSecure: c("terminal-secure", 60549),
		chatImport: c("chat-import", 60550),
		chatExport: c("chat-export", 60551),
		shareWindow: c("share-window", 60552),
		circleSlashCompact: c("circle-slash-compact", 60553),
		copilotCompact: c("copilot-compact", 60554),
		folderOpenedCompact: c("folder-opened-compact", 60555),
		folderCompact: c("folder-compact", 60556),
		gearCompact: c("gear-compact", 60557),
		gitBranchCompact: c("git-branch-compact", 60558),
		libraryCompact: c("library-compact", 60559),
		recordKeysCompact: c("record-keys-compact", 60560),
		remoteCompact: c("remote-compact", 60561),
		repoForkedCompact: c("repo-forked-compact", 60562),
		repoCompact: c("repo-compact", 60563),
		shieldCompact: c("shield-compact", 60564),
		sparkleCompact: c("sparkle-compact", 60565),
		symbolColorCompact: c("symbol-color-compact", 60566),
		windowCompact: c("window-compact", 60567),
		errorCompact: c("error-compact", 60568),
		warningCompact: c("warning-compact", 60569),
		passCompact: c("pass-compact", 60570),
		important: c("important", 60571),
		importantCompact: c("important-compact", 60572),
		rocketCompact: c("rocket-compact", 60573),
		unpin: c("unpin", 60574),
		addCompact: c("add-compact", 60575),
		attachCompact: c("attach-compact", 60576),
		beakerCompact: c("beaker-compact", 60577),
		checkCompact: c("check-compact", 60578),
		checklistCompact: c("checklist-compact", 60579),
		chevronDownCompact: c("chevron-down-compact", 60580),
		chevronLeftCompact: c("chevron-left-compact", 60581),
		chevronRightCompact: c("chevron-right-compact", 60582),
		chevronUpCompact: c("chevron-up-compact", 60583),
		circleFilledCompact: c("circle-filled-compact", 60584),
		circleSmallFilledCompact: c("circle-small-filled-compact", 60585),
		closeCompact: c("close-compact", 60586),
		collapseAllCompact: c("collapse-all-compact", 60587),
		commentCompact: c("comment-compact", 60588),
		commentUnresolvedCompact: c("comment-unresolved-compact", 60589),
		debugConnectedCompact: c("debug-connected-compact", 60590),
		debugDisconnectCompact: c("debug-disconnect-compact", 60591),
		editCompact: c("edit-compact", 60592),
		fileMediaCompact: c("file-media-compact", 60593),
		gitFetch: c("git-fetch", 60594),
		lightbulbCompact: c("lightbulb-compact", 60595),
		loadingCompact: c("loading-compact", 60596),
		passFilledCompact: c("pass-filled-compact", 60597),
		projectCompact: c("project-compact", 60598),
		refreshCompact: c("refresh-compact", 60599),
		searchCompact: c("search-compact", 60600),
		sessionInProgressCompact: c("session-in-progress-compact", 60601),
		syncCompact: c("sync-compact", 60602),
		terminalCompact: c("terminal-compact", 60603),
		vmPending: c("vm-pending", 60604),
		worktreeCompact: c("worktree-compact", 60605),
		developerTools: c("developer-tools", 60606),
		cloudCompact: c("cloud-compact", 60607),
		agentCompact: c("agent-compact", 60608),
		askCompact: c("ask-compact", 60609),
		settingsCompact: c("settings-compact", 60610),
		vmCompact: c("vm-compact", 60611),
		runCompact: c("run-compact", 60612),
		gitPullRequestComment: c("git-pull-request-comment", 60613),
		gitPullRequestError: c("git-pull-request-error", 60614),
		rightPanelHide: c("right-panel-hide", 60615),
		rightPanelShow: c("right-panel-show", 60616),
		vscodeInsidersOutline: c("vscode-insiders-outline", 60617),
		vscodeOutline: c("vscode-outline", 60618),
		voiceMode: c("voice-mode", 60619),
		voiceModeCompact: c("voice-mode-compact", 60620),
		micDownload: c("mic-download", 60621),
		micDownloadCompact: c("mic-download-compact", 60622),
		voiceModeDownload: c("voice-mode-download", 60623),
		voiceModeDownloadCompact: c("voice-mode-download-compact", 60624),
		googleGemini: c("google-gemini", 60625),
		kimi: c("kimi", 60626),
		microsoft: c("microsoft", 60627),
		fish1Happy: c("fish1-happy", 60628),
		fish1Neutral: c("fish1-neutral", 60629),
		fish1Sad: c("fish1-sad", 60630),
		fish1VerySad: c("fish1-very-sad", 60631),
		fish2Happy: c("fish2-happy", 60632),
		fish2Neutral: c("fish2-neutral", 60633),
		fish2Sad: c("fish2-sad", 60634),
		fish2VerySad: c("fish2-very-sad", 60635),
		fish3Happy: c("fish3-happy", 60636),
		fish3Neutral: c("fish3-neutral", 60637),
		fish3Sad: c("fish3-sad", 60638),
		fish3VerySad: c("fish3-very-sad", 60639),
		fish4Happy: c("fish4-happy", 60640),
		fish4Neutral: c("fish4-neutral", 60641),
		fish4Sad: c("fish4-sad", 60642),
		fish4VerySad: c("fish4-very-sad", 60643),
		personVoice: c("person-voice", 60644),
		personVoiceCompact: c("person-voice-compact", 60645),
		personVoiceFilled: c("person-voice-filled", 60646),
		personVoiceFilledCompact: c("person-voice-filled-compact", 60647),
		cloudDownloadCompact: c("cloud-download-compact", 60648),
		cloudUploadCompact: c("cloud-upload-compact", 60649),
		micCompact: c("mic-compact", 60650),
		arrowUpCompact: c("arrow-up-compact", 60651),
		xai: c("xai", 60652),
		arrowCircleUpSparkle: c("arrow-circle-up-sparkle", 60653),
		closeSmall: c("close-small", 60654),
		bookCompact: c("book-compact", 60655),
		micOff: c("mic-off", 60656),
		micOffCompact: c("mic-off-compact", 60657),
		copilotDot: c("copilot-dot", 60658),
		copilotDotCompact: c("copilot-dot-compact", 60659),
		layoutDensityCompact: c("layout-density-compact", 60660),
		layoutDensityDefault: c("layout-density-default", 60661),
		gripperCorner: c("gripper-corner", 60662),
		meteredConnection: c("metered-connection", 60663),
		reportQuestion: c("report-question", 60664),
		trophy: c("trophy", 60665)
	}, Sc = {
		dialogError: c("dialog-error", "error"),
		dialogWarning: c("dialog-warning", "warning"),
		dialogInfo: c("dialog-info", "info"),
		dialogClose: c("dialog-close", "close"),
		treeItemExpanded: c("tree-item-expanded", "chevron-down"),
		treeFilterOnTypeOn: c("tree-filter-on-type-on", "list-filter"),
		treeFilterOnTypeOff: c("tree-filter-on-type-off", "list-selection"),
		treeFilterClear: c("tree-filter-clear", "close"),
		treeItemLoading: c("tree-item-loading", "loading"),
		menuSelection: c("menu-selection", "check"),
		menuSubmenu: c("menu-submenu", "chevron-right"),
		menuBarMore: c("menubar-more", "more"),
		scrollbarButtonLeft: c("scrollbar-button-left", "triangle-left"),
		scrollbarButtonRight: c("scrollbar-button-right", "triangle-right"),
		scrollbarButtonUp: c("scrollbar-button-up", "triangle-up"),
		scrollbarButtonDown: c("scrollbar-button-down", "triangle-down"),
		toolBarMore: c("toolbar-more", "more"),
		quickInputBack: c("quick-input-back", "arrow-left"),
		dropDownButton: c("drop-down-button", 60084),
		symbolCustomColor: c("symbol-customcolor", 60252),
		exportIcon: c("export", 60332),
		workspaceUnspecified: c("workspace-unspecified", 60355),
		newLine: c("newline", 60394),
		thumbsDownFilled: c("thumbsdown-filled", 60435),
		thumbsUpFilled: c("thumbsup-filled", 60436),
		gitFetch: c("git-fetch", 60445),
		lightbulbSparkleAutofix: c("lightbulb-sparkle-autofix", 60447),
		debugBreakpointPending: c("debug-breakpoint-pending", 60377),
		chatImport: c("chat-import", 60550),
		chatExport: c("chat-export", 60551),
		compare: c("compare", 60666),
		gitBranchCheckout: c("git-branch-checkout", 60667)
	}, O = {
		...Nc,
		...Sc
	};
	var _c = class {
		constructor() {
			this._tokenizationSupports = /* @__PURE__ */ new Map(), this._factories = /* @__PURE__ */ new Map(), this._onDidChange = new Ce(), this.onDidChange = this._onDidChange.event, this._colorMap = null;
		}
		handleChange(e) {
			this._onDidChange.fire({
				changedLanguages: e,
				changedColorMap: !1
			});
		}
		register(e, t) {
			return this._tokenizationSupports.set(e, t), this.handleChange([e]), Nt(() => {
				this._tokenizationSupports.get(e) === t && (this._tokenizationSupports.delete(e), this.handleChange([e]));
			});
		}
		get(e) {
			return this._tokenizationSupports.get(e) || null;
		}
		registerFactory(e, t) {
			this._factories.get(e)?.dispose();
			const n = new xc(this, e, t);
			return this._factories.set(e, n), Nt(() => {
				const r = this._factories.get(e);
				!r || r !== n || (this._factories.delete(e), r.dispose());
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
	}, xc = class extends St {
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
	}, Ac = class {
		constructor(e, t, n) {
			this.offset = e, this.type = t, this.language = n, this._tokenBrand = void 0;
		}
		toString() {
			return "(" + this.offset + ", " + this.type + ")";
		}
	}, Is;
	(function(e) {
		e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease";
	})(Is || (Is = {}));
	var Ds;
	(function(e) {
		const t = /* @__PURE__ */ new Map();
		t.set(0, O.symbolMethod), t.set(1, O.symbolFunction), t.set(2, O.symbolConstructor), t.set(3, O.symbolField), t.set(4, O.symbolVariable), t.set(5, O.symbolClass), t.set(6, O.symbolStruct), t.set(7, O.symbolInterface), t.set(8, O.symbolModule), t.set(9, O.symbolProperty), t.set(10, O.symbolEvent), t.set(11, O.symbolOperator), t.set(12, O.symbolUnit), t.set(13, O.symbolValue), t.set(15, O.symbolEnum), t.set(14, O.symbolConstant), t.set(16, O.symbolEnumMember), t.set(17, O.symbolKeyword), t.set(28, O.symbolSnippet), t.set(18, O.symbolText), t.set(19, O.symbolColor), t.set(20, O.symbolFile), t.set(21, O.symbolReference), t.set(22, O.symbolCustomColor), t.set(23, O.symbolFolder), t.set(24, O.symbolTypeParameter), t.set(25, O.account), t.set(26, O.issues), t.set(27, O.tools);
		function n(a) {
			let o = t.get(a);
			return o || (console.info("No codicon found for CompletionItemKind " + a), o = O.symbolProperty), o;
		}
		e.toIcon = n;
		function r(a) {
			switch (a) {
				case 0: return q(785, "Method");
				case 1: return q(786, "Function");
				case 2: return q(787, "Constructor");
				case 3: return q(788, "Field");
				case 4: return q(789, "Variable");
				case 5: return q(790, "Class");
				case 6: return q(791, "Struct");
				case 7: return q(792, "Interface");
				case 8: return q(793, "Module");
				case 9: return q(794, "Property");
				case 10: return q(795, "Event");
				case 11: return q(796, "Operator");
				case 12: return q(797, "Unit");
				case 13: return q(798, "Value");
				case 14: return q(799, "Constant");
				case 15: return q(800, "Enum");
				case 16: return q(801, "Enum Member");
				case 17: return q(802, "Keyword");
				case 18: return q(803, "Text");
				case 19: return q(804, "Color");
				case 20: return q(805, "File");
				case 21: return q(806, "Reference");
				case 22: return q(807, "Custom Color");
				case 23: return q(808, "Folder");
				case 24: return q(809, "Type Parameter");
				case 25: return q(810, "User");
				case 26: return q(811, "Issue");
				case 27: return q(812, "Tool");
				case 28: return q(813, "Snippet");
				default: return "";
			}
		}
		e.toLabel = r;
		const i = /* @__PURE__ */ new Map();
		i.set("method", 0), i.set("function", 1), i.set("constructor", 2), i.set("field", 3), i.set("variable", 4), i.set("class", 5), i.set("struct", 6), i.set("interface", 7), i.set("module", 8), i.set("property", 9), i.set("event", 10), i.set("operator", 11), i.set("unit", 12), i.set("value", 13), i.set("constant", 14), i.set("enum", 15), i.set("enum-member", 16), i.set("enumMember", 16), i.set("keyword", 17), i.set("snippet", 28), i.set("text", 18), i.set("color", 19), i.set("file", 20), i.set("reference", 21), i.set("customcolor", 22), i.set("folder", 23), i.set("type-parameter", 24), i.set("typeParameter", 24), i.set("account", 25), i.set("issue", 26), i.set("tool", 27);
		function s(a, o) {
			let l = i.get(a);
			return typeof l > "u" && !o && (l = 9), l;
		}
		e.fromString = s;
	})(Ds || (Ds = {}));
	var Fs;
	(function(e) {
		e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit";
	})(Fs || (Fs = {}));
	var Vs;
	(function(e) {
		e[e.Code = 1] = "Code", e[e.Label = 2] = "Label";
	})(Vs || (Vs = {}));
	var $s;
	(function(e) {
		e[e.Accepted = 0] = "Accepted", e[e.Rejected = 1] = "Rejected", e[e.Ignored = 2] = "Ignored";
	})($s || ($s = {}));
	var Os;
	(function(e) {
		e[e.Automatic = 0] = "Automatic", e[e.PasteAs = 1] = "PasteAs";
	})(Os || (Os = {}));
	var qs;
	(function(e) {
		e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange";
	})(qs || (qs = {}));
	var Bs;
	(function(e) {
		e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write";
	})(Bs || (Bs = {}));
	q(814, "array"), q(815, "boolean"), q(816, "class"), q(817, "constant"), q(818, "constructor"), q(819, "enumeration"), q(820, "enumeration member"), q(821, "event"), q(822, "field"), q(823, "file"), q(824, "function"), q(825, "interface"), q(826, "key"), q(827, "method"), q(828, "module"), q(829, "namespace"), q(830, "null"), q(831, "number"), q(832, "object"), q(833, "operator"), q(834, "package"), q(835, "property"), q(836, "string"), q(837, "struct"), q(838, "type parameter"), q(839, "variable");
	var Us;
	(function(e) {
		const t = /* @__PURE__ */ new Map();
		t.set(0, O.symbolFile), t.set(1, O.symbolModule), t.set(2, O.symbolNamespace), t.set(3, O.symbolPackage), t.set(4, O.symbolClass), t.set(5, O.symbolMethod), t.set(6, O.symbolProperty), t.set(7, O.symbolField), t.set(8, O.symbolConstructor), t.set(9, O.symbolEnum), t.set(10, O.symbolInterface), t.set(11, O.symbolFunction), t.set(12, O.symbolVariable), t.set(13, O.symbolConstant), t.set(14, O.symbolString), t.set(15, O.symbolNumber), t.set(16, O.symbolBoolean), t.set(17, O.symbolArray), t.set(18, O.symbolObject), t.set(19, O.symbolKey), t.set(20, O.symbolNull), t.set(21, O.symbolEnumMember), t.set(22, O.symbolStruct), t.set(23, O.symbolEvent), t.set(24, O.symbolOperator), t.set(25, O.symbolTypeParameter);
		function n(s) {
			let a = t.get(s);
			return a || (console.info("No codicon found for SymbolKind " + s), a = O.symbolProperty), a;
		}
		e.toIcon = n;
		const r = /* @__PURE__ */ new Map();
		r.set(0, 20), r.set(1, 8), r.set(2, 8), r.set(3, 8), r.set(4, 5), r.set(5, 0), r.set(6, 9), r.set(7, 3), r.set(8, 2), r.set(9, 15), r.set(10, 7), r.set(11, 1), r.set(12, 4), r.set(13, 14), r.set(14, 18), r.set(15, 13), r.set(16, 13), r.set(17, 13), r.set(18, 13), r.set(19, 17), r.set(20, 13), r.set(21, 16), r.set(22, 6), r.set(23, 10), r.set(24, 11), r.set(25, 24);
		function i(s) {
			let a = r.get(s);
			return a === void 0 && (console.info("No completion kind found for SymbolKind " + s), a = 20), a;
		}
		e.toCompletionKind = i;
	})(Us || (Us = {}));
	var js;
	(function(e) {
		e[e.Declaration = 1] = "Declaration", e[e.Header = 2] = "Header", e[e.Implementation = 3] = "Implementation", e[e.Dependency = 4] = "Dependency", e[e.Other = 5] = "Other";
	})(js || (js = {}));
	var Ws;
	(function(e) {
		e[e.Test = 1] = "Test";
	})(Ws || (Ws = {}));
	(class st {
		static {
			this.Comment = new st("comment");
		}
		static {
			this.Imports = new st("imports");
		}
		static {
			this.Region = new st("region");
		}
		static fromValue(t) {
			switch (t) {
				case "comment": return st.Comment;
				case "imports": return st.Imports;
				case "region": return st.Region;
			}
			return new st(t);
		}
		constructor(t) {
			this.value = t;
		}
	});
	var zs;
	(function(e) {
		e[e.AIGenerated = 1] = "AIGenerated";
	})(zs || (zs = {}));
	var Hs;
	(function(e) {
		e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic";
	})(Hs || (Hs = {}));
	var Gs;
	(function(e) {
		function t(n) {
			return !n || typeof n != "object" ? !1 : typeof n.id == "string" && typeof n.title == "string";
		}
		e.is = t;
	})(Gs || (Gs = {}));
	var Js;
	(function(e) {
		e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter";
	})(Js || (Js = {}));
	new _c();
	var Xs;
	(function(e) {
		e[e.Unknown = 0] = "Unknown", e[e.Disabled = 1] = "Disabled", e[e.Enabled = 2] = "Enabled";
	})(Xs || (Xs = {}));
	var Qs;
	(function(e) {
		e[e.Invoke = 1] = "Invoke", e[e.Auto = 2] = "Auto";
	})(Qs || (Qs = {}));
	var Zs;
	(function(e) {
		e[e.None = 0] = "None", e[e.KeepWhitespace = 1] = "KeepWhitespace", e[e.InsertAsSnippet = 4] = "InsertAsSnippet";
	})(Zs || (Zs = {}));
	var Ys;
	(function(e) {
		e[e.Method = 0] = "Method", e[e.Function = 1] = "Function", e[e.Constructor = 2] = "Constructor", e[e.Field = 3] = "Field", e[e.Variable = 4] = "Variable", e[e.Class = 5] = "Class", e[e.Struct = 6] = "Struct", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Event = 10] = "Event", e[e.Operator = 11] = "Operator", e[e.Unit = 12] = "Unit", e[e.Value = 13] = "Value", e[e.Constant = 14] = "Constant", e[e.Enum = 15] = "Enum", e[e.EnumMember = 16] = "EnumMember", e[e.Keyword = 17] = "Keyword", e[e.Text = 18] = "Text", e[e.Color = 19] = "Color", e[e.File = 20] = "File", e[e.Reference = 21] = "Reference", e[e.Customcolor = 22] = "Customcolor", e[e.Folder = 23] = "Folder", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e[e.Tool = 27] = "Tool", e[e.Snippet = 28] = "Snippet";
	})(Ys || (Ys = {}));
	var Ks;
	(function(e) {
		e[e.Deprecated = 1] = "Deprecated";
	})(Ks || (Ks = {}));
	var ea;
	(function(e) {
		e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions";
	})(ea || (ea = {}));
	var ta;
	(function(e) {
		e[e.EXACT = 0] = "EXACT", e[e.ABOVE = 1] = "ABOVE", e[e.BELOW = 2] = "BELOW";
	})(ta || (ta = {}));
	var na;
	(function(e) {
		e[e.NotSet = 0] = "NotSet", e[e.ContentFlush = 1] = "ContentFlush", e[e.RecoverFromMarkers = 2] = "RecoverFromMarkers", e[e.Explicit = 3] = "Explicit", e[e.Paste = 4] = "Paste", e[e.Undo = 5] = "Undo", e[e.Redo = 6] = "Redo";
	})(na || (na = {}));
	var ra;
	(function(e) {
		e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF";
	})(ra || (ra = {}));
	var ia;
	(function(e) {
		e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write";
	})(ia || (ia = {}));
	var sa;
	(function(e) {
		e[e.None = 0] = "None", e[e.Keep = 1] = "Keep", e[e.Brackets = 2] = "Brackets", e[e.Advanced = 3] = "Advanced", e[e.Full = 4] = "Full";
	})(sa || (sa = {}));
	var aa;
	(function(e) {
		e[e.acceptSuggestionOnCommitCharacter = 0] = "acceptSuggestionOnCommitCharacter", e[e.acceptSuggestionOnEnter = 1] = "acceptSuggestionOnEnter", e[e.accessibilitySupport = 2] = "accessibilitySupport", e[e.accessibilityPageSize = 3] = "accessibilityPageSize", e[e.allowOverflow = 4] = "allowOverflow", e[e.allowVariableLineHeights = 5] = "allowVariableLineHeights", e[e.allowVariableFonts = 6] = "allowVariableFonts", e[e.allowVariableFontsInAccessibilityMode = 7] = "allowVariableFontsInAccessibilityMode", e[e.ariaLabel = 8] = "ariaLabel", e[e.ariaRequired = 9] = "ariaRequired", e[e.autoClosingBrackets = 10] = "autoClosingBrackets", e[e.autoClosingComments = 11] = "autoClosingComments", e[e.screenReaderAnnounceInlineSuggestion = 12] = "screenReaderAnnounceInlineSuggestion", e[e.autoClosingDelete = 13] = "autoClosingDelete", e[e.autoClosingOvertype = 14] = "autoClosingOvertype", e[e.autoClosingQuotes = 15] = "autoClosingQuotes", e[e.autoIndent = 16] = "autoIndent", e[e.autoIndentOnPaste = 17] = "autoIndentOnPaste", e[e.autoIndentOnPasteWithinString = 18] = "autoIndentOnPasteWithinString", e[e.automaticLayout = 19] = "automaticLayout", e[e.autoSurround = 20] = "autoSurround", e[e.bracketPairColorization = 21] = "bracketPairColorization", e[e.guides = 22] = "guides", e[e.codeLens = 23] = "codeLens", e[e.codeLensFontFamily = 24] = "codeLensFontFamily", e[e.codeLensFontSize = 25] = "codeLensFontSize", e[e.colorDecorators = 26] = "colorDecorators", e[e.colorDecoratorsLimit = 27] = "colorDecoratorsLimit", e[e.columnSelection = 28] = "columnSelection", e[e.comments = 29] = "comments", e[e.contextmenu = 30] = "contextmenu", e[e.copyWithSyntaxHighlighting = 31] = "copyWithSyntaxHighlighting", e[e.cursorBlinking = 32] = "cursorBlinking", e[e.cursorSmoothCaretAnimation = 33] = "cursorSmoothCaretAnimation", e[e.cursorStyle = 34] = "cursorStyle", e[e.cursorSurroundingLines = 35] = "cursorSurroundingLines", e[e.cursorSurroundingLinesStyle = 36] = "cursorSurroundingLinesStyle", e[e.cursorWidth = 37] = "cursorWidth", e[e.cursorHeight = 38] = "cursorHeight", e[e.disableLayerHinting = 39] = "disableLayerHinting", e[e.disableMonospaceOptimizations = 40] = "disableMonospaceOptimizations", e[e.domReadOnly = 41] = "domReadOnly", e[e.dragAndDrop = 42] = "dragAndDrop", e[e.dropIntoEditor = 43] = "dropIntoEditor", e[e.editContext = 44] = "editContext", e[e.emptySelectionClipboard = 45] = "emptySelectionClipboard", e[e.experimentalGpuAcceleration = 46] = "experimentalGpuAcceleration", e[e.experimentalWhitespaceRendering = 47] = "experimentalWhitespaceRendering", e[e.extraEditorClassName = 48] = "extraEditorClassName", e[e.fastScrollSensitivity = 49] = "fastScrollSensitivity", e[e.find = 50] = "find", e[e.fixedOverflowWidgets = 51] = "fixedOverflowWidgets", e[e.folding = 52] = "folding", e[e.foldingStrategy = 53] = "foldingStrategy", e[e.foldingHighlight = 54] = "foldingHighlight", e[e.foldingImportsByDefault = 55] = "foldingImportsByDefault", e[e.foldingMaximumRegions = 56] = "foldingMaximumRegions", e[e.unfoldOnClickAfterEndOfLine = 57] = "unfoldOnClickAfterEndOfLine", e[e.fontFamily = 58] = "fontFamily", e[e.fontInfo = 59] = "fontInfo", e[e.fontLigatures = 60] = "fontLigatures", e[e.fontSize = 61] = "fontSize", e[e.fontWeight = 62] = "fontWeight", e[e.fontVariations = 63] = "fontVariations", e[e.formatOnPaste = 64] = "formatOnPaste", e[e.formatOnType = 65] = "formatOnType", e[e.glyphMargin = 66] = "glyphMargin", e[e.gotoLocation = 67] = "gotoLocation", e[e.hideCursorInOverviewRuler = 68] = "hideCursorInOverviewRuler", e[e.hover = 69] = "hover", e[e.inDiffEditor = 70] = "inDiffEditor", e[e.inlineSuggest = 71] = "inlineSuggest", e[e.letterSpacing = 72] = "letterSpacing", e[e.lightbulb = 73] = "lightbulb", e[e.lineDecorationsWidth = 74] = "lineDecorationsWidth", e[e.lineHeight = 75] = "lineHeight", e[e.lineNumbers = 76] = "lineNumbers", e[e.lineNumbersMinChars = 77] = "lineNumbersMinChars", e[e.linkedEditing = 78] = "linkedEditing", e[e.links = 79] = "links", e[e.markdownImages = 80] = "markdownImages", e[e.matchBrackets = 81] = "matchBrackets", e[e.minimap = 82] = "minimap", e[e.mouseStyle = 83] = "mouseStyle", e[e.mouseWheelScrollSensitivity = 84] = "mouseWheelScrollSensitivity", e[e.mouseWheelZoom = 85] = "mouseWheelZoom", e[e.multiCursorMergeOverlapping = 86] = "multiCursorMergeOverlapping", e[e.multiCursorModifier = 87] = "multiCursorModifier", e[e.mouseMiddleClickAction = 88] = "mouseMiddleClickAction", e[e.multiCursorPaste = 89] = "multiCursorPaste", e[e.multiCursorLimit = 90] = "multiCursorLimit", e[e.occurrencesHighlight = 91] = "occurrencesHighlight", e[e.occurrencesHighlightDelay = 92] = "occurrencesHighlightDelay", e[e.occurrencesHighlightFromAllProviders = 93] = "occurrencesHighlightFromAllProviders", e[e.overtypeCursorStyle = 94] = "overtypeCursorStyle", e[e.overtypeOnPaste = 95] = "overtypeOnPaste", e[e.overviewRulerBorder = 96] = "overviewRulerBorder", e[e.overviewRulerLanes = 97] = "overviewRulerLanes", e[e.padding = 98] = "padding", e[e.pasteAs = 99] = "pasteAs", e[e.parameterHints = 100] = "parameterHints", e[e.peekWidgetDefaultFocus = 101] = "peekWidgetDefaultFocus", e[e.placeholder = 102] = "placeholder", e[e.definitionLinkOpensInPeek = 103] = "definitionLinkOpensInPeek", e[e.quickSuggestions = 104] = "quickSuggestions", e[e.quickSuggestionsDelay = 105] = "quickSuggestionsDelay", e[e.readOnly = 106] = "readOnly", e[e.readOnlyMessage = 107] = "readOnlyMessage", e[e.renameOnType = 108] = "renameOnType", e[e.renderRichScreenReaderContent = 109] = "renderRichScreenReaderContent", e[e.renderControlCharacters = 110] = "renderControlCharacters", e[e.renderFinalNewline = 111] = "renderFinalNewline", e[e.renderLineHighlight = 112] = "renderLineHighlight", e[e.renderLineHighlightOnlyWhenFocus = 113] = "renderLineHighlightOnlyWhenFocus", e[e.renderValidationDecorations = 114] = "renderValidationDecorations", e[e.renderWhitespace = 115] = "renderWhitespace", e[e.revealHorizontalRightPadding = 116] = "revealHorizontalRightPadding", e[e.roundedSelection = 117] = "roundedSelection", e[e.rulers = 118] = "rulers", e[e.scrollbar = 119] = "scrollbar", e[e.scrollBeyondLastColumn = 120] = "scrollBeyondLastColumn", e[e.scrollBeyondLastLine = 121] = "scrollBeyondLastLine", e[e.scrollPredominantAxis = 122] = "scrollPredominantAxis", e[e.selectionClipboard = 123] = "selectionClipboard", e[e.selectionHighlight = 124] = "selectionHighlight", e[e.selectionHighlightMaxLength = 125] = "selectionHighlightMaxLength", e[e.selectionHighlightMultiline = 126] = "selectionHighlightMultiline", e[e.selectedTextMatchMode = 127] = "selectedTextMatchMode", e[e.selectOnLineNumbers = 128] = "selectOnLineNumbers", e[e.showFoldingControls = 129] = "showFoldingControls", e[e.showUnused = 130] = "showUnused", e[e.snippetSuggestions = 131] = "snippetSuggestions", e[e.smartSelect = 132] = "smartSelect", e[e.smoothScrolling = 133] = "smoothScrolling", e[e.stickyScroll = 134] = "stickyScroll", e[e.stickyTabStops = 135] = "stickyTabStops", e[e.stopRenderingLineAfter = 136] = "stopRenderingLineAfter", e[e.suggest = 137] = "suggest", e[e.suggestFontSize = 138] = "suggestFontSize", e[e.suggestLineHeight = 139] = "suggestLineHeight", e[e.suggestOnTriggerCharacters = 140] = "suggestOnTriggerCharacters", e[e.suggestSelection = 141] = "suggestSelection", e[e.tabCompletion = 142] = "tabCompletion", e[e.tabIndex = 143] = "tabIndex", e[e.trimWhitespaceOnDelete = 144] = "trimWhitespaceOnDelete", e[e.unicodeHighlighting = 145] = "unicodeHighlighting", e[e.unusualLineTerminators = 146] = "unusualLineTerminators", e[e.useShadowDOM = 147] = "useShadowDOM", e[e.useTabStops = 148] = "useTabStops", e[e.wordBreak = 149] = "wordBreak", e[e.wordSegmenterLocales = 150] = "wordSegmenterLocales", e[e.wordSeparators = 151] = "wordSeparators", e[e.wordWrap = 152] = "wordWrap", e[e.wordWrapBreakAfterCharacters = 153] = "wordWrapBreakAfterCharacters", e[e.wordWrapBreakBeforeCharacters = 154] = "wordWrapBreakBeforeCharacters", e[e.wordWrapColumn = 155] = "wordWrapColumn", e[e.wordWrapOverride1 = 156] = "wordWrapOverride1", e[e.wordWrapOverride2 = 157] = "wordWrapOverride2", e[e.wrappingIndent = 158] = "wrappingIndent", e[e.wrappingStrategy = 159] = "wrappingStrategy", e[e.showDeprecated = 160] = "showDeprecated", e[e.inertialScroll = 161] = "inertialScroll", e[e.inlayHints = 162] = "inlayHints", e[e.wrapOnEscapedLineFeeds = 163] = "wrapOnEscapedLineFeeds", e[e.wordWrapIndicator = 164] = "wordWrapIndicator", e[e.effectiveCursorStyle = 165] = "effectiveCursorStyle", e[e.editorClassName = 166] = "editorClassName", e[e.pixelRatio = 167] = "pixelRatio", e[e.tabFocusMode = 168] = "tabFocusMode", e[e.layoutInfo = 169] = "layoutInfo", e[e.wrappingInfo = 170] = "wrappingInfo", e[e.defaultColorDecorators = 171] = "defaultColorDecorators", e[e.colorDecoratorsActivatedOn = 172] = "colorDecoratorsActivatedOn", e[e.inlineCompletionsAccessibilityVerbose = 173] = "inlineCompletionsAccessibilityVerbose", e[e.effectiveEditContext = 174] = "effectiveEditContext", e[e.scrollOnMiddleClick = 175] = "scrollOnMiddleClick", e[e.effectiveAllowVariableFonts = 176] = "effectiveAllowVariableFonts", e[e.doubleClickSelectsBlock = 177] = "doubleClickSelectsBlock", e[e.fullwidthCharacterWidth = 178] = "fullwidthCharacterWidth", e[e.effectiveFullwidthCharacterWidth = 179] = "effectiveFullwidthCharacterWidth";
	})(aa || (aa = {}));
	var oa;
	(function(e) {
		e[e.TextDefined = 0] = "TextDefined", e[e.LF = 1] = "LF", e[e.CRLF = 2] = "CRLF";
	})(oa || (oa = {}));
	var la;
	(function(e) {
		e[e.LF = 0] = "LF", e[e.CRLF = 1] = "CRLF";
	})(la || (la = {}));
	var ua;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 3] = "Right";
	})(ua || (ua = {}));
	var ca;
	(function(e) {
		e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease";
	})(ca || (ca = {}));
	var ha;
	(function(e) {
		e[e.None = 0] = "None", e[e.Indent = 1] = "Indent", e[e.IndentOutdent = 2] = "IndentOutdent", e[e.Outdent = 3] = "Outdent";
	})(ha || (ha = {}));
	var fa;
	(function(e) {
		e[e.Both = 0] = "Both", e[e.Right = 1] = "Right", e[e.Left = 2] = "Left", e[e.None = 3] = "None";
	})(fa || (fa = {}));
	var ma;
	(function(e) {
		e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter";
	})(ma || (ma = {}));
	var ga;
	(function(e) {
		e[e.Accepted = 0] = "Accepted", e[e.Rejected = 1] = "Rejected", e[e.Ignored = 2] = "Ignored";
	})(ga || (ga = {}));
	var da;
	(function(e) {
		e[e.Code = 1] = "Code", e[e.Label = 2] = "Label";
	})(da || (da = {}));
	var pa;
	(function(e) {
		e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit";
	})(pa || (pa = {}));
	var zr;
	(function(e) {
		e[e.DependsOnKbLayout = -1] = "DependsOnKbLayout", e[e.Unknown = 0] = "Unknown", e[e.Backspace = 1] = "Backspace", e[e.Tab = 2] = "Tab", e[e.Enter = 3] = "Enter", e[e.Shift = 4] = "Shift", e[e.Ctrl = 5] = "Ctrl", e[e.Alt = 6] = "Alt", e[e.PauseBreak = 7] = "PauseBreak", e[e.CapsLock = 8] = "CapsLock", e[e.Escape = 9] = "Escape", e[e.Space = 10] = "Space", e[e.PageUp = 11] = "PageUp", e[e.PageDown = 12] = "PageDown", e[e.End = 13] = "End", e[e.Home = 14] = "Home", e[e.LeftArrow = 15] = "LeftArrow", e[e.UpArrow = 16] = "UpArrow", e[e.RightArrow = 17] = "RightArrow", e[e.DownArrow = 18] = "DownArrow", e[e.Insert = 19] = "Insert", e[e.Delete = 20] = "Delete", e[e.Digit0 = 21] = "Digit0", e[e.Digit1 = 22] = "Digit1", e[e.Digit2 = 23] = "Digit2", e[e.Digit3 = 24] = "Digit3", e[e.Digit4 = 25] = "Digit4", e[e.Digit5 = 26] = "Digit5", e[e.Digit6 = 27] = "Digit6", e[e.Digit7 = 28] = "Digit7", e[e.Digit8 = 29] = "Digit8", e[e.Digit9 = 30] = "Digit9", e[e.KeyA = 31] = "KeyA", e[e.KeyB = 32] = "KeyB", e[e.KeyC = 33] = "KeyC", e[e.KeyD = 34] = "KeyD", e[e.KeyE = 35] = "KeyE", e[e.KeyF = 36] = "KeyF", e[e.KeyG = 37] = "KeyG", e[e.KeyH = 38] = "KeyH", e[e.KeyI = 39] = "KeyI", e[e.KeyJ = 40] = "KeyJ", e[e.KeyK = 41] = "KeyK", e[e.KeyL = 42] = "KeyL", e[e.KeyM = 43] = "KeyM", e[e.KeyN = 44] = "KeyN", e[e.KeyO = 45] = "KeyO", e[e.KeyP = 46] = "KeyP", e[e.KeyQ = 47] = "KeyQ", e[e.KeyR = 48] = "KeyR", e[e.KeyS = 49] = "KeyS", e[e.KeyT = 50] = "KeyT", e[e.KeyU = 51] = "KeyU", e[e.KeyV = 52] = "KeyV", e[e.KeyW = 53] = "KeyW", e[e.KeyX = 54] = "KeyX", e[e.KeyY = 55] = "KeyY", e[e.KeyZ = 56] = "KeyZ", e[e.Meta = 57] = "Meta", e[e.ContextMenu = 58] = "ContextMenu", e[e.F1 = 59] = "F1", e[e.F2 = 60] = "F2", e[e.F3 = 61] = "F3", e[e.F4 = 62] = "F4", e[e.F5 = 63] = "F5", e[e.F6 = 64] = "F6", e[e.F7 = 65] = "F7", e[e.F8 = 66] = "F8", e[e.F9 = 67] = "F9", e[e.F10 = 68] = "F10", e[e.F11 = 69] = "F11", e[e.F12 = 70] = "F12", e[e.F13 = 71] = "F13", e[e.F14 = 72] = "F14", e[e.F15 = 73] = "F15", e[e.F16 = 74] = "F16", e[e.F17 = 75] = "F17", e[e.F18 = 76] = "F18", e[e.F19 = 77] = "F19", e[e.F20 = 78] = "F20", e[e.F21 = 79] = "F21", e[e.F22 = 80] = "F22", e[e.F23 = 81] = "F23", e[e.F24 = 82] = "F24", e[e.NumLock = 83] = "NumLock", e[e.ScrollLock = 84] = "ScrollLock", e[e.Semicolon = 85] = "Semicolon", e[e.Equal = 86] = "Equal", e[e.Comma = 87] = "Comma", e[e.Minus = 88] = "Minus", e[e.Period = 89] = "Period", e[e.Slash = 90] = "Slash", e[e.Backquote = 91] = "Backquote", e[e.BracketLeft = 92] = "BracketLeft", e[e.Backslash = 93] = "Backslash", e[e.BracketRight = 94] = "BracketRight", e[e.Quote = 95] = "Quote", e[e.OEM_8 = 96] = "OEM_8", e[e.IntlBackslash = 97] = "IntlBackslash", e[e.Numpad0 = 98] = "Numpad0", e[e.Numpad1 = 99] = "Numpad1", e[e.Numpad2 = 100] = "Numpad2", e[e.Numpad3 = 101] = "Numpad3", e[e.Numpad4 = 102] = "Numpad4", e[e.Numpad5 = 103] = "Numpad5", e[e.Numpad6 = 104] = "Numpad6", e[e.Numpad7 = 105] = "Numpad7", e[e.Numpad8 = 106] = "Numpad8", e[e.Numpad9 = 107] = "Numpad9", e[e.NumpadMultiply = 108] = "NumpadMultiply", e[e.NumpadAdd = 109] = "NumpadAdd", e[e.NUMPAD_SEPARATOR = 110] = "NUMPAD_SEPARATOR", e[e.NumpadSubtract = 111] = "NumpadSubtract", e[e.NumpadDecimal = 112] = "NumpadDecimal", e[e.NumpadDivide = 113] = "NumpadDivide", e[e.KEY_IN_COMPOSITION = 114] = "KEY_IN_COMPOSITION", e[e.ABNT_C1 = 115] = "ABNT_C1", e[e.ABNT_C2 = 116] = "ABNT_C2", e[e.AudioVolumeMute = 117] = "AudioVolumeMute", e[e.AudioVolumeUp = 118] = "AudioVolumeUp", e[e.AudioVolumeDown = 119] = "AudioVolumeDown", e[e.BrowserSearch = 120] = "BrowserSearch", e[e.BrowserHome = 121] = "BrowserHome", e[e.BrowserBack = 122] = "BrowserBack", e[e.BrowserForward = 123] = "BrowserForward", e[e.MediaTrackNext = 124] = "MediaTrackNext", e[e.MediaTrackPrevious = 125] = "MediaTrackPrevious", e[e.MediaStop = 126] = "MediaStop", e[e.MediaPlayPause = 127] = "MediaPlayPause", e[e.LaunchMediaPlayer = 128] = "LaunchMediaPlayer", e[e.LaunchMail = 129] = "LaunchMail", e[e.LaunchApp2 = 130] = "LaunchApp2", e[e.Clear = 131] = "Clear", e[e.MAX_VALUE = 132] = "MAX_VALUE";
	})(zr || (zr = {}));
	var Hr;
	(function(e) {
		e[e.Hint = 1] = "Hint", e[e.Info = 2] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 8] = "Error";
	})(Hr || (Hr = {}));
	var Gr;
	(function(e) {
		e[e.Unnecessary = 1] = "Unnecessary", e[e.Deprecated = 2] = "Deprecated";
	})(Gr || (Gr = {}));
	var ba;
	(function(e) {
		e[e.Inline = 1] = "Inline", e[e.Gutter = 2] = "Gutter";
	})(ba || (ba = {}));
	var va;
	(function(e) {
		e[e.Normal = 1] = "Normal", e[e.Underlined = 2] = "Underlined";
	})(va || (va = {}));
	var ya;
	(function(e) {
		e[e.UNKNOWN = 0] = "UNKNOWN", e[e.TEXTAREA = 1] = "TEXTAREA", e[e.GUTTER_GLYPH_MARGIN = 2] = "GUTTER_GLYPH_MARGIN", e[e.GUTTER_LINE_NUMBERS = 3] = "GUTTER_LINE_NUMBERS", e[e.GUTTER_LINE_DECORATIONS = 4] = "GUTTER_LINE_DECORATIONS", e[e.GUTTER_VIEW_ZONE = 5] = "GUTTER_VIEW_ZONE", e[e.CONTENT_TEXT = 6] = "CONTENT_TEXT", e[e.CONTENT_EMPTY = 7] = "CONTENT_EMPTY", e[e.CONTENT_VIEW_ZONE = 8] = "CONTENT_VIEW_ZONE", e[e.CONTENT_WIDGET = 9] = "CONTENT_WIDGET", e[e.OVERVIEW_RULER = 10] = "OVERVIEW_RULER", e[e.SCROLLBAR = 11] = "SCROLLBAR", e[e.OVERLAY_WIDGET = 12] = "OVERLAY_WIDGET", e[e.OUTSIDE_EDITOR = 13] = "OUTSIDE_EDITOR";
	})(ya || (ya = {}));
	var wa;
	(function(e) {
		e[e.AIGenerated = 1] = "AIGenerated";
	})(wa || (wa = {}));
	var La;
	(function(e) {
		e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic";
	})(La || (La = {}));
	var Na;
	(function(e) {
		e[e.TOP_RIGHT_CORNER = 0] = "TOP_RIGHT_CORNER", e[e.BOTTOM_RIGHT_CORNER = 1] = "BOTTOM_RIGHT_CORNER", e[e.TOP_CENTER = 2] = "TOP_CENTER";
	})(Na || (Na = {}));
	var Sa;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full";
	})(Sa || (Sa = {}));
	var _a;
	(function(e) {
		e[e.Word = 0] = "Word", e[e.Line = 1] = "Line", e[e.Suggest = 2] = "Suggest";
	})(_a || (_a = {}));
	var xa;
	(function(e) {
		e[e.Left = 0] = "Left", e[e.Right = 1] = "Right", e[e.None = 2] = "None", e[e.LeftOfInjectedText = 3] = "LeftOfInjectedText", e[e.RightOfInjectedText = 4] = "RightOfInjectedText";
	})(xa || (xa = {}));
	var Aa;
	(function(e) {
		e[e.Off = 0] = "Off", e[e.On = 1] = "On", e[e.Relative = 2] = "Relative", e[e.Interval = 3] = "Interval", e[e.Custom = 4] = "Custom";
	})(Aa || (Aa = {}));
	var Ra;
	(function(e) {
		e[e.None = 0] = "None", e[e.Text = 1] = "Text", e[e.Blocks = 2] = "Blocks";
	})(Ra || (Ra = {}));
	var Ea;
	(function(e) {
		e[e.Smooth = 0] = "Smooth", e[e.Immediate = 1] = "Immediate";
	})(Ea || (Ea = {}));
	var ka;
	(function(e) {
		e[e.Auto = 1] = "Auto", e[e.Hidden = 2] = "Hidden", e[e.Visible = 3] = "Visible";
	})(ka || (ka = {}));
	var Jr;
	(function(e) {
		e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL";
	})(Jr || (Jr = {}));
	var Ta;
	(function(e) {
		e.Off = "off", e.OnCode = "onCode", e.On = "on";
	})(Ta || (Ta = {}));
	var Ma;
	(function(e) {
		e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange";
	})(Ma || (Ma = {}));
	var Ca;
	(function(e) {
		e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter";
	})(Ca || (Ca = {}));
	var Pa;
	(function(e) {
		e[e.Deprecated = 1] = "Deprecated";
	})(Pa || (Pa = {}));
	var Ia;
	(function(e) {
		e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL";
	})(Ia || (Ia = {}));
	var Da;
	(function(e) {
		e[e.Hidden = 0] = "Hidden", e[e.Blink = 1] = "Blink", e[e.Smooth = 2] = "Smooth", e[e.Phase = 3] = "Phase", e[e.Expand = 4] = "Expand", e[e.Solid = 5] = "Solid";
	})(Da || (Da = {}));
	var Fa;
	(function(e) {
		e[e.Line = 1] = "Line", e[e.Block = 2] = "Block", e[e.Underline = 3] = "Underline", e[e.LineThin = 4] = "LineThin", e[e.BlockOutline = 5] = "BlockOutline", e[e.UnderlineThin = 6] = "UnderlineThin";
	})(Fa || (Fa = {}));
	var Va;
	(function(e) {
		e[e.AlwaysGrowsWhenTypingAtEdges = 0] = "AlwaysGrowsWhenTypingAtEdges", e[e.NeverGrowsWhenTypingAtEdges = 1] = "NeverGrowsWhenTypingAtEdges", e[e.GrowsOnlyWhenTypingBefore = 2] = "GrowsOnlyWhenTypingBefore", e[e.GrowsOnlyWhenTypingAfter = 3] = "GrowsOnlyWhenTypingAfter";
	})(Va || (Va = {}));
	var $a;
	(function(e) {
		e[e.None = 0] = "None", e[e.Same = 1] = "Same", e[e.Indent = 2] = "Indent", e[e.DeepIndent = 3] = "DeepIndent";
	})($a || ($a = {}));
	var Rc = class {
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
			return ic(e, t);
		}
	};
	function Ec() {
		return {
			editor: void 0,
			languages: void 0,
			CancellationTokenSource: Ss,
			Emitter: Ce,
			KeyCode: zr,
			KeyMod: Rc,
			Position: J,
			Range: U,
			Selection: Lc,
			SelectionDirection: Jr,
			MarkerSeverity: Hr,
			MarkerTag: Gr,
			Uri: Ur,
			Token: Ac
		};
	}
	var Oa, Ba, kc = class {
		constructor(e, t) {
			this.uri = e, this.value = t;
		}
	};
	function Tc(e) {
		return Array.isArray(e);
	}
	(class hr {
		static {
			this.defaultToKey = (t) => t.toString();
		}
		constructor(t, n) {
			if (this[Oa] = "ResourceMap", t instanceof hr) if (this.toKey = n ?? t.toKey, this.toKey === t.toKey) this.map = new Map(t.map);
			else {
				this.map = /* @__PURE__ */ new Map();
				for (const r of t.map.values()) this.set(r.uri, r.value);
			}
			else if (Tc(t)) {
				this.map = /* @__PURE__ */ new Map(), this.toKey = n ?? hr.defaultToKey;
				for (const [r, i] of t) this.set(r, i);
			} else this.map = /* @__PURE__ */ new Map(), this.toKey = t ?? hr.defaultToKey;
		}
		set(t, n) {
			return this.map.set(this.toKey(t), new kc(t, n)), this;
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
			for (const [r, i] of this.map) t(i.value, i.uri, this);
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
		*[(Oa = Symbol.toStringTag, Symbol.iterator)]() {
			for (const [, t] of this.map) yield [t.uri, t.value];
		}
	});
	var Mc = class {
		constructor() {
			this[Ba] = "LinkedMap", this._map = /* @__PURE__ */ new Map(), this._head = void 0, this._tail = void 0, this._size = 0, this._state = 0;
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
			let r = this._map.get(e);
			if (r) r.value = t, n !== 0 && this.touch(r, n);
			else {
				switch (r = {
					key: e,
					value: t,
					next: void 0,
					previous: void 0
				}, n) {
					case 0:
						this.addItemLast(r);
						break;
					case 1:
						this.addItemFirst(r);
						break;
					case 2:
						this.addItemLast(r);
						break;
					default: this.addItemLast(r);
				}
				this._map.set(e, r), this._size++;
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
			let r = this._head;
			for (; r;) {
				if (t ? e.bind(t)(r.value, r.key, this) : e(r.value, r.key, this), this._state !== n) throw new Error("LinkedMap got modified during iteration.");
				r = r.next;
			}
		}
		keys() {
			const e = this, t = this._state;
			let n = this._head;
			const r = {
				[Symbol.iterator]() {
					return r;
				},
				[Symbol.dispose]() {},
				next() {
					if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
					if (n) {
						const i = {
							value: n.key,
							done: !1
						};
						return n = n.next, i;
					} else return {
						value: void 0,
						done: !0
					};
				}
			};
			return r;
		}
		values() {
			const e = this, t = this._state;
			let n = this._head;
			const r = {
				[Symbol.iterator]() {
					return r;
				},
				[Symbol.dispose]() {},
				next() {
					if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
					if (n) {
						const i = {
							value: n.value,
							done: !1
						};
						return n = n.next, i;
					} else return {
						value: void 0,
						done: !0
					};
				}
			};
			return r;
		}
		entries() {
			const e = this, t = this._state;
			let n = this._head;
			const r = {
				[Symbol.iterator]() {
					return r;
				},
				[Symbol.dispose]() {},
				next() {
					if (e._state !== t) throw new Error("LinkedMap got modified during iteration.");
					if (n) {
						const i = {
							value: [n.key, n.value],
							done: !1
						};
						return n = n.next, i;
					} else return {
						value: void 0,
						done: !0
					};
				}
			};
			return r;
		}
		[(Ba = Symbol.toStringTag, Symbol.iterator)]() {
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
					const n = e.next, r = e.previous;
					e === this._tail ? (r.next = void 0, this._tail = r) : (n.previous = r, r.next = n), e.previous = void 0, e.next = this._head, this._head.previous = e, this._head = e, this._state++;
				} else if (t === 2) {
					if (e === this._tail) return;
					const n = e.next, r = e.previous;
					e === this._head ? (n.previous = void 0, this._head = n) : (n.previous = r, r.next = n), e.next = void 0, e.previous = this._tail, this._tail.next = e, this._tail = e, this._state++;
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
	}, Cc = class extends Mc {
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
	}, Pc = class extends Cc {
		constructor(e, t = 1) {
			super(e, t);
		}
		trim(e) {
			this.trimOld(e);
		}
		set(e, t) {
			return super.set(e, t), this.checkTrim(), this;
		}
	}, Ic = class {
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
	new Pc(10);
	var ja;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full";
	})(ja || (ja = {}));
	var Wa;
	(function(e) {
		e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 3] = "Right";
	})(Wa || (Wa = {}));
	var za;
	(function(e) {
		e[e.LTR = 0] = "LTR", e[e.RTL = 1] = "RTL";
	})(za || (za = {}));
	var Ha;
	(function(e) {
		e[e.Both = 0] = "Both", e[e.Right = 1] = "Right", e[e.Left = 2] = "Left", e[e.None = 3] = "None";
	})(Ha || (Ha = {}));
	function Dc(e) {
		if (!e || e.length === 0) return !1;
		for (let t = 0, n = e.length; t < n; t++) {
			const r = e.charCodeAt(t);
			if (r === 10) return !0;
			if (r === 92) {
				if (t++, t >= n) break;
				const i = e.charCodeAt(t);
				if (i === 110 || i === 114 || i === 87) return !0;
			}
		}
		return !1;
	}
	function Fc(e, t, n, r, i) {
		if (r === 0) return !0;
		const s = t.charCodeAt(r - 1);
		if (e.get(s) !== 0 || s === 13 || s === 10) return !0;
		if (i > 0) {
			const a = t.charCodeAt(r);
			if (e.get(a) !== 0) return !0;
		}
		return !1;
	}
	function Vc(e, t, n, r, i) {
		if (r + i === n) return !0;
		const s = t.charCodeAt(r + i);
		if (e.get(s) !== 0 || s === 13 || s === 10) return !0;
		if (i > 0) {
			const a = t.charCodeAt(r + i - 1);
			if (e.get(a) !== 0) return !0;
		}
		return !1;
	}
	function $c(e, t, n, r, i) {
		return Fc(e, t, n, r, i) && Vc(e, t, n, r, i);
	}
	var Oc = class {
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
				const r = n.index, i = n[0].length;
				if (r === this._prevMatchStartIndex && i === this._prevMatchLength) {
					if (i === 0) {
						Mu(e, t, this._searchRegex.lastIndex) > 65535 ? this._searchRegex.lastIndex += 2 : this._searchRegex.lastIndex += 1;
						continue;
					}
					return null;
				}
				if (this._prevMatchStartIndex = r, this._prevMatchLength = i, !this._wordSeparators || $c(this._wordSeparators, e, t, r, i)) return n;
			} while (n);
			return null;
		}
	};
	const qc = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
	function Bc(e = "") {
		let t = "(-?\\d*\\.\\d\\w*)|([^";
		for (const n of qc) e.indexOf(n) >= 0 || (t += "\\" + n);
		return t += "\\s]+)", new RegExp(t, "g");
	}
	const Ga = Bc();
	function Ja(e) {
		let t = Ga;
		if (e && e instanceof RegExp) if (e.global) t = e;
		else {
			let n = "g";
			e.ignoreCase && (n += "i"), e.multiline && (n += "m"), e.unicode && (n += "u"), t = new RegExp(e.source, n);
		}
		return t.lastIndex = 0, t;
	}
	const Xa = new eu();
	Xa.unshift({
		maxLen: 1e3,
		windowSize: 15,
		timeBudget: 150
	});
	function Xr(e, t, n, r, i) {
		if (t = Ja(t), i || (i = Pn.first(Xa)), n.length > i.maxLen) {
			let u = e - i.maxLen / 2;
			return u < 0 ? u = 0 : r += u, n = n.substring(u, e + i.maxLen / 2), Xr(e, t, n, r, i);
		}
		const s = Date.now(), a = e - 1 - r;
		let o = -1, l = null;
		for (let u = 1; !(Date.now() - s >= i.timeBudget); u++) {
			const f = a - i.windowSize * u;
			t.lastIndex = Math.max(0, f);
			const h = Uc(t, n, a, o);
			if (!h && l || (l = h, f <= 0)) break;
			o = f;
		}
		if (l) {
			const u = {
				word: l[0],
				startColumn: r + 1 + l.index,
				endColumn: r + 1 + l.index + l[0].length
			};
			return t.lastIndex = 0, u;
		}
		return null;
	}
	function Uc(e, t, n, r) {
		let i;
		for (; i = e.exec(t);) {
			const s = i.index || 0;
			if (s <= n && e.lastIndex >= n) return i;
			if (r > 0 && s > r) return null;
		}
		return null;
	}
	var jc = class {
		static computeUnicodeHighlights(e, t, n) {
			const r = n ? n.startLineNumber : 1, i = n ? n.endLineNumber : e.getLineCount(), s = new Qa(t), a = s.getCandidateCodePoints();
			let o;
			a === "allNonBasicAscii" ? o = /* @__PURE__ */ new RegExp("[^\\t\\n\\r\\x20-\\x7E]", "g") : o = new RegExp(`${Wc(Array.from(a))}`, "g");
			const l = new Oc(null, o), u = [];
			let f = !1, h, g = 0, m = 0, d = 0;
			e: for (let p = r, v = i; p <= v; p++) {
				const w = e.getLineContent(p), L = w.length;
				l.reset(0);
				do
					if (h = l.next(w), h) {
						let b = h.index, S = h.index + h[0].length;
						if (b > 0) We(w.charCodeAt(b - 1)) && b--;
						if (S + 1 < L) We(w.charCodeAt(S - 1)) && S++;
						const y = w.substring(b, S);
						let _ = Xr(b + 1, Ga, w, 0);
						_ && _.endColumn <= b + 1 && (_ = null);
						const N = s.shouldHighlightNonBasicASCII(y, _ ? _.word : null);
						if (N !== 0) {
							if (N === 3 ? g++ : N === 2 ? m++ : N === 1 ? d++ : Jl(), u.length >= 1e3) {
								f = !0;
								break e;
							}
							u.push(new U(p, b + 1, p, S + 1));
						}
					}
				while (h);
			}
			return {
				ranges: u,
				hasMore: f,
				ambiguousCharacterCount: g,
				invisibleCharacterCount: m,
				nonBasicAsciiCharacterCount: d
			};
		}
		static computeUnicodeHighlightReason(e, t) {
			const n = new Qa(t);
			switch (n.shouldHighlightNonBasicASCII(e, null)) {
				case 0: return null;
				case 2: return { kind: 1 };
				case 3: {
					const r = e.codePointAt(0), i = n.ambiguousCharacters.getPrimaryConfusable(r), s = Mr.getLocales().filter((a) => !Mr.getInstance(/* @__PURE__ */ new Set([...t.allowedLocales, a])).isAmbiguous(r));
					return {
						kind: 0,
						confusableWith: String.fromCodePoint(i),
						notAmbiguousInLocales: s
					};
				}
				case 1: return { kind: 2 };
			}
		}
	};
	function Wc(e, t) {
		return `[${Au(e.map((n) => String.fromCodePoint(n)).join(""))}]`;
	}
	var Qa = class {
		constructor(e) {
			this.options = e, this.allowedCodePoints = new Set(e.allowedCodePoints), this.ambiguousCharacters = Mr.getInstance(new Set(e.allowedLocales));
		}
		getCandidateCodePoints() {
			if (this.options.nonBasicASCII) return "allNonBasicAscii";
			const e = /* @__PURE__ */ new Set();
			if (this.options.invisibleCharacters) for (const t of Cr.codePoints) Za(String.fromCodePoint(t)) || e.add(t);
			if (this.options.ambiguousCharacters) for (const t of this.ambiguousCharacters.getConfusableCodePoints()) e.add(t);
			for (const t of this.allowedCodePoints) e.delete(t);
			return e;
		}
		shouldHighlightNonBasicASCII(e, t) {
			const n = e.codePointAt(0);
			if (this.allowedCodePoints.has(n)) return 0;
			if (this.options.nonBasicASCII) return 1;
			let r = !1, i = !1;
			if (t) for (const s of t) {
				const a = s.codePointAt(0), o = Pu(s);
				r = r || o, !o && !this.ambiguousCharacters.isAmbiguous(a) && !Cr.isInvisibleCharacter(a) && (i = !0);
			}
			return !r && i ? 0 : this.options.invisibleCharacters && !Za(e) && Cr.isInvisibleCharacter(n) ? 2 : this.options.ambiguousCharacters && this.ambiguousCharacters.isAmbiguous(n) ? 3 : 0;
		}
	};
	function Za(e) {
		return e === " " || e === `
` || e === "	";
	}
	var cn = class {
		constructor(e, t, n) {
			this.changes = e, this.moves = t, this.hitTimeout = n;
		}
	}, Ya = class {
		constructor(e, t) {
			this.lineRangeMapping = e, this.changes = t;
		}
	};
	function zc(e, t, n = (r, i) => r === i) {
		if (e === t) return !0;
		if (!e || !t || e.length !== t.length) return !1;
		for (let r = 0, i = e.length; r < i; r++) if (!n(e[r], t[r])) return !1;
		return !0;
	}
	function* Hc(e, t) {
		let n, r;
		for (const i of e) r !== void 0 && t(r, i) ? n.push(i) : (n && (yield n), n = [i]), r = i;
		n && (yield n);
	}
	function Gc(e, t) {
		for (let n = 0; n <= e.length; n++) t(n === 0 ? void 0 : e[n - 1], n === e.length ? void 0 : e[n]);
	}
	function Jc(e, t) {
		for (let n = 0; n < e.length; n++) t(n === 0 ? void 0 : e[n - 1], e[n], n + 1 === e.length ? void 0 : e[n + 1]);
	}
	function Xc(e, t) {
		for (const n of t) e.push(n);
	}
	var Qr;
	(function(e) {
		function t(s) {
			return s < 0;
		}
		e.isLessThan = t;
		function n(s) {
			return s <= 0;
		}
		e.isLessThanOrEqual = n;
		function r(s) {
			return s > 0;
		}
		e.isGreaterThan = r;
		function i(s) {
			return s === 0;
		}
		e.isNeitherLessOrGreaterThan = i, e.greaterThan = 1, e.lessThan = -1, e.neitherLessOrGreaterThan = 0;
	})(Qr || (Qr = {}));
	function Tt(e, t) {
		return (n, r) => t(e(n), e(r));
	}
	const hn = (e, t) => e - t;
	function Qc(e) {
		return (t, n) => -e(t, n);
	}
	(class fr {
		static {
			this.empty = new fr((t) => {});
		}
		constructor(t) {
			this.iterate = t;
		}
		toArray() {
			const t = [];
			return this.iterate((n) => (t.push(n), !0)), t;
		}
		filter(t) {
			return new fr((n) => this.iterate((r) => t(r) ? n(r) : !0));
		}
		map(t) {
			return new fr((n) => this.iterate((r) => n(t(r))));
		}
		findLast(t) {
			let n;
			return this.iterate((r) => (t(r) && (n = r), !0)), n;
		}
		findLastMaxBy(t) {
			let n, r = !0;
			return this.iterate((i) => ((r || Qr.isGreaterThan(t(i, n))) && (r = !1, n = i), !0)), n;
		}
	});
	var j = class Se {
		static fromTo(t, n) {
			return new Se(t, n);
		}
		static addRange(t, n) {
			let r = 0;
			for (; r < n.length && n[r].endExclusive < t.start;) r++;
			let i = r;
			for (; i < n.length && n[i].start <= t.endExclusive;) i++;
			if (r === i) n.splice(r, 0, t);
			else {
				const s = Math.min(t.start, n[r].start), a = Math.max(t.endExclusive, n[i - 1].endExclusive);
				n.splice(r, i - r, new Se(s, a));
			}
		}
		static tryCreate(t, n) {
			if (!(t > n)) return new Se(t, n);
		}
		static ofLength(t) {
			return new Se(0, t);
		}
		static ofStartAndLength(t, n) {
			return new Se(t, t + n);
		}
		static emptyAt(t) {
			return new Se(t, t);
		}
		constructor(t, n) {
			if (this.start = t, this.endExclusive = n, t > n) throw new ue(`Invalid range: ${this.toString()}`);
		}
		get isEmpty() {
			return this.start === this.endExclusive;
		}
		delta(t) {
			return new Se(this.start + t, this.endExclusive + t);
		}
		deltaStart(t) {
			return new Se(this.start + t, this.endExclusive);
		}
		deltaEnd(t) {
			return new Se(this.start, this.endExclusive + t);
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
			return new Se(Math.min(this.start, t.start), Math.max(this.endExclusive, t.endExclusive));
		}
		intersect(t) {
			const n = Math.max(this.start, t.start), r = Math.min(this.endExclusive, t.endExclusive);
			if (n <= r) return new Se(n, r);
		}
		intersectionLength(t) {
			const n = Math.max(this.start, t.start), r = Math.min(this.endExclusive, t.endExclusive);
			return Math.max(0, r - n);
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
			if (this.isEmpty) throw new ue(`Invalid clipping range: ${this.toString()}`);
			return Math.max(this.start, Math.min(this.endExclusive - 1, t));
		}
		clipCyclic(t) {
			if (this.isEmpty) throw new ue(`Invalid clipping range: ${this.toString()}`);
			return t < this.start ? this.endExclusive - (this.start - t) % this.length : t >= this.endExclusive ? this.start + (t - this.start) % this.length : t;
		}
		forEach(t) {
			for (let n = this.start; n < this.endExclusive; n++) t(n);
		}
		joinRightTouching(t) {
			if (this.endExclusive !== t.start) throw new ue(`Invalid join: ${this.toString()} and ${t.toString()}`);
			return new Se(this.start, t.endExclusive);
		}
		withMargin(t, n) {
			return n === void 0 && (n = t), new Se(this.start - t, this.endExclusive + n);
		}
	};
	function Mt(e, t) {
		const n = Ct(e, t);
		return n === -1 ? void 0 : e[n];
	}
	function Ct(e, t, n = 0, r = e.length) {
		let i = n, s = r;
		for (; i < s;) {
			const a = Math.floor((i + s) / 2);
			t(e[a]) ? i = a + 1 : s = a;
		}
		return i - 1;
	}
	function Zc(e, t) {
		const n = Zr(e, t);
		return n === e.length ? void 0 : e[n];
	}
	function Zr(e, t, n = 0, r = e.length) {
		let i = n, s = r;
		for (; i < s;) {
			const a = Math.floor((i + s) / 2);
			t(e[a]) ? s = a : i = a + 1;
		}
		return i;
	}
	var Ka = class Dl {
		static {
			this.assertInvariants = !1;
		}
		constructor(t) {
			this._array = t, this._findLastMonotonousLastIdx = 0;
		}
		findLastMonotonous(t) {
			if (Dl.assertInvariants) {
				if (this._prevFindLastPredicate) {
					for (const r of this._array) if (this._prevFindLastPredicate(r) && !t(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
				}
				this._prevFindLastPredicate = t;
			}
			const n = Ct(this._array, t, this._findLastMonotonousLastIdx);
			return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
		}
	}, X = class Ve {
		static ofLength(t, n) {
			return new Ve(t, t + n);
		}
		static fromRange(t) {
			return new Ve(t.startLineNumber, t.endLineNumber);
		}
		static fromRangeInclusive(t) {
			return new Ve(t.startLineNumber, t.endLineNumber + 1);
		}
		static {
			this.compareByStart = Tt((t) => t.startLineNumber, hn);
		}
		static joinMany(t) {
			if (t.length === 0) return [];
			let n = new jn(t[0].slice());
			for (let r = 1; r < t.length; r++) n = n.getUnion(new jn(t[r].slice()));
			return n.ranges;
		}
		static join(t) {
			if (t.length === 0) throw new ue("lineRanges cannot be empty");
			let n = t[0].startLineNumber, r = t[0].endLineNumberExclusive;
			for (let i = 1; i < t.length; i++) n = Math.min(n, t[i].startLineNumber), r = Math.max(r, t[i].endLineNumberExclusive);
			return new Ve(n, r);
		}
		static deserialize(t) {
			return new Ve(t[0], t[1]);
		}
		constructor(t, n) {
			if (t > n) throw new ue(`startLineNumber ${t} cannot be after endLineNumberExclusive ${n}`);
			this.startLineNumber = t, this.endLineNumberExclusive = n;
		}
		contains(t) {
			return this.startLineNumber <= t && t < this.endLineNumberExclusive;
		}
		get isEmpty() {
			return this.startLineNumber === this.endLineNumberExclusive;
		}
		delta(t) {
			return new Ve(this.startLineNumber + t, this.endLineNumberExclusive + t);
		}
		deltaLength(t) {
			return new Ve(this.startLineNumber, this.endLineNumberExclusive + t);
		}
		get length() {
			return this.endLineNumberExclusive - this.startLineNumber;
		}
		join(t) {
			return new Ve(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive));
		}
		toString() {
			return `[${this.startLineNumber},${this.endLineNumberExclusive})`;
		}
		intersect(t) {
			const n = Math.max(this.startLineNumber, t.startLineNumber), r = Math.min(this.endLineNumberExclusive, t.endLineNumberExclusive);
			if (n <= r) return new Ve(n, r);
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
			return this.isEmpty ? null : new U(this.startLineNumber, 1, this.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER);
		}
		toExclusiveRange() {
			return new U(this.startLineNumber, 1, this.endLineNumberExclusive, 1);
		}
		mapToLineArray(t) {
			const n = [];
			for (let r = this.startLineNumber; r < this.endLineNumberExclusive; r++) n.push(t(r));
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
			return new Ve(this.startLineNumber - t, this.endLineNumberExclusive + n);
		}
	}, jn = class Kt {
		constructor(t = []) {
			this._normalizedRanges = t;
		}
		get ranges() {
			return this._normalizedRanges;
		}
		addRange(t) {
			if (t.length === 0) return;
			const n = Zr(this._normalizedRanges, (i) => i.endLineNumberExclusive >= t.startLineNumber), r = Ct(this._normalizedRanges, (i) => i.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === r) this._normalizedRanges.splice(n, 0, t);
			else if (n === r - 1) {
				const i = this._normalizedRanges[n];
				this._normalizedRanges[n] = i.join(t);
			} else {
				const i = this._normalizedRanges[n].join(this._normalizedRanges[r - 1]).join(t);
				this._normalizedRanges.splice(n, r - n, i);
			}
		}
		contains(t) {
			const n = Mt(this._normalizedRanges, (r) => r.startLineNumber <= t);
			return !!n && n.endLineNumberExclusive > t;
		}
		intersects(t) {
			const n = Mt(this._normalizedRanges, (r) => r.startLineNumber < t.endLineNumberExclusive);
			return !!n && n.endLineNumberExclusive > t.startLineNumber;
		}
		getUnion(t) {
			if (this._normalizedRanges.length === 0) return t;
			if (t._normalizedRanges.length === 0) return this;
			const n = [];
			let r = 0, i = 0, s = null;
			for (; r < this._normalizedRanges.length || i < t._normalizedRanges.length;) {
				let a = null;
				if (r < this._normalizedRanges.length && i < t._normalizedRanges.length) {
					const o = this._normalizedRanges[r], l = t._normalizedRanges[i];
					o.startLineNumber < l.startLineNumber ? (a = o, r++) : (a = l, i++);
				} else r < this._normalizedRanges.length ? (a = this._normalizedRanges[r], r++) : (a = t._normalizedRanges[i], i++);
				s === null ? s = a : s.endLineNumberExclusive >= a.startLineNumber ? s = new X(s.startLineNumber, Math.max(s.endLineNumberExclusive, a.endLineNumberExclusive)) : (n.push(s), s = a);
			}
			return s !== null && n.push(s), new Kt(n);
		}
		subtractFrom(t) {
			const n = Zr(this._normalizedRanges, (a) => a.endLineNumberExclusive >= t.startLineNumber), r = Ct(this._normalizedRanges, (a) => a.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === r) return new Kt([t]);
			const i = [];
			let s = t.startLineNumber;
			for (let a = n; a < r; a++) {
				const o = this._normalizedRanges[a];
				o.startLineNumber > s && i.push(new X(s, o.startLineNumber)), s = o.endLineNumberExclusive;
			}
			return s < t.endLineNumberExclusive && i.push(new X(s, t.endLineNumberExclusive)), new Kt(i);
		}
		toString() {
			return this._normalizedRanges.map((t) => t.toString()).join(", ");
		}
		getIntersection(t) {
			const n = [];
			let r = 0, i = 0;
			for (; r < this._normalizedRanges.length && i < t._normalizedRanges.length;) {
				const s = this._normalizedRanges[r], a = t._normalizedRanges[i], o = s.intersect(a);
				o && !o.isEmpty && n.push(o), s.endLineNumberExclusive < a.endLineNumberExclusive ? r++ : i++;
			}
			return new Kt(n);
		}
		getWithDelta(t) {
			return new Kt(this._normalizedRanges.map((n) => n.delta(t)));
		}
	}, Pt = class Qe {
		static {
			this.zero = new Qe(0, 0);
		}
		static betweenPositions(t, n) {
			return t.lineNumber === n.lineNumber ? new Qe(0, n.column - t.column) : new Qe(n.lineNumber - t.lineNumber, n.column - 1);
		}
		static fromPosition(t) {
			return new Qe(t.lineNumber - 1, t.column - 1);
		}
		static ofRange(t) {
			return Qe.betweenPositions(t.getStartPosition(), t.getEndPosition());
		}
		static ofText(t) {
			let n = 0, r = 0;
			for (const i of t) i === `
` ? (n++, r = 0) : r += i.length;
			return new Qe(n, r);
		}
		constructor(t, n) {
			this.lineCount = t, this.columnCount = n;
		}
		isGreaterThanOrEqualTo(t) {
			return this.lineCount !== t.lineCount ? this.lineCount > t.lineCount : this.columnCount >= t.columnCount;
		}
		add(t) {
			return t.lineCount === 0 ? new Qe(this.lineCount, this.columnCount + t.columnCount) : new Qe(this.lineCount + t.lineCount, t.columnCount);
		}
		createRange(t) {
			return this.lineCount === 0 ? new U(t.lineNumber, t.column, t.lineNumber, t.column + this.columnCount) : new U(t.lineNumber, t.column, t.lineNumber + this.lineCount, this.columnCount + 1);
		}
		toRange() {
			return new U(1, 1, this.lineCount + 1, this.columnCount + 1);
		}
		toLineRange() {
			return X.ofLength(1, this.lineCount + 1);
		}
		addToPosition(t) {
			return this.lineCount === 0 ? new J(t.lineNumber, t.column + this.columnCount) : new J(t.lineNumber + this.lineCount, this.columnCount + 1);
		}
		toString() {
			return `${this.lineCount},${this.columnCount}`;
		}
	}, Yc = class {
		getOffsetRange(e) {
			return new j(this.getOffset(e.getStartPosition()), this.getOffset(e.getEndPosition()));
		}
		getRange(e) {
			return U.fromPositions(this.getPosition(e.start), this.getPosition(e.endExclusive));
		}
		getStringReplacement(e) {
			return new fn.deps.StringReplacement(this.getOffsetRange(e.range), e.text);
		}
		getTextReplacement(e) {
			return new fn.deps.TextReplacement(this.getRange(e.replaceRange), e.newText);
		}
		getTextEdit(e) {
			const t = e.replacements.map((n) => this.getTextReplacement(n));
			return new fn.deps.TextEdit(t);
		}
	}, fn = class {
		static {
			this._deps = void 0;
		}
		static get deps() {
			if (!this._deps) throw new Error("Dependencies not set. Call _setDependencies first.");
			return this._deps;
		}
	};
	function Kc(e) {
		fn._deps = e;
	}
	var eo = class extends Yc {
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
			const t = Ct(this.lineStartOffsetByLineIdx, (i) => i <= e);
			return new J(t + 1, e - this.lineStartOffsetByLineIdx[t] + 1);
		}
		get textLength() {
			const e = this.lineStartOffsetByLineIdx.length - 1;
			return new fn.deps.TextLength(e, this.text.length - this.lineStartOffsetByLineIdx[e]);
		}
		getLineLength(e) {
			return this.lineEndOffsetByLineIdx[e - 1] - this.lineStartOffsetByLineIdx[e - 1];
		}
	}, to = class {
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
			return this.getValueOfRange(new U(e, 1, e, Number.MAX_SAFE_INTEGER)).length;
		}
		getTransformer() {
			return this._transformer || (this._transformer = new eo(this.getValue())), this._transformer;
		}
		getLineAt(e) {
			return this.getValueOfRange(new U(e, 1, e, Number.MAX_SAFE_INTEGER));
		}
	}, e0 = class extends to {
		constructor(e, t) {
			Xl(t >= 1), super(), this._getLineContent = e, this._lineCount = t;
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
			return new Pt(this._lineCount - 1, e.length);
		}
	}, It = class extends e0 {
		constructor(e) {
			super((t) => e[t - 1], e.length);
		}
	}, Wn = class extends to {
		constructor(e) {
			super(), this.value = e, this._t = new eo(this.value);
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
	}, no = class mr {
		static fromStringEdit(t, n) {
			const r = t.replacements.map((i) => mn.fromStringReplacement(i, n));
			return new mr(r);
		}
		static fromParallelReplacementsUnsorted(t) {
			const n = t.slice().sort(Tt((r) => r.range, U.compareRangesUsingStarts));
			return new mr(n);
		}
		constructor(t) {
			this.replacements = t, rn(() => Lr(t, (n, r) => n.range.getEndPosition().isBeforeOrEqual(r.range.getStartPosition())));
		}
		normalize() {
			const t = [];
			for (const n of this.replacements) if (t.length > 0 && t[t.length - 1].range.getEndPosition().equals(n.range.getStartPosition())) {
				const r = t[t.length - 1];
				t[t.length - 1] = new mn(r.range.plusRange(n.range), r.text + n.text);
			} else n.isEmpty || t.push(n);
			return new mr(t);
		}
		mapPosition(t) {
			let n = 0, r = 0, i = 0;
			for (const s of this.replacements) {
				const a = s.range.getStartPosition();
				if (t.isBeforeOrEqual(a)) break;
				const o = s.range.getEndPosition(), l = Pt.ofText(s.text);
				if (t.isBefore(o)) {
					const u = new J(a.lineNumber + n, a.column + (a.lineNumber + n === r ? i : 0));
					return zn(u, l.addToPosition(u));
				}
				a.lineNumber + n !== r && (i = 0), n += l.lineCount - (s.range.endLineNumber - s.range.startLineNumber), l.lineCount === 0 ? o.lineNumber !== a.lineNumber ? i += l.columnCount - (o.column - 1) : i += l.columnCount - (o.column - a.column) : i = l.columnCount, r = o.lineNumber + n;
			}
			return new J(t.lineNumber + n, t.column + (t.lineNumber + n === r ? i : 0));
		}
		mapRange(t) {
			function n(i) {
				return i instanceof J ? i : i.getStartPosition();
			}
			function r(i) {
				return i instanceof J ? i : i.getEndPosition();
			}
			return zn(n(this.mapPosition(t.getStartPosition())), r(this.mapPosition(t.getEndPosition())));
		}
		apply(t) {
			let n = "", r = new J(1, 1);
			for (const s of this.replacements) {
				const a = s.range, o = a.getStartPosition(), l = a.getEndPosition(), u = zn(r, o);
				u.isEmpty() || (n += t.getValueOfRange(u)), n += s.text, r = l;
			}
			const i = zn(r, t.endPositionExclusive);
			return i.isEmpty() || (n += t.getValueOfRange(i)), n;
		}
		applyToString(t) {
			const n = new Wn(t);
			return this.apply(n);
		}
		getNewRanges() {
			const t = [];
			let n = 0, r = 0, i = 0;
			for (const s of this.replacements) {
				const a = Pt.ofText(s.text), o = J.lift({
					lineNumber: s.range.startLineNumber + r,
					column: s.range.startColumn + (s.range.startLineNumber === n ? i : 0)
				}), l = a.createRange(o);
				t.push(l), r = l.endLineNumber - s.range.endLineNumber, i = l.endColumn - s.range.endColumn, n = s.range.endLineNumber;
			}
			return t;
		}
		toReplacement(t) {
			if (this.replacements.length === 0) throw new ue();
			if (this.replacements.length === 1) return this.replacements[0];
			const n = this.replacements[0].range.getStartPosition(), r = this.replacements[this.replacements.length - 1].range.getEndPosition();
			let i = "";
			for (let s = 0; s < this.replacements.length; s++) {
				const a = this.replacements[s];
				if (i += a.text, s < this.replacements.length - 1) {
					const o = this.replacements[s + 1], l = U.fromPositions(a.range.getEndPosition(), o.range.getStartPosition()), u = t.getValueOfRange(l);
					i += u;
				}
			}
			return new mn(U.fromPositions(n, r), i);
		}
		toString(t) {
			return t === void 0 ? this.replacements.map((n) => n.toString()).join(`
`) : typeof t == "string" ? this.toString(new Wn(t)) : this.replacements.length === 0 ? "" : this.replacements.map((n) => {
				const i = t.getValueOfRange(n.range), s = U.fromPositions(new J(Math.max(1, n.range.startLineNumber - 1), 1), n.range.getStartPosition());
				let a = t.getValueOfRange(s);
				a.length > 10 && (a = "..." + a.substring(a.length - 10));
				const o = U.fromPositions(n.range.getEndPosition(), new J(n.range.endLineNumber + 1, 1));
				let l = t.getValueOfRange(o);
				l.length > 10 && (l = l.substring(0, 10) + "...");
				let u = i;
				if (u.length > 10) {
					const h = Math.floor(5);
					u = u.substring(0, h) + "..." + u.substring(u.length - h);
				}
				let f = n.text;
				if (f.length > 10) {
					const h = Math.floor(5);
					f = f.substring(0, h) + "..." + f.substring(f.length - h);
				}
				return u.length === 0 ? `${a}❰${f}❱${l}` : `${a}❰${u}↦${f}❱${l}`;
			}).join(`
`);
		}
	}, mn = class yt {
		static joinReplacements(t, n) {
			if (t.length === 0) throw new ue();
			if (t.length === 1) return t[0];
			const r = t[0].range.getStartPosition(), i = t[t.length - 1].range.getEndPosition();
			let s = "";
			for (let a = 0; a < t.length; a++) {
				const o = t[a];
				if (s += o.text, a < t.length - 1) {
					const l = t[a + 1], u = U.fromPositions(o.range.getEndPosition(), l.range.getStartPosition()), f = n.getValueOfRange(u);
					s += f;
				}
			}
			return new yt(U.fromPositions(r, i), s);
		}
		static fromStringReplacement(t, n) {
			return new yt(n.getTransformer().getRange(t.replaceRange), t.newText);
		}
		static delete(t) {
			return new yt(t, "");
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
			return yt.equals(this, t);
		}
		removeCommonPrefixAndSuffix(t) {
			return this.removeCommonPrefix(t).removeCommonSuffix(t);
		}
		removeCommonPrefix(t) {
			const n = t.getValueOfRange(this.range).replaceAll(`\r
`, `
`), r = this.text.replaceAll(`\r
`, `
`), i = Er(n, r), s = Pt.ofText(n.substring(0, i)).addToPosition(this.range.getStartPosition()), a = r.substring(i), o = U.fromPositions(s, this.range.getEndPosition());
			return new yt(o, a);
		}
		removeCommonSuffix(t) {
			const n = t.getValueOfRange(this.range).replaceAll(`\r
`, `
`), r = this.text.replaceAll(`\r
`, `
`), i = kr(n, r), s = Pt.ofText(n.substring(0, n.length - i)).addToPosition(this.range.getStartPosition()), a = r.substring(0, r.length - i), o = U.fromPositions(this.range.getStartPosition(), s);
			return new yt(o, a);
		}
		toString() {
			const t = this.range.getStartPosition(), n = this.range.getEndPosition();
			return `(${t.lineNumber},${t.column} -> ${n.lineNumber},${n.column}): "${this.text}"`;
		}
	};
	function zn(e, t) {
		if (e.lineNumber === t.lineNumber && e.column === Number.MAX_SAFE_INTEGER) return U.fromPositions(t, t);
		if (!e.isBeforeOrEqual(t)) throw new ue("start must be before end");
		return new U(e.lineNumber, e.column, t.lineNumber, t.column);
	}
	var ut = class en {
		static inverse(t, n, r) {
			const i = [];
			let s = 1, a = 1;
			for (const l of t) {
				const u = new en(new X(s, l.original.startLineNumber), new X(a, l.modified.startLineNumber));
				u.modified.isEmpty || i.push(u), s = l.original.endLineNumberExclusive, a = l.modified.endLineNumberExclusive;
			}
			const o = new en(new X(s, n + 1), new X(a, r + 1));
			return o.modified.isEmpty || i.push(o), i;
		}
		static clip(t, n, r) {
			const i = [];
			for (const s of t) {
				const a = s.original.intersect(n), o = s.modified.intersect(r);
				a && !a.isEmpty && o && !o.isEmpty && i.push(new en(a, o));
			}
			return i;
		}
		constructor(t, n) {
			this.original = t, this.modified = n;
		}
		toString() {
			return `{${this.original.toString()}->${this.modified.toString()}}`;
		}
		flip() {
			return new en(this.modified, this.original);
		}
		join(t) {
			return new en(this.original.join(t.original), this.modified.join(t.modified));
		}
		toRangeMapping() {
			const t = this.original.toInclusiveRange(), n = this.modified.toInclusiveRange();
			if (t && n) return new ke(t, n);
			if (this.original.startLineNumber === 1 || this.modified.startLineNumber === 1) {
				if (!(this.modified.startLineNumber === 1 && this.original.startLineNumber === 1)) throw new ue("not a valid diff");
				return new ke(new U(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new U(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
			} else return new ke(new U(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), new U(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER));
		}
		toRangeMapping2(t, n) {
			if (ro(this.original.endLineNumberExclusive, t) && ro(this.modified.endLineNumberExclusive, n)) return new ke(new U(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new U(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
			if (!this.original.isEmpty && !this.modified.isEmpty) return new ke(U.fromPositions(new J(this.original.startLineNumber, 1), Dt(new J(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), t)), U.fromPositions(new J(this.modified.startLineNumber, 1), Dt(new J(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
			if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new ke(U.fromPositions(Dt(new J(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER), t), Dt(new J(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), t)), U.fromPositions(Dt(new J(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER), n), Dt(new J(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER), n)));
			throw new ue();
		}
	};
	function Dt(e, t) {
		if (e.lineNumber < 1) return new J(1, 1);
		if (e.lineNumber > t.length) return new J(t.length, t[t.length - 1].length + 1);
		const n = t[e.lineNumber - 1];
		return e.column > n.length + 1 ? new J(e.lineNumber, n.length + 1) : e;
	}
	function ro(e, t) {
		return e >= 1 && e <= t.length;
	}
	var Ft = class gr extends ut {
		static toTextEdit(t, n) {
			const r = [];
			for (const i of t) for (const s of i.innerChanges ?? []) {
				const a = s.toTextEdit(n);
				r.push(a);
			}
			return new no(r);
		}
		static fromRangeMappings(t) {
			const n = X.join(t.map((i) => X.fromRangeInclusive(i.originalRange))), r = X.join(t.map((i) => X.fromRangeInclusive(i.modifiedRange)));
			return new gr(n, r, t);
		}
		constructor(t, n, r) {
			super(t, n), this.innerChanges = r;
		}
		flip() {
			return new gr(this.modified, this.original, this.innerChanges?.map((t) => t.flip()));
		}
		withInnerChangesFromLineRanges() {
			return new gr(this.original, this.modified, [this.toRangeMapping()]);
		}
	}, ke = class Wi {
		static fromEdit(t) {
			const n = t.getNewRanges();
			return t.replacements.map((r, i) => new Wi(r.range, n[i]));
		}
		static assertSorted(t) {
			for (let n = 1; n < t.length; n++) {
				const r = t[n - 1], i = t[n];
				if (!(r.originalRange.getEndPosition().isBeforeOrEqual(i.originalRange.getStartPosition()) && r.modifiedRange.getEndPosition().isBeforeOrEqual(i.modifiedRange.getStartPosition()))) throw new ue("Range mappings must be sorted");
			}
		}
		constructor(t, n) {
			this.originalRange = t, this.modifiedRange = n;
		}
		toString() {
			return `{${this.originalRange.toString()}->${this.modifiedRange.toString()}}`;
		}
		flip() {
			return new Wi(this.modifiedRange, this.originalRange);
		}
		toTextEdit(t) {
			const n = t.getValueOfRange(this.modifiedRange);
			return new mn(this.originalRange, n);
		}
	};
	function Hn(e, t, n, r = !1) {
		const i = [];
		for (const s of Hc(e.map((a) => t0(a, t, n)), (a, o) => a.original.intersectsOrTouches(o.original) || a.modified.intersectsOrTouches(o.modified))) {
			const a = s[0], o = s[s.length - 1];
			i.push(new Ft(a.original.join(o.original), a.modified.join(o.modified), s.map((l) => l.innerChanges[0])));
		}
		return rn(() => !r && i.length > 0 && (i[0].modified.startLineNumber !== i[0].original.startLineNumber || n.length.lineCount - i[i.length - 1].modified.endLineNumberExclusive !== t.length.lineCount - i[i.length - 1].original.endLineNumberExclusive) ? !1 : Lr(i, (s, a) => a.original.startLineNumber - s.original.endLineNumberExclusive === a.modified.startLineNumber - s.modified.endLineNumberExclusive && s.original.endLineNumberExclusive < a.original.startLineNumber && s.modified.endLineNumberExclusive < a.modified.startLineNumber)), i;
	}
	function t0(e, t, n) {
		let r = 0, i = 0;
		e.modifiedRange.endColumn === 1 && e.originalRange.endColumn === 1 && e.originalRange.startLineNumber + r <= e.originalRange.endLineNumber && e.modifiedRange.startLineNumber + r <= e.modifiedRange.endLineNumber && (i = -1), e.modifiedRange.startColumn - 1 >= n.getLineLength(e.modifiedRange.startLineNumber) && e.originalRange.startColumn - 1 >= t.getLineLength(e.originalRange.startLineNumber) && e.originalRange.startLineNumber <= e.originalRange.endLineNumber + i && e.modifiedRange.startLineNumber <= e.modifiedRange.endLineNumber + i && (r = 1);
		return new Ft(new X(e.originalRange.startLineNumber + r, e.originalRange.endLineNumber + 1 + i), new X(e.modifiedRange.startLineNumber + r, e.modifiedRange.endLineNumber + 1 + i), [e]);
	}
	const n0 = 3;
	var r0 = class {
		computeDiff(e, t, n) {
			const r = new a0(e, t, {
				maxComputationTime: n.maxComputationTimeMs,
				shouldIgnoreTrimWhitespace: n.ignoreTrimWhitespace,
				shouldComputeCharChanges: !0,
				shouldMakePrettyDiff: !0,
				shouldPostProcessCharChanges: !0
			}).computeDiff(), i = [];
			let s = null;
			for (const a of r.changes) {
				let o;
				a.originalEndLineNumber === 0 ? o = new X(a.originalStartLineNumber + 1, a.originalStartLineNumber + 1) : o = new X(a.originalStartLineNumber, a.originalEndLineNumber + 1);
				let l;
				a.modifiedEndLineNumber === 0 ? l = new X(a.modifiedStartLineNumber + 1, a.modifiedStartLineNumber + 1) : l = new X(a.modifiedStartLineNumber, a.modifiedEndLineNumber + 1);
				let u = new Ft(o, l, a.charChanges?.map((f) => new ke(new U(f.originalStartLineNumber, f.originalStartColumn, f.originalEndLineNumber, f.originalEndColumn), new U(f.modifiedStartLineNumber, f.modifiedStartColumn, f.modifiedEndLineNumber, f.modifiedEndColumn))));
				s && (s.modified.endLineNumberExclusive === u.modified.startLineNumber || s.original.endLineNumberExclusive === u.original.startLineNumber) && (u = new Ft(s.original.join(u.original), s.modified.join(u.modified), s.innerChanges && u.innerChanges ? s.innerChanges.concat(u.innerChanges) : void 0), i.pop()), i.push(u), s = u;
			}
			return rn(() => Lr(i, (a, o) => o.original.startLineNumber - a.original.endLineNumberExclusive === o.modified.startLineNumber - a.modified.endLineNumberExclusive && a.original.endLineNumberExclusive < o.original.startLineNumber && a.modified.endLineNumberExclusive < o.modified.startLineNumber)), new cn(i, [], r.quitEarly);
		}
	};
	function io(e, t, n, r) {
		return new Fr(e, t, n).ComputeDiff(r);
	}
	var so = class {
		constructor(e) {
			const t = [], n = [];
			for (let r = 0, i = e.length; r < i; r++) t[r] = Kr(e[r], 1), n[r] = ei(e[r], 1);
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
			const r = [], i = [], s = [];
			let a = 0;
			for (let o = t; o <= n; o++) {
				const l = this.lines[o], u = e ? this._startColumns[o] : 1, f = e ? this._endColumns[o] : l.length + 1;
				for (let h = u; h < f; h++) r[a] = l.charCodeAt(h - 1), i[a] = o + 1, s[a] = h, a++;
				!e && o < n && (r[a] = 10, i[a] = o + 1, s[a] = l.length + 1, a++);
			}
			return new i0(r, i, s);
		}
	}, i0 = class {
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
	}, Gn = class Fl {
		constructor(t, n, r, i, s, a, o, l) {
			this.originalStartLineNumber = t, this.originalStartColumn = n, this.originalEndLineNumber = r, this.originalEndColumn = i, this.modifiedStartLineNumber = s, this.modifiedStartColumn = a, this.modifiedEndLineNumber = o, this.modifiedEndColumn = l;
		}
		static createFromDiffChange(t, n, r) {
			const i = n.getStartLineNumber(t.originalStart), s = n.getStartColumn(t.originalStart), a = n.getEndLineNumber(t.originalStart + t.originalLength - 1), o = n.getEndColumn(t.originalStart + t.originalLength - 1), l = r.getStartLineNumber(t.modifiedStart), u = r.getStartColumn(t.modifiedStart), f = r.getEndLineNumber(t.modifiedStart + t.modifiedLength - 1), h = r.getEndColumn(t.modifiedStart + t.modifiedLength - 1);
			return new Fl(i, s, a, o, l, u, f, h);
		}
	};
	function s0(e) {
		if (e.length <= 1) return e;
		const t = [e[0]];
		let n = t[0];
		for (let r = 1, i = e.length; r < i; r++) {
			const s = e[r], a = s.originalStart - (n.originalStart + n.originalLength), o = s.modifiedStart - (n.modifiedStart + n.modifiedLength);
			Math.min(a, o) < n0 ? (n.originalLength = s.originalStart + s.originalLength - n.originalStart, n.modifiedLength = s.modifiedStart + s.modifiedLength - n.modifiedStart) : (t.push(s), n = s);
		}
		return t;
	}
	var Yr = class Vl {
		constructor(t, n, r, i, s) {
			this.originalStartLineNumber = t, this.originalEndLineNumber = n, this.modifiedStartLineNumber = r, this.modifiedEndLineNumber = i, this.charChanges = s;
		}
		static createFromDiffResult(t, n, r, i, s, a, o) {
			let l, u, f, h, g;
			if (n.originalLength === 0 ? (l = r.getStartLineNumber(n.originalStart) - 1, u = 0) : (l = r.getStartLineNumber(n.originalStart), u = r.getEndLineNumber(n.originalStart + n.originalLength - 1)), n.modifiedLength === 0 ? (f = i.getStartLineNumber(n.modifiedStart) - 1, h = 0) : (f = i.getStartLineNumber(n.modifiedStart), h = i.getEndLineNumber(n.modifiedStart + n.modifiedLength - 1)), a && n.originalLength > 0 && n.originalLength < 20 && n.modifiedLength > 0 && n.modifiedLength < 20 && s()) {
				const m = r.createCharSequence(t, n.originalStart, n.originalStart + n.originalLength - 1), d = i.createCharSequence(t, n.modifiedStart, n.modifiedStart + n.modifiedLength - 1);
				if (m.getElements().length > 0 && d.getElements().length > 0) {
					let p = io(m, d, s, !0).changes;
					o && (p = s0(p)), g = [];
					for (let v = 0, w = p.length; v < w; v++) g.push(Gn.createFromDiffChange(p[v], m, d));
				}
			}
			return new Vl(l, u, f, h, g);
		}
	}, a0 = class {
		constructor(e, t, n) {
			this.shouldComputeCharChanges = n.shouldComputeCharChanges, this.shouldPostProcessCharChanges = n.shouldPostProcessCharChanges, this.shouldIgnoreTrimWhitespace = n.shouldIgnoreTrimWhitespace, this.shouldMakePrettyDiff = n.shouldMakePrettyDiff, this.originalLines = e, this.modifiedLines = t, this.original = new so(e), this.modified = new so(t), this.continueLineDiff = ao(n.maxComputationTime), this.continueCharDiff = ao(n.maxComputationTime === 0 ? 0 : Math.min(n.maxComputationTime, 5e3));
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
			const e = io(this.original, this.modified, this.continueLineDiff, this.shouldMakePrettyDiff), t = e.changes, n = e.quitEarly;
			if (this.shouldIgnoreTrimWhitespace) {
				const a = [];
				for (let o = 0, l = t.length; o < l; o++) a.push(Yr.createFromDiffResult(this.shouldIgnoreTrimWhitespace, t[o], this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges));
				return {
					quitEarly: n,
					changes: a
				};
			}
			const r = [];
			let i = 0, s = 0;
			for (let a = -1, o = t.length; a < o; a++) {
				const l = a + 1 < o ? t[a + 1] : null, u = l ? l.originalStart : this.originalLines.length, f = l ? l.modifiedStart : this.modifiedLines.length;
				for (; i < u && s < f;) {
					const h = this.originalLines[i], g = this.modifiedLines[s];
					if (h !== g) {
						{
							let m = Kr(h, 1), d = Kr(g, 1);
							for (; m > 1 && d > 1 && h.charCodeAt(m - 2) === g.charCodeAt(d - 2);) m--, d--;
							(m > 1 || d > 1) && this._pushTrimWhitespaceCharChange(r, i + 1, 1, m, s + 1, 1, d);
						}
						{
							let m = ei(h, 1), d = ei(g, 1);
							const p = h.length + 1, v = g.length + 1;
							for (; m < p && d < v && h.charCodeAt(m - 1) === h.charCodeAt(d - 1);) m++, d++;
							(m < p || d < v) && this._pushTrimWhitespaceCharChange(r, i + 1, m, p, s + 1, d, v);
						}
					}
					i++, s++;
				}
				l && (r.push(Yr.createFromDiffResult(this.shouldIgnoreTrimWhitespace, l, this.original, this.modified, this.continueCharDiff, this.shouldComputeCharChanges, this.shouldPostProcessCharChanges)), i += l.originalLength, s += l.modifiedLength);
			}
			return {
				quitEarly: n,
				changes: r
			};
		}
		_pushTrimWhitespaceCharChange(e, t, n, r, i, s, a) {
			if (this._mergeTrimWhitespaceCharChange(e, t, n, r, i, s, a)) return;
			let o;
			this.shouldComputeCharChanges && (o = [new Gn(t, n, t, r, i, s, i, a)]), e.push(new Yr(t, t, i, i, o));
		}
		_mergeTrimWhitespaceCharChange(e, t, n, r, i, s, a) {
			const o = e.length;
			if (o === 0) return !1;
			const l = e[o - 1];
			return l.originalEndLineNumber === 0 || l.modifiedEndLineNumber === 0 ? !1 : l.originalEndLineNumber === t && l.modifiedEndLineNumber === i ? (this.shouldComputeCharChanges && l.charChanges && l.charChanges.push(new Gn(t, n, t, r, i, s, i, a)), !0) : l.originalEndLineNumber + 1 === t && l.modifiedEndLineNumber + 1 === i ? (l.originalEndLineNumber = t, l.modifiedEndLineNumber = i, this.shouldComputeCharChanges && l.charChanges && l.charChanges.push(new Gn(t, n, t, r, i, s, i, a)), !0) : !1;
		}
	};
	function Kr(e, t) {
		const n = ku(e);
		return n === -1 ? t : n + 1;
	}
	function ei(e, t) {
		const n = Tu(e);
		return n === -1 ? t : n + 2;
	}
	function ao(e) {
		if (e === 0) return () => !0;
		const t = Date.now();
		return () => Date.now() - t < e;
	}
	var Vt = class zi {
		static trivial(t, n) {
			return new zi([new Le(j.ofLength(t.length), j.ofLength(n.length))], !1);
		}
		static trivialTimedOut(t, n) {
			return new zi([new Le(j.ofLength(t.length), j.ofLength(n.length))], !0);
		}
		constructor(t, n) {
			this.diffs = t, this.hitTimeout = n;
		}
	}, Le = class Ze {
		static invert(t, n) {
			const r = [];
			return Gc(t, (i, s) => {
				r.push(Ze.fromOffsetPairs(i ? i.getEndExclusives() : ct.zero, s ? s.getStarts() : new ct(n, (i ? i.seq2Range.endExclusive - i.seq1Range.endExclusive : 0) + n)));
			}), r;
		}
		static fromOffsetPairs(t, n) {
			return new Ze(new j(t.offset1, n.offset1), new j(t.offset2, n.offset2));
		}
		static assertSorted(t) {
			let n;
			for (const r of t) {
				if (n && !(n.seq1Range.endExclusive <= r.seq1Range.start && n.seq2Range.endExclusive <= r.seq2Range.start)) throw new ue("Sequence diffs must be sorted");
				n = r;
			}
		}
		constructor(t, n) {
			this.seq1Range = t, this.seq2Range = n;
		}
		swap() {
			return new Ze(this.seq2Range, this.seq1Range);
		}
		toString() {
			return `${this.seq1Range} <-> ${this.seq2Range}`;
		}
		join(t) {
			return new Ze(this.seq1Range.join(t.seq1Range), this.seq2Range.join(t.seq2Range));
		}
		delta(t) {
			return t === 0 ? this : new Ze(this.seq1Range.delta(t), this.seq2Range.delta(t));
		}
		deltaStart(t) {
			return t === 0 ? this : new Ze(this.seq1Range.deltaStart(t), this.seq2Range.deltaStart(t));
		}
		deltaEnd(t) {
			return t === 0 ? this : new Ze(this.seq1Range.deltaEnd(t), this.seq2Range.deltaEnd(t));
		}
		intersect(t) {
			const n = this.seq1Range.intersect(t.seq1Range), r = this.seq2Range.intersect(t.seq2Range);
			if (!(!n || !r)) return new Ze(n, r);
		}
		getStarts() {
			return new ct(this.seq1Range.start, this.seq2Range.start);
		}
		getEndExclusives() {
			return new ct(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
		}
	}, ct = class dr {
		static {
			this.zero = new dr(0, 0);
		}
		static {
			this.max = new dr(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
		}
		constructor(t, n) {
			this.offset1 = t, this.offset2 = n;
		}
		toString() {
			return `${this.offset1} <-> ${this.offset2}`;
		}
		delta(t) {
			return t === 0 ? this : new dr(this.offset1 + t, this.offset2 + t);
		}
		equals(t) {
			return this.offset1 === t.offset1 && this.offset2 === t.offset2;
		}
	}, ti = class $l {
		static {
			this.instance = new $l();
		}
		isValid() {
			return !0;
		}
	}, o0 = class {
		constructor(e) {
			if (this.timeout = e, this.startTime = Date.now(), this.valid = !0, e <= 0) throw new ue("timeout must be positive");
		}
		isValid() {
			return !(Date.now() - this.startTime < this.timeout) && this.valid && (this.valid = !1), this.valid;
		}
	}, ni = class {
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
	function ri(e) {
		return e === 32 || e === 9;
	}
	var oo = class Hi {
		static {
			this.chrKeys = /* @__PURE__ */ new Map();
		}
		static getKey(t) {
			let n = this.chrKeys.get(t);
			return n === void 0 && (n = this.chrKeys.size, this.chrKeys.set(t, n)), n;
		}
		constructor(t, n, r) {
			this.range = t, this.lines = n, this.source = r, this.histogram = [];
			let i = 0;
			for (let s = t.startLineNumber - 1; s < t.endLineNumberExclusive - 1; s++) {
				const a = n[s];
				for (let l = 0; l < a.length; l++) {
					i++;
					const u = a[l], f = Hi.getKey(u);
					this.histogram[f] = (this.histogram[f] || 0) + 1;
				}
				i++;
				const o = Hi.getKey(`
`);
				this.histogram[o] = (this.histogram[o] || 0) + 1;
			}
			this.totalCount = i;
		}
		computeSimilarity(t) {
			let n = 0;
			const r = Math.max(this.histogram.length, t.histogram.length);
			for (let i = 0; i < r; i++) n += Math.abs((this.histogram[i] ?? 0) - (t.histogram[i] ?? 0));
			return 1 - n / (this.totalCount + t.totalCount);
		}
	}, l0 = class {
		compute(e, t, n = ti.instance, r) {
			if (e.length === 0 || t.length === 0) return Vt.trivial(e, t);
			const i = new ni(e.length, t.length), s = new ni(e.length, t.length), a = new ni(e.length, t.length);
			for (let m = 0; m < e.length; m++) for (let d = 0; d < t.length; d++) {
				if (!n.isValid()) return Vt.trivialTimedOut(e, t);
				const p = m === 0 ? 0 : i.get(m - 1, d), v = d === 0 ? 0 : i.get(m, d - 1);
				let w;
				e.getElement(m) === t.getElement(d) ? (m === 0 || d === 0 ? w = 0 : w = i.get(m - 1, d - 1), m > 0 && d > 0 && s.get(m - 1, d - 1) === 3 && (w += a.get(m - 1, d - 1)), w += r ? r(m, d) : 1) : w = -1;
				const L = Math.max(p, v, w);
				if (L === w) {
					const b = m > 0 && d > 0 ? a.get(m - 1, d - 1) : 0;
					a.set(m, d, b + 1), s.set(m, d, 3);
				} else L === p ? (a.set(m, d, 0), s.set(m, d, 1)) : L === v && (a.set(m, d, 0), s.set(m, d, 2));
				i.set(m, d, L);
			}
			const o = [];
			let l = e.length, u = t.length;
			function f(m, d) {
				(m + 1 !== l || d + 1 !== u) && o.push(new Le(new j(m + 1, l), new j(d + 1, u))), l = m, u = d;
			}
			let h = e.length - 1, g = t.length - 1;
			for (; h >= 0 && g >= 0;) s.get(h, g) === 3 ? (f(h, g), h--, g--) : s.get(h, g) === 1 ? h-- : g--;
			return f(-1, -1), o.reverse(), new Vt(o, !1);
		}
	}, lo = class {
		compute(e, t, n = ti.instance) {
			if (e.length === 0 || t.length === 0) return Vt.trivial(e, t);
			const r = e, i = t;
			function s(d, p) {
				for (; d < r.length && p < i.length && r.getElement(d) === i.getElement(p);) d++, p++;
				return d;
			}
			let a = 0;
			const o = new u0();
			o.set(0, s(0, 0));
			const l = new c0();
			l.set(0, o.get(0) === 0 ? null : new uo(null, 0, 0, o.get(0)));
			let u = 0;
			e: for (;;) {
				if (a++, !n.isValid()) return Vt.trivialTimedOut(r, i);
				const d = -Math.min(a, i.length + a % 2), p = Math.min(a, r.length + a % 2);
				for (u = d; u <= p; u += 2) {
					const v = u === p ? -1 : o.get(u + 1), w = u === d ? -1 : o.get(u - 1) + 1, L = Math.min(Math.max(v, w), r.length), b = L - u;
					if (L > r.length || b > i.length) continue;
					const S = s(L, b);
					o.set(u, S);
					const y = L === v ? l.get(u + 1) : l.get(u - 1);
					if (l.set(u, S !== L ? new uo(y, L, b, S - L) : y), o.get(u) === r.length && o.get(u) - u === i.length) break e;
				}
			}
			let f = l.get(u);
			const h = [];
			let g = r.length, m = i.length;
			for (;;) {
				const d = f ? f.x + f.length : 0, p = f ? f.y + f.length : 0;
				if ((d !== g || p !== m) && h.push(new Le(new j(d, g), new j(p, m))), !f) break;
				g = f.x, m = f.y, f = f.prev;
			}
			return h.reverse(), new Vt(h, !1);
		}
	}, uo = class {
		constructor(e, t, n, r) {
			this.prev = e, this.x = t, this.y = n, this.length = r;
		}
	}, u0 = class {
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
	}, c0 = class {
		constructor() {
			this.positiveArr = [], this.negativeArr = [];
		}
		get(e) {
			return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
		}
		set(e, t) {
			e < 0 ? (e = -e - 1, this.negativeArr[e] = t) : this.positiveArr[e] = t;
		}
	}, Jn = class {
		constructor(e, t, n) {
			this.lines = e, this.range = t, this.considerWhitespaceChanges = n, this.elements = [], this.firstElementOffsetByLineIdx = [], this.lineStartOffsets = [], this.trimmedWsLengthsByLineIdx = [], this.firstElementOffsetByLineIdx.push(0);
			for (let r = this.range.startLineNumber; r <= this.range.endLineNumber; r++) {
				let i = e[r - 1], s = 0;
				r === this.range.startLineNumber && this.range.startColumn > 1 && (s = this.range.startColumn - 1, i = i.substring(s)), this.lineStartOffsets.push(s);
				let a = 0;
				if (!n) {
					const l = i.trimStart();
					a = i.length - l.length, i = l.trimEnd();
				}
				this.trimmedWsLengthsByLineIdx.push(a);
				const o = r === this.range.endLineNumber ? Math.min(this.range.endColumn - 1 - s - a, i.length) : i.length;
				for (let l = 0; l < o; l++) this.elements.push(i.charCodeAt(l));
				r < this.range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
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
			const t = fo(e > 0 ? this.elements[e - 1] : -1), n = fo(e < this.elements.length ? this.elements[e] : -1);
			if (t === 7 && n === 8) return 0;
			if (t === 8) return 150;
			let r = 0;
			return t !== n && (r += 10, t === 0 && n === 1 && (r += 1)), r += ho(t), r += ho(n), r;
		}
		translateOffset(e, t = "right") {
			const n = Ct(this.firstElementOffsetByLineIdx, (i) => i <= e), r = e - this.firstElementOffsetByLineIdx[n];
			return new J(this.range.startLineNumber + n, 1 + this.lineStartOffsets[n] + r + (r === 0 && t === "left" ? 0 : this.trimmedWsLengthsByLineIdx[n]));
		}
		translateRange(e) {
			const t = this.translateOffset(e.start, "right"), n = this.translateOffset(e.endExclusive, "left");
			return n.isBefore(t) ? U.fromPositions(n, n) : U.fromPositions(t, n);
		}
		findWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !$t(this.elements[e])) return;
			let t = e;
			for (; t > 0 && $t(this.elements[t - 1]);) t--;
			let n = e;
			for (; n < this.elements.length && $t(this.elements[n]);) n++;
			return new j(t, n);
		}
		findSubWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !$t(this.elements[e])) return;
			let t = e;
			for (; t > 0 && $t(this.elements[t - 1]) && !co(this.elements[t]);) t--;
			let n = e;
			for (; n < this.elements.length && $t(this.elements[n]) && !co(this.elements[n]);) n++;
			return new j(t, n);
		}
		countLinesIn(e) {
			return this.translateOffset(e.endExclusive).lineNumber - this.translateOffset(e.start).lineNumber;
		}
		isStronglyEqual(e, t) {
			return this.elements[e] === this.elements[t];
		}
		extendToFullLines(e) {
			return new j(Mt(this.firstElementOffsetByLineIdx, (r) => r <= e.start) ?? 0, Zc(this.firstElementOffsetByLineIdx, (r) => e.endExclusive <= r) ?? this.elements.length);
		}
	};
	function $t(e) {
		return e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57;
	}
	function co(e) {
		return e >= 65 && e <= 90;
	}
	const h0 = {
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
	function ho(e) {
		return h0[e];
	}
	function fo(e) {
		return e === 10 ? 8 : e === 13 ? 7 : ri(e) ? 6 : e >= 97 && e <= 122 ? 0 : e >= 65 && e <= 90 ? 1 : e >= 48 && e <= 57 ? 2 : e === -1 ? 3 : e === 44 || e === 59 ? 5 : 4;
	}
	function f0(e, t, n, r, i, s) {
		let { moves: a, excludedChanges: o } = g0(e, t, n, s);
		if (!s.isValid()) return [];
		const l = d0(e.filter((u) => !o.has(u)), r, i, t, n, s);
		return Xc(a, l), a = p0(a), a = a.filter((u) => {
			const f = u.original.toOffsetRange().slice(t).map((h) => h.trim());
			return f.join(`
`).length >= 15 && m0(f, (h) => h.length >= 2) >= 2;
		}), a = b0(e, a), a;
	}
	function m0(e, t) {
		let n = 0;
		for (const r of e) t(r) && n++;
		return n;
	}
	function g0(e, t, n, r) {
		const i = [], s = e.filter((l) => l.modified.isEmpty && l.original.length >= 3).map((l) => new oo(l.original, t, l)), a = new Set(e.filter((l) => l.original.isEmpty && l.modified.length >= 3).map((l) => new oo(l.modified, n, l))), o = /* @__PURE__ */ new Set();
		for (const l of s) {
			let u = -1, f;
			for (const h of a) {
				const g = l.computeSimilarity(h);
				g > u && (u = g, f = h);
			}
			if (u > .9 && f && (a.delete(f), i.push(new ut(l.range, f.range)), o.add(l.source), o.add(f.source)), !r.isValid()) return {
				moves: i,
				excludedChanges: o
			};
		}
		return {
			moves: i,
			excludedChanges: o
		};
	}
	function d0(e, t, n, r, i, s) {
		const a = [], o = new Ic();
		for (const g of e) for (let m = g.original.startLineNumber; m < g.original.endLineNumberExclusive - 2; m++) {
			const d = `${t[m - 1]}:${t[m + 1 - 1]}:${t[m + 2 - 1]}`;
			o.add(d, { range: new X(m, m + 3) });
		}
		const l = [];
		e.sort(Tt((g) => g.modified.startLineNumber, hn));
		for (const g of e) {
			let m = [];
			for (let d = g.modified.startLineNumber; d < g.modified.endLineNumberExclusive - 2; d++) {
				const p = `${n[d - 1]}:${n[d + 1 - 1]}:${n[d + 2 - 1]}`, v = new X(d, d + 3), w = [];
				o.forEach(p, ({ range: L }) => {
					for (const S of m) if (S.originalLineRange.endLineNumberExclusive + 1 === L.endLineNumberExclusive && S.modifiedLineRange.endLineNumberExclusive + 1 === v.endLineNumberExclusive) {
						S.originalLineRange = new X(S.originalLineRange.startLineNumber, L.endLineNumberExclusive), S.modifiedLineRange = new X(S.modifiedLineRange.startLineNumber, v.endLineNumberExclusive), w.push(S);
						return;
					}
					const b = {
						modifiedLineRange: v,
						originalLineRange: L
					};
					l.push(b), w.push(b);
				}), m = w;
			}
			if (!s.isValid()) return [];
		}
		l.sort(Qc(Tt((g) => g.modifiedLineRange.length, hn)));
		const u = new jn(), f = new jn();
		for (const g of l) {
			const m = g.modifiedLineRange.startLineNumber - g.originalLineRange.startLineNumber, d = u.subtractFrom(g.modifiedLineRange), p = f.subtractFrom(g.originalLineRange).getWithDelta(m), v = d.getIntersection(p);
			for (const w of v.ranges) {
				if (w.length < 3) continue;
				const L = w, b = w.delta(-m);
				a.push(new ut(b, L)), u.addRange(L), f.addRange(b);
			}
		}
		a.sort(Tt((g) => g.original.startLineNumber, hn));
		const h = new Ka(e);
		for (let g = 0; g < a.length; g++) {
			const m = a[g], d = h.findLastMonotonous((_) => _.original.startLineNumber <= m.original.startLineNumber), p = Mt(e, (_) => _.modified.startLineNumber <= m.modified.startLineNumber), v = Math.max(m.original.startLineNumber - d.original.startLineNumber, m.modified.startLineNumber - p.modified.startLineNumber), w = h.findLastMonotonous((_) => _.original.startLineNumber < m.original.endLineNumberExclusive), L = Mt(e, (_) => _.modified.startLineNumber < m.modified.endLineNumberExclusive), b = Math.max(w.original.endLineNumberExclusive - m.original.endLineNumberExclusive, L.modified.endLineNumberExclusive - m.modified.endLineNumberExclusive);
			let S = 0;
			for (; S < v; S++) {
				const _ = m.original.startLineNumber - S - 1, N = m.modified.startLineNumber - S - 1;
				if (_ < 1 || N < 1 || u.contains(N) || f.contains(_) || !mo(r[_ - 1], i[N - 1], s)) break;
			}
			S > 0 && (f.addRange(new X(m.original.startLineNumber - S, m.original.startLineNumber)), u.addRange(new X(m.modified.startLineNumber - S, m.modified.startLineNumber)));
			let y = 0;
			for (; y < b; y++) {
				const _ = m.original.endLineNumberExclusive + y, N = m.modified.endLineNumberExclusive + y;
				if (_ > r.length || N > i.length || u.contains(N) || f.contains(_) || !mo(r[_ - 1], i[N - 1], s)) break;
			}
			y > 0 && (f.addRange(new X(m.original.endLineNumberExclusive, m.original.endLineNumberExclusive + y)), u.addRange(new X(m.modified.endLineNumberExclusive, m.modified.endLineNumberExclusive + y))), (S > 0 || y > 0) && (a[g] = new ut(new X(m.original.startLineNumber - S, m.original.endLineNumberExclusive + y), new X(m.modified.startLineNumber - S, m.modified.endLineNumberExclusive + y)));
		}
		return a;
	}
	function mo(e, t, n) {
		if (e.trim() === t.trim()) return !0;
		if (e.length > 300 && t.length > 300) return !1;
		const r = new lo().compute(new Jn([e], new U(1, 1, 1, e.length), !1), new Jn([t], new U(1, 1, 1, t.length), !1), n);
		let i = 0;
		const s = Le.invert(r.diffs, e.length);
		for (const l of s) l.seq1Range.forEach((u) => {
			ri(e.charCodeAt(u)) || i++;
		});
		function a(l) {
			let u = 0;
			for (let f = 0; f < e.length; f++) ri(l.charCodeAt(f)) || u++;
			return u;
		}
		const o = a(e.length > t.length ? e : t);
		return i / o > .6 && o > 10;
	}
	function p0(e) {
		if (e.length === 0) return e;
		e.sort(Tt((n) => n.original.startLineNumber, hn));
		const t = [e[0]];
		for (let n = 1; n < e.length; n++) {
			const r = t[t.length - 1], i = e[n], s = i.original.startLineNumber - r.original.endLineNumberExclusive, a = i.modified.startLineNumber - r.modified.endLineNumberExclusive;
			if (s >= 0 && a >= 0 && s + a <= 2) {
				t[t.length - 1] = r.join(i);
				continue;
			}
			t.push(i);
		}
		return t;
	}
	function b0(e, t) {
		const n = new Ka(e);
		return t = t.filter((r) => (n.findLastMonotonous((i) => i.original.startLineNumber < r.original.endLineNumberExclusive) || new ut(new X(1, 1), new X(1, 1))) !== Mt(e, (i) => i.modified.startLineNumber < r.modified.endLineNumberExclusive)), t;
	}
	function go(e, t, n) {
		let r = n;
		return r = po(e, t, r), r = po(e, t, r), r = v0(e, t, r), r;
	}
	function po(e, t, n) {
		if (n.length === 0) return n;
		const r = [];
		r.push(n[0]);
		for (let s = 1; s < n.length; s++) {
			const a = r[r.length - 1];
			let o = n[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = o.seq1Range.start - a.seq1Range.endExclusive;
				let u = 1;
				for (; u <= l && !(e.getElement(o.seq1Range.start - u) !== e.getElement(o.seq1Range.endExclusive - u) || t.getElement(o.seq2Range.start - u) !== t.getElement(o.seq2Range.endExclusive - u)); u++);
				if (u--, u === l) {
					r[r.length - 1] = new Le(new j(a.seq1Range.start, o.seq1Range.endExclusive - l), new j(a.seq2Range.start, o.seq2Range.endExclusive - l));
					continue;
				}
				o = o.delta(-u);
			}
			r.push(o);
		}
		const i = [];
		for (let s = 0; s < r.length - 1; s++) {
			const a = r[s + 1];
			let o = r[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = a.seq1Range.start - o.seq1Range.endExclusive;
				let u = 0;
				for (; u < l && !(!e.isStronglyEqual(o.seq1Range.start + u, o.seq1Range.endExclusive + u) || !t.isStronglyEqual(o.seq2Range.start + u, o.seq2Range.endExclusive + u)); u++);
				if (u === l) {
					r[s + 1] = new Le(new j(o.seq1Range.start + l, a.seq1Range.endExclusive), new j(o.seq2Range.start + l, a.seq2Range.endExclusive));
					continue;
				}
				u > 0 && (o = o.delta(u));
			}
			i.push(o);
		}
		return r.length > 0 && i.push(r[r.length - 1]), i;
	}
	function v0(e, t, n) {
		if (!e.getBoundaryScore || !t.getBoundaryScore) return n;
		for (let r = 0; r < n.length; r++) {
			const i = r > 0 ? n[r - 1] : void 0, s = n[r], a = r + 1 < n.length ? n[r + 1] : void 0, o = new j(i ? i.seq1Range.endExclusive + 1 : 0, a ? a.seq1Range.start - 1 : e.length), l = new j(i ? i.seq2Range.endExclusive + 1 : 0, a ? a.seq2Range.start - 1 : t.length);
			s.seq1Range.isEmpty ? n[r] = bo(s, e, t, o, l) : s.seq2Range.isEmpty && (n[r] = bo(s.swap(), t, e, l, o).swap());
		}
		return n;
	}
	function bo(e, t, n, r, i) {
		let a = 1;
		for (; e.seq1Range.start - a >= r.start && e.seq2Range.start - a >= i.start && n.isStronglyEqual(e.seq2Range.start - a, e.seq2Range.endExclusive - a) && a < 100;) a++;
		a--;
		let o = 0;
		for (; e.seq1Range.start + o < r.endExclusive && e.seq2Range.endExclusive + o < i.endExclusive && n.isStronglyEqual(e.seq2Range.start + o, e.seq2Range.endExclusive + o) && o < 100;) o++;
		if (a === 0 && o === 0) return e;
		let l = 0, u = -1;
		for (let f = -a; f <= o; f++) {
			const h = e.seq2Range.start + f, g = e.seq2Range.endExclusive + f, m = e.seq1Range.start + f, d = t.getBoundaryScore(m) + n.getBoundaryScore(h) + n.getBoundaryScore(g);
			d > u && (u = d, l = f);
		}
		return e.delta(l);
	}
	function y0(e, t, n) {
		const r = [];
		for (const i of n) {
			const s = r[r.length - 1];
			if (!s) {
				r.push(i);
				continue;
			}
			i.seq1Range.start - s.seq1Range.endExclusive <= 2 || i.seq2Range.start - s.seq2Range.endExclusive <= 2 ? r[r.length - 1] = new Le(s.seq1Range.join(i.seq1Range), s.seq2Range.join(i.seq2Range)) : r.push(i);
		}
		return r;
	}
	function vo(e, t, n, r, i = !1) {
		const s = Le.invert(n, e.length), a = [];
		let o = new ct(0, 0);
		function l(u, f) {
			if (u.offset1 < o.offset1 || u.offset2 < o.offset2) return;
			const h = r(e, u.offset1), g = r(t, u.offset2);
			if (!h || !g) return;
			let m = new Le(h, g);
			const d = m.intersect(f);
			let p = d.seq1Range.length, v = d.seq2Range.length;
			for (; s.length > 0;) {
				const w = s[0];
				if (!(w.seq1Range.intersects(m.seq1Range) || w.seq2Range.intersects(m.seq2Range))) break;
				const S = new Le(r(e, w.seq1Range.start), r(t, w.seq2Range.start)), y = S.intersect(w);
				if (p += y.seq1Range.length, v += y.seq2Range.length, m = m.join(S), m.seq1Range.endExclusive >= w.seq1Range.endExclusive) s.shift();
				else break;
			}
			(i && p + v < m.seq1Range.length + m.seq2Range.length || p + v < (m.seq1Range.length + m.seq2Range.length) * 2 / 3) && a.push(m), o = m.getEndExclusives();
		}
		for (; s.length > 0;) {
			const u = s.shift();
			u.seq1Range.isEmpty || (l(u.getStarts(), u), l(u.getEndExclusives().delta(-1), u));
		}
		return w0(n, a);
	}
	function w0(e, t) {
		const n = [];
		for (; e.length > 0 || t.length > 0;) {
			const r = e[0], i = t[0];
			let s;
			r && (!i || r.seq1Range.start < i.seq1Range.start) ? s = e.shift() : s = t.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
		}
		return n;
	}
	function L0(e, t, n) {
		let r = n;
		if (r.length === 0) return r;
		let i = 0, s;
		do {
			s = !1;
			const o = [r[0]];
			for (let l = 1; l < r.length; l++) {
				let h = function(g, m) {
					const d = new j(f.seq1Range.endExclusive, u.seq1Range.start);
					return e.getText(d).replace(/\s/g, "").length <= 4 && (g.seq1Range.length + g.seq2Range.length > 5 || m.seq1Range.length + m.seq2Range.length > 5);
				};
				const u = r[l], f = o[o.length - 1];
				h(f, u) ? (s = !0, o[o.length - 1] = o[o.length - 1].join(u)) : o.push(u);
			}
			r = o;
		} while (i++ < 10 && s);
		return r;
	}
	function N0(e, t, n) {
		let r = n;
		if (r.length === 0) return r;
		let i = 0, s;
		do {
			s = !1;
			const l = [r[0]];
			for (let u = 1; u < r.length; u++) {
				let g = function(m, d) {
					const p = new j(h.seq1Range.endExclusive, f.seq1Range.start);
					if (e.countLinesIn(p) > 5 || p.length > 500) return !1;
					const v = e.getText(p).trim();
					if (v.length > 20 || v.split(/\r\n|\r|\n/).length > 1) return !1;
					const w = e.countLinesIn(m.seq1Range), L = m.seq1Range.length, b = t.countLinesIn(m.seq2Range), S = m.seq2Range.length, y = e.countLinesIn(d.seq1Range), _ = d.seq1Range.length, N = t.countLinesIn(d.seq2Range), A = d.seq2Range.length, P = 130;
					function V(k) {
						return Math.min(k, P);
					}
					return Math.pow(Math.pow(V(w * 40 + L), 1.5) + Math.pow(V(b * 40 + S), 1.5), 1.5) + Math.pow(Math.pow(V(y * 40 + _), 1.5) + Math.pow(V(N * 40 + A), 1.5), 1.5) > (P ** 1.5) ** 1.5 * 1.3;
				};
				const f = r[u], h = l[l.length - 1];
				g(h, f) ? (s = !0, l[l.length - 1] = l[l.length - 1].join(f)) : l.push(f);
			}
			r = l;
		} while (i++ < 10 && s);
		const a = [];
		return Jc(r, (l, u, f) => {
			let h = u;
			function g(L) {
				return L.length > 0 && L.trim().length <= 3 && u.seq1Range.length + u.seq2Range.length > 100;
			}
			const m = e.extendToFullLines(u.seq1Range), d = e.getText(new j(m.start, u.seq1Range.start));
			g(d) && (h = h.deltaStart(-d.length));
			const p = e.getText(new j(u.seq1Range.endExclusive, m.endExclusive));
			g(p) && (h = h.deltaEnd(p.length));
			const v = Le.fromOffsetPairs(l ? l.getEndExclusives() : ct.zero, f ? f.getStarts() : ct.max), w = h.intersect(v);
			a.length > 0 && w.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(w) : a.push(w);
		}), a;
	}
	var yo = class {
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
			return 1e3 - ((e === 0 ? 0 : wo(this.lines[e - 1])) + (e === this.lines.length ? 0 : wo(this.lines[e])));
		}
		getText(e) {
			return this.lines.slice(e.start, e.endExclusive).join(`
`);
		}
		isStronglyEqual(e, t) {
			return this.lines[e] === this.lines[t];
		}
	};
	function wo(e) {
		let t = 0;
		for (; t < e.length && (e.charCodeAt(t) === 32 || e.charCodeAt(t) === 9);) t++;
		return t;
	}
	var S0 = class {
		constructor() {
			this.dynamicProgrammingDiffing = new l0(), this.myersDiffingAlgorithm = new lo();
		}
		computeDiff(e, t, n) {
			return this._computeDiff(e, t, n);
		}
		_computeDiff(e, t, n, r) {
			if (e.length <= 1 && zc(e, t, (N, A) => N === A)) return new cn([], [], !1);
			if (e.length === 1 && e[0].length === 0 || t.length === 1 && t[0].length === 0) {
				const N = new ke(new U(1, 1, e.length, e[e.length - 1].length + 1), new U(1, 1, t.length, t[t.length - 1].length + 1));
				return r?.push(N), new cn([new Ft(new X(1, e.length + 1), new X(1, t.length + 1), [N])], [], !1);
			}
			const i = n.maxComputationTimeMs === 0 ? ti.instance : new o0(n.maxComputationTimeMs), s = !n.ignoreTrimWhitespace, a = /* @__PURE__ */ new Map();
			function o(N) {
				let A = a.get(N);
				return A === void 0 && (A = a.size, a.set(N, A)), A;
			}
			const l = e.map((N) => o(N.trim())), u = t.map((N) => o(N.trim())), f = new yo(l, e), h = new yo(u, t), g = f.length + h.length < 1700 ? this.dynamicProgrammingDiffing.compute(f, h, i, (N, A) => e[N] === t[A] ? t[A].length === 0 ? .1 : 1 + Math.log(1 + t[A].length) : .99) : this.myersDiffingAlgorithm.compute(f, h, i);
			let m = g.diffs, d = g.hitTimeout;
			m = go(f, h, m), m = L0(f, h, m);
			const p = [], v = (N) => {
				if (s) for (let A = 0; A < N; A++) {
					const P = w + A, V = L + A;
					if (e[P] !== t[V]) {
						const k = this.refineDiff(e, t, new Le(new j(P, P + 1), new j(V, V + 1)), i, s, n, r);
						for (const E of k.mappings) p.push(E);
						k.hitTimeout && (d = !0);
					}
				}
			};
			let w = 0, L = 0;
			for (const N of m) {
				rn(() => N.seq1Range.start - w === N.seq2Range.start - L), v(N.seq1Range.start - w), w = N.seq1Range.endExclusive, L = N.seq2Range.endExclusive;
				const A = this.refineDiff(e, t, N, i, s, n, r);
				A.hitTimeout && (d = !0);
				for (const P of A.mappings) p.push(P);
			}
			v(e.length - w);
			const y = Hn(p, new It(e), new It(t));
			let _ = [];
			return n.computeMoves && (_ = this.computeMoves(y, e, t, l, u, i, s, n)), rn(() => {
				function N(P, V) {
					if (P.lineNumber < 1 || P.lineNumber > V.length) return !1;
					const k = V[P.lineNumber - 1];
					return !(P.column < 1 || P.column > k.length + 1);
				}
				function A(P, V) {
					return !(P.startLineNumber < 1 || P.startLineNumber > V.length + 1 || P.endLineNumberExclusive < 1 || P.endLineNumberExclusive > V.length + 1);
				}
				for (const P of y) {
					if (!P.innerChanges) return !1;
					for (const V of P.innerChanges) if (!(N(V.modifiedRange.getStartPosition(), t) && N(V.modifiedRange.getEndPosition(), t) && N(V.originalRange.getStartPosition(), e) && N(V.originalRange.getEndPosition(), e))) return !1;
					if (!A(P.modified, t) || !A(P.original, e)) return !1;
				}
				return !0;
			}), new cn(y, _, d);
		}
		computeMoves(e, t, n, r, i, s, a, o) {
			return f0(e, t, n, r, i, s).map((l) => {
				return new Ya(l, Hn(this.refineDiff(t, n, new Le(l.original.toOffsetRange(), l.modified.toOffsetRange()), s, a, o).mappings, new It(t), new It(n), !0));
			});
		}
		refineDiff(e, t, n, r, i, s, a) {
			const o = _0(n).toRangeMapping2(e, t), l = new Jn(e, o.originalRange, i), u = new Jn(t, o.modifiedRange, i), f = l.length + u.length < 500, h = f ? this.dynamicProgrammingDiffing.compute(l, u, r) : this.myersDiffingAlgorithm.compute(l, u, r);
			let g = h.hitTimeout;
			if (a) {
				const d = f && !g ? this.myersDiffingAlgorithm.compute(l, u, r) : h;
				g ||= d.hitTimeout;
				for (const p of d.diffs) a.push(new ke(l.translateRange(p.seq1Range), u.translateRange(p.seq2Range)));
			}
			let m = h.diffs;
			return m = go(l, u, m), m = vo(l, u, m, (d, p) => d.findWordContaining(p)), s.extendToSubwords && (m = vo(l, u, m, (d, p) => d.findSubWordContaining(p), !0)), m = y0(l, u, m), m = N0(l, u, m), {
				mappings: m.map((d) => new ke(l.translateRange(d.seq1Range), u.translateRange(d.seq2Range))),
				hitTimeout: g
			};
		}
	};
	function _0(e) {
		return new ut(new X(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new X(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1));
	}
	var x0 = class {
		constructor(e) {
			this.replacements = e;
			let t = -1;
			for (const n of e) {
				if (!(n.replaceRange.start >= t)) throw new ue(`Edits must be disjoint and sorted. Found ${n} after ${t}`);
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
					const r = t.tryJoinTouching(n);
					if (r) {
						t = r;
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
			const r = [...t.replacements], i = [];
			let s = 0;
			for (const a of n.replacements) {
				for (;;) {
					const f = r[0];
					if (!f || f.replaceRange.start + s + f.getNewLength() >= a.replaceRange.start) break;
					r.shift(), i.push(f), s += f.getNewLength() - f.replaceRange.length;
				}
				const o = s;
				let l, u;
				for (;;) {
					const f = r[0];
					if (!f || f.replaceRange.start + s > a.replaceRange.endExclusive) break;
					l || (l = f), u = f, r.shift(), s += f.getNewLength() - f.replaceRange.length;
				}
				if (!l) i.push(a.delta(-s));
				else {
					const f = Math.min(l.replaceRange.start, a.replaceRange.start - o), h = a.replaceRange.start - (l.replaceRange.start + o);
					if (h > 0) {
						const p = l.slice(j.emptyAt(f), new j(0, h));
						i.push(p);
					}
					if (!u) throw new ue("Invariant violation: lastIntersecting is undefined");
					const g = u.replaceRange.endExclusive + s - a.replaceRange.endExclusive;
					if (g > 0) {
						const p = u.slice(j.ofStartAndLength(u.replaceRange.endExclusive, 0), new j(u.getNewLength() - g, u.getNewLength()));
						r.unshift(p), s -= p.getNewLength() - p.replaceRange.length;
					}
					const m = new j(f, a.replaceRange.endExclusive - s), d = a.slice(m, new j(0, a.getNewLength()));
					i.push(d);
				}
			}
			for (;;) {
				const a = r.shift();
				if (!a) break;
				i.push(a);
			}
			return this._createNew(i).normalize();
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
	}, A0 = class {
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
	}, R0 = class extends x0 {
		apply(e) {
			const t = [];
			let n = 0;
			for (const r of this.replacements) t.push(e.substring(n, r.replaceRange.start)), t.push(r.newText), n = r.replaceRange.endExclusive;
			return t.push(e.substring(n)), t.join("");
		}
		removeCommonSuffixPrefix(e) {
			const t = [];
			for (const n of this.replacements) {
				const r = n.removeCommonSuffixPrefix(e);
				r.isEmpty || t.push(r);
			}
			return new Lo(t);
		}
	}, E0 = class extends A0 {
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
			const t = e.substring(this.replaceRange.start, this.replaceRange.endExclusive), n = Er(t, this.newText), r = Math.min(t.length - n, this.newText.length - n, kr(t, this.newText));
			return new ii(new j(this.replaceRange.start + n, this.replaceRange.endExclusive - r), this.newText.substring(n, this.newText.length - r));
		}
		removeCommonSuffixAndPrefix(e) {
			return this.removeCommonSuffix(e).removeCommonPrefix(e);
		}
		removeCommonPrefix(e) {
			const n = Er(this.replaceRange.substring(e), this.newText);
			return n === 0 ? this : this.slice(this.replaceRange.deltaStart(n), new j(n, this.newText.length));
		}
		removeCommonSuffix(e) {
			const n = kr(this.replaceRange.substring(e), this.newText);
			return n === 0 ? this : this.slice(this.replaceRange.deltaEnd(-n), new j(0, this.newText.length - n));
		}
		toJson() {
			return {
				txt: this.newText,
				pos: this.replaceRange.start,
				len: this.replaceRange.length
			};
		}
	}, Lo = class kn extends R0 {
		static {
			this.empty = new kn([]);
		}
		static replace(t, n) {
			return new kn([new ii(t, n)]);
		}
		static compose(t) {
			if (t.length === 0) return kn.empty;
			let n = t[0];
			for (let r = 1; r < t.length; r++) n = n.compose(t[r]);
			return n;
		}
		constructor(t) {
			super(t);
		}
		_createNew(t) {
			return new kn(t);
		}
	}, ii = class Tn extends E0 {
		static insert(t, n) {
			return new Tn(j.emptyAt(t), n);
		}
		static replace(t, n) {
			return new Tn(t, n);
		}
		equals(t) {
			return this.replaceRange.equals(t.replaceRange) && this.newText === t.newText;
		}
		tryJoinTouching(t) {
			return new Tn(this.replaceRange.joinRightTouching(t.replaceRange), this.newText + t.newText);
		}
		slice(t, n) {
			return new Tn(t, n ? n.substring(this.newText) : this.newText);
		}
	};
	Kc({
		StringEdit: Lo,
		StringReplacement: ii,
		TextReplacement: mn,
		TextEdit: no,
		TextLength: Pt
	});
	var H = class at {
		start;
		endExclusive;
		static ofLength(t) {
			return new at(0, t);
		}
		static ofStartAndLength(t, n) {
			return new at(t, t + n);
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
			return new at(this.start + t, this.endExclusive + t);
		}
		deltaStart(t) {
			return new at(this.start + t, this.endExclusive);
		}
		deltaEnd(t) {
			return new at(this.start, this.endExclusive + t);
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
			return new at(Math.min(this.start, t.start), Math.max(this.endExclusive, t.endExclusive));
		}
		intersect(t) {
			const n = Math.max(this.start, t.start), r = Math.min(this.endExclusive, t.endExclusive);
			if (n <= r) return new at(n, r);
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
	}, si = class Ol {
		static instance = new Ol();
		isValid() {
			return !0;
		}
	}, k0 = class {
		timeout;
		startTime = Date.now();
		valid = !0;
		constructor(e) {
			if (this.timeout = e, e <= 0) throw new Error("timeout must be positive");
		}
		isValid() {
			return !(Date.now() - this.startTime < this.timeout) && this.valid && (this.valid = !1), this.valid;
		}
	}, ht = class pr {
		offset1;
		offset2;
		static zero = new pr(0, 0);
		static max = new pr(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);
		constructor(t, n) {
			this.offset1 = t, this.offset2 = n;
		}
		toString() {
			return `${this.offset1} <-> ${this.offset2}`;
		}
		delta(t) {
			return t === 0 ? this : new pr(this.offset1 + t, this.offset2 + t);
		}
		equals(t) {
			return this.offset1 === t.offset1 && this.offset2 === t.offset2;
		}
	}, Ne = class Ye {
		seq1Range;
		seq2Range;
		static invert(t, n) {
			const r = [];
			return T0(t, (i, s) => {
				r.push(Ye.fromOffsetPairs(i ? i.getEndExclusives() : ht.zero, s ? s.getStarts() : new ht(n, (i ? i.seq2Range.endExclusive - i.seq1Range.endExclusive : 0) + n)));
			}), r;
		}
		static fromOffsetPairs(t, n) {
			return new Ye(new H(t.offset1, n.offset1), new H(t.offset2, n.offset2));
		}
		static assertSorted(t) {
			let n;
			for (const r of t) {
				if (n && !(n.seq1Range.endExclusive <= r.seq1Range.start && n.seq2Range.endExclusive <= r.seq2Range.start)) throw new Error("Sequence diffs must be sorted");
				n = r;
			}
		}
		constructor(t, n) {
			this.seq1Range = t, this.seq2Range = n;
		}
		swap() {
			return new Ye(this.seq2Range, this.seq1Range);
		}
		toString() {
			return `${this.seq1Range} <-> ${this.seq2Range}`;
		}
		join(t) {
			return new Ye(this.seq1Range.join(t.seq1Range), this.seq2Range.join(t.seq2Range));
		}
		delta(t) {
			return t === 0 ? this : new Ye(this.seq1Range.delta(t), this.seq2Range.delta(t));
		}
		deltaStart(t) {
			return t === 0 ? this : new Ye(this.seq1Range.deltaStart(t), this.seq2Range.deltaStart(t));
		}
		deltaEnd(t) {
			return t === 0 ? this : new Ye(this.seq1Range.deltaEnd(t), this.seq2Range.deltaEnd(t));
		}
		intersectsOrTouches(t) {
			return this.seq1Range.intersectsOrTouches(t.seq1Range) || this.seq2Range.intersectsOrTouches(t.seq2Range);
		}
		intersect(t) {
			const n = this.seq1Range.intersect(t.seq1Range), r = this.seq2Range.intersect(t.seq2Range);
			if (!(!n || !r)) return new Ye(n, r);
		}
		getStarts() {
			return new ht(this.seq1Range.start, this.seq2Range.start);
		}
		getEndExclusives() {
			return new ht(this.seq1Range.endExclusive, this.seq2Range.endExclusive);
		}
	}, Ot = class Gi {
		diffs;
		hitTimeout;
		static trivial(t, n) {
			return new Gi([new Ne(H.ofLength(t.length), H.ofLength(n.length))], !1);
		}
		static trivialTimedOut(t, n) {
			return new Gi([new Ne(H.ofLength(t.length), H.ofLength(n.length))], !0);
		}
		constructor(t, n) {
			this.diffs = t, this.hitTimeout = n;
		}
	};
	function T0(e, t) {
		let n;
		for (const r of e) t(n, r), n = r;
		t(n, void 0);
	}
	var ai = class {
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
	}, M0 = class {
		compute(e, t, n = si.instance, r) {
			if (e.length === 0 || t.length === 0) return Ot.trivial(e, t);
			const i = new ai(e.length, t.length), s = new ai(e.length, t.length), a = new ai(e.length, t.length);
			for (let m = 0; m < e.length; m++) for (let d = 0; d < t.length; d++) {
				if (!n.isValid()) return Ot.trivialTimedOut(e, t);
				const p = m === 0 ? 0 : i.get(m - 1, d), v = d === 0 ? 0 : i.get(m, d - 1);
				let w;
				e.getElement(m) === t.getElement(d) ? (m === 0 || d === 0 ? w = 0 : w = i.get(m - 1, d - 1), m > 0 && d > 0 && s.get(m - 1, d - 1) === 3 && (w += a.get(m - 1, d - 1)), w += r ? r(m, d) : 1) : w = -1;
				const L = Math.max(p, v, w);
				if (L === w) {
					const b = m > 0 && d > 0 ? a.get(m - 1, d - 1) : 0;
					a.set(m, d, b + 1), s.set(m, d, 3);
				} else L === p ? (a.set(m, d, 0), s.set(m, d, 1)) : L === v && (a.set(m, d, 0), s.set(m, d, 2));
				i.set(m, d, L);
			}
			const o = [];
			let l = e.length, u = t.length;
			function f(m, d) {
				(m + 1 !== l || d + 1 !== u) && o.push(new Ne(new H(m + 1, l), new H(d + 1, u))), l = m, u = d;
			}
			let h = e.length - 1, g = t.length - 1;
			for (; h >= 0 && g >= 0;) s.get(h, g) === 3 ? (f(h, g), h--, g--) : s.get(h, g) === 1 ? h-- : g--;
			return f(-1, -1), o.reverse(), new Ot(o, !1);
		}
	}, No = class {
		compute(e, t, n = si.instance) {
			if (e.length === 0 || t.length === 0) return Ot.trivial(e, t);
			const r = e, i = t;
			function s(d, p) {
				for (; d < r.length && p < i.length && r.getElement(d) === i.getElement(p);) d++, p++;
				return d;
			}
			let a = 0;
			const o = new C0();
			o.set(0, s(0, 0));
			const l = new P0();
			l.set(0, o.get(0) === 0 ? null : new So(null, 0, 0, o.get(0)));
			let u = 0;
			e: for (;;) {
				if (a++, !n.isValid()) return Ot.trivialTimedOut(r, i);
				const d = -Math.min(a, i.length + a % 2), p = Math.min(a, r.length + a % 2);
				for (u = d; u <= p; u += 2) {
					const v = u === p ? -1 : o.get(u + 1), w = u === d ? -1 : o.get(u - 1) + 1, L = Math.min(Math.max(v, w), r.length), b = L - u;
					if (L > r.length || b > i.length) continue;
					const S = s(L, b);
					o.set(u, S);
					const y = L === v ? l.get(u + 1) : l.get(u - 1);
					if (l.set(u, S !== L ? new So(y, L, b, S - L) : y), o.get(u) === r.length && o.get(u) - u === i.length) break e;
				}
			}
			let f = l.get(u);
			const h = [];
			let g = r.length, m = i.length;
			for (;;) {
				const d = f ? f.x + f.length : 0, p = f ? f.y + f.length : 0;
				if ((d !== g || p !== m) && h.push(new Ne(new H(d, g), new H(p, m))), !f) break;
				g = f.x, m = f.y, f = f.prev;
			}
			return h.reverse(), new Ot(h, !1);
		}
	}, So = class {
		prev;
		x;
		y;
		length;
		constructor(e, t, n, r) {
			this.prev = e, this.x = t, this.y = n, this.length = r;
		}
	}, C0 = class {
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
	}, P0 = class {
		positiveArr = [];
		negativeArr = [];
		get(e) {
			return e < 0 ? (e = -e - 1, this.negativeArr[e]) : this.positiveArr[e];
		}
		set(e, t) {
			e < 0 ? (e = -e - 1, this.negativeArr[e] = t) : this.positiveArr[e] = t;
		}
	};
	function _o(e, t, n) {
		let r = n;
		return r = xo(e, t, r), r = xo(e, t, r), r = I0(e, t, r), r;
	}
	function xo(e, t, n) {
		if (n.length === 0) return n;
		const r = [];
		r.push(n[0]);
		for (let s = 1; s < n.length; s++) {
			const a = r[r.length - 1];
			let o = n[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = o.seq1Range.start - a.seq1Range.endExclusive;
				let u = 1;
				for (; u <= l && !(e.getElement(o.seq1Range.start - u) !== e.getElement(o.seq1Range.endExclusive - u) || t.getElement(o.seq2Range.start - u) !== t.getElement(o.seq2Range.endExclusive - u)); u++);
				if (u--, u === l) {
					r[r.length - 1] = new Ne(new H(a.seq1Range.start, o.seq1Range.endExclusive - l), new H(a.seq2Range.start, o.seq2Range.endExclusive - l));
					continue;
				}
				o = o.delta(-u);
			}
			r.push(o);
		}
		const i = [];
		for (let s = 0; s < r.length - 1; s++) {
			const a = r[s + 1];
			let o = r[s];
			if (o.seq1Range.isEmpty || o.seq2Range.isEmpty) {
				const l = a.seq1Range.start - o.seq1Range.endExclusive;
				let u = 0;
				for (; u < l && !(!e.isStronglyEqual(o.seq1Range.start + u, o.seq1Range.endExclusive + u) || !t.isStronglyEqual(o.seq2Range.start + u, o.seq2Range.endExclusive + u)); u++);
				if (u === l) {
					r[s + 1] = new Ne(new H(o.seq1Range.start + l, a.seq1Range.endExclusive), new H(o.seq2Range.start + l, a.seq2Range.endExclusive));
					continue;
				}
				u > 0 && (o = o.delta(u));
			}
			i.push(o);
		}
		return r.length > 0 && i.push(r[r.length - 1]), i;
	}
	function I0(e, t, n) {
		if (!e.getBoundaryScore || !t.getBoundaryScore) return n;
		for (let r = 0; r < n.length; r++) {
			const i = r > 0 ? n[r - 1] : void 0, s = n[r], a = r + 1 < n.length ? n[r + 1] : void 0, o = new H(i ? i.seq1Range.endExclusive + 1 : 0, a ? a.seq1Range.start - 1 : e.length), l = new H(i ? i.seq2Range.endExclusive + 1 : 0, a ? a.seq2Range.start - 1 : t.length);
			s.seq1Range.isEmpty ? n[r] = Ao(s, e, t, o, l) : s.seq2Range.isEmpty && (n[r] = Ao(s.swap(), t, e, l, o).swap());
		}
		return n;
	}
	function Ao(e, t, n, r, i) {
		let a = 1;
		for (; e.seq1Range.start - a >= r.start && e.seq2Range.start - a >= i.start && n.isStronglyEqual(e.seq2Range.start - a, e.seq2Range.endExclusive - a) && a < 100;) a++;
		a--;
		let o = 0;
		for (; e.seq1Range.start + o < r.endExclusive && e.seq2Range.endExclusive + o < i.endExclusive && n.isStronglyEqual(e.seq2Range.start + o, e.seq2Range.endExclusive + o) && o < 100;) o++;
		if (a === 0 && o === 0) return e;
		let l = 0, u = -1;
		for (let f = -a; f <= o; f++) {
			const h = e.seq2Range.start + f, g = e.seq2Range.endExclusive + f, m = e.seq1Range.start + f, d = t.getBoundaryScore(m) + n.getBoundaryScore(h) + n.getBoundaryScore(g);
			d > u && (u = d, l = f);
		}
		return e.delta(l);
	}
	function D0(e, t, n) {
		const r = [];
		for (const i of n) {
			const s = r[r.length - 1];
			if (!s) {
				r.push(i);
				continue;
			}
			i.seq1Range.start - s.seq1Range.endExclusive <= 2 || i.seq2Range.start - s.seq2Range.endExclusive <= 2 ? r[r.length - 1] = new Ne(s.seq1Range.join(i.seq1Range), s.seq2Range.join(i.seq2Range)) : r.push(i);
		}
		return r;
	}
	function Ro(e, t, n, r, i = !1) {
		const s = Ne.invert(n, e.length), a = [];
		let o = new ht(0, 0);
		function l(u, f) {
			if (u.offset1 < o.offset1 || u.offset2 < o.offset2) return;
			const h = r(e, u.offset1), g = r(t, u.offset2);
			if (!h || !g) return;
			let m = new Ne(h, g);
			const d = m.intersect(f);
			let p = d.seq1Range.length, v = d.seq2Range.length;
			for (; s.length > 0;) {
				const w = s[0];
				if (!(w.seq1Range.intersects(m.seq1Range) || w.seq2Range.intersects(m.seq2Range))) break;
				const S = new Ne(r(e, w.seq1Range.start), r(t, w.seq2Range.start)), y = S.intersect(w);
				if (p += y.seq1Range.length, v += y.seq2Range.length, m = m.join(S), m.seq1Range.endExclusive >= w.seq1Range.endExclusive) s.shift();
				else break;
			}
			(i && p + v < m.seq1Range.length + m.seq2Range.length || p + v < (m.seq1Range.length + m.seq2Range.length) * 2 / 3) && a.push(m), o = m.getEndExclusives();
		}
		for (; s.length > 0;) {
			const u = s.shift();
			u.seq1Range.isEmpty || (l(u.getStarts(), u), l(u.getEndExclusives().delta(-1), u));
		}
		return F0(n, a);
	}
	function F0(e, t) {
		const n = [];
		for (; e.length > 0 || t.length > 0;) {
			const r = e[0], i = t[0];
			let s;
			r && (!i || r.seq1Range.start < i.seq1Range.start) ? s = e.shift() : s = t.shift(), n.length > 0 && n[n.length - 1].seq1Range.endExclusive >= s.seq1Range.start ? n[n.length - 1] = n[n.length - 1].join(s) : n.push(s);
		}
		return n;
	}
	function V0(e, t, n) {
		let r = n;
		if (r.length === 0) return r;
		let i = 0, s;
		do {
			s = !1;
			const o = [r[0]];
			for (let l = 1; l < r.length; l++) {
				let h = function(g, m) {
					const d = new H(f.seq1Range.endExclusive, u.seq1Range.start);
					return e.getText(d).replace(/\s/g, "").length <= 4 && (g.seq1Range.length + g.seq2Range.length > 5 || m.seq1Range.length + m.seq2Range.length > 5);
				};
				const u = r[l], f = o[o.length - 1];
				h(f, u) ? (s = !0, o[o.length - 1] = o[o.length - 1].join(u)) : o.push(u);
			}
			r = o;
		} while (i++ < 10 && s);
		return r;
	}
	function $0(e, t, n) {
		let r = n;
		if (r.length === 0) return r;
		let i = 0, s;
		do {
			s = !1;
			const l = [r[0]];
			for (let u = 1; u < r.length; u++) {
				let g = function(m, d) {
					const p = new H(h.seq1Range.endExclusive, f.seq1Range.start);
					if (e.countLinesIn(p) > 5 || p.length > 500) return !1;
					const v = e.getText(p).trim();
					if (v.length > 20 || v.split(/\r\n|\r|\n/).length > 1) return !1;
					const w = e.countLinesIn(m.seq1Range), L = m.seq1Range.length, b = t.countLinesIn(m.seq2Range), S = m.seq2Range.length, y = e.countLinesIn(d.seq1Range), _ = d.seq1Range.length, N = t.countLinesIn(d.seq2Range), A = d.seq2Range.length, P = 130;
					function V(k) {
						return Math.min(k, P);
					}
					return Math.pow(Math.pow(V(w * 40 + L), 1.5) + Math.pow(V(b * 40 + S), 1.5), 1.5) + Math.pow(Math.pow(V(y * 40 + _), 1.5) + Math.pow(V(N * 40 + A), 1.5), 1.5) > (P ** 1.5) ** 1.5 * 1.3;
				};
				const f = r[u], h = l[l.length - 1];
				g(h, f) ? (s = !0, l[l.length - 1] = l[l.length - 1].join(f)) : l.push(f);
			}
			r = l;
		} while (i++ < 10 && s);
		const a = [];
		return O0(r, (l, u, f) => {
			let h = u;
			function g(L) {
				return L.length > 0 && L.trim().length <= 3 && u.seq1Range.length + u.seq2Range.length > 100;
			}
			const m = e.extendToFullLines(u.seq1Range), d = e.getText(new H(m.start, u.seq1Range.start));
			g(d) && (h = h.deltaStart(-d.length));
			const p = e.getText(new H(u.seq1Range.endExclusive, m.endExclusive));
			g(p) && (h = h.deltaEnd(p.length));
			const v = Ne.fromOffsetPairs(l ? l.getEndExclusives() : ht.zero, f ? f.getStarts() : ht.max), w = h.intersect(v);
			a.length > 0 && w.getStarts().equals(a[a.length - 1].getEndExclusives()) ? a[a.length - 1] = a[a.length - 1].join(w) : a.push(w);
		}), a;
	}
	function O0(e, t) {
		for (let n = 0; n < e.length; n++) t(e[n - 1], e[n], e[n + 1]);
	}
	const Eo = {
		Space: 32,
		Tab: 9
	};
	var ko = class {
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
			return 1e3 - ((e === 0 ? 0 : To(this.lines[e - 1])) + (e === this.lines.length ? 0 : To(this.lines[e])));
		}
		getText(e) {
			return this.lines.slice(e.start, e.endExclusive).join(`
`);
		}
		isStronglyEqual(e, t) {
			return this.lines[e] === this.lines[t];
		}
	};
	function To(e) {
		let t = 0;
		for (; t < e.length && (e.charCodeAt(t) === Eo.Space || e.charCodeAt(t) === Eo.Tab);) t++;
		return t;
	}
	function Xn(e, t) {
		let n = 0, r = e.length - 1;
		for (; n <= r;) {
			const i = Math.floor((n + r) / 2);
			t(e[i]) ? n = i + 1 : r = i - 1;
		}
		return r;
	}
	function et(e, t) {
		const n = Xn(e, t);
		return n >= 0 ? e[n] : void 0;
	}
	function oi(e, t) {
		let n = 0, r = e.length - 1;
		for (; n <= r;) {
			const i = Math.floor((n + r) / 2);
			t(e[i]) ? r = i - 1 : n = i + 1;
		}
		return n;
	}
	function q0(e, t) {
		const n = oi(e, t);
		return n < e.length ? e[n] : void 0;
	}
	const se = {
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
	function B0(e) {
		return e === se.Space || e === se.Tab;
	}
	var Je = class ql {
		startLineNumber;
		startColumn;
		endLineNumber;
		endColumn;
		constructor(t, n, r, i) {
			this.startLineNumber = t, this.startColumn = n, this.endLineNumber = r, this.endColumn = i;
		}
		static fromPositions(t, n) {
			return new ql(t.lineNumber, t.column, n.lineNumber, n.column);
		}
	}, ft = class {
		lineNumber;
		column;
		constructor(e, t) {
			this.lineNumber = e, this.column = t;
		}
		isBefore(e) {
			return this.lineNumber < e.lineNumber ? !0 : e.lineNumber < this.lineNumber ? !1 : this.column < e.column;
		}
	}, Mo = class {
		lines;
		elements = [];
		firstElementOffsetByLineIdx = [];
		lineStartOffsets = [];
		_range;
		constructor(e, t) {
			this.lines = e, this._range = t, this.firstElementOffsetByLineIdx.push(0);
			for (let n = this._range.startLineNumber; n <= this._range.endLineNumber; n++) {
				let r = e[n - 1], i = 0;
				n === this._range.startLineNumber && this._range.startColumn > 1 && (i = this._range.startColumn - 1, r = r.substring(i)), this.lineStartOffsets.push(i);
				const s = n === this._range.endLineNumber ? Math.min(this._range.endColumn - 1 - i, r.length) : r.length;
				for (let a = 0; a < s; a++) this.elements.push(r.charCodeAt(a));
				n < this._range.endLineNumber && (this.elements.push(10), this.firstElementOffsetByLineIdx.push(this.elements.length));
			}
		}
		toString() {
			return `Slice: "${this.text}"`;
		}
		get text() {
			return this.getText(new H(0, this.length));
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
			const t = Io(e > 0 ? this.elements[e - 1] : -1), n = Io(e < this.elements.length ? this.elements[e] : -1);
			if (t === 7 && n === 8) return 0;
			if (t === 8) return 150;
			let r = 0;
			return t !== n && (r += 10, t === 0 && n === 1 && (r += 1)), r += Po(t), r += Po(n), r;
		}
		translateOffset(e) {
			const t = Xn(this.firstElementOffsetByLineIdx, (r) => r <= e), n = e - this.firstElementOffsetByLineIdx[t];
			return new ft(this._range.startLineNumber + t, 1 + this.lineStartOffsets[t] + n);
		}
		translateRange(e) {
			return Je.fromPositions(this.translateOffset(e.start), this.translateOffset(e.endExclusive));
		}
		findWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !qt(this.elements[e])) return;
			let t = e;
			for (; t > 0 && qt(this.elements[t - 1]);) t--;
			let n = e;
			for (; n < this.elements.length && qt(this.elements[n]);) n++;
			return new H(t, n);
		}
		findSubWordContaining(e) {
			if (e < 0 || e >= this.elements.length || !qt(this.elements[e])) return;
			let t = e;
			for (; t > 0 && qt(this.elements[t - 1]) && !Co(this.elements[t]);) t--;
			let n = e;
			for (; n < this.elements.length && qt(this.elements[n]) && !Co(this.elements[n]);) n++;
			return new H(t, n);
		}
		countLinesIn(e) {
			return this.translateOffset(e.endExclusive).lineNumber - this.translateOffset(e.start).lineNumber;
		}
		isStronglyEqual(e, t) {
			return this.elements[e] === this.elements[t];
		}
		extendToFullLines(e) {
			return new H(et(this.firstElementOffsetByLineIdx, (r) => r <= e.start) ?? 0, q0(this.firstElementOffsetByLineIdx, (r) => e.endExclusive <= r) ?? this.elements.length);
		}
	};
	function qt(e) {
		return e >= se.a && e <= se.z || e >= se.A && e <= se.Z || e >= se.Digit0 && e <= se.Digit9;
	}
	function Co(e) {
		return e >= se.A && e <= se.Z;
	}
	const U0 = {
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
	function Po(e) {
		return U0[e];
	}
	function Io(e) {
		return e === se.LineFeed ? 8 : e === se.CarriageReturn ? 7 : B0(e) ? 6 : e >= se.a && e <= se.z ? 0 : e >= se.A && e <= se.Z ? 1 : e >= se.Digit0 && e <= se.Digit9 ? 2 : e === -1 ? 3 : e === se.Comma || e === se.Semicolon ? 5 : 4;
	}
	var ae = class br {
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
			return new br(Math.min(this.startLineNumber, t.startLineNumber), Math.max(this.endLineNumberExclusive, t.endLineNumberExclusive));
		}
		contains(t) {
			return this.startLineNumber <= t && t < this.endLineNumberExclusive;
		}
		delta(t) {
			return new br(this.startLineNumber + t, this.endLineNumberExclusive + t);
		}
		intersect(t) {
			const n = Math.max(this.startLineNumber, t.startLineNumber), r = Math.min(this.endLineNumberExclusive, t.endLineNumberExclusive);
			if (n <= r) return new br(n, r);
		}
		intersectsOrTouches(t) {
			return this.startLineNumber <= t.endLineNumberExclusive && t.startLineNumber <= this.endLineNumberExclusive;
		}
		toOffsetRange() {
			return new H(this.startLineNumber - 1, this.endLineNumberExclusive - 1);
		}
		toString() {
			return `[${this.startLineNumber}, ${this.endLineNumberExclusive})`;
		}
	}, gn = class {
		originalRange;
		modifiedRange;
		constructor(e, t) {
			this.originalRange = e, this.modifiedRange = t;
		}
		toString() {
			return `${Do(this.originalRange)} <-> ${Do(this.modifiedRange)}`;
		}
		static assertSorted(e) {
			for (let t = 1; t < e.length; t++) {
				const n = e[t - 1], r = e[t];
				if (!(n.originalRange.endLineNumber <= r.originalRange.startLineNumber || n.originalRange.endLineNumber === r.originalRange.startLineNumber && n.originalRange.endColumn <= r.originalRange.startColumn)) throw new Error("RangeMappings must be sorted");
			}
		}
	};
	function Do(e) {
		return `(${e.startLineNumber}:${e.startColumn})-(${e.endLineNumber}:${e.endColumn})`;
	}
	var Bt = class Bl {
		original;
		modified;
		constructor(t, n) {
			this.original = t, this.modified = n;
		}
		toString() {
			return `${this.original} <-> ${this.modified}`;
		}
		join(t) {
			return new Bl(this.original.join(t.original), this.modified.join(t.modified));
		}
		toRangeMapping2(t, n) {
			const r = (s, a) => s >= 1 && s <= a.length, i = (s, a, o) => {
				if (s < 1) return new ft(1, 1);
				if (s > o.length) return new ft(o.length, o[o.length - 1].length + 1);
				const l = o[s - 1];
				return a > l.length + 1 ? new ft(s, l.length + 1) : new ft(s, a);
			};
			if (r(this.original.endLineNumberExclusive, t) && r(this.modified.endLineNumberExclusive, n)) return new gn(new Je(this.original.startLineNumber, 1, this.original.endLineNumberExclusive, 1), new Je(this.modified.startLineNumber, 1, this.modified.endLineNumberExclusive, 1));
			if (!this.original.isEmpty && !this.modified.isEmpty) return new gn(Je.fromPositions(new ft(this.original.startLineNumber, 1), i(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, t)), Je.fromPositions(new ft(this.modified.startLineNumber, 1), i(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, n)));
			if (this.original.startLineNumber > 1 && this.modified.startLineNumber > 1) return new gn(Je.fromPositions(i(this.original.startLineNumber - 1, Number.MAX_SAFE_INTEGER, t), i(this.original.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, t)), Je.fromPositions(i(this.modified.startLineNumber - 1, Number.MAX_SAFE_INTEGER, n), i(this.modified.endLineNumberExclusive - 1, Number.MAX_SAFE_INTEGER, n)));
			throw new Error("Invalid diff: cannot convert to range mapping");
		}
	}, li = class extends Bt {
		innerChanges;
		constructor(e, t, n) {
			super(e, t), this.innerChanges = n;
		}
	}, ui = class {
		changes;
		moves;
		hitTimeout;
		constructor(e, t, n) {
			this.changes = e, this.moves = t, this.hitTimeout = n;
		}
	}, j0 = class {
		lineRangeMapping;
		changes;
		constructor(e, t) {
			this.lineRangeMapping = e, this.changes = t;
		}
	};
	function Fo(e, t, n, r = !1) {
		const i = [];
		for (const s of z0(e.map((a) => W0(a, t, n)), (a, o) => a.original.intersectsOrTouches(o.original) || a.modified.intersectsOrTouches(o.modified))) {
			const a = s[0], o = s[s.length - 1];
			i.push(new li(a.original.join(o.original), a.modified.join(o.modified), s.map((l) => l.innerChanges[0])));
		}
		if (!r) for (let s = 1; s < i.length; s++) {
			const a = i[s - 1], o = i[s];
			if (a.original.endLineNumberExclusive > o.original.startLineNumber || a.modified.endLineNumberExclusive > o.modified.startLineNumber) break;
		}
		return i;
	}
	function W0(e, t, n) {
		let r = 0, i = 0;
		e.modifiedRange.endColumn === 1 && e.originalRange.endColumn === 1 && e.originalRange.startLineNumber + r <= e.originalRange.endLineNumber && e.modifiedRange.startLineNumber + r <= e.modifiedRange.endLineNumber && (i = -1), e.modifiedRange.startColumn - 1 >= (n[e.modifiedRange.startLineNumber - 1]?.length ?? 0) && e.originalRange.startColumn - 1 >= (t[e.originalRange.startLineNumber - 1]?.length ?? 0) && e.originalRange.startLineNumber <= e.originalRange.endLineNumber + i && e.modifiedRange.startLineNumber <= e.modifiedRange.endLineNumber + i && (r = 1);
		return new li(new ae(e.originalRange.startLineNumber + r, e.originalRange.endLineNumber + 1 + i), new ae(e.modifiedRange.startLineNumber + r, e.modifiedRange.endLineNumber + 1 + i), [e]);
	}
	function* z0(e, t) {
		let n, r;
		for (const i of e) r !== void 0 && t(r, i) ? n.push(i) : (n && (yield n), n = [i]), r = i;
		n && (yield n);
	}
	var Vo = class {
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
	}, $o = class Mn {
		_normalizedRanges;
		constructor(t = []) {
			this._normalizedRanges = t;
		}
		get ranges() {
			return this._normalizedRanges;
		}
		addRange(t) {
			if (t.length === 0) return;
			const n = oi(this._normalizedRanges, (i) => i.endLineNumberExclusive >= t.startLineNumber), r = Xn(this._normalizedRanges, (i) => i.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === r) this._normalizedRanges.splice(n, 0, t);
			else if (n === r - 1) this._normalizedRanges[n] = this._normalizedRanges[n].join(t);
			else {
				const i = this._normalizedRanges[n].join(this._normalizedRanges[r - 1]).join(t);
				this._normalizedRanges.splice(n, r - n, i);
			}
		}
		contains(t) {
			const n = et(this._normalizedRanges, (r) => r.startLineNumber <= t);
			return !!n && n.endLineNumberExclusive > t;
		}
		subtractFrom(t) {
			const n = oi(this._normalizedRanges, (a) => a.endLineNumberExclusive >= t.startLineNumber), r = Xn(this._normalizedRanges, (a) => a.startLineNumber <= t.endLineNumberExclusive) + 1;
			if (n === r) return new Mn([t]);
			const i = [];
			let s = t.startLineNumber;
			for (let a = n; a < r; a++) {
				const o = this._normalizedRanges[a];
				o.startLineNumber > s && i.push(new ae(s, o.startLineNumber)), s = o.endLineNumberExclusive;
			}
			return s < t.endLineNumberExclusive && i.push(new ae(s, t.endLineNumberExclusive)), new Mn(i);
		}
		getIntersection(t) {
			const n = [];
			let r = 0, i = 0;
			for (; r < this._normalizedRanges.length && i < t._normalizedRanges.length;) {
				const s = this._normalizedRanges[r], a = t._normalizedRanges[i], o = s.intersect(a);
				o && !o.isEmpty && n.push(o), s.endLineNumberExclusive < a.endLineNumberExclusive ? r++ : i++;
			}
			return new Mn(n);
		}
		getWithDelta(t) {
			return new Mn(this._normalizedRanges.map((n) => n.delta(t)));
		}
		toString() {
			return this._normalizedRanges.map((t) => t.toString()).join(", ");
		}
	};
	function H0(e, t, n, r, i, s) {
		let { moves: a, excludedChanges: o } = G0(e, t, n, s);
		if (!s.isValid()) return [];
		const l = J0(e.filter((u) => !o.has(u)), r, i, t, n, s);
		return a.push(...l), a = X0(a), a = a.filter((u) => {
			const f = t.slice(u.original.startLineNumber - 1, u.original.endLineNumberExclusive - 1).map((h) => h.trim());
			return f.join(`
`).length >= 15 && f.filter((h) => h.length >= 2).length >= 2;
		}), a = Q0(e, a), a;
	}
	function G0(e, t, n, r) {
		const i = [], s = e.filter((l) => l.modified.isEmpty && l.original.length >= 3).map((l) => new Uo(l.original, t, l)), a = new Set(e.filter((l) => l.original.isEmpty && l.modified.length >= 3).map((l) => new Uo(l.modified, n, l))), o = /* @__PURE__ */ new Set();
		for (const l of s) {
			let u = -1, f;
			for (const h of a) {
				const g = l.computeSimilarity(h);
				g > u && (u = g, f = h);
			}
			if (u > .9 && f && (a.delete(f), i.push(new Bt(l.range, f.range)), o.add(l.source), o.add(f.source)), !r.isValid()) return {
				moves: i,
				excludedChanges: o
			};
		}
		return {
			moves: i,
			excludedChanges: o
		};
	}
	function J0(e, t, n, r, i, s) {
		const a = [], o = /* @__PURE__ */ new Map();
		for (const h of e) for (let g = h.original.startLineNumber; g < h.original.endLineNumberExclusive - 2; g++) {
			const m = `${t[g - 1]}:${t[g + 1 - 1]}:${t[g + 2 - 1]}`;
			let d = o.get(m);
			d || (d = [], o.set(m, d)), d.push(new ae(g, g + 3));
		}
		const l = [];
		e.sort((h, g) => h.modified.startLineNumber - g.modified.startLineNumber);
		for (const h of e) {
			let g = [];
			for (let m = h.modified.startLineNumber; m < h.modified.endLineNumberExclusive - 2; m++) {
				const d = `${n[m - 1]}:${n[m + 1 - 1]}:${n[m + 2 - 1]}`, p = new ae(m, m + 3), v = [];
				for (const w of o.get(d) ?? []) {
					const L = g.find((S) => S.originalLineRange.endLineNumberExclusive + 1 === w.endLineNumberExclusive && S.modifiedLineRange.endLineNumberExclusive + 1 === p.endLineNumberExclusive);
					if (L) {
						L.originalLineRange = new ae(L.originalLineRange.startLineNumber, w.endLineNumberExclusive), L.modifiedLineRange = new ae(L.modifiedLineRange.startLineNumber, p.endLineNumberExclusive), v.push(L);
						continue;
					}
					const b = {
						modifiedLineRange: p,
						originalLineRange: w
					};
					l.push(b), v.push(b);
				}
				g = v;
			}
			if (!s.isValid()) return [];
		}
		l.sort((h, g) => g.modifiedLineRange.length - h.modifiedLineRange.length);
		const u = new $o(), f = new $o();
		for (const h of l) {
			const g = h.modifiedLineRange.startLineNumber - h.originalLineRange.startLineNumber, m = u.subtractFrom(h.modifiedLineRange), d = f.subtractFrom(h.originalLineRange).getWithDelta(g), p = m.getIntersection(d);
			for (const v of p.ranges) {
				if (v.length < 3) continue;
				const w = v, L = v.delta(-g);
				a.push(new Bt(L, w)), u.addRange(w), f.addRange(L);
			}
		}
		a.sort((h, g) => h.original.startLineNumber - g.original.startLineNumber);
		for (let h = 0; h < a.length; h++) {
			const g = a[h], m = et(e, (y) => y.original.startLineNumber <= g.original.startLineNumber), d = et(e, (y) => y.modified.startLineNumber <= g.modified.startLineNumber), p = Math.max(g.original.startLineNumber - m.original.startLineNumber, g.modified.startLineNumber - d.modified.startLineNumber), v = et(e, (y) => y.original.startLineNumber < g.original.endLineNumberExclusive), w = et(e, (y) => y.modified.startLineNumber < g.modified.endLineNumberExclusive), L = Math.max(v.original.endLineNumberExclusive - g.original.endLineNumberExclusive, w.modified.endLineNumberExclusive - g.modified.endLineNumberExclusive);
			let b = 0;
			for (; b < p; b++) {
				const y = g.original.startLineNumber - b - 1, _ = g.modified.startLineNumber - b - 1;
				if (y < 1 || _ < 1 || u.contains(_) || f.contains(y) || !Oo(r[y - 1], i[_ - 1], s)) break;
			}
			b > 0 && (f.addRange(new ae(g.original.startLineNumber - b, g.original.startLineNumber)), u.addRange(new ae(g.modified.startLineNumber - b, g.modified.startLineNumber)));
			let S = 0;
			for (; S < L; S++) {
				const y = g.original.endLineNumberExclusive + S, _ = g.modified.endLineNumberExclusive + S;
				if (y > r.length || _ > i.length || u.contains(_) || f.contains(y) || !Oo(r[y - 1], i[_ - 1], s)) break;
			}
			S > 0 && (f.addRange(new ae(g.original.endLineNumberExclusive, g.original.endLineNumberExclusive + S)), u.addRange(new ae(g.modified.endLineNumberExclusive, g.modified.endLineNumberExclusive + S))), (b > 0 || S > 0) && (a[h] = new Bt(new ae(g.original.startLineNumber - b, g.original.endLineNumberExclusive + S), new ae(g.modified.startLineNumber - b, g.modified.endLineNumberExclusive + S)));
		}
		return a;
	}
	function Oo(e, t, n) {
		if (e.trim() === t.trim()) return !0;
		if (e.length > 300 && t.length > 300) return !1;
		const r = new No().compute(new qo(e), new qo(t), n);
		let i = 0;
		const s = Ne.invert(r.diffs, e.length);
		for (const l of s) for (let u = l.seq1Range.start; u < l.seq1Range.endExclusive; u++) Bo(e.charCodeAt(u)) || i++;
		function a(l) {
			let u = 0;
			for (let f = 0; f < e.length; f++) Bo(l.charCodeAt(f)) || u++;
			return u;
		}
		const o = a(e.length > t.length ? e : t);
		return i / o > .6 && o > 10;
	}
	var qo = class {
		_text;
		constructor(e) {
			const t = e.trimStart(), n = e.length - t.length, r = t.trimEnd();
			this._text = r.substring(0, Math.max(0, Math.min(e.length - 1 - n, r.length)));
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
	function X0(e) {
		if (e.length === 0) return e;
		e.sort((n, r) => n.original.startLineNumber - r.original.startLineNumber);
		const t = [e[0]];
		for (let n = 1; n < e.length; n++) {
			const r = t[t.length - 1], i = e[n], s = i.original.startLineNumber - r.original.endLineNumberExclusive, a = i.modified.startLineNumber - r.modified.endLineNumberExclusive;
			if (s >= 0 && a >= 0 && s + a <= 2) {
				t[t.length - 1] = r.join(i);
				continue;
			}
			t.push(i);
		}
		return t;
	}
	function Q0(e, t) {
		return t.filter((n) => (et(e, (r) => r.original.startLineNumber < n.original.endLineNumberExclusive) || new Bt(new ae(1, 1), new ae(1, 1))) !== et(e, (r) => r.modified.startLineNumber < n.modified.endLineNumberExclusive));
	}
	function Bo(e) {
		return e === 32 || e === 9;
	}
	var Uo = class Ji {
		range;
		source;
		static _chrKeys = /* @__PURE__ */ new Map();
		static _getKey(t) {
			let n = this._chrKeys.get(t);
			return n === void 0 && (n = this._chrKeys.size, this._chrKeys.set(t, n)), n;
		}
		_totalCount;
		_histogram = [];
		constructor(t, n, r) {
			this.range = t, this.source = r;
			let i = 0;
			for (let s = t.startLineNumber - 1; s < t.endLineNumberExclusive - 1; s++) {
				const a = n[s];
				for (let l = 0; l < a.length; l++) {
					i++;
					const u = Ji._getKey(a[l]);
					this._histogram[u] = (this._histogram[u] || 0) + 1;
				}
				i++;
				const o = Ji._getKey(`
`);
				this._histogram[o] = (this._histogram[o] || 0) + 1;
			}
			this._totalCount = i;
		}
		computeSimilarity(t) {
			let n = 0;
			const r = Math.max(this._histogram.length, t._histogram.length);
			for (let i = 0; i < r; i++) n += Math.abs((this._histogram[i] ?? 0) - (t._histogram[i] ?? 0));
			return 1 - n / (this._totalCount + t._totalCount);
		}
	}, Z0 = class {
		_dynamicProgrammingDiffing = new M0();
		_myersDiffingAlgorithm = new No();
		computeDiff(e, t, n) {
			if (e.length <= 1 && K0(e, t)) return new ui([], [], !1);
			if (e.length === 1 && e[0].length === 0 || t.length === 1 && t[0].length === 0) return new ui([new li(new ae(1, e.length + 1), new ae(1, t.length + 1), [new gn(new Je(1, 1, e.length, e[e.length - 1].length + 1), new Je(1, 1, t.length, t[t.length - 1].length + 1))])], [], !1);
			const r = n.maxComputationTimeMs === 0 ? si.instance : new k0(n.maxComputationTimeMs), i = /* @__PURE__ */ new Map();
			function s(y) {
				let _ = i.get(y);
				return _ === void 0 && (_ = i.size, i.set(y, _)), _;
			}
			const a = e.map((y) => s(y.trim())), o = t.map((y) => s(y.trim())), l = new ko(a, e), u = new ko(o, t), f = l.length + u.length < 1700 ? this._dynamicProgrammingDiffing.compute(l, u, r, (y, _) => e[y] === t[_] ? t[_].length === 0 ? .1 : 1 + Math.log(1 + t[_].length) : .99) : this._myersDiffingAlgorithm.compute(l, u, r);
			let h = f.diffs, g = f.hitTimeout;
			h = _o(l, u, h), h = V0(l, u, h);
			const m = [], d = (y) => {
				for (let _ = 0; _ < y; _++) {
					const N = p + _, A = v + _;
					if (e[N] !== t[A]) {
						const P = this._refineDiff(e, t, new Ne(new H(N, N + 1), new H(A, A + 1)), r, n);
						for (const V of P.mappings) m.push(V);
						P.hitTimeout && (g = !0);
					}
				}
			};
			let p = 0, v = 0;
			for (const y of h) {
				d(y.seq1Range.start - p), p = y.seq1Range.endExclusive, v = y.seq2Range.endExclusive;
				const _ = this._refineDiff(e, t, y, r, n);
				_.hitTimeout && (g = !0);
				for (const N of _.mappings) m.push(N);
			}
			d(e.length - p);
			const w = new Vo(e), L = new Vo(t), b = Fo(m, w.lines, L.lines);
			return new ui(b, n.computeMoves ? this._computeMoves(b, e, t, a, o, r, n) : [], g);
		}
		_computeMoves(e, t, n, r, i, s, a) {
			return H0(e, t, n, r, i, s).map((o) => {
				return new j0(o, Fo(this._refineDiff(t, n, new Ne(o.original.toOffsetRange(), o.modified.toOffsetRange()), s, a).mappings, t, n, !0));
			});
		}
		_refineDiff(e, t, n, r, i) {
			const s = Y0(n).toRangeMapping2(e, t), a = new Mo(e, s.originalRange), o = new Mo(t, s.modifiedRange), l = a.length + o.length < 500 ? this._dynamicProgrammingDiffing.compute(a, o, r) : this._myersDiffingAlgorithm.compute(a, o, r);
			let u = l.diffs;
			return u = _o(a, o, u), u = Ro(a, o, u, (f, h) => f.findWordContaining(h)), i.extendToSubwords && (u = Ro(a, o, u, (f, h) => f.findSubWordContaining(h), !0)), u = D0(a, o, u), u = $0(a, o, u), {
				mappings: u.map((f) => new gn(a.translateRange(f.seq1Range), o.translateRange(f.seq2Range))),
				hitTimeout: l.hitTimeout
			};
		}
	};
	function Y0(e) {
		return new Bt(new ae(e.seq1Range.start + 1, e.seq1Range.endExclusive + 1), new ae(e.seq2Range.start + 1, e.seq2Range.endExclusive + 1));
	}
	function K0(e, t) {
		if (e.length !== t.length) return !1;
		for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
		return !0;
	}
	var eh = class {
		original;
		modified;
		constructor(e, t) {
			this.original = e, this.modified = t;
		}
		toString() {
			return `${this.original} <-> ${this.modified}`;
		}
	}, Oe = class {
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
	}, dn = class tn {
		replacements;
		static empty = new tn([]);
		static single(t) {
			return new tn([t]);
		}
		static of(t) {
			for (let n = 1; n < t.length; n++) {
				const r = t[n - 1], i = t[n];
				if (r.range.endExclusive > i.range.start) throw new Error(`StringEdit.of: replacements must be sorted and non-overlapping (${r.range} vs ${i.range})`);
			}
			return new tn(t);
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
			let r = 0;
			for (const i of this.replacements) n.push(t.substring(r, i.range.start)), n.push(i.newText), r = i.range.endExclusive;
			return n.push(t.substring(r)), n.join("");
		}
		inverse(t) {
			const n = [];
			let r = 0;
			for (const i of this.replacements) {
				const s = i.range.start + r, a = s + i.newText.length, o = t.substring(i.range.start, i.range.endExclusive);
				n.push(new Oe(new H(s, a), o)), r += i.newText.length - i.range.length;
			}
			return new tn(n);
		}
		normalize() {
			const t = [];
			for (const n of this.replacements) {
				if (n.isEmpty) continue;
				const r = t[t.length - 1];
				r && r.range.endExclusive === n.range.start ? t[t.length - 1] = new Oe(new H(r.range.start, n.range.endExclusive), r.newText + n.newText) : t.push(n);
			}
			return new tn(t);
		}
		toString() {
			return `StringEdit[${this.replacements.map((t) => t.toString()).join(", ")}]`;
		}
	}, pn = class {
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
	}, th = class wt {
		replacements;
		static empty() {
			return new wt([]);
		}
		static single(t) {
			return new wt([t]);
		}
		static of(t) {
			for (let n = 1; n < t.length; n++) {
				const r = t[n - 1], i = t[n];
				if (r.range.endExclusive > i.range.start) throw new Error(`AnnotatedStringEdit.of: replacements must be sorted and non-overlapping (${r.range} vs ${i.range})`);
			}
			return new wt(t);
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
			let r = 0;
			for (const i of this.replacements) n.push(t.substring(r, i.range.start)), n.push(i.newText), r = i.range.endExclusive;
			return n.push(t.substring(r)), n.join("");
		}
		inverse(t, n) {
			const r = [];
			let i = 0;
			for (const s of this.replacements) {
				const a = s.range.start + i, o = a + s.newText.length, l = t.substring(s.range.start, s.range.endExclusive);
				r.push(new pn(new H(a, o), l, n(s.data))), i += s.newText.length - s.range.length;
			}
			return new wt(r);
		}
		normalize() {
			const t = [];
			for (const n of this.replacements) {
				if (n.isEmpty) continue;
				const r = t[t.length - 1];
				if (r && r.range.endExclusive === n.range.start) {
					const i = r.data.join(n.data);
					if (i !== void 0) {
						t[t.length - 1] = new pn(new H(r.range.start, n.range.endExclusive), r.newText + n.newText, i);
						continue;
					}
				}
				t.push(n);
			}
			return new wt(t);
		}
		mapData(t) {
			return new wt(this.replacements.map((n) => new pn(n.range, n.newText, t(n.data))));
		}
		stripData() {
			return dn.of(this.replacements.map((t) => new Oe(t.range, t.newText)));
		}
		toString() {
			return `AnnotatedStringEdit[${this.replacements.map((t) => t.toString()).join(", ")}]`;
		}
	}, jo = class Xi {
		isTrimWhitespaceChange;
		static change = new Xi(!1);
		static trimWhitespace = new Xi(!0);
		constructor(t) {
			this.isTrimWhitespaceChange = t;
		}
		join(t) {
			if (this.isTrimWhitespaceChange === t.isTrimWhitespaceChange) return this;
		}
		toString() {
			return this.isTrimWhitespaceChange ? "trimWhitespace" : "change";
		}
	}, nh = class {
		range;
		innerEdit;
		constructor(e, t) {
			this.range = e, this.innerEdit = t;
		}
		toString() {
			return `Move ${this.range}` + (this.innerEdit.isEmpty ? "" : ` (${this.innerEdit})`);
		}
	}, rh = class {
		edits;
		moves;
		hitTimeout;
		constructor(e, t, n) {
			this.edits = e, this.moves = t, this.hitTimeout = n;
		}
	};
	function ih(e, t, n, r, i) {
		const s = Ho(r), a = Ho(i), o = [];
		for (const f of e.changes) sh(f, t, n, r, i, s, a, o);
		return new rh(th.of(o), e.moves.map((f) => ah(f, t, n, r, i, s, a)), e.hitTimeout);
	}
	function sh(e, t, n, r, i, s, a, o) {
		if (e.innerChanges && e.innerChanges.length > 0) {
			for (const h of e.innerChanges) {
				const g = Qn(h.originalRange, t, r, s), m = Qn(h.modifiedRange, n, i, a), d = n.substring(m.start, m.endExclusive);
				o.push(new pn(g, d, Wo(t, g, n, m)));
			}
			return;
		}
		const l = Ut(e.original.startLineNumber, e.original.endLineNumberExclusive, t, s), u = Ut(e.modified.startLineNumber, e.modified.endLineNumberExclusive, n, a), f = n.substring(u.start, u.endExclusive);
		o.push(new pn(l, f, Wo(t, l, n, u)));
	}
	function Wo(e, t, n, r) {
		return zo(e, t) && zo(n, r) ? jo.trimWhitespace : jo.change;
	}
	const ci = /^[^\S\n]*$/;
	function zo(e, t) {
		if (!ci.test(e.substring(t.start, t.endExclusive))) return !1;
		const n = e.lastIndexOf(`
`, t.start - 1) + 1, r = e.indexOf(`
`, t.endExclusive), i = r === -1 ? e.length : r;
		return ci.test(e.substring(n, t.start)) || ci.test(e.substring(t.endExclusive, i));
	}
	function ah(e, t, n, r, i, s, a) {
		const o = Ut(e.lineRangeMapping.original.startLineNumber, e.lineRangeMapping.original.endLineNumberExclusive, t, s), l = Ut(e.lineRangeMapping.modified.startLineNumber, e.lineRangeMapping.modified.endLineNumberExclusive, n, a), u = [];
		for (const h of e.changes) if (h.innerChanges && h.innerChanges.length > 0) for (const g of h.innerChanges) {
			const m = Qn(g.originalRange, t, r, s), d = Qn(g.modifiedRange, n, i, a);
			u.push(new Oe(new H(m.start - o.start, m.endExclusive - o.start), n.substring(d.start, d.endExclusive)));
		}
		else {
			const g = Ut(h.original.startLineNumber, h.original.endLineNumberExclusive, t, s), m = Ut(h.modified.startLineNumber, h.modified.endLineNumberExclusive, n, a);
			u.push(new Oe(new H(g.start - o.start, g.endExclusive - o.start), n.substring(m.start, m.endExclusive)));
		}
		const f = oh(dn.of(u), t.substring(o.start, o.endExclusive), n.substring(l.start, l.endExclusive));
		return new nh(new eh(o, l), f);
	}
	function oh(e, t, n) {
		const r = e.apply(t);
		if (r === n) return e;
		const i = [...e.replacements], s = i[i.length - 1], a = s !== void 0 && s.range.endExclusive === t.length;
		r + `
` === n ? a ? i[i.length - 1] = new Oe(s.range, s.newText + `
`) : i.push(new Oe(H.ofStartAndLength(t.length, 0), `
`)) : r === n + `
` && (a && s.newText.endsWith(`
`) ? i[i.length - 1] = new Oe(s.range, s.newText.slice(0, -1)) : a || i.push(new Oe(new H(t.length - 1, t.length), "")));
		const o = dn.of(dn.of(i).normalize().replacements.filter((l) => t.substring(l.range.start, l.range.endExclusive) !== l.newText));
		return o.apply(t) === n ? o : dn.single(new Oe(H.ofLength(t.length), n));
	}
	function Ho(e) {
		const t = new Array(e.length + 1);
		t[0] = 0;
		for (let n = 0; n < e.length; n++) t[n + 1] = t[n] + e[n].length + 1;
		return t;
	}
	function Ut(e, t, n, r) {
		return new H(Zn(e, 1, n, r), Zn(t, 1, n, r));
	}
	function Qn(e, t, n, r) {
		return new H(Zn(e.startLineNumber, e.startColumn, t, r), Zn(e.endLineNumber, e.endColumn, t, r));
	}
	function Zn(e, t, n, r) {
		if (e <= 0) return 0;
		if (e > r.length) return n.length;
		const i = r[e - 1] + (t - 1);
		return Math.min(Math.max(i, 0), n.length);
	}
	function lh(e = {}) {
		return new uh(e.algorithm);
	}
	var uh = class {
		_algorithm;
		_impl = new Z0();
		constructor(e) {
			this._algorithm = e;
		}
		computeDiff(e, t, n) {
			const r = e.split(`
`), i = t.split(`
`), s = {
				maxComputationTimeMs: n?.maxComputationTimeMs ?? 0,
				computeMoves: n?.computeMoves ?? !1,
				extendToSubwords: n?.extendToSubwords ?? !1
			}, a = this._impl.computeDiff(r, i, s);
			return this._algorithm, ih(a, e, t, r, i);
		}
	};
	let hi;
	function ch() {
		return hi || (hi = Promise.resolve({ createDiffComputer: async () => lh() })), hi;
	}
	const Go = /* @__PURE__ */ new Map();
	function Jo(e) {
		let t = Go.get(e);
		return t || (t = ch().then((n) => hh(n, e)), Go.set(e, t)), t;
	}
	async function hh(e, t) {
		return new fh(await e.createDiffComputer({ useWasm: t }));
	}
	var fh = class {
		constructor(e) {
			this._computer = e;
		}
		computeDiff(e, t, n) {
			const r = new Wn(e.join(`
`)), i = new Wn(t.join(`
`)), s = this._computer.computeDiff(r.value, i.value, {
				maxComputationTimeMs: n.maxComputationTimeMs,
				computeMoves: n.computeMoves,
				extendToSubwords: n.extendToSubwords
			}), a = r.getTransformer(), o = i.getTransformer(), l = [];
			let u = 0;
			for (const g of s.edits.replacements) {
				const m = new j(g.range.start, g.range.endExclusive), d = new j(g.range.start + u, g.range.start + u + g.newText.length);
				u += g.newText.length - m.length, !(n.ignoreTrimWhitespace && g.data.isTrimWhitespaceChange) && l.push(new ke(a.getRange(m), o.getRange(d)));
			}
			const f = Hn(l, r, i), h = [];
			if (n.computeMoves) for (const g of s.moves) {
				const m = g.range.original, d = g.range.modified, p = [];
				let v = 0;
				for (const w of g.innerEdit.replacements) {
					const L = new j(m.start + w.range.start, m.start + w.range.endExclusive), b = new j(d.start + w.range.start + v, d.start + w.range.start + v + w.newText.length);
					v += w.newText.length - L.length, p.push(new ke(a.getRange(L), o.getRange(b)));
				}
				h.push(new Ya(new ut(Xo(a, m), Xo(o, d)), Hn(p, r, i, !0)));
			}
			return new cn(f, h, s.hitTimeout);
		}
	};
	function Xo(e, t) {
		const n = e.getPosition(t.start), r = e.getPosition(t.endExclusive);
		return new X(n.lineNumber, r.column === 1 ? r.lineNumber : r.lineNumber + 1);
	}
	const bn = {
		getLegacy: () => new r0(),
		getDefault: () => new S0(),
		getAdvancedExternal: () => Jo(!1),
		getAdvancedWasm: () => Jo(!0)
	};
	function mh(e, t, n, r) {
		if (e.changes.some((i) => !i.innerChanges)) return "unverified";
		try {
			const i = Ft.toTextEdit(e.changes, new It(n)).normalize().apply(new It(t));
			if (!r) return i === n.join(`
`) ? "valid" : "invalid";
			const s = i.split(`
`);
			return s.length === n.length && s.every((a, o) => a.trim() === n[o].trim()) ? "valid" : "invalid";
		} catch {
			return "invalid";
		}
	}
	async function gh(e, t) {
		const n = e === "advanced-external" || e === "advanced-wasm";
		let r;
		try {
			r = await t(e);
		} catch (i) {
			if (!n) throw i;
			Lt(i);
		}
		return (i, s, a, o) => {
			const l = (g) => o ? mh(g, i, s, a.ignoreTrimWhitespace) : void 0, u = (g) => {
				const m = bn.getDefault().computeDiff(i, s, a);
				return {
					result: m,
					validity: l(m),
					fallback: g
				};
			};
			if (!r) return u("error");
			let f;
			try {
				f = r.computeDiff(i, s, a);
			} catch (g) {
				if (!n) throw g;
				return Lt(g), u("error");
			}
			const h = l(f);
			return n && h === "invalid" ? u("invalid") : {
				result: f,
				validity: h,
				fallback: void 0
			};
		};
	}
	function tt(e, t) {
		const n = Math.pow(10, t);
		return Math.round(e * n) / n;
	}
	var x = class {
		constructor(e, t, n, r = 1) {
			this._rgbaBrand = void 0, this.r = Math.min(255, Math.max(0, e)) | 0, this.g = Math.min(255, Math.max(0, t)) | 0, this.b = Math.min(255, Math.max(0, n)) | 0, this.a = tt(Math.max(Math.min(1, r), 0), 3);
		}
		static equals(e, t) {
			return e.r === t.r && e.g === t.g && e.b === t.b && e.a === t.a;
		}
	}, mt = class Cn {
		constructor(t, n, r, i) {
			this._hslaBrand = void 0, this.h = Math.max(Math.min(360, t), 0) | 0, this.s = tt(Math.max(Math.min(1, n), 0), 3), this.l = tt(Math.max(Math.min(1, r), 0), 3), this.a = tt(Math.max(Math.min(1, i), 0), 3);
		}
		static equals(t, n) {
			return t.h === n.h && t.s === n.s && t.l === n.l && t.a === n.a;
		}
		static fromRGBA(t) {
			const n = t.r / 255, r = t.g / 255, i = t.b / 255, s = t.a, a = Math.max(n, r, i), o = Math.min(n, r, i);
			let l = 0, u = 0;
			const f = (o + a) / 2, h = a - o;
			if (h > 0) {
				switch (u = Math.min(f <= .5 ? h / (2 * f) : h / (2 - 2 * f), 1), a) {
					case n:
						l = (r - i) / h + (r < i ? 6 : 0);
						break;
					case r:
						l = (i - n) / h + 2;
						break;
					case i: l = (n - r) / h + 4;
				}
				l *= 60, l = Math.round(l);
			}
			return new Cn(l, u, f, s);
		}
		static _hue2rgb(t, n, r) {
			return r < 0 && (r += 1), r > 1 && (r -= 1), r < 1 / 6 ? t + (n - t) * 6 * r : r < .5 ? n : r < 2 / 3 ? t + (n - t) * (2 / 3 - r) * 6 : t;
		}
		static toRGBA(t) {
			const n = t.h / 360, { s: r, l: i, a: s } = t;
			let a, o, l;
			if (r === 0) a = o = l = i;
			else {
				const u = i < .5 ? i * (1 + r) : i + r - i * r, f = 2 * i - u;
				a = Cn._hue2rgb(f, u, n + 1 / 3), o = Cn._hue2rgb(f, u, n), l = Cn._hue2rgb(f, u, n - 1 / 3);
			}
			return new x(Math.round(a * 255), Math.round(o * 255), Math.round(l * 255), s);
		}
	}, Yn = class Ul {
		constructor(t, n, r, i) {
			this._hsvaBrand = void 0, this.h = Math.max(Math.min(360, t), 0) | 0, this.s = tt(Math.max(Math.min(1, n), 0), 3), this.v = tt(Math.max(Math.min(1, r), 0), 3), this.a = tt(Math.max(Math.min(1, i), 0), 3);
		}
		static equals(t, n) {
			return t.h === n.h && t.s === n.s && t.v === n.v && t.a === n.a;
		}
		static fromRGBA(t) {
			const n = t.r / 255, r = t.g / 255, i = t.b / 255, s = Math.max(n, r, i), a = s - Math.min(n, r, i), o = s === 0 ? 0 : a / s;
			let l;
			return a === 0 ? l = 0 : s === n ? l = ((r - i) / a % 6 + 6) % 6 : s === r ? l = (i - n) / a + 2 : l = (n - r) / a + 4, new Ul(Math.round(l * 60), o, s, t.a);
		}
		static toRGBA(t) {
			const { h: n, s: r, v: i, a: s } = t, a = i * r, o = a * (1 - Math.abs(n / 60 % 2 - 1)), l = i - a;
			let [u, f, h] = [
				0,
				0,
				0
			];
			return n < 60 ? (u = a, f = o) : n < 120 ? (u = o, f = a) : n < 180 ? (f = a, h = o) : n < 240 ? (f = o, h = a) : n < 300 ? (u = o, h = a) : n <= 360 && (u = a, h = o), u = Math.round((u + l) * 255), f = Math.round((f + l) * 255), h = Math.round((h + l) * 255), new x(u, f, h, s);
		}
	}, Kn = class ie {
		static fromHex(t) {
			return ie.Format.CSS.parseHex(t) || ie.red;
		}
		static equals(t, n) {
			return !t && !n ? !0 : !t || !n ? !1 : t.equals(n);
		}
		get hsla() {
			return this._hsla ? this._hsla : mt.fromRGBA(this.rgba);
		}
		get hsva() {
			return this._hsva ? this._hsva : Yn.fromRGBA(this.rgba);
		}
		constructor(t) {
			if (t) if (t instanceof x) this.rgba = t;
			else if (t instanceof mt) this._hsla = t, this.rgba = mt.toRGBA(t);
			else if (t instanceof Yn) this._hsva = t, this.rgba = Yn.toRGBA(t);
			else throw new Error("Invalid color ctor argument");
			else throw new Error("Color needs a value");
		}
		equals(t) {
			return !!t && x.equals(this.rgba, t.rgba) && mt.equals(this.hsla, t.hsla) && Yn.equals(this.hsva, t.hsva);
		}
		getRelativeLuminance() {
			const t = ie._relativeLuminanceForComponent(this.rgba.r), n = ie._relativeLuminanceForComponent(this.rgba.g), r = ie._relativeLuminanceForComponent(this.rgba.b);
			return tt(.2126 * t + .7152 * n + .0722 * r, 4);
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
			return new ie(new mt(this.hsla.h, this.hsla.s, this.hsla.l + this.hsla.l * t, this.hsla.a));
		}
		darken(t) {
			return new ie(new mt(this.hsla.h, this.hsla.s, this.hsla.l - this.hsla.l * t, this.hsla.a));
		}
		transparent(t) {
			const { r: n, g: r, b: i, a: s } = this.rgba;
			return new ie(new x(n, r, i, s * t));
		}
		isTransparent() {
			return this.rgba.a === 0;
		}
		isOpaque() {
			return this.rgba.a === 1;
		}
		opposite() {
			return new ie(new x(255 - this.rgba.r, 255 - this.rgba.g, 255 - this.rgba.b, this.rgba.a));
		}
		mix(t, n = .5) {
			const r = Math.min(Math.max(n, 0), 1), i = this.rgba, s = t.rgba, a = i.r + (s.r - i.r) * r, o = i.g + (s.g - i.g) * r, l = i.b + (s.b - i.b) * r, u = i.a + (s.a - i.a) * r;
			return new ie(new x(a, o, l, u));
		}
		makeOpaque(t) {
			if (this.isOpaque() || t.rgba.a !== 1) return this;
			const { r: n, g: r, b: i, a: s } = this.rgba;
			return new ie(new x(t.rgba.r - s * (t.rgba.r - n), t.rgba.g - s * (t.rgba.g - r), t.rgba.b - s * (t.rgba.b - i), 1));
		}
		toString() {
			return this._toString || (this._toString = ie.Format.CSS.format(this)), this._toString;
		}
		toNumber32Bit() {
			return this._toNumber32Bit || (this._toNumber32Bit = (this.rgba.r << 24 | this.rgba.g << 16 | this.rgba.b << 8 | this.rgba.a * 255 << 0) >>> 0), this._toNumber32Bit;
		}
		static getLighterColor(t, n, r) {
			if (t.isLighterThan(n)) return t;
			r = r || .5;
			const i = t.getRelativeLuminance(), s = n.getRelativeLuminance();
			return r = r * (s - i) / s, t.lighten(r);
		}
		static getDarkerColor(t, n, r) {
			if (t.isDarkerThan(n)) return t;
			r = r || .5;
			const i = t.getRelativeLuminance(), s = n.getRelativeLuminance();
			return r = r * (i - s) / i, t.darken(r);
		}
		static {
			this.white = new ie(new x(255, 255, 255, 1));
		}
		static {
			this.black = new ie(new x(0, 0, 0, 1));
		}
		static {
			this.red = new ie(new x(255, 0, 0, 1));
		}
		static {
			this.blue = new ie(new x(0, 0, 255, 1));
		}
		static {
			this.green = new ie(new x(0, 255, 0, 1));
		}
		static {
			this.cyan = new ie(new x(0, 255, 255, 1));
		}
		static {
			this.lightgrey = new ie(new x(211, 211, 211, 1));
		}
		static {
			this.transparent = new ie(new x(0, 0, 0, 0));
		}
	};
	(function(e) {
		(function(t) {
			(function(n) {
				function r(p) {
					return p.rgba.a === 1 ? `rgb(${p.rgba.r}, ${p.rgba.g}, ${p.rgba.b})` : e.Format.CSS.formatRGBA(p);
				}
				n.formatRGB = r;
				function i(p) {
					return `rgba(${p.rgba.r}, ${p.rgba.g}, ${p.rgba.b}, ${+p.rgba.a.toFixed(2)})`;
				}
				n.formatRGBA = i;
				function s(p) {
					return p.hsla.a === 1 ? `hsl(${p.hsla.h}, ${Math.round(p.hsla.s * 100)}%, ${Math.round(p.hsla.l * 100)}%)` : e.Format.CSS.formatHSLA(p);
				}
				n.formatHSL = s;
				function a(p) {
					return `hsla(${p.hsla.h}, ${Math.round(p.hsla.s * 100)}%, ${Math.round(p.hsla.l * 100)}%, ${p.hsla.a.toFixed(2)})`;
				}
				n.formatHSLA = a;
				function o(p) {
					const v = p.toString(16);
					return v.length !== 2 ? "0" + v : v;
				}
				function l(p) {
					return `#${o(p.rgba.r)}${o(p.rgba.g)}${o(p.rgba.b)}`;
				}
				n.formatHex = l;
				function u(p, v = !1) {
					return v && p.rgba.a === 1 ? e.Format.CSS.formatHex(p) : `#${o(p.rgba.r)}${o(p.rgba.g)}${o(p.rgba.b)}${o(Math.round(p.rgba.a * 255))}`;
				}
				n.formatHexA = u;
				function f(p) {
					return p.isOpaque() ? e.Format.CSS.formatHex(p) : e.Format.CSS.formatRGBA(p);
				}
				n.format = f;
				function h(p) {
					if (p === "transparent") return e.transparent;
					if (p.startsWith("#")) return m(p);
					if (p.startsWith("rgba(")) {
						const v = p.match(/rgba\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+), *(?<a>(?:\+|-)?\d+(\.\d+)?)\)/);
						if (!v) throw new Error("Invalid color format " + p);
						return new e(new x(parseInt(v.groups?.r ?? "0"), parseInt(v.groups?.g ?? "0"), parseInt(v.groups?.b ?? "0"), parseFloat(v.groups?.a ?? "0")));
					}
					if (p.startsWith("rgb(")) {
						const v = p.match(/rgb\((?<r>(?:\+|-)?\d+), *(?<g>(?:\+|-)?\d+), *(?<b>(?:\+|-)?\d+)\)/);
						if (!v) throw new Error("Invalid color format " + p);
						return new e(new x(parseInt(v.groups?.r ?? "0"), parseInt(v.groups?.g ?? "0"), parseInt(v.groups?.b ?? "0")));
					}
					return g(p);
				}
				n.parse = h;
				function g(p) {
					switch (p) {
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
				function m(p) {
					const v = p.length;
					if (v === 0 || p.charCodeAt(0) !== 35) return null;
					if (v === 7) return new e(new x(16 * d(p.charCodeAt(1)) + d(p.charCodeAt(2)), 16 * d(p.charCodeAt(3)) + d(p.charCodeAt(4)), 16 * d(p.charCodeAt(5)) + d(p.charCodeAt(6)), 1));
					if (v === 9) return new e(new x(16 * d(p.charCodeAt(1)) + d(p.charCodeAt(2)), 16 * d(p.charCodeAt(3)) + d(p.charCodeAt(4)), 16 * d(p.charCodeAt(5)) + d(p.charCodeAt(6)), (16 * d(p.charCodeAt(7)) + d(p.charCodeAt(8))) / 255));
					if (v === 4) {
						const w = d(p.charCodeAt(1)), L = d(p.charCodeAt(2)), b = d(p.charCodeAt(3));
						return new e(new x(16 * w + w, 16 * L + L, 16 * b + b));
					}
					if (v === 5) {
						const w = d(p.charCodeAt(1)), L = d(p.charCodeAt(2)), b = d(p.charCodeAt(3)), S = d(p.charCodeAt(4));
						return new e(new x(16 * w + w, 16 * L + L, 16 * b + b, (16 * S + S) / 255));
					}
					return null;
				}
				n.parseHex = m;
				function d(p) {
					switch (p) {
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
	})(Kn || (Kn = {}));
	function Qo(e) {
		const t = [];
		for (const n of e) {
			const r = Number(n);
			(r || r === 0 && n.replace(/\s/g, "") !== "") && t.push(r);
		}
		return t;
	}
	function fi(e, t, n, r) {
		return {
			red: e / 255,
			blue: n / 255,
			green: t / 255,
			alpha: r
		};
	}
	function vn(e, t) {
		const n = t.index, r = t[0].length;
		if (n === void 0) return;
		const i = e.positionAt(n);
		return {
			startLineNumber: i.lineNumber,
			startColumn: i.column,
			endLineNumber: i.lineNumber,
			endColumn: i.column + r
		};
	}
	function dh(e, t) {
		if (!e) return;
		const n = Kn.Format.CSS.parseHex(t);
		if (n) return {
			range: e,
			color: fi(n.rgba.r, n.rgba.g, n.rgba.b, n.rgba.a)
		};
	}
	function Zo(e, t, n) {
		if (!e || t.length !== 1) return;
		const r = Qo(t[0].values());
		return {
			range: e,
			color: fi(r[0], r[1], r[2], n ? r[3] : 1)
		};
	}
	function Yo(e, t, n) {
		if (!e || t.length !== 1) return;
		const r = Qo(t[0].values()), i = new Kn(new mt(r[0], r[1] / 100, r[2] / 100, n ? r[3] : 1));
		return {
			range: e,
			color: fi(i.rgba.r, i.rgba.g, i.rgba.b, i.rgba.a)
		};
	}
	function yn(e, t) {
		return typeof e == "string" ? [...e.matchAll(t)] : e.findMatches(t);
	}
	function ph(e) {
		const t = [], n = yn(e, /\b(rgb|rgba|hsl|hsla)(\([0-9\s,.\%\/]*\))|^(#)([A-Fa-f0-9]{3})(?=[\s'";,)]|$)|^(#)([A-Fa-f0-9]{4})(?=[\s'";,)]|$)|^(#)([A-Fa-f0-9]{6})(?=[\s'";,)]|$)|^(#)([A-Fa-f0-9]{8})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{3})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{4})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{6})(?=[\s'";,)]|$)|(?<=['"\s])(#)([A-Fa-f0-9]{8})(?=[\s'";,)]|$)/gm);
		if (n.length > 0) for (const r of n) {
			const i = r.filter((l) => l !== void 0), s = i[1], a = i[2];
			if (!a) continue;
			let o;
			s === "rgb" ? o = Zo(vn(e, r), yn(a, /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*\)$/gm), !1) : s === "rgba" ? o = Zo(vn(e, r), yn(a, /^\(\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*[\s,]\s*(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]|[0-9])\s*(?:[\s,]|[\s]*\/)\s*(0[.][0-9]+|[.][0-9]+|[01][.]|[01])\s*\)$/gm), !0) : s === "hsl" ? o = Yo(vn(e, r), yn(a, /^\(\s*((?:360(?:\.0+)?|(?:36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])(?:\.\d+)?))\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*\)$/gm), !1) : s === "hsla" ? o = Yo(vn(e, r), yn(a, /^\(\s*((?:360(?:\.0+)?|(?:36[0]|3[0-5][0-9]|[12][0-9][0-9]|[1-9]?[0-9])(?:\.\d+)?))\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*[\s,]\s*(100(?:\.0+)?|\d{1,2}[.]\d*|\d{1,2})%\s*(?:[\s,]|[\s]*\/)\s*(0[.][0-9]+|[.][0-9]+|[01][.]0*|[01])\s*\)$/gm), !0) : s === "#" && (o = dh(vn(e, r), s + a)), o && t.push(o);
		}
		return t;
	}
	function bh(e) {
		return !e || typeof e.getValue != "function" || typeof e.positionAt != "function" ? [] : ph(e);
	}
	const vh = /^-+|-+$/g, yh = 100;
	function wh(e, t) {
		let n = [];
		if (t.findRegionSectionHeaders && t.foldingRules?.markers) {
			const r = Lh(e, t);
			n = n.concat(r);
		}
		if (t.findMarkSectionHeaders) {
			const r = Nh(e, t);
			n = n.concat(r);
		}
		return n;
	}
	function Lh(e, t) {
		const n = [], r = e.getLineCount(), i = t.foldingRules.markers.start, s = new RegExp(i.source, i.flags.replace(/[dgy]/g, "") + "d");
		for (let a = 1; a <= r; a++) {
			const o = e.getLineContent(a), l = s.exec(o);
			if (l) {
				const [u, f] = l.indices?.groups?.label ?? [l.index + l[0].length, o.length], h = {
					startLineNumber: a,
					startColumn: u + 1,
					endLineNumber: a,
					endColumn: f + 1
				};
				if (h.endColumn > h.startColumn) {
					const g = {
						range: h,
						...xh(o.substring(u, f)),
						shouldBeInComments: !1
					};
					(g.text || g.hasSeparatorLine) && n.push(g);
				}
			}
		}
		return n;
	}
	function Nh(e, t) {
		const n = [], r = e.getLineCount();
		if (!t.markSectionHeaderRegex || t.markSectionHeaderRegex.trim() === "") return n;
		const i = Dc(t.markSectionHeaderRegex), s = new RegExp(t.markSectionHeaderRegex, `gdm${i ? "s" : ""}`);
		if (Ru(s)) return n;
		for (let a = 1; a <= r; a += 95) {
			const o = Math.min(a + yh - 1, r), l = [];
			for (let h = a; h <= o; h++) l.push(e.getLineContent(h));
			const u = l.join(`
`);
			s.lastIndex = 0;
			let f;
			for (; (f = s.exec(u)) !== null;) {
				const h = u.substring(0, f.index), g = (h.match(/\n/g) || []).length, m = a + g, d = f[0].split(`
`), p = d.length, v = m + p - 1, w = h.lastIndexOf(`
`) + 1, L = f.index - w + 1, b = d[d.length - 1], S = {
					startLineNumber: m,
					startColumn: L,
					endLineNumber: v,
					endColumn: p === 1 ? L + f[0].length : b.length + 1
				};
				let y = (f.groups ?? {}).label ?? "", _ = (f.groups ?? {}).separator ?? "";
				const { blockCommentStartToken: N, blockCommentEndToken: A } = t;
				if (N && A) {
					const V = f.indices?.groups?.separator, k = f.indices?.groups?.label, E = Math.min(V?.[0] ?? Number.MAX_SAFE_INTEGER, k?.[0] ?? Number.MAX_SAFE_INTEGER, f.index + f[0].length), M = E === 0 ? 0 : u.lastIndexOf(`
`, E - 1) + 1;
					if (Sh(u.substring(M, E), N, A)) {
						const T = !!V && !!k && V[1] === k[0];
						({label: y, separator: _} = _h(y, _, A, T));
					}
				}
				const P = {
					range: S,
					text: y,
					hasSeparatorLine: _ !== "",
					shouldBeInComments: !0
				};
				(P.text || P.hasSeparatorLine) && (n.length === 0 || n[n.length - 1].range.endLineNumber < P.range.startLineNumber) && n.push(P), s.lastIndex = f.index + f[0].length;
			}
		}
		return n;
	}
	function Sh(e, t, n) {
		let r = !1;
		for (let i = 0; i < e.length;) {
			const s = r ? n : t, a = e.indexOf(s, i);
			if (a === -1) break;
			r = !r, i = a + s.length;
		}
		return r;
	}
	function _h(e, t, n, r) {
		const i = e.trimEnd();
		if (i.endsWith(n)) return {
			label: i.substring(0, i.length - n.length).trimEnd(),
			separator: t
		};
		const s = t + i;
		if (r && i.length < n.length && s.endsWith(n)) {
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
	function xh(e) {
		e = e.trim();
		const t = e.startsWith("-");
		return e = e.replace(vh, ""), {
			text: e,
			hasSeparatorLine: t
		};
	}
	(function() {
		const e = globalThis;
		typeof e.requestIdleCallback != "function" || e.cancelIdleCallback;
	})();
	var Ko = class {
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
			return this.error(new nn());
		}
	}, e1;
	(function(e) {
		async function t(r) {
			let i;
			const s = await Promise.all(r.map((a) => a.then((o) => o, (o) => {
				i || (i = o);
			})));
			if (typeof i < "u") throw i;
			return s;
		}
		e.settled = t;
		function n(r) {
			return new Promise(async (i, s) => {
				try {
					await r(i, s);
				} catch (a) {
					s(a);
				}
			});
		}
		e.withAsyncBody = n;
	})(e1 || (e1 = {}));
	var Rh = class {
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
			if (this._finalValue) throw new ue("ProducerConsumer: cannot produce after final value has been set");
		}
		_resolveOrRejectDeferred(e, t) {
			t.ok ? e.complete(t.value) : e.error(t.error);
		}
		consume() {
			if (this._unconsumedValues.length > 0 || this._finalValue) {
				const e = this._unconsumedValues.length > 0 ? this._unconsumedValues.shift() : this._finalValue;
				return e.ok ? Promise.resolve(e.value) : Promise.reject(e.error);
			} else {
				const e = new Ko();
				return this._unsatisfiedConsumers.push(e), e.p;
			}
		}
	};
	(class _e {
		constructor(t, n) {
			this._onReturn = n, this._producerConsumer = new Rh(), this._iterator = {
				next: () => this._producerConsumer.consume(),
				return: () => (this._onReturn?.(), Promise.resolve({
					done: !0,
					value: void 0
				})),
				throw: async (r) => (this._finishError(r), {
					done: !0,
					value: void 0
				})
			}, queueMicrotask(async () => {
				const r = t({
					emitOne: (i) => this._producerConsumer.produce({
						ok: !0,
						value: {
							done: !1,
							value: i
						}
					}),
					emitMany: (i) => {
						for (const s of i) this._producerConsumer.produce({
							ok: !0,
							value: {
								done: !1,
								value: s
							}
						});
					},
					reject: (i) => this._finishError(i)
				});
				if (!this._producerConsumer.hasFinalValue) try {
					await r, this._finishOk();
				} catch (i) {
					this._finishError(i);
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
				await Promise.all(t.map(async (r) => n.emitOne(await r)));
			});
		}
		static merge(t) {
			return new _e(async (n) => {
				await Promise.all(t.map(async (r) => {
					for await (const i of r) n.emitOne(i);
				}));
			});
		}
		static {
			this.EMPTY = _e.fromArray([]);
		}
		static map(t, n) {
			return new _e(async (r) => {
				for await (const i of t) r.emitOne(n(i));
			});
		}
		static tee(t) {
			let n, r;
			const i = new Ko(), s = async () => {
				if (!(!n || !r)) try {
					for await (const a of t) n.emitOne(a), r.emitOne(a);
				} catch (a) {
					n.reject(a), r.reject(a);
				} finally {
					i.complete();
				}
			};
			return [new _e(async (a) => (n = a, s(), i.p)), new _e(async (a) => (r = a, s(), i.p))];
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
			return new _e(async (r) => {
				for await (const i of t) n(i) && r.emitOne(i);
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
	var Eh = class {
		constructor(e) {
			this.values = e, this.prefixSum = new Uint32Array(e.length), this.prefixSumValidIndex = /* @__PURE__ */ new Int32Array(1), this.prefixSumValidIndex[0] = -1;
		}
		insertValues(e, t) {
			e = Et(e);
			const n = this.values, r = this.prefixSum, i = t.length;
			return i === 0 ? !1 : (this.values = new Uint32Array(n.length + i), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e), e + i), this.values.set(t, e), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSum = new Uint32Array(this.values.length), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(r.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
		}
		setValue(e, t) {
			return e = Et(e), t = Et(t), this.values[e] === t ? !1 : (this.values[e] = t, e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), !0);
		}
		removeValues(e, t) {
			e = Et(e), t = Et(t);
			const n = this.values, r = this.prefixSum;
			if (e >= n.length) return !1;
			const i = n.length - e;
			return t >= i && (t = i), t === 0 ? !1 : (this.values = new Uint32Array(n.length - t), this.values.set(n.subarray(0, e), 0), this.values.set(n.subarray(e + t), e), this.prefixSum = new Uint32Array(this.values.length), e - 1 < this.prefixSumValidIndex[0] && (this.prefixSumValidIndex[0] = e - 1), this.prefixSumValidIndex[0] >= 0 && this.prefixSum.set(r.subarray(0, this.prefixSumValidIndex[0] + 1)), !0);
		}
		getTotalSum() {
			return this.values.length === 0 ? 0 : this._getPrefixSum(this.values.length - 1);
		}
		getPrefixSum(e) {
			return e < 0 ? 0 : (e = Et(e), this._getPrefixSum(e));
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
			let t = 0, n = this.values.length - 1, r = 0, i = 0, s = 0;
			for (; t <= n;) if (r = t + (n - t) / 2 | 0, i = this.prefixSum[r], s = i - this.values[r], e < s) n = r - 1;
			else if (e >= i) t = r + 1;
			else break;
			return new kh(r, e - s);
		}
	}, kh = class {
		constructor(e, t) {
			this.index = e, this.remainder = t, this._prefixSumIndexOfResultBrand = void 0, this.index = e, this.remainder = t;
		}
	}, Th = class {
		constructor(e, t, n, r) {
			this._uri = e, this._lines = t, this._eol = n, this._versionId = r, this._lineStarts = null, this._cachedTextValue = null;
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
				for (let r = 0; r < t; r++) n[r] = this._lines[r].length + e;
				this._lineStarts = new Eh(n);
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
			const n = Eu(t);
			if (n.length === 1) {
				this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0] + this._lines[e.lineNumber - 1].substring(e.column - 1));
				return;
			}
			n[n.length - 1] += this._lines[e.lineNumber - 1].substring(e.column - 1), this._setLineText(e.lineNumber - 1, this._lines[e.lineNumber - 1].substring(0, e.column - 1) + n[0]);
			const r = new Uint32Array(n.length - 1);
			for (let i = 1; i < n.length; i++) this._lines.splice(e.lineNumber + i - 1, 0, n[i]), r[i - 1] = n[i].length + this._eol.length;
			this._lineStarts && this._lineStarts.insertValues(e.lineNumber, r);
		}
	}, Mh = class {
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
			this._models[e.url] = new Ch(Ur.parse(e.url), e.lines, e.EOL, e.versionId);
		}
		$acceptModelChanged(e, t) {
			this._models[e] && this._models[e].onEvents(t);
		}
		$acceptRemovedModel(e) {
			this._models[e] && delete this._models[e];
		}
	}, Ch = class extends Th {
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
				const r = this._lines[n], i = this.offsetAt(new J(n + 1, 1)), s = r.matchAll(e);
				for (const a of s) (a.index || a.index === 0) && (a.index = a.index + i), t.push(a);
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
			const n = Xr(e.column, Ja(t), this._lines[e.lineNumber - 1], 0);
			return n ? new U(e.lineNumber, n.startColumn, e.lineNumber, n.endColumn) : null;
		}
		words(e) {
			const t = this._lines, n = this._wordenize.bind(this);
			let r = 0, i = "", s = 0, a = [];
			return { *[Symbol.iterator]() {
				for (;;) if (s < a.length) {
					const o = i.substring(a[s].start, a[s].end);
					s += 1, yield o;
				} else if (r < t.length) i = t[r], a = n(i, e), s = 0, r += 1;
				else break;
			} };
		}
		getLineWords(e, t) {
			const n = this._lines[e - 1], r = this._wordenize(n, t), i = [];
			for (const s of r) i.push({
				word: n.substring(s.start, s.end),
				startColumn: s.start + 1,
				endColumn: s.end + 1
			});
			return i;
		}
		_wordenize(e, t) {
			const n = [];
			let r;
			for (t.lastIndex = 0; (r = t.exec(e)) && r[0].length !== 0;) n.push({
				start: r.index,
				end: r.index + r[0].length
			});
			return n;
		}
		getValueInRange(e) {
			if (e = this._validateRange(e), e.startLineNumber === e.endLineNumber) return this._lines[e.startLineNumber - 1].substring(e.startColumn - 1, e.endColumn - 1);
			const t = this._eol, n = e.startLineNumber - 1, r = e.endLineNumber - 1, i = [];
			i.push(this._lines[n].substring(e.startColumn - 1));
			for (let s = n + 1; s < r; s++) i.push(this._lines[s]);
			return i.push(this._lines[r].substring(0, e.endColumn - 1)), i.join(t);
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
			let { lineNumber: t, column: n } = e, r = !1;
			if (t < 1) t = 1, n = 1, r = !0;
			else if (t > this._lines.length) t = this._lines.length, n = this._lines[t - 1].length + 1, r = !0;
			else {
				const i = this._lines[t - 1].length + 1;
				n < 1 ? (n = 1, r = !0) : n > i && (n = i, r = !0);
			}
			return r ? {
				lineNumber: t,
				column: n
			} : e;
		}
	}, Ph = class vr {
		constructor(t = null) {
			this._foreignModule = t, this._requestHandlerBrand = void 0, this._workerTextModelSyncServer = new Mh();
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
		async $computeUnicodeHighlights(t, n, r) {
			const i = this._getModel(t);
			return i ? jc.computeUnicodeHighlights(i, n, r) : {
				ranges: [],
				hasMore: !1,
				ambiguousCharacterCount: 0,
				invisibleCharacterCount: 0,
				nonBasicAsciiCharacterCount: 0
			};
		}
		async $findSectionHeaders(t, n) {
			const r = this._getModel(t);
			return r ? wh(r, n) : [];
		}
		async $computeDiff(t, n, r, i, s = !1) {
			const a = this._getModel(t), o = this._getModel(n);
			if (!a || !o) return null;
			const l = (await gh(i, (u) => this._resolveLinesDiffComputer(u)))(a.getLinesContent(), o.getLinesContent(), r, s);
			return vr.toDiffComputationResult(a, o, l);
		}
		_resolveLinesDiffComputer(t) {
			return Ih(t);
		}
		static toDiffComputationResult(t, n, r) {
			const { result: i, validity: s, fallback: a } = r;
			function o(l) {
				return l.map((u) => [
					u.original.startLineNumber,
					u.original.endLineNumberExclusive,
					u.modified.startLineNumber,
					u.modified.endLineNumberExclusive,
					u.innerChanges?.map((f) => [
						f.originalRange.startLineNumber,
						f.originalRange.startColumn,
						f.originalRange.endLineNumber,
						f.originalRange.endColumn,
						f.modifiedRange.startLineNumber,
						f.modifiedRange.startColumn,
						f.modifiedRange.endLineNumber,
						f.modifiedRange.endColumn
					])
				]);
			}
			return {
				identical: i.changes.length > 0 ? !1 : this._modelsAreIdentical(t, n),
				quitEarly: i.hitTimeout,
				validity: s,
				fallback: a,
				changes: o(i.changes),
				moves: i.moves.map((l) => [
					l.lineRangeMapping.original.startLineNumber,
					l.lineRangeMapping.original.endLineNumberExclusive,
					l.lineRangeMapping.modified.startLineNumber,
					l.lineRangeMapping.modified.endLineNumberExclusive,
					o(l.changes)
				])
			};
		}
		static _modelsAreIdentical(t, n) {
			const r = t.getLineCount();
			if (r !== n.getLineCount()) return !1;
			for (let i = 1; i <= r; i++) if (t.getLineContent(i) !== n.getLineContent(i)) return !1;
			return !0;
		}
		static {
			this._diffLimit = 1e5;
		}
		async $computeMoreMinimalEdits(t, n, r) {
			const i = this._getModel(t);
			if (!i) return n;
			const s = [];
			let a;
			n = n.slice(0).sort((l, u) => l.range && u.range ? U.compareRangesUsingStarts(l.range, u.range) : (l.range ? 0 : 1) - (u.range ? 0 : 1));
			let o = 0;
			for (let l = 1; l < n.length; l++) U.getEndPosition(n[o].range).equals(U.getStartPosition(n[l].range)) ? (n[o].range = U.fromPositions(U.getStartPosition(n[o].range), U.getEndPosition(n[l].range)), n[o].text += n[l].text) : (o++, n[o] = n[l]);
			n.length = o + 1;
			for (let { range: l, text: u, eol: f } of n) {
				if (typeof f == "number" && (a = f), U.isEmpty(l) && !u) continue;
				const h = i.getValueInRange(l);
				if (u = u.replace(/\r\n|\n|\r/g, i.eol), h === u) continue;
				if (Math.max(u.length, h.length) > vr._diffLimit) {
					s.push({
						range: l,
						text: u
					});
					continue;
				}
				const g = Hu(h, u, r), m = i.offsetAt(U.lift(l).getStartPosition()), d = [];
				let p = !1;
				for (const v of g) {
					const w = v.originalStart + v.originalLength, L = i.positionAt(m + v.originalStart), b = i.positionAt(m + w), S = i.getLineContent(L.lineNumber), y = i.getLineContent(b.lineNumber), _ = L.column > 1 && We(S.charCodeAt(L.column - 2)), N = b.column > 1 && b.column <= y.length && We(y.charCodeAt(b.column - 2));
					if (_ || N) {
						p = !0;
						break;
					}
					const A = {
						text: u.slice(v.modifiedStart, v.modifiedStart + v.modifiedLength),
						range: {
							startLineNumber: L.lineNumber,
							startColumn: L.column,
							endLineNumber: b.lineNumber,
							endColumn: b.column
						}
					};
					i.getValueInRange(A.range) !== A.text && d.push(A);
				}
				p ? s.push({
					range: l,
					text: u
				}) : s.push(...d);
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
			return n ? Ku(n) : null;
		}
		async $computeDefaultDocumentColors(t) {
			const n = this._getModel(t);
			return n ? bh(n) : null;
		}
		static {
			this._suggestionsLimit = 1e4;
		}
		async $textualSuggest(t, n, r, i) {
			const s = new rs(), a = new RegExp(r, i), o = /* @__PURE__ */ new Set();
			e: for (const l of t) {
				const u = this._getModel(l);
				if (u) {
					for (const f of u.words(a)) if (!(f === n || !isNaN(Number(f))) && (o.add(f), o.size > vr._suggestionsLimit)) break e;
				}
			}
			return {
				words: Array.from(o),
				duration: s.elapsed()
			};
		}
		async $computeWordRanges(t, n, r, i) {
			const s = this._getModel(t);
			if (!s) return Object.create(null);
			const a = new RegExp(r, i), o = Object.create(null);
			for (let l = n.startLineNumber; l < n.endLineNumber; l++) {
				const u = s.getLineWords(l, a);
				for (const f of u) {
					if (!isNaN(Number(f.word))) continue;
					let h = o[f.word];
					h || (h = [], o[f.word] = h), h.push({
						startLineNumber: l,
						startColumn: f.startColumn,
						endLineNumber: l,
						endColumn: f.endColumn
					});
				}
			}
			return o;
		}
		async $navigateValueSet(t, n, r, i, s) {
			const a = this._getModel(t);
			if (!a) return null;
			const o = new RegExp(i, s);
			n.startColumn === n.endColumn && (n = {
				startLineNumber: n.startLineNumber,
				startColumn: n.startColumn,
				endLineNumber: n.endLineNumber,
				endColumn: n.endColumn + 1
			});
			const l = a.getValueInRange(n), u = a.getWordAtPosition({
				lineNumber: n.startLineNumber,
				column: n.startColumn
			}, o);
			if (!u) return null;
			const f = a.getValueInRange(u);
			return ec.INSTANCE.navigateValueSet(n, l, u, f, r);
		}
		$fmr(t, n) {
			if (!this._foreignModule || typeof this._foreignModule[t] != "function") return Promise.reject(/* @__PURE__ */ new Error("Missing requestHandler or method: " + t));
			try {
				return Promise.resolve(this._foreignModule[t].apply(this._foreignModule, n));
			} catch (r) {
				return Promise.reject(r);
			}
		}
	};
	typeof importScripts == "function" && (globalThis.monaco = Ec());
	function Ih(e) {
		switch (e) {
			case "legacy": return bn.getLegacy();
			case "advanced": return bn.getDefault();
			case "advanced-external": return bn.getAdvancedExternal();
			case "advanced-wasm": return bn.getAdvancedWasm();
		}
	}
	var Dh = class Qi {
		static {
			this.CHANNEL_NAME = "editorWorkerHost";
		}
		static getChannel(t) {
			return t.getChannel(Qi.CHANNEL_NAME);
		}
		static setChannel(t, n) {
			t.setChannel(Qi.CHANNEL_NAME, n);
		}
	};
	function Fh(e) {
		let t;
		const n = Uu((r) => {
			const i = Dh.getChannel(r);
			return t = e({
				host: new Proxy({}, { get(s, a, o) {
					if (a !== "then") {
						if (typeof a != "string") throw new Error("Not supported");
						return (...l) => i.$fhr(a, l);
					}
				} }),
				getMirrorModels: () => n.requestHandler.getModels()
			}), new Ph(t);
		});
		return t;
	}
	function $h(e) {
		self.onmessage = (t) => {
			Fh((n) => e(n, t.data));
		};
	}
	function gi(e, t = !1) {
		const n = e.length;
		let r = 0, i = "", s = 0, a = 16, o = 0, l = 0, u = 0, f = 0, h = 0;
		function g(b, S) {
			let y = 0, _ = 0;
			for (; y < b;) {
				let N = e.charCodeAt(r);
				if (N >= 48 && N <= 57) _ = _ * 16 + N - 48;
				else if (N >= 65 && N <= 70) _ = _ * 16 + N - 65 + 10;
				else if (N >= 97 && N <= 102) _ = _ * 16 + N - 97 + 10;
				else break;
				r++, y++;
			}
			return y < b && (_ = -1), _;
		}
		function m(b) {
			r = b, i = "", s = 0, a = 16, h = 0;
		}
		function d() {
			let b = r;
			if (e.charCodeAt(r) === 48) r++;
			else for (r++; r < e.length && jt(e.charCodeAt(r));) r++;
			if (r < e.length && e.charCodeAt(r) === 46) if (r++, r < e.length && jt(e.charCodeAt(r))) for (r++; r < e.length && jt(e.charCodeAt(r));) r++;
			else return h = 3, e.substring(b, r);
			let S = r;
			if (r < e.length && (e.charCodeAt(r) === 69 || e.charCodeAt(r) === 101)) if (r++, (r < e.length && e.charCodeAt(r) === 43 || e.charCodeAt(r) === 45) && r++, r < e.length && jt(e.charCodeAt(r))) {
				for (r++; r < e.length && jt(e.charCodeAt(r));) r++;
				S = r;
			} else h = 3;
			return e.substring(b, S);
		}
		function p() {
			let b = "", S = r;
			for (;;) {
				if (r >= n) {
					b += e.substring(S, r), h = 2;
					break;
				}
				const y = e.charCodeAt(r);
				if (y === 34) {
					b += e.substring(S, r), r++;
					break;
				}
				if (y === 92) {
					if (b += e.substring(S, r), r++, r >= n) {
						h = 2;
						break;
					}
					switch (e.charCodeAt(r++)) {
						case 34:
							b += "\"";
							break;
						case 92:
							b += "\\";
							break;
						case 47:
							b += "/";
							break;
						case 98:
							b += "\b";
							break;
						case 102:
							b += "\f";
							break;
						case 110:
							b += `
`;
							break;
						case 114:
							b += "\r";
							break;
						case 116:
							b += "	";
							break;
						case 117:
							const _ = g(4);
							_ >= 0 ? b += String.fromCharCode(_) : h = 4;
							break;
						default: h = 5;
					}
					S = r;
					continue;
				}
				if (y >= 0 && y <= 31) if (wn(y)) {
					b += e.substring(S, r), h = 2;
					break;
				} else h = 6;
				r++;
			}
			return b;
		}
		function v() {
			if (i = "", h = 0, s = r, l = o, f = u, r >= n) return s = n, a = 17;
			let b = e.charCodeAt(r);
			if (di(b)) {
				do
					r++, i += String.fromCharCode(b), b = e.charCodeAt(r);
				while (di(b));
				return a = 15;
			}
			if (wn(b)) return r++, i += String.fromCharCode(b), b === 13 && e.charCodeAt(r) === 10 && (r++, i += `
`), o++, u = r, a = 14;
			switch (b) {
				case 123: return r++, a = 1;
				case 125: return r++, a = 2;
				case 91: return r++, a = 3;
				case 93: return r++, a = 4;
				case 58: return r++, a = 6;
				case 44: return r++, a = 5;
				case 34: return r++, i = p(), a = 10;
				case 47:
					const S = r - 1;
					if (e.charCodeAt(r + 1) === 47) {
						for (r += 2; r < n && !wn(e.charCodeAt(r));) r++;
						return i = e.substring(S, r), a = 12;
					}
					if (e.charCodeAt(r + 1) === 42) {
						r += 2;
						const y = n - 1;
						let _ = !1;
						for (; r < y;) {
							const N = e.charCodeAt(r);
							if (N === 42 && e.charCodeAt(r + 1) === 47) {
								r += 2, _ = !0;
								break;
							}
							r++, wn(N) && (N === 13 && e.charCodeAt(r) === 10 && r++, o++, u = r);
						}
						return _ || (r++, h = 1), i = e.substring(S, r), a = 13;
					}
					return i += String.fromCharCode(b), r++, a = 16;
				case 45: if (i += String.fromCharCode(b), r++, r === n || !jt(e.charCodeAt(r))) return a = 16;
				case 48:
				case 49:
				case 50:
				case 51:
				case 52:
				case 53:
				case 54:
				case 55:
				case 56:
				case 57: return i += d(), a = 11;
				default:
					for (; r < n && w(b);) r++, b = e.charCodeAt(r);
					if (s !== r) {
						switch (i = e.substring(s, r), i) {
							case "true": return a = 8;
							case "false": return a = 9;
							case "null": return a = 7;
						}
						return a = 16;
					}
					return i += String.fromCharCode(b), r++, a = 16;
			}
		}
		function w(b) {
			if (di(b) || wn(b)) return !1;
			switch (b) {
				case 125:
				case 93:
				case 123:
				case 91:
				case 34:
				case 58:
				case 44:
				case 47: return !1;
			}
			return !0;
		}
		function L() {
			let b;
			do
				b = v();
			while (b >= 12 && b <= 15);
			return b;
		}
		return {
			setPosition: m,
			getPosition: () => r,
			scan: t ? L : v,
			getToken: () => a,
			getTokenValue: () => i,
			getTokenOffset: () => s,
			getTokenLength: () => r - s,
			getTokenStartLine: () => l,
			getTokenStartCharacter: () => s - f,
			getTokenError: () => h
		};
	}
	function di(e) {
		return e === 32 || e === 9;
	}
	function wn(e) {
		return e === 10 || e === 13;
	}
	function jt(e) {
		return e >= 48 && e <= 57;
	}
	var t1;
	(function(e) {
		e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
	})(t1 || (t1 = {}));
	const Te = new Array(20).fill(0).map((e, t) => " ".repeat(t)), Wt = 200, n1 = {
		" ": {
			"\n": new Array(Wt).fill(0).map((e, t) => `
` + " ".repeat(t)),
			"\r": new Array(Wt).fill(0).map((e, t) => "\r" + " ".repeat(t)),
			"\r\n": new Array(Wt).fill(0).map((e, t) => `\r
` + " ".repeat(t))
		},
		"	": {
			"\n": new Array(Wt).fill(0).map((e, t) => `
` + "	".repeat(t)),
			"\r": new Array(Wt).fill(0).map((e, t) => "\r" + "	".repeat(t)),
			"\r\n": new Array(Wt).fill(0).map((e, t) => `\r
` + "	".repeat(t))
		}
	}, Oh = [
		`
`,
		"\r",
		`\r
`
	];
	function qh(e, t, n) {
		let r, i, s, a, o;
		if (t) {
			for (a = t.offset, o = a + t.length, s = a; s > 0 && !r1(e, s - 1);) s--;
			let y = o;
			for (; y < e.length && !r1(e, y);) y++;
			i = e.substring(s, y), r = Bh(i, n);
		} else i = e, r = 0, s = 0, a = 0, o = e.length;
		const l = Uh(n, e), u = Oh.includes(l);
		let f = 0, h = 0, g;
		n.insertSpaces ? g = Te[n.tabSize || 4] ?? zt(Te[1], n.tabSize || 4) : g = "	";
		const m = g === "	" ? "	" : " ";
		let d = gi(i, !1), p = !1;
		function v() {
			if (f > 1) return zt(l, f) + zt(g, r + h);
			const y = g.length * (r + h);
			return !u || y > n1[m][l].length ? l + zt(g, r + h) : y <= 0 ? l : n1[m][l][y];
		}
		function w() {
			let y = d.scan();
			for (f = 0; y === 15 || y === 14;) y === 14 && n.keepLines ? f += 1 : y === 14 && (f = 1), y = d.scan();
			return p = y === 16 || d.getTokenError() !== 0, y;
		}
		const L = [];
		function b(y, _, N) {
			!p && (!t || _ < o && N > a) && e.substring(_, N) !== y && L.push({
				offset: _,
				length: N - _,
				content: y
			});
		}
		let S = w();
		if (n.keepLines && f > 0 && b(zt(l, f), 0, 0), S !== 17) {
			let y = d.getTokenOffset() + s;
			b(g.length * r < 20 && n.insertSpaces ? Te[g.length * r] : zt(g, r), s, y);
		}
		for (; S !== 17;) {
			let y = d.getTokenOffset() + d.getTokenLength() + s, _ = w(), N = "", A = !1;
			for (; f === 0 && (_ === 12 || _ === 13);) {
				let V = d.getTokenOffset() + s;
				b(Te[1], y, V), y = d.getTokenOffset() + d.getTokenLength() + s, A = _ === 12, N = A ? v() : "", _ = w();
			}
			if (_ === 2) S !== 1 && h--, n.keepLines && f > 0 || !n.keepLines && S !== 1 ? N = v() : n.keepLines && (N = Te[1]);
			else if (_ === 4) S !== 3 && h--, n.keepLines && f > 0 || !n.keepLines && S !== 3 ? N = v() : n.keepLines && (N = Te[1]);
			else {
				switch (S) {
					case 3:
					case 1:
						h++, n.keepLines && f > 0 || !n.keepLines ? N = v() : N = Te[1];
						break;
					case 5:
						n.keepLines && f > 0 || !n.keepLines ? N = v() : N = Te[1];
						break;
					case 12:
						N = v();
						break;
					case 13:
						f > 0 ? N = v() : A || (N = Te[1]);
						break;
					case 6:
						n.keepLines && f > 0 ? N = v() : A || (N = Te[1]);
						break;
					case 10:
						n.keepLines && f > 0 ? N = v() : _ === 6 && !A && (N = "");
						break;
					case 7:
					case 8:
					case 9:
					case 11:
					case 2:
					case 4:
						n.keepLines && f > 0 ? N = v() : (_ === 12 || _ === 13) && !A ? N = Te[1] : _ !== 5 && _ !== 17 && (p = !0);
						break;
					case 16: p = !0;
				}
				f > 0 && (_ === 12 || _ === 13) && (N = v());
			}
			_ === 17 && (n.keepLines && f > 0 ? N = v() : N = n.insertFinalNewline ? l : "");
			const P = d.getTokenOffset() + s;
			b(N, y, P), S = _;
		}
		return L;
	}
	function zt(e, t) {
		let n = "";
		for (let r = 0; r < t; r++) n += e;
		return n;
	}
	function Bh(e, t) {
		let n = 0, r = 0;
		const i = t.tabSize || 4;
		for (; n < e.length;) {
			let s = e.charAt(n);
			if (s === Te[1]) r++;
			else if (s === "	") r += i;
			else break;
			n++;
		}
		return Math.floor(r / i);
	}
	function Uh(e, t) {
		for (let n = 0; n < t.length; n++) {
			const r = t.charAt(n);
			if (r === "\r") return n + 1 < t.length && t.charAt(n + 1) === `
` ? `\r
` : "\r";
			if (r === `
`) return `
`;
		}
		return e && e.eol || `
`;
	}
	function r1(e, t) {
		return `\r
`.indexOf(e.charAt(t)) !== -1;
	}
	var er;
	(function(e) {
		e.DEFAULT = { allowTrailingComma: !1 };
	})(er || (er = {}));
	function jh(e, t = [], n = er.DEFAULT) {
		let r = null, i = [];
		const s = [];
		function a(o) {
			Array.isArray(i) ? i.push(o) : r !== null && (i[r] = o);
		}
		return zh(e, {
			onObjectBegin: () => {
				const o = {};
				a(o), s.push(i), i = o, r = null;
			},
			onObjectProperty: (o) => {
				r = o;
			},
			onObjectEnd: () => {
				i = s.pop();
			},
			onArrayBegin: () => {
				const o = [];
				a(o), s.push(i), i = o, r = null;
			},
			onArrayEnd: () => {
				i = s.pop();
			},
			onLiteralValue: a,
			onError: (o, l, u) => {
				t.push({
					error: o,
					offset: l,
					length: u
				});
			}
		}, n), i[0];
	}
	function i1(e) {
		if (!e.parent || !e.parent.children) return [];
		const t = i1(e.parent);
		if (e.parent.type === "property") {
			const n = e.parent.children[0].value;
			t.push(n);
		} else if (e.parent.type === "array") {
			const n = e.parent.children.indexOf(e);
			n !== -1 && t.push(n);
		}
		return t;
	}
	function pi(e) {
		switch (e.type) {
			case "array": return e.children.map(pi);
			case "object":
				const t = Object.create(null);
				for (let n of e.children) {
					const r = n.children[1];
					r && (t[n.children[0].value] = pi(r));
				}
				return t;
			case "null":
			case "string":
			case "number":
			case "boolean": return e.value;
			default: return;
		}
	}
	function Wh(e, t, n = !1) {
		return t >= e.offset && t < e.offset + e.length || n && t === e.offset + e.length;
	}
	function s1(e, t, n = !1) {
		if (Wh(e, t, n)) {
			const r = e.children;
			if (Array.isArray(r)) for (let i = 0; i < r.length && r[i].offset <= t; i++) {
				const s = s1(r[i], t, n);
				if (s) return s;
			}
			return e;
		}
	}
	function zh(e, t, n = er.DEFAULT) {
		const r = gi(e, !1), i = [];
		function s(E) {
			return E ? () => E(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
		}
		function a(E) {
			return E ? () => E(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => i.slice()) : () => !0;
		}
		function o(E) {
			return E ? (M) => E(M, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
		}
		function l(E) {
			return E ? (M) => E(M, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => i.slice()) : () => !0;
		}
		const u = a(t.onObjectBegin), f = l(t.onObjectProperty), h = s(t.onObjectEnd), g = a(t.onArrayBegin), m = s(t.onArrayEnd), d = l(t.onLiteralValue), p = o(t.onSeparator), v = s(t.onComment), w = o(t.onError), L = n && n.disallowComments, b = n && n.allowTrailingComma;
		function S() {
			for (;;) {
				const E = r.scan();
				switch (r.getTokenError()) {
					case 4:
						y(14);
						break;
					case 5:
						y(15);
						break;
					case 3:
						y(13);
						break;
					case 1:
						L || y(11);
						break;
					case 2:
						y(12);
						break;
					case 6: y(16);
				}
				switch (E) {
					case 12:
					case 13:
						L ? y(10) : v();
						break;
					case 16:
						y(1);
						break;
					case 15:
					case 14: break;
					default: return E;
				}
			}
		}
		function y(E, M = [], T = []) {
			if (w(E), M.length + T.length > 0) {
				let F = r.getToken();
				for (; F !== 17;) {
					if (M.indexOf(F) !== -1) {
						S();
						break;
					} else if (T.indexOf(F) !== -1) break;
					F = S();
				}
			}
		}
		function _(E) {
			const M = r.getTokenValue();
			return E ? d(M) : (f(M), i.push(M)), S(), !0;
		}
		function N() {
			switch (r.getToken()) {
				case 11:
					const E = r.getTokenValue();
					let M = Number(E);
					isNaN(M) && (y(2), M = 0), d(M);
					break;
				case 7:
					d(null);
					break;
				case 8:
					d(!0);
					break;
				case 9:
					d(!1);
					break;
				default: return !1;
			}
			return S(), !0;
		}
		function A() {
			return r.getToken() !== 10 ? (y(3, [], [2, 5]), !1) : (_(!1), r.getToken() === 6 ? (p(":"), S(), k() || y(4, [], [2, 5])) : y(5, [], [2, 5]), i.pop(), !0);
		}
		function P() {
			u(), S();
			let E = !1;
			for (; r.getToken() !== 2 && r.getToken() !== 17;) {
				if (r.getToken() === 5) {
					if (E || y(4, [], []), p(","), S(), r.getToken() === 2 && b) break;
				} else E && y(6, [], []);
				A() || y(4, [], [2, 5]), E = !0;
			}
			return h(), r.getToken() !== 2 ? y(7, [2], []) : S(), !0;
		}
		function V() {
			g(), S();
			let E = !0, M = !1;
			for (; r.getToken() !== 4 && r.getToken() !== 17;) {
				if (r.getToken() === 5) {
					if (M || y(4, [], []), p(","), S(), r.getToken() === 4 && b) break;
				} else M && y(6, [], []);
				E ? (i.push(0), E = !1) : i[i.length - 1]++, k() || y(4, [], [4, 5]), M = !0;
			}
			return m(), E || i.pop(), r.getToken() !== 4 ? y(8, [4], []) : S(), !0;
		}
		function k() {
			switch (r.getToken()) {
				case 3: return V();
				case 1: return P();
				case 10: return _(!0);
				default: return N();
			}
		}
		return S(), r.getToken() === 17 ? n.allowEmptyContent ? !0 : (y(4, [], []), !1) : k() ? (r.getToken() !== 17 && y(9, [], []), !0) : (y(4, [], []), !1);
	}
	const gt = gi;
	var a1;
	(function(e) {
		e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
	})(a1 || (a1 = {}));
	var o1;
	(function(e) {
		e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
	})(o1 || (o1 = {}));
	const Hh = jh, Gh = s1, Jh = i1, Xh = pi;
	var l1;
	(function(e) {
		e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
	})(l1 || (l1 = {}));
	function Qh(e, t, n) {
		return qh(e, t, n);
	}
	function Ht(e, t) {
		if (e === t) return !0;
		if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
		let n, r;
		if (Array.isArray(e)) {
			if (e.length !== t.length) return !1;
			for (n = 0; n < e.length; n++) if (!Ht(e[n], t[n])) return !1;
		} else {
			const i = [];
			for (r in e) i.push(r);
			i.sort();
			const s = [];
			for (r in t) s.push(r);
			if (s.sort(), !Ht(i, s)) return !1;
			for (n = 0; n < i.length; n++) if (!Ht(e[i[n]], t[i[n]])) return !1;
		}
		return !0;
	}
	function de(e) {
		return typeof e == "number";
	}
	function Ie(e) {
		return typeof e < "u";
	}
	function qe(e) {
		return typeof e == "boolean";
	}
	function u1(e) {
		return typeof e == "string";
	}
	function nt(e) {
		return typeof e == "object" && e !== null && !Array.isArray(e);
	}
	function Zh(e, t) {
		if (e.length < t.length) return !1;
		for (let n = 0; n < t.length; n++) if (e[n] !== t[n]) return !1;
		return !0;
	}
	function Ln(e, t) {
		const n = e.length - t.length;
		return n > 0 ? e.lastIndexOf(t) === n : n === 0 ? e === t : !1;
	}
	function tr(e) {
		let t = "";
		Zh(e, "(?i)") && (e = e.substring(4), t = "i");
		try {
			return new RegExp(e, t + "u");
		} catch {
			try {
				return new RegExp(e, t);
			} catch {
				return;
			}
		}
	}
	function c1(e) {
		let t = 0;
		for (let n = 0; n < e.length; n++) {
			t++;
			const r = e.charCodeAt(n);
			55296 <= r && r <= 56319 && n++;
		}
		return t;
	}
	var h1;
	(function(e) {
		function t(n) {
			return typeof n == "string";
		}
		e.is = t;
	})(h1 || (h1 = {}));
	var bi;
	(function(e) {
		function t(n) {
			return typeof n == "string";
		}
		e.is = t;
	})(bi || (bi = {}));
	var f1;
	(function(e) {
		e.MIN_VALUE = -0x80000000, e.MAX_VALUE = 0x7fffffff;
		function t(n) {
			return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
		}
		e.is = t;
	})(f1 || (f1 = {}));
	var nr;
	(function(e) {
		e.MIN_VALUE = 0, e.MAX_VALUE = 0x7fffffff;
		function t(n) {
			return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
		}
		e.is = t;
	})(nr || (nr = {}));
	var ee;
	(function(e) {
		function t(r, i) {
			return r === Number.MAX_VALUE && (r = nr.MAX_VALUE), i === Number.MAX_VALUE && (i = nr.MAX_VALUE), {
				line: r,
				character: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.objectLiteral(i) && R.uinteger(i.line) && R.uinteger(i.character);
		}
		e.is = n;
	})(ee || (ee = {}));
	var z;
	(function(e) {
		function t(r, i, s, a) {
			if (R.uinteger(r) && R.uinteger(i) && R.uinteger(s) && R.uinteger(a)) return {
				start: ee.create(r, i),
				end: ee.create(s, a)
			};
			if (ee.is(r) && ee.is(i)) return {
				start: r,
				end: i
			};
			throw new Error(`Range#create called with invalid arguments[${r}, ${i}, ${s}, ${a}]`);
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.objectLiteral(i) && ee.is(i.start) && ee.is(i.end);
		}
		e.is = n;
	})(z || (z = {}));
	var Gt;
	(function(e) {
		function t(r, i) {
			return {
				uri: r,
				range: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.objectLiteral(i) && z.is(i.range) && (R.string(i.uri) || R.undefined(i.uri));
		}
		e.is = n;
	})(Gt || (Gt = {}));
	var m1;
	(function(e) {
		function t(r, i, s, a) {
			return {
				targetUri: r,
				targetRange: i,
				targetSelectionRange: s,
				originSelectionRange: a
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.objectLiteral(i) && z.is(i.targetRange) && R.string(i.targetUri) && z.is(i.targetSelectionRange) && (z.is(i.originSelectionRange) || R.undefined(i.originSelectionRange));
		}
		e.is = n;
	})(m1 || (m1 = {}));
	var vi;
	(function(e) {
		function t(r, i, s, a) {
			return {
				red: r,
				green: i,
				blue: s,
				alpha: a
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && R.numberRange(i.red, 0, 1) && R.numberRange(i.green, 0, 1) && R.numberRange(i.blue, 0, 1) && R.numberRange(i.alpha, 0, 1);
		}
		e.is = n;
	})(vi || (vi = {}));
	var g1;
	(function(e) {
		function t(r, i) {
			return {
				range: r,
				color: i
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && z.is(i.range) && vi.is(i.color);
		}
		e.is = n;
	})(g1 || (g1 = {}));
	var d1;
	(function(e) {
		function t(r, i, s) {
			return {
				label: r,
				textEdit: i,
				additionalTextEdits: s
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && R.string(i.label) && (R.undefined(i.textEdit) || Be.is(i)) && (R.undefined(i.additionalTextEdits) || R.typedArray(i.additionalTextEdits, Be.is));
		}
		e.is = n;
	})(d1 || (d1 = {}));
	var Nn;
	(function(e) {
		e.Comment = "comment", e.Imports = "imports", e.Region = "region";
	})(Nn || (Nn = {}));
	var p1;
	(function(e) {
		function t(r, i, s, a, o, l) {
			const u = {
				startLine: r,
				endLine: i
			};
			return R.defined(s) && (u.startCharacter = s), R.defined(a) && (u.endCharacter = a), R.defined(o) && (u.kind = o), R.defined(l) && (u.collapsedText = l), u;
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && R.uinteger(i.startLine) && R.uinteger(i.startLine) && (R.undefined(i.startCharacter) || R.uinteger(i.startCharacter)) && (R.undefined(i.endCharacter) || R.uinteger(i.endCharacter)) && (R.undefined(i.kind) || R.string(i.kind));
		}
		e.is = n;
	})(p1 || (p1 = {}));
	var yi;
	(function(e) {
		function t(r, i) {
			return {
				location: r,
				message: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && Gt.is(i.location) && R.string(i.message);
		}
		e.is = n;
	})(yi || (yi = {}));
	var xe;
	(function(e) {
		e.Error = 1, e.Warning = 2, e.Information = 3, e.Hint = 4;
	})(xe || (xe = {}));
	var b1;
	(function(e) {
		e.Unnecessary = 1, e.Deprecated = 2;
	})(b1 || (b1 = {}));
	var v1;
	(function(e) {
		function t(n) {
			const r = n;
			return R.objectLiteral(r) && R.string(r.href);
		}
		e.is = t;
	})(v1 || (v1 = {}));
	var Xe;
	(function(e) {
		function t(r, i, s, a, o, l) {
			let u = {
				range: r,
				message: i
			};
			return R.defined(s) && (u.severity = s), R.defined(a) && (u.code = a), R.defined(o) && (u.source = o), R.defined(l) && (u.relatedInformation = l), u;
		}
		e.create = t;
		function n(r) {
			var i;
			let s = r;
			return R.defined(s) && z.is(s.range) && R.string(s.message) && (R.number(s.severity) || R.undefined(s.severity)) && (R.integer(s.code) || R.string(s.code) || R.undefined(s.code)) && (R.undefined(s.codeDescription) || R.string((i = s.codeDescription) === null || i === void 0 ? void 0 : i.href)) && (R.string(s.source) || R.undefined(s.source)) && (R.undefined(s.relatedInformation) || R.typedArray(s.relatedInformation, yi.is));
		}
		e.is = n;
	})(Xe || (Xe = {}));
	var Jt;
	(function(e) {
		function t(r, i, ...s) {
			let a = {
				title: r,
				command: i
			};
			return R.defined(s) && s.length > 0 && (a.arguments = s), a;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.string(i.title) && R.string(i.command);
		}
		e.is = n;
	})(Jt || (Jt = {}));
	var Be;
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
		function r(s) {
			return {
				range: s,
				newText: ""
			};
		}
		e.del = r;
		function i(s) {
			const a = s;
			return R.objectLiteral(a) && R.string(a.newText) && z.is(a.range);
		}
		e.is = i;
	})(Be || (Be = {}));
	var wi;
	(function(e) {
		function t(r, i, s) {
			const a = { label: r };
			return i !== void 0 && (a.needsConfirmation = i), s !== void 0 && (a.description = s), a;
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && R.string(i.label) && (R.boolean(i.needsConfirmation) || i.needsConfirmation === void 0) && (R.string(i.description) || i.description === void 0);
		}
		e.is = n;
	})(wi || (wi = {}));
	var Xt;
	(function(e) {
		function t(n) {
			const r = n;
			return R.string(r);
		}
		e.is = t;
	})(Xt || (Xt = {}));
	var y1;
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
		function r(s, a) {
			return {
				range: s,
				newText: "",
				annotationId: a
			};
		}
		e.del = r;
		function i(s) {
			const a = s;
			return Be.is(a) && (wi.is(a.annotationId) || Xt.is(a.annotationId));
		}
		e.is = i;
	})(y1 || (y1 = {}));
	var Li;
	(function(e) {
		function t(r, i) {
			return {
				textDocument: r,
				edits: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && Ai.is(i.textDocument) && Array.isArray(i.edits);
		}
		e.is = n;
	})(Li || (Li = {}));
	var Ni;
	(function(e) {
		function t(r, i, s) {
			let a = {
				kind: "create",
				uri: r
			};
			return i !== void 0 && (i.overwrite !== void 0 || i.ignoreIfExists !== void 0) && (a.options = i), s !== void 0 && (a.annotationId = s), a;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return i && i.kind === "create" && R.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || R.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || R.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || Xt.is(i.annotationId));
		}
		e.is = n;
	})(Ni || (Ni = {}));
	var Si;
	(function(e) {
		function t(r, i, s, a) {
			let o = {
				kind: "rename",
				oldUri: r,
				newUri: i
			};
			return s !== void 0 && (s.overwrite !== void 0 || s.ignoreIfExists !== void 0) && (o.options = s), a !== void 0 && (o.annotationId = a), o;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return i && i.kind === "rename" && R.string(i.oldUri) && R.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || R.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || R.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || Xt.is(i.annotationId));
		}
		e.is = n;
	})(Si || (Si = {}));
	var _i;
	(function(e) {
		function t(r, i, s) {
			let a = {
				kind: "delete",
				uri: r
			};
			return i !== void 0 && (i.recursive !== void 0 || i.ignoreIfNotExists !== void 0) && (a.options = i), s !== void 0 && (a.annotationId = s), a;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return i && i.kind === "delete" && R.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || R.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || R.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || Xt.is(i.annotationId));
		}
		e.is = n;
	})(_i || (_i = {}));
	var xi;
	(function(e) {
		function t(n) {
			let r = n;
			return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every((i) => R.string(i.kind) ? Ni.is(i) || Si.is(i) || _i.is(i) : Li.is(i)));
		}
		e.is = t;
	})(xi || (xi = {}));
	var w1;
	(function(e) {
		function t(r) {
			return { uri: r };
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.string(i.uri);
		}
		e.is = n;
	})(w1 || (w1 = {}));
	var L1;
	(function(e) {
		function t(r, i) {
			return {
				uri: r,
				version: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.string(i.uri) && R.integer(i.version);
		}
		e.is = n;
	})(L1 || (L1 = {}));
	var Ai;
	(function(e) {
		function t(r, i) {
			return {
				uri: r,
				version: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.string(i.uri) && (i.version === null || R.integer(i.version));
		}
		e.is = n;
	})(Ai || (Ai = {}));
	var N1;
	(function(e) {
		function t(r, i, s, a) {
			return {
				uri: r,
				languageId: i,
				version: s,
				text: a
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.string(i.uri) && R.string(i.languageId) && R.integer(i.version) && R.string(i.text);
		}
		e.is = n;
	})(N1 || (N1 = {}));
	var dt;
	(function(e) {
		e.PlainText = "plaintext", e.Markdown = "markdown";
		function t(n) {
			const r = n;
			return r === e.PlainText || r === e.Markdown;
		}
		e.is = t;
	})(dt || (dt = {}));
	var Sn;
	(function(e) {
		function t(n) {
			const r = n;
			return R.objectLiteral(n) && dt.is(r.kind) && R.string(r.value);
		}
		e.is = t;
	})(Sn || (Sn = {}));
	var Ae;
	(function(e) {
		e.Text = 1, e.Method = 2, e.Function = 3, e.Constructor = 4, e.Field = 5, e.Variable = 6, e.Class = 7, e.Interface = 8, e.Module = 9, e.Property = 10, e.Unit = 11, e.Value = 12, e.Enum = 13, e.Keyword = 14, e.Snippet = 15, e.Color = 16, e.File = 17, e.Reference = 18, e.Folder = 19, e.EnumMember = 20, e.Constant = 21, e.Struct = 22, e.Event = 23, e.Operator = 24, e.TypeParameter = 25;
	})(Ae || (Ae = {}));
	var oe;
	(function(e) {
		e.PlainText = 1, e.Snippet = 2;
	})(oe || (oe = {}));
	var S1;
	(function(e) {
		e.Deprecated = 1;
	})(S1 || (S1 = {}));
	var _1;
	(function(e) {
		function t(r, i, s) {
			return {
				newText: r,
				insert: i,
				replace: s
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return i && R.string(i.newText) && z.is(i.insert) && z.is(i.replace);
		}
		e.is = n;
	})(_1 || (_1 = {}));
	var x1;
	(function(e) {
		e.asIs = 1, e.adjustIndentation = 2;
	})(x1 || (x1 = {}));
	var A1;
	(function(e) {
		function t(n) {
			const r = n;
			return r && (R.string(r.detail) || r.detail === void 0) && (R.string(r.description) || r.description === void 0);
		}
		e.is = t;
	})(A1 || (A1 = {}));
	var Ri;
	(function(e) {
		function t(n) {
			return { label: n };
		}
		e.create = t;
	})(Ri || (Ri = {}));
	var R1;
	(function(e) {
		function t(n, r) {
			return {
				items: n || [],
				isIncomplete: !!r
			};
		}
		e.create = t;
	})(R1 || (R1 = {}));
	var rr;
	(function(e) {
		function t(r) {
			return r.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
		}
		e.fromPlainText = t;
		function n(r) {
			const i = r;
			return R.string(i) || R.objectLiteral(i) && R.string(i.language) && R.string(i.value);
		}
		e.is = n;
	})(rr || (rr = {}));
	var E1;
	(function(e) {
		function t(n) {
			let r = n;
			return !!r && R.objectLiteral(r) && (Sn.is(r.contents) || rr.is(r.contents) || R.typedArray(r.contents, rr.is)) && (n.range === void 0 || z.is(n.range));
		}
		e.is = t;
	})(E1 || (E1 = {}));
	var k1;
	(function(e) {
		function t(n, r) {
			return r ? {
				label: n,
				documentation: r
			} : { label: n };
		}
		e.create = t;
	})(k1 || (k1 = {}));
	var T1;
	(function(e) {
		function t(n, r, ...i) {
			let s = { label: n };
			return R.defined(r) && (s.documentation = r), R.defined(i) ? s.parameters = i : s.parameters = [], s;
		}
		e.create = t;
	})(T1 || (T1 = {}));
	var M1;
	(function(e) {
		e.Text = 1, e.Read = 2, e.Write = 3;
	})(M1 || (M1 = {}));
	var C1;
	(function(e) {
		function t(n, r) {
			let i = { range: n };
			return R.number(r) && (i.kind = r), i;
		}
		e.create = t;
	})(C1 || (C1 = {}));
	var Ue;
	(function(e) {
		e.File = 1, e.Module = 2, e.Namespace = 3, e.Package = 4, e.Class = 5, e.Method = 6, e.Property = 7, e.Field = 8, e.Constructor = 9, e.Enum = 10, e.Interface = 11, e.Function = 12, e.Variable = 13, e.Constant = 14, e.String = 15, e.Number = 16, e.Boolean = 17, e.Array = 18, e.Object = 19, e.Key = 20, e.Null = 21, e.EnumMember = 22, e.Struct = 23, e.Event = 24, e.Operator = 25, e.TypeParameter = 26;
	})(Ue || (Ue = {}));
	var P1;
	(function(e) {
		e.Deprecated = 1;
	})(P1 || (P1 = {}));
	var I1;
	(function(e) {
		function t(n, r, i, s, a) {
			let o = {
				name: n,
				kind: r,
				location: {
					uri: s,
					range: i
				}
			};
			return a && (o.containerName = a), o;
		}
		e.create = t;
	})(I1 || (I1 = {}));
	var D1;
	(function(e) {
		function t(n, r, i, s) {
			return s !== void 0 ? {
				name: n,
				kind: r,
				location: {
					uri: i,
					range: s
				}
			} : {
				name: n,
				kind: r,
				location: { uri: i }
			};
		}
		e.create = t;
	})(D1 || (D1 = {}));
	var F1;
	(function(e) {
		function t(r, i, s, a, o, l) {
			let u = {
				name: r,
				detail: i,
				kind: s,
				range: a,
				selectionRange: o
			};
			return l !== void 0 && (u.children = l), u;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return i && R.string(i.name) && R.number(i.kind) && z.is(i.range) && z.is(i.selectionRange) && (i.detail === void 0 || R.string(i.detail)) && (i.deprecated === void 0 || R.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
		}
		e.is = n;
	})(F1 || (F1 = {}));
	var V1;
	(function(e) {
		e.Empty = "", e.QuickFix = "quickfix", e.Refactor = "refactor", e.RefactorExtract = "refactor.extract", e.RefactorInline = "refactor.inline", e.RefactorRewrite = "refactor.rewrite", e.Source = "source", e.SourceOrganizeImports = "source.organizeImports", e.SourceFixAll = "source.fixAll";
	})(V1 || (V1 = {}));
	var ir;
	(function(e) {
		e.Invoked = 1, e.Automatic = 2;
	})(ir || (ir = {}));
	var $1;
	(function(e) {
		function t(r, i, s) {
			let a = { diagnostics: r };
			return i != null && (a.only = i), s != null && (a.triggerKind = s), a;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.typedArray(i.diagnostics, Xe.is) && (i.only === void 0 || R.typedArray(i.only, R.string)) && (i.triggerKind === void 0 || i.triggerKind === ir.Invoked || i.triggerKind === ir.Automatic);
		}
		e.is = n;
	})($1 || ($1 = {}));
	var O1;
	(function(e) {
		function t(r, i, s) {
			let a = { title: r }, o = !0;
			return typeof i == "string" ? (o = !1, a.kind = i) : Jt.is(i) ? a.command = i : a.edit = i, o && s !== void 0 && (a.kind = s), a;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return i && R.string(i.title) && (i.diagnostics === void 0 || R.typedArray(i.diagnostics, Xe.is)) && (i.kind === void 0 || R.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || Jt.is(i.command)) && (i.isPreferred === void 0 || R.boolean(i.isPreferred)) && (i.edit === void 0 || xi.is(i.edit));
		}
		e.is = n;
	})(O1 || (O1 = {}));
	var q1;
	(function(e) {
		function t(r, i) {
			let s = { range: r };
			return R.defined(i) && (s.data = i), s;
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && z.is(i.range) && (R.undefined(i.command) || Jt.is(i.command));
		}
		e.is = n;
	})(q1 || (q1 = {}));
	var B1;
	(function(e) {
		function t(r, i) {
			return {
				tabSize: r,
				insertSpaces: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && R.uinteger(i.tabSize) && R.boolean(i.insertSpaces);
		}
		e.is = n;
	})(B1 || (B1 = {}));
	var U1;
	(function(e) {
		function t(r, i, s) {
			return {
				range: r,
				target: i,
				data: s
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.defined(i) && z.is(i.range) && (R.undefined(i.target) || R.string(i.target));
		}
		e.is = n;
	})(U1 || (U1 = {}));
	var sr;
	(function(e) {
		function t(r, i) {
			return {
				range: r,
				parent: i
			};
		}
		e.create = t;
		function n(r) {
			let i = r;
			return R.objectLiteral(i) && z.is(i.range) && (i.parent === void 0 || e.is(i.parent));
		}
		e.is = n;
	})(sr || (sr = {}));
	var j1;
	(function(e) {
		e.namespace = "namespace", e.type = "type", e.class = "class", e.enum = "enum", e.interface = "interface", e.struct = "struct", e.typeParameter = "typeParameter", e.parameter = "parameter", e.variable = "variable", e.property = "property", e.enumMember = "enumMember", e.event = "event", e.function = "function", e.method = "method", e.macro = "macro", e.keyword = "keyword", e.modifier = "modifier", e.comment = "comment", e.string = "string", e.number = "number", e.regexp = "regexp", e.operator = "operator", e.decorator = "decorator";
	})(j1 || (j1 = {}));
	var W1;
	(function(e) {
		e.declaration = "declaration", e.definition = "definition", e.readonly = "readonly", e.static = "static", e.deprecated = "deprecated", e.abstract = "abstract", e.async = "async", e.modification = "modification", e.documentation = "documentation", e.defaultLibrary = "defaultLibrary";
	})(W1 || (W1 = {}));
	var z1;
	(function(e) {
		function t(n) {
			const r = n;
			return R.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
		}
		e.is = t;
	})(z1 || (z1 = {}));
	var H1;
	(function(e) {
		function t(r, i) {
			return {
				range: r,
				text: i
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return i != null && z.is(i.range) && R.string(i.text);
		}
		e.is = n;
	})(H1 || (H1 = {}));
	var G1;
	(function(e) {
		function t(r, i, s) {
			return {
				range: r,
				variableName: i,
				caseSensitiveLookup: s
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return i != null && z.is(i.range) && R.boolean(i.caseSensitiveLookup) && (R.string(i.variableName) || i.variableName === void 0);
		}
		e.is = n;
	})(G1 || (G1 = {}));
	var J1;
	(function(e) {
		function t(r, i) {
			return {
				range: r,
				expression: i
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return i != null && z.is(i.range) && (R.string(i.expression) || i.expression === void 0);
		}
		e.is = n;
	})(J1 || (J1 = {}));
	var X1;
	(function(e) {
		function t(r, i) {
			return {
				frameId: r,
				stoppedLocation: i
			};
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.defined(i) && z.is(r.stoppedLocation);
		}
		e.is = n;
	})(X1 || (X1 = {}));
	var Ei;
	(function(e) {
		e.Type = 1, e.Parameter = 2;
		function t(n) {
			return n === 1 || n === 2;
		}
		e.is = t;
	})(Ei || (Ei = {}));
	var ki;
	(function(e) {
		function t(r) {
			return { value: r };
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && (i.tooltip === void 0 || R.string(i.tooltip) || Sn.is(i.tooltip)) && (i.location === void 0 || Gt.is(i.location)) && (i.command === void 0 || Jt.is(i.command));
		}
		e.is = n;
	})(ki || (ki = {}));
	var Q1;
	(function(e) {
		function t(r, i, s) {
			const a = {
				position: r,
				label: i
			};
			return s !== void 0 && (a.kind = s), a;
		}
		e.create = t;
		function n(r) {
			const i = r;
			return R.objectLiteral(i) && ee.is(i.position) && (R.string(i.label) || R.typedArray(i.label, ki.is)) && (i.kind === void 0 || Ei.is(i.kind)) && i.textEdits === void 0 || R.typedArray(i.textEdits, Be.is) && (i.tooltip === void 0 || R.string(i.tooltip) || Sn.is(i.tooltip)) && (i.paddingLeft === void 0 || R.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || R.boolean(i.paddingRight));
		}
		e.is = n;
	})(Q1 || (Q1 = {}));
	var Z1;
	(function(e) {
		function t(n) {
			return {
				kind: "snippet",
				value: n
			};
		}
		e.createSnippet = t;
	})(Z1 || (Z1 = {}));
	var Y1;
	(function(e) {
		function t(n, r, i, s) {
			return {
				insertText: n,
				filterText: r,
				range: i,
				command: s
			};
		}
		e.create = t;
	})(Y1 || (Y1 = {}));
	var K1;
	(function(e) {
		function t(n) {
			return { items: n };
		}
		e.create = t;
	})(K1 || (K1 = {}));
	var el;
	(function(e) {
		e.Invoked = 0, e.Automatic = 1;
	})(el || (el = {}));
	var tl;
	(function(e) {
		function t(n, r) {
			return {
				range: n,
				text: r
			};
		}
		e.create = t;
	})(tl || (tl = {}));
	var nl;
	(function(e) {
		function t(n, r) {
			return {
				triggerKind: n,
				selectedCompletionInfo: r
			};
		}
		e.create = t;
	})(nl || (nl = {}));
	var rl;
	(function(e) {
		function t(n) {
			const r = n;
			return R.objectLiteral(r) && bi.is(r.uri) && R.string(r.name);
		}
		e.is = t;
	})(rl || (rl = {}));
	var il;
	(function(e) {
		function t(s, a, o, l) {
			return new Yh(s, a, o, l);
		}
		e.create = t;
		function n(s) {
			let a = s;
			return !!(R.defined(a) && R.string(a.uri) && (R.undefined(a.languageId) || R.string(a.languageId)) && R.uinteger(a.lineCount) && R.func(a.getText) && R.func(a.positionAt) && R.func(a.offsetAt));
		}
		e.is = n;
		function r(s, a) {
			let o = s.getText(), l = i(a, (f, h) => {
				let g = f.range.start.line - h.range.start.line;
				return g === 0 ? f.range.start.character - h.range.start.character : g;
			}), u = o.length;
			for (let f = l.length - 1; f >= 0; f--) {
				let h = l[f], g = s.offsetAt(h.range.start), m = s.offsetAt(h.range.end);
				if (m <= u) o = o.substring(0, g) + h.newText + o.substring(m, o.length);
				else throw new Error("Overlapping edit");
				u = g;
			}
			return o;
		}
		e.applyEdits = r;
		function i(s, a) {
			if (s.length <= 1) return s;
			const o = s.length / 2 | 0, l = s.slice(0, o), u = s.slice(o);
			i(l, a), i(u, a);
			let f = 0, h = 0, g = 0;
			for (; f < l.length && h < u.length;) a(l[f], u[h]) <= 0 ? s[g++] = l[f++] : s[g++] = u[h++];
			for (; f < l.length;) s[g++] = l[f++];
			for (; h < u.length;) s[g++] = u[h++];
			return s;
		}
	})(il || (il = {}));
	var Yh = class {
		constructor(e, t, n, r) {
			this._uri = e, this._languageId = t, this._version = n, this._content = r, this._lineOffsets = void 0;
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
				for (let r = 0; r < t.length; r++) {
					n && (e.push(r), n = !1);
					let i = t.charAt(r);
					n = i === "\r" || i === `
`, i === "\r" && r + 1 < t.length && t.charAt(r + 1) === `
` && r++;
				}
				n && t.length > 0 && e.push(t.length), this._lineOffsets = e;
			}
			return this._lineOffsets;
		}
		positionAt(e) {
			e = Math.max(Math.min(e, this._content.length), 0);
			let t = this.getLineOffsets(), n = 0, r = t.length;
			if (r === 0) return ee.create(0, e);
			for (; n < r;) {
				let s = Math.floor((n + r) / 2);
				t[s] > e ? r = s : n = s + 1;
			}
			let i = n - 1;
			return ee.create(i, e - t[i]);
		}
		offsetAt(e) {
			let t = this.getLineOffsets();
			if (e.line >= t.length) return this._content.length;
			if (e.line < 0) return 0;
			let n = t[e.line], r = e.line + 1 < t.length ? t[e.line + 1] : this._content.length;
			return Math.max(Math.min(n + e.character, r), n);
		}
		get lineCount() {
			return this.getLineOffsets().length;
		}
	}, R;
	(function(e) {
		const t = Object.prototype.toString;
		function n(m) {
			return typeof m < "u";
		}
		e.defined = n;
		function r(m) {
			return typeof m > "u";
		}
		e.undefined = r;
		function i(m) {
			return m === !0 || m === !1;
		}
		e.boolean = i;
		function s(m) {
			return t.call(m) === "[object String]";
		}
		e.string = s;
		function a(m) {
			return t.call(m) === "[object Number]";
		}
		e.number = a;
		function o(m, d, p) {
			return t.call(m) === "[object Number]" && d <= m && m <= p;
		}
		e.numberRange = o;
		function l(m) {
			return t.call(m) === "[object Number]" && -0x80000000 <= m && m <= 0x7fffffff;
		}
		e.integer = l;
		function u(m) {
			return t.call(m) === "[object Number]" && 0 <= m && m <= 0x7fffffff;
		}
		e.uinteger = u;
		function f(m) {
			return t.call(m) === "[object Function]";
		}
		e.func = f;
		function h(m) {
			return m !== null && typeof m == "object";
		}
		e.objectLiteral = h;
		function g(m, d) {
			return Array.isArray(m) && m.every(d);
		}
		e.typedArray = g;
	})(R || (R = {}));
	var sl = class Zi {
		constructor(t, n, r, i) {
			this._uri = t, this._languageId = n, this._version = r, this._content = i, this._lineOffsets = void 0;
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
				const n = this.offsetAt(t.start), r = this.offsetAt(t.end);
				return this._content.substring(n, r);
			}
			return this._content;
		}
		update(t, n) {
			for (let r of t) if (Zi.isIncremental(r)) {
				const i = ol(r.range), s = this.offsetAt(i.start), a = this.offsetAt(i.end);
				this._content = this._content.substring(0, s) + r.text + this._content.substring(a, this._content.length);
				const o = Math.max(i.start.line, 0), l = Math.max(i.end.line, 0);
				let u = this._lineOffsets;
				const f = al(r.text, !1, s);
				if (l - o === f.length) for (let g = 0, m = f.length; g < m; g++) u[g + o + 1] = f[g];
				else f.length < 1e4 ? u.splice(o + 1, l - o, ...f) : this._lineOffsets = u = u.slice(0, o + 1).concat(f, u.slice(l + 1));
				const h = r.text.length - (a - s);
				if (h !== 0) for (let g = o + 1 + f.length, m = u.length; g < m; g++) u[g] = u[g] + h;
			} else if (Zi.isFull(r)) this._content = r.text, this._lineOffsets = void 0;
			else throw new Error("Unknown change event received");
			this._version = n;
		}
		getLineOffsets() {
			return this._lineOffsets === void 0 && (this._lineOffsets = al(this._content, !0)), this._lineOffsets;
		}
		positionAt(t) {
			t = Math.max(Math.min(t, this._content.length), 0);
			let n = this.getLineOffsets(), r = 0, i = n.length;
			if (i === 0) return {
				line: 0,
				character: t
			};
			for (; r < i;) {
				let a = Math.floor((r + i) / 2);
				n[a] > t ? i = a : r = a + 1;
			}
			let s = r - 1;
			return {
				line: s,
				character: t - n[s]
			};
		}
		offsetAt(t) {
			let n = this.getLineOffsets();
			if (t.line >= n.length) return this._content.length;
			if (t.line < 0) return 0;
			let r = n[t.line], i = t.line + 1 < n.length ? n[t.line + 1] : this._content.length;
			return Math.max(Math.min(r + t.character, i), r);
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
	}, De;
	(function(e) {
		function t(i, s, a, o) {
			return new sl(i, s, a, o);
		}
		e.create = t;
		function n(i, s, a) {
			if (i instanceof sl) return i.update(s, a), i;
			throw new Error("TextDocument.update: document must be created by TextDocument.create");
		}
		e.update = n;
		function r(i, s) {
			let a = i.getText(), o = Ti(s.map(Kh), (f, h) => {
				let g = f.range.start.line - h.range.start.line;
				return g === 0 ? f.range.start.character - h.range.start.character : g;
			}), l = 0;
			const u = [];
			for (const f of o) {
				let h = i.offsetAt(f.range.start);
				if (h < l) throw new Error("Overlapping edit");
				h > l && u.push(a.substring(l, h)), f.newText.length && u.push(f.newText), l = i.offsetAt(f.range.end);
			}
			return u.push(a.substr(l)), u.join("");
		}
		e.applyEdits = r;
	})(De || (De = {}));
	function Ti(e, t) {
		if (e.length <= 1) return e;
		const n = e.length / 2 | 0, r = e.slice(0, n), i = e.slice(n);
		Ti(r, t), Ti(i, t);
		let s = 0, a = 0, o = 0;
		for (; s < r.length && a < i.length;) t(r[s], i[a]) <= 0 ? e[o++] = r[s++] : e[o++] = i[a++];
		for (; s < r.length;) e[o++] = r[s++];
		for (; a < i.length;) e[o++] = i[a++];
		return e;
	}
	function al(e, t, n = 0) {
		const r = t ? [n] : [];
		for (let i = 0; i < e.length; i++) {
			let s = e.charCodeAt(i);
			(s === 13 || s === 10) && (s === 13 && i + 1 < e.length && e.charCodeAt(i + 1) === 10 && i++, r.push(n + i + 1));
		}
		return r;
	}
	function ol(e) {
		const t = e.start, n = e.end;
		return t.line > n.line || t.line === n.line && t.character > n.character ? {
			start: n,
			end: t
		} : e;
	}
	function Kh(e) {
		const t = ol(e.range);
		return t !== e.range ? {
			newText: e.newText,
			range: t
		} : e;
	}
	var Q;
	(function(e) {
		e[e.Undefined = 0] = "Undefined", e[e.EnumValueMismatch = 1] = "EnumValueMismatch", e[e.Deprecated = 2] = "Deprecated", e[e.UnexpectedEndOfComment = 257] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 258] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 259] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 260] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 261] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 262] = "InvalidCharacter", e[e.PropertyExpected = 513] = "PropertyExpected", e[e.CommaExpected = 514] = "CommaExpected", e[e.ColonExpected = 515] = "ColonExpected", e[e.ValueExpected = 516] = "ValueExpected", e[e.CommaOrCloseBacketExpected = 517] = "CommaOrCloseBacketExpected", e[e.CommaOrCloseBraceExpected = 518] = "CommaOrCloseBraceExpected", e[e.TrailingComma = 519] = "TrailingComma", e[e.DuplicateKey = 520] = "DuplicateKey", e[e.CommentNotPermitted = 521] = "CommentNotPermitted", e[e.PropertyKeysMustBeDoublequoted = 528] = "PropertyKeysMustBeDoublequoted", e[e.SchemaResolveError = 768] = "SchemaResolveError", e[e.SchemaUnsupportedFeature = 769] = "SchemaUnsupportedFeature";
	})(Q || (Q = {}));
	var Fe;
	(function(e) {
		e[e.v3 = 3] = "v3", e[e.v4 = 4] = "v4", e[e.v6 = 6] = "v6", e[e.v7 = 7] = "v7", e[e.v2019_09 = 19] = "v2019_09", e[e.v2020_12 = 20] = "v2020_12";
	})(Fe || (Fe = {}));
	var Mi;
	(function(e) {
		e.LATEST = { textDocument: { completion: { completionItem: {
			documentationFormat: [dt.Markdown, dt.PlainText],
			commitCharactersSupport: !0,
			labelDetailsSupport: !0
		} } } };
	})(Mi || (Mi = {}));
	function C(...e) {
		const t = e[0];
		let n, r, i;
		if (typeof t == "string") n = t, r = t, e.splice(0, 1), i = !e || typeof e[0] != "object" ? e : e[0];
		else if (t instanceof Array) {
			const s = e.slice(1);
			if (t.length !== s.length + 1) throw new Error("expected a string as the first argument to l10n.t");
			let a = t[0];
			for (let o = 1; o < t.length; o++) a += `{${o - 1}}` + t[o];
			return C(a, ...s);
		} else r = t.message, n = r, t.comment && t.comment.length > 0 && (n += `/${Array.isArray(t.comment) ? t.comment.join("") : t.comment}`), i = t.args ?? {};
		return tf(r, i);
	}
	var ef = /{([^}]+)}/g;
	function tf(e, t) {
		return Object.keys(t).length === 0 ? e : e.replace(ef, (n, r) => t[r] ?? n);
	}
	const nf = {
		"color-hex": {
			errorMessage: C("Invalid color format. Use #RGB, #RGBA, #RRGGBB or #RRGGBBAA."),
			pattern: /^#([0-9A-Fa-f]{3,4}|([0-9A-Fa-f]{2}){3,4})$/
		},
		"date-time": {
			errorMessage: C("String is not a RFC3339 date-time."),
			pattern: /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])T([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]|60)(\.[0-9]+)?(Z|(\+|-)([01][0-9]|2[0-3]):([0-5][0-9]))$/i
		},
		date: {
			errorMessage: C("String is not a RFC3339 date."),
			pattern: /^(\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/i
		},
		time: {
			errorMessage: C("String is not a RFC3339 time."),
			pattern: /^([01][0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]|60)(\.[0-9]+)?(Z|(\+|-)([01][0-9]|2[0-3]):([0-5][0-9]))$/i
		},
		email: {
			errorMessage: C("String is not an e-mail address."),
			pattern: /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}))$/
		},
		hostname: {
			errorMessage: C("String is not a hostname."),
			pattern: /^(?=.{1,253}\.?$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*\.?$/i
		},
		ipv4: {
			errorMessage: C("String is not an IPv4 address."),
			pattern: /^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/
		},
		ipv6: {
			errorMessage: C("String is not an IPv6 address."),
			pattern: /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}))|:)))$/i
		}
	};
	var pt = class {
		constructor(e, t, n = 0) {
			this.offset = t, this.length = n, this.parent = e;
		}
		get children() {
			return [];
		}
		toString() {
			return "type: " + this.type + " (" + this.offset + "/" + this.length + ")" + (this.parent ? " parent: {" + this.parent.toString() + "}" : "");
		}
	}, rf = class extends pt {
		constructor(e, t) {
			super(e, t), this.type = "null", this.value = null;
		}
	}, ll = class extends pt {
		constructor(e, t, n) {
			super(e, n), this.type = "boolean", this.value = t;
		}
	}, sf = class extends pt {
		constructor(e, t) {
			super(e, t), this.type = "array", this.items = [];
		}
		get children() {
			return this.items;
		}
	}, af = class extends pt {
		constructor(e, t) {
			super(e, t), this.type = "number", this.isInteger = !0, this.value = NaN;
		}
	}, Ci = class extends pt {
		constructor(e, t, n) {
			super(e, t, n), this.type = "string", this.value = "";
		}
	}, of = class extends pt {
		constructor(e, t, n) {
			super(e, t), this.type = "property", this.colonOffset = -1, this.keyNode = n;
		}
		get children() {
			return this.valueNode ? [this.keyNode, this.valueNode] : [this.keyNode];
		}
	}, lf = class extends pt {
		constructor(e, t) {
			super(e, t), this.type = "object", this.properties = [];
		}
		get children() {
			return this.properties;
		}
	};
	function Re(e) {
		return qe(e) ? e ? {} : { not: {} } : e;
	}
	var ul;
	(function(e) {
		e[e.Key = 0] = "Key", e[e.Enum = 1] = "Enum";
	})(ul || (ul = {}));
	const uf = {
		"http://json-schema.org/draft-03/schema#": Fe.v3,
		"http://json-schema.org/draft-04/schema#": Fe.v4,
		"http://json-schema.org/draft-06/schema#": Fe.v6,
		"http://json-schema.org/draft-07/schema#": Fe.v7,
		"https://json-schema.org/draft/2019-09/schema": Fe.v2019_09,
		"https://json-schema.org/draft/2020-12/schema": Fe.v2020_12
	};
	var cl = class {
		constructor(e) {
			this.schemaDraft = e;
		}
	}, cf = class jl {
		constructor(t = -1, n) {
			this.focusOffset = t, this.exclude = n, this.schemas = [];
		}
		add(t) {
			this.schemas.push(t);
		}
		merge(t) {
			Array.prototype.push.apply(this.schemas, t.schemas);
		}
		include(t) {
			return (this.focusOffset === -1 || hl(t, this.focusOffset)) && t !== this.exclude;
		}
		newSub() {
			return new jl(-1, this.exclude);
		}
	}, _n = class {
		constructor() {}
		get schemas() {
			return [];
		}
		add(e) {}
		merge(e) {}
		include(e) {
			return !0;
		}
		newSub() {
			return this;
		}
	};
	_n.instance = new _n();
	var pe = class {
		constructor() {
			this.problems = [], this.propertiesMatches = 0, this.processedProperties = /* @__PURE__ */ new Set(), this.propertiesValueMatches = 0, this.primaryValueMatches = 0, this.enumValueMatch = !1, this.enumValues = void 0;
		}
		hasProblems() {
			return !!this.problems.length;
		}
		merge(e) {
			this.problems = this.problems.concat(e.problems), this.propertiesMatches += e.propertiesMatches, this.propertiesValueMatches += e.propertiesValueMatches, this.mergeProcessedProperties(e);
		}
		mergeEnumValues(e) {
			if (!this.enumValueMatch && !e.enumValueMatch && this.enumValues && e.enumValues) {
				this.enumValues = this.enumValues.concat(e.enumValues);
				for (const t of this.problems) t.code === Q.EnumValueMismatch && (t.message = C("Value is not accepted. Valid values: {0}.", this.enumValues.map((n) => JSON.stringify(n)).join(", ")));
			}
		}
		mergePropertyMatch(e) {
			this.problems = this.problems.concat(e.problems), this.propertiesMatches++, (e.enumValueMatch || !e.hasProblems() && e.propertiesMatches) && this.propertiesValueMatches++, e.enumValueMatch && e.enumValues && e.enumValues.length === 1 && this.primaryValueMatches++;
		}
		mergeProcessedProperties(e) {
			e.processedProperties.forEach((t) => this.processedProperties.add(t));
		}
		compare(e) {
			const t = this.hasProblems();
			return t !== e.hasProblems() ? t ? -1 : 1 : this.enumValueMatch !== e.enumValueMatch ? e.enumValueMatch ? -1 : 1 : this.primaryValueMatches !== e.primaryValueMatches ? this.primaryValueMatches - e.primaryValueMatches : this.propertiesValueMatches !== e.propertiesValueMatches ? this.propertiesValueMatches - e.propertiesValueMatches : this.propertiesMatches - e.propertiesMatches;
		}
	};
	function hf(e, t = []) {
		return new fl(e, t, []);
	}
	function bt(e) {
		return Xh(e);
	}
	function Pi(e) {
		return Jh(e);
	}
	function hl(e, t, n = !1) {
		return t >= e.offset && t < e.offset + e.length || n && t === e.offset + e.length;
	}
	var fl = class {
		constructor(e, t = [], n = []) {
			this.root = e, this.syntaxErrors = t, this.comments = n;
		}
		getNodeFromOffset(e, t = !1) {
			if (this.root) return Gh(this.root, e, t);
		}
		visit(e) {
			if (this.root) {
				const t = (n) => {
					let r = e(n);
					const i = n.children;
					if (Array.isArray(i)) for (let s = 0; s < i.length && r; s++) r = t(i[s]);
					return r;
				};
				t(this.root);
			}
		}
		validate(e, t, n = xe.Warning, r) {
			if (this.root && t) {
				const i = new pe();
				return he(this.root, t, i, _n.instance, new cl(r ?? ml(t))), i.problems.map((s) => {
					const a = z.create(e.positionAt(s.location.offset), e.positionAt(s.location.offset + s.location.length));
					return Xe.create(a, s.message, s.severity ?? n, s.code);
				});
			}
		}
		getMatchingSchemas(e, t = -1, n) {
			if (this.root && e) {
				const r = new cf(t, n), s = new cl(ml(e));
				return he(this.root, e, new pe(), r, s), r.schemas;
			}
			return [];
		}
	};
	function ml(e, t = Fe.v2020_12) {
		let n = e.$schema;
		return n ? uf[n] ?? t : t;
	}
	function he(e, t, n, r, i) {
		if (!e || !r.include(e)) return;
		if (e.type === "property") return he(e.valueNode, t, n, r, i);
		const s = e;
		switch (a(), s.type) {
			case "object":
				f(s);
				break;
			case "array":
				u(s);
				break;
			case "string":
				l(s);
				break;
			case "number": o(s);
		}
		r.add({
			node: s,
			schema: t
		});
		function a() {
			function h(L) {
				return s.type === L || L === "integer" && s.type === "number" && s.isInteger;
			}
			if (Array.isArray(t.type) ? t.type.some(h) || n.problems.push({
				location: {
					offset: s.offset,
					length: s.length
				},
				message: t.errorMessage || C("Incorrect type. Expected one of {0}.", t.type.join(", "))
			}) : t.type && (h(t.type) || n.problems.push({
				location: {
					offset: s.offset,
					length: s.length
				},
				message: t.errorMessage || C("Incorrect type. Expected \"{0}\".", t.type)
			})), Array.isArray(t.allOf)) for (const L of t.allOf) {
				const b = new pe(), S = r.newSub();
				he(s, Re(L), b, S, i), n.merge(b), r.merge(S);
			}
			const g = Re(t.not);
			if (g) {
				const L = new pe(), b = r.newSub();
				he(s, g, L, b, i), L.hasProblems() || n.problems.push({
					location: {
						offset: s.offset,
						length: s.length
					},
					message: t.errorMessage || C("Matches a schema that is not allowed.")
				});
				for (const S of b.schemas) S.inverted = !S.inverted, r.add(S);
			}
			const m = (L, b) => {
				const S = [];
				let y;
				for (const _ of L) {
					const N = Re(_), A = new pe(), P = r.newSub();
					if (he(s, N, A, P, i), A.hasProblems() || S.push(N), !y) y = {
						schema: N,
						validationResult: A,
						matchingSchemas: P
					};
					else if (!b && !A.hasProblems() && !y.validationResult.hasProblems()) y.matchingSchemas.merge(P), y.validationResult.propertiesMatches += A.propertiesMatches, y.validationResult.propertiesValueMatches += A.propertiesValueMatches, y.validationResult.mergeProcessedProperties(A);
					else {
						const V = A.compare(y.validationResult);
						V > 0 ? y = {
							schema: N,
							validationResult: A,
							matchingSchemas: P
						} : V === 0 && (y.matchingSchemas.merge(P), y.validationResult.mergeEnumValues(A));
					}
				}
				return S.length > 1 && b && n.problems.push({
					location: {
						offset: s.offset,
						length: 1
					},
					message: C("Matches multiple schemas when only one must validate.")
				}), y && (n.merge(y.validationResult), r.merge(y.matchingSchemas)), S.length;
			};
			Array.isArray(t.anyOf) && m(t.anyOf, !1), Array.isArray(t.oneOf) && m(t.oneOf, !0);
			const d = (L) => {
				const b = new pe(), S = r.newSub();
				he(s, Re(L), b, S, i), n.merge(b), r.merge(S);
			}, p = (L, b, S) => {
				const y = Re(L), _ = new pe(), N = r.newSub();
				he(s, y, _, N, i), r.merge(N), n.mergeProcessedProperties(_), _.hasProblems() ? S && d(S) : b && d(b);
			}, v = Re(t.if);
			if (v && p(v, Re(t.then), Re(t.else)), Array.isArray(t.enum)) {
				const L = bt(s);
				let b = !1;
				for (const S of t.enum) if (Ht(L, S)) {
					b = !0;
					break;
				}
				n.enumValues = t.enum, n.enumValueMatch = b, b || n.problems.push({
					location: {
						offset: s.offset,
						length: s.length
					},
					code: Q.EnumValueMismatch,
					message: t.errorMessage || C("Value is not accepted. Valid values: {0}.", t.enum.map((S) => JSON.stringify(S)).join(", "))
				});
			}
			if (Ie(t.const)) Ht(bt(s), t.const) ? n.enumValueMatch = !0 : (n.problems.push({
				location: {
					offset: s.offset,
					length: s.length
				},
				code: Q.EnumValueMismatch,
				message: t.errorMessage || C("Value must be {0}.", JSON.stringify(t.const))
			}), n.enumValueMatch = !1), n.enumValues = [t.const];
			let w = t.deprecationMessage;
			if (w || t.deprecated) {
				w = w || C("Value is deprecated");
				let L = s.parent?.type === "property" ? s.parent : s;
				n.problems.push({
					location: {
						offset: L.offset,
						length: L.length
					},
					severity: xe.Warning,
					message: w,
					code: Q.Deprecated
				});
			}
		}
		function o(h) {
			const g = h.value;
			function m(S) {
				const y = /^(-?\d+)(?:\.(\d+))?(?:e([-+]\d+))?$/.exec(S.toString());
				return y && {
					value: Number(y[1] + (y[2] || "")),
					multiplier: (y[2]?.length || 0) - (parseInt(y[3]) || 0)
				};
			}
			if (de(t.multipleOf)) {
				let S = -1;
				if (Number.isInteger(t.multipleOf)) S = g % t.multipleOf;
				else {
					let y = m(t.multipleOf), _ = m(g);
					if (y && _) {
						const N = 10 ** Math.abs(_.multiplier - y.multiplier);
						_.multiplier < y.multiplier ? _.value *= N : y.value *= N, S = _.value % y.value;
					}
				}
				S !== 0 && n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: C("Value is not divisible by {0}.", t.multipleOf)
				});
			}
			function d(S, y) {
				if (de(y)) return y;
				if (qe(y) && y) return S;
			}
			function p(S, y) {
				if (!qe(y) || !y) return S;
			}
			const v = d(t.minimum, t.exclusiveMinimum);
			de(v) && g <= v && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Value is below the exclusive minimum of {0}.", v)
			});
			const w = d(t.maximum, t.exclusiveMaximum);
			de(w) && g >= w && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Value is above the exclusive maximum of {0}.", w)
			});
			const L = p(t.minimum, t.exclusiveMinimum);
			de(L) && g < L && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Value is below the minimum of {0}.", L)
			});
			const b = p(t.maximum, t.exclusiveMaximum);
			de(b) && g > b && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Value is above the maximum of {0}.", b)
			});
		}
		function l(h) {
			if (de(t.minLength) && c1(h.value) < t.minLength && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("String is shorter than the minimum length of {0}.", t.minLength)
			}), de(t.maxLength) && c1(h.value) > t.maxLength && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("String is longer than the maximum length of {0}.", t.maxLength)
			}), u1(t.pattern) && (tr(t.pattern)?.test(h.value) || n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: t.patternErrorMessage || t.errorMessage || C("String does not match the pattern of \"{0}\".", t.pattern)
			})), t.format) switch (t.format) {
				case "uri":
				case "uri-reference":
					{
						let m;
						if (!h.value) m = C("URI expected.");
						else {
							const d = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/.exec(h.value);
							d ? !d[2] && t.format === "uri" && (m = C("URI with a scheme is expected.")) : m = C("URI is expected.");
						}
						m && n.problems.push({
							location: {
								offset: h.offset,
								length: h.length
							},
							message: t.patternErrorMessage || t.errorMessage || C("String is not a URI: {0}", m)
						});
					}
					break;
				case "color-hex":
				case "date-time":
				case "date":
				case "time":
				case "email":
				case "hostname":
				case "ipv4":
				case "ipv6":
					const g = nf[t.format];
					(!h.value || !g.pattern.exec(h.value)) && n.problems.push({
						location: {
							offset: h.offset,
							length: h.length
						},
						message: t.patternErrorMessage || t.errorMessage || g.errorMessage
					});
			}
		}
		function u(h) {
			let g, m;
			i.schemaDraft >= Fe.v2020_12 ? (g = t.prefixItems, m = Array.isArray(t.items) ? void 0 : t.items) : (g = Array.isArray(t.items) ? t.items : void 0, m = Array.isArray(t.items) ? t.additionalItems : t.items);
			let d = 0;
			if (g !== void 0) {
				const L = Math.min(g.length, h.items.length);
				for (; d < L; d++) {
					const b = Re(g[d]), S = new pe(), y = h.items[d];
					y && (he(y, b, S, r, i), n.mergePropertyMatch(S)), n.processedProperties.add(String(d));
				}
			}
			if (m !== void 0 && d < h.items.length) if (typeof m == "boolean") for (m === !1 && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Array has too many items according to schema. Expected {0} or fewer.", d)
			}); d < h.items.length; d++) n.processedProperties.add(String(d)), n.propertiesValueMatches++;
			else for (; d < h.items.length; d++) {
				const L = new pe();
				he(h.items[d], m, L, r, i), n.mergePropertyMatch(L), n.processedProperties.add(String(d));
			}
			const p = Re(t.contains);
			if (p) {
				let L = 0;
				for (let b = 0; b < h.items.length; b++) {
					const S = h.items[b], y = new pe();
					he(S, p, y, _n.instance, i), y.hasProblems() || (L++, i.schemaDraft >= Fe.v2020_12 && n.processedProperties.add(String(b)));
				}
				L === 0 && !de(t.minContains) && n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: t.errorMessage || C("Array does not contain required item.")
				}), de(t.minContains) && L < t.minContains && n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: t.errorMessage || C("Array has too few items that match the contains contraint. Expected {0} or more.", t.minContains)
				}), de(t.maxContains) && L > t.maxContains && n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: t.errorMessage || C("Array has too many items that match the contains contraint. Expected {0} or less.", t.maxContains)
				});
			}
			const v = t.unevaluatedItems;
			if (v !== void 0) for (let L = 0; L < h.items.length; L++) {
				if (!n.processedProperties.has(String(L))) if (v === !1) n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: C("Item does not match any validation rule from the array.")
				});
				else {
					const b = new pe();
					he(h.items[L], t.unevaluatedItems, b, r, i), n.mergePropertyMatch(b);
				}
				n.processedProperties.add(String(L)), n.propertiesValueMatches++;
			}
			if (de(t.minItems) && h.items.length < t.minItems && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Array has too few items. Expected {0} or more.", t.minItems)
			}), de(t.maxItems) && h.items.length > t.maxItems && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Array has too many items. Expected {0} or fewer.", t.maxItems)
			}), t.uniqueItems === !0) {
				let b = function() {
					for (let S = 0; S < L.length - 1; S++) {
						const y = L[S];
						for (let _ = S + 1; _ < L.length; _++) if (Ht(y, L[_])) return !0;
					}
					return !1;
				};
				const L = bt(h);
				b() && n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: C("Array has duplicate items.")
				});
			}
		}
		function f(h) {
			const g = Object.create(null), m = /* @__PURE__ */ new Set();
			for (const b of h.properties) {
				const S = b.keyNode.value;
				g[S] = b.valueNode, m.add(S);
			}
			if (Array.isArray(t.required)) {
				for (const b of t.required) if (!g[b]) {
					const S = h.parent && h.parent.type === "property" && h.parent.keyNode, y = S ? {
						offset: S.offset,
						length: S.length
					} : {
						offset: h.offset,
						length: 1
					};
					n.problems.push({
						location: y,
						message: C("Missing property \"{0}\".", b)
					});
				}
			}
			const d = (b) => {
				m.delete(b), n.processedProperties.add(b);
			};
			if (t.properties) for (const b of Object.keys(t.properties)) {
				d(b);
				const S = t.properties[b], y = g[b];
				if (y) if (qe(S)) if (S) n.propertiesMatches++, n.propertiesValueMatches++;
				else {
					const _ = y.parent;
					n.problems.push({
						location: {
							offset: _.keyNode.offset,
							length: _.keyNode.length
						},
						message: t.errorMessage || C("Property {0} is not allowed.", b)
					});
				}
				else {
					const _ = new pe();
					he(y, S, _, r, i), n.mergePropertyMatch(_);
				}
			}
			if (t.patternProperties) for (const b of Object.keys(t.patternProperties)) {
				const S = tr(b);
				if (S) {
					const y = [];
					for (const _ of m) if (S.test(_)) {
						y.push(_);
						const N = g[_];
						if (N) {
							const A = t.patternProperties[b];
							if (qe(A)) if (A) n.propertiesMatches++, n.propertiesValueMatches++;
							else {
								const P = N.parent;
								n.problems.push({
									location: {
										offset: P.keyNode.offset,
										length: P.keyNode.length
									},
									message: t.errorMessage || C("Property {0} is not allowed.", _)
								});
							}
							else {
								const P = new pe();
								he(N, A, P, r, i), n.mergePropertyMatch(P);
							}
						}
					}
					y.forEach(d);
				}
			}
			const p = t.additionalProperties;
			if (p !== void 0) for (const b of m) {
				d(b);
				const S = g[b];
				if (S) {
					if (p === !1) {
						const y = S.parent;
						n.problems.push({
							location: {
								offset: y.keyNode.offset,
								length: y.keyNode.length
							},
							message: t.errorMessage || C("Property {0} is not allowed.", b)
						});
					} else if (p !== !0) {
						const y = new pe();
						he(S, p, y, r, i), n.mergePropertyMatch(y);
					}
				}
			}
			const v = t.unevaluatedProperties;
			if (v !== void 0) {
				const b = [];
				for (const S of m) if (!n.processedProperties.has(S)) {
					b.push(S);
					const y = g[S];
					if (y) {
						if (v === !1) {
							const _ = y.parent;
							n.problems.push({
								location: {
									offset: _.keyNode.offset,
									length: _.keyNode.length
								},
								message: t.errorMessage || C("Property {0} is not allowed.", S)
							});
						} else if (v !== !0) {
							const _ = new pe();
							he(y, v, _, r, i), n.mergePropertyMatch(_);
						}
					}
				}
				b.forEach(d);
			}
			if (de(t.maxProperties) && h.properties.length > t.maxProperties && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Object has more properties than limit of {0}.", t.maxProperties)
			}), de(t.minProperties) && h.properties.length < t.minProperties && n.problems.push({
				location: {
					offset: h.offset,
					length: h.length
				},
				message: C("Object has fewer properties than the required number of {0}", t.minProperties)
			}), t.dependentRequired) for (const b in t.dependentRequired) {
				const S = g[b], y = t.dependentRequired[b];
				S && Array.isArray(y) && L(b, y);
			}
			if (t.dependentSchemas) for (const b in t.dependentSchemas) {
				const S = g[b], y = t.dependentSchemas[b];
				S && nt(y) && L(b, y);
			}
			if (t.dependencies) for (const b in t.dependencies) g[b] && L(b, t.dependencies[b]);
			const w = Re(t.propertyNames);
			if (w) for (const b of h.properties) {
				const S = b.keyNode;
				S && he(S, w, n, _n.instance, i);
			}
			function L(b, S) {
				if (Array.isArray(S)) for (const y of S) g[y] ? n.propertiesValueMatches++ : n.problems.push({
					location: {
						offset: h.offset,
						length: h.length
					},
					message: C("Object is missing property {0} required by property {1}.", y, b)
				});
				else {
					const y = Re(S);
					if (y) {
						const _ = new pe();
						he(h, y, _, r, i), n.mergePropertyMatch(_);
					}
				}
			}
		}
	}
	function ff(e, t) {
		const n = [];
		let r = -1;
		const i = e.getText(), s = gt(i, !1), a = t && t.collectComments ? [] : void 0;
		function o() {
			for (;;) {
				const y = s.scan();
				switch (f(), y) {
					case 12:
					case 13:
						Array.isArray(a) && a.push(z.create(e.positionAt(s.getTokenOffset()), e.positionAt(s.getTokenOffset() + s.getTokenLength())));
						break;
					case 15:
					case 14: break;
					default: return y;
				}
			}
		}
		function l(y, _, N, A, P = xe.Error) {
			if (n.length === 0 || N !== r) {
				const V = z.create(e.positionAt(N), e.positionAt(A));
				n.push(Xe.create(V, y, P, _, e.languageId)), r = N;
			}
		}
		function u(y, _, N = void 0, A = [], P = []) {
			let V = s.getTokenOffset(), k = s.getTokenOffset() + s.getTokenLength();
			if (V === k && V > 0) {
				for (V--; V > 0 && /\s/.test(i.charAt(V));) V--;
				k = V + 1;
			}
			if (l(y, _, V, k), N && h(N, !1), A.length + P.length > 0) {
				let E = s.getToken();
				for (; E !== 17;) {
					if (A.indexOf(E) !== -1) {
						o();
						break;
					} else if (P.indexOf(E) !== -1) break;
					E = o();
				}
			}
			return N;
		}
		function f() {
			switch (s.getTokenError()) {
				case 4: return u(C("Invalid unicode sequence in string."), Q.InvalidUnicode), !0;
				case 5: return u(C("Invalid escape character in string."), Q.InvalidEscapeCharacter), !0;
				case 3: return u(C("Unexpected end of number."), Q.UnexpectedEndOfNumber), !0;
				case 1: return u(C("Unexpected end of comment."), Q.UnexpectedEndOfComment), !0;
				case 2: return u(C("Unexpected end of string."), Q.UnexpectedEndOfString), !0;
				case 6: return u(C("Invalid characters in string. Control characters must be escaped."), Q.InvalidCharacter), !0;
			}
			return !1;
		}
		function h(y, _) {
			return y.length = s.getTokenOffset() + s.getTokenLength() - y.offset, _ && o(), y;
		}
		function g(y) {
			if (s.getToken() !== 3) return;
			const _ = new sf(y, s.getTokenOffset());
			o();
			let N = !1;
			for (; s.getToken() !== 4 && s.getToken() !== 17;) {
				if (s.getToken() === 5) {
					N || u(C("Value expected"), Q.ValueExpected);
					const P = s.getTokenOffset();
					if (o(), s.getToken() === 4) {
						N && l(C("Trailing comma"), Q.TrailingComma, P, P + 1);
						continue;
					}
				} else N && u(C("Expected comma"), Q.CommaExpected);
				const A = b(_);
				A ? _.items.push(A) : u(C("Value expected"), Q.ValueExpected, void 0, [], [4, 5]), N = !0;
			}
			return s.getToken() !== 4 ? u(C("Expected comma or closing bracket"), Q.CommaOrCloseBacketExpected, _) : h(_, !0);
		}
		const m = new Ci(void 0, 0, 0);
		function d(y, _) {
			const N = new of(y, s.getTokenOffset(), m);
			let A = v(N);
			if (!A) if (s.getToken() === 16) {
				u(C("Property keys must be doublequoted"), Q.PropertyKeysMustBeDoublequoted);
				const V = new Ci(N, s.getTokenOffset(), s.getTokenLength());
				V.value = s.getTokenValue(), A = V, o();
			} else return;
			if (N.keyNode = A, A.value !== "//") {
				const V = _[A.value];
				V ? (l(C("Duplicate object key"), Q.DuplicateKey, N.keyNode.offset, N.keyNode.offset + N.keyNode.length, xe.Warning), nt(V) && l(C("Duplicate object key"), Q.DuplicateKey, V.keyNode.offset, V.keyNode.offset + V.keyNode.length, xe.Warning), _[A.value] = !0) : _[A.value] = N;
			}
			if (s.getToken() === 6) N.colonOffset = s.getTokenOffset(), o();
			else if (u(C("Colon expected"), Q.ColonExpected), s.getToken() === 10 && e.positionAt(A.offset + A.length).line < e.positionAt(s.getTokenOffset()).line) return N.length = A.length, N;
			const P = b(N);
			return P ? (N.valueNode = P, N.length = P.offset + P.length - N.offset, N) : u(C("Value expected"), Q.ValueExpected, N, [], [2, 5]);
		}
		function p(y) {
			if (s.getToken() !== 1) return;
			const _ = new lf(y, s.getTokenOffset()), N = Object.create(null);
			o();
			let A = !1;
			for (; s.getToken() !== 2 && s.getToken() !== 17;) {
				if (s.getToken() === 5) {
					A || u(C("Property expected"), Q.PropertyExpected);
					const V = s.getTokenOffset();
					if (o(), s.getToken() === 2) {
						A && l(C("Trailing comma"), Q.TrailingComma, V, V + 1);
						continue;
					}
				} else A && u(C("Expected comma"), Q.CommaExpected);
				const P = d(_, N);
				P ? _.properties.push(P) : u(C("Property expected"), Q.PropertyExpected, void 0, [], [2, 5]), A = !0;
			}
			return s.getToken() !== 2 ? u(C("Expected comma or closing brace"), Q.CommaOrCloseBraceExpected, _) : h(_, !0);
		}
		function v(y) {
			if (s.getToken() !== 10) return;
			const _ = new Ci(y, s.getTokenOffset());
			return _.value = s.getTokenValue(), h(_, !0);
		}
		function w(y) {
			if (s.getToken() !== 11) return;
			const _ = new af(y, s.getTokenOffset());
			if (s.getTokenError() === 0) {
				const N = s.getTokenValue();
				try {
					const A = JSON.parse(N);
					if (!de(A)) return u(C("Invalid number format."), Q.Undefined, _);
					_.value = A;
				} catch {
					return u(C("Invalid number format."), Q.Undefined, _);
				}
				_.isInteger = N.indexOf(".") === -1;
			}
			return h(_, !0);
		}
		function L(y) {
			switch (s.getToken()) {
				case 7: return h(new rf(y, s.getTokenOffset()), !0);
				case 8: return h(new ll(y, !0, s.getTokenOffset()), !0);
				case 9: return h(new ll(y, !1, s.getTokenOffset()), !0);
				default: return;
			}
		}
		function b(y) {
			return g(y) || p(y) || v(y) || w(y) || L(y);
		}
		let S;
		return o() !== 17 && (S = b(S), S ? s.getToken() !== 17 && u(C("End of file expected."), Q.Undefined) : u(C("Expected a JSON object, array or literal."), Q.Undefined)), new fl(S, n, a);
	}
	function Ii(e, t, n) {
		if (e !== null && typeof e == "object") {
			const r = t + "	";
			if (Array.isArray(e)) {
				if (e.length === 0) return "[]";
				let i = `[
`;
				for (let s = 0; s < e.length; s++) i += r + Ii(e[s], r, n), s < e.length - 1 && (i += ","), i += `
`;
				return i += t + "]", i;
			} else {
				const i = Object.keys(e);
				if (i.length === 0) return "{}";
				let s = `{
`;
				for (let a = 0; a < i.length; a++) {
					const o = i[a];
					s += r + JSON.stringify(o) + ": " + Ii(e[o], r, n), a < i.length - 1 && (s += ","), s += `
`;
				}
				return s += t + "}", s;
			}
		}
		return n(e);
	}
	var mf = class {
		constructor(e, t = [], n = Promise, r = {}) {
			this.schemaService = e, this.contributions = t, this.promiseConstructor = n, this.clientCapabilities = r;
		}
		doResolve(e) {
			for (let t = this.contributions.length - 1; t >= 0; t--) {
				const n = this.contributions[t].resolveCompletion;
				if (n) {
					const r = n(e);
					if (r) return r;
				}
			}
			return this.promiseConstructor.resolve(e);
		}
		doComplete(e, t, n) {
			const r = {
				items: [],
				isIncomplete: !1
			}, i = e.getText(), s = e.offsetAt(t);
			let a = n.getNodeFromOffset(s, !0);
			if (this.isInComment(e, a ? a.offset : 0, s)) return Promise.resolve(r);
			if (a && s === a.offset + a.length && s > 0) {
				const h = i[s - 1];
				(a.type === "object" && h === "}" || a.type === "array" && h === "]") && (a = a.parent);
			}
			const o = this.getCurrentWord(e, s);
			let l;
			if (a && (a.type === "string" || a.type === "number" || a.type === "boolean" || a.type === "null")) l = z.create(e.positionAt(a.offset), e.positionAt(a.offset + a.length));
			else {
				let h = s - o.length;
				h > 0 && i[h - 1] === "\"" && h--, l = z.create(e.positionAt(h), t);
			}
			const u = /* @__PURE__ */ new Map(), f = {
				add: (h) => {
					let g = h.label;
					const m = u.get(g);
					if (m) m.documentation || (m.documentation = h.documentation), m.detail || (m.detail = h.detail), m.labelDetails || (m.labelDetails = h.labelDetails);
					else {
						if (g = g.replace(/[\n]/g, "↵"), g.length > 60) {
							const d = g.substr(0, 57).trim() + "...";
							u.has(d) || (g = d);
						}
						h.textEdit = Be.replace(l, h.insertText), h.label = g, u.set(g, h), r.items.push(h);
					}
				},
				setAsIncomplete: () => {
					r.isIncomplete = !0;
				},
				error: (h) => {
					console.error(h);
				},
				getNumberOfProposals: () => r.items.length
			};
			return this.schemaService.getSchemaForResource(e.uri, n).then((h) => {
				const g = [];
				let m = !0, d = "", p;
				if (a && a.type === "string") {
					const w = a.parent;
					w && w.type === "property" && w.keyNode === a && (m = !w.valueNode, p = w, d = i.substr(a.offset + 1, a.length - 2), w && (a = w.parent));
				}
				if (a && a.type === "object") {
					if (a.offset === s) return r;
					a.properties.forEach((b) => {
						(!p || p !== b) && u.set(b.keyNode.value, Ri.create("__"));
					});
					let w = "";
					m && (w = this.evaluateSeparatorAfter(e, e.offsetAt(l.end))), h ? this.getPropertyCompletions(h, n, a, m, w, f) : this.getSchemaLessPropertyCompletions(n, a, d, f);
					const L = Pi(a);
					this.contributions.forEach((b) => {
						const S = b.collectPropertyCompletions(e.uri, L, o, m, w === "", f);
						S && g.push(S);
					}), !h && o.length > 0 && i.charAt(s - o.length - 1) !== "\"" && (f.add({
						kind: Ae.Property,
						label: this.getLabelForValue(o),
						insertText: this.getInsertTextForProperty(o, void 0, !1, w),
						insertTextFormat: oe.Snippet,
						documentation: ""
					}), f.setAsIncomplete());
				}
				const v = {};
				return h ? this.getValueCompletions(h, n, a, s, e, f, v) : this.getSchemaLessValueCompletions(n, a, s, e, f), this.contributions.length > 0 && this.getContributedValueCompletions(n, a, s, e, f, g), this.promiseConstructor.all(g).then(() => {
					if (f.getNumberOfProposals() === 0) {
						let w = s;
						a && (a.type === "string" || a.type === "number" || a.type === "boolean" || a.type === "null") && (w = a.offset + a.length);
						const L = this.evaluateSeparatorAfter(e, w);
						this.addFillerValueCompletions(v, L, f);
					}
					return r;
				});
			});
		}
		getPropertyCompletions(e, t, n, r, i, s) {
			t.getMatchingSchemas(e.schema, n.offset).forEach((a) => {
				if (a.node === n && !a.inverted) {
					const o = a.schema.properties;
					o && Object.keys(o).forEach((u) => {
						const f = o[u];
						if (typeof f == "object" && !f.deprecationMessage && !f.doNotSuggest) {
							const h = {
								kind: Ae.Property,
								label: u,
								insertText: this.getInsertTextForProperty(u, f, r, i),
								insertTextFormat: oe.Snippet,
								filterText: this.getFilterTextForValue(u),
								documentation: this.fromMarkup(f.markdownDescription) || f.description || ""
							};
							f.suggestSortText !== void 0 && (h.sortText = f.suggestSortText), h.insertText && Ln(h.insertText, `$1${i}`) && (h.command = {
								title: "Suggest",
								command: "editor.action.triggerSuggest"
							}), s.add(h);
						}
					});
					const l = a.schema.propertyNames;
					if (typeof l == "object" && !l.deprecationMessage && !l.doNotSuggest) {
						const u = (f, h = void 0) => {
							const g = {
								kind: Ae.Property,
								label: f,
								insertText: this.getInsertTextForProperty(f, void 0, r, i),
								insertTextFormat: oe.Snippet,
								filterText: this.getFilterTextForValue(f),
								documentation: h || this.fromMarkup(l.markdownDescription) || l.description || ""
							};
							l.suggestSortText !== void 0 && (g.sortText = l.suggestSortText), g.insertText && Ln(g.insertText, `$1${i}`) && (g.command = {
								title: "Suggest",
								command: "editor.action.triggerSuggest"
							}), s.add(g);
						};
						if (l.enum) for (let f = 0; f < l.enum.length; f++) {
							let h;
							l.markdownEnumDescriptions && f < l.markdownEnumDescriptions.length ? h = this.fromMarkup(l.markdownEnumDescriptions[f]) : l.enumDescriptions && f < l.enumDescriptions.length && (h = l.enumDescriptions[f]), u(l.enum[f], h);
						}
						l.const && u(l.const);
					}
				}
			});
		}
		getSchemaLessPropertyCompletions(e, t, n, r) {
			const i = (s) => {
				s.properties.forEach((a) => {
					const o = a.keyNode.value;
					r.add({
						kind: Ae.Property,
						label: o,
						insertText: this.getInsertTextForValue(o, ""),
						insertTextFormat: oe.Snippet,
						filterText: this.getFilterTextForValue(o),
						documentation: ""
					});
				});
			};
			if (t.parent) if (t.parent.type === "property") {
				const s = t.parent.keyNode.value;
				e.visit((a) => (a.type === "property" && a !== t.parent && a.keyNode.value === s && a.valueNode && a.valueNode.type === "object" && i(a.valueNode), !0));
			} else t.parent.type === "array" && t.parent.items.forEach((s) => {
				s.type === "object" && s !== t && i(s);
			});
			else t.type === "object" && r.add({
				kind: Ae.Property,
				label: "$schema",
				insertText: this.getInsertTextForProperty("$schema", void 0, !0, ""),
				insertTextFormat: oe.Snippet,
				documentation: "",
				filterText: this.getFilterTextForValue("$schema")
			});
		}
		getSchemaLessValueCompletions(e, t, n, r, i) {
			let s = n;
			if (t && (t.type === "string" || t.type === "number" || t.type === "boolean" || t.type === "null") && (s = t.offset + t.length, t = t.parent), !t) {
				i.add({
					kind: this.getSuggestionKind("object"),
					label: "Empty object",
					insertText: this.getInsertTextForValue({}, ""),
					insertTextFormat: oe.Snippet,
					documentation: ""
				}), i.add({
					kind: this.getSuggestionKind("array"),
					label: "Empty array",
					insertText: this.getInsertTextForValue([], ""),
					insertTextFormat: oe.Snippet,
					documentation: ""
				});
				return;
			}
			const a = this.evaluateSeparatorAfter(r, s), o = (l) => {
				l.parent && !hl(l.parent, n, !0) && i.add({
					kind: this.getSuggestionKind(l.type),
					label: this.getLabelTextForMatchingNode(l, r),
					insertText: this.getInsertTextForMatchingNode(l, r, a),
					insertTextFormat: oe.Snippet,
					documentation: ""
				}), l.type === "boolean" && this.addBooleanValueCompletion(!l.value, a, i);
			};
			if (t.type === "property" && n > (t.colonOffset || 0)) {
				const l = t.valueNode;
				if (l && (n > l.offset + l.length || l.type === "object" || l.type === "array")) return;
				const u = t.keyNode.value;
				e.visit((f) => (f.type === "property" && f.keyNode.value === u && f.valueNode && o(f.valueNode), !0)), u === "$schema" && t.parent && !t.parent.parent && this.addDollarSchemaCompletions(a, i);
			}
			if (t.type === "array") if (t.parent && t.parent.type === "property") {
				const l = t.parent.keyNode.value;
				e.visit((u) => (u.type === "property" && u.keyNode.value === l && u.valueNode && u.valueNode.type === "array" && u.valueNode.items.forEach(o), !0));
			} else t.items.forEach(o);
		}
		getValueCompletions(e, t, n, r, i, s, a) {
			let o = r, l, u;
			if (n && (n.type === "string" || n.type === "number" || n.type === "boolean" || n.type === "null") && (o = n.offset + n.length, u = n, n = n.parent), !n) {
				this.addSchemaValueCompletions(e.schema, "", s, a);
				return;
			}
			if (n.type === "property" && r > (n.colonOffset || 0)) {
				const f = n.valueNode;
				if (f && r > f.offset + f.length) return;
				l = n.keyNode.value, n = n.parent;
			}
			if (n && (l !== void 0 || n.type === "array")) {
				const f = this.evaluateSeparatorAfter(i, o), h = t.getMatchingSchemas(e.schema, n.offset, u);
				for (const g of h) if (g.node === n && !g.inverted && g.schema) {
					if (n.type === "array" && g.schema.items) {
						let m = s;
						if (g.schema.uniqueItems) {
							const d = /* @__PURE__ */ new Set();
							n.children.forEach((p) => {
								p.type !== "array" && p.type !== "object" && d.add(this.getLabelForValue(bt(p)));
							}), m = {
								...s,
								add(p) {
									d.has(p.label) || s.add(p);
								}
							};
						}
						if (Array.isArray(g.schema.items)) {
							const d = this.findItemAtOffset(n, i, r);
							d < g.schema.items.length && this.addSchemaValueCompletions(g.schema.items[d], f, m, a);
						} else this.addSchemaValueCompletions(g.schema.items, f, m, a);
					}
					if (l !== void 0) {
						let m = !1;
						if (g.schema.properties) {
							const d = g.schema.properties[l];
							d && (m = !0, this.addSchemaValueCompletions(d, f, s, a));
						}
						if (g.schema.patternProperties && !m) {
							for (const d of Object.keys(g.schema.patternProperties)) if (tr(d)?.test(l)) {
								m = !0;
								const p = g.schema.patternProperties[d];
								this.addSchemaValueCompletions(p, f, s, a);
							}
						}
						if (g.schema.additionalProperties && !m) {
							const d = g.schema.additionalProperties;
							this.addSchemaValueCompletions(d, f, s, a);
						}
					}
				}
				l === "$schema" && !n.parent && this.addDollarSchemaCompletions(f, s), a.boolean && (this.addBooleanValueCompletion(!0, f, s), this.addBooleanValueCompletion(!1, f, s)), a.null && this.addNullValueCompletion(f, s);
			}
		}
		getContributedValueCompletions(e, t, n, r, i, s) {
			if (!t) this.contributions.forEach((a) => {
				const o = a.collectDefaultCompletions(r.uri, i);
				o && s.push(o);
			});
			else if ((t.type === "string" || t.type === "number" || t.type === "boolean" || t.type === "null") && (t = t.parent), t && t.type === "property" && n > (t.colonOffset || 0)) {
				const a = t.keyNode.value, o = t.valueNode;
				if ((!o || n <= o.offset + o.length) && t.parent) {
					const l = Pi(t.parent);
					this.contributions.forEach((u) => {
						const f = u.collectValueCompletions(r.uri, l, a, i);
						f && s.push(f);
					});
				}
			}
		}
		addSchemaValueCompletions(e, t, n, r) {
			typeof e == "object" && (this.addEnumValueCompletions(e, t, n), this.addDefaultValueCompletions(e, t, n), this.collectTypes(e, r), Array.isArray(e.allOf) && e.allOf.forEach((i) => this.addSchemaValueCompletions(i, t, n, r)), Array.isArray(e.anyOf) && e.anyOf.forEach((i) => this.addSchemaValueCompletions(i, t, n, r)), Array.isArray(e.oneOf) && e.oneOf.forEach((i) => this.addSchemaValueCompletions(i, t, n, r)));
		}
		addDefaultValueCompletions(e, t, n, r = 0) {
			let i = !1;
			if (Ie(e.default)) {
				let s = e.type, a = e.default;
				for (let l = r; l > 0; l--) a = [a], s = "array";
				const o = {
					kind: this.getSuggestionKind(s),
					label: this.getLabelForValue(a),
					insertText: this.getInsertTextForValue(a, t),
					insertTextFormat: oe.Snippet
				};
				this.doesSupportsLabelDetails() ? o.labelDetails = { description: C("Default value") } : o.detail = C("Default value"), n.add(o), i = !0;
			}
			Array.isArray(e.examples) && e.examples.forEach((s) => {
				let a = e.type, o = s;
				for (let l = r; l > 0; l--) o = [o], a = "array";
				n.add({
					kind: this.getSuggestionKind(a),
					label: this.getLabelForValue(o),
					insertText: this.getInsertTextForValue(o, t),
					insertTextFormat: oe.Snippet
				}), i = !0;
			}), Array.isArray(e.defaultSnippets) && e.defaultSnippets.forEach((s) => {
				let a = e.type, o = s.body, l = s.label, u, f;
				if (Ie(o)) {
					e.type;
					for (let h = r; h > 0; h--) o = [o];
					u = this.getInsertTextForSnippetValue(o, t), f = this.getFilterTextForSnippetValue(o), l = l || this.getLabelForSnippetValue(o);
				} else if (typeof s.bodyText == "string") {
					let h = "", g = "", m = "";
					for (let d = r; d > 0; d--) h = h + m + `[
`, g = g + `
` + m + "]", m += "	", a = "array";
					u = h + m + s.bodyText.split(`
`).join(`
` + m) + g + t, l = l || u, f = u.replace(/[\n]/g, "");
				} else return;
				n.add({
					kind: this.getSuggestionKind(a),
					label: l,
					documentation: this.fromMarkup(s.markdownDescription) || s.description,
					insertText: u,
					insertTextFormat: oe.Snippet,
					filterText: f
				}), i = !0;
			}), !i && typeof e.items == "object" && !Array.isArray(e.items) && r < 5 && this.addDefaultValueCompletions(e.items, t, n, r + 1);
		}
		addEnumValueCompletions(e, t, n) {
			if (Ie(e.const) && n.add({
				kind: this.getSuggestionKind(e.type),
				label: this.getLabelForValue(e.const),
				insertText: this.getInsertTextForValue(e.const, t),
				insertTextFormat: oe.Snippet,
				documentation: this.fromMarkup(e.markdownDescription) || e.description
			}), Array.isArray(e.enum)) for (let r = 0, i = e.enum.length; r < i; r++) {
				const s = e.enum[r];
				let a = this.fromMarkup(e.markdownDescription) || e.description;
				e.markdownEnumDescriptions && r < e.markdownEnumDescriptions.length && this.doesSupportMarkdown() ? a = this.fromMarkup(e.markdownEnumDescriptions[r]) : e.enumDescriptions && r < e.enumDescriptions.length && (a = e.enumDescriptions[r]), n.add({
					kind: this.getSuggestionKind(e.type),
					label: this.getLabelForValue(s),
					insertText: this.getInsertTextForValue(s, t),
					insertTextFormat: oe.Snippet,
					documentation: a
				});
			}
		}
		collectTypes(e, t) {
			if (Array.isArray(e.enum) || Ie(e.const)) return;
			const n = e.type;
			Array.isArray(n) ? n.forEach((r) => t[r] = !0) : n && (t[n] = !0);
		}
		addFillerValueCompletions(e, t, n) {
			e.object && n.add({
				kind: this.getSuggestionKind("object"),
				label: "{}",
				insertText: this.getInsertTextForGuessedValue({}, t),
				insertTextFormat: oe.Snippet,
				detail: C("New object"),
				documentation: ""
			}), e.array && n.add({
				kind: this.getSuggestionKind("array"),
				label: "[]",
				insertText: this.getInsertTextForGuessedValue([], t),
				insertTextFormat: oe.Snippet,
				detail: C("New array"),
				documentation: ""
			});
		}
		addBooleanValueCompletion(e, t, n) {
			n.add({
				kind: this.getSuggestionKind("boolean"),
				label: e ? "true" : "false",
				insertText: this.getInsertTextForValue(e, t),
				insertTextFormat: oe.Snippet,
				documentation: ""
			});
		}
		addNullValueCompletion(e, t) {
			t.add({
				kind: this.getSuggestionKind("null"),
				label: "null",
				insertText: "null" + e,
				insertTextFormat: oe.Snippet,
				documentation: ""
			});
		}
		addDollarSchemaCompletions(e, t) {
			this.schemaService.getRegisteredSchemaIds((n) => n === "http" || n === "https").forEach((n) => {
				n.startsWith("http://json-schema.org/draft-") && (n = n + "#"), t.add({
					kind: Ae.Module,
					label: this.getLabelForValue(n),
					filterText: this.getFilterTextForValue(n),
					insertText: this.getInsertTextForValue(n, e),
					insertTextFormat: oe.Snippet,
					documentation: ""
				});
			});
		}
		getLabelForValue(e) {
			return JSON.stringify(e);
		}
		getValueFromLabel(e) {
			return JSON.parse(e);
		}
		getFilterTextForValue(e) {
			return JSON.stringify(e);
		}
		getFilterTextForSnippetValue(e) {
			return JSON.stringify(e).replace(/\$\{\d+:([^}]+)\}|\$\d+/g, "$1");
		}
		getLabelForSnippetValue(e) {
			return JSON.stringify(e).replace(/\$\{\d+:([^}]+)\}|\$\d+/g, "$1");
		}
		getInsertTextForPlainText(e) {
			return e.replace(/[\\\$\}]/g, "\\$&");
		}
		getInsertTextForValue(e, t) {
			const n = JSON.stringify(e, null, "	");
			return n === "{}" ? "{$1}" + t : n === "[]" ? "[$1]" + t : this.getInsertTextForPlainText(n + t);
		}
		getInsertTextForSnippetValue(e, t) {
			return Ii(e, "", (r) => typeof r == "string" && r[0] === "^" ? r.substr(1) : JSON.stringify(r)) + t;
		}
		getInsertTextForGuessedValue(e, t) {
			switch (typeof e) {
				case "object": return e === null ? "${1:null}" + t : this.getInsertTextForValue(e, t);
				case "string":
					let n = JSON.stringify(e);
					return n = n.substr(1, n.length - 2), n = this.getInsertTextForPlainText(n), "\"${1:" + n + "}\"" + t;
				case "number":
				case "boolean": return "${1:" + JSON.stringify(e) + "}" + t;
			}
			return this.getInsertTextForValue(e, t);
		}
		getSuggestionKind(e) {
			if (Array.isArray(e)) {
				const t = e;
				e = t.length > 0 ? t[0] : void 0;
			}
			if (!e) return Ae.Value;
			switch (e) {
				case "string": return Ae.Value;
				case "object": return Ae.Module;
				case "property": return Ae.Property;
				default: return Ae.Value;
			}
		}
		getLabelTextForMatchingNode(e, t) {
			switch (e.type) {
				case "array": return "[]";
				case "object": return "{}";
				default: return t.getText().substr(e.offset, e.length);
			}
		}
		getInsertTextForMatchingNode(e, t, n) {
			switch (e.type) {
				case "array": return this.getInsertTextForValue([], n);
				case "object": return this.getInsertTextForValue({}, n);
				default:
					const r = t.getText().substr(e.offset, e.length) + n;
					return this.getInsertTextForPlainText(r);
			}
		}
		getInsertTextForProperty(e, t, n, r) {
			const i = this.getInsertTextForValue(e, "");
			if (!n) return i;
			const s = i + ": ";
			let a, o = 0;
			if (t) {
				if (Array.isArray(t.defaultSnippets)) {
					if (t.defaultSnippets.length === 1) {
						const l = t.defaultSnippets[0].body;
						Ie(l) && (a = this.getInsertTextForSnippetValue(l, ""));
					}
					o += t.defaultSnippets.length;
				}
				if (t.enum && (!a && t.enum.length === 1 && (a = this.getInsertTextForGuessedValue(t.enum[0], "")), o += t.enum.length), Ie(t.const) && (a || (a = this.getInsertTextForGuessedValue(t.const, "")), o++), Ie(t.default) && (a || (a = this.getInsertTextForGuessedValue(t.default, "")), o++), Array.isArray(t.examples) && t.examples.length && (a || (a = this.getInsertTextForGuessedValue(t.examples[0], "")), o += t.examples.length), o === 0) {
					let l = Array.isArray(t.type) ? t.type[0] : t.type;
					switch (l || (t.properties ? l = "object" : t.items && (l = "array")), l) {
						case "boolean":
							a = "$1";
							break;
						case "string":
							a = "\"$1\"";
							break;
						case "object":
							a = "{$1}";
							break;
						case "array":
							a = "[$1]";
							break;
						case "number":
						case "integer":
							a = "${1:0}";
							break;
						case "null":
							a = "${1:null}";
							break;
						default: return i;
					}
				}
			}
			return (!a || o > 1) && (a = "$1"), s + a + r;
		}
		getCurrentWord(e, t) {
			let n = t - 1;
			const r = e.getText();
			for (; n >= 0 && ` 	
\r\v":{[,]}`.indexOf(r.charAt(n)) === -1;) n--;
			return r.substring(n + 1, t);
		}
		evaluateSeparatorAfter(e, t) {
			const n = gt(e.getText(), !0);
			switch (n.setPosition(t), n.scan()) {
				case 5:
				case 2:
				case 4:
				case 17: return "";
				default: return ",";
			}
		}
		findItemAtOffset(e, t, n) {
			const r = gt(t.getText(), !0), i = e.items;
			for (let s = i.length - 1; s >= 0; s--) {
				const a = i[s];
				if (n > a.offset + a.length) return r.setPosition(a.offset + a.length), r.scan() === 5 && n >= r.getTokenOffset() + r.getTokenLength() ? s + 1 : s;
				if (n >= a.offset) return s;
			}
			return 0;
		}
		isInComment(e, t, n) {
			const r = gt(e.getText(), !1);
			r.setPosition(t);
			let i = r.scan();
			for (; i !== 17 && r.getTokenOffset() + r.getTokenLength() < n;) i = r.scan();
			return (i === 12 || i === 13) && r.getTokenOffset() <= n;
		}
		fromMarkup(e) {
			if (e && this.doesSupportMarkdown()) return {
				kind: dt.Markdown,
				value: e
			};
		}
		doesSupportMarkdown() {
			if (!Ie(this.supportsMarkdown)) {
				const e = this.clientCapabilities.textDocument?.completion?.completionItem?.documentationFormat;
				this.supportsMarkdown = Array.isArray(e) && e.indexOf(dt.Markdown) !== -1;
			}
			return this.supportsMarkdown;
		}
		doesSupportsCommitCharacters() {
			return Ie(this.supportsCommitCharacters) || (this.labelDetailsSupport = this.clientCapabilities.textDocument?.completion?.completionItem?.commitCharactersSupport), this.supportsCommitCharacters;
		}
		doesSupportsLabelDetails() {
			return Ie(this.labelDetailsSupport) || (this.labelDetailsSupport = this.clientCapabilities.textDocument?.completion?.completionItem?.labelDetailsSupport), this.labelDetailsSupport;
		}
	}, gf = class {
		constructor(e, t = [], n) {
			this.schemaService = e, this.contributions = t, this.promise = n || Promise;
		}
		doHover(e, t, n) {
			const r = e.offsetAt(t);
			let i = n.getNodeFromOffset(r);
			if (!i || (i.type === "object" || i.type === "array") && r > i.offset + 1 && r < i.offset + i.length - 1) return this.promise.resolve(null);
			const s = i;
			if (i.type === "string") {
				const u = i.parent;
				if (u && u.type === "property" && u.keyNode === i && (i = u.valueNode, !i)) return this.promise.resolve(null);
			}
			const a = z.create(e.positionAt(s.offset), e.positionAt(s.offset + s.length)), o = (u) => ({
				contents: u,
				range: a
			}), l = Pi(i);
			for (let u = this.contributions.length - 1; u >= 0; u--) {
				const f = this.contributions[u].getInfoContribution(e.uri, l);
				if (f) return f.then((h) => o(h));
			}
			return this.schemaService.getSchemaForResource(e.uri, n).then((u) => {
				if (u && i) {
					const f = n.getMatchingSchemas(u.schema, i.offset);
					let h, g, m, d;
					f.every((v) => {
						if (v.node === i && !v.inverted && v.schema && (h = h || v.schema.title, g = g || v.schema.markdownDescription || Di(v.schema.description), v.schema.enum)) {
							const w = v.schema.enum.indexOf(bt(i));
							v.schema.markdownEnumDescriptions ? m = v.schema.markdownEnumDescriptions[w] : v.schema.enumDescriptions && (m = Di(v.schema.enumDescriptions[w])), m && (d = v.schema.enum[w], typeof d != "string" && (d = JSON.stringify(d)));
						}
						return !0;
					});
					let p = "";
					return h && (p = Di(h)), g && (p.length > 0 && (p += `

`), p += g), m && (p.length > 0 && (p += `

`), p += `\`${df(d)}\`: ${m}`), o([p]);
				}
				return null;
			});
		}
	};
	function Di(e) {
		if (e) return e.replace(/([^\n\r])(\r?\n)([^\n\r])/gm, `$1

$3`).replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
	}
	function df(e) {
		return e.indexOf("`") !== -1 ? "`` " + e + " ``" : e;
	}
	var pf = class {
		constructor(e, t) {
			this.jsonSchemaService = e, this.promise = t, this.validationEnabled = !0;
		}
		configure(e) {
			e && (this.validationEnabled = e.validate !== !1, this.commentSeverity = e.allowComments ? void 0 : xe.Error);
		}
		doValidation(e, t, n, r) {
			if (!this.validationEnabled) return this.promise.resolve([]);
			const i = [], s = {}, a = (l) => {
				const u = l.range.start.line + " " + l.range.start.character + " " + l.message;
				s[u] || (s[u] = !0, i.push(l));
			}, o = (l) => {
				let u = n?.trailingCommas ? ar(n.trailingCommas) : xe.Error, f = n?.comments ? ar(n.comments) : this.commentSeverity, h = n?.schemaValidation ? ar(n.schemaValidation) : xe.Warning, g = n?.schemaRequest ? ar(n.schemaRequest) : xe.Warning;
				if (l) {
					const m = (d, p) => {
						if (t.root && g) {
							const v = t.root, w = v.type === "object" ? v.properties[0] : void 0;
							if (w && w.keyNode.value === "$schema") {
								const L = w.valueNode || w, b = z.create(e.positionAt(L.offset), e.positionAt(L.offset + L.length));
								a(Xe.create(b, d, g, p));
							} else {
								const L = z.create(e.positionAt(v.offset), e.positionAt(v.offset + 1));
								a(Xe.create(L, d, g, p));
							}
						}
					};
					if (l.errors.length) m(l.errors[0], Q.SchemaResolveError);
					else if (h) {
						for (const p of l.warnings) m(p, Q.SchemaUnsupportedFeature);
						const d = t.validate(e, l.schema, h, n?.schemaDraft);
						d && d.forEach(a);
					}
					gl(l.schema) && (f = void 0), dl(l.schema) && (u = void 0);
				}
				for (const m of t.syntaxErrors) {
					if (m.code === Q.TrailingComma) {
						if (typeof u != "number") continue;
						m.severity = u;
					}
					a(m);
				}
				if (typeof f == "number") {
					const m = C("Comments are not permitted in JSON.");
					t.comments.forEach((d) => {
						a(Xe.create(d, m, f, Q.CommentNotPermitted));
					});
				}
				return i;
			};
			if (r) {
				const l = r.id || "schemaservice://untitled/" + bf++;
				return this.jsonSchemaService.registerExternalSchema({
					uri: l,
					schema: r
				}).getResolvedSchema().then((u) => o(u));
			}
			return this.jsonSchemaService.getSchemaForResource(e.uri, t).then((l) => o(l));
		}
		getLanguageStatus(e, t) {
			return { schemas: this.jsonSchemaService.getSchemaURIsForResource(e.uri, t) };
		}
	};
	let bf = 0;
	function gl(e) {
		if (e && typeof e == "object") {
			if (qe(e.allowComments)) return e.allowComments;
			if (e.allOf) for (const t of e.allOf) {
				const n = gl(t);
				if (qe(n)) return n;
			}
		}
	}
	function dl(e) {
		if (e && typeof e == "object") {
			if (qe(e.allowTrailingCommas)) return e.allowTrailingCommas;
			const t = e;
			if (qe(t.allowsTrailingCommas)) return t.allowsTrailingCommas;
			if (e.allOf) for (const n of e.allOf) {
				const r = dl(n);
				if (qe(r)) return r;
			}
		}
	}
	function ar(e) {
		switch (e) {
			case "error": return xe.Error;
			case "warning": return xe.Warning;
			case "ignore": return;
		}
	}
	const pl = 48, vf = 57, Fi = 97, yf = 102;
	function ne(e) {
		return e < pl ? 0 : e <= vf ? e - pl : (e < Fi && (e += 32), e >= Fi && e <= yf ? e - Fi + 10 : 0);
	}
	function wf(e) {
		if (e[0] === "#") switch (e.length) {
			case 4: return {
				red: ne(e.charCodeAt(1)) * 17 / 255,
				green: ne(e.charCodeAt(2)) * 17 / 255,
				blue: ne(e.charCodeAt(3)) * 17 / 255,
				alpha: 1
			};
			case 5: return {
				red: ne(e.charCodeAt(1)) * 17 / 255,
				green: ne(e.charCodeAt(2)) * 17 / 255,
				blue: ne(e.charCodeAt(3)) * 17 / 255,
				alpha: ne(e.charCodeAt(4)) * 17 / 255
			};
			case 7: return {
				red: (ne(e.charCodeAt(1)) * 16 + ne(e.charCodeAt(2))) / 255,
				green: (ne(e.charCodeAt(3)) * 16 + ne(e.charCodeAt(4))) / 255,
				blue: (ne(e.charCodeAt(5)) * 16 + ne(e.charCodeAt(6))) / 255,
				alpha: 1
			};
			case 9: return {
				red: (ne(e.charCodeAt(1)) * 16 + ne(e.charCodeAt(2))) / 255,
				green: (ne(e.charCodeAt(3)) * 16 + ne(e.charCodeAt(4))) / 255,
				blue: (ne(e.charCodeAt(5)) * 16 + ne(e.charCodeAt(6))) / 255,
				alpha: (ne(e.charCodeAt(7)) * 16 + ne(e.charCodeAt(8))) / 255
			};
		}
	}
	var Lf = class {
		constructor(e) {
			this.schemaService = e;
		}
		findDocumentSymbols(e, t, n = { resultLimit: Number.MAX_VALUE }) {
			const r = t.root;
			if (!r) return [];
			let i = n.resultLimit || Number.MAX_VALUE;
			const s = e.uri;
			if ((s === "vscode://defaultsettings/keybindings.json" || Ln(s.toLowerCase(), "/user/keybindings.json")) && r.type === "array") {
				const h = [];
				for (const g of r.items) if (g.type === "object") {
					for (const m of g.properties) if (m.keyNode.value === "key" && m.valueNode) {
						const d = Gt.create(e.uri, rt(e, g));
						if (h.push({
							name: bl(m.valueNode),
							kind: Ue.Function,
							location: d
						}), i--, i <= 0) return n && n.onResultLimitExceeded && n.onResultLimitExceeded(s), h;
					}
				}
				return h;
			}
			const a = [{
				node: r,
				containerName: ""
			}];
			let o = 0, l = !1;
			const u = [], f = (h, g) => {
				h.type === "array" ? h.items.forEach((m) => {
					m && a.push({
						node: m,
						containerName: g
					});
				}) : h.type === "object" && h.properties.forEach((m) => {
					const d = m.valueNode;
					if (d) if (i > 0) {
						i--;
						const p = Gt.create(e.uri, rt(e, m)), v = g ? g + "." + m.keyNode.value : m.keyNode.value;
						u.push({
							name: this.getKeyLabel(m),
							kind: this.getSymbolKind(d.type),
							location: p,
							containerName: g
						}), a.push({
							node: d,
							containerName: v
						});
					} else l = !0;
				});
			};
			for (; o < a.length;) {
				const h = a[o++];
				f(h.node, h.containerName);
			}
			return l && n && n.onResultLimitExceeded && n.onResultLimitExceeded(s), u;
		}
		findDocumentSymbols2(e, t, n = { resultLimit: Number.MAX_VALUE }) {
			const r = t.root;
			if (!r) return [];
			let i = n.resultLimit || Number.MAX_VALUE;
			const s = e.uri;
			if ((s === "vscode://defaultsettings/keybindings.json" || Ln(s.toLowerCase(), "/user/keybindings.json")) && r.type === "array") {
				const h = [];
				for (const g of r.items) if (g.type === "object") {
					for (const m of g.properties) if (m.keyNode.value === "key" && m.valueNode) {
						const d = rt(e, g), p = rt(e, m.keyNode);
						if (h.push({
							name: bl(m.valueNode),
							kind: Ue.Function,
							range: d,
							selectionRange: p
						}), i--, i <= 0) return n && n.onResultLimitExceeded && n.onResultLimitExceeded(s), h;
					}
				}
				return h;
			}
			const a = [], o = [{
				node: r,
				result: a
			}];
			let l = 0, u = !1;
			const f = (h, g) => {
				h.type === "array" ? h.items.forEach((m, d) => {
					if (m) if (i > 0) {
						i--;
						const p = rt(e, m), v = p, w = {
							name: String(d),
							kind: this.getSymbolKind(m.type),
							range: p,
							selectionRange: v,
							children: []
						};
						g.push(w), o.push({
							result: w.children,
							node: m
						});
					} else u = !0;
				}) : h.type === "object" && h.properties.forEach((m) => {
					const d = m.valueNode;
					if (d) if (i > 0) {
						i--;
						const p = rt(e, m), v = rt(e, m.keyNode), w = [], L = {
							name: this.getKeyLabel(m),
							kind: this.getSymbolKind(d.type),
							range: p,
							selectionRange: v,
							children: w,
							detail: this.getDetail(d)
						};
						g.push(L), o.push({
							result: w,
							node: d
						});
					} else u = !0;
				});
			};
			for (; l < o.length;) {
				const h = o[l++];
				f(h.node, h.result);
			}
			return u && n && n.onResultLimitExceeded && n.onResultLimitExceeded(s), a;
		}
		getSymbolKind(e) {
			switch (e) {
				case "object": return Ue.Module;
				case "string": return Ue.String;
				case "number": return Ue.Number;
				case "array": return Ue.Array;
				case "boolean": return Ue.Boolean;
				default: return Ue.Variable;
			}
		}
		getKeyLabel(e) {
			let t = e.keyNode.value;
			return t && (t = t.replace(/[\n]/g, "↵")), t && t.trim() ? t : `"${t}"`;
		}
		getDetail(e) {
			if (e) {
				if (e.type === "boolean" || e.type === "number" || e.type === "null" || e.type === "string") return String(e.value);
				if (e.type === "array") return e.children.length ? void 0 : "[]";
				if (e.type === "object") return e.children.length ? void 0 : "{}";
			}
		}
		findDocumentColors(e, t, n) {
			return this.schemaService.getSchemaForResource(e.uri, t).then((r) => {
				const i = [];
				if (r) {
					let s = n && typeof n.resultLimit == "number" ? n.resultLimit : Number.MAX_VALUE;
					const a = t.getMatchingSchemas(r.schema), o = {};
					for (const l of a) if (!l.inverted && l.schema && (l.schema.format === "color" || l.schema.format === "color-hex") && l.node && l.node.type === "string") {
						const u = String(l.node.offset);
						if (!o[u]) {
							const f = wf(bt(l.node));
							if (f) {
								const h = rt(e, l.node);
								i.push({
									color: f,
									range: h
								});
							}
							if (o[u] = !0, s--, s <= 0) return n && n.onResultLimitExceeded && n.onResultLimitExceeded(e.uri), i;
						}
					}
				}
				return i;
			});
		}
		getColorPresentations(e, t, n, r) {
			const i = [], s = Math.round(n.red * 255), a = Math.round(n.green * 255), o = Math.round(n.blue * 255);
			function l(f) {
				const h = f.toString(16);
				return h.length !== 2 ? "0" + h : h;
			}
			let u;
			return n.alpha === 1 ? u = `#${l(s)}${l(a)}${l(o)}` : u = `#${l(s)}${l(a)}${l(o)}${l(Math.round(n.alpha * 255))}`, i.push({
				label: u,
				textEdit: Be.replace(r, JSON.stringify(u))
			}), i;
		}
	};
	function rt(e, t) {
		return z.create(e.positionAt(t.offset), e.positionAt(t.offset + t.length));
	}
	function bl(e) {
		return bt(e) || C("<empty>");
	}
	const Vi = {
		schemaAssociations: [],
		schemas: {
			"http://json-schema.org/draft-04/schema#": {
				$schema: "http://json-schema.org/draft-04/schema#",
				definitions: {
					schemaArray: {
						type: "array",
						minItems: 1,
						items: { $ref: "#" }
					},
					positiveInteger: {
						type: "integer",
						minimum: 0
					},
					positiveIntegerDefault0: { allOf: [{ $ref: "#/definitions/positiveInteger" }, { default: 0 }] },
					simpleTypes: {
						type: "string",
						enum: [
							"array",
							"boolean",
							"integer",
							"null",
							"number",
							"object",
							"string"
						]
					},
					stringArray: {
						type: "array",
						items: { type: "string" },
						minItems: 1,
						uniqueItems: !0
					}
				},
				type: "object",
				properties: {
					id: {
						type: "string",
						format: "uri"
					},
					$schema: {
						type: "string",
						format: "uri"
					},
					title: { type: "string" },
					description: { type: "string" },
					default: {},
					multipleOf: {
						type: "number",
						minimum: 0,
						exclusiveMinimum: !0
					},
					maximum: { type: "number" },
					exclusiveMaximum: {
						type: "boolean",
						default: !1
					},
					minimum: { type: "number" },
					exclusiveMinimum: {
						type: "boolean",
						default: !1
					},
					maxLength: { allOf: [{ $ref: "#/definitions/positiveInteger" }] },
					minLength: { allOf: [{ $ref: "#/definitions/positiveIntegerDefault0" }] },
					pattern: {
						type: "string",
						format: "regex"
					},
					additionalItems: {
						anyOf: [{ type: "boolean" }, { $ref: "#" }],
						default: {}
					},
					items: {
						anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }],
						default: {}
					},
					maxItems: { allOf: [{ $ref: "#/definitions/positiveInteger" }] },
					minItems: { allOf: [{ $ref: "#/definitions/positiveIntegerDefault0" }] },
					uniqueItems: {
						type: "boolean",
						default: !1
					},
					maxProperties: { allOf: [{ $ref: "#/definitions/positiveInteger" }] },
					minProperties: { allOf: [{ $ref: "#/definitions/positiveIntegerDefault0" }] },
					required: { allOf: [{ $ref: "#/definitions/stringArray" }] },
					additionalProperties: {
						anyOf: [{ type: "boolean" }, { $ref: "#" }],
						default: {}
					},
					definitions: {
						type: "object",
						additionalProperties: { $ref: "#" },
						default: {}
					},
					properties: {
						type: "object",
						additionalProperties: { $ref: "#" },
						default: {}
					},
					patternProperties: {
						type: "object",
						additionalProperties: { $ref: "#" },
						default: {}
					},
					dependencies: {
						type: "object",
						additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] }
					},
					enum: {
						type: "array",
						minItems: 1,
						uniqueItems: !0
					},
					type: { anyOf: [{ $ref: "#/definitions/simpleTypes" }, {
						type: "array",
						items: { $ref: "#/definitions/simpleTypes" },
						minItems: 1,
						uniqueItems: !0
					}] },
					format: { anyOf: [{
						type: "string",
						enum: [
							"date-time",
							"uri",
							"email",
							"hostname",
							"ipv4",
							"ipv6",
							"regex"
						]
					}, { type: "string" }] },
					allOf: { allOf: [{ $ref: "#/definitions/schemaArray" }] },
					anyOf: { allOf: [{ $ref: "#/definitions/schemaArray" }] },
					oneOf: { allOf: [{ $ref: "#/definitions/schemaArray" }] },
					not: { allOf: [{ $ref: "#" }] }
				},
				dependencies: {
					exclusiveMaximum: ["maximum"],
					exclusiveMinimum: ["minimum"]
				},
				default: {}
			},
			"http://json-schema.org/draft-07/schema#": {
				definitions: {
					schemaArray: {
						type: "array",
						minItems: 1,
						items: { $ref: "#" }
					},
					nonNegativeInteger: {
						type: "integer",
						minimum: 0
					},
					nonNegativeIntegerDefault0: { allOf: [{ $ref: "#/definitions/nonNegativeInteger" }, { default: 0 }] },
					simpleTypes: { enum: [
						"array",
						"boolean",
						"integer",
						"null",
						"number",
						"object",
						"string"
					] },
					stringArray: {
						type: "array",
						items: { type: "string" },
						uniqueItems: !0,
						default: []
					}
				},
				type: ["object", "boolean"],
				properties: {
					$id: {
						type: "string",
						format: "uri-reference"
					},
					$schema: {
						type: "string",
						format: "uri"
					},
					$ref: {
						type: "string",
						format: "uri-reference"
					},
					$comment: { type: "string" },
					title: { type: "string" },
					description: { type: "string" },
					default: !0,
					readOnly: {
						type: "boolean",
						default: !1
					},
					examples: {
						type: "array",
						items: !0
					},
					multipleOf: {
						type: "number",
						exclusiveMinimum: 0
					},
					maximum: { type: "number" },
					exclusiveMaximum: { type: "number" },
					minimum: { type: "number" },
					exclusiveMinimum: { type: "number" },
					maxLength: { $ref: "#/definitions/nonNegativeInteger" },
					minLength: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
					pattern: {
						type: "string",
						format: "regex"
					},
					additionalItems: { $ref: "#" },
					items: {
						anyOf: [{ $ref: "#" }, { $ref: "#/definitions/schemaArray" }],
						default: !0
					},
					maxItems: { $ref: "#/definitions/nonNegativeInteger" },
					minItems: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
					uniqueItems: {
						type: "boolean",
						default: !1
					},
					contains: { $ref: "#" },
					maxProperties: { $ref: "#/definitions/nonNegativeInteger" },
					minProperties: { $ref: "#/definitions/nonNegativeIntegerDefault0" },
					required: { $ref: "#/definitions/stringArray" },
					additionalProperties: { $ref: "#" },
					definitions: {
						type: "object",
						additionalProperties: { $ref: "#" },
						default: {}
					},
					properties: {
						type: "object",
						additionalProperties: { $ref: "#" },
						default: {}
					},
					patternProperties: {
						type: "object",
						additionalProperties: { $ref: "#" },
						propertyNames: { format: "regex" },
						default: {}
					},
					dependencies: {
						type: "object",
						additionalProperties: { anyOf: [{ $ref: "#" }, { $ref: "#/definitions/stringArray" }] }
					},
					propertyNames: { $ref: "#" },
					const: !0,
					enum: {
						type: "array",
						items: !0,
						minItems: 1,
						uniqueItems: !0
					},
					type: { anyOf: [{ $ref: "#/definitions/simpleTypes" }, {
						type: "array",
						items: { $ref: "#/definitions/simpleTypes" },
						minItems: 1,
						uniqueItems: !0
					}] },
					format: { type: "string" },
					contentMediaType: { type: "string" },
					contentEncoding: { type: "string" },
					if: { $ref: "#" },
					then: { $ref: "#" },
					else: { $ref: "#" },
					allOf: { $ref: "#/definitions/schemaArray" },
					anyOf: { $ref: "#/definitions/schemaArray" },
					oneOf: { $ref: "#/definitions/schemaArray" },
					not: { $ref: "#" }
				},
				default: !0
			}
		}
	}, Nf = {
		id: C("A unique identifier for the schema."),
		$schema: C("The schema to verify this document against."),
		title: C("A descriptive title of the element."),
		description: C("A long description of the element. Used in hover menus and suggestions."),
		default: C("A default value. Used by suggestions."),
		multipleOf: C("A number that should cleanly divide the current value (i.e. have no remainder)."),
		maximum: C("The maximum numerical value, inclusive by default."),
		exclusiveMaximum: C("Makes the maximum property exclusive."),
		minimum: C("The minimum numerical value, inclusive by default."),
		exclusiveMinimum: C("Makes the minimum property exclusive."),
		maxLength: C("The maximum length of a string."),
		minLength: C("The minimum length of a string."),
		pattern: C("A regular expression to match the string against. It is not implicitly anchored."),
		additionalItems: C("For arrays, only when items is set as an array. If it is a schema, then this schema validates items after the ones specified by the items array. If it is false, then additional items will cause validation to fail."),
		items: C("For arrays. Can either be a schema to validate every element against or an array of schemas to validate each item against in order (the first schema will validate the first element, the second schema will validate the second element, and so on."),
		maxItems: C("The maximum number of items that can be inside an array. Inclusive."),
		minItems: C("The minimum number of items that can be inside an array. Inclusive."),
		uniqueItems: C("If all of the items in the array must be unique. Defaults to false."),
		maxProperties: C("The maximum number of properties an object can have. Inclusive."),
		minProperties: C("The minimum number of properties an object can have. Inclusive."),
		required: C("An array of strings that lists the names of all properties required on this object."),
		additionalProperties: C("Either a schema or a boolean. If a schema, then used to validate all properties not matched by 'properties' or 'patternProperties'. If false, then any properties not matched by either will cause this schema to fail."),
		definitions: C("Not used for validation. Place subschemas here that you wish to reference inline with $ref."),
		properties: C("A map of property names to schemas for each property."),
		patternProperties: C("A map of regular expressions on property names to schemas for matching properties."),
		dependencies: C("A map of property names to either an array of property names or a schema. An array of property names means the property named in the key depends on the properties in the array being present in the object in order to be valid. If the value is a schema, then the schema is only applied to the object if the property in the key exists on the object."),
		enum: C("The set of literal values that are valid."),
		type: C("Either a string of one of the basic schema types (number, integer, null, array, object, boolean, string) or an array of strings specifying a subset of those types."),
		format: C("Describes the format expected for the value."),
		allOf: C("An array of schemas, all of which must match."),
		anyOf: C("An array of schemas, where at least one must match."),
		oneOf: C("An array of schemas, exactly one of which must match."),
		not: C("A schema which must not match."),
		$id: C("A unique identifier for the schema."),
		$ref: C("Reference a definition hosted on any location."),
		$comment: C("Comments from schema authors to readers or maintainers of the schema."),
		readOnly: C("Indicates that the value of the instance is managed exclusively by the owning authority."),
		examples: C("Sample JSON values associated with a particular schema, for the purpose of illustrating usage."),
		contains: C("An array instance is valid against \"contains\" if at least one of its elements is valid against the given schema."),
		propertyNames: C("If the instance is an object, this keyword validates if every property name in the instance validates against the provided schema."),
		const: C("An instance validates successfully against this keyword if its value is equal to the value of the keyword."),
		contentMediaType: C("Describes the media type of a string property."),
		contentEncoding: C("Describes the content encoding of a string property."),
		if: C("The validation outcome of the \"if\" subschema controls which of the \"then\" or \"else\" keywords are evaluated."),
		then: C("The \"if\" subschema is used for validation when the \"if\" subschema succeeds."),
		else: C("The \"else\" subschema is used for validation when the \"if\" subschema fails.")
	};
	for (const e in Vi.schemas) {
		const t = Vi.schemas[e];
		for (const n in t.properties) {
			let r = t.properties[n];
			typeof r == "boolean" && (r = t.properties[n] = {});
			const i = Nf[n];
			i && (r.description = i);
		}
	}
	var vl;
	(() => {
		var e = { 470: (i) => {
			function s(l) {
				if (typeof l != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(l));
			}
			function a(l, u) {
				for (var f, h = "", g = 0, m = -1, d = 0, p = 0; p <= l.length; ++p) {
					if (p < l.length) f = l.charCodeAt(p);
					else {
						if (f === 47) break;
						f = 47;
					}
					if (f === 47) {
						if (!(m === p - 1 || d === 1)) if (m !== p - 1 && d === 2) {
							if (h.length < 2 || g !== 2 || h.charCodeAt(h.length - 1) !== 46 || h.charCodeAt(h.length - 2) !== 46) {
								if (h.length > 2) {
									var v = h.lastIndexOf("/");
									if (v !== h.length - 1) {
										v === -1 ? (h = "", g = 0) : g = (h = h.slice(0, v)).length - 1 - h.lastIndexOf("/"), m = p, d = 0;
										continue;
									}
								} else if (h.length === 2 || h.length === 1) {
									h = "", g = 0, m = p, d = 0;
									continue;
								}
							}
							u && (h.length > 0 ? h += "/.." : h = "..", g = 2);
						} else h.length > 0 ? h += "/" + l.slice(m + 1, p) : h = l.slice(m + 1, p), g = p - m - 1;
						m = p, d = 0;
					} else f === 46 && d !== -1 ? ++d : d = -1;
				}
				return h;
			}
			var o = {
				resolve: function() {
					for (var l, u = "", f = !1, h = arguments.length - 1; h >= -1 && !f; h--) {
						var g;
						h >= 0 ? g = arguments[h] : (l === void 0 && (l = process.cwd()), g = l), s(g), g.length !== 0 && (u = g + "/" + u, f = g.charCodeAt(0) === 47);
					}
					return u = a(u, !f), f ? u.length > 0 ? "/" + u : "/" : u.length > 0 ? u : ".";
				},
				normalize: function(l) {
					if (s(l), l.length === 0) return ".";
					var u = l.charCodeAt(0) === 47, f = l.charCodeAt(l.length - 1) === 47;
					return (l = a(l, !u)).length !== 0 || u || (l = "."), l.length > 0 && f && (l += "/"), u ? "/" + l : l;
				},
				isAbsolute: function(l) {
					return s(l), l.length > 0 && l.charCodeAt(0) === 47;
				},
				join: function() {
					if (arguments.length === 0) return ".";
					for (var l, u = 0; u < arguments.length; ++u) {
						var f = arguments[u];
						s(f), f.length > 0 && (l === void 0 ? l = f : l += "/" + f);
					}
					return l === void 0 ? "." : o.normalize(l);
				},
				relative: function(l, u) {
					if (s(l), s(u), l === u || (l = o.resolve(l)) === (u = o.resolve(u))) return "";
					for (var f = 1; f < l.length && l.charCodeAt(f) === 47; ++f);
					for (var h = l.length, g = h - f, m = 1; m < u.length && u.charCodeAt(m) === 47; ++m);
					for (var d = u.length - m, p = g < d ? g : d, v = -1, w = 0; w <= p; ++w) {
						if (w === p) {
							if (d > p) {
								if (u.charCodeAt(m + w) === 47) return u.slice(m + w + 1);
								if (w === 0) return u.slice(m + w);
							} else g > p && (l.charCodeAt(f + w) === 47 ? v = w : w === 0 && (v = 0));
							break;
						}
						var L = l.charCodeAt(f + w);
						if (L !== u.charCodeAt(m + w)) break;
						L === 47 && (v = w);
					}
					var b = "";
					for (w = f + v + 1; w <= h; ++w) w !== h && l.charCodeAt(w) !== 47 || (b.length === 0 ? b += ".." : b += "/..");
					return b.length > 0 ? b + u.slice(m + v) : (m += v, u.charCodeAt(m) === 47 && ++m, u.slice(m));
				},
				_makeLong: function(l) {
					return l;
				},
				dirname: function(l) {
					if (s(l), l.length === 0) return ".";
					for (var u = l.charCodeAt(0), f = u === 47, h = -1, g = !0, m = l.length - 1; m >= 1; --m) if ((u = l.charCodeAt(m)) === 47) {
						if (!g) {
							h = m;
							break;
						}
					} else g = !1;
					return h === -1 ? f ? "/" : "." : f && h === 1 ? "//" : l.slice(0, h);
				},
				basename: function(l, u) {
					if (u !== void 0 && typeof u != "string") throw new TypeError("\"ext\" argument must be a string");
					s(l);
					var f, h = 0, g = -1, m = !0;
					if (u !== void 0 && u.length > 0 && u.length <= l.length) {
						if (u.length === l.length && u === l) return "";
						var d = u.length - 1, p = -1;
						for (f = l.length - 1; f >= 0; --f) {
							var v = l.charCodeAt(f);
							if (v === 47) {
								if (!m) {
									h = f + 1;
									break;
								}
							} else p === -1 && (m = !1, p = f + 1), d >= 0 && (v === u.charCodeAt(d) ? --d == -1 && (g = f) : (d = -1, g = p));
						}
						return h === g ? g = p : g === -1 && (g = l.length), l.slice(h, g);
					}
					for (f = l.length - 1; f >= 0; --f) if (l.charCodeAt(f) === 47) {
						if (!m) {
							h = f + 1;
							break;
						}
					} else g === -1 && (m = !1, g = f + 1);
					return g === -1 ? "" : l.slice(h, g);
				},
				extname: function(l) {
					s(l);
					for (var u = -1, f = 0, h = -1, g = !0, m = 0, d = l.length - 1; d >= 0; --d) {
						var p = l.charCodeAt(d);
						if (p !== 47) h === -1 && (g = !1, h = d + 1), p === 46 ? u === -1 ? u = d : m !== 1 && (m = 1) : u !== -1 && (m = -1);
						else if (!g) {
							f = d + 1;
							break;
						}
					}
					return u === -1 || h === -1 || m === 0 || m === 1 && u === h - 1 && u === f + 1 ? "" : l.slice(u, h);
				},
				format: function(l) {
					if (l === null || typeof l != "object") throw new TypeError("The \"pathObject\" argument must be of type Object. Received type " + typeof l);
					return (function(u, f) {
						var h = f.dir || f.root, g = f.base || (f.name || "") + (f.ext || "");
						return h ? h === f.root ? h + g : h + "/" + g : g;
					})(0, l);
				},
				parse: function(l) {
					s(l);
					var u = {
						root: "",
						dir: "",
						base: "",
						ext: "",
						name: ""
					};
					if (l.length === 0) return u;
					var f, h = l.charCodeAt(0), g = h === 47;
					g ? (u.root = "/", f = 1) : f = 0;
					for (var m = -1, d = 0, p = -1, v = !0, w = l.length - 1, L = 0; w >= f; --w) if ((h = l.charCodeAt(w)) !== 47) p === -1 && (v = !1, p = w + 1), h === 46 ? m === -1 ? m = w : L !== 1 && (L = 1) : m !== -1 && (L = -1);
					else if (!v) {
						d = w + 1;
						break;
					}
					return m === -1 || p === -1 || L === 0 || L === 1 && m === p - 1 && m === d + 1 ? p !== -1 && (u.base = u.name = d === 0 && g ? l.slice(1, p) : l.slice(d, p)) : (d === 0 && g ? (u.name = l.slice(1, m), u.base = l.slice(1, p)) : (u.name = l.slice(d, m), u.base = l.slice(d, p)), u.ext = l.slice(m, p)), d > 0 ? u.dir = l.slice(0, d - 1) : g && (u.dir = "/"), u;
				},
				sep: "/",
				delimiter: ":",
				win32: null,
				posix: null
			};
			o.posix = o, i.exports = o;
		} }, t = {};
		function n(i) {
			var s = t[i];
			if (s !== void 0) return s.exports;
			var a = t[i] = { exports: {} };
			return e[i](a, a.exports, n), a.exports;
		}
		n.d = (i, s) => {
			for (var a in s) n.o(s, a) && !n.o(i, a) && Object.defineProperty(i, a, {
				enumerable: !0,
				get: s[a]
			});
		}, n.o = (i, s) => Object.prototype.hasOwnProperty.call(i, s), n.r = (i) => {
			typeof Symbol < "u" && Symbol.toStringTag && Object.defineProperty(i, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(i, "__esModule", { value: !0 });
		};
		var r = {};
		(() => {
			let i;
			n.r(r), n.d(r, {
				URI: () => g,
				Utils: () => V
			}), typeof process == "object" ? i = process.platform === "win32" : typeof navigator == "object" && (i = navigator.userAgent.indexOf("Windows") >= 0);
			const s = /^\w[\w\d+.-]*$/, a = /^\//, o = /^\/\//;
			function l(k, E) {
				if (!k.scheme && E) throw new Error(`[UriError]: Scheme is missing: {scheme: "", authority: "${k.authority}", path: "${k.path}", query: "${k.query}", fragment: "${k.fragment}"}`);
				if (k.scheme && !s.test(k.scheme)) throw new Error("[UriError]: Scheme contains illegal characters.");
				if (k.path) {
					if (k.authority) {
						if (!a.test(k.path)) throw new Error("[UriError]: If a URI contains an authority component, then the path component must either be empty or begin with a slash (\"/\") character");
					} else if (o.test(k.path)) throw new Error("[UriError]: If a URI does not contain an authority component, then the path cannot begin with two slash characters (\"//\")");
				}
			}
			const u = "", f = "/", h = /^(([^:/?#]+?):)?(\/\/([^/?#]*))?([^?#]*)(\?([^#]*))?(#(.*))?/;
			class g {
				static isUri(E) {
					return E instanceof g || !!E && typeof E.authority == "string" && typeof E.fragment == "string" && typeof E.path == "string" && typeof E.query == "string" && typeof E.scheme == "string" && typeof E.fsPath == "string" && typeof E.with == "function" && typeof E.toString == "function";
				}
				scheme;
				authority;
				path;
				query;
				fragment;
				constructor(E, M, T, F, I, D = !1) {
					typeof E == "object" ? (this.scheme = E.scheme || u, this.authority = E.authority || u, this.path = E.path || u, this.query = E.query || u, this.fragment = E.fragment || u) : (this.scheme = (function($, B) {
						return $ || B ? $ : "file";
					})(E, D), this.authority = M || u, this.path = (function($, B) {
						switch ($) {
							case "https":
							case "http":
							case "file": B ? B[0] !== f && (B = f + B) : B = f;
						}
						return B;
					})(this.scheme, T || u), this.query = F || u, this.fragment = I || u, l(this, D));
				}
				get fsPath() {
					return L(this);
				}
				with(E) {
					if (!E) return this;
					let { scheme: M, authority: T, path: F, query: I, fragment: D } = E;
					return M === void 0 ? M = this.scheme : M === null && (M = u), T === void 0 ? T = this.authority : T === null && (T = u), F === void 0 ? F = this.path : F === null && (F = u), I === void 0 ? I = this.query : I === null && (I = u), D === void 0 ? D = this.fragment : D === null && (D = u), M === this.scheme && T === this.authority && F === this.path && I === this.query && D === this.fragment ? this : new d(M, T, F, I, D);
				}
				static parse(E, M = !1) {
					const T = h.exec(E);
					return T ? new d(T[2] || u, _(T[4] || u), _(T[5] || u), _(T[7] || u), _(T[9] || u), M) : new d(u, u, u, u, u);
				}
				static file(E) {
					let M = u;
					if (i && (E = E.replace(/\\/g, f)), E[0] === f && E[1] === f) {
						const T = E.indexOf(f, 2);
						T === -1 ? (M = E.substring(2), E = f) : (M = E.substring(2, T), E = E.substring(T) || f);
					}
					return new d("file", M, E, u, u);
				}
				static from(E) {
					const M = new d(E.scheme, E.authority, E.path, E.query, E.fragment);
					return l(M, !0), M;
				}
				toString(E = !1) {
					return b(this, E);
				}
				toJSON() {
					return this;
				}
				static revive(E) {
					if (E) {
						if (E instanceof g) return E;
						{
							const M = new d(E);
							return M._formatted = E.external, M._fsPath = E._sep === m ? E.fsPath : null, M;
						}
					}
					return E;
				}
			}
			const m = i ? 1 : void 0;
			class d extends g {
				_formatted = null;
				_fsPath = null;
				get fsPath() {
					return this._fsPath || (this._fsPath = L(this)), this._fsPath;
				}
				toString(E = !1) {
					return E ? b(this, !0) : (this._formatted || (this._formatted = b(this, !1)), this._formatted);
				}
				toJSON() {
					const E = { $mid: 1 };
					return this._fsPath && (E.fsPath = this._fsPath, E._sep = m), this._formatted && (E.external = this._formatted), this.path && (E.path = this.path), this.scheme && (E.scheme = this.scheme), this.authority && (E.authority = this.authority), this.query && (E.query = this.query), this.fragment && (E.fragment = this.fragment), E;
				}
			}
			const p = {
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
			function v(k, E, M) {
				let T, F = -1;
				for (let I = 0; I < k.length; I++) {
					const D = k.charCodeAt(I);
					if (D >= 97 && D <= 122 || D >= 65 && D <= 90 || D >= 48 && D <= 57 || D === 45 || D === 46 || D === 95 || D === 126 || E && D === 47 || M && D === 91 || M && D === 93 || M && D === 58) F !== -1 && (T += encodeURIComponent(k.substring(F, I)), F = -1), T !== void 0 && (T += k.charAt(I));
					else {
						T === void 0 && (T = k.substr(0, I));
						const $ = p[D];
						$ !== void 0 ? (F !== -1 && (T += encodeURIComponent(k.substring(F, I)), F = -1), T += $) : F === -1 && (F = I);
					}
				}
				return F !== -1 && (T += encodeURIComponent(k.substring(F))), T !== void 0 ? T : k;
			}
			function w(k) {
				let E;
				for (let M = 0; M < k.length; M++) {
					const T = k.charCodeAt(M);
					T === 35 || T === 63 ? (E === void 0 && (E = k.substr(0, M)), E += p[T]) : E !== void 0 && (E += k[M]);
				}
				return E !== void 0 ? E : k;
			}
			function L(k, E) {
				let M;
				return M = k.authority && k.path.length > 1 && k.scheme === "file" ? `//${k.authority}${k.path}` : k.path.charCodeAt(0) === 47 && (k.path.charCodeAt(1) >= 65 && k.path.charCodeAt(1) <= 90 || k.path.charCodeAt(1) >= 97 && k.path.charCodeAt(1) <= 122) && k.path.charCodeAt(2) === 58 ? k.path[1].toLowerCase() + k.path.substr(2) : k.path, i && (M = M.replace(/\//g, "\\")), M;
			}
			function b(k, E) {
				const M = E ? w : v;
				let T = "", { scheme: F, authority: I, path: D, query: $, fragment: B } = k;
				if (F && (T += F, T += ":"), (I || F === "file") && (T += f, T += f), I) {
					let G = I.indexOf("@");
					if (G !== -1) {
						const Z = I.substr(0, G);
						I = I.substr(G + 1), G = Z.lastIndexOf(":"), G === -1 ? T += M(Z, !1, !1) : (T += M(Z.substr(0, G), !1, !1), T += ":", T += M(Z.substr(G + 1), !1, !0)), T += "@";
					}
					I = I.toLowerCase(), G = I.lastIndexOf(":"), G === -1 ? T += M(I, !1, !0) : (T += M(I.substr(0, G), !1, !0), T += I.substr(G));
				}
				if (D) {
					if (D.length >= 3 && D.charCodeAt(0) === 47 && D.charCodeAt(2) === 58) {
						const G = D.charCodeAt(1);
						G >= 65 && G <= 90 && (D = `/${String.fromCharCode(G + 32)}:${D.substr(3)}`);
					} else if (D.length >= 2 && D.charCodeAt(1) === 58) {
						const G = D.charCodeAt(0);
						G >= 65 && G <= 90 && (D = `${String.fromCharCode(G + 32)}:${D.substr(2)}`);
					}
					T += M(D, !0, !1);
				}
				return $ && (T += "?", T += M($, !1, !1)), B && (T += "#", T += E ? B : v(B, !1, !1)), T;
			}
			function S(k) {
				try {
					return decodeURIComponent(k);
				} catch {
					return k.length > 3 ? k.substr(0, 3) + S(k.substr(3)) : k;
				}
			}
			const y = /(%[0-9A-Za-z][0-9A-Za-z])+/g;
			function _(k) {
				return k.match(y) ? k.replace(y, ((E) => S(E))) : k;
			}
			var N = n(470);
			const A = N.posix || N, P = "/";
			var V;
			(function(k) {
				k.joinPath = function(E, ...M) {
					return E.with({ path: A.join(E.path, ...M) });
				}, k.resolvePath = function(E, ...M) {
					let T = E.path, F = !1;
					T[0] !== P && (T = P + T, F = !0);
					let I = A.resolve(T, ...M);
					return F && I[0] === P && !E.authority && (I = I.substring(1)), E.with({ path: I });
				}, k.dirname = function(E) {
					if (E.path.length === 0 || E.path === P) return E;
					let M = A.dirname(E.path);
					return M.length === 1 && M.charCodeAt(0) === 46 && (M = ""), E.with({ path: M });
				}, k.basename = function(E) {
					return A.basename(E.path);
				}, k.extname = function(E) {
					return A.extname(E.path);
				};
			})(V || (V = {}));
		})(), vl = r;
	})();
	const { URI: Qt, Utils: w2 } = vl;
	function Sf(e, t) {
		if (typeof e != "string") throw new TypeError("Expected a string");
		const n = String(e);
		let r = "";
		const i = !!t, s = !!t;
		let a = !1;
		const o = t && typeof t.flags == "string" ? t.flags : "";
		let l;
		for (let u = 0, f = n.length; u < f; u++) switch (l = n[u], l) {
			case "/":
			case "$":
			case "^":
			case "+":
			case ".":
			case "(":
			case ")":
			case "=":
			case "!":
			case "|":
				r += "\\" + l;
				break;
			case "?": if (i) {
				r += ".";
				break;
			}
			case "[":
			case "]": if (i) {
				r += l;
				break;
			}
			case "{": if (i) {
				a = !0, r += "(";
				break;
			}
			case "}": if (i) {
				a = !1, r += ")";
				break;
			}
			case ",":
				if (a) {
					r += "|";
					break;
				}
				r += "\\" + l;
				break;
			case "*":
				const h = n[u - 1];
				let g = 1;
				for (; n[u + 1] === "*";) g++, u++;
				const m = n[u + 1];
				s ? g > 1 && (h === "/" || h === void 0 || h === "{" || h === ",") && (m === "/" || m === void 0 || m === "," || m === "}") ? (m === "/" ? u++ : h === "/" && r.endsWith("\\/") && (r = r.substr(0, r.length - 2)), r += "((?:[^/]*(?:/|$))*)") : r += "([^/]*)" : r += ".*";
				break;
			default: r += l;
		}
		return (!o || !~o.indexOf("g")) && (r = "^" + r + "$"), new RegExp(r, o);
	}
	const _f = "!", xf = "/";
	var Af = class {
		constructor(e, t, n) {
			this.folderUri = t, this.uris = n, this.globWrappers = [];
			try {
				for (let r of e) {
					const i = r[0] !== _f;
					i || (r = r.substring(1)), r.length > 0 && (r[0] === xf && (r = r.substring(1)), this.globWrappers.push({
						regexp: Sf("**/" + r, {
							extended: !0,
							globstar: !0
						}),
						include: i
					}));
				}
				t && (t = wl(t), t.endsWith("/") || (t = t + "/"), this.folderUri = t);
			} catch {
				this.globWrappers.length = 0, this.uris = [];
			}
		}
		matchesPattern(e) {
			if (this.folderUri && !e.startsWith(this.folderUri)) return !1;
			let t = !1;
			for (const { regexp: n, include: r } of this.globWrappers) n.test(e) && (t = r);
			return t;
		}
		getURIs() {
			return this.uris;
		}
	}, Rf = class {
		constructor(e, t, n) {
			this.service = e, this.uri = t, this.dependencies = /* @__PURE__ */ new Set(), this.anchors = void 0, n && (this.unresolvedSchema = this.service.promise.resolve(new xn(n)));
		}
		getUnresolvedSchema() {
			return this.unresolvedSchema || (this.unresolvedSchema = this.service.loadSchema(this.uri)), this.unresolvedSchema;
		}
		getResolvedSchema() {
			return this.resolvedSchema || (this.resolvedSchema = this.getUnresolvedSchema().then((e) => this.service.resolveSchemaContent(e, this))), this.resolvedSchema;
		}
		clearSchema() {
			const e = !!this.unresolvedSchema;
			return this.resolvedSchema = void 0, this.unresolvedSchema = void 0, this.dependencies.clear(), this.anchors = void 0, e;
		}
	}, xn = class {
		constructor(e, t = []) {
			this.schema = e, this.errors = t;
		}
	}, yl = class {
		constructor(e, t = [], n = [], r) {
			this.schema = e, this.errors = t, this.warnings = n, this.schemaDraft = r;
		}
		getSection(e) {
			const t = this.getSectionRecursive(e, this.schema);
			if (t) return Re(t);
		}
		getSectionRecursive(e, t) {
			if (!t || typeof t == "boolean" || e.length === 0) return t;
			const n = e.shift();
			if (t.properties && typeof t.properties[n]) return this.getSectionRecursive(e, t.properties[n]);
			if (t.patternProperties) {
				for (const r of Object.keys(t.patternProperties)) if (tr(r)?.test(n)) return this.getSectionRecursive(e, t.patternProperties[r]);
			} else {
				if (typeof t.additionalProperties == "object") return this.getSectionRecursive(e, t.additionalProperties);
				if (n.match("[0-9]+")) {
					if (Array.isArray(t.items)) {
						const r = parseInt(n, 10);
						if (!isNaN(r) && t.items[r]) return this.getSectionRecursive(e, t.items[r]);
					} else if (t.items) return this.getSectionRecursive(e, t.items);
				}
			}
		}
	}, Ef = class {
		constructor(e, t, n) {
			this.contextService = t, this.requestService = e, this.promiseConstructor = n || Promise, this.callOnDispose = [], this.contributionSchemas = {}, this.contributionAssociations = [], this.schemasById = {}, this.filePatternAssociations = [], this.registeredSchemasIds = {};
		}
		getRegisteredSchemaIds(e) {
			return Object.keys(this.registeredSchemasIds).filter((t) => {
				const n = Qt.parse(t).scheme;
				return n !== "schemaservice" && (!e || e(n));
			});
		}
		get promise() {
			return this.promiseConstructor;
		}
		dispose() {
			for (; this.callOnDispose.length > 0;) this.callOnDispose.pop()();
		}
		onResourceChange(e) {
			this.cachedSchemaForResource = void 0;
			let t = !1;
			e = it(e);
			const n = [e], r = Object.keys(this.schemasById).map((i) => this.schemasById[i]);
			for (; n.length;) {
				const i = n.pop();
				for (let s = 0; s < r.length; s++) {
					const a = r[s];
					a && (a.uri === i || a.dependencies.has(i)) && (a.uri !== i && n.push(a.uri), a.clearSchema() && (t = !0), r[s] = void 0);
				}
			}
			return t;
		}
		setSchemaContributions(e) {
			if (e.schemas) {
				const t = e.schemas;
				for (const n in t) {
					const r = it(n);
					this.contributionSchemas[r] = this.addSchemaHandle(r, t[n]);
				}
			}
			if (Array.isArray(e.schemaAssociations)) {
				const t = e.schemaAssociations;
				for (let n of t) {
					const r = n.uris.map(it), i = this.addFilePatternAssociation(n.pattern, n.folderUri, r);
					this.contributionAssociations.push(i);
				}
			}
		}
		addSchemaHandle(e, t) {
			const n = new Rf(this, e, t);
			return this.schemasById[e] = n, n;
		}
		getOrAddSchemaHandle(e, t) {
			return this.schemasById[e] || this.addSchemaHandle(e, t);
		}
		addFilePatternAssociation(e, t, n) {
			const r = new Af(e, t, n);
			return this.filePatternAssociations.push(r), r;
		}
		registerExternalSchema(e) {
			const t = it(e.uri);
			return this.registeredSchemasIds[t] = !0, this.cachedSchemaForResource = void 0, e.fileMatch && e.fileMatch.length && this.addFilePatternAssociation(e.fileMatch, e.folderUri, [t]), e.schema ? this.addSchemaHandle(t, e.schema) : this.getOrAddSchemaHandle(t);
		}
		clearExternalSchemas() {
			this.schemasById = {}, this.filePatternAssociations = [], this.registeredSchemasIds = {}, this.cachedSchemaForResource = void 0;
			for (const e in this.contributionSchemas) this.schemasById[e] = this.contributionSchemas[e], this.registeredSchemasIds[e] = !0;
			for (const e of this.contributionAssociations) this.filePatternAssociations.push(e);
		}
		getResolvedSchema(e) {
			const t = it(e), n = this.schemasById[t];
			return n ? n.getResolvedSchema() : this.promise.resolve(void 0);
		}
		loadSchema(e) {
			if (!this.requestService) {
				const t = C("Unable to load schema from '{0}'. No schema request service available", An(e));
				return this.promise.resolve(new xn({}, [t]));
			}
			return e.startsWith("http://json-schema.org/") && (e = "https" + e.substring(4)), this.requestService(e).then((t) => {
				if (!t) return new xn({}, [C("Unable to load schema from '{0}': No content.", An(e))]);
				const n = [];
				t.charCodeAt(0) === 65279 && (n.push(C("Problem reading content from '{0}': UTF-8 with BOM detected, only UTF 8 is allowed.", An(e))), t = t.trimStart());
				let r = {};
				const i = [];
				return r = Hh(t, i), i.length && n.push(C("Unable to parse content from '{0}': Parse error at offset {1}.", An(e), i[0].offset)), new xn(r, n);
			}, (t) => {
				let n = t.toString();
				const r = t.toString().split("Error: ");
				return r.length > 1 && (n = r[1]), Ln(n, ".") && (n = n.substr(0, n.length - 1)), new xn({}, [C("Unable to load schema from '{0}': {1}.", An(e), n)]);
			});
		}
		resolveSchemaContent(e, t) {
			const n = e.errors.slice(0), r = e.schema;
			let i = r.$schema ? it(r.$schema) : void 0;
			if (i === "http://json-schema.org/draft-03/schema") return this.promise.resolve(new yl({}, [C("Draft-03 schemas are not supported.")], [], i));
			let s = /* @__PURE__ */ new Set();
			const a = this.contextService, o = (d, p) => {
				p = decodeURIComponent(p);
				let v = d;
				return p[0] === "/" && (p = p.substring(1)), p.split("/").some((w) => (w = w.replace(/~1/g, "/").replace(/~0/g, "~"), v = v[w], !v)), v;
			}, l = (d, p, v) => (p.anchors || (p.anchors = m(d)), p.anchors.get(v)), u = (d, p) => {
				for (const v in p) p.hasOwnProperty(v) && v !== "id" && v !== "$id" && (d[v] = p[v]);
			}, f = (d, p, v, w) => {
				let L;
				w === void 0 || w.length === 0 ? L = p : w.charAt(0) === "/" ? L = o(p, w) : L = l(p, v, w), L ? u(d, L) : n.push(C("$ref '{0}' in '{1}' can not be resolved.", w || "", v.uri));
			}, h = (d, p, v, w) => {
				a && !/^[A-Za-z][A-Za-z0-9+\-.+]*:\/\/.*/.test(p) && (p = a.resolveRelativePath(p, w.uri)), p = it(p);
				const L = this.getOrAddSchemaHandle(p);
				return L.getUnresolvedSchema().then((b) => {
					if (w.dependencies.add(p), b.errors.length) {
						const S = v ? p + "#" + v : p;
						n.push(C("Problems loading reference '{0}': {1}", S, b.errors[0]));
					}
					return f(d, b.schema, L, v), g(d, b.schema, L);
				});
			}, g = (d, p, v) => {
				const w = [];
				return this.traverseNodes(d, (L) => {
					const b = /* @__PURE__ */ new Set();
					for (; L.$ref;) {
						const S = L.$ref, y = S.split("#", 2);
						if (delete L.$ref, y[0].length > 0) {
							w.push(h(L, y[0], y[1], v));
							return;
						} else if (!b.has(S)) {
							const _ = y[1];
							f(L, p, v, _), b.add(S);
						}
					}
					L.$recursiveRef && s.add("$recursiveRef"), L.$dynamicRef && s.add("$dynamicRef");
				}), this.promise.all(w);
			}, m = (d) => {
				const p = /* @__PURE__ */ new Map();
				return this.traverseNodes(d, (v) => {
					const w = v.$id || v.id, L = u1(w) && w.charAt(0) === "#" ? w.substring(1) : v.$anchor;
					L && (p.has(L) ? n.push(C("Duplicate anchor declaration: '{0}'", L)) : p.set(L, v)), v.$recursiveAnchor && s.add("$recursiveAnchor"), v.$dynamicAnchor && s.add("$dynamicAnchor");
				}), p;
			};
			return g(r, r, t).then((d) => {
				let p = [];
				return s.size && p.push(C("The schema uses meta-schema features ({0}) that are not yet supported by the validator.", Array.from(s.keys()).join(", "))), new yl(r, n, p, i);
			});
		}
		traverseNodes(e, t) {
			if (!e || typeof e != "object") return Promise.resolve(null);
			const n = /* @__PURE__ */ new Set(), r = (...u) => {
				for (const f of u) nt(f) && o.push(f);
			}, i = (...u) => {
				for (const f of u) if (nt(f)) for (const h in f) {
					const g = f[h];
					nt(g) && o.push(g);
				}
			}, s = (...u) => {
				for (const f of u) if (Array.isArray(f)) for (const h of f) nt(h) && o.push(h);
			}, a = (u) => {
				if (Array.isArray(u)) for (const f of u) nt(f) && o.push(f);
				else nt(u) && o.push(u);
			}, o = [e];
			let l = o.pop();
			for (; l;) n.has(l) || (n.add(l), t(l), r(l.additionalItems, l.additionalProperties, l.not, l.contains, l.propertyNames, l.if, l.then, l.else, l.unevaluatedItems, l.unevaluatedProperties), i(l.definitions, l.$defs, l.properties, l.patternProperties, l.dependencies, l.dependentSchemas), s(l.anyOf, l.allOf, l.oneOf, l.prefixItems), a(l.items)), l = o.pop();
		}
		getSchemaFromProperty(e, t) {
			if (t.root?.type === "object") {
				for (const n of t.root.properties) if (n.keyNode.value === "$schema" && n.valueNode?.type === "string") {
					let r = n.valueNode.value;
					return this.contextService && !/^\w[\w\d+.-]*:/.test(r) && (r = this.contextService.resolveRelativePath(r, e)), r;
				}
			}
		}
		getAssociatedSchemas(e) {
			const t = Object.create(null), n = [], r = wl(e);
			for (const i of this.filePatternAssociations) if (i.matchesPattern(r)) for (const s of i.getURIs()) t[s] || (n.push(s), t[s] = !0);
			return n;
		}
		getSchemaURIsForResource(e, t) {
			let n = t && this.getSchemaFromProperty(e, t);
			return n ? [n] : this.getAssociatedSchemas(e);
		}
		getSchemaForResource(e, t) {
			if (t) {
				let i = this.getSchemaFromProperty(e, t);
				if (i) {
					const s = it(i);
					return this.getOrAddSchemaHandle(s).getResolvedSchema();
				}
			}
			if (this.cachedSchemaForResource && this.cachedSchemaForResource.resource === e) return this.cachedSchemaForResource.resolvedSchema;
			const n = this.getAssociatedSchemas(e), r = n.length > 0 ? this.createCombinedSchema(e, n).getResolvedSchema() : this.promise.resolve(void 0);
			return this.cachedSchemaForResource = {
				resource: e,
				resolvedSchema: r
			}, r;
		}
		createCombinedSchema(e, t) {
			if (t.length === 1) return this.getOrAddSchemaHandle(t[0]);
			{
				const n = "schemaservice://combinedSchema/" + encodeURIComponent(e), r = { allOf: t.map((i) => ({ $ref: i })) };
				return this.addSchemaHandle(n, r);
			}
		}
		getMatchingSchemas(e, t, n) {
			if (n) {
				const r = n.id || "schemaservice://untitled/matchingSchemas/" + kf++;
				return this.addSchemaHandle(r, n).getResolvedSchema().then((i) => t.getMatchingSchemas(i.schema).filter((s) => !s.inverted));
			}
			return this.getSchemaForResource(e.uri, t).then((r) => r ? t.getMatchingSchemas(r.schema).filter((i) => !i.inverted) : []);
		}
	};
	let kf = 0;
	function it(e) {
		try {
			return Qt.parse(e).toString(!0);
		} catch {
			return e;
		}
	}
	function wl(e) {
		try {
			return Qt.parse(e).with({
				fragment: null,
				query: null
			}).toString(!0);
		} catch {
			return e;
		}
	}
	function An(e) {
		try {
			const t = Qt.parse(e);
			if (t.scheme === "file") return t.fsPath;
		} catch {}
		return e;
	}
	function Tf(e, t) {
		const n = [], r = [], i = [];
		let s = -1;
		const a = gt(e.getText(), !1);
		let o = a.scan();
		function l(d) {
			n.push(d), r.push(i.length);
		}
		for (; o !== 17;) {
			switch (o) {
				case 1:
				case 3: {
					const d = e.positionAt(a.getTokenOffset()).line, p = {
						startLine: d,
						endLine: d,
						kind: o === 1 ? "object" : "array"
					};
					i.push(p);
					break;
				}
				case 2:
				case 4: {
					const d = o === 2 ? "object" : "array";
					if (i.length > 0 && i[i.length - 1].kind === d) {
						const p = i.pop(), v = e.positionAt(a.getTokenOffset()).line;
						p && v > p.startLine + 1 && s !== p.startLine && (p.endLine = v - 1, l(p), s = p.startLine);
					}
					break;
				}
				case 13: {
					const d = e.positionAt(a.getTokenOffset()).line, p = e.positionAt(a.getTokenOffset() + a.getTokenLength()).line;
					a.getTokenError() === 1 && d + 1 < e.lineCount ? a.setPosition(e.offsetAt(ee.create(d + 1, 0))) : d < p && (l({
						startLine: d,
						endLine: p,
						kind: Nn.Comment
					}), s = d);
					break;
				}
				case 12: {
					const d = e.getText().substr(a.getTokenOffset(), a.getTokenLength()).match(/^\/\/\s*#(region\b)|(endregion\b)/);
					if (d) {
						const p = e.positionAt(a.getTokenOffset()).line;
						if (d[1]) {
							const v = {
								startLine: p,
								endLine: p,
								kind: Nn.Region
							};
							i.push(v);
						} else {
							let v = i.length - 1;
							for (; v >= 0 && i[v].kind !== Nn.Region;) v--;
							if (v >= 0) {
								const w = i[v];
								i.length = v, p > w.startLine && s !== w.startLine && (w.endLine = p, l(w), s = w.startLine);
							}
						}
					}
					break;
				}
			}
			o = a.scan();
		}
		const u = t && t.rangeLimit;
		if (typeof u != "number" || n.length <= u) return n;
		t && t.onRangeLimitExceeded && t.onRangeLimitExceeded(e.uri);
		const f = [];
		for (let d of r) d < 30 && (f[d] = (f[d] || 0) + 1);
		let h = 0, g = 0;
		for (let d = 0; d < f.length; d++) {
			const p = f[d];
			if (p) {
				if (p + h > u) {
					g = d;
					break;
				}
				h += p;
			}
		}
		const m = [];
		for (let d = 0; d < n.length; d++) {
			const p = r[d];
			typeof p == "number" && (p < g || p === g && h++ < u) && m.push(n[d]);
		}
		return m;
	}
	function Mf(e, t, n) {
		function r(o) {
			let l = e.offsetAt(o), u = n.getNodeFromOffset(l, !0);
			const f = [];
			for (; u;) {
				switch (u.type) {
					case "string":
					case "object":
					case "array":
						const g = u.offset + 1, m = u.offset + u.length - 1;
						g < m && l >= g && l <= m && f.push(i(g, m)), f.push(i(u.offset, u.offset + u.length));
						break;
					case "number":
					case "boolean":
					case "null":
					case "property": f.push(i(u.offset, u.offset + u.length));
				}
				if (u.type === "property" || u.parent && u.parent.type === "array") {
					const g = a(u.offset + u.length, 5);
					g !== -1 && f.push(i(u.offset, g));
				}
				u = u.parent;
			}
			let h;
			for (let g = f.length - 1; g >= 0; g--) h = sr.create(f[g], h);
			return h || (h = sr.create(z.create(o, o))), h;
		}
		function i(o, l) {
			return z.create(e.positionAt(o), e.positionAt(l));
		}
		const s = gt(e.getText(), !0);
		function a(o, l) {
			return s.setPosition(o), s.scan() === l ? s.getTokenOffset() + s.getTokenLength() : -1;
		}
		return t.map(r);
	}
	function $i(e, t, n) {
		let r;
		if (n) {
			const s = e.offsetAt(n.start);
			r = {
				offset: s,
				length: e.offsetAt(n.end) - s
			};
		}
		const i = {
			tabSize: t ? t.tabSize : 4,
			insertSpaces: t?.insertSpaces === !0,
			insertFinalNewline: t?.insertFinalNewline === !0,
			eol: `
`,
			keepLines: t?.keepLines === !0
		};
		return Qh(e.getText(), r, i).map((s) => Be.replace(z.create(e.positionAt(s.offset), e.positionAt(s.offset + s.length)), s.content));
	}
	var le;
	(function(e) {
		e[e.Object = 0] = "Object", e[e.Array = 1] = "Array";
	})(le || (le = {}));
	var or = class {
		constructor(e, t) {
			this.propertyName = e ?? "", this.beginningLineNumber = t, this.childrenProperties = [], this.lastProperty = !1, this.noKeyName = !1;
		}
		addChildProperty(e) {
			if (e.parent = this, this.childrenProperties.length > 0) {
				let t = 0;
				e.noKeyName ? t = this.childrenProperties.length : t = Pf(this.childrenProperties, e, Cf), t < 0 && (t = t * -1 - 1), this.childrenProperties.splice(t, 0, e);
			} else this.childrenProperties.push(e);
			return e;
		}
	};
	function Cf(e, t) {
		const n = e.propertyName.toLowerCase(), r = t.propertyName.toLowerCase();
		return n < r ? -1 : n > r ? 1 : 0;
	}
	function Pf(e, t, n) {
		const r = t.propertyName.toLowerCase(), i = e[0].propertyName.toLowerCase(), s = e[e.length - 1].propertyName.toLowerCase();
		if (r < i) return 0;
		if (r > s) return e.length;
		let a = 0, o = e.length - 1;
		for (; a <= o;) {
			let l = o + a >> 1, u = n(t, e[l]);
			if (u > 0) a = l + 1;
			else if (u < 0) o = l - 1;
			else return l;
		}
		return -a - 1;
	}
	function If(e, t) {
		const n = {
			...t,
			keepLines: !1
		}, r = De.applyEdits(e, $i(e, n, void 0)), i = De.create("test://test.json", "json", 0, r), s = Ff(i, Df(i)), a = $i(s, n, void 0), o = De.applyEdits(s, a);
		return [Be.replace(z.create(ee.create(0, 0), e.positionAt(e.getText().length)), o)];
	}
	function Df(e) {
		const t = e.getText(), n = gt(t, !1);
		let r = new or(), i = r, s = r, a = r, o, l = 0, u = 0, f, h, g = -1, m = -1, d = 0, p = 0, v = [], w = !1, L = !1;
		for (; (o = n.scan()) !== 17;) {
			if (w === !0 && o !== 14 && o !== 15 && o !== 12 && o !== 13 && s.endLineNumber === void 0) {
				let b = n.getTokenStartLine();
				h === 2 || h === 4 ? a.endLineNumber = b - 1 : s.endLineNumber = b - 1, d = b, w = !1;
			}
			if (L === !0 && o !== 14 && o !== 15 && o !== 12 && o !== 13 && (d = n.getTokenStartLine(), L = !1), n.getTokenStartLine() !== l) {
				for (let b = l; b < n.getTokenStartLine(); b++) {
					const S = e.getText(z.create(ee.create(b, 0), ee.create(b + 1, 0))).length;
					u = u + S;
				}
				l = n.getTokenStartLine();
			}
			switch (o) {
				case 10:
					if (f === void 0 || f === 1 || f === 5 && v[v.length - 1] === le.Object) {
						const b = new or(n.getTokenValue(), d);
						a = s, s = i.addChildProperty(b);
					}
					break;
				case 3:
					if (r.beginningLineNumber === void 0 && (r.beginningLineNumber = n.getTokenStartLine()), v[v.length - 1] === le.Object) i = s;
					else if (v[v.length - 1] === le.Array) {
						const b = new or(n.getTokenValue(), d);
						b.noKeyName = !0, a = s, s = i.addChildProperty(b), i = s;
					}
					v.push(le.Array), s.type = le.Array, d = n.getTokenStartLine(), d++;
					break;
				case 1:
					if (r.beginningLineNumber === void 0) r.beginningLineNumber = n.getTokenStartLine();
					else if (v[v.length - 1] === le.Array) {
						const b = new or(n.getTokenValue(), d);
						b.noKeyName = !0, a = s, s = i.addChildProperty(b);
					}
					s.type = le.Object, v.push(le.Object), i = s, d = n.getTokenStartLine(), d++;
					break;
				case 4:
					p = n.getTokenStartLine(), v.pop(), s.endLineNumber === void 0 && (f === 2 || f === 4) && (s.endLineNumber = p - 1, s.lastProperty = !0, s.lineWhereToAddComma = g, s.indexWhereToAddComa = m, a = s, s = s ? s.parent : void 0, i = s), r.endLineNumber = p, d = p + 1;
					break;
				case 2:
					p = n.getTokenStartLine(), v.pop(), f !== 1 && (s.endLineNumber === void 0 && (s.endLineNumber = p - 1, s.lastProperty = !0, s.lineWhereToAddComma = g, s.indexWhereToAddComa = m), a = s, s = s ? s.parent : void 0, i = s), r.endLineNumber = n.getTokenStartLine(), d = p + 1;
					break;
				case 5:
					p = n.getTokenStartLine(), s.endLineNumber === void 0 && (v[v.length - 1] === le.Object || v[v.length - 1] === le.Array && (f === 2 || f === 4)) && (s.endLineNumber = p, s.commaIndex = n.getTokenOffset() - u, s.commaLine = p), (f === 2 || f === 4) && (a = s, s = s ? s.parent : void 0, i = s), d = p + 1;
					break;
				case 13: f === 5 && g === n.getTokenStartLine() && (v[v.length - 1] === le.Array && (h === 2 || h === 4) || v[v.length - 1] === le.Object) && (v[v.length - 1] === le.Array && (h === 2 || h === 4) || v[v.length - 1] === le.Object) && (s.endLineNumber = void 0, w = !0), (f === 1 || f === 3) && g === n.getTokenStartLine() && (L = !0);
			}
			o !== 14 && o !== 13 && o !== 12 && o !== 15 && (h = f, f = o, g = n.getTokenStartLine(), m = n.getTokenOffset() + n.getTokenLength() - u);
		}
		return r;
	}
	function Ff(e, t) {
		if (t.childrenProperties.length === 0) return e;
		const n = De.create("test://test.json", "json", 0, e.getText()), r = [];
		for (Ll(r, t, t.beginningLineNumber); r.length > 0;) {
			const i = r.shift(), s = i.propertyTreeArray;
			let a = i.beginningLineNumber;
			for (let o = 0; o < s.length; o++) {
				const l = s[o], u = z.create(ee.create(l.beginningLineNumber, 0), ee.create(l.endLineNumber + 1, 0)), f = e.getText(u), h = De.create("test://test.json", "json", 0, f);
				if (l.lastProperty === !0 && o !== s.length - 1) {
					const d = l.lineWhereToAddComma - l.beginningLineNumber, p = l.indexWhereToAddComa, v = {
						range: z.create(ee.create(d, p), ee.create(d, p)),
						text: ","
					};
					De.update(h, [v], 1);
				} else if (l.lastProperty === !1 && o === s.length - 1) {
					const d = l.commaIndex, p = l.commaLine - l.beginningLineNumber, v = {
						range: z.create(ee.create(p, d), ee.create(p, d + 1)),
						text: ""
					};
					De.update(h, [v], 1);
				}
				const g = l.endLineNumber - l.beginningLineNumber + 1, m = {
					range: z.create(ee.create(a, 0), ee.create(a + g, 0)),
					text: h.getText()
				};
				De.update(n, [m], 1), Ll(r, l, a), a = a + g;
			}
		}
		return n;
	}
	function Ll(e, t, n) {
		if (t.childrenProperties.length !== 0) if (t.type === le.Object) {
			let r = 1 / 0;
			for (const s of t.childrenProperties) s.beginningLineNumber < r && (r = s.beginningLineNumber);
			const i = r - t.beginningLineNumber;
			n = n + i, e.push(new Sl(n, t.childrenProperties));
		} else t.type === le.Array && Nl(e, t, n);
	}
	function Nl(e, t, n) {
		for (const r of t.childrenProperties) {
			if (r.type === le.Object) {
				let i = 1 / 0;
				for (const a of r.childrenProperties) a.beginningLineNumber < i && (i = a.beginningLineNumber);
				const s = i - r.beginningLineNumber;
				e.push(new Sl(n + r.beginningLineNumber - t.beginningLineNumber + s, r.childrenProperties));
			}
			r.type === le.Array && Nl(e, r, n + r.beginningLineNumber - t.beginningLineNumber);
		}
	}
	var Sl = class {
		constructor(e, t) {
			this.beginningLineNumber = e, this.propertyTreeArray = t;
		}
	};
	function Vf(e, t) {
		const n = [];
		return t.visit((r) => {
			if (r.type === "property" && r.keyNode.value === "$ref" && r.valueNode?.type === "string") {
				const i = Of(t, r.valueNode.value);
				if (i) {
					const s = e.positionAt(i.offset);
					n.push({
						target: `${e.uri}#${s.line + 1},${s.character + 1}`,
						range: $f(e, r.valueNode)
					});
				}
			}
			return !0;
		}), Promise.resolve(n);
	}
	function $f(e, t) {
		return z.create(e.positionAt(t.offset + 1), e.positionAt(t.offset + t.length - 1));
	}
	function Of(e, t) {
		const n = qf(t);
		return n ? Oi(n, e.root) : null;
	}
	function Oi(e, t) {
		if (!t) return null;
		if (e.length === 0) return t;
		const n = e.shift();
		if (t && t.type === "object") {
			const r = t.properties.find((i) => i.keyNode.value === n);
			return r ? Oi(e, r.valueNode) : null;
		} else if (t && t.type === "array" && n.match(/^(0|[1-9][0-9]*)$/)) {
			const r = Number.parseInt(n), i = t.items[r];
			return i ? Oi(e, i) : null;
		}
		return null;
	}
	function qf(e) {
		return e === "#" ? [] : e[0] !== "#" || e[1] !== "/" ? null : e.substring(2).split(/\//).map(Bf);
	}
	function Bf(e) {
		return e.replace(/~1/g, "/").replace(/~0/g, "~");
	}
	function Uf(e) {
		const t = e.promiseConstructor || Promise, n = new Ef(e.schemaRequestService, e.workspaceContext, t);
		n.setSchemaContributions(Vi);
		const r = new mf(n, e.contributions, t, e.clientCapabilities), i = new gf(n, e.contributions, t), s = new Lf(n), a = new pf(n, t);
		return {
			configure: (o) => {
				n.clearExternalSchemas(), o.schemas?.forEach(n.registerExternalSchema.bind(n)), a.configure(o);
			},
			resetSchema: (o) => n.onResourceChange(o),
			doValidation: a.doValidation.bind(a),
			getLanguageStatus: a.getLanguageStatus.bind(a),
			parseJSONDocument: (o) => ff(o, { collectComments: !0 }),
			newJSONDocument: (o, l) => hf(o, l),
			getMatchingSchemas: n.getMatchingSchemas.bind(n),
			doResolve: r.doResolve.bind(r),
			doComplete: r.doComplete.bind(r),
			findDocumentSymbols: s.findDocumentSymbols.bind(s),
			findDocumentSymbols2: s.findDocumentSymbols2.bind(s),
			findDocumentColors: s.findDocumentColors.bind(s),
			getColorPresentations: s.getColorPresentations.bind(s),
			doHover: i.doHover.bind(i),
			getFoldingRanges: Tf,
			getSelectionRanges: Mf,
			findDefinition: () => Promise.resolve([]),
			findLinks: Vf,
			format: (o, l, u) => $i(o, u, l),
			sort: (o, l) => If(o, l)
		};
	}
	let _l;
	typeof fetch < "u" && (_l = function(e) {
		return fetch(e).then((t) => t.text());
	});
	var jf = class {
		constructor(e, t) {
			this._ctx = e, this._languageSettings = t.languageSettings, this._languageId = t.languageId, this._languageService = Uf({
				workspaceContext: { resolveRelativePath: (n, r) => Hf(r.substr(0, r.lastIndexOf("/") + 1), n) },
				schemaRequestService: t.enableSchemaRequest ? _l : void 0,
				clientCapabilities: Mi.LATEST
			}), this._languageService.configure(this._languageSettings);
		}
		async doValidation(e) {
			let t = this._getTextDocument(e);
			if (t) {
				let n = this._languageService.parseJSONDocument(t);
				return this._languageService.doValidation(t, n, this._languageSettings);
			}
			return Promise.resolve([]);
		}
		async doComplete(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return null;
			let r = this._languageService.parseJSONDocument(n);
			return this._languageService.doComplete(n, t, r);
		}
		async doResolve(e) {
			return this._languageService.doResolve(e);
		}
		async doHover(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return null;
			let r = this._languageService.parseJSONDocument(n);
			return this._languageService.doHover(n, t, r);
		}
		async format(e, t, n) {
			let r = this._getTextDocument(e);
			if (!r) return [];
			let i = this._languageService.format(r, t, n);
			return Promise.resolve(i);
		}
		async resetSchema(e) {
			return Promise.resolve(this._languageService.resetSchema(e));
		}
		async findDocumentSymbols(e) {
			let t = this._getTextDocument(e);
			if (!t) return [];
			let n = this._languageService.parseJSONDocument(t), r = this._languageService.findDocumentSymbols2(t, n);
			return Promise.resolve(r);
		}
		async findDocumentColors(e) {
			let t = this._getTextDocument(e);
			if (!t) return [];
			let n = this._languageService.parseJSONDocument(t), r = this._languageService.findDocumentColors(t, n);
			return Promise.resolve(r);
		}
		async getColorPresentations(e, t, n) {
			let r = this._getTextDocument(e);
			if (!r) return [];
			let i = this._languageService.parseJSONDocument(r), s = this._languageService.getColorPresentations(r, i, t, n);
			return Promise.resolve(s);
		}
		async getFoldingRanges(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return [];
			let r = this._languageService.getFoldingRanges(n, t);
			return Promise.resolve(r);
		}
		async getSelectionRanges(e, t) {
			let n = this._getTextDocument(e);
			if (!n) return [];
			let r = this._languageService.parseJSONDocument(n), i = this._languageService.getSelectionRanges(n, t, r);
			return Promise.resolve(i);
		}
		async parseJSONDocument(e) {
			let t = this._getTextDocument(e);
			if (!t) return null;
			let n = this._languageService.parseJSONDocument(t);
			return Promise.resolve(n);
		}
		async getMatchingSchemas(e) {
			let t = this._getTextDocument(e);
			if (!t) return [];
			let n = this._languageService.parseJSONDocument(t);
			return Promise.resolve(this._languageService.getMatchingSchemas(t, n));
		}
		_getTextDocument(e) {
			let t = this._ctx.getMirrorModels();
			for (let n of t) if (n.uri.toString() === e) return De.create(e, this._languageId, n.version, n.getValue());
			return null;
		}
	};
	const Wf = 47, qi = 46;
	function zf(e) {
		return e.charCodeAt(0) === Wf;
	}
	function Hf(e, t) {
		if (zf(t)) {
			const n = Qt.parse(e), r = t.split("/");
			return n.with({ path: xl(r) }).toString();
		}
		return Gf(e, t);
	}
	function xl(e) {
		const t = [];
		for (const r of e) r.length === 0 || r.length === 1 && r.charCodeAt(0) === qi || (r.length === 2 && r.charCodeAt(0) === qi && r.charCodeAt(1) === qi ? t.pop() : t.push(r));
		e.length > 1 && e[e.length - 1].length === 0 && t.push("");
		let n = t.join("/");
		return e[0].length === 0 && (n = "/" + n), n;
	}
	function Gf(e, ...t) {
		const n = Qt.parse(e), r = n.path.split("/");
		for (let i of t) r.push(...i.split("/"));
		return n.with({ path: xl(r) }).toString();
	}
	self.onmessage = () => {
		$h((e, t) => new jf(e, t));
	};
})();

//# sourceMappingURL=json.worker-BVUFQS3X.js.map