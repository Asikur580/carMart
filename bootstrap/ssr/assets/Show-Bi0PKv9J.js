import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { Link, router } from "@inertiajs/react";
import { B as Button } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, d as CardDescription, a as CardContent, e as CardFooter } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { ArrowLeft, Trash2, PackageCheck, FileText, Truck, Calendar, User, XCircle, CheckCircle2, Clock } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { format } from "date-fns";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import "react";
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
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-label";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-alert-dialog";
function RestockShow({ order }) {
  useToast();
  const handleReceive = () => {
    router.post(`/restock-orders/${order.id}/receive`, {}, {
      onSuccess: () => {
      }
    });
  };
  const handleDelete = () => {
    router.delete(`/restock-orders/${order.id}`, {
      onSuccess: () => {
      }
    });
  };
  const getStatusBadge = (status) => {
    switch (status) {
      case "pending":
        return /* @__PURE__ */ jsxs(Badge, { className: "bg-orange-500 hover:bg-orange-600", children: [
          /* @__PURE__ */ jsx(Clock, { className: "h-3 w-3 mr-1" }),
          " Pending Receipt"
        ] });
      case "received":
        return /* @__PURE__ */ jsxs(Badge, { className: "bg-green-500 hover:bg-green-600", children: [
          /* @__PURE__ */ jsx(CheckCircle2, { className: "h-3 w-3 mr-1" }),
          " Fully Received"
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
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx(Link, { href: "/restock-orders", children: /* @__PURE__ */ jsx(Button, { variant: "outline", size: "icon", children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }) }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h1", { className: "text-2xl font-bold flex items-center gap-2", children: [
            order.order_number,
            " ",
            getStatusBadge(order.status)
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Procurement Details & Items Ledger" })
        ] })
      ] }),
      order.status === "pending" && /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxs(AlertDialog, { children: [
          /* @__PURE__ */ jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { variant: "outline", className: "text-destructive", children: [
            /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 mr-2" }),
            " Cancel Order"
          ] }) }),
          /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
            /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
              /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Are you sure?" }),
              /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This will delete the restock request. This cannot be undone." })
            ] }),
            /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
              /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Back" }),
              /* @__PURE__ */ jsx(AlertDialogAction, { onClick: handleDelete, className: "bg-destructive text-destructive-foreground hover:bg-destructive/90", children: "Delete Order" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(AlertDialog, { children: [
          /* @__PURE__ */ jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { className: "bg-green-600 hover:bg-green-700", children: [
            /* @__PURE__ */ jsx(PackageCheck, { className: "h-4 w-4 mr-2" }),
            " Mark as Received"
          ] }) }),
          /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
            /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
              /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Confirm Receipt of Goods" }),
              /* @__PURE__ */ jsx(AlertDialogDescription, { children: "Have all items arrived? Marking as received will **immediately increase stock levels** in the inventory system for all items in this order." })
            ] }),
            /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
              /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Cancel" }),
              /* @__PURE__ */ jsx(AlertDialogAction, { onClick: handleReceive, className: "bg-green-600 hover:bg-green-700", children: "Confirm & Update Stock" })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsxs(CardHeader, { children: [
            /* @__PURE__ */ jsx(CardTitle, { children: "Ordered Items" }),
            /* @__PURE__ */ jsx(CardDescription, { children: "Products requested from the supplier" })
          ] }),
          /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs(Table, { children: [
            /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableHead, { children: "Product" }),
              /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Qty" }),
              /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Unit cost" }),
              /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Total Price" })
            ] }) }),
            /* @__PURE__ */ jsx(TableBody, { children: order.items.map((item) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsxs(TableCell, { children: [
                /* @__PURE__ */ jsx("div", { className: "font-medium", children: item.product.name }),
                item.variant && /* @__PURE__ */ jsxs("div", { className: "text-[10px] text-muted-foreground uppercase", children: [
                  "Variant: ",
                  item.id
                ] })
              ] }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-right font-bold", children: item.quantity }),
              /* @__PURE__ */ jsxs(TableCell, { className: "text-right font-mono text-xs", children: [
                "Tk. ",
                Number(item.cost_price).toLocaleString()
              ] }),
              /* @__PURE__ */ jsxs(TableCell, { className: "text-right font-mono text-xs", children: [
                "Tk. ",
                Number(item.total_price).toLocaleString()
              ] })
            ] }, item.id)) })
          ] }) }),
          /* @__PURE__ */ jsxs(CardFooter, { className: "bg-muted/10 flex justify-between items-center py-6", children: [
            /* @__PURE__ */ jsx("span", { className: "font-semibold", children: "Grand Total" }),
            /* @__PURE__ */ jsxs("span", { className: "text-2xl font-bold text-primary", children: [
              "Tk. ",
              Number(order.total_amount).toLocaleString()
            ] })
          ] })
        ] }),
        order.notes && /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-sm font-medium flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileText, { className: "h-4 w-4" }),
            " Notes"
          ] }) }),
          /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: order.notes }) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Order Information" }) }),
        /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-muted-foreground text-[10px] uppercase", children: "Supplier" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 font-medium", children: [
              /* @__PURE__ */ jsx(Truck, { className: "h-4 w-4 text-primary" }),
              " ",
              order.supplier.name
            ] }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground pl-6", children: order.supplier.phone })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-muted-foreground text-[10px] uppercase", children: "Status" }),
            /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 py-1", children: getStatusBadge(order.status) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-muted-foreground text-[10px] uppercase", children: "Requested Date" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ jsx(Calendar, { className: "h-4 w-4 text-muted-foreground" }),
              " ",
              format(new Date(order.created_at), "PPP p")
            ] })
          ] }),
          order.received_at && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-muted-foreground text-[10px] uppercase text-green-600 border-green-200", children: "Received Date" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-green-600 font-medium", children: [
              /* @__PURE__ */ jsx(PackageCheck, { className: "h-4 w-4" }),
              " ",
              format(new Date(order.received_at), "PPP p")
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-muted-foreground text-[10px] uppercase", children: "Created By" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm", children: [
              /* @__PURE__ */ jsx(User, { className: "h-4 w-4 text-muted-foreground" }),
              " ",
              order.creator?.name || "System"
            ] })
          ] })
        ] })
      ] }) })
    ] })
  ] }) });
}
export {
  RestockShow as default
};
