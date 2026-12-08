import React, { useState } from "react";
import { ChevronDown, ChevronUp, Globe, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export interface SeoFormValues {
    slug?: string;
    meta_title: string;
    meta_description: string;
    canonical_url: string;
    meta_robots: string;
    og_title: string;
    og_description: string;
    og_image?: string;
}

interface SeoFieldsSectionProps {
    values: SeoFormValues;
    onChange: (field: keyof SeoFormValues, value: string) => void;
    errors?: Record<string, string>;
    fallbackTitle: string;
    fallbackDescription?: string;
    pathPrefix: "/product/" | "/category/" | "/brand/" | "/blog/";
    showSlug?: boolean;
    defaultOpen?: boolean;
}

const ROBOTS_OPTIONS = [
    { value: "index, follow", label: "Index, Follow (Default)" },
    { value: "noindex, follow", label: "Noindex, Follow" },
    { value: "index, nofollow", label: "Index, Nofollow" },
    { value: "noindex, nofollow", label: "Noindex, Nofollow" },
];

const toSlugPreview = (value: string) =>
    value
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/[\s_]+/g, "-")
        .replace(/^-+|-+$/g, "");

export function SeoFieldsSection({
    values,
    onChange,
    errors = {},
    fallbackTitle,
    fallbackDescription = "",
    pathPrefix,
    showSlug = false,
    defaultOpen = false,
}: SeoFieldsSectionProps) {
    const [open, setOpen] = useState(defaultOpen);

    const previewTitle =
        values.meta_title.trim() ||
        (fallbackTitle ? `${fallbackTitle} | CarMart` : "Page Title | CarMart");
    const previewSlug =
        values.slug?.trim() || toSlugPreview(fallbackTitle) || "sample-slug";
    const previewDesc =
        values.meta_description.trim() ||
        fallbackDescription.replace(/<[^>]+>/g, " ").trim().slice(0, 160) ||
        "Explore genuine car accessories and care products at the best price in Bangladesh on CarMart.";

    return (
        <div className="bg-card rounded-lg border border-border overflow-hidden">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-4 py-3 text-left bg-muted/30 hover:bg-muted/50 transition-colors"
            >
                <div className="flex items-center gap-2">
                    <Search className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-sm">
                        SEO &amp; Social Metadata
                    </span>
                    <span className="text-xs text-muted-foreground hidden sm:inline">
                        (Meta title, description, canonical, robots, OG tags)
                    </span>
                </div>
                {open ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
            </button>

            {open && (
                <div className="p-4 sm:p-5 space-y-4 border-t border-border">
                    {/* Live SERP Preview */}
                    <div className="p-3.5 rounded-md border border-border bg-background space-y-1">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Globe className="h-3.5 w-3.5" />
                            <span>
                                https://carmart.bd{pathPrefix}
                                {previewSlug}
                            </span>
                        </div>
                        <p className="text-base font-medium text-blue-600 dark:text-blue-400 leading-snug line-clamp-1">
                            {previewTitle}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                            {previewDesc}
                        </p>
                    </div>

                    {showSlug && (
                        <div className="space-y-1.5">
                            <Label htmlFor="seo-slug">URL Slug (Optional)</Label>
                            <Input
                                id="seo-slug"
                                value={values.slug ?? ""}
                                onChange={(e) => onChange("slug", e.target.value)}
                                placeholder="auto-generated-from-name"
                            />
                            {errors.slug && (
                                <p className="text-xs text-red-500">
                                    {errors.slug}
                                </p>
                            )}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="seo-meta-title">
                                    Meta Title
                                </Label>
                                <span
                                    className={`text-xs ${
                                        values.meta_title.length > 60
                                            ? "text-amber-600"
                                            : "text-muted-foreground"
                                    }`}
                                >
                                    {values.meta_title.length}/60
                                </span>
                            </div>
                            <Input
                                id="seo-meta-title"
                                value={values.meta_title}
                                onChange={(e) =>
                                    onChange("meta_title", e.target.value)
                                }
                                placeholder="Leave blank for auto-generated title"
                            />
                            {errors.meta_title && (
                                <p className="text-xs text-red-500">
                                    {errors.meta_title}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="seo-meta-robots">Meta Robots</Label>
                            <Select
                                value={values.meta_robots || "index, follow"}
                                onValueChange={(val) =>
                                    onChange("meta_robots", val)
                                }
                            >
                                <SelectTrigger id="seo-meta-robots">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {ROBOTS_OPTIONS.map((opt) => (
                                        <SelectItem
                                            key={opt.value}
                                            value={opt.value}
                                        >
                                            {opt.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            {errors.meta_robots && (
                                <p className="text-xs text-red-500">
                                    {errors.meta_robots}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="seo-meta-description">
                                Meta Description
                            </Label>
                            <span
                                className={`text-xs ${
                                    values.meta_description.length > 160
                                        ? "text-amber-600"
                                        : "text-muted-foreground"
                                }`}
                            >
                                {values.meta_description.length}/160
                            </span>
                        </div>
                        <Textarea
                            id="seo-meta-description"
                            rows={2}
                            value={values.meta_description}
                            onChange={(e) =>
                                onChange("meta_description", e.target.value)
                            }
                            placeholder="Short compelling summary for Google search results"
                        />
                        {errors.meta_description && (
                            <p className="text-xs text-red-500">
                                {errors.meta_description}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="seo-canonical-url">
                            Canonical URL (Optional)
                        </Label>
                        <Input
                            id="seo-canonical-url"
                            type="url"
                            value={values.canonical_url}
                            onChange={(e) =>
                                onChange("canonical_url", e.target.value)
                            }
                            placeholder="https://carmart.bd/..."
                        />
                        {errors.canonical_url && (
                            <p className="text-xs text-red-500">
                                {errors.canonical_url}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label htmlFor="seo-og-title">
                                Open Graph Title (Optional)
                            </Label>
                            <Input
                                id="seo-og-title"
                                value={values.og_title}
                                onChange={(e) =>
                                    onChange("og_title", e.target.value)
                                }
                                placeholder="Social share title"
                            />
                            {errors.og_title && (
                                <p className="text-xs text-red-500">
                                    {errors.og_title}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="seo-og-description">
                                Open Graph Description (Optional)
                            </Label>
                            <Input
                                id="seo-og-description"
                                value={values.og_description}
                                onChange={(e) =>
                                    onChange("og_description", e.target.value)
                                }
                                placeholder="Social share description"
                            />
                            {errors.og_description && (
                                <p className="text-xs text-red-500">
                                    {errors.og_description}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="seo-og-image">
                            Open Graph Image URL (Optional)
                        </Label>
                        <Input
                            id="seo-og-image"
                            value={values.og_image ?? ""}
                            onChange={(e) =>
                                onChange("og_image", e.target.value)
                            }
                            placeholder="https://carmart.bd/storage/... or /storage/..."
                        />
                        {errors.og_image && (
                            <p className="text-xs text-red-500">
                                {errors.og_image}
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
