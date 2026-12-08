import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "./ProductCard";

interface CuratedProductsProps {
    newArrivals?: any[];
    flashSaleProducts?: any[];
    youMayLike?: any[];
}

type TabKey = "new" | "deals" | "popular";

export function CuratedProducts({
    newArrivals = [],
    flashSaleProducts = [],
    youMayLike = [],
}: CuratedProductsProps) {
    const [activeTab, setActiveTab] = useState<TabKey>("new");

    const tabs: { key: TabKey; label: string; items: any[]; href: string }[] = [
        {
            key: "new",
            label: "New Arrivals",
            items: newArrivals,
            href: route("shop.new-arrivals"),
        },
        {
            key: "deals",
            label: "Best Deals",
            items: flashSaleProducts,
            href: route("shop.flash-sales"),
        },
        {
            key: "popular",
            label: "Popular Picks",
            items: youMayLike,
            href: route("shop.new-arrivals"),
        },
    ];

    const currentTab = tabs.find((t) => t.key === activeTab) ?? tabs[0];
    const visibleProducts = currentTab.items.slice(0, 8);

    if (
        newArrivals.length === 0 &&
        flashSaleProducts.length === 0 &&
        youMayLike.length === 0
    ) {
        return null;
    }

    return (
        <section className="w-full bg-card py-12 md:py-16 border-y border-border">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                    <div>
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">
                            Handpicked Gear
                        </span>
                        <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight mt-1">
                            Featured Accessories
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.key}
                                type="button"
                                onClick={() => setActiveTab(tab.key)}
                                className={`px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-all ${
                                    activeTab === tab.key
                                        ? "bg-[#111315] text-white shadow-sm"
                                        : "bg-background text-muted-foreground border border-border hover:border-primary hover:text-primary"
                                }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                        <Link
                            href={currentTab.href}
                            className="ml-2 inline-flex items-center gap-1 text-xs font-black uppercase tracking-wider text-primary hover:underline"
                        >
                            View All
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                </div>

                {visibleProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {visibleProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="py-12 text-center border border-dashed border-border rounded-2xl text-sm text-muted-foreground">
                        No products in this collection yet.
                    </div>
                )}
            </div>
        </section>
    );
}
