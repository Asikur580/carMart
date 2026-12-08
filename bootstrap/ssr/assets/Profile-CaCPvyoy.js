import { jsx, jsxs } from "react/jsx-runtime";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, d as CardDescription, a as CardContent } from "./card-Cu2A6tA2.js";
import { A as Avatar, h as AvatarImage, a as AvatarFallback } from "./FlashHandler-BtZAzn05.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { Camera, User, Mail, Shield } from "lucide-react";
import "@inertiajs/react";
import "axios";
import "react";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-label";
function Profile() {
  const { user } = useAuth();
  const getInitials = (name) => {
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };
  if (!user) {
    return null;
  }
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "My Profile" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Manage your account settings and preferences." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid gap-6 md:grid-cols-2", children: [
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Profile Information" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "Update your profile photo and personal details." })
        ] }),
        /* @__PURE__ */ jsxs(CardContent, { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-4 sm:flex-row", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxs(Avatar, { className: "h-24 w-24", children: [
                /* @__PURE__ */ jsx(AvatarImage, { src: "/placeholder-avatar.jpg" }),
                /* @__PURE__ */ jsx(AvatarFallback, { className: "text-xl bg-primary text-primary-foreground", children: getInitials(user.name) })
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  size: "icon",
                  variant: "outline",
                  className: "absolute -bottom-2 -right-2 h-8 w-8 rounded-full",
                  children: /* @__PURE__ */ jsx(Camera, { className: "h-4 w-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1 text-center sm:text-left", children: [
              /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold", children: user.name }),
              /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: user.email }),
              /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "mt-2", children: user.roles?.map((r) => r.name).join(", ") || user.role })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "grid gap-2", children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Full Name" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(User, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    id: "name",
                    defaultValue: user.name,
                    className: "pl-9"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid gap-2", children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "email", children: "Email" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(Mail, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    id: "email",
                    defaultValue: user.email,
                    className: "pl-9",
                    readOnly: true
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid gap-2", children: [
              /* @__PURE__ */ jsx(Label, { htmlFor: "role", children: "Role" }),
              /* @__PURE__ */ jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsx(Shield, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsx(
                  Input,
                  {
                    id: "role",
                    defaultValue: user.roles?.map((r) => r.name).join(", ") || user.role,
                    className: "pl-9 bg-muted",
                    readOnly: true
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { children: "Save Changes" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Security" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "Manage your password and security preferences." })
        ] }),
        /* @__PURE__ */ jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "grid gap-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "current-password", children: "Current Password" }),
            /* @__PURE__ */ jsx(Input, { id: "current-password", type: "password" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "new-password", children: "New Password" }),
            /* @__PURE__ */ jsx(Input, { id: "new-password", type: "password" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid gap-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "confirm-password", children: "Confirm New Password" }),
            /* @__PURE__ */ jsx(Input, { id: "confirm-password", type: "password" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { variant: "outline", children: "Update Password" }) })
        ] })
      ] })
    ] })
  ] }) });
}
export {
  Profile as default
};
