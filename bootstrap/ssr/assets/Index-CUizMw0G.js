import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Cu2A6tA2.js";
import { router, Link } from "@inertiajs/react";
import { Search, X, ClipboardList, Download, Eye } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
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
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-select";
function Index({ orders, filters }) {
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [statusFilter, setStatusFilter] = useState(filters.status || "all");
  const [paymentFilter, setPaymentFilter] = useState(
    filters.payment_status || "all"
  );
  const [sourceFilter, setSourceFilter] = useState(filters.source || "all");
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (statusFilter !== "all") params.status = statusFilter;
      if (paymentFilter !== "all") params.payment_status = paymentFilter;
      if (sourceFilter !== "all") params.source = sourceFilter;
      router.get("/orders", params, {
        preserveState: true,
        replace: true,
        preserveScroll: true
      });
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, statusFilter, paymentFilter, sourceFilter]);
  const handleClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setPaymentFilter("all");
    setSourceFilter("all");
    router.get("/orders");
  };
  const getStatusBadge = (status) => {
    const variants = {
      pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
      processing: "bg-blue-100 text-blue-800 border-blue-200",
      shipped: "bg-purple-100 text-purple-800 border-purple-200",
      delivered: "bg-green-100 text-green-800 border-green-200",
      cancelled: "bg-red-100 text-red-800 border-red-200"
    };
    return /* @__PURE__ */ jsx(Badge, { variant: "outline", className: variants[status] || "", children: status.charAt(0).toUpperCase() + status.slice(1) });
  };
  const getPaymentBadge = (status) => {
    const variants = {
      pending: "bg-muted/80 text-foreground border-border",
      paid: "bg-green-100 text-green-800 border-green-200",
      failed: "bg-red-100 text-red-800 border-red-200",
      partially_paid: "bg-orange-100 text-orange-800 border-orange-200"
    };
    return /* @__PURE__ */ jsx(Badge, { variant: "outline", className: variants[status] || "", children: status.replace("_", " ").toUpperCase() });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: "Orders" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage customer orders, track fulfillment, and update statuses." })
    ] }) }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { className: "pb-3 border-b", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row gap-4 items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1 w-full", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Search by order #, customer name or phone...",
              className: "pl-9 w-full",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value)
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2 w-full lg:w-auto", children: [
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: statusFilter,
              onValueChange: setStatusFilter,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[140px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Status" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Status" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "processing", children: "Processing" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "shipped", children: "Shipped" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "delivered", children: "Delivered" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "cancelled", children: "Cancelled" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: paymentFilter,
              onValueChange: setPaymentFilter,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[150px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Payment" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Payment" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "paid", children: "Paid" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "failed", children: "Failed" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "partially_paid", children: "Partially Paid" })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: sourceFilter,
              onValueChange: setSourceFilter,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[120px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Source" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Sources" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "online", children: "Online" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "pos", children: "POS" })
                ] })
              ]
            }
          ),
          (searchTerm || statusFilter !== "all" || paymentFilter !== "all" || sourceFilter !== "all") && /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: handleClearFilters,
              className: "text-muted-foreground",
              children: [
                /* @__PURE__ */ jsx(X, { className: "h-4 w-4 mr-1" }),
                " Clear"
              ]
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs(CardContent, { className: "p-0", children: [
        /* @__PURE__ */ jsx("div", { className: "rounded-md border-0 overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { className: "bg-muted/50", children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold", children: "Order #" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold", children: "Date" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold", children: "Customer" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold text-right", children: "Total" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold", children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold", children: "Payment" }),
            /* @__PURE__ */ jsx(TableHead, { className: "font-semibold", children: "Source" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right font-semibold", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: orders.data.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
            TableCell,
            {
              colSpan: 8,
              className: "h-32 text-center text-muted-foreground",
              children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center", children: [
                /* @__PURE__ */ jsx(ClipboardList, { className: "h-8 w-8 text-muted-foreground mb-2" }),
                /* @__PURE__ */ jsx("p", { children: "No orders found" })
              ] })
            }
          ) }) : orders.data.map((order) => /* @__PURE__ */ jsxs(
            TableRow,
            {
              className: "hover:bg-muted/50",
              children: [
                /* @__PURE__ */ jsx(TableCell, { className: "font-medium text-blue-600", children: /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: `/orders/${order.id}`,
                    children: order.order_number
                  }
                ) }),
                /* @__PURE__ */ jsx(TableCell, { className: "text-muted-foreground", children: format(
                  new Date(
                    order.created_at
                  ),
                  "MMM dd, yyyy"
                ) }),
                /* @__PURE__ */ jsxs(TableCell, { children: [
                  /* @__PURE__ */ jsx("div", { className: "text-sm font-medium text-foreground", children: order.customer_name }),
                  /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: order.customer_phone })
                ] }),
                /* @__PURE__ */ jsxs(TableCell, { className: "text-right font-semibold", children: [
                  "৳",
                  Number(
                    order.total_amount
                  ).toFixed(2)
                ] }),
                /* @__PURE__ */ jsx(TableCell, { children: getStatusBadge(
                  order.order_status
                ) }),
                /* @__PURE__ */ jsx(TableCell, { children: getPaymentBadge(
                  order.payment_status
                ) }),
                /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
                  Badge,
                  {
                    variant: "secondary",
                    className: "bg-muted/80 text-muted-foreground capitalize",
                    children: order.source
                  }
                ) }),
                /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-1", children: [
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      variant: "ghost",
                      size: "icon",
                      className: "h-8 w-8 text-primary hover:text-primary hover:bg-primary/5",
                      onClick: () => {
                        window.location.href = route(
                          "orders.invoice",
                          order.id
                        );
                      },
                      title: "Download Invoice",
                      children: /* @__PURE__ */ jsx(Download, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: `/orders/${order.id}`,
                      children: /* @__PURE__ */ jsx(
                        Button,
                        {
                          variant: "ghost",
                          size: "icon",
                          className: "h-8 w-8",
                          children: /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4" })
                        }
                      )
                    }
                  )
                ] }) })
              ]
            },
            order.id
          )) })
        ] }) }),
        orders.last_page > 1 && /* @__PURE__ */ jsxs("div", { className: "p-4 border-t flex items-center justify-between", children: [
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: orders.data.length }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: orders.total }),
            " ",
            "orders"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex gap-1", children: orders.links.map((link, idx) => /* @__PURE__ */ jsx(
            Link,
            {
              href: link.url || "#",
              className: `px-3 py-1 text-sm border rounded-md transition-colors ${!link.url ? "cursor-not-allowed opacity-50 bg-muted text-muted-foreground" : link.active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-card-foreground hover:bg-muted"}`,
              dangerouslySetInnerHTML: {
                __html: link.label
              },
              onClick: (e) => !link.url && e.preventDefault()
            },
            idx
          )) })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  Index as default
};
