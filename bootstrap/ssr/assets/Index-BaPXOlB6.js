import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { router, Link } from "@inertiajs/react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { Truck, Plus, Search, Eye, XCircle, CheckCircle2, Clock } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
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
function RestockIndex({ orders, filters }) {
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [statusFilter, setStatusFilter] = useState(filters.status || "all");
  useEffect(() => {
    const id = setTimeout(() => {
      if (searchTerm !== (filters.search || "") || statusFilter !== (filters.status || "all")) {
        router.get(
          "/restock-orders",
          {
            search: searchTerm,
            status: statusFilter === "all" ? "" : statusFilter,
            per_page: filters.per_page
          },
          { preserveState: true, replace: true }
        );
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchTerm, statusFilter]);
  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return /* @__PURE__ */ jsxs(Badge, { variant: "outline", className: "text-orange-500 border-orange-500 bg-orange-50", children: [
          /* @__PURE__ */ jsx(Clock, { className: "h-3 w-3 mr-1" }),
          " Pending"
        ] });
      case "received":
        return /* @__PURE__ */ jsxs(Badge, { className: "bg-green-500 hover:bg-green-600", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "h-3 w-3 mr-1" }),
          " Received"
        ] });
      case "cancelled":
        return /* @__PURE__ */ jsxs(Badge, { variant: "destructive", children: [
          /* @__PURE__ */ jsx(XCircle, { className: "h-3 w-3 mr-1" }),
          " Cancelled"
        ] });
      default:
        return /* @__PURE__ */ jsx(Badge, { children: status });
    }
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h1", { className: "text-2xl md:text-3xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Truck, { className: "h-8 w-8 text-primary" }),
          " Restock Orders"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Manage and track product procurement from suppliers" })
      ] }),
      /* @__PURE__ */ jsx(Link, { href: "/restock-orders/create", children: /* @__PURE__ */ jsxs(Button, { children: [
        /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
        " Create Restock Order"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx(CardTitle, { children: "Procurement List" }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-64", children: [
            /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Order #...",
                className: "pl-10",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(Select, { value: statusFilter, onValueChange: setStatusFilter, children: [
            /* @__PURE__ */ jsx(SelectTrigger, { className: "w-full sm:w-[150px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "All Status" }) }),
            /* @__PURE__ */ jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Status" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "received", children: "Received" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "cancelled", children: "Cancelled" })
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "rounded-md border overflow-hidden", children: /* @__PURE__ */ jsxs(Table, { children: [
        /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableHead, { children: "Order Info" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Supplier" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Amount" }),
          /* @__PURE__ */ jsx(TableHead, { children: "Received At" }),
          /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsx(TableBody, { children: orders.data.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 6, className: "h-24 text-center", children: "No restock orders found." }) }) : orders.data.map((order) => /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsxs(TableCell, { children: [
            /* @__PURE__ */ jsx("div", { className: "font-bold", children: order.order_number }),
            /* @__PURE__ */ jsxs("div", { className: "text-[10px] text-muted-foreground", children: [
              "Created: ",
              format(new Date(order.created_at), "MMM d, yyyy")
            ] })
          ] }),
          /* @__PURE__ */ jsx(TableCell, { className: "font-medium text-sm", children: order.supplier.name }),
          /* @__PURE__ */ jsx(TableCell, { children: getStatusBadge(order.status) }),
          /* @__PURE__ */ jsxs(TableCell, { className: "text-right font-mono text-xs", children: [
            "Tk. ",
            Number(order.total_amount).toLocaleString()
          ] }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-xs", children: order.received_at ? format(new Date(order.received_at), "MMM d, yyyy HH:mm") : "---" }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsx(Link, { href: `/restock-orders/${order.id}`, children: /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", children: [
            /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4 mr-2" }),
            " View"
          ] }) }) })
        ] }, order.id)) })
      ] }) }) })
    ] })
  ] }) });
}
export {
  RestockIndex as default
};
