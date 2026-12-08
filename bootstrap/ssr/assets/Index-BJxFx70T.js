import { jsxs, jsx } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { useForm, router } from "@inertiajs/react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { useState, useEffect } from "react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import "../ssr.js";
import "react-dom/server";
import "@inertiajs/react/server";
import "@tanstack/react-query";
import "@radix-ui/react-tooltip";
import "clsx";
import "tailwind-merge";
import "@radix-ui/react-collapsible";
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-switch";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-alert-dialog";
import "axios";
function SuppliersIndex({ initialSuppliers, filters }) {
  useToast();
  useAuth();
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const { data, setData, post, put, processing, errors, reset } = useForm({
    name: "",
    email: "",
    phone: "",
    address: "",
    contact_person: "",
    is_active: true
  });
  useEffect(() => {
    const id = setTimeout(() => {
      if (searchTerm !== (filters.search || "")) {
        router.get(
          "/suppliers",
          { search: searchTerm, per_page: filters.per_page },
          { preserveState: true, replace: true }
        );
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchTerm]);
  const handleOpenDialog = (supplier) => {
    if (supplier) {
      setEditingSupplier(supplier);
      setData({
        name: supplier.name,
        email: supplier.email || "",
        phone: supplier.phone || "",
        address: supplier.address || "",
        contact_person: supplier.contact_person || "",
        is_active: supplier.is_active
      });
    } else {
      setEditingSupplier(null);
      reset();
    }
    setIsDialogOpen(true);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const options = {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset();
      }
    };
    if (editingSupplier) {
      put(`/suppliers/${editingSupplier.id}`, options);
    } else {
      post("/suppliers", options);
    }
  };
  const handleDelete = () => {
    if (deleteId) {
      router.delete(`/suppliers/${deleteId}`, {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
        }
      });
    }
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Suppliers" }),
          /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "Manage your product suppliers and vendors" })
        ] }),
        /* @__PURE__ */ jsxs(Button, { onClick: () => handleOpenDialog(), children: [
          /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
          " Add Supplier"
        ] })
      ] }),
      /* @__PURE__ */ jsxs(Card, { children: [
        /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
          /* @__PURE__ */ jsx(CardTitle, { children: "Supplier List" }),
          /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-64", children: [
            /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                placeholder: "Search suppliers...",
                className: "pl-10",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value)
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsx(CardContent, { children: /* @__PURE__ */ jsx("div", { className: "rounded-md border", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { children: "Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Contact Person" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Phone / Email" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: initialSuppliers.data.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(TableCell, { colSpan: 5, className: "h-24 text-center", children: "No suppliers found." }) }) : initialSuppliers.data.map((supplier) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: supplier.name }),
            /* @__PURE__ */ jsx(TableCell, { children: supplier.contact_person || "N/A" }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("div", { className: "text-xs", children: [
              /* @__PURE__ */ jsx("div", { children: supplier.phone || "No Phone" }),
              /* @__PURE__ */ jsx("div", { className: "text-muted-foreground", children: supplier.email || "No Email" })
            ] }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(Badge, { variant: supplier.is_active ? "default" : "secondary", children: supplier.is_active ? "Active" : "Inactive" }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
              /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: () => handleOpenDialog(supplier), children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: () => {
                setDeleteId(supplier.id);
                setIsDeleteDialogOpen(true);
              }, children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 text-destructive" }) })
            ] }) })
          ] }, supplier.id)) })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: setIsDialogOpen, children: /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsx(DialogTitle, { children: editingSupplier ? "Edit Supplier" : "Add Supplier" }),
        /* @__PURE__ */ jsx(DialogDescription, { children: "Enter supplier details below." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Name *" }),
          /* @__PURE__ */ jsx(Input, { value: data.name, onChange: (e) => setData("name", e.target.value), required: true }),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-destructive", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Contact Person" }),
            /* @__PURE__ */ jsx(Input, { value: data.contact_person, onChange: (e) => setData("contact_person", e.target.value) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { children: "Phone" }),
            /* @__PURE__ */ jsx(Input, { value: data.phone, onChange: (e) => setData("phone", e.target.value) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Email" }),
          /* @__PURE__ */ jsx(Input, { type: "email", value: data.email, onChange: (e) => setData("email", e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Address" }),
          /* @__PURE__ */ jsx(Textarea, { value: data.address, onChange: (e) => setData("address", e.target.value) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Switch, { checked: data.is_active, onCheckedChange: (checked) => setData("is_active", checked) }),
          /* @__PURE__ */ jsx(Label, { children: "Active Status" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", onClick: () => setIsDialogOpen(false), children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: editingSupplier ? "Update" : "Save" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx(AlertDialog, { open: isDeleteDialogOpen, onOpenChange: setIsDeleteDialogOpen, children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
      /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
        /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Are you absolutely sure?" }),
        /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This action cannot be undone. This will permanently delete the supplier." })
      ] }),
      /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
        /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Cancel" }),
        /* @__PURE__ */ jsx(AlertDialogAction, { onClick: handleDelete, className: "bg-destructive text-destructive-foreground hover:bg-destructive/90", children: "Delete" })
      ] })
    ] }) })
  ] });
}
export {
  SuppliersIndex as default
};
