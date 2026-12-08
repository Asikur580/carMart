import React from "react";
import { Link } from "@inertiajs/react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { ChevronRight } from "lucide-react";

interface PageSection {
    heading: string;
    body: string;
}

interface StaticPageProps {
    page: {
        slug: string;
        title: string;
        metaTitle: string;
        subtitle: string;
        sections: PageSection[];
    };
}

const StaticPage = ({ page }: StaticPageProps) => {
    return (
        <ShopLayout>
            <SeoHead title={page.metaTitle} />

            <div className="py-8 md:py-12 bg-background min-h-[60vh]">
                <div className="max-w-5xl mx-auto px-4 space-y-6">
                    <div className="p-6 md:p-8 rounded-2xl border border-border bg-card shadow-sm">
                        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                            <Link href="/" className="hover:text-primary transition-colors">
                                Home
                            </Link>
                            <ChevronRight className="h-3.5 w-3.5" />
                            <span className="text-foreground font-semibold">
                                {page.title}
                            </span>
                        </nav>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight">
                            {page.title}
                        </h1>
                        <p className="text-muted-foreground text-sm md:text-base mt-1.5">
                            {page.subtitle}
                        </p>
                    </div>

                    {page.sections.map((section, idx) => (
                        <section
                            key={idx}
                            className="p-6 md:p-8 rounded-2xl border border-border bg-card shadow-sm"
                        >
                            <h2 className="text-lg md:text-xl font-bold text-foreground mb-2.5">
                                {section.heading}
                            </h2>
                            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                {section.body}
                            </p>
                        </section>
                    ))}
                </div>
            </div>
        </ShopLayout>
    );
};

export default StaticPage;
