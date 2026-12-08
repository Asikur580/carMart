import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { Plus, Edit } from "lucide-react";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, e as DialogTrigger, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { useForm } from "@inertiajs/react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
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
import "./FlashHandler-Dr8sWV7A.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-scroll-area";
function Categories({ categories }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  useToast();
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    description: ""
  });
  const submitCreate = (e) => {
    e.preventDefault();
    post("/accounting/expense-categories", {
      onSuccess: () => {
        setIsCreateOpen(false);
        reset();
      }
    });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Expense Categories" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Manage your accounting expense categories here." })
      ] }),
      /* @__PURE__ */ jsxs(Dialog, { open: isCreateOpen, onOpenChange: setIsCreateOpen, children: [
        /* @__PURE__ */ jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { children: [
          /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
          " Add Category"
        ] }) }),
        /* @__PURE__ */ jsxs(DialogContent, { children: [
          /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: "Add Expense Category" }) }),
          /* @__PURE__ */ jsxs("form", { onSubmit: submitCreate, className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { children: "Name" }),
              /* @__PURE__ */ jsx(Input, { value: data.name, onChange: (e) => setData("name", e.target.value) }),
              errors.name && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: errors.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { children: "Description" }),
              /* @__PURE__ */ jsx(Textarea, { value: data.description, onChange: (e) => setData("description", e.target.value) })
            ] }),
            /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", disabled: processing, children: "Save Category" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxs(Table, { children: [
      /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableHead, { children: "Name" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Description" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Expenses Count" }),
        /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsx(TableBody, { children: categories && categories.length > 0 ? categories.map((category) => /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: category.name }),
        /* @__PURE__ */ jsx(TableCell, { children: category.description || "-" }),
        /* @__PURE__ */ jsx(TableCell, { children: category.expenses_count }),
        /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", children: /* @__PURE__ */ jsx(Edit, { className: "h-4 w-4" }) }) })
      ] }, category.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 4, className: "h-24 text-center text-muted-foreground", children: "No categories found." }) }) })
    ] }) }) })
  ] }) });
}
export {
  Categories as default
};
