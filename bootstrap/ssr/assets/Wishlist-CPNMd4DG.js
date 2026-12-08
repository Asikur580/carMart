import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { Heart, ArrowRight, Trash2, ShoppingCart } from "lucide-react";
import { B as Button } from "./button-2vTAXPs7.js";
import "react";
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
function Wishlist({
  wishlistItems
}) {
  const getImageUrl = (item) => {
    const raw = item.product.primary_image?.image_path || item.product.variants?.[0]?.primary_image?.image_path;
    if (!raw) {
      return `https://placehold.co/600x450/f4f5f7/111315?text=${encodeURIComponent(item.product.name)}`;
    }
    if (raw.startsWith("http") || raw.startsWith("/")) return raw;
    return `/storage/${raw}`;
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "My Wishlist | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "bg-background min-h-[70vh] py-8 md:py-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: "My Saved Wishlist" }),
        /* @__PURE__ */ jsxs("span", { className: "px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-bold text-muted-foreground", children: [
          wishlistItems.length,
          " Saved Items"
        ] })
      ] }),
      wishlistItems.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-20 bg-card rounded-2xl border border-dashed border-border max-w-2xl mx-auto px-4 shadow-sm", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-background border border-border rounded-2xl flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsx(Heart, { className: "h-8 w-8 text-primary" }) }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-extrabold text-foreground mb-2", children: "Your wishlist is empty" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-8", children: "Save accessories and parts you love to quickly revisit them later." }),
        /* @__PURE__ */ jsx(Link, { href: "/", children: /* @__PURE__ */ jsxs(Button, { className: "bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-xl font-bold text-xs uppercase tracking-wider gap-2", children: [
          "Explore Products",
          /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
        ] }) })
      ] }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: wishlistItems.map((item) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-300 relative flex flex-col",
          children: [
            /* @__PURE__ */ jsx(
              Link,
              {
                method: "delete",
                href: route(
                  "wishlist.destroy",
                  item.id
                ),
                as: "button",
                "aria-label": "Remove from wishlist",
                className: "absolute top-3 right-3 z-10 w-9 h-9 bg-card/90 backdrop-blur-sm border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all shadow-xs",
                children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
              }
            ),
            /* @__PURE__ */ jsx(
              Link,
              {
                href: route(
                  "shop.product.show",
                  item.product.slug
                ),
                className: "block aspect-[4/3] overflow-hidden bg-background p-4 border-b border-border/60",
                children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: getImageUrl(item),
                    alt: item.product.name,
                    className: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "p-5 flex-1 flex flex-col justify-between gap-4", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-[11px] font-bold text-primary uppercase tracking-wider mb-1", children: item.product.category?.name || "CarMart Studio" }),
                /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: route(
                      "shop.product.show",
                      item.product.slug
                    ),
                    children: /* @__PURE__ */ jsx("h3", { className: "text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2", children: item.product.name })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4 pt-3 border-t border-border", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("span", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block", children: "Price" }),
                  /* @__PURE__ */ jsxs("span", { className: "text-lg font-extrabold text-foreground", children: [
                    "৳",
                    Number(
                      item.product.base_price
                    ).toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxs(
                  Link,
                  {
                    method: "post",
                    href: route("cart.store"),
                    data: {
                      product_id: item.product.id,
                      quantity: 1
                    },
                    as: "button",
                    "aria-label": "Add to cart",
                    className: "h-10 px-4 bg-[#111315] hover:bg-primary text-white rounded-xl flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors shadow-xs",
                    children: [
                      /* @__PURE__ */ jsx(ShoppingCart, { className: "h-4 w-4" }),
                      "Add"
                    ]
                  }
                )
              ] })
            ] })
          ]
        },
        item.id
      )) })
    ] }) })
  ] });
}
export {
  Wishlist as default
};
