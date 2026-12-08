import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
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
    /* @__PURE__ */ jsx("div", { className: "bg-[#F8F9FA] py-8 border-b", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2 text-sm text-muted-foreground mb-4", children: [
        /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary", children: "Home" }),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx("span", { className: "text-foreground font-medium", children: page.title })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tighter", children: page.title }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground font-medium mt-1 max-w-3xl", children: page.subtitle })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "py-10 md:py-14 bg-card", children: /* @__PURE__ */ jsx("div", { className: "max-w-4xl mx-auto px-4 space-y-8", children: page.sections.map((section, idx) => /* @__PURE__ */ jsxs(
      "section",
      {
        className: "p-6 rounded-2xl border border-border bg-background/50",
        children: [
          /* @__PURE__ */ jsx("h2", { className: "text-lg md:text-xl font-bold text-foreground mb-2", children: section.heading }),
          /* @__PURE__ */ jsx("p", { className: "text-sm md:text-base text-muted-foreground leading-relaxed", children: section.body })
        ]
      },
      idx
    )) }) })
  ] });
};
export {
  StaticPage as default
};
