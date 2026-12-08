import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { router } from "@inertiajs/react";
import "lucide-react";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./button-2vTAXPs7.js";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "axios";
import "@radix-ui/react-scroll-area";
function RoleAssignment() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [authorized, setAuthorized] = useState(false);
  useEffect(() => {
    if (user && !user.permissions?.includes("role.view")) {
      router.visit("/");
    } else if (user) {
      setAuthorized(true);
    }
  }, [user, toast]);
  if (!authorized) {
    return null;
  }
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Role Assignment" }),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-1", children: "Assign roles to users" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "rounded-lg border bg-card p-8 text-center", children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Role assignment feature coming soon..." }) })
  ] }) });
}
export {
  RoleAssignment as default
};
