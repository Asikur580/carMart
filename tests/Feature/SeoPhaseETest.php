<?php

namespace Tests\Feature;

use App\Models\Category;
use App\Models\Product;
use App\Services\ImageOptimizationService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class SeoPhaseETest extends TestCase
{
    use RefreshDatabase;

    public function test_image_optimization_service_converts_and_resizes_to_webp(): void
    {
        Storage::fake('public');

        $service = app(ImageOptimizationService::class);
        $file = UploadedFile::fake()->image('Car Ceramic Coating.jpg', 2000, 1000);

        $publicPath = $service->storeOptimized($file, 'products', 'Car Ceramic Coating', 1200, 80);

        $this->assertStringStartsWith('/storage/products/car-ceramic-coating-', $publicPath);
        $this->assertStringEndsWith('.webp', $publicPath);

        $relativePath = ltrim(str_replace('/storage/', '', $publicPath), '/');
        Storage::disk('public')->assertExists($relativePath);

        $bytes = Storage::disk('public')->get($relativePath);
        $info = getimagesizefromstring($bytes);
        $this->assertNotFalse($info);
        $this->assertSame(1200, $info[0]);
        $this->assertSame(600, $info[1]);
        $this->assertSame('image/webp', $info['mime']);
    }

    public function test_image_optimization_service_preserves_svg_extension(): void
    {
        Storage::fake('public');

        $service = app(ImageOptimizationService::class);
        $svg = UploadedFile::fake()->createWithContent('brand-logo.svg', '<svg xmlns="http://www.w3.org/2000/svg"></svg>');

        $publicPath = $service->storeOptimized($svg, 'brands', 'AutoPro Logo');

        $this->assertStringStartsWith('/storage/brands/autopro-logo-', $publicPath);
        $this->assertStringEndsWith('.svg', $publicPath);

        $relativePath = ltrim(str_replace('/storage/', '', $publicPath), '/');
        Storage::disk('public')->assertExists($relativePath);
    }

    public function test_homepage_and_navigation_caches_populate_and_invalidate_on_catalog_changes(): void
    {
        $category = Category::create([
            'name' => 'Detailing Care',
            'slug' => 'detailing-care',
            'is_active' => true,
        ]);

        Cache::forget('seo.nav.categories');
        Cache::forget('seo.home.catalog');

        $this->get('/')->assertOk();

        $this->assertTrue(Cache::has('seo.nav.categories'));
        $this->assertTrue(Cache::has('seo.home.catalog'));

        // Creating a product clears caches automatically via HasSeoMetadata
        Product::create([
            'category_id' => $category->id,
            'name' => 'Microfiber Towel Pack',
            'product_type' => 'simple',
            'base_price' => 450,
            'is_active' => true,
            'stock' => 25,
        ]);

        $this->assertFalse(Cache::has('seo.nav.categories'));
        $this->assertFalse(Cache::has('seo.home.catalog'));

        $this->get('/')
            ->assertOk()
            ->assertSee('Microfiber Towel Pack');
    }
}
