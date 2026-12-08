import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
import { ChevronRight } from "lucide-react";
import "react";
import "./button-2vTAXPs7.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
import "./badge-B8ph6SKh.js";
const NewArrivalsPage = ({ products }) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "New Arrivals | CarMart" }),
    /* @__PURE__ */ jsx("div", { className: "py-8 md:py-12 bg-background min-h-[65vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 bg-card p-5 rounded-2xl border border-border shadow-sm", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: "New Arrivals" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground mt-1", children: "Discover our latest curated automotive accessories and detailing essentials." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold", children: "New Arrivals" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5", children: products.data.length > 0 ? products.data.map((product) => /* @__PURE__ */ jsx(
        ProductCard,
        {
          product
        },
        product.id
      )) : /* @__PURE__ */ jsx("div", { className: "col-span-full py-20 text-center bg-card rounded-2xl border border-dashed border-border", children: /* @__PURE__ */ jsx("h4", { className: "text-lg font-bold text-foreground", children: "No products found" }) }) }),
      products.data.length > 0 && products.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-12 flex justify-center gap-2 flex-wrap", children: products.links.map((link, i) => /* @__PURE__ */ jsx(
        Link,
        {
          href: link.url || "#",
          dangerouslySetInnerHTML: {
            __html: link.label
          },
          className: `px-3.5 py-2 rounded-xl font-bold text-xs md:text-sm transition-all ${link.active ? "bg-primary text-white shadow-sm" : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"} ${!link.url && "opacity-50 pointer-events-none"}`
        },
        i
      )) })
    ] }) })
  ] });
};
export {
  NewArrivalsPage as default
};
