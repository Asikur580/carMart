import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { ChevronRight } from "lucide-react";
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
const StaticPage = ({ page }) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: page.metaTitle }),
    /* @__PURE__ */ jsx("div", { className: "py-8 md:py-12 bg-background min-h-[60vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto px-4 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "p-6 md:p-8 rounded-2xl border border-border bg-card shadow-sm", children: [
        /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-1.5 text-xs text-muted-foreground mb-3", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold", children: page.title })
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: page.title }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm md:text-base mt-1.5", children: page.subtitle })
      ] }),
      page.sections.map((section, idx) => /* @__PURE__ */ jsxs(
        "section",
        {
          className: "p-6 md:p-8 rounded-2xl border border-border bg-card shadow-sm",
          children: [
            /* @__PURE__ */ jsx("h2", { className: "text-lg md:text-xl font-bold text-foreground mb-2.5", children: section.heading }),
            /* @__PURE__ */ jsx("p", { className: "text-sm md:text-base text-muted-foreground leading-relaxed", children: section.body })
          ]
        },
        idx
      ))
    ] }) })
  ] });
};
export {
  StaticPage as default
};
