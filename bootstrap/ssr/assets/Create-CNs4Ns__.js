import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useRef, useState, useMemo } from "react";
import { useForm, Head, Link } from "@inertiajs/react";
import { Briefcase, Clock, Search, UserPlus, Package, Trash2, Minus, Plus, X } from "lucide-react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { u as useToast, S as ScrollArea } from "./use-toast-CULJV9c_.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { T as TooltipProvider } from "../ssr.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-select";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
function ServiceCreate({
  customers,
  technicians,
  categories,
  products,
  serviceTypes
}) {
  useToast();
  const searchInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [cart, setCart] = useState([]);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const { data, setData, post, processing, reset, errors, transform } = useForm({
    customer_id: "",
    customer_name: "",
    customer_phone: "",
    technician_id: "",
    service_type: "",
    service_charge: 0,
    payment_method: "cash",
    discount: 0,
    tax_percentage: 0,
    note: "",
    parts: []
  });
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategoryId === "all" || p.category?.id === selectedCategoryId;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.barcode && p.barcode.includes(searchQuery);
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategoryId]);
  const getPrimaryImage = (p) => {
    const primary = p.images?.find((i) => i.is_primary);
    return primary?.image_path || p.images?.[0]?.image_path || null;
  };
  const addToCart = (product, variant = null) => {
    if (product.product_type === "variant" && !variant) {
      if (product.variants.length > 0) {
        variant = product.variants[0];
      } else return;
    }
    const cartItemId = variant ? `v_${variant.id}` : `p_${product.id}`;
    const price = variant ? variant.price : product.base_price || 0;
    const maxStock = variant ? variant.stock : product.stock;
    if (maxStock <= 0) {
      return;
    }
    let variantName = "";
    if (variant) {
      variantName = variant.attribute_values.map((av) => av.value).join(" - ");
    }
    const imagePath = variant?.images?.[0]?.image_path || getPrimaryImage(product);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        if (existing.quantity >= maxStock) return prev;
        return prev.map((item) => item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, {
        id: cartItemId,
        product_id: product.id,
        variant_id: variant?.id || null,
        name: product.name,
        variant_name: variantName,
        price: Number(price),
        quantity: 1,
        max_stock: maxStock,
        image: imagePath
      }];
    });
  };
  const updateQuantity = (id, delta) => {
    setCart((prev) => prev.map((item) => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return { ...item, quantity: Math.max(1, Math.min(newQty, item.max_stock)) };
      }
      return item;
    }));
  };
  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const subtotalParts = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotal = subtotalParts + Number(data.service_charge || 0);
  const discountAmount = Number(data.discount || 0);
  const totalBeforeTax = subtotal - discountAmount;
  const taxAmount = totalBeforeTax * Number(data.tax_percentage || 0) / 100;
  const total = totalBeforeTax + taxAmount;
  const handleCheckout = () => {
    transform((oldData) => ({
      ...oldData,
      parts: cart.map((c) => ({
        product_id: c.product_id,
        variant_id: c.variant_id,
        quantity: c.quantity,
        unit_price: c.price
      }))
    }));
    post("/services", {
      onSuccess: () => {
        setCart([]);
        reset();
        setIsNewCustomer(false);
      }
    });
  };
  return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col h-screen bg-muted/50 overflow-hidden font-sans", children: [
    /* @__PURE__ */ jsx(Head, { title: "Create Service Invoice | SalesHub" }),
    /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-[#1e293b] text-white h-16 flex items-center justify-between px-4 shrink-0 shadow-lg", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/services",
            className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#334155] hover:bg-[#475569] transition-colors border border-white/5",
            children: [
              /* @__PURE__ */ jsx(Briefcase, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold", children: "Back to Services" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col border-l border-white/10 pl-6", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-lg font-bold leading-tight", children: "Service Invoice" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#10b981]", children: [
            /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#10b981]" }),
            "Create New"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-end", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-sm font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-[#10b981]" }),
            (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-[10px] font-medium text-slate-400", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
            weekday: "short",
            year: "numeric",
            month: "short",
            day: "numeric"
          }) })
        ] }),
        /* @__PURE__ */ jsxs(Badge, { className: "bg-[#10b981]/10 text-[#10b981] border-[#10b981]/30 font-bold px-3 py-1 rounded-full flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#10b981]" }),
          "Online"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0 flex flex-col bg-white border-r border-slate-200 relative", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-[#cbd5e1] py-2 shrink-0", children: /* @__PURE__ */ jsx("h2", { className: "text-center text-slate-700 font-bold uppercase tracking-[0.2em] text-[10px]", children: "Parts / Products" }) }),
        /* @__PURE__ */ jsx("div", { className: "p-4 border-b border-slate-200 shrink-0", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              ref: searchInputRef,
              className: "pl-12 h-10 bg-slate-100 border-slate-200 rounded text-slate-700",
              placeholder: "Search parts used...",
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value)
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-[100px_1fr_150px] px-6 py-3 bg-white border-b border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400", children: [
          /* @__PURE__ */ jsx("div", { children: "Ref.Id" }),
          /* @__PURE__ */ jsx("div", { children: "Product Description" }),
          /* @__PURE__ */ jsx("div", { className: "text-right", children: "Unit Price" })
        ] }),
        /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxs("div", { className: "divide-y divide-slate-50", children: [
          filteredProducts.map((product) => {
            const price = product.product_type === "simple" ? product.base_price : product.variants?.[0]?.price || product.base_price;
            const outOfStock = product.stock <= 0;
            const refId = `#${product.id.toString().padStart(4, "0")}`;
            return /* @__PURE__ */ jsxs(
              "div",
              {
                className: `grid grid-cols-[100px_1fr_150px] px-6 py-3 items-center hover:bg-slate-50 transition-colors cursor-pointer group ${outOfStock ? "opacity-60" : ""}`,
                onClick: () => !outOfStock && addToCart(product),
                children: [
                  /* @__PURE__ */ jsx("div", { className: "text-[10px] font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded w-fit border border-slate-100", children: refId }),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
                    /* @__PURE__ */ jsx("h3", { className: "text-[11px] font-bold text-slate-700 group-hover:text-[#10b981] transition-colors uppercase", children: product.name }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mt-0.5", children: [
                      /* @__PURE__ */ jsxs("span", { className: `text-[9px] font-bold ${outOfStock ? "text-orange-500" : "text-emerald-500"}`, children: [
                        product.stock,
                        " IN STOCK"
                      ] }),
                      /* @__PURE__ */ jsxs("span", { className: "text-[9px] font-medium text-slate-400", children: [
                        "SKU: ",
                        product.sku || "N/A"
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsx("span", { className: "text-sm font-black text-slate-800", children: Number(price || 0).toLocaleString() }),
                    /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold text-slate-400 ml-1", children: "TK" })
                  ] })
                ]
              },
              product.id
            );
          }),
          filteredProducts.length === 0 && /* @__PURE__ */ jsxs("div", { className: "h-80 flex flex-col items-center justify-center text-slate-400", children: [
            /* @__PURE__ */ jsx(Search, { className: "h-8 w-8 opacity-20 mb-4" }),
            /* @__PURE__ */ jsx("p", { className: "font-medium text-sm", children: "No items found" })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 flex flex-col bg-white border-l border-slate-200 z-10 shrink-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-[#d1d5db] flex items-center justify-between px-4 py-2 shrink-0", children: [
          /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxs("label", { className: "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-700", children: [
            /* @__PURE__ */ jsx(UserPlus, { className: "h-3 w-3 text-emerald-600" }),
            " Customer"
          ] }) }),
          /* @__PURE__ */ jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              className: "h-6 px-3 text-[8px] font-black uppercase rounded bg-white text-emerald-600 border-slate-300 hover:bg-emerald-50 shadow-sm",
              onClick: () => {
                setIsNewCustomer(!isNewCustomer);
                setData({ ...data, customer_id: "", customer_name: "", customer_phone: "" });
              },
              children: isNewCustomer ? "Select Existing" : "Add New"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-4 bg-slate-50 border-b border-slate-200 space-y-3", children: [
          isNewCustomer ? /* @__PURE__ */ jsxs("div", { className: "space-y-2 animate-in fade-in slide-in-from-top-1 duration-200", children: [
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Customer Name (Optional)",
                className: "h-10 bg-white border-slate-200 rounded text-sm font-bold",
                value: data.customer_name,
                onChange: (e) => setData("customer_name", e.target.value)
              }
            ),
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Phone Number (Required)",
                className: `h-10 bg-white border-slate-200 rounded text-sm font-bold ${errors.customer_phone ? "border-red-500" : ""}`,
                value: data.customer_phone,
                onChange: (e) => setData("customer_phone", e.target.value),
                required: true
              }
            ),
            errors.customer_phone && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold", children: errors.customer_phone })
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs(Select, { value: data.customer_id, onValueChange: (v) => setData("customer_id", v), children: [
              /* @__PURE__ */ jsx(SelectTrigger, { className: `w-full h-10 bg-white border-slate-200 rounded text-slate-600 text-sm ${errors.customer_id ? "border-red-500" : ""}`, children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Customer" }) }),
              /* @__PURE__ */ jsx(SelectContent, { children: customers.map((c) => /* @__PURE__ */ jsx(SelectItem, { value: c.id.toString(), children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
                /* @__PURE__ */ jsx("span", { className: "font-bold", children: c.name }),
                c.phone && /* @__PURE__ */ jsx("span", { className: "text-[10px] text-slate-400", children: c.phone })
              ] }) }, c.id)) })
            ] }),
            errors.customer_id && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold", children: errors.customer_id })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Technician" }),
              /* @__PURE__ */ jsxs(Select, { value: data.technician_id, onValueChange: (v) => setData("technician_id", v), children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: `h-10 bg-white border-slate-200 rounded text-sm ${errors.technician_id ? "border-red-500" : ""}`, children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Staff" }) }),
                /* @__PURE__ */ jsx(SelectContent, { children: technicians.map((t) => /* @__PURE__ */ jsx(SelectItem, { value: t.id.toString(), children: t.name }, t.id)) })
              ] }),
              errors.technician_id && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold mt-1", children: errors.technician_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Service Type" }),
              /* @__PURE__ */ jsxs(Select, { value: data.service_type, onValueChange: (v) => {
                setData((d) => ({
                  ...d,
                  service_type: v,
                  service_charge: serviceTypes.find((st) => st.name === v)?.charge || d.service_charge
                }));
              }, children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: `h-10 bg-white border-slate-200 rounded text-sm ${errors.service_type ? "border-red-500" : ""}`, children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Service Type" }) }),
                /* @__PURE__ */ jsx(SelectContent, { children: serviceTypes.map((st) => /* @__PURE__ */ jsx(SelectItem, { value: st.name, children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center w-full gap-4", children: [
                  /* @__PURE__ */ jsx("span", { children: st.name }),
                  /* @__PURE__ */ jsxs("span", { className: "text-[10px] text-emerald-600 font-bold", children: [
                    Number(st.charge).toLocaleString(),
                    " TK"
                  ] })
                ] }) }, st.id)) })
              ] }),
              errors.service_type && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold mt-1", children: errors.service_type })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-hidden flex flex-col", children: [
          /* @__PURE__ */ jsx("div", { className: "bg-[#cbd5e1] py-2 shrink-0", children: /* @__PURE__ */ jsx("h2", { className: "text-center text-slate-700 font-bold uppercase tracking-[0.2em] text-[10px]", children: "Used Parts" }) }),
          /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1", children: cart.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "h-full flex flex-col items-center justify-center text-slate-300 p-12 text-center", children: [
            /* @__PURE__ */ jsx(Package, { className: "h-16 w-16 mb-4 opacity-20" }),
            /* @__PURE__ */ jsx("p", { className: "font-bold text-sm", children: "No parts added yet" })
          ] }) : /* @__PURE__ */ jsx("div", { className: "p-3 space-y-2", children: cart.map((item) => /* @__PURE__ */ jsxs("div", { className: "bg-white border border-slate-200 rounded p-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2 min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxs("div", { className: "text-[9px] font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 shrink-0 mt-0.5", children: [
                  "#",
                  item.product_id.toString().padStart(3, "0")
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsx("h4", { className: "font-bold text-xs text-slate-700 leading-tight line-clamp-2", children: item.name }),
                  item.variant_name && /* @__PURE__ */ jsx("p", { className: "text-[9px] text-primary font-bold mt-0.5", children: item.variant_name })
                ] })
              ] }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => removeFromCart(item.id),
                  className: "p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition-all shrink-0",
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-slate-100", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx("span", { className: "text-[8px] font-bold text-slate-400 uppercase", children: "Qty:" }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 bg-slate-50 rounded px-1", children: [
                  /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.id, -1), className: "p-1 text-slate-400 hover:text-slate-600", children: /* @__PURE__ */ jsx(Minus, { className: "h-3 w-3" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-sm font-black text-slate-700 w-6 text-center", children: item.quantity }),
                  /* @__PURE__ */ jsx("button", { onClick: () => updateQuantity(item.id, 1), className: "p-1 text-slate-400 hover:text-slate-600", children: /* @__PURE__ */ jsx(Plus, { className: "h-3 w-3" }) })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                /* @__PURE__ */ jsx("span", { className: "text-[8px] font-bold text-slate-400 uppercase mr-2", children: "Price:" }),
                /* @__PURE__ */ jsx("span", { className: "text-sm font-black text-slate-800", children: (item.price * item.quantity).toLocaleString() })
              ] })
            ] })
          ] }, item.id)) }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white border-t border-slate-200 p-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-4 mb-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Service Charge" }),
              /* @__PURE__ */ jsx(Input, { type: "number", className: "h-10 bg-white border-slate-200 rounded font-bold", value: data.service_charge || "", onChange: (e) => setData("service_charge", Number(e.target.value)) })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Discount (Fixed)" }),
              /* @__PURE__ */ jsx(Input, { type: "number", className: "h-10 bg-white border-slate-200 rounded font-bold", value: data.discount || "", onChange: (e) => setData("discount", Number(e.target.value)) })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Tax (%)" }),
              /* @__PURE__ */ jsx(Input, { type: "number", className: "h-10 bg-white border-slate-200 rounded font-bold", value: data.tax_percentage || "", onChange: (e) => setData("tax_percentage", Number(e.target.value)) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-4 mb-6 pt-4 border-t border-slate-100", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Parts Total" }),
              /* @__PURE__ */ jsxs("div", { className: "text-lg font-black text-slate-600", children: [
                subtotalParts.toLocaleString(),
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-[10px] text-slate-400", children: "TK" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Service Charge" }),
              /* @__PURE__ */ jsxs("div", { className: "text-lg font-black text-slate-600", children: [
                Number(data.service_charge || 0).toLocaleString(),
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-[10px] text-slate-400", children: "TK" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-slate-400 block mb-1", children: "Grand Total" }),
              /* @__PURE__ */ jsxs("div", { className: "text-2xl font-black text-emerald-600 tracking-tight", children: [
                total.toLocaleString(),
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-sm text-slate-400", children: "TK" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                className: "h-14 bg-[#10b981] hover:bg-[#059669] text-white font-black uppercase tracking-widest rounded-lg shadow-lg shadow-[#10b981]/20 transition-all text-sm",
                onClick: handleCheckout,
                disabled: processing,
                children: processing ? "Saving..." : "Create Invoice"
              }
            ),
            /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "destructive",
                className: "h-14 bg-[#f43f5e] hover:bg-[#e11d48] text-white font-black uppercase tracking-widest rounded-lg shadow-lg shadow-[#f43f5e]/20 transition-all flex items-center justify-center gap-2 text-sm",
                onClick: () => {
                  setCart([]);
                  reset();
                },
                children: [
                  /* @__PURE__ */ jsx(X, { className: "h-5 w-5" }),
                  " Cancel"
                ]
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  ServiceCreate as default
};
