import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { usePage, Head, Link, router } from "@inertiajs/react";
import * as React from "react";
import { useState } from "react";
import { Search, Heart, ShoppingCart, User, Settings, LogOut, Menu, ChevronDown, Layers, Headphones, ChevronRight, Facebook, Instagram, Twitter, MapPin, Phone, Mail, X, Home, Zap, ArrowLeft } from "lucide-react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { D as DropdownMenu, c as DropdownMenuTrigger, A as Avatar, a as AvatarFallback, d as DropdownMenuContent, e as DropdownMenuLabel, f as DropdownMenuSeparator, g as DropdownMenuItem, F as FlashHandler } from "./FlashHandler-BtZAzn05.js";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { cva } from "class-variance-authority";
import { c as cn } from "../ssr.js";
import { S as ScrollArea } from "./use-toast-CULJV9c_.js";
function SeoHead({
  title,
  description,
  robots,
  canonical,
  seo: propSeo,
  schemas: propSchemas
}) {
  const pageProps = usePage().props;
  const seo = propSeo ?? pageProps.seo;
  const schemas = propSchemas ?? pageProps.schemas ?? [];
  const resolvedTitle = seo?.title || title || "CarMart";
  const resolvedDescription = seo?.description || description || "";
  const resolvedRobots = seo?.robots || robots || "index, follow";
  const resolvedCanonical = seo?.canonical || canonical;
  const ogTitle = seo?.og?.title || resolvedTitle;
  const ogDescription = seo?.og?.description || resolvedDescription;
  const ogImage = seo?.og?.image;
  const ogUrl = seo?.og?.url || resolvedCanonical;
  const ogType = seo?.og?.type || "website";
  return /* @__PURE__ */ jsxs(Head, { title: resolvedTitle, children: [
    resolvedDescription && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "description",
        name: "description",
        content: resolvedDescription
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "robots",
        name: "robots",
        content: resolvedRobots
      }
    ),
    resolvedCanonical && /* @__PURE__ */ jsx(
      "link",
      {
        "head-key": "canonical",
        rel: "canonical",
        href: resolvedCanonical
      }
    ),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:type", property: "og:type", content: ogType }),
    /* @__PURE__ */ jsx("meta", { "head-key": "og:title", property: "og:title", content: ogTitle }),
    ogDescription && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "og:description",
        property: "og:description",
        content: ogDescription
      }
    ),
    ogUrl && /* @__PURE__ */ jsx("meta", { "head-key": "og:url", property: "og:url", content: ogUrl }),
    ogImage && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "og:image",
        property: "og:image",
        content: ogImage
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:card",
        name: "twitter:card",
        content: ogImage ? "summary_large_image" : "summary"
      }
    ),
    /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:title",
        name: "twitter:title",
        content: ogTitle
      }
    ),
    ogDescription && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:description",
        name: "twitter:description",
        content: ogDescription
      }
    ),
    ogImage && /* @__PURE__ */ jsx(
      "meta",
      {
        "head-key": "twitter:image",
        name: "twitter:image",
        content: ogImage
      }
    ),
    schemas.map((schema, index) => /* @__PURE__ */ jsx(
      "script",
      {
        "head-key": `schema-${index}`,
        type: "application/ld+json",
        dangerouslySetInnerHTML: {
          __html: JSON.stringify(schema)
        }
      },
      `schema-${index}`
    ))
  ] });
}
function MegaDropdown({
  onClose,
  categories
}) {
  const [activeCategory, setActiveCategory] = useState(
    categories[0] || null
  );
  const [activeSub, setActiveSub] = useState(null);
  const handleCategoryEnter = (cat) => {
    setActiveCategory(cat);
    setActiveSub(null);
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "absolute left-0 top-full z-50 flex bg-card shadow-2xl border-t-2 border-primary",
      style: { width: "900px", maxHeight: "520px" },
      onMouseLeave: onClose,
      children: [
        !activeCategory && /* @__PURE__ */ jsx("div", { className: "p-8 text-center w-full", children: "No Categories" }),
        /* @__PURE__ */ jsx("div", { className: "w-[220px] shrink-0 bg-muted border-r overflow-y-auto", children: categories.map((cat) => /* @__PURE__ */ jsxs(
          "div",
          {
            onMouseEnter: () => handleCategoryEnter(cat),
            className: `px-4 py-3 flex items-center justify-between cursor-pointer transition-all group ${activeCategory?.id === cat.id ? "bg-card border-l-4 border-primary" : "hover:bg-card border-l-4 border-transparent"}`,
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5", children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `transition-colors ${activeCategory?.id === cat.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`,
                    children: /* @__PURE__ */ jsx(Layers, { className: "h-4 w-4" })
                  }
                ),
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `text-[13px] font-bold transition-colors ${activeCategory?.id === cat.id ? "text-primary" : "text-card-foreground group-hover:text-primary"}`,
                    children: /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: route("shop.category", cat.slug),
                        className: "hover:underline",
                        children: cat.name
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsx(
                ChevronRight,
                {
                  className: `h-3.5 w-3.5 shrink-0 transition-colors ${activeCategory?.id === cat.id ? "text-primary" : "text-muted-foreground"}`
                }
              )
            ]
          },
          cat.id
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "w-[230px] shrink-0 border-r overflow-y-auto bg-card", children: [
          /* @__PURE__ */ jsx("div", { className: "px-4 pt-4 pb-2 border-b", children: /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-primary uppercase tracking-[0.25em]", children: activeCategory?.name }) }),
          activeCategory?.children?.map((sub) => /* @__PURE__ */ jsxs(
            "div",
            {
              onMouseEnter: () => setActiveSub(sub),
              className: `px-4 py-3 flex items-center justify-between cursor-pointer transition-all group ${activeSub?.id === sub.id ? "bg-accent border-l-4 border-primary" : "hover:bg-muted border-l-4 border-transparent"}`,
              children: [
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `text-[13px] font-bold transition-colors ${activeSub?.id === sub.id ? "text-primary" : "text-card-foreground group-hover:text-primary"}`,
                    children: /* @__PURE__ */ jsx(
                      Link,
                      {
                        href: route("shop.category", sub.slug),
                        className: "hover:underline",
                        children: sub.name
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsx(
                  ChevronRight,
                  {
                    className: `h-3.5 w-3.5 shrink-0 ${activeSub?.id === sub.id ? "text-primary" : "text-muted-foreground"}`
                  }
                )
              ]
            },
            sub.id
          ))
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex-1 overflow-y-auto bg-card", children: activeSub ? /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "mb-4 border-b pb-3", children: [
            /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-[0.25em]", children: activeCategory?.name }),
            /* @__PURE__ */ jsx("p", { className: "text-[15px] font-black text-primary mt-0.5", children: activeSub.name })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-2", children: activeSub.children?.map((child, i) => /* @__PURE__ */ jsxs(
            Link,
            {
              href: route("shop.category", child.slug),
              className: "group flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-primary transition-all",
              children: [
                /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-card shrink-0 transition-colors" }),
                /* @__PURE__ */ jsx("span", { className: "text-[13px] font-bold text-card-foreground group-hover:text-white transition-colors", children: child.name })
              ]
            },
            child.id
          )) }),
          /* @__PURE__ */ jsxs(
            Link,
            {
              href: route("shop.category", activeSub.slug),
              className: "mt-5 inline-flex items-center gap-1 text-primary font-black text-xs hover:underline",
              children: [
                "View all in ",
                activeSub.name,
                " ",
                /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" })
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-[0.25em] mb-4", children: "Hover a subcategory to explore →" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-3", children: activeCategory?.children?.map((sub, i) => /* @__PURE__ */ jsxs(
            "div",
            {
              onMouseEnter: () => setActiveSub(sub),
              className: "group px-4 py-3 rounded-xl border border-border bg-muted hover:bg-primary hover:border-primary transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsx("p", { className: "text-[13px] font-bold text-card-foreground group-hover:text-white transition-colors", children: sub.name }),
                /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-muted-foreground group-hover:text-white/80 transition-colors mt-0.5", children: [
                  sub.products_count || 0,
                  " items"
                ] })
              ]
            },
            sub.id
          )) })
        ] }) })
      ]
    }
  );
}
function ShopNavbar() {
  const { categories } = usePage().props;
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [query, setQuery] = useState("");
  const handleAuthNav = (href) => {
    if (user) {
      router.visit(href);
    } else {
      router.visit(route("login"));
    }
  };
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.get(route("shop.search"), { q: query });
      setIsSearchOpen(false);
    }
  };
  const getInitials = (name) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };
  const isAdmin = user?.roles?.some(
    (r) => ["super-admin", "admin", "sales", "accountant"].includes(
      typeof r === "string" ? r : r.name
    )
  );
  return /* @__PURE__ */ jsxs("header", { className: "w-full fixed top-0 left-0 right-0 z-50 shadow-md transition-all duration-300 transform-gpu translate-z-0 pt-[env(safe-area-inset-top)]", children: [
    /* @__PURE__ */ jsxs("div", { className: "bg-[#111315] text-white py-3 px-4 md:px-6 lg:px-12 flex items-center justify-between gap-4 md:gap-8 lg:gap-12 border-b border-white/10", children: [
      /* @__PURE__ */ jsxs(
        Link,
        {
          href: "/",
          className: "flex items-center gap-2 group shrink-0",
          children: [
            /* @__PURE__ */ jsx("div", { className: "w-8 h-8 md:w-10 md:h-10 border-[2.5px] border-primary rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300", children: /* @__PURE__ */ jsxs("div", { className: "w-5 h-5 md:w-6 md:h-6 rounded-full border-[2px] border-white relative flex items-center justify-center", children: [
              /* @__PURE__ */ jsx("div", { className: "w-[1.5px] h-full bg-white absolute" }),
              /* @__PURE__ */ jsx("div", { className: "w-full h-[1.5px] bg-white absolute" }),
              /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-primary z-10" })
            ] }) }),
            /* @__PURE__ */ jsxs("span", { className: "text-xl md:text-2xl lg:text-3xl font-black italic tracking-tighter", children: [
              "Car",
              /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Mart" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: handleSearch,
          className: "hidden lg:flex flex-1 max-w-2xl relative items-center",
          children: [
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "search",
                placeholder: "Search products, categories...",
                value: query,
                onChange: (e) => setQuery(e.target.value),
                className: "w-full pl-6 pr-4 h-11 border-0 focus-visible:ring-0 rounded-l-full text-foreground placeholder:text-muted-foreground font-medium bg-card ring-0 focus:ring-0 focus-visible:outline-none shadow-none"
              }
            ),
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "submit",
                className: "h-11 px-7 bg-primary text-white rounded-r-full hover:bg-primary/90 transition-colors flex items-center justify-center shrink-0",
                children: /* @__PURE__ */ jsx(Search, { className: "h-5 w-5" })
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 md:gap-6 shrink-0", children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => handleAuthNav(route("wishlist.index")),
            className: "hover:text-primary transition-colors relative",
            children: [
              /* @__PURE__ */ jsx(Heart, { className: "h-6 w-6 stroke-[2.5px]" }),
              usePage().props.wishlist_count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black shadow-sm", children: usePage().props.wishlist_count })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => handleAuthNav(route("cart.index")),
            className: "hover:text-primary transition-colors relative",
            children: [
              /* @__PURE__ */ jsx(ShoppingCart, { className: "h-6 w-6 stroke-[2.5px]" }),
              usePage().props.cart?.count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1.5 -right-1.5 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black shadow-sm", children: usePage().props.cart.count })
            ]
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setIsSearchOpen(!isSearchOpen),
            className: "lg:hidden p-1 hover:bg-card/10 rounded-md transition-colors",
            children: /* @__PURE__ */ jsx(Search, { className: "h-6 w-6" })
          }
        ),
        user && /* @__PURE__ */ jsx("div", { className: "hidden lg:block", children: /* @__PURE__ */ jsxs(DropdownMenu, { children: [
          /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx("button", { className: "flex items-center group focus:outline-none", children: /* @__PURE__ */ jsx(Avatar, { className: "h-9 w-9 border-2 border-white/20 group-hover:border-white/60 transition-colors cursor-pointer", children: /* @__PURE__ */ jsx(AvatarFallback, { className: "bg-card text-primary font-black text-xs", children: getInitials(user.name) }) }) }) }),
          /* @__PURE__ */ jsxs(
            DropdownMenuContent,
            {
              align: "end",
              className: "w-56 rounded-2xl p-2 shadow-2xl border-border mt-2",
              children: [
                /* @__PURE__ */ jsxs(DropdownMenuLabel, { className: "font-black text-foreground px-3 py-2", children: [
                  user.name,
                  /* @__PURE__ */ jsx("p", { className: "text-xs font-medium text-muted-foreground truncate", children: user.email || user.phone })
                ] }),
                /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
                /* @__PURE__ */ jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => router.visit("/my-account"),
                    className: "flex items-center gap-2 cursor-pointer font-bold rounded-xl px-3 py-2 data-[highlighted]:bg-orange-50 data-[highlighted]:text-primary",
                    children: [
                      /* @__PURE__ */ jsx(User, { className: "h-4 w-4" }),
                      " My Account"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => router.visit("/wishlist"),
                    className: "flex items-center gap-2 cursor-pointer font-bold rounded-xl px-3 py-2 data-[highlighted]:bg-orange-50 data-[highlighted]:text-primary",
                    children: [
                      /* @__PURE__ */ jsx(Heart, { className: "h-4 w-4" }),
                      " Wishlist"
                    ]
                  }
                ),
                isAdmin && /* @__PURE__ */ jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => router.visit("/dashboard"),
                    className: "flex items-center gap-2 cursor-pointer font-bold rounded-xl px-3 py-2 data-[highlighted]:bg-orange-50 data-[highlighted]:text-primary",
                    children: [
                      /* @__PURE__ */ jsx(Settings, { className: "h-4 w-4" }),
                      " Admin Panel"
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
                /* @__PURE__ */ jsxs(
                  DropdownMenuItem,
                  {
                    onClick: () => logout(),
                    className: "flex items-center gap-2 cursor-pointer font-bold rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-500 text-red-400",
                    children: [
                      /* @__PURE__ */ jsx(LogOut, { className: "h-4 w-4" }),
                      " Logout"
                    ]
                  }
                )
              ]
            }
          )
        ] }) }),
        !user && /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => router.visit(route("login")),
            className: "hidden lg:block hover:scale-110 transition-transform",
            children: /* @__PURE__ */ jsx(User, { className: "h-6 w-6 stroke-[2.5px]" })
          }
        )
      ] })
    ] }),
    isSearchOpen && /* @__PURE__ */ jsx("div", { className: "lg:hidden bg-primary px-4 pb-3 animate-in slide-in-from-top duration-200", children: /* @__PURE__ */ jsxs("form", { onSubmit: handleSearch, className: "flex items-center", children: [
      /* @__PURE__ */ jsx(
        Input,
        {
          type: "search",
          placeholder: "Search products...",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          className: "w-full h-11 pl-5 border-0 focus-visible:ring-0 rounded-l-full text-foreground bg-card ring-0 focus:ring-0 focus-visible:outline-none shadow-none",
          autoFocus: true
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "submit",
          className: "h-11 px-5 bg-black text-white rounded-r-full",
          children: /* @__PURE__ */ jsx(Search, { className: "h-5 w-5" })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex bg-card border-b py-2 px-12 justify-between items-center shadow-[0_1px_3px_rgba(0,0,0,0.05)] relative", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-10", children: [
        /* @__PURE__ */ jsxs(
          "div",
          {
            className: "relative",
            onMouseEnter: () => setIsMegaOpen(true),
            onMouseLeave: () => setIsMegaOpen(false),
            children: [
              /* @__PURE__ */ jsxs("button", { className: "flex items-center gap-2 group py-1", children: [
                /* @__PURE__ */ jsx(
                  Menu,
                  {
                    className: `h-5 w-5 transition-colors ${isMegaOpen ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`
                  }
                ),
                /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: `text-[15px] font-black transition-colors ${isMegaOpen ? "text-primary" : "text-foreground group-hover:text-primary"}`,
                    children: "All Categories"
                  }
                ),
                /* @__PURE__ */ jsx(
                  ChevronDown,
                  {
                    className: `h-4 w-4 transition-all duration-300 ${isMegaOpen ? "text-primary rotate-180" : "text-muted-foreground group-hover:text-primary"}`
                  }
                )
              ] }),
              isMegaOpen && /* @__PURE__ */ jsx(
                MegaDropdown,
                {
                  onClose: () => setIsMegaOpen(false),
                  categories: categories || []
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "h-4 w-[1px] bg-gray-200" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("shop.all-brands"),
              className: "text-[14px] font-black text-foreground hover:text-primary transition-colors",
              children: "Brands"
            }
          ),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("shop.flash-sales"),
              className: "text-[14px] font-black text-foreground hover:text-primary transition-colors",
              children: "Offers"
            }
          ),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("blog.index"),
              className: "text-[14px] font-black text-foreground hover:text-primary transition-colors",
              children: "Blog & Guides"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-8" })
    ] }),
    isMenuOpen && /* @__PURE__ */ jsx("div", { className: "lg:hidden absolute top-[100%] left-0 w-full bg-card shadow-xl animate-in slide-in-from-left duration-300 z-50 max-h-[80vh] overflow-y-auto", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
      /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 bg-muted border-b", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-black text-muted-foreground uppercase tracking-widest mb-3", children: "All Categories" }),
        categories?.map((cat) => /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("shop.category", cat.slug),
            onClick: () => setIsMenuOpen(false),
            className: "flex items-center gap-3 py-2.5 border-b border-border last:border-0 hover:bg-muted transition-colors",
            children: [
              /* @__PURE__ */ jsx("span", { className: "text-primary", children: /* @__PURE__ */ jsx(Layers, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ jsx("span", { className: "font-bold text-foreground", children: cat.name }),
              /* @__PURE__ */ jsxs("span", { className: "ml-auto text-xs text-muted-foreground", children: [
                cat.children?.length || 0,
                " sub"
              ] })
            ]
          },
          cat.id
        ))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col p-4 gap-4", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route("shop.all-brands"),
            onClick: () => setIsMenuOpen(false),
            className: "font-bold text-foreground border-b pb-2",
            children: "Brands"
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route("shop.flash-sales"),
            onClick: () => setIsMenuOpen(false),
            className: "font-bold text-foreground border-b pb-2",
            children: "Offers"
          }
        ),
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route("blog.index"),
            onClick: () => setIsMenuOpen(false),
            className: "font-bold text-foreground border-b pb-2",
            children: "Blog & Guides"
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("page.contact"),
            onClick: () => setIsMenuOpen(false),
            className: "flex items-center gap-2 font-bold text-foreground border-b pb-2",
            children: [
              /* @__PURE__ */ jsx(Headphones, { className: "h-4 w-4 text-primary" }),
              " ",
              "Help & Contact"
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            href: route("login"),
            onClick: () => setIsMenuOpen(false),
            className: "flex items-center gap-2 font-bold text-foreground",
            children: [
              /* @__PURE__ */ jsx(User, { className: "h-4 w-4 text-primary" }),
              " Sign In"
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
function ShopFooter() {
  return /* @__PURE__ */ jsxs("footer", { className: "bg-card border-t mt-12", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-[100rem] mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-4 group cursor-pointer", children: [
          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 md:w-10 md:h-10 border-[2.5px] border-primary rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300", children: /* @__PURE__ */ jsxs("div", { className: "w-5 h-5 md:w-6 md:h-6 rounded-full border-[2px] border-primary relative flex items-center justify-center", children: [
            /* @__PURE__ */ jsx("div", { className: "w-[1.5px] h-full bg-primary absolute" }),
            /* @__PURE__ */ jsx("div", { className: "w-full h-[1.5px] bg-primary absolute" }),
            /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-primary z-10" })
          ] }) }),
          /* @__PURE__ */ jsx("span", { className: "text-xl font-bold", children: "CarMart" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-4 leading-relaxed", children: "Your one-stop shop for premium car parts and accessories. Quality and reliability at your doorstep." }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.contact"),
              "aria-label": "CarMart on Facebook",
              className: "p-2 bg-muted/80 rounded-full hover:bg-primary hover:text-white transition-colors",
              children: /* @__PURE__ */ jsx(Facebook, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.contact"),
              "aria-label": "CarMart on Instagram",
              className: "p-2 bg-muted/80 rounded-full hover:bg-primary hover:text-white transition-colors",
              children: /* @__PURE__ */ jsx(Instagram, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.contact"),
              "aria-label": "CarMart on Twitter",
              className: "p-2 bg-muted/80 rounded-full hover:bg-primary hover:text-white transition-colors",
              children: /* @__PURE__ */ jsx(Twitter, { className: "h-4 w-4" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold text-[#333] mb-6 border-b-2 border-primary pb-2 inline-block", children: "CUSTOMER" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("account.index"),
              className: "hover:text-primary",
              children: "My Account"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("cart.index"),
              className: "hover:text-primary",
              children: "Cart"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("wishlist.index"),
              className: "hover:text-primary",
              children: "Wishlist"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.shipping"),
              className: "hover:text-primary",
              children: "Shipping & Return Policy"
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold text-[#333] mb-6 border-b-2 border-primary pb-2 inline-block", children: "INFORMATION" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.about"),
              className: "hover:text-primary",
              children: "About Us"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.contact"),
              className: "hover:text-primary",
              children: "Contact Us"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.privacy"),
              className: "hover:text-primary",
              children: "Privacy Policy"
            }
          ) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
            Link,
            {
              href: route("page.terms"),
              className: "hover:text-primary",
              children: "Terms & Conditions"
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold text-[#333] mb-6 border-b-2 border-primary pb-2 inline-block", children: "CONTACT" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-primary mt-0.5" }),
            /* @__PURE__ */ jsx("span", { children: "Nikunja-2, Khilkhet, Dhaka-1229" })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsx(
              Link,
              {
                href: route("page.contact"),
                className: "hover:text-primary",
                children: "Customer Care & Support"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "mailto:contactcarmart@gmail.com",
                className: "hover:text-primary",
                children: "Email: contactcarmart@gmail.com"
              }
            )
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-[#111] text-white py-4 text-center text-xs", children: /* @__PURE__ */ jsx("p", { children: "© 2026 CarMart All Rights Reserved. Designed by SalesHub Team." }) })
  ] });
}
const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;
const SheetPortal = SheetPrimitive.Portal;
const SheetOverlay = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(
  SheetPrimitive.Overlay,
  {
    className: cn(
      "fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props,
    ref
  }
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;
const sheetVariants = cva(
  "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
  {
    variants: {
      side: {
        top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
        bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
        left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
        right: "inset-y-0 right-0 h-full w-3/4  border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
      }
    },
    defaultVariants: {
      side: "right"
    }
  }
);
const SheetContent = React.forwardRef(
  ({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ jsxs(SheetPortal, { children: [
    /* @__PURE__ */ jsx(SheetOverlay, {}),
    /* @__PURE__ */ jsxs(SheetPrimitive.Content, { ref, className: cn(sheetVariants({ side }), className), ...props, children: [
      children,
      /* @__PURE__ */ jsxs(SheetPrimitive.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity data-[state=open]:bg-secondary hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none", children: [
        /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }),
        /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Close" })
      ] })
    ] })
  ] })
);
SheetContent.displayName = SheetPrimitive.Content.displayName;
const SheetHeader = ({ className, ...props }) => /* @__PURE__ */ jsx("div", { className: cn("flex flex-col space-y-2 text-center sm:text-left", className), ...props });
SheetHeader.displayName = "SheetHeader";
const SheetTitle = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SheetPrimitive.Title, { ref, className: cn("text-lg font-semibold text-foreground", className), ...props }));
SheetTitle.displayName = SheetPrimitive.Title.displayName;
const SheetDescription = React.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SheetPrimitive.Description, { ref, className: cn("text-sm text-muted-foreground", className), ...props }));
SheetDescription.displayName = SheetPrimitive.Description.displayName;
function BottomNav({ className = "" }) {
  const { url } = usePage();
  const { cart, categories = [] } = usePage().props;
  const [isOpen, setIsOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState([]);
  const [activeLevel, setActiveLevel] = useState(categories);
  const handleCategoryClick = (cat) => {
    if (cat.children && cat.children.length > 0) {
      setCurrentPath([...currentPath, cat]);
      setActiveLevel(cat.children);
    } else {
      router.visit(route("shop.category", cat.slug));
      setIsOpen(false);
    }
  };
  const handleBack = () => {
    const newPath = [...currentPath];
    newPath.pop();
    setCurrentPath(newPath);
    if (newPath.length === 0) {
      setActiveLevel(categories);
    } else {
      setActiveLevel(newPath[newPath.length - 1].children || []);
    }
  };
  const resetDrawer = () => {
    setCurrentPath([]);
    setActiveLevel(categories);
  };
  const navItems = [
    {
      label: "Home",
      icon: Home,
      href: "/",
      active: url === "/"
    },
    {
      label: "Category",
      icon: Layers,
      href: "#",
      // Trigger drawer
      active: url.includes("/category") || url.includes("/all-brands"),
      isTrigger: true
    },
    {
      label: "Offer",
      icon: Zap,
      href: route("shop.flash-sales"),
      active: url.includes("/flash-sales") || url.includes("/offers")
    },
    {
      label: "Cart",
      icon: ShoppingCart,
      href: route("cart.index"),
      active: url.includes("/cart"),
      count: cart?.count || 0
    },
    {
      label: "Profile",
      icon: User,
      href: route("account.index"),
      active: url.includes("/my-account") || url.includes("/profile")
    }
  ];
  return /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
    "nav",
    {
      className: `fixed inset-x-0 bottom-0 z-50 bg-card border-t border-border shadow-[0_-2px_10px_rgba(0,0,0,0.05)] px-2 py-1 pb-[env(safe-area-inset-bottom)] flex items-center justify-around md:hidden h-[calc(60px+env(safe-area-inset-bottom))] transform-gpu translate-z-0 ${className}`,
      children: navItems.map((item) => {
        const Icon = item.icon;
        if (item.isTrigger) {
          return /* @__PURE__ */ jsxs(Sheet, { open: isOpen, onOpenChange: (val) => {
            setIsOpen(val);
            if (!val) resetDrawer();
          }, children: [
            /* @__PURE__ */ jsx(SheetTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(
              "button",
              {
                className: `flex flex-col items-center justify-center p-2 relative group transition-all ${item.active ? "text-primary" : "text-muted-foreground hover:text-primary"}`,
                children: [
                  /* @__PURE__ */ jsx("div", { className: "relative", children: /* @__PURE__ */ jsx(
                    Icon,
                    {
                      className: `h-5 w-5 ${item.active ? "stroke-[2.5px]" : "stroke-[2px]"}`
                    }
                  ) }),
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: `text-[10px] mt-1 font-bold tracking-tight ${item.active ? "opacity-100" : "opacity-80 group-hover:opacity-100"}`,
                      children: item.label
                    }
                  )
                ]
              }
            ) }),
            /* @__PURE__ */ jsxs(SheetContent, { side: "left", className: "w-[300px] p-0 flex flex-col [&>button]:hidden", children: [
              /* @__PURE__ */ jsx(SheetHeader, { className: "p-4 border-b bg-primary text-white space-y-0", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxs(SheetTitle, { className: "text-white font-black italic flex items-center gap-2", children: [
                  currentPath.length > 0 && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", className: "h-8 w-8 hover:bg-white/10 text-white p-0 mr-1", onClick: handleBack, children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-5 w-5" }) }),
                  currentPath.length > 0 ? currentPath[currentPath.length - 1].name : "ALL CATEGORIES"
                ] }),
                /* @__PURE__ */ jsx(SheetClose, { className: "text-white/80 hover:text-white transition-colors", children: /* @__PURE__ */ jsx(X, { className: "h-6 w-6" }) })
              ] }) }),
              /* @__PURE__ */ jsx(ScrollArea, { className: "flex-1", children: /* @__PURE__ */ jsxs("div", { className: "p-2", children: [
                activeLevel.map((cat) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    onClick: () => handleCategoryClick(cat),
                    className: "flex items-center justify-between p-4 rounded-xl hover:bg-muted transition-all cursor-pointer group border-b border-border/50 last:border-0",
                    children: [
                      /* @__PURE__ */ jsx("span", { className: "font-bold text-sm text-foreground group-hover:text-primary transition-colors uppercase tracking-tight", children: cat.name }),
                      cat.children && cat.children.length > 0 && /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary transition-all" })
                    ]
                  },
                  cat.id
                )),
                currentPath.length > 0 && /* @__PURE__ */ jsx("div", { className: "p-4 mt-4", children: /* @__PURE__ */ jsxs(
                  Link,
                  {
                    href: route("shop.category", currentPath[currentPath.length - 1].slug),
                    onClick: () => setIsOpen(false),
                    className: "flex items-center justify-center gap-2 w-full py-3 bg-primary/10 text-primary font-black rounded-xl text-xs uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-sm",
                    children: [
                      "View all ",
                      currentPath[currentPath.length - 1].name
                    ]
                  }
                ) })
              ] }) }),
              /* @__PURE__ */ jsx("div", { className: "p-4 border-t bg-muted/30", children: /* @__PURE__ */ jsx(
                Link,
                {
                  href: "/",
                  onClick: () => setIsOpen(false),
                  className: "block text-center text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] hover:text-primary transition-colors",
                  children: "Back to Home"
                }
              ) })
            ] })
          ] }, item.label);
        }
        return /* @__PURE__ */ jsxs(
          Link,
          {
            href: item.href,
            className: `flex flex-col items-center justify-center p-2 relative group transition-all ${item.active ? "text-primary" : "text-muted-foreground hover:text-primary"}`,
            children: [
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(
                  Icon,
                  {
                    className: `h-5 w-5 ${item.active ? "stroke-[2.5px]" : "stroke-[2px]"}`
                  }
                ),
                item.count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -top-1.5 -right-1.5 bg-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black", children: item.count })
              ] }),
              /* @__PURE__ */ jsx(
                "span",
                {
                  className: `text-[10px] mt-1 font-bold tracking-tight ${item.active ? "opacity-100" : "opacity-80 group-hover:opacity-100"}`,
                  children: item.label
                }
              ),
              item.active && /* @__PURE__ */ jsx("span", { className: "absolute -bottom-1 w-1 h-1 bg-primary rounded-full" })
            ]
          },
          item.label
        );
      })
    }
  ) });
}
function ShopLayout({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen flex-col bg-[#F5F5F5] font-sans antialiased text-[#333] pb-[60px] md:pb-0 pt-[64px] lg:pt-[115px]", children: [
    /* @__PURE__ */ jsx(FlashHandler, {}),
    /* @__PURE__ */ jsx(ShopNavbar, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsx(ShopFooter, {}),
    /* @__PURE__ */ jsx(BottomNav, { className: "md:hidden" })
  ] });
}
export {
  ShopLayout as S,
  SeoHead as a,
  Sheet as b,
  SheetTrigger as c,
  SheetContent as d,
  SheetHeader as e,
  SheetTitle as f,
  SheetDescription as g
};
