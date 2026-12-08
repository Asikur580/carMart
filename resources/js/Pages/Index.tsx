import React from "react";
import { SeoHead } from "@/components/seo/SeoHead";
import { ShopLayout } from "@/Layouts/ShopLayout";
import { ShopHero } from "@/components/shop/ShopHero";
import { TrustStrip } from "@/components/shop/TrustStrip";
import { CategoryGrid } from "@/components/shop/CategoryGrid";
import { CuratedProducts } from "@/components/shop/CuratedProducts";
import { Service } from "@/components/shop/Service";
import { FlashSale } from "@/components/shop/FlashSale";
import { PopularBrands } from "@/components/shop/PopularBrands";
import { LatestGuides } from "@/components/shop/LatestGuides";

interface IndexProps {
    flashSaleProducts: any[];
    newArrivals: any[];
    youMayLike: any[];
    categories: any[];
    brands: any[];
    latestBlogs?: any[];
}

const Index = ({
    flashSaleProducts = [],
    newArrivals = [],
    youMayLike = [],
    categories = [],
    brands = [],
    latestBlogs = [],
}: IndexProps) => {
    return (
        <ShopLayout>
            <SeoHead title="CarMart | Premium Car Accessories & Ceramic Coating" />

            {/* 1. Asymmetric Editorial Split Hero */}
            <ShopHero categories={categories} />

            {/* 2. Compact Trust & Value Strip */}
            <TrustStrip />

            {/* 3. Bento Category Showcase */}
            <CategoryGrid categories={categories} />

            {/* 4. Tabbed Curated Product Grid */}
            <CuratedProducts
                newArrivals={newArrivals}
                flashSaleProducts={flashSaleProducts}
                youMayLike={youMayLike}
            />

            {/* 5. Obsidian Ceramic Coating & Detailing Studio */}
            <Service />

            {/* 6. Limited-Time Flash Deals */}
            <FlashSale products={flashSaleProducts} />

            {/* 7. Minimalist Brand Partners Strip */}
            <PopularBrands brands={brands} />

            {/* 8. Latest Car Care Guides & Reviews */}
            <LatestGuides blogs={latestBlogs} />
        </ShopLayout>
    );
};

export default Index;
