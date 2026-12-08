import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { useForm, Link } from "@inertiajs/react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { ChevronLeft, Type, Save } from "lucide-react";
import { V as VariantBuilder, P as ProductImageUploader } from "./VariantBuilder-D6gJxTwX.js";
import { S as SeoFieldsSection } from "./SeoFieldsSection-B2y-BtXU.js";
import { R as RichTextEditor } from "./RichTextEditor-CbnzbuAu.js";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-label";
import "@radix-ui/react-select";
import "@radix-ui/react-switch";
import "./badge-B8ph6SKh.js";
import "./textarea-CG14nmNL.js";
import "react-quill";
import "@radix-ui/react-scroll-area";
function CreateProduct({
  categories,
  brands,
  units,
  attributes
}) {
  useToast();
  const { data, setData, post, processing, errors, transform } = useForm({
    category_id: "",
    brand_id: "",
    unit_id: "",
    name: "",
    slug: "",
    description: "",
    product_type: "simple",
    base_price: "",
    cost_price: "",
    sku: "",
    barcode: "",
    low_stock_alert: "10",
    is_active: true,
    meta_title: "",
    meta_description: "",
    canonical_url: "",
    meta_robots: "index, follow",
    og_title: "",
    og_description: "",
    og_image: "",
    images: [],
    variants: []
  });
  const [profit, setProfit] = useState(0);
  const calculateProfit = (price, cost) => {
    const p = parseFloat(price) || 0;
    const c = parseFloat(cost) || 0;
    return p - c;
  };
  const handlePriceChange = (field, value) => {
    setData(field, value);
    if (field === "base_price") {
      setProfit(calculateProfit(value, data.cost_price));
    } else {
      setProfit(calculateProfit(data.base_price, value));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.product_type === "variant" && data.variants.length === 0) {
      return;
    }
    transform((currentData) => ({
      ...currentData,
      images: currentData.images.map((img) => img.file).filter(Boolean),
      variants: currentData.variants.map((v) => ({
        ...v,
        images: v.images?.map((img) => img.file).filter(Boolean) || []
      }))
    }));
    post("/products", {
      forceFormData: true,
      preserveScroll: true,
      onError: (errs) => {
      }
    });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto pb-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 mb-6", children: [
      /* @__PURE__ */ jsx(Link, { href: "/products", children: /* @__PURE__ */ jsx(Button, { variant: "outline", size: "icon", children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: "Add New Product" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Create a simple or variant product in your catalog." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-card p-6 rounded-lg shadow-sm border space-y-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold border-bottom pb-2", children: "Basic Information" }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs(Label, { htmlFor: "name", children: [
              "Product Name",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "*" })
            ] }),
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "name",
                placeholder: "e.g. Cotton T-Shirt",
                value: data.name,
                onChange: (e) => setData("name", e.target.value),
                required: true
              }
            ),
            errors.name && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Product Type" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: data.product_type,
                onValueChange: (val) => setData("product_type", val),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "simple", children: "Simple Product" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "variant", children: "Variant Product" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs(Label, { children: [
              "Category",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "*" })
            ] }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: data.category_id,
                onValueChange: (val) => setData("category_id", val),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Category" }) }),
                  /* @__PURE__ */ jsx(SelectContent, { children: categories.map((c) => /* @__PURE__ */ jsx(
                    SelectItem,
                    {
                      value: c.id.toString(),
                      children: c.name
                    },
                    c.id
                  )) })
                ]
              }
            ),
            errors.category_id && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.category_id })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Brand" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: data.brand_id,
                onValueChange: (val) => setData("brand_id", val),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Brand" }) }),
                  /* @__PURE__ */ jsx(SelectContent, { children: brands.map((b) => /* @__PURE__ */ jsx(
                    SelectItem,
                    {
                      value: b.id.toString(),
                      children: b.name
                    },
                    b.id
                  )) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Unit Base" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: data.unit_id,
                onValueChange: (val) => setData("unit_id", val),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Unit (e.g. piece, kg)" }) }),
                  /* @__PURE__ */ jsx(SelectContent, { children: units.map((u) => /* @__PURE__ */ jsx(
                    SelectItem,
                    {
                      value: u.id.toString(),
                      children: u.name
                    },
                    u.id
                  )) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-2", children: [
            /* @__PURE__ */ jsxs(Label, { htmlFor: "description", className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Type, { className: "h-4 w-4" }),
              " Description"
            ] }),
            /* @__PURE__ */ jsx(
              RichTextEditor,
              {
                value: data.description,
                onChange: (val) => setData("description", val)
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-2 md:col-span-2", children: [
            /* @__PURE__ */ jsx(
              Switch,
              {
                id: "is_active",
                checked: data.is_active,
                onCheckedChange: (val) => setData("is_active", val)
              }
            ),
            /* @__PURE__ */ jsx(Label, { htmlFor: "is_active", children: "Active (Visible in POS and store)" })
          ] })
        ] })
      ] }),
      data.product_type === "simple" && /* @__PURE__ */ jsxs("div", { className: "bg-card p-6 rounded-lg shadow-sm border space-y-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold border-bottom pb-2", children: "Pricing & Inventory" }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Selling Price (Base Price)" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "number",
                min: "0",
                step: "0.01",
                value: data.base_price,
                onChange: (e) => handlePriceChange(
                  "base_price",
                  e.target.value
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Cost Price" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "number",
                min: "0",
                step: "0.01",
                value: data.cost_price,
                onChange: (e) => handlePriceChange(
                  "cost_price",
                  e.target.value
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { className: "text-green-600 font-bold", children: "Estimated Profit" }),
            /* @__PURE__ */ jsxs("div", { className: "h-10 bg-green-50 rounded-md border border-green-200 flex items-center px-4 text-green-700 font-semibold text-lg", children: [
              "৳",
              profit.toFixed(2)
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "SKU" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: data.sku,
                onChange: (e) => setData("sku", e.target.value),
                placeholder: "e.g. TSHIRT-BLK-M"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Barcode (For POS)" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: data.barcode,
                onChange: (e) => setData("barcode", e.target.value),
                placeholder: "Scan or type barcode"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Low Stock Alert" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "number",
                min: "0",
                value: data.low_stock_alert,
                onChange: (e) => setData("low_stock_alert", e.target.value),
                placeholder: "e.g. 10"
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground mt-1", children: "Notify when stock is at or below this level." })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Note: Stock quantity is managed through Purchases / Stock In." })
      ] }),
      data.product_type === "variant" && /* @__PURE__ */ jsxs("div", { className: "bg-card p-6 rounded-lg shadow-sm border space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "flex justify-between items-center border-bottom pb-2 mb-4", children: /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Variants Configuration" }) }),
        /* @__PURE__ */ jsx(
          VariantBuilder,
          {
            attributes,
            variants: data.variants,
            onChange: (variants) => setData("variants", variants),
            basePrice: data.base_price || "0",
            productName: data.name
          }
        ),
        errors.variants && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: "Please check your variant configurations." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-card p-6 rounded-lg shadow-sm border space-y-6", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold border-bottom pb-2", children: "Product Images" }),
        /* @__PURE__ */ jsx(
          ProductImageUploader,
          {
            images: data.images,
            onChange: (imgs) => setData("images", imgs)
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        SeoFieldsSection,
        {
          values: {
            slug: data.slug,
            meta_title: data.meta_title,
            meta_description: data.meta_description,
            canonical_url: data.canonical_url,
            meta_robots: data.meta_robots,
            og_title: data.og_title,
            og_description: data.og_description,
            og_image: data.og_image
          },
          onChange: (field, val) => setData(field, val),
          errors,
          fallbackTitle: data.name,
          fallbackDescription: data.description,
          pathPrefix: "/product/",
          showSlug: true
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-4 pb-10", children: [
        /* @__PURE__ */ jsx(Link, { href: "/products", children: /* @__PURE__ */ jsx(Button, { variant: "outline", type: "button", children: "Cancel" }) }),
        /* @__PURE__ */ jsx(
          Button,
          {
            type: "submit",
            disabled: processing,
            className: "min-w-[150px]",
            children: processing ? "Saving..." : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Save, { className: "mr-2 h-4 w-4" }),
              " Save Product"
            ] })
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  CreateProduct as default
};
