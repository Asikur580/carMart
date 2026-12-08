import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useCallback } from "react";
import { useForm, Head, router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { Plus, Search, Edit, PowerOff, Power } from "lucide-react";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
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
import "@radix-ui/react-switch";
import "@radix-ui/react-select";
import "@radix-ui/react-scroll-area";
function debounce(func, waitFor) {
  let timeout = null;
  return (...args) => {
    if (timeout !== null) {
      clearTimeout(timeout);
      timeout = null;
    }
    timeout = setTimeout(() => func(...args), waitFor);
  };
}
function Employees({ initialEmployees, roles, filters }) {
  const [searchTerm, setSearchTerm] = useState(filters?.search || "");
  const [isLoading, setIsLoading] = useState(false);
  useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const { data, setData, post, put, reset, processing, errors, clearErrors } = useForm({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "",
    base_salary: 0,
    join_date: "",
    is_active: true
  });
  const fetchEmployees = useCallback(
    debounce((search) => {
      setIsLoading(true);
      router.get(
        route("hrm.employees.index"),
        { search: search || void 0 },
        {
          preserveState: true,
          preserveScroll: true,
          only: ["initialEmployees", "filters"],
          onFinish: () => setIsLoading(false)
        }
      );
    }, 300),
    []
  );
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    fetchEmployees(value);
  };
  const openAddDialog = () => {
    setEditingEmployee(null);
    reset();
    clearErrors();
    setIsDialogOpen(true);
  };
  const openEditDialog = (employee) => {
    setEditingEmployee(employee);
    setData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone === "N/A" ? "" : employee.phone,
      password: "",
      // Leave blank unless changing
      role: employee.role === "N/A" ? "" : employee.role,
      base_salary: employee.base_salary,
      join_date: employee.join_date || "",
      is_active: employee.is_active
    });
    clearErrors();
    setIsDialogOpen(true);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingEmployee) {
      put(route("hrm.employees.update", editingEmployee.id), {
        onSuccess: () => {
          setIsDialogOpen(false);
        }
      });
    } else {
      post(route("hrm.employees.store"), {
        onSuccess: () => {
          setIsDialogOpen(false);
          reset();
        }
      });
    }
  };
  const toggleStatus = (id) => {
    router.patch(route("hrm.employees.toggle-status", id), {}, {
      preserveScroll: true,
      onSuccess: () => {
      }
    });
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsx(Head, { title: "HRM Employees" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Employee Management" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground mt-2", children: "Manage your staff, roles, and basic salary data." })
        ] }),
        /* @__PURE__ */ jsxs(Button, { onClick: openAddDialog, children: [
          /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
          " Add Employee"
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsx(CardTitle, { children: "All Employees" }) }),
        /* @__PURE__ */ jsxs(CardContent, { children: [
          /* @__PURE__ */ jsx("div", { className: "flex gap-4 mb-6", children: /* @__PURE__ */ jsxs("div", { className: "relative flex-1 max-w-sm", children: [
            /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Search by name, email, or phone...",
                value: searchTerm,
                onChange: handleSearchChange,
                className: "pl-9"
              }
            )
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "rounded-md border overflow-x-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
            /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
              /* @__PURE__ */ jsx(TableHead, { children: "Employee" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Role" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Phone" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Base Salary" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Join Date" }),
              /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
              /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
            ] }) }),
            /* @__PURE__ */ jsx(TableBody, { children: initialEmployees.data.length > 0 ? initialEmployees.data.map((emp) => /* @__PURE__ */ jsxs(TableRow, { className: !emp.is_active ? "opacity-60 bg-muted/30" : "", children: [
              /* @__PURE__ */ jsxs(TableCell, { children: [
                /* @__PURE__ */ jsx("p", { className: "font-medium", children: emp.name }),
                /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: emp.email })
              ] }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: "outline", children: emp.role }) }),
              /* @__PURE__ */ jsx(TableCell, { children: emp.phone }),
              /* @__PURE__ */ jsxs(TableCell, { children: [
                "৳",
                Number(emp.base_salary).toFixed(2)
              ] }),
              /* @__PURE__ */ jsx(TableCell, { children: emp.join_date ? new Date(emp.join_date).toLocaleDateString() : "N/A" }),
              /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: emp.is_active ? "default" : "destructive", children: emp.is_active ? "Active" : "Inactive" }) }),
              /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
                /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", onClick: () => openEditDialog(emp), children: /* @__PURE__ */ jsx(Edit, { className: "h-4 w-4" }) }),
                /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "ghost",
                    size: "icon",
                    className: emp.is_active ? "text-red-500 hover:text-red-700" : "text-green-500 hover:text-green-700",
                    onClick: () => toggleStatus(emp.id),
                    title: emp.is_active ? "Deactivate" : "Activate",
                    children: emp.is_active ? /* @__PURE__ */ jsx(PowerOff, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Power, { className: "h-4 w-4" })
                  }
                )
              ] }) })
            ] }, emp.id)) : /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 7, className: "text-center h-24 text-muted-foreground", children: "No employees found." }) }) })
          ] }) }),
          initialEmployees?.meta?.last_page > 1 && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mt-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
              "Showing ",
              initialEmployees.meta.from || 0,
              " to ",
              initialEmployees.meta.to || 0,
              " of ",
              initialEmployees.meta.total,
              " employees"
            ] }),
            /* @__PURE__ */ jsx("div", { className: "flex gap-2", children: initialEmployees.links.map((link, i) => {
              let label = link.label;
              if (label.includes("&laquo;")) label = "«";
              if (label.includes("&raquo;")) label = "»";
              return /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    if (link.url) {
                      setIsLoading(true);
                      router.visit(link.url, {
                        preserveScroll: true,
                        only: ["initialEmployees"],
                        onFinish: () => setIsLoading(false)
                      });
                    }
                  },
                  disabled: !link.url || link.active,
                  className: `px-3 py-1 text-sm border rounded hover:bg-muted ${link.active ? "bg-primary text-primary-foreground border-primary" : ""} ${!link.url ? "opacity-50 cursor-not-allowed" : ""}`,
                  dangerouslySetInnerHTML: { __html: label }
                },
                i
              );
            }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: setIsDialogOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[600px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: editingEmployee ? "Edit Employee" : "Add New Employee" }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Full Name *" }),
            /* @__PURE__ */ jsx(Input, { value: data.name, onChange: (e) => setData("name", e.target.value), required: true }),
            errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.name })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Email *" }),
            /* @__PURE__ */ jsx(Input, { type: "email", value: data.email, onChange: (e) => setData("email", e.target.value), required: true }),
            errors.email && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.email })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Phone Number" }),
            /* @__PURE__ */ jsx(Input, { value: data.phone, onChange: (e) => setData("phone", e.target.value) }),
            errors.phone && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.phone })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Role *" }),
            /* @__PURE__ */ jsxs(Select, { value: data.role, onValueChange: (v) => setData("role", v), required: true, children: [
              /* @__PURE__ */ jsx(SelectTrigger, { children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "Select Role" }) }),
              /* @__PURE__ */ jsx(SelectContent, { children: roles.map((r) => /* @__PURE__ */ jsx(SelectItem, { value: r.name, children: r.name }, r.id)) })
            ] }),
            errors.role && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.role })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Base Salary (৳)" }),
            /* @__PURE__ */ jsx(Input, { type: "number", min: "0", step: "0.01", value: data.base_salary, onChange: (e) => setData("base_salary", parseFloat(e.target.value)) }),
            errors.base_salary && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.base_salary })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Joining Date" }),
            /* @__PURE__ */ jsx(Input, { type: "date", value: data.join_date, onChange: (e) => setData("join_date", e.target.value) }),
            errors.join_date && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.join_date })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2 col-span-2", children: [
            /* @__PURE__ */ jsxs(Label, { children: [
              "Password ",
              editingEmployee && "(Leave blank to keep unchanged)"
            ] }),
            /* @__PURE__ */ jsx(Input, { type: "password", value: data.password, onChange: (e) => setData("password", e.target.value), required: !editingEmployee, minLength: 6 }),
            errors.password && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.password })
          ] }),
          editingEmployee && /* @__PURE__ */ jsxs("div", { className: "space-y-2 col-span-2 flex items-center justify-between border-t pt-4 mt-2", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx(Label, { className: "text-base", children: "Active Account" }),
              /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Inactive employees cannot log in." })
            ] }),
            /* @__PURE__ */ jsx(Switch, { checked: data.is_active, onCheckedChange: (v) => setData("is_active", v) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(DialogFooter, { className: "pt-4", children: [
          /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", onClick: () => setIsDialogOpen(false), children: "Cancel" }),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: processing ? "Saving..." : "Save Employee" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Employees as default
};
