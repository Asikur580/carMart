import React, { useState, useEffect } from "react";
import { Link, router } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import {
    ChevronRight,
    Search,
    Check,
    SlidersHorizontal,
    ArrowUpDown,
    Filter,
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
}

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface SearchPageProps {
    products: {
        data: any[];
        links: any[];
        total: number;
    };
    filterCategories: Category[];
    brands: Brand[];
    searchTerm: string;
    filters: {
        min_price?: string;
        max_price?: string;
        brands?: string;
        sort?: string;
        category?: string;
    };
}

const SearchPage = ({
    products,
    filterCategories,
    brands = [],
    searchTerm: propSearchTerm,
    filters = {},
}: SearchPageProps) => {
    const [searchTerm] = useState(propSearchTerm || "");
    const [minPrice, setMinPrice] = useState(() =>
        filters?.min_price ? String(filters.min_price) : "",
    );
    const [maxPrice, setMaxPrice] = useState(() =>
        filters?.max_price ? String(filters.max_price) : "",
    );
    const [selectedBrands, setSelectedBrands] = useState<string[]>(() => {
        try {
            if (filters && filters.brands) {
                return String(filters.brands).split(",").filter(Boolean);
            }
        } catch (e) {
            console.error("Error parsing brands filter:", e);
        }
        return [];
    });
    const [currentSort, setCurrentSort] = useState(() =>
        filters?.sort ? String(filters.sort) : "default",
    );

    const applyFilters = () => {
        try {
            const params: any = {};
            if (searchTerm) params.q = searchTerm;
            if (minPrice) params.min_price = minPrice;
            if (maxPrice) params.max_price = maxPrice;
            if (selectedBrands && selectedBrands.length > 0)
                params.brands = selectedBrands.join(",");
            if (currentSort && currentSort !== "default")
                params.sort = currentSort;
            if (filters?.category) params.category = filters.category;

            router.get(route("shop.search"), params, {
                preserveState: true,
                preserveScroll: true,
            });
        } catch (e) {
            console.error("Error in applyFilters:", e);
        }
    };

    const handleBrandChange = (brandId: string) => {
        setSelectedBrands((prev) =>
            prev.includes(brandId)
                ? prev.filter((id) => id !== brandId)
                : [...prev, brandId],
        );
    };

    const handleSortChange = (value: string) => {
        setCurrentSort(value);
    };

    useEffect(() => {
        if (currentSort !== (filters?.sort || "default")) {
            applyFilters();
        }
    }, [currentSort]);

    const clearFilters = () => {
        setMinPrice("");
        setMaxPrice("");
        setSelectedBrands([]);
        router.get(
            route("shop.search"),
            { q: searchTerm },
            {
                preserveState: false,
                preserveScroll: true,
            },
        );
    };

    const filterContent = (
        <div className="space-y-6">
            {(filters?.min_price ||
                filters?.max_price ||
                filters?.brands ||
                filters?.category) && (
                <Button
                    variant="ghost"
                    onClick={clearFilters}
                    className="w-full flex items-center justify-center gap-2 text-primary hover:text-primary hover:bg-primary/5 font-bold border border-primary/20 rounded-xl py-2.5"
                >
                    Clear All Filters
                </Button>
            )}

            {/* Category Filter */}
            <div>
                <h3 className="text-xs font-extrabold text-foreground uppercase tracking-wider mb-3 pb-2 border-b border-border">
                    Categories
                </h3>
                <div className="grid grid-cols-1 gap-1 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                    {filterCategories?.map((cat: any) => (
                        <Link
                            key={cat.id}
                            href={route("shop.search", {
                                ...filters,
                                category: cat.slug,
                                q: searchTerm,
                            })}
                            className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                                filters?.category === cat.slug
                                    ? "bg-primary/10 text-primary font-semibold"
                                    : "text-muted-foreground hover:bg-background hover:text-primary"
                            }`}
                        >
                            {cat.name}
                        </Link>
                    ))}
                    {filters?.category && (
                        <Link
                            href={route("shop.search", {
                                ...filters,
                                category: undefined,
                                q: searchTerm,
                            })}
                            className="block w-full text-left mt-2 px-3 py-2 rounded-lg text-xs font-bold text-primary hover:bg-primary/5 transition-all"
                        >
                            Clear Category Filter
                        </Link>
                    )}
                </div>
            </div>

            {/* Price Filter */}
            <div>
                <h3 className="text-xs font-extrabold text-foreground uppercase tracking-wider mb-3 pb-2 border-b border-border">
                    Price Range
                </h3>
                <div className="space-y-3">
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
                                className="w-full pl-7 pr-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary bg-background"
                            />
                        </div>
                        <span className="text-muted-foreground font-bold">-</span>
                        <div className="relative flex-1">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-xs font-bold">
                                ৳
                            </span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                className="w-full pl-7 pr-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary bg-background"
                            />
                        </div>
                    </div>
                    <Button
                        onClick={applyFilters}
                        className="w-full bg-primary text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-primary/90 transition-all"
                    >
                        Filter Results
                    </Button>
                </div>
            </div>

            {/* Brand Filter */}
            {brands.length > 0 && (
                <div>
                    <h3 className="text-xs font-extrabold text-foreground uppercase tracking-wider mb-3 pb-2 border-b border-border">
                        Brands
                    </h3>
                    <div className="space-y-1 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                        {brands.map((brand) => (
                            <label
                                key={brand.id}
                                className="flex items-center justify-between p-2 rounded-lg hover:bg-background transition-colors cursor-pointer group"
                            >
                                <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
                                    {brand.name}
                                </span>
                                <div className="relative">
                                    <input
                                        type="checkbox"
                                        checked={selectedBrands.includes(
                                            brand.id.toString(),
                                        )}
                                        onChange={() =>
                                            handleBrandChange(brand.id.toString())
                                        }
                                        className="peer hidden"
                                    />
                                    <div className="w-5 h-5 border-2 border-border rounded-md peer-checked:bg-primary peer-checked:border-primary transition-all" />
                                    <Check className="h-3.5 w-3.5 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 peer-checked:opacity-100 transition-opacity" />
                                </div>
                            </label>
                        ))}
                    </div>
                    <Button
                        onClick={applyFilters}
                        className="w-full mt-3 bg-[#111315] hover:bg-primary text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                        Apply Brands
                    </Button>
                </div>
            )}
        </div>
    );

    const SortOptions = [
        { label: "Relevance", value: "default" },
        { label: "Newest First", value: "newest" },
        { label: "Price: Low to High", value: "price_low" },
        { label: "Price: High to Low", value: "price_high" },
    ];

    return (
        <ShopLayout>
            <SeoHead
                title={`Search: ${searchTerm} | CarMart`}
                robots="noindex, follow"
            />

            {/* Mobile Sticky Header */}
            <div className="lg:hidden sticky top-16 z-30 bg-card border-b border-border px-4 py-3.5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                    <p className="text-base font-extrabold text-foreground truncate">
                        {searchTerm ? `Search: ${searchTerm}` : "All Products"}
                    </p>
                    <span className="text-xs font-semibold text-muted-foreground shrink-0">
                        {products?.total || 0} found
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="outline"
                                className="flex-1 bg-card border-border text-foreground font-bold h-10 rounded-xl flex items-center justify-center gap-2"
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
                                    className={`font-semibold ${
                                        currentSort === opt.value
                                            ? "text-primary bg-primary/5"
                                            : ""
                                    }`}
                                >
                                    {opt.label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Sheet>
                        <SheetTrigger asChild>
                            <Button className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold h-10 rounded-xl flex items-center justify-center gap-2">
                                Filter{" "}
                                <SlidersHorizontal className="h-4 w-4" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent
                            side="right"
                            className="w-[300px] sm:w-[400px] overflow-y-auto"
                        >
                            <SheetHeader className="mb-6">
                                <SheetTitle className="text-left flex items-center gap-2 font-bold">
                                    <Filter className="h-5 w-5 text-primary" />
                                    Filters
                                </SheetTitle>
                                <SheetDescription className="text-left">
                                    Refine your search results.
                                </SheetDescription>
                            </SheetHeader>
                            {filterContent}
                        </SheetContent>
                    </Sheet>
                </div>
            </div>

            {/* Platinum Main Search Listing */}
            <div className="py-8 lg:py-10 bg-background min-h-screen">
                <div className="max-w-[100rem] mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-8">
                        <aside className="hidden lg:block w-72 shrink-0">
                            <div className="bg-card rounded-2xl border border-border p-5 shadow-sm sticky top-24">
                                {filterContent}
                            </div>
                        </aside>

                        <div className="flex-1">
                            {/* Desktop Toolbar */}
                            <div className="hidden lg:flex items-center justify-between mb-6 bg-card p-4 rounded-2xl border border-border shadow-sm gap-4">
                                <div>
                                    <h1 className="text-xl font-extrabold text-foreground tracking-tight">
                                        {searchTerm
                                            ? `Results for "${searchTerm}"`
                                            : "All Products"}
                                    </h1>
                                    <p className="text-xs font-medium text-muted-foreground mt-0.5">
                                        Showing{" "}
                                        <span className="font-bold text-foreground">
                                            {products?.data?.length || 0}
                                        </span>{" "}
                                        of{" "}
                                        <span className="font-bold text-primary">
                                            {products?.total || 0}
                                        </span>{" "}
                                        results
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                                        Sort By:
                                    </span>
                                    <select
                                        value={currentSort}
                                        onChange={(e) =>
                                            handleSortChange(e.target.value)
                                        }
                                        className="border border-border bg-background rounded-xl text-sm font-semibold text-foreground focus:outline-none focus:border-primary cursor-pointer h-9 px-3"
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

                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
                                {products?.data?.length > 0 ? (
                                    products.data.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                        />
                                    ))
                                ) : (
                                    <div className="col-span-full py-20 text-center bg-card rounded-2xl border border-dashed border-border px-4">
                                        <h4 className="text-lg font-bold text-foreground">
                                            No products found for this search
                                        </h4>
                                        <p className="text-sm text-muted-foreground mt-1.5">
                                            Try adjusting your filters or search query.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {products?.data?.length > 0 &&
                                products.links.length > 3 && (
                                    <div className="mt-12 flex justify-center gap-2 flex-wrap">
                                        {products.links.map((link, i) => (
                                            <Link
                                                key={i}
                                                href={link.url || "#"}
                                                dangerouslySetInnerHTML={{
                                                    __html: link.label,
                                                }}
                                                className={`px-3.5 py-2 rounded-xl font-bold text-xs md:text-sm transition-all ${
                                                    link.active
                                                        ? "bg-primary text-white shadow-sm"
                                                        : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"
                                                } ${!link.url && "opacity-50 pointer-events-none"}`}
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

export default SearchPage;
