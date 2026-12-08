import React, { useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { Input } from "@/components/ui/input";
import { ArrowRight, Award, ChevronRight, Search } from "lucide-react";

interface Brand {
    id: number;
    name: string;
    logo?: string;
    slug: string;
    description?: string | null;
    products_count?: number;
}

interface BrandsPageProps {
    brands: Brand[];
}

const BrandsPage = ({ brands = [] }: BrandsPageProps) => {
    const [search, setSearch] = useState("");

    const filteredBrands = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q) return brands;
        return brands.filter((b) => b.name.toLowerCase().includes(q));
    }, [brands, search]);

    return (
        <ShopLayout>
            <SeoHead title="Official Partners | CarMart" />

            {/* Obsidian Studio Header */}
            <section className="bg-[#111315] text-white py-10 md:py-14 border-b border-white/10 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-20 right-0 w-80 h-80 bg-primary/15 rounded-full blur-3xl" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8 relative z-10">
                    <nav className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-4">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-white font-semibold">All Brands</span>
                    </nav>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-primary">
                                <Award className="h-3.5 w-3.5" />
                                Official Partners ({brands.length})
                            </span>
                            <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tight">
                                Trusted Automotive{" "}
                                <span className="text-primary">Brands</span>
                            </h1>
                            <p className="text-white/70 text-sm md:text-base max-w-2xl">
                                Explore genuine car accessories, lighting, dash cameras, and detailing care from global brands available in Bangladesh.
                            </p>
                        </div>

                        <div className="relative w-full md:w-80">
                            <Search className="h-4 w-4 text-white/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <Input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Filter brands by name..."
                                className="pl-10 h-11 bg-white/5 border-white/15 text-white placeholder:text-white/45 rounded-xl focus-visible:ring-primary"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Platinum Grid */}
            <section className="py-10 md:py-14 bg-background min-h-[50vh]">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                    {filteredBrands.length === 0 ? (
                        <div className="text-center py-16 bg-card rounded-3xl border border-dashed border-border">
                            <p className="text-lg font-bold text-foreground">
                                No matching brands found
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                                Try clearing your search filter to view all partners.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
                            {filteredBrands.map((brand) => (
                                <Link
                                    key={brand.id}
                                    href={route("shop.brand", brand.slug)}
                                    className="group bg-card rounded-2xl border border-border p-5 hover:border-primary/40 hover:shadow-lg transition-all flex flex-col justify-between gap-4"
                                >
                                    <div className="h-24 w-full rounded-xl bg-background/70 border border-border/60 flex items-center justify-center p-4 overflow-hidden">
                                        <img
                                            src={
                                                brand.logo
                                                    ? brand.logo.startsWith("http") ||
                                                      brand.logo.startsWith("/storage/")
                                                        ? brand.logo
                                                        : `/storage/${brand.logo}`
                                                    : `https://ui-avatars.com/api/?name=${encodeURIComponent(brand.name)}&background=f4f5f7&color=dc2626&bold=true`
                                            }
                                            alt={brand.name}
                                            width={120}
                                            height={80}
                                            loading="lazy"
                                            decoding="async"
                                            className="max-h-16 max-w-full object-contain grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-300"
                                        />
                                    </div>

                                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/60">
                                        <div className="min-w-0">
                                            <h2 className="text-sm md:text-base font-black text-foreground group-hover:text-primary transition-colors uppercase tracking-tight truncate">
                                                {brand.name}
                                            </h2>
                                            {typeof brand.products_count === "number" && (
                                                <p className="text-[11px] text-muted-foreground font-medium">
                                                    {brand.products_count} Products
                                                </p>
                                            )}
                                        </div>
                                        <span className="w-8 h-8 rounded-full bg-background group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors shrink-0">
                                            <ArrowRight className="h-4 w-4" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </ShopLayout>
    );
};

export default BrandsPage;
