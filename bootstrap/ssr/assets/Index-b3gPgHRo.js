import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useRef, useState, useEffect, useMemo } from "react";
import { useForm, Head, Link } from "@inertiajs/react";
import { LayoutDashboard, Receipt, Clock, Minimize2, Maximize2, LayoutGrid, ShoppingCart, Search, X, ScanBarcode, List, Package, Plus, UserPlus, UserCheck, Trash2, Minus, Banknote, CreditCard, Smartphone, Building2, Wallet, FileText, CheckCircle2, Printer } from "lucide-react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { u as useToast, S as ScrollArea } from "./use-toast-CULJV9c_.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { T as TooltipProvider, a as Tooltip, b as TooltipTrigger, d as TooltipContent } from "../ssr.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-separator";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-dialog";
const PAYMENT_METHODS = [
  { id: "cash", label: "Cash", icon: Banknote },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "mobile_banking", label: "bKash / Nagad", icon: Smartphone },
  { id: "bank_transfer", label: "Bank", icon: Building2 },
  { id: "credit", label: "Due / Credit", icon: Wallet }
];
function PosIndex({
  customers = [],
  categories = [],
  products = []
}) {
  const { toast } = useToast();
  const searchInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [mobileTab, setMobileTab] = useState("catalog");
  const [cart, setCart] = useState([]);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);
  const [showNoteField, setShowNoteField] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [clockDisplay, setClockDisplay] = useState({ time: "", date: "" });
  const [variantProduct, setVariantProduct] = useState(null);
  const [lastReceipt, setLastReceipt] = useState(
    null
  );
  const { data, setData, post, processing, reset, errors, transform } = useForm({
    customer_id: "",
    customer_name: "",
    customer_phone: "",
    payment_method: "cash",
    discount: 0,
    discount_type: "percentage",
    tax_percentage: 0,
    paid_amount: 0,
    note: "",
    items: []
  });
  useEffect(() => {
    const updateClock = () => {
      const now = /* @__PURE__ */ new Date();
      setClockDisplay({
        time: now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true
        }),
        date: now.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
          year: "numeric"
        })
      });
    };
    updateClock();
    const timer = setInterval(updateClock, 15e3);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    searchInputRef.current?.focus();
    const handleKeyDown = (e) => {
      if (e.key === "F2") {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      } else if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === "Escape" && document.activeElement === searchInputRef.current) {
        setSearchQuery("");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  const toggleFullscreen = () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {
      });
      setIsFullscreen(false);
    }
  };
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCategory = selectedCategoryId === "all" || p.category?.id === selectedCategoryId;
      if (!matchesCategory) return false;
      if (!q) return true;
      const matchesBasic = p.name.toLowerCase().includes(q) || p.barcode && p.barcode.toLowerCase().includes(q) || p.sku && p.sku.toLowerCase().includes(q);
      const matchesVariant = p.variants?.some(
        (v) => v.sku && v.sku.toLowerCase().includes(q) || v.barcode && v.barcode.toLowerCase().includes(q)
      );
      return matchesBasic || matchesVariant;
    });
  }, [products, searchQuery, selectedCategoryId]);
  const filteredCustomers = useMemo(() => {
    const q = customerSearch.trim().toLowerCase();
    if (!q) return customers.slice(0, 40);
    return customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.phone && c.phone.toLowerCase().includes(q)
    ).slice(0, 40);
  }, [customers, customerSearch]);
  const selectedCustomer = useMemo(
    () => customers.find((c) => c.id.toString() === data.customer_id) || null,
    [customers, data.customer_id]
  );
  useEffect(() => {
    const code = searchQuery.trim();
    if (!code || code.length < 3) return;
    let matchedProduct = null;
    let matchedVariant = null;
    for (const p of products) {
      if (p.product_type === "simple" && p.barcode === code) {
        matchedProduct = p;
        break;
      } else if (p.product_type === "variant") {
        const variant = p.variants.find((v) => v.barcode === code);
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
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith("http") || path.startsWith("/storage/")) return path;
    return `/storage/${path}`;
  };
  const getProductStock = (product) => {
    if (product.product_type === "variant" && product.variants?.length) {
      return product.variants.reduce(
        (sum, v) => sum + Number(v.stock || 0),
        0
      );
    }
    return Number(product.stock || 0);
  };
  const handleProductClick = (product) => {
    const totalStock = getProductStock(product);
    if (totalStock <= 0) {
      toast({
        variant: "destructive",
        title: "Out of stock",
        description: `${product.name} is currently out of stock.`
      });
      return;
    }
    if (product.product_type === "variant" && product.variants.length > 1) {
      setVariantProduct(product);
      return;
    }
    if (product.product_type === "variant" && product.variants.length === 1) {
      addToCart(product, product.variants[0]);
      return;
    }
    addToCart(product, null);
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
    const maxStock = variant ? Number(variant.stock) : Number(product.stock);
    if (maxStock <= 0) {
      toast({
        variant: "destructive",
        title: "Out of stock",
        description: `${product.name} has no available stock.`
      });
      return;
    }
    const variantName = variant ? variant.attribute_values.map((av) => av.value).join(" - ") : "";
    const imagePath = variant?.images?.[0]?.image_path || getPrimaryImage(product);
    let hitLimit = false;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        if (existing.quantity >= maxStock) {
          hitLimit = true;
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
    if (hitLimit) {
      toast({
        variant: "destructive",
        title: "Maximum stock reached",
        description: `Only ${maxStock} units of ${product.name} available.`
      });
    }
  };
  const updateQuantity = (id, delta) => {
    setCart(
      (prev) => prev.map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          if (newQty > item.max_stock) {
            toast({
              variant: "destructive",
              title: "Stock limit reached",
              description: `Max ${item.max_stock} units available.`
            });
            return item;
          }
          return { ...item, quantity: Math.max(1, newQty) };
        }
        return item;
      })
    );
  };
  const setExactQuantity = (id, qty) => {
    setCart(
      (prev) => prev.map((item) => {
        if (item.id === id) {
          const clamped = Math.max(
            1,
            Math.min(item.max_stock, Math.floor(qty || 1))
          );
          return { ...item, quantity: clamped };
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
  const rawDiscount = Math.max(0, Number(data.discount || 0));
  const discountAmount = data.discount_type === "percentage" ? subtotal * Math.min(100, rawDiscount) / 100 : Math.min(subtotal, rawDiscount);
  const totalBeforeTax = Math.max(0, subtotal - discountAmount);
  const taxRate = Math.max(0, Number(data.tax_percentage || 0));
  const taxAmount = totalBeforeTax * taxRate / 100;
  const total = Math.max(0, Math.round((totalBeforeTax + taxAmount) * 100) / 100);
  const totalItemsCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const changeReturn = Math.max(0, (Number(data.paid_amount) || 0) - total);
  const handleCheckout = () => {
    if (cart.length === 0) return;
    if (!isNewCustomer && !data.customer_id) {
      toast({
        variant: "destructive",
        title: "Select a customer",
        description: "Please choose an existing customer or click 'New Customer' to enter a phone number."
      });
      return;
    }
    if (isNewCustomer && !data.customer_phone.trim()) {
      toast({
        variant: "destructive",
        title: "Phone number required",
        description: "Please enter a phone number for the new customer."
      });
      return;
    }
    const snapshot = {
      items: [...cart],
      customerName: isNewCustomer ? data.customer_name || data.customer_phone : selectedCustomer?.name || "Customer",
      customerPhone: isNewCustomer ? data.customer_phone : selectedCustomer?.phone || "",
      paymentMethod: data.payment_method,
      subtotal,
      discountAmount,
      taxAmount,
      total,
      paidAmount: Number(data.paid_amount || total),
      changeAmount: changeReturn,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleString()
    };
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
    post(route("pos.store"), {
      onSuccess: (page) => {
        if (!page.props.flash?.error) {
          setLastReceipt(snapshot);
          setCart([]);
          reset();
          setIsNewCustomer(false);
          setCustomerSearch("");
          setShowNoteField(false);
          setMobileTab("catalog");
          searchInputRef.current?.focus();
        }
      },
      onError: () => {
      }
    });
  };
  const handleResetOrder = () => {
    setCart([]);
    reset();
    setIsNewCustomer(false);
    setCustomerSearch("");
    setShowNoteField(false);
    searchInputRef.current?.focus();
  };
  return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col h-screen bg-background overflow-hidden font-sans selection:bg-primary/10 selection:text-primary", children: [
    /* @__PURE__ */ jsx(Head, { title: "POS Terminal | CarMart Studio" }),
    /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-[#111315] text-white h-16 flex items-center justify-between px-4 md:px-6 shrink-0 border-b border-white/10 shadow-md", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 md:gap-5", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("dashboard"),
            className: "inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-primary transition-colors border border-white/10 text-xs font-bold",
            children: [
              /* @__PURE__ */ jsx(LayoutDashboard, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Dashboard" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("orders.index"),
            className: "hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-xs font-semibold text-white/85",
            children: [
              /* @__PURE__ */ jsx(Receipt, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsx("span", { children: "Orders" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 border-l border-white/10 pl-3 md:pl-5", children: [
          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-lg border-2 border-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-primary" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("h1", { className: "text-sm md:text-base font-extrabold leading-tight tracking-tight", children: [
              "Car",
              /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Mart" }),
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-white/80 font-semibold", children: "POS" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400", children: [
              /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" }),
              "Scanner Ready"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 md:gap-5", children: [
        clockDisplay.time && /* @__PURE__ */ jsxs("div", { className: "hidden sm:flex flex-col items-end", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-xs md:text-sm font-bold flex items-center gap-1.5 text-white", children: [
            /* @__PURE__ */ jsx(Clock, { className: "h-3.5 w-3.5 text-primary" }),
            clockDisplay.time
          ] }),
          /* @__PURE__ */ jsx("div", { className: "text-[10px] font-medium text-white/55", children: clockDisplay.date })
        ] }),
        /* @__PURE__ */ jsxs(Tooltip, { children: [
          /* @__PURE__ */ jsx(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              onClick: toggleFullscreen,
              className: "h-9 w-9 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/80 transition-colors",
              children: isFullscreen ? /* @__PURE__ */ jsx(Minimize2, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Maximize2, { className: "h-4 w-4" })
            }
          ) }),
          /* @__PURE__ */ jsx(TooltipContent, { children: isFullscreen ? "Exit Fullscreen" : "Fullscreen" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "lg:hidden flex border-b border-border bg-card px-3 py-2 gap-2 shrink-0", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => setMobileTab("catalog"),
          className: `flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${mobileTab === "catalog" ? "bg-[#111315] text-white" : "bg-background text-muted-foreground"}`,
          children: [
            /* @__PURE__ */ jsx(LayoutGrid, { className: "h-4 w-4" }),
            "Products (",
            filteredProducts.length,
            ")"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => setMobileTab("cart"),
          className: `flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${mobileTab === "cart" ? "bg-primary text-white" : "bg-background text-muted-foreground"}`,
          children: [
            /* @__PURE__ */ jsx(ShoppingCart, { className: "h-4 w-4" }),
            "Cart (",
            totalItemsCount,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: `flex-1 min-w-0 flex-col bg-background ${mobileTab === "catalog" ? "flex" : "hidden lg:flex"}`,
          children: [
            /* @__PURE__ */ jsxs("div", { className: "p-4 bg-card border-b border-border space-y-3 shrink-0", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
                  /* @__PURE__ */ jsx(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      ref: searchInputRef,
                      className: "pl-10 pr-24 h-11 bg-background border-border rounded-xl focus-visible:ring-primary text-sm font-medium",
                      placeholder: "Search by product name, SKU, or scan barcode (F2)...",
                      value: searchQuery,
                      onChange: (e) => setSearchQuery(e.target.value)
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5", children: [
                    searchQuery && /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setSearchQuery(""),
                        className: "p-1 text-muted-foreground hover:text-foreground",
                        children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
                      }
                    ),
                    /* @__PURE__ */ jsxs("span", { className: "hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-card px-2 py-1 rounded-md border border-border", children: [
                      /* @__PURE__ */ jsx(ScanBarcode, { className: "h-3 w-3 text-primary" }),
                      "F2"
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center bg-background border border-border rounded-xl p-1 shrink-0", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "Grid view",
                      onClick: () => setViewMode("grid"),
                      className: `p-2 rounded-lg transition-colors ${viewMode === "grid" ? "bg-[#111315] text-white" : "text-muted-foreground hover:text-foreground"}`,
                      children: /* @__PURE__ */ jsx(LayoutGrid, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      "aria-label": "List view",
                      onClick: () => setViewMode("list"),
                      className: `p-2 rounded-lg transition-colors ${viewMode === "list" ? "bg-[#111315] text-white" : "text-muted-foreground hover:text-foreground"}`,
                      children: /* @__PURE__ */ jsx(List, { className: "h-4 w-4" })
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none", children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedCategoryId("all"),
                    className: `px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 border ${selectedCategoryId === "all" ? "bg-[#111315] text-white border-[#111315]" : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"}`,
                    children: [
                      "All (",
                      products.length,
                      ")"
                    ]
                  }
                ),
                categories.map((cat) => /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSelectedCategoryId(cat.id),
                    className: `px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors shrink-0 border ${selectedCategoryId === cat.id ? "bg-primary text-white border-primary" : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"}`,
                    children: cat.name
                  },
                  cat.id
                ))
              ] })
            ] }),
            /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsx("div", { className: "p-4", children: filteredProducts.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "py-20 flex flex-col items-center justify-center text-center bg-card rounded-2xl border border-dashed border-border", children: [
              /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-background border border-border rounded-2xl flex items-center justify-center mb-3", children: /* @__PURE__ */ jsx(Search, { className: "h-6 w-6 text-muted-foreground/50" }) }),
              /* @__PURE__ */ jsx("p", { className: "font-bold text-foreground", children: "No matching products found" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Try clearing your search or switching categories." })
            ] }) : viewMode === "grid" ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3.5", children: filteredProducts.map((product) => {
              const price = product.product_type === "simple" ? product.base_price : product.variants?.[0]?.price || product.base_price;
              const stock = getProductStock(product);
              const outOfStock = stock <= 0;
              const lowStock = stock > 0 && stock <= 5;
              const imgUrl = getImageUrl(
                getPrimaryImage(product)
              );
              return /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  disabled: outOfStock,
                  onClick: () => handleProductClick(
                    product
                  ),
                  className: `group text-left bg-card rounded-2xl border border-border p-3 transition-all flex flex-col justify-between gap-2.5 ${outOfStock ? "opacity-55 cursor-not-allowed" : "hover:border-primary/50 hover:shadow-md active:scale-[0.98]"}`,
                  children: [
                    /* @__PURE__ */ jsxs("div", { children: [
                      /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/3] w-full rounded-xl bg-background border border-border/60 overflow-hidden mb-2.5 flex items-center justify-center p-2", children: [
                        imgUrl ? /* @__PURE__ */ jsx(
                          "img",
                          {
                            src: imgUrl,
                            alt: product.name,
                            loading: "lazy",
                            className: "w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                          }
                        ) : /* @__PURE__ */ jsx(Package, { className: "h-8 w-8 text-muted-foreground/30" }),
                        /* @__PURE__ */ jsx(
                          "span",
                          {
                            className: `absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold ${outOfStock ? "bg-red-100 text-red-700" : lowStock ? "bg-amber-100 text-amber-800" : "bg-emerald-100 text-emerald-800"}`,
                            children: outOfStock ? "Out" : `${stock} left`
                          }
                        ),
                        product.product_type === "variant" && product.variants.length > 1 && /* @__PURE__ */ jsxs("span", { className: "absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-[#111315]/85 text-white text-[9px] font-bold uppercase tracking-wider", children: [
                          product.variants.length,
                          " ",
                          "Variants"
                        ] })
                      ] }),
                      /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate", children: product.category?.name || product.sku || `#${product.id}` }),
                      /* @__PURE__ */ jsx("h3", { className: "text-xs md:text-sm font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug mt-0.5", children: product.name })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border/70", children: [
                      /* @__PURE__ */ jsxs("span", { className: "text-sm md:text-base font-extrabold text-foreground", children: [
                        "৳",
                        Number(
                          price || 0
                        ).toLocaleString()
                      ] }),
                      /* @__PURE__ */ jsx("span", { className: "h-7 w-7 rounded-lg bg-background group-hover:bg-primary group-hover:text-white border border-border group-hover:border-primary flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5" }) })
                    ] })
                  ]
                },
                product.id
              );
            }) }) : /* @__PURE__ */ jsx("div", { className: "bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border", children: filteredProducts.map((product) => {
              const price = product.product_type === "simple" ? product.base_price : product.variants?.[0]?.price || product.base_price;
              const stock = getProductStock(product);
              const outOfStock = stock <= 0;
              const imgUrl = getImageUrl(
                getPrimaryImage(product)
              );
              return /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  disabled: outOfStock,
                  onClick: () => handleProductClick(
                    product
                  ),
                  className: `w-full text-left flex items-center justify-between gap-4 px-4 py-3 transition-colors ${outOfStock ? "opacity-55 cursor-not-allowed" : "hover:bg-background"}`,
                  children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3.5 min-w-0", children: [
                      /* @__PURE__ */ jsx("div", { className: "w-11 h-11 rounded-xl bg-background border border-border flex items-center justify-center p-1 shrink-0 overflow-hidden", children: imgUrl ? /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: imgUrl,
                          alt: product.name,
                          className: "w-full h-full object-contain"
                        }
                      ) : /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-muted-foreground/40" }) }),
                      /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsx("h3", { className: "text-sm font-bold text-foreground truncate", children: product.name }),
                        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 text-[11px] text-muted-foreground mt-0.5", children: [
                          /* @__PURE__ */ jsxs(
                            "span",
                            {
                              className: `font-semibold ${outOfStock ? "text-red-600" : "text-emerald-600"}`,
                              children: [
                                stock,
                                " in stock"
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsx("span", { children: "•" }),
                          /* @__PURE__ */ jsxs("span", { children: [
                            "SKU:",
                            " ",
                            product.sku || `#${product.id}`
                          ] }),
                          product.product_type === "variant" && /* @__PURE__ */ jsxs(Fragment, { children: [
                            /* @__PURE__ */ jsx("span", { children: "•" }),
                            /* @__PURE__ */ jsxs("span", { className: "text-primary font-semibold", children: [
                              product.variants.length,
                              " ",
                              "variants"
                            ] })
                          ] })
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
                      /* @__PURE__ */ jsxs("span", { className: "text-sm font-extrabold text-foreground", children: [
                        "৳",
                        Number(
                          price || 0
                        ).toLocaleString()
                      ] }),
                      /* @__PURE__ */ jsx("span", { className: "h-8 w-8 rounded-lg bg-background border border-border flex items-center justify-center text-foreground", children: /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }) })
                    ] })
                  ]
                },
                product.id
              );
            }) }) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: `w-full lg:w-[430px] xl:w-[460px] flex-col bg-card border-l border-border z-10 shrink-0 overflow-hidden ${mobileTab === "cart" ? "flex" : "hidden lg:flex"}`,
          children: [
            /* @__PURE__ */ jsxs("div", { className: "p-4 bg-card border-b border-border space-y-2.5 shrink-0", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground", children: [
                  isNewCustomer ? /* @__PURE__ */ jsx(UserPlus, { className: "h-3.5 w-3.5 text-primary" }) : /* @__PURE__ */ jsx(UserCheck, { className: "h-3.5 w-3.5 text-primary" }),
                  isNewCustomer ? "New Walk-In Customer" : "Select Customer"
                ] }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setIsNewCustomer(!isNewCustomer);
                      setCustomerDropdownOpen(false);
                      setData({
                        ...data,
                        customer_id: "",
                        customer_name: "",
                        customer_phone: ""
                      });
                    },
                    className: `px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors border ${isNewCustomer ? "bg-[#111315] text-white border-[#111315]" : "bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-white"}`,
                    children: isNewCustomer ? "Existing List" : "+ New Customer"
                  }
                )
              ] }),
              isNewCustomer ? /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    placeholder: "Name (Optional)",
                    className: "h-10 bg-background border-border rounded-xl text-xs font-semibold",
                    value: data.customer_name,
                    onChange: (e) => setData(
                      "customer_name",
                      e.target.value
                    )
                  }
                ),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    placeholder: "Phone * (01XXX...)",
                    className: `h-10 bg-background border-border rounded-xl text-xs font-semibold ${errors.customer_phone ? "border-red-500" : ""}`,
                    value: data.customer_phone,
                    onChange: (e) => setData(
                      "customer_phone",
                      e.target.value
                    ),
                    required: true
                  }
                )
              ] }) : /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setCustomerDropdownOpen(
                      !customerDropdownOpen
                    ),
                    className: `w-full h-10 px-3 bg-background border rounded-xl text-left flex items-center justify-between text-xs font-semibold transition-colors ${errors.customer_id ? "border-red-500" : "border-border hover:border-foreground/40"}`,
                    children: [
                      /* @__PURE__ */ jsx("span", { className: "truncate text-foreground", children: selectedCustomer ? `${selectedCustomer.name}${selectedCustomer.phone ? ` (${selectedCustomer.phone})` : ""}` : "Choose customer by name or phone..." }),
                      /* @__PURE__ */ jsx(Search, { className: "h-3.5 w-3.5 text-muted-foreground shrink-0 ml-2" })
                    ]
                  }
                ),
                customerDropdownOpen && /* @__PURE__ */ jsxs("div", { className: "absolute left-0 right-0 top-full mt-1.5 bg-card border border-border rounded-xl shadow-xl z-40 overflow-hidden", children: [
                  /* @__PURE__ */ jsx("div", { className: "p-2 border-b border-border bg-background/60", children: /* @__PURE__ */ jsx(
                    Input,
                    {
                      autoFocus: true,
                      placeholder: "Search customer name / phone...",
                      value: customerSearch,
                      onChange: (e) => setCustomerSearch(
                        e.target.value
                      ),
                      className: "h-9 text-xs bg-card rounded-lg"
                    }
                  ) }),
                  /* @__PURE__ */ jsx("div", { className: "max-h-52 overflow-y-auto divide-y divide-border/60", children: filteredCustomers.length === 0 ? /* @__PURE__ */ jsx("div", { className: "p-3 text-center text-xs text-muted-foreground", children: "No customer found" }) : filteredCustomers.map(
                    (c) => /* @__PURE__ */ jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => {
                          setData(
                            "customer_id",
                            c.id.toString()
                          );
                          setCustomerDropdownOpen(
                            false
                          );
                        },
                        className: `w-full text-left px-3 py-2.5 text-xs hover:bg-background flex items-center justify-between ${data.customer_id === c.id.toString() ? "bg-primary/5 text-primary font-bold" : "text-foreground"}`,
                        children: [
                          /* @__PURE__ */ jsx("span", { className: "font-semibold truncate", children: c.name }),
                          c.phone && /* @__PURE__ */ jsx("span", { className: "text-[11px] text-muted-foreground ml-2 shrink-0", children: c.phone })
                        ]
                      },
                      c.id
                    )
                  ) })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "px-4 py-2.5 bg-background/70 border-b border-border flex items-center justify-between shrink-0", children: [
              /* @__PURE__ */ jsxs("span", { className: "text-[11px] font-extrabold uppercase tracking-wider text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(ShoppingCart, { className: "h-3.5 w-3.5 text-primary" }),
                "Current Bill (",
                totalItemsCount,
                " items)"
              ] }),
              cart.length > 0 && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: handleResetOrder,
                  className: "text-[11px] font-bold text-muted-foreground hover:text-primary transition-colors",
                  children: "Clear All"
                }
              )
            ] }),
            /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1 bg-background/40", children: cart.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "py-16 px-6 flex flex-col items-center justify-center text-center", children: [
              /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center mb-3", children: /* @__PURE__ */ jsx(ShoppingCart, { className: "h-6 w-6 text-muted-foreground/40" }) }),
              /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground", children: "No items in bill yet" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Click any product or scan a barcode to add." })
            ] }) : /* @__PURE__ */ jsx("div", { className: "p-3 space-y-2", children: cart.map((item) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "bg-card border border-border rounded-xl p-3 shadow-2xs",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
                    /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
                      /* @__PURE__ */ jsx("h4", { className: "font-bold text-xs text-foreground leading-snug line-clamp-2", children: item.name }),
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                        item.variant_name && /* @__PURE__ */ jsx("span", { className: "text-[10px] font-semibold text-primary", children: item.variant_name }),
                        /* @__PURE__ */ jsxs("span", { className: "text-[10px] text-muted-foreground", children: [
                          "৳",
                          item.price.toLocaleString(),
                          " ",
                          "each"
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => removeFromCart(item.id),
                        className: "p-1.5 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-colors shrink-0",
                        children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pt-2 border-t border-border/60", children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center bg-background border border-border rounded-lg p-0.5", children: [
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(
                            item.id,
                            -1
                          ),
                          className: "h-7 w-7 flex items-center justify-center rounded-md hover:bg-card text-foreground",
                          children: /* @__PURE__ */ jsx(Minus, { className: "h-3 w-3" })
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "input",
                        {
                          type: "number",
                          min: 1,
                          max: item.max_stock,
                          value: item.quantity,
                          onChange: (e) => setExactQuantity(
                            item.id,
                            Number(
                              e.target.value
                            )
                          ),
                          className: "w-10 text-center text-xs font-extrabold text-foreground bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => updateQuantity(
                            item.id,
                            1
                          ),
                          className: "h-7 w-7 flex items-center justify-center rounded-md hover:bg-card text-foreground",
                          children: /* @__PURE__ */ jsx(Plus, { className: "h-3 w-3" })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxs("span", { className: "text-sm font-extrabold text-foreground", children: [
                      "৳",
                      (item.price * item.quantity).toLocaleString()
                    ] })
                  ] })
                ]
              },
              item.id
            )) }) }),
            /* @__PURE__ */ jsxs("div", { className: "bg-card border-t border-border p-4 space-y-3.5 shrink-0", children: [
              /* @__PURE__ */ jsx("div", { className: "grid grid-cols-5 gap-1.5", children: PAYMENT_METHODS.map((pm) => {
                const Icon = pm.icon;
                const active = data.payment_method === pm.id;
                return /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setData("payment_method", pm.id),
                    className: `py-2 px-1 rounded-xl border text-[10px] font-bold flex flex-col items-center gap-1 transition-all ${active ? "bg-[#111315] text-white border-[#111315]" : "bg-background text-muted-foreground border-border hover:border-foreground/30"}`,
                    children: [
                      /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" }),
                      /* @__PURE__ */ jsx("span", { className: "truncate w-full text-center", children: pm.label })
                    ]
                  },
                  pm.id
                );
              }) }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-2.5", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-muted-foreground", children: "Discount" }),
                    /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setData(
                          "discount_type",
                          data.discount_type === "percentage" ? "fixed" : "percentage"
                        ),
                        className: "px-1.5 py-0.5 rounded bg-background border border-border text-[10px] font-extrabold text-primary",
                        children: data.discount_type === "percentage" ? "%" : "৳"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      type: "number",
                      min: 0,
                      placeholder: "0",
                      className: "h-9 bg-background border-border rounded-xl text-xs font-bold",
                      value: data.discount || "",
                      onChange: (e) => setData(
                        "discount",
                        Math.max(
                          0,
                          Number(e.target.value)
                        )
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-muted-foreground block mb-1", children: "VAT / Tax (%)" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      type: "number",
                      min: 0,
                      placeholder: "0",
                      className: "h-9 bg-background border-border rounded-xl text-xs font-bold",
                      value: data.tax_percentage || "",
                      onChange: (e) => setData(
                        "tax_percentage",
                        Math.max(
                          0,
                          Number(e.target.value)
                        )
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-muted-foreground block mb-1", children: "Cash Paid" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      type: "number",
                      min: 0,
                      placeholder: total.toString(),
                      className: "h-9 bg-background border-border rounded-xl text-xs font-bold",
                      value: data.paid_amount || "",
                      onChange: (e) => setData(
                        "paid_amount",
                        Math.max(
                          0,
                          Number(e.target.value)
                        )
                      )
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 overflow-x-auto scrollbar-none", children: [
                  /* @__PURE__ */ jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setData("paid_amount", total),
                      className: "px-2.5 py-1 rounded-lg bg-background border border-border text-[10px] font-bold text-foreground hover:border-primary shrink-0",
                      children: "Exact"
                    }
                  ),
                  [500, 1e3, 2e3, 5e3].map((amt) => /* @__PURE__ */ jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setData("paid_amount", amt),
                      className: "px-2 py-1 rounded-lg bg-background border border-border text-[10px] font-bold text-muted-foreground hover:text-foreground hover:border-foreground/30 shrink-0",
                      children: [
                        "৳",
                        amt
                      ]
                    },
                    amt
                  ))
                ] }),
                /* @__PURE__ */ jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setShowNoteField(!showNoteField),
                    className: `inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider shrink-0 ${showNoteField || data.note ? "text-primary" : "text-muted-foreground hover:text-foreground"}`,
                    children: [
                      /* @__PURE__ */ jsx(FileText, { className: "h-3 w-3" }),
                      "Note"
                    ]
                  }
                )
              ] }),
              showNoteField && /* @__PURE__ */ jsx(
                Input,
                {
                  placeholder: "Order note / vehicle model / mechanic reference...",
                  value: data.note,
                  onChange: (e) => setData("note", e.target.value),
                  className: "h-9 bg-background border-border rounded-xl text-xs"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "bg-background rounded-xl border border-border p-3 space-y-1.5 text-xs", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-semibold text-foreground", children: [
                    "৳",
                    subtotal.toLocaleString()
                  ] })
                ] }),
                discountAmount > 0 && /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-primary", children: [
                  /* @__PURE__ */ jsx("span", { children: "Discount" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-semibold", children: [
                    "-৳",
                    discountAmount.toLocaleString()
                  ] })
                ] }),
                taxAmount > 0 && /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsxs("span", { children: [
                    "Tax (",
                    taxRate,
                    "%)"
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "font-semibold text-foreground", children: [
                    "+৳",
                    taxAmount.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsx(Separator, {}),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between pt-0.5", children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground block", children: "Payable Total" }),
                    /* @__PURE__ */ jsxs("span", { className: "text-xl font-black text-foreground", children: [
                      "৳",
                      total.toLocaleString()
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground block", children: "Change Return" }),
                    /* @__PURE__ */ jsxs("span", { className: "text-lg font-extrabold text-emerald-600", children: [
                      "৳",
                      changeReturn.toLocaleString()
                    ] })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-2.5", children: [
                /* @__PURE__ */ jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: handleResetOrder,
                    disabled: cart.length === 0 && !data.note,
                    className: "col-span-1 h-11 rounded-xl border-border font-bold text-xs uppercase tracking-wider text-muted-foreground hover:text-primary hover:border-primary/40",
                    children: [
                      /* @__PURE__ */ jsx(X, { className: "h-4 w-4 mr-1" }),
                      "Reset"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  Button,
                  {
                    type: "button",
                    onClick: handleCheckout,
                    disabled: processing || cart.length === 0,
                    className: "col-span-2 h-11 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm",
                    children: [
                      /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 mr-1.5" }),
                      processing ? "Processing..." : `Complete Sale · ৳${total.toLocaleString()}`
                    ]
                  }
                )
              ] })
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open: !!variantProduct,
        onOpenChange: (open) => !open && setVariantProduct(null),
        children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[460px] rounded-2xl", children: [
          /* @__PURE__ */ jsxs(DialogHeader, { children: [
            /* @__PURE__ */ jsx(DialogTitle, { className: "text-lg font-extrabold text-foreground", children: "Choose Variant" }),
            /* @__PURE__ */ jsx(DialogDescription, { className: "text-xs", children: variantProduct?.name })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-2 py-2 max-h-80 overflow-y-auto", children: variantProduct?.variants.map((variant) => {
            const label = variant.attribute_values?.map((av) => av.value).join(" / ") || variant.sku || `Variant #${variant.id}`;
            const out = Number(variant.stock) <= 0;
            return /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                disabled: out,
                onClick: () => {
                  if (variantProduct) {
                    addToCart(
                      variantProduct,
                      variant
                    );
                    setVariantProduct(null);
                  }
                },
                className: `w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${out ? "opacity-50 cursor-not-allowed bg-muted" : "bg-background hover:border-primary hover:bg-primary/5"}`,
                children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground", children: label }),
                    /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      out ? "Out of stock" : `${variant.stock} in stock`,
                      variant.sku ? ` · SKU: ${variant.sku}` : ""
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "font-extrabold text-sm text-primary shrink-0", children: [
                    "৳",
                    Number(
                      variant.price
                    ).toLocaleString()
                  ] })
                ]
              },
              variant.id
            );
          }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open: !!lastReceipt,
        onOpenChange: (open) => !open && setLastReceipt(null),
        children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[420px] rounded-2xl", children: [
          /* @__PURE__ */ jsxs(DialogHeader, { children: [
            /* @__PURE__ */ jsxs(DialogTitle, { className: "flex items-center gap-2 text-lg font-extrabold text-foreground", children: [
              /* @__PURE__ */ jsx(CheckCircle2, { className: "h-5 w-5 text-emerald-600" }),
              "Sale Completed"
            ] }),
            /* @__PURE__ */ jsxs(DialogDescription, { className: "text-xs", children: [
              lastReceipt?.timestamp,
              " · Customer:",
              " ",
              lastReceipt?.customerName
            ] })
          ] }),
          lastReceipt && /* @__PURE__ */ jsxs("div", { className: "space-y-4 py-2", children: [
            /* @__PURE__ */ jsx("div", { className: "bg-background rounded-xl border border-border p-3.5 space-y-2 max-h-52 overflow-y-auto text-xs", children: lastReceipt.items.map((item) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "flex justify-between gap-2",
                children: [
                  /* @__PURE__ */ jsxs("span", { className: "text-foreground font-medium", children: [
                    item.quantity,
                    "× ",
                    item.name,
                    item.variant_name ? ` (${item.variant_name})` : ""
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "font-bold text-foreground shrink-0", children: [
                    "৳",
                    (item.price * item.quantity).toLocaleString()
                  ] })
                ]
              },
              item.id
            )) }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 text-xs px-1", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsx("span", { children: "Total Payable" }),
                /* @__PURE__ */ jsxs("span", { className: "font-extrabold text-foreground text-sm", children: [
                  "৳",
                  lastReceipt.total.toLocaleString()
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                /* @__PURE__ */ jsxs("span", { children: [
                  "Paid (",
                  lastReceipt.paymentMethod,
                  ")"
                ] }),
                /* @__PURE__ */ jsxs("span", { className: "font-semibold text-foreground", children: [
                  "৳",
                  lastReceipt.paidAmount.toLocaleString()
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-emerald-600 font-bold", children: [
                /* @__PURE__ */ jsx("span", { children: "Change Return" }),
                /* @__PURE__ */ jsxs("span", { children: [
                  "৳",
                  lastReceipt.changeAmount.toLocaleString()
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(DialogFooter, { className: "gap-2 sm:gap-2", children: [
            /* @__PURE__ */ jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => window.print(),
                className: "flex-1 rounded-xl font-bold text-xs uppercase tracking-wider",
                children: [
                  /* @__PURE__ */ jsx(Printer, { className: "h-4 w-4 mr-1.5" }),
                  "Print"
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                type: "button",
                onClick: () => {
                  setLastReceipt(null);
                  searchInputRef.current?.focus();
                },
                className: "flex-1 bg-[#111315] hover:bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider",
                children: "Next Sale"
              }
            )
          ] })
        ] })
      }
    )
  ] }) });
}
export {
  PosIndex as default
};
