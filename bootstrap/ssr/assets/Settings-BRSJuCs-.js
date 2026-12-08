import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { C as Card, b as CardHeader, c as CardTitle, d as CardDescription, a as CardContent } from "./card-Cu2A6tA2.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Dz0iDEW6.js";
import { Sun, Moon, Monitor } from "lucide-react";
import "react";
import "@inertiajs/react";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./useAuth-BNR2KP9l.js";
import "axios";
import "./button-2vTAXPs7.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-label";
import "@radix-ui/react-switch";
import "@radix-ui/react-tabs";
function Settings() {
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight", children: "Settings" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Manage your application preferences and system configurations." })
    ] }),
    /* @__PURE__ */ jsxs(Tabs, { defaultValue: "general", className: "space-y-4", children: [
      /* @__PURE__ */ jsxs(TabsList, { children: [
        /* @__PURE__ */ jsx(TabsTrigger, { value: "general", children: "General" }),
        /* @__PURE__ */ jsx(TabsTrigger, { value: "appearance", children: "Appearance" }),
        /* @__PURE__ */ jsx(TabsTrigger, { value: "notifications", children: "Notifications" })
      ] }),
      /* @__PURE__ */ jsx(TabsContent, { value: "general", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "General Settings" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "Configure general system behavior and regional preferences." })
        ] }),
        /* @__PURE__ */ jsxs(CardContent, { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between space-x-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-1", children: [
              /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Automatic Updates" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Automatically install new updates when available." })
            ] }),
            /* @__PURE__ */ jsx(Switch, {})
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between space-x-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-1", children: [
              /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Analytics" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Allow the application to collect anonymous usage data." })
            ] }),
            /* @__PURE__ */ jsx(Switch, { defaultChecked: true })
          ] })
        ] })
      ] }) }),
      /* @__PURE__ */ jsx(TabsContent, { value: "appearance", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Appearance" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "Customize the look and feel of the application." })
        ] }),
        /* @__PURE__ */ jsx(CardContent, { className: "space-y-6", children: /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Theme" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Select your preferred theme for the dashboard." }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 gap-4 pt-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "h-24 w-full rounded-md border-2 border-muted bg-[#ecedef] p-2 hover:border-primary cursor-pointer flex items-center justify-center", children: /* @__PURE__ */ jsx(Sun, { className: "h-6 w-6 text-muted-foreground" }) }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "Light" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "h-24 w-full rounded-md border-2 border-muted bg-slate-950 p-2 hover:border-primary cursor-pointer flex items-center justify-center", children: /* @__PURE__ */ jsx(Moon, { className: "h-6 w-6 text-white" }) }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "Dark" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "h-24 w-full rounded-md border-2 border-muted bg-slate-900 p-2 hover:border-primary cursor-pointer flex items-center justify-center", children: /* @__PURE__ */ jsx(Monitor, { className: "h-6 w-6 text-white" }) }),
              /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "System" })
            ] })
          ] })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsx(TabsContent, { value: "notifications", children: /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsxs(CardHeader, { children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Notifications" }),
          /* @__PURE__ */ jsx(CardDescription, { children: "Choose what you want to be notified about." })
        ] }),
        /* @__PURE__ */ jsxs(CardContent, { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between space-x-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-1", children: [
              /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Order Alerts" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Receive notifications for new orders and status changes." })
            ] }),
            /* @__PURE__ */ jsx(Switch, { defaultChecked: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between space-x-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-1", children: [
              /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Stock Low Alerts" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Get notified when product stock falls below the threshold." })
            ] }),
            /* @__PURE__ */ jsx(Switch, { defaultChecked: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between space-x-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col space-y-1", children: [
              /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Email Monthly Reports" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: "Receive a summary of sales performance every month." })
            ] }),
            /* @__PURE__ */ jsx(Switch, {})
          ] })
        ] })
      ] }) })
    ] })
  ] }) });
}
export {
  Settings as default
};
