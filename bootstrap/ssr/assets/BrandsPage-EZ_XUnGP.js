import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useMemo } from "react";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { I as Input } from "./button-2vTAXPs7.js";
import { ChevronRight, Award, Search, ArrowRight } from "lucide-react";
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
const BrandsPage = ({ brands = [] }) => {
  const [search, setSearch] = useState("");
  const filteredBrands = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter((b) => b.name.toLowerCase().includes(q));
  }, [brands, search]);
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Official Partners | CarMart" }),
    /* @__PURE__ */ jsxs("section", { className: "bg-[#111315] text-white py-10 md:py-14 border-b border-white/10 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-20 right-0 w-80 h-80 bg-primary/15 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8 relative z-10", children: [
        /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2 text-xs md:text-sm text-white/60 mb-4", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-white transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: "All Brands" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-primary", children: [
              /* @__PURE__ */ jsx(Award, { className: "h-3.5 w-3.5" }),
              "Official Partners (",
              brands.length,
              ")"
            ] }),
            /* @__PURE__ */ jsxs("h1", { className: "text-3xl md:text-5xl font-black uppercase italic tracking-tight", children: [
              "Trusted Automotive",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Brands" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-white/70 text-sm md:text-base max-w-2xl", children: "Explore genuine car accessories, lighting, dash cameras, and detailing care from global brands available in Bangladesh." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "relative w-full md:w-80", children: [
            /* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "search",
                value: search,
                onChange: (e) => setSearch(e.target.value),
                placeholder: "Filter brands by name...",
                className: "pl-10 h-11 bg-white/5 border-white/15 text-white placeholder:text-white/45 rounded-xl focus-visible:ring-primary"
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-10 md:py-14 bg-background min-h-[50vh]", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: filteredBrands.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-16 bg-card rounded-3xl border border-dashed border-border", children: [
      /* @__PURE__ */ jsx("p", { className: "text-lg font-bold text-foreground", children: "No matching brands found" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try clearing your search filter to view all partners." })
    ] }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6", children: filteredBrands.map((brand) => /* @__PURE__ */ jsxs(
      Link,
      {
        href: route("shop.brand", brand.slug),
        className: "group bg-card rounded-2xl border border-border p-5 hover:border-primary/40 hover:shadow-lg transition-all flex flex-col justify-between gap-4",
        children: [
          /* @__PURE__ */ jsx("div", { className: "h-24 w-full rounded-xl bg-background/70 border border-border/60 flex items-center justify-center p-4 overflow-hidden", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: brand.logo ? brand.logo.startsWith("http") || brand.logo.startsWith("/storage/") ? brand.logo : `/storage/${brand.logo}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=f4f5f7&color=dc2626&bold=true`,
              alt: brand.name,
              width: 120,
              height: 80,
              loading: "lazy",
              decoding: "async",
              className: "max-h-16 max-w-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
            }
          ) }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2 pt-1 border-t border-border/60", children: [
            /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsx("h2", { className: "text-sm md:text-base font-black text-foreground group-hover:text-primary transition-colors uppercase tracking-tight truncate", children: brand.name }),
              typeof brand.products_count === "number" && /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-muted-foreground font-medium", children: [
                brand.products_count,
                " Products"
              ] })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "w-8 h-8 rounded-full bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shrink-0", children: /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" }) })
          ] })
        ]
      },
      brand.id
    )) }) }) })
  ] });
};
export {
  BrandsPage as default
};
