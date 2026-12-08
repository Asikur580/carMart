import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Head, Link, router } from "@inertiajs/react";
import { ChevronLeft, AlertCircle, Package, MapPin, CreditCard, Phone, Mail, Clock, Truck, CheckCircle2 } from "lucide-react";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { L as Label } from "./label-CNvk9rvV.js";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "@radix-ui/react-slot";
import "@radix-ui/react-separator";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-label";
function OrderDetails({ order }) {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "shipped":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "processing":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "pending":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-muted/80 text-card-foreground border-border";
    }
  };
  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return /* @__PURE__ */ jsx(CheckCircle2, { className: "h-5 w-5 text-green-600" });
      case "shipped":
        return /* @__PURE__ */ jsx(Truck, { className: "h-5 w-5 text-purple-600" });
      case "processing":
        return /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-blue-600" });
      case "pending":
        return /* @__PURE__ */ jsx(Clock, { className: "h-5 w-5 text-orange-600" });
      case "cancelled":
        return /* @__PURE__ */ jsx(AlertCircle, { className: "h-5 w-5 text-red-600" });
      default:
        return /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-muted-foreground" });
    }
  };
  useToast();
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const handleCancelOrder = () => {
    setCancelModalOpen(true);
  };
  const submitCancellation = () => {
    if (!cancelReason.trim()) {
      return;
    }
    router.post(
      route("account.orders.cancel", order.id),
      {
        reason: cancelReason
      },
      {
        onSuccess: () => {
          setCancelModalOpen(false);
          setCancelReason("");
        },
        onError: (errors) => {
        }
      }
    );
  };
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: `Order ${order.order_number} | CarMart` }),
    /* @__PURE__ */ jsx("div", { className: "bg-muted/50 py-12 px-4 md:px-8 min-h-screen", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: route("account.index"),
              className: "inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors mb-4 uppercase tracking-widest",
              children: [
                /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }),
                " Back to Orders"
              ]
            }
          ),
          /* @__PURE__ */ jsxs("h1", { className: "text-4xl font-black italic uppercase italic", children: [
            "Order",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Details" })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground font-medium mt-1", children: [
            "Summary of Order #",
            order.order_number
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          order.status.toLowerCase() === "pending" && /* @__PURE__ */ jsx(
            Button,
            {
              onClick: handleCancelOrder,
              variant: "outline",
              className: "rounded-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-black text-[10px] uppercase tracking-widest h-9 px-6 transition-all shadow-sm",
              children: "Cancel Order"
            }
          ),
          /* @__PURE__ */ jsxs(
            "span",
            {
              className: `px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border flex items-center gap-2 ${getStatusColor(order.status)}`,
              children: [
                getStatusIcon(order.status),
                order.status
              ]
            }
          )
        ] })
      ] }),
      order.status.toLowerCase() === "cancelled" && order.cancel_reason && /* @__PURE__ */ jsxs("div", { className: "mb-8 bg-red-50 border border-red-100 rounded-[2rem] p-6 flex items-start gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(AlertCircle, { className: "h-5 w-5 text-red-600" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-black text-red-900 text-sm uppercase italic mb-1", children: [
            "Cancellation Reason",
            order.canceller && /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-bold text-red-500 normal-case ml-2 italic", children: [
              "(Cancelled by:",
              " ",
              order.canceller.name,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-red-700 text-sm font-medium leading-relaxed", children: [
            '"',
            order.cancel_reason,
            '"'
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2.5rem] shadow-sm border border-border p-8 overflow-hidden", children: [
            /* @__PURE__ */ jsxs("h2", { className: "text-xl font-black italic uppercase mb-6 flex items-center gap-3", children: [
              /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-orange-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-primary" }) }),
              "Order Items"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "space-y-6", children: order.items.map((item) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "flex gap-4 md:gap-6 items-center",
                children: [
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: route("shop.product.show", item.product?.slug),
                      className: "w-20 h-20 bg-muted rounded-2xl overflow-hidden border border-border shrink-0 hover:border-primary transition-colors",
                      children: /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: item.product?.primary_image?.image_path ? item.product.primary_image.image_path.startsWith("http") || item.product.primary_image.image_path.startsWith("/storage/") ? item.product.primary_image.image_path : `/storage/${item.product.primary_image.image_path}` : `https://placehold.co/200x200?text=${item.product_name[0]}`,
                          alt: item.product_name,
                          className: "w-full h-full object-contain p-2"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: route("shop.product.show", item.product?.slug),
                        className: "hover:text-primary transition-colors",
                        children: /* @__PURE__ */ jsx("h4", { className: "font-black text-foreground leading-tight mb-1", children: item.product_name })
                      }
                    ),
                    item.variant_name && /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest", children: item.variant_name }),
                    /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4 mt-2", children: /* @__PURE__ */ jsxs("p", { className: "text-xs font-bold text-muted-foreground italic", children: [
                      "৳",
                      parseFloat(
                        item.unit_price
                      ).toLocaleString(),
                      " ",
                      "× ",
                      item.quantity
                    ] }) })
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "text-right", children: /* @__PURE__ */ jsxs("p", { className: "font-black text-foreground", children: [
                    "৳",
                    parseFloat(
                      item.total_price
                    ).toLocaleString()
                  ] }) })
                ]
              },
              item.id
            )) }),
            /* @__PURE__ */ jsx(Separator, { className: "my-8" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground font-bold uppercase text-[10px] tracking-widest", children: [
                /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
                /* @__PURE__ */ jsxs("span", { className: "text-foreground", children: [
                  "৳",
                  parseFloat(
                    order.subtotal
                  ).toLocaleString()
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground font-bold uppercase text-[10px] tracking-widest", children: [
                /* @__PURE__ */ jsx("span", { children: "Delivery Fee" }),
                /* @__PURE__ */ jsx("span", { className: "text-green-600", children: "FREE" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center pt-2", children: [
                /* @__PURE__ */ jsx("span", { className: "text-lg font-black italic uppercase", children: "Total" }),
                /* @__PURE__ */ jsxs("span", { className: "text-2xl font-black text-primary", children: [
                  "৳",
                  parseFloat(
                    order.total_amount
                  ).toLocaleString()
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2rem] shadow-sm border border-border p-8", children: [
              /* @__PURE__ */ jsxs("h3", { className: "text-sm font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }),
                " Shipping Address"
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "text-sm font-bold text-card-foreground leading-relaxed italic", children: [
                order.customer_name,
                /* @__PURE__ */ jsx("br", {}),
                order.shipping_address,
                /* @__PURE__ */ jsx("br", {}),
                order.customer_phone
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2rem] shadow-sm border border-border p-8", children: [
              /* @__PURE__ */ jsxs("h3", { className: "text-sm font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(CreditCard, { className: "h-4 w-4" }),
                " ",
                "Payment Info"
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1", children: "Method" }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-card-foreground uppercase italic", children: order.payment_method === "cod" ? "Cash on Delivery" : "Online Payment" })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1", children: "Status" }),
                  /* @__PURE__ */ jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `rounded-full px-3 py-1 font-black text-[9px] uppercase tracking-widest ${order.payment_status === "paid" ? "bg-green-50 text-green-700 border-green-100" : "bg-orange-50 text-orange-700 border-orange-100"}`,
                      children: order.payment_status
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2.5rem] shadow-sm border border-border p-8", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-sm font-black uppercase tracking-widest text-muted-foreground mb-6 italic", children: "Order Timeline" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-muted/80", children: [
              /* @__PURE__ */ jsxs("div", { className: "relative pl-10", children: [
                /* @__PURE__ */ jsx("div", { className: "absolute left-0 top-1 w-6 h-6 rounded-full bg-green-500 border-4 border-white shadow-sm" }),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-black uppercase tracking-tight text-foreground italic", children: "Order Placed" }),
                /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1", children: formatDate(order.created_at) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative pl-10", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm ${[
                      "processing",
                      "shipped",
                      "delivered",
                      "completed"
                    ].includes(
                      order.status.toLowerCase()
                    ) ? "bg-green-500" : order.status.toLowerCase() === "cancelled" ? "bg-gray-200" : "bg-gray-200"}`
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-black uppercase tracking-tight text-foreground italic", children: "Processing" }),
                /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1", children: [
                  "processing",
                  "shipped",
                  "delivered",
                  "completed"
                ].includes(
                  order.status.toLowerCase()
                ) ? "On Progress" : order.status.toLowerCase() === "cancelled" ? "Cancelled" : "Waiting" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative pl-10", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm ${[
                      "shipped",
                      "delivered",
                      "completed"
                    ].includes(
                      order.status.toLowerCase()
                    ) ? "bg-green-500" : "bg-gray-200"}`
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-black uppercase tracking-tight text-foreground italic", children: "Shipped" }),
                /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1", children: [
                  "shipped",
                  "delivered",
                  "completed"
                ].includes(
                  order.status.toLowerCase()
                ) ? "Out for Delivery" : "Waiting" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative pl-10", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-white shadow-sm ${[
                      "delivered",
                      "completed"
                    ].includes(
                      order.status.toLowerCase()
                    ) ? "bg-green-500" : order.status.toLowerCase() === "cancelled" ? "bg-red-500" : "bg-gray-200"}`
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-black uppercase tracking-tight text-foreground italic", children: order.status.toLowerCase() === "cancelled" ? "Cancelled" : "Delivered" }),
                /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1", children: order.status.toLowerCase() === "cancelled" ? "Order Cancelled" : [
                  "delivered",
                  "completed"
                ].includes(
                  order.status.toLowerCase()
                ) ? "Handed to Customer" : "Waiting" })
              ] })
            ] }),
            /* @__PURE__ */ jsx(
              Button,
              {
                onClick: () => {
                  window.location.href = route(
                    "account.orders.invoice",
                    order.id
                  );
                },
                className: "w-full mt-10 bg-black hover:bg-primary text-white py-6 rounded-2xl font-black transition-all group overflow-hidden relative",
                children: /* @__PURE__ */ jsxs("span", { className: "relative z-10 flex items-center justify-center gap-2", children: [
                  "DOWNLOAD INVOICE",
                  " ",
                  /* @__PURE__ */ jsx(Package, { className: "h-4 w-4" })
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "bg-orange-50 rounded-[2.5rem] p-8 border border-orange-100", children: [
            /* @__PURE__ */ jsx("h4", { className: "font-black text-foreground text-sm uppercase italic mb-2", children: "Need Help?" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-medium leading-relaxed mb-6", children: "If you have any questions regarding your order, please contact our support team." }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-card-foreground", children: [
                /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-black", children: "+880 1XXX-XXXXXX" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-card-foreground", children: [
                /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-black", children: "support@carmart.com" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(Dialog, { open: cancelModalOpen, onOpenChange: setCancelModalOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { className: "text-xl font-black italic uppercase", children: [
        "Cancel ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Order" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "py-4", children: [
        /* @__PURE__ */ jsx(
          Label,
          {
            htmlFor: "reason",
            className: "text-xs font-black uppercase tracking-widest text-muted-foreground mb-2 block",
            children: "Reason for Cancellation"
          }
        ),
        /* @__PURE__ */ jsx(
          Textarea,
          {
            id: "reason",
            placeholder: "Please tell us why you want to cancel...",
            value: cancelReason,
            onChange: (e) => setCancelReason(e.target.value),
            className: "h-32 rounded-2xl border-border focus:border-primary focus:ring-[#FF4E00]/10 transition-all font-medium text-sm"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { className: "gap-2 sm:gap-0", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => setCancelModalOpen(false),
            className: "font-bold text-xs uppercase tracking-widest rounded-xl h-12",
            children: "Wait, Keep it"
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: submitCancellation,
            className: "bg-black hover:bg-red-600 text-white font-black text-xs uppercase tracking-widest rounded-xl h-12 transition-all px-8",
            children: "Cancel Order"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  OrderDetails as default
};
