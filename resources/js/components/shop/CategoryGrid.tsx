import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

interface CategoryGridProps {
    categories: any[];
}

const FALLBACK_IMAGES = [
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=900&h=700",
    "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600&h=450",
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=600&h=450",
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=600&h=450",
    "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&q=80&w=600&h=450",
];

function resolveCategoryImage(cat: any, index: number): string {
    if (!cat.image) {
        return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
    }
    if (cat.image.startsWith("http") || cat.image.startsWith("/storage/")) {
        return cat.image;
    }
    return `/storage/${cat.image}`;
}

export function CategoryGrid({ categories = [] }: CategoryGridProps) {
    if (!categories || categories.length === 0) {
        return null;
    }

    const featured = categories[0];
    const secondary = categories.slice(1, 5);
    const extraCategories = categories.slice(5, 11);

    return (
        <section className="w-full bg-background py-10 md:py-14">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                    <div>
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">
                            Curated Collections
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight mt-1">
                            Shop by Category
                        </h2>
                    </div>
                    <Link
                        href={route("shop.new-arrivals")}
                        className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-foreground hover:text-primary transition-colors"
                    >
                        Explore All Products
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
                    {/* Featured Large Category Card */}
                    <Link
                        href={route("shop.category", featured.slug)}
                        className="lg:col-span-5 group relative min-h-[260px] lg:min-h-[380px] rounded-3xl overflow-hidden border border-border bg-[#111315] shadow-sm"
                    >
                        <img
                            src={resolveCategoryImage(featured, 0)}
                            alt={featured.name}
                            width={900}
                            height={700}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                            <div>
                                <span className="inline-block px-2.5 py-1 rounded-full bg-primary text-white text-[10px] font-black uppercase tracking-wider mb-2">
                                    Featured
                                </span>
                                <h3 className="text-2xl md:text-3xl font-black text-white uppercase italic leading-tight">
                                    {featured.name}
                                </h3>
                                {typeof featured.products_count === "number" && (
                                    <p className="text-xs text-white/75 font-medium mt-1">
                                        {featured.products_count} Products Available
                                    </p>
                                )}
                            </div>
                            <span className="w-10 h-10 rounded-full bg-white text-[#111315] group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                                <ArrowRight className="h-4 w-4" />
                            </span>
                        </div>
                    </Link>

                    {/* Right 2x2 Secondary Category Cards */}
                    {secondary.length > 0 && (
                        <div className="lg:col-span-7 grid grid-cols-2 gap-4 md:gap-5">
                            {secondary.map((cat, idx) => (
                                <Link
                                    key={cat.id}
                                    href={route("shop.category", cat.slug)}
                                    className="group relative min-h-[160px] sm:min-h-[180px] rounded-2xl overflow-hidden border border-border bg-[#111315] shadow-sm"
                                >
                                    <img
                                        src={resolveCategoryImage(cat, idx + 1)}
                                        alt={cat.name}
                                        width={600}
                                        height={450}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                                        <div className="min-w-0">
                                            <h3 className="text-base sm:text-lg font-black text-white uppercase italic truncate">
                                                {cat.name}
                                            </h3>
                                            {typeof cat.products_count === "number" && (
                                                <p className="text-[11px] text-white/75 font-medium">
                                                    {cat.products_count} Items
                                                </p>
                                            )}
                                        </div>
                                        <ArrowRight className="h-4 w-4 text-white/80 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                {/* Additional Category Pills for Deep Internal Linking */}
                {extraCategories.length > 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                        {extraCategories.map((cat) => (
                            <Link
                                key={cat.id}
                                href={route("shop.category", cat.slug)}
                                className="px-4 py-2 rounded-full bg-card border border-border text-xs font-bold text-foreground hover:border-primary hover:text-primary transition-colors"
                            >
                                {cat.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
