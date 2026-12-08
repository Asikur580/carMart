import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, a as CardContent } from "./card-Cu2A6tA2.js";
import { router, Link } from "@inertiajs/react";
import { Plus, Search, X, Package, Eye, Pencil, Trash2 } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-select";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-scroll-area";
function Products({
  products,
  categories,
  brands,
  units,
  filters
}) {
  useToast();
  const [searchTerm, setSearchTerm] = useState(filters?.search || "");
  const [categoryFilter, setCategoryFilter] = useState(
    filters?.category_id || "all"
  );
  const [brandFilter, setBrandFilter] = useState(filters?.brand_id || "all");
  const [typeFilter, setTypeFilter] = useState(
    filters?.product_type || "all"
  );
  const [deletingId, setDeletingId] = useState(null);
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (categoryFilter !== "all") params.category_id = categoryFilter;
      if (brandFilter !== "all") params.brand_id = brandFilter;
      if (typeFilter !== "all") params.product_type = typeFilter;
      router.get("/products", params, {
        preserveState: true,
        replace: true,
        preserveScroll: true
      });
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchTerm, categoryFilter, brandFilter, typeFilter]);
  const handleClearFilters = () => {
    setSearchTerm("");
    setCategoryFilter("all");
    setBrandFilter("all");
    setTypeFilter("all");
    router.get("/products");
  };
  const handleDelete = () => {
    if (!deletingId) return;
    router.delete(`/products/${deletingId}`, {
      onSuccess: () => {
        setDeletingId(null);
      },
      onError: () => {
        setDeletingId(null);
      }
    });
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: "Products" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your inventory, pricing, and variants." })
        ] }),
        /* @__PURE__ */ jsx(Link, { href: "/products/create", children: /* @__PURE__ */ jsxs(Button, { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
          " Add Product"
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { className: "pb-3 border-b", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row gap-4 items-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative flex-1 w-full", children: [
            /* @__PURE__ */ jsx(Search, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Search products by name, SKU, or barcode...",
                className: "pl-9 w-full",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: categoryFilter,
              onValueChange: setCategoryFilter,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[180px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Category" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Categories" }),
                  categories.map((c) => /* @__PURE__ */ jsx(
                    SelectItem,
                    {
                      value: c.id.toString(),
                      children: c.name
                    },
                    c.id
                  ))
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: brandFilter,
              onValueChange: setBrandFilter,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[160px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Brand" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Brands" }),
                  brands.map((b) => /* @__PURE__ */ jsx(
                    SelectItem,
                    {
                      value: b.id.toString(),
                      children: b.name
                    },
                    b.id
                  ))
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: typeFilter,
              onValueChange: setTypeFilter,
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[160px]", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Type" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "all", children: "All Types" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "simple", children: "Simple" }),
                  /* @__PURE__ */ jsx(SelectItem, { value: "variant", children: "Variant" })
                ] })
              ]
            }
          ),
          (searchTerm || categoryFilter !== "all" || brandFilter !== "all" || typeFilter !== "all") && /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: handleClearFilters,
              title: "Clear Filters",
              children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs(CardContent, { className: "p-0", children: [
          /* @__PURE__ */ jsx("div", { className: "rounded-md border-0", children: /* @__PURE__ */ jsxs(Table, { children: [
            /* @__PURE__ */ jsx(TableHeader, { className: "bg-muted/50", children: /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableHead, { className: "w-[60px]", children: "Image" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Product" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Type" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Price" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Stock / Variants" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
              /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsx(TableBody, { children: products.data.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
              TableCell,
              {
                colSpan: 7,
                className: "h-32 text-center text-muted-foreground",
                children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center", children: [
                  /* @__PURE__ */ jsx(Package, { className: "h-8 w-8 text-muted-foreground mb-2" }),
                  /* @__PURE__ */ jsx("p", { children: "No products found" })
                ] })
              }
            ) }) : products.data.map((product) => /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("div", { className: "h-10 w-10 rounded-md border flex items-center justify-center bg-muted overflow-hidden", children: product.primary_image ? /* @__PURE__ */ jsx(
                "img",
                {
                  src: product.primary_image.image_path,
                  alt: product.name,
                  className: "h-full w-full object-cover"
                }
              ) : /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-muted-foreground" }) }) }),
              /* @__PURE__ */ jsxs(TableCell, { children: [
                /* @__PURE__ */ jsx("div", { className: "font-medium text-foreground", children: product.name }),
                /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground mt-1 flex gap-2", children: [
                  product.category && /* @__PURE__ */ jsx("span", { children: product.category.name }),
                  product.brand && /* @__PURE__ */ jsxs("span", { children: [
                    "•",
                    " ",
                    product.brand.name
                  ] }),
                  product.sku && /* @__PURE__ */ jsxs("span", { children: [
                    "• SKU: ",
                    product.sku
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
                Badge,
                {
                  variant: "outline",
                  className: product.product_type === "simple" ? "bg-blue-50 text-blue-700" : "bg-purple-50 text-purple-700",
                  children: product.product_type === "simple" ? "Simple" : "Variant"
                }
              ) }),
              /* @__PURE__ */ jsx(TableCell, { children: product.product_type === "simple" ? /* @__PURE__ */ jsxs("span", { className: "font-medium text-foreground", children: [
                "৳",
                Number(
                  product.base_price || 0
                ).toFixed(2)
              ] }) : /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground text-sm", children: [
                product.variants.length,
                " ",
                "pricing tiers"
              ] }) }),
              /* @__PURE__ */ jsx(TableCell, { children: product.product_type === "simple" ? /* @__PURE__ */ jsxs("div", { className: `text-sm font-medium ${Number(product.stock) <= 5 ? "text-red-600" : "text-foreground"}`, children: [
                product.stock ?? 0,
                " pcs"
              ] }) : /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
                product.variants.length,
                " ",
                "Variants"
              ] }) }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
                Badge,
                {
                  variant: product.is_active ? "default" : "secondary",
                  className: product.is_active ? "bg-green-100 text-green-800 hover:bg-green-100" : "",
                  children: product.is_active ? "Active" : "Inactive"
                }
              ) }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-end gap-2", children: [
                /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: `/products/${product.id}`,
                    children: /* @__PURE__ */ jsx(
                      Button,
                      {
                        variant: "ghost",
                        size: "icon",
                        className: "h-8 w-8 text-muted-foreground",
                        children: /* @__PURE__ */ jsx(Eye, { className: "h-4 w-4" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: `/products/${product.id}/edit`,
                    children: /* @__PURE__ */ jsx(
                      Button,
                      {
                        variant: "ghost",
                        size: "icon",
                        className: "h-8 w-8 text-blue-600",
                        children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: "h-8 w-8 text-red-600",
                    onClick: () => setDeletingId(
                      product.id
                    ),
                    children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                  }
                )
              ] }) })
            ] }, product.id)) })
          ] }) }),
          products.last_page > 1 && /* @__PURE__ */ jsxs("div", { className: "p-4 border-t flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
              "Showing",
              " ",
              /* @__PURE__ */ jsx("span", { className: "font-medium", children: products.data.length }),
              " ",
              "of",
              " ",
              /* @__PURE__ */ jsx("span", { className: "font-medium", children: products.total }),
              " ",
              "products"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex gap-1", children: products.links.map((link, idx) => {
              if (link.url === null) {
                return /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "cursor-not-allowed opacity-50 px-3 py-1 text-sm border rounded-md bg-muted text-muted-foreground",
                    dangerouslySetInnerHTML: {
                      __html: link.label
                    }
                  },
                  idx
                );
              }
              return /* @__PURE__ */ jsx(
                Link,
                {
                  href: link.url,
                  className: `px-3 py-1 text-sm border rounded-md transition-colors ${link.active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-card-foreground hover:bg-muted"}`,
                  dangerouslySetInnerHTML: {
                    __html: link.label
                  }
                },
                idx
              );
            }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      AlertDialog,
      {
        open: !!deletingId,
        onOpenChange: (open) => !open && setDeletingId(null),
        children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Delete Product?" }),
            /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This will permanently delete the product, its variants, and associated images. This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-red-600 hover:bg-red-700",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  Products as default
};
