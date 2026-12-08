import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { B as Button } from "./button-2vTAXPs7.js";
import { SearchX, ArrowLeft } from "lucide-react";
import "react";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "@radix-ui/react-slot";
const NotFound = () => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Page Not Found | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "flex min-h-[65vh] items-center justify-center bg-background px-4 py-12", children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-2xl p-8 md:p-12 text-center max-w-md w-full shadow-sm space-y-5", children: [
      /* @__PURE__ */ jsx("div", { className: "w-16 h-16 rounded-2xl bg-[#111315] text-white flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsx(SearchX, { className: "h-8 w-8 text-primary" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-xs font-bold uppercase tracking-widest text-primary", children: "Error 404" }),
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-extrabold text-foreground tracking-tight mt-1", children: "Page Not Found" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "The page you are looking for may have been moved, renamed, or removed from our store." }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-3 pt-2", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            asChild: true,
            className: "flex-1 h-11 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider gap-2",
            children: /* @__PURE__ */ jsxs(Link, { href: route("shop.index"), children: [
              /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" }),
              "Return Home"
            ] })
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            asChild: true,
            variant: "outline",
            className: "flex-1 h-11 rounded-xl font-bold text-xs uppercase tracking-wider",
            children: /* @__PURE__ */ jsx(Link, { href: route("shop.all-brands"), children: "View Brands" })
          }
        )
      ] })
    ] }) })
  ] });
};
export {
  NotFound as default
};
