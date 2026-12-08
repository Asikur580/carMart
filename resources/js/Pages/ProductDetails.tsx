import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    ShoppingCart,
    Share2,
    Truck,
    ShieldCheck,
    RotateCcw,
    Star,
    Plus,
    Minus,
    CheckCircle2,
    Heart,
    ChevronRight,
    Zap,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { toGa4Item, trackEcommerceEvent } from "@/lib/analytics";

interface ProductReviewItem {
    id: number;
    rating: number;
    title?: string | null;
    comment: string;
    is_verified_purchase: boolean;
    author: string;
    created_at?: string | null;
}

interface ProductDetailsProps {
    product: any;
    relatedProducts: any[];
    reviews?: ProductReviewItem[];
    reviewStats?: {
        count: number;
        average: number | null;
    };
}

export default function ProductDetails({
    product,
    relatedProducts,
    reviews = [],
    reviewStats = { count: 0, average: null },
}: ProductDetailsProps) {
    const { user } = useAuth();
    const { toast } = useToast();

    const getImagePath = (path: string | null) => {
        if (!path) return null;
        if (path.startsWith("http")) return path;
        if (path.startsWith("/storage/")) return path;
        return `/storage/${path}`;
    };

    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(
        getImagePath(product.primary_image?.image_path) || product.image,
    );
    const [selectedAttributes, setSelectedAttributes] = useState<
        Record<number, number>
    >({});

    const availableAttributes = React.useMemo(() => {
        const result: Record<
            number,
            { name: string; values: Record<number, string> }
        > = {};

        const variants = product.variants || [];
        variants.forEach((variant: any) => {
            const vals =
                variant.attribute_values || variant.attributeValues || [];
            vals.forEach((val: any) => {
                if (!val.attribute) return;
                const attrId = val.attribute.id;
                if (!result[attrId]) {
                    result[attrId] = { name: val.attribute.name, values: {} };
                }
                result[attrId].values[val.id] = val.value;
            });
        });

        return Object.entries(result).map(([id, data]) => ({
            id: Number(id),
            name: data.name,
            values: Object.entries(data.values).map(([vId, vValue]) => ({
                id: Number(vId),
                value: vValue as string,
            })),
        }));
    }, [product.variants]);

    const selectedVariant = React.useMemo(() => {
        const variants = product.variants || [];
        if (variants.length === 0) return null;
        if (
            Object.keys(selectedAttributes).length !==
            availableAttributes.length
        ) {
            return null;
        }

        return variants.find((variant: any) => {
            const vals =
                variant.attribute_values || variant.attributeValues || [];
            if (vals.length !== availableAttributes.length) return false;

            return vals.every(
                (v: any) => selectedAttributes[v.attribute_id] === v.id,
            );
        });
    }, [selectedAttributes, product.variants, availableAttributes]);

    React.useEffect(() => {
        if (
            availableAttributes.length > 0 &&
            Object.keys(selectedAttributes).length === 0
        ) {
            const initialSelection: Record<number, number> = {};
            const firstVariant = (product.variants || [])[0];
            if (firstVariant) {
                const vals =
                    firstVariant.attribute_values ||
                    firstVariant.attributeValues ||
                    [];
                vals.forEach((v: any) => {
                    initialSelection[v.attribute_id] = v.id;
                });
                setSelectedAttributes(initialSelection);
            }
        }
    }, [availableAttributes, product.variants]);

    React.useEffect(() => {
        if (selectedVariant) {
            const variantImage =
                selectedVariant.primary_image?.image_path ||
                selectedVariant.image ||
                selectedVariant.image_path;

            if (variantImage) {
                setSelectedImage(getImagePath(variantImage));
            } else {
                setSelectedImage(
                    getImagePath(product.primary_image?.image_path) ||
                        product.image,
                );
            }
        } else {
            setSelectedImage(
                getImagePath(product.primary_image?.image_path) ||
                    product.image,
            );
        }
    }, [selectedVariant, product.primary_image, product.image]);

    const activeStock = selectedVariant
        ? Number(selectedVariant.stock)
        : Number(product.stock || 0);
    const activePrice =
        selectedVariant && selectedVariant.price
            ? parseFloat(selectedVariant.price)
            : parseFloat(product.price || 0);

    const incrementQty = () =>
        setQuantity((prev) => (prev < activeStock ? prev + 1 : prev));
    const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

    const originalPrice = product.old_price
        ? parseFloat(product.old_price)
        : activePrice * 1.1;

    const discount =
        originalPrice > activePrice
            ? Math.round(
                  ((originalPrice - activePrice) / originalPrice) * 100,
              )
            : 0;

    const [isAdding, setIsAdding] = useState(false);
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewTitle, setReviewTitle] = useState("");
    const [reviewComment, setReviewComment] = useState("");
    const [isSubmittingReview, setIsSubmittingReview] = useState(false);

    React.useEffect(() => {
        trackEcommerceEvent("view_item", {
            value: Number(activePrice) || 0,
            items: [toGa4Item(product, 1)],
        });
    }, [product.id]);

    const handleReviewSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!reviewComment.trim()) return;
        setIsSubmittingReview(true);
        router.post(
            route("shop.product.reviews.store", product.slug),
            {
                rating: reviewRating,
                title: reviewTitle,
                comment: reviewComment,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setReviewTitle("");
                    setReviewComment("");
                },
                onFinish: () => setIsSubmittingReview(false),
            },
        );
    };

    const handleAddToCart = (redirect: boolean = false) => {
        if (activeStock <= 0) return;
        if (availableAttributes.length > 0 && !selectedVariant) return;

        setIsAdding(true);
        router.post(
            route("cart.store"),
            {
                product_id: product.id,
                variant_id: selectedVariant?.id,
                quantity: quantity,
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    trackEcommerceEvent("add_to_cart", {
                        value: (Number(activePrice) || 0) * quantity,
                        items: [
                            {
                                ...toGa4Item(product, quantity),
                                price: Number(activePrice) || 0,
                            },
                        ],
                    });
                    if (redirect) {
                        router.get(route("cart.index"));
                    }
                },
                onError: () => {},
                onFinish: () => setIsAdding(false),
            },
        );
    };

    const handleWishlistToggle = () => {
        router.post(
            route("wishlist.toggle"),
            {
                product_id: product.id,
            },
            {
                preserveScroll: true,
                onSuccess: () => {},
            },
        );
    };

    const handleShare = async () => {
        const shareUrl = typeof window !== "undefined" ? window.location.href : "";
        if (typeof navigator !== "undefined" && navigator.share) {
            try {
                await navigator.share({
                    title: product.name,
                    url: shareUrl,
                });
                return;
            } catch {
                // Fallback to clipboard
            }
        }
        if (typeof navigator !== "undefined" && navigator.clipboard && shareUrl) {
            await navigator.clipboard.writeText(shareUrl);
            toast({
                title: "Link copied",
                description: "Product link copied to clipboard.",
            });
        }
    };

    const activeSku = selectedVariant?.sku || product.sku;

    return (
        <ShopLayout>
            <SeoHead title={`${product.name} | CarMart`} />

            {/* Breadcrumb Bar */}
            <div className="bg-card border-b border-border">
                <div className="max-w-[100rem] mx-auto px-4 py-3">
                    <nav className="flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground overflow-x-auto whitespace-nowrap">
                        <Link
                            href="/"
                            className="hover:text-primary transition-colors font-medium"
                        >
                            Home
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
                        {product.category && (
                            <>
                                <Link
                                    href={route(
                                        "shop.category",
                                        product.category.slug || "",
                                    )}
                                    className="hover:text-primary transition-colors font-medium"
                                >
                                    {product.category.name}
                                </Link>
                                <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60" />
                            </>
                        )}
                        <span className="text-foreground font-semibold truncate">
                            {product.name}
                        </span>
                    </nav>
                </div>
            </div>

            <div className="bg-background py-8 md:py-10">
                <div className="max-w-[100rem] mx-auto px-4 space-y-8 md:space-y-10">
                    {/* Main Product Studio Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                        {/* Left 6/12: Image Gallery Studio */}
                        <div className="lg:col-span-6 bg-card rounded-2xl border border-border p-4 md:p-6 shadow-sm space-y-4">
                            <div className="relative aspect-square bg-background rounded-xl overflow-hidden border border-border/60 group">
                                <img
                                    src={
                                        selectedImage ||
                                        `https://placehold.co/800x800/f4f5f7/111315?text=${encodeURIComponent(product.name)}`
                                    }
                                    alt={
                                        product.brand?.name
                                            ? `${product.name} - ${product.brand.name}`
                                            : product.name
                                    }
                                    width={800}
                                    height={800}
                                    loading="eager"
                                    decoding="async"
                                    fetchPriority="high"
                                    className="w-full h-full object-contain p-6 md:p-10 transition-transform duration-500 group-hover:scale-105"
                                />

                                {discount > 0 && (
                                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border-none shadow-sm">
                                        Save {discount}%
                                    </Badge>
                                )}

                                <button
                                    type="button"
                                    aria-label="Toggle wishlist"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleWishlistToggle();
                                    }}
                                    className={`absolute top-4 right-4 h-10 w-10 rounded-full border flex items-center justify-center transition-all shadow-sm ${
                                        product.is_wishlisted
                                            ? "bg-primary border-primary text-white"
                                            : "bg-card border-border text-muted-foreground hover:text-primary hover:border-primary/40"
                                    }`}
                                >
                                    <Heart
                                        className={`h-4 w-4 ${
                                            product.is_wishlisted
                                                ? "fill-white"
                                                : ""
                                        }`}
                                    />
                                </button>
                            </div>

                            {/* Thumbnails */}
                            <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                                {product.images && product.images.length > 0 ? (
                                    product.images.map(
                                        (img: any, i: number) => {
                                            const imgPath = getImagePath(
                                                img.image_path,
                                            );
                                            const isActive =
                                                selectedImage === imgPath;
                                            return (
                                                <button
                                                    type="button"
                                                    key={img.id || i}
                                                    onClick={() =>
                                                        setSelectedImage(
                                                            imgPath,
                                                        )
                                                    }
                                                    className={`aspect-square rounded-xl border-2 transition-all p-1.5 bg-background ${
                                                        isActive
                                                            ? "border-primary ring-2 ring-primary/15"
                                                            : "border-border/70 hover:border-foreground/30"
                                                    }`}
                                                >
                                                    <img
                                                        src={imgPath || ""}
                                                        alt={`${product.name} view ${i + 1}`}
                                                        width={160}
                                                        height={160}
                                                        loading="lazy"
                                                        decoding="async"
                                                        className="w-full h-full object-contain"
                                                    />
                                                </button>
                                            );
                                        },
                                    )
                                ) : (
                                    <button
                                        type="button"
                                        className="aspect-square rounded-xl border-2 border-primary ring-2 ring-primary/15 p-1.5 bg-background"
                                    >
                                        <img
                                            src={selectedImage || ""}
                                            alt={product.name}
                                            width={160}
                                            height={160}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-contain"
                                        />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Right 6/12: Purchase Studio Card */}
                        <div className="lg:col-span-6 bg-card rounded-2xl border border-border p-6 md:p-8 shadow-sm space-y-6">
                            {/* Brand + Reviews */}
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        {product.brand?.slug ? (
                                            <Link
                                                href={route(
                                                    "shop.brand",
                                                    product.brand.slug,
                                                )}
                                                className="inline-flex items-center px-3 py-1 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider hover:bg-primary transition-colors"
                                            >
                                                {product.brand.name}
                                            </Link>
                                        ) : (
                                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#111315] text-white text-xs font-bold uppercase tracking-wider">
                                                {product.brand?.name ||
                                                    "CarMart"}
                                            </span>
                                        )}

                                        {activeSku && (
                                            <span className="text-xs text-muted-foreground font-mono">
                                                SKU: {activeSku}
                                            </span>
                                        )}
                                    </div>

                                    {reviewStats.count > 0 &&
                                    reviewStats.average !== null ? (
                                        <div className="flex items-center gap-1.5">
                                            <div className="flex items-center gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-3.5 w-3.5 ${
                                                            i <
                                                            Math.round(
                                                                reviewStats.average!,
                                                            )
                                                                ? "fill-amber-400 text-amber-400"
                                                                : "fill-muted text-muted-foreground/30"
                                                        }`}
                                                    />
                                                ))}
                                            </div>
                                            <span className="text-xs font-semibold text-foreground">
                                                {reviewStats.average}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                ({reviewStats.count} reviews)
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-xs text-muted-foreground">
                                            No customer reviews yet
                                        </span>
                                    )}
                                </div>

                                <h1 className="text-2xl md:text-3xl font-extrabold text-foreground leading-snug tracking-tight">
                                    {product.name}
                                </h1>
                            </div>

                            {/* Price & Stock Strip */}
                            <div className="p-4 rounded-xl bg-background border border-border space-y-3">
                                <div className="flex flex-wrap items-baseline gap-3">
                                    <span className="text-3xl md:text-4xl font-black text-foreground tracking-tight">
                                        ৳{activePrice.toLocaleString()}
                                    </span>
                                    {originalPrice > activePrice && (
                                        <span className="text-base md:text-lg text-muted-foreground line-through font-medium">
                                            ৳{originalPrice.toLocaleString()}
                                        </span>
                                    )}
                                    {discount > 0 && (
                                        <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                                            {discount}% Off
                                        </span>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 text-xs md:text-sm font-medium">
                                    <CheckCircle2
                                        className={`h-4 w-4 shrink-0 ${
                                            activeStock > 0
                                                ? "text-emerald-600"
                                                : "text-primary"
                                        }`}
                                    />
                                    <span className="text-foreground">
                                        {activeStock > 0
                                            ? `In Stock (${activeStock} units available) — Quick delivery in 2–3 business days.`
                                            : "Currently out of stock. Contact support for restock availability."}
                                    </span>
                                </div>
                            </div>

                            {/* Variant Selectors */}
                            {availableAttributes.length > 0 && (
                                <div className="space-y-4 pt-2 border-t border-border">
                                    {availableAttributes.map((attr) => (
                                        <div key={attr.id} className="space-y-2">
                                            <h4 className="font-bold text-foreground uppercase text-xs tracking-wider">
                                                {attr.name}
                                            </h4>
                                            <div className="flex flex-wrap gap-2">
                                                {attr.values.map((val) => {
                                                    const isSelected =
                                                        selectedAttributes[
                                                            attr.id
                                                        ] === val.id;
                                                    return (
                                                        <button
                                                            type="button"
                                                            key={val.id}
                                                            onClick={() =>
                                                                setSelectedAttributes(
                                                                    (prev) => ({
                                                                        ...prev,
                                                                        [attr.id]:
                                                                            val.id,
                                                                    }),
                                                                )
                                                            }
                                                            className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-all ${
                                                                isSelected
                                                                    ? "border-primary bg-primary/10 text-primary shadow-xs"
                                                                    : "border-border bg-background text-foreground hover:border-foreground/40"
                                                            }`}
                                                        >
                                                            {val.value}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Quantity + CTAs */}
                            <div className="space-y-3 pt-2 border-t border-border">
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                                    {/* Quantity */}
                                    <div className="flex items-center justify-between sm:justify-start bg-background border border-border rounded-xl px-1 h-12 shrink-0">
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={decrementQty}
                                            className="h-9 w-9 hover:bg-card rounded-lg"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </Button>
                                        <span className="w-10 text-center font-bold text-base">
                                            {quantity}
                                        </span>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={incrementQty}
                                            className="h-9 w-9 hover:bg-card rounded-lg"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    {/* Add to Cart */}
                                    <Button
                                        type="button"
                                        onClick={() => handleAddToCart(false)}
                                        disabled={isAdding || activeStock <= 0}
                                        className="flex-1 h-12 bg-[#111315] hover:bg-primary text-white rounded-xl text-sm font-bold uppercase tracking-wider transition-all"
                                    >
                                        <ShoppingCart
                                            className={`mr-2 h-4 w-4 ${
                                                isAdding ? "animate-pulse" : ""
                                            }`}
                                        />
                                        {isAdding ? "Adding..." : "Add to Cart"}
                                    </Button>

                                    {/* Buy Now */}
                                    <Button
                                        type="button"
                                        onClick={() => handleAddToCart(true)}
                                        disabled={isAdding || activeStock <= 0}
                                        className="flex-1 h-12 bg-primary hover:bg-primary/90 text-white rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-sm"
                                    >
                                        <Zap className="mr-2 h-4 w-4" />
                                        Buy Now
                                    </Button>
                                </div>

                                <div className="flex items-center justify-between gap-3 pt-1">
                                    <button
                                        type="button"
                                        onClick={handleWishlistToggle}
                                        className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        <Heart
                                            className={`h-4 w-4 ${
                                                product.is_wishlisted
                                                    ? "fill-primary text-primary"
                                                    : ""
                                            }`}
                                        />
                                        {product.is_wishlisted
                                            ? "Saved in Wishlist"
                                            : "Add to Wishlist"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleShare}
                                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        <Share2 className="h-3.5 w-3.5" />
                                        Share Product
                                    </button>
                                </div>
                            </div>

                            {/* Compact Trust Strip */}
                            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                                <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-background border border-border/60">
                                    <Truck className="h-5 w-5 text-foreground" />
                                    <span className="text-[11px] font-bold text-foreground uppercase tracking-wide">
                                        Fast Delivery
                                    </span>
                                </div>
                                <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-background border border-border/60">
                                    <ShieldCheck className="h-5 w-5 text-primary" />
                                    <span className="text-[11px] font-bold text-foreground uppercase tracking-wide">
                                        100% Genuine
                                    </span>
                                </div>
                                <div className="flex flex-col items-center text-center gap-1.5 p-3 rounded-xl bg-background border border-border/60">
                                    <RotateCcw className="h-5 w-5 text-foreground" />
                                    <span className="text-[11px] font-bold text-foreground uppercase tracking-wide">
                                        7-Day Return
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Full-Width Product Details Tabs */}
                    <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
                        <Tabs defaultValue="description" className="w-full">
                            <TabsList className="w-full flex justify-start overflow-x-auto bg-background/60 border-b border-border rounded-none h-auto px-4 md:px-8 py-0 gap-4 md:gap-8 scrollbar-none">
                                <TabsTrigger
                                    value="description"
                                    className="data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-2 md:px-4 py-4 text-xs md:text-sm font-bold uppercase tracking-wider shrink-0 bg-transparent shadow-none"
                                >
                                    Description
                                </TabsTrigger>
                                <TabsTrigger
                                    value="specifications"
                                    className="data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-2 md:px-4 py-4 text-xs md:text-sm font-bold uppercase tracking-wider shrink-0 bg-transparent shadow-none"
                                >
                                    Specifications
                                </TabsTrigger>
                                <TabsTrigger
                                    value="reviews"
                                    className="data-[state=active]:border-primary data-[state=active]:text-primary border-b-2 border-transparent rounded-none px-2 md:px-4 py-4 text-xs md:text-sm font-bold uppercase tracking-wider shrink-0 bg-transparent shadow-none"
                                >
                                    Reviews ({reviewStats.count})
                                </TabsTrigger>
                            </TabsList>

                            <div className="p-6 md:p-8 lg:p-10">
                                <TabsContent
                                    value="description"
                                    className="mt-0 space-y-6"
                                >
                                    <div className="max-w-4xl space-y-4">
                                        <h2 className="text-xl font-bold text-foreground">
                                            Product Overview
                                        </h2>
                                        <div
                                            className="prose prose-slate max-w-none text-muted-foreground leading-relaxed description-content"
                                            dangerouslySetInnerHTML={{
                                                __html:
                                                    product.description ||
                                                    `Experience OEM-grade reliability and studio-tested durability with ${product.name}.`,
                                            }}
                                        />
                                    </div>
                                </TabsContent>

                                <TabsContent
                                    value="specifications"
                                    className="mt-0"
                                >
                                    <div className="max-w-4xl rounded-xl border border-border overflow-x-auto">
                                        <table className="w-full min-w-[340px] text-left text-sm">
                                            <tbody>
                                                <tr className="border-b border-border">
                                                    <th className="px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground">
                                                        Brand
                                                    </th>
                                                    <td className="px-5 py-3.5 text-muted-foreground font-medium">
                                                        {product.brand?.name ||
                                                            "CarMart"}
                                                    </td>
                                                </tr>
                                                <tr className="border-b border-border">
                                                    <th className="px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground">
                                                        Category
                                                    </th>
                                                    <td className="px-5 py-3.5 text-muted-foreground font-medium">
                                                        {product.category
                                                            ?.name || "N/A"}
                                                    </td>
                                                </tr>
                                                {activeSku && (
                                                    <tr className="border-b border-border">
                                                        <th className="px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground">
                                                            SKU
                                                        </th>
                                                        <td className="px-5 py-3.5 text-muted-foreground font-mono text-xs">
                                                            {activeSku}
                                                        </td>
                                                    </tr>
                                                )}
                                                {availableAttributes.map(
                                                    (attr) => (
                                                        <tr
                                                            key={attr.id}
                                                            className="border-b border-border"
                                                        >
                                                            <th className="px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground">
                                                                {attr.name}
                                                            </th>
                                                            <td className="px-5 py-3.5 text-muted-foreground font-medium">
                                                                {attr.values
                                                                    .map(
                                                                        (v) =>
                                                                            v.value,
                                                                    )
                                                                    .join(", ")}
                                                            </td>
                                                        </tr>
                                                    ),
                                                )}
                                                <tr className="border-b border-border">
                                                    <th className="px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground">
                                                        Stock Status
                                                    </th>
                                                    <td className="px-5 py-3.5 text-muted-foreground font-medium">
                                                        {activeStock > 0
                                                            ? `${activeStock} Units Available`
                                                            : "Out of Stock"}
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <th className="px-5 py-3.5 bg-background w-1/3 font-bold uppercase text-xs tracking-wider text-foreground">
                                                        Warranty
                                                    </th>
                                                    <td className="px-5 py-3.5 text-muted-foreground font-medium">
                                                        1 Year Replacement Warranty
                                                    </td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </TabsContent>

                                <TabsContent
                                    value="reviews"
                                    className="mt-0 space-y-6 max-w-4xl"
                                >
                                    {reviews.length === 0 ? (
                                        <div className="p-8 rounded-xl border border-dashed border-border text-center text-muted-foreground">
                                            No reviews yet. Be the first to
                                            review {product.name}.
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            {reviews.map((rev) => (
                                                <div
                                                    key={rev.id}
                                                    className="p-5 rounded-xl border border-border bg-background space-y-2"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <div className="flex items-center gap-2">
                                                            <span className="font-bold text-foreground">
                                                                {rev.author}
                                                            </span>
                                                            {rev.is_verified_purchase && (
                                                                <Badge
                                                                    variant="secondary"
                                                                    className="text-[10px]"
                                                                >
                                                                    Verified
                                                                    Purchase
                                                                </Badge>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center gap-0.5">
                                                            {[...Array(5)].map(
                                                                (_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`h-3.5 w-3.5 ${
                                                                            i <
                                                                            rev.rating
                                                                                ? "fill-amber-400 text-amber-400"
                                                                                : "fill-muted text-muted-foreground/30"
                                                                        }`}
                                                                    />
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                    {rev.title && (
                                                        <p className="font-semibold text-sm text-foreground">
                                                            {rev.title}
                                                        </p>
                                                    )}
                                                    <p className="text-sm text-muted-foreground">
                                                        {rev.comment}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {user ? (
                                        <form
                                            onSubmit={handleReviewSubmit}
                                            className="p-6 rounded-xl border border-border bg-background space-y-4"
                                        >
                                            <h3 className="font-bold text-base text-foreground">
                                                Write a Review
                                            </h3>
                                            <div className="flex items-center gap-1.5">
                                                <span className="text-sm font-medium text-muted-foreground mr-2">
                                                    Rating:
                                                </span>
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() =>
                                                            setReviewRating(
                                                                star,
                                                            )
                                                        }
                                                        className="p-0.5"
                                                    >
                                                        <Star
                                                            className={`h-5 w-5 ${
                                                                star <=
                                                                reviewRating
                                                                    ? "fill-amber-400 text-amber-400"
                                                                    : "text-muted-foreground/40"
                                                            }`}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                            <input
                                                type="text"
                                                value={reviewTitle}
                                                onChange={(e) =>
                                                    setReviewTitle(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Review headline (optional)"
                                                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                                            />
                                            <textarea
                                                rows={3}
                                                required
                                                value={reviewComment}
                                                onChange={(e) =>
                                                    setReviewComment(
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Share your experience with this product..."
                                                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary"
                                            />
                                            <Button
                                                type="submit"
                                                disabled={isSubmittingReview}
                                                className="bg-[#111315] hover:bg-primary text-white rounded-xl"
                                            >
                                                {isSubmittingReview
                                                    ? "Submitting..."
                                                    : "Submit Review"}
                                            </Button>
                                        </form>
                                    ) : (
                                        <p className="text-sm text-muted-foreground">
                                            Please{" "}
                                            <Link
                                                href={route("login")}
                                                className="text-primary font-semibold underline"
                                            >
                                                sign in
                                            </Link>{" "}
                                            to leave a product review.
                                        </p>
                                    )}
                                </TabsContent>
                            </div>
                        </Tabs>
                    </div>

                    {/* Full-Width Related Products */}
                    {relatedProducts.length > 0 && (
                        <section className="space-y-5 pt-2">
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                                        Studio Recommendations
                                    </span>
                                    <h2 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight">
                                        You May Also Like
                                    </h2>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                                {relatedProducts.slice(0, 4).map((p) => (
                                    <ProductCard key={p.id} product={p} />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
