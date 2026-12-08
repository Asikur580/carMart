import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import "react";
import "@inertiajs/react";
import "lucide-react";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./button-2vTAXPs7.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
function PaymentHistory({ payments }) {
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Payment Ledger" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "History of all incoming and outgoing payments." })
    ] }) }),
    /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxs(Table, { children: [
      /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableHead, { children: "Date" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Reference" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Type" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Method" }),
        /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Amount" })
      ] }) }),
      /* @__PURE__ */ jsx(TableBody, { children: payments?.data && payments.data.length > 0 ? payments.data.map((payment) => /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableCell, { children: payment.payment_date }),
        /* @__PURE__ */ jsxs(TableCell, { children: [
          /* @__PURE__ */ jsxs("div", { className: "font-medium", children: [
            payment.payable_type.split("\\").pop(),
            ": #",
            payment.payable_id
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: payment.creator?.name || "System via User" })
        ] }),
        /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: payment.type === "in" ? "default" : "destructive", className: payment.type === "in" ? "bg-green-500 hover:bg-green-600" : "", children: payment.type === "in" ? "Incoming (Sale)" : "Outgoing (Payment)" }) }),
        /* @__PURE__ */ jsx(TableCell, { className: "capitalize", children: payment.payment_method.replace("_", " ") }),
        /* @__PURE__ */ jsxs(TableCell, { className: `text-right font-bold ${payment.type === "in" ? "text-green-600" : "text-destructive"}`, children: [
          payment.type === "in" ? "+" : "-",
          " Tk. ",
          Number(payment.amount).toLocaleString()
        ] })
      ] }, payment.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 5, className: "h-24 text-center text-muted-foreground", children: "No payments found in ledger." }) }) })
    ] }) }) })
  ] }) });
}
export {
  PaymentHistory as default
};
