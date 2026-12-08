import { jsxs, jsx } from "react/jsx-runtime";
import React__default, { useState } from "react";
import { usePage, Link, router } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { ShoppingBag, ArrowLeft, ShieldCheck, Truck, CheckCircle2, MapPin, User, Mail, Phone, CreditCard } from "lucide-react";
import { t as trackEcommerceEvent } from "./FlashHandler-BtZAzn05.js";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "@radix-ui/react-dialog";
import "class-variance-authority";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
function Checkout({
  cart: initialCart,
  addresses = []
}) {
  const { cart } = usePage().props;
  const items = cart?.items || [];
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postal_code: "",
    payment_method: "cod"
  });
  const [selectedAddressId, setSelectedAddressId] = useState(
    "new"
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  React__default.useEffect(() => {
    const defaultAddress = addresses.find((a) => a.is_default);
    if (defaultAddress) {
      handleSelectAddress(defaultAddress);
    }
    if (items.length > 0) {
      trackEcommerceEvent("begin_checkout", {
        value: Number(cart?.total ?? 0) || 0,
        items: items.map((item) => ({
          item_id: item.product_id,
          item_name: item.name,
          price: Number(item.price ?? 0) || 0,
          quantity: Number(item.quantity ?? 1) || 1
        }))
      });
    }
  }, []);
  const handleSelectAddress = (address) => {
    if (address === "new") {
      setSelectedAddressId("new");
      setFormData((prev) => ({
        ...prev,
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postal_code: ""
      }));
    } else {
      setSelectedAddressId(address.id);
      const names = address.full_name.split(" ");
      const firstName = names[0] || "";
      const lastName = names.slice(1).join(" ") || "";
      setFormData((prev) => ({
        ...prev,
        first_name: firstName,
        last_name: lastName,
        email: address.email || "",
        phone: address.phone,
        address: address.address_line_1 + (address.address_line_2 ? `, ${address.address_line_2}` : ""),
        city: address.city,
        postal_code: address.postal_code || ""
      }));
    }
  };
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    router.post(route("checkout.process"), formData, {
      onSuccess: () => {
        setIsSubmitting(false);
      },
      onError: () => {
        setIsSubmitting(false);
      }
    });
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxs(ShopLayout, { children: [
      /* @__PURE__ */ jsx(SeoHead, { title: "Checkout | CarMart", robots: "noindex, nofollow" }),
      /* @__PURE__ */ jsx("div", { className: "bg-background min-h-[65vh] flex items-center justify-center p-4", children: /* @__PURE__ */ jsxs("div", { className: "bg-card border border-border rounded-2xl p-10 text-center max-w-md w-full shadow-sm", children: [
        /* @__PURE__ */ jsx(ShoppingBag, { className: "h-12 w-12 text-muted-foreground/40 mx-auto mb-4" }),
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-extrabold text-foreground mb-2", children: "Your cart is empty" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mb-6", children: "Add products to your cart before proceeding to checkout." }),
        /* @__PURE__ */ jsx(
          Button,
          {
            asChild: true,
            className: "bg-primary hover:bg-primary/90 text-white rounded-xl h-11 px-6 font-bold text-xs uppercase tracking-wider",
            children: /* @__PURE__ */ jsx(Link, { href: "/", children: "Back to Shop" })
          }
        )
      ] }) })
    ] });
  }
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Checkout | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "bg-background py-8 md:py-12 min-h-[75vh]", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4 space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx(
            Link,
            {
              href: route("cart.index"),
              className: "h-10 w-10 rounded-xl bg-card border border-border hover:border-primary flex items-center justify-center text-foreground transition-colors",
              children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-4 w-4" })
            }
          ),
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-extrabold text-foreground tracking-tight", children: "Safe Checkout" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-muted-foreground", children: [
          /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4 text-emerald-600" }),
          "256-Bit SSL Encrypted"
        ] })
      ] }),
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 space-y-6", children: [
              /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6 pb-4 border-b border-border", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center", children: /* @__PURE__ */ jsx(Truck, { className: "h-5 w-5 text-primary" }) }),
                  /* @__PURE__ */ jsx("h2", { className: "text-lg font-extrabold text-foreground tracking-tight", children: "Shipping Information" })
                ] }),
                addresses.length > 0 && /* @__PURE__ */ jsxs("div", { className: "mb-6", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 block", children: "Select Saved Address" }),
                  /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                    addresses.map((address) => /* @__PURE__ */ jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleSelectAddress(
                          address
                        ),
                        className: `p-4 rounded-xl border-2 text-left transition-all relative ${selectedAddressId === address.id ? "border-primary bg-primary/5" : "border-border bg-background/50 hover:border-foreground/30"}`,
                        children: [
                          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                            /* @__PURE__ */ jsx(
                              "span",
                              {
                                className: `text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${selectedAddressId === address.id ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`,
                                children: address.type
                              }
                            ),
                            selectedAddressId === address.id && /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-primary" })
                          ] }),
                          /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground", children: address.full_name }),
                          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: address.address_line_1 }),
                          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-semibold mt-0.5", children: address.phone })
                        ]
                      },
                      address.id
                    )),
                    /* @__PURE__ */ jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleSelectAddress("new"),
                        className: `p-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all ${selectedAddressId === "new" ? "border-primary bg-primary/5 text-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`,
                        children: [
                          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center", children: /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }) }),
                          /* @__PURE__ */ jsx("span", { className: "text-xs font-bold uppercase tracking-wider", children: "New Address" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "h-px bg-border my-6" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "First Name" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(User, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          name: "first_name",
                          value: formData.first_name,
                          onChange: handleInputChange,
                          placeholder: "John",
                          className: "pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Last Name" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        name: "last_name",
                        value: formData.last_name,
                        onChange: handleInputChange,
                        placeholder: "Doe",
                        className: "h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 md:col-span-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Email Address" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(Mail, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          type: "email",
                          name: "email",
                          value: formData.email,
                          onChange: handleInputChange,
                          placeholder: "john@example.com",
                          className: "pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 md:col-span-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Phone Number" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(Phone, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          name: "phone",
                          value: formData.phone,
                          onChange: handleInputChange,
                          placeholder: "01XXXXXXXXX",
                          className: "pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5 md:col-span-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Detailed Address" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(MapPin, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          name: "address",
                          value: formData.address,
                          onChange: handleInputChange,
                          placeholder: "House #, Road #, Area...",
                          className: "pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "City" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        name: "city",
                        value: formData.city,
                        onChange: handleInputChange,
                        placeholder: "Dhaka",
                        className: "h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Postal Code" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        name: "postal_code",
                        value: formData.postal_code,
                        onChange: handleInputChange,
                        placeholder: "1200",
                        className: "h-11 bg-background border-border rounded-xl focus-visible:ring-primary",
                        required: true
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-6 pb-4 border-b border-border", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center", children: /* @__PURE__ */ jsx(CreditCard, { className: "h-5 w-5 text-primary" }) }),
                  /* @__PURE__ */ jsx("h2", { className: "text-lg font-extrabold text-foreground tracking-tight", children: "Payment Method" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setFormData((prev) => ({
                        ...prev,
                        payment_method: "cod"
                      })),
                      className: `p-5 rounded-xl border-2 transition-all text-left flex items-start gap-3 ${formData.payment_method === "cod" ? "border-primary bg-primary/5" : "border-border bg-background/50 hover:border-foreground/30"}`,
                      children: [
                        /* @__PURE__ */ jsx(
                          "div",
                          {
                            className: `w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${formData.payment_method === "cod" ? "border-primary bg-primary" : "border-border"}`,
                            children: formData.payment_method === "cod" && /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-white" })
                          }
                        ),
                        /* @__PURE__ */ jsxs("div", { children: [
                          /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground", children: "Cash on Delivery" }),
                          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "Pay when you receive your package at your doorstep." })
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => setFormData((prev) => ({
                        ...prev,
                        payment_method: "online"
                      })),
                      className: `p-5 rounded-xl border-2 transition-all text-left flex items-start gap-3 ${formData.payment_method === "online" ? "border-primary bg-primary/5" : "border-border bg-background/50 hover:border-foreground/30"}`,
                      children: [
                        /* @__PURE__ */ jsx(
                          "div",
                          {
                            className: `w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${formData.payment_method === "online" ? "border-primary bg-primary" : "border-border"}`,
                            children: formData.payment_method === "online" && /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-white" })
                          }
                        ),
                        /* @__PURE__ */ jsxs("div", { children: [
                          /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground", children: "Online Payment" }),
                          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1 leading-relaxed", children: "SSLCommerz Secured: bKash, Rocket, Nagad, Visa, Mastercard." })
                        ] })
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border lg:sticky lg:top-24", children: [
              /* @__PURE__ */ jsxs("h2", { className: "text-lg font-extrabold text-foreground tracking-tight mb-6 pb-4 border-b border-border flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(ShoppingBag, { className: "h-5 w-5 text-primary" }),
                "Review Order"
              ] }),
              /* @__PURE__ */ jsx("div", { className: "space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar", children: items.map((item) => /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "flex gap-3.5 items-center",
                  children: [
                    /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-background rounded-xl overflow-hidden shrink-0 border border-border/70 p-1.5", children: /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: item.image ? item.image : `https://placehold.co/200x200/f4f5f7/111315?text=${encodeURIComponent(item.name)}`,
                        alt: item.name,
                        className: "w-full h-full object-contain"
                      }
                    ) }),
                    /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsx("p", { className: "font-bold text-sm text-foreground leading-tight truncate", children: item.name }),
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mt-1 text-xs", children: [
                        /* @__PURE__ */ jsxs("span", { className: "font-semibold text-muted-foreground", children: [
                          item.quantity,
                          "x"
                        ] }),
                        /* @__PURE__ */ jsxs("span", { className: "font-bold text-primary", children: [
                          "৳",
                          parseFloat(
                            item.price
                          ).toLocaleString()
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxs("p", { className: "font-bold text-sm text-foreground shrink-0", children: [
                      "৳",
                      (item.price * item.quantity).toLocaleString()
                    ] })
                  ]
                },
                item.id
              )) }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-3 pt-4 border-t border-border mb-6 text-sm", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
                  /* @__PURE__ */ jsxs("span", { className: "font-bold text-foreground", children: [
                    "৳",
                    cart.total.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
                  /* @__PURE__ */ jsx("span", { children: "Delivery Fee" }),
                  /* @__PURE__ */ jsx("span", { className: "font-bold text-emerald-600", children: "FREE" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "border-t border-dashed border-border pt-3 flex justify-between items-baseline", children: [
                  /* @__PURE__ */ jsx("span", { className: "font-bold text-base text-foreground", children: "Total Payable" }),
                  /* @__PURE__ */ jsxs("span", { className: "text-2xl font-black text-primary", children: [
                    "৳",
                    cart.total.toLocaleString()
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "submit",
                  disabled: isSubmitting,
                  className: "w-full h-12 bg-primary hover:bg-[#111315] text-white rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-sm",
                  children: isSubmitting ? /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx("div", { className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" }),
                    /* @__PURE__ */ jsx("span", { children: "Processing..." })
                  ] }) : /* @__PURE__ */ jsxs("span", { className: "flex items-center justify-center gap-2", children: [
                    "Confirm Order",
                    /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-col items-center gap-3 text-center pt-5 border-t border-border", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs font-semibold text-emerald-600", children: [
                  /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4" }),
                  "Guaranteed Safe Transaction"
                ] }),
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "https://securepay.sslcommerz.com/gw/asset/img/footer/footer-logo-full.png",
                    alt: "SSLCommerz",
                    className: "h-7 object-contain opacity-60 grayscale hover:grayscale-0 transition-all"
                  }
                )
              ] })
            ] }) })
          ]
        }
      )
    ] }) })
  ] });
}
export {
  Checkout as default
};
