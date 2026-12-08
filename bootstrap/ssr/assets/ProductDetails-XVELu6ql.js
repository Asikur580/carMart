import { jsxs, jsx } from "react/jsx-runtime";
import React__default, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-BBAcxgbO.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { Heart, Star, CheckCircle2, Minus, Plus, ShoppingCart, Truck, ShieldCheck, RotateCcw, Share2, Info, ArrowRight } from "lucide-react";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Dz0iDEW6.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "@radix-ui/react-slot";
import "@radix-ui/react-tabs";
import "axios";
import "@radix-ui/react-scroll-area";
function ProductDetails({
  product,
  relatedProducts
}) {
  useAuth();
  useToast();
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
    if (Object.keys(selectedAttributes).length !== availableAttributes.length)
      return null;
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
  const discount = Math.round(
    (originalPrice - activePrice) / originalPrice * 100
  );
  const [isAdding, setIsAdding] = useState(false);
  const handleAddToCart = (redirect = false) => {
    if (activeStock <= 0) {
      return;
    }
    if (availableAttributes.length > 0 && !selectedVariant) {
      return;
    }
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
          if (redirect) {
            router.get(route("cart.index"));
          }
        },
        onError: (errors) => {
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
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: `${product.name} | CarMart` }),
    /* @__PURE__ */ jsx("div", { className: "bg-muted/50 py-8 md:py-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-8 overflow-x-auto whitespace-nowrap", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/",
            className: "hover:text-primary transition-colors",
            children: "Home"
          }
        ),
        /* @__PURE__ */ jsx("span", { children: "/" }),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route(
              "shop.category",
              product.category?.slug || ""
            ),
            className: "hover:text-primary transition-colors",
            children: product.category?.name || "Category"
          }
        ),
        /* @__PURE__ */ jsx("span", { children: "/" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium truncate", children: product.name })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-9 space-y-6 lg:space-y-12", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 bg-card rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-8 lg:p-10 shadow-sm border border-border", children: [
            /* @__PURE__ */ jsxs("div", { className: "col-span-1 md:col-span-12 lg:col-span-5 space-y-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "relative aspect-square bg-[#F9F9F9] rounded-[2rem] overflow-hidden border border-gray-50 group", children: [
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: selectedImage || `https://placehold.co/800x800/f5f5f5/333333?text=${product.name}`,
                    alt: product.name,
                    className: "w-full h-full object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                  }
                ),
                discount > 0 && /* @__PURE__ */ jsxs(Badge, { className: "absolute top-6 left-6 bg-primary text-white px-4 py-1.5 rounded-full text-sm font-black border-none shadow-lg", children: [
                  "SAVE ",
                  discount,
                  "%"
                ] }),
                /* @__PURE__ */ jsx("div", { className: "absolute top-6 right-6", children: /* @__PURE__ */ jsx(
                  Button,
                  {
                    size: "icon",
                    variant: "secondary",
                    onClick: (e) => {
                      e.preventDefault();
                      handleWishlistToggle();
                    },
                    className: `rounded-full shadow-xl shadow-black/5 w-12 h-12 transition-all hover:scale-110 active:scale-95 duration-300 ${product.is_wishlisted ? "bg-primary text-white hover:bg-primary/90 border-none" : "bg-card text-muted-foreground hover:text-primary"}`,
                    children: /* @__PURE__ */ jsx(
                      Heart,
                      {
                        className: `h-5 w-5 ${product.is_wishlisted ? "fill-white" : ""}`
                      }
                    )
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "grid grid-cols-4 gap-4", children: product.images && product.images.length > 0 ? product.images.map(
                (img, i) => /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: () => setSelectedImage(
                      getImagePath(
                        img.image_path
                      )
                    ),
                    className: `aspect-square rounded-2xl border-2 transition-all p-2 bg-muted ${selectedImage === getImagePath(
                      img.image_path
                    ) ? "border-primary ring-2 ring-orange-100" : "border-transparent hover:border-border"}`,
                    children: /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: getImagePath(
                          img.image_path
                        ) || "",
                        alt: `${product.name} view ${i + 1}`,
                        className: "w-full h-full object-contain"
                      }
                    )
                  },
                  img.id || i
                )
              ) : /* @__PURE__ */ jsx("button", { className: "aspect-square rounded-2xl border-2 border-primary transition-all p-2 bg-muted ring-2 ring-orange-100", children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: selectedImage || "",
                  alt: product.name,
                  className: "w-full h-full object-contain"
                }
              ) }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "col-span-1 md:col-span-12 lg:col-span-7 space-y-6 md:space-y-8", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
                  /* @__PURE__ */ jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-border text-muted-foreground font-bold uppercase tracking-wider px-3 py-1",
                      children: product.brand?.name || "CarMart"
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
                    [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(
                      Star,
                      {
                        className: `h-4 w-4 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`
                      },
                      i
                    )),
                    /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground font-medium ml-2", children: "(4.8 / 5.0)" })
                  ] })
                ] }),
                /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl lg:text-4xl font-black text-foreground leading-tight uppercase italic mb-3 md:mb-4", children: product.name }),
                /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-baseline gap-3 md:gap-4 mb-4 md:mb-6", children: [
                  /* @__PURE__ */ jsxs("span", { className: "text-3xl md:text-4xl font-black text-primary", children: [
                    "৳",
                    activePrice.toLocaleString()
                  ] }),
                  originalPrice > activePrice && /* @__PURE__ */ jsxs("span", { className: "text-xl text-muted-foreground line-through font-medium", children: [
                    "৳",
                    originalPrice.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "bg-orange-50/50 p-4 rounded-2xl border border-orange-100 flex items-start gap-3", children: [
                  /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-orange-100 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-primary" }) }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-card-foreground font-medium", children: activeStock > 0 ? `In Stock. Quick delivery available within 2-3 business days.` : `Currently out of stock. Contact us for availability.` })
                ] }),
                availableAttributes.length > 0 && /* @__PURE__ */ jsx("div", { className: "mt-6 pt-6 border-t border-border space-y-6", children: availableAttributes.map(
                  (attr) => /* @__PURE__ */ jsxs(
                    "div",
                    {
                      className: "space-y-3",
                      children: [
                        /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground uppercase text-sm tracking-wider", children: attr.name }),
                        /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: attr.values.map(
                          (val) => {
                            const isSelected = selectedAttributes[attr.id] === val.id;
                            return /* @__PURE__ */ jsx(
                              "button",
                              {
                                onClick: () => setSelectedAttributes(
                                  (prev) => ({
                                    ...prev,
                                    [attr.id]: val.id
                                  })
                                ),
                                className: `px-5 py-2.5 rounded-xl border-2 font-bold text-sm transition-all ${isSelected ? "border-primary text-primary bg-orange-50" : "border-border text-muted-foreground hover:border-border hover:bg-muted"}`,
                                children: val.value
                              },
                              val.id
                            );
                          }
                        ) })
                      ]
                    },
                    attr.id
                  )
                ) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center bg-muted/80 rounded-xl p-1 w-full sm:w-auto", children: [
                    /* @__PURE__ */ jsx(
                      Button,
                      {
                        variant: "ghost",
                        size: "icon",
                        onClick: decrementQty,
                        className: "h-12 w-12 hover:bg-card rounded-lg transition-all",
                        children: /* @__PURE__ */ jsx(Minus, { className: "h-4 w-4" })
                      }
                    ),
                    /* @__PURE__ */ jsx("span", { className: "w-12 text-center font-black text-lg", children: quantity }),
                    /* @__PURE__ */ jsx(
                      Button,
                      {
                        variant: "ghost",
                        size: "icon",
                        onClick: incrementQty,
                        className: "h-12 w-12 hover:bg-card rounded-lg transition-all",
                        children: /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs(
                    Button,
                    {
                      onClick: () => handleAddToCart(false),
                      disabled: isAdding || activeStock <= 0,
                      className: "w-full sm:flex-1 bg-black hover:bg-primary text-white py-8 rounded-[1.25rem] text-lg font-black transition-all shadow-xl shadow-gray-200 group",
                      children: [
                        /* @__PURE__ */ jsx(
                          ShoppingCart,
                          {
                            className: `mr-3 h-5 w-5 transition-transform ${isAdding ? "animate-pulse" : "group-hover:-translate-y-1"}`
                          }
                        ),
                        isAdding ? "ADDING..." : "ADD TO CART"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsx("div", { className: "flex gap-4", children: /* @__PURE__ */ jsx(
                  Button,
                  {
                    onClick: () => handleAddToCart(true),
                    disabled: isAdding || activeStock <= 0,
                    className: "flex-1 bg-primary hover:bg-black text-white py-8 rounded-[1.25rem] text-lg font-black transition-all shadow-xl shadow-orange-100",
                    children: "BUY IT NOW"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-6 pt-6 border-t border-border", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center gap-2", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(Truck, { className: "h-6 w-6 text-blue-600" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-muted-foreground uppercase", children: "Fast Delivery" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center gap-2", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "h-6 w-6 text-green-600" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-muted-foreground uppercase", children: "Secure Payment" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center text-center gap-2 col-span-2 md:col-span-1", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(RotateCcw, { className: "h-6 w-6 text-purple-600" }) }),
                  /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-muted-foreground uppercase", children: "7 Days Return" })
                ] })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center pt-2", children: /* @__PURE__ */ jsxs("button", { className: "flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest", children: [
                /* @__PURE__ */ jsx(Share2, { className: "h-4 w-4" }),
                "Share this product"
              ] }) })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "bg-card rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-8 lg:p-10 shadow-sm border border-border", children: /* @__PURE__ */ jsxs(
            Tabs,
            {
              defaultValue: "description",
              className: "w-full",
              children: [
                /* @__PURE__ */ jsxs(TabsList, { className: "w-full flex justify-start md:justify-center overflow-x-auto bg-transparent border-b border-border rounded-none h-auto p-0 gap-2 md:gap-8 scrollbar-none", children: [
                  /* @__PURE__ */ jsx(
                    TabsTrigger,
                    {
                      value: "description",
                      className: "data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-4 md:px-8 py-3 md:py-4 text-xs md:text-sm font-black uppercase tracking-widest shrink-0",
                      children: "Description"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    TabsTrigger,
                    {
                      value: "specifications",
                      className: "data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-4 md:px-8 py-3 md:py-4 text-xs md:text-sm font-black uppercase tracking-widest shrink-0",
                      children: "Specifications"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    TabsTrigger,
                    {
                      value: "reviews",
                      className: "data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-8 py-4 text-sm font-black uppercase tracking-widest",
                      children: "Reviews (24)"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "mt-10 max-w-4xl mx-auto px-4", children: [
                  /* @__PURE__ */ jsxs(
                    TabsContent,
                    {
                      value: "description",
                      className: "space-y-6",
                      children: [
                        /* @__PURE__ */ jsxs("div", { className: "prose prose-orange max-w-none", children: [
                          /* @__PURE__ */ jsx("h3", { className: "text-2xl font-black text-foreground uppercase italic mb-6", children: "Product Overview" }),
                          /* @__PURE__ */ jsx(
                            "div",
                            {
                              className: "text-muted-foreground text-lg leading-relaxed description-content",
                              dangerouslySetInnerHTML: {
                                __html: product.description || `Experience the ultimate quality with ${product.name}.`
                              }
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 pt-8", children: [
                          /* @__PURE__ */ jsxs("div", { className: "bg-muted p-6 md:p-8 rounded-[2rem] border border-border", children: [
                            /* @__PURE__ */ jsx("h4", { className: "text-lg font-black mb-4 uppercase italic", children: "Key Features" }),
                            /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: [
                              "Premium Material Quality",
                              "Long-lasting Performance",
                              "Easy Implementation",
                              "Weather Resistant"
                            ].map((item, i) => /* @__PURE__ */ jsxs(
                              "li",
                              {
                                className: "flex items-center gap-3",
                                children: [
                                  /* @__PURE__ */ jsx(CheckCircle2, { className: "h-5 w-5 text-green-500 shrink-0" }),
                                  /* @__PURE__ */ jsx("span", { className: "font-bold text-card-foreground", children: item })
                                ]
                              },
                              i
                            )) })
                          ] }),
                          /* @__PURE__ */ jsxs("div", { className: "bg-muted p-6 md:p-8 rounded-[2rem] border border-border", children: [
                            /* @__PURE__ */ jsx("h4", { className: "text-lg font-black mb-4 uppercase italic", children: "What's in the Box" }),
                            /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: [
                              "Main Product Unit",
                              "Instruction Manual",
                              "Warranty Card",
                              "Installation Kit"
                            ].map((item, i) => /* @__PURE__ */ jsxs(
                              "li",
                              {
                                className: "flex items-center gap-3",
                                children: [
                                  /* @__PURE__ */ jsx(Info, { className: "h-5 w-5 text-blue-500 shrink-0" }),
                                  /* @__PURE__ */ jsx("span", { className: "font-bold text-card-foreground", children: item })
                                ]
                              },
                              i
                            )) })
                          ] })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsx(TabsContent, { value: "specifications", children: /* @__PURE__ */ jsx("div", { className: "bg-card rounded-[2rem] border border-border overflow-x-auto", children: /* @__PURE__ */ jsx("table", { className: "w-full min-w-[360px] text-left", children: /* @__PURE__ */ jsxs("tbody", { children: [
                    /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                      /* @__PURE__ */ jsx("th", { className: "px-8 py-4 bg-muted w-1/3 font-black uppercase text-xs", children: "Brand" }),
                      /* @__PURE__ */ jsx("td", { className: "px-8 py-4 text-muted-foreground font-medium", children: product.brand?.name || "N/A" })
                    ] }),
                    /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                      /* @__PURE__ */ jsx("th", { className: "px-8 py-4 bg-muted w-1/3 font-black uppercase text-xs", children: "Category" }),
                      /* @__PURE__ */ jsx("td", { className: "px-8 py-4 text-muted-foreground font-medium", children: product.category?.name || "N/A" })
                    ] }),
                    availableAttributes.map(
                      (attr) => /* @__PURE__ */ jsxs(
                        "tr",
                        {
                          className: "border-b border-border",
                          children: [
                            /* @__PURE__ */ jsx("th", { className: "px-4 md:px-8 py-3 md:py-4 bg-muted w-1/3 font-black uppercase text-xs", children: attr.name }),
                            /* @__PURE__ */ jsx("td", { className: "px-4 md:px-8 py-3 md:py-4 text-muted-foreground font-medium", children: attr.values.map(
                              (v) => v.value
                            ).join(
                              ", "
                            ) })
                          ]
                        },
                        attr.id
                      )
                    ),
                    /* @__PURE__ */ jsxs("tr", { className: "border-b border-border", children: [
                      /* @__PURE__ */ jsx("th", { className: "px-8 py-4 bg-muted w-1/3 font-black uppercase text-xs", children: "Stock Status" }),
                      /* @__PURE__ */ jsx("td", { className: "px-8 py-4 text-muted-foreground font-medium", children: activeStock > 0 ? `${activeStock} Units Available` : "Out of Stock" })
                    ] }),
                    /* @__PURE__ */ jsxs("tr", { children: [
                      /* @__PURE__ */ jsx("th", { className: "px-8 py-4 bg-muted w-1/3 font-black uppercase text-xs", children: "Warranty" }),
                      /* @__PURE__ */ jsx("td", { className: "px-8 py-4 text-muted-foreground font-medium", children: "1 Year Replacement Warranty" })
                    ] })
                  ] }) }) }) })
                ] })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-3 space-y-6 lg:space-y-8", children: [
          relatedProducts.length > 0 && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2rem] md:rounded-[2.5rem] p-4 md:p-6 shadow-sm border border-border lg:sticky lg:top-32", children: [
            /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
              /* @__PURE__ */ jsx("div", { className: "bg-orange-50 text-primary text-[10px] font-black px-3 py-1 rounded-full inline-block uppercase tracking-[0.2em] mb-2", children: "Related" }),
              /* @__PURE__ */ jsxs("h3", { className: "text-xl font-black text-foreground uppercase italic", children: [
                "People also",
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Viewed" })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6", children: relatedProducts.slice(0, 4).map((related) => /* @__PURE__ */ jsxs(
              Link,
              {
                href: route(
                  "shop.product.show",
                  related.slug
                ),
                className: "group flex gap-4",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "w-24 h-24 bg-muted rounded-2xl p-2 shrink-0 border border-border overflow-hidden group-hover:border-orange-200 transition-colors", children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: getImagePath(
                        related.primary_image?.image_path
                      ) || getImagePath(
                        related.variants?.[0]?.primary_image?.image_path
                      ) || "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f5f5f5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='12' fill='%23999'%3ENo Image%3C/text%3E%3C/svg%3E",
                      onError: (e) => {
                        const target = e.target;
                        target.onerror = null;
                        target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f5f5f5'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='12' fill='%23999'%3ENo Image%3C/text%3E%3C/svg%3E";
                      },
                      alt: related.name,
                      className: "w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                    }
                  ) }),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-center min-w-0", children: [
                    /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground text-sm italic uppercase truncate group-hover:text-primary transition-colors leading-tight mb-1", children: related.name }),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxs("span", { className: "text-primary font-black text-sm", children: [
                        "৳",
                        (parseFloat(
                          related.price
                        ) || 0).toLocaleString()
                      ] }),
                      related.old_price && parseFloat(
                        related.old_price
                      ) > 0 && /* @__PURE__ */ jsxs("span", { className: "text-[10px] text-muted-foreground line-through font-medium", children: [
                        "৳",
                        (parseFloat(
                          related.old_price
                        ) || 0).toLocaleString()
                      ] })
                    ] })
                  ] })
                ]
              },
              related.id
            )) }),
            /* @__PURE__ */ jsxs(
              Link,
              {
                href: route(
                  "shop.category",
                  product.category?.slug || ""
                ),
                className: "mt-8 flex items-center justify-center gap-2 text-[11px] font-black text-muted-foreground hover:text-primary transition-colors uppercase tracking-[0.1em] py-3 border-t border-gray-50 group",
                children: [
                  "VIEW ALL CATEGORY",
                  /* @__PURE__ */ jsx(ArrowRight, { className: "h-3 w-3 transition-transform group-hover:translate-x-1" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "bg-orange-50/50 rounded-[2.5rem] p-8 border border-orange-100 text-center space-y-4", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-card rounded-full flex items-center justify-center mx-auto shadow-sm", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "h-6 w-6 text-primary" }) }),
            /* @__PURE__ */ jsx("h4", { className: "font-black text-foreground uppercase italic", children: "Authneticity" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-medium leading-relaxed", children: "100% Genuine Auto Parts with Official Warranty." })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  ProductDetails as default
};
