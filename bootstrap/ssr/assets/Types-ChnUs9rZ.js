import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { Plus, Search, Wrench, Pencil, Trash2 } from "lucide-react";
import { useForm, router } from "@inertiajs/react";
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
import "@radix-ui/react-label";
import "@radix-ui/react-dialog";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-scroll-area";
function ServiceTypes({ serviceTypes }) {
  useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
    name: "",
    charge: 0
  });
  const filteredTypes = serviceTypes.filter(
    (st) => st.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const openCreateDialog = () => {
    setEditingId(null);
    reset();
    clearErrors();
    setIsDialogOpen(true);
  };
  const openEditDialog = (st) => {
    setEditingId(st.id);
    setData({
      name: st.name,
      charge: st.charge
    });
    clearErrors();
    setIsDialogOpen(true);
  };
  const openDeleteDialog = (id) => {
    setDeletingId(id);
    setIsDeleteDialogOpen(true);
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => reset(), 200);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      put(`/service-types/${editingId}`, {
        onSuccess: () => {
          handleCloseDialog();
        }
      });
    } else {
      post("/service-types", {
        onSuccess: () => {
          handleCloseDialog();
        }
      });
    }
  };
  const handleDelete = () => {
    if (!deletingId) return;
    router.delete(`/service-types/${deletingId}`, {
      onSuccess: () => {
        setIsDeleteDialogOpen(false);
        setDeletingId(null);
      },
      onError: () => {
        setIsDeleteDialogOpen(false);
        setDeletingId(null);
      }
    });
  };
  return /* @__PURE__ */ jsxs(DashboardLayout, { children: [
    /* @__PURE__ */ jsxs("div", { className: "space-y-6 max-w-4xl mx-auto pb-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: "Service Types" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage service types and their default charges." })
        ] }),
        /* @__PURE__ */ jsxs(
          Button,
          {
            onClick: openCreateDialog,
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
              " Add Service Type"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-card border rounded-lg shadow-sm", children: [
        /* @__PURE__ */ jsx("div", { className: "p-4 border-b", children: /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-80", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Search service types...",
              className: "pl-9",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value)
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { className: "bg-muted/50", children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { className: "w-12", children: "#" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Service Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Default Charge (TK)" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: filteredTypes.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
            TableCell,
            {
              colSpan: 4,
              className: "h-32 text-center text-muted-foreground",
              children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-2", children: [
                /* @__PURE__ */ jsx(Wrench, { className: "h-8 w-8 opacity-20" }),
                /* @__PURE__ */ jsx("span", { children: "No service types found." })
              ] })
            }
          ) }) : filteredTypes.map((st, index) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { className: "text-muted-foreground", children: index + 1 }),
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium text-foreground", children: st.name }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsxs("span", { className: "font-bold text-emerald-600", children: [
              Number(st.charge).toLocaleString(),
              " TK"
            ] }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "text-blue-600 h-8 w-8",
                  onClick: () => openEditDialog(st),
                  children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "text-red-600 h-8 w-8",
                  onClick: () => openDeleteDialog(
                    st.id
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }) })
          ] }, st.id)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: handleCloseDialog, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: editingId ? "Edit Service Type" : "Add New Service Type" }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs(Label, { htmlFor: "name", children: [
            "Service Name",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "*" })
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "name",
              placeholder: "e.g. Engine Repair",
              value: data.name,
              onChange: (e) => setData("name", e.target.value),
              required: true
            }
          ),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs(Label, { htmlFor: "charge", children: [
            "Default Charge (TK)",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "*" })
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "charge",
              type: "number",
              placeholder: "e.g. 500",
              value: data.charge,
              onChange: (e) => setData("charge", Number(e.target.value)),
              required: true,
              min: 0
            }
          ),
          errors.charge && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.charge })
        ] }),
        /* @__PURE__ */ jsxs(DialogFooter, { className: "pt-4", children: [
          /* @__PURE__ */ jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: handleCloseDialog,
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: processing ? "Saving..." : "Save" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      AlertDialog,
      {
        open: isDeleteDialogOpen,
        onOpenChange: setIsDeleteDialogOpen,
        children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Are you absolutely sure?" }),
            /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This will permanently delete the service type. This action cannot be undone." })
          ] }),
          /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsx(
              AlertDialogCancel,
              {
                onClick: () => {
                  setIsDeleteDialogOpen(false);
                  setDeletingId(null);
                },
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsx(
              AlertDialogAction,
              {
                onClick: handleDelete,
                className: "bg-red-600 hover:bg-red-700",
                children: "Delete"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  ServiceTypes as default
};
