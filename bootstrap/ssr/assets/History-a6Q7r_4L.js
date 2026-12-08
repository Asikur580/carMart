import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { router } from "@inertiajs/react";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { I as Input } from "./button-2vTAXPs7.js";
import { History, Search, Settings2, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { useState, useEffect } from "react";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { format } from "date-fns";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-select";
function StockHistory({ transactions, filters }) {
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [typeFilter, setTypeFilter] = useState(filters.type || "all");
  useEffect(() => {
    const id = setTimeout(() => {
      if (searchTerm !== (filters.search || "") || typeFilter !== (filters.type || "all")) {
        router.get(
          "/inventory/history",
          {
            search: searchTerm,
            type: typeFilter === "all" ? "" : typeFilter,
            per_page: filters.per_page
          },
          { preserveState: true, replace: true }
        );
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchTerm, typeFilter]);
  const getTypeBadge = (type) => {
    switch (type) {
      case "in":
        return /* @__PURE__ */ jsxs(Badge, { className: "bg-green-500 hover:bg-green-600", children: [
          /* @__PURE__ */ jsx(ArrowUpRight, { className: "h-3 w-3 mr-1" }),
          " Stock In"
        ] });
      case "out":
        return /* @__PURE__ */ jsxs(Badge, { variant: "destructive", children: [
          /* @__PURE__ */ jsx(ArrowDownLeft, { className: "h-3 w-3 mr-1" }),
          " Stock Out"
        ] });
      case "adjustment":
        return /* @__PURE__ */ jsxs(Badge, { variant: "outline", className: "border-blue-500 text-blue-500", children: [
          /* @__PURE__ */ jsx(Settings2, { className: "h-3 w-3 mr-1" }),
          " Adjustment"
        ] });
      case "return":
        return /* @__PURE__ */ jsx(Badge, { className: "bg-orange-500 hover:bg-orange-600", children: "Return" });
      default:
        return /* @__PURE__ */ jsx(Badge, { children: type });
    }
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("h1", { className: "text-2xl md:text-3xl font-bold flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(History, { className: "h-8 w-8 text-primary" }),
        " Stock History"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Complete ledger of all inventory movements" })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx(CardTitle, { children: "Transaction Ledger" }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-64", children: [
            /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Search product...",
                className: "pl-10",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(Select, { value: typeFilter, onValueChange: setTypeFilter, children: [
            /* @__PURE__ */ jsx(SelectTrigger, { className: "w-full sm:w-[150px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "All Types" }) }),
            /* @__PURE__ */ jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Types" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "in", children: "Stock In" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "out", children: "Stock Out" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "adjustment", children: "Adjustment" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "return", children: "Return" })
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "rounded-md border", children: /* @__PURE__ */ jsxs(Table, { children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableHead, { children: "Date & Time" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Product / Variant" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Type" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Qty" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Balance After" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Reason / Reference" }),
          /* @__PURE__ */ jsx(TableHead, { children: "By" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: transactions.data.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 7, className: "h-24 text-center", children: "No transactions found." }) }) : transactions.data.map((tx) => /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableCell, { className: "text-xs whitespace-nowrap", children: format(new Date(tx.created_at), "MMM d, yyyy HH:mm") }),
          /* @__PURE__ */ jsxs(TableCell, { children: [
            /* @__PURE__ */ jsx("div", { className: "font-medium", children: tx.product.name }),
            tx.variant && /* @__PURE__ */ jsxs("div", { className: "text-[10px] text-muted-foreground uppercase", children: [
              "Variant ID: ",
              tx.variant.id
            ] })
          ] }),
          /* @__PURE__ */ jsx(TableCell, { children: getTypeBadge(tx.type) }),
          /* @__PURE__ */ jsxs(TableCell, { className: `text-right font-bold ${tx.type === "out" ? "text-destructive" : "text-green-600"}`, children: [
            tx.type === "out" ? "-" : "+",
            tx.quantity
          ] }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-right font-mono text-xs", children: tx.balance_after }),
          /* @__PURE__ */ jsx(TableCell, { className: "max-w-[200px] truncate text-xs", title: tx.reason || "", children: tx.reason || "N/A" }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-xs", children: tx.user?.name || "System" })
        ] }, tx.id)) })
      ] }) }) })
    ] })
  ] }) });
}
export {
  StockHistory as default
};
