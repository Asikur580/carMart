import React from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";

interface Brand {
    id: number;
    name: string;
    logo?: string;
    slug: string;
}

interface PopularBrandsProps {
    brands?: Brand[];
}

export function PopularBrands({ brands = [] }: PopularBrandsProps) {
    if (!brands || brands.length === 0) {
        return null;
    }

    const displayBrands = brands.slice(0, 12);

    return (
        <section className="w-full bg-card py-10 md:py-12 border-y border-border">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                            Official Partners
                        </span>
                        <h2 className="text-xl md:text-2xl font-black text-foreground uppercase italic tracking-tight">
                            Trusted Auto Brands
                        </h2>
                    </div>
                    <Link
                        href={route("shop.all-brands")}
                        className="inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-primary hover:underline"
                    >
                        Explore All
                        <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
                    {displayBrands.map((brand) => (
                        <Link
                            key={brand.id}
                            href={route("shop.brand", brand.slug)}
                            className="group p-4 rounded-2xl border border-border bg-background/60 hover:bg-card hover:border-primary/40 hover:shadow-md transition-all flex flex-col items-center justify-center gap-2.5 text-center"
                        >
                            <div className="h-12 w-full flex items-center justify-center">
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
                                    width={80}
                                    height={48}
                                    loading="lazy"
                                    decoding="async"
                                    className="max-h-12 max-w-[90px] object-contain grayscale group-hover:grayscale-0 transition-all"
                                />
                            </div>
                            <span className="text-xs font-bold text-foreground group-hover:text-primary transition-colors truncate w-full">
                                {brand.name}
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
