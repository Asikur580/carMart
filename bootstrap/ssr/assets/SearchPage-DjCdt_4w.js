import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Link, router } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout, a as Sheet, b as SheetTrigger, c as SheetContent, d as SheetHeader, e as SheetTitle, f as SheetDescription } from "./ShopLayout-DJPs5wk3.js";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
import { Check, ChevronRight, Search, ArrowUpDown, SlidersHorizontal, Filter } from "lucide-react";
import { D as DropdownMenu, c as DropdownMenuTrigger, d as DropdownMenuContent, e as DropdownMenuLabel, f as DropdownMenuSeparator, g as DropdownMenuItem } from "./FlashHandler-BtZAzn05.js";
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
import "./badge-B8ph6SKh.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
const SearchPage = ({
  products,
  filterCategories,
  brands = [],
  searchTerm: propSearchTerm,
  filters = {}
}) => {
  const [searchTerm] = useState(propSearchTerm || "");
  const [minPrice, setMinPrice] = useState(
    () => filters?.min_price ? String(filters.min_price) : ""
  );
  const [maxPrice, setMaxPrice] = useState(
    () => filters?.max_price ? String(filters.max_price) : ""
  );
  const [selectedBrands, setSelectedBrands] = useState(() => {
    try {
      if (filters && filters.brands) {
        return String(filters.brands).split(",").filter(Boolean);
      }
    } catch (e) {
      console.error("Error parsing brands filter:", e);
    }
    return [];
  });
  const [currentSort, setCurrentSort] = useState(
    () => filters?.sort ? String(filters.sort) : "default"
  );
  const applyFilters = () => {
    try {
      const params = {};
      if (searchTerm) params.q = searchTerm;
      if (minPrice) params.min_price = minPrice;
      if (maxPrice) params.max_price = maxPrice;
      if (selectedBrands && selectedBrands.length > 0)
        params.brands = selectedBrands.join(",");
      if (currentSort && currentSort !== "default")
        params.sort = currentSort;
      if (filters?.category) params.category = filters.category;
      router.get(route("shop.search"), params, {
        preserveState: true,
        preserveScroll: true
      });
    } catch (e) {
      console.error("Error in applyFilters:", e);
    }
  };
  const handleBrandChange = (brandId) => {
    setSelectedBrands(
      (prev) => prev.includes(brandId) ? prev.filter((id) => id !== brandId) : [...prev, brandId]
    );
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
    setSelectedBrands([]);
    router.get(route("shop.search"), { q: searchTerm }, {
      preserveState: false,
      preserveScroll: true
    });
  };
  const filterContent = /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
    (filters?.min_price || filters?.max_price || filters?.brands || filters?.category) && /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        onClick: clearFilters,
        className: "w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-50 font-bold border border-red-100 rounded-xl py-6",
        children: "Clear All Filters"
      }
    ),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-black text-foreground uppercase tracking-tight mb-4 border-b pb-2", children: "Categories" }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar", children: [
        filterCategories?.map((cat) => /* @__PURE__ */ jsx(
          Link,
          {
            href: route("shop.search", {
              ...filters,
              category: cat.slug,
              q: searchTerm
            }),
            className: `block w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-all ${filters?.category === cat.slug ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted/80 hover:text-primary"}`,
            children: cat.name
          },
          cat.id
        )),
        filters?.category && /* @__PURE__ */ jsx(
          Link,
          {
            href: route("shop.search", {
              ...filters,
              category: void 0,
              q: searchTerm
            }),
            className: "block w-full text-left mt-2 px-3 py-2 rounded-lg text-sm font-bold text-red-500 hover:bg-red-50 transition-all",
            children: "Clear Category Filter"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-black text-foreground uppercase tracking-tight mb-4 border-b pb-2", children: "Price Range" }),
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
                className: "w-full pl-7 pr-3 py-2 border-border rounded-lg text-sm focus:ring-primary focus:border-primary bg-muted/30"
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
                className: "w-full pl-7 pr-3 py-2 border-border rounded-lg text-sm focus:ring-primary focus:border-primary bg-muted/30"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: applyFilters,
            className: "w-full bg-primary text-white py-2.5 rounded-lg text-sm font-black hover:bg-primary/90 transition-all shadow-lg shadow-primary/20",
            children: "Filter Results"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-black text-foreground uppercase tracking-tight mb-4 border-b pb-2", children: "Brands" }),
      /* @__PURE__ */ jsx("div", { className: "space-y-1 max-h-60 overflow-y-auto pr-2 custom-scrollbar", children: brands.map((brand) => /* @__PURE__ */ jsxs(
        "label",
        {
          className: "flex items-center justify-between p-2 rounded-lg hover:bg-muted transition-colors cursor-pointer group",
          children: [
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-muted-foreground group-hover:text-primary transition-colors", children: brand.name }),
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "checkbox",
                  checked: selectedBrands.includes(
                    brand.id.toString()
                  ),
                  onChange: () => handleBrandChange(brand.id.toString()),
                  className: "peer hidden"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "w-5 h-5 border-2 border-border rounded-md peer-checked:bg-primary peer-checked:border-primary transition-all" }),
              /* @__PURE__ */ jsx(Check, { className: "h-3.5 w-3.5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity" })
            ] })
          ]
        },
        brand.id
      )) }),
      /* @__PURE__ */ jsx(
        Button,
        {
          onClick: applyFilters,
          className: "w-full mt-4 bg-gray-900 text-white font-black hover:bg-gray-800",
          children: "Apply Brands"
        }
      )
    ] })
  ] });
  const SortOptions = [
    { label: "Relevance", value: "default" },
    { label: "Newest First", value: "newest" },
    { label: "Price: Low to High", value: "price_low" },
    { label: "Price: High to Low", value: "price_high" }
  ];
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: `Search: ${searchTerm} | CarMart`, robots: "noindex, follow" }),
    /* @__PURE__ */ jsx("div", { className: "hidden lg:block bg-[#F8F9FA] py-8 border-b", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-4", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary", children: "Home" }),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: "Search Results" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Search, { className: "h-6 w-6 text-primary" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tighter", children: searchTerm ? `Results for "${searchTerm}"` : "All Products" }),
          /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground font-medium mt-1", children: [
            "We found ",
            products?.total || 0,
            " great products for you."
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "lg:hidden sticky top-16 z-30 bg-card border-b px-4 py-4 shadow-sm transform-gpu translate-z-0", children: [
      /* @__PURE__ */ jsxs("p", { className: "text-lg font-black text-foreground mb-4", children: [
        "Search - ",
        searchTerm
      ] }),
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
          /* @__PURE__ */ jsx(SheetTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { className: "flex-1 bg-primary hover:bg-primary/90 text-white font-black h-10 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-orange-100", children: [
            "Filter",
            " ",
            /* @__PURE__ */ jsx(SlidersHorizontal, { className: "h-4 w-4" })
          ] }) }),
          /* @__PURE__ */ jsxs(SheetContent, { side: "right", className: "w-[300px] sm:w-[400px] overflow-y-auto", children: [
            /* @__PURE__ */ jsxs(SheetHeader, { className: "mb-6", children: [
              /* @__PURE__ */ jsxs(SheetTitle, { className: "text-left flex items-center gap-2 font-black", children: [
                /* @__PURE__ */ jsx(Filter, { className: "h-5 w-5 text-primary" }),
                " FILTERS"
              ] }),
              /* @__PURE__ */ jsx(SheetDescription, { className: "text-left", children: "Refine your search results." })
            ] }),
            filterContent
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "py-6 lg:py-12 bg-card min-h-screen", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row gap-8", children: [
      /* @__PURE__ */ jsx("aside", { className: "hidden lg:block w-72 shrink-0", children: filterContent }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex flex-col sm:flex-row sm:items-center justify-between mb-8 bg-muted p-4 rounded-2xl border border-border gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-sm font-bold text-card-foreground", children: [
            "Showing",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: products?.data?.length || 0 }),
            " ",
            "of",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: products?.total || 0 }),
            " ",
            "results"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs font-black text-muted-foreground uppercase tracking-wider", children: "Sort By:" }),
            /* @__PURE__ */ jsx(
              "select",
              {
                value: currentSort,
                onChange: (e) => handleSortChange(e.target.value),
                className: "border-border bg-card rounded-lg text-sm font-bold text-foreground focus:ring-primary focus:border-primary cursor-pointer h-9 px-3",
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
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6", children: products?.data?.length > 0 ? products.data.map((product) => /* @__PURE__ */ jsx(
          ProductCard,
          {
            product
          },
          product.id
        )) : /* @__PURE__ */ jsxs("div", { className: "col-span-full py-20 text-center bg-muted rounded-3xl border border-dashed border-border px-4", children: [
          /* @__PURE__ */ jsx("h4", { className: "text-xl font-bold text-muted-foreground", children: "No products found for this search" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Try adjusting your filters or search query." })
        ] }) }),
        products?.data?.length > 0 && products.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-12 md:mt-16 flex justify-center gap-2 flex-wrap", children: products.links.map((link, i) => /* @__PURE__ */ jsx(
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
  SearchPage as default
};
