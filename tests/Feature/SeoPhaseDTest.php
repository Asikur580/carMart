<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SeoPhaseDTest extends TestCase
{
    use RefreshDatabase;

    public function test_initial_html_contains_server_rendered_meta_canonical_og_and_json_ld(): void
    {
        $category = Category::create([
            'name' => 'Car Covers',
            'slug' => 'car-covers',
            'is_active' => true,
        ]);

        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Waterproof Sedan Cover',
            'slug' => 'waterproof-sedan-cover',
            'description' => 'Heavy duty waterproof cover for sedans.',
            'product_type' => 'simple',
            'base_price' => 2800,
            'is_active' => true,
            'stock' => 12,
        ]);

        // Homepage raw HTML
        $homeHtml = $this->get('/')->assertOk()->getContent();
        $this->assertStringContainsString('<title inertia>CarMart | Premium Car Accessories &amp; Ceramic Coating in Bangladesh</title>', $homeHtml);
        $this->assertStringContainsString('<meta inertia="robots" name="robots" content="index, follow">', $homeHtml);
        $this->assertStringContainsString('<link inertia="canonical" rel="canonical" href="' . route('shop.index') . '">', $homeHtml);
        $this->assertStringContainsString('"@type":"Organization"', $homeHtml);
        $this->assertStringContainsString('"@type":"WebSite"', $homeHtml);

        // Product raw HTML
        $productHtml = $this->get('/product/' . $product->slug)->assertOk()->getContent();
        $this->assertStringContainsString('<title inertia>Waterproof Sedan Cover Price in Bangladesh | CarMart</title>', $productHtml);
        $this->assertStringContainsString('<meta inertia="og:type" property="og:type" content="product">', $productHtml);
        $this->assertStringContainsString('"@type":"Product"', $productHtml);
        $this->assertStringContainsString('"@type":"BreadcrumbList"', $productHtml);

        // Filtered category raw HTML -> noindex, follow + clean canonical
        $filteredHtml = $this->get('/category/' . $category->slug . '?min_price=500')->assertOk()->getContent();
        $this->assertStringContainsString('<meta inertia="robots" name="robots" content="noindex, follow">', $filteredHtml);
        $this->assertStringContainsString('<link inertia="canonical" rel="canonical" href="' . route('shop.category', $category->slug) . '">', $filteredHtml);

        // Search raw HTML -> noindex, follow
        $searchHtml = $this->get('/search?q=cover')->assertOk()->getContent();
        $this->assertStringContainsString('<meta inertia="robots" name="robots" content="noindex, follow">', $searchHtml);
    }
}
