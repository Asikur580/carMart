import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { router } from "@inertiajs/react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-Cu2A6tA2.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { Plus, Search, Pencil, Trash2, ChevronLeft, ChevronRight, Box, RefreshCw, ArrowUp } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
import { useState, useEffect, useRef } from "react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { u as useAuth } from "./useAuth-BNR2KP9l.js";
import { S as SeoFieldsSection } from "./SeoFieldsSection-B2y-BtXU.js";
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
import "@radix-ui/react-switch";
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-select";
import "@radix-ui/react-alert-dialog";
import "@radix-ui/react-scroll-area";
import "axios";
import "./textarea-CG14nmNL.js";
const toSlug = (value) => value.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/^-+|-+$/g, "");
const defaultForm = {
  name: "",
  slug: "",
  parent_id: null,
  image: null,
  icon: "",
  is_active: true,
  order: 0,
  meta_title: "",
  meta_description: "",
  canonical_url: "",
  meta_robots: "index, follow",
  og_title: "",
  og_description: "",
  og_image: ""
};
const Categories = ({
  initialCategories,
  allCategories = [],
  filters
}) => {
  useToast();
  const { user } = useAuth();
  const [categories, setCategories] = useState(
    initialCategories?.data ?? []
  );
  useEffect(() => {
    setCategories(initialCategories?.data ?? []);
  }, [initialCategories]);
  const [form, setForm] = useState({ ...defaultForm });
  const [processing, setProcessing] = useState(false);
  const [errors, setErrors] = useState({});
  const slugManuallyEdited = useRef(false);
  const setField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  useEffect(() => {
    if (!slugManuallyEdited.current) {
      setField("slug", toSlug(form.name));
    }
  }, [form.name]);
  const handleSlugChange = (e) => {
    slugManuallyEdited.current = true;
    setField("slug", e.target.value);
  };
  const handleResetSlug = () => {
    slugManuallyEdited.current = false;
    setField("slug", toSlug(form.name));
  };
  const [previewUrl, setPreviewUrl] = useState(null);
  const [searchTerm, setSearchTerm] = useState(filters?.search || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(
    null
  );
  const [deleteCategoryId, setDeleteCategoryId] = useState(
    null
  );
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => {
      if (searchTerm !== (filters?.search || "")) {
        router.get(
          "/categories",
          {
            search: searchTerm,
            per_page: filters?.per_page
          },
          { preserveState: true, replace: true }
        );
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchTerm]);
  useEffect(() => {
    const h = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const currentMeta = initialCategories?.meta;
  const paginationLinks = initialCategories?.links ?? [];
  const handleItemsPerPageChange = (value) => {
    router.get(
      "/categories",
      { search: searchTerm, per_page: value },
      { preserveState: true }
    );
  };
  const handlePageChange = (url) => {
    if (url) router.get(url, {}, { preserveState: true });
  };
  const handleOpenDialog = (category) => {
    slugManuallyEdited.current = false;
    setErrors({});
    if (category) {
      setEditingCategory(category);
      setForm({
        name: category.name,
        slug: category.slug,
        parent_id: category.parent_id,
        image: null,
        icon: category.icon ?? "",
        is_active: category.is_active,
        order: category.order,
        meta_title: category.meta_title ?? "",
        meta_description: category.meta_description ?? "",
        canonical_url: category.canonical_url ?? "",
        meta_robots: category.meta_robots ?? "index, follow",
        og_title: category.og_title ?? "",
        og_description: category.og_description ?? "",
        og_image: category.og_image ?? ""
      });
      setPreviewUrl(category.image);
      slugManuallyEdited.current = true;
    } else {
      setEditingCategory(null);
      setForm({ ...defaultForm });
      setPreviewUrl(null);
    }
    setIsDialogOpen(true);
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingCategory(null);
    setForm({ ...defaultForm });
    setPreviewUrl(null);
    setErrors({});
    slugManuallyEdited.current = false;
  };
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setField("image", file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  const handleSubmit = () => {
    setProcessing(true);
    const payload = {
      name: form.name,
      slug: form.slug,
      parent_id: form.parent_id ?? "",
      icon: form.icon,
      is_active: form.is_active ? 1 : 0,
      order: form.order,
      meta_title: form.meta_title,
      meta_description: form.meta_description,
      canonical_url: form.canonical_url,
      meta_robots: form.meta_robots,
      og_title: form.og_title,
      og_description: form.og_description,
      og_image: form.og_image
    };
    if (form.image instanceof File) {
      payload.image = form.image;
    }
    const options = {
      forceFormData: true,
      onSuccess: () => {
        setProcessing(false);
        handleCloseDialog();
      },
      onError: (err) => {
        setProcessing(false);
        setErrors(err);
      }
    };
    if (editingCategory) {
      router.post(
        `/categories/${editingCategory.id}`,
        { ...payload, _method: "PUT" },
        options
      );
    } else {
      router.post("/categories", payload, options);
    }
  };
  const handleDelete = () => {
    if (deleteCategoryId) {
      router.delete(`/categories/${deleteCategoryId}`, {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
          setDeleteCategoryId(null);
        },
        onError: () => {
        }
      });
    }
  };
  const openDeleteDialog = (id) => {
    setDeleteCategoryId(id);
    setIsDeleteDialogOpen(true);
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-4 md:space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Categories" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm md:text-base text-muted-foreground", children: "Manage product categories & hierarchy" })
      ] }),
      user?.permissions?.includes("category.create") && /* @__PURE__ */ jsxs(
        Button,
        {
          className: "w-full sm:w-auto",
          onClick: () => handleOpenDialog(),
          children: [
            /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
            "Add Category"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
        /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Category List" }),
        /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-64", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Search categories...",
              className: "pl-10",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value)
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs(CardContent, { children: [
        /* @__PURE__ */ jsx("div", { className: "hidden md:block border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "max-h-[600px] overflow-y-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { className: "sticky top-0 bg-background z-10", children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { className: "w-[70px]", children: "Image" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Slug" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Parent" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "w-[60px] text-center", children: "Order" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: categories.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
            TableCell,
            {
              colSpan: 7,
              className: "text-center py-8 text-muted-foreground",
              children: "No categories found"
            }
          ) }) : categories.map((cat) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { children: cat.image ? /* @__PURE__ */ jsx(
              "img",
              {
                src: cat.image,
                alt: cat.name,
                className: "w-10 h-10 object-cover rounded shadow-sm"
              }
            ) : /* @__PURE__ */ jsx("div", { className: "w-10 h-10 bg-accent rounded flex items-center justify-center text-[10px] text-muted-foreground", children: cat.icon || "—" }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: cat.name }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("span", { className: "text-xs bg-muted px-2 py-0.5 rounded font-mono", children: cat.slug }) }),
            /* @__PURE__ */ jsx(TableCell, { children: cat.parent_name ? /* @__PURE__ */ jsx("span", { className: "text-xs font-semibold text-primary px-2 py-0.5 bg-primary/10 rounded-full", children: cat.parent_name }) : /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground italic", children: "Root" }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
              Badge,
              {
                variant: cat.is_active ? "default" : "secondary",
                children: cat.is_active ? "Active" : "Inactive"
              }
            ) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-center text-sm", children: cat.order }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-1", children: [
              user?.permissions?.includes(
                "category.update"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => handleOpenDialog(
                    cat
                  ),
                  children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" })
                }
              ),
              user?.permissions?.includes(
                "category.delete"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => openDeleteDialog(
                    cat.id
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }) })
          ] }, cat.id)) })
        ] }) }) }),
        /* @__PURE__ */ jsx("div", { className: "md:hidden space-y-3", children: categories.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center py-8 text-muted-foreground", children: "No categories found" }) : categories.map((cat) => /* @__PURE__ */ jsx(Card, { className: "shadow-sm", children: /* @__PURE__ */ jsxs(CardContent, { className: "pt-4 pb-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex gap-3 items-start", children: [
            cat.image ? /* @__PURE__ */ jsx(
              "img",
              {
                src: cat.image,
                alt: cat.name,
                className: "w-12 h-12 object-cover rounded-lg border shrink-0"
              }
            ) : /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-accent rounded-lg flex items-center justify-center text-xl shrink-0", children: cat.icon || "📁" }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ jsx("p", { className: "font-semibold text-sm", children: cat.name }),
                /* @__PURE__ */ jsx(
                  Badge,
                  {
                    variant: cat.is_active ? "default" : "secondary",
                    className: "text-[10px]",
                    children: cat.is_active ? "Active" : "Inactive"
                  }
                )
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-[11px] font-mono text-muted-foreground truncate", children: cat.slug }),
              cat.parent_name && /* @__PURE__ */ jsxs("p", { className: "text-xs text-primary mt-0.5", children: [
                "↳ ",
                cat.parent_name
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-2 mt-3", children: [
            user?.permissions?.includes(
              "category.update"
            ) && /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "flex-1",
                onClick: () => handleOpenDialog(
                  cat
                ),
                children: [
                  /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4 mr-1" }),
                  "Edit"
                ]
              }
            ),
            user?.permissions?.includes(
              "category.delete"
            ) && /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "flex-1",
                onClick: () => openDeleteDialog(
                  cat.id
                ),
                children: [
                  /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 mr-1" }),
                  "Delete"
                ]
              }
            )
          ] })
        ] }) }, cat.id)) }),
        /* @__PURE__ */ jsx("div", { className: "sticky bottom-0 bg-background border-t mt-4 pt-4 pb-2 z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "Rows per page:" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: currentMeta?.per_page?.toString() ?? "15",
                onValueChange: handleItemsPerPageChange,
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[70px] h-8", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsx(SelectContent, { children: ["5", "10", "15", "20", "50"].map(
                    (v) => /* @__PURE__ */ jsx(
                      SelectItem,
                      {
                        value: v,
                        children: v
                      },
                      v
                    )
                  ) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: currentMeta?.total === 0 ? "No results" : `${currentMeta?.from ?? 0}–${currentMeta?.to ?? 0} of ${currentMeta?.total ?? 0}` }),
            /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1", children: paginationLinks.map((link, idx) => {
              const isPrev = idx === 0;
              const isNext = idx === paginationLinks.length - 1;
              if (isPrev)
                return /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-8 w-8",
                    disabled: !link.url,
                    onClick: () => handlePageChange(
                      link.url
                    ),
                    children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" })
                  },
                  idx
                );
              if (isNext)
                return /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-8 w-8",
                    disabled: !link.url,
                    onClick: () => handlePageChange(
                      link.url
                    ),
                    children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  },
                  idx
                );
              if (link.label === "...")
                return /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "px-1 text-sm",
                    children: "…"
                  },
                  idx
                );
              const label = link.label.replace("&laquo; Previous", "").replace("Next &raquo;", "");
              return /* @__PURE__ */ jsx(
                Button,
                {
                  variant: link.active ? "default" : "outline",
                  size: "icon",
                  className: "h-8 w-8 text-xs",
                  onClick: () => handlePageChange(
                    link.url
                  ),
                  children: label
                },
                idx
              );
            }) })
          ] })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Dialog, { open: isDialogOpen, onOpenChange: handleCloseDialog, children: /* @__PURE__ */ jsxs(DialogContent, { className: "max-w-lg", children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsx(DialogTitle, { children: editingCategory ? "Edit Category" : "Add New Category" }),
        /* @__PURE__ */ jsx(DialogDescription, { children: editingCategory ? "Update category information" : "Enter category details" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 py-2 max-h-[65vh] overflow-y-auto pr-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Category Image" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center p-4 border-2 border-dashed border-accent rounded-xl bg-accent/5 hover:bg-accent/10 transition-colors cursor-pointer relative overflow-hidden", children: [
            previewUrl ? /* @__PURE__ */ jsx("div", { className: "relative w-20 h-20 rounded-lg overflow-hidden border", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: previewUrl,
                className: "w-full h-full object-cover",
                alt: "Preview"
              }
            ) }) : /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-1 py-1", children: [
              /* @__PURE__ */ jsx(Box, { className: "h-8 w-8 text-muted-foreground/30" }),
              /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-muted-foreground", children: "Click to upload" }),
              /* @__PURE__ */ jsx("span", { className: "text-[10px] text-muted-foreground", children: "800 × 800 px recommended · Max 2 MB" })
            ] }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "file",
                className: "absolute inset-0 opacity-0 cursor-pointer",
                onChange: handleFileChange,
                accept: "image/*"
              }
            )
          ] }),
          errors.image && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.image })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "cat-name", children: "Category Name *" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "cat-name",
              value: form.name,
              onChange: (e) => setField("name", e.target.value),
              placeholder: "Enter category name"
            }
          ),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs(Label, { htmlFor: "cat-slug", children: [
              "Slug",
              !slugManuallyEdited.current && form.name && /* @__PURE__ */ jsx("span", { className: "ml-2 text-[10px] font-normal text-muted-foreground bg-muted px-1.5 py-0.5 rounded", children: "auto" })
            ] }),
            slugManuallyEdited.current && /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                onClick: handleResetSlug,
                className: "flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground transition-colors",
                children: [
                  /* @__PURE__ */ jsx(RefreshCw, { className: "h-3 w-3" }),
                  "Auto-generate"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "cat-slug",
              value: form.slug,
              onChange: handleSlugChange,
              placeholder: "category-slug",
              className: "font-mono text-sm"
            }
          ),
          errors.slug && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.slug })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { children: "Parent Category" }),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: form.parent_id?.toString() ?? "null",
              onValueChange: (val) => setField(
                "parent_id",
                val === "null" ? null : Number(val)
              ),
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { className: "w-full", children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "None (Root)" }) }),
                /* @__PURE__ */ jsxs(SelectContent, { children: [
                  /* @__PURE__ */ jsx(SelectItem, { value: "null", children: "None (Root)" }),
                  allCategories.filter(
                    (c) => c.id !== editingCategory?.id
                  ).map((c) => /* @__PURE__ */ jsx(
                    SelectItem,
                    {
                      value: c.id.toString(),
                      children: c.parent_id ? `↳ ${c.name}` : c.name
                    },
                    c.id
                  ))
                ] })
              ]
            }
          ),
          errors.parent_id && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.parent_id })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs(Label, { htmlFor: "cat-icon", children: [
            "Icon",
            " ",
            /* @__PURE__ */ jsx("span", { className: "text-[11px] text-muted-foreground font-normal", children: "(emoji or icon class, optional)" })
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "cat-icon",
              value: form.icon,
              onChange: (e) => setField("icon", e.target.value),
              placeholder: "e.g. 📦 or fa-tag"
            }
          ),
          errors.icon && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.icon })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "cat-active", children: "Active" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
              /* @__PURE__ */ jsx(
                Switch,
                {
                  id: "cat-active",
                  checked: form.is_active,
                  onCheckedChange: (v) => setField("is_active", v)
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: form.is_active ? "Yes" : "No" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "cat-order", children: "Display Order" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "cat-order",
                type: "number",
                min: 0,
                value: form.order,
                onChange: (e) => setField(
                  "order",
                  parseInt(e.target.value) || 0
                ),
                placeholder: "0"
              }
            ),
            errors.order && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.order })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          SeoFieldsSection,
          {
            values: {
              slug: form.slug,
              meta_title: form.meta_title,
              meta_description: form.meta_description,
              canonical_url: form.canonical_url,
              meta_robots: form.meta_robots,
              og_title: form.og_title,
              og_description: form.og_description,
              og_image: form.og_image
            },
            onChange: (field, val) => {
              if (field !== "slug") {
                setField(field, val);
              }
            },
            errors,
            fallbackTitle: form.name,
            pathPrefix: "/category/"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "outline",
            onClick: handleCloseDialog,
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsx(
          Button,
          {
            onClick: handleSubmit,
            disabled: processing,
            children: processing ? "Saving..." : editingCategory ? "Update" : "Create"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsx(
      AlertDialog,
      {
        open: isDeleteDialogOpen,
        onOpenChange: setIsDeleteDialogOpen,
        children: /* @__PURE__ */ jsxs(AlertDialogContent, { children: [
          /* @__PURE__ */ jsxs(AlertDialogHeader, { children: [
            /* @__PURE__ */ jsx(AlertDialogTitle, { children: "Are you sure?" }),
            /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This action cannot be undone. The category and all its sub-categories will be permanently deleted." })
          ] }),
          /* @__PURE__ */ jsxs(AlertDialogFooter, { children: [
            /* @__PURE__ */ jsx(AlertDialogCancel, { children: "Cancel" }),
            /* @__PURE__ */ jsx(AlertDialogAction, { onClick: handleDelete, children: "Delete" })
          ] })
        ] })
      }
    ),
    showScrollTop && /* @__PURE__ */ jsx(
      Button,
      {
        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
        size: "icon",
        className: "fixed bottom-20 right-4 md:hidden z-50 h-12 w-12 rounded-full shadow-lg",
        children: /* @__PURE__ */ jsx(ArrowUp, { className: "h-5 w-5" })
      }
    )
  ] }) });
};
export {
  Categories as default
};
