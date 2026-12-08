import { jsx, jsxs } from "react/jsx-runtime";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-BBAcxgbO.js";
import { useState, useCallback, useEffect, useRef } from "react";
import { B as Button } from "./button-2vTAXPs7.js";
import { Link } from "@inertiajs/react";
import { Menu, ChevronRight, Star, ShieldCheck, Truck, ChevronLeft, Layers, ArrowRight, Zap, Clock } from "lucide-react";
import { P as ProductCard } from "./ProductCard-CeV426Zd.js";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./FlashHandler-Dr8sWV7A.js";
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
const BANNER_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1600&h=900",
    badge: "Premium Collection",
    title: "Your Trusted",
    highlight: "Car Accessories",
    subtitle: "Hub in Bangladesh",
    desc: "Enhance your driving experience with our premium and authentic car products.",
    cta: "SHOP NOW",
    bg: "from-black/80 via-black/40"
  },
  {
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1600&h=900",
    badge: "New Service",
    title: "Nano Ceramic",
    highlight: "Coating Service",
    subtitle: "9H & 10H Protection",
    desc: "World-class ceramic coating that keeps your car looking brand new for years.",
    cta: "BOOK NOW",
    bg: "from-black/90 via-black/50"
  },
  {
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1600&h=900",
    badge: "Hot Deals",
    title: "Premium",
    highlight: "Engine Care",
    subtitle: "Lubricants & Performance",
    desc: "Quality engine lubricants and performance tools to keep your engine healthy.",
    cta: "EXPLORE",
    bg: "from-black/85 via-black/40"
  },
  {
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1600&h=900",
    badge: "30% Off",
    title: "LED &",
    highlight: "Lighting Range",
    subtitle: "Interior & Exterior Lights",
    desc: "Upgrade your car's ambience and visibility with our curated LED lighting collection.",
    cta: "SHOP LIGHTS",
    bg: "from-black/80 via-black/30"
  },
  {
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=1600&h=900",
    badge: "Exclusive Combos",
    title: "Best Value",
    highlight: "Combo Packs",
    subtitle: "Save More, Drive Better",
    desc: "Specially curated combo packs with the best accessories at unbeatable prices.",
    cta: "SAVE NOW",
    bg: "from-black/85 via-black/40"
  }
];
const RIGHT_PANELS = [
  [
    {
      image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80",
      title: "Ceramic Coating",
      sub: "Starts from ৳5,999"
    },
    {
      image: "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80",
      title: "Paint Protection",
      sub: "PPF from ৳12,999"
    },
    {
      image: "https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=800&q=80",
      title: "Car Detailing",
      sub: "Deep Clean ৳2,499"
    }
  ],
  [
    {
      image: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=80",
      title: "LED & Lighting",
      sub: "30% Discount"
    },
    {
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
      title: "Dash Cameras",
      sub: "Best Sellers"
    },
    {
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80",
      title: "Combo Packs",
      sub: "Save up to 40%"
    }
  ]
];
function ShopHero({ categories = [] }) {
  const [hoveredCat, setHoveredCat] = useState(null);
  const [hoveredSub, setHoveredSub] = useState(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [rightIdx, setRightIdx] = useState([0, 0]);
  const activeCat = categories.find((c) => c.id === hoveredCat);
  activeCat?.children?.find((s) => s.id === hoveredSub) ?? null;
  const handleCatEnter = (id) => {
    setHoveredCat(id);
    setHoveredSub(null);
  };
  const next = useCallback(
    () => setCurrent((p) => (p + 1) % BANNER_SLIDES.length),
    []
  );
  const prev = () => setCurrent(
    (p) => (p - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length
  );
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [paused, next]);
  useEffect(() => {
    const t1 = setInterval(
      () => setRightIdx((p) => [(p[0] + 1) % RIGHT_PANELS[0].length, p[1]]),
      3e3
    );
    const t2 = setTimeout(() => {
      const t = setInterval(
        () => setRightIdx((p) => [
          p[0],
          (p[1] + 1) % RIGHT_PANELS[1].length
        ]),
        3e3
      );
      return () => clearInterval(t);
    }, 1500);
    return () => {
      clearInterval(t1);
      clearTimeout(t2);
    };
  }, []);
  const getCategoryIcon = (iconName) => {
    return /* @__PURE__ */ jsx(Layers, { className: "h-4 w-4" });
  };
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-[#F8F9FA] py-4 md:py-8", children: /* @__PURE__ */ jsxs(
    "div",
    {
      className: "w-full mx-auto px-4 flex flex-col lg:flex-row gap-6 h-auto min-h-[320px] sm:min-h-[400px] lg:h-[500px]",
      style: { maxWidth: "100rem" },
      children: [
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "hidden lg:flex flex-col w-[240px] shrink-0 bg-card rounded-2xl shadow-sm border border-border relative h-full",
            onMouseLeave: () => {
              setHoveredCat(null);
              setHoveredSub(null);
            },
            children: [
              /* @__PURE__ */ jsxs("div", { className: "bg-primary px-5 py-4 flex items-center gap-3 shrink-0 rounded-t-2xl", children: [
                /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5 text-white" }),
                /* @__PURE__ */ jsx("span", { className: "font-black text-white uppercase tracking-wider text-sm", children: "All Categories" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto py-1 rounded-b-2xl", children: categories.map((cat) => /* @__PURE__ */ jsxs(
                "div",
                {
                  onMouseEnter: () => handleCatEnter(cat.id),
                  className: `px-4 py-2.5 flex items-center justify-between cursor-pointer transition-all group ${hoveredCat === cat.id ? "bg-orange-50 border-l-4 border-primary" : "border-l-4 border-transparent hover:bg-orange-50 hover:border-primary"}`,
                  children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: `${hoveredCat === cat.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"} transition-colors`,
                          children: getCategoryIcon(cat.icon)
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: `text-[13px] font-bold transition-colors ${hoveredCat === cat.id ? "text-primary" : "text-card-foreground group-hover:text-primary"}`,
                          children: cat.name
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsx(
                      ChevronRight,
                      {
                        className: `h-3.5 w-3.5 shrink-0 ${hoveredCat === cat.id ? "text-primary" : "text-muted-foreground"}`
                      }
                    )
                  ]
                },
                cat.id
              )) }),
              activeCat && activeCat.children && activeCat.children.length > 0 && /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "absolute left-[240px] top-0 z-40 w-[210px] min-h-full bg-card border border-border shadow-2xl rounded-r-2xl",
                  onMouseLeave: () => setHoveredSub(null),
                  children: [
                    /* @__PURE__ */ jsxs("div", { className: "bg-orange-50 px-4 py-3 border-b border-orange-100 rounded-tr-2xl shrink-0", children: [
                      /* @__PURE__ */ jsx("p", { className: "text-[9px] font-black text-primary uppercase tracking-[0.2em]", children: "Categories" }),
                      /* @__PURE__ */ jsx("p", { className: "text-[13px] font-black text-foreground mt-0.5", children: activeCat.name })
                    ] }),
                    /* @__PURE__ */ jsx("div", { className: "py-1 overflow-y-auto max-h-[400px]", children: activeCat.children.map((sub) => /* @__PURE__ */ jsxs("div", { className: "group/sub", children: [
                      /* @__PURE__ */ jsxs(
                        Link,
                        {
                          href: route(
                            "shop.category",
                            sub.slug
                          ),
                          className: "flex items-center justify-between px-4 py-2.5 cursor-pointer transition-all hover:bg-orange-50",
                          children: [
                            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                              /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full shrink-0 transition-colors bg-primary" }),
                              /* @__PURE__ */ jsx("span", { className: "text-[13px] font-bold transition-colors text-card-foreground group-hover/sub:text-primary", children: sub.name })
                            ] }),
                            sub.children && sub.children.length > 0 && /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5 text-muted-foreground" })
                          ]
                        }
                      ),
                      sub.children && sub.children.length > 0 && /* @__PURE__ */ jsx("div", { className: "pl-8 pb-2 flex flex-col gap-1.5", children: sub.children.map(
                        (child) => /* @__PURE__ */ jsx(
                          Link,
                          {
                            href: route(
                              "shop.category",
                              child.slug
                            ),
                            className: "text-[12px] text-muted-foreground hover:text-primary transition-colors font-medium border-l border-border pl-3 py-0.5",
                            children: child.name
                          },
                          child.id
                        )
                      ) })
                    ] }, sub.id)) })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "flex-1 rounded-2xl overflow-hidden relative h-full shadow-xl",
            onMouseEnter: () => setPaused(true),
            onMouseLeave: () => setPaused(false),
            children: [
              BANNER_SLIDES.map((s, i) => /* @__PURE__ */ jsxs(
                "div",
                {
                  className: `absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100 z-10" : "opacity-0 z-0"}`,
                  children: [
                    /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: s.image,
                        alt: s.title,
                        className: "w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-[8000ms]"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "div",
                      {
                        className: `absolute inset-0 bg-gradient-to-r ${s.bg} to-transparent`
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 flex flex-col justify-center p-6 md:p-14 text-white z-10", children: [
                      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 mb-3 md:mb-5 bg-primary py-0.5 px-2.5 rounded-full self-start", children: [
                        /* @__PURE__ */ jsx(Star, { className: "h-3 w-3 fill-white" }),
                        /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black uppercase tracking-widest", children: s.badge })
                      ] }),
                      i === 0 ? /* @__PURE__ */ jsxs("h1", { className: "text-2xl md:text-5xl font-black mb-1 md:mb-2 leading-tight uppercase italic drop-shadow-lg", children: [
                        s.title,
                        " ",
                        /* @__PURE__ */ jsx("br", {}),
                        /* @__PURE__ */ jsx("span", { className: "text-primary", children: s.highlight }),
                        " ",
                        /* @__PURE__ */ jsx("br", { className: "hidden md:block" }),
                        /* @__PURE__ */ jsx("span", { className: "text-xl md:text-3xl font-black opacity-90 block md:inline", children: s.subtitle })
                      ] }) : /* @__PURE__ */ jsxs("h2", { className: "text-2xl md:text-5xl font-black mb-1 md:mb-2 leading-tight uppercase italic drop-shadow-lg", children: [
                        s.title,
                        " ",
                        /* @__PURE__ */ jsx("br", {}),
                        /* @__PURE__ */ jsx("span", { className: "text-primary", children: s.highlight }),
                        " ",
                        /* @__PURE__ */ jsx("br", { className: "hidden md:block" }),
                        /* @__PURE__ */ jsx("span", { className: "text-xl md:text-3xl font-black opacity-90 block md:inline", children: s.subtitle })
                      ] }),
                      /* @__PURE__ */ jsx("p", { className: "text-gray-200 text-xs md:text-base mb-4 md:mb-6 max-w-md font-medium mt-1 line-clamp-2 md:line-clamp-none", children: s.desc }),
                      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3 md:gap-4", children: [
                        /* @__PURE__ */ jsx(Button, { className: "bg-primary hover:bg-card hover:text-primary text-white font-black px-5 md:px-7 py-4 md:py-5 rounded-lg text-sm md:text-base transition-all transform hover:-translate-y-1 shadow-lg border-2 border-primary", children: s.cta }),
                        /* @__PURE__ */ jsx(
                          Button,
                          {
                            variant: "outline",
                            className: "bg-transparent border-white text-white hover:bg-card hover:text-black font-black px-5 md:px-7 py-4 md:py-5 rounded-lg text-sm md:text-base transition-all hidden sm:flex",
                            children: "BROWSE ALL"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "flex gap-4 md:gap-5 pt-4 md:pt-5 border-t border-white/20 mt-4 md:mt-6 hidden xs:flex", children: [
                        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsx(ShieldCheck, { className: "h-3.5 w-3.5 text-primary" }),
                          /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold uppercase", children: "Genuine" })
                        ] }),
                        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsx(Truck, { className: "h-3.5 w-3.5 text-primary" }),
                          /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold uppercase", children: "Delivery" })
                        ] })
                      ] })
                    ] })
                  ]
                },
                i
              )),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: prev,
                  className: "absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-primary text-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all shadow-lg",
                  children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4 md:h-5 md:w-5" })
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: next,
                  className: "absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-primary text-white w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all shadow-lg",
                  children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4 md:h-5 md:w-5" })
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2", children: BANNER_SLIDES.map((_, i) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setCurrent(i),
                  className: `transition-all rounded-full ${i === current ? "bg-primary w-6 md:w-8 h-2 md:h-2.5" : "bg-card/50 hover:bg-card w-2 md:w-2.5 h-2 md:h-2.5"}`
                },
                i
              )) }),
              /* @__PURE__ */ jsxs("div", { className: "absolute top-2 md:top-4 right-2 md:right-4 z-20 bg-black/40 text-white text-[10px] font-black px-2 md:px-3 py-0.5 md:py-1 rounded-full", children: [
                current + 1,
                " / ",
                BANNER_SLIDES.length
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "hidden xl:flex flex-col w-[280px] gap-6 shrink-0 h-full", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "flex-1 rounded-2xl overflow-hidden relative shadow-lg",
              style: { background: "#111" },
              children: RIGHT_PANELS[0].map((s, i) => /* @__PURE__ */ jsx(
                "div",
                {
                  className: `absolute inset-0 transition-opacity duration-700 ${i === rightIdx[0] ? "opacity-100 z-10" : "opacity-0 z-0"}`,
                  children: /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: s.image,
                      alt: s.title,
                      className: "w-full h-full object-cover"
                    }
                  )
                },
                i
              ))
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "flex-1 rounded-2xl overflow-hidden relative shadow-lg", children: RIGHT_PANELS[1].map((s, i) => /* @__PURE__ */ jsx(
            "div",
            {
              className: `absolute inset-0 transition-opacity duration-700 ${i === rightIdx[1] ? "opacity-100 z-10" : "opacity-0 z-0"}`,
              children: /* @__PURE__ */ jsx(
                "img",
                {
                  src: s.image,
                  alt: s.title,
                  className: "w-full h-full object-cover"
                }
              )
            },
            i
          )) })
        ] })
      ]
    }
  ) });
}
function CategoryGrid({ categories }) {
  const scrollRef = useRef(null);
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.7;
      const scrollTo = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-[#F8F9FA] py-6", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-xl shadow-sm border border-border p-6", children: [
    /* @__PURE__ */ jsx("h3", { className: "text-base font-black text-foreground mb-6 uppercase tracking-tight", children: "TOP CATEGORIES" }),
    /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll("left"),
          className: "absolute left-0 top-1/2 -translate-y-full z-20 bg-card shadow-md rounded-full p-2 border border-border hover:bg-muted transition-all transform -translate-x-1/2",
          children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll("right"),
          className: "absolute right-0 top-1/2 -translate-y-full z-20 bg-card shadow-md rounded-full p-2 border border-border hover:bg-muted transition-all transform translate-x-1/2",
          children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: scrollRef,
          className: "flex overflow-x-auto no-scrollbar gap-10 items-start",
          children: categories.map((cat, i) => /* @__PURE__ */ jsxs(
            Link,
            {
              href: route("shop.category", cat.slug),
              className: "flex flex-col items-center flex-shrink-0 group w-[100px]",
              children: [
                /* @__PURE__ */ jsx("div", { className: "w-20 h-20 rounded-full overflow-hidden mb-3 shadow-inner hover:scale-105 transition-transform bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: cat.image ? cat.image.startsWith(
                      "http"
                    ) || cat.image.startsWith(
                      "/storage/"
                    ) ? cat.image : `/storage/${cat.image}` : "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=400&h=400",
                    alt: cat.name,
                    className: "w-full h-full object-cover"
                  }
                ) }),
                /* @__PURE__ */ jsx("span", { className: "text-[13px] font-bold text-center text-foreground leading-tight group-hover:text-primary transition-colors truncate w-full px-1", children: cat.name })
              ]
            },
            cat.id || i
          ))
        }
      )
    ] })
  ] }) }) });
}
function NewArrivals({ products = [] }) {
  const scrollRef = useRef(null);
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };
  if (!products || products.length === 0) return null;
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-card py-10 border-b", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-xl font-black text-foreground uppercase tracking-tight", children: "NEW ARRIVALS" }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: route("shop.new-arrivals"),
          className: "bg-primary hover:bg-orange-600 text-white px-4 py-1.5 rounded-md text-xs font-bold transition-colors uppercase",
          children: "View all"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll("left"),
          className: "absolute left-0 top-[40%] -translate-y-1/2 z-20 bg-card/90 shadow-lg rounded-full p-2 border border-border hover:bg-card transition-all transform -translate-x-1/2 opacity-0 group-hover:opacity-100",
          children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-5 w-5 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll("right"),
          className: "absolute right-0 top-[40%] -translate-y-1/2 z-20 bg-card/90 shadow-lg rounded-full p-2 border border-border hover:bg-card transition-all transform translate-x-1/2 opacity-0 group-hover:opacity-100",
          children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-5 w-5 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: scrollRef,
          className: "flex overflow-x-auto no-scrollbar gap-5 pb-4",
          children: products.map((product) => /* @__PURE__ */ jsx(
            "div",
            {
              className: "flex-shrink-0 w-[200px] md:w-[280px]",
              children: /* @__PURE__ */ jsx(ProductCard, { product })
            },
            product.id
          ))
        }
      )
    ] })
  ] }) });
}
function PopularBrands({ brands = [] }) {
  const scrollRef = useRef(null);
  if (!brands || brands.length === 0) {
    return null;
  }
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-[#F8F9FA] py-6", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-xl shadow-sm border border-border p-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-base font-black text-foreground uppercase tracking-tight", children: "POPULAR BRANDS" }),
      /* @__PURE__ */ jsx(
        Link,
        {
          href: route("shop.all-brands"),
          className: "text-xs font-bold text-primary hover:underline uppercase tracking-wider",
          children: "View All"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "relative group/brands", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll("left"),
          className: "absolute left-0 top-1/2 -translate-y-[150%] z-20 bg-card shadow-md rounded-full p-2 border border-border hover:bg-muted transition-all transform -translate-x-1/2",
          children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => scroll("right"),
          className: "absolute right-0 top-1/2 -translate-y-[150%] z-20 bg-card shadow-md rounded-full p-2 border border-border hover:bg-muted transition-all transform translate-x-1/2",
          children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground" })
        }
      ),
      /* @__PURE__ */ jsx(
        "div",
        {
          ref: scrollRef,
          className: "flex overflow-x-auto no-scrollbar gap-10 items-start px-2",
          children: brands.map((brand, i) => /* @__PURE__ */ jsxs(
            Link,
            {
              href: route("shop.brand", brand.slug),
              className: "flex flex-col items-center flex-shrink-0 group w-[100px]",
              children: [
                /* @__PURE__ */ jsx("div", { className: "w-20 h-20 rounded-full border border-border bg-card p-2 mb-3 shadow-sm group-hover:shadow-md transition-all flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: brand.logo ? brand.logo.startsWith(
                      "http"
                    ) || brand.logo.startsWith(
                      "/storage/"
                    ) ? brand.logo : `/storage/${brand.logo}` : "https://via.placeholder.com/200",
                    alt: brand.name,
                    className: "max-w-full max-h-full object-contain group-hover:scale-110 transition-transform"
                  }
                ) }),
                /* @__PURE__ */ jsx("span", { className: "text-[13px] font-bold text-center text-foreground leading-tight group-hover:text-primary transition-colors truncate w-full", children: brand.name })
              ]
            },
            brand.id || i
          ))
        }
      )
    ] })
  ] }) }) });
}
function YouMayLike({ products = [] }) {
  if (!products || products.length === 0) return null;
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-card py-10 border-b", children: /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-xl font-black text-foreground mb-8 uppercase tracking-tight", children: "YOU MAY LIKE" }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5", children: products.map((product) => /* @__PURE__ */ jsx(ProductCard, { product }, product.id)) })
  ] }) });
}
const Service = () => {
  return /* @__PURE__ */ jsx("div", { className: "py-20 bg-card", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex-1 relative", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute -top-6 -left-6 w-32 h-32 bg-orange-100 rounded-full mix-blend-multiply opacity-70 animate-blob" }),
      /* @__PURE__ */ jsx("div", { className: "absolute -bottom-6 -right-6 w-32 h-32 bg-yellow-100 rounded-full mix-blend-multiply opacity-70 animate-blob animation-delay-2000" }),
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "https://cdn.biswasautomobilesbd.com/article_images/655b1cbf475703d5024fb9fd.webp",
          className: "relative rounded-[2.5rem] shadow-2xl z-10 border-8 border-gray-50",
          alt: "Ceramic Coating Service"
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-6", children: [
      /* @__PURE__ */ jsx("div", { className: "bg-orange-50 text-primary text-xs font-black px-4 py-1.5 rounded-full inline-block uppercase tracking-[0.2em]", children: "Premium Services" }),
      /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-black text-foreground leading-tight uppercase italic", children: [
        "Nano Ceramic ",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Coating Service" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-lg leading-relaxed font-medium", children: "Protect your vehicle's paint with our world-class 9H & 10H Nano Ceramic Coating. Experience unmatched gloss, UV protection, and hydrophobic properties that keep your car looking brand new for years." }),
      /* @__PURE__ */ jsx("ul", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-4", children: [
        "9H & 10H Protection",
        "3-5 Years Durability",
        "Self-Cleaning Effect",
        "Maximum UV Resistance",
        "Scratch Resistance",
        "Interior Cleaning Free"
      ].map((item, i) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-green-100 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4 text-green-600" }) }),
        /* @__PURE__ */ jsx("span", { className: "font-bold text-card-foreground", children: item })
      ] }, i)) }),
      /* @__PURE__ */ jsx("div", { className: "pt-6", children: /* @__PURE__ */ jsxs(Button, { className: "bg-black hover:bg-primary text-white font-black px-10 py-7 rounded-xl text-lg transition-all shadow-xl group", children: [
        "BOOK APPOINTMENT",
        /* @__PURE__ */ jsx(ArrowRight, { className: "ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" })
      ] }) })
    ] })
  ] }) }) });
};
const PromotionalBanners = () => {
  return /* @__PURE__ */ jsx("div", { className: "bg-[#F8F9FA] py-16", children: /* @__PURE__ */ jsx("div", { className: "max-w-[100rem] mx-auto px-4", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "h-56 rounded-[2rem] relative overflow-hidden group shadow-2xl", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=80",
          className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center p-10 text-white", children: [
        /* @__PURE__ */ jsx("h4", { className: "text-3xl font-black mb-2 uppercase italic", children: "Engine Care" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold opacity-80 mb-6 max-w-[240px] uppercase tracking-wider", children: "Premium Lubricants & Performance Tools" }),
        /* @__PURE__ */ jsxs(Link, { className: "inline-flex items-center text-primary font-black text-sm group/btn uppercase tracking-widest bg-card py-2 px-4 rounded-full w-fit", children: [
          "LEARN MORE",
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "h-56 rounded-[2rem] relative overflow-hidden group shadow-2xl", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1501",
          className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex flex-col justify-center p-10 text-white", children: [
        /* @__PURE__ */ jsx("h4", { className: "text-3xl font-black mb-2 uppercase italic", children: "Exclusive Combos" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold opacity-80 mb-6 max-w-[240px] uppercase tracking-wider", children: "Best Value Packs for Your Car" }),
        /* @__PURE__ */ jsxs(Link, { className: "inline-flex items-center text-primary font-black text-sm group/btn uppercase tracking-widest bg-card py-2 px-4 rounded-full w-fit", children: [
          "SAVE NOW",
          " ",
          /* @__PURE__ */ jsx(ArrowRight, { className: "ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" })
        ] })
      ] })
    ] })
  ] }) }) });
};
function FlashSale({ products = [] }) {
  const scrollRef = useRef(null);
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
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };
  if (!products || products.length === 0) return null;
  return /* @__PURE__ */ jsxs("div", { className: "w-full bg-[#121212] py-8 lg:py-12 border-b border-white/5 relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center gap-4 lg:gap-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30", children: /* @__PURE__ */ jsx(Zap, { className: "h-5 w-5 text-primary fill-primary" }) }),
            /* @__PURE__ */ jsx("h2", { className: "text-2xl md:text-3xl font-black text-white uppercase italic tracking-tighter leading-none skew-x-[-6deg]", children: "FLASH SALE" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-3 bg-[#1e1e1e] px-4 py-2.5 rounded-2xl border border-white/5 shadow-2xl", children: [
            /* @__PURE__ */ jsx(Clock, { className: "h-4 w-4 text-[#00a651]" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-[#00a651] text-white w-9 h-9 rounded-lg flex items-center justify-center font-black text-base shadow-lg", children: String(timeLeft.hours).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[6px] text-muted-foreground/60 font-black uppercase mt-1 tracking-widest", children: "Hours" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-black text-base mb-3.5", children: ":" }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-[#00a651] text-white w-9 h-9 rounded-lg flex items-center justify-center font-black text-base shadow-lg", children: String(timeLeft.minutes).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[6px] text-muted-foreground/60 font-black uppercase mt-1 tracking-widest", children: "Mins" })
              ] }),
              /* @__PURE__ */ jsx("span", { className: "text-white font-black text-base mb-3.5", children: ":" }),
              /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
                /* @__PURE__ */ jsx("div", { className: "bg-white text-black w-9 h-9 rounded-lg flex items-center justify-center font-black text-base shadow-lg", children: String(timeLeft.seconds).padStart(2, "0") }),
                /* @__PURE__ */ jsx("span", { className: "text-[6px] text-muted-foreground/60 font-black uppercase mt-1 tracking-widest", children: "Secs" })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route("shop.flash-sales"),
            className: "bg-primary/10 hover:bg-primary text-primary hover:text-white px-6 py-2 rounded-xl text-xs font-black transition-all uppercase tracking-widest border border-primary/20 shadow-sm",
            children: "View all deals"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative group/slider", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => scroll("left"),
            className: "absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-card/90 shadow-lg rounded-full p-2 border border-border hover:bg-card transition-all transform -translate-x-1/2 opacity-0 group-hover/slider:opacity-100",
            children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-5 w-5 text-muted-foreground" })
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => scroll("right"),
            className: "absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-card/90 shadow-lg rounded-full p-2 border border-border hover:bg-card transition-all transform translate-x-1/2 opacity-0 group-hover/slider:opacity-100",
            children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-5 w-5 text-muted-foreground" })
          }
        ),
        /* @__PURE__ */ jsx(
          "div",
          {
            ref: scrollRef,
            className: "flex overflow-x-auto no-scrollbar gap-5 pb-4",
            children: products.map((product) => /* @__PURE__ */ jsx(
              "div",
              {
                className: "flex-shrink-0 w-[200px] md:w-[280px]",
                children: /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
                  /* @__PURE__ */ jsx(ProductCard, { product }),
                  /* @__PURE__ */ jsx("div", { className: "absolute top-2 left-2 z-10 pointer-events-none", children: /* @__PURE__ */ jsx("div", { className: "bg-primary text-white text-[9px] font-black px-1.5 py-0.5 rounded-sm shadow-md uppercase", children: "-15%" }) })
                ] })
              },
              product.id
            ))
          }
        )
      ] })
    ] })
  ] });
}
const Index = ({
  flashSaleProducts,
  newArrivals,
  youMayLike,
  categories,
  brands
}) => {
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "CarMart | Premium Car Accessories & Ceramic Coating" }),
    /* @__PURE__ */ jsx(ShopHero, { categories }),
    /* @__PURE__ */ jsx(CategoryGrid, { categories }),
    /* @__PURE__ */ jsx(FlashSale, { products: flashSaleProducts }),
    /* @__PURE__ */ jsx(NewArrivals, { products: newArrivals }),
    /* @__PURE__ */ jsx(PopularBrands, { brands }),
    /* @__PURE__ */ jsx(YouMayLike, { products: youMayLike }),
    /* @__PURE__ */ jsx(Service, {}),
    /* @__PURE__ */ jsx(PromotionalBanners, {})
  ] });
};
export {
  Index as default
};
