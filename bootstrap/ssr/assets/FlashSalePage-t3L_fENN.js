import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-BBAcxgbO.js";
import { P as ProductCard } from "./ProductCard-CeV426Zd.js";
import { ChevronRight, Zap, Clock } from "lucide-react";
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
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-dialog";
import "./badge-B8ph6SKh.js";
const FlashSalePage = ({ products }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 0
  });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0)
          return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0)
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0)
          return {
            ...prev,
            hours: prev.hours - 1,
            minutes: 59,
            seconds: 59
          };
        return prev;
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, []);
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Flash Sale | CarMart" }),
    /* @__PURE__ */ jsxs("div", { className: "bg-[#121212] py-6 lg:py-10 border-b border-white/5 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs md:text-sm text-white/50 mb-3 font-bold", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-white transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-3 w-3 md:h-4 md:w-4" }),
          /* @__PURE__ */ jsx("span", { className: "text-white/90", children: "Flash Sale" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-1.5 md:gap-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
              /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30", children: /* @__PURE__ */ jsx(Zap, { className: "h-6 w-6 text-primary fill-primary" }) }),
              /* @__PURE__ */ jsx("h1", { className: "text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-none skew-x-[-6deg]", children: "FLASH SALE" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-white/70 font-medium text-[13px] md:text-lg max-w-xl leading-relaxed mb-3 md:mb-4", children: "Hurry up! Don't miss out on these limited-time premium car accessory deals." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-3 bg-[#1e1e1e] p-3 rounded-[2rem] border border-white/5 shadow-2xl", children: [
            /* @__PURE__ */ jsx(Clock, { className: "h-5 w-5 text-[#00a651]" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-[#00a651] text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg shadow-lg", children: String(timeLeft.hours).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[7px] text-muted-foreground/60 font-black uppercase mt-1 tracking-widest", children: "Hours" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-black text-lg mb-4 text-center", children: ":" }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-[#00a651] text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg shadow-lg", children: String(timeLeft.minutes).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[7px] text-muted-foreground/60 font-black uppercase mt-1 tracking-widest", children: "Mins" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-black text-lg mb-4", children: ":" }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-white text-black w-10 h-10 rounded-xl flex items-center justify-center font-black text-lg shadow-lg", children: String(timeLeft.seconds).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[7px] text-muted-foreground/60 font-black uppercase mt-1 tracking-widest", children: "Secs" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "py-16 bg-card", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
      /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between mb-8", children: /* @__PURE__ */ jsxs("h2", { className: "text-xl font-black text-foreground uppercase tracking-tight flex items-center gap-2", children: [
        "All Flash Deals",
        " ",
        /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground text-sm font-medium", children: [
          "(",
          products.total,
          " products)"
        ] })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6", children: products.data.length > 0 ? products.data.map((product) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "relative group",
          children: [
            /* @__PURE__ */ jsx(ProductCard, { product }),
            /* @__PURE__ */ jsx("div", { className: "absolute top-2 left-2 z-10 pointer-events-none", children: /* @__PURE__ */ jsx("div", { className: "bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded shadow-lg uppercase tracking-wider", children: "Flash Sale" }) })
          ]
        },
        product.id
      )) : /* @__PURE__ */ jsxs("div", { className: "col-span-full py-24 text-center bg-muted rounded-[2.5rem] border-2 border-dashed border-border", children: [
        /* @__PURE__ */ jsx(Zap, { className: "h-12 w-12 text-muted-foreground mx-auto mb-4" }),
        /* @__PURE__ */ jsx("h4", { className: "text-xl font-bold text-muted-foreground", children: "No flash sales at the moment." }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-1", children: "Check back later for exciting car accessory deals!" })
      ] }) }),
      products.data.length > 0 && products.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-12 md:mt-20 flex flex-wrap justify-center gap-2 md:gap-3", children: products.links.map((link, i) => /* @__PURE__ */ jsx(
        Link,
        {
          href: link.url || "#",
          dangerouslySetInnerHTML: {
            __html: link.label
          },
          className: `px-3 py-1.5 md:px-6 md:py-3 min-w-[36px] md:min-w-[44px] flex items-center justify-center rounded-lg md:rounded-xl font-black text-xs md:text-sm transition-all shadow-sm ${link.active ? "bg-primary text-white shadow-lg shadow-orange-200" : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"} ${!link.url && "opacity-40 cursor-not-allowed cursor-default"}`
        },
        i
      )) })
    ] }) })
  ] });
};
export {
  FlashSalePage as default
};
