import React, { useState, useEffect } from "react";
import { Link, router } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { toGa4Item, trackEcommerceEvent } from "@/lib/analytics";
import { ProductCard } from "@/components/shop/ProductCard";
import {
    ChevronRight,
    SlidersHorizontal,
    ArrowUpDown,
    Filter,
    Check,
} from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface Brand {
    id: number;
    name: string;
    slug: string;
    description?: string;
    logo?: string;
}

interface BrandProductsPageProps {
    brand: Brand;
    products: {
        data: any[];
        links: any[];
        total: number;
        current_page: number;
    };
    filters: {
        min_price?: string;
        max_price?: string;
        sort?: string;
    };
}

const BrandProductsPage = (props: BrandProductsPageProps) => {
    const brand = props?.brand || ({} as Brand);
    const products = props?.products || { data: [], links: [], total: 0 };
    const filters = props?.filters || {};

    const [minPrice, setMinPrice] = useState(() =>
        filters?.min_price ? String(filters.min_price) : "",
    );
    const [maxPrice, setMaxPrice] = useState(() =>
        filters?.max_price ? String(filters.max_price) : "",
    );
    const [currentSort, setCurrentSort] = useState(() =>
        filters?.sort ? String(filters.sort) : "default",
    );

    const applyFilters = () => {
        try {
            const slug = brand?.slug || "";
            if (!slug) return;

            const params: any = {};
            if (minPrice) params.min_price = minPrice;
            if (maxPrice) params.max_price = maxPrice;
            if (currentSort && currentSort !== "default")
                params.sort = currentSort;

            router.get(route("shop.brand", slug), params, {
                preserveState: true,
                preserveScroll: true,
            });
        } catch (e) {
            console.error("Error applying filters:", e);
        }
    };

    const handleSortChange = (value: string) => {
        setCurrentSort(value);
    };

    // Auto apply sort change
    useEffect(() => {
        if (currentSort !== (filters?.sort || "default")) {
            applyFilters();
        }
    }, [currentSort]);

    const clearFilters = () => {
        setMinPrice("");
        setMaxPrice("");
        router.get(route("shop.brand", brand.slug), {}, {
            preserveState: false,
            preserveScroll: true,
        });
    };

    const filterContent = (
        <div className="space-y-8">
            {/* Clear All Filters Button */}
            {(filters?.min_price || filters?.max_price) && (
                <Button
                    variant="ghost"
                    onClick={clearFilters}
                    className="w-full flex items-center justify-center gap-2 text-red-500 hover:text-red-600 hover:bg-red-50 font-bold border border-red-100 rounded-xl py-6 underline underline-offset-4"
                >
                    Clear All Filters
                </Button>
            )}

            {/* Price Filter */}
            <div>
                <h3 className="text-lg font-black text-foreground uppercase tracking-tight mb-4 border-b pb-2">
                    Filter By Price
                </h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold">
                                ৳
                            </span>
                            <input
                                type="number"
                                placeholder="Min"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                className="w-full pl-7 pr-3 py-2 border-border rounded-lg text-sm focus:ring-[#FF4E00] focus:border-primary bg-muted/30"
                            />
                        </div>
                        <span className="text-muted-foreground font-bold">
                            -
                        </span>
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold">
                                ৳
                            </span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                className="w-full pl-7 pr-3 py-2 border-border rounded-lg text-sm focus:ring-[#FF4E00] focus:border-primary bg-muted/30"
                            />
                        </div>
                    </div>
                    <Button
                        onClick={applyFilters}
                        className="w-full bg-primary text-white py-2.5 rounded-lg text-sm font-black hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                    >
                        Apply Filters
                    </Button>
                </div>
            </div>
        </div>
    );

    const SortOptions = [
        { label: "Default Sorting", value: "default" },
        { label: "Newest First", value: "newest" },
        { label: "Price: Low to High", value: "price_low" },
        { label: "Price: High to Low", value: "price_high" },
    ];

    useEffect(() => {
        if (products?.data?.length) {
            trackEcommerceEvent("view_item_list", {
                item_list_name: brand.name,
                items: products.data.slice(0, 12).map((p: any) => toGa4Item(p, 1)),
            });
        }
    }, [brand.id]);

    return (
        <ShopLayout>
            <SeoHead title={`${brand.name} | CarMart`} />

            {/* Desktop Header Section (Obsidian Studio) */}
            <div className="hidden lg:block bg-[#111315] text-white py-10 border-b border-white/10 relative overflow-hidden">
                <div className="pointer-events-none absolute -top-20 right-0 w-72 h-72 bg-primary/15 rounded-full blur-3xl" />
                <div className="max-w-[100rem] mx-auto px-4 md:px-8 relative z-10">
                    <div className="flex items-center gap-2 text-sm text-white/60 mb-5">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link
                            href={route("shop.all-brands")}
                            className="hover:text-white transition-colors"
                        >
                            Brands
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-white font-semibold">
                            {brand.name}
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 rounded-2xl bg-white border border-white/15 shadow-lg flex items-center justify-center p-3 shrink-0 overflow-hidden">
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
                                    width={96}
                                    height={96}
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                            <div>
                                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">
                                    Official Brand Store
                                </span>
                                <h1 className="text-3xl md:text-4xl font-black text-white uppercase italic tracking-tight mt-0.5">
                                    {brand.name} Products
                                </h1>
                                <p className="text-white/70 font-medium mt-1.5 max-w-3xl text-sm md:text-base">
                                    {brand.description ||
                                        `Explore authentic car accessories and care gear from ${brand.name} in Bangladesh.`}
                                </p>
                            </div>
                        </div>

                        <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-wider text-white/80 shrink-0">
                            {products.total} Products
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Header Section (Sticky) */}
            <div className="lg:hidden sticky top-16 z-30 bg-card border-b px-4 py-4 shadow-sm transform-gpu translate-z-0">
                <p className="text-lg font-black text-foreground mb-4">
                    {brand.name}
                </p>
                <div className="flex items-center gap-3">
                    {/* Mobile Sort Dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="outline"
                                className="flex-1 bg-card border-border text-[#333] font-bold h-10 rounded-lg flex items-center justify-center gap-2"
                            >
                                Sort <ArrowUpDown className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-56">
                            <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            {SortOptions.map((opt) => (
                                <DropdownMenuItem
                                    key={opt.value}
                                    onClick={() => handleSortChange(opt.value)}
                                    className={`font-bold ${currentSort === opt.value ? "text-primary bg-primary/5" : ""}`}
                                >
                                    {opt.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Mobile Filter Sheet */}
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button className="flex-1 bg-primary hover:bg-primary/90 text-white font-black h-10 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                                Filter{" "}
                                <SlidersHorizontal className="h-4 w-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="w-[300px] sm:w-[400px] overflow-y-auto"
                        >
                            <SheetHeader className="mb-6">
                                <SheetTitle className="text-left flex items-center gap-2 font-black">
                                    <Filter className="h-5 w-5 text-primary" />{" "}
                                    FILTERS
                                </SheetTitle>
                                <SheetDescription className="text-left">
                                    Refine your results for {brand.name}.
                                </SheetDescription>
                            </SheetHeader>
                            {filterContent}
                        </SheetContent>
                    </Sheet>
                </div>
            </div>

            <div className="py-6 lg:py-12 bg-background min-h-screen">
                <div className="max-w-[100rem] mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar Filters (Hidden on Mobile) */}
                        <aside className="hidden lg:block w-72 shrink-0">
                            {filterContent}
                        </aside>

                        {/* Main Content */}
                        <div className="flex-1">
                            {/* Desktop Toolbar (Hidden on Mobile) */}
                            <div className="hidden lg:flex flex-col sm:flex-row sm:items-center justify-between mb-8 bg-card p-4 rounded-2xl border border-border gap-4">
                                <div className="text-sm font-bold text-card-foreground">
                                    Showing{" "}
                                    <span className="text-primary">
                                        {products.data.length}
                                    </span>{" "}
                                    of{" "}
                                    <span className="text-primary">
                                        {products.total}
                                    </span>{" "}
                                    results for{" "}
                                    <span className="italic">
                                        "{brand.name}"
                                    </span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-black text-muted-foreground uppercase tracking-wider">
                                        Sort By:
                                    </span>
                                    <select
                                        value={currentSort}
                                        onChange={(e) =>
                                            handleSortChange(e.target.value)
                                        }
                                        className="border-border bg-background rounded-lg text-sm font-bold text-foreground focus:ring-primary focus:border-primary cursor-pointer h-9 px-3"
                                    >
                                        {SortOptions.map((opt) => (
                                            <option
                                                key={opt.value}
                                                value={opt.value}
                                            >
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Product Grid - 2 columns on mobile */}
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                                {products.data.length > 0 ? (
                                    products.data.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                        />
                                    ))
                                ) : (
                                    <div className="col-span-full py-20 text-center bg-muted rounded-3xl border border-dashed border-border px-4">
                                        <h4 className="text-xl font-bold text-muted-foreground">
                                            No products found for this brand
                                        </h4>
                                        <p className="text-sm text-muted-foreground mt-2">
                                            Try adjusting your filters.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Pagination */}
                            {products.data.length > 0 &&
                                products.links.length > 3 && (
                                    <div className="mt-12 md:mt-16 flex justify-center gap-2 flex-wrap">
                                        {products.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                href={link.url || "#"}
                                                dangerouslySetInnerHTML={{
                                                    __html: link.label,
                                                }}
                                                className={`px-3 md:px-4 py-2 rounded-lg font-bold text-[13px] md:text-sm transition-all ${
                                                    link.active
                                                        ? "bg-primary text-white shadow-lg shadow-primary/25"
                                                        : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"
                                                } ${!link.url && "opacity-50 cursor-not-allowed"}`}
                                            />
                                        ))}
                                    </div>
                                )}
                        </div>
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
};

export default BrandProductsPage;
