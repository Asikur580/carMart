import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React__default from "react";
import { Link, router } from "@inertiajs/react";
import { Heart, ShoppingCart } from "lucide-react";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { t as trackEcommerceEvent, b as toGa4Item } from "./FlashHandler-BtZAzn05.js";
function ProductCard({ product }) {
  const { toast } = useToast();
  const { user } = useAuth();
  const [isAdding, setIsAdding] = React__default.useState(false);
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      router.visit(route("login"));
      return;
    }
    if (product.stock <= 0) {
      toast({
        title: "Out of Stock",
        description: "This product is currently unavailable.",
        variant: "destructive"
      });
      return;
    }
    setIsAdding(true);
    router.post(
      route("cart.store"),
      {
        product_id: product.id,
        quantity: 1
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          trackEcommerceEvent("add_to_cart", {
            value: Number(product.price ?? product.base_price ?? 0) || 0,
            items: [toGa4Item(product, 1)]
          });
          toast({
            title: "Added to Cart",
            description: `${product.name} has been added to your cart.`
          });
        },
        onError: (errors) => {
          toast({
            title: "Error",
            description: Object.values(errors)[0] || "Failed to add to cart.",
            variant: "destructive"
          });
        },
        onFinish: () => setIsAdding(false)
      }
    );
  };
  const handleWishlistToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      router.visit(route("login"));
      return;
    }
    router.post(
      route("wishlist.toggle"),
      {
        product_id: product.id
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          toast({
            title: product.is_wishlisted ? "Removed from Wishlist" : "Added to Wishlist",
            description: `${product.name} has been ${product.is_wishlisted ? "removed from" : "added to"} your wishlist.`
          });
        }
      }
    );
  };
  const getImagePath = (path) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    if (path.startsWith("/storage/")) return path;
    return `/storage/${path}`;
  };
  const displayImage = getImagePath(product.primary_image?.image_path) || getImagePath(product.variants?.[0]?.primary_image?.image_path) || `https://placehold.co/400x400/f5f5f5/333333?text=${product.name}`;
  return /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl border border-border/50 overflow-hidden group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 flex flex-col relative h-full", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-3 left-3 z-10 flex flex-col gap-1.5", children: product.old_price > product.price && /* @__PURE__ */ jsxs(Badge, { className: "bg-primary text-white border-none font-black text-[9px] px-2 py-0.5 rounded-full shadow-sm", children: [
      "-",
      Math.round(
        (product.old_price - product.price) / product.old_price * 100
      ),
      "%"
    ] }) }),
    /* @__PURE__ */ jsxs(
      Link,
      {
        href: product.slug ? route("shop.product.show", product.slug) : "#",
        onClick: () => trackEcommerceEvent("select_item", {
          items: [toGa4Item(product, 1)]
        }),
        className: "relative aspect-[4/5] sm:aspect-square bg-[#F9F9F9] overflow-hidden block group/img",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: displayImage,
              alt: product.brand?.name ? `${product.name} - ${product.brand.name}` : product.name,
              width: 400,
              height: 400,
              loading: "lazy",
              decoding: "async",
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 p-0"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex items-center justify-center gap-3", children: /* @__PURE__ */ jsx(
            Button,
            {
              size: "icon",
              variant: "secondary",
              onClick: handleWishlistToggle,
              className: `rounded-full shadow-md scale-90 group-hover:scale-100 transition-transform duration-300 ${product.is_wishlisted ? "bg-primary text-white hover:bg-primary/90 border-primary" : "bg-card text-muted-foreground hover:text-primary"}`,
              children: /* @__PURE__ */ jsx(
                Heart,
                {
                  className: `h-4 w-4 ${product.is_wishlisted ? "fill-white text-white" : ""}`
                }
              )
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "p-3 md:p-4 flex flex-col flex-1", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between mb-1", children: /* @__PURE__ */ jsx("span", { className: "text-[9px] font-black text-primary uppercase tracking-[0.1em]", children: product.category?.name || "CarMart" }) }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: product.slug ? route("shop.product.show", product.slug) : "#",
          onClick: () => trackEcommerceEvent("select_item", {
            items: [toGa4Item(product, 1)]
          }),
          children: /* @__PURE__ */ jsx("h4", { className: "font-bold text-[13px] md:text-sm text-[#333] line-clamp-2 mb-2 min-h-[36px] md:min-h-[40px] group-hover:text-primary transition-colors leading-tight", children: product.name })
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "mt-auto", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-baseline gap-2 mb-2", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-base md:text-lg font-black text-primary", children: [
            "৳",
            product.price ? parseFloat(product.price).toLocaleString() : "0"
          ] }),
          product.old_price > product.price && /* @__PURE__ */ jsxs("span", { className: "text-[10px] text-muted-foreground line-through font-bold opacity-60", children: [
            "৳",
            parseFloat(
              product.old_price
            ).toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          Button,
          {
            disabled: product.stock <= 0 || isAdding,
            onClick: handleAddToCart,
            className: `w-full bg-accent hover:bg-primary text-primary hover:text-white rounded-lg transition-all shadow-none h-9 text-xs font-black uppercase tracking-wider gap-2 ${isAdding ? "opacity-50" : ""}`,
            children: isAdding ? "Adding..." : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(ShoppingCart, { className: "h-3.5 w-3.5" }),
              "Add to Cart"
            ] })
          }
        )
      ] })
    ] })
  ] });
}
export {
  ProductCard as P
};
