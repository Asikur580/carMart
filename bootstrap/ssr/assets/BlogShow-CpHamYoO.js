import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
import { ChevronRight, User, Calendar } from "lucide-react";
import "react";
import "./button-2vTAXPs7.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
import "./badge-B8ph6SKh.js";
const BlogShow = ({
  blog,
  relatedPosts = [],
  featuredProducts = []
}) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: `${blog.title} | CarMart Blog` }),
    /* @__PURE__ */ jsx("article", { className: "bg-background py-8 md:py-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 space-y-5", children: [
      /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground overflow-x-auto whitespace-nowrap", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary transition-colors", children: "Home" }),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route("blog.index"),
            className: "hover:text-primary transition-colors",
            children: "Blog"
          }
        ),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5 shrink-0" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold truncate", children: blog.title })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl border border-border p-6 md:p-10 shadow-sm", children: [
        /* @__PURE__ */ jsx("span", { className: "inline-block text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-3", children: blog.category }),
        /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-4xl font-extrabold text-foreground leading-tight tracking-tight mb-4", children: blog.title }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-4 text-xs md:text-sm text-muted-foreground mb-8 pb-6 border-b border-border", children: [
          /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 font-medium", children: [
            /* @__PURE__ */ jsx(User, { className: "h-4 w-4 text-primary" }),
            blog.author?.name || "CarMart Editorial Team"
          ] }),
          blog.published_at && /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5 font-medium", children: [
            /* @__PURE__ */ jsx(Calendar, { className: "h-4 w-4 text-primary" }),
            new Date(
              blog.published_at
            ).toLocaleDateString()
          ] })
        ] }),
        blog.featured_image && /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] md:aspect-[21/9] max-h-[540px] w-full rounded-xl overflow-hidden mb-8 border border-border bg-background", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: blog.featured_image,
            alt: blog.title,
            width: 1200,
            height: 675,
            loading: "eager",
            decoding: "async",
            fetchPriority: "high",
            className: "w-full h-full object-cover"
          }
        ) }),
        /* @__PURE__ */ jsx(
          "div",
          {
            className: "prose prose-slate max-w-none text-foreground leading-relaxed",
            dangerouslySetInnerHTML: { __html: blog.content }
          }
        )
      ] })
    ] }) }),
    featuredProducts.length > 0 && /* @__PURE__ */ jsx("section", { className: "bg-card py-10 border-t border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: "Studio Picks" }),
      /* @__PURE__ */ jsx("h2", { className: "text-xl md:text-2xl font-extrabold tracking-tight text-foreground mb-6", children: "Recommended Products" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5", children: featuredProducts.map((product) => /* @__PURE__ */ jsx(ProductCard, { product }, product.id)) })
    ] }) }),
    relatedPosts.length > 0 && /* @__PURE__ */ jsx("section", { className: "bg-background py-10 border-t border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-xl font-extrabold tracking-tight text-foreground mb-6", children: "Related Guides" }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: relatedPosts.map((post) => /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("blog.show", post.slug),
          className: "p-5 rounded-2xl bg-card border border-border hover:border-primary transition-colors shadow-xs",
          children: [
            /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold text-primary uppercase tracking-wider", children: post.category }),
            /* @__PURE__ */ jsx("h3", { className: "font-bold text-foreground mt-1.5 line-clamp-2", children: post.title })
          ]
        },
        post.id
      )) })
    ] }) })
  ] });
};
export {
  BlogShow as default
};
