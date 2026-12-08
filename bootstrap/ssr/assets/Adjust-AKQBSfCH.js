import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { useForm } from "@inertiajs/react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, d as CardDescription, a as CardContent } from "./card-Cu2A6tA2.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { Settings2, Package, Layers, AlertCircle } from "lucide-react";
import { useState, useMemo } from "react";
import { A as Alert, a as AlertTitle, b as AlertDescription } from "./alert-CaX0lNa4.js";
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
import "@radix-ui/react-scroll-area";
function StockAdjustment({ products }) {
  useToast();
  const [selectedProductId, setSelectedProductId] = useState("");
  const { data, setData, post, processing, errors, reset } = useForm({
    product_id: "",
    variant_id: "",
    quantity: 1,
    type: "in",
    reason: ""
  });
  const selectedProduct = useMemo(() => {
    return products.find((p) => p.id.toString() === selectedProductId);
  }, [selectedProductId, products]);
  const handleProductChange = (val) => {
    setSelectedProductId(val);
    setData("product_id", val);
    setData("variant_id", "");
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/inventory/adjust", {
      onSuccess: () => {
        reset();
        setSelectedProductId("");
      }
    });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "max-w-2xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("h1", { className: "text-2xl md:text-3xl font-bold flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Settings2, { className: "h-8 w-8 text-primary" }),
        " Stock Adjustment"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Manually add or remove stock for products and variants" })
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsxs(CardHeader, { children: [
        /* @__PURE__ */ jsx(CardTitle, { children: "Adjustment Form" }),
        /* @__PURE__ */ jsx(CardDescription, { children: "All adjustments will be logged in the transaction history." })
      ] }),
      /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs(Label, { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Package, { className: "h-4 w-4" }),
            " Select Product *"
          ] }),
          /* @__PURE__ */ jsxs(Select, { value: selectedProductId, onValueChange: handleProductChange, children: [
            /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Search and select product" }) }),
            /* @__PURE__ */ jsx(SelectContent, { children: products.map((p) => /* @__PURE__ */ jsx(SelectItem, { value: p.id.toString(), children: p.name }, p.id)) })
          ] }),
          errors.product_id && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.product_id })
        ] }),
        selectedProduct && selectedProduct.variants.length > 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-2 animate-in fade-in slide-in-from-top-2", children: [
          /* @__PURE__ */ jsxs(Label, { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Layers, { className: "h-4 w-4" }),
            " Select Variant *"
          ] }),
          /* @__PURE__ */ jsxs(Select, { value: data.variant_id, onValueChange: (val) => setData("variant_id", val), children: [
            /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Choose variant" }) }),
            /* @__PURE__ */ jsx(SelectContent, { children: selectedProduct.variants.map((v) => /* @__PURE__ */ jsxs(SelectItem, { value: v.id.toString(), children: [
              v.name,
              " (Stock: ",
              v.stock,
              ")"
            ] }, v.id)) })
          ] }),
          errors.variant_id && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.variant_id })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Adjustment Type *" }),
            /* @__PURE__ */ jsxs(Select, { value: data.type, onValueChange: (val) => setData("type", val), children: [
              /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsx(SelectItem, { value: "in", children: "Stock In (Addition)" }),
                /* @__PURE__ */ jsx(SelectItem, { value: "out", children: "Stock Out (Deduction)" }),
                /* @__PURE__ */ jsx(SelectItem, { value: "adjustment", children: "General Adjustment" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Quantity *" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "number",
                min: 1,
                value: data.quantity,
                onChange: (e) => setData("quantity", parseInt(e.target.value) || 0)
              }
            ),
            errors.quantity && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.quantity })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Reason for Adjustment *" }),
          /* @__PURE__ */ jsx(
            Textarea,
            {
              placeholder: "e.g., Damaged item, Inventory count correction, etc.",
              value: data.reason,
              onChange: (e) => setData("reason", e.target.value)
            }
          ),
          errors.reason && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.reason })
        ] }),
        data.type === "out" && /* @__PURE__ */ jsxs(Alert, { variant: "destructive", children: [
          /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx(AlertTitle, { children: "Warning" }),
          /* @__PURE__ */ jsx(AlertDescription, { children: "You are about to reduce stock levels. Please ensure this is correct." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "pt-4", children: /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", disabled: processing, children: "Apply Adjustment" }) })
      ] }) })
    ] })
  ] }) });
}
export {
  StockAdjustment as default
};
