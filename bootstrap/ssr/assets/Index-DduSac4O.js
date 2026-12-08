import { jsxs, jsx } from "react/jsx-runtime";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { useState, useCallback, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { B as Button } from "./button-2vTAXPs7.js";
import { Sparkles, ArrowRight, ShieldCheck, Truck, ChevronLeft, ChevronRight, CreditCard, CheckCircle2, Zap, Clock, User, Calendar, BookOpen } from "lucide-react";
import { P as ProductCard } from "./ProductCard-BajvgdyR.js";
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
import "./badge-B8ph6SKh.js";
const HERO_SLIDES = [
  {
    eyebrow: "CarMart Studio · Dhaka, Bangladesh",
    title: "Precision Auto Care &",
    highlight: "Luxury Accessories",
    desc: "Elevate every drive with authentic automotive accessories, smart dash cams, LED lighting, and 9H/10H nano ceramic coating.",
    primaryCta: "Shop Collection",
    primaryHref: "/new-arrivals",
    secondaryCta: "Book Ceramic Studio",
    secondaryHref: "/contact-us",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400&h=950",
    tag: "100% Authentic · BDT Pricing"
  },
  {
    eyebrow: "Certified Detailing Studio",
    title: "9H & 10H Nano",
    highlight: "Ceramic Coating",
    desc: "Long-lasting hydrophobic gloss, UV protection, and swirl resistance tailored for Bangladesh roads and weather.",
    primaryCta: "Book Studio Slot",
    primaryHref: "/contact-us",
    secondaryCta: "Explore Deals",
    secondaryHref: "/flash-sales",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1400&h=950",
    tag: "Up to 5 Years Gloss Protection"
  },
  {
    eyebrow: "Night Visibility & Safety",
    title: "High-Output LED &",
    highlight: "Dash Cam Tech",
    desc: "Upgrade your cabin and visibility with plug-and-play LED headlights, ambient lighting, and 4K dual-channel dash cameras.",
    primaryCta: "Shop Flash Deals",
    primaryHref: "/flash-sales",
    secondaryCta: "View All Brands",
    secondaryHref: "/all-brands",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1400&h=950",
    tag: "Official Brand Warranty"
  }
];
function ShopHero({ categories = [] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const next = useCallback(
    () => setCurrent((p) => (p + 1) % HERO_SLIDES.length),
    []
  );
  const prev = () => setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 5500);
    return () => clearInterval(timer);
  }, [paused, next]);
  const slide = HERO_SLIDES[current];
  const quickCategories = categories.slice(0, 5);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      className: "w-full bg-[#111315] text-white relative overflow-hidden border-b border-white/10",
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      children: [
        /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/20 blur-3xl" }),
        /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl" }),
        /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8 py-10 md:py-16 lg:py-20 relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 space-y-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-white/90", children: [
              /* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5 text-primary" }),
              /* @__PURE__ */ jsx("span", { children: slide.eyebrow })
            ] }),
            current === 0 ? /* @__PURE__ */ jsxs("h1", { className: "text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] uppercase italic", children: [
              slide.title,
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-primary block sm:inline", children: slide.highlight })
            ] }) : /* @__PURE__ */ jsxs("h2", { className: "text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] uppercase italic", children: [
              slide.title,
              " ",
              /* @__PURE__ */ jsx("span", { className: "text-primary block sm:inline", children: slide.highlight })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-white/75 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-medium", children: slide.desc }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3 pt-1", children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  asChild: true,
                  size: "lg",
                  className: "bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider px-7 h-12 rounded-xl shadow-lg shadow-primary/25",
                  children: /* @__PURE__ */ jsxs(Link, { href: slide.primaryHref, children: [
                    slide.primaryCta,
                    /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  asChild: true,
                  size: "lg",
                  variant: "outline",
                  className: "bg-white/5 border-white/20 text-white hover:bg-white hover:text-[#111315] font-bold uppercase tracking-wider px-6 h-12 rounded-xl",
                  children: /* @__PURE__ */ jsx(Link, { href: slide.secondaryHref, children: slide.secondaryCta })
                }
              )
            ] }),
            quickCategories.length > 0 && /* @__PURE__ */ jsxs("div", { className: "pt-2 flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold uppercase tracking-widest text-white/45 mr-1", children: "Quick Shop:" }),
              quickCategories.map((cat) => /* @__PURE__ */ jsx(
                Link,
                {
                  href: route("shop.category", cat.slug),
                  className: "text-xs font-semibold px-3 py-1 rounded-full bg-white/5 hover:bg-primary hover:text-white border border-white/10 transition-colors",
                  children: cat.name
                },
                cat.id
              ))
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-5 text-xs text-white/75 font-semibold", children: [
                /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4 text-primary" }),
                  "Genuine Warranty"
                ] }),
                /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsx(Truck, { className: "h-4 w-4 text-primary" }),
                  "Nationwide Delivery"
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: prev,
                    "aria-label": "Previous slide",
                    className: "w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-primary hover:border-primary flex items-center justify-center transition-colors",
                    children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1.5 px-1", children: HERO_SLIDES.map((_, idx) => /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    "aria-label": `Go to slide ${idx + 1}`,
                    onClick: () => setCurrent(idx),
                    className: `h-2 rounded-full transition-all ${idx === current ? "w-6 bg-primary" : "w-2 bg-white/30 hover:bg-white/60"}`
                  },
                  idx
                )) }),
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: next,
                    "aria-label": "Next slide",
                    className: "w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-primary hover:border-primary flex items-center justify-center transition-colors",
                    children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#1a1d21]", children: [
            HERO_SLIDES.map((s, idx) => /* @__PURE__ */ jsx(
              "img",
              {
                src: s.image,
                alt: `${s.title} ${s.highlight}`,
                width: 1400,
                height: 950,
                loading: idx === 0 ? "eager" : "lazy",
                decoding: "async",
                fetchPriority: idx === 0 ? "high" : "auto",
                className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${idx === current ? "opacity-100" : "opacity-0 pointer-events-none"}`
              },
              idx
            )),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" }),
            /* @__PURE__ */ jsxs("div", { className: "absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ jsx("span", { className: "px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-bold text-white", children: slide.tag }),
              /* @__PURE__ */ jsxs("span", { className: "text-xs font-black text-white/70", children: [
                "0",
                current + 1,
                " / 0",
                HERO_SLIDES.length
              ] })
            ] })
          ] }) })
        ] }) })
      ]
    }
  );
}
const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    subtitle: "Fast courier across 64 districts"
  },
  {
    icon: ShieldCheck,
    title: "Official Warranty",
    subtitle: "100% genuine automotive parts"
  },
  {
    icon: Sparkles,
    title: "Pro Ceramic Studio",
    subtitle: "Nikunja-2, Khilkhet, Dhaka hub"
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    subtitle: "Cash on delivery & online pay"
  }
];
function TrustStrip() {
  return /* @__PURE__ */ jsx("section", { className: "w-full bg-card border-b border-border", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8 py-5", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6", children: TRUST_ITEMS.map((item) => /* @__PURE__ */ jsxs(
    "div",
    {
      className: "flex items-center gap-3.5 p-2 rounded-xl",
      children: [
        /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(item.icon, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm font-black text-foreground leading-tight", children: item.title }),
          /* @__PURE__ */ jsx("p", { className: "text-[11px] sm:text-xs text-muted-foreground truncate mt-0.5", children: item.subtitle })
        ] })
      ]
    },
    item.title
  )) }) }) });
}
const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=900&h=700",
  "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=600&h=450",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=600&h=450"
];
function resolveCategoryImage(cat, index) {
  if (!cat.image) {
    return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
  }
  if (cat.image.startsWith("http") || cat.image.startsWith("/storage/")) {
    return cat.image;
  }
  return `/storage/${cat.image}`;
}
function CategoryGrid({ categories = [] }) {
  if (!categories || categories.length === 0) {
    return null;
  }
  const featured = categories[0];
  const secondary = categories.slice(1, 5);
  const extraCategories = categories.slice(5, 11);
  return /* @__PURE__ */ jsx("section", { className: "w-full bg-background py-10 md:py-14", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-[11px] font-black uppercase tracking-[0.2em] text-primary", children: "Curated Collections" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight mt-1", children: "Shop by Category" })
      ] }),
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("shop.new-arrivals"),
          className: "inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-foreground hover:text-primary transition-colors",
          children: [
            "Explore All Products",
            /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5", children: [
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("shop.category", featured.slug),
          className: "lg:col-span-5 group relative min-h-[260px] lg:min-h-[380px] rounded-3xl overflow-hidden border border-border bg-[#111315] shadow-sm",
          children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: resolveCategoryImage(featured, 0),
                alt: featured.name,
                width: 900,
                height: 700,
                loading: "lazy",
                decoding: "async",
                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" }),
            /* @__PURE__ */ jsxs("div", { className: "absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("span", { className: "inline-block px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-wider mb-2", children: "Featured" }),
                /* @__PURE__ */ jsx("h3", { className: "text-2xl md:text-3xl font-black text-white uppercase italic leading-tight", children: featured.name }),
                typeof featured.products_count === "number" && /* @__PURE__ */ jsxs("p", { className: "text-xs text-white/75 font-medium mt-1", children: [
                  featured.products_count,
                  " Products Available"
                ] })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "w-10 h-10 rounded-full bg-white text-[#111315] group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shrink-0", children: /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" }) })
            ] })
          ]
        }
      ),
      secondary.length > 0 && /* @__PURE__ */ jsx("div", { className: "lg:col-span-7 grid grid-cols-2 gap-4 md:gap-5", children: secondary.map((cat, idx) => /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("shop.category", cat.slug),
          className: "group relative min-h-[160px] sm:min-h-[180px] rounded-2xl overflow-hidden border border-border bg-[#111315] shadow-sm",
          children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: resolveCategoryImage(cat, idx + 1),
                alt: cat.name,
                width: 600,
                height: 450,
                loading: "lazy",
                decoding: "async",
                className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" }),
            /* @__PURE__ */ jsxs("div", { className: "absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsx("h3", { className: "text-base sm:text-lg font-black text-white uppercase italic truncate", children: cat.name }),
                typeof cat.products_count === "number" && /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-white/75 font-medium", children: [
                  cat.products_count,
                  " Items"
                ] })
              ] }),
              /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4 text-white/80 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" })
            ] })
          ]
        },
        cat.id
      )) })
    ] }),
    extraCategories.length > 0 && /* @__PURE__ */ jsx("div", { className: "mt-5 flex flex-wrap items-center gap-2.5", children: extraCategories.map((cat) => /* @__PURE__ */ jsx(
      Link,
      {
        href: route("shop.category", cat.slug),
        className: "px-4 py-2 rounded-full bg-card border border-border text-xs font-bold text-foreground hover:border-primary hover:text-primary transition-colors",
        children: cat.name
      },
      cat.id
    )) })
  ] }) });
}
function CuratedProducts({
  newArrivals = [],
  flashSaleProducts = [],
  youMayLike = []
}) {
  const [activeTab, setActiveTab] = useState("new");
  const tabs = [
    {
      key: "new",
      label: "New Arrivals",
      items: newArrivals,
      href: route("shop.new-arrivals")
    },
    {
      key: "deals",
      label: "Best Deals",
      items: flashSaleProducts,
      href: route("shop.flash-sales")
    },
    {
      key: "popular",
      label: "Popular Picks",
      items: youMayLike,
      href: route("shop.new-arrivals")
    }
  ];
  const currentTab = tabs.find((t) => t.key === activeTab) ?? tabs[0];
  const visibleProducts = currentTab.items.slice(0, 8);
  if (newArrivals.length === 0 && flashSaleProducts.length === 0 && youMayLike.length === 0) {
    return null;
  }
  return /* @__PURE__ */ jsx("section", { className: "w-full bg-card py-12 md:py-16 border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-[11px] font-black uppercase tracking-[0.2em] text-primary", children: "Handpicked Gear" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight mt-1", children: "Featured Accessories" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
        tabs.map((tab) => /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(tab.key),
            className: `px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${activeTab === tab.key ? "bg-[#111315] text-white shadow-sm" : "bg-background text-muted-foreground border border-border hover:border-primary hover:text-primary"}`,
            children: tab.label
          },
          tab.key
        )),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: currentTab.href,
            className: "ml-2 inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-primary hover:underline",
            children: [
              "View All",
              /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })
            ]
          }
        )
      ] })
    ] }),
    visibleProducts.length > 0 ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6", children: visibleProducts.map((product) => /* @__PURE__ */ jsx(ProductCard, { product }, product.id)) }) : /* @__PURE__ */ jsx("div", { className: "py-12 text-center border border-dashed border-border rounded-2xl text-sm text-muted-foreground", children: "No products in this collection yet." })
  ] }) });
}
const STUDIO_PACKAGES = [
  {
    name: "9H Ceramic Shield",
    price: "Starts ৳5,999",
    duration: "3 Years Gloss & UV Protection",
    features: ["Hydrophobic Finish", "1-Step Paint Correction", "Interior Sanitization"]
  },
  {
    name: "10H Pro Coating",
    price: "Starts ৳9,999",
    duration: "5 Years Deep Mirror Shine",
    features: ["Multi-Layer 10H Coat", "2-Step Correction", "Glass & Wheel Sealant"],
    featured: true
  },
  {
    name: "Paint Protection (PPF)",
    price: "Starts ৳12,999",
    duration: "Self-Healing Impact Guard",
    features: ["Stone-Chip Defense", "UV Anti-Yellowing", "Full Front / Panel Options"]
  }
];
const Service = () => {
  return /* @__PURE__ */ jsxs("section", { className: "w-full bg-[#111315] text-white py-14 md:py-20 relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute top-0 right-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8 relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12", children: [
        /* @__PURE__ */ jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsx("div", { className: "relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3] bg-[#1a1d21]", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: "https://cdn.biswasautomobilesbd.com/article_images/655b1cbf475703d5024fb9fd.webp",
            alt: "CarMart Nano Ceramic Coating Studio in Dhaka",
            width: 800,
            height: 600,
            loading: "lazy",
            decoding: "async",
            className: "w-full h-full object-cover"
          }
        ) }) }),
        /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 space-y-5", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-black uppercase tracking-[0.2em]", children: [
            /* @__PURE__ */ jsx(ShieldCheck, { className: "h-3.5 w-3.5" }),
            "CarMart Detailing Studio"
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-3xl md:text-5xl font-black leading-tight uppercase italic", children: [
            "Nano Ceramic",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Coating & PPF" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-white/75 text-base md:text-lg leading-relaxed max-w-2xl", children: "Protect your car's paint from Dhaka dust, acid rain, and harsh UV rays. Our trained detailing technicians apply certified 9H & 10H coatings in a controlled bay at Nikunja-2, Dhaka." }),
          /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsx(
            Button,
            {
              asChild: true,
              size: "lg",
              className: "bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider px-7 h-12 rounded-xl shadow-lg shadow-primary/25",
              children: /* @__PURE__ */ jsxs(Link, { href: route("page.contact"), children: [
                "Book Studio Appointment",
                /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4" })
              ] })
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: STUDIO_PACKAGES.map((pkg) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: `p-6 rounded-2xl border transition-all ${pkg.featured ? "bg-white/[0.06] border-primary shadow-xl shadow-primary/10" : "bg-white/[0.03] border-white/10 hover:border-white/25"}`,
          children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2 mb-2", children: [
              /* @__PURE__ */ jsx("h3", { className: "text-lg font-black uppercase italic", children: pkg.name }),
              pkg.featured && /* @__PURE__ */ jsx("span", { className: "px-2.5 py-0.5 rounded-full bg-primary text-white text-[10px] font-black uppercase", children: "Popular" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-2xl font-black text-primary mb-1", children: pkg.price }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-white/60 font-medium mb-5", children: pkg.duration }),
            /* @__PURE__ */ jsx("ul", { className: "space-y-2.5 text-sm text-white/85", children: pkg.features.map((feat) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-primary shrink-0" }),
              /* @__PURE__ */ jsx("span", { children: feat })
            ] }, feat)) })
          ]
        },
        pkg.name
      )) })
    ] })
  ] });
};
function FlashSale({ products = [] }) {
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
  if (!products || products.length === 0) return null;
  const dealItems = products.slice(0, 4);
  return /* @__PURE__ */ jsx("section", { className: "w-full bg-background py-12 md:py-16", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-3xl border border-border p-6 md:p-8 shadow-sm", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-4 md:gap-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-accent border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsx(Zap, { className: "h-5 w-5 text-primary fill-primary" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black uppercase tracking-[0.2em] text-primary block", children: "Limited Time" }),
            /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight leading-none", children: "Flash Deals" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2.5 bg-[#111315] text-white px-4 py-2 rounded-2xl", children: [
          /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 font-black text-sm", children: [
            /* @__PURE__ */ jsx("span", { className: "bg-primary px-2 py-1 rounded-md min-w-[32px] text-center", children: String(timeLeft.hours).padStart(2, "0") }),
            /* @__PURE__ */ jsx("span", { children: ":" }),
            /* @__PURE__ */ jsx("span", { className: "bg-primary px-2 py-1 rounded-md min-w-[32px] text-center", children: String(timeLeft.minutes).padStart(2, "0") }),
            /* @__PURE__ */ jsx("span", { children: ":" }),
            /* @__PURE__ */ jsx("span", { className: "bg-primary px-2 py-1 rounded-md min-w-[32px] text-center", children: String(timeLeft.seconds).padStart(2, "0") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("shop.flash-sales"),
          className: "inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline",
          children: [
            "All Flash Deals",
            /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6", children: dealItems.map((product) => /* @__PURE__ */ jsx(ProductCard, { product }, product.id)) })
  ] }) }) });
}
function PopularBrands({ brands = [] }) {
  if (!brands || brands.length === 0) {
    return null;
  }
  const displayBrands = brands.slice(0, 12);
  return /* @__PURE__ */ jsx("section", { className: "w-full bg-card py-10 md:py-12 border-y border-border", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-4 mb-6", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black uppercase tracking-[0.2em] text-primary", children: "Official Partners" }),
        /* @__PURE__ */ jsx("h2", { className: "text-xl md:text-2xl font-black text-foreground uppercase italic tracking-tight", children: "Trusted Auto Brands" })
      ] }),
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("shop.all-brands"),
          className: "inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-primary hover:underline",
          children: [
            "Explore All",
            /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4", children: displayBrands.map((brand) => /* @__PURE__ */ jsxs(
      Link,
      {
        href: route("shop.brand", brand.slug),
        className: "group p-4 rounded-2xl border border-border bg-background/60 hover:bg-card hover:border-primary/40 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2.5 text-center",
        children: [
          /* @__PURE__ */ jsx("div", { className: "h-12 w-full flex items-center justify-center", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: brand.logo ? brand.logo.startsWith("http") || brand.logo.startsWith("/storage/") ? brand.logo : `/storage/${brand.logo}` : `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=f4f5f7&color=dc2626&bold=true`,
              alt: brand.name,
              width: 80,
              height: 48,
              loading: "lazy",
              decoding: "async",
              className: "max-h-12 max-w-[90px] object-contain grayscale group-hover:grayscale-0 transition-all"
            }
          ) }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate w-full", children: brand.name })
        ]
      },
      brand.id
    )) })
  ] }) });
}
function LatestGuides({ blogs = [] }) {
  return /* @__PURE__ */ jsx("section", { className: "w-full bg-background py-12 md:py-16", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 md:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-[11px] font-black uppercase tracking-[0.2em] text-primary", children: "Car Care & Buying Advice" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight mt-1", children: "Latest Guides & Reviews" })
      ] }),
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: route("blog.index"),
          className: "inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline",
          children: [
            "Read All Guides",
            /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
          ]
        }
      )
    ] }),
    blogs.length > 0 ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: blogs.map((post) => /* @__PURE__ */ jsxs(
      Link,
      {
        href: route("blog.show", post.slug),
        className: "group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all flex flex-col",
        children: [
          /* @__PURE__ */ jsx("div", { className: "aspect-[16/9] bg-muted overflow-hidden", children: /* @__PURE__ */ jsx(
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
          /* @__PURE__ */ jsxs("div", { className: "p-5 flex-1 flex flex-col", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black uppercase tracking-widest text-primary mb-2", children: post.category }),
            /* @__PURE__ */ jsx("h3", { className: "text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2", children: post.title }),
            post.excerpt && /* @__PURE__ */ jsx("p", { className: "text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-4 flex-1", children: post.excerpt }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border mt-auto", children: [
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(User, { className: "h-3.5 w-3.5" }),
                post.author?.name || "CarMart Team"
              ] }),
              post.published_at && /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx(Calendar, { className: "h-3.5 w-3.5" }),
                new Date(post.published_at).toLocaleDateString()
              ] })
            ] })
          ] })
        ]
      },
      post.id
    )) }) : /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-accent text-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(BookOpen, { className: "h-6 w-6" }) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-base font-bold text-foreground", children: "Explore Car Care & Accessory Buying Guides" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Learn how to choose dash cams, LED upgrades, and ceramic protection in Bangladesh." })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: route("blog.index"),
          className: "px-5 py-2.5 rounded-xl bg-[#111315] hover:bg-primary text-white text-xs font-black uppercase tracking-wider transition-colors shrink-0",
          children: "Visit Blog"
        }
      )
    ] })
  ] }) });
}
const Index = ({
  flashSaleProducts = [],
  newArrivals = [],
  youMayLike = [],
  categories = [],
  brands = [],
  latestBlogs = []
}) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "CarMart | Premium Car Accessories & Ceramic Coating" }),
    /* @__PURE__ */ jsx(ShopHero, { categories }),
    /* @__PURE__ */ jsx(TrustStrip, {}),
    /* @__PURE__ */ jsx(CategoryGrid, { categories }),
    /* @__PURE__ */ jsx(
      CuratedProducts,
      {
        newArrivals,
        flashSaleProducts,
        youMayLike
      }
    ),
    /* @__PURE__ */ jsx(Service, {}),
    /* @__PURE__ */ jsx(FlashSale, { products: flashSaleProducts }),
    /* @__PURE__ */ jsx(PopularBrands, { brands }),
    /* @__PURE__ */ jsx(LatestGuides, { blogs: latestBlogs })
  ] });
};
export {
  Index as default
};
