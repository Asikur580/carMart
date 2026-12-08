import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { ChevronLeft, AlertCircle, Package, MapPin, CreditCard, Download, Phone, Mail, Clock, Truck, CheckCircle2 } from "lucide-react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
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
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "@radix-ui/react-slot";
import "@radix-ui/react-separator";
import "@radix-ui/react-label";
function OrderDetails({ order }) {
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "shipped":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "processing":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "cancelled":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-muted text-foreground border-border";
    }
  };
  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-emerald-600" });
      case "shipped":
        return /* @__PURE__ */ jsx(Truck, { className: "h-4 w-4 text-indigo-600" });
      case "processing":
        return /* @__PURE__ */ jsx(Package, { className: "h-4 w-4 text-blue-600" });
      case "pending":
        return /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-amber-600" });
      case "cancelled":
        return /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4 text-red-600" });
      default:
        return /* @__PURE__ */ jsx(Package, { className: "h-4 w-4 text-muted-foreground" });
    }
  };
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const handleCancelOrder = () => {
    setCancelModalOpen(true);
  };
  const submitCancellation = () => {
    if (!cancelReason.trim()) return;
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
        onError: () => {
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
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: `Order ${order.order_number} | CarMart`,
        robots: "noindex, nofollow"
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "bg-background py-8 md:py-12 px-4 md:px-6 min-h-[75vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card rounded-2xl border border-border p-5 md:p-6 shadow-sm", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: route("account.index"),
              className: "inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-primary transition-colors mb-2 uppercase tracking-wider",
              children: [
                /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }),
                "Back to Orders"
              ]
            }
          ),
          /* @__PURE__ */ jsxs("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: [
            "Order #",
            order.order_number
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground text-xs md:text-sm mt-0.5", children: [
            "Placed on ",
            formatDate(order.created_at)
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
          order.status.toLowerCase() === "pending" && /* @__PURE__ */ jsx(
            Button,
            {
              onClick: handleCancelOrder,
              variant: "outline",
              className: "rounded-xl border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold text-xs uppercase tracking-wider h-10 px-5 transition-all",
              children: "Cancel Order"
            }
          ),
          /* @__PURE__ */ jsxs(
            "span",
            {
              className: `px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border flex items-center gap-2 ${getStatusColor(order.status)}`,
              children: [
                getStatusIcon(order.status),
                order.status
              ]
            }
          )
        ] })
      ] }),
      order.status.toLowerCase() === "cancelled" && order.cancel_reason && /* @__PURE__ */ jsxs("div", { className: "mb-6 bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(AlertCircle, { className: "h-5 w-5 text-red-600" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h3", { className: "font-bold text-red-900 text-sm mb-1", children: [
            "Cancellation Reason",
            order.canceller && /* @__PURE__ */ jsxs("span", { className: "text-xs font-medium text-red-600 ml-2", children: [
              "(Cancelled by",
              " ",
              order.canceller.name,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-red-700 text-sm leading-relaxed", children: [
            '"',
            order.cancel_reason,
            '"'
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8", children: [
            /* @__PURE__ */ jsxs("h2", { className: "text-lg font-extrabold text-foreground mb-6 pb-4 border-b border-border flex items-center gap-3", children: [
              /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsx(Package, { className: "h-4 w-4 text-primary" }) }),
              "Order Items"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "space-y-5", children: order.items.map((item) => {
              const productUrl = item.product?.slug ? route(
                "shop.product.show",
                item.product.slug
              ) : "#";
              const imgPath = item.product?.primary_image?.image_path ? item.product.primary_image.image_path.startsWith(
                "http"
              ) || item.product.primary_image.image_path.startsWith(
                "/storage/"
              ) ? item.product.primary_image.image_path : `/storage/${item.product.primary_image.image_path}` : `https://placehold.co/200x200/f4f5f7/111315?text=${encodeURIComponent(item.product_name[0] || "P")}`;
              return /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "flex gap-4 md:gap-5 items-center",
                  children: [
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: productUrl,
                        className: "w-18 h-18 md:w-20 md:h-20 bg-background rounded-xl overflow-hidden border border-border shrink-0 hover:border-primary transition-colors p-2",
                        children: /* @__PURE__ */ jsx(
                          "img",
                          {
                            src: imgPath,
                            alt: item.product_name,
                            className: "w-full h-full object-contain"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsx(
                        Link,
                        {
                          href: productUrl,
                          className: "hover:text-primary transition-colors",
                          children: /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground leading-snug mb-1 truncate", children: item.product_name })
                        }
                      ),
                      item.variant_name && /* @__PURE__ */ jsx("p", { className: "text-xs font-medium text-muted-foreground", children: item.variant_name }),
                      /* @__PURE__ */ jsxs("p", { className: "text-xs font-semibold text-muted-foreground mt-1", children: [
                        "৳",
                        parseFloat(
                          item.unit_price
                        ).toLocaleString(),
                        " ",
                        "× ",
                        item.quantity
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx("div", { className: "text-right shrink-0", children: /* @__PURE__ */ jsxs("p", { className: "font-extrabold text-foreground", children: [
                      "৳",
                      parseFloat(
                        item.total_price
                      ).toLocaleString()
                    ] }) })
                  ]
                },
                item.id
              );
            }) }),
            /* @__PURE__ */ jsx(Separator, { className: "my-6" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-2.5 text-sm", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
                /* @__PURE__ */ jsxs("span", { className: "font-bold text-foreground", children: [
                  "৳",
                  parseFloat(
                    order.subtotal
                  ).toLocaleString()
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsx("span", { children: "Delivery Fee" }),
                /* @__PURE__ */ jsx("span", { className: "font-bold text-emerald-600", children: "FREE" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-baseline pt-3 border-t border-border", children: [
                /* @__PURE__ */ jsx("span", { className: "text-base font-bold text-foreground", children: "Total" }),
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
            /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6", children: [
              /* @__PURE__ */ jsxs("h3", { className: "text-xs font-extrabold uppercase tracking-wider text-primary mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }),
                "Shipping Address"
              ] }),
              /* @__PURE__ */ jsxs("p", { className: "text-sm font-semibold text-foreground leading-relaxed", children: [
                order.customer_name,
                /* @__PURE__ */ jsx("br", {}),
                /* @__PURE__ */ jsx("span", { className: "font-normal text-muted-foreground", children: order.shipping_address }),
                /* @__PURE__ */ jsx("br", {}),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-foreground mt-1 inline-block", children: order.customer_phone })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6", children: [
              /* @__PURE__ */ jsxs("h3", { className: "text-xs font-extrabold uppercase tracking-wider text-primary mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(CreditCard, { className: "h-4 w-4" }),
                "Payment Info"
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("p", { className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-0.5", children: "Method" }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-foreground", children: order.payment_method === "cod" ? "Cash on Delivery" : "Online Payment" })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("p", { className: "text-[11px] font-bold text-muted-foreground uppercase tracking-wider mb-1", children: "Status" }),
                  /* @__PURE__ */ jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `rounded-full px-3 py-0.5 font-bold text-[10px] uppercase tracking-wider ${order.payment_status === "paid" ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}`,
                      children: order.payment_status
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4 space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6 md:p-7", children: [
            /* @__PURE__ */ jsx("h3", { className: "text-xs font-extrabold uppercase tracking-wider text-muted-foreground mb-6", children: "Order Timeline" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-7 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-border", children: [
              /* @__PURE__ */ jsxs("div", { className: "relative pl-9", children: [
                /* @__PURE__ */ jsx("div", { className: "absolute left-0 top-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-card shadow-xs" }),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-wide text-foreground", children: "Order Placed" }),
                /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: formatDate(order.created_at) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative pl-9", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-card shadow-xs ${[
                      "processing",
                      "shipped",
                      "delivered",
                      "completed"
                    ].includes(
                      order.status.toLowerCase()
                    ) ? "bg-emerald-500" : "bg-border"}`
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-wide text-foreground", children: "Processing" }),
                /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
                  "processing",
                  "shipped",
                  "delivered",
                  "completed"
                ].includes(
                  order.status.toLowerCase()
                ) ? "In Progress" : order.status.toLowerCase() === "cancelled" ? "Cancelled" : "Waiting" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative pl-9", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-card shadow-xs ${[
                      "shipped",
                      "delivered",
                      "completed"
                    ].includes(
                      order.status.toLowerCase()
                    ) ? "bg-emerald-500" : "bg-border"}`
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-wide text-foreground", children: "Shipped" }),
                /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
                  "shipped",
                  "delivered",
                  "completed"
                ].includes(
                  order.status.toLowerCase()
                ) ? "Out for Delivery" : "Waiting" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "relative pl-9", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: `absolute left-0 top-1 w-6 h-6 rounded-full border-4 border-card shadow-xs ${[
                      "delivered",
                      "completed"
                    ].includes(
                      order.status.toLowerCase()
                    ) ? "bg-emerald-500" : order.status.toLowerCase() === "cancelled" ? "bg-red-500" : "bg-border"}`
                  }
                ),
                /* @__PURE__ */ jsx("p", { className: "text-xs font-bold uppercase tracking-wide text-foreground", children: order.status.toLowerCase() === "cancelled" ? "Cancelled" : "Delivered" }),
                /* @__PURE__ */ jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: order.status.toLowerCase() === "cancelled" ? "Order Cancelled" : [
                  "delivered",
                  "completed"
                ].includes(
                  order.status.toLowerCase()
                ) ? "Handed to Customer" : "Waiting" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs(
              Button,
              {
                onClick: () => {
                  window.location.href = route(
                    "account.orders.invoice",
                    order.id
                  );
                },
                className: "w-full mt-8 h-12 bg-[#111315] hover:bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2",
                children: [
                  /* @__PURE__ */ jsx(Download, { className: "h-4 w-4" }),
                  "Download Invoice"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "bg-[#111315] text-white rounded-2xl p-6 md:p-7 border border-white/10", children: [
            /* @__PURE__ */ jsx("h4", { className: "font-bold text-white text-sm uppercase tracking-wider mb-2", children: "Need Help?" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-white/70 leading-relaxed mb-5", children: "If you have any questions regarding your order, please reach out to our support studio." }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-3 text-xs font-semibold", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 text-white/90", children: [
                /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsx("span", { children: "+880 1XXX-XXXXXX" })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 text-white/90", children: [
                /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsx("span", { children: "support@carmart.com" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(Dialog, { open: cancelModalOpen, onOpenChange: setCancelModalOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px] rounded-2xl", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { className: "text-xl font-extrabold", children: [
        "Cancel",
        " ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Order" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "py-3", children: [
        /* @__PURE__ */ jsx(
          Label,
          {
            htmlFor: "reason",
            className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block",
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
            className: "h-28 rounded-xl border-border focus:border-primary text-sm"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { className: "gap-2 sm:gap-2", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => setCancelModalOpen(false),
            className: "font-bold text-xs uppercase tracking-wider rounded-xl h-11",
            children: "Keep Order"
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: submitCancellation,
            className: "bg-primary hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl h-11 px-6",
            children: "Confirm Cancel"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  OrderDetails as default
};
