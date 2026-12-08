import React from "react";
import { Link, router } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { Button } from "@/components/ui/button";
import {
    Trash2,
    Plus,
    Minus,
    ShoppingBag,
    ArrowLeft,
    ShieldCheck,
    ArrowRight,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

interface CartProps {
    cart: any;
}

export default function Cart({ cart }: CartProps) {
    const { user } = useAuth();
    const items = cart?.items || [];

    if (!user) {
        return (
            <ShopLayout>
                <SeoHead
                    title="Shopping Cart | CarMart"
                    robots="noindex, nofollow"
                />
                <div className="bg-background min-h-[70vh] flex items-center justify-center px-4 py-12">
                    <div className="bg-card border border-border rounded-2xl p-8 md:p-12 max-w-md w-full text-center shadow-sm">
                        <div className="w-16 h-16 rounded-2xl bg-background border border-border flex items-center justify-center mx-auto mb-5">
                            <ShoppingBag className="h-8 w-8 text-primary" />
                        </div>
                        <h1 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">
                            Sign in to view your cart
                        </h1>
                        <p className="text-sm text-muted-foreground mb-6">
                            Please log in with your phone number or password to
                            access your shopping cart.
                        </p>
                        <Button
                            onClick={() => router.visit(route("login"))}
                            className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold uppercase tracking-wider text-xs"
                        >
                            Sign In Now
                        </Button>
                    </div>
                </div>
            </ShopLayout>
        );
    }

    const updateQuantity = (id: string, newQty: number) => {
        if (newQty < 1) return;
        router.patch(
            route("cart.update", id),
            { quantity: newQty },
            {
                preserveScroll: true,
                onSuccess: () => {},
            },
        );
    };

    const removeItem = (id: string) => {
        router.delete(route("cart.destroy", id), {
            preserveScroll: true,
            onSuccess: () => {},
        });
    };

    const clearCart = () => {
        if (confirm("Are you sure you want to clear your cart?")) {
            router.post(
                route("cart.clear"),
                {},
                {
                    preserveScroll: true,
                    onSuccess: () => {},
                },
            );
        }
    };

    return (
        <ShopLayout>
            <SeoHead
                title="Shopping Cart | CarMart"
                robots="noindex, nofollow"
            />

            <div className="bg-background py-8 md:py-12 min-h-[70vh]">
                <div className="max-w-[100rem] mx-auto px-4 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <Link
                                href="/"
                                className="h-10 w-10 rounded-xl bg-card border border-border hover:border-primary flex items-center justify-center text-foreground transition-colors"
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
                                Your Shopping Cart
                            </h1>
                        </div>

                        {items.length > 0 && (
                            <span className="px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-bold text-muted-foreground">
                                {cart.count || items.length} Items
                            </span>
                        )}
                    </div>

                    {items.length === 0 ? (
                        <div className="bg-card rounded-2xl p-12 text-center shadow-sm border border-border max-w-2xl mx-auto">
                            <div className="w-16 h-16 bg-background border border-border rounded-2xl flex items-center justify-center mx-auto mb-5">
                                <ShoppingBag className="h-8 w-8 text-primary" />
                            </div>
                            <h2 className="text-2xl font-extrabold tracking-tight text-foreground mb-2">
                                Your cart is empty
                            </h2>
                            <p className="text-sm text-muted-foreground mb-8">
                                Looks like you haven't added anything to your
                                cart yet.
                            </p>
                            <Button
                                asChild
                                className="h-12 px-8 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold uppercase tracking-wider text-xs"
                            >
                                <Link href="/">Start Shopping</Link>
                            </Button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                            {/* Left 8/12: Cart Items */}
                            <div className="lg:col-span-8 space-y-4">
                                {items.map((item: any) => (
                                    <div
                                        key={item.id}
                                        className="bg-card rounded-2xl border border-border p-4 md:p-5 shadow-xs flex flex-col sm:flex-row gap-4 md:gap-5 sm:items-center justify-between"
                                    >
                                        <div className="flex items-center gap-4 min-w-0">
                                            <Link
                                                href={route(
                                                    "shop.product.show",
                                                    item.slug,
                                                )}
                                                className="w-24 h-24 md:w-28 md:h-28 bg-background rounded-xl overflow-hidden shrink-0 border border-border/70 p-2"
                                            >
                                                <img
                                                    src={
                                                        item.image ||
                                                        `https://placehold.co/200x200/f4f5f7/111315?text=${encodeURIComponent(item.name)}`
                                                    }
                                                    alt={item.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            </Link>

                                            <div className="min-w-0">
                                                <Link
                                                    href={route(
                                                        "shop.product.show",
                                                        item.slug,
                                                    )}
                                                    className="font-bold text-sm md:text-base text-foreground hover:text-primary transition-colors leading-snug line-clamp-2"
                                                >
                                                    {item.name}
                                                </Link>
                                                {item.variant_name && (
                                                    <p className="text-xs font-medium text-muted-foreground mt-1">
                                                        {item.variant_name}
                                                    </p>
                                                )}
                                                <p className="text-primary font-bold text-sm md:text-base mt-1.5">
                                                    ৳
                                                    {parseFloat(
                                                        item.price,
                                                    ).toLocaleString()}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between sm:justify-end gap-4 md:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-border">
                                            {/* Quantity Controls */}
                                            <div className="flex items-center bg-background border border-border rounded-xl p-1">
                                                <button
                                                    type="button"
                                                    aria-label="Decrease quantity"
                                                    className="h-8 w-8 flex items-center justify-center hover:bg-card rounded-lg transition-colors text-foreground"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity - 1,
                                                        )
                                                    }
                                                >
                                                    <Minus className="h-3.5 w-3.5" />
                                                </button>
                                                <span className="w-9 text-center font-bold text-sm text-foreground">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    aria-label="Increase quantity"
                                                    className="h-8 w-8 flex items-center justify-center hover:bg-card rounded-lg transition-colors text-foreground"
                                                    onClick={() =>
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity + 1,
                                                        )
                                                    }
                                                >
                                                    <Plus className="h-3.5 w-3.5" />
                                                </button>
                                            </div>

                                            <p className="font-extrabold text-base md:text-lg text-foreground min-w-[85px] text-right">
                                                ৳
                                                {(
                                                    item.price * item.quantity
                                                ).toLocaleString()}
                                            </p>

                                            <button
                                                type="button"
                                                aria-label="Remove item"
                                                onClick={() =>
                                                    removeItem(item.id)
                                                }
                                                className="p-2 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                ))}

                                <div className="flex justify-between items-center pt-2">
                                    <Link
                                        href="/"
                                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card border border-border text-xs font-bold text-foreground hover:border-primary hover:text-primary transition-colors shadow-xs"
                                    >
                                        <ArrowLeft className="h-3.5 w-3.5" />
                                        Continue Shopping
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={clearCart}
                                        className="text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            </div>

                            {/* Right 4/12: Sticky Summary */}
                            <div className="lg:col-span-4">
                                <div className="bg-card rounded-2xl border border-border p-6 md:p-7 shadow-sm lg:sticky lg:top-24 space-y-6">
                                    <h2 className="text-lg font-extrabold text-foreground tracking-tight pb-3 border-b border-border">
                                        Order Summary
                                    </h2>

                                    <div className="space-y-3 text-sm">
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>
                                                Subtotal ({cart.count} items)
                                            </span>
                                            <span className="font-bold text-foreground">
                                                ৳{cart.total.toLocaleString()}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-muted-foreground">
                                            <span>Shipping</span>
                                            <span className="font-bold text-emerald-600">
                                                FREE
                                            </span>
                                        </div>
                                        <div className="border-t border-border pt-3 flex justify-between items-baseline">
                                            <span className="font-bold text-base text-foreground">
                                                Total
                                            </span>
                                            <span className="text-2xl font-black text-primary">
                                                ৳{cart.total.toLocaleString()}
                                            </span>
                                        </div>
                                    </div>

                                    <Button
                                        asChild
                                        className="w-full h-12 bg-primary hover:bg-[#111315] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
                                    >
                                        <Link
                                            href={route("checkout.index")}
                                            className="flex items-center justify-center gap-2"
                                        >
                                            <span>Proceed to Checkout</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </Button>

                                    <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
                                        <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                                        <span>
                                            Secure Checkout powered by
                                            SSLCommerz
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
