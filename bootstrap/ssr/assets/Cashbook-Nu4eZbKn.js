import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Cu2A6tA2.js";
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
function Cashbook({ ledger, currentBalance }) {
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Cashbook" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Running balance and cash ledger." })
      ] }),
      /* @__PURE__ */ jsx(Card, { className: "bg-primary/5 border-primary/20", children: /* @__PURE__ */ jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Current Balance" }),
        /* @__PURE__ */ jsxs("span", { className: `text-2xl font-bold ${(currentBalance ?? 0) >= 0 ? "text-green-600" : "text-destructive"}`, children: [
          "Tk. ",
          Number(currentBalance || 0).toLocaleString()
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Cash Flow Ledger" }) }),
      /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxs(Table, { children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableHead, { children: "Date" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Transaction" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Type" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Cash In" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Cash Out" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right font-bold border-l", children: "Balance" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: ledger && ledger.length > 0 ? ledger.map((row, i) => /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableCell, { className: "whitespace-nowrap", children: row.date }),
          /* @__PURE__ */ jsxs(TableCell, { children: [
            /* @__PURE__ */ jsx("div", { className: "font-medium", children: row.transaction_type }),
            /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
              row.source_or_method || "-",
              " ",
              row.description ? `(${row.description})` : ""
            ] })
          ] }),
          /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: "outline", className: row.type === "in" ? "text-green-600 border-green-600" : "text-destructive border-destructive", children: row.type === "in" ? "IN" : "OUT" }) }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-right text-green-600 font-medium", children: row.type === "in" ? `+ ${Number(row.amount).toLocaleString()}` : "-" }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-right text-destructive font-medium", children: row.type === "out" ? `- ${Number(row.amount).toLocaleString()}` : "-" }),
          /* @__PURE__ */ jsxs(TableCell, { className: "text-right font-bold border-l bg-muted/20", children: [
            "Tk. ",
            Number(row.balance).toLocaleString()
          ] })
        ] }, i)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 6, className: "h-24 text-center text-muted-foreground", children: "No transactions recorded yet." }) }) })
      ] }) })
    ] })
  ] }) });
}
export {
  Cashbook as default
};
