import { jsx, jsxs } from "react/jsx-runtime";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { useForm, router } from "@inertiajs/react";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-Cu2A6tA2.js";
import { Pencil, Trash2, Plus, Search, ChevronLeft, ChevronRight, RefreshCw, ArrowUp } from "lucide-react";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-C1ooHH3B.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { B as Badge } from "./badge-B8ph6SKh.js";
import { useState, useEffect, useRef } from "react";
import { u as useToast } from "./use-toast-CULJV9c_.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
import { A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-5d5lxv_x.js";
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
import "@radix-ui/react-dialog";
import "@radix-ui/react-label";
import "@radix-ui/react-switch";
import "@radix-ui/react-scroll-area";
import "@radix-ui/react-select";
import "@radix-ui/react-alert-dialog";
import "axios";
const BrandCard = ({ brand, onEdit, onDelete }) => {
  const { user } = useAuth();
  return /* @__PURE__ */ jsx(Card, { className: "mb-3", children: /* @__PURE__ */ jsxs(CardContent, { className: "pt-4 pb-3", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsx("div", { className: "shrink-0", children: brand.logo ? /* @__PURE__ */ jsx(
        "img",
        {
          src: brand.logo,
          alt: brand.name,
          className: "w-14 h-14 object-cover rounded-lg shadow-sm border"
        }
      ) : /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-accent rounded-lg flex items-center justify-center text-[10px] text-muted-foreground border", children: "No Logo" }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0 space-y-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsx("h3", { className: "font-semibold text-base leading-tight", children: brand.name }),
          /* @__PURE__ */ jsx(
            Badge,
            {
              variant: brand.is_active ? "default" : "secondary",
              className: "text-[10px]",
              children: brand.is_active ? "Active" : "Inactive"
            }
          )
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground font-mono truncate", children: brand.slug }),
        brand.description && /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: brand.description })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex gap-2 mt-3", children: [
      user?.permissions?.includes("brand.update") && /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => onEdit(brand),
          className: "flex-1",
          children: [
            /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4 mr-2" }),
            "Edit"
          ]
        }
      ),
      user?.permissions?.includes("brand.delete") && /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          onClick: () => onDelete(brand.id),
          className: "flex-1",
          children: [
            /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4 mr-2" }),
            "Delete"
          ]
        }
      )
    ] })
  ] }) });
};
const toSlug = (value) => value.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/^-+|-+$/g, "");
const Brands = ({ initialBrands, filters }) => {
  useToast();
  const { user } = useAuth();
  const [brands, setBrands] = useState([]);
  useEffect(() => {
    if (initialBrands?.data) {
      setBrands(initialBrands.data);
    }
  }, [initialBrands]);
  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    slug: "",
    logo: null,
    description: "",
    is_active: true,
    order: 0,
    meta_title: "",
    meta_description: "",
    canonical_url: "",
    meta_robots: "index, follow",
    og_title: "",
    og_description: "",
    og_image: ""
  });
  const slugManuallyEdited = useRef(false);
  useEffect(() => {
    if (!slugManuallyEdited.current) {
      setData("slug", toSlug(data.name));
    }
  }, [data.name]);
  const handleSlugChange = (e) => {
    slugManuallyEdited.current = true;
    setData("slug", e.target.value);
  };
  const handleResetSlug = () => {
    slugManuallyEdited.current = false;
    setData("slug", toSlug(data.name));
  };
  const [previewUrl, setPreviewUrl] = useState(null);
  const [searchTerm, setSearchTerm] = useState(filters.search || "");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [deleteBrandId, setDeleteBrandId] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => {
      if (searchTerm !== (filters.search || "")) {
        router.get(
          "/brands",
          { search: searchTerm, per_page: filters.per_page },
          { preserveState: true, replace: true }
        );
      }
    }, 300);
    return () => clearTimeout(id);
  }, [searchTerm]);
  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const currentMeta = initialBrands.meta;
  const paginationLinks = initialBrands.links;
  const handleItemsPerPageChange = (value) => {
    router.get(
      "/brands",
      { search: searchTerm, per_page: value },
      { preserveState: true }
    );
  };
  const handlePageChange = (url) => {
    if (url) router.get(url, {}, { preserveState: true });
  };
  const handleOpenDialog = (brand) => {
    slugManuallyEdited.current = false;
    if (brand) {
      setEditingBrand(brand);
      setData({
        name: brand.name,
        slug: brand.slug,
        logo: null,
        description: brand.description ?? "",
        is_active: brand.is_active,
        order: brand.order,
        meta_title: brand.meta_title ?? "",
        meta_description: brand.meta_description ?? "",
        canonical_url: brand.canonical_url ?? "",
        meta_robots: brand.meta_robots ?? "index, follow",
        og_title: brand.og_title ?? "",
        og_description: brand.og_description ?? "",
        og_image: brand.og_image ?? ""
      });
      setPreviewUrl(brand.logo);
      slugManuallyEdited.current = true;
    } else {
      setEditingBrand(null);
      reset();
      setPreviewUrl(null);
    }
    setIsDialogOpen(true);
  };
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingBrand(null);
    reset();
    setPreviewUrl(null);
    slugManuallyEdited.current = false;
  };
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setData("logo", file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };
  const handleSubmit = () => {
    const payload = {
      name: data.name,
      slug: data.slug,
      description: data.description,
      is_active: data.is_active ? 1 : 0,
      order: data.order,
      meta_title: data.meta_title,
      meta_description: data.meta_description,
      canonical_url: data.canonical_url,
      meta_robots: data.meta_robots,
      og_title: data.og_title,
      og_description: data.og_description,
      og_image: data.og_image
    };
    if (data.logo instanceof File) {
      payload.logo = data.logo;
    }
    const options = {
      forceFormData: true,
      onSuccess: () => {
        handleCloseDialog();
      },
      onError: (err) => {
      }
    };
    if (editingBrand) {
      router.post(
        `/brands/${editingBrand.id}`,
        { ...payload, _method: "PUT" },
        options
      );
    } else {
      router.post("/brands", payload, options);
    }
  };
  const handleDelete = () => {
    if (deleteBrandId) {
      router.delete(`/brands/${deleteBrandId}`, {
        onSuccess: () => {
          setIsDeleteDialogOpen(false);
          setDeleteBrandId(null);
        },
        onError: () => {
        }
      });
    }
  };
  const openDeleteDialog = (id) => {
    setDeleteBrandId(id);
    setIsDeleteDialogOpen(true);
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-4 md:space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-2xl md:text-3xl font-bold", children: "Brands" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm md:text-base text-muted-foreground", children: "Manage your product brands" })
      ] }),
      user?.permissions?.includes("brand.create") && /* @__PURE__ */ jsxs(
        Button,
        {
          className: "w-full sm:w-auto",
          onClick: () => handleOpenDialog(),
          children: [
            /* @__PURE__ */ jsx(Plus, { className: "mr-2 h-4 w-4" }),
            "Add Brand"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxs(Card, { children: [
      /* @__PURE__ */ jsx(CardHeader, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
        /* @__PURE__ */ jsx(CardTitle, { className: "text-lg md:text-xl", children: "Brand List" }),
        /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-64", children: [
          /* @__PURE__ */ jsx(Search, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              placeholder: "Search brands...",
              className: "pl-10",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value)
            }
          )
        ] })
      ] }) }),
      /* @__PURE__ */ jsxs(CardContent, { children: [
        /* @__PURE__ */ jsx("div", { className: "md:hidden", children: brands.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-center py-8 text-muted-foreground", children: "No brands found" }) : brands.map((brand) => /* @__PURE__ */ jsx(
          BrandCard,
          {
            brand,
            onEdit: handleOpenDialog,
            onDelete: openDeleteDialog
          },
          brand.id
        )) }),
        /* @__PURE__ */ jsx("div", { className: "hidden md:block", children: /* @__PURE__ */ jsx("div", { className: "border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "max-h-[600px] overflow-y-auto", children: /* @__PURE__ */ jsxs(Table, { children: [
          /* @__PURE__ */ jsx(TableHeader, { className: "sticky top-0 bg-background z-10", children: /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableHead, { className: "w-[70px]", children: "Logo" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Brand Name" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Slug" }),
            /* @__PURE__ */ jsx(TableHead, { children: "Status" }),
            /* @__PURE__ */ jsx(TableHead, { className: "w-[60px] text-center", children: "Order" }),
            /* @__PURE__ */ jsx(TableHead, { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsx(TableBody, { children: brands.length === 0 ? /* @__PURE__ */ jsx(TableRow, { children: /* @__PURE__ */ jsx(
            TableCell,
            {
              colSpan: 6,
              className: "text-center py-8 text-muted-foreground",
              children: "No brands found"
            }
          ) }) : brands.map((brand) => /* @__PURE__ */ jsxs(TableRow, { children: [
            /* @__PURE__ */ jsx(TableCell, { children: brand.logo ? /* @__PURE__ */ jsx(
              "img",
              {
                src: brand.logo,
                alt: brand.name,
                className: "w-10 h-10 object-cover rounded shadow-sm"
              }
            ) : /* @__PURE__ */ jsx("div", { className: "w-10 h-10 bg-accent rounded flex items-center justify-center text-[10px] text-muted-foreground", children: "No Logo" }) }),
            /* @__PURE__ */ jsx(TableCell, { className: "font-medium", children: brand.name }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx("span", { className: "text-xs bg-muted px-2 py-0.5 rounded font-mono", children: brand.slug }) }),
            /* @__PURE__ */ jsx(TableCell, { children: /* @__PURE__ */ jsx(
              Badge,
              {
                variant: brand.is_active ? "default" : "secondary",
                children: brand.is_active ? "Active" : "Inactive"
              }
            ) }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-center text-sm", children: brand.order }),
            /* @__PURE__ */ jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-1", children: [
              user?.permissions?.includes(
                "brand.update"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => handleOpenDialog(
                    brand
                  ),
                  children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" })
                }
              ),
              user?.permissions?.includes(
                "brand.delete"
              ) && /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  onClick: () => openDeleteDialog(
                    brand.id
                  ),
                  children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" })
                }
              )
            ] }) })
          ] }, brand.id)) })
        ] }) }) }) }),
        /* @__PURE__ */ jsx("div", { className: "sticky bottom-0 bg-background border-t mt-4 pt-4 pb-2 z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-between gap-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs sm:text-sm text-muted-foreground", children: "Rows per page:" }),
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: currentMeta.per_page.toString(),
                onValueChange: handleItemsPerPageChange,
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { className: "w-[70px] h-8", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: "5", children: "5" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "10", children: "10" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "20", children: "20" }),
                    /* @__PURE__ */ jsx(SelectItem, { value: "50", children: "50" })
                  ] })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs sm:text-sm text-muted-foreground", children: currentMeta.total === 0 ? "No results" : `${currentMeta.from}-${currentMeta.to} of ${currentMeta.total}` }),
            /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1", children: paginationLinks.map((link, idx) => {
              const isPrev = idx === 0;
              const isNext = idx === paginationLinks.length - 1;
              if (isPrev) {
                return /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-8 w-8",
                    onClick: () => handlePageChange(
                      link.url
                    ),
                    disabled: !link.url,
                    children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" })
                  },
                  idx
                );
              }
              if (isNext) {
                return /* @__PURE__ */ jsx(
                  Button,
                  {
                    variant: "outline",
                    size: "icon",
                    className: "h-8 w-8",
                    onClick: () => handlePageChange(
                      link.url
                    ),
                    disabled: !link.url,
                    children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
                  },
                  idx
                );
              }
              if (link.label === "...") {
                return /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "px-2",
                    children: "..."
                  },
                  idx
                );
              }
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
        /* @__PURE__ */ jsx(DialogTitle, { children: editingBrand ? "Edit Brand" : "Add New Brand" }),
        /* @__PURE__ */ jsx(DialogDescription, { children: editingBrand ? "Update brand information" : "Enter brand details" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 py-2 max-h-[65vh] overflow-y-auto pr-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "name", children: "Brand Name *" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "name",
              value: data.name,
              onChange: (e) => setData("name", e.target.value),
              placeholder: "Enter brand name"
            }
          ),
          errors.name && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.name })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs(Label, { htmlFor: "slug", children: [
              "Slug",
              !slugManuallyEdited.current && data.name && /* @__PURE__ */ jsx("span", { className: "ml-2 text-[10px] font-normal text-muted-foreground bg-muted px-1.5 py-0.5 rounded", children: "auto" })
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
              id: "slug",
              value: data.slug,
              onChange: handleSlugChange,
              placeholder: "brand-slug",
              className: "font-mono text-sm"
            }
          ),
          errors.slug && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.slug })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "description", children: "Description" }),
          /* @__PURE__ */ jsx(
            Textarea,
            {
              id: "description",
              value: data.description,
              onChange: (e) => setData("description", e.target.value),
              placeholder: "Brand description (optional)",
              rows: 3
            }
          ),
          errors.description && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.description })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "logo", children: "Brand Logo" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3", children: [
            previewUrl && /* @__PURE__ */ jsx("div", { className: "relative w-24 h-24 rounded-lg overflow-hidden border bg-accent/20", children: /* @__PURE__ */ jsx(
              "img",
              {
                src: previewUrl,
                alt: "Preview",
                className: "w-full h-full object-cover"
              }
            ) }),
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "logo",
                type: "file",
                onChange: handleFileChange,
                accept: "image/*",
                className: "cursor-pointer"
              }
            ),
            /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-muted-foreground leading-snug", children: [
              "Recommended size:",
              " ",
              /* @__PURE__ */ jsx("span", { className: "font-medium text-foreground", children: "200 × 200 px" }),
              " ",
              "(square). Max",
              " ",
              /* @__PURE__ */ jsx("span", { className: "font-medium text-foreground", children: "2 MB" }),
              ". Accepted formats: JPG, PNG, SVG, WebP."
            ] })
          ] }),
          errors.logo && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.logo })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "is_active", children: "Active" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
              /* @__PURE__ */ jsx(
                Switch,
                {
                  id: "is_active",
                  checked: data.is_active,
                  onCheckedChange: (checked) => setData("is_active", checked)
                }
              ),
              /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: data.is_active ? "Yes" : "No" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "order", children: "Display Order" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                id: "order",
                type: "number",
                min: 0,
                value: data.order,
                onChange: (e) => setData(
                  "order",
                  parseInt(e.target.value) || 0
                ),
                placeholder: "0"
              }
            ),
            errors.order && /* @__PURE__ */ jsx("p", { className: "text-sm text-red-500", children: errors.order })
          ] })
        ] }),
        /* @__PURE__ */ jsx(
          SeoFieldsSection,
          {
            values: {
              slug: data.slug,
              meta_title: data.meta_title,
              meta_description: data.meta_description,
              canonical_url: data.canonical_url,
              meta_robots: data.meta_robots,
              og_title: data.og_title,
              og_description: data.og_description,
              og_image: data.og_image
            },
            onChange: (field, val) => {
              if (field !== "slug") {
                setData(field, val);
              }
            },
            errors,
            fallbackTitle: data.name,
            fallbackDescription: data.description,
            pathPrefix: "/brand/"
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
            children: processing ? "Saving..." : editingBrand ? "Update" : "Create"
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
            /* @__PURE__ */ jsx(AlertDialogDescription, { children: "This action cannot be undone. This will permanently delete the brand." })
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
        onClick: scrollToTop,
        size: "icon",
        className: "fixed bottom-20 right-4 md:hidden z-50 h-12 w-12 rounded-full shadow-lg",
        children: /* @__PURE__ */ jsx(ArrowUp, { className: "h-5 w-5" })
      }
    )
  ] }) });
};
export {
  Brands as default
};
