import { jsxs, jsx } from "react/jsx-runtime";
import { router, Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { ShoppingBag, ArrowLeft, Minus, Plus, Trash2, ArrowRight, ShieldCheck } from "lucide-react";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import "react";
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
import "axios";
function Cart({ cart }) {
  const { user } = useAuth();
  const items = cart?.items || [];
  if (!user) {
    return /* @__PURE__ */ jsxs(ShopLayout, { children: [
      /* @__PURE__ */ jsx(
        SeoHead,
        {
          title: "Shopping Cart | CarMart",
          robots: "noindex, nofollow"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "bg-background min-h-[70vh] flex items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-sm", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsx(ShoppingBag, { className: "h-8 w-8 text-primary" }) }),
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-extrabold text-foreground tracking-tight mb-2", children: "Sign in to view your cart" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Please log in with your phone number or password to access your shopping cart." }),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: () => router.visit(route("login")),
            className: "w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold uppercase tracking-wider text-xs",
            children: "Sign In Now"
          }
        )
      ] }) })
    ] });
  }
  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;
    router.patch(
      route("cart.update", id),
      { quantity: newQty },
      {
        preserveScroll: true,
        onSuccess: () => {
        }
      }
    );
  };
  const removeItem = (id) => {
    router.delete(route("cart.destroy", id), {
      preserveScroll: true,
      onSuccess: () => {
      }
    });
  };
  const clearCart = () => {
    if (confirm("Are you sure you want to clear your cart?")) {
      router.post(
        route("cart.clear"),
        {},
        {
          preserveScroll: true,
          onSuccess: () => {
          }
        }
      );
    }
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(
      SeoHead,
      {
        title: "Shopping Cart | CarMart",
        robots: "noindex, nofollow"
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "bg-background py-8 md:py-12 min-h-[70vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx(
            Link,
            {
              href: "/",
              className: "h-10 w-10 rounded-xl bg-card border border-border hover:border-primary flex items-center justify-center text-foreground transition-colors",
              children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: "Your Shopping Cart" })
        ] }),
        items.length > 0 && /* @__PURE__ */ jsxs("span", { className: "px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-bold text-muted-foreground", children: [
          cart.count || items.length,
          " Items"
        ] })
      ] }),
      items.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-12 text-center shadow-sm border border-border max-w-2xl mx-auto", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-background border border-border rounded-2xl flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsx(ShoppingBag, { className: "h-8 w-8 text-primary" }) }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-extrabold tracking-tight text-foreground mb-2", children: "Your cart is empty" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-8", children: "Looks like you haven't added anything to your cart yet." }),
        /* @__PURE__ */ jsx(
          Button,
          {
            asChild: true,
            className: "h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold uppercase tracking-wider text-xs",
            children: /* @__PURE__ */ jsx(Link, { href: "/", children: "Start Shopping" })
          }
        )
      ] }) : /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 space-y-4", children: [
          items.map((item) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: "bg-card rounded-2xl border border-border p-4 md:p-5 shadow-xs flex flex-col sm:flex-row gap-4 md:gap-5 sm:items-center justify-between",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 min-w-0", children: [
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: route(
                        "shop.product.show",
                        item.slug
                      ),
                      className: "w-24 h-24 md:w-28 md:h-28 bg-background rounded-xl overflow-hidden shrink-0 border border-border/70 p-2",
                      children: /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: item.image || `https://placehold.co/200x200/f4f5f7/111315?text=${encodeURIComponent(item.name)}`,
                          alt: item.name,
                          className: "w-full h-full object-contain"
                        }
                      )
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: route(
                          "shop.product.show",
                          item.slug
                        ),
                        className: "font-bold text-sm md:text-base text-foreground hover:text-primary transition-colors leading-snug line-clamp-2",
                        children: item.name
                      }
                    ),
                    item.variant_name && /* @__PURE__ */ jsx("p", { className: "text-xs font-medium text-muted-foreground mt-1", children: item.variant_name }),
                    /* @__PURE__ */ jsxs("p", { className: "text-primary font-bold text-sm md:text-base mt-1.5", children: [
                      "৳",
                      parseFloat(
                        item.price
                      ).toLocaleString()
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between sm:justify-end gap-4 md:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-border", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center bg-background border border-border rounded-xl p-1", children: [
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Decrease quantity",
                        className: "h-8 w-8 flex items-center justify-center hover:bg-card rounded-lg transition-colors text-foreground",
                        onClick: () => updateQuantity(
                          item.id,
                          item.quantity - 1
                        ),
                        children: /* @__PURE__ */ jsx(Minus, { className: "h-3.5 w-3.5" })
                      }
                    ),
                    /* @__PURE__ */ jsx("span", { className: "w-9 text-center font-bold text-sm text-foreground", children: item.quantity }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        "aria-label": "Increase quantity",
                        className: "h-8 w-8 flex items-center justify-center hover:bg-card rounded-lg transition-colors text-foreground",
                        onClick: () => updateQuantity(
                          item.id,
                          item.quantity + 1
                        ),
                        children: /* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("p", { className: "font-extrabold text-base md:text-lg text-foreground min-w-[85px] text-right", children: [
                    "৳",
                    (item.price * item.quantity).toLocaleString()
                  ] }),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Remove item",
                      onClick: () => removeItem(item.id),
                      className: "p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors",
                      children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                    }
                  )
                ] })
              ]
            },
            item.id
          )),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center pt-2", children: [
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/",
                className: "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border text-xs font-bold text-foreground hover:border-primary hover:text-primary transition-colors shadow-xs",
                children: [
                  /* @__PURE__ */ jsx(ArrowLeft, { className: "h-3.5 w-3.5" }),
                  "Continue Shopping"
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                onClick: clearCart,
                className: "text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider",
                children: "Clear Cart"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 md:p-7 shadow-sm lg:sticky lg:top-24 space-y-6", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-lg font-extrabold text-foreground tracking-tight pb-3 border-b border-border", children: "Order Summary" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsxs("span", { children: [
                "Subtotal (",
                cart.count,
                " items)"
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "font-bold text-foreground", children: [
                "৳",
                cart.total.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
              /* @__PURE__ */ jsx("span", { children: "Shipping" }),
              /* @__PURE__ */ jsx("span", { className: "font-bold text-emerald-600", children: "FREE" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "border-t border-border pt-3 flex justify-between items-baseline", children: [
              /* @__PURE__ */ jsx("span", { className: "font-bold text-base text-foreground", children: "Total" }),
              /* @__PURE__ */ jsxs("span", { className: "text-2xl font-black text-primary", children: [
                "৳",
                cart.total.toLocaleString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            Button,
            {
              asChild: true,
              className: "w-full h-12 bg-primary hover:bg-[#111315] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm",
              children: /* @__PURE__ */ jsxs(
                Link,
                {
                  href: route("checkout.index"),
                  className: "flex items-center justify-center gap-2",
                  children: [
                    /* @__PURE__ */ jsx("span", { children: "Proceed to Checkout" }),
                    /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4 text-emerald-600 shrink-0" }),
            /* @__PURE__ */ jsx("span", { children: "Secure Checkout powered by SSLCommerz" })
          ] })
        ] }) })
      ] })
    ] }) })
  ] });
}
export {
  Cart as default
};
