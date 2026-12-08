import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useRef, useState, useEffect, useMemo } from "react";
import { useForm, Head, Link } from "@inertiajs/react";
import { LayoutDashboard, Clock, Search, UserPlus, ShoppingCart, Trash2, Minus, Plus, X } from "lucide-react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { u as useToast, S as ScrollArea } from "./use-toast-CULJV9c_.js";
import { T as TooltipProvider } from "../ssr.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-scroll-area";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-select";
function PosIndex({
  customers,
  categories,
  products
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
    payment_method: "cash",
    discount: 0,
    discount_type: "fixed",
    tax_percentage: 0,
    paid_amount: 0,
    less_fixed: 0,
    note: "",
    items: []
  });
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategoryId === "all" || p.category?.id === selectedCategoryId;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.barcode && p.barcode.includes(searchQuery) || p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategoryId]);
  useEffect(() => {
    if (!searchQuery) return;
    let matchedProduct = null;
    let matchedVariant = null;
    for (const p of products) {
      if (p.product_type === "simple" && p.barcode === searchQuery) {
        matchedProduct = p;
        break;
      } else if (p.product_type === "variant") {
        const variant = p.variants.find(
          (v) => v.barcode === searchQuery
        );
        if (variant) {
          matchedProduct = p;
          matchedVariant = variant;
          break;
        }
      }
    }
    if (matchedProduct) {
      addToCart(matchedProduct, matchedVariant);
      setSearchQuery("");
    }
  }, [searchQuery, products]);
  const getPrimaryImage = (p) => {
    const primary = p.images?.find((i) => i.is_primary);
    return primary?.image_path || p.images?.[0]?.image_path || null;
  };
  const addToCart = (product, variant = null) => {
    if (product.product_type === "variant" && !variant) {
      if (product.variants.length > 0) {
        variant = product.variants[0];
      } else {
        return;
      }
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
        if (existing.quantity >= maxStock) {
          return prev;
        }
        return prev.map(
          (item) => item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          product_id: product.id,
          variant_id: variant?.id || null,
          name: product.name,
          variant_name: variantName,
          price: Number(price),
          quantity: 1,
          max_stock: maxStock,
          image: imagePath
        }
      ];
    });
  };
  const updateQuantity = (id, delta) => {
    setCart(
      (prev) => prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          if (newQty > item.max_stock) {
            return item;
          }
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      })
    );
  };
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountAmount = subtotal * Number(data.discount || 0) / 100;
  const total = subtotal - discountAmount - Number(data.less_fixed || 0);
  const handleCheckout = () => {
    const payloadItems = cart.map((c) => ({
      product_id: c.product_id,
      variant_id: c.variant_id,
      quantity: c.quantity,
      unit_price: c.price
    }));
    transform((oldData) => ({
      ...oldData,
      items: payloadItems
    }));
    post("/pos/checkout", {
      onSuccess: (page) => {
        if (!page.props.flash?.error) {
          setCart([]);
          reset();
          setIsNewCustomer(false);
          searchInputRef.current?.focus();
        }
      },
      onError: (err) => {
      }
    });
  };
  return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col h-screen bg-muted/50 overflow-hidden font-sans selection:bg-primary/10 selection:text-primary", children: [
    /* @__PURE__ */ jsx(Head, { title: "Point of Sale | Premium POS" }),
    /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-[#1e293b] text-white h-16 flex items-center justify-between px-4 shrink-0 shadow-lg", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: "/dashboard",
            className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#334155] hover:bg-[#475569] transition-colors border border-white/5",
            children: [
              /* @__PURE__ */ jsx(LayoutDashboard, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold", children: "Dashboard" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col border-l border-white/10 pl-6", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-lg font-bold leading-tight", children: "Smart POS System" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#10b981]", children: [
            /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-[#10b981]" }),
            "Live Transaction"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-end", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-sm font-bold flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-[#10b981]" }),
            (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
            " PM"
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
        /* @__PURE__ */ jsxs("div", { className: "p-4 bg-slate-50/50 border-b border-slate-200 shrink-0", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-center text-slate-500 font-bold uppercase tracking-[0.2em] text-sm mb-4", children: "Products" }),
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                ref: searchInputRef,
                className: "pl-12 h-12 bg-slate-100 border-slate-200 rounded-full focus:ring-0 focus:border-slate-300 placeholder:text-slate-400 text-slate-700",
                placeholder: "Search Products...",
                value: searchQuery,
                onChange: (e) => setSearchQuery(e.target.value)
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-[100px_1fr_150px] px-6 py-3 bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase tracking-widest text-slate-400", children: [
          /* @__PURE__ */ jsx("div", { children: "Ref.Id" }),
          /* @__PURE__ */ jsx("div", { children: "Product Description" }),
          /* @__PURE__ */ jsx("div", { className: "text-right", children: "Unit Price" })
        ] }),
        /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxs("div", { className: "divide-y divide-slate-100", children: [
          filteredProducts.map((product) => {
            const price = product.product_type === "simple" ? product.base_price : product.variants?.[0]?.price || product.base_price;
            const outOfStock = product.stock <= 0;
            const refId = `#${product.id.toString().padStart(4, "0")}`;
            return /* @__PURE__ */ jsxs(
              "div",
              {
                className: `grid grid-cols-[100px_1fr_150px] px-6 py-4 items-center hover:bg-slate-50 transition-colors cursor-pointer group ${outOfStock ? "opacity-60" : ""}`,
                onClick: () => !outOfStock && addToCart(product),
                children: [
                  /* @__PURE__ */ jsx("div", { className: "text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md w-fit", children: refId }),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
                    /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-slate-700 group-hover:text-primary transition-colors", children: product.name }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mt-1", children: [
                      /* @__PURE__ */ jsxs("span", { className: `text-[10px] font-bold uppercase ${outOfStock ? "text-orange-500" : "text-emerald-500"}`, children: [
                        product.stock,
                        " IN STOCK"
                      ] }),
                      /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-medium text-slate-400 uppercase", children: [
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
            /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4", children: /* @__PURE__ */ jsx(Search, { className: "h-8 w-8 opacity-20" }) }),
            /* @__PURE__ */ jsx("p", { className: "font-medium text-sm", children: "No items found" })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 flex flex-col bg-white border-l border-slate-200 z-10 shrink-0 overflow-hidden", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-4 bg-slate-50 border-b border-slate-200", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxs("label", { className: "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400", children: [
              /* @__PURE__ */ jsx(UserPlus, { className: "h-3 w-3" }),
              " ",
              isNewCustomer ? "New Customer" : "Customer"
            ] }),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                className: `h-7 px-3 text-[9px] font-black uppercase rounded transition-all ${isNewCustomer ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-emerald-600 border-emerald-100 hover:bg-emerald-50"}`,
                onClick: () => {
                  setIsNewCustomer(!isNewCustomer);
                  setData({ ...data, customer_id: "", customer_name: "", customer_phone: "" });
                },
                children: isNewCustomer ? "Select Existing" : "Add New"
              }
            )
          ] }),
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
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: data.customer_id,
                onValueChange: (v) => setData("customer_id", v),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: `w-full h-10 bg-white border-slate-200 rounded text-slate-600 text-sm ${errors.customer_id ? "border-red-500" : ""}`, children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Walk-in Customer" }) }),
                  /* @__PURE__ */ jsx(SelectContent, { children: customers.map((c) => /* @__PURE__ */ jsx(SelectItem, { value: c.id.toString(), children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
                    /* @__PURE__ */ jsx("span", { className: "font-bold", children: c.name }),
                    c.phone && /* @__PURE__ */ jsx("span", { className: "text-[10px] text-slate-400", children: c.phone })
                  ] }) }, c.id)) })
                ]
              }
            ),
            errors.customer_id && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold mt-1", children: errors.customer_id })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-hidden flex flex-col", children: [
          /* @__PURE__ */ jsx("div", { className: "px-4 py-3 bg-slate-50 border-b border-slate-200", children: /* @__PURE__ */ jsx("h2", { className: "text-center text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]", children: "Products Will Be Sold" }) }),
          /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1", children: cart.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "h-full flex flex-col items-center justify-center text-slate-300 p-12 text-center", children: [
            /* @__PURE__ */ jsx(ShoppingCart, { className: "h-16 w-16 mb-4 opacity-20" }),
            /* @__PURE__ */ jsx("p", { className: "font-bold text-sm", children: "Cart is empty" })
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
        /* @__PURE__ */ jsxs("div", { className: "bg-white border-t border-slate-200 p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-4 mb-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase text-slate-400 block mb-1", children: "Total Payable" }),
              /* @__PURE__ */ jsxs("div", { className: "text-2xl font-black text-slate-800 tracking-tight", children: [
                total.toLocaleString(),
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-slate-400", children: "TK" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase text-slate-400 block mb-1", children: "Paid Amount" }),
              /* @__PURE__ */ jsx(
                Input,
                {
                  type: "number",
                  className: "h-10 bg-white border-slate-200 rounded font-bold",
                  value: data.paid_amount || "",
                  onChange: (e) => setData("paid_amount", Number(e.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase text-slate-400 block mb-1", children: "Change Return" }),
              /* @__PURE__ */ jsxs("div", { className: "text-2xl font-black text-emerald-500 tracking-tight", children: [
                Math.max(0, (data.paid_amount || 0) - total).toLocaleString(),
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-slate-400", children: "TK" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4 mb-6", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase text-slate-400 block mb-1", children: "Discount (%)" }),
              /* @__PURE__ */ jsx(
                Input,
                {
                  type: "number",
                  className: "h-10 bg-white border-slate-200 rounded font-bold",
                  value: data.discount || "",
                  onChange: (e) => setData("discount", Number(e.target.value))
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase text-slate-400 block mb-1", children: "Less (Fixed)" }),
              /* @__PURE__ */ jsx(
                Input,
                {
                  type: "number",
                  className: "h-10 bg-white border-slate-200 rounded font-bold",
                  value: data.less_fixed || "",
                  onChange: (e) => setData("less_fixed", Number(e.target.value))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                className: "h-12 bg-[#6ee7b7] hover:bg-[#34d399] text-[#065f46] font-black uppercase tracking-widest rounded transition-all",
                onClick: handleCheckout,
                disabled: processing || cart.length === 0,
                children: "Sale"
              }
            ),
            /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "destructive",
                className: "h-12 bg-[#ef4444] hover:bg-[#dc2626] text-white font-black uppercase tracking-widest rounded transition-all flex items-center gap-2",
                onClick: () => {
                  setCart([]);
                  reset();
                },
                children: [
                  /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }),
                  " Cancel Order"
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
  PosIndex as default
};
