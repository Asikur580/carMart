import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import React__default, { useState } from "react";
import { usePage, Link, router } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { ShoppingBag, ArrowLeft, Truck, CheckCircle2, MapPin, User, Mail, Phone, CreditCard, ShieldCheck } from "lucide-react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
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
import "@radix-ui/react-slot";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
function Checkout({
  cart: initialCart,
  addresses = []
}) {
  useToast();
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
      onError: (errors) => {
        setIsSubmitting(false);
      }
    });
  };
  if (items.length === 0) {
    return /* @__PURE__ */ jsxs(ShopLayout, { children: [
      /* @__PURE__ */ jsx(SeoHead, { title: "Checkout | CarMart", robots: "noindex, nofollow" }),
      /* @__PURE__ */ jsxs("div", { className: "min-h-[60vh] flex flex-col items-center justify-center p-4", children: [
        /* @__PURE__ */ jsx(ShoppingBag, { className: "h-16 w-16 text-gray-200 mb-4" }),
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-black italic uppercase", children: "Your cart is empty" }),
        /* @__PURE__ */ jsx(Button, { asChild: true, className: "mt-6 bg-primary", children: /* @__PURE__ */ jsx(Link, { href: "/", children: "Back to Shop" }) })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "Checkout | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsx("div", { className: "bg-muted/50 py-12", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 mb-10", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: route("cart.index"),
            className: "p-2 hover:bg-card rounded-full transition-all text-muted-foreground hover:text-primary",
            children: /* @__PURE__ */ jsx(ArrowLeft, { className: "h-6 w-6" })
          }
        ),
        /* @__PURE__ */ jsxs("h1", { className: "text-4xl font-black italic uppercase", children: [
          "Safe",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Checkout" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "grid grid-cols-1 lg:grid-cols-12 gap-12",
          children: [
            /* @__PURE__ */ jsxs("div", { className: "lg:col-span-7 space-y-8", children: [
              /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-border", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-2xl bg-accent flex items-center justify-center shadow-inner", children: /* @__PURE__ */ jsx(Truck, { className: "h-5 w-5 text-primary" }) }),
                  /* @__PURE__ */ jsx("h2", { className: "text-xl font-black italic uppercase tracking-tight", children: "Shipping Information" })
                ] }),
                addresses.length > 0 && /* @__PURE__ */ jsxs("div", { className: "mb-10", children: [
                  /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4 block", children: "Select Saved Address" }),
                  /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    addresses.map((address) => /* @__PURE__ */ jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleSelectAddress(
                          address
                        ),
                        className: `p-5 rounded-3xl border-2 text-left transition-all relative overflow-hidden group ${selectedAddressId === address.id ? "border-primary bg-accent/50" : "border-border hover:border-border"}`,
                        children: [
                          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                            /* @__PURE__ */ jsx(
                              "span",
                              {
                                className: `text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full ${selectedAddressId === address.id ? "bg-primary text-white" : "bg-muted/80 text-muted-foreground"}`,
                                children: address.type
                              }
                            ),
                            selectedAddressId === address.id && /* @__PURE__ */ jsx(CheckCircle2, { className: "h-4 w-4 text-primary" })
                          ] }),
                          /* @__PURE__ */ jsx("p", { className: "font-black text-sm text-foreground group-hover:text-primary transition-colors", children: address.full_name }),
                          /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground font-medium mt-1 truncate", children: address.address_line_1 }),
                          /* @__PURE__ */ jsx("p", { className: "text-[10px] text-muted-foreground font-bold mt-1 uppercase tracking-tighter", children: address.phone })
                        ]
                      },
                      address.id
                    )),
                    /* @__PURE__ */ jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => handleSelectAddress("new"),
                        className: `p-5 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all group ${selectedAddressId === "new" ? "border-primary bg-accent/50 text-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`,
                        children: [
                          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all", children: /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }) }),
                          /* @__PURE__ */ jsx("span", { className: "text-[10px] font-black uppercase tracking-widest", children: "New Address" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx("div", { className: "h-[1px] bg-muted/80 my-8 w-full" })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "First Name" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(User, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          name: "first_name",
                          value: formData.first_name,
                          onChange: handleInputChange,
                          placeholder: "John",
                          className: "pl-11 h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "Last Name" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        name: "last_name",
                        value: formData.last_name,
                        onChange: handleInputChange,
                        placeholder: "Doe",
                        className: "h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "Email Address" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(Mail, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          type: "email",
                          name: "email",
                          value: formData.email,
                          onChange: handleInputChange,
                          placeholder: "john@example.com",
                          className: "pl-11 h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "Phone Number" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(Phone, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          name: "phone",
                          value: formData.phone,
                          onChange: handleInputChange,
                          placeholder: "01XXXXXXXXX",
                          className: "pl-11 h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2 md:col-span-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "Detailed Address" }),
                    /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsx(MapPin, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          name: "address",
                          value: formData.address,
                          onChange: handleInputChange,
                          placeholder: "House #, Road #, Area...",
                          className: "pl-11 h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                          required: true
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "City" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        name: "city",
                        value: formData.city,
                        onChange: handleInputChange,
                        placeholder: "Dhaka",
                        className: "h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx("label", { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1", children: "Postal Code" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        name: "postal_code",
                        value: formData.postal_code,
                        onChange: handleInputChange,
                        placeholder: "1200",
                        className: "h-12 bg-muted/50 border-border rounded-xl focus:ring-[#FF4E00]/20 focus:border-primary",
                        required: true
                      }
                    )
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-border", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-8", children: [
                  /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-2xl bg-accent flex items-center justify-center shadow-inner", children: /* @__PURE__ */ jsx(CreditCard, { className: "h-5 w-5 text-primary" }) }),
                  /* @__PURE__ */ jsx("h2", { className: "text-xl font-black italic uppercase tracking-tight", children: "Payment Method" })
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
                      className: `p-6 rounded-3xl border-2 transition-all text-left flex items-start gap-4 ${formData.payment_method === "cod" ? "border-primary bg-accent/50" : "border-border hover:border-border"}`,
                      children: [
                        /* @__PURE__ */ jsx(
                          "div",
                          {
                            className: `w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${formData.payment_method === "cod" ? "border-primary bg-primary" : "border-border"}`,
                            children: formData.payment_method === "cod" && /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-card" })
                          }
                        ),
                        /* @__PURE__ */ jsxs("div", { children: [
                          /* @__PURE__ */ jsx("p", { className: "font-black italic uppercase text-sm", children: "Cash on Delivery" }),
                          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-medium mt-1 leading-relaxed", children: "Pay when you receive your package at your doorstep." })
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
                      className: `p-6 rounded-3xl border-2 transition-all text-left flex items-start gap-4 ${formData.payment_method === "online" ? "border-primary bg-accent/50" : "border-border hover:border-border"}`,
                      children: [
                        /* @__PURE__ */ jsx(
                          "div",
                          {
                            className: `w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 transition-all ${formData.payment_method === "online" ? "border-primary bg-primary" : "border-border"}`,
                            children: formData.payment_method === "online" && /* @__PURE__ */ jsx("div", { className: "w-2 h-2 rounded-full bg-card" })
                          }
                        ),
                        /* @__PURE__ */ jsxs("div", { children: [
                          /* @__PURE__ */ jsx("p", { className: "font-black italic uppercase text-sm", children: "Online Payment" }),
                          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-medium mt-1 leading-relaxed", children: "SSLCommerz Secured: bKash, Rocket, Nagad, Visa, Mastercard." })
                        ] })
                      ]
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "lg:col-span-5", children: /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-border lg:sticky lg:top-32", children: [
              /* @__PURE__ */ jsxs("h3", { className: "text-xl font-black italic uppercase italic mb-8 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(ShoppingBag, { className: "h-5 w-5 text-primary" }),
                "Review",
                " ",
                /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Order" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "space-y-6 mb-8 max-h-[300px] overflow-y-auto pr-4 custom-scrollbar", children: items.map((item) => /* @__PURE__ */ jsxs(
                "div",
                {
                  className: "flex gap-4 items-center group",
                  children: [
                    /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-muted rounded-2xl overflow-hidden shrink-0 border border-gray-50", children: /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: item.image ? item.image.startsWith(
                          "http"
                        ) ? item.image : `${item.image}` : `https://placehold.co/200x200?text=${item.name}`,
                        alt: item.name,
                        className: "w-full h-full object-contain p-2"
                      }
                    ) }),
                    /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsx("p", { className: "font-black text-sm text-foreground leading-tight truncate", children: item.name }),
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                        /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest", children: [
                          item.quantity,
                          "x"
                        ] }),
                        /* @__PURE__ */ jsxs("span", { className: "text-[10px] font-black text-primary", children: [
                          "৳",
                          parseFloat(
                            item.price
                          ).toLocaleString()
                        ] })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxs("p", { className: "font-black text-sm text-foreground", children: [
                      "৳",
                      (item.price * item.quantity).toLocaleString()
                    ] })
                  ]
                },
                item.id
              )) }),
              /* @__PURE__ */ jsxs("div", { className: "space-y-4 pt-6 border-t border-border mb-8", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground font-bold uppercase text-[10px] tracking-[0.2em]", children: [
                  /* @__PURE__ */ jsx("span", { children: "Subtotal" }),
                  /* @__PURE__ */ jsxs("span", { className: "text-foreground", children: [
                    "৳",
                    cart.total.toLocaleString()
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-muted-foreground font-bold uppercase text-[10px] tracking-[0.2em]", children: [
                  /* @__PURE__ */ jsx("span", { children: "Delivery Fee" }),
                  /* @__PURE__ */ jsx("span", { className: "text-green-600", children: "FREE" })
                ] }),
                /* @__PURE__ */ jsx("div", { className: "h-[1px] bg-dashed border-t border-dashed border-border my-2" }),
                /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
                  /* @__PURE__ */ jsx("span", { className: "text-lg font-black italic uppercase", children: "Total Payable" }),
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
                  className: "w-full bg-primary hover:bg-[#111315] text-white py-8 rounded-[1.5rem] text-lg font-black tracking-tight transition-all shadow-xl shadow-primary/20 group overflow-hidden relative",
                  children: isSubmitting ? /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsx("div", { className: "w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin" }),
                    /* @__PURE__ */ jsx("span", { children: "PROCESSING..." })
                  ] }) : /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsxs("span", { className: "relative z-10 flex items-center justify-center gap-2", children: [
                    "CONFIRM ORDER",
                    " ",
                    /* @__PURE__ */ jsx(CheckCircle2, { className: "h-5 w-5" })
                  ] }) })
                }
              ),
              /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-col items-center gap-4 text-center", children: [
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[10px] font-black text-green-600 uppercase tracking-widest", children: [
                  /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4" }),
                  "Guaranteed Safe Transaction"
                ] }),
                /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: "https://securepay.sslcommerz.com/gw/asset/img/footer/footer-logo-full.png",
                    alt: "SSLCommerz",
                    className: "h-8 object-contain opacity-50 grayscale hover:grayscale-0 transition-all"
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
