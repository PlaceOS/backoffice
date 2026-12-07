import {
  authorisedAdminGuard,
  authorisedUserGuard
} from "./chunk-GWPTVCEM.js";
import {
  ProgressBarComponent
} from "./chunk-V4QPKBAF.js";
import {
  BackofficeUsersService
} from "./chunk-KE3NGJFO.js";
import {
  tenants_exports
} from "./chunk-J7UIOKFA.js";
import "./chunk-J24VJC73.js";
import "./chunk-APPOM3BM.js";
import "./chunk-TCQX5TOL.js";
import {
  ActivatedRoute,
  RouterOutlet,
  provideRouter,
  withHashLocation,
  withNavigationErrorHandler,
  withViewTransitions
} from "./chunk-T3FLJUD4.js";
import {
  SettingsService
} from "./chunk-BY7MGXCP.js";
import {
  VERSION
} from "./chunk-UUN5UGS5.js";
import {
  AsyncHandler
} from "./chunk-A6VGRDHN.js";
import {
  currentUser
} from "./chunk-SRTXX4K5.js";
import {
  authority,
  backofficeConfig,
  getLoadingMessage,
  invalidateToken,
  isMock,
  online,
  setLoadingMessage,
  setupPlace
} from "./chunk-XNCZCMET.js";
import {
  waitForSignalValue
} from "./chunk-OTF7M54K.js";
import {
  TranslatePipe
} from "./chunk-XA6Z6PBR.js";
import {
  LocaleService,
  localeFromUrl,
  setTranslationService
} from "./chunk-EEIIKS34.js";
import "./chunk-SGELKTWT.js";
import {
  CallFailed,
  orThrow
} from "./chunk-WBNSBJJ6.js";
import {
  log
} from "./chunk-Y2QSYZTA.js";
import {
  bootstrapApplication
} from "./chunk-A5R57BAV.js";
import {
  ApplicationRef,
  Component,
  DOCUMENT,
  DestroyRef,
  ErrorHandler,
  Injectable,
  InjectionToken,
  Injector,
  NEVER,
  NgModule,
  NgZone,
  Observable,
  RuntimeError,
  Subject,
  computed,
  filter,
  formatRuntimeError,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  map,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  setClassMetadata,
  setClassMetadataAsync,
  signal,
  switchMap,
  take,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefer,
  ɵɵdeferOnIdle,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomTemplate,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵgetInheritedFactory,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵproperty,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-T5QDWZ72.js";
import {
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/@angular/service-worker/fesm2022/service-worker.mjs
/**
 * @license Angular v22.2.3
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var ERR_SW_NOT_SUPPORTED = "Service workers are disabled or not supported by this browser";
var NgswCommChannel = class {
  serviceWorker;
  worker;
  registration;
  events;
  constructor(serviceWorker, injector) {
    this.serviceWorker = serviceWorker;
    if (!serviceWorker) {
      this.worker = this.events = this.registration = new Observable((subscriber) => subscriber.error(new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED)));
    } else {
      let currentWorker = null;
      const workerSubject = new Subject();
      this.worker = new Observable((subscriber) => {
        if (currentWorker !== null) {
          subscriber.next(currentWorker);
        }
        return workerSubject.subscribe((v) => subscriber.next(v));
      });
      const updateController = () => {
        const {
          controller
        } = serviceWorker;
        if (controller === null) {
          return;
        }
        currentWorker = controller;
        workerSubject.next(currentWorker);
      };
      serviceWorker.addEventListener("controllerchange", updateController);
      updateController();
      this.registration = this.worker.pipe(switchMap(() => serviceWorker.getRegistration().then((registration) => {
        if (!registration) {
          throw new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED);
        }
        return registration;
      })));
      const _events = new Subject();
      this.events = _events.asObservable();
      const messageListener = (event) => {
        const {
          data
        } = event;
        if (data?.type) {
          _events.next(data);
        }
      };
      serviceWorker.addEventListener("message", messageListener);
      const appRef = injector?.get(ApplicationRef, null, {
        optional: true
      });
      appRef?.onDestroy(() => {
        serviceWorker.removeEventListener("controllerchange", updateController);
        serviceWorker.removeEventListener("message", messageListener);
      });
    }
  }
  postMessage(action, payload) {
    return new Promise((resolve) => {
      this.worker.pipe(take(1)).subscribe((sw) => {
        sw.postMessage(__spreadValues({
          action
        }, payload));
        resolve();
      });
    });
  }
  postMessageWithOperation(type, payload, operationNonce) {
    const waitForOperationCompleted = this.waitForOperationCompleted(operationNonce);
    const postMessage = this.postMessage(type, payload);
    return Promise.all([postMessage, waitForOperationCompleted]).then(([, result]) => result);
  }
  generateNonce() {
    return Math.round(Math.random() * 1e7);
  }
  eventsOfType(type) {
    let filterFn;
    if (typeof type === "string") {
      filterFn = (event) => event.type === type;
    } else {
      filterFn = (event) => type.includes(event.type);
    }
    return this.events.pipe(filter(filterFn));
  }
  nextEventOfType(type) {
    return this.eventsOfType(type).pipe(take(1));
  }
  waitForOperationCompleted(nonce) {
    return new Promise((resolve, reject) => {
      this.eventsOfType("OPERATION_COMPLETED").pipe(filter((event) => event.nonce === nonce), take(1), map((event) => {
        if (event.result !== void 0) {
          return event.result;
        }
        throw new Error(event.error);
      })).subscribe({
        next: resolve,
        error: reject
      });
    });
  }
  get isEnabled() {
    return !!this.serviceWorker;
  }
};
var SwPush = class _SwPush {
  sw;
  messages;
  notificationClicks;
  notificationCloses;
  pushSubscriptionChanges;
  subscription;
  get isEnabled() {
    return this.sw.isEnabled;
  }
  pushManager = null;
  subscriptionChanges = new Subject();
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.messages = NEVER;
      this.notificationClicks = NEVER;
      this.notificationCloses = NEVER;
      this.pushSubscriptionChanges = NEVER;
      this.subscription = NEVER;
      return;
    }
    this.messages = this.sw.eventsOfType("PUSH").pipe(map((message) => message.data));
    this.notificationClicks = this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(map((message) => message.data));
    this.notificationCloses = this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(map((message) => message.data));
    this.pushSubscriptionChanges = this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(map((message) => message.data));
    this.pushManager = this.sw.registration.pipe(map((registration) => registration.pushManager));
    const workerDrivenSubscriptions = this.pushManager.pipe(switchMap((pm) => pm.getSubscription()));
    this.subscription = new Observable((subscriber) => {
      const workerDrivenSubscription = workerDrivenSubscriptions.subscribe(subscriber);
      const subscriptionChanges = this.subscriptionChanges.subscribe(subscriber);
      return () => {
        workerDrivenSubscription.unsubscribe();
        subscriptionChanges.unsubscribe();
      };
    });
  }
  requestSubscription(options) {
    if (!this.sw.isEnabled || this.pushManager === null) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const pushOptions = {
      userVisibleOnly: true
    };
    let key = this.decodeBase64(options.serverPublicKey.replace(/_/g, "/").replace(/-/g, "+"));
    let applicationServerKey = new Uint8Array(new ArrayBuffer(key.length));
    for (let i = 0; i < key.length; i++) {
      applicationServerKey[i] = key.charCodeAt(i);
    }
    pushOptions.applicationServerKey = applicationServerKey;
    return new Promise((resolve, reject) => {
      this.pushManager.pipe(switchMap((pm) => pm.subscribe(pushOptions)), take(1)).subscribe({
        next: (sub) => {
          this.subscriptionChanges.next(sub);
          resolve(sub);
        },
        error: reject
      });
    });
  }
  unsubscribe() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    const doUnsubscribe = (sub) => {
      if (sub === null) {
        throw new RuntimeError(5602, (typeof ngDevMode === "undefined" || ngDevMode) && "Not subscribed to push notifications.");
      }
      return sub.unsubscribe().then((success) => {
        if (!success) {
          throw new RuntimeError(5603, (typeof ngDevMode === "undefined" || ngDevMode) && "Unsubscribe failed!");
        }
        this.subscriptionChanges.next(null);
      });
    };
    return new Promise((resolve, reject) => {
      this.subscription.pipe(take(1), switchMap(doUnsubscribe)).subscribe({
        next: resolve,
        error: reject
      });
    });
  }
  decodeBase64(input) {
    return atob(input);
  }
  static \u0275fac = function SwPush_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SwPush)(\u0275\u0275inject(NgswCommChannel));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SwPush,
    factory: _SwPush.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwPush, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SwUpdate = class _SwUpdate {
  sw;
  versionUpdates;
  unrecoverable;
  get isEnabled() {
    return this.sw.isEnabled;
  }
  ongoingCheckForUpdate = null;
  constructor(sw) {
    this.sw = sw;
    if (!sw.isEnabled) {
      this.versionUpdates = NEVER;
      this.unrecoverable = NEVER;
      return;
    }
    this.versionUpdates = this.sw.eventsOfType(["VERSION_DETECTED", "VERSION_INSTALLATION_FAILED", "VERSION_READY", "NO_NEW_VERSION_DETECTED"]);
    this.unrecoverable = this.sw.eventsOfType("UNRECOVERABLE_STATE");
  }
  checkForUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new Error(ERR_SW_NOT_SUPPORTED));
    }
    if (this.ongoingCheckForUpdate) {
      return this.ongoingCheckForUpdate;
    }
    const nonce = this.sw.generateNonce();
    this.ongoingCheckForUpdate = this.sw.postMessageWithOperation("CHECK_FOR_UPDATES", {
      nonce
    }, nonce).finally(() => {
      this.ongoingCheckForUpdate = null;
    });
    return this.ongoingCheckForUpdate;
  }
  activateUpdate() {
    if (!this.sw.isEnabled) {
      return Promise.reject(new RuntimeError(5601, (typeof ngDevMode === "undefined" || ngDevMode) && ERR_SW_NOT_SUPPORTED));
    }
    const nonce = this.sw.generateNonce();
    return this.sw.postMessageWithOperation("ACTIVATE_UPDATE", {
      nonce
    }, nonce);
  }
  static \u0275fac = function SwUpdate_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SwUpdate)(\u0275\u0275inject(NgswCommChannel));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _SwUpdate,
    factory: _SwUpdate.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SwUpdate, [{
    type: Injectable
  }], () => [{
    type: NgswCommChannel
  }], null);
})();
var SCRIPT = new InjectionToken(typeof ngDevMode !== "undefined" && ngDevMode ? "NGSW_REGISTER_SCRIPT" : "");
function ngswAppInitializer() {
  if (false) {
    return;
  }
  const options = inject(SwRegistrationOptions);
  if (!("serviceWorker" in navigator && options.enabled !== false)) {
    return;
  }
  const script = inject(SCRIPT);
  const ngZone = inject(NgZone);
  const appRef = inject(ApplicationRef);
  ngZone.runOutsideAngular(() => {
    const sw = navigator.serviceWorker;
    const onControllerChange = () => sw.controller?.postMessage({
      action: "INITIALIZE"
    });
    sw.addEventListener("controllerchange", onControllerChange);
    appRef.onDestroy(() => {
      sw.removeEventListener("controllerchange", onControllerChange);
    });
  });
  ngZone.runOutsideAngular(() => {
    let readyToRegister;
    const {
      registrationStrategy
    } = options;
    if (typeof registrationStrategy === "function") {
      readyToRegister = new Promise((resolve) => registrationStrategy().subscribe(() => resolve()));
    } else {
      const [strategy, ...args] = (registrationStrategy || "registerWhenStable:30000").split(":");
      switch (strategy) {
        case "registerImmediately":
          readyToRegister = Promise.resolve();
          break;
        case "registerWithDelay":
          readyToRegister = delayWithTimeout(+args[0] || 0);
          break;
        case "registerWhenStable":
          readyToRegister = Promise.race([appRef.whenStable(), delayWithTimeout(+args[0])]);
          break;
        default:
          throw new RuntimeError(5600, (typeof ngDevMode === "undefined" || ngDevMode) && `Unknown ServiceWorker registration strategy: ${options.registrationStrategy}`);
      }
    }
    readyToRegister.then(() => {
      if (appRef.destroyed) {
        return;
      }
      navigator.serviceWorker.register(script, {
        scope: options.scope,
        updateViaCache: options.updateViaCache,
        type: options.type
      }).catch((err) => console.error(formatRuntimeError(5604, (typeof ngDevMode === "undefined" || ngDevMode) && "Service worker registration failed with: " + err)));
    });
  });
}
function delayWithTimeout(timeout) {
  return new Promise((resolve) => setTimeout(resolve, timeout));
}
function ngswCommChannelFactory() {
  const opts = inject(SwRegistrationOptions);
  const injector = inject(Injector);
  const isBrowser = true;
  return new NgswCommChannel(isBrowser && opts.enabled !== false ? navigator.serviceWorker : void 0, injector);
}
var SwRegistrationOptions = class {
  enabled;
  updateViaCache;
  type;
  scope;
  registrationStrategy;
};
function provideServiceWorker(script, options = {}) {
  return makeEnvironmentProviders([SwPush, SwUpdate, {
    provide: SCRIPT,
    useValue: script
  }, {
    provide: SwRegistrationOptions,
    useValue: options
  }, {
    provide: NgswCommChannel,
    useFactory: ngswCommChannelFactory
  }, provideAppInitializer(ngswAppInitializer)]);
}
var ServiceWorkerModule = class _ServiceWorkerModule {
  static register(script, options = {}) {
    return {
      ngModule: _ServiceWorkerModule,
      providers: [provideServiceWorker(script, options)]
    };
  }
  static \u0275fac = function ServiceWorkerModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ServiceWorkerModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _ServiceWorkerModule
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [SwPush, SwUpdate]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ServiceWorkerModule, [{
    type: NgModule,
    args: [{
      providers: [SwPush, SwUpdate]
    }]
  }], null, null);
})();

// src/app/common/application.ts
var _timer;
var _last_chunk_load_reload_key = "";
var CHUNK_LOAD_RELOAD_KEY = "BACKOFFICE.chunk_load_reload";
var _handled_chunk_errors = /* @__PURE__ */ new WeakSet();
var updateAvailable = signal(
  false,
  ...ngDevMode ? [{ debugName: "updateAvailable" }] : (
    /* istanbul ignore next */
    []
  )
);
function setupCache(cache, interval = 5 * 60 * 1e3) {
  if (cache.isEnabled) {
    if (_timer)
      clearInterval(_timer);
    _timer = setInterval(() => {
      log("CACHE", `Checking for updates...`);
      checkForUpdate(cache).catch((error) => log("CACHE", "Update check failed", [error], "warn", true));
    }, interval);
  }
}
function isChunkLoadError(error) {
  const checked = /* @__PURE__ */ new Set();
  const stack = [error];
  while (stack.length) {
    const current = stack.shift();
    if (!current || checked.has(current))
      continue;
    checked.add(current);
    if (typeof current === "string" && isChunkLoadErrorMessage(current)) {
      return true;
    }
    if (current instanceof Error) {
      if (isChunkLoadErrorMessage(current.name))
        return true;
      if (isChunkLoadErrorMessage(current.message))
        return true;
    }
    if (typeof current === "object") {
      const record = current;
      stack.push(record["ngOriginalError"]);
      stack.push(record["error"]);
      stack.push(record["cause"]);
      stack.push(record["message"]);
      stack.push(record["name"]);
    }
  }
  return false;
}
function reloadApplicationOnChunkLoadError(error, reload = () => location.reload()) {
  if (!isChunkLoadError(error))
    return false;
  if (error && typeof error === "object")
    _handled_chunk_errors.add(error);
  const reload_key = getChunkLoadReloadKey(error);
  if (getLastChunkLoadReloadKey() === reload_key) {
    return true;
  }
  setLastChunkLoadReloadKey(reload_key);
  log("ROUTER", "Lazy route chunk failed to load. Reloading application...");
  reload();
  return true;
}
function isHandledChunkLoadError(error) {
  return !!error && typeof error === "object" && _handled_chunk_errors.has(error);
}
async function checkForUpdate(cache) {
  if (cache.isEnabled && await cache.checkForUpdate()) {
    log("CACHE", `Newer application version is available.`);
    updateAvailable.set(true);
  }
}
function isChunkLoadErrorMessage(message) {
  return /ChunkLoadError|Loading chunk [\w-]+ failed|Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i.test(message);
}
function getChunkLoadReloadKey(error) {
  const message = extractErrorMessage(error);
  return `${location.pathname}${location.search}${location.hash}:${message}`;
}
function extractErrorMessage(error) {
  if (!error)
    return "unknown";
  if (typeof error === "string")
    return error;
  if (error instanceof Error)
    return `${error.name}:${error.message}`;
  if (typeof error === "object") {
    const record = error;
    return extractErrorMessage(record["ngOriginalError"] || record["error"] || record["cause"] || record["message"] || record["name"]);
  }
  return String(error);
}
function getLastChunkLoadReloadKey() {
  try {
    return sessionStorage.getItem(CHUNK_LOAD_RELOAD_KEY) || _last_chunk_load_reload_key;
  } catch {
    return _last_chunk_load_reload_key;
  }
}
function setLastChunkLoadReloadKey(key) {
  _last_chunk_load_reload_key = key;
  try {
    sessionStorage.setItem(CHUNK_LOAD_RELOAD_KEY, key);
  } catch {
  }
}

// src/app/common/sentry.ts
var DEFAULT_SENTRY_DSN = "https://7941b5b93d7c4712803604891cdfec23@o437082.ingest.sentry.io/5399124";
var MAX_QUEUED_ERRORS = 20;
var SENTRY_RELEASE = `backoffice@${VERSION.hash}`;
var _reporter = null;
var _queue = [];
function reportError(error) {
  if (_reporter)
    return _reporter(error);
  if (_queue && _queue.length < MAX_QUEUED_ERRORS)
    _queue.push(error);
}
function isMonacoCancellation(error) {
  return error instanceof Error && error.name === "Canceled" && error.message === "Canceled";
}
var SentryReportingErrorHandler = class _SentryReportingErrorHandler {
  handleError(error) {
    if (isMonacoCancellation(error) || isHandledChunkLoadError(error)) {
      return;
    }
    const reported = withoutBody(error);
    console.error(reported);
    reportError(reported);
  }
  static \u0275fac = function SentryReportingErrorHandler_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SentryReportingErrorHandler)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SentryReportingErrorHandler, factory: _SentryReportingErrorHandler.\u0275fac });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SentryReportingErrorHandler, [{
    type: Injectable
  }], null, null);
})();
function isStackFrame(line) {
  return /^\s+at\s/.test(line) || /^[^\s@]*@\S+:\d+:\d+$/.test(line);
}
function withoutBody(error) {
  if (!(error instanceof CallFailed))
    return error;
  const status = error.status === null ? "" : ` ${error.status}`;
  const reported = new Error(`API call failed: ${error.error.kind}${status}`);
  const stack = error.stack ?? "";
  const at = error.message ? stack.indexOf(error.message) : -1;
  const rest = at < 0 ? stack : stack.slice(at + error.message.length);
  const frames = rest.split("\n").filter(isStackFrame);
  if (frames.length) {
    reported.stack = [reported.message, ...frames].join("\n");
  }
  return reported;
}
function sentryDsn() {
  const value = backofficeConfig().sentry_dsn;
  if (value === void 0 || value === null)
    return DEFAULT_SENTRY_DSN;
  return typeof value === "string" ? value : "";
}
async function initSentry(injector, user_id) {
  const dsn = sentryDsn();
  if (!dsn || isMock() || location.hostname === "localhost") {
    _queue = null;
    return;
  }
  const Sentry = await import("./chunk-H76BEZVE.js");
  Sentry.init({
    dsn,
    release: SENTRY_RELEASE,
    environment: isDevMode() ? "development" : "production",
    // Chrome raises this when resize notifications move to the next frame.
    // It does no harm. In dev mode Angular adds a prefix to the message,
    // so Sentry's default filter does not match it.
    ignoreErrors: [/ResizeObserver loop/],
    integrations: (defaults) => [
      // Angular's global error listeners already send window errors
      // to the error handler. This prevents duplicate events. Console
      // output is not recorded: error toasts log the message of the
      // server, which can have personal data.
      ...defaults.filter(({ name }) => name !== "GlobalHandlers" && name !== "Console"),
      Sentry.browserTracingIntegration(),
      // Text is masked by default, but an `href` is recorded as it is.
      // A `mailto:` link holds an email address, so leave it out.
      Sentry.replayIntegration({ block: ['a[href^="mailto:"]'] })
    ],
    tracesSampleRate: isDevMode() ? 1 : 0.1,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 1
  });
  injector.get(Sentry.TraceService);
  Sentry.setUser({ id: user_id });
  Sentry.setTag("domain", authority()?.domain || location.hostname);
  const handler = Sentry.createErrorHandler({ logErrors: false });
  _reporter = (error) => handler.handleError(error);
  const queued = _queue || [];
  _queue = null;
  queued.forEach(_reporter);
  log("Sentry", `Reporting errors for ${SENTRY_RELEASE}`);
}

// src/app/ui/controls/ripple.ts
var RIPPLE_MS = 500;
function installRipple(doc) {
  const reduce_motion = doc.defaultView?.matchMedia?.(
    "(prefers-reduced-motion: reduce)"
  );
  doc.addEventListener(
    "pointerdown",
    (event) => {
      const target = event.target;
      const host = target?.closest?.("[ripple]");
      if (!host || host.matches(":disabled") || reduce_motion?.matches) {
        return;
      }
      const rect = host.getBoundingClientRect();
      const size = Math.hypot(rect.width, rect.height) * 2;
      const wave = doc.createElement("span");
      wave.className = "ripple-wave";
      wave.style.width = wave.style.height = `${size}px`;
      wave.style.left = `${event.clientX - rect.left - size / 2}px`;
      wave.style.top = `${event.clientY - rect.top - size / 2}px`;
      host.appendChild(wave);
      setTimeout(() => wave.remove(), RIPPLE_MS);
    },
    { passive: true }
  );
}

// src/app/ui/global-loading.component.ts
function GlobalLoadingComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "p", 2);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 3);
    \u0275\u0275element(5, "app-progress-bar", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", ctx_r0.message(), " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("label", ctx_r0.message());
  }
}
var GlobalLoadingComponent = class _GlobalLoadingComponent extends AsyncHandler {
  _settings = inject(SettingsService);
  loading = signal(
    true,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  message = getLoadingMessage();
  async ngOnInit() {
    this.loading.set(true);
    await waitForSignalValue(this._settings.initialised, (_) => _).catch(() => null);
    this.interval("has_token", () => {
      if (!online())
        return;
      this.loading.set(false);
      this.clearInterval("has_token");
    }, 1e3);
  }
  static \u0275fac = /* @__PURE__ */ (() => {
    let \u0275GlobalLoadingComponent_BaseFactory;
    return function GlobalLoadingComponent_Factory(__ngFactoryType__) {
      return (\u0275GlobalLoadingComponent_BaseFactory || (\u0275GlobalLoadingComponent_BaseFactory = \u0275\u0275getInheritedFactory(_GlobalLoadingComponent)))(__ngFactoryType__ || _GlobalLoadingComponent);
    };
  })();
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _GlobalLoadingComponent, selectors: [["global-loading"]], features: [\u0275\u0275InheritDefinitionFeature], decls: 1, vars: 1, consts: [["loader", "", 1, "bg-base-300", "pointer-events-auto", "fixed", "inset-0", "z-9998", "flex", "items-center", "justify-center"], [1, "border-base-300", "bg-base-100", "absolute", "bottom-5", "left-1/2", "w-[24rem]", "max-w-[calc(100vw-2rem)]", "-translate-x-1/2", "rounded-lg", "border", "p-2", "text-center", "text-xs", "shadow"], ["role", "status", 1, "text-center", "font-mono"], [1, "border-base-300", "absolute", "bottom-2", "left-1/2", "w-[24rem]", "max-w-[calc(100vw-2rem)]", "-translate-x-1/2", "overflow-hidden", "rounded-full", "border", "shadow"], ["mode", "indeterminate", 1, "scale-150", "rounded", 3, "label"]], template: function GlobalLoadingComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, GlobalLoadingComponent_Conditional_0_Template, 6, 2, "div", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.loading() ? 0 : -1);
    }
  }, dependencies: [ProgressBarComponent], styles: ["\n[_nghost-%COMP%] {\n  pointer-events: none;\n}\n[loader][_ngcontent-%COMP%] {\n  background-image:\n    linear-gradient(\n      to right,\n      #c62828 0%,\n      #ef5350 100%);\n}\n/*# sourceMappingURL=global-loading.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(GlobalLoadingComponent, [{
    type: Component,
    args: [{ selector: "global-loading", template: `
        @if (loading()) {
            <div
                loader
                class="bg-base-300 pointer-events-auto fixed inset-0 z-9998 flex items-center justify-center"
            >
                <div
                    class="border-base-300 bg-base-100 absolute bottom-5 left-1/2 w-[24rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-lg border p-2 text-center text-xs shadow"
                >
                    <p role="status" class="text-center font-mono">
                        {{ message() }}
                    </p>
                </div>
                <div
                    class="border-base-300 absolute bottom-2 left-1/2 w-[24rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 overflow-hidden rounded-full border shadow"
                >
                    <app-progress-bar
                        mode="indeterminate"
                        class="scale-150 rounded"
                        [label]="message()"
                    />
                </div>
            </div>
        }
    `, imports: [ProgressBarComponent], styles: ["/* angular:styles/component:css;7fc260a6aeb5f0a1;/home/runner/work/backoffice/backoffice/src/app/ui/global-loading.component.ts */\n:host {\n  pointer-events: none;\n}\n[loader] {\n  background-image:\n    linear-gradient(\n      to right,\n      #c62828 0%,\n      #ef5350 100%);\n}\n/*# sourceMappingURL=global-loading.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(GlobalLoadingComponent, { className: "GlobalLoadingComponent", filePath: "src/app/ui/global-loading.component.ts", lineNumber: 53 });
})();

// src/app/app.ts
var AppComponent_Defer_6_DepsFn = () => [
  /* @ts-ignore */
  import("./chunk-BXQUBTYD.js").then((m) => m.ToastOutletComponent)
];
var AppComponent_Conditional_1_Defer_2_DepsFn = () => [
  /* @ts-ignore */
  import("./chunk-LJFLRZ35.js").then((m) => m.GlobalBannerComponent)
];
var AppComponent_Conditional_1_Defer_8_DepsFn = () => [
  /* @ts-ignore */
  import("./chunk-RQKAF4OH.js").then((m) => m.UploadListComponent)
];
var AppComponent_Conditional_9_Defer_2_DepsFn = () => [
  /* @ts-ignore */
  import("./chunk-F4CCYLSQ.js").then((m) => m.TooltipDirective),
  /* @ts-ignore */
  import("./chunk-FVNLA4AL.js").then((m) => m.IconComponent)
];
function AppComponent_Conditional_1_Defer_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "global-banner");
  }
}
function AppComponent_Conditional_1_DeferError_1_Template(rf, ctx) {
}
function AppComponent_Conditional_1_Defer_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-upload-list");
  }
}
function AppComponent_Conditional_1_DeferError_7_Template(rf, ctx) {
}
function AppComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domTemplate(0, AppComponent_Conditional_1_Defer_0_Template, 1, 0)(1, AppComponent_Conditional_1_DeferError_1_Template, 0, 0);
    \u0275\u0275defer(2, 0, AppComponent_Conditional_1_Defer_2_DepsFn, null, null, 1);
    \u0275\u0275deferOnIdle();
    \u0275\u0275elementStart(4, "div", 3);
    \u0275\u0275element(5, "router-outlet");
    \u0275\u0275elementEnd();
    \u0275\u0275domTemplate(6, AppComponent_Conditional_1_Defer_6_Template, 1, 0)(7, AppComponent_Conditional_1_DeferError_7_Template, 0, 0);
    \u0275\u0275defer(8, 6, AppComponent_Conditional_1_Defer_8_DepsFn, null, null, 7);
    \u0275\u0275deferOnIdle();
  }
}
function AppComponent_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 4)(1, "p", 6);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 7);
    \u0275\u0275listener("click", function AppComponent_Conditional_2_Conditional_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshApplication());
    });
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "COMMON.STARTUP_ERROR"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(6, 4, "COMMON.RETRY"), " ");
  }
}
function AppComponent_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "app-progress-bar", 8);
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 1);
    \u0275\u0275conditionalCreate(1, AppComponent_Conditional_2_Conditional_1_Template, 7, 6, "section", 4)(2, AppComponent_Conditional_2_Conditional_2_Template, 2, 0, "div", 5);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.startup_error() ? 1 : 2);
  }
}
function AppComponent_Defer_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-toast-outlet");
  }
}
function AppComponent_DeferError_5_Template(rf, ctx) {
}
function AppComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1, " Unable to reach server... Some features may not work. ");
    \u0275\u0275elementEnd();
  }
}
function AppComponent_Conditional_9_Defer_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 9)(1, "div", 10)(2, "div", 11)(3, "div", 12);
    \u0275\u0275text(4, " Update available ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 13);
    \u0275\u0275text(6, " Refresh to load the latest Backoffice version. ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "button", 14);
    \u0275\u0275listener("click", function AppComponent_Conditional_9_Defer_0_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.refreshApplication());
    });
    \u0275\u0275elementStart(8, "icon");
    \u0275\u0275text(9, "refresh");
    \u0275\u0275elementEnd()()()();
  }
}
function AppComponent_Conditional_9_DeferError_1_Template(rf, ctx) {
}
function AppComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domTemplate(0, AppComponent_Conditional_9_Defer_0_Template, 10, 0)(1, AppComponent_Conditional_9_DeferError_1_Template, 0, 0);
    \u0275\u0275defer(2, 0, AppComponent_Conditional_9_Defer_2_DepsFn, null, null, 1);
    \u0275\u0275deferOnIdle();
  }
}
var LOCALE_TIMEOUT_MS = 5e3;
var MAX_STARTUP_RELOADS = 2;
var STARTUP_RELOADS_KEY = "BACKOFFICE.startup_reloads";
function claimStartupReload() {
  try {
    const count = Number(sessionStorage.getItem(STARTUP_RELOADS_KEY)) || 0;
    if (count >= MAX_STARTUP_RELOADS)
      return false;
    sessionStorage.setItem(STARTUP_RELOADS_KEY, `${count + 1}`);
    return true;
  } catch {
    return false;
  }
}
function browserOnline() {
  const state = signal(
    navigator.onLine,
    ...ngDevMode ? [{ debugName: "state" }] : (
      /* istanbul ignore next */
      []
    )
  );
  const update = () => state.set(navigator.onLine);
  window.addEventListener("online", update);
  window.addEventListener("offline", update);
  inject(DestroyRef).onDestroy(() => {
    window.removeEventListener("online", update);
    window.removeEventListener("offline", update);
  });
  return state.asReadonly();
}
var AppComponent = class _AppComponent {
  _settings = inject(SettingsService);
  _users = inject(BackofficeUsersService);
  _cache = inject(SwUpdate);
  _injector = inject(Injector);
  _route = inject(ActivatedRoute);
  _locale = inject(LocaleService, { optional: true });
  /** Whether the application is loading */
  loading = signal(
    false,
    ...ngDevMode ? [{ debugName: "loading" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether start up failed after its automatic reloads */
  startup_error = signal(
    false,
    ...ngDevMode ? [{ debugName: "startup_error" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether a new version of the app is ready */
  update_available = updateAvailable;
  _browser_online = browserOnline();
  /** Whether the session is signed in and the browser is online */
  online = computed(
    () => online() && this._browser_online(),
    ...ngDevMode ? [{ debugName: "online" }] : (
      /* istanbul ignore next */
      []
    )
  );
  refreshApplication() {
    location.reload();
  }
  constructor() {
    installRipple(inject(DOCUMENT));
  }
  async ngOnInit() {
    setLoadingMessage("Initialising application...");
    this._route.queryParamMap.subscribe((params) => {
      if (params.has("lang")) {
        const locale = params.get("lang");
        this._locale?.setLocale(locale);
        localStorage.setItem("BACKOFFICE.locale", locale);
      }
    });
    setTranslationService(this._locale);
    this.loading.set(true);
    setLoadingMessage("Loading application settings...");
    const settings_ready = await waitForSignalValue(this._settings.initialised, (_) => _).catch(() => false);
    if (!settings_ready)
      return this.onInitError();
    const settings = this._settings.get("composer") || {};
    settings.mock = !!this._settings.get("mock");
    settings.ignore_api_key = true;
    setLoadingMessage("Authenticating user...");
    const place_ready = await setupPlace(settings).then(() => true, () => false);
    if (!place_ready)
      return this.onInitError();
    setupCache(this._cache);
    const user_ready = await waitForSignalValue(this._users.initialised, (_) => _, 50, 30 * 1e3).catch(() => false);
    if (!user_ready)
      return this.onInitError();
    initSentry(this._injector, currentUser().id).catch((error) => log("Init", "Failed to start Sentry", [error], "warn", true));
    setLoadingMessage("Initialising locales...");
    await this._initLocale();
    this.loading.set(false);
    try {
      sessionStorage.removeItem(STARTUP_RELOADS_KEY);
    } catch {
    }
    document.getElementById("app-splash")?.remove();
    setLoadingMessage("Checking staff tenants...");
    this._checkTenants().catch((error) => log("Init", "Failed to check staff tenants", [error], "warn"));
  }
  /**
   * Get a new token and reload, up to `MAX_STARTUP_RELOADS` times in a tab.
   * After that, show the start up error with a Retry button.
   */
  async onInitError() {
    if (!isMock() && claimStartupReload()) {
      log("Init", "Failed to initialise user. Restarting application...");
      invalidateToken();
      location.reload();
      return;
    }
    log("Init", "Failed to initialise user", void 0, "error", true);
    await this._initLocale();
    this.startup_error.set(true);
  }
  /** Show one banner for staff tenants with expiring secrets */
  async _checkTenants() {
    if (!currentUser()?.sys_admin)
      return;
    const [tenant_list, { tenantExpiryBanner }] = await Promise.all([
      tenants_exports.query({}).then(orThrow).catch(() => []),
      import("./chunk-2XMJXBLX.js")
    ]);
    const banner = tenantExpiryBanner(tenant_list);
    if (banner)
      this._settings.post("banner", banner);
  }
  /**
   * Set the locale from the URL `lang` param, storage or the browser languages.
   * Resolves when the fallback and locale translations load, or after a timeout.
   */
  async _initLocale() {
    let load;
    try {
      const url_locale = localeFromUrl(location.search, location.hash);
      if (url_locale) {
        localStorage.setItem("BACKOFFICE.locale", url_locale);
      }
      let locale = localStorage.getItem("BACKOFFICE.locale");
      const locales = this._settings.get("app.locales") || [{ id: "en", name: "English" }];
      if (locale) {
        load = this._locale?.setLocale(locale);
      } else {
        const list = navigator.languages || [];
        for (const lang of list) {
          locale = locales.find((_) => _.id === lang)?.id;
          if (!locale)
            locale = locales.find((_) => lang.includes(_.id))?.id;
          if (locale) {
            load = this._locale?.setLocale(lang);
            localStorage.setItem("BACKOFFICE.locale", lang);
            break;
          }
        }
      }
    } catch {
    }
    await Promise.race([
      Promise.all([this._locale?.ready, load]).catch(() => void 0),
      new Promise((resolve) => setTimeout(resolve, LOCALE_TIMEOUT_MS))
    ]);
  }
  static \u0275fac = function AppComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["placeos-root"]], decls: 10, vars: 3, consts: [[1, "flex", "h-full", "w-full", "flex-col", "overflow-hidden"], [1, "absolute", "inset-0", "z-50"], ["role", "alert", 1, "bg-error", "text-error-content", "fixed", "bottom-2", "left-1/2", "z-9999", "-translate-x-1/2", "rounded-3xl", "px-4", "py-2", "text-xs", "shadow-sm"], [1, "relative", "h-1/2", "w-full", "flex-1"], ["role", "alert", 1, "bg-base-100", "text-base-content", "absolute", "bottom-4", "left-1/2", "flex", "w-[24rem]", "max-w-[calc(100vw-2rem)]", "-translate-x-1/2", "items-center", "gap-3", "rounded-md", "p-3", "shadow-lg"], [1, "border-base-300", "absolute", "bottom-2", "left-1/2", "w-[24rem]", "-translate-x-1/2", "overflow-hidden", "rounded-full", "border", "shadow"], [1, "min-w-0", "flex-1", "text-sm"], ["btn", "", "type", "button", 3, "click"], ["mode", "indeterminate", "label", "Loading", 1, "scale-150", "rounded"], ["role", "status", "aria-live", "polite", 1, "border-info/30", "bg-base-100", "text-base-content", "fixed", "right-3", "bottom-3", "z-100", "w-88", "max-w-[calc(100vw-2rem)]", "rounded-md", "border", "p-3", "shadow-lg"], [1, "flex", "items-center", "gap-2"], [1, "min-w-0", "flex-1"], [1, "text-sm", "font-medium"], [1, "mt-0.5", "text-xs", "opacity-70"], ["icon", "", "default", "", "type", "button", "appTooltip", "Refresh", "appTooltipPosition", "left", 3, "click"]], template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, AppComponent_Conditional_1_Template, 10, 0)(2, AppComponent_Conditional_2_Template, 3, 1, "div", 1);
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "global-loading");
      \u0275\u0275domTemplate(4, AppComponent_Defer_4_Template, 1, 0)(5, AppComponent_DeferError_5_Template, 0, 0);
      \u0275\u0275defer(6, 4, AppComponent_Defer_6_DepsFn, null, null, 5);
      \u0275\u0275deferOnIdle();
      \u0275\u0275conditionalCreate(8, AppComponent_Conditional_8_Template, 2, 0, "div", 2);
      \u0275\u0275conditionalCreate(9, AppComponent_Conditional_9_Template, 4, 0);
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.loading() ? 1 : 2);
      \u0275\u0275advance(7);
      \u0275\u0275conditional(!ctx.online() && !ctx.loading() ? 8 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.update_available() && !ctx.loading() ? 9 : -1);
    }
  }, dependencies: [
    ProgressBarComponent,
    RouterOutlet,
    GlobalLoadingComponent,
    TranslatePipe
  ], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadataAsync(AppComponent, () => [
    /* @ts-ignore */
    import("./chunk-LJFLRZ35.js").then((m) => m.GlobalBannerComponent),
    /* @ts-ignore */
    import("./chunk-RQKAF4OH.js").then((m) => m.UploadListComponent),
    /* @ts-ignore */
    import("./chunk-BXQUBTYD.js").then((m) => m.ToastOutletComponent),
    /* @ts-ignore */
    import("./chunk-F4CCYLSQ.js").then((m) => m.TooltipDirective),
    /* @ts-ignore */
    import("./chunk-FVNLA4AL.js").then((m) => m.IconComponent)
  ], (GlobalBannerComponent, UploadListComponent, ToastOutletComponent, TooltipDirective, IconComponent) => {
    setClassMetadata(AppComponent, [{
      type: Component,
      args: [{
        selector: "placeos-root",
        template: `
        <div class="flex h-full w-full flex-col overflow-hidden">
            @if (!loading()) {
                <!--
                    Deferred blocks show optional UI. Empty @error blocks hide it
                    when its chunk fails to load, e.g. on a flaky mobile network.
                    Without them Angular raises an uncaught NG0750 error.
                -->
                @defer (on idle) {
                    <global-banner />
                } @error {}
                <div class="relative h-1/2 w-full flex-1">
                    <router-outlet />
                </div>
                @defer (on idle) {
                    <app-upload-list />
                } @error {}
            } @else {
                <!-- The splash from index.html shows behind the progress bar -->
                <div class="absolute inset-0 z-50">
                    @if (startup_error()) {
                        <section
                            role="alert"
                            class="bg-base-100 text-base-content absolute bottom-4 left-1/2 flex w-[24rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-md p-3 shadow-lg"
                        >
                            <p class="min-w-0 flex-1 text-sm">
                                {{ 'COMMON.STARTUP_ERROR' | translate }}
                            </p>
                            <button
                                btn
                                type="button"
                                (click)="refreshApplication()"
                            >
                                {{ 'COMMON.RETRY' | translate }}
                            </button>
                        </section>
                    } @else {
                        <div
                            class="border-base-300 absolute bottom-2 left-1/2 w-[24rem] -translate-x-1/2 overflow-hidden rounded-full border shadow"
                        >
                            <!-- Translations are not loaded yet, so the label is English -->
                            <app-progress-bar
                                mode="indeterminate"
                                class="scale-150 rounded"
                                label="Loading"
                            />
                        </div>
                    }
                </div>
            }
        </div>
        <global-loading />
        <!-- Deferred to keep the overlay code out of the initial bundle.
             Toasts made before it loads show once it does. -->
        @defer (on idle) {
            <app-toast-outlet />
        } @error {}
        @if (!online() && !loading()) {
            <div
                role="alert"
                class="bg-error text-error-content fixed bottom-2 left-1/2 z-9999 -translate-x-1/2 rounded-3xl px-4 py-2 text-xs shadow-sm"
            >
                Unable to reach server... Some features may not work.
            </div>
        }
        @if (update_available() && !loading()) {
            <!-- Deferred so the tooltip and overlay code stay out of the initial bundle -->
            @defer {
                <section
                    role="status"
                    aria-live="polite"
                    class="border-info/30 bg-base-100 text-base-content fixed right-3 bottom-3 z-100 w-88 max-w-[calc(100vw-2rem)] rounded-md border p-3 shadow-lg"
                >
                    <div class="flex items-center gap-2">
                        <div class="min-w-0 flex-1">
                            <div class="text-sm font-medium">
                                Update available
                            </div>
                            <p class="mt-0.5 text-xs opacity-70">
                                Refresh to load the latest Backoffice version.
                            </p>
                        </div>
                        <button
                            icon
                            default
                            type="button"
                            (click)="refreshApplication()"
                            appTooltip="Refresh"
                            appTooltipPosition="left"
                        >
                            <icon>refresh</icon>
                        </button>
                    </div>
                </section>
            } @error {}
        }
    `,
        imports: [
          ToastOutletComponent,
          ProgressBarComponent,
          TooltipDirective,
          GlobalBannerComponent,
          RouterOutlet,
          UploadListComponent,
          GlobalLoadingComponent,
          IconComponent,
          TranslatePipe
        ]
      }]
    }], () => [], null);
  });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src/app/app.ts", lineNumber: 187 });
})();

// src/app/ui/unauthorised.component.ts
var UnauthorisedComponent = class _UnauthorisedComponent {
  static \u0275fac = function UnauthorisedComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UnauthorisedComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UnauthorisedComponent, selectors: [["app-unauthorised"]], decls: 13, vars: 9, consts: [["unauthorised", "", 1, "absolute", "inset-0"], [1, "border-base-300", "bg-base-100", "text-base-content", "mx-auto", "my-4", "w-104", "max-w-[calc(100%-1rem)]", "rounded-xl", "border", "p-4", "text-center", "shadow-lg"], [1, "text-4xl"], [1, "py-4"]], template: function UnauthorisedComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "403");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(4, "h3");
      \u0275\u0275text(5);
      \u0275\u0275pipe(6, "translate");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 3);
      \u0275\u0275text(8);
      \u0275\u0275pipe(9, "translate");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(10, "p");
      \u0275\u0275text(11);
      \u0275\u0275pipe(12, "translate");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(5);
      \u0275\u0275textInterpolate(\u0275\u0275pipeBind1(6, 3, "COMMON.FORBIDDEN"));
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 5, "COMMON.INVALID_PAGE_PERMISSIONS"), " ");
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(12, 7, "COMMON.CONTACT_ADMIN"), " ");
    }
  }, dependencies: [TranslatePipe], styles: ["\n[_nghost-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[unauthorised][_ngcontent-%COMP%] {\n  background-image:\n    linear-gradient(\n      to right,\n      #c62828 0%,\n      #ef5350 100%);\n}\n/*# sourceMappingURL=unauthorised.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UnauthorisedComponent, [{
    type: Component,
    args: [{ selector: "app-unauthorised", template: `
        <div unauthorised class="absolute inset-0">
            <div
                class="border-base-300 bg-base-100 text-base-content mx-auto my-4 w-104 max-w-[calc(100%-1rem)] rounded-xl border p-4 text-center shadow-lg"
            >
                <h1 class="text-4xl">403</h1>
                <h3>{{ 'COMMON.FORBIDDEN' | translate }}</h3>
                <p class="py-4">
                    {{ 'COMMON.INVALID_PAGE_PERMISSIONS' | translate }}
                </p>
                <p>
                    {{ 'COMMON.CONTACT_ADMIN' | translate }}
                </p>
            </div>
        </div>
    `, imports: [TranslatePipe], styles: ["/* angular:styles/component:css;754eaa8e7e2795e3;/home/runner/work/backoffice/backoffice/src/app/ui/unauthorised.component.ts */\n:host {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n[unauthorised] {\n  background-image:\n    linear-gradient(\n      to right,\n      #c62828 0%,\n      #ef5350 100%);\n}\n/*# sourceMappingURL=unauthorised.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UnauthorisedComponent, { className: "UnauthorisedComponent", filePath: "src/app/ui/unauthorised.component.ts", lineNumber: 41 });
})();

// src/app/app.routes.ts
var appRoutes = [
  { path: "unauthorised", component: UnauthorisedComponent },
  {
    path: "modules",
    canActivate: [authorisedUserGuard],
    loadChildren: () => import("./chunk-3UNL66IS.js").then((m) => m.ROUTES)
  },
  {
    path: "domains",
    canActivate: [authorisedAdminGuard],
    loadChildren: () => import("./chunk-ZZ5CA7KL.js").then((m) => m.ROUTES)
  },
  {
    path: "drivers",
    data: { role_only: true },
    canActivate: [authorisedUserGuard],
    loadChildren: () => import("./chunk-QPUXS67M.js").then((m) => m.ROUTES)
  },
  {
    path: "groups",
    canActivate: [authorisedAdminGuard],
    loadChildren: () => import("./chunk-WDU4R27H.js").then((m) => m.ROUTES)
  },
  {
    path: "systems",
    canActivate: [authorisedUserGuard],
    loadChildren: () => import("./chunk-O3TEE67A.js").then((m) => m.ROUTES)
  },
  {
    path: "repositories",
    canActivate: [authorisedAdminGuard],
    loadChildren: () => import("./chunk-MKFUUKIV.js").then((m) => m.ROUTES)
  },
  {
    path: "triggers",
    data: { role_only: true },
    canActivate: [authorisedUserGuard],
    loadChildren: () => import("./chunk-NZMWDYKA.js").then((m) => m.ROUTES)
  },
  {
    path: "users",
    data: { allow_subsystem: true },
    canActivate: [authorisedAdminGuard],
    loadChildren: () => import("./chunk-Q32Z5DHB.js").then((m) => m.ROUTES)
  },
  {
    path: "zones",
    canActivate: [authorisedUserGuard],
    loadChildren: () => import("./chunk-3B6VVDG2.js").then((m) => m.ROUTES)
  },
  {
    path: "admin",
    canActivate: [authorisedAdminGuard],
    loadChildren: () => import("./chunk-AAANQEKA.js").then((m) => m.ROUTES)
  },
  { path: "**", redirectTo: "systems" }
];

// src/app/app.config.ts
var MAX_ROUTE_DEPTH = 32;
function routePath(route) {
  let leaf = route;
  for (let i = 0; leaf.firstChild && i < MAX_ROUTE_DEPTH; i++) {
    leaf = leaf.firstChild;
  }
  return leaf.pathFromRoot.flatMap((level) => level.url.map((segment) => segment.path)).join("/");
}
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    { provide: ErrorHandler, useClass: SentryReportingErrorHandler },
    provideZonelessChangeDetection(),
    provideRouter(
      appRoutes,
      withHashLocation(),
      withNavigationErrorHandler(
        (event) => reloadApplicationOnChunkLoadError(event.error)
      ),
      // Styles for the transitions are in styles.css. A change of
      // query params only, e.g. a filter, does not animate.
      withViewTransitions({
        skipInitialTransition: true,
        onViewTransitionCreated: ({ transition, from, to }) => {
          if (routePath(from) === routePath(to)) {
            transition.skipTransition();
          }
        }
      })
    ),
    provideServiceWorker("ngsw-worker.js", {
      enabled: !isDevMode()
      // Disable in development, enable in production
    })
  ]
};

// src/main.ts
var is_mock = location.href.includes("mock=true") || localStorage.getItem("BACKOFFICE.mock") === "true";
var bootstrap = async () => {
  if (is_mock) {
    await import("./chunk-2M5ZQPOS.js");
  }
  bootstrapApplication(AppComponent, appConfig).catch(
    (err) => console.error(err)
  );
};
bootstrap();
//# debugId=9de79880-db90-5e4f-a24b-37c44d8ec90d
//# sourceMappingURL=main.js.map
