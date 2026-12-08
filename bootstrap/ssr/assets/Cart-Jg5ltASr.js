import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { router, Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { ShoppingBag, ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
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
import "@radix-ui/react-scroll-area";
import "axios";
function Cart({ cart }) {
  useToast();
  const { user } = useAuth();
  const [loginOpen, setLoginOpen] = useState(true);
  const items = cart?.items || [];
  if (!user) {
    return /* @__PURE__ */ jsxs(ShopLayout, { children: [
      /* @__PURE__ */ jsx(SeoHead, { title: "Shopping Cart | CarMart", robots: "noindex, nofollow" }),
      /* @__PURE__ */ jsxs("div", { className: "min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4", children: [
        /* @__PURE__ */ jsx(ShoppingBag, { className: "h-16 w-16 text-gray-200" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black text-foreground uppercase", children: "Sign in to view your cart" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-bold max-w-sm uppercase text-xs tracking-widest", children: "Please log in with your phone number or password to access your shopping cart." }),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: () => router.visit(route("login")),
            className: "mt-4 bg-primary hover:bg-[#111315] text-white px-10 py-7 rounded-2xl font-black uppercase italic tracking-tighter shadow-xl shadow-primary/20",
            children: "Sign In Now"
          }
        )
      ] })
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
    /* @__PURE__ */ jsx(SeoHead, { title: "Shopping Cart | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "bg-[#DFE0E2] py-6 md:py-12 min-h-screen", children: /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 mb-8", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/",
            className: "p-2 hover:bg-white/50 rounded-full transition-all text-foreground",
            children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-6 w-6 stroke-[3px]" })
          }
        ),
        /* @__PURE__ */ jsxs("h1", { className: "text-3xl md:text-5xl font-black italic uppercase tracking-tighter", children: [
          "Your ",
          /* @__PURE__ */ jsx("span", { className: "text-primary italic", children: "Cart" })
        ] })
      ] }),
      items.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-[3rem] p-12 text-center shadow-xl border border-white/20", children: [
        /* @__PURE__ */ jsx("div", { className: "w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsx(ShoppingBag, { className: "h-12 w-12 text-primary" }) }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black uppercase italic tracking-tight text-foreground mb-2", children: "Your cart is empty" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-bold uppercase text-[10px] tracking-widest mb-8", children: "Looks like you haven't added anything to your cart yet." }),
        /* @__PURE__ */ jsx(
          Button,
          {
            asChild: true,
            className: "bg-primary hover:bg-[#111315] text-white px-10 py-7 rounded-2xl font-black italic uppercase tracking-tighter shadow-lg shadow-primary/20",
            children: /* @__PURE__ */ jsx(Link, { href: "/", children: "Start Shopping" })
          }
        )
      ] }) : /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          items.map((item) => /* @__PURE__ */ jsxs(
            "div",
            {
              className: "bg-white rounded-[2.5rem] p-4 md:p-6 shadow-sm flex gap-4 md:gap-6 items-center relative group",
              children: [
                /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: route("shop.product.show", item.slug),
                    className: "w-28 h-28 md:w-36 md:h-36 bg-[#F3F4F6] rounded-[2rem] overflow-hidden shrink-0 border border-transparent hover:border-primary/20 transition-all p-2",
                    children: /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: item.image || `https://placehold.co/200x200?text=${item.name}`,
                        alt: item.name,
                        className: "w-full h-full object-contain"
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "max-w-xs", children: [
                    /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: route("shop.product.show", item.slug),
                        className: "font-black text-sm md:text-xl hover:text-primary transition-colors leading-tight block mb-1 uppercase tracking-tight",
                        children: item.name
                      }
                    ),
                    item.variant_name && /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-[0.15em] mb-2", children: item.variant_name }),
                    /* @__PURE__ */ jsxs("p", { className: "text-primary font-black text-lg", children: [
                      "৳",
                      parseFloat(item.price).toLocaleString()
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-end justify-between self-stretch md:self-center", children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center bg-[#D1D5DB] rounded-full p-1 shadow-inner mb-4", children: [
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          className: "h-8 w-8 flex items-center justify-center hover:bg-white rounded-full transition-all text-gray-600 active:scale-95",
                          onClick: () => updateQuantity(item.id, item.quantity - 1),
                          children: /* @__PURE__ */ jsx(Minus, { className: "h-4 w-4 stroke-[3px]" })
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { className: "w-10 text-center font-black text-sm text-gray-800", children: item.quantity }),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          className: "h-8 w-8 flex items-center justify-center hover:bg-white rounded-full transition-all text-gray-600 active:scale-95",
                          onClick: () => updateQuantity(item.id, item.quantity + 1),
                          children: /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4 stroke-[3px]" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxs("p", { className: "font-black text-lg text-foreground leading-none", children: [
                        "৳",
                        (item.price * item.quantity).toLocaleString()
                      ] }),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => removeItem(item.id),
                          className: "p-2 bg-gray-50 hover:bg-red-50 text-muted-foreground hover:text-red-500 rounded-full transition-all shadow-sm border border-transparent hover:border-red-100",
                          children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 md:h-5 md:w-5" })
                        }
                      )
                    ] })
                  ] })
                ] })
              ]
            },
            item.id
          )),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center px-2 py-4", children: [
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: "/",
                className: "bg-white hover:bg-gray-50 text-foreground px-6 py-3 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-2 shadow-md transition-all active:scale-95",
                children: [
                  /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4 stroke-[3px]" }),
                  "Continue Shopping"
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: clearCart,
                className: "text-xs font-black text-gray-600 hover:text-red-600 transition-colors uppercase tracking-[0.2em]",
                children: "Clear Cart"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-[3.5rem] p-8 md:p-10 shadow-2xl relative overflow-hidden group", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" }),
          /* @__PURE__ */ jsxs("h3", { className: "text-2xl md:text-3xl font-black italic uppercase italic mb-8", children: [
            "Order ",
            /* @__PURE__ */ jsx("span", { className: "text-primary italic", children: "Summary" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-5 mb-10", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground font-black uppercase text-[10px] md:text-xs tracking-[0.2em]", children: [
              /* @__PURE__ */ jsxs("span", { children: [
                "Subtotal (",
                cart.count,
                " items)"
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "text-foreground", children: [
                "৳",
                cart.total.toLocaleString()
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground font-black uppercase text-[10px] md:text-xs tracking-[0.2em]", children: [
              /* @__PURE__ */ jsx("span", { children: "Shipping" }),
              /* @__PURE__ */ jsx("span", { className: "text-[#00a651] font-black", children: "FREE" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "h-[2px] bg-muted/30 my-4" }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
              /* @__PURE__ */ jsx("span", { className: "text-xl md:text-2xl font-black italic uppercase tracking-tight", children: "Total" }),
              /* @__PURE__ */ jsxs("span", { className: "text-3xl md:text-4xl font-black text-primary italic", children: [
                "৳",
                cart.total.toLocaleString()
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            Button,
            {
              asChild: true,
              className: "w-full bg-black hover:bg-primary text-white py-10 rounded-[2rem] text-xl font-black transition-all shadow-2xl shadow-gray-200 group relative overflow-hidden",
              children: /* @__PURE__ */ jsxs(
                Link,
                {
                  href: route("checkout.index"),
                  className: "flex items-center justify-center w-full h-full",
                  children: [
                    /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "CHECKOUT NOW" }),
                    /* @__PURE__ */ jsx(ShoppingBag, { className: "ml-3 h-6 w-6 relative z-10 transition-transform group-hover:-translate-y-2" })
                  ]
                }
              )
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "mt-8 flex flex-col gap-3", children: /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground/60 font-black text-center uppercase tracking-[0.3em] leading-relaxed", children: "Secure Checkout powered by SSLCommerz" }) })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Cart as default
};
