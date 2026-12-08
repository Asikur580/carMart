import { Link } from "@inertiajs/react";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { SeoHead } from "@/components/seo/SeoHead";
import { Button } from "@/components/ui/button";

const NotFound = () => {
    return (
        <ShopLayout>
            <SeoHead title="Page Not Found | CarMart" robots="noindex, nofollow" />
            <div className="flex min-h-[60vh] items-center justify-center bg-muted/40 px-4">
                <div className="text-center max-w-md space-y-4">
                    <h1 className="text-5xl font-black text-primary">404</h1>
                    <p className="text-xl font-bold text-foreground">
                        Oops! Page not found
                    </p>
                    <p className="text-sm text-muted-foreground">
                        The page you are looking for may have been moved or removed.
                    </p>
                    <Button asChild>
                        <Link href={route("shop.index")}>Return to Home</Link>
                    </Button>
                </div>
            </div>
        </ShopLayout>
    );
};

export default NotFound;
