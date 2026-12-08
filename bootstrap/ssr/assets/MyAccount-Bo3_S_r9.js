import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useForm, Link, router } from "@inertiajs/react";
import { S as SeoHead } from "./SeoHead-B22vpE2p.js";
import { Home, ChevronRight, ShieldCheck, User, Lock, MapPin, Package, Heart, LogOut, Edit3, ArrowRight, Trash2, Phone, AlertCircle, Download } from "lucide-react";
import { S as ShopLayout } from "./ShopLayout-DJPs5wk3.js";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Separator } from "./separator-CmvoSpP_.js";
import { A as Avatar, a as AvatarFallback } from "./FlashHandler-BtZAzn05.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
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
import "@radix-ui/react-label";
import "@radix-ui/react-separator";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-scroll-area";
import "axios";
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
  useAuth();
  useToast();
  const user = auth.user;
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "shipped":
      case "processing":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "pending":
        return "bg-orange-100 text-orange-700 border-orange-200";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-muted/80 text-card-foreground border-border";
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
    if (!cancelReason.trim()) {
      return;
    }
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
        onError: (errors) => {
        }
      }
    );
  };
  return /* @__PURE__ */ jsxs(ShopLayout, { children: [
    /* @__PURE__ */ jsx(SeoHead, { title: "My Account | CarMart", robots: "noindex, nofollow" }),
    /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-muted py-6 px-3 sm:px-4 md:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto mb-4 flex items-center gap-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            href: "/",
            className: "hover:text-primary transition-colors",
            children: /* @__PURE__ */ jsx(Home, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ jsx(ChevronRight, { className: "h-3 w-3" }),
        /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: "My Account" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:hidden max-w-7xl mx-auto mb-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-2xl p-4 shadow-sm border border-border flex items-center gap-4 mb-3", children: [
          /* @__PURE__ */ jsx("div", { className: "h-14 w-14 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-xl font-black shrink-0", children: getInitials(user.name) }),
          /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsx("h2", { className: "font-black text-base text-foreground truncate", children: user.name }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground truncate", children: user.email || user.phone }),
            /* @__PURE__ */ jsxs("div", { className: "mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-50 border border-green-100", children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-3 w-3 text-green-500" }),
              /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold text-green-600", children: "Verified" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex overflow-x-auto gap-2 pb-1 scrollbar-hide -mx-1 px-1", children: [
          MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            if (item.href) {
              return /* @__PURE__ */ jsxs(
                Link,
                {
                  href: item.href,
                  className: `flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs whitespace-nowrap border transition-all shrink-0 ${isActive ? "bg-primary text-white border-primary" : "bg-card text-muted-foreground border-border hover:text-primary hover:border-primary"}`,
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
                className: `flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs whitespace-nowrap border transition-all shrink-0 ${isActive ? "bg-primary text-white border-primary" : "bg-card text-muted-foreground border-border hover:text-primary hover:border-primary"}`,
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
              className: "flex items-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs whitespace-nowrap border border-border bg-card text-muted-foreground hover:text-red-500 hover:border-red-200 transition-all shrink-0",
              children: [
                /* @__PURE__ */ jsx(LogOut, { className: "h-3.5 w-3.5" }),
                "Logout"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[300px,1fr] gap-6", children: [
        /* @__PURE__ */ jsxs("aside", { className: "hidden lg:block space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-3xl p-6 shadow-sm border border-border text-center", children: [
            /* @__PURE__ */ jsx(Avatar, { className: "h-20 w-20 mx-auto mb-4 border-4 border-primary/20", children: /* @__PURE__ */ jsx(AvatarFallback, { className: "bg-gradient-to-br from-primary to-secondary text-primary-foreground text-2xl font-black", children: getInitials(user.name) }) }),
            /* @__PURE__ */ jsx("h2", { className: "font-black text-lg text-foreground", children: user.name }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: user.email || user.phone }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 border border-green-100", children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-3.5 w-3.5 text-green-500" }),
              /* @__PURE__ */ jsx("span", { className: "text-xs font-bold text-green-600", children: "Verified Account" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("nav", { className: "bg-card rounded-3xl shadow-sm border border-border overflow-hidden", children: [
            MENU_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              if (item.href) {
                return /* @__PURE__ */ jsxs(
                  Link,
                  {
                    href: item.href,
                    className: `flex items-center gap-3 px-5 py-4 group transition-all ${idx !== 0 ? "border-t border-gray-50" : ""} hover:bg-orange-50`,
                    children: [
                      /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-muted/80 group-hover:bg-card flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsx(Icon, { className: "h-4.5 w-4.5 text-muted-foreground group-hover:text-primary transition-colors" }) }),
                      /* @__PURE__ */ jsx("span", { className: "font-bold text-sm text-card-foreground group-hover:text-primary transition-colors", children: item.label }),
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
                  className: `w-full flex items-center gap-3 px-5 py-4 group transition-all ${idx !== 0 ? "border-t border-gray-50" : ""} ${isActive ? "bg-orange-50" : "hover:bg-orange-50"}`,
                  children: [
                    /* @__PURE__ */ jsx(
                      "div",
                      {
                        className: `w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${isActive ? "bg-primary" : "bg-muted/80 group-hover:bg-card"}`,
                        children: /* @__PURE__ */ jsx(
                          Icon,
                          {
                            className: `h-[18px] w-[18px] transition-colors ${isActive ? "text-white" : "text-muted-foreground group-hover:text-primary"}`
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      "span",
                      {
                        className: `font-bold text-sm transition-colors ${isActive ? "text-primary" : "text-card-foreground group-hover:text-primary"}`,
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
                className: "w-full flex items-center gap-3 px-5 py-4 border-t border-gray-50 group hover:bg-red-50 transition-all",
                children: [
                  /* @__PURE__ */ jsx("div", { className: "w-9 h-9 rounded-xl bg-muted/80 group-hover:bg-card flex items-center justify-center transition-colors", children: /* @__PURE__ */ jsx(LogOut, { className: "h-[18px] w-[18px] text-muted-foreground group-hover:text-red-500 transition-colors" }) }),
                  /* @__PURE__ */ jsx("span", { className: "font-bold text-sm text-card-foreground group-hover:text-red-500 transition-colors", children: "Logout" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("main", { children: [
          activeSection === "profile" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-3xl shadow-sm border border-border p-4 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "text-xl font-black text-foreground uppercase italic", children: "Profile Information" }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Update your personal details" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(Edit3, { className: "h-5 w-5 text-primary" }) })
            ] }),
            /* @__PURE__ */ jsxs(
              "form",
              {
                onSubmit: handleProfileUpdate,
                className: "space-y-6",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
                    /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsx(Label, { className: "text-xs font-black uppercase tracking-widest text-muted-foreground", children: "Full Name" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          value: profileForm.data.name,
                          onChange: (e) => profileForm.setData(
                            "name",
                            e.target.value
                          ),
                          className: "h-12 rounded-xl border-border focus:border-primary focus:ring-[#FF4E00]/20 font-semibold",
                          placeholder: "Your name"
                        }
                      ),
                      profileForm.errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: profileForm.errors.name })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsx(Label, { className: "text-xs font-black uppercase tracking-widest text-muted-foreground", children: "Email Address" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          type: "email",
                          value: profileForm.data.email,
                          onChange: (e) => profileForm.setData(
                            "email",
                            e.target.value
                          ),
                          className: "h-12 rounded-xl border-border focus:border-primary focus:ring-[#FF4E00]/20 font-semibold",
                          placeholder: "you@email.com"
                        }
                      ),
                      profileForm.errors.email && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: profileForm.errors.email })
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsx(Label, { className: "text-xs font-black uppercase tracking-widest text-muted-foreground", children: "Phone Number" }),
                      /* @__PURE__ */ jsx(
                        Input,
                        {
                          value: profileForm.data.phone,
                          onChange: (e) => profileForm.setData(
                            "phone",
                            e.target.value
                          ),
                          className: "h-12 rounded-xl border-border focus:border-primary focus:ring-[#FF4E00]/20 font-semibold",
                          placeholder: "01XXXXXXXXX"
                        }
                      ),
                      profileForm.errors.phone && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: profileForm.errors.phone })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx(Separator, {}),
                  /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxs(
                    Button,
                    {
                      type: "submit",
                      disabled: profileForm.processing,
                      className: "h-12 px-8 bg-primary hover:bg-black text-white rounded-xl font-black gap-2 transition-all",
                      children: [
                        "Save Changes",
                        " ",
                        /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
                      ]
                    }
                  ) })
                ]
              }
            )
          ] }),
          activeSection === "password" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-3xl shadow-sm border border-border p-4 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "mb-8", children: [
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-black text-foreground uppercase italic", children: has_password ? "Change Password" : "Set Password" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: has_password ? "Update your password to keep your account secure" : "Create a password for your account to login without OTP" })
            ] }),
            /* @__PURE__ */ jsxs(
              "form",
              {
                onSubmit: handlePasswordUpdate,
                className: "space-y-6 max-w-md",
                children: [
                  has_password && /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(
                      Label,
                      {
                        htmlFor: "current_password",
                        className: "text-xs font-black uppercase tracking-widest text-muted-foreground",
                        children: "Current Password"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        id: "current_password",
                        type: "password",
                        className: "h-12 border-border rounded-xl focus:ring-[#FF4E00] focus:border-primary",
                        value: passwordForm.data.current_password,
                        onChange: (e) => passwordForm.setData(
                          "current_password",
                          e.target.value
                        )
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(
                      Label,
                      {
                        htmlFor: "password",
                        className: "text-xs font-black uppercase tracking-widest text-muted-foreground",
                        children: "New Password"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        id: "password",
                        type: "password",
                        className: "h-12 border-border rounded-xl focus:ring-[#FF4E00] focus:border-primary",
                        value: passwordForm.data.password,
                        onChange: (e) => passwordForm.setData(
                          "password",
                          e.target.value
                        )
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(
                      Label,
                      {
                        htmlFor: "password_confirmation",
                        className: "text-xs font-black uppercase tracking-widest text-muted-foreground",
                        children: "Confirm New Password"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        id: "password_confirmation",
                        type: "password",
                        className: "h-12 border-border rounded-xl focus:ring-[#FF4E00] focus:border-primary",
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
                      className: "w-full h-12 bg-black hover:bg-primary text-white rounded-xl font-black transition-all",
                      children: has_password ? "Update Password" : "Set Password"
                    }
                  )
                ]
              }
            )
          ] }),
          activeSection === "address" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-3xl shadow-sm border border-border p-4 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 md:mb-8", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "text-xl font-black text-foreground uppercase italic", children: "Address Book" }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage your delivery addresses" })
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  onClick: () => {
                    setEditingAddress(null);
                    addressForm.reset();
                    setIsAddressModalOpen(true);
                  },
                  className: "h-10 px-5 bg-primary hover:bg-black text-white rounded-xl font-black gap-2 transition-all text-sm",
                  children: "+ Add New Address"
                }
              )
            ] }),
            addresses.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-16", children: [
              /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-muted/80 rounded-3xl flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx(MapPin, { className: "h-9 w-9 text-muted-foreground" }) }),
              /* @__PURE__ */ jsx("h4", { className: "font-black text-foreground text-lg", children: "No addresses saved" }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Save your addresses for a faster checkout." })
            ] }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: addresses.map((address) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: `p-6 rounded-[2rem] border-2 transition-all ${address.is_default ? "border-primary bg-orange-50/30" : "border-gray-50 hover:border-border bg-muted/30"}`,
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                    /* @__PURE__ */ jsxs(
                      "span",
                      {
                        className: `px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${address.is_default ? "bg-primary text-white" : "bg-muted/80 text-muted-foreground"}`,
                        children: [
                          address.type,
                          " ",
                          address.is_default && "(Default)"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => openEditModal(
                            address
                          ),
                          className: "p-2 bg-card rounded-lg hover:text-primary transition-colors shadow-sm",
                          children: /* @__PURE__ */ jsx(Edit3, { className: "h-4 w-4" })
                        }
                      ),
                      /* @__PURE__ */ jsx(
                        "button",
                        {
                          onClick: () => handleDeleteAddress(
                            address.id
                          ),
                          className: "p-2 bg-card rounded-lg hover:text-red-500 transition-colors shadow-sm",
                          children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsx("h4", { className: "font-black text-foreground text-sm italic uppercase mb-2", children: address.full_name }),
                  /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground font-medium leading-relaxed mb-3 italic", children: [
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
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-[11px] font-bold text-muted-foreground italic", children: [
                    /* @__PURE__ */ jsx(Phone, { className: "h-3 w-3 text-primary" }),
                    " ",
                    address.phone
                  ] })
                ]
              },
              address.id
            )) })
          ] }),
          activeSection === "orders" && /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-3xl shadow-sm border border-border p-4 md:p-8", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-8", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("h3", { className: "text-xl font-black text-foreground uppercase italic", children: "My Orders" }),
                /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Track and manage your orders" })
              ] }),
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center", children: /* @__PURE__ */ jsx(Package, { className: "h-5 w-5 text-primary" }) })
            ] }),
            orders.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "text-center py-16", children: [
              /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-muted/80 rounded-3xl flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsx(Package, { className: "h-9 w-9 text-muted-foreground" }) }),
              /* @__PURE__ */ jsx("h4", { className: "font-black text-foreground text-lg", children: "No orders yet" }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Your order history will appear here." }),
              /* @__PURE__ */ jsx(Link, { href: "/", children: /* @__PURE__ */ jsxs(Button, { className: "mt-6 h-12 px-8 bg-primary hover:bg-black text-white rounded-xl font-black gap-2 transition-all", children: [
                "Start Shopping",
                " ",
                /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
              ] }) })
            ] }) : /* @__PURE__ */ jsx("div", { className: "space-y-4", children: orders.map((order) => /* @__PURE__ */ jsxs(
              "div",
              {
                className: "group border border-border rounded-2xl sm:rounded-[2rem] p-4 md:p-6 hover:border-primary/30 hover:shadow-xl hover:shadow-orange-50/50 transition-all duration-300",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4", children: [
                    /* @__PURE__ */ jsxs(
                      Link,
                      {
                        href: route(
                          "account.orders.show",
                          order.id
                        ),
                        className: "flex items-center gap-4 hover:opacity-80 transition-opacity",
                        children: [
                          /* @__PURE__ */ jsxs("div", { className: "w-12 h-12 rounded-2xl bg-muted flex items-center justify-center font-black text-primary group-hover:bg-primary group-hover:text-white transition-colors italic", children: [
                            "#",
                            order.order_number.slice(
                              -4
                            )
                          ] }),
                          /* @__PURE__ */ jsxs("div", { children: [
                            /* @__PURE__ */ jsxs("h4", { className: "font-black text-foreground text-sm uppercase tracking-tight", children: [
                              "Order",
                              " ",
                              order.order_number
                            ] }),
                            /* @__PURE__ */ jsx("p", { className: "text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1", children: new Date(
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
                          className: `px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusColor(order.status)}`,
                          children: order.status
                        }
                      ),
                      /* @__PURE__ */ jsxs("div", { className: "text-right", children: [
                        /* @__PURE__ */ jsx("p", { className: "text-[10px] font-black text-muted-foreground uppercase tracking-widest", children: "Total" }),
                        /* @__PURE__ */ jsxs("p", { className: "text-lg font-black text-foreground", children: [
                          "৳",
                          Number(
                            order.total_amount
                          ).toLocaleString()
                        ] })
                      ] })
                    ] })
                  ] }),
                  order.status.toLowerCase() === "cancelled" && order.cancel_reason && /* @__PURE__ */ jsxs("div", { className: "mb-4 px-4 py-3 bg-red-50/50 border border-red-100/50 rounded-2xl flex items-center gap-3", children: [
                    /* @__PURE__ */ jsx(AlertCircle, { className: "h-4 w-4 text-red-500 shrink-0" }),
                    /* @__PURE__ */ jsxs("p", { className: "text-[11px] font-medium text-red-700 leading-tight", children: [
                      /* @__PURE__ */ jsxs("span", { className: "font-black uppercase italic mr-1 text-[10px]", children: [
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
                      className: "bg-muted/50 rounded-2xl p-4 flex flex-wrap gap-4 items-center hover:bg-muted transition-all active:scale-[0.99] w-full",
                      children: [
                        /* @__PURE__ */ jsxs("div", { className: "flex -space-x-3 overflow-hidden", children: [
                          order.items.slice(0, 3).map(
                            (item, i) => /* @__PURE__ */ jsx(
                              "div",
                              {
                                className: "inline-block h-10 w-10 rounded-xl ring-2 ring-white bg-card overflow-hidden border border-border shadow-sm",
                                children: /* @__PURE__ */ jsx(
                                  "img",
                                  {
                                    src: item.product?.primary_image?.image_path || item.image ? (item.product?.primary_image?.image_path || item.image).startsWith("http") || (item.product?.primary_image?.image_path || item.image).startsWith("/storage/") ? item.product?.primary_image?.image_path || item.image : `/storage/${item.product?.primary_image?.image_path || item.image}` : `https://placehold.co/100x100?text=${item.product_name[0]}`,
                                    alt: item.product_name,
                                    className: "h-full w-full object-contain p-1"
                                  }
                                )
                              },
                              i
                            )
                          ),
                          order.items.length > 3 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center h-10 w-10 rounded-xl ring-2 ring-white bg-primary text-white text-[10px] font-black", children: [
                            "+",
                            order.items.length - 3
                          ] })
                        ] }),
                        /* @__PURE__ */ jsxs("p", { className: "text-xs font-bold text-muted-foreground", children: [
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
                  /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2 mt-2", children: [
                    order.status.toLowerCase() === "pending" && /* @__PURE__ */ jsx(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: () => handleCancelOrder(
                          order.id
                        ),
                        className: "h-8 rounded-lg border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold text-[10px] uppercase tracking-wider transition-all",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsx(
                      Button,
                      {
                        asChild: true,
                        variant: "ghost",
                        className: "text-xs font-black text-primary hover:text-black hover:bg-transparent group/btn p-0 h-auto",
                        children: /* @__PURE__ */ jsxs(
                          Link,
                          {
                            href: route(
                              "account.orders.show",
                              order.id
                            ),
                            className: "flex items-center gap-1",
                            children: [
                              "VIEW DETAILS",
                              " ",
                              /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5 ml-1 transition-transform group-hover/btn:translate-x-1" })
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
                        className: "flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50 text-primary hover:bg-primary hover:text-white transition-all font-black text-[10px] uppercase tracking-wider h-auto",
                        children: [
                          /* @__PURE__ */ jsx(Download, { className: "h-3.5 w-3.5" }),
                          /* @__PURE__ */ jsx("span", { className: "hidden xs:inline", children: "Download " }),
                          "Invoice"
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
        children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[500px] rounded-[2.5rem] p-0 overflow-hidden border-none shadow-2xl", children: [
          /* @__PURE__ */ jsx(DialogHeader, { className: "p-8 bg-muted/50", children: /* @__PURE__ */ jsxs(DialogTitle, { className: "text-2xl font-black italic uppercase italic", children: [
            editingAddress ? "Edit" : "Add",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Address" })
          ] }) }),
          /* @__PURE__ */ jsxs(
            "form",
            {
              onSubmit: handleAddressSubmit,
              className: "p-8 space-y-5",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "Address Type" }),
                    /* @__PURE__ */ jsxs(
                      "select",
                      {
                        className: "w-full h-12 px-4 rounded-xl border border-border focus:ring-2 focus:ring-[#FF4E00]/20 focus:border-primary outline-none font-bold text-sm bg-card",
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
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "Full Name" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-12 rounded-xl",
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
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "Phone" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-12 rounded-xl",
                        value: addressForm.data.phone,
                        onChange: (e) => addressForm.setData(
                          "phone",
                          e.target.value
                        ),
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "Email (Optional)" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-12 rounded-xl",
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
                /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "Address Line 1" }),
                  /* @__PURE__ */ jsx(
                    Input,
                    {
                      className: "h-12 rounded-xl",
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
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "City" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-12 rounded-xl",
                        value: addressForm.data.city,
                        onChange: (e) => addressForm.setData(
                          "city",
                          e.target.value
                        ),
                        required: true
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
                    /* @__PURE__ */ jsx(Label, { className: "text-[10px] font-black uppercase tracking-widest text-muted-foreground", children: "Postal Code" }),
                    /* @__PURE__ */ jsx(
                      Input,
                      {
                        className: "h-12 rounded-xl",
                        value: addressForm.data.postal_code,
                        onChange: (e) => addressForm.setData(
                          "postal_code",
                          e.target.value
                        )
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pt-2", children: [
                  /* @__PURE__ */ jsx(
                    "input",
                    {
                      type: "checkbox",
                      id: "is_default",
                      className: "w-4 h-4 rounded border-border text-primary focus:ring-[#FF4E00]",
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
                      className: "text-xs font-bold text-muted-foreground cursor-pointer",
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
                      className: "flex-1 h-12 rounded-xl font-black uppercase tracking-widest text-xs",
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxs(
                    Button,
                    {
                      disabled: addressForm.processing,
                      className: "flex-1 h-12 bg-black hover:bg-primary text-white rounded-xl font-black uppercase tracking-widest text-xs transition-all",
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
    /* @__PURE__ */ jsx(Dialog, { open: cancelModalOpen, onOpenChange: setCancelModalOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsxs(DialogTitle, { className: "text-xl font-black italic uppercase", children: [
        "Cancel ",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Order" })
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "py-4", children: [
        /* @__PURE__ */ jsx(
          Label,
          {
            htmlFor: "reason",
            className: "text-xs font-black uppercase tracking-widest text-muted-foreground mb-2 block",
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
            className: "h-32 rounded-2xl border-border focus:border-primary focus:ring-[#FF4E00]/10 transition-all font-medium text-sm"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { className: "gap-2 sm:gap-0", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            onClick: () => setCancelModalOpen(false),
            className: "font-bold text-xs uppercase tracking-widest rounded-xl h-12",
            children: "Wait, Keep it"
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: submitCancellation,
            className: "bg-black hover:bg-red-600 text-white font-black text-xs uppercase tracking-widest rounded-xl h-12 transition-all px-8",
            children: "Cancel Order"
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  MyAccount as default
};
