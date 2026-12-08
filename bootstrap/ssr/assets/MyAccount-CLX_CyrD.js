import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useForm, Link, router } from "@inertiajs/react";
import { S as ShopLayout, a as SeoHead } from "./ShopLayout-61H_YGx-.js";
import { ChevronRight, User, Lock, MapPin, Package, Heart, LogOut, ShieldCheck, Edit3, ArrowRight, Trash2, Phone, AlertCircle, Download } from "lucide-react";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { A as Avatar, a as AvatarFallback } from "./FlashHandler-BtZAzn05.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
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
import "@radix-ui/react-label";
import "@radix-ui/react-separator";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
const MENU_ITEMS = [
  { id: "profile", label: "Profile Information", icon: User },
  { id: "password", label: "Change Password", icon: Lock },
  { id: "address", label: "Address Book", icon: MapPin },
  { id: "orders", label: "My Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart, href: "/wishlist" }
];
function MyAccount(props) {
  const { auth, orders = [], addresses = [], has_password } = props;
  const [activeSection, setActiveSection] = useState("orders");
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const user = auth.user;
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "shipped":
      case "processing":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "cancelled":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-muted text-foreground border-border";
    }
  };
  const getInitials = (name) => name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  const profileForm = useForm({
    name: user.name || "",
    email: user.email || "",
    phone: user.phone || ""
  });
  const passwordForm = useForm({
    current_password: "",
    password: "",
    password_confirmation: ""
  });
  const addressForm = useForm({
    type: "shipping",
    full_name: user.name || "",
    phone: user.phone || "",
    email: user.email || "",
    address_line_1: "",
    address_line_2: "",
    city: "",
    area: "",
    postal_code: "",
    is_default: false
  });
  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (editingAddress) {
      addressForm.patch(
        route("account.addresses.update", editingAddress.id),
        {
          onSuccess: () => {
            setIsAddressModalOpen(false);
            setEditingAddress(null);
            addressForm.reset();
          }
        }
      );
    } else {
      addressForm.post(route("account.addresses.store"), {
        onSuccess: () => {
          setIsAddressModalOpen(false);
          addressForm.reset();
        }
      });
    }
  };
  const handleDeleteAddress = (id) => {
    if (confirm("Are you sure you want to delete this address?")) {
      router.delete(route("account.addresses.delete", id), {
        onSuccess: () => {
        }
      });
    }
  };
  const openEditModal = (address) => {
    setEditingAddress(address);
    addressForm.setData({
      type: address.type,
      full_name: address.full_name,
      phone: address.phone,
      email: address.email || "",
      address_line_1: address.address_line_1,
      address_line_2: address.address_line_2 || "",
      city: address.city,
      area: address.area || "",
      postal_code: address.postal_code || "",
      is_default: address.is_default
    });
    setIsAddressModalOpen(true);
  };
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    profileForm.patch(route("account.profile.update"), {
      onSuccess: () => {
      },
      onError: () => {
      }
    });
  };
  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    passwordForm.put(route("account.password.update"), {
      onSuccess: () => {
        passwordForm.reset();
      },
      onError: () => {
      }
    });
  };
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [cancellingOrderId, setCancellingOrderId] = useState(
    null
  );
  const [cancelReason, setCancelReason] = useState("");
  const handleLogout = () => {
    router.post(route("logout"));
  };
  const handleCancelOrder = (orderId) => {
    setCancellingOrderId(orderId);
    setCancelModalOpen(true);
  };
  const submitCancellation = () => {
    if (!cancelReason.trim()) return;
    router.post(
      route("account.orders.cancel", cancellingOrderId),
      {
        reason: cancelReason
      },
      {
        onSuccess: () => {
          setCancelModalOpen(false);
          setCancelReason("");
        },
        onError: () => {
        }
      }
    );
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "My Account | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background py-8 px-3 sm:px-4 md:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto mb-5 flex items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2 text-xs md:text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx(Link, { href: "/", className: "hover:text-primary transition-colors", children: "Home" }),
          /* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: "My Account" })
        ] }),
        /* @__PURE__ */ jsx("h1", { className: "sr-only", children: "My Account" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:hidden max-w-7xl mx-auto mb-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4 mb-3", children: [
          /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-xl bg-[#111315] flex items-center justify-center text-white text-base font-extrabold shrink-0", children: getInitials(user.name) }),
          /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsx("h2", { className: "font-bold text-base text-foreground truncate", children: user.name }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground truncate", children: user.email || user.phone })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex overflow-x-auto gap-2 pb-1 scrollbar-hide", children: [
          MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            if (item.href) {
              return /* @__PURE__ */ jsxs(
                Link,
                {
                  href: item.href,
                  className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs whitespace-nowrap border bg-card text-muted-foreground border-border hover:text-primary hover:border-primary transition-colors shrink-0",
                  children: [
                    /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" }),
                    item.label
                  ]
                },
                item.id
              );
            }
            return /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setActiveSection(item.id),
                className: `flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs whitespace-nowrap border transition-colors shrink-0 ${isActive ? "bg-primary text-white border-primary" : "bg-card text-muted-foreground border-border hover:text-primary hover:border-primary"}`,
                children: [
                  /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" }),
                  item.label
                ]
              },
              item.id
            );
          }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: handleLogout,
              className: "flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs whitespace-nowrap border border-border bg-card text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors shrink-0",
              children: [
                /* @__PURE__ */ jsx(LogOut, { className: "h-3.5 w-3.5" }),
                "Logout"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[290px,1fr] gap-6", children: [
        /* @__PURE__ */ jsxs("aside", { className: "hidden lg:block space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-6 shadow-sm border border-border text-center", children: [
            /* @__PURE__ */ jsx(Avatar, { className: "h-18 w-18 mx-auto mb-3.5 border-2 border-primary/20", children: /* @__PURE__ */ jsx(AvatarFallback, { className: "bg-[#111315] text-white text-xl font-extrabold", children: getInitials(user.name) }) }),
            /* @__PURE__ */ jsx("h2", { className: "font-bold text-base text-foreground", children: user.name }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1", children: user.email || user.phone }),
            /* @__PURE__ */ jsxs("div", { className: "mt-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200", children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-3.5 w-3.5 text-emerald-600" }),
              /* @__PURE__ */ jsx("span", { className: "text-[11px] font-bold text-emerald-700", children: "Verified Account" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "bg-card rounded-2xl shadow-sm border border-border overflow-hidden", children: [
            MENU_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              if (item.href) {
                return /* @__PURE__ */ jsxs(
                  Link,
                  {
                    href: item.href,
                    className: `flex items-center gap-3 px-4 py-3.5 group transition-colors ${idx !== 0 ? "border-t border-border" : ""} hover:bg-primary/5`,
                    children: [
                      /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-background border border-border flex items-center justify-center group-hover:border-primary/40 transition-colors", children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" }) }),
                      /* @__PURE__ */ jsx("span", { className: "font-semibold text-sm text-foreground group-hover:text-primary transition-colors", children: item.label }),
                      /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4 text-muted-foreground ml-auto group-hover:text-primary transition-colors" })
                    ]
                  },
                  item.id
                );
              }
              return /* @__PURE__ */ jsxs(
                "button",
                {
                  onClick: () => setActiveSection(item.id),
                  className: `w-full flex items-center gap-3 px-4 py-3.5 group transition-colors ${idx !== 0 ? "border-t border-border" : ""} ${isActive ? "bg-primary/5" : "hover:bg-background"}`,
                  children: [
                    /* @__PURE__ */ jsx(
                      "div",
                      {
                        className: `w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isActive ? "bg-primary text-white" : "bg-background border border-border text-muted-foreground group-hover:text-primary"}`,
                        children: /* @__PURE__ */ jsx(Icon, { className: "h-4 w-4" })
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: `font-semibold text-sm transition-colors ${isActive ? "text-primary font-bold" : "text-foreground group-hover:text-primary"}`,
                        children: item.label
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      ChevronRight,
                      {
                        className: `h-4 w-4 ml-auto transition-colors ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"}`
                      }
                    )
                  ]
                },
                item.id
              );
            }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: handleLogout,
                className: "w-full flex items-center gap-3 px-4 py-3.5 border-t border-border group hover:bg-red-50 transition-colors",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-background border border-border flex items-center justify-center", children: /* @__PURE__ */ jsx(LogOut, { className: "h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" }) }),
                  /* @__PURE__ */ jsx("span", { className: "font-semibold text-sm text-foreground group-hover:text-primary transition-colors", children: "Logout" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("main", { children: [
          activeSection === "profile" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-6 pb-4 border-b border-border", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h2", { className: "text-xl font-extrabold text-foreground", children: "Profile Information" }),
                /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground mt-0.5", children: "Update your personal account details" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsx(Edit3, { className: "h-4 w-4 text-primary" }) })
            ] }),
            /* @__PURE__ */ jsxs(
              "form",
              {
                onSubmit: handleProfileUpdate,
                className: "space-y-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
                    /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Full Name" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          value: profileForm.data.name,
                          onChange: (e) => profileForm.setData(
                            "name",
                            e.target.value
                          ),
                          className: "h-11 rounded-xl border-border bg-background font-medium focus-visible:ring-primary",
                          placeholder: "Your name"
                        }
                      ),
                      profileForm.errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-primary", children: profileForm.errors.name })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Email Address" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          type: "email",
                          value: profileForm.data.email,
                          onChange: (e) => profileForm.setData(
                            "email",
                            e.target.value
                          ),
                          className: "h-11 rounded-xl border-border bg-background font-medium focus-visible:ring-primary",
                          placeholder: "you@email.com"
                        }
                      ),
                      profileForm.errors.email && /* @__PURE__ */ jsx("p", { className: "text-xs text-primary", children: profileForm.errors.email })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                      /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Phone Number" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          value: profileForm.data.phone,
                          onChange: (e) => profileForm.setData(
                            "phone",
                            e.target.value
                          ),
                          className: "h-11 rounded-xl border-border bg-background font-medium focus-visible:ring-primary",
                          placeholder: "01XXXXXXXXX"
                        }
                      ),
                      profileForm.errors.phone && /* @__PURE__ */ jsx("p", { className: "text-xs text-primary", children: profileForm.errors.phone })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx(Separator, {}),
                  /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxs(
                    Button,
                    {
                      type: "submit",
                      disabled: profileForm.processing,
                      className: "h-11 px-7 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider gap-2 transition-colors",
                      children: [
                        "Save Changes",
                        /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
                      ]
                    }
                  ) })
                ]
              }
            )
          ] }),
          activeSection === "password" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "mb-6 pb-4 border-b border-border", children: [
              /* @__PURE__ */ jsx("h2", { className: "text-xl font-extrabold text-foreground", children: has_password ? "Change Password" : "Set Password" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground mt-0.5", children: has_password ? "Update your password to keep your account secure" : "Create a password for your account to login without OTP" })
            ] }),
            /* @__PURE__ */ jsxs(
              "form",
              {
                onSubmit: handlePasswordUpdate,
                className: "space-y-5 max-w-md",
                children: [
                  has_password && /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(
                      Label,
                      {
                        htmlFor: "current_password",
                        className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
                        children: "Current Password"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        id: "current_password",
                        type: "password",
                        className: "h-11 border-border bg-background rounded-xl focus-visible:ring-primary",
                        value: passwordForm.data.current_password,
                        onChange: (e) => passwordForm.setData(
                          "current_password",
                          e.target.value
                        )
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(
                      Label,
                      {
                        htmlFor: "password",
                        className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
                        children: "New Password"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        id: "password",
                        type: "password",
                        className: "h-11 border-border bg-background rounded-xl focus-visible:ring-primary",
                        value: passwordForm.data.password,
                        onChange: (e) => passwordForm.setData(
                          "password",
                          e.target.value
                        )
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(
                      Label,
                      {
                        htmlFor: "password_confirmation",
                        className: "text-xs font-bold uppercase tracking-wider text-muted-foreground",
                        children: "Confirm New Password"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        id: "password_confirmation",
                        type: "password",
                        className: "h-11 border-border bg-background rounded-xl focus-visible:ring-primary",
                        value: passwordForm.data.password_confirmation,
                        onChange: (e) => passwordForm.setData(
                          "password_confirmation",
                          e.target.value
                        )
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      disabled: passwordForm.processing,
                      className: "w-full h-11 bg-[#111315] hover:bg-primary text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors",
                      children: has_password ? "Update Password" : "Set Password"
                    }
                  )
                ]
              }
            )
          ] }),
          activeSection === "address" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-border", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h2", { className: "text-xl font-extrabold text-foreground", children: "Address Book" }),
                /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground mt-0.5", children: "Manage your saved delivery addresses" })
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  onClick: () => {
                    setEditingAddress(null);
                    addressForm.reset();
                    setIsAddressModalOpen(true);
                  },
                  className: "h-10 px-5 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider transition-colors",
                  children: "+ Add New Address"
                }
              )
            ] }),
            addresses.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-16", children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-background border border-border rounded-2xl flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx(MapPin, { className: "h-7 w-7 text-muted-foreground" }) }),
              /* @__PURE__ */ jsx("h3", { className: "font-bold text-foreground text-base", children: "No addresses saved" }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Save your addresses for faster checkout." })
            ] }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: addresses.map((address) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: `p-5 rounded-2xl border-2 transition-all ${address.is_default ? "border-primary bg-primary/5" : "border-border bg-background/50 hover:border-foreground/30"}`,
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                    /* @__PURE__ */ jsxs(
                      "span",
                      {
                        className: `px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${address.is_default ? "bg-primary text-white" : "bg-muted text-muted-foreground"}`,
                        children: [
                          address.type,
                          " ",
                          address.is_default && "(Default)"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5", children: [
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => openEditModal(
                            address
                          ),
                          className: "p-2 bg-card border border-border rounded-lg hover:text-primary transition-colors",
                          children: /* @__PURE__ */ jsx(Edit3, { className: "h-3.5 w-3.5" })
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => handleDeleteAddress(
                            address.id
                          ),
                          className: "p-2 bg-card border border-border rounded-lg hover:text-primary transition-colors",
                          children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx("h4", { className: "font-bold text-foreground text-sm mb-1.5", children: address.full_name }),
                  /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground leading-relaxed mb-3", children: [
                    address.address_line_1,
                    /* @__PURE__ */ jsx("br", {}),
                    address.address_line_2 && /* @__PURE__ */ jsxs(Fragment, { children: [
                      address.address_line_2,
                      /* @__PURE__ */ jsx("br", {})
                    ] }),
                    address.city,
                    ",",
                    " ",
                    address.area && /* @__PURE__ */ jsxs(Fragment, { children: [
                      address.area,
                      ", "
                    ] }),
                    address.postal_code
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs font-semibold text-foreground", children: [
                    /* @__PURE__ */ jsx(Phone, { className: "h-3.5 w-3.5 text-primary" }),
                    address.phone
                  ] })
                ]
              },
              address.id
            )) })
          ] }),
          activeSection === "orders" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-6 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-6 pb-4 border-b border-border", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h2", { className: "text-xl font-extrabold text-foreground", children: "My Orders" }),
                /* @__PURE__ */ jsx("p", { className: "text-xs md:text-sm text-muted-foreground mt-0.5", children: "Track and manage your recent orders" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsx(Package, { className: "h-4 w-4 text-primary" }) })
            ] }),
            orders.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-16", children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-background border border-border rounded-2xl flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx(Package, { className: "h-7 w-7 text-muted-foreground" }) }),
              /* @__PURE__ */ jsx("h3", { className: "font-bold text-foreground text-base", children: "No orders yet" }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Your order history will appear here." }),
              /* @__PURE__ */ jsx(Link, { href: "/", children: /* @__PURE__ */ jsxs(Button, { className: "mt-6 h-11 px-7 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider gap-2", children: [
                "Start Shopping",
                /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
              ] }) })
            ] }) : /* @__PURE__ */ jsx("div", { className: "space-y-4", children: orders.map((order) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "group border border-border rounded-2xl p-4 md:p-5 bg-background/40 hover:border-primary/40 hover:bg-card transition-all",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4", children: [
                    /* @__PURE__ */ jsxs(
                      Link,
                      {
                        href: route(
                          "account.orders.show",
                          order.id
                        ),
                        className: "flex items-center gap-3.5 hover:opacity-85 transition-opacity",
                        children: [
                          /* @__PURE__ */ jsxs("div", { className: "w-11 h-11 rounded-xl bg-[#111315] text-white flex items-center justify-center font-bold text-xs group-hover:bg-primary transition-colors", children: [
                            "#",
                            order.order_number.slice(
                              -4
                            )
                          ] }),
                          /* @__PURE__ */ jsxs("div", { children: [
                            /* @__PURE__ */ jsxs("h4", { className: "font-bold text-foreground text-sm", children: [
                              "Order",
                              " ",
                              order.order_number
                            ] }),
                            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: new Date(
                              order.created_at
                            ).toLocaleDateString(
                              "en-US",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric"
                              }
                            ) })
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsx(
                        "span",
                        {
                          className: `px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${getStatusColor(order.status)}`,
                          children: order.status
                        }
                      ),
                      /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                        /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-wider", children: "Total" }),
                        /* @__PURE__ */ jsxs("p", { className: "text-base font-extrabold text-foreground", children: [
                          "৳",
                          Number(
                            order.total_amount
                          ).toLocaleString()
                        ] })
                      ] })
                    ] })
                  ] }),
                  order.status.toLowerCase() === "cancelled" && order.cancel_reason && /* @__PURE__ */ jsxs("div", { className: "mb-4 px-4 py-2.5 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2.5", children: [
                    /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4 text-red-500 shrink-0" }),
                    /* @__PURE__ */ jsxs("p", { className: "text-xs text-red-700 leading-tight", children: [
                      /* @__PURE__ */ jsxs("span", { className: "font-bold mr-1", children: [
                        "Cancelled",
                        order.canceller ? ` by ${order.canceller.name}` : "",
                        ":"
                      ] }),
                      order.cancel_reason
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs(
                    Link,
                    {
                      href: route(
                        "account.orders.show",
                        order.id
                      ),
                      className: "bg-card rounded-xl border border-border p-3.5 flex flex-wrap gap-3.5 items-center hover:border-primary/40 transition-colors w-full",
                      children: [
                        /* @__PURE__ */ jsxs("div", { className: "flex -space-x-2.5 overflow-hidden", children: [
                          order.items.slice(0, 3).map(
                            (item, i) => /* @__PURE__ */ jsx(
                              "div",
                              {
                                className: "inline-block h-10 w-10 rounded-lg ring-2 ring-card bg-background overflow-hidden border border-border",
                                children: /* @__PURE__ */ jsx(
                                  "img",
                                  {
                                    src: item.product?.primary_image?.image_path || item.image ? (item.product?.primary_image?.image_path || item.image).startsWith(
                                      "http"
                                    ) || (item.product?.primary_image?.image_path || item.image).startsWith(
                                      "/storage/"
                                    ) ? item.product?.primary_image?.image_path || item.image : `/storage/${item.product?.primary_image?.image_path || item.image}` : `https://placehold.co/100x100/f4f5f7/111315?text=${encodeURIComponent(item.product_name[0] || "P")}`,
                                    alt: item.product_name,
                                    className: "h-full w-full object-contain p-1"
                                  }
                                )
                              },
                              i
                            )
                          ),
                          order.items.length > 3 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center h-10 w-10 rounded-lg ring-2 ring-card bg-primary text-white text-[10px] font-bold", children: [
                            "+",
                            order.items.length - 3
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxs("p", { className: "text-xs font-medium text-muted-foreground", children: [
                          order.items.map(
                            (it) => it.product_name
                          ).join(", ").slice(0, 60),
                          order.items.map(
                            (it) => it.product_name
                          ).join(", ").length > 60 ? "..." : ""
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-3 mt-3 pt-1", children: [
                    order.status.toLowerCase() === "pending" && /* @__PURE__ */ jsx(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: () => handleCancelOrder(
                          order.id
                        ),
                        className: "h-8 rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold text-[11px] uppercase tracking-wider",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Button,
                      {
                        asChild: true,
                        variant: "ghost",
                        className: "text-xs font-bold text-primary hover:text-foreground hover:bg-transparent group/btn p-0 h-auto",
                        children: /* @__PURE__ */ jsxs(
                          Link,
                          {
                            href: route(
                              "account.orders.show",
                              order.id
                            ),
                            className: "flex items-center gap-1",
                            children: [
                              "View Details",
                              /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" })
                            ]
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxs(
                      Button,
                      {
                        variant: "ghost",
                        onClick: (e) => {
                          e.stopPropagation();
                          window.location.href = route(
                            "account.orders.invoice",
                            order.id
                          );
                        },
                        className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors font-bold text-[11px] uppercase tracking-wider h-auto ml-auto",
                        children: [
                          /* @__PURE__ */ jsx(Download, { className: "h-3.5 w-3.5" }),
                          /* @__PURE__ */ jsx("span", { children: "Invoice" })
                        ]
                      }
                    )
                  ] })
                ]
              },
              order.id
            )) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      Dialog,
      {
        open: isAddressModalOpen,
        onOpenChange: setIsAddressModalOpen,
        children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[500px] rounded-2xl p-0 overflow-hidden border border-border shadow-2xl", children: [
          /* @__PURE__ */ jsx(DialogHeader, { className: "p-6 bg-[#111315] text-white", children: /* @__PURE__ */ jsxs(DialogTitle, { className: "text-xl font-extrabold text-white", children: [
            editingAddress ? "Edit" : "Add",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Address" })
          ] }) }),
          /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: handleAddressSubmit,
              className: "p-6 space-y-4 bg-card",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Address Type" }),
                    /* @__PURE__ */ jsxs(
                      "select",
                      {
                        className: "w-full h-11 px-3 rounded-xl border border-border focus:border-primary outline-none font-medium text-sm bg-background",
                        value: addressForm.data.type,
                        onChange: (e) => addressForm.setData(
                          "type",
                          e.target.value
                        ),
                        children: [
                          /* @__PURE__ */ jsx("option", { value: "home", children: "Home" }),
                          /* @__PURE__ */ jsx("option", { value: "office", children: "Office" }),
                          /* @__PURE__ */ jsx("option", { value: "shipping", children: "Shipping" })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Full Name" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-11 rounded-xl bg-background",
                        value: addressForm.data.full_name,
                        onChange: (e) => addressForm.setData(
                          "full_name",
                          e.target.value
                        ),
                        required: true
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Phone" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-11 rounded-xl bg-background",
                        value: addressForm.data.phone,
                        onChange: (e) => addressForm.setData(
                          "phone",
                          e.target.value
                        ),
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Email (Optional)" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-11 rounded-xl bg-background",
                        type: "email",
                        value: addressForm.data.email,
                        onChange: (e) => addressForm.setData(
                          "email",
                          e.target.value
                        )
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Address Line 1" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      className: "h-11 rounded-xl bg-background",
                      value: addressForm.data.address_line_1,
                      onChange: (e) => addressForm.setData(
                        "address_line_1",
                        e.target.value
                      ),
                      required: true
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "City" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-11 rounded-xl bg-background",
                        value: addressForm.data.city,
                        onChange: (e) => addressForm.setData(
                          "city",
                          e.target.value
                        ),
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-xs font-bold uppercase tracking-wider text-muted-foreground", children: "Postal Code" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-11 rounded-xl bg-background",
                        value: addressForm.data.postal_code,
                        onChange: (e) => addressForm.setData(
                          "postal_code",
                          e.target.value
                        )
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      id: "is_default",
                      className: "w-4 h-4 rounded border-border accent-primary",
                      checked: addressForm.data.is_default,
                      onChange: (e) => addressForm.setData(
                        "is_default",
                        e.target.checked
                      )
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Label,
                    {
                      htmlFor: "is_default",
                      className: "text-xs font-semibold text-muted-foreground cursor-pointer",
                      children: "Set as default address"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs(DialogFooter, { className: "pt-4 border-t border-border flex-row gap-2", children: [
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      type: "button",
                      variant: "ghost",
                      onClick: () => setIsAddressModalOpen(false),
                      className: "flex-1 h-11 rounded-xl font-bold uppercase tracking-wider text-xs",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    Button,
                    {
                      disabled: addressForm.processing,
                      className: "flex-1 h-11 bg-[#111315] hover:bg-primary text-white rounded-xl font-bold uppercase tracking-wider text-xs transition-colors",
                      children: [
                        editingAddress ? "Update" : "Save",
                        " Address"
                      ]
                    }
                  )
                ] })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsx(Dialog, { open: cancelModalOpen, onOpenChange: setCancelModalOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px] rounded-2xl", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { className: "text-xl font-extrabold", children: [
        "Cancel ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Order" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "py-3", children: [
        /* @__PURE__ */ jsx(
          Label,
          {
            htmlFor: "reason",
            className: "text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 block",
            children: "Reason for Cancellation"
          }
        ),
        /* @__PURE__ */ jsx(
          Textarea,
          {
            id: "reason",
            placeholder: "Please tell us why you want to cancel...",
            value: cancelReason,
            onChange: (e) => setCancelReason(e.target.value),
            className: "h-28 rounded-xl border-border focus:border-primary text-sm"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { className: "gap-2 sm:gap-2", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => setCancelModalOpen(false),
            className: "font-bold text-xs uppercase tracking-wider rounded-xl h-11",
            children: "Keep Order"
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: submitCancellation,
            className: "bg-primary hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl h-11 px-6",
            children: "Confirm Cancel"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  MyAccount as default
};
