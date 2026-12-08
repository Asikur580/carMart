import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { Search, ChevronUp, ChevronDown, Globe } from "lucide-react";
import { I as Input } from "./button-2vTAXPs7.js";
import { L as Label } from "./label-CNvk9rvV.js";
import { T as Textarea } from "./textarea-CG14nmNL.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D3ugfHV0.js";
const ROBOTS_OPTIONS = [
  { value: "index, follow", label: "Index, Follow (Default)" },
  { value: "noindex, follow", label: "Noindex, Follow" },
  { value: "index, nofollow", label: "Index, Nofollow" },
  { value: "noindex, nofollow", label: "Noindex, Nofollow" }
];
const toSlugPreview = (value) => value.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_]+/g, "-").replace(/^-+|-+$/g, "");
function SeoFieldsSection({
  values,
  onChange,
  errors = {},
  fallbackTitle,
  fallbackDescription = "",
  pathPrefix,
  showSlug = false,
  defaultOpen = false
}) {
  const [open, setOpen] = useState(defaultOpen);
  const previewTitle = values.meta_title.trim() || (fallbackTitle ? `${fallbackTitle} | CarMart` : "Page Title | CarMart");
  const previewSlug = values.slug?.trim() || toSlugPreview(fallbackTitle) || "sample-slug";
  const previewDesc = values.meta_description.trim() || fallbackDescription.replace(/<[^>]+>/g, " ").trim().slice(0, 160) || "Explore genuine car accessories and care products at the best price in Bangladesh on CarMart.";
  return /* @__PURE__ */ jsxs("div", { className: "bg-card rounded-lg border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((prev) => !prev),
        className: "w-full flex items-center justify-between px-4 py-3 text-left bg-muted/30 hover:bg-muted/50 transition-colors",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Search, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsx("span", { className: "font-semibold text-sm", children: "SEO & Social Metadata" }),
            /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground hidden sm:inline", children: "(Meta title, description, canonical, robots, OG tags)" })
          ] }),
          open ? /* @__PURE__ */ jsx(ChevronUp, { className: "h-4 w-4 text-muted-foreground" }) : /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4 text-muted-foreground" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxs("div", { className: "p-4 sm:p-5 space-y-4 border-t border-border", children: [
      /* @__PURE__ */ jsxs("div", { className: "p-3.5 rounded-md border border-border bg-background space-y-1", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsx(Globe, { className: "h-3.5 w-3.5" }),
          /* @__PURE__ */ jsxs("span", { children: [
            "https://carmart.bd",
            pathPrefix,
            previewSlug
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-base font-medium text-blue-600 dark:text-blue-400 leading-snug line-clamp-1", children: previewTitle }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground line-clamp-2", children: previewDesc })
      ] }),
      showSlug && /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsx(Label, { htmlFor: "seo-slug", children: "URL Slug (Optional)" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            id: "seo-slug",
            value: values.slug ?? "",
            onChange: (e) => onChange("slug", e.target.value),
            placeholder: "auto-generated-from-name"
          }
        ),
        errors.slug && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.slug })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsx(Label, { htmlFor: "seo-meta-title", children: "Meta Title" }),
            /* @__PURE__ */ jsxs(
              "span",
              {
                className: `text-xs ${values.meta_title.length > 60 ? "text-amber-600" : "text-muted-foreground"}`,
                children: [
                  values.meta_title.length,
                  "/60"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "seo-meta-title",
              value: values.meta_title,
              onChange: (e) => onChange("meta_title", e.target.value),
              placeholder: "Leave blank for auto-generated title"
            }
          ),
          errors.meta_title && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.meta_title })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "seo-meta-robots", children: "Meta Robots" }),
          /* @__PURE__ */ jsxs(
            Select,
            {
              value: values.meta_robots || "index, follow",
              onValueChange: (val) => onChange("meta_robots", val),
              children: [
                /* @__PURE__ */ jsx(SelectTrigger, { id: "seo-meta-robots", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
                /* @__PURE__ */ jsx(SelectContent, { children: ROBOTS_OPTIONS.map((opt) => /* @__PURE__ */ jsx(
                  SelectItem,
                  {
                    value: opt.value,
                    children: opt.label
                  },
                  opt.value
                )) })
              ]
            }
          ),
          errors.meta_robots && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.meta_robots })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "seo-meta-description", children: "Meta Description" }),
          /* @__PURE__ */ jsxs(
            "span",
            {
              className: `text-xs ${values.meta_description.length > 160 ? "text-amber-600" : "text-muted-foreground"}`,
              children: [
                values.meta_description.length,
                "/160"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsx(
          Textarea,
          {
            id: "seo-meta-description",
            rows: 2,
            value: values.meta_description,
            onChange: (e) => onChange("meta_description", e.target.value),
            placeholder: "Short compelling summary for Google search results"
          }
        ),
        errors.meta_description && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.meta_description })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsx(Label, { htmlFor: "seo-canonical-url", children: "Canonical URL (Optional)" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            id: "seo-canonical-url",
            type: "url",
            value: values.canonical_url,
            onChange: (e) => onChange("canonical_url", e.target.value),
            placeholder: "https://carmart.bd/..."
          }
        ),
        errors.canonical_url && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.canonical_url })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "seo-og-title", children: "Open Graph Title (Optional)" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "seo-og-title",
              value: values.og_title,
              onChange: (e) => onChange("og_title", e.target.value),
              placeholder: "Social share title"
            }
          ),
          errors.og_title && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.og_title })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsx(Label, { htmlFor: "seo-og-description", children: "Open Graph Description (Optional)" }),
          /* @__PURE__ */ jsx(
            Input,
            {
              id: "seo-og-description",
              value: values.og_description,
              onChange: (e) => onChange("og_description", e.target.value),
              placeholder: "Social share description"
            }
          ),
          errors.og_description && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.og_description })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsx(Label, { htmlFor: "seo-og-image", children: "Open Graph Image URL (Optional)" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            id: "seo-og-image",
            value: values.og_image ?? "",
            onChange: (e) => onChange("og_image", e.target.value),
            placeholder: "https://carmart.bd/storage/... or /storage/..."
          }
        ),
        errors.og_image && /* @__PURE__ */ jsx("p", { className: "text-xs text-red-500", children: errors.og_image })
      ] })
    ] })
  ] });
}
export {
  SeoFieldsSection as S
};
