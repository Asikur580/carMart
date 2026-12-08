import { jsxs, jsx } from "react/jsx-runtime";
import { Head, Link } from "@inertiajs/react";
import { Briefcase, Plus, BadgeCheck, Search, UserCog, Printer } from "lucide-react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, a as CardContent, b as CardHeader } from "./card-Cu2A6tA2.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import "react";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-collapsible";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
function ServiceIndex({ services }) {
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "Service Management | SalesHub" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-black tracking-tight text-foreground flex items-center gap-3", children: [
            /* @__PURE__ */ jsx(Briefcase, { className: "h-8 w-8 text-primary" }),
            "Service Invoices"
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-1 font-medium", children: "Manage maintenance, repairs, and service bookings." })
        ] }),
        /* @__PURE__ */ jsx(Button, { asChild: true, className: "rounded-xl px-6 h-12 shadow-xl shadow-primary/20 bg-primary hover:bg-black text-white font-bold transition-all duration-300", children: /* @__PURE__ */ jsxs(Link, { href: "/services/create", children: [
          /* @__PURE__ */ jsx(Plus, { className: "h-5 w-5 mr-2" }),
          "New Service Invoice"
        ] }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: /* @__PURE__ */ jsx(Card, { className: "border-none shadow-sm bg-indigo-50/50", children: /* @__PURE__ */ jsxs(CardContent, { className: "p-6 flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsx(BadgeCheck, { className: "h-6 w-6 text-indigo-600" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-sm font-black uppercase tracking-widest text-indigo-600/60", children: "Total Services" }),
          /* @__PURE__ */ jsx("p", { className: "text-2xl font-black text-indigo-900", children: services.data.length })
        ] })
      ] }) }) }),
      /* @__PURE__ */ jsxs(Card, { className: "border-none shadow-sm overflow-hidden", children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "bg-card px-6 py-4 border-b border-border", children: /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4", children: /* @__PURE__ */ jsxs("div", { className: "relative flex-1 group", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Search by Invoice # or Customer...",
              className: "pl-10 h-11 bg-muted/50 border-transparent focus:bg-card focus:border-primary rounded-xl transition-all"
            }
          )
        ] }) }) }),
        /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { className: "bg-muted/50 hover:bg-muted/50", children: [
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest pl-6", children: "Invoice #" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest", children: "Customer" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest", children: "Service Type" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest", children: "Technician" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest", children: "Amount" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest text-right", children: "Date" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-black text-[10px] uppercase tracking-widest text-right pr-6", children: "Action" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: services.data.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 6, className: "h-40 text-center text-muted-foreground italic font-medium", children: "No service invoices found." }) }) : services.data.map((order) => /* @__PURE__ */ jsxs(TableRow, { className: "group hover:bg-muted/30 transition-colors cursor-pointer", children: [
            /* @__PURE__ */ jsx(TableCell, { className: "pl-6", children: /* @__PURE__ */ jsx("span", { className: "font-black text-sm text-primary tracking-tight", children: order.order_number }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "h-7 w-7 rounded-lg bg-muted flex items-center justify-center text-[10px] font-black", children: order.customer_name[0] }),
              /* @__PURE__ */ jsx("span", { className: "font-bold text-sm", children: order.customer_name })
            ] }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: "outline", className: "rounded-md font-bold text-[10px] uppercase tracking-wider bg-primary/5 text-primary border-primary/20", children: order.service_type }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsx(UserCog, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsx("span", { className: "text-xs font-bold", children: order.technician?.name || "N/A" })
            ] }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("span", { className: "font-black text-sm", children: [
              "৳",
              Number(order.total_amount).toLocaleString()
            ] }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-muted-foreground", children: new Date(order.order_date).toLocaleDateString() }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right pr-6", children: /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: "icon", className: "h-8 w-8 rounded-full hover:bg-primary/10 hover:text-primary transition-colors", children: /* @__PURE__ */ jsx("a", { href: `/services/${order.id}/invoice`, target: "_blank", children: /* @__PURE__ */ jsx(Printer, { className: "h-4 w-4" }) }) }) })
          ] }, order.id)) })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  ServiceIndex as default
};
