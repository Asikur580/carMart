import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Link, router } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout, a as Sheet, b as SheetTrigger, c as SheetContent, d as SheetHeader, e as SheetTitle, f as SheetDescription } from "./ShopLayout-DJPs5wk3.js";
import { t as trackEcommerceEvent, b as toGa4Item, D as DropdownMenu, c as DropdownMenuTrigger, d as DropdownMenuContent, e as DropdownMenuLabel, f as DropdownMenuSeparator, g as DropdownMenuItem } from "./FlashHandler-BtZAzn05.js";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
import { ChevronRight, ArrowUpDown, SlidersHorizontal, Filter } from "lucide-react";
import { B as Button } from "./button-2vTAXPs7.js";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./badge-B8ph6SKh.js";
import "@radix-ui/react-slot";
const BrandProductsPage = (props) => {
  const brand = props?.brand || {};
  const products = props?.products || { data: [], links: [], total: 0 };
  const filters = props?.filters || {};
  const [minPrice, setMinPrice] = useState(
    () => filters?.min_price ? String(filters.min_price) : ""
  );
  const [maxPrice, setMaxPrice] = useState(
    () => filters?.max_price ? String(filters.max_price) : ""
  );
  const [currentSort, setCurrentSort] = useState(
    () => filters?.sort ? String(filters.sort) : "default"
  );
  const applyFilters = () => {
    try {
      const slug = brand?.slug || "";
      if (!slug) return;
      const params = {};
      if (minPrice) params.min_price = minPrice;
      if (maxPrice) params.max_price = maxPrice;
      if (currentSort && currentSort !== "default")
        params.sort = currentSort;
      router.get(route("shop.brand", slug), params, {
        preserveState: true,
        preserveScroll: true
      });
    } catch (e) {
      console.error("Error applying filters:", e);
    }
  };
  const handleSortChange = (value) => {
    setCurrentSort(value);
  };
  useEffect(() => {
    if (currentSort !== (filters?.sort || "default")) {
      applyFilters();
    }
  }, [currentSort]);
  const clearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    router.get(route("shop.brand", brand.slug), {}, {
      preserveState: false,
      preserveScroll: true
    });
  };
  const filterContent = /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    (filters?.min_price || filters?.max_price) && /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        onClick: clearFilters,
        className: "w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-50 font-bold border border-red-100 rounded-xl py-6 underline underline-offset-4",
        children: "Clear All Filters"
      }
    ),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-black text-foreground uppercase tracking-tight mb-4 border-b pb-2", children: "Filter By Price" }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold", children: "৳" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "number",
                placeholder: "Min",
                value: minPrice,
                onChange: (e) => setMinPrice(e.target.value),
                className: "w-full pl-7 pr-3 py-2 border-border rounded-lg text-sm focus:ring-[#FF4E00] focus:border-primary bg-muted/30"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-bold", children: "-" }),
          /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold", children: "৳" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "number",
                placeholder: "Max",
                value: maxPrice,
                onChange: (e) => setMaxPrice(e.target.value),
                className: "w-full pl-7 pr-3 py-2 border-border rounded-lg text-sm focus:ring-[#FF4E00] focus:border-primary bg-muted/30"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: applyFilters,
            className: "w-full bg-primary text-white py-2.5 rounded-lg text-sm font-black hover:bg-primary/90 transition-all shadow-lg shadow-primary/20",
            children: "Apply Filters"
          }
        )
      ] })
    ] })
  ] });
  const SortOptions = [
    { label: "Default Sorting", value: "default" },
    { label: "Newest First", value: "newest" },
    { label: "Price: Low to High", value: "price_low" },
    { label: "Price: High to Low", value: "price_high" }
  ];
  useEffect(() => {
    if (products?.data?.length) {
      trackEcommerceEvent("view_item_list", {
        item_list_name: brand.name,
        items: products.data.slice(0, 12).map((p) => toGa4Item(p, 1))
      });
    }
  }, [brand.id]);
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: `${brand.name} | CarMart` }),
    /* @__PURE__ */ jsxs("div", { className: "hidden lg:block bg-[#111315] text-white py-10 border-b border-white/10 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-20 right-0 w-72 h-72 bg-primary/15 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8 relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-white/60 mb-5", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-white transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("shop.all-brands"),
              className: "hover:text-white transition-colors",
              children: "Brands"
            }
          ),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx("span", { className: "text-white font-semibold", children: brand.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row gap-6 items-start md:items-center justify-between", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
            /* @__PURE__ */ jsx("div", { className: "w-24 h-24 rounded-2xl bg-white border border-white/15 shadow-lg flex items-center justify-center p-3 shrink-0 overflow-hidden", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: brand.logo ? brand.logo.startsWith("http") || brand.logo.startsWith("/storage/") ? brand.logo : `/storage/${brand.logo}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=f4f5f7&color=dc2626&bold=true`,
                alt: brand.name,
                width: 96,
                height: 96,
                className: "max-w-full max-h-full object-contain"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-black uppercase tracking-[0.2em] text-primary", children: "Official Brand Store" }),
              /* @__PURE__ */ jsxs("h1", { className: "text-3xl md:text-4xl font-black text-white uppercase italic tracking-tight mt-0.5", children: [
                brand.name,
                " Products"
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-white/70 font-medium mt-1.5 max-w-3xl text-sm md:text-base", children: brand.description || `Explore authentic car accessories and care gear from ${brand.name} in Bangladesh.` })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white/80 shrink-0", children: [
            products.total,
            " Products"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lg:hidden sticky top-16 z-30 bg-card border-b px-4 py-4 shadow-sm transform-gpu translate-z-0", children: [
      /* @__PURE__ */ jsx("p", { className: "text-lg font-black text-foreground mb-4", children: brand.name }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxs(DropdownMenu, { children: [
          /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "outline",
              className: "flex-1 bg-card border-border text-[#333] font-bold h-10 rounded-lg flex items-center justify-center gap-2",
              children: [
                "Sort ",
                /* @__PURE__ */ jsx(ArrowUpDown, { className: "h-4 w-4" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "start", className: "w-56", children: [
            /* @__PURE__ */ jsx(DropdownMenuLabel, { children: "Sort Options" }),
            /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
            SortOptions.map((opt) => /* @__PURE__ */ jsx(
              DropdownMenuItem,
              {
                onClick: () => handleSortChange(opt.value),
                className: `font-bold ${currentSort === opt.value ? "text-primary bg-primary/5" : ""}`,
                children: opt.label
              },
              opt.value
            ))
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Sheet, { children: [
          /* @__PURE__ */ jsx(SheetTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { className: "flex-1 bg-primary hover:bg-primary/90 text-white font-black h-10 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/20", children: [
            "Filter",
            " ",
            /* @__PURE__ */ jsx(SlidersHorizontal, { className: "h-4 w-4" })
          ] }) }),
          /* @__PURE__ */ jsxs(
            SheetContent,
            {
              side: "right",
              className: "w-[300px] sm:w-[400px] overflow-y-auto",
              children: [
                /* @__PURE__ */ jsxs(SheetHeader, { className: "mb-6", children: [
                  /* @__PURE__ */ jsxs(SheetTitle, { className: "text-left flex items-center gap-2 font-black", children: [
                    /* @__PURE__ */ jsx(Filter, { className: "h-5 w-5 text-primary" }),
                    " ",
                    "FILTERS"
                  ] }),
                  /* @__PURE__ */ jsxs(SheetDescription, { className: "text-left", children: [
                    "Refine your results for ",
                    brand.name,
                    "."
                  ] })
                ] }),
                filterContent
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "py-6 lg:py-12 bg-background min-h-screen", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row gap-8", children: [
      /* @__PURE__ */ jsx("aside", { className: "hidden lg:block w-72 shrink-0", children: filterContent }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex flex-col sm:flex-row sm:items-center justify-between mb-8 bg-card p-4 rounded-2xl border border-border gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-sm font-bold text-card-foreground", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: products.data.length }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: products.total }),
            " ",
            "results for",
            " ",
            /* @__PURE__ */ jsxs("span", { className: "italic", children: [
              '"',
              brand.name,
              '"'
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs font-black text-muted-foreground uppercase tracking-wider", children: "Sort By:" }),
            /* @__PURE__ */ jsx(
              "select",
              {
                value: currentSort,
                onChange: (e) => handleSortChange(e.target.value),
                className: "border-border bg-background rounded-lg text-sm font-bold text-foreground focus:ring-primary focus:border-primary cursor-pointer h-9 px-3",
                children: SortOptions.map((opt) => /* @__PURE__ */ jsx(
                  "option",
                  {
                    value: opt.value,
                    children: opt.label
                  },
                  opt.value
                ))
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6", children: products.data.length > 0 ? products.data.map((product) => /* @__PURE__ */ jsx(
          ProductCard,
          {
            product
          },
          product.id
        )) : /* @__PURE__ */ jsxs("div", { className: "col-span-full py-20 text-center bg-muted rounded-3xl border border-dashed border-border px-4", children: [
          /* @__PURE__ */ jsx("h4", { className: "text-xl font-bold text-muted-foreground", children: "No products found for this brand" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Try adjusting your filters." })
        ] }) }),
        products.data.length > 0 && products.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-12 md:mt-16 flex justify-center gap-2 flex-wrap", children: products.links.map((link, i) => /* @__PURE__ */ jsx(
          Link,
          {
            href: link.url || "#",
            dangerouslySetInnerHTML: {
              __html: link.label
            },
            className: `px-3 md:px-4 py-2 rounded-lg font-bold text-[13px] md:text-sm transition-all ${link.active ? "bg-primary text-white shadow-lg shadow-primary/25" : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"} ${!link.url && "opacity-50 cursor-not-allowed"}`
          },
          i
        )) })
      ] })
    ] }) }) })
  ] });
};
export {
  BrandProductsPage as default
};
