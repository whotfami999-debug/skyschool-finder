import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, a as Primitive, u as useControllableState, b as useComposedRefs$1, d as composeEventHandlers, e as usePrevious, f as useSize, g as createContextScope, C as Check, h as cn, X, i as useCurrency, k as CURRENCIES, P as Plane, l as CurrencySelector, B as Button, m as LoadingSpinner, S as Separator, G as Globe, n as ChevronUp, o as ChevronDown, L as Link } from "./index-Ccq2Lbys.js";
import { u as useSchools, S as Search, E as EmptyState, A as ALL_COUNTRIES, a as ALL_PROGRAM_TYPES } from "./useSchools-Ddcr5p0j.js";
import { P as ProgramTypeBadge, S as StarRating, F as FinancingBadge } from "./StarRating-BjB67K2k.js";
import { B as Badge, S as Star } from "./badge-DHEQVSP-.js";
import { M as MotionConfigContext, i as isHTMLElement, u as useConstant, P as PresenceContext, b as usePresence, c as useIsomorphicLayoutEffect, L as LayoutGroupContext, m as motion, C as Card, a as CardContent } from "./proxy-DYLHHmGX.js";
import { P as Presence, R as Root, T as Trigger, C as Content, a as Close, b as Title, c as Portal, O as Overlay, I as Input, L as Label } from "./index-D3neWEjU.js";
import { F as Funnel, D as DollarSign } from "./funnel-ioxay9wL.js";
import "./useQuery-CruS7dgp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup === "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup === "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return reactExports.useCallback(composeRefs(...refs), refs);
}
class PopChildMeasure extends reactExports.Component {
  getSnapshotBeforeUpdate(prevProps) {
    const element = this.props.childRef.current;
    if (isHTMLElement(element) && prevProps.isPresent && !this.props.isPresent && this.props.pop !== false) {
      const parent = element.offsetParent;
      const parentWidth = isHTMLElement(parent) ? parent.offsetWidth || 0 : 0;
      const parentHeight = isHTMLElement(parent) ? parent.offsetHeight || 0 : 0;
      const computedStyle = getComputedStyle(element);
      const size = this.props.sizeRef.current;
      size.height = parseFloat(computedStyle.height);
      size.width = parseFloat(computedStyle.width);
      size.top = element.offsetTop;
      size.left = element.offsetLeft;
      size.right = parentWidth - size.width - size.left;
      size.bottom = parentHeight - size.height - size.top;
    }
    return null;
  }
  /**
   * Required with getSnapshotBeforeUpdate to stop React complaining.
   */
  componentDidUpdate() {
  }
  render() {
    return this.props.children;
  }
}
function PopChild({ children, isPresent, anchorX, anchorY, root, pop }) {
  var _a;
  const id = reactExports.useId();
  const ref = reactExports.useRef(null);
  const size = reactExports.useRef({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0
  });
  const { nonce } = reactExports.useContext(MotionConfigContext);
  const childRef = ((_a = children.props) == null ? void 0 : _a.ref) ?? (children == null ? void 0 : children.ref);
  const composedRef = useComposedRefs(ref, childRef);
  reactExports.useInsertionEffect(() => {
    const { width, height, top, left, right, bottom } = size.current;
    if (isPresent || pop === false || !ref.current || !width || !height)
      return;
    const x = anchorX === "left" ? `left: ${left}` : `right: ${right}`;
    const y = anchorY === "bottom" ? `bottom: ${bottom}` : `top: ${top}`;
    ref.current.dataset.motionPopId = id;
    const style = document.createElement("style");
    if (nonce)
      style.nonce = nonce;
    const parent = root ?? document.head;
    parent.appendChild(style);
    if (style.sheet) {
      style.sheet.insertRule(`
          [data-motion-pop-id="${id}"] {
            position: absolute !important;
            width: ${width}px !important;
            height: ${height}px !important;
            ${x}px !important;
            ${y}px !important;
          }
        `);
    }
    return () => {
      var _a2;
      (_a2 = ref.current) == null ? void 0 : _a2.removeAttribute("data-motion-pop-id");
      if (parent.contains(style)) {
        parent.removeChild(style);
      }
    };
  }, [isPresent]);
  return jsxRuntimeExports.jsx(PopChildMeasure, { isPresent, childRef: ref, sizeRef: size, pop, children: pop === false ? children : reactExports.cloneElement(children, { ref: composedRef }) });
}
const PresenceChild = ({ children, initial, isPresent, onExitComplete, custom, presenceAffectsLayout, mode, anchorX, anchorY, root }) => {
  const presenceChildren = useConstant(newChildrenMap);
  const id = reactExports.useId();
  let isReusedContext = true;
  let context = reactExports.useMemo(() => {
    isReusedContext = false;
    return {
      id,
      initial,
      isPresent,
      custom,
      onExitComplete: (childId) => {
        presenceChildren.set(childId, true);
        for (const isComplete of presenceChildren.values()) {
          if (!isComplete)
            return;
        }
        onExitComplete && onExitComplete();
      },
      register: (childId) => {
        presenceChildren.set(childId, false);
        return () => presenceChildren.delete(childId);
      }
    };
  }, [isPresent, presenceChildren, onExitComplete]);
  if (presenceAffectsLayout && isReusedContext) {
    context = { ...context };
  }
  reactExports.useMemo(() => {
    presenceChildren.forEach((_, key) => presenceChildren.set(key, false));
  }, [isPresent]);
  reactExports.useEffect(() => {
    !isPresent && !presenceChildren.size && onExitComplete && onExitComplete();
  }, [isPresent]);
  children = jsxRuntimeExports.jsx(PopChild, { pop: mode === "popLayout", isPresent, anchorX, anchorY, root, children });
  return jsxRuntimeExports.jsx(PresenceContext.Provider, { value: context, children });
};
function newChildrenMap() {
  return /* @__PURE__ */ new Map();
}
const getChildKey = (child) => child.key || "";
function onlyElements(children) {
  const filtered = [];
  reactExports.Children.forEach(children, (child) => {
    if (reactExports.isValidElement(child))
      filtered.push(child);
  });
  return filtered;
}
const AnimatePresence = ({ children, custom, initial = true, onExitComplete, presenceAffectsLayout = true, mode = "sync", propagate = false, anchorX = "left", anchorY = "top", root }) => {
  const [isParentPresent, safeToRemove] = usePresence(propagate);
  const presentChildren = reactExports.useMemo(() => onlyElements(children), [children]);
  const presentKeys = propagate && !isParentPresent ? [] : presentChildren.map(getChildKey);
  const isInitialRender = reactExports.useRef(true);
  const pendingPresentChildren = reactExports.useRef(presentChildren);
  const exitComplete = useConstant(() => /* @__PURE__ */ new Map());
  const exitingComponents = reactExports.useRef(/* @__PURE__ */ new Set());
  const [diffedChildren, setDiffedChildren] = reactExports.useState(presentChildren);
  const [renderedChildren, setRenderedChildren] = reactExports.useState(presentChildren);
  useIsomorphicLayoutEffect(() => {
    isInitialRender.current = false;
    pendingPresentChildren.current = presentChildren;
    for (let i = 0; i < renderedChildren.length; i++) {
      const key = getChildKey(renderedChildren[i]);
      if (!presentKeys.includes(key)) {
        if (exitComplete.get(key) !== true) {
          exitComplete.set(key, false);
        }
      } else {
        exitComplete.delete(key);
        exitingComponents.current.delete(key);
      }
    }
  }, [renderedChildren, presentKeys.length, presentKeys.join("-")]);
  const exitingChildren = [];
  if (presentChildren !== diffedChildren) {
    let nextChildren = [...presentChildren];
    for (let i = 0; i < renderedChildren.length; i++) {
      const child = renderedChildren[i];
      const key = getChildKey(child);
      if (!presentKeys.includes(key)) {
        nextChildren.splice(i, 0, child);
        exitingChildren.push(child);
      }
    }
    if (mode === "wait" && exitingChildren.length) {
      nextChildren = exitingChildren;
    }
    setRenderedChildren(onlyElements(nextChildren));
    setDiffedChildren(presentChildren);
    return null;
  }
  const { forceRender } = reactExports.useContext(LayoutGroupContext);
  return jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: renderedChildren.map((child) => {
    const key = getChildKey(child);
    const isPresent = propagate && !isParentPresent ? false : presentChildren === renderedChildren || presentKeys.includes(key);
    const onExit = () => {
      if (exitingComponents.current.has(key)) {
        return;
      }
      if (exitComplete.has(key)) {
        exitingComponents.current.add(key);
        exitComplete.set(key, true);
      } else {
        return;
      }
      let isEveryExitComplete = true;
      exitComplete.forEach((isExitComplete) => {
        if (!isExitComplete)
          isEveryExitComplete = false;
      });
      if (isEveryExitComplete) {
        forceRender == null ? void 0 : forceRender();
        setRenderedChildren(pendingPresentChildren.current);
        propagate && (safeToRemove == null ? void 0 : safeToRemove());
        onExitComplete && onExitComplete();
      }
    };
    return jsxRuntimeExports.jsx(PresenceChild, { isPresent, initial: !isInitialRender.current || initial ? void 0 : false, custom, presenceAffectsLayout, mode, root, onExitComplete: isPresent ? void 0 : onExit, anchorX, anchorY, children: child }, key);
  }) });
};
var CHECKBOX_NAME = "Checkbox";
var [createCheckboxContext] = createContextScope(CHECKBOX_NAME);
var [CheckboxProviderImpl, useCheckboxContext] = createCheckboxContext(CHECKBOX_NAME);
function CheckboxProvider(props) {
  const {
    __scopeCheckbox,
    checked: checkedProp,
    children,
    defaultChecked,
    disabled,
    form,
    name,
    onCheckedChange,
    required,
    value = "on",
    // @ts-expect-error
    internal_do_not_use_render
  } = props;
  const [checked, setChecked] = useControllableState({
    prop: checkedProp,
    defaultProp: defaultChecked ?? false,
    onChange: onCheckedChange,
    caller: CHECKBOX_NAME
  });
  const [control, setControl] = reactExports.useState(null);
  const [bubbleInput, setBubbleInput] = reactExports.useState(null);
  const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
  const isFormControl = control ? !!form || !!control.closest("form") : (
    // We set this to true by default so that events bubble to forms without JS (SSR)
    true
  );
  const context = {
    checked,
    disabled,
    setChecked,
    control,
    setControl,
    name,
    form,
    value,
    hasConsumerStoppedPropagationRef,
    required,
    defaultChecked: isIndeterminate(defaultChecked) ? false : defaultChecked,
    isFormControl,
    bubbleInput,
    setBubbleInput
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    CheckboxProviderImpl,
    {
      scope: __scopeCheckbox,
      ...context,
      children: isFunction(internal_do_not_use_render) ? internal_do_not_use_render(context) : children
    }
  );
}
var TRIGGER_NAME = "CheckboxTrigger";
var CheckboxTrigger = reactExports.forwardRef(
  ({ __scopeCheckbox, onKeyDown, onClick, ...checkboxProps }, forwardedRef) => {
    const {
      control,
      value,
      disabled,
      checked,
      required,
      setControl,
      setChecked,
      hasConsumerStoppedPropagationRef,
      isFormControl,
      bubbleInput
    } = useCheckboxContext(TRIGGER_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs$1(forwardedRef, setControl);
    const initialCheckedStateRef = reactExports.useRef(checked);
    reactExports.useEffect(() => {
      const form = control == null ? void 0 : control.form;
      if (form) {
        const reset = () => setChecked(initialCheckedStateRef.current);
        form.addEventListener("reset", reset);
        return () => form.removeEventListener("reset", reset);
      }
    }, [control, setChecked]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.button,
      {
        type: "button",
        role: "checkbox",
        "aria-checked": isIndeterminate(checked) ? "mixed" : checked,
        "aria-required": required,
        "data-state": getState(checked),
        "data-disabled": disabled ? "" : void 0,
        disabled,
        value,
        ...checkboxProps,
        ref: composedRefs,
        onKeyDown: composeEventHandlers(onKeyDown, (event) => {
          if (event.key === "Enter") event.preventDefault();
        }),
        onClick: composeEventHandlers(onClick, (event) => {
          setChecked((prevChecked) => isIndeterminate(prevChecked) ? true : !prevChecked);
          if (bubbleInput && isFormControl) {
            hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
            if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
          }
        })
      }
    );
  }
);
CheckboxTrigger.displayName = TRIGGER_NAME;
var Checkbox$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeCheckbox,
      name,
      checked,
      defaultChecked,
      required,
      disabled,
      value,
      onCheckedChange,
      form,
      ...checkboxProps
    } = props;
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      CheckboxProvider,
      {
        __scopeCheckbox,
        checked,
        defaultChecked,
        disabled,
        required,
        onCheckedChange,
        name,
        form,
        value,
        internal_do_not_use_render: ({ isFormControl }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxTrigger,
            {
              ...checkboxProps,
              ref: forwardedRef,
              __scopeCheckbox
            }
          ),
          isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
            CheckboxBubbleInput,
            {
              __scopeCheckbox
            }
          )
        ] })
      }
    );
  }
);
Checkbox$1.displayName = CHECKBOX_NAME;
var INDICATOR_NAME = "CheckboxIndicator";
var CheckboxIndicator = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeCheckbox, forceMount, ...indicatorProps } = props;
    const context = useCheckboxContext(INDICATOR_NAME, __scopeCheckbox);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Presence,
      {
        present: forceMount || isIndeterminate(context.checked) || context.checked === true,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Primitive.span,
          {
            "data-state": getState(context.checked),
            "data-disabled": context.disabled ? "" : void 0,
            ...indicatorProps,
            ref: forwardedRef,
            style: { pointerEvents: "none", ...props.style }
          }
        )
      }
    );
  }
);
CheckboxIndicator.displayName = INDICATOR_NAME;
var BUBBLE_INPUT_NAME = "CheckboxBubbleInput";
var CheckboxBubbleInput = reactExports.forwardRef(
  ({ __scopeCheckbox, ...props }, forwardedRef) => {
    const {
      control,
      hasConsumerStoppedPropagationRef,
      checked,
      defaultChecked,
      required,
      disabled,
      name,
      value,
      form,
      bubbleInput,
      setBubbleInput
    } = useCheckboxContext(BUBBLE_INPUT_NAME, __scopeCheckbox);
    const composedRefs = useComposedRefs$1(forwardedRef, setBubbleInput);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = bubbleInput;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      const bubbles = !hasConsumerStoppedPropagationRef.current;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        input.indeterminate = isIndeterminate(checked);
        setChecked.call(input, isIndeterminate(checked) ? false : checked);
        input.dispatchEvent(event);
      }
    }, [bubbleInput, prevChecked, checked, hasConsumerStoppedPropagationRef]);
    const defaultCheckedRef = reactExports.useRef(isIndeterminate(checked) ? false : checked);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.input,
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: defaultChecked ?? defaultCheckedRef.current,
        required,
        disabled,
        name,
        value,
        form,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0,
          // We transform because the input is absolutely positioned but we have
          // rendered it **after** the button. This pulls it back to sit on top
          // of the button.
          transform: "translateX(-100%)"
        }
      }
    );
  }
);
CheckboxBubbleInput.displayName = BUBBLE_INPUT_NAME;
function isFunction(value) {
  return typeof value === "function";
}
function isIndeterminate(checked) {
  return checked === "indeterminate";
}
function getState(checked) {
  return isIndeterminate(checked) ? "indeterminate" : checked ? "checked" : "unchecked";
}
function Checkbox({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Checkbox$1,
    {
      "data-slot": "checkbox",
      className: cn(
        "peer border-input dark:bg-input/30 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary data-[state=checked]:border-primary focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive size-4 shrink-0 rounded-[4px] border shadow-xs transition-shadow outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CheckboxIndicator,
        {
          "data-slot": "checkbox-indicator",
          className: "flex items-center justify-center text-current transition-none",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "size-3.5" })
        }
      )
    }
  );
}
function Sheet({ ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "sheet", ...props });
}
function SheetTrigger({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Trigger, { "data-slot": "sheet-trigger", ...props });
}
function SheetPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "sheet-portal", ...props });
}
function SheetOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "sheet-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function SheetContent({
  className,
  children,
  side = "right",
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetPortal, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SheetOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "sheet-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-50 flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" && "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" && "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" && "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" && "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        ),
        ...props,
        children: [
          children,
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Close, { className: "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "size-4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
}
function SheetHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "sheet-header",
      className: cn("flex flex-col gap-1.5 p-4", className),
      ...props
    }
  );
}
function SheetTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "sheet-title",
      className: cn("text-foreground font-semibold", className),
      ...props
    }
  );
}
function getSearch() {
  return typeof window !== "undefined" ? window.location.search : "";
}
function subscribeToPopState(cb) {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}
function parseNum(val) {
  if (!val) return void 0;
  const n = Number(val);
  return Number.isNaN(n) ? void 0 : n;
}
function parseBool(val) {
  if (val === null) return void 0;
  return val === "true";
}
function parseList(val) {
  if (!val) return void 0;
  const arr = val.split(",").filter(Boolean);
  return arr.length > 0 ? arr : void 0;
}
function useFilters() {
  var _a, _b;
  const searchString = reactExports.useSyncExternalStore(
    subscribeToPopState,
    getSearch,
    () => ""
  );
  const searchParams = new URLSearchParams(searchString);
  const filters = {
    countries: parseList(searchParams.get("countries")),
    programTypes: parseList(searchParams.get("programTypes")),
    minCostUsd: parseNum(searchParams.get("minCost")),
    maxCostUsd: parseNum(searchParams.get("maxCost")),
    minEfficiencyRating: parseNum(searchParams.get("minRating")),
    financingAvailable: parseBool(searchParams.get("financing")),
    nameSearch: searchParams.get("q") ?? void 0
  };
  const updateSearch = reactExports.useCallback(
    (updater) => {
      const current = new URLSearchParams(window.location.search);
      const next = updater(current);
      const newSearch = next.toString();
      const newUrl = `${window.location.pathname}${newSearch ? `?${newSearch}` : ""}`;
      window.history.pushState(null, "", newUrl);
      window.dispatchEvent(new PopStateEvent("popstate"));
    },
    []
  );
  const setFilter = reactExports.useCallback(
    (key, value) => {
      updateSearch((prev) => {
        const next = new URLSearchParams(prev);
        const paramMap = {
          countries: "countries",
          programTypes: "programTypes",
          minCostUsd: "minCost",
          maxCostUsd: "maxCost",
          minEfficiencyRating: "minRating",
          financingAvailable: "financing",
          nameSearch: "q"
        };
        const param = paramMap[key];
        if (value === void 0 || value === null || value === "") {
          next.delete(param);
        } else if (Array.isArray(value)) {
          if (value.length === 0) next.delete(param);
          else next.set(param, value.join(","));
        } else {
          next.set(param, String(value));
        }
        next.delete("page");
        return next;
      });
    },
    [updateSearch]
  );
  const clearFilters = reactExports.useCallback(() => {
    window.history.pushState(null, "", window.location.pathname);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, []);
  const page = parseNum(searchParams.get("page")) ?? 1;
  const setPage = reactExports.useCallback(
    (p) => {
      updateSearch((prev) => {
        const next = new URLSearchParams(prev);
        next.set("page", String(p));
        return next;
      });
    },
    [updateSearch]
  );
  const activeFilterCount = [
    (_a = filters.countries) == null ? void 0 : _a.length,
    (_b = filters.programTypes) == null ? void 0 : _b.length,
    filters.minCostUsd,
    filters.maxCostUsd,
    filters.minEfficiencyRating,
    filters.financingAvailable
  ].filter((v) => v !== void 0 && v !== null && v !== false).length;
  return { filters, setFilter, clearFilters, page, setPage, activeFilterCount };
}
const PAGE_SIZE = 9;
function cheapestProgram(school) {
  return school.programs.reduce(
    (min, p) => p.costUsd < min.costUsd ? p : min
  );
}
function SchoolCard({ school, index, format, currencyInfo }) {
  const cheapest = cheapestProgram(school);
  const isTopRated = school.efficiencyRating === 5;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.06, duration: 0.35 },
      "data-ocid": `schools.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/schools/$id",
          params: { id: String(school.id) },
          className: "block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl",
          "data-ocid": `schools.card_link.${index + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated hover:shadow-lg transition-smooth h-full group cursor-pointer relative overflow-hidden", children: [
            isTopRated && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 left-0 right-0 h-0.5",
                style: { background: "oklch(var(--accent))" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-5 flex flex-col gap-3 h-full", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm leading-snug group-hover:text-primary transition-colors line-clamp-2", children: school.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 11 }),
                    school.country,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
                    "Est. ",
                    school.foundedYear
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rating-badge shrink-0 text-xs",
                    "aria-label": `Efficiency: ${school.efficiencyRating} out of 5`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 11, fill: "currentColor" }),
                      school.efficiencyRating,
                      "/5"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  StarRating,
                  {
                    rating: school.efficiencyRating,
                    size: "sm",
                    showLabel: false
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-accent", children: [
                  school.efficiencyRating === 5 ? "Exceptional" : school.efficiencyRating === 4 ? "Very Good" : school.efficiencyRating === 3 ? "Good" : school.efficiencyRating === 2 ? "Fair" : "Basic",
                  " ",
                  "Efficiency"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
                school.programs.slice(0, 3).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProgramTypeBadge, { type: p.programType }, p.programType)),
                school.programs.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground self-center", children: [
                  "+",
                  school.programs.length - 3,
                  " more"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(FinancingBadge, { financing: school.financing }) }),
              school.reviewHighlights[0] && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1 italic", children: [
                '"',
                school.reviewHighlights[0],
                '"'
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between pt-3 border-t border-border mt-auto", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs py-0 w-fit", children: school.certification }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { size: 10 }),
                    school.fleetSize,
                    " aircraft"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    cheapest.programType,
                    " from"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-base text-foreground", children: format(cheapest.costUsd) }),
                  currencyInfo.code !== "USD" && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "≈ $",
                    cheapest.costUsd.toLocaleString(),
                    " USD"
                  ] })
                ] })
              ] })
            ] })
          ] })
        }
      )
    }
  );
}
function FilterPanel({
  filters,
  setFilter,
  clearFilters,
  activeFilterCount,
  currencyInfo,
  localMinCost,
  localMaxCost,
  onMinCostChange,
  onMaxCostChange,
  onMinCostBlur,
  onMaxCostBlur
}) {
  const [costOpen, setCostOpen] = reactExports.useState(true);
  const [ratingOpen, setRatingOpen] = reactExports.useState(true);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "space-y-5", "data-ocid": "schools.filter_panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-semibold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { size: 15 }),
        "Filters",
        activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs px-1.5 py-0", children: activeFilterCount })
      ] }),
      activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: clearFilters,
          className: "text-xs text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1",
          "data-ocid": "schools.filter.clear_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 }),
            " Clear all"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "schools.filter.countries", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground mb-3 flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Globe, { size: 13, className: "text-muted-foreground" }),
        "Country"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 max-h-52 overflow-y-auto pr-1", children: ALL_COUNTRIES.map((country) => {
        var _a;
        const checked = ((_a = filters.countries) == null ? void 0 : _a.includes(country)) ?? false;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              id: `country-${country}`,
              checked,
              onCheckedChange: (v) => {
                const current = filters.countries ?? [];
                setFilter(
                  "countries",
                  v ? [...current, country] : current.filter((c) => c !== country)
                );
              },
              "data-ocid": `schools.filter.country.${country.toLowerCase().replace(/\s+/g, "_")}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Label,
            {
              htmlFor: `country-${country}`,
              className: "text-sm text-foreground cursor-pointer",
              children: country
            }
          )
        ] }, country);
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "schools.filter.program_types", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-3", children: "Program Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: ALL_PROGRAM_TYPES.map((pt) => {
        var _a;
        const selected = ((_a = filters.programTypes) == null ? void 0 : _a.includes(pt)) ?? false;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => {
              const current = filters.programTypes ?? [];
              setFilter(
                "programTypes",
                selected ? current.filter((p) => p !== pt) : [...current, pt]
              );
            },
            className: "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
            "data-ocid": `schools.filter.program.${pt.toLowerCase()}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProgramTypeBadge,
              {
                type: pt,
                className: selected ? "ring-2 ring-primary ring-offset-1 cursor-pointer" : "cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
              }
            )
          },
          pt
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "schools.filter.cost", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "flex items-center justify-between w-full text-sm font-semibold text-foreground mb-3",
          onClick: () => setCostOpen((v) => !v),
          "aria-expanded": costOpen,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { size: 13, className: "text-muted-foreground" }),
              "Cost Range (",
              currencyInfo.code,
              ")"
            ] }),
            costOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 })
          ]
        }
      ),
      costOpen && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-medium pointer-events-none", children: currencyInfo.symbol }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                placeholder: "Min",
                value: localMinCost,
                onChange: (e) => onMinCostChange(e.target.value),
                onBlur: onMinCostBlur,
                className: "h-8 text-sm pl-6",
                "data-ocid": "schools.filter.min_cost_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs shrink-0", children: "–" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-medium pointer-events-none", children: currencyInfo.symbol }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                type: "number",
                placeholder: "Max",
                value: localMaxCost,
                onChange: (e) => onMaxCostChange(e.target.value),
                onBlur: onMaxCostBlur,
                className: "h-8 text-sm pl-6",
                "data-ocid": "schools.filter.max_cost_input"
              }
            )
          ] })
        ] }),
        currencyInfo.code !== "USD" && (localMinCost || localMaxCost) && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Converted from ",
          currencyInfo.code,
          " to USD for filtering"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "schools.filter.rating", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "flex items-center justify-between w-full text-sm font-semibold text-foreground mb-3",
          onClick: () => setRatingOpen((v) => !v),
          "aria-expanded": ratingOpen,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 13, className: "text-accent" }),
              "Min Efficiency Rating"
            ] }),
            ratingOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 })
          ]
        }
      ),
      ratingOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1", children: [5, 4, 3, 2, 1].map((r) => {
        const selected = (filters.minEfficiencyRating ?? 0) === r;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setFilter("minEfficiencyRating", selected ? void 0 : r),
            className: `flex items-center gap-2 w-full rounded-lg px-2.5 py-2 transition-smooth text-left ${selected ? "bg-accent/10 ring-1 ring-accent/30" : "hover:bg-muted"}`,
            "data-ocid": `schools.filter.min_rating.${r}`,
            "aria-pressed": selected,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StarRating, { rating: r, size: "sm" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground flex-1", children: "& above" }),
              selected && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs py-0 px-1.5", children: "✓" })
            ]
          },
          r
        );
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "schools.filter.financing", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex items-center gap-2.5 p-3 rounded-lg transition-colors ${filters.financingAvailable ? "bg-accent/5 ring-1 ring-accent/20" : "hover:bg-muted"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Checkbox,
            {
              id: "financing-filter",
              checked: filters.financingAvailable ?? false,
              onCheckedChange: (v) => setFilter("financingAvailable", v ? true : void 0),
              "data-ocid": "schools.filter.financing_checkbox"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Label,
            {
              htmlFor: "financing-filter",
              className: "text-sm text-foreground cursor-pointer flex items-center gap-1.5 select-none",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { size: 13, className: "text-success" }),
                "Financing Available Only"
              ]
            }
          )
        ]
      }
    ) })
  ] });
}
function SchoolsPage() {
  var _a;
  const { filters, setFilter, clearFilters, page, setPage, activeFilterCount } = useFilters();
  const { currency, setCurrency, format, currencyInfo } = useCurrency();
  const { data, isLoading } = useSchools(filters, page, PAGE_SIZE);
  const [localMinCost, setLocalMinCost] = reactExports.useState("");
  const [localMaxCost, setLocalMaxCost] = reactExports.useState("");
  const rate = ((_a = CURRENCIES.find((c) => c.code === currency)) == null ? void 0 : _a.rate) ?? 1;
  function toUsd(displayAmount) {
    const n = Number.parseFloat(displayAmount);
    if (Number.isNaN(n) || displayAmount === "") return void 0;
    return Math.round(n / rate);
  }
  function handleMinCostBlur() {
    setFilter("minCostUsd", toUsd(localMinCost));
  }
  function handleMaxCostBlur() {
    setFilter("maxCostUsd", toUsd(localMaxCost));
  }
  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", "data-ocid": "schools.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plane, { size: 22, className: "text-primary" }),
            "Browse Flight Schools"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: data && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.p,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              className: "text-sm text-muted-foreground mt-0.5",
              children: [
                data.total === 0 ? "No schools match your filters" : `${data.total} ${data.total === 1 ? "school" : "schools"} found`,
                activeFilterCount > 0 && ` · ${activeFilterCount} filter${activeFilterCount > 1 ? "s" : ""} active`
              ]
            },
            data.total
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:inline", children: "Currency:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CurrencySelector,
              {
                value: currency,
                onChange: (c) => {
                  setLocalMinCost("");
                  setLocalMaxCost("");
                  setFilter("minCostUsd", void 0);
                  setFilter("maxCostUsd", void 0);
                  setCurrency(c);
                }
              }
            )
          ] }),
          activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: clearFilters,
              className: "gap-1.5 text-muted-foreground hover:text-destructive h-8",
              "data-ocid": "schools.header.clear_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 }),
                "Clear filters",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "text-xs px-1.5 py-0 ml-0.5",
                    children: activeFilterCount
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "lg:hidden gap-2 h-8",
                "data-ocid": "schools.mobile_filter_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { size: 15 }),
                  "Filters",
                  activeFilterCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "secondary",
                      className: "h-4 w-4 p-0 flex items-center justify-center text-xs",
                      children: activeFilterCount
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              SheetContent,
              {
                side: "left",
                className: "overflow-y-auto w-80",
                "data-ocid": "schools.filter_sheet",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTitle, { children: "Filter Schools" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    FilterPanel,
                    {
                      filters,
                      setFilter,
                      clearFilters,
                      activeFilterCount,
                      currencyInfo,
                      localMinCost,
                      localMaxCost,
                      onMinCostChange: setLocalMinCost,
                      onMaxCostChange: setLocalMaxCost,
                      onMinCostBlur: handleMinCostBlur,
                      onMaxCostBlur: handleMaxCostBlur
                    }
                  )
                ]
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-4 max-w-lg", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 15,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search by school name or country…",
            value: filters.nameSearch ?? "",
            onChange: (e) => setFilter("nameSearch", e.target.value || void 0),
            className: "pl-9 h-9",
            "data-ocid": "schools.search_input"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden lg:block w-72 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-24 bg-card border border-border rounded-xl p-5 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        FilterPanel,
        {
          filters,
          setFilter,
          clearFilters,
          activeFilterCount,
          currencyInfo,
          localMinCost,
          localMaxCost,
          onMinCostChange: setLocalMinCost,
          onMaxCostChange: setLocalMaxCost,
          onMinCostBlur: handleMinCostBlur,
          onMaxCostBlur: handleMaxCostBlur
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-24 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground animate-pulse", children: "Finding the best schools for you…" })
      ] }) : !(data == null ? void 0 : data.schools.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyState,
        {
          icon: "search",
          title: "No schools match your filters",
          description: "Try adjusting or clearing some filters to see more results.",
          action: { label: "Clear all filters", onClick: clearFilters }
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: data.schools.map((school, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          SchoolCard,
          {
            school,
            index: i,
            format,
            currencyInfo
          },
          school.id
        )) }) }),
        totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-center gap-3 mt-10",
            "data-ocid": "schools.pagination",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => setPage(page - 1),
                  disabled: page <= 1,
                  "data-ocid": "schools.pagination_prev",
                  children: "← Previous"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground tabular-nums px-2", children: [
                "Page ",
                page,
                " of ",
                totalPages
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => setPage(page + 1),
                  disabled: page >= totalPages,
                  "data-ocid": "schools.pagination_next",
                  children: "Next →"
                }
              )
            ]
          }
        )
      ] }) })
    ] }) })
  ] });
}
export {
  SchoolsPage as default
};
