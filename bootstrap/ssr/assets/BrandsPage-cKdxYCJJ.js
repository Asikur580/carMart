import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-BBAcxgbO.js";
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
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
const BrandsPage = ({ brands }) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Official Partners | CarMart" }),
    /* @__PURE__ */ jsx("div", { className: "bg-[#F8F9FA] py-8 border-b", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-4", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary", children: "Home" }),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "All Brands" })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-black text-foreground uppercase italic tracking-tighter", children: "Our Official Brands" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-medium mt-1", children: "We partner with the world's leading car accessory and maintenance brands." })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "py-12 bg-card", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-8", children: brands.map((brand) => /* @__PURE__ */ jsxs(
      Link,
      {
        href: route("shop.brand", brand.slug),
        className: "flex flex-col items-center group",
        children: [
          /* @__PURE__ */ jsx("div", { className: "w-24 h-24 rounded-full border border-border bg-card p-3 mb-4 shadow-sm group-hover:shadow-md transition-all flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: brand.logo ? brand.logo.startsWith(
                "http"
              ) || brand.logo.startsWith(
                "/storage/"
              ) ? brand.logo : `/storage/${brand.logo}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=f9fafb&color=ff4e00&bold=true`,
              alt: brand.name,
              className: "max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
            }
          ) }),
          /* @__PURE__ */ jsx("span", { className: "text-[14px] font-bold text-center text-foreground group-hover:text-primary transition-colors uppercase tracking-tight", children: brand.name })
        ]
      },
      brand.id
    )) }) }) })
  ] });
};
export {
  BrandsPage as default
};
