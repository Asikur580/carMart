import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { I as Input, B as Button } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { ArrowRightLeft, Plus, Search, Trash2 } from "lucide-react";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "./use-toast-CULJV9c_.js";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-label";
import "@radix-ui/react-switch";
import "@radix-ui/react-select";
function Redirects({ redirects, filters }) {
  const [search, setSearch] = useState(filters?.search || "");
  const [sourcePath, setSourcePath] = useState("");
  const [targetPath, setTargetPath] = useState("");
  const [statusCode, setStatusCode] = useState("301");
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const handleCreate = (e) => {
    e.preventDefault();
    setProcessing(true);
    setErrors({});
    router.post(
      "/admin/redirects",
      {
        source_path: sourcePath,
        target_path: statusCode === "410" ? null : targetPath,
        status_code: Number(statusCode),
        is_active: true
      },
      {
        preserveScroll: true,
        onSuccess: () => {
          setSourcePath("");
          setTargetPath("");
          setStatusCode("301");
          setProcessing(false);
        },
        onError: (errs) => {
          setErrors(errs);
          setProcessing(false);
        }
      }
    );
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("h1", { className: "text-2xl font-bold flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(ArrowRightLeft, { className: "h-6 w-6 text-primary" }),
        "SEO Redirect Manager (301 / 302 / 410)"
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Manage slug change 301 redirects and 410 Gone responses for discontinued pages." })
    ] }),
    /* @__PURE__ */ jsxs(
      "form",
      {
        onSubmit: handleCreate,
        className: "bg-card border rounded-lg p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-4 space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { children: "Source Path *" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: sourcePath,
                onChange: (e) => setSourcePath(e.target.value),
                placeholder: "/product/old-slug",
                required: true
              }
            ),
            errors.source_path && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.source_path })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-2 space-y-1", children: [
            /* @__PURE__ */ jsx(Label, { children: "Status" }),
            /* @__PURE__ */ jsxs(Select, { value: statusCode, onValueChange: setStatusCode, children: [
              /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsx(SelectItem, { value: "301", children: "301 Permanent" }),
                /* @__PURE__ */ jsx(SelectItem, { value: "302", children: "302 Temporary" }),
                /* @__PURE__ */ jsx(SelectItem, { value: "410", children: "410 Gone" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "md:col-span-4 space-y-1", children: [
            /* @__PURE__ */ jsxs(Label, { children: [
              "Target Path ",
              statusCode === "410" ? "(Disabled for 410)" : "*"
            ] }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: targetPath,
                onChange: (e) => setTargetPath(e.target.value),
                placeholder: "/product/new-slug",
                disabled: statusCode === "410",
                required: statusCode !== "410"
              }
            ),
            errors.target_path && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.target_path })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "md:col-span-2", children: /* @__PURE__ */ jsxs(Button, { type: "submit", disabled: processing, className: "w-full", children: [
            /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4 mr-1" }),
            " Add Rule"
          ] }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex gap-2 max-w-sm", children: [
      /* @__PURE__ */ jsx(
        Input,
        {
          value: search,
          onChange: (e) => setSearch(e.target.value),
          placeholder: "Search source or target path..."
        }
      ),
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "outline",
          onClick: () => router.get("/admin/redirects", { search }, { preserveState: true }),
          children: /* @__PURE__ */ jsx(Search, { className: "h-4 w-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-card border rounded-lg overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm text-left", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-muted/50 border-b", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Source Path" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Target Path" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Code" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Hits" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Active" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: redirects.data.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: 6, className: "p-6 text-center text-muted-foreground", children: "No redirects recorded yet." }) }) : redirects.data.map((item) => /* @__PURE__ */ jsxs("tr", { className: "border-b last:border-0", children: [
        /* @__PURE__ */ jsx("td", { className: "p-3 font-mono text-xs", children: item.source_path }),
        /* @__PURE__ */ jsx("td", { className: "p-3 font-mono text-xs", children: item.target_path || "— (410 Gone)" }),
        /* @__PURE__ */ jsx("td", { className: "p-3 font-bold", children: item.status_code }),
        /* @__PURE__ */ jsx("td", { className: "p-3", children: item.hits }),
        /* @__PURE__ */ jsx("td", { className: "p-3", children: /* @__PURE__ */ jsx(
          Switch,
          {
            checked: item.is_active,
            onCheckedChange: () => router.patch(
              `/admin/redirects/${item.id}/toggle`,
              {},
              { preserveScroll: true }
            )
          }
        ) }),
        /* @__PURE__ */ jsx("td", { className: "p-3 text-right", children: /* @__PURE__ */ jsx(
          Button,
          {
            variant: "destructive",
            size: "sm",
            onClick: () => router.delete(`/admin/redirects/${item.id}`, {
              preserveScroll: true
            }),
            children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
          }
        ) })
      ] }, item.id)) })
    ] }) })
  ] }) });
}
export {
  Redirects as default
};
