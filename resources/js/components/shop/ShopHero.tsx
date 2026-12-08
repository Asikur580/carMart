import React, { useState, useEffect, useCallback } from "react";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    ShieldCheck,
    Sparkles,
    Truck,
} from "lucide-react";

interface ShopHeroProps {
    categories?: any[];
}

const HERO_SLIDES = [
    {
        eyebrow: "CarMart Studio · Dhaka, Bangladesh",
        title: "Precision Auto Care &",
        highlight: "Luxury Accessories",
        desc: "Elevate every drive with authentic automotive accessories, smart dash cams, LED lighting, and 9H/10H nano ceramic coating.",
        primaryCta: "Shop Collection",
        primaryHref: "/new-arrivals",
        secondaryCta: "Book Ceramic Studio",
        secondaryHref: "/contact-us",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1400&h=950",
        tag: "100% Authentic · BDT Pricing",
    },
    {
        eyebrow: "Certified Detailing Studio",
        title: "9H & 10H Nano",
        highlight: "Ceramic Coating",
        desc: "Long-lasting hydrophobic gloss, UV protection, and swirl resistance tailored for Bangladesh roads and weather.",
        primaryCta: "Book Studio Slot",
        primaryHref: "/contact-us",
        secondaryCta: "Explore Deals",
        secondaryHref: "/flash-sales",
        image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1400&h=950",
        tag: "Up to 5 Years Gloss Protection",
    },
    {
        eyebrow: "Night Visibility & Safety",
        title: "High-Output LED &",
        highlight: "Dash Cam Tech",
        desc: "Upgrade your cabin and visibility with plug-and-play LED headlights, ambient lighting, and 4K dual-channel dash cameras.",
        primaryCta: "Shop Flash Deals",
        primaryHref: "/flash-sales",
        secondaryCta: "View All Brands",
        secondaryHref: "/all-brands",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=1400&h=950",
        tag: "Official Brand Warranty",
    },
];

export function ShopHero({ categories = [] }: ShopHeroProps) {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);

    const next = useCallback(
        () => setCurrent((p) => (p + 1) % HERO_SLIDES.length),
        [],
    );
    const prev = () =>
        setCurrent((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

    useEffect(() => {
        if (paused) return;
        const timer = setInterval(next, 5500);
        return () => clearInterval(timer);
    }, [paused, next]);

    const slide = HERO_SLIDES[current];
    const quickCategories = categories.slice(0, 5);

    return (
        <section
            className="w-full bg-[#111315] text-white relative overflow-hidden border-b border-white/10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* Subtle Crimson Studio Glow */}
            <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />

            <div className="max-w-[100rem] mx-auto px-4 md:px-8 py-10 md:py-16 lg:py-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Left Editorial Copy (7 cols) */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-white/90">
                            <Sparkles className="h-3.5 w-3.5 text-primary" />
                            <span>{slide.eyebrow}</span>
                        </div>

                        {current === 0 ? (
                            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] uppercase italic">
                                {slide.title}{" "}
                                <span className="text-primary block sm:inline">
                                    {slide.highlight}
                                </span>
                            </h1>
                        ) : (
                            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] uppercase italic">
                                {slide.title}{" "}
                                <span className="text-primary block sm:inline">
                                    {slide.highlight}
                                </span>
                            </h2>
                        )}

                        <p className="text-white/75 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed font-medium">
                            {slide.desc}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <Button
                                asChild
                                size="lg"
                                className="bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider px-7 h-12 rounded-xl shadow-lg shadow-primary/25"
                            >
                                <Link href={slide.primaryHref}>
                                    {slide.primaryCta}
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="bg-white/5 border-white/20 text-white hover:bg-white hover:text-[#111315] font-bold uppercase tracking-wider px-6 h-12 rounded-xl"
                            >
                                <Link href={slide.secondaryHref}>
                                    {slide.secondaryCta}
                                </Link>
                            </Button>
                        </div>

                        {/* Quick Category Links */}
                        {quickCategories.length > 0 && (
                            <div className="pt-2 flex flex-wrap items-center gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-widest text-white/45 mr-1">
                                    Quick Shop:
                                </span>
                                {quickCategories.map((cat) => (
                                    <Link
                                        key={cat.id}
                                        href={route("shop.category", cat.slug)}
                                        className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 hover:bg-primary hover:text-white border border-white/10 transition-colors"
                                    >
                                        {cat.name}
                                    </Link>
                                ))}
                            </div>
                        )}

                        {/* Bottom Controls + Mini Trust */}
                        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex items-center gap-5 text-xs text-white/75 font-semibold">
                                <span className="flex items-center gap-1.5">
                                    <ShieldCheck className="h-4 w-4 text-primary" />
                                    Genuine Warranty
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Truck className="h-4 w-4 text-primary" />
                                    Nationwide Delivery
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={prev}
                                    aria-label="Previous slide"
                                    className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-primary hover:border-primary flex items-center justify-center transition-colors"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <div className="flex items-center gap-1.5 px-1">
                                    {HERO_SLIDES.map((_, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            aria-label={`Go to slide ${idx + 1}`}
                                            onClick={() => setCurrent(idx)}
                                            className={`h-2 rounded-full transition-all ${
                                                idx === current
                                                    ? "w-6 bg-primary"
                                                    : "w-2 bg-white/30 hover:bg-white/60"
                                            }`}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={next}
                                    aria-label="Next slide"
                                    className="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-primary hover:border-primary flex items-center justify-center transition-colors"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Right Studio Visual Frame (5 cols) */}
                    <div className="lg:col-span-5">
                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#1a1d21]">
                            {HERO_SLIDES.map((s, idx) => (
                                <img
                                    key={idx}
                                    src={s.image}
                                    alt={`${s.title} ${s.highlight}`}
                                    width={1400}
                                    height={950}
                                    loading={idx === 0 ? "eager" : "lazy"}
                                    decoding="async"
                                    fetchPriority={idx === 0 ? "high" : "auto"}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                                        idx === current
                                            ? "opacity-100"
                                            : "opacity-0 pointer-events-none"
                                    }`}
                                />
                            ))}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                                <span className="px-3.5 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-bold text-white">
                                    {slide.tag}
                                </span>
                                <span className="text-xs font-black text-white/70">
                                    0{current + 1} / 0{HERO_SLIDES.length}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
