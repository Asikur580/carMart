import React from "react";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

const STUDIO_PACKAGES = [
    {
        name: "9H Ceramic Shield",
        price: "Starts ৳5,999",
        duration: "3 Years Gloss & UV Protection",
        features: ["Hydrophobic Finish", "1-Step Paint Correction", "Interior Sanitization"],
    },
    {
        name: "10H Pro Coating",
        price: "Starts ৳9,999",
        duration: "5 Years Deep Mirror Shine",
        features: ["Multi-Layer 10H Coat", "2-Step Correction", "Glass & Wheel Sealant"],
        featured: true,
    },
    {
        name: "Paint Protection (PPF)",
        price: "Starts ৳12,999",
        duration: "Self-Healing Impact Guard",
        features: ["Stone-Chip Defense", "UV Anti-Yellowing", "Full Front / Panel Options"],
    },
];

export const Service = () => {
    return (
        <section className="w-full bg-[#111315] text-white py-14 md:py-20 relative overflow-hidden">
            <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

            <div className="max-w-[100rem] mx-auto px-4 md:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
                    <div className="lg:col-span-5">
                        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/3] bg-[#1a1d21]">
                            <img
                                src="https://cdn.biswasautomobilesbd.com/article_images/655b1cbf475703d5024fb9fd.webp"
                                alt="CarMart Nano Ceramic Coating Studio in Dhaka"
                                width={800}
                                height={600}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-7 space-y-5">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-black uppercase tracking-[0.2em]">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            CarMart Detailing Studio
                        </span>

                        <h2 className="text-3xl md:text-5xl font-black leading-tight uppercase italic">
                            Nano Ceramic{" "}
                            <span className="text-primary">Coating &amp; PPF</span>
                        </h2>

                        <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-2xl">
                            Protect your car&apos;s paint from Dhaka dust, acid rain, and harsh UV rays. Our trained detailing technicians apply certified 9H &amp; 10H coatings in a controlled bay at Nikunja-2, Dhaka.
                        </p>

                        <div className="pt-2">
                            <Button
                                asChild
                                size="lg"
                                className="bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-wider px-7 h-12 rounded-xl shadow-lg shadow-primary/25"
                            >
                                <Link href={route("page.contact")}>
                                    Book Studio Appointment
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>

                {/* 3 Package Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {STUDIO_PACKAGES.map((pkg) => (
                        <div
                            key={pkg.name}
                            className={`p-6 rounded-2xl border transition-all ${
                                pkg.featured
                                    ? "bg-white/[0.06] border-primary shadow-xl shadow-primary/10"
                                    : "bg-white/[0.03] border-white/10 hover:border-white/25"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2 mb-2">
                                <h3 className="text-lg font-black uppercase italic">
                                    {pkg.name}
                                </h3>
                                {pkg.featured && (
                                    <span className="px-2.5 py-0.5 rounded-full bg-primary text-white text-[10px] font-black uppercase">
                                        Popular
                                    </span>
                                )}
                            </div>
                            <p className="text-2xl font-black text-primary mb-1">
                                {pkg.price}
                            </p>
                            <p className="text-xs text-white/60 font-medium mb-5">
                                {pkg.duration}
                            </p>
                            <ul className="space-y-2.5 text-sm text-white/85">
                                {pkg.features.map((feat) => (
                                    <li key={feat} className="flex items-center gap-2">
                                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
