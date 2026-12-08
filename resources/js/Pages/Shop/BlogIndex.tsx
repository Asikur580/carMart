import React from "react";
import { Link } from "@inertiajs/react";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { SeoHead } from "@/components/seo/SeoHead";
import { BookOpen, Calendar, ChevronRight, User } from "lucide-react";

interface BlogPost {
    id: number;
    title: string;
    slug: string;
    category: string;
    excerpt?: string | null;
    featured_image?: string | null;
    published_at?: string | null;
    author?: { id: number; name: string } | null;
}

interface BlogIndexProps {
    blogs: {
        data: BlogPost[];
        links: { url: string | null; label: string; active: boolean }[];
        total: number;
    };
    categories: string[];
    activeCategory?: string;
}

const BlogIndex = ({ blogs, categories = [], activeCategory = "" }: BlogIndexProps) => {
    return (
        <ShopLayout>
            <SeoHead title="Car Care Guides & Blog | CarMart" />

            <div className="bg-[#F8F9FA] py-8 border-b">
                <div className="max-w-[100rem] mx-auto px-4">
                    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Link href="/" className="hover:text-primary">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-foreground font-medium">
                            Blog &amp; Buying Guides
                        </span>
                    </nav>
                    <h1 className="text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tighter">
                        Car Care Guides &amp; Buying Advice
                    </h1>
                    <p className="text-muted-foreground font-medium mt-1 max-w-3xl">
                        Helpful comparisons, installation tips, and product buying guides for car owners in Bangladesh.
                    </p>

                    {categories.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-5">
                            <Link
                                href={route("blog.index")}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                                    !activeCategory
                                        ? "bg-primary text-white border-primary"
                                        : "bg-card text-foreground border-border hover:border-primary"
                                }`}
                            >
                                All Guides
                            </Link>
                            {categories.map((cat) => (
                                <Link
                                    key={cat}
                                    href={`${route("blog.index")}?category=${encodeURIComponent(cat)}`}
                                    className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                                        activeCategory === cat
                                            ? "bg-primary text-white border-primary"
                                            : "bg-card text-foreground border-border hover:border-primary"
                                    }`}
                                >
                                    {cat}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="py-10 md:py-14 bg-card">
                <div className="max-w-[100rem] mx-auto px-4">
                    {blogs.data.length === 0 ? (
                        <div className="text-center py-16 border border-dashed rounded-2xl">
                            <BookOpen className="h-12 w-12 text-muted-foreground/40 mx-auto mb-3" />
                            <h2 className="text-xl font-bold text-foreground">
                                No articles published yet
                            </h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                Check back soon for buying guides and car maintenance articles.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {blogs.data.map((post) => (
                                <Link
                                    key={post.id}
                                    href={route("blog.show", post.slug)}
                                    className="group rounded-2xl border border-border overflow-hidden bg-background hover:shadow-lg transition-all flex flex-col"
                                >
                                    <div className="aspect-[16/9] bg-muted overflow-hidden">
                                        <img
                                            src={
                                                post.featured_image ||
                                                "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"
                                            }
                                            alt={post.title}
                                            width={640}
                                            height={360}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-5 flex-1 flex flex-col">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-primary mb-2">
                                            {post.category}
                                        </span>
                                        <h2 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                                            {post.title}
                                        </h2>
                                        {post.excerpt && (
                                            <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-1">
                                                {post.excerpt}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border mt-auto">
                                            <span className="flex items-center gap-1">
                                                <User className="h-3.5 w-3.5" />
                                                {post.author?.name || "CarMart Team"}
                                            </span>
                                            {post.published_at && (
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3.5 w-3.5" />
                                                    {new Date(post.published_at).toLocaleDateString()}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}

                    {blogs.links && blogs.links.length > 3 && (
                        <div className="flex justify-center gap-2 mt-10 flex-wrap">
                            {blogs.links.map((link, idx) =>
                                link.url ? (
                                    <Link
                                        key={idx}
                                        href={link.url}
                                        className={`px-3.5 py-2 rounded-lg text-sm font-bold border ${
                                            link.active
                                                ? "bg-primary text-white border-primary"
                                                : "bg-background text-foreground border-border hover:border-primary"
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ) : (
                                    <span
                                        key={idx}
                                        className="px-3.5 py-2 rounded-lg text-sm text-muted-foreground border border-border opacity-50"
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ),
                            )}
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
};

export default BlogIndex;
