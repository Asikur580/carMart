import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BIIecIG7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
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
function Units({ units }) {
  useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
    name: "",
    abbreviation: ""
  });
  const filteredUnits = units.filter(
    (unit) => unit.name.toLowerCase().includes(searchTerm.toLowerCase()) || unit.abbreviation && unit.abbreviation.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const openCreateDialog = () => {
    setEditingId(null);
    reset();
    clearErrors();
    setIsDialogOpen(true);
  };
  const openEditDialog = (unit) => {
    setEditingId(unit.id);
    setData({
      name: unit.name,
      abbreviation: unit.abbreviation || ""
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
      put(`/units/${editingId}`, {
        onSuccess: () => {
          handleCloseDialog();
        },
        onError: (err) => {
        }
      });
    } else {
      post("/units", {
        onSuccess: () => {
          handleCloseDialog();
        },
        onError: (err) => {
        }
      });
    }
  };
  const handleDelete = () => {
    if (!deletingId) return;
    router.delete(`/units/${deletingId}`, {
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
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: "Units" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage measurements like kg, pieces, liters." })
        ] }),
        /* @__PURE__ */ jsxs(
          Button,
          {
            onClick: openCreateDialog,
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
              " Add Unit"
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
              placeholder: "Search units...",
              className: "pl-9",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value)
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { className: "bg-muted/50", children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { children: "Unit Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Abbreviation" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: filteredUnits.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
            TableCell,
            {
              colSpan: 3,
              className: "h-32 text-center text-muted-foreground",
              children: "No units found."
            }
          ) }) : filteredUnits.map((unit) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium text-foreground", children: unit.name }),
            /* @__PURE__ */ jsx(TableCell, { children: unit.abbreviation || "-" }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "text-blue-600 h-8 w-8",
                  onClick: () => openEditDialog(unit),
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
                    unit.id
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }) })
          ] }, unit.id)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: handleCloseDialog, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[425px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: editingId ? "Edit Unit" : "Add New Unit" }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs(Label, { htmlFor: "name", children: [
            "Unit Name",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "*" })
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "name",
              placeholder: "e.g. Kilogram",
              value: data.name,
              onChange: (e) => setData("name", e.target.value),
              required: true
            }
          ),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "abbreviation", children: "Abbreviation" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "abbreviation",
              placeholder: "e.g. kg",
              value: data.abbreviation,
              onChange: (e) => setData("abbreviation", e.target.value)
            }
          ),
          errors.abbreviation && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.abbreviation })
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
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: processing ? "Saving..." : "Save Unit" })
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
            /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This will permanently delete the unit. This action cannot be undone and may affect products currently using this unit." })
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
                children: "Delete Unit"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  Units as default
};
