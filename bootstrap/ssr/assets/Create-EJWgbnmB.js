import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { useRef, useState, useEffect, useMemo } from "react";
import { useForm, Head, Link } from "@inertiajs/react";
import { ArrowLeft, Settings2, Wrench, Clock, Minimize2, Maximize2, Package, Search, X, ScanBarcode, LayoutGrid, List, Plus, UserPlus, UserCheck, Trash2, Minus, Banknote, CreditCard, Smartphone, Building2, Wallet, FileText, CheckCircle2 } from "lucide-react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { u as useToast, S as ScrollArea } from "./use-toast-CULJV9c_.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { T as TooltipProvider, a as Tooltip, b as TooltipTrigger, d as TooltipContent } from "../ssr.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription } from "./dialog-BOgEMPGl.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-separator";
import "@radix-ui/react-select";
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
  { id: "credit", label: "Credit", icon: Wallet }
];
function ServiceCreate({
  customers = [],
  technicians = [],
  categories = [],
  products = [],
  serviceTypes = []
}) {
  const { toast } = useToast();
  const searchInputRef = useRef(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");
  const [viewMode, setViewMode] = useState("grid");
  const [mobileTab, setMobileTab] = useState("ticket");
  const [cart, setCart] = useState([]);
  const [isNewCustomer, setIsNewCustomer] = useState(false);
  const [customerSearch, setCustomerSearch] = useState("");
  const [customerDropdownOpen, setCustomerDropdownOpen] = useState(false);
  const [customServiceMode, setCustomServiceMode] = useState(
    serviceTypes.length === 0
  );
  const [showNoteField, setShowNoteField] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [variantProduct, setVariantProduct] = useState(null);
  const [clockDisplay, setClockDisplay] = useState({ time: "", date: "" });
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
      const matchesCategory = selectedCategoryId === "all" || p.category?.id === selectedCategoryId || p.category_id === selectedCategoryId;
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
  const handleProductClick = (product) => {
    const totalStock = getProductStock(product);
    if (totalStock <= 0) {
      toast({
        variant: "destructive",
        title: "Out of stock",
        description: `${product.name} has no available stock.`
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
        description: `${product.name} is out of stock.`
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
        description: `Only ${maxStock} units available for ${product.name}.`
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
  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item.id !== id));
  const subtotalParts = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const serviceCharge = Math.max(0, Number(data.service_charge || 0));
  const subtotal = subtotalParts + serviceCharge;
  const discountAmount = Math.min(
    subtotal,
    Math.max(0, Number(data.discount || 0))
  );
  const totalBeforeTax = Math.max(0, subtotal - discountAmount);
  const taxRate = Math.max(0, Number(data.tax_percentage || 0));
  const taxAmount = totalBeforeTax * taxRate / 100;
  const total = Math.max(
    0,
    Math.round((totalBeforeTax + taxAmount) * 100) / 100
  );
  const partsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const handleCheckout = () => {
    if (!isNewCustomer && !data.customer_id) {
      toast({
        variant: "destructive",
        title: "Select a customer",
        description: "Choose an existing customer or click '+ New Customer' to enter a phone number."
      });
      return;
    }
    if (isNewCustomer && !data.customer_phone.trim()) {
      toast({
        variant: "destructive",
        title: "Customer phone required",
        description: "Please enter a phone number for the customer."
      });
      return;
    }
    if (!data.technician_id) {
      toast({
        variant: "destructive",
        title: "Assign technician",
        description: "Please select the assigned technician/staff."
      });
      return;
    }
    if (!data.service_type.trim()) {
      toast({
        variant: "destructive",
        title: "Select service type",
        description: "Please choose or enter a service type for this invoice."
      });
      return;
    }
    transform((oldData) => ({
      ...oldData,
      parts: cart.map((c) => ({
        product_id: c.product_id,
        variant_id: c.variant_id,
        quantity: c.quantity,
        unit_price: c.price
      }))
    }));
    post(route("services.store"), {
      onSuccess: (page) => {
        if (!page.props.flash?.error) {
          setCart([]);
          reset();
          setIsNewCustomer(false);
          setCustomerSearch("");
          setShowNoteField(false);
        }
      },
      onError: () => {
      }
    });
  };
  const handleReset = () => {
    setCart([]);
    reset();
    setIsNewCustomer(false);
    setCustomerSearch("");
    setShowNoteField(false);
  };
  return /* @__PURE__ */ jsx(TooltipProvider, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col h-screen bg-background overflow-hidden font-sans selection:bg-primary/10 selection:text-primary", children: [
    /* @__PURE__ */ jsx(Head, { title: "Service Bay Invoice | CarMart Studio" }),
    /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-[#111315] text-white h-16 flex items-center justify-between px-4 md:px-6 shrink-0 border-b border-white/10 shadow-md", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 md:gap-5", children: [
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("services.index"),
            className: "inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-primary transition-colors border border-white/10 text-xs font-bold",
            children: [
              /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Service Invoices" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("service-types.index"),
            className: "hidden md:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-xs font-semibold text-white/85",
            children: [
              /* @__PURE__ */ jsx(Settings2, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsx("span", { children: "Service Types" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 border-l border-white/10 pl-3 md:pl-5", children: [
          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(Wrench, { className: "h-4 w-4 text-primary" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("h1", { className: "text-sm md:text-base font-extrabold leading-tight tracking-tight", children: [
              "Service Bay",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Invoice" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400", children: [
              /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" }),
              "Workshop Terminal"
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
          onClick: () => setMobileTab("ticket"),
          className: `flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${mobileTab === "ticket" ? "bg-primary text-white" : "bg-background text-muted-foreground"}`,
          children: [
            /* @__PURE__ */ jsx(Wrench, { className: "h-4 w-4" }),
            "Job Ticket (",
            partsCount,
            " parts)"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => setMobileTab("parts"),
          className: `flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${mobileTab === "parts" ? "bg-[#111315] text-white" : "bg-background text-muted-foreground"}`,
          children: [
            /* @__PURE__ */ jsx(Package, { className: "h-4 w-4" }),
            "Add Parts (",
            filteredProducts.length,
            ")"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: `flex-1 min-w-0 flex-col bg-background ${mobileTab === "parts" ? "flex" : "hidden lg:flex"}`,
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
                      placeholder: "Search spare parts, accessories, SKU, or scan barcode (F2)...",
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
                      "All Parts (",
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
              /* @__PURE__ */ jsx("p", { className: "font-bold text-foreground", children: "No matching parts found" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Try clearing your search filter or select another category." })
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
                      /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground truncate", children: product.sku || `#${product.id}` }),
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
          className: `w-full lg:w-[460px] xl:w-[500px] flex-col bg-card border-l border-border z-10 shrink-0 overflow-hidden ${mobileTab === "ticket" ? "flex" : "hidden lg:flex"}`,
          children: [
            /* @__PURE__ */ jsxs("div", { className: "p-4 bg-card border-b border-border space-y-3 shrink-0", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground", children: [
                  isNewCustomer ? /* @__PURE__ */ jsx(UserPlus, { className: "h-3.5 w-3.5 text-primary" }) : /* @__PURE__ */ jsx(UserCheck, { className: "h-3.5 w-3.5 text-primary" }),
                  isNewCustomer ? "New Walk-In Customer" : "Customer"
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
                  /* @__PURE__ */ jsx("div", { className: "max-h-48 overflow-y-auto divide-y divide-border/60", children: filteredCustomers.length === 0 ? /* @__PURE__ */ jsx("div", { className: "p-3 text-center text-xs text-muted-foreground", children: "No customer found" }) : filteredCustomers.map(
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
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1", children: [
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground block mb-1", children: "Technician *" }),
                  /* @__PURE__ */ jsxs(
                    Select,
                    {
                      value: data.technician_id,
                      onValueChange: (v) => setData("technician_id", v),
                      children: [
                        /* @__PURE__ */ jsx(
                          SelectTrigger,
                          {
                            className: `h-10 bg-background border-border rounded-xl text-xs font-semibold ${errors.technician_id ? "border-red-500" : ""}`,
                            children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Assign Staff..." })
                          }
                        ),
                        /* @__PURE__ */ jsx(SelectContent, { children: technicians.map((t) => /* @__PURE__ */ jsx(
                          SelectItem,
                          {
                            value: t.id.toString(),
                            children: t.name
                          },
                          t.id
                        )) })
                      ]
                    }
                  ),
                  errors.technician_id && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-primary font-bold mt-1", children: errors.technician_id })
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-1", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground", children: "Service Type *" }),
                    serviceTypes.length > 0 && /* @__PURE__ */ jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => setCustomServiceMode(
                          !customServiceMode
                        ),
                        className: "text-[10px] font-bold text-primary hover:underline",
                        children: customServiceMode ? "Preset List" : "Custom"
                      }
                    )
                  ] }),
                  customServiceMode ? /* @__PURE__ */ jsx(
                    Input,
                    {
                      placeholder: "e.g. Ceramic 9H Studio",
                      value: data.service_type,
                      onChange: (e) => setData(
                        "service_type",
                        e.target.value
                      ),
                      className: `h-10 bg-background border-border rounded-xl text-xs font-semibold ${errors.service_type ? "border-red-500" : ""}`
                    }
                  ) : /* @__PURE__ */ jsxs(
                    Select,
                    {
                      value: data.service_type,
                      onValueChange: (v) => {
                        const matched = serviceTypes.find(
                          (st) => st.name === v
                        );
                        setData((d) => ({
                          ...d,
                          service_type: v,
                          service_charge: matched ? Number(matched.charge) : d.service_charge
                        }));
                      },
                      children: [
                        /* @__PURE__ */ jsx(
                          SelectTrigger,
                          {
                            className: `h-10 bg-background border-border rounded-xl text-xs font-semibold ${errors.service_type ? "border-red-500" : ""}`,
                            children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Choose Service..." })
                          }
                        ),
                        /* @__PURE__ */ jsx(SelectContent, { children: serviceTypes.map((st) => /* @__PURE__ */ jsx(
                          SelectItem,
                          {
                            value: st.name,
                            children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 w-full", children: [
                              /* @__PURE__ */ jsx("span", { children: st.name }),
                              /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-bold text-primary", children: [
                                "৳",
                                Number(
                                  st.charge
                                ).toLocaleString()
                              ] })
                            ] })
                          },
                          st.id
                        )) })
                      ]
                    }
                  ),
                  errors.service_type && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-primary font-bold mt-1", children: errors.service_type })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "px-4 py-2.5 bg-background/70 border-b border-border flex items-center justify-between shrink-0", children: [
              /* @__PURE__ */ jsxs("span", { className: "text-[11px] font-extrabold uppercase tracking-wider text-foreground flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Package, { className: "h-3.5 w-3.5 text-primary" }),
                "Used Parts (",
                partsCount,
                " units)"
              ] }),
              cart.length > 0 && /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setCart([]),
                  className: "text-[11px] font-bold text-muted-foreground hover:text-primary transition-colors",
                  children: "Clear Parts"
                }
              )
            ] }),
            /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1 bg-background/40", children: cart.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "py-12 px-6 flex flex-col items-center justify-center text-center", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-card border border-border flex items-center justify-center mb-3", children: /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-muted-foreground/40" }) }),
              /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground", children: "No spare parts added" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1 max-w-xs", children: "Click parts on the left to include them, or proceed directly for labor-only services." })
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
            /* @__PURE__ */ jsxs("div", { className: "bg-card border-t border-border p-4 space-y-3 shrink-0", children: [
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
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-muted-foreground block mb-1", children: "Service Fee (৳)" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      type: "number",
                      min: 0,
                      placeholder: "0",
                      className: "h-9 bg-background border-border rounded-xl text-xs font-bold",
                      value: data.service_charge || "",
                      onChange: (e) => setData(
                        "service_charge",
                        Math.max(
                          0,
                          Number(e.target.value)
                        )
                      )
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { children: [
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-muted-foreground block mb-1", children: "Discount (৳)" }),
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
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-bold uppercase text-muted-foreground block mb-1", children: "Tax (%)" }),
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
                ] })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setShowNoteField(!showNoteField),
                  className: `inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${showNoteField || data.note ? "text-primary" : "text-muted-foreground hover:text-foreground"}`,
                  children: [
                    /* @__PURE__ */ jsx(FileText, { className: "h-3.5 w-3.5" }),
                    showNoteField ? "Hide Vehicle / Job Note" : "+ Add Vehicle / Job Note"
                  ]
                }
              ) }),
              showNoteField && /* @__PURE__ */ jsx(
                Input,
                {
                  placeholder: "Vehicle reg no, mileage, inspection notes...",
                  value: data.note,
                  onChange: (e) => setData("note", e.target.value),
                  className: "h-9 bg-background border-border rounded-xl text-xs"
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "bg-background rounded-xl border border-border p-3 space-y-1.5 text-xs", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsx("span", { children: "Parts Total" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-semibold text-foreground", children: [
                    "৳",
                    subtotalParts.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsx("span", { children: "Service Charge" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-semibold text-foreground", children: [
                    "৳",
                    serviceCharge.toLocaleString()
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
                /* @__PURE__ */ jsxs("div", { className: "flex items-baseline justify-between pt-0.5", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-muted-foreground", children: "Grand Total" }),
                  /* @__PURE__ */ jsxs("span", { className: "text-2xl font-black text-primary", children: [
                    "৳",
                    total.toLocaleString()
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-2.5", children: [
                /* @__PURE__ */ jsxs(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    onClick: handleReset,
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
                    disabled: processing,
                    className: "col-span-2 h-11 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors shadow-sm",
                    children: [
                      /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 mr-1.5" }),
                      processing ? "Creating..." : "Create Service Invoice"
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
            /* @__PURE__ */ jsx(DialogTitle, { className: "text-lg font-extrabold text-foreground", children: "Select Part Variant" }),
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
                    /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: out ? "Out of stock" : `${variant.stock} in stock` })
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
    )
  ] }) });
}
export {
  ServiceCreate as default
};
