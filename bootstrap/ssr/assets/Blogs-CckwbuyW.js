import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { router } from "@inertiajs/react";
import { D as DashboardLayout } from "./DashboardLayout-BpoGp2h7.js";
import { B as Button, I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Switch } from "./switch-DeW0MHDm.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, f as DialogDescription, d as DialogFooter } from "./dialog-BOgEMPGl.js";
import { S as SeoFieldsSection } from "./SeoFieldsSection-B2y-BtXU.js";
import { R as RichTextEditor } from "./RichTextEditor-CbnzbuAu.js";
import { BookOpen, Plus, Search, Edit, Trash2 } from "lucide-react";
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
import "@radix-ui/react-dialog";
import "./select-D3ugfHV0.js";
import "@radix-ui/react-select";
import "react-quill";
const emptyForm = {
  title: "",
  slug: "",
  category: "Buying Guide",
  excerpt: "",
  content: "",
  featured_image: null,
  is_published: true,
  meta_title: "",
  meta_description: "",
  canonical_url: "",
  meta_robots: "index, follow",
  og_title: "",
  og_description: "",
  og_image: ""
};
function Blogs({ blogs, filters }) {
  const [search, setSearch] = useState(filters?.search || "");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [errors, setErrors] = useState({});
  const [processing, setProcessing] = useState(false);
  const openModal = (post) => {
    setErrors({});
    if (post) {
      setEditing(post);
      setForm({
        title: post.title,
        slug: post.slug,
        category: post.category,
        excerpt: post.excerpt ?? "",
        content: post.content,
        featured_image: null,
        is_published: post.is_published,
        meta_title: post.meta_title ?? "",
        meta_description: post.meta_description ?? "",
        canonical_url: post.canonical_url ?? "",
        meta_robots: post.meta_robots ?? "index, follow",
        og_title: post.og_title ?? "",
        og_description: post.og_description ?? "",
        og_image: post.og_image ?? ""
      });
    } else {
      setEditing(null);
      setForm({ ...emptyForm });
    }
    setOpen(true);
  };
  const handleSubmit = () => {
    setProcessing(true);
    const payload = {
      title: form.title,
      slug: form.slug,
      category: form.category,
      excerpt: form.excerpt,
      content: form.content,
      is_published: form.is_published ? 1 : 0,
      meta_title: form.meta_title,
      meta_description: form.meta_description,
      canonical_url: form.canonical_url,
      meta_robots: form.meta_robots,
      og_title: form.og_title,
      og_description: form.og_description,
      og_image: form.og_image
    };
    if (form.featured_image instanceof File) {
      payload.featured_image = form.featured_image;
    }
    const options = {
      forceFormData: true,
      onSuccess: () => {
        setProcessing(false);
        setOpen(false);
      },
      onError: (errs) => {
        setProcessing(false);
        setErrors(errs);
      }
    };
    if (editing) {
      router.post(`/admin/blogs/${editing.id}`, { ...payload, _method: "PUT" }, options);
    } else {
      router.post("/admin/blogs", payload, options);
    }
  };
  return /* @__PURE__ */ jsx(DashboardLayout, { children: /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h1", { className: "text-2xl font-bold flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(BookOpen, { className: "h-6 w-6 text-primary" }),
          "Blog & Buying Guides"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Publish SEO buying guides, product comparisons, and car care articles." })
      ] }),
      /* @__PURE__ */ jsxs(Button, { onClick: () => openModal(), children: [
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4 mr-2" }),
        " New Article"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex gap-2 max-w-sm", children: [
      /* @__PURE__ */ jsx(
        Input,
        {
          value: search,
          onChange: (e) => setSearch(e.target.value),
          placeholder: "Search articles..."
        }
      ),
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "outline",
          onClick: () => router.get("/admin/blogs", { search }, { preserveState: true }),
          children: /* @__PURE__ */ jsx(Search, { className: "h-4 w-4" })
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "bg-card border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm text-left", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-muted/50 border-b", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Title" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Category" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold", children: "Status" }),
        /* @__PURE__ */ jsx("th", { className: "p-3 font-semibold text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsx("tbody", { children: blogs.data.length === 0 ? /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: 4, className: "p-6 text-center text-muted-foreground", children: "No articles created yet." }) }) : blogs.data.map((post) => /* @__PURE__ */ jsxs("tr", { className: "border-b last:border-0", children: [
        /* @__PURE__ */ jsxs("td", { className: "p-3", children: [
          /* @__PURE__ */ jsx("div", { className: "font-medium", children: post.title }),
          /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
            "/blog/",
            post.slug
          ] })
        ] }),
        /* @__PURE__ */ jsx("td", { className: "p-3", children: post.category }),
        /* @__PURE__ */ jsx("td", { className: "p-3", children: /* @__PURE__ */ jsx(
          "span",
          {
            className: `px-2 py-0.5 rounded-full text-xs font-medium ${post.is_published ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"}`,
            children: post.is_published ? "Published" : "Draft"
          }
        ) }),
        /* @__PURE__ */ jsxs("td", { className: "p-3 text-right space-x-2", children: [
          /* @__PURE__ */ jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => openModal(post),
              children: /* @__PURE__ */ jsx(Edit, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ jsx(
            Button,
            {
              variant: "destructive",
              size: "sm",
              onClick: () => router.delete(`/admin/blogs/${post.id}`),
              children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ] }, post.id)) })
    ] }) }),
    /* @__PURE__ */ jsx(Dialog, { open, onOpenChange: setOpen, children: /* @__PURE__ */ jsxs(DialogContent, { className: "max-w-3xl", children: [
      /* @__PURE__ */ jsxs(DialogHeader, { children: [
        /* @__PURE__ */ jsx(DialogTitle, { children: editing ? "Edit Article" : "Create Article" }),
        /* @__PURE__ */ jsx(DialogDescription, { children: "Write content and configure SEO metadata for Google Search." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4 max-h-[70vh] overflow-y-auto pr-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsx(Label, { children: "Title *" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: form.title,
                onChange: (e) => setForm((p) => ({ ...p, title: e.target.value }))
              }
            ),
            errors.title && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.title })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsx(Label, { children: "Category *" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                value: form.category,
                onChange: (e) => setForm((p) => ({ ...p, category: e.target.value })),
                placeholder: "Buying Guide / Comparison / How-to"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsx(Label, { children: "Excerpt" }),
          /* @__PURE__ */ jsx(
            Textarea,
            {
              rows: 2,
              value: form.excerpt,
              onChange: (e) => setForm((p) => ({ ...p, excerpt: e.target.value }))
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsx(Label, { children: "Content *" }),
          /* @__PURE__ */ jsx(
            RichTextEditor,
            {
              value: form.content,
              onChange: (val) => setForm((p) => ({ ...p, content: val }))
            }
          ),
          errors.content && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.content })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 items-center", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsx(Label, { children: "Featured Image" }),
            /* @__PURE__ */ jsx(
              Input,
              {
                type: "file",
                accept: "image/*",
                onChange: (e) => setForm((p) => ({
                  ...p,
                  featured_image: e.target.files?.[0] || null
                }))
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pt-5", children: [
            /* @__PURE__ */ jsx(
              Switch,
              {
                checked: form.is_published,
                onCheckedChange: (v) => setForm((p) => ({ ...p, is_published: v }))
              }
            ),
            /* @__PURE__ */ jsx(Label, { children: "Published" })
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
            onChange: (field, val) => setForm((p) => ({ ...p, [field]: val })),
            errors,
            fallbackTitle: form.title,
            fallbackDescription: form.excerpt || form.content,
            pathPrefix: "/blog/",
            showSlug: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "outline", onClick: () => setOpen(false), children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { onClick: handleSubmit, disabled: processing, children: processing ? "Saving..." : editing ? "Update" : "Publish" })
      ] })
    ] }) })
  ] }) });
}
export {
  Blogs as default
};
