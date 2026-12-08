import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { useForm, Link } from "@inertiajs/react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent, e as CardFooter } from "./card-Cu2A6tA2.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { ArrowLeft, Trash2, Plus, Save, ShoppingBag } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { useMemo } from "react";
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
import "@radix-ui/react-label";
import "@radix-ui/react-select";
import "@radix-ui/react-scroll-area";
function RestockCreate({ suppliers, products }) {
  useToast();
  const { data, setData, post, processing, errors } = useForm({
    supplier_id: "",
    notes: "",
    items: [
      { id: Date.now(), product_id: "", variant_id: "", quantity: 1, cost_price: 0 }
    ]
  });
  const addItem = () => {
    setData("items", [
      ...data.items,
      { id: Date.now(), product_id: "", variant_id: "", quantity: 1, cost_price: 0 }
    ]);
  };
  const removeItem = (id) => {
    if (data.items.length === 1) return;
    setData("items", data.items.filter((i) => i.id !== id));
  };
  const updateItem = (id, field, value) => {
    const newItems = data.items.map((item) => {
      if (item.id === id) {
        const updated = { ...item, [field]: value };
        if (field === "product_id") updated.variant_id = "";
        return updated;
      }
      return item;
    });
    setData("items", newItems);
  };
  const totalAmount = useMemo(() => {
    return data.items.reduce((sum, item) => sum + Number(item.quantity) * Number(item.cost_price), 0);
  }, [data.items]);
  const handleSubmit = (e) => {
    e.preventDefault();
    post("/restock-orders", {
      onSuccess: () => {
      }
    });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsx(Link, { href: "/restock-orders", children: /* @__PURE__ */ jsx(Button, { variant: "outline", size: "icon", children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }) }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: "New Restock Order" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Draft a new procurement order for products" })
      ] })
    ] }),
    /* @__PURE__ */ jsx("form", { onSubmit: handleSubmit, className: "space-y-6", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 space-y-6", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Items & Quantities" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
            /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableHead, { className: "w-[300px]", children: "Product / Variant" }),
              /* @__PURE__ */ jsx(TableHead, { className: "w-[100px]", children: "Quantity" }),
              /* @__PURE__ */ jsx(TableHead, { className: "w-[120px]", children: "Cost Price" }),
              /* @__PURE__ */ jsx(TableHead, { className: "w-[120px] text-right", children: "Subtotal" }),
              /* @__PURE__ */ jsx(TableHead, { className: "w-[50px]" })
            ] }) }),
            /* @__PURE__ */ jsx(TableBody, { children: data.items.map((item, index) => {
              const selectedProduct = products.find((p) => p.id.toString() === item.product_id);
              return /* @__PURE__ */ jsxs(TableRow, { children: [
                /* @__PURE__ */ jsxs(TableCell, { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxs(Select, { value: item.product_id, onValueChange: (val) => updateItem(item.id, "product_id", val), children: [
                    /* @__PURE__ */ jsx(SelectTrigger, { className: "h-9", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Product" }) }),
                    /* @__PURE__ */ jsx(SelectContent, { children: products.map((p) => /* @__PURE__ */ jsx(SelectItem, { value: p.id.toString(), children: p.name }, p.id)) })
                  ] }),
                  selectedProduct && selectedProduct.variants.length > 0 && /* @__PURE__ */ jsxs(Select, { value: item.variant_id, onValueChange: (val) => updateItem(item.id, "variant_id", val), children: [
                    /* @__PURE__ */ jsx(SelectTrigger, { className: "h-8 text-xs bg-muted/30", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Variant" }) }),
                    /* @__PURE__ */ jsx(SelectContent, { children: selectedProduct.variants.map((v) => /* @__PURE__ */ jsx(SelectItem, { value: v.id.toString(), children: v.name }, v.id)) })
                  ] })
                ] }),
                /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Input, { type: "number", min: 1, className: "h-9", value: item.quantity, onChange: (e) => updateItem(item.id, "quantity", e.target.value) }) }),
                /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Input, { type: "number", min: 0, step: "0.01", className: "h-9", value: item.cost_price, onChange: (e) => updateItem(item.id, "cost_price", e.target.value) }) }),
                /* @__PURE__ */ jsxs(TableCell, { className: "text-right text-sm", children: [
                  "Tk. ",
                  (Number(item.quantity) * Number(item.cost_price)).toLocaleString()
                ] }),
                /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => removeItem(item.id), className: "text-destructive h-8 w-8 p-0", children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) }) })
              ] }, item.id);
            }) })
          ] }) }),
          /* @__PURE__ */ jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: addItem, className: "mt-4", children: [
            /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4 mr-2" }),
            " Add Item"
          ] }),
          errors.items && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive mt-2", children: errors.items })
        ] }),
        /* @__PURE__ */ jsxs(CardFooter, { className: "bg-muted/10 border-t flex justify-between items-center py-4", children: [
          /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: "Total Summary" }),
          /* @__PURE__ */ jsxs("div", { className: "text-xl font-bold", children: [
            "Tk. ",
            totalAmount.toLocaleString()
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxs(Card, { children: [
          /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "Order Config" }) }),
          /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsx(Label, { children: "Select Supplier *" }),
              /* @__PURE__ */ jsxs(Select, { value: data.supplier_id, onValueChange: (val) => setData("supplier_id", val), children: [
                /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Choose supplier" }) }),
                /* @__PURE__ */ jsx(SelectContent, { children: suppliers.map((s) => /* @__PURE__ */ jsx(SelectItem, { value: s.id.toString(), children: s.name }, s.id)) })
              ] }),
              errors.supplier_id && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.supplier_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsx(Label, { children: "Order Notes" }),
              /* @__PURE__ */ jsx(Textarea, { value: data.notes, onChange: (e) => setData("notes", e.target.value), rows: 3, placeholder: "Optional procurement notes..." })
            ] })
          ] }),
          /* @__PURE__ */ jsx(CardFooter, { children: /* @__PURE__ */ jsxs(Button, { type: "submit", className: "w-full", disabled: processing, children: [
            /* @__PURE__ */ jsx(Save, { className: "h-4 w-4 mr-2" }),
            " Save Draft Order"
          ] }) })
        ] }),
        /* @__PURE__ */ jsxs(Alert, { className: "bg-primary/5 border-primary/20", children: [
          /* @__PURE__ */ jsx(ShoppingBag, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsx(AlertTitle, { children: "Pro Tip" }),
          /* @__PURE__ */ jsx(AlertDescription, { children: "Inventory levels will only update once the order is marked as **Received**." })
        ] })
      ] })
    ] }) })
  ] }) });
}
function Alert({ children, className }) {
  return /* @__PURE__ */ jsx("div", { className: `relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground ${className}`, children });
}
function AlertTitle({ children }) {
  return /* @__PURE__ */ jsx("h5", { className: "mb-1 font-medium leading-none tracking-tight", children });
}
function AlertDescription({ children }) {
  return /* @__PURE__ */ jsx("div", { className: "text-sm [&_p]:leading-relaxed", children });
}
export {
  RestockCreate as default
};
