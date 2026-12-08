import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
import { ChevronRight, Zap, Clock, ArrowRight } from "lucide-react";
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
    /* @__PURE__ */ jsxs("section", { className: "bg-[#111315] text-white py-10 md:py-14 border-b border-white/10 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8 relative z-10", children: [
        /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2 text-xs md:text-sm text-white/60 mb-4 font-semibold", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-white transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsx("span", { className: "text-white", children: "Offers & Flash Sale" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row lg:items-end justify-between gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-primary", children: [
              /* @__PURE__ */ jsx(Zap, { className: "h-3.5 w-3.5 fill-primary" }),
              "Limited-Time Deals"
            ] }),
            /* @__PURE__ */ jsxs("h1", { className: "text-3xl md:text-5xl font-black uppercase italic tracking-tight", children: [
              "Flash Sale &",
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Special Offers" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-white/70 text-sm md:text-base max-w-xl", children: "Save on curated automotive accessories, LED lighting, dash cameras, and detailing essentials while stock lasts." })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-3.5 bg-white/5 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/10 self-start lg:self-auto", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70", children: [
              /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-primary" }),
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: "Ends In" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-lg shadow-primary/25", children: String(timeLeft.hours).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[9px] text-white/55 font-bold uppercase mt-1 tracking-widest", children: "Hrs" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-black text-lg mb-4", children: ":" }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-lg shadow-primary/25", children: String(timeLeft.minutes).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[9px] text-white/55 font-bold uppercase mt-1 tracking-widest", children: "Min" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-black text-lg mb-4", children: ":" }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-white text-[#111315] w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-lg", children: String(timeLeft.seconds).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[9px] text-white/55 font-bold uppercase mt-1 tracking-widest", children: "Sec" })
              ] })
            ] })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-10 md:py-14 bg-background min-h-[50vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4 mb-8 bg-card px-5 py-4 rounded-2xl border border-border", children: [
        /* @__PURE__ */ jsxs("h2", { className: "text-base md:text-lg font-black text-foreground uppercase tracking-tight flex items-center gap-2", children: [
          "Active Offers",
          /* @__PURE__ */ jsxs("span", { className: "px-2.5 py-0.5 rounded-full bg-accent text-primary text-xs font-black", children: [
            products.total,
            " Items"
          ] })
        ] }),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("shop.new-arrivals"),
            className: "inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors",
            children: [
              "Browse New Arrivals",
              /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6", children: products.data.length > 0 ? products.data.map((product) => /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
        /* @__PURE__ */ jsx(ProductCard, { product }),
        /* @__PURE__ */ jsx("div", { className: "absolute top-3 right-3 z-10 pointer-events-none", children: /* @__PURE__ */ jsx("span", { className: "bg-[#111315] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider border border-white/10", children: "Deal" }) })
      ] }, product.id)) : /* @__PURE__ */ jsxs("div", { className: "col-span-full py-20 text-center bg-card rounded-3xl border border-dashed border-border", children: [
        /* @__PURE__ */ jsx(Zap, { className: "h-12 w-12 text-muted-foreground mx-auto mb-4" }),
        /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-foreground", children: "No flash sales at the moment" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Check back later for new car accessory offers." })
      ] }) }),
      products.data.length > 0 && products.links.length > 3 && /* @__PURE__ */ jsx("div", { className: "mt-12 flex flex-wrap justify-center gap-2", children: products.links.map((link, i) => /* @__PURE__ */ jsx(
        Link,
        {
          href: link.url || "#",
          dangerouslySetInnerHTML: {
            __html: link.label
          },
          className: `px-3.5 py-2 min-w-[40px] flex items-center justify-center rounded-xl font-bold text-xs md:text-sm transition-all ${link.active ? "bg-primary text-white shadow-lg shadow-primary/25" : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"} ${!link.url && "opacity-40 cursor-not-allowed"}`
        },
        i
      )) })
    ] }) })
  ] });
};
export {
  FlashSalePage as default
};
