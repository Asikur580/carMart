import React from "react";
import { Link } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { Heart, ShoppingCart, Trash2, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WishlistItem {
    id: number;
    product: {
        id: number;
        name: string;
        slug: string;
        base_price: number;
        primary_image?: {
            image_path: string;
        };
        variants?: {
            primary_image?: {
                image_path: string;
            };
        }[];
        category?: {
            name: string;
        };
    };
}

export default function Wishlist({
    wishlistItems,
}: {
    wishlistItems: WishlistItem[];
}) {
    const getImageUrl = (item: WishlistItem) => {
        const raw =
            item.product.primary_image?.image_path ||
            item.product.variants?.[0]?.primary_image?.image_path;
        if (!raw) {
            return `https://placehold.co/600x450/f4f5f7/111315?text=${encodeURIComponent(item.product.name)}`;
        }
        if (raw.startsWith("http") || raw.startsWith("/")) return raw;
        return `/storage/${raw}`;
    };

    return (
        <ShopLayout>
            <SeoHead title="My Wishlist | CarMart" robots="noindex, nofollow" />

            <div className="bg-background min-h-[70vh] py-8 md:py-12">
                <div className="max-w-[100rem] mx-auto px-4 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
                            My Saved Wishlist
                        </h1>
                        <span className="px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-bold text-muted-foreground">
                            {wishlistItems.length} Saved Items
                        </span>
                    </div>

                    {wishlistItems.length === 0 ? (
                        <div className="text-center py-20 bg-card rounded-2xl border border-dashed border-border max-w-2xl mx-auto px-4 shadow-sm">
                            <div className="w-16 h-16 bg-background border border-border rounded-2xl flex items-center justify-center mx-auto mb-5">
                                <Heart className="h-8 w-8 text-primary" />
                            </div>
                            <h2 className="text-2xl font-extrabold text-foreground mb-2">
                                Your wishlist is empty
                            </h2>
                            <p className="text-sm text-muted-foreground mb-8">
                                Save accessories and parts you love to quickly revisit them later.
                            </p>
                            <Link href="/">
                                <Button className="bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-xl font-bold text-xs uppercase tracking-wider gap-2">
                                    Explore Products
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {wishlistItems.map((item) => (
                                <div
                                    key={item.id}
                                    className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 hover:shadow-lg transition-all duration-300 relative flex flex-col"
                                >
                                    <Link
                                        method="delete"
                                        href={route(
                                            "wishlist.destroy",
                                            item.id,
                                        )}
                                        as="button"
                                        aria-label="Remove from wishlist"
                                        className="absolute top-3 right-3 z-10 w-9 h-9 bg-card/90 backdrop-blur-sm border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all shadow-xs"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Link>

                                    <Link
                                        href={route(
                                            "shop.product.show",
                                            item.product.slug,
                                        )}
                                        className="block aspect-[4/3] overflow-hidden bg-background p-4 border-b border-border/60"
                                    >
                                        <img
                                            src={getImageUrl(item)}
                                            alt={item.product.name}
                                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </Link>

                                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                        <div>
                                            <p className="text-[11px] font-bold text-primary uppercase tracking-wider mb-1">
                                                {item.product.category?.name ||
                                                    "CarMart Studio"}
                                            </p>
                                            <Link
                                                href={route(
                                                    "shop.product.show",
                                                    item.product.slug,
                                                )}
                                            >
                                                <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                                                    {item.product.name}
                                                </h3>
                                            </Link>
                                        </div>

                                        <div className="flex items-center justify-between gap-4 pt-3 border-t border-border">
                                            <div>
                                                <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">
                                                    Price
                                                </span>
                                                <span className="text-lg font-extrabold text-foreground">
                                                    ৳
                                                    {Number(
                                                        item.product.base_price,
                                                    ).toLocaleString()}
                                                </span>
                                            </div>
                                            <Link
                                                method="post"
                                                href={route("cart.store")}
                                                data={{
                                                    product_id: item.product.id,
                                                    quantity: 1,
                                                }}
                                                as="button"
                                                aria-label="Add to cart"
                                                className="h-10 px-4 bg-[#111315] hover:bg-primary text-white rounded-xl flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                                            >
                                                <ShoppingCart className="h-4 w-4" />
                                                Add
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
