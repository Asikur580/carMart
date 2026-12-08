import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { Plus, Edit } from "lucide-react";
import { C as Card, a as CardContent } from "./card-Cu2A6tA2.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, e as DialogTrigger, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-select";
import "@radix-ui/react-scroll-area";
function ExpensesIndex({ expenses, categories }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  useToast();
  const { data, setData, post, processing, errors, reset } = useForm({
    expense_category_id: "",
    amount: "",
    date: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
    reference_no: "",
    note: ""
  });
  const submitCreate = (e) => {
    e.preventDefault();
    post("/accounting/expenses", {
      onSuccess: () => {
        setIsCreateOpen(false);
        reset();
      }
    });
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight", children: "Expenses" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Log and manage your direct expenses." })
      ] }),
      /* @__PURE__ */ jsxs(Dialog, { open: isCreateOpen, onOpenChange: setIsCreateOpen, children: [
        /* @__PURE__ */ jsx(DialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { children: [
          /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
          " Record Expense"
        ] }) }),
        /* @__PURE__ */ jsxs(DialogContent, { children: [
          /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: "Record New Expense" }) }),
          /* @__PURE__ */ jsxs("form", { onSubmit: submitCreate, className: "space-y-4", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { children: "Category" }),
              /* @__PURE__ */ jsxs(Select, { value: data.expense_category_id, onValueChange: (v) => setData("expense_category_id", v), children: [
                /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select a category" }) }),
                /* @__PURE__ */ jsx(SelectContent, { children: categories.map((c) => /* @__PURE__ */ jsx(SelectItem, { value: c.id.toString(), children: c.name }, c.id)) })
              ] }),
              errors.expense_category_id && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: errors.expense_category_id })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx(Label, { children: "Amount (Tk)" }),
                /* @__PURE__ */ jsx(Input, { type: "number", step: "0.01", value: data.amount, onChange: (e) => setData("amount", e.target.value) }),
                errors.amount && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: errors.amount })
              ] }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx(Label, { children: "Date" }),
                /* @__PURE__ */ jsx(Input, { type: "date", value: data.date, onChange: (e) => setData("date", e.target.value) }),
                errors.date && /* @__PURE__ */ jsx("p", { className: "text-sm text-destructive", children: errors.date })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { children: "Reference No. (Optional)" }),
              /* @__PURE__ */ jsx(Input, { value: data.reference_no, onChange: (e) => setData("reference_no", e.target.value) })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { children: "Note (Optional)" }),
              /* @__PURE__ */ jsx(Textarea, { value: data.note, onChange: (e) => setData("note", e.target.value) })
            ] }),
            /* @__PURE__ */ jsx(Button, { type: "submit", className: "w-full", disabled: processing, children: "Save Expense" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxs(Table, { children: [
      /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableHead, { children: "Date" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Category" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Reference" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Amount" }),
        /* @__PURE__ */ jsx(TableHead, { children: "Created By" }),
        /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsx(TableBody, { children: expenses?.data && expenses.data.length > 0 ? expenses.data.map((expense) => /* @__PURE__ */ jsxs(TableRow, { children: [
        /* @__PURE__ */ jsx(TableCell, { children: expense.date }),
        /* @__PURE__ */ jsx(TableCell, { children: expense.category?.name }),
        /* @__PURE__ */ jsx(TableCell, { children: expense.reference_no || "-" }),
        /* @__PURE__ */ jsxs(TableCell, { className: "font-bold", children: [
          "Tk. ",
          Number(expense.amount).toLocaleString()
        ] }),
        /* @__PURE__ */ jsx(TableCell, { children: expense.creator?.name || "System" }),
        /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", children: /* @__PURE__ */ jsx(Edit, { className: "h-4 w-4" }) }) })
      ] }, expense.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 6, className: "h-24 text-center text-muted-foreground", children: "No expenses recorded yet." }) }) })
    ] }) }) })
  ] }) });
}
export {
  ExpensesIndex as default
};
