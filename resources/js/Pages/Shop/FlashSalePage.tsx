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

            {/* Obsidian Studio Deal Header */}
            <section className="bg-[#111315] text-white py-10 md:py-14 border-b border-white/10 relative overflow-hidden">
                <div className="pointer-events-none absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

                <div className="max-w-[100rem] mx-auto px-4 md:px-8 relative z-10">
                    <nav className="flex items-center gap-2 text-xs md:text-sm text-white/60 mb-4 font-semibold">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-white">Offers &amp; Flash Sale</span>
                    </nav>

                    <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div className="space-y-2">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-primary">
                                <Zap className="h-3.5 w-3.5 fill-primary" />
                                Limited-Time Deals
                            </span>
                            <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tight">
                                Flash Sale &amp;{" "}
                                <span className="text-primary">Special Offers</span>
                            </h1>
                            <p className="text-white/70 text-sm md:text-base max-w-xl">
                                Save on curated automotive accessories, LED lighting, dash cameras, and detailing essentials while stock lasts.
                            </p>
                        </div>

                        {/* Crimson Countdown Timer */}
                        <div className="inline-flex items-center gap-3.5 bg-white/5 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/10 self-start lg:self-auto">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white/70">
                                <Clock className="h-4 w-4 text-primary" />
                                <span className="hidden sm:inline">Ends In</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex flex-col items-center">
                                    <div className="bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-lg shadow-primary/25">
                                        {String(timeLeft.hours).padStart(2, "0")}
                                    </div>
                                    <span className="text-[9px] text-white/55 font-bold uppercase mt-1 tracking-widest">
                                        Hrs
                                    </span>
                                </div>
                                <span className="text-white font-black text-lg mb-4">:</span>
                                <div className="flex flex-col items-center">
                                    <div className="bg-primary text-white w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-lg shadow-primary/25">
                                        {String(timeLeft.minutes).padStart(2, "0")}
                                    </div>
                                    <span className="text-[9px] text-white/55 font-bold uppercase mt-1 tracking-widest">
                                        Min
                                    </span>
                                </div>
                                <span className="text-white font-black text-lg mb-4">:</span>
                                <div className="flex flex-col items-center">
                                    <div className="bg-white text-[#111315] w-10 h-10 rounded-xl flex items-center justify-center font-black text-base shadow-lg">
                                        {String(timeLeft.seconds).padStart(2, "0")}
                                    </div>
                                    <span className="text-[9px] text-white/55 font-bold uppercase mt-1 tracking-widest">
                                        Sec
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Offers Product Grid */}
            <section className="py-10 md:py-14 bg-background min-h-[50vh]">
                <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-card px-5 py-4 rounded-2xl border border-border">
                        <h2 className="text-base md:text-lg font-black text-foreground uppercase tracking-tight flex items-center gap-2">
                            Active Offers
                            <span className="px-2.5 py-0.5 rounded-full bg-accent text-primary text-xs font-black">
                                {products.total} Items
                            </span>
                        </h2>
                        <Link
                            href={route("shop.new-arrivals")}
                            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                        >
                            Browse New Arrivals
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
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
