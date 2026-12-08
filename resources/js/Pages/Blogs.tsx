import React, { useState } from "react";
import { router } from "@inertiajs/react";
import { DashboardLayout } from "@/Layouts/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { SeoFieldsSection } from "@/components/seo/SeoFieldsSection";
import RichTextEditor from "@/components/ui/RichTextEditor";
import { BookOpen, Edit, Plus, Search, Trash2 } from "lucide-react";

interface BlogRecord {
    id: number;
    title: string;
    slug: string;
    category: string;
    excerpt: string | null;
    content: string;
    featured_image: string | null;
    is_published: boolean;
    published_at: string | null;
    meta_title?: string | null;
    meta_description?: string | null;
    canonical_url?: string | null;
    meta_robots?: string | null;
    og_title?: string | null;
    og_description?: string | null;
    og_image?: string | null;
}

interface BlogsProps {
    blogs: { data: BlogRecord[]; total: number };
    filters: { search?: string };
}

const emptyForm = {
    title: "",
    slug: "",
    category: "Buying Guide",
    excerpt: "",
    content: "",
    featured_image: null as File | null,
    is_published: true,
    meta_title: "",
    meta_description: "",
    canonical_url: "",
    meta_robots: "index, follow",
    og_title: "",
    og_description: "",
    og_image: "",
};

export default function Blogs({ blogs, filters }: BlogsProps) {
    const [search, setSearch] = useState(filters?.search || "");
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<BlogRecord | null>(null);
    const [form, setForm] = useState({ ...emptyForm });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [processing, setProcessing] = useState(false);

    const openModal = (post?: BlogRecord) => {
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
                og_image: post.og_image ?? "",
            });
        } else {
            setEditing(null);
            setForm({ ...emptyForm });
        }
        setOpen(true);
    };

    const handleSubmit = () => {
        setProcessing(true);
        const payload: Record<string, any> = {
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
            og_image: form.og_image,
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
            onError: (errs: Record<string, string>) => {
                setProcessing(false);
                setErrors(errs);
            },
        };

        if (editing) {
            router.post(`/admin/blogs/${editing.id}`, { ...payload, _method: "PUT" }, options);
        } else {
            router.post("/admin/blogs", payload, options);
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-2">
                            <BookOpen className="h-6 w-6 text-primary" />
                            Blog &amp; Buying Guides
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Publish SEO buying guides, product comparisons, and car care articles.
                        </p>
                    </div>
                    <Button onClick={() => openModal()}>
                        <Plus className="h-4 w-4 mr-2" /> New Article
                    </Button>
                </div>

                <div className="flex gap-2 max-w-sm">
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search articles..."
                    />
                    <Button
                        variant="outline"
                        onClick={() => router.get("/admin/blogs", { search }, { preserveState: true })}
                    >
                        <Search className="h-4 w-4" />
                    </Button>
                </div>

                <div className="bg-card border rounded-lg overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-muted/50 border-b">
                            <tr>
                                <th className="p-3 font-semibold">Title</th>
                                <th className="p-3 font-semibold">Category</th>
                                <th className="p-3 font-semibold">Status</th>
                                <th className="p-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {blogs.data.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-6 text-center text-muted-foreground">
                                        No articles created yet.
                                    </td>
                                </tr>
                            ) : (
                                blogs.data.map((post) => (
                                    <tr key={post.id} className="border-b last:border-0">
                                        <td className="p-3">
                                            <div className="font-medium">{post.title}</div>
                                            <div className="text-xs text-muted-foreground">
                                                /blog/{post.slug}
                                            </div>
                                        </td>
                                        <td className="p-3">{post.category}</td>
                                        <td className="p-3">
                                            <span
                                                className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                                    post.is_published
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-gray-100 text-gray-600"
                                                }`}
                                            >
                                                {post.is_published ? "Published" : "Draft"}
                                            </span>
                                        </td>
                                        <td className="p-3 text-right space-x-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => openModal(post)}
                                            >
                                                <Edit className="h-3.5 w-3.5" />
                                            </Button>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() =>
                                                    router.delete(`/admin/blogs/${post.id}`)
                                                }
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogContent className="max-w-3xl">
                        <DialogHeader>
                            <DialogTitle>
                                {editing ? "Edit Article" : "Create Article"}
                            </DialogTitle>
                            <DialogDescription>
                                Write content and configure SEO metadata for Google Search.
                            </DialogDescription>
                        </DialogHeader>

                        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label>Title *</Label>
                                    <Input
                                        value={form.title}
                                        onChange={(e) =>
                                            setForm((p) => ({ ...p, title: e.target.value }))
                                        }
                                    />
                                    {errors.title && (
                                        <p className="text-xs text-red-500">{errors.title}</p>
                                    )}
                                </div>
                                <div className="space-y-1.5">
                                    <Label>Category *</Label>
                                    <Input
                                        value={form.category}
                                        onChange={(e) =>
                                            setForm((p) => ({ ...p, category: e.target.value }))
                                        }
                                        placeholder="Buying Guide / Comparison / How-to"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <Label>Excerpt</Label>
                                <Textarea
                                    rows={2}
                                    value={form.excerpt}
                                    onChange={(e) =>
                                        setForm((p) => ({ ...p, excerpt: e.target.value }))
                                    }
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label>Content *</Label>
                                <RichTextEditor
                                    value={form.content}
                                    onChange={(val) =>
                                        setForm((p) => ({ ...p, content: val }))
                                    }
                                />
                                {errors.content && (
                                    <p className="text-xs text-red-500">{errors.content}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                                <div className="space-y-1.5">
                                    <Label>Featured Image</Label>
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) =>
                                            setForm((p) => ({
                                                ...p,
                                                featured_image: e.target.files?.[0] || null,
                                            }))
                                        }
                                    />
                                </div>
                                <div className="flex items-center gap-2 pt-5">
                                    <Switch
                                        checked={form.is_published}
                                        onCheckedChange={(v) =>
                                            setForm((p) => ({ ...p, is_published: v }))
                                        }
                                    />
                                    <Label>Published</Label>
                                </div>
                            </div>

                            <SeoFieldsSection
                                values={{
                                    slug: form.slug,
                                    meta_title: form.meta_title,
                                    meta_description: form.meta_description,
                                    canonical_url: form.canonical_url,
                                    meta_robots: form.meta_robots,
                                    og_title: form.og_title,
                                    og_description: form.og_description,
                                    og_image: form.og_image,
                                }}
                                onChange={(field, val) =>
                                    setForm((p) => ({ ...p, [field]: val }))
                                }
                                errors={errors}
                                fallbackTitle={form.title}
                                fallbackDescription={form.excerpt || form.content}
                                pathPrefix="/blog/"
                                showSlug
                            />
                        </div>

                        <DialogFooter>
                            <Button variant="outline" onClick={() => setOpen(false)}>
                                Cancel
                            </Button>
                            <Button onClick={handleSubmit} disabled={processing}>
                                {processing ? "Saving..." : editing ? "Update" : "Publish"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </DashboardLayout>
    );
}
