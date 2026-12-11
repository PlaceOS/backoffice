import {
  CustomTooltipComponent
} from "./chunk-YEE5WZYT.js";
import {
  TranslatePipe
} from "./chunk-GKLOLKFG.js";
import {
  IconComponent
} from "./chunk-C53DEHYR.js";
import {
  CdkFixedSizeVirtualScroll,
  CdkScrollableModule,
  CdkVirtualForOf,
  CdkVirtualScrollViewport,
  Directionality,
  ScrollDispatcher,
  ScrollingModule,
  ViewportRuler,
  _CdkPrivateStyleLoader,
  _IdGenerator,
  _getEventTarget,
  _getShadowRoot,
  coerceArray,
  coerceElement,
  coerceNumberProperty,
  isFakeMousedownFromScreenReader,
  isFakeTouchstartFromScreenReader
} from "./chunk-644V7FIB.js";
import {
  NgTemplateOutlet
} from "./chunk-RICEPD7D.js";
import {
  BehaviorSubject,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DOCUMENT,
  DestroyRef,
  Directive,
  ElementRef,
  EventEmitter,
  InjectionToken,
  Injector,
  Input,
  NgModule,
  NgZone,
  Observable,
  Output,
  Renderer2,
  RendererFactory2,
  Service,
  Subject,
  Subscription,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
  afterNextRender,
  animationFrameScheduler,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  interval,
  map,
  merge,
  model,
  numberAttribute,
  output,
  setClassMetadata,
  signal,
  startWith,
  switchMap,
  take,
  takeUntil,
  tap,
  untracked,
  viewChild,
  ɵsetClassDebugInfo,
  ɵɵNgOnChangesFeature,
  ɵɵProvidersFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdeclareLet,
  ɵɵdefineComponent,
  ɵɵdefineDirective,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefineService,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵpureFunction2,
  ɵɵpureFunction3,
  ɵɵpureFunction7,
  ɵɵqueryAdvance,
  ɵɵreadContextLet,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstoreLet,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵviewQuerySignal
} from "./chunk-SS35FG4L.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-RQBZITXC.js";

// node_modules/@angular/cdk/fesm2022/drag-drop.mjs
function deepCloneNode(node) {
  const clone = node.cloneNode(true);
  const descendantsWithId = clone.querySelectorAll("[id]");
  const nodeName = node.nodeName.toLowerCase();
  clone.removeAttribute("id");
  for (let i = 0; i < descendantsWithId.length; i++) {
    descendantsWithId[i].removeAttribute("id");
  }
  if (nodeName === "canvas") {
    transferCanvasData(node, clone);
  } else if (nodeName === "input" || nodeName === "select" || nodeName === "textarea") {
    transferInputData(node, clone);
  }
  transferData("canvas", node, clone, transferCanvasData);
  transferData("input, textarea, select", node, clone, transferInputData);
  return clone;
}
function transferData(selector, node, clone, callback) {
  const descendantElements = node.querySelectorAll(selector);
  if (descendantElements.length) {
    const cloneElements = clone.querySelectorAll(selector);
    for (let i = 0; i < descendantElements.length; i++) {
      callback(descendantElements[i], cloneElements[i]);
    }
  }
}
var cloneUniqueId = 0;
function transferInputData(source, clone) {
  if (clone.type !== "file") {
    clone.value = source.value;
  }
  if (clone.type === "radio" && clone.name) {
    clone.name = `mat-clone-${clone.name}-${cloneUniqueId++}`;
  }
}
function transferCanvasData(source, clone) {
  const context = clone.getContext("2d");
  if (context) {
    try {
      context.drawImage(source, 0, 0);
    } catch {
    }
  }
}
function getMutableClientRect(element) {
  const rect = element.getBoundingClientRect();
  return {
    top: rect.top,
    right: rect.right,
    bottom: rect.bottom,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    x: rect.x,
    y: rect.y
  };
}
function isInsideClientRect(clientRect, x, y) {
  const {
    top,
    bottom,
    left,
    right
  } = clientRect;
  return y >= top && y <= bottom && x >= left && x <= right;
}
function isOverflowingParent(parentRect, childRect) {
  const isLeftOverflowing = childRect.left < parentRect.left;
  const isRightOverflowing = childRect.left + childRect.width > parentRect.right;
  const isTopOverflowing = childRect.top < parentRect.top;
  const isBottomOverflowing = childRect.top + childRect.height > parentRect.bottom;
  return isLeftOverflowing || isRightOverflowing || isTopOverflowing || isBottomOverflowing;
}
function adjustDomRect(domRect, top, left) {
  domRect.top += top;
  domRect.bottom = domRect.top + domRect.height;
  domRect.left += left;
  domRect.right = domRect.left + domRect.width;
}
function isPointerNearDomRect(rect, threshold, pointerX, pointerY) {
  const {
    top,
    right,
    bottom,
    left,
    width,
    height
  } = rect;
  const xThreshold = width * threshold;
  const yThreshold = height * threshold;
  return pointerY > top - yThreshold && pointerY < bottom + yThreshold && pointerX > left - xThreshold && pointerX < right + xThreshold;
}
var ParentPositionTracker = class {
  _document;
  positions = /* @__PURE__ */ new Map();
  constructor(_document) {
    this._document = _document;
  }
  clear() {
    this.positions.clear();
  }
  cache(elements) {
    this.clear();
    this.positions.set(this._document, {
      scrollPosition: this.getViewportScrollPosition()
    });
    elements.forEach((element) => {
      this.positions.set(element, {
        scrollPosition: {
          top: element.scrollTop,
          left: element.scrollLeft
        },
        clientRect: getMutableClientRect(element)
      });
    });
  }
  handleScroll(event) {
    const target = _getEventTarget(event);
    const cachedPosition = this.positions.get(target);
    if (!cachedPosition) {
      return null;
    }
    const scrollPosition = cachedPosition.scrollPosition;
    let newTop;
    let newLeft;
    if (target === this._document) {
      const viewportScrollPosition = this.getViewportScrollPosition();
      newTop = viewportScrollPosition.top;
      newLeft = viewportScrollPosition.left;
    } else {
      newTop = target.scrollTop;
      newLeft = target.scrollLeft;
    }
    const topDifference = scrollPosition.top - newTop;
    const leftDifference = scrollPosition.left - newLeft;
    this.positions.forEach((position, node) => {
      if (position.clientRect && target !== node && target.contains(node)) {
        adjustDomRect(position.clientRect, topDifference, leftDifference);
      }
    });
    scrollPosition.top = newTop;
    scrollPosition.left = newLeft;
    return {
      top: topDifference,
      left: leftDifference
    };
  }
  getViewportScrollPosition() {
    return {
      top: window.scrollY,
      left: window.scrollX
    };
  }
};
function getRootNode(viewRef, _document) {
  const rootNodes = viewRef.rootNodes;
  if (rootNodes.length === 1 && rootNodes[0].nodeType === _document.ELEMENT_NODE) {
    return rootNodes[0];
  }
  const wrapper = _document.createElement("div");
  rootNodes.forEach((node) => wrapper.appendChild(node));
  return wrapper;
}
function extendStyles(dest, source, importantProperties2) {
  for (let key in source) {
    if (Object.hasOwn(source, key)) {
      const value = source[key];
      if (value) {
        dest.setProperty(key, value, importantProperties2?.has(key) ? "important" : "");
      } else {
        dest.removeProperty(key);
      }
    }
  }
  return dest;
}
function toggleNativeDragInteractions(element, enable) {
  const userSelect = enable ? "" : "none";
  extendStyles(element.style, {
    "touch-action": enable ? "" : "none",
    "-webkit-user-drag": enable ? "" : "none",
    "-webkit-tap-highlight-color": enable ? "" : "transparent",
    "user-select": userSelect,
    "-ms-user-select": userSelect,
    "-webkit-user-select": userSelect,
    "-moz-user-select": userSelect
  });
}
function toggleVisibility(element, enable, importantProperties2) {
  extendStyles(element.style, {
    position: enable ? "" : "fixed",
    top: enable ? "" : "0",
    opacity: enable ? "" : "0",
    left: enable ? "" : "-999em"
  }, importantProperties2);
}
function combineTransforms(transform, initialTransform) {
  return initialTransform && initialTransform != "none" ? transform + " " + initialTransform : transform;
}
function matchElementSize(target, sourceRect) {
  target.style.width = `${sourceRect.width}px`;
  target.style.height = `${sourceRect.height}px`;
  target.style.transform = getTransform(sourceRect.left, sourceRect.top);
}
function getTransform(x, y) {
  return `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
}
var capturingEventOptions = {
  capture: true
};
var activeCapturingEventOptions$1 = {
  passive: false,
  capture: true
};
var _ResetsLoader = class __ResetsLoader {
  static \u0275fac = function _ResetsLoader_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || __ResetsLoader)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: __ResetsLoader,
    selectors: [["ng-component"]],
    hostAttrs: ["cdk-drag-resets-container", ""],
    decls: 0,
    vars: 0,
    template: function _ResetsLoader_Template(rf, ctx) {
    },
    styles: ["@layer cdk-resets {\n  .cdk-drag-preview {\n    background: none;\n    border: none;\n    padding: 0;\n    color: inherit;\n    overflow: visible;\n    inset: auto;\n  }\n}\n.cdk-drag-placeholder *,\n.cdk-drag-preview * {\n  pointer-events: none !important;\n}\n"],
    encapsulation: 2
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(_ResetsLoader, [{
    type: Component,
    args: [{
      encapsulation: ViewEncapsulation.None,
      template: "",
      host: {
        "cdk-drag-resets-container": ""
      },
      styles: ["@layer cdk-resets {\n  .cdk-drag-preview {\n    background: none;\n    border: none;\n    padding: 0;\n    color: inherit;\n    overflow: visible;\n    inset: auto;\n  }\n}\n.cdk-drag-placeholder *,\n.cdk-drag-preview * {\n  pointer-events: none !important;\n}\n"]
    }]
  }], null, null);
})();
var DragDropRegistry = class _DragDropRegistry {
  _ngZone = inject(NgZone);
  _document = inject(DOCUMENT);
  _styleLoader = inject(_CdkPrivateStyleLoader);
  _renderer = inject(RendererFactory2).createRenderer(null, null);
  _cleanupDocumentTouchmove;
  _scroll = new Subject();
  _dropInstances = /* @__PURE__ */ new Set();
  _dragInstances = /* @__PURE__ */ new Set();
  _activeDragInstances = signal([], ...ngDevMode ? [{
    debugName: "_activeDragInstances"
  }] : []);
  _globalListeners;
  _draggingPredicate = (item) => item.isDragging();
  _domNodesToDirectives = null;
  pointerMove = new Subject();
  pointerUp = new Subject();
  registerDropContainer(drop) {
    if (!this._dropInstances.has(drop)) {
      this._dropInstances.add(drop);
    }
  }
  registerDragItem(drag) {
    this._dragInstances.add(drag);
    if (this._dragInstances.size === 1) {
      this._ngZone.runOutsideAngular(() => {
        this._cleanupDocumentTouchmove?.();
        this._cleanupDocumentTouchmove = this._renderer.listen(this._document, "touchmove", this._persistentTouchmoveListener, activeCapturingEventOptions$1);
      });
    }
  }
  removeDropContainer(drop) {
    this._dropInstances.delete(drop);
  }
  removeDragItem(drag) {
    this._dragInstances.delete(drag);
    this.stopDragging(drag);
    if (this._dragInstances.size === 0) {
      this._cleanupDocumentTouchmove?.();
    }
  }
  startDragging(drag, event) {
    if (this._activeDragInstances().indexOf(drag) > -1) {
      return;
    }
    this._styleLoader.load(_ResetsLoader);
    this._activeDragInstances.update((instances) => [...instances, drag]);
    if (this._activeDragInstances().length === 1) {
      const isTouchEvent2 = event.type.startsWith("touch");
      const endEventHandler = (e) => this.pointerUp.next(e);
      const toBind = [["scroll", (e) => this._scroll.next(e), capturingEventOptions], ["selectstart", this._preventDefaultWhileDragging, activeCapturingEventOptions$1]];
      if (isTouchEvent2) {
        toBind.push(["touchend", endEventHandler, capturingEventOptions], ["touchcancel", endEventHandler, capturingEventOptions]);
      } else {
        toBind.push(["mouseup", endEventHandler, capturingEventOptions]);
      }
      if (!isTouchEvent2) {
        toBind.push(["mousemove", (e) => this.pointerMove.next(e), activeCapturingEventOptions$1]);
      }
      this._ngZone.runOutsideAngular(() => {
        this._globalListeners = toBind.map(([name, handler, options]) => this._renderer.listen(this._document, name, handler, options));
      });
    }
  }
  stopDragging(drag) {
    this._activeDragInstances.update((instances) => {
      const index = instances.indexOf(drag);
      if (index > -1) {
        instances.splice(index, 1);
        return [...instances];
      }
      return instances;
    });
    if (this._activeDragInstances().length === 0) {
      this._clearGlobalListeners();
    }
  }
  isDragging(drag) {
    return this._activeDragInstances().indexOf(drag) > -1;
  }
  scrolled(shadowRoot) {
    const streams = [this._scroll];
    if (shadowRoot && shadowRoot !== this._document) {
      streams.push(new Observable((observer) => {
        return this._ngZone.runOutsideAngular(() => {
          const cleanup = this._renderer.listen(shadowRoot, "scroll", (event) => {
            if (this._activeDragInstances().length) {
              observer.next(event);
            }
          }, capturingEventOptions);
          return () => {
            cleanup();
          };
        });
      }));
    }
    return merge(...streams);
  }
  registerDirectiveNode(node, dragRef) {
    this._domNodesToDirectives ??= /* @__PURE__ */ new WeakMap();
    this._domNodesToDirectives.set(node, dragRef);
  }
  removeDirectiveNode(node) {
    this._domNodesToDirectives?.delete(node);
  }
  getDragDirectiveForNode(node) {
    return this._domNodesToDirectives?.get(node) || null;
  }
  ngOnDestroy() {
    this._dragInstances.forEach((instance) => this.removeDragItem(instance));
    this._dropInstances.forEach((instance) => this.removeDropContainer(instance));
    this._domNodesToDirectives = null;
    this._clearGlobalListeners();
    this.pointerMove.complete();
    this.pointerUp.complete();
  }
  _preventDefaultWhileDragging = (event) => {
    if (this._activeDragInstances().length > 0) {
      event.preventDefault();
    }
  };
  _persistentTouchmoveListener = (event) => {
    if (this._activeDragInstances().length > 0) {
      if (this._activeDragInstances().some(this._draggingPredicate)) {
        event.preventDefault();
      }
      this.pointerMove.next(event);
    }
  };
  _clearGlobalListeners() {
    this._globalListeners?.forEach((cleanup) => cleanup());
    this._globalListeners = void 0;
  }
  static \u0275fac = function DragDropRegistry_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DragDropRegistry)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _DragDropRegistry,
    factory: _DragDropRegistry.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DragDropRegistry, [{
    type: Service
  }], null, null);
})();
function parseCssTimeUnitsToMs(value) {
  const multiplier = value.toLowerCase().indexOf("ms") > -1 ? 1 : 1e3;
  return parseFloat(value) * multiplier;
}
function getTransformTransitionDurationInMs(element) {
  const computedStyle = getComputedStyle(element);
  const transitionedProperties = parseCssPropertyValue(computedStyle, "transition-property");
  const property = transitionedProperties.find((prop) => prop === "transform" || prop === "all");
  if (!property) {
    return 0;
  }
  const propertyIndex = transitionedProperties.indexOf(property);
  const rawDurations = parseCssPropertyValue(computedStyle, "transition-duration");
  const rawDelays = parseCssPropertyValue(computedStyle, "transition-delay");
  return parseCssTimeUnitsToMs(rawDurations[propertyIndex]) + parseCssTimeUnitsToMs(rawDelays[propertyIndex]);
}
function parseCssPropertyValue(computedStyle, name) {
  const value = computedStyle.getPropertyValue(name);
  return value.split(",").map((part) => part.trim());
}
var importantProperties = /* @__PURE__ */ new Set(["position"]);
var PreviewRef = class {
  _document;
  _rootElement;
  _direction;
  _initialDomRect;
  _previewTemplate;
  _previewClass;
  _pickupPositionOnPage;
  _initialTransform;
  _zIndex;
  _renderer;
  _previewEmbeddedView = null;
  _preview;
  get element() {
    return this._preview;
  }
  constructor(_document, _rootElement, _direction, _initialDomRect, _previewTemplate, _previewClass, _pickupPositionOnPage, _initialTransform, _zIndex, _renderer) {
    this._document = _document;
    this._rootElement = _rootElement;
    this._direction = _direction;
    this._initialDomRect = _initialDomRect;
    this._previewTemplate = _previewTemplate;
    this._previewClass = _previewClass;
    this._pickupPositionOnPage = _pickupPositionOnPage;
    this._initialTransform = _initialTransform;
    this._zIndex = _zIndex;
    this._renderer = _renderer;
  }
  attach(parent) {
    this._preview = this._createPreview();
    parent.appendChild(this._preview);
    if (supportsPopover(this._preview)) {
      this._preview["showPopover"]();
    }
  }
  destroy() {
    this._preview.remove();
    this._previewEmbeddedView?.destroy();
    this._preview = this._previewEmbeddedView = null;
  }
  setTransform(value) {
    this._preview.style.transform = value;
  }
  getBoundingClientRect() {
    return this._preview.getBoundingClientRect();
  }
  addClass(className) {
    this._preview.classList.add(className);
  }
  getTransitionDuration() {
    return getTransformTransitionDurationInMs(this._preview);
  }
  addEventListener(name, handler) {
    return this._renderer.listen(this._preview, name, handler);
  }
  _createPreview() {
    const previewConfig = this._previewTemplate;
    const previewClass = this._previewClass;
    const previewTemplate = previewConfig ? previewConfig.template : null;
    let preview;
    if (previewTemplate && previewConfig) {
      const rootRect = previewConfig.matchSize ? this._initialDomRect : null;
      const viewRef = previewConfig.viewContainer.createEmbeddedView(previewTemplate, previewConfig.context);
      viewRef.detectChanges();
      preview = getRootNode(viewRef, this._document);
      this._previewEmbeddedView = viewRef;
      if (previewConfig.matchSize) {
        matchElementSize(preview, rootRect);
      } else {
        preview.style.transform = getTransform(this._pickupPositionOnPage.x, this._pickupPositionOnPage.y);
      }
    } else {
      preview = deepCloneNode(this._rootElement);
      matchElementSize(preview, this._initialDomRect);
      if (this._initialTransform) {
        preview.style.transform = this._initialTransform;
      }
    }
    extendStyles(preview.style, {
      "pointer-events": "none",
      "margin": supportsPopover(preview) ? "0 auto 0 0" : "0",
      "position": "fixed",
      "top": "0",
      "left": "0",
      "z-index": this._zIndex + ""
    }, importantProperties);
    toggleNativeDragInteractions(preview, false);
    preview.classList.add("cdk-drag-preview");
    preview.setAttribute("popover", "manual");
    preview.setAttribute("dir", this._direction);
    if (previewClass) {
      if (Array.isArray(previewClass)) {
        previewClass.forEach((className) => preview.classList.add(className));
      } else {
        preview.classList.add(previewClass);
      }
    }
    return preview;
  }
};
function supportsPopover(element) {
  return "showPopover" in element;
}
var passiveEventListenerOptions = {
  passive: true
};
var activeEventListenerOptions = {
  passive: false
};
var activeCapturingEventOptions = {
  passive: false,
  capture: true
};
var MOUSE_EVENT_IGNORE_TIME = 800;
var PLACEHOLDER_CLASS = "cdk-drag-placeholder";
var dragImportantProperties = /* @__PURE__ */ new Set(["position"]);
function createDragRef(injector, element, config = {
  dragStartThreshold: 5,
  pointerDirectionChangeThreshold: 5
}) {
  const renderer = injector.get(Renderer2, null, {
    optional: true
  }) || injector.get(RendererFactory2).createRenderer(null, null);
  return new DragRef(element, config, injector.get(DOCUMENT), injector.get(NgZone), injector.get(ViewportRuler), injector.get(DragDropRegistry), renderer);
}
var DragRef = class {
  _config;
  _document;
  _ngZone;
  _viewportRuler;
  _dragDropRegistry;
  _renderer;
  _rootElementCleanups;
  _cleanupShadowRootSelectStart;
  _preview = null;
  _previewContainer;
  _placeholderRef = null;
  _placeholder;
  _pickupPositionInElement;
  _pickupPositionOnPage;
  _marker;
  _anchor = null;
  _passiveTransform = {
    x: 0,
    y: 0
  };
  _activeTransform = {
    x: 0,
    y: 0
  };
  _initialTransform;
  _hasStartedDragging = signal(false, ...ngDevMode ? [{
    debugName: "_hasStartedDragging"
  }] : []);
  _hasMoved = false;
  _initialContainer;
  _initialIndex;
  _parentPositions;
  _moveEvents = new Subject();
  _pointerDirectionDelta;
  _pointerPositionAtLastDirectionChange;
  _lastKnownPointerPosition;
  _rootElement;
  _ownerSVGElement = null;
  _rootElementTapHighlight;
  _pointerMoveSubscription = Subscription.EMPTY;
  _pointerUpSubscription = Subscription.EMPTY;
  _scrollSubscription = Subscription.EMPTY;
  _resizeSubscription = Subscription.EMPTY;
  _lastTouchEventTime;
  _dragStartTime;
  _boundaryElement = null;
  _nativeInteractionsEnabled = true;
  _initialDomRect;
  _previewRect;
  _boundaryRect;
  _previewTemplate;
  _placeholderTemplate;
  _handles = [];
  _disabledHandles = /* @__PURE__ */ new Set();
  _dropContainer;
  _direction = "ltr";
  _parentDragRef = null;
  _cachedShadowRoot;
  lockAxis = null;
  dragStartDelay = 0;
  previewClass;
  scale = 1;
  get disabled() {
    return this._disabled || !!(this._dropContainer && this._dropContainer.disabled);
  }
  set disabled(value) {
    if (value !== this._disabled) {
      this._disabled = value;
      this._toggleNativeDragInteractions();
      this._handles.forEach((handle) => toggleNativeDragInteractions(handle, value));
    }
  }
  _disabled = false;
  beforeStarted = new Subject();
  started = new Subject();
  released = new Subject();
  ended = new Subject();
  entered = new Subject();
  exited = new Subject();
  dropped = new Subject();
  moved = this._moveEvents;
  data;
  constrainPosition;
  constructor(element, _config, _document, _ngZone, _viewportRuler, _dragDropRegistry, _renderer) {
    this._config = _config;
    this._document = _document;
    this._ngZone = _ngZone;
    this._viewportRuler = _viewportRuler;
    this._dragDropRegistry = _dragDropRegistry;
    this._renderer = _renderer;
    this.withRootElement(element).withParent(_config.parentDragRef || null);
    this._parentPositions = new ParentPositionTracker(_document);
    _dragDropRegistry.registerDragItem(this);
  }
  getPlaceholderElement() {
    return this._placeholder;
  }
  getRootElement() {
    return this._rootElement;
  }
  getVisibleElement() {
    return this.isDragging() ? this.getPlaceholderElement() : this.getRootElement();
  }
  withHandles(handles) {
    this._handles = handles.map((handle) => coerceElement(handle));
    this._handles.forEach((handle) => toggleNativeDragInteractions(handle, this.disabled));
    this._toggleNativeDragInteractions();
    const disabledHandles = /* @__PURE__ */ new Set();
    this._disabledHandles.forEach((handle) => {
      if (this._handles.indexOf(handle) > -1) {
        disabledHandles.add(handle);
      }
    });
    this._disabledHandles = disabledHandles;
    return this;
  }
  withPreviewTemplate(template) {
    this._previewTemplate = template;
    return this;
  }
  withPlaceholderTemplate(template) {
    this._placeholderTemplate = template;
    return this;
  }
  withRootElement(rootElement) {
    const element = coerceElement(rootElement);
    if (element !== this._rootElement) {
      this._removeRootElementListeners();
      const renderer = this._renderer;
      this._rootElementCleanups = this._ngZone.runOutsideAngular(() => [renderer.listen(element, "mousedown", this._pointerDown, activeEventListenerOptions), renderer.listen(element, "touchstart", this._pointerDown, passiveEventListenerOptions), renderer.listen(element, "dragstart", this._nativeDragStart, activeEventListenerOptions)]);
      this._initialTransform = void 0;
      this._rootElement = element;
    }
    if (typeof SVGElement !== "undefined" && this._rootElement instanceof SVGElement) {
      this._ownerSVGElement = this._rootElement.ownerSVGElement;
    }
    return this;
  }
  withBoundaryElement(boundaryElement) {
    this._boundaryElement = boundaryElement ? coerceElement(boundaryElement) : null;
    this._resizeSubscription.unsubscribe();
    if (boundaryElement) {
      this._resizeSubscription = this._viewportRuler.change(10).subscribe(() => this._containInsideBoundaryOnResize());
    }
    return this;
  }
  withParent(parent) {
    this._parentDragRef = parent;
    return this;
  }
  dispose() {
    this._removeRootElementListeners();
    if (this.isDragging()) {
      this._rootElement?.remove();
    }
    this._marker?.remove();
    this._destroyPreview();
    this._destroyPlaceholder();
    this._dragDropRegistry.removeDragItem(this);
    this._removeListeners();
    this.beforeStarted.complete();
    this.started.complete();
    this.released.complete();
    this.ended.complete();
    this.entered.complete();
    this.exited.complete();
    this.dropped.complete();
    this._moveEvents.complete();
    this._handles = [];
    this._disabledHandles.clear();
    this._dropContainer = void 0;
    this._resizeSubscription.unsubscribe();
    this._parentPositions.clear();
    this._boundaryElement = this._rootElement = this._ownerSVGElement = this._placeholderTemplate = this._previewTemplate = this._marker = this._parentDragRef = null;
  }
  isDragging() {
    return this._hasStartedDragging() && this._dragDropRegistry.isDragging(this);
  }
  reset() {
    this._rootElement.style.transform = this._initialTransform || "";
    this._activeTransform = {
      x: 0,
      y: 0
    };
    this._passiveTransform = {
      x: 0,
      y: 0
    };
  }
  resetToBoundary() {
    if (this._boundaryElement && this._rootElement && isOverflowingParent(this._boundaryElement.getBoundingClientRect(), this._rootElement.getBoundingClientRect())) {
      const parentRect = this._boundaryElement.getBoundingClientRect();
      const childRect = this._rootElement.getBoundingClientRect();
      let offsetX = 0;
      let offsetY = 0;
      if (childRect.left < parentRect.left) {
        offsetX = parentRect.left - childRect.left;
      } else if (childRect.right > parentRect.right) {
        offsetX = parentRect.right - childRect.right;
      }
      if (childRect.top < parentRect.top) {
        offsetY = parentRect.top - childRect.top;
      } else if (childRect.bottom > parentRect.bottom) {
        offsetY = parentRect.bottom - childRect.bottom;
      }
      const currentLeft = this._activeTransform.x;
      const currentTop = this._activeTransform.y;
      let x = currentLeft + offsetX, y = currentTop + offsetY;
      this._rootElement.style.transform = getTransform(x, y);
      this._activeTransform = {
        x,
        y
      };
      this._passiveTransform = {
        x,
        y
      };
    }
  }
  disableHandle(handle) {
    if (!this._disabledHandles.has(handle) && this._handles.indexOf(handle) > -1) {
      this._disabledHandles.add(handle);
      toggleNativeDragInteractions(handle, true);
    }
  }
  enableHandle(handle) {
    if (this._disabledHandles.has(handle)) {
      this._disabledHandles.delete(handle);
      toggleNativeDragInteractions(handle, this.disabled);
    }
  }
  withDirection(direction) {
    this._direction = direction;
    return this;
  }
  _withDropContainer(container) {
    this._dropContainer = container;
  }
  getFreeDragPosition() {
    const position = this.isDragging() ? this._activeTransform : this._passiveTransform;
    return {
      x: position.x,
      y: position.y
    };
  }
  setFreeDragPosition(value) {
    this._activeTransform = {
      x: 0,
      y: 0
    };
    this._passiveTransform.x = value.x;
    this._passiveTransform.y = value.y;
    if (!this._dropContainer) {
      this._applyRootElementTransform(value.x, value.y);
    }
    return this;
  }
  withPreviewContainer(value) {
    this._previewContainer = value;
    return this;
  }
  _sortFromLastPointerPosition() {
    const position = this._lastKnownPointerPosition;
    if (position && this._dropContainer) {
      this._updateActiveDropContainer(this._getConstrainedPointerPosition(position), position);
    }
  }
  _removeListeners() {
    this._pointerMoveSubscription.unsubscribe();
    this._pointerUpSubscription.unsubscribe();
    this._scrollSubscription.unsubscribe();
    this._cleanupShadowRootSelectStart?.();
    this._cleanupShadowRootSelectStart = void 0;
  }
  _destroyPreview() {
    this._preview?.destroy();
    this._preview = null;
  }
  _destroyPlaceholder() {
    this._anchor?.remove();
    this._placeholder?.remove();
    this._placeholderRef?.destroy();
    this._placeholder = this._anchor = this._placeholderRef = null;
  }
  _pointerDown = (event) => {
    this.beforeStarted.next();
    if (this._handles.length) {
      const targetHandle = this._getTargetHandle(event);
      if (targetHandle && !this._disabledHandles.has(targetHandle) && !this.disabled) {
        this._initializeDragSequence(targetHandle, event);
      }
    } else if (!this.disabled) {
      this._initializeDragSequence(this._rootElement, event);
    }
  };
  _pointerMove = (event) => {
    const pointerPosition = this._getPointerPositionOnPage(event);
    if (!this._hasStartedDragging()) {
      const distanceX = Math.abs(pointerPosition.x - this._pickupPositionOnPage.x);
      const distanceY = Math.abs(pointerPosition.y - this._pickupPositionOnPage.y);
      const isOverThreshold = distanceX + distanceY >= this._config.dragStartThreshold;
      if (isOverThreshold) {
        const isDelayElapsed = Date.now() >= this._dragStartTime + this._getDragStartDelay(event);
        const container = this._dropContainer;
        if (!isDelayElapsed) {
          this._endDragSequence(event);
          return;
        }
        if (!container || !container.isDragging() && !container.isReceiving()) {
          if (event.cancelable) {
            event.preventDefault();
          }
          this._hasStartedDragging.set(true);
          this._ngZone.run(() => this._startDragSequence(event));
        }
      }
      return;
    }
    if (event.cancelable) {
      event.preventDefault();
    }
    const constrainedPointerPosition = this._getConstrainedPointerPosition(pointerPosition);
    this._hasMoved = true;
    this._lastKnownPointerPosition = pointerPosition;
    this._updatePointerDirectionDelta(constrainedPointerPosition);
    if (this._dropContainer) {
      this._updateActiveDropContainer(constrainedPointerPosition, pointerPosition);
    } else {
      const offset = this.constrainPosition ? this._initialDomRect : this._pickupPositionOnPage;
      const activeTransform = this._activeTransform;
      activeTransform.x = constrainedPointerPosition.x - offset.x + this._passiveTransform.x;
      activeTransform.y = constrainedPointerPosition.y - offset.y + this._passiveTransform.y;
      this._applyRootElementTransform(activeTransform.x, activeTransform.y);
    }
    if (this._moveEvents.observers.length) {
      this._ngZone.run(() => {
        this._moveEvents.next({
          source: this,
          pointerPosition: constrainedPointerPosition,
          event,
          distance: this._getDragDistance(constrainedPointerPosition),
          delta: this._pointerDirectionDelta
        });
      });
    }
  };
  _pointerUp = (event) => {
    this._endDragSequence(event);
  };
  _endDragSequence(event) {
    if (!this._dragDropRegistry.isDragging(this)) {
      return;
    }
    this._removeListeners();
    this._dragDropRegistry.stopDragging(this);
    this._toggleNativeDragInteractions();
    if (this._handles) {
      this._rootElement.style.webkitTapHighlightColor = this._rootElementTapHighlight;
    }
    if (!this._hasStartedDragging()) {
      return;
    }
    this.released.next({
      source: this,
      event
    });
    if (this._dropContainer) {
      this._dropContainer._stopScrolling();
      this._animatePreviewToPlaceholder().then(() => {
        this._cleanupDragArtifacts(event);
        this._cleanupCachedDimensions();
        this._dragDropRegistry.stopDragging(this);
      });
    } else {
      this._passiveTransform.x = this._activeTransform.x;
      const pointerPosition = this._getPointerPositionOnPage(event);
      this._passiveTransform.y = this._activeTransform.y;
      this._ngZone.run(() => {
        this.ended.next({
          source: this,
          distance: this._getDragDistance(pointerPosition),
          dropPoint: pointerPosition,
          event
        });
      });
      this._cleanupCachedDimensions();
      this._dragDropRegistry.stopDragging(this);
    }
  }
  _startDragSequence(event) {
    if (isTouchEvent(event)) {
      this._lastTouchEventTime = Date.now();
    }
    this._toggleNativeDragInteractions();
    const shadowRoot = this._getShadowRoot();
    const dropContainer = this._dropContainer;
    if (shadowRoot) {
      this._ngZone.runOutsideAngular(() => {
        this._cleanupShadowRootSelectStart = this._renderer.listen(shadowRoot, "selectstart", shadowDomSelectStart, activeCapturingEventOptions);
      });
    }
    if (dropContainer) {
      const element = this._rootElement;
      const parent = element.parentNode;
      const placeholder = this._placeholder = this._createPlaceholderElement();
      const marker = this._marker = this._marker || this._document.createComment(typeof ngDevMode === "undefined" || ngDevMode ? "cdk-drag-marker" : "");
      parent.insertBefore(marker, element);
      this._initialTransform = element.style.transform || "";
      this._preview = new PreviewRef(this._document, this._rootElement, this._direction, this._initialDomRect, this._previewTemplate || null, this.previewClass || null, this._pickupPositionOnPage, this._initialTransform, this._config.zIndex || 1e3, this._renderer);
      this._preview.attach(this._getPreviewInsertionPoint(parent, shadowRoot));
      toggleVisibility(element, false, dragImportantProperties);
      this._document.body.appendChild(parent.replaceChild(placeholder, element));
      this.started.next({
        source: this,
        event
      });
      dropContainer.start();
      this._initialContainer = dropContainer;
      this._initialIndex = dropContainer.getItemIndex(this);
    } else {
      this.started.next({
        source: this,
        event
      });
      this._initialContainer = this._initialIndex = void 0;
    }
    this._parentPositions.cache(dropContainer ? dropContainer.getScrollableParents() : []);
  }
  _initializeDragSequence(referenceElement, event) {
    if (this._parentDragRef) {
      event.stopPropagation();
    }
    const isDragging = this.isDragging();
    const isTouchSequence = isTouchEvent(event);
    const isAuxiliaryMouseButton = !isTouchSequence && event.button !== 0;
    const rootElement = this._rootElement;
    const target = _getEventTarget(event);
    const isSyntheticEvent = !isTouchSequence && this._lastTouchEventTime && this._lastTouchEventTime + MOUSE_EVENT_IGNORE_TIME > Date.now();
    const isFakeEvent = isTouchSequence ? isFakeTouchstartFromScreenReader(event) : isFakeMousedownFromScreenReader(event);
    if (target && target.draggable && event.type === "mousedown") {
      event.preventDefault();
    }
    if (isDragging || isAuxiliaryMouseButton || isSyntheticEvent || isFakeEvent) {
      return;
    }
    if (this._handles.length) {
      const rootStyles = rootElement.style;
      this._rootElementTapHighlight = rootStyles.webkitTapHighlightColor || "";
      rootStyles.webkitTapHighlightColor = "transparent";
    }
    this._hasMoved = false;
    this._hasStartedDragging.set(this._hasMoved);
    this._removeListeners();
    this._initialDomRect = this._rootElement.getBoundingClientRect();
    this._pointerMoveSubscription = this._dragDropRegistry.pointerMove.subscribe(this._pointerMove);
    this._pointerUpSubscription = this._dragDropRegistry.pointerUp.subscribe(this._pointerUp);
    this._scrollSubscription = this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe((scrollEvent) => this._updateOnScroll(scrollEvent));
    if (this._boundaryElement) {
      this._boundaryRect = getMutableClientRect(this._boundaryElement);
    }
    const previewTemplate = this._previewTemplate;
    this._pickupPositionInElement = previewTemplate && previewTemplate.template && !previewTemplate.matchSize ? {
      x: 0,
      y: 0
    } : this._getPointerPositionInElement(this._initialDomRect, referenceElement, event);
    const pointerPosition = this._pickupPositionOnPage = this._lastKnownPointerPosition = this._getPointerPositionOnPage(event);
    this._pointerDirectionDelta = {
      x: 0,
      y: 0
    };
    this._pointerPositionAtLastDirectionChange = {
      x: pointerPosition.x,
      y: pointerPosition.y
    };
    this._dragStartTime = Date.now();
    this._dragDropRegistry.startDragging(this, event);
  }
  _cleanupDragArtifacts(event) {
    toggleVisibility(this._rootElement, true, dragImportantProperties);
    this._marker.parentNode.replaceChild(this._rootElement, this._marker);
    this._destroyPreview();
    this._destroyPlaceholder();
    this._initialDomRect = this._boundaryRect = this._previewRect = this._initialTransform = void 0;
    this._ngZone.run(() => {
      const container = this._dropContainer;
      const currentIndex = container.getItemIndex(this);
      const pointerPosition = this._getPointerPositionOnPage(event);
      const distance = this._getDragDistance(pointerPosition);
      const isPointerOverContainer = container._isOverContainer(pointerPosition.x, pointerPosition.y);
      this.ended.next({
        source: this,
        distance,
        dropPoint: pointerPosition,
        event
      });
      this.dropped.next({
        item: this,
        currentIndex,
        previousIndex: this._initialIndex,
        container,
        previousContainer: this._initialContainer,
        isPointerOverContainer,
        distance,
        dropPoint: pointerPosition,
        event
      });
      container.drop(this, currentIndex, this._initialIndex, this._initialContainer, isPointerOverContainer, distance, pointerPosition, event);
      this._dropContainer = this._initialContainer;
    });
  }
  _updateActiveDropContainer({
    x,
    y
  }, {
    x: rawX,
    y: rawY
  }) {
    let newContainer = this._initialContainer._getSiblingContainerFromPosition(this, x, y);
    if (!newContainer && this._dropContainer !== this._initialContainer && this._initialContainer._isOverContainer(x, y)) {
      newContainer = this._initialContainer;
    }
    if (newContainer && newContainer !== this._dropContainer) {
      this._ngZone.run(() => {
        const exitIndex = this._dropContainer.getItemIndex(this);
        const nextItemElement = this._dropContainer.getItemAtIndex(exitIndex + 1)?.getVisibleElement() || null;
        this.exited.next({
          item: this,
          container: this._dropContainer
        });
        this._dropContainer.exit(this);
        this._conditionallyInsertAnchor(newContainer, this._dropContainer, nextItemElement);
        this._dropContainer = newContainer;
        this._dropContainer.enter(this, x, y, newContainer === this._initialContainer && newContainer.sortingDisabled ? this._initialIndex : void 0);
        this.entered.next({
          item: this,
          container: newContainer,
          currentIndex: newContainer.getItemIndex(this)
        });
      });
    }
    if (this.isDragging()) {
      this._dropContainer._startScrollingIfNecessary(rawX, rawY);
      this._dropContainer._sortItem(this, x, y, this._pointerDirectionDelta);
      if (this.constrainPosition) {
        this._applyPreviewTransform(x, y);
      } else {
        this._applyPreviewTransform(x - this._pickupPositionInElement.x, y - this._pickupPositionInElement.y);
      }
    }
  }
  _animatePreviewToPlaceholder() {
    if (!this._hasMoved) {
      return Promise.resolve();
    }
    const placeholderRect = this._placeholder.getBoundingClientRect();
    this._preview.addClass("cdk-drag-animating");
    this._applyPreviewTransform(placeholderRect.left, placeholderRect.top);
    const duration = this._preview.getTransitionDuration();
    if (duration === 0) {
      return Promise.resolve();
    }
    return this._ngZone.runOutsideAngular(() => {
      return new Promise((resolve) => {
        const handler = (event) => {
          if (!event || this._preview && _getEventTarget(event) === this._preview.element && event.propertyName === "transform") {
            cleanupListener();
            resolve();
            clearTimeout(timeout);
          }
        };
        const timeout = setTimeout(handler, duration * 1.5);
        const cleanupListener = this._preview.addEventListener("transitionend", handler);
      });
    });
  }
  _createPlaceholderElement() {
    const placeholderConfig = this._placeholderTemplate;
    const placeholderTemplate = placeholderConfig ? placeholderConfig.template : null;
    let placeholder;
    if (placeholderTemplate) {
      this._placeholderRef = placeholderConfig.viewContainer.createEmbeddedView(placeholderTemplate, placeholderConfig.context);
      this._placeholderRef.detectChanges();
      placeholder = getRootNode(this._placeholderRef, this._document);
    } else {
      placeholder = deepCloneNode(this._rootElement);
    }
    placeholder.style.pointerEvents = "none";
    placeholder.classList.add(PLACEHOLDER_CLASS);
    return placeholder;
  }
  _getPointerPositionInElement(elementRect, referenceElement, event) {
    const handleElement = referenceElement === this._rootElement ? null : referenceElement;
    const referenceRect = handleElement ? handleElement.getBoundingClientRect() : elementRect;
    const point = isTouchEvent(event) ? event.targetTouches[0] : event;
    const scrollPosition = this._getViewportScrollPosition();
    const x = point.pageX - referenceRect.left - scrollPosition.left;
    const y = point.pageY - referenceRect.top - scrollPosition.top;
    return {
      x: referenceRect.left - elementRect.left + x,
      y: referenceRect.top - elementRect.top + y
    };
  }
  _getPointerPositionOnPage(event) {
    const scrollPosition = this._getViewportScrollPosition();
    const point = isTouchEvent(event) ? event.targetTouches[0] || event.changedTouches[0] || {
      pageX: 0,
      pageY: 0
    } : event;
    const x = point.pageX - scrollPosition.left;
    const y = point.pageY - scrollPosition.top;
    if (this._ownerSVGElement) {
      const svgMatrix = this._ownerSVGElement.getScreenCTM();
      if (svgMatrix) {
        const svgPoint = this._ownerSVGElement.createSVGPoint();
        svgPoint.x = x;
        svgPoint.y = y;
        return svgPoint.matrixTransform(svgMatrix.inverse());
      }
    }
    return {
      x,
      y
    };
  }
  _getConstrainedPointerPosition(point) {
    const dropContainerLock = this._dropContainer ? this._dropContainer.lockAxis : null;
    let {
      x,
      y
    } = this.constrainPosition ? this.constrainPosition(point, this, this._initialDomRect, this._pickupPositionInElement) : point;
    if (this.lockAxis === "x" || dropContainerLock === "x") {
      y = this._pickupPositionOnPage.y - (this.constrainPosition ? this._pickupPositionInElement.y : 0);
    } else if (this.lockAxis === "y" || dropContainerLock === "y") {
      x = this._pickupPositionOnPage.x - (this.constrainPosition ? this._pickupPositionInElement.x : 0);
    }
    if (this._boundaryRect) {
      const {
        x: pickupX,
        y: pickupY
      } = !this.constrainPosition ? this._pickupPositionInElement : {
        x: 0,
        y: 0
      };
      const boundaryRect = this._boundaryRect;
      const {
        width: previewWidth,
        height: previewHeight
      } = this._getPreviewRect();
      const minY = boundaryRect.top + pickupY;
      const maxY = boundaryRect.bottom - (previewHeight - pickupY);
      const minX = boundaryRect.left + pickupX;
      const maxX = boundaryRect.right - (previewWidth - pickupX);
      x = clamp$1(x, minX, maxX);
      y = clamp$1(y, minY, maxY);
    }
    return {
      x,
      y
    };
  }
  _updatePointerDirectionDelta(pointerPositionOnPage) {
    const {
      x,
      y
    } = pointerPositionOnPage;
    const delta = this._pointerDirectionDelta;
    const positionSinceLastChange = this._pointerPositionAtLastDirectionChange;
    const changeX = Math.abs(x - positionSinceLastChange.x);
    const changeY = Math.abs(y - positionSinceLastChange.y);
    if (changeX > this._config.pointerDirectionChangeThreshold) {
      delta.x = x > positionSinceLastChange.x ? 1 : -1;
      positionSinceLastChange.x = x;
    }
    if (changeY > this._config.pointerDirectionChangeThreshold) {
      delta.y = y > positionSinceLastChange.y ? 1 : -1;
      positionSinceLastChange.y = y;
    }
    return delta;
  }
  _toggleNativeDragInteractions() {
    if (!this._rootElement || !this._handles) {
      return;
    }
    const shouldEnable = this._handles.length > 0 || !this.isDragging();
    if (shouldEnable !== this._nativeInteractionsEnabled) {
      this._nativeInteractionsEnabled = shouldEnable;
      toggleNativeDragInteractions(this._rootElement, shouldEnable);
    }
  }
  _removeRootElementListeners() {
    this._rootElementCleanups?.forEach((cleanup) => cleanup());
    this._rootElementCleanups = void 0;
  }
  _applyRootElementTransform(x, y) {
    const scale = 1 / this.scale;
    const transform = getTransform(x * scale, y * scale);
    const styles = this._rootElement.style;
    if (this._initialTransform == null) {
      this._initialTransform = styles.transform && styles.transform != "none" ? styles.transform : "";
    }
    styles.transform = combineTransforms(transform, this._initialTransform);
  }
  _applyPreviewTransform(x, y) {
    const initialTransform = this._previewTemplate?.template ? void 0 : this._initialTransform;
    const transform = getTransform(x, y);
    this._preview.setTransform(combineTransforms(transform, initialTransform));
  }
  _getDragDistance(currentPosition) {
    const pickupPosition = this._pickupPositionOnPage;
    if (pickupPosition) {
      return {
        x: currentPosition.x - pickupPosition.x,
        y: currentPosition.y - pickupPosition.y
      };
    }
    return {
      x: 0,
      y: 0
    };
  }
  _cleanupCachedDimensions() {
    this._boundaryRect = this._previewRect = void 0;
    this._parentPositions.clear();
  }
  _containInsideBoundaryOnResize() {
    let {
      x,
      y
    } = this._passiveTransform;
    if (x === 0 && y === 0 || this.isDragging() || !this._boundaryElement) {
      return;
    }
    const elementRect = this._rootElement.getBoundingClientRect();
    const boundaryRect = this._boundaryElement.getBoundingClientRect();
    if (boundaryRect.width === 0 && boundaryRect.height === 0 || elementRect.width === 0 && elementRect.height === 0) {
      return;
    }
    const leftOverflow = boundaryRect.left - elementRect.left;
    const rightOverflow = elementRect.right - boundaryRect.right;
    const topOverflow = boundaryRect.top - elementRect.top;
    const bottomOverflow = elementRect.bottom - boundaryRect.bottom;
    if (boundaryRect.width > elementRect.width) {
      if (leftOverflow > 0) {
        x += leftOverflow;
      }
      if (rightOverflow > 0) {
        x -= rightOverflow;
      }
    } else {
      x = 0;
    }
    if (boundaryRect.height > elementRect.height) {
      if (topOverflow > 0) {
        y += topOverflow;
      }
      if (bottomOverflow > 0) {
        y -= bottomOverflow;
      }
    } else {
      y = 0;
    }
    if (x !== this._passiveTransform.x || y !== this._passiveTransform.y) {
      this.setFreeDragPosition({
        y,
        x
      });
    }
  }
  _getDragStartDelay(event) {
    const value = this.dragStartDelay;
    if (typeof value === "number") {
      return value;
    } else if (isTouchEvent(event)) {
      return value.touch;
    }
    return value ? value.mouse : 0;
  }
  _updateOnScroll(event) {
    const scrollDifference = this._parentPositions.handleScroll(event);
    if (scrollDifference) {
      const target = _getEventTarget(event);
      if (this._boundaryRect && target !== this._boundaryElement && target.contains(this._boundaryElement)) {
        adjustDomRect(this._boundaryRect, scrollDifference.top, scrollDifference.left);
      }
      this._pickupPositionOnPage.x += scrollDifference.left;
      this._pickupPositionOnPage.y += scrollDifference.top;
      if (!this._dropContainer) {
        this._activeTransform.x -= scrollDifference.left;
        this._activeTransform.y -= scrollDifference.top;
        this._applyRootElementTransform(this._activeTransform.x, this._activeTransform.y);
      }
    }
  }
  _getViewportScrollPosition() {
    return this._parentPositions.positions.get(this._document)?.scrollPosition || this._parentPositions.getViewportScrollPosition();
  }
  _getShadowRoot() {
    if (this._cachedShadowRoot === void 0) {
      this._cachedShadowRoot = _getShadowRoot(this._rootElement);
    }
    return this._cachedShadowRoot;
  }
  _getPreviewInsertionPoint(initialParent, shadowRoot) {
    const previewContainer = this._previewContainer || "global";
    if (previewContainer === "parent") {
      return initialParent;
    }
    if (previewContainer === "global") {
      const documentRef = this._document;
      return shadowRoot || documentRef.fullscreenElement || documentRef.webkitFullscreenElement || documentRef.body;
    }
    return coerceElement(previewContainer);
  }
  _getPreviewRect() {
    if (!this._previewRect || !this._previewRect.width && !this._previewRect.height) {
      this._previewRect = this._preview ? this._preview.getBoundingClientRect() : this._initialDomRect;
    }
    return this._previewRect;
  }
  _nativeDragStart = (event) => {
    if (this._handles.length) {
      const targetHandle = this._getTargetHandle(event);
      if (targetHandle && !this._disabledHandles.has(targetHandle) && !this.disabled) {
        event.preventDefault();
      }
    } else if (!this.disabled) {
      event.preventDefault();
    }
  };
  _getTargetHandle(event) {
    return this._handles.find((handle) => {
      return event.target && (event.target === handle || handle.contains(event.target));
    });
  }
  _conditionallyInsertAnchor(newContainer, exitContainer, nextItemElement) {
    if (newContainer === this._initialContainer) {
      this._anchor?.remove();
      this._anchor = null;
    } else if (exitContainer === this._initialContainer && exitContainer.hasAnchor) {
      const anchor = this._anchor ??= deepCloneNode(this._placeholder);
      anchor.classList.remove(PLACEHOLDER_CLASS);
      anchor.classList.add("cdk-drag-anchor");
      anchor.style.transform = "";
      if (nextItemElement) {
        nextItemElement.before(anchor);
      } else {
        coerceElement(exitContainer.element).appendChild(anchor);
      }
    }
  }
};
function clamp$1(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function isTouchEvent(event) {
  return event.type[0] === "t";
}
function shadowDomSelectStart(event) {
  event.preventDefault();
}
function moveItemInArray(array, fromIndex, toIndex) {
  const from = clamp(fromIndex, array.length - 1);
  const to = clamp(toIndex, array.length - 1);
  if (from === to) {
    return;
  }
  const target = array[from];
  const delta = to < from ? -1 : 1;
  for (let i = from; i !== to; i += delta) {
    array[i] = array[i + delta];
  }
  array[to] = target;
}
function clamp(value, max) {
  return Math.max(0, Math.min(max, value));
}
var SingleAxisSortStrategy = class {
  _dragDropRegistry;
  _element;
  _sortPredicate;
  _itemPositions = [];
  _activeDraggables;
  orientation = "vertical";
  direction = "ltr";
  constructor(_dragDropRegistry) {
    this._dragDropRegistry = _dragDropRegistry;
  }
  _previousSwap = {
    drag: null,
    delta: 0,
    overlaps: false
  };
  start(items) {
    this.withItems(items);
  }
  sort(item, pointerX, pointerY, pointerDelta) {
    const siblings = this._itemPositions;
    const newIndex = this._getItemIndexFromPointerPosition(item, pointerX, pointerY, pointerDelta);
    if (newIndex === -1 && siblings.length > 0) {
      return null;
    }
    const isHorizontal = this.orientation === "horizontal";
    const currentIndex = siblings.findIndex((currentItem) => currentItem.drag === item);
    const siblingAtNewPosition = siblings[newIndex];
    const currentPosition = siblings[currentIndex].clientRect;
    const newPosition = siblingAtNewPosition.clientRect;
    const delta = currentIndex > newIndex ? 1 : -1;
    const itemOffset = this._getItemOffsetPx(currentPosition, newPosition, delta);
    const siblingOffset = this._getSiblingOffsetPx(currentIndex, siblings, delta);
    const oldOrder = siblings.slice();
    moveItemInArray(siblings, currentIndex, newIndex);
    siblings.forEach((sibling, index) => {
      if (oldOrder[index] === sibling) {
        return;
      }
      const isDraggedItem = sibling.drag === item;
      const offset = isDraggedItem ? itemOffset : siblingOffset;
      const elementToOffset = isDraggedItem ? item.getPlaceholderElement() : sibling.drag.getRootElement();
      sibling.offset += offset;
      const transformAmount = Math.round(sibling.offset * (1 / sibling.drag.scale));
      if (isHorizontal) {
        elementToOffset.style.transform = combineTransforms(`translate3d(${transformAmount}px, 0, 0)`, sibling.initialTransform);
        adjustDomRect(sibling.clientRect, 0, offset);
      } else {
        elementToOffset.style.transform = combineTransforms(`translate3d(0, ${transformAmount}px, 0)`, sibling.initialTransform);
        adjustDomRect(sibling.clientRect, offset, 0);
      }
    });
    this._previousSwap.overlaps = isInsideClientRect(newPosition, pointerX, pointerY);
    this._previousSwap.drag = siblingAtNewPosition.drag;
    this._previousSwap.delta = isHorizontal ? pointerDelta.x : pointerDelta.y;
    return {
      previousIndex: currentIndex,
      currentIndex: newIndex
    };
  }
  enter(item, pointerX, pointerY, index) {
    const activeDraggables = this._activeDraggables;
    const currentIndex = activeDraggables.indexOf(item);
    const placeholder = item.getPlaceholderElement();
    if (currentIndex > -1) {
      activeDraggables.splice(currentIndex, 1);
    }
    const newIndex = index == null || index < 0 ? this._getItemIndexFromPointerPosition(item, pointerX, pointerY) : index;
    let newPositionReference = activeDraggables[newIndex];
    if (newPositionReference === item) {
      newPositionReference = activeDraggables[newIndex + 1];
    }
    if (!newPositionReference && (newIndex == null || newIndex === -1 || newIndex < activeDraggables.length - 1) && this._shouldEnterAsFirstChild(pointerX, pointerY)) {
      newPositionReference = activeDraggables[0];
    }
    if (newPositionReference && !this._dragDropRegistry.isDragging(newPositionReference)) {
      const element = newPositionReference.getRootElement();
      element.parentElement.insertBefore(placeholder, element);
      activeDraggables.splice(newIndex, 0, item);
    } else {
      this._element.appendChild(placeholder);
      activeDraggables.push(item);
    }
    placeholder.style.transform = "";
    this._cacheItemPositions();
  }
  withItems(items) {
    this._activeDraggables = items.slice();
    this._cacheItemPositions();
  }
  withSortPredicate(predicate) {
    this._sortPredicate = predicate;
  }
  reset() {
    this._activeDraggables?.forEach((item) => {
      const rootElement = item.getRootElement();
      if (rootElement) {
        const initialTransform = this._itemPositions.find((p) => p.drag === item)?.initialTransform;
        rootElement.style.transform = initialTransform || "";
      }
    });
    this._itemPositions = [];
    this._activeDraggables = [];
    this._previousSwap.drag = null;
    this._previousSwap.delta = 0;
    this._previousSwap.overlaps = false;
  }
  getActiveItemsSnapshot() {
    return this._activeDraggables;
  }
  getItemIndex(item) {
    return this._getVisualItemPositions().findIndex((currentItem) => currentItem.drag === item);
  }
  getItemAtIndex(index) {
    return this._getVisualItemPositions()[index]?.drag || null;
  }
  updateOnScroll(topDifference, leftDifference) {
    this._itemPositions.forEach(({
      clientRect
    }) => {
      adjustDomRect(clientRect, topDifference, leftDifference);
    });
    this._itemPositions.forEach(({
      drag
    }) => {
      if (this._dragDropRegistry.isDragging(drag)) {
        drag._sortFromLastPointerPosition();
      }
    });
  }
  withElementContainer(container) {
    this._element = container;
  }
  _cacheItemPositions() {
    const isHorizontal = this.orientation === "horizontal";
    this._itemPositions = this._activeDraggables.map((drag) => {
      const elementToMeasure = drag.getVisibleElement();
      return {
        drag,
        offset: 0,
        initialTransform: elementToMeasure.style.transform || "",
        clientRect: getMutableClientRect(elementToMeasure)
      };
    }).sort((a, b) => {
      return isHorizontal ? a.clientRect.left - b.clientRect.left : a.clientRect.top - b.clientRect.top;
    });
  }
  _getVisualItemPositions() {
    return this.orientation === "horizontal" && this.direction === "rtl" ? this._itemPositions.slice().reverse() : this._itemPositions;
  }
  _getItemOffsetPx(currentPosition, newPosition, delta) {
    const isHorizontal = this.orientation === "horizontal";
    let itemOffset = isHorizontal ? newPosition.left - currentPosition.left : newPosition.top - currentPosition.top;
    if (delta === -1) {
      itemOffset += isHorizontal ? newPosition.width - currentPosition.width : newPosition.height - currentPosition.height;
    }
    return itemOffset;
  }
  _getSiblingOffsetPx(currentIndex, siblings, delta) {
    const isHorizontal = this.orientation === "horizontal";
    const currentPosition = siblings[currentIndex].clientRect;
    const immediateSibling = siblings[currentIndex + delta * -1];
    let siblingOffset = currentPosition[isHorizontal ? "width" : "height"] * delta;
    if (immediateSibling) {
      const start = isHorizontal ? "left" : "top";
      const end = isHorizontal ? "right" : "bottom";
      if (delta === -1) {
        siblingOffset -= immediateSibling.clientRect[start] - currentPosition[end];
      } else {
        siblingOffset += currentPosition[start] - immediateSibling.clientRect[end];
      }
    }
    return siblingOffset;
  }
  _shouldEnterAsFirstChild(pointerX, pointerY) {
    if (!this._activeDraggables.length) {
      return false;
    }
    const itemPositions = this._itemPositions;
    const isHorizontal = this.orientation === "horizontal";
    const reversed = itemPositions[0].drag !== this._activeDraggables[0];
    if (reversed) {
      const lastItemRect = itemPositions[itemPositions.length - 1].clientRect;
      return isHorizontal ? pointerX >= lastItemRect.right : pointerY >= lastItemRect.bottom;
    } else {
      const firstItemRect = itemPositions[0].clientRect;
      return isHorizontal ? pointerX <= firstItemRect.left : pointerY <= firstItemRect.top;
    }
  }
  _getItemIndexFromPointerPosition(item, pointerX, pointerY, delta) {
    const isHorizontal = this.orientation === "horizontal";
    const index = this._itemPositions.findIndex(({
      drag,
      clientRect
    }) => {
      if (drag === item) {
        return false;
      }
      if (delta) {
        const direction = isHorizontal ? delta.x : delta.y;
        if (drag === this._previousSwap.drag && this._previousSwap.overlaps && direction === this._previousSwap.delta) {
          return false;
        }
      }
      return isHorizontal ? pointerX >= Math.floor(clientRect.left) && pointerX < Math.floor(clientRect.right) : pointerY >= Math.floor(clientRect.top) && pointerY < Math.floor(clientRect.bottom);
    });
    return index === -1 || !this._sortPredicate(index, item) ? -1 : index;
  }
};
var MixedSortStrategy = class {
  _document;
  _dragDropRegistry;
  _element;
  _sortPredicate;
  _rootNode;
  _activeItems;
  _previousSwap = {
    drag: null,
    deltaX: 0,
    deltaY: 0,
    overlaps: false
  };
  _relatedNodes = [];
  constructor(_document, _dragDropRegistry) {
    this._document = _document;
    this._dragDropRegistry = _dragDropRegistry;
  }
  start(items) {
    const childNodes = this._element.childNodes;
    this._relatedNodes = [];
    for (let i = 0; i < childNodes.length; i++) {
      const node = childNodes[i];
      this._relatedNodes.push([node, node.nextSibling]);
    }
    this.withItems(items);
  }
  sort(item, pointerX, pointerY, pointerDelta) {
    const newIndex = this._getItemIndexFromPointerPosition(item, pointerX, pointerY);
    const previousSwap = this._previousSwap;
    if (newIndex === -1 || this._activeItems[newIndex] === item) {
      return null;
    }
    const toSwapWith = this._activeItems[newIndex];
    if (previousSwap.drag === toSwapWith && previousSwap.overlaps && previousSwap.deltaX === pointerDelta.x && previousSwap.deltaY === pointerDelta.y) {
      return null;
    }
    const previousIndex = this.getItemIndex(item);
    const current = item.getPlaceholderElement();
    const overlapElement = toSwapWith.getRootElement();
    if (newIndex > previousIndex) {
      overlapElement.after(current);
    } else {
      overlapElement.before(current);
    }
    moveItemInArray(this._activeItems, previousIndex, newIndex);
    const newOverlapElement = this._getRootNode().elementFromPoint(pointerX, pointerY);
    previousSwap.deltaX = pointerDelta.x;
    previousSwap.deltaY = pointerDelta.y;
    previousSwap.drag = toSwapWith;
    previousSwap.overlaps = overlapElement === newOverlapElement || overlapElement.contains(newOverlapElement);
    return {
      previousIndex,
      currentIndex: newIndex
    };
  }
  enter(item, pointerX, pointerY, index) {
    const currentIndex = this._activeItems.indexOf(item);
    if (currentIndex > -1) {
      this._activeItems.splice(currentIndex, 1);
    }
    let enterIndex = index == null || index < 0 ? this._getItemIndexFromPointerPosition(item, pointerX, pointerY) : index;
    if (enterIndex === -1) {
      enterIndex = this._getClosestItemIndexToPointer(item, pointerX, pointerY);
    }
    const targetItem = this._activeItems[enterIndex];
    if (targetItem && !this._dragDropRegistry.isDragging(targetItem)) {
      this._activeItems.splice(enterIndex, 0, item);
      targetItem.getRootElement().before(item.getPlaceholderElement());
    } else {
      this._activeItems.push(item);
      this._element.appendChild(item.getPlaceholderElement());
    }
  }
  withItems(items) {
    this._activeItems = items.slice();
  }
  withSortPredicate(predicate) {
    this._sortPredicate = predicate;
  }
  reset() {
    const root = this._element;
    const previousSwap = this._previousSwap;
    for (let i = this._relatedNodes.length - 1; i > -1; i--) {
      const [node, nextSibling] = this._relatedNodes[i];
      if (node.parentNode === root && node.nextSibling !== nextSibling) {
        if (nextSibling === null) {
          root.appendChild(node);
        } else if (nextSibling.parentNode === root) {
          root.insertBefore(node, nextSibling);
        }
      }
    }
    this._relatedNodes = [];
    this._activeItems = [];
    previousSwap.drag = null;
    previousSwap.deltaX = previousSwap.deltaY = 0;
    previousSwap.overlaps = false;
  }
  getActiveItemsSnapshot() {
    return this._activeItems;
  }
  getItemIndex(item) {
    return this._activeItems.indexOf(item);
  }
  getItemAtIndex(index) {
    return this._activeItems[index] || null;
  }
  updateOnScroll() {
    this._activeItems.forEach((item) => {
      if (this._dragDropRegistry.isDragging(item)) {
        item._sortFromLastPointerPosition();
      }
    });
  }
  withElementContainer(container) {
    if (container !== this._element) {
      this._element = container;
      this._rootNode = void 0;
    }
  }
  _getItemIndexFromPointerPosition(item, pointerX, pointerY) {
    const elementAtPoint = this._getRootNode().elementFromPoint(Math.floor(pointerX), Math.floor(pointerY));
    const index = elementAtPoint ? this._activeItems.findIndex((item2) => {
      const root = item2.getRootElement();
      return elementAtPoint === root || root.contains(elementAtPoint);
    }) : -1;
    return index === -1 || !this._sortPredicate(index, item) ? -1 : index;
  }
  _getRootNode() {
    if (!this._rootNode) {
      this._rootNode = _getShadowRoot(this._element) || this._document;
    }
    return this._rootNode;
  }
  _getClosestItemIndexToPointer(item, pointerX, pointerY) {
    if (this._activeItems.length === 0) {
      return -1;
    }
    if (this._activeItems.length === 1) {
      return 0;
    }
    let minDistance = Infinity;
    let minIndex = -1;
    for (let i = 0; i < this._activeItems.length; i++) {
      const current = this._activeItems[i];
      if (current !== item) {
        const {
          x,
          y
        } = current.getRootElement().getBoundingClientRect();
        const distance = Math.hypot(pointerX - x, pointerY - y);
        if (distance < minDistance) {
          minDistance = distance;
          minIndex = i;
        }
      }
    }
    return minIndex;
  }
};
var DROP_PROXIMITY_THRESHOLD = 0.05;
var SCROLL_PROXIMITY_THRESHOLD = 0.05;
var AutoScrollVerticalDirection;
(function(AutoScrollVerticalDirection2) {
  AutoScrollVerticalDirection2[AutoScrollVerticalDirection2["NONE"] = 0] = "NONE";
  AutoScrollVerticalDirection2[AutoScrollVerticalDirection2["UP"] = 1] = "UP";
  AutoScrollVerticalDirection2[AutoScrollVerticalDirection2["DOWN"] = 2] = "DOWN";
})(AutoScrollVerticalDirection || (AutoScrollVerticalDirection = {}));
var AutoScrollHorizontalDirection;
(function(AutoScrollHorizontalDirection2) {
  AutoScrollHorizontalDirection2[AutoScrollHorizontalDirection2["NONE"] = 0] = "NONE";
  AutoScrollHorizontalDirection2[AutoScrollHorizontalDirection2["LEFT"] = 1] = "LEFT";
  AutoScrollHorizontalDirection2[AutoScrollHorizontalDirection2["RIGHT"] = 2] = "RIGHT";
})(AutoScrollHorizontalDirection || (AutoScrollHorizontalDirection = {}));
function createDropListRef(injector, element) {
  return new DropListRef(element, injector.get(DragDropRegistry), injector.get(DOCUMENT), injector.get(NgZone), injector.get(ViewportRuler));
}
var DropListRef = class {
  _dragDropRegistry;
  _ngZone;
  _viewportRuler;
  element;
  disabled = false;
  sortingDisabled = false;
  lockAxis = null;
  autoScrollDisabled = false;
  autoScrollStep = 2;
  hasAnchor = false;
  enterPredicate = () => true;
  sortPredicate = () => true;
  beforeStarted = new Subject();
  entered = new Subject();
  exited = new Subject();
  dropped = new Subject();
  sorted = new Subject();
  receivingStarted = new Subject();
  receivingStopped = new Subject();
  data;
  _container;
  _isDragging = false;
  _parentPositions;
  _sortStrategy;
  _domRect;
  _draggables = [];
  _siblings = [];
  _activeSiblings = /* @__PURE__ */ new Set();
  _viewportScrollSubscription = Subscription.EMPTY;
  _verticalScrollDirection = AutoScrollVerticalDirection.NONE;
  _horizontalScrollDirection = AutoScrollHorizontalDirection.NONE;
  _scrollNode;
  _stopScrollTimers = new Subject();
  _cachedShadowRoot = null;
  _document;
  _scrollableElements = [];
  _initialScrollSnap;
  _direction = "ltr";
  constructor(element, _dragDropRegistry, _document, _ngZone, _viewportRuler) {
    this._dragDropRegistry = _dragDropRegistry;
    this._ngZone = _ngZone;
    this._viewportRuler = _viewportRuler;
    const coercedElement = this.element = coerceElement(element);
    this._document = _document;
    this.withOrientation("vertical").withElementContainer(coercedElement);
    _dragDropRegistry.registerDropContainer(this);
    this._parentPositions = new ParentPositionTracker(_document);
  }
  dispose() {
    this._stopScrolling();
    this._stopScrollTimers.complete();
    this._viewportScrollSubscription.unsubscribe();
    this.beforeStarted.complete();
    this.entered.complete();
    this.exited.complete();
    this.dropped.complete();
    this.sorted.complete();
    this.receivingStarted.complete();
    this.receivingStopped.complete();
    this._activeSiblings.clear();
    this._scrollNode = null;
    this._parentPositions.clear();
    this._dragDropRegistry.removeDropContainer(this);
  }
  isDragging() {
    return this._isDragging;
  }
  start() {
    this._draggingStarted();
    this._notifyReceivingSiblings();
  }
  enter(item, pointerX, pointerY, index) {
    this._draggingStarted();
    if (index == null && this.sortingDisabled) {
      index = this._draggables.indexOf(item);
    }
    this._sortStrategy.enter(item, pointerX, pointerY, index);
    this._cacheParentPositions();
    this._notifyReceivingSiblings();
    this.entered.next({
      item,
      container: this,
      currentIndex: this.getItemIndex(item)
    });
  }
  exit(item) {
    this._reset();
    this.exited.next({
      item,
      container: this
    });
  }
  drop(item, currentIndex, previousIndex, previousContainer, isPointerOverContainer, distance, dropPoint, event) {
    this._reset();
    this.dropped.next({
      item,
      currentIndex,
      previousIndex,
      container: this,
      previousContainer,
      isPointerOverContainer,
      distance,
      dropPoint,
      event
    });
  }
  withItems(items) {
    const previousItems = this._draggables;
    this._draggables = items;
    items.forEach((item) => item._withDropContainer(this));
    if (this.isDragging()) {
      const draggedItems = previousItems.filter((item) => item.isDragging());
      if (draggedItems.every((item) => items.indexOf(item) === -1)) {
        this._reset();
      } else {
        this._sortStrategy.withItems(this._draggables);
      }
    }
    return this;
  }
  withDirection(direction) {
    this._direction = direction;
    if (this._sortStrategy instanceof SingleAxisSortStrategy) {
      this._sortStrategy.direction = direction;
    }
    return this;
  }
  connectedTo(connectedTo) {
    this._siblings = connectedTo.slice();
    return this;
  }
  withOrientation(orientation) {
    if (orientation === "mixed") {
      this._sortStrategy = new MixedSortStrategy(this._document, this._dragDropRegistry);
    } else {
      const strategy = new SingleAxisSortStrategy(this._dragDropRegistry);
      strategy.direction = this._direction;
      strategy.orientation = orientation;
      this._sortStrategy = strategy;
    }
    this._sortStrategy.withElementContainer(this._container);
    this._sortStrategy.withSortPredicate((index, item) => this.sortPredicate(index, item, this));
    return this;
  }
  withScrollableParents(elements) {
    const element = this._container;
    this._scrollableElements = elements.indexOf(element) === -1 ? [element, ...elements] : elements.slice();
    return this;
  }
  withElementContainer(container) {
    if (container === this._container) {
      return this;
    }
    const element = coerceElement(this.element);
    if ((typeof ngDevMode === "undefined" || ngDevMode) && container !== element && !element.contains(container)) {
      throw new Error("Invalid DOM structure for drop list. Alternate container element must be a descendant of the drop list.");
    }
    const oldContainerIndex = this._scrollableElements.indexOf(this._container);
    const newContainerIndex = this._scrollableElements.indexOf(container);
    if (oldContainerIndex > -1) {
      this._scrollableElements.splice(oldContainerIndex, 1);
    }
    if (newContainerIndex > -1) {
      this._scrollableElements.splice(newContainerIndex, 1);
    }
    if (this._sortStrategy) {
      this._sortStrategy.withElementContainer(container);
    }
    this._cachedShadowRoot = null;
    this._scrollableElements.unshift(container);
    this._container = container;
    return this;
  }
  getScrollableParents() {
    return this._scrollableElements;
  }
  getItemIndex(item) {
    return this._isDragging ? this._sortStrategy.getItemIndex(item) : this._draggables.indexOf(item);
  }
  getItemAtIndex(index) {
    return this._isDragging ? this._sortStrategy.getItemAtIndex(index) : this._draggables[index] || null;
  }
  isReceiving() {
    return this._activeSiblings.size > 0;
  }
  _sortItem(item, pointerX, pointerY, pointerDelta) {
    if (this.sortingDisabled || !this._domRect || !isPointerNearDomRect(this._domRect, DROP_PROXIMITY_THRESHOLD, pointerX, pointerY)) {
      return;
    }
    const result = this._sortStrategy.sort(item, pointerX, pointerY, pointerDelta);
    if (result) {
      this.sorted.next({
        previousIndex: result.previousIndex,
        currentIndex: result.currentIndex,
        container: this,
        item
      });
    }
  }
  _startScrollingIfNecessary(pointerX, pointerY) {
    if (this.autoScrollDisabled) {
      return;
    }
    let scrollNode;
    let verticalScrollDirection = AutoScrollVerticalDirection.NONE;
    let horizontalScrollDirection = AutoScrollHorizontalDirection.NONE;
    this._parentPositions.positions.forEach((position, element) => {
      if (element === this._document || !position.clientRect || scrollNode) {
        return;
      }
      if (isPointerNearDomRect(position.clientRect, DROP_PROXIMITY_THRESHOLD, pointerX, pointerY)) {
        [verticalScrollDirection, horizontalScrollDirection] = getElementScrollDirections(element, position.clientRect, this._direction, pointerX, pointerY);
        if (verticalScrollDirection || horizontalScrollDirection) {
          scrollNode = element;
        }
      }
    });
    if (!verticalScrollDirection && !horizontalScrollDirection) {
      const {
        width,
        height
      } = this._viewportRuler.getViewportSize();
      const domRect = {
        width,
        height,
        top: 0,
        right: width,
        bottom: height,
        left: 0
      };
      verticalScrollDirection = getVerticalScrollDirection(domRect, pointerY);
      horizontalScrollDirection = getHorizontalScrollDirection(domRect, pointerX);
      scrollNode = window;
    }
    if (scrollNode && (verticalScrollDirection !== this._verticalScrollDirection || horizontalScrollDirection !== this._horizontalScrollDirection || scrollNode !== this._scrollNode)) {
      this._verticalScrollDirection = verticalScrollDirection;
      this._horizontalScrollDirection = horizontalScrollDirection;
      this._scrollNode = scrollNode;
      if ((verticalScrollDirection || horizontalScrollDirection) && scrollNode) {
        this._ngZone.runOutsideAngular(this._startScrollInterval);
      } else {
        this._stopScrolling();
      }
    }
  }
  _stopScrolling() {
    this._stopScrollTimers.next();
  }
  _draggingStarted() {
    const styles = this._container.style;
    this.beforeStarted.next();
    this._isDragging = true;
    if ((typeof ngDevMode === "undefined" || ngDevMode) && this._container !== coerceElement(this.element)) {
      for (const drag of this._draggables) {
        if (!drag.isDragging() && drag.getVisibleElement().parentNode !== this._container) {
          throw new Error("Invalid DOM structure for drop list. All items must be placed directly inside of the element container.");
        }
      }
    }
    this._initialScrollSnap = styles.msScrollSnapType || styles.scrollSnapType || "";
    styles.scrollSnapType = styles.msScrollSnapType = "none";
    this._sortStrategy.start(this._draggables);
    this._cacheParentPositions();
    this._viewportScrollSubscription.unsubscribe();
    this._listenToScrollEvents();
  }
  _cacheParentPositions() {
    this._parentPositions.cache(this._scrollableElements);
    this._domRect = this._parentPositions.positions.get(this._container).clientRect;
  }
  _reset() {
    this._isDragging = false;
    const styles = this._container.style;
    styles.scrollSnapType = styles.msScrollSnapType = this._initialScrollSnap;
    this._siblings.forEach((sibling) => sibling._stopReceiving(this));
    this._sortStrategy.reset();
    this._stopScrolling();
    this._viewportScrollSubscription.unsubscribe();
    this._parentPositions.clear();
  }
  _startScrollInterval = () => {
    this._stopScrolling();
    interval(0, animationFrameScheduler).pipe(takeUntil(this._stopScrollTimers)).subscribe(() => {
      const node = this._scrollNode;
      const scrollStep = this.autoScrollStep;
      if (this._verticalScrollDirection === AutoScrollVerticalDirection.UP) {
        node.scrollBy(0, -scrollStep);
      } else if (this._verticalScrollDirection === AutoScrollVerticalDirection.DOWN) {
        node.scrollBy(0, scrollStep);
      }
      if (this._horizontalScrollDirection === AutoScrollHorizontalDirection.LEFT) {
        node.scrollBy(-scrollStep, 0);
      } else if (this._horizontalScrollDirection === AutoScrollHorizontalDirection.RIGHT) {
        node.scrollBy(scrollStep, 0);
      }
    });
  };
  _isOverContainer(x, y) {
    return this._domRect != null && isInsideClientRect(this._domRect, x, y);
  }
  _getSiblingContainerFromPosition(item, x, y) {
    return this._siblings.find((sibling) => sibling._canReceive(item, x, y));
  }
  _canReceive(item, x, y) {
    if (!this._domRect || !isInsideClientRect(this._domRect, x, y) || !this.enterPredicate(item, this)) {
      return false;
    }
    const elementFromPoint = this._getShadowRoot().elementFromPoint(x, y);
    if (!elementFromPoint) {
      return false;
    }
    return elementFromPoint === this._container || this._container.contains(elementFromPoint);
  }
  _startReceiving(sibling, items) {
    const activeSiblings = this._activeSiblings;
    if (!activeSiblings.has(sibling) && items.every((item) => {
      return this.enterPredicate(item, this) || this._draggables.indexOf(item) > -1;
    })) {
      activeSiblings.add(sibling);
      this._cacheParentPositions();
      this._listenToScrollEvents();
      this.receivingStarted.next({
        initiator: sibling,
        receiver: this,
        items
      });
    }
  }
  _stopReceiving(sibling) {
    this._activeSiblings.delete(sibling);
    this._viewportScrollSubscription.unsubscribe();
    this.receivingStopped.next({
      initiator: sibling,
      receiver: this
    });
  }
  _listenToScrollEvents() {
    this._viewportScrollSubscription = this._dragDropRegistry.scrolled(this._getShadowRoot()).subscribe((event) => {
      if (this.isDragging()) {
        const scrollDifference = this._parentPositions.handleScroll(event);
        if (scrollDifference) {
          this._sortStrategy.updateOnScroll(scrollDifference.top, scrollDifference.left);
        }
      } else if (this.isReceiving()) {
        this._cacheParentPositions();
      }
    });
  }
  _getShadowRoot() {
    if (!this._cachedShadowRoot) {
      const shadowRoot = _getShadowRoot(this._container);
      this._cachedShadowRoot = shadowRoot || this._document;
    }
    return this._cachedShadowRoot;
  }
  _notifyReceivingSiblings() {
    const draggedItems = this._sortStrategy.getActiveItemsSnapshot().filter((item) => item.isDragging());
    this._siblings.forEach((sibling) => sibling._startReceiving(this, draggedItems));
  }
};
function getVerticalScrollDirection(clientRect, pointerY) {
  const {
    top,
    bottom,
    height
  } = clientRect;
  const yThreshold = height * SCROLL_PROXIMITY_THRESHOLD;
  if (pointerY >= top - yThreshold && pointerY <= top + yThreshold) {
    return AutoScrollVerticalDirection.UP;
  } else if (pointerY >= bottom - yThreshold && pointerY <= bottom + yThreshold) {
    return AutoScrollVerticalDirection.DOWN;
  }
  return AutoScrollVerticalDirection.NONE;
}
function getHorizontalScrollDirection(clientRect, pointerX) {
  const {
    left,
    right,
    width
  } = clientRect;
  const xThreshold = width * SCROLL_PROXIMITY_THRESHOLD;
  if (pointerX >= left - xThreshold && pointerX <= left + xThreshold) {
    return AutoScrollHorizontalDirection.LEFT;
  } else if (pointerX >= right - xThreshold && pointerX <= right + xThreshold) {
    return AutoScrollHorizontalDirection.RIGHT;
  }
  return AutoScrollHorizontalDirection.NONE;
}
function getElementScrollDirections(element, clientRect, direction, pointerX, pointerY) {
  const computedVertical = getVerticalScrollDirection(clientRect, pointerY);
  const computedHorizontal = getHorizontalScrollDirection(clientRect, pointerX);
  let verticalScrollDirection = AutoScrollVerticalDirection.NONE;
  let horizontalScrollDirection = AutoScrollHorizontalDirection.NONE;
  if (computedVertical) {
    const scrollTop = element.scrollTop;
    if (computedVertical === AutoScrollVerticalDirection.UP) {
      if (scrollTop > 0) {
        verticalScrollDirection = AutoScrollVerticalDirection.UP;
      }
    } else if (element.scrollHeight - scrollTop > element.clientHeight) {
      verticalScrollDirection = AutoScrollVerticalDirection.DOWN;
    }
  }
  if (computedHorizontal) {
    const scrollLeft = element.scrollLeft;
    if (direction === "rtl") {
      if (computedHorizontal === AutoScrollHorizontalDirection.RIGHT) {
        if (scrollLeft < 0) {
          horizontalScrollDirection = AutoScrollHorizontalDirection.RIGHT;
        }
      } else if (element.scrollWidth + scrollLeft > element.clientWidth) {
        horizontalScrollDirection = AutoScrollHorizontalDirection.LEFT;
      }
    } else {
      if (computedHorizontal === AutoScrollHorizontalDirection.LEFT) {
        if (scrollLeft > 0) {
          horizontalScrollDirection = AutoScrollHorizontalDirection.LEFT;
        }
      } else if (element.scrollWidth - scrollLeft > element.clientWidth) {
        horizontalScrollDirection = AutoScrollHorizontalDirection.RIGHT;
      }
    }
  }
  return [verticalScrollDirection, horizontalScrollDirection];
}
var DragDrop = class _DragDrop {
  _injector = inject(Injector);
  createDrag(element, config) {
    return createDragRef(this._injector, element, config);
  }
  createDropList(element) {
    return createDropListRef(this._injector, element);
  }
  static \u0275fac = function DragDrop_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DragDrop)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _DragDrop,
    factory: _DragDrop.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DragDrop, [{
    type: Service
  }], null, null);
})();
var CDK_DRAG_PARENT = new InjectionToken("CDK_DRAG_PARENT");
function assertElementNode(node, name) {
  if (node.nodeType !== 1) {
    throw Error(`${name} must be attached to an element node. Currently attached to "${node.nodeName}".`);
  }
}
var CDK_DRAG_HANDLE = new InjectionToken("CdkDragHandle");
var CdkDragHandle = class _CdkDragHandle {
  element = inject(ElementRef);
  _parentDrag = inject(CDK_DRAG_PARENT, {
    optional: true,
    skipSelf: true
  });
  _dragDropRegistry = inject(DragDropRegistry);
  _stateChanges = new Subject();
  get disabled() {
    return this._disabled;
  }
  set disabled(value) {
    this._disabled = value;
    this._stateChanges.next(this);
  }
  _disabled = false;
  constructor() {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      assertElementNode(this.element.nativeElement, "cdkDragHandle");
    }
    this._parentDrag?._addHandle(this);
  }
  ngAfterViewInit() {
    if (!this._parentDrag) {
      let parent = this.element.nativeElement.parentElement;
      while (parent) {
        const ref = this._dragDropRegistry.getDragDirectiveForNode(parent);
        if (ref) {
          this._parentDrag = ref;
          ref._addHandle(this);
          break;
        }
        parent = parent.parentElement;
      }
    }
  }
  ngOnDestroy() {
    this._parentDrag?._removeHandle(this);
    this._stateChanges.complete();
  }
  static \u0275fac = function CdkDragHandle_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragHandle)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkDragHandle,
    selectors: [["", "cdkDragHandle", ""]],
    hostAttrs: [1, "cdk-drag-handle"],
    inputs: {
      disabled: [2, "cdkDragHandleDisabled", "disabled", booleanAttribute]
    },
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_DRAG_HANDLE,
      useExisting: _CdkDragHandle
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragHandle, [{
    type: Directive,
    args: [{
      selector: "[cdkDragHandle]",
      host: {
        "class": "cdk-drag-handle"
      },
      providers: [{
        provide: CDK_DRAG_HANDLE,
        useExisting: CdkDragHandle
      }]
    }]
  }], () => [], {
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDragHandleDisabled",
        transform: booleanAttribute
      }]
    }]
  });
})();
var CDK_DRAG_CONFIG = new InjectionToken("CDK_DRAG_CONFIG");
var CDK_DROP_LIST = new InjectionToken("CdkDropList");
var CdkDrag = class _CdkDrag {
  element = inject(ElementRef);
  dropContainer = inject(CDK_DROP_LIST, {
    optional: true,
    skipSelf: true
  });
  _ngZone = inject(NgZone);
  _viewContainerRef = inject(ViewContainerRef);
  _dir = inject(Directionality, {
    optional: true
  });
  _changeDetectorRef = inject(ChangeDetectorRef);
  _selfHandle = inject(CDK_DRAG_HANDLE, {
    optional: true,
    self: true
  });
  _parentDrag = inject(CDK_DRAG_PARENT, {
    optional: true,
    skipSelf: true
  });
  _dragDropRegistry = inject(DragDropRegistry);
  _destroyed = new Subject();
  _handles = new BehaviorSubject([]);
  _previewTemplate = null;
  _placeholderTemplate = null;
  _dragRef;
  data;
  lockAxis = null;
  rootElementSelector;
  boundaryElement;
  dragStartDelay;
  freeDragPosition;
  get disabled() {
    return this._disabled || !!(this.dropContainer && this.dropContainer.disabled);
  }
  set disabled(value) {
    this._disabled = value;
    this._dragRef.disabled = this._disabled;
  }
  _disabled = false;
  constrainPosition;
  previewClass;
  previewContainer;
  scale = 1;
  started = new EventEmitter();
  released = new EventEmitter();
  ended = new EventEmitter();
  entered = new EventEmitter();
  exited = new EventEmitter();
  dropped = new EventEmitter();
  moved = new Observable((observer) => {
    const subscription = this._dragRef.moved.pipe(map((movedEvent) => ({
      source: this,
      pointerPosition: movedEvent.pointerPosition,
      event: movedEvent.event,
      delta: movedEvent.delta,
      distance: movedEvent.distance
    }))).subscribe(observer);
    return () => {
      subscription.unsubscribe();
    };
  });
  _injector = inject(Injector);
  constructor() {
    const dropContainer = this.dropContainer;
    const config = inject(CDK_DRAG_CONFIG, {
      optional: true
    });
    this._dragRef = createDragRef(this._injector, this.element, {
      dragStartThreshold: config && config.dragStartThreshold != null ? config.dragStartThreshold : 5,
      pointerDirectionChangeThreshold: config && config.pointerDirectionChangeThreshold != null ? config.pointerDirectionChangeThreshold : 5,
      zIndex: config?.zIndex
    });
    this._dragRef.data = this;
    this._dragDropRegistry.registerDirectiveNode(this.element.nativeElement, this);
    if (config) {
      this._assignDefaults(config);
    }
    if (dropContainer) {
      dropContainer.addItem(this);
      dropContainer._dropListRef.beforeStarted.pipe(takeUntil(this._destroyed)).subscribe(() => {
        this._dragRef.scale = this.scale;
      });
    }
    this._syncInputs(this._dragRef);
    this._handleEvents(this._dragRef);
  }
  getPlaceholderElement() {
    return this._dragRef.getPlaceholderElement();
  }
  getRootElement() {
    return this._dragRef.getRootElement();
  }
  reset() {
    this._dragRef.reset();
  }
  resetToBoundary() {
    this._dragRef.resetToBoundary();
  }
  getFreeDragPosition() {
    return this._dragRef.getFreeDragPosition();
  }
  setFreeDragPosition(value) {
    this._dragRef.setFreeDragPosition(value);
  }
  ngAfterViewInit() {
    afterNextRender(() => {
      this._updateRootElement();
      this._setupHandlesListener();
      this._dragRef.scale = this.scale;
      if (this.freeDragPosition) {
        this._dragRef.setFreeDragPosition(this.freeDragPosition);
      }
    }, {
      injector: this._injector
    });
  }
  ngOnChanges(changes) {
    const rootSelectorChange = changes["rootElementSelector"];
    const positionChange = changes["freeDragPosition"];
    if (rootSelectorChange && !rootSelectorChange.firstChange) {
      this._updateRootElement();
    }
    this._dragRef.scale = this.scale;
    if (positionChange && !positionChange.firstChange && this.freeDragPosition) {
      this._dragRef.setFreeDragPosition(this.freeDragPosition);
    }
  }
  ngOnDestroy() {
    if (this.dropContainer) {
      this.dropContainer.removeItem(this);
    }
    this._dragDropRegistry.removeDirectiveNode(this.element.nativeElement);
    this._ngZone.runOutsideAngular(() => {
      this._handles.complete();
      this._destroyed.next();
      this._destroyed.complete();
      this._dragRef.dispose();
    });
  }
  _addHandle(handle) {
    const handles = this._handles.getValue();
    handles.push(handle);
    this._handles.next(handles);
  }
  _removeHandle(handle) {
    const handles = this._handles.getValue();
    const index = handles.indexOf(handle);
    if (index > -1) {
      handles.splice(index, 1);
      this._handles.next(handles);
    }
  }
  _setPreviewTemplate(preview) {
    this._previewTemplate = preview;
  }
  _resetPreviewTemplate(preview) {
    if (preview === this._previewTemplate) {
      this._previewTemplate = null;
    }
  }
  _setPlaceholderTemplate(placeholder) {
    this._placeholderTemplate = placeholder;
  }
  _resetPlaceholderTemplate(placeholder) {
    if (placeholder === this._placeholderTemplate) {
      this._placeholderTemplate = null;
    }
  }
  _updateRootElement() {
    const element = this.element.nativeElement;
    let rootElement = element;
    if (this.rootElementSelector) {
      rootElement = element.closest !== void 0 ? element.closest(this.rootElementSelector) : element.parentElement?.closest(this.rootElementSelector);
    }
    if (rootElement && (typeof ngDevMode === "undefined" || ngDevMode)) {
      assertElementNode(rootElement, "cdkDrag");
    }
    this._dragRef.withRootElement(rootElement || element);
  }
  _getBoundaryElement() {
    const boundary = this.boundaryElement;
    if (!boundary) {
      return null;
    }
    if (typeof boundary === "string") {
      return this.element.nativeElement.closest(boundary);
    }
    return coerceElement(boundary);
  }
  _syncInputs(ref) {
    ref.beforeStarted.subscribe(() => {
      if (!ref.isDragging()) {
        const dir = this._dir;
        const dragStartDelay = this.dragStartDelay;
        const placeholder = this._placeholderTemplate ? {
          template: this._placeholderTemplate.templateRef,
          context: this._placeholderTemplate.data,
          viewContainer: this._viewContainerRef
        } : null;
        const preview = this._previewTemplate ? {
          template: this._previewTemplate.templateRef,
          context: this._previewTemplate.data,
          matchSize: this._previewTemplate.matchSize,
          viewContainer: this._viewContainerRef
        } : null;
        ref.disabled = this.disabled;
        ref.lockAxis = this.lockAxis;
        ref.scale = this.scale;
        ref.dragStartDelay = typeof dragStartDelay === "object" && dragStartDelay ? dragStartDelay : coerceNumberProperty(dragStartDelay);
        ref.constrainPosition = this.constrainPosition;
        ref.previewClass = this.previewClass;
        ref.withBoundaryElement(this._getBoundaryElement()).withPlaceholderTemplate(placeholder).withPreviewTemplate(preview).withPreviewContainer(this.previewContainer || "global");
        if (dir) {
          ref.withDirection(dir.value);
        }
      }
    });
    ref.beforeStarted.pipe(take(1)).subscribe(() => {
      if (this._parentDrag) {
        ref.withParent(this._parentDrag._dragRef);
        return;
      }
      let parent = this.element.nativeElement.parentElement;
      while (parent) {
        const parentDrag = this._dragDropRegistry.getDragDirectiveForNode(parent);
        if (parentDrag) {
          ref.withParent(parentDrag._dragRef);
          break;
        }
        parent = parent.parentElement;
      }
    });
  }
  _handleEvents(ref) {
    ref.started.subscribe((startEvent) => {
      this.started.emit({
        source: this,
        event: startEvent.event
      });
      this._changeDetectorRef.markForCheck();
    });
    ref.released.subscribe((releaseEvent) => {
      this.released.emit({
        source: this,
        event: releaseEvent.event
      });
    });
    ref.ended.subscribe((endEvent) => {
      this.ended.emit({
        source: this,
        distance: endEvent.distance,
        dropPoint: endEvent.dropPoint,
        event: endEvent.event
      });
      this._changeDetectorRef.markForCheck();
    });
    ref.entered.subscribe((enterEvent) => {
      this.entered.emit({
        container: enterEvent.container.data,
        item: this,
        currentIndex: enterEvent.currentIndex
      });
    });
    ref.exited.subscribe((exitEvent) => {
      this.exited.emit({
        container: exitEvent.container.data,
        item: this
      });
    });
    ref.dropped.subscribe((dropEvent) => {
      this.dropped.emit({
        previousIndex: dropEvent.previousIndex,
        currentIndex: dropEvent.currentIndex,
        previousContainer: dropEvent.previousContainer.data,
        container: dropEvent.container.data,
        isPointerOverContainer: dropEvent.isPointerOverContainer,
        item: this,
        distance: dropEvent.distance,
        dropPoint: dropEvent.dropPoint,
        event: dropEvent.event
      });
    });
  }
  _assignDefaults(config) {
    const {
      lockAxis,
      dragStartDelay,
      constrainPosition,
      previewClass,
      boundaryElement,
      draggingDisabled,
      rootElementSelector,
      previewContainer
    } = config;
    this.disabled = draggingDisabled == null ? false : draggingDisabled;
    this.dragStartDelay = dragStartDelay || 0;
    this.lockAxis = lockAxis || null;
    if (constrainPosition) {
      this.constrainPosition = constrainPosition;
    }
    if (previewClass) {
      this.previewClass = previewClass;
    }
    if (boundaryElement) {
      this.boundaryElement = boundaryElement;
    }
    if (rootElementSelector) {
      this.rootElementSelector = rootElementSelector;
    }
    if (previewContainer) {
      this.previewContainer = previewContainer;
    }
  }
  _setupHandlesListener() {
    this._handles.pipe(tap((handles) => {
      const handleElements = handles.map((handle) => handle.element);
      if (this._selfHandle && this.rootElementSelector) {
        handleElements.push(this.element);
      }
      this._dragRef.withHandles(handleElements);
    }), switchMap((handles) => {
      return merge(...handles.map((item) => item._stateChanges.pipe(startWith(item))));
    }), takeUntil(this._destroyed)).subscribe((handleInstance) => {
      const dragRef = this._dragRef;
      const handle = handleInstance.element.nativeElement;
      handleInstance.disabled ? dragRef.disableHandle(handle) : dragRef.enableHandle(handle);
    });
  }
  static \u0275fac = function CdkDrag_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDrag)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkDrag,
    selectors: [["", "cdkDrag", ""]],
    hostAttrs: [1, "cdk-drag"],
    hostVars: 4,
    hostBindings: function CdkDrag_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275classProp("cdk-drag-disabled", ctx.disabled)("cdk-drag-dragging", ctx._dragRef.isDragging());
      }
    },
    inputs: {
      data: [0, "cdkDragData", "data"],
      lockAxis: [0, "cdkDragLockAxis", "lockAxis"],
      rootElementSelector: [0, "cdkDragRootElement", "rootElementSelector"],
      boundaryElement: [0, "cdkDragBoundary", "boundaryElement"],
      dragStartDelay: [0, "cdkDragStartDelay", "dragStartDelay"],
      freeDragPosition: [0, "cdkDragFreeDragPosition", "freeDragPosition"],
      disabled: [2, "cdkDragDisabled", "disabled", booleanAttribute],
      constrainPosition: [0, "cdkDragConstrainPosition", "constrainPosition"],
      previewClass: [0, "cdkDragPreviewClass", "previewClass"],
      previewContainer: [0, "cdkDragPreviewContainer", "previewContainer"],
      scale: [2, "cdkDragScale", "scale", numberAttribute]
    },
    outputs: {
      started: "cdkDragStarted",
      released: "cdkDragReleased",
      ended: "cdkDragEnded",
      entered: "cdkDragEntered",
      exited: "cdkDragExited",
      dropped: "cdkDragDropped",
      moved: "cdkDragMoved"
    },
    exportAs: ["cdkDrag"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_DRAG_PARENT,
      useExisting: _CdkDrag
    }]), \u0275\u0275NgOnChangesFeature]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDrag, [{
    type: Directive,
    args: [{
      selector: "[cdkDrag]",
      exportAs: "cdkDrag",
      host: {
        "class": "cdk-drag",
        "[class.cdk-drag-disabled]": "disabled",
        "[class.cdk-drag-dragging]": "_dragRef.isDragging()"
      },
      providers: [{
        provide: CDK_DRAG_PARENT,
        useExisting: CdkDrag
      }]
    }]
  }], () => [], {
    data: [{
      type: Input,
      args: ["cdkDragData"]
    }],
    lockAxis: [{
      type: Input,
      args: ["cdkDragLockAxis"]
    }],
    rootElementSelector: [{
      type: Input,
      args: ["cdkDragRootElement"]
    }],
    boundaryElement: [{
      type: Input,
      args: ["cdkDragBoundary"]
    }],
    dragStartDelay: [{
      type: Input,
      args: ["cdkDragStartDelay"]
    }],
    freeDragPosition: [{
      type: Input,
      args: ["cdkDragFreeDragPosition"]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDragDisabled",
        transform: booleanAttribute
      }]
    }],
    constrainPosition: [{
      type: Input,
      args: ["cdkDragConstrainPosition"]
    }],
    previewClass: [{
      type: Input,
      args: ["cdkDragPreviewClass"]
    }],
    previewContainer: [{
      type: Input,
      args: ["cdkDragPreviewContainer"]
    }],
    scale: [{
      type: Input,
      args: [{
        alias: "cdkDragScale",
        transform: numberAttribute
      }]
    }],
    started: [{
      type: Output,
      args: ["cdkDragStarted"]
    }],
    released: [{
      type: Output,
      args: ["cdkDragReleased"]
    }],
    ended: [{
      type: Output,
      args: ["cdkDragEnded"]
    }],
    entered: [{
      type: Output,
      args: ["cdkDragEntered"]
    }],
    exited: [{
      type: Output,
      args: ["cdkDragExited"]
    }],
    dropped: [{
      type: Output,
      args: ["cdkDragDropped"]
    }],
    moved: [{
      type: Output,
      args: ["cdkDragMoved"]
    }]
  });
})();
var CDK_DROP_LIST_GROUP = new InjectionToken("CdkDropListGroup");
var CdkDropListGroup = class _CdkDropListGroup {
  _items = /* @__PURE__ */ new Set();
  disabled = false;
  ngOnDestroy() {
    this._items.clear();
  }
  static \u0275fac = function CdkDropListGroup_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDropListGroup)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkDropListGroup,
    selectors: [["", "cdkDropListGroup", ""]],
    inputs: {
      disabled: [2, "cdkDropListGroupDisabled", "disabled", booleanAttribute]
    },
    exportAs: ["cdkDropListGroup"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_DROP_LIST_GROUP,
      useExisting: _CdkDropListGroup
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDropListGroup, [{
    type: Directive,
    args: [{
      selector: "[cdkDropListGroup]",
      exportAs: "cdkDropListGroup",
      providers: [{
        provide: CDK_DROP_LIST_GROUP,
        useExisting: CdkDropListGroup
      }]
    }]
  }], null, {
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListGroupDisabled",
        transform: booleanAttribute
      }]
    }]
  });
})();
var CdkDropList = class _CdkDropList {
  element = inject(ElementRef);
  _changeDetectorRef = inject(ChangeDetectorRef);
  _scrollDispatcher = inject(ScrollDispatcher);
  _dir = inject(Directionality, {
    optional: true
  });
  _group = inject(CDK_DROP_LIST_GROUP, {
    optional: true,
    skipSelf: true
  });
  _latestSortedRefs;
  _destroyed = new Subject();
  _scrollableParentsResolved = false;
  static _dropLists = [];
  _dropListRef;
  connectedTo = [];
  data;
  orientation = "vertical";
  id = inject(_IdGenerator).getId("cdk-drop-list-");
  lockAxis = null;
  get disabled() {
    return this._disabled || !!this._group && this._group.disabled;
  }
  set disabled(value) {
    this._dropListRef.disabled = this._disabled = value;
  }
  _disabled = false;
  sortingDisabled = false;
  enterPredicate = () => true;
  sortPredicate = () => true;
  autoScrollDisabled = false;
  autoScrollStep;
  elementContainerSelector = null;
  hasAnchor = false;
  dropped = new EventEmitter();
  entered = new EventEmitter();
  exited = new EventEmitter();
  sorted = new EventEmitter();
  _unsortedItems = /* @__PURE__ */ new Set();
  constructor() {
    const config = inject(CDK_DRAG_CONFIG, {
      optional: true
    });
    const injector = inject(Injector);
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      assertElementNode(this.element.nativeElement, "cdkDropList");
    }
    this._dropListRef = createDropListRef(injector, this.element);
    this._dropListRef.data = this;
    if (config) {
      this._assignDefaults(config);
    }
    this._dropListRef.enterPredicate = (drag, drop) => {
      return this.enterPredicate(drag.data, drop.data);
    };
    this._dropListRef.sortPredicate = (index, drag, drop) => {
      return this.sortPredicate(index, drag.data, drop.data);
    };
    this._setupInputSyncSubscription(this._dropListRef);
    this._handleEvents(this._dropListRef);
    _CdkDropList._dropLists.push(this);
    if (this._group) {
      this._group._items.add(this);
    }
  }
  addItem(item) {
    this._unsortedItems.add(item);
    item._dragRef._withDropContainer(this._dropListRef);
    if (this._dropListRef.isDragging()) {
      this._syncItemsWithRef(this.getSortedItems().map((item2) => item2._dragRef));
    }
  }
  removeItem(item) {
    this._unsortedItems.delete(item);
    if (this._latestSortedRefs) {
      const index = this._latestSortedRefs.indexOf(item._dragRef);
      if (index > -1) {
        this._latestSortedRefs.splice(index, 1);
        this._syncItemsWithRef(this._latestSortedRefs);
      }
    }
  }
  getSortedItems() {
    return Array.from(this._unsortedItems).sort((a, b) => {
      const documentPosition = a._dragRef.getVisibleElement().compareDocumentPosition(b._dragRef.getVisibleElement());
      return documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
  }
  ngOnDestroy() {
    const index = _CdkDropList._dropLists.indexOf(this);
    if (index > -1) {
      _CdkDropList._dropLists.splice(index, 1);
    }
    if (this._group) {
      this._group._items.delete(this);
    }
    this._latestSortedRefs = void 0;
    this._unsortedItems.clear();
    this._dropListRef.dispose();
    this._destroyed.next();
    this._destroyed.complete();
  }
  _setupInputSyncSubscription(ref) {
    if (this._dir) {
      this._dir.change.pipe(startWith(this._dir.value), takeUntil(this._destroyed)).subscribe((value) => ref.withDirection(value));
    }
    ref.beforeStarted.subscribe(() => {
      const siblings = coerceArray(this.connectedTo).map((drop) => {
        if (typeof drop === "string") {
          const correspondingDropList = _CdkDropList._dropLists.find((list) => list.id === drop);
          if (!correspondingDropList && (typeof ngDevMode === "undefined" || ngDevMode)) {
            console.warn(`CdkDropList could not find connected drop list with id "${drop}"`);
          }
          return correspondingDropList;
        }
        return drop;
      });
      if (this._group) {
        this._group._items.forEach((drop) => {
          if (siblings.indexOf(drop) === -1) {
            siblings.push(drop);
          }
        });
      }
      if (!this._scrollableParentsResolved) {
        const scrollableParents = this._scrollDispatcher.getAncestorScrollContainers(this.element).map((scrollable) => scrollable.getElementRef().nativeElement);
        this._dropListRef.withScrollableParents(scrollableParents);
        this._scrollableParentsResolved = true;
      }
      if (this.elementContainerSelector) {
        const container = this.element.nativeElement.querySelector(this.elementContainerSelector);
        if (!container && (typeof ngDevMode === "undefined" || ngDevMode)) {
          throw new Error(`CdkDropList could not find an element container matching the selector "${this.elementContainerSelector}"`);
        }
        ref.withElementContainer(container);
      }
      ref.disabled = this.disabled;
      ref.lockAxis = this.lockAxis;
      ref.sortingDisabled = this.sortingDisabled;
      ref.autoScrollDisabled = this.autoScrollDisabled;
      ref.autoScrollStep = coerceNumberProperty(this.autoScrollStep, 2);
      ref.hasAnchor = this.hasAnchor;
      ref.connectedTo(siblings.filter((drop) => drop && drop !== this).map((list) => list._dropListRef)).withOrientation(this.orientation);
    });
  }
  _handleEvents(ref) {
    ref.beforeStarted.subscribe(() => {
      this._syncItemsWithRef(this.getSortedItems().map((item) => item._dragRef));
      this._changeDetectorRef.markForCheck();
    });
    ref.entered.subscribe((event) => {
      this.entered.emit({
        container: this,
        item: event.item.data,
        currentIndex: event.currentIndex
      });
    });
    ref.exited.subscribe((event) => {
      this.exited.emit({
        container: this,
        item: event.item.data
      });
      this._changeDetectorRef.markForCheck();
    });
    ref.sorted.subscribe((event) => {
      this.sorted.emit({
        previousIndex: event.previousIndex,
        currentIndex: event.currentIndex,
        container: this,
        item: event.item.data
      });
    });
    ref.dropped.subscribe((dropEvent) => {
      this.dropped.emit({
        previousIndex: dropEvent.previousIndex,
        currentIndex: dropEvent.currentIndex,
        previousContainer: dropEvent.previousContainer.data,
        container: dropEvent.container.data,
        item: dropEvent.item.data,
        isPointerOverContainer: dropEvent.isPointerOverContainer,
        distance: dropEvent.distance,
        dropPoint: dropEvent.dropPoint,
        event: dropEvent.event
      });
      this._changeDetectorRef.markForCheck();
    });
    merge(ref.receivingStarted, ref.receivingStopped).subscribe(() => this._changeDetectorRef.markForCheck());
  }
  _assignDefaults(config) {
    const {
      lockAxis,
      draggingDisabled,
      sortingDisabled,
      listAutoScrollDisabled,
      listOrientation
    } = config;
    this.disabled = draggingDisabled == null ? false : draggingDisabled;
    this.sortingDisabled = sortingDisabled == null ? false : sortingDisabled;
    this.autoScrollDisabled = listAutoScrollDisabled == null ? false : listAutoScrollDisabled;
    this.orientation = listOrientation || "vertical";
    this.lockAxis = lockAxis || null;
  }
  _syncItemsWithRef(items) {
    this._latestSortedRefs = items;
    this._dropListRef.withItems(items);
  }
  static \u0275fac = function CdkDropList_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDropList)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkDropList,
    selectors: [["", "cdkDropList", ""], ["cdk-drop-list"]],
    hostAttrs: [1, "cdk-drop-list"],
    hostVars: 7,
    hostBindings: function CdkDropList_HostBindings(rf, ctx) {
      if (rf & 2) {
        \u0275\u0275attribute("id", ctx.id);
        \u0275\u0275classProp("cdk-drop-list-disabled", ctx.disabled)("cdk-drop-list-dragging", ctx._dropListRef.isDragging())("cdk-drop-list-receiving", ctx._dropListRef.isReceiving());
      }
    },
    inputs: {
      connectedTo: [0, "cdkDropListConnectedTo", "connectedTo"],
      data: [0, "cdkDropListData", "data"],
      orientation: [0, "cdkDropListOrientation", "orientation"],
      id: "id",
      lockAxis: [0, "cdkDropListLockAxis", "lockAxis"],
      disabled: [2, "cdkDropListDisabled", "disabled", booleanAttribute],
      sortingDisabled: [2, "cdkDropListSortingDisabled", "sortingDisabled", booleanAttribute],
      enterPredicate: [0, "cdkDropListEnterPredicate", "enterPredicate"],
      sortPredicate: [0, "cdkDropListSortPredicate", "sortPredicate"],
      autoScrollDisabled: [2, "cdkDropListAutoScrollDisabled", "autoScrollDisabled", booleanAttribute],
      autoScrollStep: [0, "cdkDropListAutoScrollStep", "autoScrollStep"],
      elementContainerSelector: [0, "cdkDropListElementContainer", "elementContainerSelector"],
      hasAnchor: [2, "cdkDropListHasAnchor", "hasAnchor", booleanAttribute]
    },
    outputs: {
      dropped: "cdkDropListDropped",
      entered: "cdkDropListEntered",
      exited: "cdkDropListExited",
      sorted: "cdkDropListSorted"
    },
    exportAs: ["cdkDropList"],
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_DROP_LIST_GROUP,
      useValue: void 0
    }, {
      provide: CDK_DROP_LIST,
      useExisting: _CdkDropList
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDropList, [{
    type: Directive,
    args: [{
      selector: "[cdkDropList], cdk-drop-list",
      exportAs: "cdkDropList",
      providers: [{
        provide: CDK_DROP_LIST_GROUP,
        useValue: void 0
      }, {
        provide: CDK_DROP_LIST,
        useExisting: CdkDropList
      }],
      host: {
        "class": "cdk-drop-list",
        "[attr.id]": "id",
        "[class.cdk-drop-list-disabled]": "disabled",
        "[class.cdk-drop-list-dragging]": "_dropListRef.isDragging()",
        "[class.cdk-drop-list-receiving]": "_dropListRef.isReceiving()"
      }
    }]
  }], () => [], {
    connectedTo: [{
      type: Input,
      args: ["cdkDropListConnectedTo"]
    }],
    data: [{
      type: Input,
      args: ["cdkDropListData"]
    }],
    orientation: [{
      type: Input,
      args: ["cdkDropListOrientation"]
    }],
    id: [{
      type: Input
    }],
    lockAxis: [{
      type: Input,
      args: ["cdkDropListLockAxis"]
    }],
    disabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListDisabled",
        transform: booleanAttribute
      }]
    }],
    sortingDisabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListSortingDisabled",
        transform: booleanAttribute
      }]
    }],
    enterPredicate: [{
      type: Input,
      args: ["cdkDropListEnterPredicate"]
    }],
    sortPredicate: [{
      type: Input,
      args: ["cdkDropListSortPredicate"]
    }],
    autoScrollDisabled: [{
      type: Input,
      args: [{
        alias: "cdkDropListAutoScrollDisabled",
        transform: booleanAttribute
      }]
    }],
    autoScrollStep: [{
      type: Input,
      args: ["cdkDropListAutoScrollStep"]
    }],
    elementContainerSelector: [{
      type: Input,
      args: ["cdkDropListElementContainer"]
    }],
    hasAnchor: [{
      type: Input,
      args: [{
        alias: "cdkDropListHasAnchor",
        transform: booleanAttribute
      }]
    }],
    dropped: [{
      type: Output,
      args: ["cdkDropListDropped"]
    }],
    entered: [{
      type: Output,
      args: ["cdkDropListEntered"]
    }],
    exited: [{
      type: Output,
      args: ["cdkDropListExited"]
    }],
    sorted: [{
      type: Output,
      args: ["cdkDropListSorted"]
    }]
  });
})();
var CDK_DRAG_PREVIEW = new InjectionToken("CdkDragPreview");
var CdkDragPreview = class _CdkDragPreview {
  templateRef = inject(TemplateRef);
  _drag = inject(CDK_DRAG_PARENT, {
    optional: true
  });
  data;
  matchSize = false;
  constructor() {
    this._drag?._setPreviewTemplate(this);
  }
  ngOnDestroy() {
    this._drag?._resetPreviewTemplate(this);
  }
  static \u0275fac = function CdkDragPreview_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragPreview)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkDragPreview,
    selectors: [["ng-template", "cdkDragPreview", ""]],
    inputs: {
      data: "data",
      matchSize: [2, "matchSize", "matchSize", booleanAttribute]
    },
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_DRAG_PREVIEW,
      useExisting: _CdkDragPreview
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragPreview, [{
    type: Directive,
    args: [{
      selector: "ng-template[cdkDragPreview]",
      providers: [{
        provide: CDK_DRAG_PREVIEW,
        useExisting: CdkDragPreview
      }]
    }]
  }], () => [], {
    data: [{
      type: Input
    }],
    matchSize: [{
      type: Input,
      args: [{
        transform: booleanAttribute
      }]
    }]
  });
})();
var CDK_DRAG_PLACEHOLDER = new InjectionToken("CdkDragPlaceholder");
var CdkDragPlaceholder = class _CdkDragPlaceholder {
  templateRef = inject(TemplateRef);
  _drag = inject(CDK_DRAG_PARENT, {
    optional: true
  });
  data;
  constructor() {
    this._drag?._setPlaceholderTemplate(this);
  }
  ngOnDestroy() {
    this._drag?._resetPlaceholderTemplate(this);
  }
  static \u0275fac = function CdkDragPlaceholder_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CdkDragPlaceholder)();
  };
  static \u0275dir = /* @__PURE__ */ \u0275\u0275defineDirective({
    type: _CdkDragPlaceholder,
    selectors: [["ng-template", "cdkDragPlaceholder", ""]],
    inputs: {
      data: "data"
    },
    features: [\u0275\u0275ProvidersFeature([{
      provide: CDK_DRAG_PLACEHOLDER,
      useExisting: _CdkDragPlaceholder
    }])]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CdkDragPlaceholder, [{
    type: Directive,
    args: [{
      selector: "ng-template[cdkDragPlaceholder]",
      providers: [{
        provide: CDK_DRAG_PLACEHOLDER,
        useExisting: CdkDragPlaceholder
      }]
    }]
  }], () => [], {
    data: [{
      type: Input
    }]
  });
})();
var DRAG_DROP_DIRECTIVES = [CdkDropList, CdkDropListGroup, CdkDrag, CdkDragHandle, CdkDragPreview, CdkDragPlaceholder];
var DragDropModule = class _DragDropModule {
  static \u0275fac = function DragDropModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DragDropModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _DragDropModule,
    imports: [CdkDropList, CdkDropListGroup, CdkDrag, CdkDragHandle, CdkDragPreview, CdkDragPlaceholder],
    exports: [CdkScrollableModule, CdkDropList, CdkDropListGroup, CdkDrag, CdkDragHandle, CdkDragPreview, CdkDragPlaceholder]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [DragDrop],
    imports: [CdkScrollableModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DragDropModule, [{
    type: NgModule,
    args: [{
      imports: DRAG_DROP_DIRECTIVES,
      exports: [CdkScrollableModule, ...DRAG_DROP_DIRECTIVES],
      providers: [DragDrop]
    }]
  }], null, null);
})();

// src/app/ui/simple-table.component.ts
var _c0 = (a0) => ({ count: a0 });
var _c1 = (a0, a1) => ({ row: a0, index: a1 });
var _c2 = (a0, a1, a2) => ({ column: a0, row: a1, i: a2 });
var _c3 = (a0, a1, a2, a3, a4, a5, a6) => ({ first: a0, last: a1, index: a2, data: a3, row: a4, key: a5, name: a6 });
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item["id"] || $index;
function SimpleTableComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 9)(1, "span", 10);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("left", ctx_r0.sticky().lead?.[0])("grid-area", ctx_r0.gridSquare(1, 1));
    \u0275\u0275classProp("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 7, "COMMON.MOVE_ROW"), " ");
  }
}
function SimpleTableComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "button", 12);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const hidden_columns_popup_r2 = \u0275\u0275reference(14);
    \u0275\u0275styleProp("left", ctx_r0.sticky().lead?.[ctx_r0.expand_column()])("grid-area", ctx_r0.gridSquare(1, 1 + ctx_r0.expand_column()));
    \u0275\u0275classProp("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance();
    \u0275\u0275property("content", hidden_columns_popup_r2);
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind2(2, 9, "COMMON.HIDDEN_COLUMNS", \u0275\u0275pureFunction1(12, _c0, ctx_r0.collapsed_columns().length)));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" +", ctx_r0.collapsed_columns().length, " ");
  }
}
function SimpleTableComponent_For_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 16);
    \u0275\u0275listener("click", function SimpleTableComponent_For_5_Conditional_2_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const column_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.setSort(column_r4.key));
    });
    \u0275\u0275elementStart(1, "span", 17);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "icon", 18);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const column_r4 = \u0275\u0275nextContext().$implicit;
    const sorted_r5 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("flex-row-reverse", column_r4.align === "end");
    \u0275\u0275advance();
    \u0275\u0275classProp("sr-only", column_r4.hide_name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", column_r4.name || column_r4.key, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", sorted_r5 && ctx_r0.sort()?.reverse ? "arrow_upward" : "arrow_downward", " ");
  }
}
function SimpleTableComponent_For_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275classProp("justify-end", column_r4.align === "end")("sr-only", column_r4.hide_name);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", column_r4.name || column_r4.key, " ");
  }
}
function SimpleTableComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275elementStart(1, "div", 13);
    \u0275\u0275conditionalCreate(2, SimpleTableComponent_For_5_Conditional_2_Template, 5, 6, "button", 14)(3, SimpleTableComponent_For_5_Conditional_3_Template, 2, 5, "span", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r4 = ctx.$implicit;
    const \u0275$index_19_r6 = ctx.$index;
    const ctx_r0 = \u0275\u0275nextContext();
    const sorted_r7 = \u0275\u0275storeLet(ctx_r0.sort()?.key === column_r4.key);
    const can_sort_column_r8 = ctx_r0.can_sort() && column_r4.sortable !== false;
    const pin_r9 = ctx_r0.sticky().columns[\u0275$index_19_r6];
    \u0275\u0275advance();
    \u0275\u0275styleProp("grid-area", ctx_r0.gridSquare(1, 1 + ctx_r0.lead_count() + \u0275$index_19_r6))("left", pin_r9.side === "start" ? pin_r9.offset : null)("right", pin_r9.side === "end" ? pin_r9.offset : null);
    \u0275\u0275classProp("active", sorted_r7)("sticky-start", pin_r9.side === "start")("sticky-end", pin_r9.side === "end");
    \u0275\u0275property("id", "column-" + column_r4.key);
    \u0275\u0275attribute("aria-sort", sorted_r7 ? ctx_r0.sort().reverse ? "descending" : "ascending" : null)("sticky-edge", pin_r9.edge ? pin_r9.side : null);
    \u0275\u0275advance();
    \u0275\u0275conditional(can_sort_column_r8 ? 2 : 3);
  }
}
function SimpleTableComponent_Conditional_6_div_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_Conditional_6_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 21);
    \u0275\u0275template(1, SimpleTableComponent_Conditional_6_div_1_ng_container_1_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const row_r10 = ctx.$implicit;
    const i_r11 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const row_template_r12 = \u0275\u0275reference(10);
    \u0275\u0275styleProp("height", ctx_r0.virtual_row_height(), "px")("grid-template-columns", ctx_r0.column_template());
    \u0275\u0275attribute("aria-rowindex", i_r11 + 2);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", row_template_r12)("ngTemplateOutletContext", \u0275\u0275pureFunction2(7, _c1, row_r10, i_r11));
  }
}
function SimpleTableComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "cdk-virtual-scroll-viewport", 8);
    \u0275\u0275template(1, SimpleTableComponent_Conditional_6_div_1_Template, 2, 10, "div", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("itemSize", ctx_r0.virtual_row_height())("minBufferPx", ctx_r0.virtual_row_height() * 4)("maxBufferPx", ctx_r0.virtual_row_height() * 8);
    \u0275\u0275advance();
    \u0275\u0275property("cdkVirtualForOf", ctx_r0.data_view())("cdkVirtualForTrackBy", ctx_r0.trackRow);
  }
}
function SimpleTableComponent_Conditional_7_For_1_Conditional_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 29);
  }
  if (rf & 2) {
    \u0275\u0275styleProp("grid-column", "1 / -1");
  }
}
function SimpleTableComponent_Conditional_7_For_1_Conditional_0_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_Conditional_7_For_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 24);
    \u0275\u0275template(1, SimpleTableComponent_Conditional_7_For_1_Conditional_0_div_1_Template, 1, 2, "div", 25);
    \u0275\u0275elementStart(2, "div", 26)(3, "button", 27);
    \u0275\u0275pipe(4, "translate");
    \u0275\u0275listener("keydown.arrowup", function SimpleTableComponent_Conditional_7_For_1_Conditional_0_Template_button_keydown_arrowup_3_listener($event) {
      \u0275\u0275restoreView(_r13);
      const \u0275$index_50_r14 = \u0275\u0275nextContext().$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.moveRow(\u0275$index_50_r14, -1, $event));
    })("keydown.arrowdown", function SimpleTableComponent_Conditional_7_For_1_Conditional_0_Template_button_keydown_arrowdown_3_listener($event) {
      \u0275\u0275restoreView(_r13);
      const \u0275$index_50_r14 = \u0275\u0275nextContext().$index;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.moveRow(\u0275$index_50_r14, 1, $event));
    });
    \u0275\u0275elementStart(5, "icon", 28);
    \u0275\u0275text(6, "drag_indicator");
    \u0275\u0275elementEnd()()();
    \u0275\u0275template(7, SimpleTableComponent_Conditional_7_For_1_Conditional_0_ng_container_7_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r14 = \u0275\u0275nextContext();
    const row_r16 = ctx_r14.$implicit;
    const \u0275$index_50_r14 = ctx_r14.$index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    const row_template_r12 = \u0275\u0275reference(10);
    \u0275\u0275styleProp("grid-area", \u0275$index_50_r14 + 2 + "/1/" + (\u0275$index_50_r14 + 2) + "/-1")("grid-template-columns", ctx_r0.column_template());
    \u0275\u0275advance(2);
    \u0275\u0275styleProp("grid-column", "1 / 2")("left", ctx_r0.sticky().lead?.[0])("background-color", ctx_r0.color()[\u0275$index_50_r14]);
    \u0275\u0275classProp("border-b", \u0275$index_50_r14 !== ctx_r0.data_length() - 1 && !(ctx_r0.expandable() && ctx_r0.isOpen(row_r16)))("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", \u0275\u0275pipeBind1(4, 18, "COMMON.MOVE_ROW"))("data-reorder", \u0275$index_50_r14);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngTemplateOutlet", row_template_r12)("ngTemplateOutletContext", \u0275\u0275pureFunction2(20, _c1, row_r16, \u0275$index_50_r14));
  }
}
function SimpleTableComponent_Conditional_7_For_1_Conditional_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_Conditional_7_For_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275template(1, SimpleTableComponent_Conditional_7_For_1_Conditional_1_ng_container_1_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r14 = \u0275\u0275nextContext();
    const row_r16 = ctx_r14.$implicit;
    const \u0275$index_50_r14 = ctx_r14.$index;
    \u0275\u0275nextContext(2);
    const row_template_r12 = \u0275\u0275reference(10);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", row_template_r12)("ngTemplateOutletContext", \u0275\u0275pureFunction2(2, _c1, row_r16, \u0275$index_50_r14));
  }
}
function SimpleTableComponent_Conditional_7_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SimpleTableComponent_Conditional_7_For_1_Conditional_0_Template, 8, 23, "div", 23)(1, SimpleTableComponent_Conditional_7_For_1_Conditional_1_Template, 2, 5, "div", 4);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275conditional(ctx_r0.can_reorder() ? 0 : 1);
  }
}
function SimpleTableComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, SimpleTableComponent_Conditional_7_For_1_Template, 2, 1, null, null, _forTrack1);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r0.data_view());
  }
}
function SimpleTableComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 30);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275styleProp("grid-column", "1 / -1");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.empty_message(), " ");
  }
}
function SimpleTableComponent_ng_template_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 34)(1, "button", 35);
    \u0275\u0275pipe(2, "translate");
    \u0275\u0275listener("click", function SimpleTableComponent_ng_template_9_Conditional_2_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r17);
      const row_r18 = \u0275\u0275nextContext().row;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleDetails(row_r18));
    });
    \u0275\u0275elementStart(3, "icon", 36);
    \u0275\u0275text(4, " chevron_right ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const i_r19 = \u0275\u0275nextContext().index;
    const last_r20 = \u0275\u0275readContextLet(0);
    const open_r21 = \u0275\u0275readContextLet(1);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("grid-column", ctx_r0.gridColumn(ctx_r0.expand_column()))("left", ctx_r0.sticky().lead?.[ctx_r0.expand_column()])("background-color", ctx_r0.color()[i_r19]);
    \u0275\u0275classProp("border-b", !last_r20 && !open_r21)("sticky-start", ctx_r0.sticky().lead);
    \u0275\u0275attribute("data-row", i_r19);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-expanded", open_r21)("aria-controls", open_r21 ? "row-details-" + i_r19 : null)("aria-label", \u0275\u0275pipeBind1(2, 16, open_r21 ? "COMMON.HIDE_DETAILS" : "COMMON.SHOW_DETAILS"));
    \u0275\u0275advance(2);
    \u0275\u0275classProp("rotate-90", open_r21);
  }
}
function SimpleTableComponent_ng_template_9_For_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_ng_template_9_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275template(1, SimpleTableComponent_ng_template_9_For_4_ng_container_1_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r22 = ctx.$implicit;
    const \u0275$index_96_r23 = ctx.$index;
    const ctx_r23 = \u0275\u0275nextContext();
    const row_r18 = ctx_r23.row;
    const i_r19 = ctx_r23.index;
    const last_r20 = \u0275\u0275readContextLet(0);
    const open_r21 = \u0275\u0275readContextLet(1);
    const ctx_r0 = \u0275\u0275nextContext();
    const cell_content_r25 = \u0275\u0275reference(12);
    const pin_r26 = ctx_r0.sticky().columns[\u0275$index_96_r23];
    \u0275\u0275styleProp("grid-column", ctx_r0.gridColumn(ctx_r0.lead_count() + \u0275$index_96_r23))("left", pin_r26.side === "start" ? pin_r26.offset : null)("right", pin_r26.side === "end" ? pin_r26.offset : null)("background-color", ctx_r0.color()[i_r19]);
    \u0275\u0275classProp("justify-between", column_r22.align !== "end")("justify-end", column_r22.align === "end")("tabular-nums", column_r22.align === "end")("border-b", !last_r20 && !open_r21)("sticky-start", pin_r26.side === "start")("sticky-end", pin_r26.side === "end");
    \u0275\u0275attribute("sticky-edge", pin_r26.edge ? pin_r26.side : null)("data-row", i_r19);
    \u0275\u0275advance();
    \u0275\u0275property("ngTemplateOutlet", cell_content_r25)("ngTemplateOutletContext", \u0275\u0275pureFunction3(24, _c2, column_r22, row_r18, i_r19));
  }
}
function SimpleTableComponent_ng_template_9_Conditional_5_For_2_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_ng_template_9_Conditional_5_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 39)(1, "dt", 40);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "dd", 41);
    \u0275\u0275template(4, SimpleTableComponent_ng_template_9_Conditional_5_For_2_ng_container_4_Template, 1, 0, "ng-container", 22);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const column_r27 = ctx.$implicit;
    const ctx_r23 = \u0275\u0275nextContext(2);
    const row_r18 = ctx_r23.row;
    const i_r19 = ctx_r23.index;
    \u0275\u0275nextContext();
    const cell_content_r25 = \u0275\u0275reference(12);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", column_r27.name || column_r27.key, " ");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", cell_content_r25)("ngTemplateOutletContext", \u0275\u0275pureFunction3(3, _c2, column_r27, row_r18, i_r19));
  }
}
function SimpleTableComponent_ng_template_9_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "dl", 38);
    \u0275\u0275repeaterCreate(1, SimpleTableComponent_ng_template_9_Conditional_5_For_2_Template, 5, 7, "div", 39, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r19 = \u0275\u0275nextContext().index;
    const last_r20 = \u0275\u0275readContextLet(0);
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("grid-column", "1 / -1");
    \u0275\u0275classProp("border-b", !last_r20);
    \u0275\u0275property("id", "row-details-" + i_r19);
    \u0275\u0275attribute("data-row", i_r19);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.collapsed_columns());
  }
}
function SimpleTableComponent_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0)(1);
    \u0275\u0275conditionalCreate(2, SimpleTableComponent_ng_template_9_Conditional_2_Template, 5, 18, "div", 31);
    \u0275\u0275repeaterCreate(3, SimpleTableComponent_ng_template_9_For_4_Template, 2, 28, "div", 32, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275conditionalCreate(5, SimpleTableComponent_ng_template_9_Conditional_5_Template, 3, 6, "dl", 33);
  }
  if (rf & 2) {
    const row_r18 = ctx.row;
    const i_r19 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275storeLet(i_r19 === ctx_r0.data_length() - 1);
    \u0275\u0275advance();
    const open_r28 = \u0275\u0275storeLet(ctx_r0.expandable() && ctx_r0.isOpen(row_r18));
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.expandable() ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.visible_columns());
    \u0275\u0275advance(2);
    \u0275\u0275conditional(open_r28 ? 5 : -1);
  }
}
function SimpleTableComponent_ng_template_11_Case_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42)(1, "span", 46);
    \u0275\u0275text(2, "\u2014");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 10);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(5, 1, "COMMON.EMPTY"), " ");
  }
}
function SimpleTableComponent_ng_template_11_Case_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 47);
    \u0275\u0275listener("mouseenter", function SimpleTableComponent_ng_template_11_Case_0_Conditional_2_Template_span_mouseenter_0_listener($event) {
      \u0275\u0275restoreView(_r29);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.titleIfTruncated($event));
    });
    \u0275\u0275elementStart(1, "span", 48);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 49);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const value_r30 = \u0275\u0275readContextLet(0);
    const parts_r31 = \u0275\u0275nextContext(2).splitMiddle(value_r30 + "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(parts_r31[0]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(parts_r31[1]);
  }
}
function SimpleTableComponent_ng_template_11_Case_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 50);
    \u0275\u0275listener("mouseenter", function SimpleTableComponent_ng_template_11_Case_0_Conditional_3_Template_span_mouseenter_0_listener($event) {
      \u0275\u0275restoreView(_r32);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.titleIfTruncated($event));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const value_r30 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", value_r30, " ");
  }
}
function SimpleTableComponent_ng_template_11_Case_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const value_r30 = \u0275\u0275readContextLet(0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(value_r30);
  }
}
function SimpleTableComponent_ng_template_11_Case_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275declareLet(0);
    \u0275\u0275conditionalCreate(1, SimpleTableComponent_ng_template_11_Case_0_Conditional_1_Template, 6, 3, "span", 42)(2, SimpleTableComponent_ng_template_11_Case_0_Conditional_2_Template, 5, 2, "span", 43)(3, SimpleTableComponent_ng_template_11_Case_0_Conditional_3_Template, 2, 1, "span", 44)(4, SimpleTableComponent_ng_template_11_Case_0_Conditional_4_Template, 2, 1, "div", 45);
  }
  if (rf & 2) {
    const ctx_r32 = \u0275\u0275nextContext();
    const column_r34 = ctx_r32.column;
    const row_r35 = ctx_r32.row;
    const ctx_r0 = \u0275\u0275nextContext();
    const value_r36 = \u0275\u0275storeLet(row_r35[column_r34.key]);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.isEmptyValue(value_r36) ? 1 : column_r34.truncate === "middle" ? 2 : column_r34.truncate === "end" ? 3 : 4);
  }
}
function SimpleTableComponent_ng_template_11_Case_1_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function SimpleTableComponent_ng_template_11_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, SimpleTableComponent_ng_template_11_Case_1_ng_container_0_Template, 1, 0, "ng-container", 22);
  }
  if (rf & 2) {
    const ctx_r32 = \u0275\u0275nextContext();
    const column_r34 = ctx_r32.column;
    const row_r35 = ctx_r32.row;
    const i_r37 = ctx_r32.i;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngTemplateOutlet", ctx_r0.template(column_r34))("ngTemplateOutletContext", \u0275\u0275pureFunction7(2, _c3, i_r37 === 0, i_r37 === ctx_r0.data_length() - 1, i_r37, row_r35[column_r34.key], row_r35, column_r34.key, column_r34.name || column_r34.key));
  }
}
function SimpleTableComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, SimpleTableComponent_ng_template_11_Case_0_Template, 5, 2)(1, SimpleTableComponent_ng_template_11_Case_1_Template, 1, 10, "ng-container");
  }
  if (rf & 2) {
    let tmp_7_0;
    const column_r34 = ctx.column;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275conditional((tmp_7_0 = ctx_r0.columnType(column_r34)) === "template" ? 1 : 0);
  }
}
function SimpleTableComponent_ng_template_13_For_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 48);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const column_r39 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", column_r39.name || column_r39.key, " ");
  }
}
function SimpleTableComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 51)(1, "p", 52);
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "translate");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "ul", 53);
    \u0275\u0275repeaterCreate(5, SimpleTableComponent_ng_template_13_For_6_Template, 2, 1, "li", 48, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 54);
    \u0275\u0275listener("click", function SimpleTableComponent_ng_template_13_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r38);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleAllDetails());
    });
    \u0275\u0275text(8);
    \u0275\u0275pipe(9, "translate");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(3, 2, "COMMON.HIDDEN_COLUMNS_INFO"), " ");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r0.collapsed_columns());
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind1(9, 4, ctx_r0.all_open() ? "COMMON.HIDE_ALL_DETAILS" : "COMMON.SHOW_ALL_DETAILS"), " ");
  }
}
var COLLATOR = new Intl.Collator();
var HANDLE_WIDTH = "2.5rem";
var EXPAND_WIDTH = "2.5rem";
var DEFAULT_MIN_WIDTH_REM = 8;
var MIDDLE_TAIL_MAX = 12;
var MIDDLE_TAIL = 6;
function sortKey(value) {
  return typeof value === "string" ? value : JSON.stringify(value) ?? "";
}
function isEmptyValue(value) {
  if (Array.isArray(value))
    return value.length === 0;
  return value === null || value === void 0 || value === "";
}
function columnMinWidth(size, rem) {
  const min = size?.match(/^minmax\(\s*([^,]+),/)?.[1] ?? size ?? "";
  const length = min.trim().match(/^(\d*\.?\d+)(px|rem|em)$/);
  if (!length)
    return DEFAULT_MIN_WIDTH_REM * rem;
  return Number(length[1]) * (length[2] === "px" ? 1 : rem);
}
function sumLengths(lengths) {
  if (!lengths.length)
    return "0px";
  return lengths.length === 1 ? lengths[0] : `calc(${lengths.join(" + ")})`;
}
function splitMiddle(text) {
  const separator = Math.max(...["-", "_", ".", "/", ":", " "].map((_) => text.lastIndexOf(_)));
  const start = separator > 0 && text.length - separator <= MIDDLE_TAIL_MAX ? separator : text.length - MIDDLE_TAIL;
  if (start <= 0)
    return [text, ""];
  return [text.slice(0, start), text.slice(start)];
}
var SimpleTableComponent = class _SimpleTableComponent {
  data = input(
    void 0,
    ...ngDevMode ? [{ debugName: "data" }] : (
      /* istanbul ignore next */
      []
    )
  );
  columns = input(
    [],
    ...ngDevMode ? [{ debugName: "columns" }] : (
      /* istanbul ignore next */
      []
    )
  );
  sortable = input(
    false,
    ...ngDevMode ? [{ debugName: "sortable" }] : (
      /* istanbul ignore next */
      []
    )
  );
  can_reorder = input(
    false,
    ...ngDevMode ? [{ debugName: "can_reorder" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Fixed row height in pixels. Zero keeps the standard table layout. */
  virtual_row_height = input(
    0,
    ...ngDevMode ? [{ debugName: "virtual_row_height" }] : (
      /* istanbul ignore next */
      []
    )
  );
  virtual_enabled = computed(
    () => this.virtual_row_height() > 0 && !this.can_reorder(),
    ...ngDevMode ? [{ debugName: "virtual_enabled" }] : (
      /* istanbul ignore next */
      []
    )
  );
  _viewport = viewChild(
    CdkVirtualScrollViewport,
    ...ngDevMode ? [{ debugName: "_viewport" }] : (
      /* istanbul ignore next */
      []
    )
  );
  trackRow = (index, row) => row["id"] ?? index;
  color = input(
    {},
    ...ngDevMode ? [{ debugName: "color" }] : (
      /* istanbul ignore next */
      []
    )
  );
  empty_message = input(
    "No data to list",
    ...ngDevMode ? [{ debugName: "empty_message" }] : (
      /* istanbul ignore next */
      []
    )
  );
  enter_row = output();
  ondrop = output();
  active_columns = computed(
    () => this.columns().filter((_) => _.show !== false),
    ...ngDevMode ? [{ debugName: "active_columns" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Sorted column. Bind it to keep the sort when the page closes. */
  sort = model(
    null,
    ...ngDevMode ? [{ debugName: "sort" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Internal signal to hold the actual data array
  _data = signal(
    [],
    ...ngDevMode ? [{ debugName: "_data" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Computed data view with sorting. Returned as is when there is no sort.
  data_view = computed(
    () => {
      let data = this._data();
      const current_sort = this.sort();
      if (current_sort && data.length) {
        const { key, reverse } = current_sort;
        const direction = reverse ? -1 : 1;
        const sort_fn = this.column(key)?.sort_fn;
        if (sort_fn) {
          data = [...data].sort((a, b) => direction * sort_fn(a[key], b[key]));
        } else if (typeof data[0][key] === "number") {
          data = [...data].sort((a, b) => direction * (a[key] - b[key]));
        } else {
          const keyed = data.map((row) => ({
            row,
            sort_key: sortKey(row[key])
          }));
          keyed.sort((a, b) => direction * COLLATOR.compare(a.sort_key, b.sort_key));
          data = keyed.map((item) => item.row);
        }
      }
      return data;
    },
    ...ngDevMode ? [{ debugName: "data_view" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Computed data length
  data_length = computed(
    () => this._data().length,
    ...ngDevMode ? [{ debugName: "data_length" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether a column can fold into the row details */
  _can_fold = computed(
    () => !this.virtual_enabled() && this.active_columns().some((_) => _.priority != null),
    ...ngDevMode ? [{ debugName: "_can_fold" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Width of the table in pixels. Set only when a column can fold. */
  _width = signal(
    0,
    ...ngDevMode ? [{ debugName: "_width" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Root font size in pixels, to convert column sizes */
  _rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  /** Rows that show their folded columns, by `id` or by row */
  expanded = signal(
    /* @__PURE__ */ new Set(),
    ...ngDevMode ? [{ debugName: "expanded" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Columns that move into the row details so that the rest fit the width
   * of the table. Empty columns first, then the highest priority, then the
   * last column. Folded columns that fit in the space left show again.
   */
  collapsed_columns = computed(() => {
    const width = this._width();
    if (!width || !this._can_fold())
      return [];
    const columns = this.active_columns();
    const rem = this._rem;
    const data = this.data_view();
    let required = columns.reduce((total, _) => total + columnMinWidth(_.size, rem), this.can_reorder() ? parseFloat(HANDLE_WIDTH) * rem : 0);
    const space = width - 2;
    if (required <= space)
      return [];
    required += parseFloat(EXPAND_WIDTH) * rem;
    const empty = (column) => data.some((row) => row != null && column.key in row) && data.every((row) => isEmptyValue(row[column.key]));
    const order = columns.map((column, index) => ({ column, index })).filter((_) => _.column.priority != null).map((_) => __spreadProps(__spreadValues({}, _), { empty: empty(_.column) })).sort((a, b) => +b.empty - +a.empty || b.column.priority - a.column.priority || b.index - a.index);
    const hidden = /* @__PURE__ */ new Set();
    for (const { column } of order) {
      if (required <= space)
        break;
      hidden.add(column);
      required -= columnMinWidth(column.size, rem);
    }
    for (let i = order.length - 1; i >= 0; i--) {
      const { column } = order[i];
      const size = columnMinWidth(column.size, rem);
      if (!hidden.has(column) || required + size > space)
        continue;
      hidden.delete(column);
      required += size;
    }
    return columns.filter((_) => hidden.has(_));
  }, __spreadProps(__spreadValues({}, ngDevMode ? { debugName: "collapsed_columns" } : (
    /* istanbul ignore next */
    {}
  )), { equal: (a, b) => a.length === b.length && a.every((_, i) => _ === b[i]) }));
  /** Columns that show as cells */
  visible_columns = computed(
    () => {
      const hidden = new Set(this.collapsed_columns());
      return this.active_columns().filter((_) => !hidden.has(_));
    },
    ...ngDevMode ? [{ debugName: "visible_columns" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether rows have an expander for their folded columns */
  expandable = computed(
    () => this.collapsed_columns().length > 0,
    ...ngDevMode ? [{ debugName: "expandable" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Widths of the grid columns before the first data column */
  _lead = computed(
    () => [
      ...this.can_reorder() ? [HANDLE_WIDTH] : [],
      ...this.expandable() ? [EXPAND_WIDTH] : []
    ],
    ...ngDevMode ? [{ debugName: "_lead" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Number of grid columns before the first data column */
  lead_count = computed(
    () => this._lead().length,
    ...ngDevMode ? [{ debugName: "lead_count" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Zero based grid column of the row details expander. It follows the reorder handle */
  expand_column = computed(
    () => this.can_reorder() ? 1 : 0,
    ...ngDevMode ? [{ debugName: "expand_column" }] : (
      /* istanbul ignore next */
      []
    )
  );
  // Computed column count
  column_count = computed(
    () => this.visible_columns().length,
    ...ngDevMode ? [{ debugName: "column_count" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /**
   * Pin side, offset and edge of each visible column. `lead` has the
   * offsets of the reorder and expander columns, which pin with the first
   * start column. Virtual tables scroll in their viewport, so do not pin.
   */
  sticky = computed(
    () => {
      const columns = this.visible_columns();
      const pins = columns.map(() => ({
        side: null,
        offset: "",
        edge: false
      }));
      if (this.virtual_enabled())
        return { lead: null, columns: pins };
      const lead = this._lead();
      const has_start = columns.some((_) => _.sticky === "start");
      const start = has_start ? [...lead] : [];
      let last_start = -1;
      columns.forEach((column, index) => {
        if (column.sticky !== "start")
          return;
        pins[index] = {
          side: "start",
          offset: sumLengths(start),
          edge: false
        };
        start.push(column.size || "0px");
        last_start = index;
      });
      const end = [];
      let first_end = -1;
      for (let index = columns.length - 1; index >= 0; index--) {
        if (columns[index].sticky !== "end")
          continue;
        pins[index] = { side: "end", offset: sumLengths(end), edge: false };
        end.push(columns[index].size || "0px");
        first_end = index;
      }
      if (last_start >= 0)
        pins[last_start].edge = true;
      if (first_end >= 0)
        pins[first_end].edge = true;
      return {
        lead: has_start && lead.length ? lead.map((_, i) => sumLengths(lead.slice(0, i))) : null,
        columns: pins
      };
    },
    ...ngDevMode ? [{ debugName: "sticky" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Whether every row shows its folded columns */
  all_open = computed(
    () => {
      const expanded = this.expanded();
      const data = this.data_view();
      return data.length > 0 && data.every((row) => expanded.has(rowId(row)));
    },
    ...ngDevMode ? [{ debugName: "all_open" }] : (
      /* istanbul ignore next */
      []
    )
  );
  template(column) {
    return column.content;
  }
  _el = inject(ElementRef);
  _hover_row = -1;
  /** Keyboard move waiting for the parent to update the data */
  _pending_move = null;
  constructor() {
    const el = this._el.nativeElement;
    const onEnter = (event) => {
      const cell = event.target.closest?.("[data-row]");
      const row = cell ? +cell.getAttribute("data-row") : -1;
      if (row < 0 || event.type === "mouseover" && row === this._hover_row)
        return;
      this._hover_row = row;
      this.enter_row.emit(row);
    };
    const onLeave = () => this._hover_row = -1;
    el.addEventListener("mouseover", onEnter);
    el.addEventListener("touchstart", onEnter, { passive: true });
    el.addEventListener("mouseleave", onLeave);
    inject(DestroyRef).onDestroy(() => {
      el.removeEventListener("mouseover", onEnter);
      el.removeEventListener("touchstart", onEnter);
      el.removeEventListener("mouseleave", onLeave);
    });
    effect((onCleanup) => {
      if (!this._can_fold() || typeof ResizeObserver === "undefined") {
        return;
      }
      const observer = new ResizeObserver(() => this._width.set(el.clientWidth));
      observer.observe(el);
      onCleanup(() => observer.disconnect());
    });
    effect((onCleanup) => {
      const viewport = this._viewport();
      if (!viewport || typeof ResizeObserver === "undefined")
        return;
      const observer = new ResizeObserver(() => viewport.checkViewportSize());
      observer.observe(viewport.elementRef.nativeElement);
      onCleanup(() => observer.disconnect());
    });
    const injector = inject(Injector);
    effect(() => {
      const rows = this.data_view();
      const move = this._pending_move;
      if (!move)
        return;
      this._pending_move = null;
      if (JSON.stringify(rows[move.index]) !== move.row)
        return;
      afterNextRender(() => {
        const active = document.activeElement;
        if (active && active !== document.body) {
          if (!el.contains(active))
            return;
        }
        el.querySelector(`[data-reorder="${move.index}"]`)?.focus();
      }, { injector });
    });
    effect((onCleanup) => {
      const data = this.data();
      if (Array.isArray(data)) {
        this._data.set(data);
      } else if (typeof data === "function") {
        this._data.set(data() || []);
      } else if (data && typeof data === "object" && "subscribe" in data) {
        const sub = data.subscribe((value) => {
          this._data.set(value || []);
        });
        onCleanup(() => {
          if (typeof sub === "function") {
            sub();
          } else {
            sub.unsubscribe();
          }
        });
      } else {
        this._data.set([]);
      }
    });
    effect(() => {
      this.sort();
      untracked(() => this._viewport()?.scrollToIndex(0));
    });
  }
  // Computed column template
  column_template = computed(
    () => {
      const template = this.visible_columns().map((_) => _.size || (this.virtual_enabled() ? "minmax(0, 1fr)" : "auto"));
      return [...this._lead(), ...template].join(" ");
    },
    ...ngDevMode ? [{ debugName: "column_template" }] : (
      /* istanbul ignore next */
      []
    )
  );
  can_sort = computed(
    () => !this.can_reorder() && this.sortable(),
    ...ngDevMode ? [{ debugName: "can_sort" }] : (
      /* istanbul ignore next */
      []
    )
  );
  /** Parts of a value with a middle cut, for the template */
  splitMiddle = splitMiddle;
  isEmptyValue = isEmptyValue;
  column(key) {
    return this.active_columns().find((_) => _.key === key);
  }
  columnType(column) {
    return column.content instanceof TemplateRef ? "template" : "raw";
  }
  gridSquare(row, column) {
    return `${row} / ${column} / ${row + 1} / ${column + 1}`;
  }
  /** Grid column of the cell at a zero based column position */
  gridColumn(position) {
    return `${position + 1} / ${position + 2}`;
  }
  /** Whether a row shows its folded columns */
  isOpen(row) {
    return this.expanded().has(rowId(row));
  }
  /** Show or hide the folded columns of a row */
  toggleDetails(row) {
    const key = rowId(row);
    const expanded = new Set(this.expanded());
    if (!expanded.delete(key))
      expanded.add(key);
    this.expanded.set(expanded);
  }
  /** Show or hide the folded columns of every row */
  toggleAllDetails() {
    this.expanded.set(this.all_open() ? /* @__PURE__ */ new Set() : new Set(this.data_view().map(rowId)));
  }
  /**
   * Show the full text of a cut-off cell as a native tooltip. The cut can
   * be on the element or on a `.truncate` part of it, e.g. a middle cut.
   */
  titleIfTruncated(event) {
    const element = event.currentTarget;
    const parts = [
      element,
      ...Array.from(element.querySelectorAll(".truncate"))
    ];
    const cut = parts.some((_) => _.scrollWidth > _.clientWidth);
    element.title = cut ? element.textContent.trim() : "";
  }
  /** Move a row up or down with the keyboard, like a drag and drop */
  moveRow(index, offset, event) {
    event.preventDefault();
    const target = index + offset;
    if (target < 0 || target >= this.data_length())
      return;
    this._pending_move = {
      index: target,
      row: JSON.stringify(this.data_view()[index])
    };
    this.ondrop.emit([index, target]);
  }
  setSort(key) {
    const current_sort = this.sort();
    if (!current_sort || current_sort.key !== key) {
      this.sort.set({ key, reverse: false });
    } else if (!current_sort.reverse) {
      this.sort.set({ key, reverse: true });
    } else {
      this.sort.set(null);
    }
  }
  static \u0275fac = function SimpleTableComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SimpleTableComponent)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SimpleTableComponent, selectors: [["simple-table"]], viewQuery: function SimpleTableComponent_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx._viewport, CdkVirtualScrollViewport, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, inputs: { data: [1, "data"], columns: [1, "columns"], sortable: [1, "sortable"], can_reorder: [1, "can_reorder"], virtual_row_height: [1, "virtual_row_height"], color: [1, "color"], empty_message: [1, "empty_message"], sort: [1, "sort"] }, outputs: { enter_row: "enter_row", ondrop: "ondrop", sort: "sortChange" }, decls: 15, vars: 10, consts: [["row_template", ""], ["cell_content", ""], ["hidden_columns_popup", ""], ["role", "table", "cdkDropList", "", 1, "border-base-200", "grid", "overflow-clip", "rounded-lg", "border", "text-left", 3, "cdkDropListDropped"], ["role", "row", 1, "contents"], ["role", "columnheader", 1, "border-base-200", "sticky", "top-0", "flex", "min-h-full", "items-center", "justify-between", "border-b", "px-2", 3, "sticky-start", "left", "gridArea"], ["role", "columnheader", 1, "border-base-200", "sticky", "top-0", "flex", "min-h-full", "items-center", "justify-center", "border-b", 3, "sticky-start", "left", "gridArea"], ["header", "", "role", "columnheader", 1, "border-base-200", "sticky", "top-0", "flex", "min-h-full", "min-w-0", "border-b", 3, "id", "gridArea", "active", "sticky-start", "sticky-end", "left", "right"], [2, "grid-column", "1 / -1", "min-height", "0", "height", "100%", 3, "itemSize", "minBufferPx", "maxBufferPx"], ["role", "columnheader", 1, "border-base-200", "sticky", "top-0", "flex", "min-h-full", "items-center", "justify-between", "border-b", "px-2"], [1, "sr-only"], ["role", "columnheader", 1, "border-base-200", "sticky", "top-0", "flex", "min-h-full", "items-center", "justify-center", "border-b"], ["hidden-columns", "", "type", "button", "customTooltip", "", "xPosition", "start", "yPosition", "top", 1, "flex", "h-6", "min-w-7", "items-center", "justify-center", "rounded-md", "px-1", "text-xs", "font-medium", "tabular-nums", 3, "content"], ["header", "", "role", "columnheader", 1, "border-base-200", "sticky", "top-0", "flex", "min-h-full", "min-w-0", "border-b", 3, "id"], ["type", "button", "ripple", "", 1, "flex", "w-full", "items-center", "justify-between", "gap-2", "px-4", "py-2.5", "text-left", 3, "flex-row-reverse"], [1, "flex", "w-full", "items-center", "px-4", "py-2.5", "text-xs", "font-medium", "tracking-wider", "uppercase", 3, "justify-end", "sr-only"], ["type", "button", "ripple", "", 1, "flex", "w-full", "items-center", "justify-between", "gap-2", "px-4", "py-2.5", "text-left", 3, "click"], [1, "text-xs", "font-medium", "tracking-wider", "uppercase"], [1, "text-[1.25em]"], [1, "flex", "w-full", "items-center", "px-4", "py-2.5", "text-xs", "font-medium", "tracking-wider", "uppercase"], ["role", "row", "class", "grid overflow-hidden", 3, "height", "gridTemplateColumns", 4, "cdkVirtualFor", "cdkVirtualForOf", "cdkVirtualForTrackBy"], ["role", "row", 1, "grid", "overflow-hidden"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["role", "row", "cdkDrag", "", 1, "grid", 3, "gridArea", "gridTemplateColumns"], ["role", "row", "cdkDrag", "", 1, "grid"], ["class", "border-base-300 bg-base-200 h-16 w-full border-2 border-dashed", 3, "gridColumn", 4, "cdkDragPlaceholder"], ["role", "cell", "handle", "", 1, "border-base-200", "flex", "min-h-full", "items-center", "justify-center", "px-1"], ["icon", "", "ripple", "", "aria-keyshortcuts", "ArrowUp ArrowDown", "cdkDragHandle", "", 1, "h-full", "w-full", "min-w-0", "rounded-none", 3, "keydown.arrowup", "keydown.arrowdown"], [1, "text-xl"], [1, "border-base-300", "bg-base-200", "h-16", "w-full", "border-2", "border-dashed"], ["role", "cell", 1, "flex", "items-center", "justify-center", "p-4", "opacity-30"], ["role", "cell", 1, "border-base-200", "flex", "min-h-full", "items-center", "justify-center", 3, "gridColumn", "border-b", "sticky-start", "left", "backgroundColor"], ["role", "cell", 1, "border-base-200", "flex", "min-h-full", "min-w-0", "items-center", 3, "justify-between", "justify-end", "tabular-nums", "gridColumn", "border-b", "sticky-start", "sticky-end", "left", "right", "backgroundColor"], ["row-details", "", 1, "border-base-200", "m-0", "grid", "grid-cols-[repeat(auto-fill,minmax(12rem,1fr))]", "gap-x-6", "gap-y-1", "py-2", "pr-4", "pl-10", 3, "id", "gridColumn", "border-b"], ["role", "cell", 1, "border-base-200", "flex", "min-h-full", "items-center", "justify-center"], ["type", "button", 1, "hover:bg-base-200", "flex", "size-7", "items-center", "justify-center", "rounded-md", 3, "click"], [1, "text-xl", "transition-transform", "motion-reduce:transition-none"], ["role", "cell", 1, "border-base-200", "flex", "min-h-full", "min-w-0", "items-center"], ["row-details", "", 1, "border-base-200", "m-0", "grid", "grid-cols-[repeat(auto-fill,minmax(12rem,1fr))]", "gap-x-6", "gap-y-1", "py-2", "pr-4", "pl-10", 3, "id"], [1, "min-w-0"], [1, "px-4", "text-xs", "opacity-60"], [1, "m-0", "flex", "min-h-8", "items-center"], [1, "px-4", "py-3", "opacity-50"], [1, "flex", "min-w-0", "px-4", "py-3", "whitespace-nowrap"], [1, "min-w-0", "truncate", "px-4", "py-3"], [1, "px-4", "py-3"], ["aria-hidden", "true"], [1, "flex", "min-w-0", "px-4", "py-3", "whitespace-nowrap", 3, "mouseenter"], [1, "truncate"], [1, "shrink-0"], [1, "min-w-0", "truncate", "px-4", "py-3", 3, "mouseenter"], [1, "bg-base-100", "border-base-300", "mt-1", "flex", "w-64", "flex-col", "gap-2", "rounded-lg", "border", "p-3", "text-sm", "shadow-lg"], [1, "m-0", "text-xs", "opacity-70"], [1, "m-0", "flex", "list-none", "flex-col", "gap-1", "p-0"], ["btn", "", "type", "button", 1, "inverse", "min-h-9", "text-sm", 3, "click"]], template: function SimpleTableComponent_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3);
      \u0275\u0275listener("cdkDropListDropped", function SimpleTableComponent_Template_div_cdkDropListDropped_0_listener($event) {
        return ctx.ondrop.emit([$event.previousIndex, $event.currentIndex]);
      });
      \u0275\u0275elementStart(1, "div", 4);
      \u0275\u0275conditionalCreate(2, SimpleTableComponent_Conditional_2_Template, 4, 9, "div", 5);
      \u0275\u0275conditionalCreate(3, SimpleTableComponent_Conditional_3_Template, 4, 14, "div", 6);
      \u0275\u0275repeaterCreate(4, SimpleTableComponent_For_5_Template, 4, 17, "div", 7, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, SimpleTableComponent_Conditional_6_Template, 2, 5, "cdk-virtual-scroll-viewport", 8)(7, SimpleTableComponent_Conditional_7_Template, 2, 0);
      \u0275\u0275conditionalCreate(8, SimpleTableComponent_Conditional_8_Template, 3, 3, "div", 4);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, SimpleTableComponent_ng_template_9_Template, 6, 4, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(11, SimpleTableComponent_ng_template_11_Template, 2, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(13, SimpleTableComponent_ng_template_13_Template, 10, 6, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      \u0275\u0275styleProp("grid-template-columns", ctx.column_template());
      \u0275\u0275classProp("virtual-table", ctx.virtual_enabled());
      \u0275\u0275attribute("aria-rowcount", ctx.virtual_enabled() ? ctx.data_view().length + 1 : null);
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-rowindex", ctx.virtual_enabled() ? 1 : null);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.can_reorder() ? 2 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.expandable() ? 3 : -1);
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.visible_columns());
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.virtual_enabled() ? 6 : 7);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(!ctx.data_view().length ? 8 : -1);
    }
  }, dependencies: [
    ScrollingModule,
    CdkFixedSizeVirtualScroll,
    CdkVirtualForOf,
    CdkVirtualScrollViewport,
    DragDropModule,
    CdkDropList,
    CdkDrag,
    CdkDragHandle,
    CdkDragPlaceholder,
    CustomTooltipComponent,
    IconComponent,
    NgTemplateOutlet,
    TranslatePipe
  ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-width: 100%;\n  --%NS%table-background: var(--%NS%base-100);\n  --%NS%table-tint: color-mix( in srgb, var(--%NS%base-content) 4%, transparent );\n}\n[_nghost-%COMP%]    > [role=table][_ngcontent-%COMP%]:not(.virtual-table) {\n  min-width: -moz-min-content;\n  min-width: min-content;\n}\n[_nghost-%COMP%]:has(.virtual-table) {\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n}\n.virtual-table[_ngcontent-%COMP%] {\n  height: 100%;\n  width: 100%;\n  grid-template-rows: auto minmax(0, 1fr);\n}\n[role=cell][_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 0;\n}\n[role=columnheader][_ngcontent-%COMP%] {\n  z-index: 10;\n  color: color-mix(in srgb, var(--%NS%base-content) 65%, transparent);\n  background-color: color-mix(in srgb, var(--%NS%base-content) 4%, var(--%NS%table-background));\n}\n[role=columnheader].active[_ngcontent-%COMP%] {\n  color: var(--%NS%base-content);\n}\n[header][_ngcontent-%COMP%]   icon[_ngcontent-%COMP%] {\n  opacity: 0;\n}\n[header][_ngcontent-%COMP%]:hover   icon[_ngcontent-%COMP%], \n[header][_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible   icon[_ngcontent-%COMP%] {\n  opacity: 0.3;\n}\n[header].active[_ngcontent-%COMP%]   icon[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: var(--%NS%primary);\n}\n[role=row][_ngcontent-%COMP%]:hover    > [role=cell][_ngcontent-%COMP%], \n[role=row][_ngcontent-%COMP%]:hover    > [row-details][_ngcontent-%COMP%] {\n  background-image: linear-gradient(var(--%NS%table-tint), var(--%NS%table-tint));\n}\n.sticky-start[_ngcontent-%COMP%], \n.sticky-end[_ngcontent-%COMP%] {\n  position: sticky;\n}\n.sticky-start[role=cell][_ngcontent-%COMP%], \n.sticky-end[role=cell][_ngcontent-%COMP%] {\n  z-index: 5;\n  background-color: var(--%NS%table-background);\n}\n.sticky-start[role=columnheader][_ngcontent-%COMP%], \n.sticky-end[role=columnheader][_ngcontent-%COMP%] {\n  z-index: 15;\n}\n@supports not (animation-timeline: scroll()) {\n  [sticky-edge=start][_ngcontent-%COMP%] {\n    border-right: 1px solid var(--%NS%base-200);\n  }\n  [sticky-edge=end][_ngcontent-%COMP%] {\n    border-left: 1px solid var(--%NS%base-200);\n  }\n}\n@supports (animation-timeline: scroll()) {\n  [sticky-edge=start][_ngcontent-%COMP%] {\n    animation: _ngcontent-%COMP%_table-edge-start linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n  [sticky-edge=end][_ngcontent-%COMP%] {\n    animation: _ngcontent-%COMP%_table-edge-end linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n}\n@keyframes _ngcontent-%COMP%_table-edge-start {\n  from {\n    box-shadow: none;\n  }\n  1%, to {\n    box-shadow: 6px 0 8px -6px rgba(0, 0, 0, 0.3);\n  }\n}\n@keyframes _ngcontent-%COMP%_table-edge-end {\n  from, 99% {\n    box-shadow: -6px 0 8px -6px rgba(0, 0, 0, 0.3);\n  }\n  to {\n    box-shadow: none;\n  }\n}\n[hidden-columns][_ngcontent-%COMP%] {\n  color: var(--%NS%base-content);\n  background-color: color-mix(in srgb, var(--%NS%base-content) 8%, transparent);\n}\n[hidden-columns][_ngcontent-%COMP%]:hover {\n  background-color: color-mix(in srgb, var(--%NS%base-content) 15%, transparent);\n}\n[handle][_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  cursor: grab;\n  opacity: 0.4;\n  transition: opacity 120ms;\n}\n[role=row][_ngcontent-%COMP%]:hover   [handle][_ngcontent-%COMP%]   button[_ngcontent-%COMP%], \n[handle][_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible {\n  opacity: 1;\n}\n@media print {\n  .sticky-start[_ngcontent-%COMP%], \n   .sticky-end[_ngcontent-%COMP%] {\n    position: static;\n  }\n}\n/*# sourceMappingURL=simple-table.component.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SimpleTableComponent, [{
    type: Component,
    args: [{ selector: "simple-table", template: `
        <div
            role="table"
            [attr.aria-rowcount]="
                virtual_enabled() ? data_view().length + 1 : null
            "
            [class.virtual-table]="virtual_enabled()"
            class="border-base-200 grid overflow-clip rounded-lg border text-left"
            [style.gridTemplateColumns]="column_template()"
            cdkDropList
            (cdkDropListDropped)="
                ondrop.emit([$event.previousIndex, $event.currentIndex])
            "
        >
            <div
                role="row"
                class="contents"
                [attr.aria-rowindex]="virtual_enabled() ? 1 : null"
            >
                @if (can_reorder()) {
                    <div
                        role="columnheader"
                        class="border-base-200 sticky top-0 flex min-h-full items-center justify-between border-b px-2"
                        [class.sticky-start]="sticky().lead"
                        [style.left]="sticky().lead?.[0]"
                        [style.gridArea]="gridSquare(1, 1)"
                    >
                        <span class="sr-only">
                            {{ 'COMMON.MOVE_ROW' | translate }}
                        </span>
                    </div>
                }
                @if (expandable()) {
                    <div
                        role="columnheader"
                        class="border-base-200 sticky top-0 flex min-h-full items-center justify-center border-b"
                        [class.sticky-start]="sticky().lead"
                        [style.left]="sticky().lead?.[expand_column()]"
                        [style.gridArea]="gridSquare(1, 1 + expand_column())"
                    >
                        <!-- Lists the folded columns, and opens them in every row -->
                        <button
                            hidden-columns
                            type="button"
                            customTooltip
                            xPosition="start"
                            yPosition="top"
                            [content]="hidden_columns_popup"
                            class="flex h-6 min-w-7 items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums"
                            [attr.aria-label]="
                                'COMMON.HIDDEN_COLUMNS'
                                    | translate
                                        : {
                                              count: collapsed_columns().length,
                                          }
                            "
                        >
                            +{{ collapsed_columns().length }}
                        </button>
                    </div>
                }
                @for (
                    column of visible_columns();
                    track column.key;
                    let i = $index
                ) {
                    @let sorted = sort()?.key === column.key;
                    @let can_sort_column =
                        can_sort() && column.sortable !== false;
                    @let pin = sticky().columns[i];
                    <div
                        header
                        role="columnheader"
                        [id]="'column-' + column.key"
                        class="border-base-200 sticky top-0 flex min-h-full min-w-0 border-b"
                        [style.gridArea]="gridSquare(1, 1 + lead_count() + i)"
                        [attr.aria-sort]="
                            sorted
                                ? sort().reverse
                                    ? 'descending'
                                    : 'ascending'
                                : null
                        "
                        [class.active]="sorted"
                        [class.sticky-start]="pin.side === 'start'"
                        [class.sticky-end]="pin.side === 'end'"
                        [style.left]="pin.side === 'start' ? pin.offset : null"
                        [style.right]="pin.side === 'end' ? pin.offset : null"
                        [attr.sticky-edge]="pin.edge ? pin.side : null"
                    >
                        @if (can_sort_column) {
                            <button
                                type="button"
                                ripple
                                class="flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left"
                                [class.flex-row-reverse]="
                                    column.align === 'end'
                                "
                                (click)="setSort(column.key)"
                            >
                                <span
                                    class="text-xs font-medium tracking-wider uppercase"
                                    [class.sr-only]="column.hide_name"
                                >
                                    {{ column.name || column.key }}
                                </span>
                                <icon class="text-[1.25em]">
                                    {{
                                        sorted && sort()?.reverse
                                            ? 'arrow_upward'
                                            : 'arrow_downward'
                                    }}
                                </icon>
                            </button>
                        } @else {
                            <span
                                class="flex w-full items-center px-4 py-2.5 text-xs font-medium tracking-wider uppercase"
                                [class.justify-end]="column.align === 'end'"
                                [class.sr-only]="column.hide_name"
                            >
                                {{ column.name || column.key }}
                            </span>
                        }
                    </div>
                }
            </div>
            @if (virtual_enabled()) {
                <cdk-virtual-scroll-viewport
                    [itemSize]="virtual_row_height()"
                    [minBufferPx]="virtual_row_height() * 4"
                    [maxBufferPx]="virtual_row_height() * 8"
                    style="grid-column: 1 / -1; min-height: 0; height: 100%"
                >
                    <div
                        *cdkVirtualFor="
                            let row of data_view();
                            let i = index;
                            trackBy: trackRow
                        "
                        role="row"
                        class="grid overflow-hidden"
                        [style.height.px]="virtual_row_height()"
                        [style.gridTemplateColumns]="column_template()"
                        [attr.aria-rowindex]="i + 2"
                    >
                        <ng-container
                            *ngTemplateOutlet="
                                row_template;
                                context: { row, index: i }
                            "
                        />
                    </div>
                </cdk-virtual-scroll-viewport>
            } @else {
                @for (
                    row of data_view();
                    track row['id'] || $index;
                    let i = $index
                ) {
                    @if (can_reorder()) {
                        <div
                            role="row"
                            class="grid"
                            cdkDrag
                            [style.gridArea]="
                                i + 2 + '/1/' + (i + 2) + '/' + -1
                            "
                            [style.gridTemplateColumns]="column_template()"
                        >
                            <div
                                *cdkDragPlaceholder
                                class="border-base-300 bg-base-200 h-16 w-full border-2 border-dashed"
                                [style.gridColumn]="'1 / -1'"
                            ></div>
                            <div
                                role="cell"
                                handle
                                class="border-base-200 flex min-h-full items-center justify-center px-1"
                                [style.gridColumn]="'1 / 2'"
                                [class.border-b]="
                                    i !== data_length() - 1 &&
                                    !(expandable() && isOpen(row))
                                "
                                [class.sticky-start]="sticky().lead"
                                [style.left]="sticky().lead?.[0]"
                                [style.backgroundColor]="color()[i]"
                            >
                                <button
                                    icon
                                    ripple
                                    class="h-full w-full min-w-0 rounded-none"
                                    [attr.aria-label]="
                                        'COMMON.MOVE_ROW' | translate
                                    "
                                    aria-keyshortcuts="ArrowUp ArrowDown"
                                    [attr.data-reorder]="i"
                                    cdkDragHandle
                                    (keydown.arrowup)="moveRow(i, -1, $event)"
                                    (keydown.arrowdown)="moveRow(i, 1, $event)"
                                >
                                    <icon class="text-xl">drag_indicator</icon>
                                </button>
                            </div>
                            <ng-container
                                *ngTemplateOutlet="
                                    row_template;
                                    context: { row: row, index: i }
                                "
                            />
                        </div>
                    } @else {
                        <div role="row" class="contents">
                            <ng-container
                                *ngTemplateOutlet="
                                    row_template;
                                    context: { row: row, index: i }
                                "
                            />
                        </div>
                    }
                }
            }
            @if (!data_view().length) {
                <div role="row" class="contents">
                    <div
                        role="cell"
                        [style.gridColumn]="'1 / -1'"
                        class="flex items-center justify-center p-4 opacity-30"
                    >
                        {{ empty_message() }}
                    </div>
                </div>
            }
        </div>
        <!--
            Cells of one row. Cells set only their grid column, so they flow
            into the next grid row in order, and open row details take a
            full row of their own.
        -->
        <ng-template #row_template let-row="row" let-i="index">
            @let last = i === data_length() - 1;
            @let open = expandable() && isOpen(row);
            @if (expandable()) {
                <div
                    role="cell"
                    class="border-base-200 flex min-h-full items-center justify-center"
                    [style.gridColumn]="gridColumn(expand_column())"
                    [class.border-b]="!last && !open"
                    [class.sticky-start]="sticky().lead"
                    [style.left]="sticky().lead?.[expand_column()]"
                    [attr.data-row]="i"
                    [style.backgroundColor]="color()[i]"
                >
                    <button
                        type="button"
                        class="hover:bg-base-200 flex size-7 items-center justify-center rounded-md"
                        [attr.aria-expanded]="open"
                        [attr.aria-controls]="open ? 'row-details-' + i : null"
                        [attr.aria-label]="
                            (open
                                ? 'COMMON.HIDE_DETAILS'
                                : 'COMMON.SHOW_DETAILS'
                            ) | translate
                        "
                        (click)="toggleDetails(row)"
                    >
                        <icon
                            class="text-xl transition-transform motion-reduce:transition-none"
                            [class.rotate-90]="open"
                        >
                            chevron_right
                        </icon>
                    </button>
                </div>
            }
            @for (column of visible_columns(); track column; let j = $index) {
                @let pin = sticky().columns[j];
                <div
                    role="cell"
                    class="border-base-200 flex min-h-full min-w-0 items-center"
                    [class.justify-between]="column.align !== 'end'"
                    [class.justify-end]="column.align === 'end'"
                    [class.tabular-nums]="column.align === 'end'"
                    [style.gridColumn]="gridColumn(lead_count() + j)"
                    [class.border-b]="!last && !open"
                    [class.sticky-start]="pin.side === 'start'"
                    [class.sticky-end]="pin.side === 'end'"
                    [style.left]="pin.side === 'start' ? pin.offset : null"
                    [style.right]="pin.side === 'end' ? pin.offset : null"
                    [attr.sticky-edge]="pin.edge ? pin.side : null"
                    [attr.data-row]="i"
                    [style.backgroundColor]="color()[i]"
                >
                    <ng-container
                        *ngTemplateOutlet="
                            cell_content;
                            context: { column, row, i }
                        "
                    />
                </div>
            }
            @if (open) {
                <dl
                    row-details
                    [id]="'row-details-' + i"
                    class="border-base-200 m-0 grid grid-cols-[repeat(auto-fill,minmax(12rem,1fr))] gap-x-6 gap-y-1 py-2 pr-4 pl-10"
                    [style.gridColumn]="'1 / -1'"
                    [class.border-b]="!last"
                    [attr.data-row]="i"
                >
                    @for (column of collapsed_columns(); track column.key) {
                        <div class="min-w-0">
                            <dt class="px-4 text-xs opacity-60">
                                {{ column.name || column.key }}
                            </dt>
                            <dd class="m-0 flex min-h-8 items-center">
                                <ng-container
                                    *ngTemplateOutlet="
                                        cell_content;
                                        context: { column, row, i }
                                    "
                                />
                            </dd>
                        </div>
                    }
                </dl>
            }
        </ng-template>
        <!-- Content of one cell. Rows and the row details use it. -->
        <ng-template #cell_content let-column="column" let-row="row" let-i="i">
            @switch (columnType(column)) {
                @default {
                    @let value = row[column.key];
                    @if (isEmptyValue(value)) {
                        <span class="px-4 py-3 opacity-50">
                            <span aria-hidden="true">&mdash;</span>
                            <span class="sr-only">
                                {{ 'COMMON.EMPTY' | translate }}
                            </span>
                        </span>
                    } @else if (column.truncate === 'middle') {
                        @let parts = splitMiddle(value + '');
                        <span
                            class="flex min-w-0 px-4 py-3 whitespace-nowrap"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            <span class="truncate">{{ parts[0] }}</span>
                            <span class="shrink-0">{{ parts[1] }}</span>
                        </span>
                    } @else if (column.truncate === 'end') {
                        <span
                            class="min-w-0 truncate px-4 py-3"
                            (mouseenter)="titleIfTruncated($event)"
                        >
                            {{ value }}
                        </span>
                    } @else {
                        <div class="px-4 py-3">{{ value }}</div>
                    }
                }
                @case ('template') {
                    <ng-container
                        *ngTemplateOutlet="
                            template(column);
                            context: {
                                first: i === 0,
                                last: i === data_length() - 1,
                                index: i,
                                data: row[column.key],
                                row: row,
                                key: column.key,
                                name: column.name || column.key,
                            }
                        "
                    />
                }
            }
        </ng-template>
        <!-- Popup of the header "+N" button: the folded columns -->
        <ng-template #hidden_columns_popup>
            <div
                class="bg-base-100 border-base-300 mt-1 flex w-64 flex-col gap-2 rounded-lg border p-3 text-sm shadow-lg"
            >
                <p class="m-0 text-xs opacity-70">
                    {{ 'COMMON.HIDDEN_COLUMNS_INFO' | translate }}
                </p>
                <ul class="m-0 flex list-none flex-col gap-1 p-0">
                    @for (column of collapsed_columns(); track column.key) {
                        <li class="truncate">
                            {{ column.name || column.key }}
                        </li>
                    }
                </ul>
                <button
                    btn
                    type="button"
                    class="inverse min-h-9 text-sm"
                    (click)="toggleAllDetails()"
                >
                    {{
                        (all_open()
                            ? 'COMMON.HIDE_ALL_DETAILS'
                            : 'COMMON.SHOW_ALL_DETAILS'
                        ) | translate
                    }}
                </button>
            </div>
        </ng-template>
    `, imports: [
      ScrollingModule,
      DragDropModule,
      CustomTooltipComponent,
      IconComponent,
      NgTemplateOutlet,
      TranslatePipe
    ], changeDetection: ChangeDetectionStrategy.OnPush, styles: ["/* angular:styles/component:css;9a94d7217351c5c9;/home/runner/work/backoffice/backoffice/src/app/ui/simple-table.component.ts */\n:host {\n  display: block;\n  min-width: 100%;\n  --table-background: var(--base-100);\n  --table-tint: color-mix( in srgb, var(--base-content) 4%, transparent );\n}\n:host > [role=table]:not(.virtual-table) {\n  min-width: -moz-min-content;\n  min-width: min-content;\n}\n:host:has(.virtual-table) {\n  height: 100%;\n  min-height: 0;\n  overflow: hidden;\n}\n.virtual-table {\n  height: 100%;\n  width: 100%;\n  grid-template-rows: auto minmax(0, 1fr);\n}\n[role=cell] {\n  position: relative;\n  z-index: 0;\n}\n[role=columnheader] {\n  z-index: 10;\n  color: color-mix(in srgb, var(--base-content) 65%, transparent);\n  background-color: color-mix(in srgb, var(--base-content) 4%, var(--table-background));\n}\n[role=columnheader].active {\n  color: var(--base-content);\n}\n[header] icon {\n  opacity: 0;\n}\n[header]:hover icon,\n[header] button:focus-visible icon {\n  opacity: 0.3;\n}\n[header].active icon {\n  opacity: 1;\n  color: var(--primary);\n}\n[role=row]:hover > [role=cell],\n[role=row]:hover > [row-details] {\n  background-image: linear-gradient(var(--table-tint), var(--table-tint));\n}\n.sticky-start,\n.sticky-end {\n  position: sticky;\n}\n.sticky-start[role=cell],\n.sticky-end[role=cell] {\n  z-index: 5;\n  background-color: var(--table-background);\n}\n.sticky-start[role=columnheader],\n.sticky-end[role=columnheader] {\n  z-index: 15;\n}\n@supports not (animation-timeline: scroll()) {\n  [sticky-edge=start] {\n    border-right: 1px solid var(--base-200);\n  }\n  [sticky-edge=end] {\n    border-left: 1px solid var(--base-200);\n  }\n}\n@supports (animation-timeline: scroll()) {\n  [sticky-edge=start] {\n    animation: table-edge-start linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n  [sticky-edge=end] {\n    animation: table-edge-end linear both;\n    animation-timeline: scroll(nearest inline);\n  }\n}\n@keyframes table-edge-start {\n  from {\n    box-shadow: none;\n  }\n  1%, to {\n    box-shadow: 6px 0 8px -6px rgba(0, 0, 0, 0.3);\n  }\n}\n@keyframes table-edge-end {\n  from, 99% {\n    box-shadow: -6px 0 8px -6px rgba(0, 0, 0, 0.3);\n  }\n  to {\n    box-shadow: none;\n  }\n}\n[hidden-columns] {\n  color: var(--base-content);\n  background-color: color-mix(in srgb, var(--base-content) 8%, transparent);\n}\n[hidden-columns]:hover {\n  background-color: color-mix(in srgb, var(--base-content) 15%, transparent);\n}\n[handle] button {\n  cursor: grab;\n  opacity: 0.4;\n  transition: opacity 120ms;\n}\n[role=row]:hover [handle] button,\n[handle] button:focus-visible {\n  opacity: 1;\n}\n@media print {\n  .sticky-start,\n  .sticky-end {\n    position: static;\n  }\n}\n/*# sourceMappingURL=simple-table.component.css.map */\n"] }]
  }], () => [], { data: [{ type: Input, args: [{ isSignal: true, alias: "data", required: false }] }], columns: [{ type: Input, args: [{ isSignal: true, alias: "columns", required: false }] }], sortable: [{ type: Input, args: [{ isSignal: true, alias: "sortable", required: false }] }], can_reorder: [{ type: Input, args: [{ isSignal: true, alias: "can_reorder", required: false }] }], virtual_row_height: [{ type: Input, args: [{ isSignal: true, alias: "virtual_row_height", required: false }] }], _viewport: [{ type: ViewChild, args: [forwardRef(() => CdkVirtualScrollViewport), { isSignal: true }] }], color: [{ type: Input, args: [{ isSignal: true, alias: "color", required: false }] }], empty_message: [{ type: Input, args: [{ isSignal: true, alias: "empty_message", required: false }] }], enter_row: [{ type: Output, args: ["enter_row"] }], ondrop: [{ type: Output, args: ["ondrop"] }], sort: [{ type: Input, args: [{ isSignal: true, alias: "sort", required: false }] }, { type: Output, args: ["sortChange"] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SimpleTableComponent, { className: "SimpleTableComponent", filePath: "src/app/ui/simple-table.component.ts", lineNumber: 715 });
})();
function rowId(row) {
  return row?.id ?? row;
}

export {
  moveItemInArray,
  SimpleTableComponent
};
//# debugId=14f1b5b4-0f64-5857-8a19-2f426c62dd91
//# sourceMappingURL=chunk-3LQ4BNHM.js.map
