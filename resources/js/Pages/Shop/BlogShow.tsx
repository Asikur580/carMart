import React from "react";
import { Link } from "@inertiajs/react";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { SeoHead } from "@/components/seo/SeoHead";
import { ProductCard } from "@/components/shop/ProductCard";
import { Calendar, ChevronRight, User } from "lucide-react";

interface BlogShowProps {
    blog: {
        id: number;
        title: string;
        slug: string;
        category: string;
        excerpt?: string | null;
        content: string;
        featured_image?: string | null;
        published_at?: string | null;
        author?: { id: number; name: string } | null;
    };
    relatedPosts: any[];
    featuredProducts: any[];
}

const BlogShow = ({
    blog,
    relatedPosts = [],
    featuredProducts = [],
}: BlogShowProps) => {
    return (
        <ShopLayout>
            <SeoHead title={`${blog.title} | CarMart Blog`} />

            <article className="bg-background py-8 md:py-12">
                <div className="max-w-[100rem] mx-auto px-4 space-y-5">
                    <nav className="flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground overflow-x-auto whitespace-nowrap">
                        <Link href="/" className="hover:text-primary transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                        <Link
                            href={route("blog.index")}
                            className="hover:text-primary transition-colors"
                        >
                            Blog
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                        <span className="text-foreground font-semibold truncate">
                            {blog.title}
                        </span>
                    </nav>

                    <div className="bg-card rounded-2xl border border-border p-6 md:p-10 shadow-sm">
                        <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                            {blog.category}
                        </span>

                        <h1 className="text-2xl md:text-4xl font-extrabold text-foreground leading-tight tracking-tight mb-4">
                            {blog.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-muted-foreground mb-8 pb-6 border-b border-border">
                            <span className="flex items-center gap-1.5 font-medium">
                                <User className="h-4 w-4 text-primary" />
                                {blog.author?.name || "CarMart Editorial Team"}
                            </span>
                            {blog.published_at && (
                                <span className="flex items-center gap-1.5 font-medium">
                                    <Calendar className="h-4 w-4 text-primary" />
                                    {new Date(
                                        blog.published_at,
                                    ).toLocaleDateString()}
                                </span>
                            )}
                        </div>

                        {blog.featured_image && (
                            <div className="aspect-[16/9] md:aspect-[21/9] max-h-[540px] w-full rounded-xl overflow-hidden mb-8 border border-border bg-background">
                                <img
                                    src={blog.featured_image}
                                    alt={blog.title}
                                    width={1200}
                                    height={675}
                                    loading="eager"
                                    decoding="async"
                                    fetchPriority="high"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        <div
                            className="prose prose-slate max-w-none text-foreground leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />
                    </div>
                </div>
            </article>

            {featuredProducts.length > 0 && (
                <section className="bg-card py-10 border-t border-border">
                    <div className="max-w-[100rem] mx-auto px-4">
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">
                            Studio Picks
                        </span>
                        <h2 className="text-xl md:text-2xl font-extrabold tracking-tight text-foreground mb-6">
                            Recommended Products
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
                            {featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {relatedPosts.length > 0 && (
                <section className="bg-background py-10 border-t border-border">
                    <div className="max-w-[100rem] mx-auto px-4">
                        <h2 className="text-xl font-extrabold tracking-tight text-foreground mb-6">
                            Related Guides
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {relatedPosts.map((post) => (
                                <Link
                                    key={post.id}
                                    href={route("blog.show", post.slug)}
                                    className="p-5 rounded-2xl bg-card border border-border hover:border-primary transition-colors shadow-xs"
                                >
                                    <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                                        {post.category}
                                    </span>
                                    <h3 className="font-bold text-foreground mt-1.5 line-clamp-2">
                                        {post.title}
                                    </h3>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </ShopLayout>
    );
};

export default BlogShow;
