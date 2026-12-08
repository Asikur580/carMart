import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { useForm } from "@inertiajs/react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-select";
import "@radix-ui/react-scroll-area";
function SupplierDues({ restockOrders }) {
  useToast();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const { data, setData, post, processing, reset, errors } = useForm({
    payable_type: "App\\Models\\RestockOrder",
    payable_id: "",
    amount: "",
    payment_date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    payment_method: "cash",
    type: "out",
    note: ""
  });
  const openPaymentModal = (order) => {
    setSelectedOrder(order);
    setData("payable_id", order.id.toString());
    setData("amount", (Number(order.total_amount) - Number(order.paid_amount)).toString());
    setIsPaymentOpen(true);
  };
  const submitPayment = (e) => {
    e.preventDefault();
    post("/accounting/payments", {
      onSuccess: () => {
        setIsPaymentOpen(false);
        reset();
      }
    });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Supplier Dues" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Purchases and Restock payments pending." })
    ] }) }),
    /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxs(Table, { children: [
      /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableHead, { children: "Ref No." }),
        /* @__PURE__ */ jsx(TableHead, { children: "Supplier" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Total Amount" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Paid" }),
        /* @__PURE__ */ jsx(TableHead, { className: "text-destructive font-bold", children: "Due Amount" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
        /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Action" })
      ] }) }),
      /* @__PURE__ */ jsx(TableBody, { children: restockOrders?.data && restockOrders.data.length > 0 ? restockOrders.data.map((order) => {
        const due = Number(order.total_amount) - Number(order.paid_amount);
        return /* @__PURE__ */ jsxs(TableRow, { children: [
          /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: order.order_number }),
          /* @__PURE__ */ jsxs(TableCell, { children: [
            order.supplier?.name,
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: order.supplier?.phone })
          ] }),
          /* @__PURE__ */ jsxs(TableCell, { children: [
            "Tk. ",
            Number(order.total_amount).toLocaleString()
          ] }),
          /* @__PURE__ */ jsxs(TableCell, { className: "text-green-600", children: [
            "Tk. ",
            Number(order.paid_amount).toLocaleString()
          ] }),
          /* @__PURE__ */ jsxs(TableCell, { className: "text-destructive font-bold", children: [
            "Tk. ",
            due.toLocaleString()
          ] }),
          /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: order.payment_status === "pending" ? "destructive" : "secondary", children: order.payment_status }) }),
          /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsx(Button, { size: "sm", onClick: () => openPaymentModal(order), children: "Make Payment" }) })
        ] }, order.id);
      }) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 7, className: "h-24 text-center text-muted-foreground", children: "No pending supplier dues." }) }) })
    ] }) }) }),
    /* @__PURE__ */ jsx(Dialog, { open: isPaymentOpen, onOpenChange: setIsPaymentOpen, children: /* @__PURE__ */ jsxs(DialogContent, { children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { children: [
        "Make Payment - ",
        selectedOrder?.order_number
      ] }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submitPayment, className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { children: "Amount (Tk)" }),
            /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value: data.amount, onChange: (e) => setData("amount", e.target.value) }),
            errors.amount && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: errors.amount })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { children: "Date" }),
            /* @__PURE__ */ jsx(Input, { type: "date", value: data.payment_date, onChange: (e) => setData("payment_date", e.target.value) }),
            errors.payment_date && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: errors.payment_date })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx(Label, { children: "Method" }),
          /* @__PURE__ */ jsxs(Select, { value: data.payment_method, onValueChange: (v) => setData("payment_method", v), children: [
            /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Method" }) }),
            /* @__PURE__ */ jsxs(SelectContent, { children: [
              /* @__PURE__ */ jsx(SelectItem, { value: "cash", children: "Cash" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "bank_transfer", children: "Bank Transfer" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "mobile_banking", children: "Mobile Banking" }),
              /* @__PURE__ */ jsx(SelectItem, { value: "card", children: "Card" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", disabled: processing, children: "Confirm Payment" })
      ] })
    ] }) })
  ] }) });
}
export {
  SupplierDues as default
};
