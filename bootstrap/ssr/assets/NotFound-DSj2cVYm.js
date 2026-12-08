import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@inertiajs/react";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { B as Button } from "./button-2vTAXPs7.js";
import "react";
import "lucide-react";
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
    /* @__PURE__ */ jsx("div", { className: "flex min-h-[60vh] items-center justify-center bg-muted/40 px-4", children: /* @__PURE__ */ jsxs("div", { className: "text-center max-w-md space-y-4", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-5xl font-black text-primary", children: "404" }),
      /* @__PURE__ */ jsx("p", { className: "text-xl font-bold text-foreground", children: "Oops! Page not found" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "The page you are looking for may have been moved or removed." }),
      /* @__PURE__ */ jsx(Button, { asChild: true, children: /* @__PURE__ */ jsx(Link, { href: route("shop.index"), children: "Return to Home" }) })
    ] }) })
  ] });
};
export {
  NotFound as default
};
