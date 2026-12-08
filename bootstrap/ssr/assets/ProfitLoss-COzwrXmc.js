import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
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
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
function ProfitLoss({ totalRevenue = 0, totalExpenses = 0, totalPurchases = 0, netProfit = 0 }) {
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Profit & Loss Statement" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Financial summary of revenues against all expenses and costs." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-4 md:grid-cols-3", children: [
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "flex flex-row items-center justify-between space-y-0 pb-2", children: /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium text-green-600", children: "Total Revenue (Cash In)" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxs("div", { className: "text-2xl font-bold text-green-600", children: [
            "Tk. ",
            totalRevenue.toLocaleString()
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "From all sales transactions" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "flex flex-row items-center justify-between space-y-0 pb-2", children: /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium text-destructive", children: "Total Costs & Expenses" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxs("div", { className: "text-2xl font-bold text-destructive", children: [
            "Tk. ",
            (totalExpenses + totalPurchases).toLocaleString()
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
            "Expenses (Tk. ",
            totalExpenses.toLocaleString(),
            ") + Purchases (Tk. ",
            totalPurchases.toLocaleString(),
            ")"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { className: netProfit >= 0 ? "bg-green-500/10" : "bg-destructive/10", children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "flex flex-row items-center justify-between space-y-0 pb-2", children: /* @__PURE__ */ jsx(CardTitle, { className: "text-sm font-medium", children: "Net Profit" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsxs("div", { className: `text-2xl font-bold ${netProfit >= 0 ? "text-green-600" : "text-destructive"}`, children: [
            "Tk. ",
            netProfit.toLocaleString()
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1", children: netProfit >= 0 ? "Your business is operating at a profit." : "Your business is currently at a loss." })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  ProfitLoss as default
};
