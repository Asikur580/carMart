<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Redirect;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SeoPhaseCTest extends TestCase
{
    use RefreshDatabase;

    public function test_sitemap_index_and_sub_sitemaps_render_valid_filtered_xml(): void
    {
        $activeCat = Category::create([
            'name' => 'Car Lights',
            'slug' => 'car-lights',
            'is_active' => true,
            'meta_robots' => 'index, follow',
        ]);
        Category::create([
            'name' => 'Hidden Lights',
            'slug' => 'hidden-lights',
            'is_active' => false,
        ]);
        Category::create([
            'name' => 'Noindex Lights',
            'slug' => 'noindex-lights',
            'is_active' => true,
            'meta_robots' => 'noindex, follow',
        ]);

        $activeBrand = Brand::create([
            'name' => 'Osram',
            'slug' => 'osram',
            'is_active' => true,
        ]);
        Brand::create([
            'name' => 'Hidden Brand',
            'slug' => 'hidden-brand',
            'is_active' => false,
        ]);

        Product::create([
            'category_id' => $activeCat->id,
            'brand_id' => $activeBrand->id,
            'name' => 'Osram Night Breaker',
            'slug' => 'osram-night-breaker',
            'product_type' => 'simple',
            'base_price' => 3200,
            'is_active' => true,
            'stock' => 15,
            'meta_robots' => 'index, follow',
        ]);
        Product::create([
            'category_id' => $activeCat->id,
            'name' => 'Inactive Bulb',
            'slug' => 'inactive-bulb',
            'product_type' => 'simple',
            'base_price' => 500,
            'is_active' => false,
        ]);
        Product::create([
            'category_id' => $activeCat->id,
            'name' => 'Noindex Bulb',
            'slug' => 'noindex-bulb',
            'product_type' => 'simple',
            'base_price' => 700,
            'is_active' => true,
            'meta_robots' => 'noindex, nofollow',
        ]);

        $indexResp = $this->get('/sitemap.xml')->assertOk();
        $this->assertStringContainsString('application/xml', (string) $indexResp->headers->get('Content-Type'));
        $indexContent = $indexResp->getContent();
        $this->assertStringContainsString(route('sitemap.products'), $indexContent);
        $this->assertStringContainsString(route('sitemap.categories'), $indexContent);
        $this->assertStringContainsString(route('sitemap.brands'), $indexContent);
        $this->assertStringContainsString(route('sitemap.pages'), $indexContent);

        $catXml = $this->get('/sitemap-categories.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/category/car-lights', $catXml);
        $this->assertStringNotContainsString('/category/hidden-lights', $catXml);
        $this->assertStringNotContainsString('/category/noindex-lights', $catXml);

        $brandXml = $this->get('/sitemap-brands.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/brand/osram', $brandXml);
        $this->assertStringNotContainsString('/brand/hidden-brand', $brandXml);

        $prodXml = $this->get('/sitemap-products.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/product/osram-night-breaker', $prodXml);
        $this->assertStringNotContainsString('/product/inactive-bulb', $prodXml);
        $this->assertStringNotContainsString('/product/noindex-bulb', $prodXml);

        $pagesXml = $this->get('/sitemap-pages.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/about-us', $pagesXml);
    }

    public function test_slug_change_triggers_301_redirect_and_invalidates_sitemap_cache(): void
    {
        $category = Category::create(['name' => 'Dash Cams', 'slug' => 'dash-cams', 'is_active' => true]);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => 'Old Dash Cam',
            'slug' => 'old-dash-cam',
            'product_type' => 'simple',
            'base_price' => 4500,
            'is_active' => true,
            'stock' => 4,
        ]);

        // Warm sitemap cache
        $warmXml = $this->get('/sitemap-products.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/product/old-dash-cam', $warmXml);

        // Update slug -> should invalidate cache and record 301 redirect
        $product->update(['slug' => 'new-dash-cam']);

        $freshXml = $this->get('/sitemap-products.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/product/new-dash-cam', $freshXml);
        $this->assertStringNotContainsString('/product/old-dash-cam', $freshXml);

        $this->get('/product/old-dash-cam')
            ->assertStatus(301)
            ->assertRedirect('/product/new-dash-cam');

        $this->assertDatabaseHas('redirects', [
            'source_path' => '/product/old-dash-cam',
            'hits' => 1,
        ]);
    }

    public function test_410_gone_redirect_returns_410_status(): void
    {
        Redirect::create([
            'source_path' => '/product/discontinued-item',
            'target_path' => null,
            'status_code' => 410,
            'is_active' => true,
        ]);

        $this->get('/product/discontinued-item')->assertStatus(410);
    }

    public function test_storefront_pages_receive_seo_and_schema_props(): void
    {
        $category = Category::create(['name' => 'Seat Covers', 'slug' => 'seat-covers', 'is_active' => true]);
        $brand = Brand::create(['name' => 'AutoPro', 'slug' => 'autopro', 'is_active' => true]);

        $inStockProduct = Product::create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => 'Leather Seat Cover',
            'slug' => 'leather-seat-cover',
            'sku' => 'SC-101',
            'description' => '<p>Premium leather seat cover.</p>',
            'product_type' => 'simple',
            'base_price' => 6500,
            'is_active' => true,
            'stock' => 8,
        ]);

        $outOfStockProduct = Product::create([
            'category_id' => $category->id,
            'name' => 'Velvet Seat Cover',
            'slug' => 'velvet-seat-cover',
            'product_type' => 'simple',
            'base_price' => 4200,
            'is_active' => true,
            'stock' => 0,
        ]);

        // Homepage SEO + Organization & WebSite schemas
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Index')
                ->where('seo.robots', 'index, follow')
                ->where('schemas.0.@type', 'Organization')
                ->where('schemas.1.@type', 'WebSite')
            );

        // Product in-stock schema
        $this->get('/product/' . $inStockProduct->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('ProductDetails')
                ->where('seo.title', 'Leather Seat Cover Price in Bangladesh | CarMart')
                ->where('seo.og.type', 'product')
                ->where('schemas.0.@type', 'Product')
                ->where('schemas.0.offers.priceCurrency', 'BDT')
                ->where('schemas.0.offers.price', '6500.00')
                ->where('schemas.0.offers.availability', 'https://schema.org/InStock')
                ->where('schemas.1.@type', 'BreadcrumbList')
            );

        // Product out-of-stock schema
        $this->get('/product/' . $outOfStockProduct->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('schemas.0.offers.availability', 'https://schema.org/OutOfStock')
            );

        // Category clean vs filtered vs paginated
        $this->get('/category/' . $category->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('seo.robots', 'index, follow')
                ->where('seo.canonical', route('shop.category', $category->slug))
            );

        $this->get('/category/' . $category->slug . '?min_price=1000&sort=price_low')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('seo.robots', 'noindex, follow')
                ->where('seo.canonical', route('shop.category', $category->slug))
            );

        $this->get('/category/' . $category->slug . '?page=2')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('seo.robots', 'index, follow')
                ->where('seo.canonical', route('shop.category', $category->slug) . '?page=2')
            );

        // Search page must be noindex
        $this->get('/search?q=seat')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('seo.robots', 'noindex, follow')
            );
    }
}
