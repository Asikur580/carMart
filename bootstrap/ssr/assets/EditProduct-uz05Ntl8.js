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
function EditProduct({
  product,
  categories,
  brands,
  units,
  attributes
}) {
  useToast();
  const initialImages = product.images?.map((img) => ({
    id: img.id,
    preview: img.image_path,
    isPrimary: img.is_primary
  })) || [];
  const initialVariants = product.variants?.map((v) => ({
    id: v.id,
    sku: v.sku || "",
    barcode: v.barcode || "",
    price: v.price?.toString() || "0",
    cost_price: v.cost_price?.toString() || "0",
    stock: v.stock?.toString() || "0",
    low_stock_alert: v.low_stock_alert?.toString() || "5",
    attribute_values: v.attribute_values?.map((a) => a.id) || [],
    images: v.images?.map((img) => ({
      id: img.id,
      preview: img.image_path,
      isPrimary: img.is_primary
    })) || [],
    delete_images: [],
    _ui_name: v.attribute_values?.map((a) => a.value).join(" / ") || "Variant"
  })) || [];
  const { data, setData, post, processing, errors, transform } = useForm({
    _method: "put",
    category_id: product.category_id?.toString() || "",
    brand_id: product.brand_id?.toString() || "",
    unit_id: product.unit_id?.toString() || "",
    name: product.name || "",
    slug: product.slug || "",
    description: product.description || "",
    product_type: product.product_type || "simple",
    base_price: product.base_price?.toString() || "",
    cost_price: product.cost_price?.toString() || "",
    sku: product.sku || "",
    barcode: product.barcode || "",
    low_stock_alert: product.low_stock_alert?.toString() || "10",
    is_active: product.is_active === 1 || product.is_active === true,
    meta_title: product.meta_title || "",
    meta_description: product.meta_description || "",
    canonical_url: product.canonical_url || "",
    meta_robots: product.meta_robots || "index, follow",
    og_title: product.og_title || "",
    og_description: product.og_description || "",
    og_image: product.og_image || "",
    images: initialImages,
    delete_images: [],
    variants: initialVariants
  });
  const [profit, setProfit] = useState(
    (parseFloat(data.base_price) || 0) - (parseFloat(data.cost_price) || 0)
  );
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
  const handleImagesChange = (newImages) => {
    const currentExistingIds = newImages.filter((img) => img.id).map((img) => img.id);
    const originalExistingIds = initialImages.filter((img) => img.id).map((img) => img.id);
    const newlyDeleted = originalExistingIds.filter(
      (id) => !currentExistingIds.includes(id)
    );
    setData((prevData) => ({
      ...prevData,
      images: newImages,
      delete_images: [
        .../* @__PURE__ */ new Set([...prevData.delete_images, ...newlyDeleted])
      ]
    }));
  };
  const handleVariantsChange = (newVariants) => {
    setData("variants", newVariants);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (data.product_type === "variant" && data.variants.length === 0) {
      return;
    }
    transform((currentData) => ({
      ...currentData,
      // Only send actual files to be uploaded
      images: currentData.images.filter((img) => img.file).map((img) => img.file),
      variants: currentData.variants.map((v) => ({
        ...v,
        images: v.images?.filter((img) => img.file).map((img) => img.file) || []
      }))
    }));
    post(`/products/${product.id}`, {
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
        /* @__PURE__ */ jsxs("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: [
          "Edit Product: ",
          product.name
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Update product details, pricing, and variants." })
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
                disabled: true,
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: "bg-muted", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "simple", children: "Simple Product" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "variant", children: "Variant Product" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Type cannot be changed after creation." })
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
                  /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Unit" }) }),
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
                onChange: (e) => setData("sku", e.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Barcode (For POS)" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: data.barcode,
                onChange: (e) => setData("barcode", e.target.value)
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
                onChange: (e) => setData("low_stock_alert", e.target.value)
              }
            ),
            /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground mt-1", children: "Notify when stock is at or below this level." })
          ] })
        ] })
      ] }),
      data.product_type === "variant" && /* @__PURE__ */ jsxs("div", { className: "bg-card p-6 rounded-lg shadow-sm border space-y-6", children: [
        /* @__PURE__ */ jsx("div", { className: "flex justify-between items-center border-bottom pb-2 mb-4", children: /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Variants Configuration" }) }),
        /* @__PURE__ */ jsx(
          VariantBuilder,
          {
            attributes,
            variants: data.variants,
            onChange: handleVariantsChange,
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
            onChange: handleImagesChange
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
              " Save Changes"
            ] })
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  EditProduct as default
};
