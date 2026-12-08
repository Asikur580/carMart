import { Link } from "@inertiajs/react";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { SeoHead } from "@/components/seo/SeoHead";
import { Button } from "@/components/ui/button";
import { ArrowLeft, SearchX } from "lucide-react";

const NotFound = () => {
    return (
        <ShopLayout>
            <SeoHead title="Page Not Found | CarMart" robots="noindex, nofollow" />
            <div className="flex min-h-[65vh] items-center justify-center bg-background px-4 py-12">
                <div className="bg-card border border-border rounded-2xl p-8 md:p-12 text-center max-w-md w-full shadow-sm space-y-5">
                    <div className="w-16 h-16 rounded-2xl bg-[#111315] text-white flex items-center justify-center mx-auto">
                        <SearchX className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <span className="text-xs font-bold uppercase tracking-widest text-primary">
                            Error 404
                        </span>
                        <h1 className="text-3xl font-extrabold text-foreground tracking-tight mt-1">
                            Page Not Found
                        </h1>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        The page you are looking for may have been moved,
                        renamed, or removed from our store.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <Button
                            asChild
                            className="flex-1 h-11 bg-primary hover:bg-[#111315] text-white rounded-xl font-bold text-xs uppercase tracking-wider gap-2"
                        >
                            <Link href={route("shop.index")}>
                                <ArrowLeft className="h-4 w-4" />
                                Return Home
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="flex-1 h-11 rounded-xl font-bold text-xs uppercase tracking-wider"
                        >
                            <Link href={route("shop.all-brands")}>
                                View Brands
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </ShopLayout>
    );
};

export default NotFound;
