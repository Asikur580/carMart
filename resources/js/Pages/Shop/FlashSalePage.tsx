import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { ArrowRight, ChevronRight, Clock, Zap } from "lucide-react";

interface FlashSalePageProps {
    products: {
        data: any[];
        links: any[];
        total: number;
    };
}

const FlashSalePage = ({ products }: FlashSalePageProps) => {
    const [timeLeft, setTimeLeft] = useState({
        hours: 12,
        minutes: 45,
        seconds: 0,
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev.seconds > 0)
                    return { ...prev, seconds: prev.seconds - 1 };
                if (prev.minutes > 0)
                    return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
                if (prev.hours > 0)
                    return {
                        ...prev,
                        hours: prev.hours - 1,
                        minutes: 59,
                        seconds: 59,
                    };
                return prev;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <ShopLayout>
            <SeoHead title="Flash Sale | CarMart" />

            {/* Offers Product Grid */}
            <section className="py-8 md:py-12 bg-background min-h-[60vh]">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-card px-5 py-4 rounded-2xl border border-border shadow-sm">
                        <div className="space-y-1">
                            <h1 className="text-xl md:text-2xl font-extrabold text-foreground tracking-tight flex items-center gap-2">
                                <Zap className="h-5 w-5 text-primary fill-primary" />
                                Flash Sale &amp; Special Offers
                                <span className="px-2.5 py-0.5 rounded-full bg-accent text-primary text-xs font-black">
                                    {products.total} Items
                                </span>
                            </h1>
                            <p className="text-xs md:text-sm text-muted-foreground">
                                Limited-time deals on curated automotive accessories while stock lasts.
                            </p>
                        </div>

                        <div className="inline-flex items-center gap-3 bg-background px-4 py-2 rounded-xl border border-border">
                            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                                <Clock className="h-4 w-4 text-primary" />
                                <span className="hidden sm:inline">Ends In</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <div className="bg-primary text-white w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm">
                                    {String(timeLeft.hours).padStart(2, "0")}
                                </div>
                                <span className="text-foreground font-black">:</span>
                                <div className="bg-primary text-white w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm">
                                    {String(timeLeft.minutes).padStart(2, "0")}
                                </div>
                                <span className="text-foreground font-black">:</span>
                                <div className="bg-[#111315] text-white w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm">
                                    {String(timeLeft.seconds).padStart(2, "0")}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {products.data.length > 0 ? (
                            products.data.map((product) => (
                                <div key={product.id} className="relative group">
                                    <ProductCard product={product} />
                                    <div className="absolute top-3 right-3 z-10 pointer-events-none">
                                        <span className="bg-[#111315] text-white text-[10px] font-black px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider border border-white/10">
                                            Deal
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center bg-card rounded-3xl border border-dashed border-border">
                                <Zap className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-foreground">
                                    No flash sales at the moment
                                </h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    Check back later for new car accessory offers.
                                </p>
                            </div>
                        )}
                    </div>

                    {products.data.length > 0 && products.links.length > 3 && (
                        <div className="mt-12 flex flex-wrap justify-center gap-2">
                            {products.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || "#"}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                    className={`px-3.5 py-2 min-w-[40px] flex items-center justify-center rounded-xl font-bold text-xs md:text-sm transition-all ${
                                        link.active
                                            ? "bg-primary text-white shadow-lg shadow-primary/25"
                                            : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"
                                    } ${!link.url && "opacity-40 cursor-not-allowed"}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </ShopLayout>
    );
};

export default FlashSalePage;
