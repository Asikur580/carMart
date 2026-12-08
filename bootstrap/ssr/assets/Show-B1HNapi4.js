import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Cu2A6tA2.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { Head, Link, router } from "@inertiajs/react";
import { ChevronLeft, Download, AlertCircle, PenTool, UserCog, Package, Info, User, Phone, Mail, MapPin, CreditCard } from "lucide-react";
import { format } from "date-fns";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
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
import "@radix-ui/react-separator";
import "@radix-ui/react-select";
import "@radix-ui/react-scroll-area";
function Show({ order }) {
  useToast();
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const handleStatusChange = (field, value) => {
    setUpdatingStatus(true);
    router.patch(
      `/orders/${order.id}/status`,
      { [field]: value },
      {
        onSuccess: () => {
        },
        onFinish: () => setUpdatingStatus(false)
      }
    );
  };
  const getPaymentBadge = (status) => {
    const variants = {
      pending: "bg-muted/80 text-foreground border-border",
      paid: "bg-green-100 text-green-800 border-green-200",
      failed: "bg-red-100 text-red-800 border-red-200",
      partially_paid: "bg-orange-100 text-orange-800 border-orange-200"
    };
    return /* @__PURE__ */ jsx(
      Badge,
      {
        variant: "outline",
        className: `${variants[status] || ""} px-3 py-1 text-sm font-medium`,
        children: status.replace("_", " ").toUpperCase()
      }
    );
  };
  const subtotal = order.items.reduce(
    (acc, item) => acc + Number(item.total_price),
    0
  );
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Order #${order.order_number}` }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6 max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-start md:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: "/orders",
              className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-2",
              children: [
                /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }),
                " Back to Orders"
              ]
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: [
              "Order #",
              order.order_number
            ] }),
            /* @__PURE__ */ jsx(
              Badge,
              {
                variant: "outline",
                className: "bg-muted/80 text-muted-foreground border-border px-2 py-0 text-xs font-semibold uppercase",
                children: order.source
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
            "Placed on",
            " ",
            format(
              new Date(order.created_at),
              "MMMM dd, yyyy 'at' hh:mm a"
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold text-muted-foreground uppercase px-1", children: "Order Status" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                disabled: updatingStatus,
                value: order.order_status,
                onValueChange: (val) => handleStatusChange("order_status", val),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[160px]", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "processing", children: "Processing" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "shipped", children: "Shipped" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "delivered", children: "Delivered" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "cancelled", children: "Cancelled" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold text-muted-foreground uppercase px-1", children: "Payment Status" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                disabled: updatingStatus,
                value: order.payment_status,
                onValueChange: (val) => handleStatusChange("payment_status", val),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[160px]", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "pending", children: "Pending" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "paid", children: "Paid" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "failed", children: "Failed" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "partially_paid", children: "Partially Paid" })
                  ] })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "default",
            className: "bg-primary hover:bg-primary/90 text-white font-bold h-10 px-4 flex items-center gap-2 shadow-sm transition-all",
            onClick: () => {
              window.location.href = route(
                "orders.invoice",
                order.id
              );
            },
            children: [
              /* @__PURE__ */ jsx(Download, { className: "h-4 w-4" }),
              " Download Invoice"
            ]
          }
        )
      ] }),
      order.order_status === "cancelled" && order.cancel_reason && /* @__PURE__ */ jsx(Card, { className: "border-red-200 bg-red-50 shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "flex", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-red-500 w-1.5 shrink-0" }),
        /* @__PURE__ */ jsxs(CardContent, { className: "p-4 flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(AlertCircle, { className: "h-5 w-5 text-red-600" }) }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxs("h3", { className: "font-bold text-red-900 text-sm uppercase flex items-center gap-2", children: [
              "Cancellation Reason",
              order.canceller && /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-medium text-red-500 lowercase normal-case", children: [
                "(Cancelled by:",
                " ",
                order.canceller.name,
                ")"
              ] }),
              order.type === "service" && /* @__PURE__ */ jsx(Card, { className: "border-indigo-200 bg-indigo-50/30 shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "flex", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-indigo-500 w-1.5 shrink-0" }),
                /* @__PURE__ */ jsxs(CardContent, { className: "p-4 grid grid-cols-1 md:grid-cols-2 gap-6", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-white border border-indigo-100 flex items-center justify-center shrink-0 shadow-sm", children: /* @__PURE__ */ jsx(PenTool, { className: "h-5 w-5 text-indigo-600" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("h3", { className: "font-extrabold text-indigo-900 text-[10px] uppercase tracking-widest", children: "Service Type" }),
                      /* @__PURE__ */ jsx("p", { className: "text-indigo-800 text-sm mt-0.5 font-bold uppercase", children: order.service_type || "General Service" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-xl bg-white border border-indigo-100 flex items-center justify-center shrink-0 shadow-sm", children: /* @__PURE__ */ jsx(UserCog, { className: "h-5 w-5 text-indigo-600" }) }),
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsx("h3", { className: "font-extrabold text-indigo-900 text-[10px] uppercase tracking-widest", children: "Assign Technician" }),
                      /* @__PURE__ */ jsx("p", { className: "text-indigo-800 text-sm mt-0.5 font-bold", children: order.technician?.name || "No Technician Assigned" })
                    ] })
                  ] })
                ] })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "text-red-700 text-sm mt-1 font-medium leading-relaxed", children: [
              '"',
              order.cancel_reason,
              '"'
            ] })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
          /* @__PURE__ */ jsxs(Card, { className: "border-border shadow-sm", children: [
            /* @__PURE__ */ jsx(CardHeader, { className: "border-b bg-muted/50 py-4", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-lg font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-muted-foreground" }),
              "Order Items"
            ] }) }),
            /* @__PURE__ */ jsxs(CardContent, { className: "p-0", children: [
              /* @__PURE__ */ jsx("div", { className: "divide-y", children: order.items.map((item) => /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "p-4 flex gap-4",
                  children: [
                    /* @__PURE__ */ jsx("div", { className: "h-16 w-16 rounded-lg bg-muted border flex items-center justify-center overflow-hidden shrink-0", children: item.product?.primary_image ? /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: item.product.primary_image.image_path,
                        alt: item.product_name,
                        className: "h-full w-full object-cover"
                      }
                    ) : /* @__PURE__ */ jsx(Package, { className: "h-6 w-6 text-muted-foreground" }) }),
                    /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground truncate", children: item.product_name }),
                      item.variant_name && /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-medium", children: item.variant_name }),
                      /* @__PURE__ */ jsxs("div", { className: "mt-1 text-sm text-muted-foreground", children: [
                        "৳",
                        Number(
                          item.unit_price
                        ).toFixed(2),
                        " ",
                        "× ",
                        item.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "text-right font-bold text-foreground", children: [
                      "৳",
                      Number(
                        item.total_price
                      ).toFixed(2)
                    ] })
                  ]
                },
                item.id
              )) }),
              /* @__PURE__ */ jsx("div", { className: "p-6 bg-muted/30", children: /* @__PURE__ */ jsxs("div", { className: "space-y-3 max-w-sm ml-auto", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
                    "৳",
                    Number(subtotal).toFixed(2)
                  ] })
                ] }),
                Number(order.service_charge) > 0 && /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Service Charge" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
                    "৳",
                    Number(order.service_charge).toFixed(2)
                  ] })
                ] }),
                Number(order.tax_amount) > 0 && /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Tax" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-medium", children: [
                    "৳",
                    Number(
                      order.tax_amount
                    ).toFixed(2)
                  ] })
                ] }),
                Number(order.shipping_amount) > 0 && /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Shipping" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-medium text-green-600", children: [
                    "+ ৳",
                    Number(
                      order.shipping_amount
                    ).toFixed(2)
                  ] })
                ] }),
                Number(order.discount_amount) > 0 && /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-sm", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Discount" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-medium text-red-600", children: [
                    "- ৳",
                    Number(
                      order.discount_amount
                    ).toFixed(2)
                  ] })
                ] }),
                /* @__PURE__ */ jsx(Separator, { className: "my-2" }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-lg", children: [
                  /* @__PURE__ */ jsx("span", { className: "font-black italic uppercase", children: "Total" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-black text-primary text-xl", children: [
                    "৳",
                    Number(
                      order.total_amount
                    ).toFixed(2)
                  ] })
                ] })
              ] }) })
            ] })
          ] }),
          order.notes && /* @__PURE__ */ jsxs(Card, { className: "border-border shadow-sm", children: [
            /* @__PURE__ */ jsx(CardHeader, { className: "py-4 border-b", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-md font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Info, { className: "h-4 w-4 text-muted-foreground" }),
              "Customer Notes"
            ] }) }),
            /* @__PURE__ */ jsxs(CardContent, { className: "p-4 italic text-muted-foreground text-sm", children: [
              '"',
              order.notes,
              '"'
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs(Card, { className: "border-border shadow-sm", children: [
            /* @__PURE__ */ jsx(CardHeader, { className: "py-4 border-b", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-md font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(User, { className: "h-4 w-4 text-muted-foreground" }),
              "Customer Info"
            ] }) }),
            /* @__PURE__ */ jsxs(CardContent, { className: "p-4 space-y-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
                /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-full bg-muted/80 flex items-center justify-center font-bold text-muted-foreground border", children: order.customer_name.charAt(0) }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("div", { className: "font-bold text-foreground", children: order.customer_name }),
                  /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
                    "ID: #",
                    order.user_id || "Guest"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-2 pt-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground", children: [
                  /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4 text-muted-foreground" }),
                  order.customer_phone
                ] }),
                order.customer_email && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-sm text-muted-foreground", children: [
                  /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4 text-muted-foreground" }),
                  order.customer_email
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(Card, { className: "border-border shadow-sm", children: [
            /* @__PURE__ */ jsx(CardHeader, { className: "py-4 border-b", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-md font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-muted-foreground" }),
              "Address Details"
            ] }) }),
            /* @__PURE__ */ jsxs(CardContent, { className: "p-4 space-y-6", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2", children: "Shipping Address" }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-card-foreground leading-relaxed font-medium", children: order.shipping_address })
              ] }),
              order.billing_address && /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h4", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2", children: "Billing Address" }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-card-foreground leading-relaxed font-medium", children: order.billing_address })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(Card, { className: "border-border shadow-sm", children: [
            /* @__PURE__ */ jsx(CardHeader, { className: "py-4 border-b", children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-md font-bold flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(CreditCard, { className: "h-4 w-4 text-muted-foreground" }),
              "Payment Info"
            ] }) }),
            /* @__PURE__ */ jsxs(CardContent, { className: "p-4 space-y-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Method" }),
                /* @__PURE__ */ jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "bg-muted uppercase font-bold text-[10px]",
                    children: order.payment_method.replace("_", " ")
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
                /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Status" }),
                getPaymentBadge(order.payment_status)
              ] }),
              /* @__PURE__ */ jsx("div", { className: "pt-2 border-t mt-2", children: /* @__PURE__ */ jsxs("p", { className: "text-[10px] text-muted-foreground flex items-start gap-2 italic", children: [
                /* @__PURE__ */ jsx(Info, { className: "h-3 w-3 mt-0.5" }),
                "This order was",
                " ",
                order.payment_status === "paid" ? "fully paid" : "not fully paid",
                " ",
                "using ",
                order.payment_method,
                "."
              ] }) })
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
}
export {
  Show as default
};
