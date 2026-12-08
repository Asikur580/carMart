import React, { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Truck,
    CreditCard,
    ShieldCheck,
    MapPin,
    Phone,
    Mail,
    User,
    ArrowLeft,
    CheckCircle2,
    ShoppingBag,
} from "lucide-react";
import { trackEcommerceEvent } from "@/lib/analytics";

interface Address {
    id: number;
    type: string;
    full_name: string;
    phone: string;
    email: string | null;
    address_line_1: string;
    address_line_2: string | null;
    city: string;
    area: string | null;
    postal_code: string | null;
    is_default: boolean;
}

interface CheckoutProps {
    cart: any;
    addresses: Address[];
}

export default function Checkout({
    cart: initialCart,
    addresses = [],
}: CheckoutProps) {
    const { cart } = usePage().props as any;
    const items = cart?.items || [];

    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postal_code: "",
        payment_method: "cod",
    });

    const [selectedAddressId, setSelectedAddressId] = useState<number | "new">(
        "new",
    );
    const [isSubmitting, setIsSubmitting] = useState(false);

    React.useEffect(() => {
        const defaultAddress = addresses.find((a) => a.is_default);
        if (defaultAddress) {
            handleSelectAddress(defaultAddress);
        }

        if (items.length > 0) {
            trackEcommerceEvent("begin_checkout", {
                value: Number(cart?.total ?? 0) || 0,
                items: items.map((item: any) => ({
                    item_id: item.product_id,
                    item_name: item.name,
                    price: Number(item.price ?? 0) || 0,
                    quantity: Number(item.quantity ?? 1) || 1,
                })),
            });
        }
    }, []);

    const handleSelectAddress = (address: Address | "new") => {
        if (address === "new") {
            setSelectedAddressId("new");
            setFormData((prev) => ({
                ...prev,
                first_name: "",
                last_name: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                postal_code: "",
            }));
        } else {
            setSelectedAddressId(address.id);
            const names = address.full_name.split(" ");
            const firstName = names[0] || "";
            const lastName = names.slice(1).join(" ") || "";

            setFormData((prev) => ({
                ...prev,
                first_name: firstName,
                last_name: lastName,
                email: address.email || "",
                phone: address.phone,
                address:
                    address.address_line_1 +
                    (address.address_line_2
                        ? `, ${address.address_line_2}`
                        : ""),
                city: address.city,
                postal_code: address.postal_code || "",
            }));
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        router.post(route("checkout.process"), formData, {
            onSuccess: () => {
                setIsSubmitting(false);
            },
            onError: () => {
                setIsSubmitting(false);
            },
        });
    };

    if (items.length === 0) {
        return (
            <ShopLayout>
                <SeoHead title="Checkout | CarMart" robots="noindex, nofollow" />
                <div className="bg-background min-h-[65vh] flex items-center justify-center p-4">
                    <div className="bg-card border border-border rounded-2xl p-10 text-center max-w-md w-full shadow-sm">
                        <ShoppingBag className="h-12 w-12 text-muted-foreground/40 mx-auto mb-4" />
                        <h1 className="text-2xl font-extrabold text-foreground mb-2">
                            Your cart is empty
                        </h1>
                        <p className="text-sm text-muted-foreground mb-6">
                            Add products to your cart before proceeding to checkout.
                        </p>
                        <Button
                            asChild
                            className="bg-primary hover:bg-primary/90 text-white rounded-xl h-11 px-6 font-bold text-xs uppercase tracking-wider"
                        >
                            <Link href="/">Back to Shop</Link>
                        </Button>
                    </div>
                </div>
            </ShopLayout>
        );
    }

    return (
        <ShopLayout>
            <SeoHead title="Checkout | CarMart" robots="noindex, nofollow" />

            <div className="bg-background py-8 md:py-12 min-h-[75vh]">
                <div className="max-w-7xl mx-auto px-4 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <Link
                                href={route("cart.index")}
                                className="h-10 w-10 rounded-xl bg-card border border-border hover:border-primary flex items-center justify-center text-foreground transition-colors"
                            >
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
                                Safe Checkout
                            </h1>
                        </div>
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border text-xs font-semibold text-muted-foreground">
                            <ShieldCheck className="h-4 w-4 text-emerald-600" />
                            256-Bit SSL Encrypted
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                    >
                        {/* Left: Shipping & Payment */}
                        <div className="lg:col-span-7 space-y-6">
                            {/* Shipping Information */}
                            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
                                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                                    <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center">
                                        <Truck className="h-5 w-5 text-primary" />
                                    </div>
                                    <h2 className="text-lg font-extrabold text-foreground tracking-tight">
                                        Shipping Information
                                    </h2>
                                </div>

                                {addresses.length > 0 && (
                                    <div className="mb-6">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 block">
                                            Select Saved Address
                                        </label>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {addresses.map((address) => (
                                                <button
                                                    key={address.id}
                                                    type="button"
                                                    onClick={() =>
                                                        handleSelectAddress(
                                                            address,
                                                        )
                                                    }
                                                    className={`p-4 rounded-xl border-2 text-left transition-all relative ${
                                                        selectedAddressId ===
                                                        address.id
                                                            ? "border-primary bg-primary/5"
                                                            : "border-border bg-background/50 hover:border-foreground/30"
                                                    }`}
                                                >
                                                    <div className="flex items-center justify-between mb-1.5">
                                                        <span
                                                            className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                                                selectedAddressId ===
                                                                address.id
                                                                    ? "bg-primary text-white"
                                                                    : "bg-muted text-muted-foreground"
                                                            }`}
                                                        >
                                                            {address.type}
                                                        </span>
                                                        {selectedAddressId ===
                                                            address.id && (
                                                            <CheckCircle2 className="h-4 w-4 text-primary" />
                                                        )}
                                                    </div>
                                                    <p className="font-bold text-sm text-foreground">
                                                        {address.full_name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                                                        {address.address_line_1}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground font-semibold mt-0.5">
                                                        {address.phone}
                                                    </p>
                                                </button>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleSelectAddress("new")
                                                }
                                                className={`p-4 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all ${
                                                    selectedAddressId === "new"
                                                        ? "border-primary bg-primary/5 text-primary"
                                                        : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                                                }`}
                                            >
                                                <div className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center">
                                                    <MapPin className="h-4 w-4" />
                                                </div>
                                                <span className="text-xs font-bold uppercase tracking-wider">
                                                    New Address
                                                </span>
                                            </button>
                                        </div>
                                        <div className="h-px bg-border my-6" />
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            First Name
                                        </label>
                                        <div className="relative">
                                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                name="first_name"
                                                value={formData.first_name}
                                                onChange={handleInputChange}
                                                placeholder="John"
                                                className="pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Last Name
                                        </label>
                                        <Input
                                            name="last_name"
                                            value={formData.last_name}
                                            onChange={handleInputChange}
                                            placeholder="Doe"
                                            className="h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Email Address
                                        </label>
                                        <div className="relative">
                                            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleInputChange}
                                                placeholder="john@example.com"
                                                className="pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Phone Number
                                        </label>
                                        <div className="relative">
                                            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                placeholder="01XXXXXXXXX"
                                                className="pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5 md:col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Detailed Address
                                        </label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                name="address"
                                                value={formData.address}
                                                onChange={handleInputChange}
                                                placeholder="House #, Road #, Area..."
                                                className="pl-10 h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            City
                                        </label>
                                        <Input
                                            name="city"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            placeholder="Dhaka"
                                            className="h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                            Postal Code
                                        </label>
                                        <Input
                                            name="postal_code"
                                            value={formData.postal_code}
                                            onChange={handleInputChange}
                                            placeholder="1200"
                                            className="h-11 bg-background border-border rounded-xl focus-visible:ring-primary"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
                                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                                    <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center">
                                        <CreditCard className="h-5 w-5 text-primary" />
                                    </div>
                                    <h2 className="text-lg font-extrabold text-foreground tracking-tight">
                                        Payment Method
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                payment_method: "cod",
                                            }))
                                        }
                                        className={`p-5 rounded-xl border-2 transition-all text-left flex items-start gap-3 ${
                                            formData.payment_method === "cod"
                                                ? "border-primary bg-primary/5"
                                                : "border-border bg-background/50 hover:border-foreground/30"
                                        }`}
                                    >
                                        <div
                                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                                                formData.payment_method === "cod"
                                                    ? "border-primary bg-primary"
                                                    : "border-border"
                                            }`}
                                        >
                                            {formData.payment_method === "cod" && (
                                                <div className="w-2 h-2 rounded-full bg-white" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-foreground">
                                                Cash on Delivery
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                                Pay when you receive your
                                                package at your doorstep.
                                            </p>
                                        </div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setFormData((prev) => ({
                                                ...prev,
                                                payment_method: "online",
                                            }))
                                        }
                                        className={`p-5 rounded-xl border-2 transition-all text-left flex items-start gap-3 ${
                                            formData.payment_method === "online"
                                                ? "border-primary bg-primary/5"
                                                : "border-border bg-background/50 hover:border-foreground/30"
                                        }`}
                                    >
                                        <div
                                            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                                                formData.payment_method ===
                                                "online"
                                                    ? "border-primary bg-primary"
                                                    : "border-border"
                                            }`}
                                        >
                                            {formData.payment_method ===
                                                "online" && (
                                                <div className="w-2 h-2 rounded-full bg-white" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-foreground">
                                                Online Payment
                                            </p>
                                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                                                SSLCommerz Secured: bKash,
                                                Rocket, Nagad, Visa, Mastercard.
                                            </p>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right: Order Summary */}
                        <div className="lg:col-span-5">
                            <div className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border lg:sticky lg:top-24">
                                <h2 className="text-lg font-extrabold text-foreground tracking-tight mb-6 pb-4 border-b border-border flex items-center gap-2">
                                    <ShoppingBag className="h-5 w-5 text-primary" />
                                    Review Order
                                </h2>

                                <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {items.map((item: any) => (
                                        <div
                                            key={item.id}
                                            className="flex gap-3.5 items-center"
                                        >
                                            <div className="w-14 h-14 bg-background rounded-xl overflow-hidden shrink-0 border border-border/70 p-1.5">
                                                <img
                                                    src={
                                                        item.image
                                                            ? item.image
                                                            : `https://placehold.co/200x200/f4f5f7/111315?text=${encodeURIComponent(item.name)}`
                                                    }
                                                    alt={item.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-sm text-foreground leading-tight truncate">
                                                    {item.name}
                                                </p>
                                                <div className="flex items-center gap-2 mt-1 text-xs">
                                                    <span className="font-semibold text-muted-foreground">
                                                        {item.quantity}x
                                                    </span>
                                                    <span className="font-bold text-primary">
                                                        ৳
                                                        {parseFloat(
                                                            item.price,
                                                        ).toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                            <p className="font-bold text-sm text-foreground shrink-0">
                                                ৳
                                                {(
                                                    item.price * item.quantity
                                                ).toLocaleString()}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 pt-4 border-t border-border mb-6 text-sm">
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Subtotal</span>
                                        <span className="font-bold text-foreground">
                                            ৳{cart.total.toLocaleString()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between text-muted-foreground">
                                        <span>Delivery Fee</span>
                                        <span className="font-bold text-emerald-600">
                                            FREE
                                        </span>
                                    </div>
                                    <div className="border-t border-dashed border-border pt-3 flex justify-between items-baseline">
                                        <span className="font-bold text-base text-foreground">
                                            Total Payable
                                        </span>
                                        <span className="text-2xl font-black text-primary">
                                            ৳{cart.total.toLocaleString()}
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full h-12 bg-primary hover:bg-[#111315] text-white rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-sm"
                                >
                                    {isSubmitting ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                            <span>Processing...</span>
                                        </div>
                                    ) : (
                                        <span className="flex items-center justify-center gap-2">
                                            Confirm Order
                                            <CheckCircle2 className="h-4 w-4" />
                                        </span>
                                    )}
                                </Button>

                                <div className="mt-6 flex flex-col items-center gap-3 text-center pt-5 border-t border-border">
                                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                                        <ShieldCheck className="h-4 w-4" />
                                        Guaranteed Safe Transaction
                                    </div>
                                    <img
                                        src="https://securepay.sslcommerz.com/gw/asset/img/footer/footer-logo-full.png"
                                        alt="SSLCommerz"
                                        className="h-7 object-contain opacity-60 grayscale hover:grayscale-0 transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </ShopLayout>
    );
}
