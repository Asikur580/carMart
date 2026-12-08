import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React__default, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { ChevronRight, Heart, Star, CheckCircle2, Minus, Plus, ShoppingCart, Zap, Share2, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Dz0iDEW6.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { t as trackEcommerceEvent, b as toGa4Item } from "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-slot";
import "@radix-ui/react-tabs";
import "axios";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
function ProductDetails({
  product,
  relatedProducts,
  reviews = [],
  reviewStats = { count: 0, average: null }
}) {
  const { user } = useAuth();
  const { toast } = useToast();
  const getImagePath = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    if (path.startsWith("/storage/")) return path;
    return `/storage/${path}`;
  };
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(
    getImagePath(product.primary_image?.image_path) || product.image
  );
  const [selectedAttributes, setSelectedAttributes] = useState({});
  const availableAttributes = React__default.useMemo(() => {
    const result = {};
    const variants = product.variants || [];
    variants.forEach((variant) => {
      const vals = variant.attribute_values || variant.attributeValues || [];
      vals.forEach((val) => {
        if (!val.attribute) return;
        const attrId = val.attribute.id;
        if (!result[attrId]) {
          result[attrId] = { name: val.attribute.name, values: {} };
        }
        result[attrId].values[val.id] = val.value;
      });
    });
    return Object.entries(result).map(([id, data]) => ({
      id: Number(id),
      name: data.name,
      values: Object.entries(data.values).map(([vId, vValue]) => ({
        id: Number(vId),
        value: vValue
      }))
    }));
  }, [product.variants]);
  const selectedVariant = React__default.useMemo(() => {
    const variants = product.variants || [];
    if (variants.length === 0) return null;
    if (Object.keys(selectedAttributes).length !== availableAttributes.length) {
      return null;
    }
    return variants.find((variant) => {
      const vals = variant.attribute_values || variant.attributeValues || [];
      if (vals.length !== availableAttributes.length) return false;
      return vals.every(
        (v) => selectedAttributes[v.attribute_id] === v.id
      );
    });
  }, [selectedAttributes, product.variants, availableAttributes]);
  React__default.useEffect(() => {
    if (availableAttributes.length > 0 && Object.keys(selectedAttributes).length === 0) {
      const initialSelection = {};
      const firstVariant = (product.variants || [])[0];
      if (firstVariant) {
        const vals = firstVariant.attribute_values || firstVariant.attributeValues || [];
        vals.forEach((v) => {
          initialSelection[v.attribute_id] = v.id;
        });
        setSelectedAttributes(initialSelection);
      }
    }
  }, [availableAttributes, product.variants]);
  React__default.useEffect(() => {
    if (selectedVariant) {
      const variantImage = selectedVariant.primary_image?.image_path || selectedVariant.image || selectedVariant.image_path;
      if (variantImage) {
        setSelectedImage(getImagePath(variantImage));
      } else {
        setSelectedImage(
          getImagePath(product.primary_image?.image_path) || product.image
        );
      }
    } else {
      setSelectedImage(
        getImagePath(product.primary_image?.image_path) || product.image
      );
    }
  }, [selectedVariant, product.primary_image, product.image]);
  const activeStock = selectedVariant ? Number(selectedVariant.stock) : Number(product.stock || 0);
  const activePrice = selectedVariant && selectedVariant.price ? parseFloat(selectedVariant.price) : parseFloat(product.price || 0);
  const incrementQty = () => setQuantity((prev) => prev < activeStock ? prev + 1 : prev);
  const decrementQty = () => setQuantity((prev) => prev > 1 ? prev - 1 : 1);
  const originalPrice = product.old_price ? parseFloat(product.old_price) : activePrice * 1.1;
  const discount = originalPrice > activePrice ? Math.round(
    (originalPrice - activePrice) / originalPrice * 100
  ) : 0;
  const [isAdding, setIsAdding] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewComment, setReviewComment] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  React__default.useEffect(() => {
    trackEcommerceEvent("view_item", {
      value: Number(activePrice) || 0,
      items: [toGa4Item(product, 1)]
    });
  }, [product.id]);
  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    setIsSubmittingReview(true);
    router.post(
      route("shop.product.reviews.store", product.slug),
      {
        rating: reviewRating,
        title: reviewTitle,
        comment: reviewComment
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          setReviewTitle("");
          setReviewComment("");
        },
        onFinish: () => setIsSubmittingReview(false)
      }
    );
  };
  const handleAddToCart = (redirect = false) => {
    if (activeStock <= 0) return;
    if (availableAttributes.length > 0 && !selectedVariant) return;
    setIsAdding(true);
    router.post(
      route("cart.store"),
      {
        product_id: product.id,
        variant_id: selectedVariant?.id,
        quantity
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          trackEcommerceEvent("add_to_cart", {
            value: (Number(activePrice) || 0) * quantity,
            items: [
              {
                ...toGa4Item(product, quantity),
                price: Number(activePrice) || 0
              }
            ]
          });
          if (redirect) {
            router.get(route("cart.index"));
          }
        },
        onError: () => {
        },
        onFinish: () => setIsAdding(false)
      }
    );
  };
  const handleWishlistToggle = () => {
    router.post(
      route("wishlist.toggle"),
      {
        product_id: product.id
      },
      {
        preserveScroll: true,
        onSuccess: () => {
        }
      }
    );
  };
  const handleShare = async () => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          url: shareUrl
        });
        return;
      } catch {
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied",
        description: "Product link copied to clipboard."
      });
    }
  };
  const activeSku = selectedVariant?.sku || product.sku;
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: `${product.name} | CarMart` }),
    /* @__PURE__ */ jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4 py-3", children: /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground overflow-x-auto whitespace-nowrap", children: [
      /* @__PURE__ */ jsx(
        Link,
        {
          href: "/",
          className: "hover:text-primary transition-colors font-medium",
          children: "Home"
        }
      ),
      /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground/60" }),
      product.category && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route(
              "shop.category",
              product.category.slug || ""
            ),
            className: "hover:text-primary transition-colors font-medium",
            children: product.category.name
          }
        ),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground/60" })
      ] }),
      /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold truncate", children: product.name })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "bg-background py-8 md:py-10", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 space-y-8 md:space-y-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-6 bg-card rounded-2xl border border-border p-4 md:p-6 shadow-sm space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative aspect-square bg-background rounded-xl overflow-hidden border border-border/60 group", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: selectedImage || `https://placehold.co/800x800/f4f5f7/111315?text=${encodeURIComponent(product.name)}`,
                alt: product.brand?.name ? `${product.name} - ${product.brand.name}` : product.name,
                width: 800,
                height: 800,
                loading: "eager",
                decoding: "async",
                fetchPriority: "high",
                className: "w-full h-full object-contain p-6 md:p-10 transition-transform duration-500 group-hover:scale-105"
              }
            ),
            discount > 0 && /* @__PURE__ */ jsxs(Badge, { className: "absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border-none shadow-sm", children: [
              "Save ",
              discount,
              "%"
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": "Toggle wishlist",
                onClick: (e) => {
                  e.preventDefault();
                  handleWishlistToggle();
                },
                className: `absolute top-4 right-4 h-10 w-10 rounded-full border flex items-center justify-center transition-all shadow-sm ${product.is_wishlisted ? "bg-primary border-primary text-white" : "bg-card border-border text-muted-foreground hover:text-primary hover:border-primary/40"}`,
                children: /* @__PURE__ */ jsx(
                  Heart,
                  {
                    className: `h-4 w-4 ${product.is_wishlisted ? "fill-white" : ""}`
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-4 sm:grid-cols-5 gap-3", children: product.images && product.images.length > 0 ? product.images.map(
            (img, i) => {
              const imgPath = getImagePath(
                img.image_path
              );
              const isActive = selectedImage === imgPath;
              return /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedImage(
                    imgPath
                  ),
                  className: `aspect-square rounded-xl border-2 transition-all p-1.5 bg-background ${isActive ? "border-primary ring-2 ring-primary/15" : "border-border/70 hover:border-foreground/30"}`,
                  children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: imgPath || "",
                      alt: `${product.name} view ${i + 1}`,
                      width: 160,
                      height: 160,
                      loading: "lazy",
                      decoding: "async",
                      className: "w-full h-full object-contain"
                    }
                  )
                },
                img.id || i
              );
            }
          ) : /* @__PURE__ */ jsx(
            "button",
            {
              type: "button",
              className: "aspect-square rounded-xl border-2 border-primary ring-2 ring-primary/15 p-1.5 bg-background",
              children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: selectedImage || "",
                  alt: product.name,
                  width: 160,
                  height: 160,
                  loading: "lazy",
                  decoding: "async",
                  className: "w-full h-full object-contain"
                }
              )
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-6 bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                product.brand?.slug ? /* @__PURE__ */ jsx(
                  Link,
                  {
                    href: route(
                      "shop.brand",
                      product.brand.slug
                    ),
                    className: "inline-flex items-center px-3 py-1 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider hover:bg-primary transition-colors",
                    children: product.brand.name
                  }
                ) : /* @__PURE__ */ jsx("span", { className: "inline-flex items-center px-3 py-1 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider", children: product.brand?.name || "CarMart" }),
                activeSku && /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
                  "SKU: ",
                  activeSku
                ] })
              ] }),
              reviewStats.count > 0 && reviewStats.average !== null ? /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsx("div", { className: "flex items-center gap-0.5", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(
                  Star,
                  {
                    className: `h-3.5 w-3.5 ${i < Math.round(
                      reviewStats.average
                    ) ? "fill-amber-400 text-amber-400" : "fill-muted text-muted-foreground/30"}`
                  },
                  i
                )) }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-foreground", children: reviewStats.average }),
                /* @__PURE__ */ jsxs("span", { className: "text-xs text-muted-foreground", children: [
                  "(",
                  reviewStats.count,
                  " reviews)"
                ] })
              ] }) : /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "No customer reviews yet" })
            ] }),
            /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground leading-snug tracking-tight", children: product.name })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "p-4 rounded-xl bg-background border border-border space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-baseline gap-3", children: [
              /* @__PURE__ */ jsxs("span", { className: "text-3xl md:text-4xl font-black text-foreground tracking-tight", children: [
                "৳",
                activePrice.toLocaleString()
              ] }),
              originalPrice > activePrice && /* @__PURE__ */ jsxs("span", { className: "text-base md:text-lg text-muted-foreground line-through font-medium", children: [
                "৳",
                originalPrice.toLocaleString()
              ] }),
              discount > 0 && /* @__PURE__ */ jsxs("span", { className: "text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary", children: [
                discount,
                "% Off"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs md:text-sm font-medium", children: [
              /* @__PURE__ */ jsx(
                CheckCircle2,
                {
                  className: `h-4 w-4 shrink-0 ${activeStock > 0 ? "text-emerald-600" : "text-primary"}`
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "text-foreground", children: activeStock > 0 ? `In Stock (${activeStock} units available) — Quick delivery in 2–3 business days.` : "Currently out of stock. Contact support for restock availability." })
            ] })
          ] }),
          availableAttributes.length > 0 && /* @__PURE__ */ jsx("div", { className: "space-y-4 pt-2 border-t border-border", children: availableAttributes.map((attr) => /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground uppercase text-xs tracking-wider", children: attr.name }),
            /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: attr.values.map((val) => {
              const isSelected = selectedAttributes[attr.id] === val.id;
              return /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setSelectedAttributes(
                    (prev) => ({
                      ...prev,
                      [attr.id]: val.id
                    })
                  ),
                  className: `px-4 py-2 rounded-lg border text-sm font-semibold transition-all ${isSelected ? "border-primary bg-primary/10 text-primary shadow-xs" : "border-border bg-background text-foreground hover:border-foreground/40"}`,
                  children: val.value
                },
                val.id
              );
            }) })
          ] }, attr.id)) }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3 pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-3", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between sm:justify-start bg-background border border-border rounded-xl px-1 h-12 shrink-0", children: [
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    onClick: decrementQty,
                    className: "h-9 w-9 hover:bg-card rounded-lg",
                    children: /* @__PURE__ */ jsx(Minus, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsx("span", { className: "w-10 text-center font-bold text-base", children: quantity }),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    onClick: incrementQty,
                    className: "h-9 w-9 hover:bg-card rounded-lg",
                    children: /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs(
                Button,
                {
                  type: "button",
                  onClick: () => handleAddToCart(false),
                  disabled: isAdding || activeStock <= 0,
                  className: "flex-1 h-12 bg-[#111315] hover:bg-primary text-white rounded-xl text-sm font-bold uppercase tracking-wider transition-all",
                  children: [
                    /* @__PURE__ */ jsx(
                      ShoppingCart,
                      {
                        className: `mr-2 h-4 w-4 ${isAdding ? "animate-pulse" : ""}`
                      }
                    ),
                    isAdding ? "Adding..." : "Add to Cart"
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                Button,
                {
                  type: "button",
                  onClick: () => handleAddToCart(true),
                  disabled: isAdding || activeStock <= 0,
                  className: "flex-1 h-12 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-sm",
                  children: [
                    /* @__PURE__ */ jsx(Zap, { className: "mr-2 h-4 w-4" }),
                    "Buy Now"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3 pt-1", children: [
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleWishlistToggle,
                  className: "inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors",
                  children: [
                    /* @__PURE__ */ jsx(
                      Heart,
                      {
                        className: `h-4 w-4 ${product.is_wishlisted ? "fill-primary text-primary" : ""}`
                      }
                    ),
                    product.is_wishlisted ? "Saved in Wishlist" : "Add to Wishlist"
                  ]
                }
              ),
              /* @__PURE__ */ jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleShare,
                  className: "inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors",
                  children: [
                    /* @__PURE__ */ jsx(Share2, { className: "h-3.5 w-3.5" }),
                    "Share Product"
                  ]
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-3 pt-4 border-t border-border", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-background border border-border/60", children: [
              /* @__PURE__ */ jsx(Truck, { className: "h-5 w-5 text-foreground" }),
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold text-foreground uppercase tracking-wide", children: "Fast Delivery" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-background border border-border/60", children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold text-foreground uppercase tracking-wide", children: "100% Genuine" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-background border border-border/60", children: [
              /* @__PURE__ */ jsx(RotateCcw, { className: "h-5 w-5 text-foreground" }),
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold text-foreground uppercase tracking-wide", children: "7-Day Return" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "bg-card rounded-2xl border border-border shadow-sm overflow-hidden", children: /* @__PURE__ */ jsxs(Tabs, { defaultValue: "description", className: "w-full", children: [
        /* @__PURE__ */ jsxs(TabsList, { className: "w-full flex justify-start overflow-x-auto bg-background/60 border-b border-border rounded-none h-auto px-4 md:px-8 py-0 gap-4 md:gap-8 scrollbar-none", children: [
          /* @__PURE__ */ jsx(
            TabsTrigger,
            {
              value: "description",
              className: "data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-2 md:px-4 py-4 text-xs md:text-sm font-bold uppercase tracking-wider shrink-0 bg-transparent shadow-none",
              children: "Description"
            }
          ),
          /* @__PURE__ */ jsx(
            TabsTrigger,
            {
              value: "specifications",
              className: "data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-2 md:px-4 py-4 text-xs md:text-sm font-bold uppercase tracking-wider shrink-0 bg-transparent shadow-none",
              children: "Specifications"
            }
          ),
          /* @__PURE__ */ jsxs(
            TabsTrigger,
            {
              value: "reviews",
              className: "data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-2 md:px-4 py-4 text-xs md:text-sm font-bold uppercase tracking-wider shrink-0 bg-transparent shadow-none",
              children: [
                "Reviews (",
                reviewStats.count,
                ")"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-6 md:p-8 lg:p-10", children: [
          /* @__PURE__ */ jsx(
            TabsContent,
            {
              value: "description",
              className: "mt-0 space-y-6",
              children: /* @__PURE__ */ jsxs("div", { className: "max-w-4xl space-y-4", children: [
                /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-foreground", children: "Product Overview" }),
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "prose prose-slate max-w-none text-muted-foreground leading-relaxed description-content",
                    dangerouslySetInnerHTML: {
                      __html: product.description || `Experience OEM-grade reliability and studio-tested durability with ${product.name}.`
                    }
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsx(
            TabsContent,
            {
              value: "specifications",
              className: "mt-0",
              children: /* @__PURE__ */ jsx("div", { className: "max-w-4xl rounded-xl border border-border overflow-x-auto", children: /* @__PURE__ */ jsx("table", { className: "w-full min-w-[340px] text-left text-sm", children: /* @__PURE__ */ jsxs("tbody", { children: [
                /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                  /* @__PURE__ */ jsx("th", { className: "px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground", children: "Brand" }),
                  /* @__PURE__ */ jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-medium", children: product.brand?.name || "CarMart" })
                ] }),
                /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                  /* @__PURE__ */ jsx("th", { className: "px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground", children: "Category" }),
                  /* @__PURE__ */ jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-medium", children: product.category?.name || "N/A" })
                ] }),
                activeSku && /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                  /* @__PURE__ */ jsx("th", { className: "px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground", children: "SKU" }),
                  /* @__PURE__ */ jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-mono text-xs", children: activeSku })
                ] }),
                availableAttributes.map(
                  (attr) => /* @__PURE__ */ jsxs(
                    "tr",
                    {
                      className: "border-b border-border",
                      children: [
                        /* @__PURE__ */ jsx("th", { className: "px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground", children: attr.name }),
                        /* @__PURE__ */ jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-medium", children: attr.values.map(
                          (v) => v.value
                        ).join(", ") })
                      ]
                    },
                    attr.id
                  )
                ),
                /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                  /* @__PURE__ */ jsx("th", { className: "px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground", children: "Stock Status" }),
                  /* @__PURE__ */ jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-medium", children: activeStock > 0 ? `${activeStock} Units Available` : "Out of Stock" })
                ] }),
                /* @__PURE__ */ jsxs("tr", { children: [
                  /* @__PURE__ */ jsx("th", { className: "px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground", children: "Warranty" }),
                  /* @__PURE__ */ jsx("td", { className: "px-5 py-3.5 text-muted-foreground font-medium", children: "1 Year Replacement Warranty" })
                ] })
              ] }) }) })
            }
          ),
          /* @__PURE__ */ jsxs(
            TabsContent,
            {
              value: "reviews",
              className: "mt-0 space-y-6 max-w-4xl",
              children: [
                reviews.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "p-8 rounded-xl border border-dashed border-border text-center text-muted-foreground", children: [
                  "No reviews yet. Be the first to review ",
                  product.name,
                  "."
                ] }) : /* @__PURE__ */ jsx("div", { className: "space-y-4", children: reviews.map((rev) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: "p-5 rounded-xl border border-border bg-background space-y-2",
                    children: [
                      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
                        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsx("span", { className: "font-bold text-foreground", children: rev.author }),
                          rev.is_verified_purchase && /* @__PURE__ */ jsx(
                            Badge,
                            {
                              variant: "secondary",
                              className: "text-[10px]",
                              children: "Verified Purchase"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsx("div", { className: "flex items-center gap-0.5", children: [...Array(5)].map(
                          (_, i) => /* @__PURE__ */ jsx(
                            Star,
                            {
                              className: `h-3.5 w-3.5 ${i < rev.rating ? "fill-amber-400 text-amber-400" : "fill-muted text-muted-foreground/30"}`
                            },
                            i
                          )
                        ) })
                      ] }),
                      rev.title && /* @__PURE__ */ jsx("p", { className: "font-semibold text-sm text-foreground", children: rev.title }),
                      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: rev.comment })
                    ]
                  },
                  rev.id
                )) }),
                user ? /* @__PURE__ */ jsxs(
                  "form",
                  {
                    onSubmit: handleReviewSubmit,
                    className: "p-6 rounded-xl border border-border bg-background space-y-4",
                    children: [
                      /* @__PURE__ */ jsx("h3", { className: "font-bold text-base text-foreground", children: "Write a Review" }),
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground mr-2", children: "Rating:" }),
                        [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => setReviewRating(
                              star
                            ),
                            className: "p-0.5",
                            children: /* @__PURE__ */ jsx(
                              Star,
                              {
                                className: `h-5 w-5 ${star <= reviewRating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`
                              }
                            )
                          },
                          star
                        ))
                      ] }),
                      /* @__PURE__ */ jsx(
                        "input",
                        {
                          type: "text",
                          value: reviewTitle,
                          onChange: (e) => setReviewTitle(
                            e.target.value
                          ),
                          placeholder: "Review headline (optional)",
                          className: "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "textarea",
                        {
                          rows: 3,
                          required: true,
                          value: reviewComment,
                          onChange: (e) => setReviewComment(
                            e.target.value
                          ),
                          placeholder: "Share your experience with this product...",
                          className: "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        Button,
                        {
                          type: "submit",
                          disabled: isSubmittingReview,
                          className: "bg-[#111315] hover:bg-primary text-white rounded-xl",
                          children: isSubmittingReview ? "Submitting..." : "Submit Review"
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
                  "Please",
                  " ",
                  /* @__PURE__ */ jsx(
                    Link,
                    {
                      href: route("login"),
                      className: "text-primary font-semibold underline",
                      children: "sign in"
                    }
                  ),
                  " ",
                  "to leave a product review."
                ] })
              ]
            }
          )
        ] })
      ] }) }),
      relatedProducts.length > 0 && /* @__PURE__ */ jsxs("section", { className: "space-y-5 pt-2", children: [
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: "Studio Recommendations" }),
          /* @__PURE__ */ jsx("h2", { className: "text-xl md:text-2xl font-extrabold text-foreground tracking-tight", children: "You May Also Like" })
        ] }) }),
        /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: relatedProducts.slice(0, 4).map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
      ] })
    ] }) })
  ] });
}
export {
  ProductDetails as default
};
