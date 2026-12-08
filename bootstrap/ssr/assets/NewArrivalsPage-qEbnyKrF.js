import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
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
    /* @__PURE__ */ jsx("div", { className: "bg-[#F8F9FA] py-8 border-b", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-4", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary", children: "Home" }),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "New Arrivals" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black text-foreground uppercase italic tracking-tighter", children: "New Arrivals" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-medium mt-1", children: "Discover our latest collection of premium car accessories." })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "py-12 bg-card", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6", children: products.data.length > 0 ? products.data.map((product) => /* @__PURE__ */ jsx(
        ProductCard,
        {
          product
        },
        product.id
      )) : /* @__PURE__ */ jsx("div", { className: "col-span-full py-20 text-center bg-muted rounded-3xl border border-dashed border-border", children: /* @__PURE__ */ jsx("h4", { className: "text-xl font-bold text-muted-foreground", children: "No products found" }) }) }),
      products.data.length > 0 && products.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-16 flex justify-center gap-2", children: products.links.map((link, i) => /* @__PURE__ */ jsx(
        Link,
        {
          href: link.url || "#",
          dangerouslySetInnerHTML: {
            __html: link.label
          },
          className: `px-4 py-2 rounded-lg font-bold text-sm transition-all ${link.active ? "bg-primary text-white shadow-lg shadow-primary/25" : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"} ${!link.url && "opacity-50 cursor-not-allowed"}`
        },
        i
      )) })
    ] }) })
  ] });
};
export {
  NewArrivalsPage as default
};
