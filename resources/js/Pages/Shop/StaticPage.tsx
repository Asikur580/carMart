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

            <div className="bg-[#F8F9FA] py-8 border-b">
                <div className="max-w-[100rem] mx-auto px-4">
                    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Link href="/" className="hover:text-primary">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-foreground font-medium">
                            {page.title}
                        </span>
                    </nav>
                    <h1 className="text-2xl md:text-3xl font-black text-foreground uppercase italic tracking-tighter">
                        {page.title}
                    </h1>
                    <p className="text-muted-foreground font-medium mt-1 max-w-3xl">
                        {page.subtitle}
                    </p>
                </div>
            </div>

            <div className="py-10 md:py-14 bg-card">
                <div className="max-w-4xl mx-auto px-4 space-y-8">
                    {page.sections.map((section, idx) => (
                        <section
                            key={idx}
                            className="p-6 rounded-2xl border border-border bg-background/50"
                        >
                            <h2 className="text-lg md:text-xl font-bold text-foreground mb-2">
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
