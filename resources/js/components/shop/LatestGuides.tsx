import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, BookOpen, Calendar, User } from "lucide-react";

interface BlogSummary {
    id: number;
    title: string;
    slug: string;
    category: string;
    excerpt?: string | null;
    featured_image?: string | null;
    published_at?: string | null;
    author?: { id: number; name: string } | null;
}

interface LatestGuidesProps {
    blogs?: BlogSummary[];
}

export function LatestGuides({ blogs = [] }: LatestGuidesProps) {
    return (
        <section className="w-full bg-background py-12 md:py-16">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">
                            Car Care &amp; Buying Advice
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight mt-1">
                            Latest Guides &amp; Reviews
                        </h2>
                    </div>
                    <Link
                        href={route("blog.index")}
                        className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline"
                    >
                        Read All Guides
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                {blogs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {blogs.map((post) => (
                            <Link
                                key={post.id}
                                href={route("blog.show", post.slug)}
                                className="group rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg hover:border-primary/30 transition-all flex flex-col"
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
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">
                                        {post.category}
                                    </span>
                                    <h3 className="text-base md:text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                                        {post.title}
                                    </h3>
                                    {post.excerpt && (
                                        <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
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
                ) : (
                    <div className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-accent text-primary flex items-center justify-center shrink-0">
                                <BookOpen className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-foreground">
                                    Explore Car Care &amp; Accessory Buying Guides
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                    Learn how to choose dash cams, LED upgrades, and ceramic protection in Bangladesh.
                                </p>
                            </div>
                        </div>
                        <Link
                            href={route("blog.index")}
                            className="px-5 py-2.5 rounded-xl bg-[#111315] hover:bg-primary text-white text-xs font-black uppercase tracking-wider transition-colors shrink-0"
                        >
                            Visit Blog
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
}
