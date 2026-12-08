import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-BBAcxgbO.js";
import { Heart, ArrowRight, Trash2, ShoppingCart } from "lucide-react";
import { B as Button } from "./button-2vTAXPs7.js";
import "react";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-Dr8sWV7A.js";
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
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "My Wishlist | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "bg-card min-h-screen py-12 px-4 md:px-6 lg:px-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12", children: [
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-5xl font-black italic tracking-tighter text-foreground", children: [
          "My",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Wishlist" })
        ] }) }),
        /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground font-bold", children: [
          wishlistItems.length,
          " items saved"
        ] })
      ] }),
      wishlistItems.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-24 bg-muted rounded-[40px] border-2 border-dashed border-border", children: [
        /* @__PURE__ */ jsx("div", { className: "w-24 h-24 bg-card rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-black/5", children: /* @__PURE__ */ jsx(Heart, { className: "h-10 w-10 text-muted-foreground" }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-black italic text-foreground mb-2", children: "Your wishlist is empty" }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-medium mb-8", children: "Save items you love to build your dream fleet." }),
        /* @__PURE__ */ jsx(Link, { href: "/", children: /* @__PURE__ */ jsxs(Button, { className: "bg-primary hover:bg-orange-600 text-white h-14 px-8 rounded-2xl font-black gap-2 transition-all active:scale-95 shadow-xl shadow-orange-500/20", children: [
          "Explore Products",
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "h-5 w-5" })
        ] }) })
      ] }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8", children: wishlistItems.map((item) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group bg-card rounded-[32px] overflow-hidden border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-[#FF4E00]/10 transition-all duration-500 relative",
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
                className: "absolute top-4 right-4 z-10 w-10 h-10 bg-card/90 backdrop-blur-md rounded-full flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-card transition-all shadow-lg active:scale-9",
                children: /* @__PURE__ */ jsx(Trash2, { className: "h-5 w-5" })
              }
            ),
            /* @__PURE__ */ jsx(
              Link,
              {
                href: route(
                  "shop.product.show",
                  item.product.slug
                ),
                className: "block aspect-[4/3] overflow-hidden bg-muted",
                children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: item.product.primary_image?.image_path ? `${item.product.primary_image.image_path}` : `${item.product.variants[0].primary_image.image_path}`,
                    alt: item.product.name,
                    className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
              /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-primary uppercase tracking-widest mb-1", children: item.product.category?.name || "Premium Car" }),
              /* @__PURE__ */ jsx(
                Link,
                {
                  href: route(
                    "shop.product.show",
                    item.product.slug
                  ),
                  children: /* @__PURE__ */ jsx("h3", { className: "text-xl font-black italic tracking-tight text-foreground mb-4 group-hover:text-primary transition-colors line-clamp-1", children: item.product.name })
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-wider", children: "Price" }),
                  /* @__PURE__ */ jsxs("span", { className: "text-2xl font-black italic text-foreground", children: [
                    "$",
                    Number(
                      item.product.base_price
                    ).toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsx(
                  Link,
                  {
                    method: "post",
                    href: route("cart.store"),
                    data: {
                      product_id: item.product.id,
                      quantity: 1
                    },
                    as: "button",
                    className: "w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center hover:bg-primary transition-all active:scale-95 shadow-lg shadow-black/10 hover:shadow-[#FF4E00]/20",
                    children: /* @__PURE__ */ jsx(ShoppingCart, { className: "h-5 w-5" })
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
