import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { Plus, Search, Pencil, Trash2, X } from "lucide-react";
import { B as Badge } from "./badge-B8ph6SKh.js";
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
import "./FlashHandler-BtZAzn05.js";
import "@radix-ui/react-avatar";
import "@radix-ui/react-dropdown-menu";
import "@radix-ui/react-slot";
import "class-variance-authority";
import "@radix-ui/react-label";
import "@radix-ui/react-dialog";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-scroll-area";
function Attributes({ attributes }) {
  useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [attributeValues, setAttributeValues] = useState([]);
  const [newValueText, setNewValueText] = useState("");
  const [localError, setLocalError] = useState(null);
  const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
    name: "",
    values: []
  });
  const filteredAttributes = attributes.filter(
    (attr) => attr.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const openCreateDialog = () => {
    setEditingId(null);
    reset();
    setAttributeValues([]);
    setNewValueText("");
    clearErrors();
    setIsDialogOpen(true);
  };
  const openEditDialog = (attr) => {
    setEditingId(attr.id);
    setData("name", attr.name);
    const formattedValues = attr.values.map((v) => ({
      id: v.id,
      value: v.value
    }));
    setAttributeValues(formattedValues);
    setData("values", formattedValues);
    setNewValueText("");
    clearErrors();
    setIsDialogOpen(true);
  };
  const handleAddValue = () => {
    if (!newValueText.trim()) return;
    if (attributeValues.some(
      (v) => v.value.toLowerCase() === newValueText.trim().toLowerCase()
    )) {
      setLocalError("This value already exists in the list.");
      return;
    }
    setLocalError(null);
    const newValues = [...attributeValues, { value: newValueText.trim() }];
    setAttributeValues(newValues);
    setData("values", newValues);
    setNewValueText("");
  };
  const handleRemoveValue = (index) => {
    const newValues = [...attributeValues];
    newValues.splice(index, 1);
    setAttributeValues(newValues);
    setData("values", newValues);
  };
  const handleValueKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddValue();
    } else if (localError) {
      setLocalError(null);
    }
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setTimeout(() => reset(), 200);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setData("values", attributeValues);
    if (editingId) {
      put(`/attributes/${editingId}`, {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          handleCloseDialog();
        },
        onError: (err) => {
        }
      });
    } else {
      post("/attributes", {
        preserveScroll: true,
        preserveState: true,
        onSuccess: () => {
          handleCloseDialog();
        },
        onError: (err) => {
        }
      });
    }
  };
  const openDeleteDialog = (id) => {
    setDeletingId(id);
    setIsDeleteDialogOpen(true);
  };
  const handleDelete = () => {
    if (!deletingId) return;
    router.delete(`/attributes/${deletingId}`, {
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
    /* @__PURE__ */ jsxs("div", { className: "space-y-6 max-w-5xl mx-auto pb-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight text-foreground", children: "Attributes" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Manage product variations like Size, Color, Material." })
        ] }),
        /* @__PURE__ */ jsxs(
          Button,
          {
            onClick: openCreateDialog,
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
              " Add Attribute"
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
              placeholder: "Search attributes...",
              className: "pl-9",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value)
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { className: "bg-muted/50", children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { className: "w-1/4", children: "Attribute Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Available Values" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right w-32", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: filteredAttributes.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
            TableCell,
            {
              colSpan: 3,
              className: "h-32 text-center text-muted-foreground",
              children: "No attributes found."
            }
          ) }) : filteredAttributes.map((attr) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium text-foreground", children: attr.name }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2", children: attr.values.length > 0 ? attr.values.map((v) => /* @__PURE__ */ jsx(
              Badge,
              {
                variant: "secondary",
                className: "font-normal text-xs",
                children: v.value
              },
              v.id
            )) : /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground italic", children: "No values configured" }) }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "icon",
                  className: "text-blue-600 h-8 w-8",
                  onClick: () => openEditDialog(attr),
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
                    attr.id
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }) })
          ] }, attr.id)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: handleCloseDialog, children: /* @__PURE__ */ jsxs(DialogContent, { className: "sm:max-w-[500px]", children: [
      /* @__PURE__ */ jsx(DialogHeader, { children: /* @__PURE__ */ jsx(DialogTitle, { children: editingId ? "Edit Attribute" : "Add New Attribute" }) }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6 py-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs(Label, { htmlFor: "name", children: [
            "Attribute Name (e.g., Size, Color)",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "*" })
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "name",
              placeholder: "Enter attribute name...",
              value: data.name,
              onChange: (e) => setData("name", e.target.value),
              required: true
            }
          ),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4 border rounded-xl p-4 bg-muted/50", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx(Label, { children: "Attribute Values" }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-1 mb-3", children: "Add the predefined values (e.g. Small, Medium, Large, Red, Blue)." }),
            /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx(
                Input,
                {
                  placeholder: "Type a value and press Enter...",
                  value: newValueText,
                  onChange: (e) => {
                    setNewValueText(e.target.value);
                    if (localError) setLocalError(null);
                  },
                  onKeyDown: handleValueKeyDown,
                  className: `bg-card ${localError ? "border-red-500 ring-red-500/10 focus:ring-red-500/20" : ""}`
                }
              ),
              /* @__PURE__ */ jsx(
                Button,
                {
                  type: "button",
                  variant: "secondary",
                  onClick: handleAddValue,
                  children: "Add"
                }
              )
            ] }),
            localError && /* @__PURE__ */ jsx("p", { className: "text-[10px] text-red-500 font-bold mt-1 ml-1", children: localError })
          ] }),
          Object.keys(errors).some(
            (k) => k.startsWith("values")
          ) && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500 mb-3", children: "Please ensure all values are valid text." }),
          /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-2 min-h-12 p-3 bg-card border rounded-lg", children: attributeValues.length > 0 ? attributeValues.map((val, index) => /* @__PURE__ */ jsxs(
            Badge,
            {
              variant: "secondary",
              className: "pl-3 pr-1 py-1.5 flex items-center gap-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200",
              children: [
                val.value,
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleRemoveValue(index),
                    className: "hover:opacity-100 rounded-full p-0.5 hover:bg-black/10 transition-colors",
                    title: "Remove",
                    children: /* @__PURE__ */ jsx(X, { className: "h-3 w-3" })
                  }
                )
              ]
            },
            index
          )) : /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground italic w-full text-center py-2", children: "No values added yet" }) })
        ] }),
        /* @__PURE__ */ jsxs(DialogFooter, { className: "pt-2", children: [
          /* @__PURE__ */ jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              onClick: handleCloseDialog,
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsx(Button, { type: "submit", disabled: processing, children: processing ? "Saving..." : "Save Attribute" })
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
            /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This will permanently delete the attribute and all of its associated values. Products currently using variations built from these attributes may break." })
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
                children: "Delete Attribute"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
export {
  Attributes as default
};
