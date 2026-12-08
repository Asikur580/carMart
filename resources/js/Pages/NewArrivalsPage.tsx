import React from "react";
import { Link } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { ProductCard } from "@/components/shop/ProductCard";
import { ChevronRight, Sparkles } from "lucide-react";

interface NewArrivalsPageProps {
    products: {
        data: any[];
        links: any[];
    };
}

const NewArrivalsPage = ({ products }: NewArrivalsPageProps) => {
    return (
        <ShopLayout>
            <SeoHead title="New Arrivals | CarMart" />

            <div className="py-8 md:py-12 bg-background min-h-[65vh]">
                <div className="max-w-[100rem] mx-auto px-4 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 bg-card p-5 rounded-2xl border border-border shadow-sm">
                        <div>
                            <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
                                New Arrivals
                            </h1>
                            <p className="text-xs md:text-sm text-muted-foreground mt-1">
                                Discover our latest curated automotive accessories and detailing essentials.
                            </p>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Link href="/" className="hover:text-primary transition-colors">
                                Home
                            </Link>
                            <ChevronRight className="h-3.5 w-3.5" />
                            <span className="text-foreground font-semibold">New Arrivals</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
                        {products.data.length > 0 ? (
                            products.data.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center bg-card rounded-2xl border border-dashed border-border">
                                <h4 className="text-lg font-bold text-foreground">
                                    No products found
                                </h4>
                            </div>
                        )}
                    </div>

                    {products.data.length > 0 && products.links.length > 3 && (
                        <div className="mt-12 flex justify-center gap-2 flex-wrap">
                            {products.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || "#"}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                    className={`px-3.5 py-2 rounded-xl font-bold text-xs md:text-sm transition-all ${
                                        link.active
                                            ? "bg-primary text-white shadow-sm"
                                            : "bg-card text-muted-foreground border border-border hover:border-primary hover:text-primary"
                                    } ${!link.url && "opacity-50 pointer-events-none"}`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
};

export default NewArrivalsPage;
