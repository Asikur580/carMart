import React from "react";
import { CreditCard, ShieldCheck, Sparkles, Truck } from "lucide-react";

const TRUST_ITEMS = [
    {
        icon: Truck,
        title: "Nationwide Delivery",
        subtitle: "Fast courier across 64 districts",
    },
    {
        icon: ShieldCheck,
        title: "Official Warranty",
        subtitle: "100% genuine automotive parts",
    },
    {
        icon: Sparkles,
        title: "Pro Ceramic Studio",
        subtitle: "Nikunja-2, Khilkhet, Dhaka hub",
    },
    {
        icon: CreditCard,
        title: "Flexible Payment",
        subtitle: "Cash on delivery & online pay",
    },
];

export function TrustStrip() {
    return (
        <section className="w-full bg-card border-b border-border">
            <div className="max-w-[100rem] mx-auto px-4 md:px-8 py-5">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {TRUST_ITEMS.map((item) => (
                        <div
                            key={item.title}
                            className="flex items-center gap-3.5 p-2 rounded-xl"
                        >
                            <div className="w-10 h-10 rounded-xl bg-accent text-primary flex items-center justify-center shrink-0">
                                <item.icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-xs sm:text-sm font-black text-foreground leading-tight">
                                    {item.title}
                                </p>
                                <p className="text-[11px] sm:text-xs text-muted-foreground truncate mt-0.5">
                                    {item.subtitle}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
