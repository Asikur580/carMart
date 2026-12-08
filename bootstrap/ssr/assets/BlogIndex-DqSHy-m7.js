import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { ChevronRight, BookOpen, User, Calendar, ArrowRight } from "lucide-react";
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
const BlogIndex = ({
  blogs,
  categories = [],
  activeCategory = ""
}) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Car Care Guides & Blog | CarMart" }),
    /* @__PURE__ */ jsx("div", { className: "py-8 md:py-12 bg-background min-h-[65vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-card p-5 md:p-6 rounded-2xl border border-border shadow-sm space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: "Car Care Guides & Buying Advice" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground mt-1", children: "Helpful comparisons, installation walkthroughs, and maintenance guides for car owners in Bangladesh." })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary transition-colors", children: "Home" }),
            /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
            /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold", children: "Blog & Guides" })
          ] })
        ] }),
        categories.length > 0 && /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2 pt-2 border-t border-border", children: [
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("blog.index"),
              className: `px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${!activeCategory ? "bg-primary text-white border-primary" : "bg-background text-foreground border-border hover:border-primary"}`,
              children: "All Guides"
            }
          ),
          categories.map((cat) => /* @__PURE__ */ jsx(
            Link,
            {
              href: `${route("blog.index")}?category=${encodeURIComponent(cat)}`,
              className: `px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${activeCategory === cat ? "bg-primary text-white border-primary" : "bg-background text-foreground border-border hover:border-primary"}`,
              children: cat
            },
            cat
          ))
        ] })
      ] }),
      blogs.data.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-20 bg-card border border-dashed border-border rounded-2xl", children: [
        /* @__PURE__ */ jsx(BookOpen, { className: "h-12 w-12 text-muted-foreground/40 mx-auto mb-3" }),
        /* @__PURE__ */ jsx("h2", { className: "text-xl font-bold text-foreground", children: "No articles published yet" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Check back soon for buying guides and car maintenance articles." })
      ] }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: blogs.data.map((post) => /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("blog.show", post.slug),
          className: "group rounded-2xl border border-border overflow-hidden bg-card hover:border-primary/40 hover:shadow-lg transition-all flex flex-col",
          children: [
            /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] bg-background overflow-hidden", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: post.featured_image || "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80",
                alt: post.title,
                width: 640,
                height: 360,
                loading: "lazy",
                decoding: "async",
                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              }
            ) }),
            /* @__PURE__ */ jsxs("div", { className: "p-6 flex-1 flex flex-col", children: [
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold uppercase tracking-wider text-primary mb-2", children: post.category }),
              /* @__PURE__ */ jsx("h2", { className: "text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2", children: post.title }),
              post.excerpt && /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground line-clamp-3 mb-4 flex-1", children: post.excerpt }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border mt-auto", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsx(User, { className: "h-3.5 w-3.5" }),
                    post.author?.name || "CarMart Team"
                  ] }),
                  post.published_at && /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsx(Calendar, { className: "h-3.5 w-3.5" }),
                    new Date(
                      post.published_at
                    ).toLocaleDateString()
                  ] })
                ] }),
                /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 text-primary group-hover:translate-x-1 transition-transform" })
              ] })
            ] })
          ]
        },
        post.id
      )) }),
      blogs.links && blogs.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "flex justify-center gap-2 mt-10 flex-wrap", children: blogs.links.map(
        (link, idx) => link.url ? /* @__PURE__ */ jsx(
          Link,
          {
            href: link.url,
            className: `px-3.5 py-2 rounded-xl text-sm font-bold border transition-all ${link.active ? "bg-primary text-white border-primary" : "bg-card text-foreground border-border hover:border-primary"}`,
            dangerouslySetInnerHTML: {
              __html: link.label
            }
          },
          idx
        ) : /* @__PURE__ */ jsx(
          "span",
          {
            className: "px-3.5 py-2 rounded-xl text-sm text-muted-foreground border border-border opacity-50 bg-card",
            dangerouslySetInnerHTML: {
              __html: link.label
            }
          },
          idx
        )
      ) })
    ] }) })
  ] });
};
export {
  BlogIndex as default
};
