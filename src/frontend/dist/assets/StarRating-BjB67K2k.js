import { c as createLucideIcon, j as jsxRuntimeExports, h as cn } from "./index-Ccq2Lbys.js";
import { S as Star } from "./badge-DHEQVSP-.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 18V6", key: "zqpxq5" }]
];
const BadgeDollarSign = createLucideIcon("badge-dollar-sign", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M10 18v-7", key: "wt116b" }],
  [
    "path",
    {
      d: "M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z",
      key: "1m329m"
    }
  ],
  ["path", { d: "M14 18v-7", key: "vav6t3" }],
  ["path", { d: "M18 18v-7", key: "aexdmj" }],
  ["path", { d: "M3 22h18", key: "8prr45" }],
  ["path", { d: "M6 18v-7", key: "1ivflk" }]
];
const Landmark = createLucideIcon("landmark", __iconNode);
function detectTypes(description) {
  const desc = description.toLowerCase();
  return {
    cadet: desc.includes("cadet"),
    bank: desc.includes("bank") || desc.includes("loan") || desc.includes("hsbc") || desc.includes("rbc"),
    plan: desc.includes("payment plan") || desc.includes("instalment") || desc.includes("installment")
  };
}
function FinancingBadge({ financing, className }) {
  if (!financing.available) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border text-muted-foreground text-xs font-medium",
          className
        ),
        "data-ocid": "financing.unavailable_badge",
        children: "No Financing"
      }
    );
  }
  const types = detectTypes(financing.description);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn("inline-flex flex-wrap items-center gap-1", className),
      "data-ocid": "financing.available_badges",
      children: [
        types.cadet && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "financing-pill", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeDollarSign, { size: 12 }),
          "Cadet Program"
        ] }),
        types.bank && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "financing-pill", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Landmark, { size: 12 }),
          "Bank Loans"
        ] }),
        types.plan && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "financing-pill", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 12 }),
          "Payment Plans"
        ] }),
        !types.cadet && !types.bank && !types.plan && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "financing-pill", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeDollarSign, { size: 12 }),
          "Financing Available"
        ] })
      ]
    }
  );
}
const PROGRAM_LABELS = {
  PPL: "Private Pilot",
  CPL: "Commercial Pilot",
  ATPL: "Airline Transport",
  IR: "Instrument Rating",
  ME: "Multi-Engine",
  CFI: "Flight Instructor",
  Helicopter: "Helicopter",
  Ultralight: "Ultralight"
};
const PROGRAM_COLORS = {
  PPL: "bg-primary/10 text-primary border-primary/20",
  CPL: "bg-secondary/20 text-secondary-foreground border-secondary/30",
  ATPL: "bg-accent/10 text-accent border-accent/20",
  IR: "bg-muted text-muted-foreground border-border",
  ME: "bg-muted text-muted-foreground border-border",
  CFI: "bg-success/10 text-success border-success/20",
  Helicopter: "bg-muted text-muted-foreground border-border",
  Ultralight: "bg-muted text-muted-foreground border-border"
};
function ProgramTypeBadge({ type, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border",
        PROGRAM_COLORS[type],
        className
      ),
      children: PROGRAM_LABELS[type]
    }
  );
}
const sizeMap = { sm: 12, md: 16, lg: 20 };
function StarRating({
  rating,
  max = 5,
  size = "md",
  showLabel = false,
  className
}) {
  const px = sizeMap[size];
  const stars = Array.from({ length: max }, (_, i) => i);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: cn("inline-flex items-center gap-0.5", className),
      "aria-label": `Rating: ${rating} out of ${max}`,
      children: [
        stars.map((i) => {
          const filled = i < rating;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              width: px,
              height: px,
              className: cn(
                filled ? "fill-accent text-accent" : "fill-muted text-muted-foreground/30",
                "transition-colors"
              )
            },
            `star-pos-${i + 1}`
          );
        }),
        showLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: cn(
              "ml-1 font-semibold tabular-nums",
              size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm",
              "text-accent"
            ),
            children: [
              rating,
              "/",
              max
            ]
          }
        )
      ]
    }
  );
}
export {
  BadgeDollarSign as B,
  CreditCard as C,
  FinancingBadge as F,
  Landmark as L,
  ProgramTypeBadge as P,
  StarRating as S
};
