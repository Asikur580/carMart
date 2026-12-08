import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { ArrowLeft, Edit, Trash2, FileText, Image, Package } from "lucide-react";
import { Link, router } from "@inertiajs/react";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import "react";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "class-variance-authority";
import "@radix-ui/react-slot";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-separator";
function ShowProduct({ product }) {
  const primaryImage = product.images.find((img) => img.is_primary) || product.images[0];
  const otherImages = product.images.filter(
    (img) => img.id !== primaryImage?.id
  );
  const handleDelete = () => {
    router.delete(`/products/${product.id}`, {
      onSuccess: () => {
      }
    });
  };
  const getImageUrl = (path) => {
    if (!path) return "/placeholder-image.jpg";
    if (path.startsWith("http")) return path;
    if (path.startsWith("/storage/")) return path;
    return `/storage/${path}`;
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6 max-w-7xl mx-auto pb-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", size: "icon", asChild: true, children: /* @__PURE__ */ jsx(Link, { href: "/products", children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }) }) }),
        /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-bold tracking-tight text-foreground flex items-center gap-3", children: [
          product.name,
          /* @__PURE__ */ jsx(
            Badge,
            {
              variant: product.is_active ? "default" : "secondary",
              className: product.is_active ? "bg-green-100 text-green-800" : "",
              children: product.is_active ? "Active" : "Inactive"
            }
          ),
          /* @__PURE__ */ jsxs(
            Badge,
            {
              variant: "outline",
              className: "capitalize bg-blue-50 text-blue-700",
              children: [
                product.product_type,
                " Product"
              ]
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "outline",
            className: "text-blue-600 border-blue-200 hover:bg-blue-50",
            asChild: true,
            children: /* @__PURE__ */ jsxs(Link, { href: `/products/${product.id}/edit`, children: [
              /* @__PURE__ */ jsx(Edit, { className: "h-4 w-4 mr-2" }),
              " Edit Product"
            ] })
          }
        ),
        /* @__PURE__ */ jsxs(AlertDialog, { children: [
          /* @__PURE__ */ jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { variant: "destructive", children: [
            /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 mr-2" }),
            " Delete"
          ] }) }),
          /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
            /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
              /* @__PURE__ */ jsxs(AlertDialogTitle, { children: [
                "Delete ",
                product.name,
                "?"
              ] }),
              /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This will permanently delete this product, along with all its variants, images, and inventory records." })
            ] }),
            /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
              /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Cancel" }),
              /* @__PURE__ */ jsx(
                AlertDialogAction,
                {
                  onClick: handleDelete,
                  className: "bg-red-600 hover:bg-red-700",
                  children: "Delete Permanently"
                }
              )
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "xl:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg", children: "General Information" }) }),
          /* @__PURE__ */ jsxs(CardContent, { className: "space-y-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground font-medium", children: "Category" }),
                /* @__PURE__ */ jsx("p", { className: "font-medium text-foreground mt-1", children: product.category?.name || "N/A" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground font-medium", children: "Brand" }),
                /* @__PURE__ */ jsx("p", { className: "font-medium text-foreground mt-1", children: product.brand?.name || "N/A" })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground font-medium", children: "Unit" }),
                /* @__PURE__ */ jsx("p", { className: "font-medium text-foreground mt-1", children: product.unit?.name || "N/A" })
              ] })
            ] }),
            /* @__PURE__ */ jsx(Separator, {}),
            /* @__PURE__ */ jsxs("div", { className: "mt-6", children: [
              /* @__PURE__ */ jsxs("h3", { className: "text-base font-semibold text-foreground mb-3 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(FileText, { className: "h-4 w-4 text-muted-foreground" }),
                "Product Description"
              ] }),
              product.description ? /* @__PURE__ */ jsx("div", { className: "bg-card border border-border rounded-xl p-5 shadow-sm", children: /* @__PURE__ */ jsx(
                "div",
                {
                  className: "text-sm text-muted-foreground leading-relaxed description-content",
                  dangerouslySetInnerHTML: { __html: product.description }
                }
              ) }) : /* @__PURE__ */ jsx("div", { className: "bg-muted border border-border border-dashed rounded-xl p-6 text-center", children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground italic text-sm", children: "No description provided for this product." }) })
            ] })
          ] })
        ] }),
        product.product_type === "variant" && /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-lg", children: [
            "Product Variants (",
            product.variants.length,
            ")"
          ] }) }),
          /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm text-left", children: [
            /* @__PURE__ */ jsx("thead", { className: "text-xs text-muted-foreground uppercase bg-muted/50", children: /* @__PURE__ */ jsxs("tr", { children: [
              /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-medium", children: "Variant" }),
              /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-medium", children: "SKU" }),
              /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-medium", children: "Cost Price" }),
              /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-medium", children: "Selling Price" }),
              /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-medium", children: "Stock/Qty" }),
              /* @__PURE__ */ jsx("th", { className: "px-4 py-3 font-medium", children: "Images" })
            ] }) }),
            /* @__PURE__ */ jsx("tbody", { className: "divide-y divide-gray-100", children: product.variants.map(
              (variant) => /* @__PURE__ */ jsxs(
                "tr",
                {
                  className: "hover:bg-muted/50 transition-colors",
                  children: [
                    /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1", children: variant.attribute_values?.map(
                      (av) => /* @__PURE__ */ jsxs(
                        Badge,
                        {
                          variant: "secondary",
                          className: "whitespace-nowrap",
                          children: [
                            av.attribute.name,
                            ":",
                            " ",
                            av.value
                          ]
                        },
                        av.id
                      )
                    ) }) }),
                    /* @__PURE__ */ jsx("td", { className: "px-4 py-3 font-medium text-card-foreground", children: variant.sku || "-" }),
                    /* @__PURE__ */ jsxs("td", { className: "px-4 py-3 text-red-600 font-medium", children: [
                      "৳",
                      Number(
                        variant.cost_price
                      ).toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsxs("td", { className: "px-4 py-3 text-green-700 font-bold", children: [
                      "৳",
                      Number(
                        variant.price
                      ).toFixed(2)
                    ] }),
                    /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs(
                      Badge,
                      {
                        variant: "outline",
                        className: variant.stock <= 5 ? "bg-red-50 text-red-700 border-red-200" : "bg-blue-50 text-blue-700 border-blue-200",
                        children: [
                          variant.stock,
                          " ",
                          product.unit?.abbreviation || ""
                        ]
                      }
                    ) }),
                    /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsx("div", { className: "flex -space-x-2", children: variant.images && variant.images.length > 0 ? variant.images.map(
                      (img) => /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: getImageUrl(
                            img.image_path
                          ),
                          className: "w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm select-none",
                          alt: "Variant thumbnail"
                        },
                        img.id
                      )
                    ) : /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs italic", children: "none" }) }) })
                  ]
                },
                variant.id
              )
            ) })
          ] }) }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        product.product_type === "simple" && /* @__PURE__ */ jsxs(Card, { className: "bg-gradient-to-br from-gray-50 to-white", children: [
          /* @__PURE__ */ jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsx(CardTitle, { className: "text-lg", children: "Pricing & Inventory" }) }),
          /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-2 border-b", children: [
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "SKU" }),
              /* @__PURE__ */ jsx("span", { className: "font-medium text-foreground", children: product.sku || "N/A" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-2 border-b", children: [
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Barcode" }),
              /* @__PURE__ */ jsx("span", { className: "font-mono text-foreground bg-muted/80 px-2 py-0.5 rounded text-sm", children: product.barcode || "N/A" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-2 border-b", children: [
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Cost Price" }),
              /* @__PURE__ */ jsxs("span", { className: "font-medium text-red-600", children: [
                "৳",
                Number(product.cost_price).toFixed(
                  2
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-2 border-b", children: [
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-medium", children: "Selling Price" }),
              /* @__PURE__ */ jsxs("span", { className: "font-bold text-green-700 text-lg", children: [
                "৳",
                Number(product.base_price).toFixed(
                  2
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-2 pt-4", children: [
              /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-medium", children: "Current Stock" }),
              /* @__PURE__ */ jsxs(Badge, { className: "text-base px-3 py-1 font-bold", children: [
                product.stock,
                " ",
                product.unit?.abbreviation || ""
              ] })
            ] })
          ] })
        ] }),
        product.product_type === "variant" && /* @__PURE__ */ jsx(Card, { className: "bg-gradient-to-br from-blue-50 to-white border-blue-100", children: /* @__PURE__ */ jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center pt-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-blue-800 font-medium", children: "Total Global Stock" }),
          /* @__PURE__ */ jsxs(Badge, { className: "text-lg px-3 py-1 font-bold bg-blue-600 hover:bg-blue-700", children: [
            product.stock,
            " ",
            product.unit?.abbreviation || ""
          ] })
        ] }) }) }),
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs(CardTitle, { className: "text-lg flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Image, { className: "h-5 w-5 text-muted-foreground" }),
            "Product Gallery"
          ] }) }),
          /* @__PURE__ */ jsx(CardContent, { children: product.images.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center p-8 border-2 border-dashed border-border rounded-xl bg-muted", children: [
            /* @__PURE__ */ jsx(Package, { className: "h-10 w-10 text-muted-foreground mb-2" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground font-medium", children: "No images uploaded" })
          ] }) : /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
            primaryImage && /* @__PURE__ */ jsxs("div", { className: "relative aspect-square w-full rounded-xl overflow-hidden border border-border shadow-sm group", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: getImageUrl(
                    primaryImage.image_path
                  ),
                  alt: product.name,
                  className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute top-2 left-2", children: /* @__PURE__ */ jsx(Badge, { className: "bg-primary text-primary-foreground shadow-md", children: "Primary Picture" }) })
            ] }),
            otherImages.length > 0 && /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 gap-3", children: otherImages.map((img) => /* @__PURE__ */ jsx(
              "div",
              {
                className: "aspect-square rounded-lg overflow-hidden border border-border shadow-sm group cursor-pointer",
                children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: getImageUrl(
                      img.image_path
                    ),
                    alt: `${product.name} alternate`,
                    className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  }
                )
              },
              img.id
            )) })
          ] }) })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  ShowProduct as default
};
