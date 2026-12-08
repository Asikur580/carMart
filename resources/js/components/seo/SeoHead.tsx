import React from "react";
import { Head, usePage } from "@inertiajs/react";

export interface SeoPayload {
    title?: string;
    description?: string;
    canonical?: string;
    robots?: string;
    og?: {
        title?: string;
        description?: string;
        image?: string | null;
        url?: string;
        type?: string;
    };
}

interface SeoHeadProps {
    title?: string;
    description?: string;
    robots?: string;
    canonical?: string;
    seo?: SeoPayload;
    schemas?: Record<string, any>[];
}

export function SeoHead({
    title,
    description,
    robots,
    canonical,
    seo: propSeo,
    schemas: propSchemas,
}: SeoHeadProps) {
    const pageProps = usePage().props as {
        seo?: SeoPayload;
        schemas?: Record<string, any>[];
    };

    const seo = propSeo ?? pageProps.seo;
    const schemas = propSchemas ?? pageProps.schemas ?? [];

    const resolvedTitle = seo?.title || title || "CarMart";
    const resolvedDescription = seo?.description || description || "";
    const resolvedRobots = seo?.robots || robots || "index, follow";
    const resolvedCanonical = seo?.canonical || canonical;
    const ogTitle = seo?.og?.title || resolvedTitle;
    const ogDescription = seo?.og?.description || resolvedDescription;
    const ogImage = seo?.og?.image;
    const ogUrl = seo?.og?.url || resolvedCanonical;
    const ogType = seo?.og?.type || "website";

    return (
        <Head title={resolvedTitle}>
            {resolvedDescription && (
                <meta
                    head-key="description"
                    name="description"
                    content={resolvedDescription}
                />
            )}
            <meta
                head-key="robots"
                name="robots"
                content={resolvedRobots}
            />
            {resolvedCanonical && (
                <link
                    head-key="canonical"
                    rel="canonical"
                    href={resolvedCanonical}
                />
            )}

            {/* Open Graph */}
            <meta head-key="og:type" property="og:type" content={ogType} />
            <meta head-key="og:title" property="og:title" content={ogTitle} />
            {ogDescription && (
                <meta
                    head-key="og:description"
                    property="og:description"
                    content={ogDescription}
                />
            )}
            {ogUrl && (
                <meta head-key="og:url" property="og:url" content={ogUrl} />
            )}
            {ogImage && (
                <meta
                    head-key="og:image"
                    property="og:image"
                    content={ogImage}
                />
            )}

            {/* Twitter */}
            <meta
                head-key="twitter:card"
                name="twitter:card"
                content={ogImage ? "summary_large_image" : "summary"}
            />
            <meta
                head-key="twitter:title"
                name="twitter:title"
                content={ogTitle}
            />
            {ogDescription && (
                <meta
                    head-key="twitter:description"
                    name="twitter:description"
                    content={ogDescription}
                />
            )}
            {ogImage && (
                <meta
                    head-key="twitter:image"
                    name="twitter:image"
                    content={ogImage}
                />
            )}

            {/* JSON-LD Structured Data */}
            {schemas.map((schema, index) => (
                <script
                    key={`schema-${index}`}
                    head-key={`schema-${index}`}
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(schema),
                    }}
                />
            ))}
        </Head>
    );
}
