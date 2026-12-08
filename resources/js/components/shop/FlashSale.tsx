import React, { useState, useEffect } from "react";
import { Link } from "@inertiajs/react";
import { ArrowRight, Clock, Zap } from "lucide-react";
import { ProductCard } from "./ProductCard";

interface FlashSaleProps {
    products?: any[];
}

export function FlashSale({ products = [] }: FlashSaleProps) {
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

    if (!products || products.length === 0) return null;

    const dealItems = products.slice(0, 4);

    return (
        <section className="w-full bg-background py-12 md:py-16">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8">
                <div className="bg-card rounded-3xl border border-border p-6 md:p-8 shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
                        <div className="flex flex-wrap items-center gap-4 md:gap-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-accent border border-primary/20 flex items-center justify-center">
                                    <Zap className="h-5 w-5 text-primary fill-primary" />
                                </div>
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary block">
                                        Limited Time
                                    </span>
                                    <h2 className="text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tight leading-none">
                                        Flash Deals
                                    </h2>
                                </div>
                            </div>

                            {/* Crimson Countdown Timer */}
                            <div className="inline-flex items-center gap-2.5 bg-[#111315] text-white px-4 py-2 rounded-2xl">
                                <Clock className="h-4 w-4 text-primary" />
                                <div className="flex items-center gap-1.5 font-black text-sm">
                                    <span className="bg-primary px-2 py-1 rounded-md min-w-[32px] text-center">
                                        {String(timeLeft.hours).padStart(2, "0")}
                                    </span>
                                    <span>:</span>
                                    <span className="bg-primary px-2 py-1 rounded-md min-w-[32px] text-center">
                                        {String(timeLeft.minutes).padStart(2, "0")}
                                    </span>
                                    <span>:</span>
                                    <span className="bg-primary px-2 py-1 rounded-md min-w-[32px] text-center">
                                        {String(timeLeft.seconds).padStart(2, "0")}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <Link
                            href={route("shop.flash-sales")}
                            className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-primary hover:underline"
                        >
                            All Flash Deals
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {dealItems.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
